(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ll="170",Cu=0,ql=1,Ru=2,Zh=1,Jh=2,Fi=3,on=0,Be=1,xi=2,nn=0,ss=1,Xl=2,$l=3,Yl=4,Pu=5,_n=100,Lu=101,Iu=102,Du=103,Nu=104,Uu=200,Fu=201,ku=202,Bu=203,fa=204,pa=205,Ou=206,zu=207,Hu=208,Gu=209,Vu=210,Wu=211,qu=212,Xu=213,$u=214,ma=0,ga=1,va=2,cs=3,_a=4,xa=5,ya=6,ba=7,Qh=0,Yu=1,ju=2,sn=0,Ku=1,Zu=2,Ju=3,Qu=4,tf=5,ef=6,td=7,ed=300,hs=301,ds=302,Ma=303,Sa=304,fo=306,wa=1e3,Mn=1001,Ea=1002,ci=1003,nf=1004,or=1005,oi=1006,xo=1007,en=1008,Gi=1009,id=1010,nd=1011,qs=1012,cl=1013,wn=1014,Bi=1015,Zs=1016,hl=1017,dl=1018,us=1020,sd=35902,rd=1021,od=1022,ai=1023,ad=1024,ld=1025,rs=1026,fs=1027,cd=1028,ul=1029,hd=1030,fl=1031,pl=1033,Vr=33776,Wr=33777,qr=33778,Xr=33779,Ta=35840,Aa=35841,Ca=35842,Ra=35843,Pa=36196,La=37492,Ia=37496,Da=37808,Na=37809,Ua=37810,Fa=37811,ka=37812,Ba=37813,Oa=37814,za=37815,Ha=37816,Ga=37817,Va=37818,Wa=37819,qa=37820,Xa=37821,$r=36492,$a=36494,Ya=36495,dd=36283,ja=36284,Ka=36285,Za=36286,sf=3200,rf=3201,ud=0,of=1,Qi="",De="srgb",ms="srgb-linear",po="linear",ie="srgb",Ln=7680,jl=519,af=512,lf=513,cf=514,fd=515,hf=516,df=517,uf=518,ff=519,Ja=35044,Kl="300 es",Oi=2e3,to=2001;class gs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}}const Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zl=1234567;const Gs=Math.PI/180,Xs=180/Math.PI;function zi(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ae[r&255]+Ae[r>>8&255]+Ae[r>>16&255]+Ae[r>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]).toLowerCase()}function Ne(r,t,e){return Math.max(t,Math.min(e,r))}function ml(r,t){return(r%t+t)%t}function pf(r,t,e,i,n){return i+(r-t)*(n-i)/(e-t)}function mf(r,t,e){return r!==t?(e-r)/(t-r):0}function Vs(r,t,e){return(1-e)*r+e*t}function gf(r,t,e,i){return Vs(r,t,1-Math.exp(-e*i))}function vf(r,t=1){return t-Math.abs(ml(r,t*2)-t)}function _f(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function xf(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function yf(r,t){return r+Math.floor(Math.random()*(t-r+1))}function bf(r,t){return r+Math.random()*(t-r)}function Mf(r){return r*(.5-Math.random())}function Sf(r){r!==void 0&&(Zl=r);let t=Zl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wf(r){return r*Gs}function Ef(r){return r*Xs}function Tf(r){return(r&r-1)===0&&r!==0}function Af(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Cf(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Rf(r,t,e,i,n){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),h=o((t+i)/2),d=s((t-i)/2),u=o((t-i)/2),f=s((i-t)/2),g=o((i-t)/2);switch(n){case"XYX":r.set(a*h,l*d,l*u,a*c);break;case"YZY":r.set(l*u,a*h,l*d,a*c);break;case"ZXZ":r.set(l*d,l*u,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function ri(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ee(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Qa={DEG2RAD:Gs,RAD2DEG:Xs,generateUUID:zi,clamp:Ne,euclideanModulo:ml,mapLinear:pf,inverseLerp:mf,lerp:Vs,damp:gf,pingpong:vf,smoothstep:_f,smootherstep:xf,randInt:yf,randFloat:bf,randFloatSpread:Mf,seededRandom:Sf,degToRad:wf,radToDeg:Ef,isPowerOfTwo:Tf,ceilPowerOfTwo:Af,floorPowerOfTwo:Cf,setQuaternionFromProperEuler:Rf,normalize:ee,denormalize:ri};class Bt{constructor(t=0,e=0){Bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(t,e,i,n,s,o,a,l,c){Ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c)}set(t,e,i,n,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],v=n[0],m=n[3],p=n[6],_=n[1],M=n[4],x=n[7],R=n[2],S=n[5],A=n[8];return s[0]=o*v+a*_+l*R,s[3]=o*m+a*M+l*S,s[6]=o*p+a*x+l*A,s[1]=c*v+h*_+d*R,s[4]=c*m+h*M+d*S,s[7]=c*p+h*x+d*A,s[2]=u*v+f*_+g*R,s[5]=u*m+f*M+g*S,s[8]=u*p+f*x+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+n*s*c-n*o*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*s,f=c*s-o*l,g=e*d+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(n*c-h*i)*v,t[2]=(a*i-n*o)*v,t[3]=u*v,t[4]=(h*e-n*l)*v,t[5]=(n*s-a*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yo.makeScale(t,e)),this}rotate(t){return this.premultiply(yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yo=new Ut;function pd(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function eo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Pf(){const r=eo("canvas");return r.style.display="block",r}const Jl={};function ks(r){r in Jl||(Jl[r]=!0,console.warn(r))}function Lf(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function If(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Df(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const jt={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(r.r=Hi(r.r),r.g=Hi(r.g),r.b=Hi(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(r.r=os(r.r),r.g=os(r.g),r.b=os(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qi?po:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Hi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function os(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Ql=[.64,.33,.3,.6,.15,.06],tc=[.2126,.7152,.0722],ec=[.3127,.329],ic=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nc=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[ms]:{primaries:Ql,whitePoint:ec,transfer:po,toXYZ:ic,fromXYZ:nc,luminanceCoefficients:tc,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:Ql,whitePoint:ec,transfer:ie,toXYZ:ic,fromXYZ:nc,luminanceCoefficients:tc,outputColorSpaceConfig:{drawingBufferColorSpace:De}}});let In;class Nf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{In===void 0&&(In=eo("canvas")),In.width=t.width,In.height=t.height;const i=In.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=In}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=eo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Hi(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Hi(e[i]/255)*255):e[i]=Hi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Uf=0;class md{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(bo(n[o].image)):s.push(bo(n[o]))}else s=bo(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function bo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Nf.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ff=0;class Ue extends gs{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,i=Mn,n=Mn,s=oi,o=en,a=ai,l=Gi,c=Ue.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=zi(),this.name="",this.source=new md(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ed)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wa:t.x=t.x-Math.floor(t.x);break;case Mn:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wa:t.y=t.y-Math.floor(t.y);break;case Mn:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=ed;Ue.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,i=0,n=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(f+1)/2,R=(p+1)/2,S=(h+u)/4,A=(d+v)/4,I=(g+m)/4;return M>x&&M>R?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=S/i,s=A/i):x>R?x<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(x),i=S/n,s=I/n):R<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(R),i=A/s,n=I/s),this.set(i,n,s,e),this}let _=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kf extends gs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Ue(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new md(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class En extends kf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class gd extends Ue{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ci,this.minFilter=ci,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bf extends Ue{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ci,this.minFilter=ci,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}let bi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3];const u=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==u||c!==f||h!==g){let m=1-a;const p=l*u+c*f+h*g+d*v,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const R=Math.sqrt(M),S=Math.atan2(R,p*_);m=Math.sin(m*S)/R,a=Math.sin(a*S)/R}const x=a*_;if(l=l*m+u*x,c=c*m+f*x,h=h*m+g*x,d=d*m+v*x,m===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,o){const a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),d=a(s/2),u=l(i/2),f=l(n/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-n)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(s-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(o-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-s*l,this._y=n*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+n*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};class H{constructor(t=0,e=0,i=0){H.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-s*n),d=2*(s*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-s*d,this.z=n+l*d+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Mo.copy(this).projectOnVector(t),this.sub(Mo)}reflect(t){return this.sub(Mo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mo=new H,sc=new bi;class Js{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(s,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ar.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ar.copy(i.boundingBox)),ar.applyMatrix4(t.matrixWorld),this.union(ar)}const n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bs),lr.subVectors(this.max,bs),Dn.subVectors(t.a,bs),Nn.subVectors(t.b,bs),Un.subVectors(t.c,bs),qi.subVectors(Nn,Dn),Xi.subVectors(Un,Nn),hn.subVectors(Dn,Un);let e=[0,-qi.z,qi.y,0,-Xi.z,Xi.y,0,-hn.z,hn.y,qi.z,0,-qi.x,Xi.z,0,-Xi.x,hn.z,0,-hn.x,-qi.y,qi.x,0,-Xi.y,Xi.x,0,-hn.y,hn.x,0];return!So(e,Dn,Nn,Un,lr)||(e=[1,0,0,0,1,0,0,0,1],!So(e,Dn,Nn,Un,lr))?!1:(cr.crossVectors(qi,Xi),e=[cr.x,cr.y,cr.z],So(e,Dn,Nn,Un,lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const wi=[new H,new H,new H,new H,new H,new H,new H,new H],ti=new H,ar=new Js,Dn=new H,Nn=new H,Un=new H,qi=new H,Xi=new H,hn=new H,bs=new H,lr=new H,cr=new H,dn=new H;function So(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){dn.fromArray(r,s);const a=n.x*Math.abs(dn.x)+n.y*Math.abs(dn.y)+n.z*Math.abs(dn.z),l=t.dot(dn),c=e.dot(dn),h=i.dot(dn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Of=new Js,Ms=new H,wo=new H;class gl{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Of.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);const e=Ms.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ms,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(wo)),this.expandByPoint(Ms.copy(t.center).sub(wo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ei=new H,Eo=new H,hr=new H,$i=new H,To=new H,dr=new H,Ao=new H;let vd=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Eo.copy(t).add(e).multiplyScalar(.5),hr.copy(e).sub(t).normalize(),$i.copy(this.origin).sub(Eo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(hr),a=$i.dot(this.direction),l=-$i.dot(hr),c=$i.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Eo).addScaledVector(hr,u),f}intersectSphere(t,e){Ei.subVectors(t.center,this.origin);const i=Ei.dot(this.direction),n=Ei.dot(Ei)-i*i,s=t.radius*t.radius;if(n>s)return null;const o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,i,n,s){To.subVectors(e,t),dr.subVectors(i,t),Ao.crossVectors(To,dr);let o=this.direction.dot(Ao),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,t);const l=a*this.direction.dot(dr.crossVectors($i,dr));if(l<0)return null;const c=a*this.direction.dot(To.cross($i));if(c<0||l+c>o)return null;const h=-a*$i.dot(Ao);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class ce{constructor(t,e,i,n,s,o,a,l,c,h,d,u,f,g,v,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c,h,d,u,f,g,v,m)}set(t,e,i,n,s,o,a,l,c,h,d,u,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Fn.setFromMatrixColumn(t,0).length(),s=1/Fn.setFromMatrixColumn(t,1).length(),o=1/Fn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=o*h,f=o*d,g=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u-v*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=a*h,v=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zf,t,Hf)}lookAt(t,e,i){const n=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),Yi.crossVectors(i,ze),Yi.lengthSq()===0&&(Math.abs(i.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),Yi.crossVectors(i,ze)),Yi.normalize(),ur.crossVectors(ze,Yi),n[0]=Yi.x,n[4]=ur.x,n[8]=ze.x,n[1]=Yi.y,n[5]=ur.y,n[9]=ze.y,n[2]=Yi.z,n[6]=ur.z,n[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],_=i[3],M=i[7],x=i[11],R=i[15],S=n[0],A=n[4],I=n[8],T=n[12],b=n[1],P=n[5],V=n[9],L=n[13],U=n[2],N=n[6],D=n[10],$=n[14],G=n[3],Z=n[7],ot=n[11],ut=n[15];return s[0]=o*S+a*b+l*U+c*G,s[4]=o*A+a*P+l*N+c*Z,s[8]=o*I+a*V+l*D+c*ot,s[12]=o*T+a*L+l*$+c*ut,s[1]=h*S+d*b+u*U+f*G,s[5]=h*A+d*P+u*N+f*Z,s[9]=h*I+d*V+u*D+f*ot,s[13]=h*T+d*L+u*$+f*ut,s[2]=g*S+v*b+m*U+p*G,s[6]=g*A+v*P+m*N+p*Z,s[10]=g*I+v*V+m*D+p*ot,s[14]=g*T+v*L+m*$+p*ut,s[3]=_*S+M*b+x*U+R*G,s[7]=_*A+M*P+x*N+R*Z,s[11]=_*I+M*V+x*D+R*ot,s[15]=_*T+M*L+x*$+R*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*d-n*c*d-s*a*u+i*c*u+n*a*f-i*l*f)+v*(+e*l*f-e*c*u+s*o*u-n*o*f+n*c*h-s*l*h)+m*(+e*c*d-e*a*f-s*o*d+i*o*f+s*a*h-i*c*h)+p*(-n*a*h-e*l*d+e*a*u+n*o*d-i*o*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=d*m*c-v*u*c+v*l*f-a*m*f-d*l*p+a*u*p,M=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,x=h*v*c-g*d*c+g*a*f-o*v*f-h*a*p+o*d*p,R=g*d*l-h*v*l-g*a*u+o*v*u+h*a*m-o*d*m,S=e*_+i*M+n*x+s*R;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/S;return t[0]=_*A,t[1]=(v*u*s-d*m*s-v*n*f+i*m*f+d*n*p-i*u*p)*A,t[2]=(a*m*s-v*l*s+v*n*c-i*m*c-a*n*p+i*l*p)*A,t[3]=(d*l*s-a*u*s-d*n*c+i*u*c+a*n*f-i*l*f)*A,t[4]=M*A,t[5]=(h*m*s-g*u*s+g*n*f-e*m*f-h*n*p+e*u*p)*A,t[6]=(g*l*s-o*m*s-g*n*c+e*m*c+o*n*p-e*l*p)*A,t[7]=(o*u*s-h*l*s+h*n*c-e*u*c-o*n*f+e*l*f)*A,t[8]=x*A,t[9]=(g*d*s-h*v*s-g*i*f+e*v*f+h*i*p-e*d*p)*A,t[10]=(o*v*s-g*a*s+g*i*c-e*v*c-o*i*p+e*a*p)*A,t[11]=(h*a*s-o*d*s-h*i*c+e*d*c+o*i*f-e*a*f)*A,t[12]=R*A,t[13]=(h*v*n-g*d*n+g*i*u-e*v*u-h*i*m+e*d*m)*A,t[14]=(g*a*n-o*v*n-g*i*l+e*v*l+o*i*m-e*a*m)*A,t[15]=(o*d*n-h*a*n+h*i*l-e*d*l-o*i*u+e*a*u)*A,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,d=a+a,u=s*c,f=s*h,g=s*d,v=o*h,m=o*d,p=a*d,_=l*c,M=l*h,x=l*d,R=i.x,S=i.y,A=i.z;return n[0]=(1-(v+p))*R,n[1]=(f+x)*R,n[2]=(g-M)*R,n[3]=0,n[4]=(f-x)*S,n[5]=(1-(u+p))*S,n[6]=(m+_)*S,n[7]=0,n[8]=(g+M)*A,n[9]=(m-_)*A,n[10]=(1-(u+v))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=Fn.set(n[0],n[1],n[2]).length();const o=Fn.set(n[4],n[5],n[6]).length(),a=Fn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],ei.copy(this);const c=1/s,h=1/o,d=1/a;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=d,ei.elements[9]*=d,ei.elements[10]*=d,e.setFromRotationMatrix(ei),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,n,s,o,a=Oi){const l=this.elements,c=2*s/(e-t),h=2*s/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n);let f,g;if(a===Oi)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===to)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=Oi){const l=this.elements,c=1/(e-t),h=1/(i-n),d=1/(o-s),u=(e+t)*c,f=(i+n)*h;let g,v;if(a===Oi)g=(o+s)*d,v=-2*d;else if(a===to)g=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Fn=new H,ei=new ce,zf=new H(0,0,0),Hf=new H(1,1,1),Yi=new H,ur=new H,ze=new H,rc=new ce,oc=new bi;class Ze{constructor(t=0,e=0,i=0,n=Ze.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return rc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return oc.setFromEuler(this),this.setFromQuaternion(oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ze.DEFAULT_ORDER="XYZ";class vl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gf=0;const ac=new H,kn=new bi,Ti=new ce,fr=new H,Ss=new H,Vf=new H,Wf=new bi,lc=new H(1,0,0),cc=new H(0,1,0),hc=new H(0,0,1),dc={type:"added"},qf={type:"removed"},Bn={type:"childadded",child:null},Co={type:"childremoved",child:null};class Ee extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new H,e=new Ze,i=new bi,n=new H(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ce},normalMatrix:{value:new Ut}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kn.setFromAxisAngle(t,e),this.quaternion.multiply(kn),this}rotateOnWorldAxis(t,e){return kn.setFromAxisAngle(t,e),this.quaternion.premultiply(kn),this}rotateX(t){return this.rotateOnAxis(lc,t)}rotateY(t){return this.rotateOnAxis(cc,t)}rotateZ(t){return this.rotateOnAxis(hc,t)}translateOnAxis(t,e){return ac.copy(t).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lc,t)}translateY(t){return this.translateOnAxis(cc,t)}translateZ(t){return this.translateOnAxis(hc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fr.copy(t):fr.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Ss,fr,this.up):Ti.lookAt(fr,Ss,this.up),this.quaternion.setFromRotationMatrix(Ti),n&&(Ti.extractRotation(n.matrixWorld),kn.setFromRotationMatrix(Ti),this.quaternion.premultiply(kn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dc),Bn.child=t,this.dispatchEvent(Bn),Bn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qf),Co.child=t,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dc),Bn.child=t,this.dispatchEvent(Bn),Bn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,Vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,Wf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];n.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Ee.DEFAULT_UP=new H(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ii=new H,Ai=new H,Ro=new H,Ci=new H,On=new H,zn=new H,uc=new H,Po=new H,Lo=new H,Io=new H,Do=new ue,No=new ue,Uo=new ue;class Ke{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ii.subVectors(t,e),n.cross(ii);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){ii.subVectors(n,e),Ai.subVectors(i,e),Ro.subVectors(t,e);const o=ii.dot(ii),a=ii.dot(Ai),l=ii.dot(Ro),c=Ai.dot(Ai),h=Ai.dot(Ro),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,i,n,s,o,a,l){return this.getBarycoord(t,e,i,n,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ci.x),l.addScaledVector(o,Ci.y),l.addScaledVector(a,Ci.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return Do.setScalar(0),No.setScalar(0),Uo.setScalar(0),Do.fromBufferAttribute(t,e),No.fromBufferAttribute(t,i),Uo.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Do,s.x),o.addScaledVector(No,s.y),o.addScaledVector(Uo,s.z),o}static isFrontFacing(t,e,i,n){return ii.subVectors(i,e),Ai.subVectors(t,e),ii.cross(Ai).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ii.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ke.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ke.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return Ke.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return Ke.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ke.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let o,a;On.subVectors(n,i),zn.subVectors(s,i),Po.subVectors(t,i);const l=On.dot(Po),c=zn.dot(Po);if(l<=0&&c<=0)return e.copy(i);Lo.subVectors(t,n);const h=On.dot(Lo),d=zn.dot(Lo);if(h>=0&&d<=h)return e.copy(n);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(On,o);Io.subVectors(t,s);const f=On.dot(Io),g=zn.dot(Io);if(g>=0&&f<=g)return e.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(zn,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return uc.subVectors(s,n),a=(d-h)/(d-h+(f-g)),e.copy(n).addScaledVector(uc,a);const p=1/(m+v+u);return o=v*p,a=u*p,e.copy(i).addScaledVector(On,o).addScaledVector(zn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},pr={h:0,s:0,l:0};function Fo(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Xt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,jt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=jt.workingColorSpace){if(t=ml(t,1),e=Ne(e,0,1),i=Ne(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Fo(o,s,t+1/3),this.g=Fo(o,s,t),this.b=Fo(o,s,t-1/3)}return jt.toWorkingColorSpace(this,n),this}setStyle(t,e=De){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){const i=_d[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return jt.fromWorkingColorSpace(Ce.copy(this),t),Math.round(Ne(Ce.r*255,0,255))*65536+Math.round(Ne(Ce.g*255,0,255))*256+Math.round(Ne(Ce.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(Ce.copy(this),e);const i=Ce.r,n=Ce.g,s=Ce.b,o=Math.max(i,n,s),a=Math.min(i,n,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=De){jt.fromWorkingColorSpace(Ce.copy(this),t);const e=Ce.r,i=Ce.g,n=Ce.b;return t!==De?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(pr);const i=Vs(ji.h,pr.h,e),n=Vs(ji.s,pr.s,e),s=Vs(ji.l,pr.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new Xt;Xt.NAMES=_d;let Xf=0,Cn=class extends gs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=zi(),this.name="",this.blending=ss,this.side=on,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fa,this.blendDst=pa,this.blendEquation=_n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ln,this.stencilZFail=Ln,this.stencilZPass=Ln,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(i.blending=this.blending),this.side!==on&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fa&&(i.blendSrc=this.blendSrc),this.blendDst!==pa&&(i.blendDst=this.blendDst),this.blendEquation!==_n&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ln&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ln&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ln&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}};class $s extends Cn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ge=new H,mr=new Bt;class hi{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ja,this.updateRanges=[],this.gpuType=Bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)mr.fromBufferAttribute(this,e),mr.applyMatrix3(t),this.setXY(e,mr.x,mr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ri(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ee(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),n=ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),n=ee(n,this.array),s=ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ja&&(t.usage=this.usage),t}}class xd extends hi{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class yd extends hi{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Pe extends hi{constructor(t,e,i){super(new Float32Array(t),e,i)}}let $f=0;const $e=new ce,ko=new Ee,Hn=new H,He=new Js,ws=new Js,Me=new H;class di extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pd(t)?yd:xd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ut().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $e.makeRotationFromQuaternion(t),this.applyMatrix4($e),this}rotateX(t){return $e.makeRotationX(t),this.applyMatrix4($e),this}rotateY(t){return $e.makeRotationY(t),this.applyMatrix4($e),this}rotateZ(t){return $e.makeRotationZ(t),this.applyMatrix4($e),this}translate(t,e,i){return $e.makeTranslation(t,e,i),this.applyMatrix4($e),this}scale(t,e,i){return $e.makeScale(t,e,i),this.applyMatrix4($e),this}lookAt(t){return ko.lookAt(t),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hn).negate(),this.translate(Hn.x,Hn.y,Hn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(i,3))}else{for(let i=0,n=e.count;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Js);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];He.setFromBufferAttribute(s),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gl);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const i=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Me.addVectors(He.min,ws.min),He.expandByPoint(Me),Me.addVectors(He.max,ws.max),He.expandByPoint(Me)):(He.expandByPoint(ws.min),He.expandByPoint(ws.max))}He.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)Me.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Me));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Me.fromBufferAttribute(a,c),l&&(Hn.fromBufferAttribute(t,c),Me.add(Hn)),n=Math.max(n,i.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hi(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new H,l[I]=new H;const c=new H,h=new H,d=new H,u=new Bt,f=new Bt,g=new Bt,v=new H,m=new H;function p(I,T,b){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,b),u.fromBufferAttribute(s,I),f.fromBufferAttribute(s,T),g.fromBufferAttribute(s,b),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[I].add(v),a[T].add(v),a[b].add(v),l[I].add(m),l[T].add(m),l[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,T=_.length;I<T;++I){const b=_[I],P=b.start,V=b.count;for(let L=P,U=P+V;L<U;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new H,x=new H,R=new H,S=new H;function A(I){R.fromBufferAttribute(n,I),S.copy(R);const T=a[I];M.copy(T),M.sub(R.multiplyScalar(R.dot(T))).normalize(),x.crossVectors(S,T);const P=x.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,P)}for(let I=0,T=_.length;I<T;++I){const b=_[I],P=b.start,V=b.count;for(let L=P,U=P+V;L<U;L+=3)A(t.getX(L+0)),A(t.getX(L+1)),A(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new H,s=new H,o=new H,a=new H,l=new H,c=new H,h=new H,d=new H;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new hi(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new di,i=this.index.array,n=this.attributes;for(const a in n){const l=n[a],c=t(l,i);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fc=new ce,un=new vd,gr=new gl,pc=new H,vr=new H,_r=new H,xr=new H,Bo=new H,yr=new H,mc=new H,br=new H;class me extends Ee{constructor(t=new di,e=new $s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const a=this.morphTargetInfluences;if(s&&a){yr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],d=s[l];h!==0&&(Bo.fromBufferAttribute(d,t),o?yr.addScaledVector(Bo,h):yr.addScaledVector(Bo.sub(e),h))}e.add(yr)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gr.copy(i.boundingSphere),gr.applyMatrix4(s),un.copy(t.ray).recast(t.near),!(gr.containsPoint(un.origin)===!1&&(un.intersectSphere(gr,pc)===null||un.origin.distanceToSquared(pc)>(t.far-t.near)**2))&&(fc.copy(s).invert(),un.copy(t.ray).applyMatrix4(fc),!(i.boundingBox!==null&&un.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,un)))}_computeIntersections(t,e,i){let n;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,R=M;x<R;x+=3){const S=a.getX(x),A=a.getX(x+1),I=a.getX(x+2);n=Mr(this,p,t,i,c,h,d,S,A,I),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);n=Mr(this,o,t,i,c,h,d,_,M,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,R=M;x<R;x+=3){const S=x,A=x+1,I=x+2;n=Mr(this,p,t,i,c,h,d,S,A,I),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=m,M=m+1,x=m+2;n=Mr(this,o,t,i,c,h,d,_,M,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function Yf(r,t,e,i,n,s,o,a){let l;if(t.side===Be?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,t.side===on,a),l===null)return null;br.copy(a),br.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(br);return c<e.near||c>e.far?null:{distance:c,point:br.clone(),object:r}}function Mr(r,t,e,i,n,s,o,a,l,c){r.getVertexPosition(a,vr),r.getVertexPosition(l,_r),r.getVertexPosition(c,xr);const h=Yf(r,t,e,i,vr,_r,xr,mc);if(h){const d=new H;Ke.getBarycoord(mc,vr,_r,xr,d),n&&(h.uv=Ke.getInterpolatedAttribute(n,a,l,c,d,new Bt)),s&&(h.uv1=Ke.getInterpolatedAttribute(s,a,l,c,d,new Bt)),o&&(h.normal=Ke.getInterpolatedAttribute(o,a,l,c,d,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new H,materialIndex:0};Ke.getNormal(vr,_r,xr,u.normal),h.face=u,h.barycoord=d}return h}class Rn extends di{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};const a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(d,2));function g(v,m,p,_,M,x,R,S,A,I,T){const b=x/A,P=R/I,V=x/2,L=R/2,U=S/2,N=A+1,D=I+1;let $=0,G=0;const Z=new H;for(let ot=0;ot<D;ot++){const ut=ot*P-L;for(let st=0;st<N;st++){const Ht=st*b-V;Z[v]=Ht*_,Z[m]=ut*M,Z[p]=U,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[p]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(st/A),d.push(1-ot/I),$+=1}}for(let ot=0;ot<I;ot++)for(let ut=0;ut<A;ut++){const st=u+ut+N*ot,Ht=u+ut+N*(ot+1),j=u+(ut+1)+N*(ot+1),et=u+(ut+1)+N*ot;l.push(st,Ht,et),l.push(Ht,j,et),G+=6}a.addGroup(f,G,T),f+=G,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ps(r){const t={};for(const e in r){t[e]={};for(const i in r[e]){const n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ie(r){const t={};for(let e=0;e<r.length;e++){const i=ps(r[e]);for(const n in i)t[n]=i[n]}return t}function jf(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function bd(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const Kf={clone:ps,merge:Ie};var Zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends Cn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zf,this.fragmentShader=Jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Md extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Oi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ki=new H,gc=new Bt,vc=new Bt;class Ye extends Md{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,gc,vc),e.subVectors(vc,gc)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Gs*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Gn=-90,Vn=1;class Qf extends Ee{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ye(Gn,Vn,t,e);n.layers=this.layers,this.add(n);const s=new Ye(Gn,Vn,t,e);s.layers=this.layers,this.add(s);const o=new Ye(Gn,Vn,t,e);o.layers=this.layers,this.add(o);const a=new Ye(Gn,Vn,t,e);a.layers=this.layers,this.add(a);const l=new Ye(Gn,Vn,t,e);l.layers=this.layers,this.add(l);const c=new Ye(Gn,Vn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===to)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Sd extends Ue{constructor(t,e,i,n,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:hs,super(t,e,i,n,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class tp extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Sd(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:oi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Rn(5,5,5),s=new an({name:"CubemapFromEquirect",uniforms:ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Be,blending:nn});s.uniforms.tEquirect.value=e;const o=new me(n,s),a=e.minFilter;return e.minFilter===en&&(e.minFilter=oi),new Qf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}}const Oo=new H,ep=new H,ip=new Ut;let ki=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Oo.subVectors(i,e).cross(ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Oo),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||ip.getNormalMatrix(t),n=this.coplanarPoint(Oo).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}};const fn=new gl,Sr=new H;class _l{constructor(t=new ki,e=new ki,i=new ki,n=new ki,s=new ki,o=new ki){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Oi){const i=this.planes,n=t.elements,s=n[0],o=n[1],a=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],f=n[8],g=n[9],v=n[10],m=n[11],p=n[12],_=n[13],M=n[14],x=n[15];if(i[0].setComponents(l-s,u-c,m-f,x-p).normalize(),i[1].setComponents(l+s,u+c,m+f,x+p).normalize(),i[2].setComponents(l+o,u+h,m+g,x+_).normalize(),i[3].setComponents(l-o,u-h,m-g,x-_).normalize(),i[4].setComponents(l-a,u-d,m-v,x-M).normalize(),e===Oi)i[5].setComponents(l+a,u+d,m+v,x+M).normalize();else if(e===to)i[5].setComponents(a,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fn)}intersectsSprite(t){return fn.center.set(0,0,0),fn.radius=.7071067811865476,fn.applyMatrix4(t.matrixWorld),this.intersectsSphere(fn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Sr.x=n.normal.x>0?t.max.x:t.min.x,Sr.y=n.normal.y>0?t.max.y:t.min.y,Sr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function wd(){let r=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function np(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const h=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:s,update:o}}class vs extends di{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const _=p*u-o;for(let M=0;M<c;M++){const x=M*d-s;g.push(x,-_,0),v.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){const M=_+c*p,x=_+c*(p+1),R=_+1+c*(p+1),S=_+1+c*p;f.push(M,x,S),f.push(x,R,S)}this.setIndex(f),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vs(t.width,t.height,t.widthSegments,t.heightSegments)}}var sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rp=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hp=`#ifdef USE_AOMAP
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
#endif`,dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vp=`#ifdef USE_IRIDESCENCE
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
#endif`,_p=`#ifdef USE_BUMPMAP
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ap=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Cp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Rp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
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
}`,Xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Kp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,em=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,im=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,nm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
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
#endif`,ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Gm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,$m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sg=`uniform sampler2D t2D;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`#include <common>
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
}`,hg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,dg=`#define DISTANCE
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
}`,ug=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`uniform float scale;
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
}`,gg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,_g=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,yg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,bg=`#define MATCAP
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
}`,Mg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,wg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Eg=`#define PHONG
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
}`,Tg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ag=`#define STANDARD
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
}`,Cg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Rg=`#define TOON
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
}`,Pg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Lg=`uniform float size;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ng=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ug=`uniform float rotation;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:sp,alphahash_pars_fragment:rp,alphamap_fragment:op,alphamap_pars_fragment:ap,alphatest_fragment:lp,alphatest_pars_fragment:cp,aomap_fragment:hp,aomap_pars_fragment:dp,batching_pars_vertex:up,batching_vertex:fp,begin_vertex:pp,beginnormal_vertex:mp,bsdfs:gp,iridescence_fragment:vp,bumpmap_pars_fragment:_p,clipping_planes_fragment:xp,clipping_planes_pars_fragment:yp,clipping_planes_pars_vertex:bp,clipping_planes_vertex:Mp,color_fragment:Sp,color_pars_fragment:wp,color_pars_vertex:Ep,color_vertex:Tp,common:Ap,cube_uv_reflection_fragment:Cp,defaultnormal_vertex:Rp,displacementmap_pars_vertex:Pp,displacementmap_vertex:Lp,emissivemap_fragment:Ip,emissivemap_pars_fragment:Dp,colorspace_fragment:Np,colorspace_pars_fragment:Up,envmap_fragment:Fp,envmap_common_pars_fragment:kp,envmap_pars_fragment:Bp,envmap_pars_vertex:Op,envmap_physical_pars_fragment:Kp,envmap_vertex:zp,fog_vertex:Hp,fog_pars_vertex:Gp,fog_fragment:Vp,fog_pars_fragment:Wp,gradientmap_pars_fragment:qp,lightmap_pars_fragment:Xp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:Yp,lights_pars_begin:jp,lights_toon_fragment:Zp,lights_toon_pars_fragment:Jp,lights_phong_fragment:Qp,lights_phong_pars_fragment:tm,lights_physical_fragment:em,lights_physical_pars_fragment:im,lights_fragment_begin:nm,lights_fragment_maps:sm,lights_fragment_end:rm,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:cm,map_fragment:hm,map_pars_fragment:dm,map_particle_fragment:um,map_particle_pars_fragment:fm,metalnessmap_fragment:pm,metalnessmap_pars_fragment:mm,morphinstance_vertex:gm,morphcolor_vertex:vm,morphnormal_vertex:_m,morphtarget_pars_vertex:xm,morphtarget_vertex:ym,normal_fragment_begin:bm,normal_fragment_maps:Mm,normal_pars_fragment:Sm,normal_pars_vertex:wm,normal_vertex:Em,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Pm,opaque_fragment:Lm,packing:Im,premultiplied_alpha_fragment:Dm,project_vertex:Nm,dithering_fragment:Um,dithering_pars_fragment:Fm,roughnessmap_fragment:km,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:zm,shadowmap_vertex:Hm,shadowmask_pars_fragment:Gm,skinbase_vertex:Vm,skinning_pars_vertex:Wm,skinning_vertex:qm,skinnormal_vertex:Xm,specularmap_fragment:$m,specularmap_pars_fragment:Ym,tonemapping_fragment:jm,tonemapping_pars_fragment:Km,transmission_fragment:Zm,transmission_pars_fragment:Jm,uv_pars_fragment:Qm,uv_pars_vertex:tg,uv_vertex:eg,worldpos_vertex:ig,background_vert:ng,background_frag:sg,backgroundCube_vert:rg,backgroundCube_frag:og,cube_vert:ag,cube_frag:lg,depth_vert:cg,depth_frag:hg,distanceRGBA_vert:dg,distanceRGBA_frag:ug,equirect_vert:fg,equirect_frag:pg,linedashed_vert:mg,linedashed_frag:gg,meshbasic_vert:vg,meshbasic_frag:_g,meshlambert_vert:xg,meshlambert_frag:yg,meshmatcap_vert:bg,meshmatcap_frag:Mg,meshnormal_vert:Sg,meshnormal_frag:wg,meshphong_vert:Eg,meshphong_frag:Tg,meshphysical_vert:Ag,meshphysical_frag:Cg,meshtoon_vert:Rg,meshtoon_frag:Pg,points_vert:Lg,points_frag:Ig,shadow_vert:Dg,shadow_frag:Ng,sprite_vert:Ug,sprite_frag:Fg},at={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},vi={basic:{uniforms:Ie([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Ie([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Xt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Ie([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Ie([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Ie([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Xt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Ie([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Ie([at.points,at.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Ie([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Ie([at.common,at.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Ie([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Ie([at.sprite,at.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Ie([at.common,at.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Ie([at.lights,at.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};vi.physical={uniforms:Ie([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const wr={r:0,b:0,g:0},pn=new Ze,kg=new ce;function Bg(r,t,e,i,n,s,o){const a=new Xt(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function g(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function v(_){let M=!1;const x=g(_);x===null?p(a,l):x&&x.isColor&&(p(x,1),M=!0);const R=r.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(r.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(_,M){const x=g(M);x&&(x.isCubeTexture||x.mapping===fo)?(h===void 0&&(h=new me(new Rn(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:ps(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),pn.copy(M.backgroundRotation),pn.x*=-1,pn.y*=-1,pn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(pn.y*=-1,pn.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kg.makeRotationFromEuler(pn)),h.material.toneMapped=jt.getTransfer(x.colorSpace)!==ie,(d!==x||u!==x.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new me(new vs(2,2),new an({name:"BackgroundMaterial",uniforms:ps(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=jt.getTransfer(x.colorSpace)!==ie,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,f=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,M){_.getRGB(wr,bd(r)),i.buffers.color.setClear(wr.r,wr.g,wr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:v,addToRenderList:m}}function Og(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,o=!1;function a(b,P,V,L,U){let N=!1;const D=d(L,V,P);s!==D&&(s=D,c(s.object)),N=f(b,L,V,U),N&&g(b,L,V,U),U!==null&&t.update(U,r.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,x(b,P,V,L),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return r.createVertexArray()}function c(b){return r.bindVertexArray(b)}function h(b){return r.deleteVertexArray(b)}function d(b,P,V){const L=V.wireframe===!0;let U=i[b.id];U===void 0&&(U={},i[b.id]=U);let N=U[P.id];N===void 0&&(N={},U[P.id]=N);let D=N[L];return D===void 0&&(D=u(l()),N[L]=D),D}function u(b){const P=[],V=[],L=[];for(let U=0;U<e;U++)P[U]=0,V[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:L,object:b,attributes:{},index:null}}function f(b,P,V,L){const U=s.attributes,N=P.attributes;let D=0;const $=V.getAttributes();for(const G in $)if($[G].location>=0){const ot=U[G];let ut=N[G];if(ut===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),ot===void 0||ot.attribute!==ut||ut&&ot.data!==ut.data)return!0;D++}return s.attributesNum!==D||s.index!==L}function g(b,P,V,L){const U={},N=P.attributes;let D=0;const $=V.getAttributes();for(const G in $)if($[G].location>=0){let ot=N[G];ot===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor));const ut={};ut.attribute=ot,ot&&ot.data&&(ut.data=ot.data),U[G]=ut,D++}s.attributes=U,s.attributesNum=D,s.index=L}function v(){const b=s.newAttributes;for(let P=0,V=b.length;P<V;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){const V=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;V[b]=1,L[b]===0&&(r.enableVertexAttribArray(b),L[b]=1),U[b]!==P&&(r.vertexAttribDivisor(b,P),U[b]=P)}function _(){const b=s.newAttributes,P=s.enabledAttributes;for(let V=0,L=P.length;V<L;V++)P[V]!==b[V]&&(r.disableVertexAttribArray(V),P[V]=0)}function M(b,P,V,L,U,N,D){D===!0?r.vertexAttribIPointer(b,P,V,U,N):r.vertexAttribPointer(b,P,V,L,U,N)}function x(b,P,V,L){v();const U=L.attributes,N=V.getAttributes(),D=P.defaultAttributeValues;for(const $ in N){const G=N[$];if(G.location>=0){let Z=U[$];if(Z===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){const ot=Z.normalized,ut=Z.itemSize,st=t.get(Z);if(st===void 0)continue;const Ht=st.buffer,j=st.type,et=st.bytesPerElement,yt=j===r.INT||j===r.UNSIGNED_INT||Z.gpuType===cl;if(Z.isInterleavedBufferAttribute){const lt=Z.data,Rt=lt.stride,It=Z.offset;if(lt.isInstancedInterleavedBuffer){for(let zt=0;zt<G.locationSize;zt++)p(G.location+zt,lt.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let zt=0;zt<G.locationSize;zt++)m(G.location+zt);r.bindBuffer(r.ARRAY_BUFFER,Ht);for(let zt=0;zt<G.locationSize;zt++)M(G.location+zt,ut/G.locationSize,j,ot,Rt*et,(It+ut/G.locationSize*zt)*et,yt)}else{if(Z.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)p(G.location+lt,Z.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let lt=0;lt<G.locationSize;lt++)m(G.location+lt);r.bindBuffer(r.ARRAY_BUFFER,Ht);for(let lt=0;lt<G.locationSize;lt++)M(G.location+lt,ut/G.locationSize,j,ot,ut*et,ut/G.locationSize*lt*et,yt)}}else if(D!==void 0){const ot=D[$];if(ot!==void 0)switch(ot.length){case 2:r.vertexAttrib2fv(G.location,ot);break;case 3:r.vertexAttrib3fv(G.location,ot);break;case 4:r.vertexAttrib4fv(G.location,ot);break;default:r.vertexAttrib1fv(G.location,ot)}}}}_()}function R(){I();for(const b in i){const P=i[b];for(const V in P){const L=P[V];for(const U in L)h(L[U].object),delete L[U];delete P[V]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;const P=i[b.id];for(const V in P){const L=P[V];for(const U in L)h(L[U].object),delete L[U];delete P[V]}delete i[b.id]}function A(b){for(const P in i){const V=i[P];if(V[b.id]===void 0)continue;const L=V[b.id];for(const U in L)h(L[U].object),delete L[U];delete V[b.id]}}function I(){T(),o=!0,s!==n&&(s=n,c(s.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function zg(r,t,e){let i;function n(c){i=c}function s(c,h){r.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(r.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Hg(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(A){return!(A!==ai&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const I=A===Zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Gi&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Bi&&!I)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:R,maxSamples:S}}function Gg(r){const t=this;let e=null,i=0,n=!1,s=!1;const o=new ki,a=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=r.get(d);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{const _=s?0:i,M=_*4;let x=p.clippingState||null;l.value=x,x=h(g,u,M,f);for(let R=0;R!==M;++R)x[R]=e[R];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=f;M!==v;++M,x+=4)o.copy(d[M]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Vg(r){let t=new WeakMap;function e(o,a){return a===Ma?o.mapping=hs:a===Sa&&(o.mapping=ds),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ma||a===Sa)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new tp(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){const a=o.target;a.removeEventListener("dispose",n);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class Ed extends Md{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ts=4,_c=[.125,.215,.35,.446,.526,.582],xn=20,zo=new Ed,xc=new Xt;let Ho=null,Go=0,Vo=0,Wo=!1;const vn=(1+Math.sqrt(5))/2,Wn=1/vn,yc=[new H(-vn,Wn,0),new H(vn,Wn,0),new H(-Wn,0,vn),new H(Wn,0,vn),new H(0,vn,-Wn),new H(0,vn,Wn),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)];class bc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Ho=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),Wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ho,Go,Vo),this._renderer.xr.enabled=Wo,t.scissorTest=!1,Er(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hs||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ho=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),Wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:Zs,format:ai,colorSpace:ms,depthBuffer:!1},n=Mc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mc(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wg(s)),this._blurMaterial=qg(s,t,e)}return n}_compileMaterial(t){const e=new me(this._lodPlanes[0],t);this._renderer.compile(e,zo)}_sceneToCubeUV(t,e,i,n){const a=new Ye(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(xc),h.toneMapping=sn,h.autoClear=!1;const f=new $s({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),g=new me(new Rn,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(xc),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const M=this._cubeSize;Er(n,_*M,p>2?M:0,M,M),h.setRenderTarget(n),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===hs||t.mapping===ds;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sc());const s=n?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Er(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,zo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=yc[(n-s-1)%yc.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,n,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new me(this._lodPlanes[n],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*xn-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):xn;m>xn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xn}`);const p=[];let _=0;for(let A=0;A<xn;++A){const I=A/v,T=Math.exp(-I*I/2);p.push(T),A===0?_+=T:A<m&&(_+=2*T)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-i;const x=this._sizeLods[n],R=3*x*(n>M-ts?n-M+ts:0),S=4*(this._cubeSize-x);Er(e,R,S,3*x,2*x),l.setRenderTarget(e),l.render(d,zo)}}function Wg(r){const t=[],e=[],i=[];let n=r;const s=r-ts+1+_c.length;for(let o=0;o<s;o++){const a=Math.pow(2,n);e.push(a);let l=1/a;o>r-ts?l=_c[o-r+ts-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),M=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let S=0;S<f;S++){const A=S%3*2/3-1,I=S>2?0:-1,T=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];_.set(T,v*g*S),M.set(u,m*g*S);const b=[S,S,S,S,S,S];x.set(b,p*g*S)}const R=new di;R.setAttribute("position",new hi(_,v)),R.setAttribute("uv",new hi(M,m)),R.setAttribute("faceIndex",new hi(x,p)),t.push(R),n>ts&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Mc(r,t,e){const i=new En(r,t,e);return i.texture.mapping=fo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Er(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function qg(r,t,e){const i=new Float32Array(xn),n=new H(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:xn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:nn,depthTest:!1,depthWrite:!1})}function Sc(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:nn,depthTest:!1,depthWrite:!1})}function wc(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nn,depthTest:!1,depthWrite:!1})}function xl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Xg(r){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ma||l===Sa,h=l===hs||l===ds;if(c||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new bc(r)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new bc(r)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function n(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function $g(r){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&ks("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Yg(r,t,e,i){const n={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}u.removeEventListener("dispose",o),delete n[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return n[u.id]===!0||(u.addEventListener("dispose",o),n[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],r.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],r.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let M=0,x=_.length;M<x;M+=3){const R=_[M+0],S=_[M+1],A=_[M+2];u.push(R,S,S,A,A,R)}}else if(g!==void 0){const _=g.array;v=g.version;for(let M=0,x=_.length/3-1;M<x;M+=3){const R=M+0,S=M+1,A=M+2;u.push(R,S,S,A,A,R)}}else return;const m=new(pd(u)?yd:xd)(u,1);m.version=v;const p=s.get(d);p&&t.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function jg(r,t,e){let i;function n(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,f){r.drawElements(i,f,s,u*o),e.update(f,i,1)}function c(u,f,g){g!==0&&(r.drawElementsInstanced(i,f,s,u*o,g),e.update(f,i,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function d(u,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,u,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Kg(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Zg(r,t,e){const i=new WeakMap,n=new ue;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==d){let b=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var f=b;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let R=a.attributes.position.count*x,S=1;R>t.maxTextureSize&&(S=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const A=new Float32Array(R*S*4*d),I=new gd(A,R,S,d);I.type=Bi,I.needsUpdate=!0;const T=x*4;for(let P=0;P<d;P++){const V=p[P],L=_[P],U=M[P],N=R*S*4*P;for(let D=0;D<V.count;D++){const $=D*T;g===!0&&(n.fromBufferAttribute(V,D),A[N+$+0]=n.x,A[N+$+1]=n.y,A[N+$+2]=n.z,A[N+$+3]=0),v===!0&&(n.fromBufferAttribute(L,D),A[N+$+4]=n.x,A[N+$+5]=n.y,A[N+$+6]=n.z,A[N+$+7]=0),m===!0&&(n.fromBufferAttribute(U,D),A[N+$+8]=n.x,A[N+$+9]=n.y,A[N+$+10]=n.z,A[N+$+11]=U.itemSize===4?n.w:1)}}u={count:d,texture:I,size:new Bt(R,S)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Jg(r,t,e,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function o(){n=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class Td extends Ue{constructor(t,e,i,n,s,o,a,l,c,h=rs){if(h!==rs&&h!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===rs&&(i=wn),i===void 0&&h===fs&&(i=us),super(null,n,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ci,this.minFilter=l!==void 0?l:ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Ad=new Ue,Ec=new Td(1,1),Cd=new gd,Rd=new Bf,Pd=new Sd,Tc=[],Ac=[],Cc=new Float32Array(16),Rc=new Float32Array(9),Pc=new Float32Array(4);function _s(r,t,e){const i=r[0];if(i<=0||i>0)return r;const n=t*e;let s=Tc[n];if(s===void 0&&(s=new Float32Array(n),Tc[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function ye(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function be(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function mo(r,t){let e=Ac[t];e===void 0&&(e=new Int32Array(t),Ac[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Qg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function t0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;r.uniform2fv(this.addr,t),be(e,t)}}function e0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;r.uniform3fv(this.addr,t),be(e,t)}}function i0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;r.uniform4fv(this.addr,t),be(e,t)}}function n0(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(ye(e,i))return;Pc.set(i),r.uniformMatrix2fv(this.addr,!1,Pc),be(e,i)}}function s0(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(ye(e,i))return;Rc.set(i),r.uniformMatrix3fv(this.addr,!1,Rc),be(e,i)}}function r0(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(ye(e,i))return;Cc.set(i),r.uniformMatrix4fv(this.addr,!1,Cc),be(e,i)}}function o0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function a0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;r.uniform2iv(this.addr,t),be(e,t)}}function l0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;r.uniform3iv(this.addr,t),be(e,t)}}function c0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;r.uniform4iv(this.addr,t),be(e,t)}}function h0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function d0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;r.uniform2uiv(this.addr,t),be(e,t)}}function u0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;r.uniform3uiv(this.addr,t),be(e,t)}}function f0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;r.uniform4uiv(this.addr,t),be(e,t)}}function p0(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(Ec.compareFunction=fd,s=Ec):s=Ad,e.setTexture2D(t||s,n)}function m0(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Rd,n)}function g0(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Pd,n)}function v0(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Cd,n)}function _0(r){switch(r){case 5126:return Qg;case 35664:return t0;case 35665:return e0;case 35666:return i0;case 35674:return n0;case 35675:return s0;case 35676:return r0;case 5124:case 35670:return o0;case 35667:case 35671:return a0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return h0;case 36294:return d0;case 36295:return u0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return v0}}function x0(r,t){r.uniform1fv(this.addr,t)}function y0(r,t){const e=_s(t,this.size,2);r.uniform2fv(this.addr,e)}function b0(r,t){const e=_s(t,this.size,3);r.uniform3fv(this.addr,e)}function M0(r,t){const e=_s(t,this.size,4);r.uniform4fv(this.addr,e)}function S0(r,t){const e=_s(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function w0(r,t){const e=_s(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function E0(r,t){const e=_s(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function T0(r,t){r.uniform1iv(this.addr,t)}function A0(r,t){r.uniform2iv(this.addr,t)}function C0(r,t){r.uniform3iv(this.addr,t)}function R0(r,t){r.uniform4iv(this.addr,t)}function P0(r,t){r.uniform1uiv(this.addr,t)}function L0(r,t){r.uniform2uiv(this.addr,t)}function I0(r,t){r.uniform3uiv(this.addr,t)}function D0(r,t){r.uniform4uiv(this.addr,t)}function N0(r,t,e){const i=this.cache,n=t.length,s=mo(e,n);ye(i,s)||(r.uniform1iv(this.addr,s),be(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Ad,s[o])}function U0(r,t,e){const i=this.cache,n=t.length,s=mo(e,n);ye(i,s)||(r.uniform1iv(this.addr,s),be(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Rd,s[o])}function F0(r,t,e){const i=this.cache,n=t.length,s=mo(e,n);ye(i,s)||(r.uniform1iv(this.addr,s),be(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Pd,s[o])}function k0(r,t,e){const i=this.cache,n=t.length,s=mo(e,n);ye(i,s)||(r.uniform1iv(this.addr,s),be(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Cd,s[o])}function B0(r){switch(r){case 5126:return x0;case 35664:return y0;case 35665:return b0;case 35666:return M0;case 35674:return S0;case 35675:return w0;case 35676:return E0;case 5124:case 35670:return T0;case 35667:case 35671:return A0;case 35668:case 35672:return C0;case 35669:case 35673:return R0;case 5125:return P0;case 36294:return L0;case 36295:return I0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return k0}}class O0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_0(e.type)}}class z0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B0(e.type)}}class H0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,o=n.length;s!==o;++s){const a=n[s];a.setValue(t,e[a.id],i)}}}const qo=/(\w+)(\])?(\[|\.)?/g;function Lc(r,t){r.seq.push(t),r.map[t.id]=t}function G0(r,t,e){const i=r.name,n=i.length;for(qo.lastIndex=0;;){const s=qo.exec(i),o=qo.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Lc(e,c===void 0?new O0(a,r,t):new z0(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new H0(a),Lc(e,d)),e=d}}}class Yr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);G0(s,o,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const o=t[n];o.id in e&&i.push(o)}return i}}function Ic(r,t,e){const i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}const V0=37297;let W0=0;function q0(r,t){const e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Dc=new Ut;function X0(r){jt._getMatrix(Dc,jt.workingColorSpace,r);const t=`mat3( ${Dc.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(r)){case po:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Nc(r,t,e){const i=r.getShaderParameter(t,r.COMPILE_STATUS),n=r.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+q0(r.getShaderSource(t),o)}else return n}function $0(r,t){const e=X0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Y0(r,t){let e;switch(t){case Ku:e="Linear";break;case Zu:e="Reinhard";break;case Ju:e="Cineon";break;case Qu:e="ACESFilmic";break;case ef:e="AgX";break;case td:e="Neutral";break;case tf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Tr=new H;function j0(){jt.getLuminanceCoefficients(Tr);const r=Tr.x.toFixed(4),t=Tr.y.toFixed(4),e=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function Z0(r){const t=[];for(const e in r){const i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function J0(r,t){const e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=r.getActiveAttrib(t,n),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Bs(r){return r!==""}function Uc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(r){return r.replace(Q0,ev)}const tv=new Map;function ev(r,t){let e=kt[t];if(e===void 0){const i=tv.get(t);if(i!==void 0)e=kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return tl(e)}const iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kc(r){return r.replace(iv,nv)}function nv(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Bc(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sv(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Zh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Jh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Fi&&(t="SHADOWMAP_TYPE_VSM"),t}function rv(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case hs:case ds:t="ENVMAP_TYPE_CUBE";break;case fo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ov(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ds:t="ENVMAP_MODE_REFRACTION";break}return t}function av(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Qh:t="ENVMAP_BLENDING_MULTIPLY";break;case Yu:t="ENVMAP_BLENDING_MIX";break;case ju:t="ENVMAP_BLENDING_ADD";break}return t}function lv(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function cv(r,t,e,i){const n=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=sv(e),c=rv(e),h=ov(e),d=av(e),u=lv(e),f=K0(e),g=Z0(s),v=n.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bs).join(`
`),p.length>0&&(p+=`
`)):(m=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),p=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==sn?"#define TONE_MAPPING":"",e.toneMapping!==sn?kt.tonemapping_pars_fragment:"",e.toneMapping!==sn?Y0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,$0("linearToOutputTexel",e.outputColorSpace),j0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bs).join(`
`)),o=tl(o),o=Uc(o,e),o=Fc(o,e),a=tl(a),a=Uc(a,e),a=Fc(a,e),o=kc(o),a=kc(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=_+m+o,x=_+p+a,R=Ic(n,n.VERTEX_SHADER,M),S=Ic(n,n.FRAGMENT_SHADER,x);n.attachShader(v,R),n.attachShader(v,S),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function A(P){if(r.debug.checkShaderErrors){const V=n.getProgramInfoLog(v).trim(),L=n.getShaderInfoLog(R).trim(),U=n.getShaderInfoLog(S).trim();let N=!0,D=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(N=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,R,S);else{const $=Nc(n,R,"vertex"),G=Nc(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+$+`
`+G)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(L===""||U==="")&&(D=!1);D&&(P.diagnostics={runnable:N,programLog:V,vertexShader:{log:L,prefix:m},fragmentShader:{log:U,prefix:p}})}n.deleteShader(R),n.deleteShader(S),I=new Yr(n,v),T=J0(n,v)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=n.getProgramParameter(v,V0)),b},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=S,this}let hv=0;class dv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new uv(t),e.set(t,i)),i}}class uv{constructor(t){this.id=hv++,this.code=t,this.usedTimes=0}}function fv(r,t,e,i,n,s,o){const a=new vl,l=new dv,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,b,P,V,L){const U=V.fog,N=L.geometry,D=T.isMeshStandardMaterial?V.environment:null,$=(T.isMeshStandardMaterial?e:t).get(T.envMap||D),G=$&&$.mapping===fo?$.image.height:null,Z=g[T.type];T.precision!==null&&(f=n.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));const ot=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ut=ot!==void 0?ot.length:0;let st=0;N.morphAttributes.position!==void 0&&(st=1),N.morphAttributes.normal!==void 0&&(st=2),N.morphAttributes.color!==void 0&&(st=3);let Ht,j,et,yt;if(Z){const te=vi[Z];Ht=te.vertexShader,j=te.fragmentShader}else Ht=T.vertexShader,j=T.fragmentShader,l.update(T),et=l.getVertexShaderID(T),yt=l.getFragmentShaderID(T);const lt=r.getRenderTarget(),Rt=r.state.buffers.depth.getReversed(),It=L.isInstancedMesh===!0,zt=L.isBatchedMesh===!0,he=!!T.map,$t=!!T.matcap,fe=!!$,z=!!T.aoMap,qe=!!T.lightMap,Gt=!!T.bumpMap,Vt=!!T.normalMap,At=!!T.displacementMap,re=!!T.emissiveMap,Tt=!!T.metalnessMap,C=!!T.roughnessMap,w=T.anisotropy>0,W=T.clearcoat>0,J=T.dispersion>0,tt=T.iridescence>0,K=T.sheen>0,wt=T.transmission>0,dt=w&&!!T.anisotropyMap,gt=W&&!!T.clearcoatMap,Yt=W&&!!T.clearcoatNormalMap,it=W&&!!T.clearcoatRoughnessMap,_t=tt&&!!T.iridescenceMap,Ct=tt&&!!T.iridescenceThicknessMap,Pt=K&&!!T.sheenColorMap,xt=K&&!!T.sheenRoughnessMap,Wt=!!T.specularMap,Ft=!!T.specularColorMap,ne=!!T.specularIntensityMap,F=wt&&!!T.transmissionMap,ht=wt&&!!T.thicknessMap,Y=!!T.gradientMap,Q=!!T.alphaMap,mt=T.alphaTest>0,ft=!!T.alphaHash,Dt=!!T.extensions;let de=sn;T.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(de=r.toneMapping);const Te={shaderID:Z,shaderType:T.type,shaderName:T.name,vertexShader:Ht,fragmentShader:j,defines:T.defines,customVertexShaderID:et,customFragmentShaderID:yt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:zt,batchingColor:zt&&L._colorsTexture!==null,instancing:It,instancingColor:It&&L.instanceColor!==null,instancingMorph:It&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:lt===null?r.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:ms,alphaToCoverage:!!T.alphaToCoverage,map:he,matcap:$t,envMap:fe,envMapMode:fe&&$.mapping,envMapCubeUVHeight:G,aoMap:z,lightMap:qe,bumpMap:Gt,normalMap:Vt,displacementMap:u&&At,emissiveMap:re,normalMapObjectSpace:Vt&&T.normalMapType===of,normalMapTangentSpace:Vt&&T.normalMapType===ud,metalnessMap:Tt,roughnessMap:C,anisotropy:w,anisotropyMap:dt,clearcoat:W,clearcoatMap:gt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:it,dispersion:J,iridescence:tt,iridescenceMap:_t,iridescenceThicknessMap:Ct,sheen:K,sheenColorMap:Pt,sheenRoughnessMap:xt,specularMap:Wt,specularColorMap:Ft,specularIntensityMap:ne,transmission:wt,transmissionMap:F,thicknessMap:ht,gradientMap:Y,opaque:T.transparent===!1&&T.blending===ss&&T.alphaToCoverage===!1,alphaMap:Q,alphaTest:mt,alphaHash:ft,combine:T.combine,mapUv:he&&v(T.map.channel),aoMapUv:z&&v(T.aoMap.channel),lightMapUv:qe&&v(T.lightMap.channel),bumpMapUv:Gt&&v(T.bumpMap.channel),normalMapUv:Vt&&v(T.normalMap.channel),displacementMapUv:At&&v(T.displacementMap.channel),emissiveMapUv:re&&v(T.emissiveMap.channel),metalnessMapUv:Tt&&v(T.metalnessMap.channel),roughnessMapUv:C&&v(T.roughnessMap.channel),anisotropyMapUv:dt&&v(T.anisotropyMap.channel),clearcoatMapUv:gt&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:xt&&v(T.sheenRoughnessMap.channel),specularMapUv:Wt&&v(T.specularMap.channel),specularColorMapUv:Ft&&v(T.specularColorMap.channel),specularIntensityMapUv:ne&&v(T.specularIntensityMap.channel),transmissionMapUv:F&&v(T.transmissionMap.channel),thicknessMapUv:ht&&v(T.thicknessMap.channel),alphaMapUv:Q&&v(T.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Vt||w),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(he||Q),fog:!!U,useFog:T.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Rt,skinning:L.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:st,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:de,decodeVideoTexture:he&&T.map.isVideoTexture===!0&&jt.getTransfer(T.map.colorSpace)===ie,decodeVideoTextureEmissive:re&&T.emissiveMap.isVideoTexture===!0&&jt.getTransfer(T.emissiveMap.colorSpace)===ie,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===xi,flipSided:T.side===Be,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Dt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&T.extensions.multiDraw===!0||zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function p(T){const b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(const P in T.defines)b.push(P),b.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(_(b,T),M(b,T),b.push(r.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function _(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function M(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){const b=g[T.type];let P;if(b){const V=vi[b];P=Kf.clone(V.uniforms)}else P=T.uniforms;return P}function R(T,b){let P;for(let V=0,L=h.length;V<L;V++){const U=h[V];if(U.cacheKey===b){P=U,++P.usedTimes;break}}return P===void 0&&(P=new cv(r,b,T,s),h.push(P)),P}function S(T){if(--T.usedTimes===0){const b=h.indexOf(T);h[b]=h[h.length-1],h.pop(),T.destroy()}}function A(T){l.remove(T)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:I}}function pv(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function mv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Oc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function zc(){const r=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(d,u,f,g,v,m){let p=r[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},r[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function a(d,u,f,g,v,m){const p=o(d,u,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(d,u,f,g,v,m){const p=o(d,u,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||mv),i.length>1&&i.sort(u||Oc),n.length>1&&n.sort(u||Oc)}function h(){for(let d=t,u=r.length;d<u;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:a,unshift:l,finish:h,sort:c}}function gv(){let r=new WeakMap;function t(i,n){const s=r.get(i);let o;return s===void 0?(o=new zc,r.set(i,[o])):n>=s.length?(o=new zc,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function vv(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Xt};break;case"SpotLight":e={position:new H,direction:new H,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new H,halfWidth:new H,halfHeight:new H};break}return r[t.id]=e,e}}}function _v(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let xv=0;function yv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function bv(r){const t=new vv,e=_v(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);const n=new H,s=new ce,o=new ce;function a(c){let h=0,d=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,M=0,x=0,R=0,S=0,A=0;c.sort(yv);for(let T=0,b=c.length;T<b;T++){const P=c[T],V=P.color,L=P.intensity,U=P.distance,N=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=V.r*L,d+=V.g*L,u+=V.b*L;else if(P.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(P.sh.coefficients[D],L);A++}else if(P.isDirectionalLight){const D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,G=e.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=N,i.directionalShadowMatrix[f]=P.shadow.matrix,_++}i.directional[f]=D,f++}else if(P.isSpotLight){const D=t.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(V).multiplyScalar(L),D.distance=U,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,i.spot[v]=D;const $=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,$.updateMatrices(P),P.castShadow&&S++),i.spotLightMatrix[v]=$.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=N,x++}v++}else if(P.isRectAreaLight){const D=t.get(P);D.color.copy(V).multiplyScalar(L),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=D,m++}else if(P.isPointLight){const D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){const $=P.shadow,G=e.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=D,g++}else if(P.isHemisphereLight){const D=t.get(P);D.skyColor.copy(P.color).multiplyScalar(L),D.groundColor.copy(P.groundColor).multiplyScalar(L),i.hemi[p]=D,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==_||I.numPointShadows!==M||I.numSpotShadows!==x||I.numSpotMaps!==R||I.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+R-S,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=A,I.directionalLength=f,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=_,I.numPointShadows=M,I.numSpotShadows=x,I.numSpotMaps=R,I.numLightProbes=A,i.version=xv++)}function l(c,h){let d=0,u=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const M=c[p];if(M.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),d++}else if(M.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const x=i.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function Hc(r){const t=new bv(r),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Mv(r){let t=new WeakMap;function e(n,s=0){const o=t.get(n);let a;return o===void 0?(a=new Hc(r),t.set(n,[a])):s>=o.length?(a=new Hc(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class Sv extends Cn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wv extends Cn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Av(r,t,e){let i=new _l;const n=new Bt,s=new Bt,o=new ue,a=new Sv({depthPacking:rf}),l=new wv,c={},h=e.maxTextureSize,d={[on]:Be,[Be]:on,[xi]:xi},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Ev,fragmentShader:Tv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new di;g.setAttribute("position",new hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new me(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zh;let p=this.type;this.render=function(S,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const T=r.getRenderTarget(),b=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),V=r.state;V.setBlending(nn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const L=p!==Fi&&this.type===Fi,U=p===Fi&&this.type!==Fi;for(let N=0,D=S.length;N<D;N++){const $=S[N],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);const Z=G.getFrameExtents();if(n.multiply(Z),s.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/Z.x),n.x=s.x*Z.x,G.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/Z.y),n.y=s.y*Z.y,G.mapSize.y=s.y)),G.map===null||L===!0||U===!0){const ut=this.type!==Fi?{minFilter:ci,magFilter:ci}:{};G.map!==null&&G.map.dispose(),G.map=new En(n.x,n.y,ut),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();const ot=G.getViewportCount();for(let ut=0;ut<ot;ut++){const st=G.getViewport(ut);o.set(s.x*st.x,s.y*st.y,s.x*st.z,s.y*st.w),V.viewport(o),G.updateMatrices($,ut),i=G.getFrustum(),x(A,I,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===Fi&&_(G,I),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(T,b,P)};function _(S,A){const I=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new En(n.x,n.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(A,null,I,u,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(A,null,I,f,v,null)}function M(S,A,I,T){let b=null;const P=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)b=P;else if(b=I.isPointLight===!0?l:a,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const V=b.uuid,L=A.uuid;let U=c[V];U===void 0&&(U={},c[V]=U);let N=U[L];N===void 0&&(N=b.clone(),U[L]=N,A.addEventListener("dispose",R)),b=N}if(b.visible=A.visible,b.wireframe=A.wireframe,T===Fi?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:d[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const V=r.properties.get(b);V.light=I}return b}function x(S,A,I,T,b){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Fi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);const L=t.update(S),U=S.material;if(Array.isArray(U)){const N=L.groups;for(let D=0,$=N.length;D<$;D++){const G=N[D],Z=U[G.materialIndex];if(Z&&Z.visible){const ot=M(S,Z,T,b);S.onBeforeShadow(r,S,A,I,L,ot,G),r.renderBufferDirect(I,null,L,ot,S,G),S.onAfterShadow(r,S,A,I,L,ot,G)}}}else if(U.visible){const N=M(S,U,T,b);S.onBeforeShadow(r,S,A,I,L,N,null),r.renderBufferDirect(I,null,L,N,S,null),S.onAfterShadow(r,S,A,I,L,N,null)}}const V=S.children;for(let L=0,U=V.length;L<U;L++)x(V[L],A,I,T,b)}function R(S){S.target.removeEventListener("dispose",R);for(const I in c){const T=c[I],b=S.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}const Cv={[ma]:ga,[va]:ya,[_a]:ba,[cs]:xa,[ga]:ma,[ya]:va,[ba]:_a,[xa]:cs};function Rv(r,t){function e(){let F=!1;const ht=new ue;let Y=null;const Q=new ue(0,0,0,0);return{setMask:function(mt){Y!==mt&&!F&&(r.colorMask(mt,mt,mt,mt),Y=mt)},setLocked:function(mt){F=mt},setClear:function(mt,ft,Dt,de,Te){Te===!0&&(mt*=de,ft*=de,Dt*=de),ht.set(mt,ft,Dt,de),Q.equals(ht)===!1&&(r.clearColor(mt,ft,Dt,de),Q.copy(ht))},reset:function(){F=!1,Y=null,Q.set(-1,0,0,0)}}}function i(){let F=!1,ht=!1,Y=null,Q=null,mt=null;return{setReversed:function(ft){if(ht!==ft){const Dt=t.get("EXT_clip_control");ht?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);const de=mt;mt=null,this.setClear(de)}ht=ft},getReversed:function(){return ht},setTest:function(ft){ft?lt(r.DEPTH_TEST):Rt(r.DEPTH_TEST)},setMask:function(ft){Y!==ft&&!F&&(r.depthMask(ft),Y=ft)},setFunc:function(ft){if(ht&&(ft=Cv[ft]),Q!==ft){switch(ft){case ma:r.depthFunc(r.NEVER);break;case ga:r.depthFunc(r.ALWAYS);break;case va:r.depthFunc(r.LESS);break;case cs:r.depthFunc(r.LEQUAL);break;case _a:r.depthFunc(r.EQUAL);break;case xa:r.depthFunc(r.GEQUAL);break;case ya:r.depthFunc(r.GREATER);break;case ba:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Q=ft}},setLocked:function(ft){F=ft},setClear:function(ft){mt!==ft&&(ht&&(ft=1-ft),r.clearDepth(ft),mt=ft)},reset:function(){F=!1,Y=null,Q=null,mt=null,ht=!1}}}function n(){let F=!1,ht=null,Y=null,Q=null,mt=null,ft=null,Dt=null,de=null,Te=null;return{setTest:function(te){F||(te?lt(r.STENCIL_TEST):Rt(r.STENCIL_TEST))},setMask:function(te){ht!==te&&!F&&(r.stencilMask(te),ht=te)},setFunc:function(te,Je,Mi){(Y!==te||Q!==Je||mt!==Mi)&&(r.stencilFunc(te,Je,Mi),Y=te,Q=Je,mt=Mi)},setOp:function(te,Je,Mi){(ft!==te||Dt!==Je||de!==Mi)&&(r.stencilOp(te,Je,Mi),ft=te,Dt=Je,de=Mi)},setLocked:function(te){F=te},setClear:function(te){Te!==te&&(r.clearStencil(te),Te=te)},reset:function(){F=!1,ht=null,Y=null,Q=null,mt=null,ft=null,Dt=null,de=null,Te=null}}}const s=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,M=null,x=null,R=null,S=null,A=new Xt(0,0,0),I=0,T=!1,b=null,P=null,V=null,L=null,U=null;const N=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,$=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=$>=2);let Z=null,ot={};const ut=r.getParameter(r.SCISSOR_BOX),st=r.getParameter(r.VIEWPORT),Ht=new ue().fromArray(ut),j=new ue().fromArray(st);function et(F,ht,Y,Q){const mt=new Uint8Array(4),ft=r.createTexture();r.bindTexture(F,ft),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Dt=0;Dt<Y;Dt++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(ht,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,mt):r.texImage2D(ht+Dt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,mt);return ft}const yt={};yt[r.TEXTURE_2D]=et(r.TEXTURE_2D,r.TEXTURE_2D,1),yt[r.TEXTURE_CUBE_MAP]=et(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[r.TEXTURE_2D_ARRAY]=et(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),yt[r.TEXTURE_3D]=et(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(r.DEPTH_TEST),o.setFunc(cs),Gt(!1),Vt(ql),lt(r.CULL_FACE),z(nn);function lt(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function Rt(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function It(F,ht){return d[F]!==ht?(r.bindFramebuffer(F,ht),d[F]=ht,F===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=ht),F===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=ht),!0):!1}function zt(F,ht){let Y=f,Q=!1;if(F){Y=u.get(ht),Y===void 0&&(Y=[],u.set(ht,Y));const mt=F.textures;if(Y.length!==mt.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let ft=0,Dt=mt.length;ft<Dt;ft++)Y[ft]=r.COLOR_ATTACHMENT0+ft;Y.length=mt.length,Q=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,Q=!0);Q&&r.drawBuffers(Y)}function he(F){return g!==F?(r.useProgram(F),g=F,!0):!1}const $t={[_n]:r.FUNC_ADD,[Lu]:r.FUNC_SUBTRACT,[Iu]:r.FUNC_REVERSE_SUBTRACT};$t[Du]=r.MIN,$t[Nu]=r.MAX;const fe={[Uu]:r.ZERO,[Fu]:r.ONE,[ku]:r.SRC_COLOR,[fa]:r.SRC_ALPHA,[Vu]:r.SRC_ALPHA_SATURATE,[Hu]:r.DST_COLOR,[Ou]:r.DST_ALPHA,[Bu]:r.ONE_MINUS_SRC_COLOR,[pa]:r.ONE_MINUS_SRC_ALPHA,[Gu]:r.ONE_MINUS_DST_COLOR,[zu]:r.ONE_MINUS_DST_ALPHA,[Wu]:r.CONSTANT_COLOR,[qu]:r.ONE_MINUS_CONSTANT_COLOR,[Xu]:r.CONSTANT_ALPHA,[$u]:r.ONE_MINUS_CONSTANT_ALPHA};function z(F,ht,Y,Q,mt,ft,Dt,de,Te,te){if(F===nn){v===!0&&(Rt(r.BLEND),v=!1);return}if(v===!1&&(lt(r.BLEND),v=!0),F!==Pu){if(F!==m||te!==T){if((p!==_n||x!==_n)&&(r.blendEquation(r.FUNC_ADD),p=_n,x=_n),te)switch(F){case ss:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xl:r.blendFunc(r.ONE,r.ONE);break;case $l:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Yl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ss:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xl:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case $l:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Yl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,M=null,R=null,S=null,A.set(0,0,0),I=0,m=F,T=te}return}mt=mt||ht,ft=ft||Y,Dt=Dt||Q,(ht!==p||mt!==x)&&(r.blendEquationSeparate($t[ht],$t[mt]),p=ht,x=mt),(Y!==_||Q!==M||ft!==R||Dt!==S)&&(r.blendFuncSeparate(fe[Y],fe[Q],fe[ft],fe[Dt]),_=Y,M=Q,R=ft,S=Dt),(de.equals(A)===!1||Te!==I)&&(r.blendColor(de.r,de.g,de.b,Te),A.copy(de),I=Te),m=F,T=!1}function qe(F,ht){F.side===xi?Rt(r.CULL_FACE):lt(r.CULL_FACE);let Y=F.side===Be;ht&&(Y=!Y),Gt(Y),F.blending===ss&&F.transparent===!1?z(nn):z(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const Q=F.stencilWrite;a.setTest(Q),Q&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),re(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?lt(r.SAMPLE_ALPHA_TO_COVERAGE):Rt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(F){b!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),b=F)}function Vt(F){F!==Cu?(lt(r.CULL_FACE),F!==P&&(F===ql?r.cullFace(r.BACK):F===Ru?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Rt(r.CULL_FACE),P=F}function At(F){F!==V&&(D&&r.lineWidth(F),V=F)}function re(F,ht,Y){F?(lt(r.POLYGON_OFFSET_FILL),(L!==ht||U!==Y)&&(r.polygonOffset(ht,Y),L=ht,U=Y)):Rt(r.POLYGON_OFFSET_FILL)}function Tt(F){F?lt(r.SCISSOR_TEST):Rt(r.SCISSOR_TEST)}function C(F){F===void 0&&(F=r.TEXTURE0+N-1),Z!==F&&(r.activeTexture(F),Z=F)}function w(F,ht,Y){Y===void 0&&(Z===null?Y=r.TEXTURE0+N-1:Y=Z);let Q=ot[Y];Q===void 0&&(Q={type:void 0,texture:void 0},ot[Y]=Q),(Q.type!==F||Q.texture!==ht)&&(Z!==Y&&(r.activeTexture(Y),Z=Y),r.bindTexture(F,ht||yt[F]),Q.type=F,Q.texture=ht)}function W(){const F=ot[Z];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{r.compressedTexImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{r.texSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{r.texSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Yt(){try{r.texStorage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{r.texStorage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{r.texImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{r.texImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(F){Ht.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),Ht.copy(F))}function xt(F){j.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),j.copy(F))}function Wt(F,ht){let Y=c.get(ht);Y===void 0&&(Y=new WeakMap,c.set(ht,Y));let Q=Y.get(F);Q===void 0&&(Q=r.getUniformBlockIndex(ht,F.name),Y.set(F,Q))}function Ft(F,ht){const Q=c.get(ht).get(F);l.get(ht)!==Q&&(r.uniformBlockBinding(ht,Q,F.__bindingPointIndex),l.set(ht,Q))}function ne(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Z=null,ot={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,M=null,x=null,R=null,S=null,A=new Xt(0,0,0),I=0,T=!1,b=null,P=null,V=null,L=null,U=null,Ht.set(0,0,r.canvas.width,r.canvas.height),j.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:lt,disable:Rt,bindFramebuffer:It,drawBuffers:zt,useProgram:he,setBlending:z,setMaterial:qe,setFlipSided:Gt,setCullFace:Vt,setLineWidth:At,setPolygonOffset:re,setScissorTest:Tt,activeTexture:C,bindTexture:w,unbindTexture:W,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:_t,texImage3D:Ct,updateUBOMapping:Wt,uniformBlockBinding:Ft,texStorage2D:Yt,texStorage3D:it,texSubImage2D:K,texSubImage3D:wt,compressedTexSubImage2D:dt,compressedTexSubImage3D:gt,scissor:Pt,viewport:xt,reset:ne}}function Gc(r,t,e,i){const n=Pv(i);switch(e){case rd:return r*t;case ad:return r*t;case ld:return r*t*2;case cd:return r*t/n.components*n.byteLength;case ul:return r*t/n.components*n.byteLength;case hd:return r*t*2/n.components*n.byteLength;case fl:return r*t*2/n.components*n.byteLength;case od:return r*t*3/n.components*n.byteLength;case ai:return r*t*4/n.components*n.byteLength;case pl:return r*t*4/n.components*n.byteLength;case Vr:case Wr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case qr:case Xr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Aa:case Ra:return Math.max(r,16)*Math.max(t,8)/4;case Ta:case Ca:return Math.max(r,8)*Math.max(t,8)/2;case Pa:case La:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ia:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case ka:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case za:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Va:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case qa:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case $r:case $a:case Ya:return Math.ceil(r/4)*Math.ceil(t/4)*16;case dd:case ja:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ka:case Za:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pv(r){switch(r){case Gi:case id:return{byteLength:1,components:1};case qs:case nd:case Zs:return{byteLength:2,components:1};case hl:case dl:return{byteLength:2,components:4};case wn:case cl:case Bi:return{byteLength:4,components:1};case sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Lv(r,t,e,i,n,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return f?new OffscreenCanvas(C,w):eo("canvas")}function v(C,w,W){let J=1;const tt=Tt(C);if((tt.width>W||tt.height>W)&&(J=W/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const K=Math.floor(J*tt.width),wt=Math.floor(J*tt.height);d===void 0&&(d=g(K,wt));const dt=w?g(K,wt):d;return dt.width=K,dt.height=wt,dt.getContext("2d").drawImage(C,0,0,K,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+wt+")."),dt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){r.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(C,w,W,J,tt=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=w;if(w===r.RED&&(W===r.FLOAT&&(K=r.R32F),W===r.HALF_FLOAT&&(K=r.R16F),W===r.UNSIGNED_BYTE&&(K=r.R8)),w===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(K=r.R8UI),W===r.UNSIGNED_SHORT&&(K=r.R16UI),W===r.UNSIGNED_INT&&(K=r.R32UI),W===r.BYTE&&(K=r.R8I),W===r.SHORT&&(K=r.R16I),W===r.INT&&(K=r.R32I)),w===r.RG&&(W===r.FLOAT&&(K=r.RG32F),W===r.HALF_FLOAT&&(K=r.RG16F),W===r.UNSIGNED_BYTE&&(K=r.RG8)),w===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(K=r.RG8UI),W===r.UNSIGNED_SHORT&&(K=r.RG16UI),W===r.UNSIGNED_INT&&(K=r.RG32UI),W===r.BYTE&&(K=r.RG8I),W===r.SHORT&&(K=r.RG16I),W===r.INT&&(K=r.RG32I)),w===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(K=r.RGB8UI),W===r.UNSIGNED_SHORT&&(K=r.RGB16UI),W===r.UNSIGNED_INT&&(K=r.RGB32UI),W===r.BYTE&&(K=r.RGB8I),W===r.SHORT&&(K=r.RGB16I),W===r.INT&&(K=r.RGB32I)),w===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),W===r.UNSIGNED_INT&&(K=r.RGBA32UI),W===r.BYTE&&(K=r.RGBA8I),W===r.SHORT&&(K=r.RGBA16I),W===r.INT&&(K=r.RGBA32I)),w===r.RGB&&W===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),w===r.RGBA){const wt=tt?po:jt.getTransfer(J);W===r.FLOAT&&(K=r.RGBA32F),W===r.HALF_FLOAT&&(K=r.RGBA16F),W===r.UNSIGNED_BYTE&&(K=wt===ie?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(C,w){let W;return C?w===null||w===wn||w===us?W=r.DEPTH24_STENCIL8:w===Bi?W=r.DEPTH32F_STENCIL8:w===qs&&(W=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===wn||w===us?W=r.DEPTH_COMPONENT24:w===Bi?W=r.DEPTH_COMPONENT32F:w===qs&&(W=r.DEPTH_COMPONENT16),W}function R(C,w){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==ci&&C.minFilter!==oi?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function S(C){const w=C.target;w.removeEventListener("dispose",S),I(w),w.isVideoTexture&&h.delete(w)}function A(C){const w=C.target;w.removeEventListener("dispose",A),b(w)}function I(C){const w=i.get(C);if(w.__webglInit===void 0)return;const W=C.source,J=u.get(W);if(J){const tt=J[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&T(C),Object.keys(J).length===0&&u.delete(W)}i.remove(C)}function T(C){const w=i.get(C);r.deleteTexture(w.__webglTexture);const W=C.source,J=u.get(W);delete J[w.__cacheKey],o.memory.textures--}function b(C){const w=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let tt=0;tt<w.__webglFramebuffer[J].length;tt++)r.deleteFramebuffer(w.__webglFramebuffer[J][tt]);else r.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)r.deleteFramebuffer(w.__webglFramebuffer[J]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const W=C.textures;for(let J=0,tt=W.length;J<tt;J++){const K=i.get(W[J]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(W[J])}i.remove(C)}let P=0;function V(){P=0}function L(){const C=P;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),P+=1,C}function U(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function N(C,w){const W=i.get(C);if(C.isVideoTexture&&At(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){const J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(W,C,w);return}}e.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+w)}function D(C,w){const W=i.get(C);if(C.version>0&&W.__version!==C.version){j(W,C,w);return}e.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+w)}function $(C,w){const W=i.get(C);if(C.version>0&&W.__version!==C.version){j(W,C,w);return}e.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+w)}function G(C,w){const W=i.get(C);if(C.version>0&&W.__version!==C.version){et(W,C,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+w)}const Z={[wa]:r.REPEAT,[Mn]:r.CLAMP_TO_EDGE,[Ea]:r.MIRRORED_REPEAT},ot={[ci]:r.NEAREST,[nf]:r.NEAREST_MIPMAP_NEAREST,[or]:r.NEAREST_MIPMAP_LINEAR,[oi]:r.LINEAR,[xo]:r.LINEAR_MIPMAP_NEAREST,[en]:r.LINEAR_MIPMAP_LINEAR},ut={[af]:r.NEVER,[ff]:r.ALWAYS,[lf]:r.LESS,[fd]:r.LEQUAL,[cf]:r.EQUAL,[uf]:r.GEQUAL,[hf]:r.GREATER,[df]:r.NOTEQUAL};function st(C,w){if(w.type===Bi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===oi||w.magFilter===xo||w.magFilter===or||w.magFilter===en||w.minFilter===oi||w.minFilter===xo||w.minFilter===or||w.minFilter===en)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,Z[w.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,Z[w.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,Z[w.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,ot[w.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,ot[w.minFilter]),w.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,ut[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ci||w.minFilter!==or&&w.minFilter!==en||w.type===Bi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ht(C,w){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",S));const J=w.source;let tt=u.get(J);tt===void 0&&(tt={},u.set(J,tt));const K=U(w);if(K!==C.__cacheKey){tt[K]===void 0&&(tt[K]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,W=!0),tt[K].usedTimes++;const wt=tt[C.__cacheKey];wt!==void 0&&(tt[C.__cacheKey].usedTimes--,wt.usedTimes===0&&T(w)),C.__cacheKey=K,C.__webglTexture=tt[K].texture}return W}function j(C,w,W){let J=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=r.TEXTURE_3D);const tt=Ht(C,w),K=w.source;e.bindTexture(J,C.__webglTexture,r.TEXTURE0+W);const wt=i.get(K);if(K.version!==wt.__version||tt===!0){e.activeTexture(r.TEXTURE0+W);const dt=jt.getPrimaries(jt.workingColorSpace),gt=w.colorSpace===Qi?null:jt.getPrimaries(w.colorSpace),Yt=w.colorSpace===Qi||dt===gt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let it=v(w.image,!1,n.maxTextureSize);it=re(w,it);const _t=s.convert(w.format,w.colorSpace),Ct=s.convert(w.type);let Pt=M(w.internalFormat,_t,Ct,w.colorSpace,w.isVideoTexture);st(J,w);let xt;const Wt=w.mipmaps,Ft=w.isVideoTexture!==!0,ne=wt.__version===void 0||tt===!0,F=K.dataReady,ht=R(w,it);if(w.isDepthTexture)Pt=x(w.format===fs,w.type),ne&&(Ft?e.texStorage2D(r.TEXTURE_2D,1,Pt,it.width,it.height):e.texImage2D(r.TEXTURE_2D,0,Pt,it.width,it.height,0,_t,Ct,null));else if(w.isDataTexture)if(Wt.length>0){Ft&&ne&&e.texStorage2D(r.TEXTURE_2D,ht,Pt,Wt[0].width,Wt[0].height);for(let Y=0,Q=Wt.length;Y<Q;Y++)xt=Wt[Y],Ft?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,xt.width,xt.height,_t,Ct,xt.data):e.texImage2D(r.TEXTURE_2D,Y,Pt,xt.width,xt.height,0,_t,Ct,xt.data);w.generateMipmaps=!1}else Ft?(ne&&e.texStorage2D(r.TEXTURE_2D,ht,Pt,it.width,it.height),F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,it.width,it.height,_t,Ct,it.data)):e.texImage2D(r.TEXTURE_2D,0,Pt,it.width,it.height,0,_t,Ct,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ft&&ne&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ht,Pt,Wt[0].width,Wt[0].height,it.depth);for(let Y=0,Q=Wt.length;Y<Q;Y++)if(xt=Wt[Y],w.format!==ai)if(_t!==null)if(Ft){if(F)if(w.layerUpdates.size>0){const mt=Gc(xt.width,xt.height,w.format,w.type);for(const ft of w.layerUpdates){const Dt=xt.data.subarray(ft*mt/xt.data.BYTES_PER_ELEMENT,(ft+1)*mt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,ft,xt.width,xt.height,1,_t,Dt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,xt.width,xt.height,it.depth,_t,xt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Y,Pt,xt.width,xt.height,it.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?F&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,xt.width,xt.height,it.depth,_t,Ct,xt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Y,Pt,xt.width,xt.height,it.depth,0,_t,Ct,xt.data)}else{Ft&&ne&&e.texStorage2D(r.TEXTURE_2D,ht,Pt,Wt[0].width,Wt[0].height);for(let Y=0,Q=Wt.length;Y<Q;Y++)xt=Wt[Y],w.format!==ai?_t!==null?Ft?F&&e.compressedTexSubImage2D(r.TEXTURE_2D,Y,0,0,xt.width,xt.height,_t,xt.data):e.compressedTexImage2D(r.TEXTURE_2D,Y,Pt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,xt.width,xt.height,_t,Ct,xt.data):e.texImage2D(r.TEXTURE_2D,Y,Pt,xt.width,xt.height,0,_t,Ct,xt.data)}else if(w.isDataArrayTexture)if(Ft){if(ne&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ht,Pt,it.width,it.height,it.depth),F)if(w.layerUpdates.size>0){const Y=Gc(it.width,it.height,w.format,w.type);for(const Q of w.layerUpdates){const mt=it.data.subarray(Q*Y/it.data.BYTES_PER_ELEMENT,(Q+1)*Y/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,_t,Ct,mt)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,_t,Ct,it.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Pt,it.width,it.height,it.depth,0,_t,Ct,it.data);else if(w.isData3DTexture)Ft?(ne&&e.texStorage3D(r.TEXTURE_3D,ht,Pt,it.width,it.height,it.depth),F&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,_t,Ct,it.data)):e.texImage3D(r.TEXTURE_3D,0,Pt,it.width,it.height,it.depth,0,_t,Ct,it.data);else if(w.isFramebufferTexture){if(ne)if(Ft)e.texStorage2D(r.TEXTURE_2D,ht,Pt,it.width,it.height);else{let Y=it.width,Q=it.height;for(let mt=0;mt<ht;mt++)e.texImage2D(r.TEXTURE_2D,mt,Pt,Y,Q,0,_t,Ct,null),Y>>=1,Q>>=1}}else if(Wt.length>0){if(Ft&&ne){const Y=Tt(Wt[0]);e.texStorage2D(r.TEXTURE_2D,ht,Pt,Y.width,Y.height)}for(let Y=0,Q=Wt.length;Y<Q;Y++)xt=Wt[Y],Ft?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,_t,Ct,xt):e.texImage2D(r.TEXTURE_2D,Y,Pt,_t,Ct,xt);w.generateMipmaps=!1}else if(Ft){if(ne){const Y=Tt(it);e.texStorage2D(r.TEXTURE_2D,ht,Pt,Y.width,Y.height)}F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,_t,Ct,it)}else e.texImage2D(r.TEXTURE_2D,0,Pt,_t,Ct,it);m(w)&&p(J),wt.__version=K.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function et(C,w,W){if(w.image.length!==6)return;const J=Ht(C,w),tt=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+W);const K=i.get(tt);if(tt.version!==K.__version||J===!0){e.activeTexture(r.TEXTURE0+W);const wt=jt.getPrimaries(jt.workingColorSpace),dt=w.colorSpace===Qi?null:jt.getPrimaries(w.colorSpace),gt=w.colorSpace===Qi||wt===dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Yt=w.isCompressedTexture||w.image[0].isCompressedTexture,it=w.image[0]&&w.image[0].isDataTexture,_t=[];for(let Q=0;Q<6;Q++)!Yt&&!it?_t[Q]=v(w.image[Q],!0,n.maxCubemapSize):_t[Q]=it?w.image[Q].image:w.image[Q],_t[Q]=re(w,_t[Q]);const Ct=_t[0],Pt=s.convert(w.format,w.colorSpace),xt=s.convert(w.type),Wt=M(w.internalFormat,Pt,xt,w.colorSpace),Ft=w.isVideoTexture!==!0,ne=K.__version===void 0||J===!0,F=tt.dataReady;let ht=R(w,Ct);st(r.TEXTURE_CUBE_MAP,w);let Y;if(Yt){Ft&&ne&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ht,Wt,Ct.width,Ct.height);for(let Q=0;Q<6;Q++){Y=_t[Q].mipmaps;for(let mt=0;mt<Y.length;mt++){const ft=Y[mt];w.format!==ai?Pt!==null?Ft?F&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,ft.width,ft.height,Pt,ft.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,Wt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,ft.width,ft.height,Pt,xt,ft.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,Wt,ft.width,ft.height,0,Pt,xt,ft.data)}}}else{if(Y=w.mipmaps,Ft&&ne){Y.length>0&&ht++;const Q=Tt(_t[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ht,Wt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){Ft?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_t[Q].width,_t[Q].height,Pt,xt,_t[Q].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Wt,_t[Q].width,_t[Q].height,0,Pt,xt,_t[Q].data);for(let mt=0;mt<Y.length;mt++){const Dt=Y[mt].image[Q].image;Ft?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,Dt.width,Dt.height,Pt,xt,Dt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,Wt,Dt.width,Dt.height,0,Pt,xt,Dt.data)}}else{Ft?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Pt,xt,_t[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Wt,Pt,xt,_t[Q]);for(let mt=0;mt<Y.length;mt++){const ft=Y[mt];Ft?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,Pt,xt,ft.image[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,Wt,Pt,xt,ft.image[Q])}}}m(w)&&p(r.TEXTURE_CUBE_MAP),K.__version=tt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function yt(C,w,W,J,tt,K){const wt=s.convert(W.format,W.colorSpace),dt=s.convert(W.type),gt=M(W.internalFormat,wt,dt,W.colorSpace),Yt=i.get(w),it=i.get(W);if(it.__renderTarget=w,!Yt.__hasExternalTextures){const _t=Math.max(1,w.width>>K),Ct=Math.max(1,w.height>>K);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,gt,_t,Ct,w.depth,0,wt,dt,null):e.texImage2D(tt,K,gt,_t,Ct,0,wt,dt,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),Vt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,tt,it.__webglTexture,0,Gt(w)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,J,tt,it.__webglTexture,K),e.bindFramebuffer(r.FRAMEBUFFER,null)}function lt(C,w,W){if(r.bindRenderbuffer(r.RENDERBUFFER,C),w.depthBuffer){const J=w.depthTexture,tt=J&&J.isDepthTexture?J.type:null,K=x(w.stencilBuffer,tt),wt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=Gt(w);Vt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,dt,K,w.width,w.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,dt,K,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,K,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,wt,r.RENDERBUFFER,C)}else{const J=w.textures;for(let tt=0;tt<J.length;tt++){const K=J[tt],wt=s.convert(K.format,K.colorSpace),dt=s.convert(K.type),gt=M(K.internalFormat,wt,dt,K.colorSpace),Yt=Gt(w);W&&Vt(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Yt,gt,w.width,w.height):Vt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Yt,gt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,gt,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Rt(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),N(w.depthTexture,0);const tt=J.__webglTexture,K=Gt(w);if(w.depthTexture.format===rs)Vt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0);else if(w.depthTexture.format===fs)Vt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function It(C){const w=i.get(C),W=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const J=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){const tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=J}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Rt(w.__webglFramebuffer,C)}else if(W){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=r.createRenderbuffer(),lt(w.__webglDepthbuffer[J],C,!1);else{const tt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[J];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,K)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),lt(w.__webglDepthbuffer,C,!1);else{const J=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,tt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function zt(C,w,W){const J=i.get(C);w!==void 0&&yt(J.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&It(C)}function he(C){const w=C.texture,W=i.get(C),J=i.get(w);C.addEventListener("dispose",A);const tt=C.textures,K=C.isWebGLCubeRenderTarget===!0,wt=tt.length>1;if(wt||(J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture()),J.__version=w.version,o.memory.textures++),K){W.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[dt]=[];for(let gt=0;gt<w.mipmaps.length;gt++)W.__webglFramebuffer[dt][gt]=r.createFramebuffer()}else W.__webglFramebuffer[dt]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let dt=0;dt<w.mipmaps.length;dt++)W.__webglFramebuffer[dt]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(wt)for(let dt=0,gt=tt.length;dt<gt;dt++){const Yt=i.get(tt[dt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&Vt(C)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let dt=0;dt<tt.length;dt++){const gt=tt[dt];W.__webglColorRenderbuffer[dt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[dt]);const Yt=s.convert(gt.format,gt.colorSpace),it=s.convert(gt.type),_t=M(gt.internalFormat,Yt,it,gt.colorSpace,C.isXRRenderTarget===!0),Ct=Gt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ct,_t,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,W.__webglColorRenderbuffer[dt])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),lt(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){e.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),st(r.TEXTURE_CUBE_MAP,w);for(let dt=0;dt<6;dt++)if(w.mipmaps&&w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)yt(W.__webglFramebuffer[dt][gt],C,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,gt);else yt(W.__webglFramebuffer[dt],C,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(w)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let dt=0,gt=tt.length;dt<gt;dt++){const Yt=tt[dt],it=i.get(Yt);e.bindTexture(r.TEXTURE_2D,it.__webglTexture),st(r.TEXTURE_2D,Yt),yt(W.__webglFramebuffer,C,Yt,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,0),m(Yt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let dt=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(dt,J.__webglTexture),st(dt,w),w.mipmaps&&w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)yt(W.__webglFramebuffer[gt],C,w,r.COLOR_ATTACHMENT0,dt,gt);else yt(W.__webglFramebuffer,C,w,r.COLOR_ATTACHMENT0,dt,0);m(w)&&p(dt),e.unbindTexture()}C.depthBuffer&&It(C)}function $t(C){const w=C.textures;for(let W=0,J=w.length;W<J;W++){const tt=w[W];if(m(tt)){const K=_(C),wt=i.get(tt).__webglTexture;e.bindTexture(K,wt),p(K),e.unbindTexture()}}}const fe=[],z=[];function qe(C){if(C.samples>0){if(Vt(C)===!1){const w=C.textures,W=C.width,J=C.height;let tt=r.COLOR_BUFFER_BIT;const K=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,wt=i.get(C),dt=w.length>1;if(dt)for(let gt=0;gt<w.length;gt++)e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let gt=0;gt<w.length;gt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),dt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);const Yt=i.get(w[gt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Yt,0)}r.blitFramebuffer(0,0,W,J,0,0,W,J,tt,r.NEAREST),l===!0&&(fe.length=0,z.length=0,fe.push(r.COLOR_ATTACHMENT0+gt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(fe.push(K),z.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,z)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),dt)for(let gt=0;gt<w.length;gt++){e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);const Yt=i.get(w[gt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,Yt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const w=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Gt(C){return Math.min(n.maxSamples,C.samples)}function Vt(C){const w=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function At(C){const w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function re(C,w){const W=C.colorSpace,J=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==ms&&W!==Qi&&(jt.getTransfer(W)===ie?(J!==ai||tt!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function Tt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=V,this.setTexture2D=N,this.setTexture2DArray=D,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=zt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Vt}function Iv(r,t){function e(i,n=Qi){let s;const o=jt.getTransfer(n);if(i===Gi)return r.UNSIGNED_BYTE;if(i===hl)return r.UNSIGNED_SHORT_4_4_4_4;if(i===dl)return r.UNSIGNED_SHORT_5_5_5_1;if(i===sd)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===id)return r.BYTE;if(i===nd)return r.SHORT;if(i===qs)return r.UNSIGNED_SHORT;if(i===cl)return r.INT;if(i===wn)return r.UNSIGNED_INT;if(i===Bi)return r.FLOAT;if(i===Zs)return r.HALF_FLOAT;if(i===rd)return r.ALPHA;if(i===od)return r.RGB;if(i===ai)return r.RGBA;if(i===ad)return r.LUMINANCE;if(i===ld)return r.LUMINANCE_ALPHA;if(i===rs)return r.DEPTH_COMPONENT;if(i===fs)return r.DEPTH_STENCIL;if(i===cd)return r.RED;if(i===ul)return r.RED_INTEGER;if(i===hd)return r.RG;if(i===fl)return r.RG_INTEGER;if(i===pl)return r.RGBA_INTEGER;if(i===Vr||i===Wr||i===qr||i===Xr)if(o===ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Vr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Vr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ta||i===Aa||i===Ca||i===Ra)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ta)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Aa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ca)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ra)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pa||i===La||i===Ia)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Pa||i===La)return o===ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ia)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Da||i===Na||i===Ua||i===Fa||i===ka||i===Ba||i===Oa||i===za||i===Ha||i===Ga||i===Va||i===Wa||i===qa||i===Xa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Da)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Na)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ua)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fa)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ka)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ba)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oa)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===za)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ha)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ga)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Va)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wa)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qa)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xa)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$r||i===$a||i===Ya)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===$r)return o===ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$a)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ya)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dd||i===ja||i===Ka||i===Za)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===$r)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ja)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ka)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Za)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===us?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}class Dv extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Os extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nv={type:"move"};class Xo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Os,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Os,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Os,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nv)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Os;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fv=`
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

}`;class kv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Ue,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new an({vertexShader:Uv,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new vs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bv extends gs{constructor(t,e){super();const i=this;let n=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const v=new kv,m=e.getContextAttributes();let p=null,_=null;const M=[],x=[],R=new Bt;let S=null;const A=new Ye;A.viewport=new ue;const I=new Ye;I.viewport=new ue;const T=[A,I],b=new Dv;let P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let et=M[j];return et===void 0&&(et=new Xo,M[j]=et),et.getTargetRaySpace()},this.getControllerGrip=function(j){let et=M[j];return et===void 0&&(et=new Xo,M[j]=et),et.getGripSpace()},this.getHand=function(j){let et=M[j];return et===void 0&&(et=new Xo,M[j]=et),et.getHandSpace()};function L(j){const et=x.indexOf(j.inputSource);if(et===-1)return;const yt=M[et];yt!==void 0&&(yt.update(j.inputSource,j.frame,c||o),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function U(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",N);for(let j=0;j<M.length;j++){const et=x[j];et!==null&&(x[j]=null,M[j].disconnect(et))}P=null,V=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,n=null,_=null,Ht.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(j){if(n=j,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",U),n.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(R),n.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,et),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new En(f.framebufferWidth,f.framebufferHeight,{format:ai,type:Gi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,yt=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?fs:rs,yt=m.stencil?us:wn);const Rt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:s};d=new XRWebGLBinding(n,e),u=d.createProjectionLayer(Rt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new En(u.textureWidth,u.textureHeight,{format:ai,type:Gi,depthTexture:new Td(u.textureWidth,u.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Ht.setContext(n),Ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N(j){for(let et=0;et<j.removed.length;et++){const yt=j.removed[et],lt=x.indexOf(yt);lt>=0&&(x[lt]=null,M[lt].disconnect(yt))}for(let et=0;et<j.added.length;et++){const yt=j.added[et];let lt=x.indexOf(yt);if(lt===-1){for(let It=0;It<M.length;It++)if(It>=x.length){x.push(yt),lt=It;break}else if(x[It]===null){x[It]=yt,lt=It;break}if(lt===-1)break}const Rt=M[lt];Rt&&Rt.connect(yt)}}const D=new H,$=new H;function G(j,et,yt){D.setFromMatrixPosition(et.matrixWorld),$.setFromMatrixPosition(yt.matrixWorld);const lt=D.distanceTo($),Rt=et.projectionMatrix.elements,It=yt.projectionMatrix.elements,zt=Rt[14]/(Rt[10]-1),he=Rt[14]/(Rt[10]+1),$t=(Rt[9]+1)/Rt[5],fe=(Rt[9]-1)/Rt[5],z=(Rt[8]-1)/Rt[0],qe=(It[8]+1)/It[0],Gt=zt*z,Vt=zt*qe,At=lt/(-z+qe),re=At*-z;if(et.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(re),j.translateZ(At),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Rt[10]===-1)j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Tt=zt+At,C=he+At,w=Gt-re,W=Vt+(lt-re),J=$t*he/C*Tt,tt=fe*he/C*Tt;j.projectionMatrix.makePerspective(w,W,J,tt,Tt,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Z(j,et){et===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(et.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(n===null)return;let et=j.near,yt=j.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(yt=v.depthFar)),b.near=I.near=A.near=et,b.far=I.far=A.far=yt,(P!==b.near||V!==b.far)&&(n.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,V=b.far),A.layers.mask=j.layers.mask|2,I.layers.mask=j.layers.mask|4,b.layers.mask=A.layers.mask|I.layers.mask;const lt=j.parent,Rt=b.cameras;Z(b,lt);for(let It=0;It<Rt.length;It++)Z(Rt[It],lt);Rt.length===2?G(b,A,I):b.projectionMatrix.copy(A.projectionMatrix),ot(j,b,lt)};function ot(j,et,yt){yt===null?j.matrix.copy(et.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(et.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Xs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let ut=null;function st(j,et){if(h=et.getViewerPose(c||o),g=et,h!==null){const yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let lt=!1;yt.length!==b.cameras.length&&(b.cameras.length=0,lt=!0);for(let It=0;It<yt.length;It++){const zt=yt[It];let he=null;if(f!==null)he=f.getViewport(zt);else{const fe=d.getViewSubImage(u,zt);he=fe.viewport,It===0&&(t.setRenderTargetTextures(_,fe.colorTexture,u.ignoreDepthValues?void 0:fe.depthStencilTexture),t.setRenderTarget(_))}let $t=T[It];$t===void 0&&($t=new Ye,$t.layers.enable(It),$t.viewport=new ue,T[It]=$t),$t.matrix.fromArray(zt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(zt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(he.x,he.y,he.width,he.height),It===0&&(b.matrix.copy($t.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),lt===!0&&b.cameras.push($t)}const Rt=n.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const It=d.getDepthInformation(yt[0]);It&&It.isValid&&It.texture&&v.init(t,It,n.renderState)}}for(let yt=0;yt<M.length;yt++){const lt=x[yt],Rt=M[yt];lt!==null&&Rt!==void 0&&Rt.update(lt,et,c||o)}ut&&ut(j,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}const Ht=new wd;Ht.setAnimationLoop(st),this.setAnimationLoop=function(j){ut=j},this.dispose=function(){}}}const mn=new Ze,Ov=new ce;function zv(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,bd(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,_,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Be&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Be&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),M=_.envMap,x=_.envMapRotation;M&&(m.envMap.value=M,mn.copy(x),mn.x*=-1,mn.y*=-1,mn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(mn.y*=-1,mn.z*=-1),m.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(mn)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Hv(r,t,e,i){let n={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){const x=M.program;i.uniformBlockBinding(_,x)}function c(_,M){let x=n[_.id];x===void 0&&(g(_),x=h(_),n[_.id]=x,_.addEventListener("dispose",m));const R=M.program;i.updateUBOMapping(_,R);const S=t.render.frame;s[_.id]!==S&&(u(_),s[_.id]=S)}function h(_){const M=d();_.__bindingPointIndex=M;const x=r.createBuffer(),R=_.__size,S=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,R,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,x),x}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const M=n[_.id],x=_.uniforms,R=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let S=0,A=x.length;S<A;S++){const I=Array.isArray(x[S])?x[S]:[x[S]];for(let T=0,b=I.length;T<b;T++){const P=I[T];if(f(P,S,T,R)===!0){const V=P.__offset,L=Array.isArray(P.value)?P.value:[P.value];let U=0;for(let N=0;N<L.length;N++){const D=L[N],$=v(D);typeof D=="number"||typeof D=="boolean"?(P.__data[0]=D,r.bufferSubData(r.UNIFORM_BUFFER,V+U,P.__data)):D.isMatrix3?(P.__data[0]=D.elements[0],P.__data[1]=D.elements[1],P.__data[2]=D.elements[2],P.__data[3]=0,P.__data[4]=D.elements[3],P.__data[5]=D.elements[4],P.__data[6]=D.elements[5],P.__data[7]=0,P.__data[8]=D.elements[6],P.__data[9]=D.elements[7],P.__data[10]=D.elements[8],P.__data[11]=0):(D.toArray(P.__data,U),U+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,V,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(_,M,x,R){const S=_.value,A=M+"_"+x;if(R[A]===void 0)return typeof S=="number"||typeof S=="boolean"?R[A]=S:R[A]=S.clone(),!0;{const I=R[A];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return R[A]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function g(_){const M=_.uniforms;let x=0;const R=16;for(let A=0,I=M.length;A<I;A++){const T=Array.isArray(M[A])?M[A]:[M[A]];for(let b=0,P=T.length;b<P;b++){const V=T[b],L=Array.isArray(V.value)?V.value:[V.value];for(let U=0,N=L.length;U<N;U++){const D=L[U],$=v(D),G=x%R,Z=G%$.boundary,ot=G+Z;x+=Z,ot!==0&&R-ot<$.storage&&(x+=R-ot),V.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=$.storage}}}const S=x%R;return S>0&&(x+=R-S),_.__size=x,_.__cache={},this}function v(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){const M=_.target;M.removeEventListener("dispose",m);const x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function p(){for(const _ in n)r.deleteBuffer(n[_]);o=[],n={},s={}}return{bind:l,update:c,dispose:p}}class Gv{constructor(t={}){const{canvas:e=Pf(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=De,this.toneMapping=sn,this.toneMappingExposure=1;const x=this;let R=!1,S=0,A=0,I=null,T=-1,b=null;const P=new ue,V=new ue;let L=null;const U=new Xt(0);let N=0,D=e.width,$=e.height,G=1,Z=null,ot=null;const ut=new ue(0,0,D,$),st=new ue(0,0,D,$);let Ht=!1;const j=new _l;let et=!1,yt=!1;const lt=new ce,Rt=new ce,It=new H,zt=new ue,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function fe(){return I===null?G:1}let z=i;function qe(E,B){return e.getContext(E,B)}try{const E={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ll}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),z===null){const B="webgl2";if(z=qe(B,E),z===null)throw qe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Gt,Vt,At,re,Tt,C,w,W,J,tt,K,wt,dt,gt,Yt,it,_t,Ct,Pt,xt,Wt,Ft,ne,F;function ht(){Gt=new $g(z),Gt.init(),Ft=new Iv(z,Gt),Vt=new Hg(z,Gt,t,Ft),At=new Rv(z,Gt),Vt.reverseDepthBuffer&&u&&At.buffers.depth.setReversed(!0),re=new Kg(z),Tt=new pv,C=new Lv(z,Gt,At,Tt,Vt,Ft,re),w=new Vg(x),W=new Xg(x),J=new np(z),ne=new Og(z,J),tt=new Yg(z,J,re,ne),K=new Jg(z,tt,J,re),Pt=new Zg(z,Vt,C),it=new Gg(Tt),wt=new fv(x,w,W,Gt,Vt,ne,it),dt=new zv(x,Tt),gt=new gv,Yt=new Mv(Gt),Ct=new Bg(x,w,W,At,K,f,l),_t=new Av(x,K,Vt),F=new Hv(z,re,Vt,At),xt=new zg(z,Gt,re),Wt=new jg(z,Gt,re),re.programs=wt.programs,x.capabilities=Vt,x.extensions=Gt,x.properties=Tt,x.renderLists=gt,x.shadowMap=_t,x.state=At,x.info=re}ht();const Y=new Bv(x,z);this.xr=Y,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const E=Gt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Gt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(D,$,!1))},this.getSize=function(E){return E.set(D,$)},this.setSize=function(E,B,q=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=E,$=B,e.width=Math.floor(E*G),e.height=Math.floor(B*G),q===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(D*G,$*G).floor()},this.setDrawingBufferSize=function(E,B,q){D=E,$=B,G=q,e.width=Math.floor(E*q),e.height=Math.floor(B*q),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(ut)},this.setViewport=function(E,B,q,X){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,B,q,X),At.viewport(P.copy(ut).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(st)},this.setScissor=function(E,B,q,X){E.isVector4?st.set(E.x,E.y,E.z,E.w):st.set(E,B,q,X),At.scissor(V.copy(st).multiplyScalar(G).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(E){At.setScissorTest(Ht=E)},this.setOpaqueSort=function(E){Z=E},this.setTransparentSort=function(E){ot=E},this.getClearColor=function(E){return E.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(E=!0,B=!0,q=!0){let X=0;if(E){let O=!1;if(I!==null){const nt=I.texture.format;O=nt===pl||nt===fl||nt===ul}if(O){const nt=I.texture.type,pt=nt===Gi||nt===wn||nt===qs||nt===us||nt===hl||nt===dl,bt=Ct.getClearColor(),Mt=Ct.getClearAlpha(),Lt=bt.r,Nt=bt.g,St=bt.b;pt?(g[0]=Lt,g[1]=Nt,g[2]=St,g[3]=Mt,z.clearBufferuiv(z.COLOR,0,g)):(v[0]=Lt,v[1]=Nt,v[2]=St,v[3]=Mt,z.clearBufferiv(z.COLOR,0,v))}else X|=z.COLOR_BUFFER_BIT}B&&(X|=z.DEPTH_BUFFER_BIT),q&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),gt.dispose(),Yt.dispose(),Tt.dispose(),w.dispose(),W.dispose(),K.dispose(),ne.dispose(),F.dispose(),wt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",kl),Y.removeEventListener("sessionend",Bl),cn.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=re.autoReset,B=_t.enabled,q=_t.autoUpdate,X=_t.needsUpdate,O=_t.type;ht(),re.autoReset=E,_t.enabled=B,_t.autoUpdate=q,_t.needsUpdate=X,_t.type=O}function ft(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Dt(E){const B=E.target;B.removeEventListener("dispose",Dt),de(B)}function de(E){Te(E),Tt.remove(E)}function Te(E){const B=Tt.get(E).programs;B!==void 0&&(B.forEach(function(q){wt.releaseProgram(q)}),E.isShaderMaterial&&wt.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,q,X,O,nt){B===null&&(B=he);const pt=O.isMesh&&O.matrixWorld.determinant()<0,bt=Eu(E,B,q,X,O);At.setMaterial(X,pt);let Mt=q.index,Lt=1;if(X.wireframe===!0){if(Mt=tt.getWireframeAttribute(q),Mt===void 0)return;Lt=2}const Nt=q.drawRange,St=q.attributes.position;let Kt=Nt.start*Lt,se=(Nt.start+Nt.count)*Lt;nt!==null&&(Kt=Math.max(Kt,nt.start*Lt),se=Math.min(se,(nt.start+nt.count)*Lt)),Mt!==null?(Kt=Math.max(Kt,0),se=Math.min(se,Mt.count)):St!=null&&(Kt=Math.max(Kt,0),se=Math.min(se,St.count));const oe=se-Kt;if(oe<0||oe===1/0)return;ne.setup(O,X,bt,q,Mt);let Fe,Jt=xt;if(Mt!==null&&(Fe=J.get(Mt),Jt=Wt,Jt.setIndex(Fe)),O.isMesh)X.wireframe===!0?(At.setLineWidth(X.wireframeLinewidth*fe()),Jt.setMode(z.LINES)):Jt.setMode(z.TRIANGLES);else if(O.isLine){let Et=X.linewidth;Et===void 0&&(Et=1),At.setLineWidth(Et*fe()),O.isLineSegments?Jt.setMode(z.LINES):O.isLineLoop?Jt.setMode(z.LINE_LOOP):Jt.setMode(z.LINE_STRIP)}else O.isPoints?Jt.setMode(z.POINTS):O.isSprite&&Jt.setMode(z.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Jt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Et=O._multiDrawStarts,Si=O._multiDrawCounts,Qt=O._multiDrawCount,Qe=Mt?J.get(Mt).bytesPerElement:1,Pn=Tt.get(X).currentProgram.getUniforms();for(let Oe=0;Oe<Qt;Oe++)Pn.setValue(z,"_gl_DrawID",Oe),Jt.render(Et[Oe]/Qe,Si[Oe])}else if(O.isInstancedMesh)Jt.renderInstances(Kt,oe,O.count);else if(q.isInstancedBufferGeometry){const Et=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Si=Math.min(q.instanceCount,Et);Jt.renderInstances(Kt,oe,Si)}else Jt.render(Kt,oe)};function te(E,B,q){E.transparent===!0&&E.side===xi&&E.forceSinglePass===!1?(E.side=Be,E.needsUpdate=!0,rr(E,B,q),E.side=on,E.needsUpdate=!0,rr(E,B,q),E.side=xi):rr(E,B,q)}this.compile=function(E,B,q=null){q===null&&(q=E),p=Yt.get(q),p.init(B),M.push(p),q.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==q&&E.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const X=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const nt=O.material;if(nt)if(Array.isArray(nt))for(let pt=0;pt<nt.length;pt++){const bt=nt[pt];te(bt,q,O),X.add(bt)}else te(nt,q,O),X.add(nt)}),M.pop(),p=null,X},this.compileAsync=function(E,B,q=null){const X=this.compile(E,B,q);return new Promise(O=>{function nt(){if(X.forEach(function(pt){Tt.get(pt).currentProgram.isReady()&&X.delete(pt)}),X.size===0){O(E);return}setTimeout(nt,10)}Gt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Je=null;function Mi(E){Je&&Je(E)}function kl(){cn.stop()}function Bl(){cn.start()}const cn=new wd;cn.setAnimationLoop(Mi),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(E){Je=E,Y.setAnimationLoop(E),E===null?cn.stop():cn.start()},Y.addEventListener("sessionstart",kl),Y.addEventListener("sessionend",Bl),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(B),B=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,B,I),p=Yt.get(E,M.length),p.init(B),M.push(p),Rt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),j.setFromProjectionMatrix(Rt),yt=this.localClippingEnabled,et=it.init(this.clippingPlanes,yt),m=gt.get(E,_.length),m.init(),_.push(m),Y.enabled===!0&&Y.isPresenting===!0){const nt=x.xr.getDepthSensingMesh();nt!==null&&_o(nt,B,-1/0,x.sortObjects)}_o(E,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Z,ot),$t=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,$t&&Ct.addToRenderList(m,E),this.info.render.frame++,et===!0&&it.beginShadows();const q=p.state.shadowsArray;_t.render(q,E,B),et===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,O=m.transmissive;if(p.setupLights(),B.isArrayCamera){const nt=B.cameras;if(O.length>0)for(let pt=0,bt=nt.length;pt<bt;pt++){const Mt=nt[pt];zl(X,O,E,Mt)}$t&&Ct.render(E);for(let pt=0,bt=nt.length;pt<bt;pt++){const Mt=nt[pt];Ol(m,E,Mt,Mt.viewport)}}else O.length>0&&zl(X,O,E,B),$t&&Ct.render(E),Ol(m,E,B);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(x,E,B),ne.resetDefaultState(),T=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],et===!0&&it.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function _o(E,B,q,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||j.intersectsSprite(E)){X&&zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Rt);const pt=K.update(E),bt=E.material;bt.visible&&m.push(E,pt,bt,q,zt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||j.intersectsObject(E))){const pt=K.update(E),bt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),zt.copy(E.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),zt.copy(pt.boundingSphere.center)),zt.applyMatrix4(E.matrixWorld).applyMatrix4(Rt)),Array.isArray(bt)){const Mt=pt.groups;for(let Lt=0,Nt=Mt.length;Lt<Nt;Lt++){const St=Mt[Lt],Kt=bt[St.materialIndex];Kt&&Kt.visible&&m.push(E,pt,Kt,q,zt.z,St)}}else bt.visible&&m.push(E,pt,bt,q,zt.z,null)}}const nt=E.children;for(let pt=0,bt=nt.length;pt<bt;pt++)_o(nt[pt],B,q,X)}function Ol(E,B,q,X){const O=E.opaque,nt=E.transmissive,pt=E.transparent;p.setupLightsView(q),et===!0&&it.setGlobalState(x.clippingPlanes,q),X&&At.viewport(P.copy(X)),O.length>0&&sr(O,B,q),nt.length>0&&sr(nt,B,q),pt.length>0&&sr(pt,B,q),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function zl(E,B,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new En(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Zs:Gi,minFilter:en,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const nt=p.state.transmissionRenderTarget[X.id],pt=X.viewport||P;nt.setSize(pt.z,pt.w);const bt=x.getRenderTarget();x.setRenderTarget(nt),x.getClearColor(U),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),$t&&Ct.render(q);const Mt=x.toneMapping;x.toneMapping=sn;const Lt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),et===!0&&it.setGlobalState(x.clippingPlanes,X),sr(E,q,X),C.updateMultisampleRenderTarget(nt),C.updateRenderTargetMipmap(nt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let St=0,Kt=B.length;St<Kt;St++){const se=B[St],oe=se.object,Fe=se.geometry,Jt=se.material,Et=se.group;if(Jt.side===xi&&oe.layers.test(X.layers)){const Si=Jt.side;Jt.side=Be,Jt.needsUpdate=!0,Hl(oe,q,X,Fe,Jt,Et),Jt.side=Si,Jt.needsUpdate=!0,Nt=!0}}Nt===!0&&(C.updateMultisampleRenderTarget(nt),C.updateRenderTargetMipmap(nt))}x.setRenderTarget(bt),x.setClearColor(U,N),Lt!==void 0&&(X.viewport=Lt),x.toneMapping=Mt}function sr(E,B,q){const X=B.isScene===!0?B.overrideMaterial:null;for(let O=0,nt=E.length;O<nt;O++){const pt=E[O],bt=pt.object,Mt=pt.geometry,Lt=X===null?pt.material:X,Nt=pt.group;bt.layers.test(q.layers)&&Hl(bt,B,q,Mt,Lt,Nt)}}function Hl(E,B,q,X,O,nt){E.onBeforeRender(x,B,q,X,O,nt),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(x,B,q,X,E,nt),O.transparent===!0&&O.side===xi&&O.forceSinglePass===!1?(O.side=Be,O.needsUpdate=!0,x.renderBufferDirect(q,B,X,O,E,nt),O.side=on,O.needsUpdate=!0,x.renderBufferDirect(q,B,X,O,E,nt),O.side=xi):x.renderBufferDirect(q,B,X,O,E,nt),E.onAfterRender(x,B,q,X,O,nt)}function rr(E,B,q){B.isScene!==!0&&(B=he);const X=Tt.get(E),O=p.state.lights,nt=p.state.shadowsArray,pt=O.state.version,bt=wt.getParameters(E,O.state,nt,B,q),Mt=wt.getProgramCacheKey(bt);let Lt=X.programs;X.environment=E.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(E.isMeshStandardMaterial?W:w).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Lt===void 0&&(E.addEventListener("dispose",Dt),Lt=new Map,X.programs=Lt);let Nt=Lt.get(Mt);if(Nt!==void 0){if(X.currentProgram===Nt&&X.lightsStateVersion===pt)return Vl(E,bt),Nt}else bt.uniforms=wt.getUniforms(E),E.onBeforeCompile(bt,x),Nt=wt.acquireProgram(bt,Mt),Lt.set(Mt,Nt),X.uniforms=bt.uniforms;const St=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(St.clippingPlanes=it.uniform),Vl(E,bt),X.needsLights=Au(E),X.lightsStateVersion=pt,X.needsLights&&(St.ambientLightColor.value=O.state.ambient,St.lightProbe.value=O.state.probe,St.directionalLights.value=O.state.directional,St.directionalLightShadows.value=O.state.directionalShadow,St.spotLights.value=O.state.spot,St.spotLightShadows.value=O.state.spotShadow,St.rectAreaLights.value=O.state.rectArea,St.ltc_1.value=O.state.rectAreaLTC1,St.ltc_2.value=O.state.rectAreaLTC2,St.pointLights.value=O.state.point,St.pointLightShadows.value=O.state.pointShadow,St.hemisphereLights.value=O.state.hemi,St.directionalShadowMap.value=O.state.directionalShadowMap,St.directionalShadowMatrix.value=O.state.directionalShadowMatrix,St.spotShadowMap.value=O.state.spotShadowMap,St.spotLightMatrix.value=O.state.spotLightMatrix,St.spotLightMap.value=O.state.spotLightMap,St.pointShadowMap.value=O.state.pointShadowMap,St.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Nt,X.uniformsList=null,Nt}function Gl(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=Yr.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Vl(E,B){const q=Tt.get(E);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Eu(E,B,q,X,O){B.isScene!==!0&&(B=he),C.resetTextureUnits();const nt=B.fog,pt=X.isMeshStandardMaterial?B.environment:null,bt=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ms,Mt=(X.isMeshStandardMaterial?W:w).get(X.envMap||pt),Lt=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Nt=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),St=!!q.morphAttributes.position,Kt=!!q.morphAttributes.normal,se=!!q.morphAttributes.color;let oe=sn;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(oe=x.toneMapping);const Fe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Jt=Fe!==void 0?Fe.length:0,Et=Tt.get(X),Si=p.state.lights;if(et===!0&&(yt===!0||E!==b)){const Xe=E===b&&X.id===T;it.setState(X,E,Xe)}let Qt=!1;X.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==Si.state.version||Et.outputColorSpace!==bt||O.isBatchedMesh&&Et.batching===!1||!O.isBatchedMesh&&Et.batching===!0||O.isBatchedMesh&&Et.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Et.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Et.instancing===!1||!O.isInstancedMesh&&Et.instancing===!0||O.isSkinnedMesh&&Et.skinning===!1||!O.isSkinnedMesh&&Et.skinning===!0||O.isInstancedMesh&&Et.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Et.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Et.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Et.instancingMorph===!1&&O.morphTexture!==null||Et.envMap!==Mt||X.fog===!0&&Et.fog!==nt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==it.numPlanes||Et.numIntersection!==it.numIntersection)||Et.vertexAlphas!==Lt||Et.vertexTangents!==Nt||Et.morphTargets!==St||Et.morphNormals!==Kt||Et.morphColors!==se||Et.toneMapping!==oe||Et.morphTargetsCount!==Jt)&&(Qt=!0):(Qt=!0,Et.__version=X.version);let Qe=Et.currentProgram;Qt===!0&&(Qe=rr(X,B,O));let Pn=!1,Oe=!1,xs=!1;const ae=Qe.getUniforms(),ui=Et.uniforms;if(At.useProgram(Qe.program)&&(Pn=!0,Oe=!0,xs=!0),X.id!==T&&(T=X.id,Oe=!0),Pn||b!==E){At.buffers.depth.getReversed()?(lt.copy(E.projectionMatrix),If(lt),Df(lt),ae.setValue(z,"projectionMatrix",lt)):ae.setValue(z,"projectionMatrix",E.projectionMatrix),ae.setValue(z,"viewMatrix",E.matrixWorldInverse);const Vi=ae.map.cameraPosition;Vi!==void 0&&Vi.setValue(z,It.setFromMatrixPosition(E.matrixWorld)),Vt.logarithmicDepthBuffer&&ae.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ae.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,Oe=!0,xs=!0)}if(O.isSkinnedMesh){ae.setOptional(z,O,"bindMatrix"),ae.setOptional(z,O,"bindMatrixInverse");const Xe=O.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),ae.setValue(z,"boneTexture",Xe.boneTexture,C))}O.isBatchedMesh&&(ae.setOptional(z,O,"batchingTexture"),ae.setValue(z,"batchingTexture",O._matricesTexture,C),ae.setOptional(z,O,"batchingIdTexture"),ae.setValue(z,"batchingIdTexture",O._indirectTexture,C),ae.setOptional(z,O,"batchingColorTexture"),O._colorsTexture!==null&&ae.setValue(z,"batchingColorTexture",O._colorsTexture,C));const ys=q.morphAttributes;if((ys.position!==void 0||ys.normal!==void 0||ys.color!==void 0)&&Pt.update(O,q,Qe),(Oe||Et.receiveShadow!==O.receiveShadow)&&(Et.receiveShadow=O.receiveShadow,ae.setValue(z,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ui.envMap.value=Mt,ui.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(ui.envMapIntensity.value=B.environmentIntensity),Oe&&(ae.setValue(z,"toneMappingExposure",x.toneMappingExposure),Et.needsLights&&Tu(ui,xs),nt&&X.fog===!0&&dt.refreshFogUniforms(ui,nt),dt.refreshMaterialUniforms(ui,X,G,$,p.state.transmissionRenderTarget[E.id]),Yr.upload(z,Gl(Et),ui,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Yr.upload(z,Gl(Et),ui,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ae.setValue(z,"center",O.center),ae.setValue(z,"modelViewMatrix",O.modelViewMatrix),ae.setValue(z,"normalMatrix",O.normalMatrix),ae.setValue(z,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Xe=X.uniformsGroups;for(let Vi=0,Wi=Xe.length;Vi<Wi;Vi++){const Wl=Xe[Vi];F.update(Wl,Qe),F.bind(Wl,Qe)}}return Qe}function Tu(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Au(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,B,q){Tt.get(E.texture).__webglTexture=B,Tt.get(E.depthTexture).__webglTexture=q;const X=Tt.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=q===void 0,X.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const q=Tt.get(E);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,q=0){I=E,S=B,A=q;let X=!0,O=null,nt=!1,pt=!1;if(E){const Mt=Tt.get(E);if(Mt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(z.FRAMEBUFFER,null),X=!1;else if(Mt.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Mt.__hasExternalTextures)C.rebindTextures(E,Tt.get(E.texture).__webglTexture,Tt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const St=E.depthTexture;if(Mt.__boundDepthTexture!==St){if(St!==null&&Tt.has(St)&&(E.width!==St.image.width||E.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const Lt=E.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(pt=!0);const Nt=Tt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[B])?O=Nt[B][q]:O=Nt[B],nt=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?O=Tt.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?O=Nt[q]:O=Nt,P.copy(E.viewport),V.copy(E.scissor),L=E.scissorTest}else P.copy(ut).multiplyScalar(G).floor(),V.copy(st).multiplyScalar(G).floor(),L=Ht;if(At.bindFramebuffer(z.FRAMEBUFFER,O)&&X&&At.drawBuffers(E,O),At.viewport(P),At.scissor(V),At.setScissorTest(L),nt){const Mt=Tt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,Mt.__webglTexture,q)}else if(pt){const Mt=Tt.get(E.texture),Lt=B||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mt.__webglTexture,q||0,Lt)}T=-1},this.readRenderTargetPixels=function(E,B,q,X,O,nt,pt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(bt=bt[pt]),bt){At.bindFramebuffer(z.FRAMEBUFFER,bt);try{const Mt=E.texture,Lt=Mt.format,Nt=Mt.type;if(!Vt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-X&&q>=0&&q<=E.height-O&&z.readPixels(B,q,X,O,Ft.convert(Lt),Ft.convert(Nt),nt)}finally{const Mt=I!==null?Tt.get(I).__webglFramebuffer:null;At.bindFramebuffer(z.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(E,B,q,X,O,nt,pt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(bt=bt[pt]),bt){const Mt=E.texture,Lt=Mt.format,Nt=Mt.type;if(!Vt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-X&&q>=0&&q<=E.height-O){At.bindFramebuffer(z.FRAMEBUFFER,bt);const St=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,St),z.bufferData(z.PIXEL_PACK_BUFFER,nt.byteLength,z.STREAM_READ),z.readPixels(B,q,X,O,Ft.convert(Lt),Ft.convert(Nt),0);const Kt=I!==null?Tt.get(I).__webglFramebuffer:null;At.bindFramebuffer(z.FRAMEBUFFER,Kt);const se=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Lf(z,se,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,St),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,nt),z.deleteBuffer(St),z.deleteSync(se),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,q=0){E.isTexture!==!0&&(ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const X=Math.pow(2,-q),O=Math.floor(E.image.width*X),nt=Math.floor(E.image.height*X),pt=B!==null?B.x:0,bt=B!==null?B.y:0;C.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,q,0,0,pt,bt,O,nt),At.unbindTexture()},this.copyTextureToTexture=function(E,B,q=null,X=null,O=0){E.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],B=arguments[2],O=arguments[3]||0,q=null);let nt,pt,bt,Mt,Lt,Nt,St,Kt,se;const oe=E.isCompressedTexture?E.mipmaps[O]:E.image;q!==null?(nt=q.max.x-q.min.x,pt=q.max.y-q.min.y,bt=q.isBox3?q.max.z-q.min.z:1,Mt=q.min.x,Lt=q.min.y,Nt=q.isBox3?q.min.z:0):(nt=oe.width,pt=oe.height,bt=oe.depth||1,Mt=0,Lt=0,Nt=0),X!==null?(St=X.x,Kt=X.y,se=X.z):(St=0,Kt=0,se=0);const Fe=Ft.convert(B.format),Jt=Ft.convert(B.type);let Et;B.isData3DTexture?(C.setTexture3D(B,0),Et=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(C.setTexture2DArray(B,0),Et=z.TEXTURE_2D_ARRAY):(C.setTexture2D(B,0),Et=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);const Si=z.getParameter(z.UNPACK_ROW_LENGTH),Qt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Qe=z.getParameter(z.UNPACK_SKIP_PIXELS),Pn=z.getParameter(z.UNPACK_SKIP_ROWS),Oe=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,oe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,oe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Mt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Lt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Nt);const xs=E.isDataArrayTexture||E.isData3DTexture,ae=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const ui=Tt.get(E),ys=Tt.get(B),Xe=Tt.get(ui.__renderTarget),Vi=Tt.get(ys.__renderTarget);At.bindFramebuffer(z.READ_FRAMEBUFFER,Xe.__webglFramebuffer),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,Vi.__webglFramebuffer);for(let Wi=0;Wi<bt;Wi++)xs&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Tt.get(E).__webglTexture,O,Nt+Wi),E.isDepthTexture?(ae&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Tt.get(B).__webglTexture,O,se+Wi),z.blitFramebuffer(Mt,Lt,nt,pt,St,Kt,nt,pt,z.DEPTH_BUFFER_BIT,z.NEAREST)):ae?z.copyTexSubImage3D(Et,O,St,Kt,se+Wi,Mt,Lt,nt,pt):z.copyTexSubImage2D(Et,O,St,Kt,se+Wi,Mt,Lt,nt,pt);At.bindFramebuffer(z.READ_FRAMEBUFFER,null),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ae?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Et,O,St,Kt,se,nt,pt,bt,Fe,Jt,oe.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Et,O,St,Kt,se,nt,pt,bt,Fe,oe.data):z.texSubImage3D(Et,O,St,Kt,se,nt,pt,bt,Fe,Jt,oe):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,O,St,Kt,nt,pt,Fe,Jt,oe.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,O,St,Kt,oe.width,oe.height,Fe,oe.data):z.texSubImage2D(z.TEXTURE_2D,O,St,Kt,nt,pt,Fe,Jt,oe);z.pixelStorei(z.UNPACK_ROW_LENGTH,Si),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Qt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Qe),z.pixelStorei(z.UNPACK_SKIP_ROWS,Pn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Oe),O===0&&B.generateMipmaps&&z.generateMipmap(Et),At.unbindTexture()},this.copyTextureToTexture3D=function(E,B,q=null,X=null,O=0){return E.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,X=arguments[1]||null,E=arguments[2],B=arguments[3],O=arguments[4]||0),ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,q,X,O)},this.initRenderTarget=function(E){Tt.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),At.unbindTexture()},this.resetState=function(){S=0,A=0,I=null,At.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}class Vv extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Wv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ja,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Le=new H;class io{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ri(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ee(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ri(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ri(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ri(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ri(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),n=ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),n=ee(n,this.array),s=ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new hi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new io(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ld extends Cn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let qn;const Es=new H,Xn=new H,$n=new H,Yn=new Bt,Ts=new Bt,Id=new ce,Ar=new H,As=new H,Cr=new H,Vc=new Bt,$o=new Bt,Wc=new Bt;class qv extends Ee{constructor(t=new Ld){if(super(),this.isSprite=!0,this.type="Sprite",qn===void 0){qn=new di;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Wv(e,5);qn.setIndex([0,1,2,0,2,3]),qn.setAttribute("position",new io(i,3,0,!1)),qn.setAttribute("uv",new io(i,2,3,!1))}this.geometry=qn,this.material=t,this.center=new Bt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xn.setFromMatrixScale(this.matrixWorld),Id.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$n.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xn.multiplyScalar(-$n.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const o=this.center;Rr(Ar.set(-.5,-.5,0),$n,o,Xn,n,s),Rr(As.set(.5,-.5,0),$n,o,Xn,n,s),Rr(Cr.set(.5,.5,0),$n,o,Xn,n,s),Vc.set(0,0),$o.set(1,0),Wc.set(1,1);let a=t.ray.intersectTriangle(Ar,As,Cr,!1,Es);if(a===null&&(Rr(As.set(-.5,.5,0),$n,o,Xn,n,s),$o.set(0,1),a=t.ray.intersectTriangle(Ar,Cr,As,!1,Es),a===null))return;const l=t.ray.origin.distanceTo(Es);l<t.near||l>t.far||e.push({distance:l,point:Es.clone(),uv:Ke.getInterpolation(Es,Ar,As,Cr,Vc,$o,Wc,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Rr(r,t,e,i,n,s){Yn.subVectors(r,e).addScalar(.5).multiply(i),n!==void 0?(Ts.x=s*Yn.x-n*Yn.y,Ts.y=n*Yn.x+s*Yn.y):Ts.copy(Yn),r.copy(t),r.x+=Ts.x,r.y+=Ts.y,r.applyMatrix4(Id)}class Dd extends Ue{constructor(t,e,i,n,s,o,a,l,c){super(t,e,i,n,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yl extends di{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);const a=[],l=[],c=[],h=[];let d=t;const u=(e-t)/n,f=new H,g=new Bt;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const p=s+m/i*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<n;v++){const m=v*(i+1);for(let p=0;p<i;p++){const _=p+m,M=_,x=_+i+1,R=_+i+2,S=_+1;a.push(M,x,S),a.push(x,R,S)}}this.setIndex(a),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class bl extends di{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new H,u=new H,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const _=[],M=p/i;let x=0;p===0&&o===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){const S=R/e;d.x=-t*Math.cos(n+S*s)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(n+S*s)*Math.sin(o+M*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(S+x,1-M),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){const M=h[p][_+1],x=h[p][_],R=h[p+1][_],S=h[p+1][_+1];(p!==0||o>0)&&f.push(M,x,S),(p!==i-1||l<Math.PI)&&f.push(x,R,S)}this.setIndex(f),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Xv extends Cn{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Xt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class Nd extends Cn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ud,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ud extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class $v extends Ud{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Yo=new ce,qc=new H,Xc=new H;class Yv{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _l,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;qc.setFromMatrixPosition(t.matrixWorld),e.position.copy(qc),Xc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xc),e.updateMatrixWorld(),Yo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class jv extends Yv{constructor(){super(new Ed(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $c extends Ud{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new jv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Yc=new ce;class Kv{constructor(t,e,i=0,n=1/0){this.ray=new vd(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new vl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yc),this}intersectObject(t,e=!0,i=[]){return el(t,this,i,e),i.sort(jc),i}intersectObjects(t,e=!0,i=[]){for(let n=0,s=t.length;n<s;n++)el(t[n],this,i,e);return i.sort(jc),i}}function jc(r,t){return r.distance-t.distance}function el(r,t,e,i){let n=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)el(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ll}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ll);const k=(r,t=document)=>t.querySelector(r),Se=(r,t=document)=>[...t.querySelectorAll(r)];function qt(r,t,e){const i=document.createElement(r);return t&&(i.className=t),e!=null&&(i.innerHTML=e),i}const Ve=(r,t)=>r+Math.random()*(t-r),Fd=r=>r[Math.floor(Math.random()*r.length)];function Ji(r){for(let t=r.length-1;t>0;t--){const e=Math.floor(Math.random()*(t+1));[r[t],r[e]]=[r[e],r[t]]}return r}const pe=r=>`${String(Math.floor(r/60)).padStart(2,"0")}:${String(Math.floor(r%60)).padStart(2,"0")}`;function Tn(r,t){try{const e=localStorage.getItem(r);return e?{...t,...JSON.parse(e)}:t}catch{return t}}function yi(r,t){try{localStorage.setItem(r,JSON.stringify(t))}catch{}}const Zv="1.2",Jv=3,Qv=5,Ge={w:2.6,h:.36,d:1.72},Ri={range:1.3,speedBase:1.45,speedPerFloor:.085,speedMax:4.4,dropGap:1.35,settleGap:.28,perfectEps:.12},rt={W:1,H:.5,D:4/3},Kc=7,jr={easy:{key:"easy",name:"简单",emoji:"🌱",hidden:.25,coins:30,free:{eliminate:1,flip:1},desc:"种类少、盖牌少，适合熟悉规则",mobile:{kinds:10,perKind:6,density:1.1,stackH:1.6},desktop:{kinds:10,perKind:9,density:1,stackH:1.6}},medium:{key:"medium",name:"中等",emoji:"🔥",hidden:.35,coins:20,free:{eliminate:1},desc:"牌堆更厚，盖牌更多",mobile:{kinds:16,perKind:6,density:1.3,stackH:2.4},desktop:{kinds:16,perKind:9,density:1.15,stackH:2.4}},hard:{key:"hard",name:"困难",emoji:"💀",hidden:.45,coins:10,free:{},desc:"牌层层叠叠，盖牌近半",mobile:{kinds:20,perKind:9,density:1.6,stackH:3.6},desktop:{kinds:24,perKind:12,density:1.4,stackH:3.6}}},rn=()=>window.innerWidth>=1024&&window.innerHeight>=640;function jo(r){const t=jr[r];return{...t,...rn()?t.desktop:t.mobile}}const t_=r=>`${r.kinds} 种 · ${r.kinds*r.perKind} 张 · 盖牌 ${Math.round(r.hidden*100)}% · ${r.coins} 金币`,no=5,Qn={eliminate:{key:"eliminate",name:"消除",icon:"💥",cost:20,hint:"消除：点击桌面上任意一张牌，连同另外两张同图案的牌一起消除"},shuffle:{key:"shuffle",name:"洗牌",icon:"🔀",cost:30,hint:"洗牌：桌面上的牌全部收回，重新分批随机落下"},flip:{key:"flip",name:"翻牌",icon:"🔄",cost:25,hint:`翻牌：随机翻开 ${no} 张背面朝上的牌（不足 ${no} 张时全部翻开）`},magnet:{key:"magnet",name:"磁铁",icon:"🧲",cost:15,hint:"磁铁：点击候选区的一张牌，把桌面上两张同图案的牌吸过来消除"}},il=["eliminate","shuffle","flip","magnet"],Pr=50,kd="ddp.custom.v1",_i={kindsMin:3,kindsMax:40,totalMin:9,totalMax:360,coinsMax:999,priceMax:999},Bd={kinds:12,total:108,hidden:.3,coins:40,prices:{eliminate:20,shuffle:30,flip:25,magnet:15},disabled:[]},zs=(r,t,e,i)=>{if(r===""||r==null)return i;const n=Math.round(Number(r));return Number.isFinite(n)?Math.max(t,Math.min(e,n)):i};function Od(r,t){let e=Math.max(3,Math.round(r/(t*3))*3);for(;t*e>_i.totalMax&&e>3;)e-=3;return e}function as(r){var d;const t=r&&typeof r=="object"?r:{},e=Bd,i=zs(t.kinds,_i.kindsMin,_i.kindsMax,e.kinds),n=zs(t.total,_i.totalMin,_i.totalMax,e.total),s=Od(n,i),o=Number(t.hidden),a=Number.isFinite(o)?Math.max(0,Math.min(1,o)):e.hidden,l=zs(t.coins,0,_i.coinsMax,e.coins),c={};for(const u of il)c[u]=zs((d=t.prices)==null?void 0:d[u],0,_i.priceMax,e.prices[u]);const h=il.filter(u=>Array.isArray(t.disabled)&&t.disabled.includes(u));return{kinds:i,total:i*s,perKind:s,hidden:a,coins:l,prices:c,disabled:h}}function e_(){return as(Tn(kd,{}))}function Ko(r){yi(kd,as(r))}function i_(r){return r<=108?{density:1.1,stackH:1.6}:r<=168?{density:1.2,stackH:2.4}:r<=240?{density:1.35,stackH:3}:{density:1.45,stackH:3.6}}function nl(r,t=_i.kindsMax){const e=as(r),i=Math.min(e.kinds,Math.max(0,t)),n=Od(e.total,Math.max(1,i)),s=i*n,o=i_(s);return{key:"custom",name:"自定义",emoji:"🛠",hidden:e.hidden,coins:e.coins,free:{},kinds:i,perKind:n,total:s,density:o.density,stackH:o.stackH,prices:e.prices,disabled:e.disabled,requestedKinds:e.kinds,desc:"自己定规则"}}const Zc=(r,t=_i.kindsMax)=>{const e=nl(r,t),i=e.disabled.length?` · 禁用 ${e.disabled.length} 个道具`:"";return`${e.kinds} 种 · ${e.total} 张 · 盖牌 ${Math.round(e.hidden*100)}% · ${e.coins} 金币${i}`},n_=4,zd={easy:{key:"classic-easy",diff:"easy",name:"经典 · 简单",short:"简单",emoji:"🌱",cols:7,rows:4,layers:2,kinds:8,desc:"2 层牌堆，轻松配对"},medium:{key:"classic-medium",diff:"medium",name:"经典 · 中等",short:"中等",emoji:"🔥",cols:9,rows:6,layers:4,kinds:14,mobile:{cols:6,rows:9},desc:"4 层牌堆 · 140 张，需要规划"},hard:{key:"classic-hard",diff:"hard",name:"经典 · 困难",short:"困难",emoji:"💀",cols:10,rows:7,layers:6,kinds:20,mobile:{cols:7,rows:10},desc:"6 层牌堆 · 220 张，层层相压"}},Hd=r=>Array.from({length:r.layers},(t,e)=>({layer:e,cols:r.cols-e,rows:r.rows-e})),s_=r=>Hd(r).reduce((t,e)=>t+e.cols*e.rows,0);function Jc(r){const t=r.startsWith("classic-")?r.slice(8):r,e=zd[t];if(!e)return null;const i=!rn()&&e.mobile?{...e,...e.mobile}:e;return{...i,total:s_(i),coins:0,free:{}}}const r_=r=>`${r.layers} 层 · ${r.total} 张 · ${r.kinds} 种`,Zo={key:"endless",name:"无尽模式",emoji:"♾️",timeLimit:600,bonusTime:3,scorePerMatch:3,hidden:.3,hiddenMin:.15,hiddenMax:.55,kinds:12,kindsMin:5,kindsMax:18,waveAreaBoost:.06,waveAreaBoostMax:.6,coins:20,free:{eliminate:1},desc:"10 分钟限时，每消除 +3 秒，见底补牌且每波递增，比总得分",mobile:{wave:27,waveGrowth:3,waveAccel:.3,waveMax:360,density:1.25,stackH:2.2,stackHMax:3.2},desktop:{wave:36,waveGrowth:6,waveAccel:.35,waveMax:360,density:1.15,stackH:2.4,stackHMax:3.4}};function Qc(){return{...Zo,...rn()?Zo.desktop:Zo.mobile}}const th="ddp.endless.v1",Gd={easy:{key:"memory-easy",diff:"easy",name:"翻牌 · 简单",short:"简单",emoji:"🌱",desc:"9 对牌 · 2 层叠加，轻松记忆",desktop:{layers:[[4,3],[3,2]]},mobile:{layers:[[3,4],[2,3]]}},medium:{key:"memory-medium",diff:"medium",name:"翻牌 · 中等",short:"中等",emoji:"🔥",desc:"34 对牌 · 4 层叠加，考验记忆",desktop:{layers:[[6,5],[5,4],[4,3],[3,2]]},mobile:{layers:[[5,6],[4,5],[3,4],[2,3]]}},hard:{key:"memory-hard",diff:"hard",name:"翻牌 · 困难",short:"困难",emoji:"💀",desc:"55 对牌 · 5 层叠加，层层相压",desktop:{layers:[[7,6],[6,5],[5,4],[4,3],[3,2]]},mobile:{layers:[[6,7],[5,6],[4,5],[3,4],[2,3]]}}};function eh(r){const t=r.startsWith("memory-")?r.slice(7):r,e=Gd[t];if(!e)return null;const n=(rn()?e.desktop:e.mobile).layers.map(([o,a],l)=>({layer:l,cols:o,rows:a})),s=n.reduce((o,a)=>o+a.cols*a.rows,0);if(n.some(o=>o.cols*o.rows%2!==0))throw new Error("翻牌玩法每层张数必须为偶数");return{...e,layers:n,cols:n[0].cols,rows:n[0].rows,total:s,pairs:s/2,coins:0,free:{}}}const o_=r=>`${r.total} 张 · ${r.pairs} 对 · ${r.layers.length} 层`,Vd={easy:{key:"lian-easy",diff:"easy",name:"连连看 · 简单",short:"简单",emoji:"🌱",cols:6,rows:4,kinds:6,desc:"牌少种类少，轻松上手"},medium:{key:"lian-medium",diff:"medium",name:"连连看 · 中等",short:"中等",emoji:"🔥",cols:8,rows:6,kinds:11,mobileCols:6,mobileRows:8,desc:"牌阵变大，需要规划"},hard:{key:"lian-hard",diff:"hard",name:"连连看 · 困难",short:"困难",emoji:"💀",cols:10,rows:8,kinds:15,mobileCols:8,mobileRows:10,desc:"牌最多、种类最多，考验眼力"}};function ih(r){const t=r.startsWith("lian-")?r.slice(5):r,e=Vd[t];if(!e)return null;const i=rn(),n=i?e.cols:e.mobileCols??e.cols,s=i?e.rows:e.mobileRows??e.rows,o=n*s;if(o%2!==0)throw new Error("连连看总张数必须为偶数");const a=Math.max(1,Math.min(i?e.kinds:e.mobileKinds??e.kinds,o/2));return{...e,cols:n,rows:s,kinds:a,total:o,pairs:o/2,coins:0,free:{}}}const a_=r=>`${r.cols}×${r.rows} · ${r.total} 张 · ${r.kinds} 种`,Wd="ddp.challenge.v1",gi={minSeconds:10,maxSeconds:1800,defaultSeconds:180},l_=4,c_=2,h_=12;function so(r){const t=r&&typeof r=="object"?r:{};return{enabled:!!t.enabled,seconds:zs(t.seconds,gi.minSeconds,gi.maxSeconds,gi.defaultSeconds)}}function d_(){const r=Tn(Wd,{});return{classic:so(r.classic),memory:so(r.memory)}}function Jo(r){yi(Wd,{classic:so(r.classic),memory:so(r.memory)})}const nh=16,sh=Qa.degToRad(16),Lr=10,Ir=3.2,u_=2,f_=600,rh=new H(0,0,0),Cs=new ki(new H(0,1,0),0),Qo={green:{sky:16777215,ground:14216930,hemi:1.55,sun:16775663,sunInt:1.75,shadow:.22,tower:{sky:16777215,ground:15135722,hemi:1.95,sun:16775144,sunInt:2,fill:16774109,fillInt:.85,shadow:.2}},wood:{sky:16774371,ground:14861210,hemi:1.5,sun:16769716,sunInt:1.72,shadow:.27,tower:{sky:16775406,ground:15521718,hemi:1.9,sun:16771270,sunInt:1.95,fill:16771789,fillInt:.8,shadow:.24}},night:{sky:15660031,ground:9147847,hemi:1.46,sun:15003135,sunInt:1.66,shadow:.34,tower:{sky:16054271,ground:12831728,hemi:2,sun:16773598,sunInt:2.05,fill:15265535,fillInt:.95,shadow:.3}}};class p_{constructor(t,e){this.canvas=t,this.safeRectFn=e,this.renderer=new Gv({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(0,0),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Jh,this.renderer.outputColorSpace=De,this.renderer.toneMapping=td,this.renderer.toneMappingExposure=1,this.scene=new Vv,this.camera=new Ye(nh,1,.1,1200),this.raycaster=new Kv,this.groundPlane=new ki(new H(0,1,0),0),this.dir=new H(0,Math.cos(sh),Math.sin(sh)).normalize(),this.baseDir=this.dir.clone(),this.region=null,this.hemi=new $v(16777215,14216930,1.55),this.scene.add(this.hemi);const i=new $c(16775663,1.75);i.castShadow=!0,i.shadow.mapSize.set(2048,2048),i.shadow.bias=-4e-4,i.shadow.normalBias=.02,i.shadow.camera.near=1,i.shadow.camera.far=60,this.sun=i,this.scene.add(i,i.target),this.fill=new $c(16777215,0),this.fill.castShadow=!1,this.scene.add(this.fill,this.fill.target),this.theme="green",this.towerLook=!1;const n=new me(new vs(400,400),new Xv({opacity:.22}));this.shadowMat=n.material,n.rotation.x=-Math.PI/2,n.receiveShadow=!0,this.scene.add(n),window.addEventListener("resize",()=>this.resize()),this.resize()}setTheme(t){this.theme=Qo[t]?t:"green",this.applyLighting()}setTowerLook(t){const e=!!t;this.towerLook!==e&&(this.towerLook=e,this.applyLighting())}applyLighting(){const t=Qo[this.theme]||Qo.green,e=this.towerLook&&t.tower?t.tower:t;this.hemi&&(this.hemi.color.setHex(e.sky),this.hemi.groundColor.setHex(e.ground),this.hemi.intensity=e.hemi),this.sun&&(this.sun.color.setHex(e.sun),this.sun.intensity=e.sunInt),this.fill&&(this.fill.color.setHex(e.fill||16777215),this.fill.intensity=e.fillInt||0),this.shadowMat&&(this.shadowMat.opacity=e.shadow)}resize(){const t=window.innerWidth,e=window.innerHeight;this.w=t,this.h=e,this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.region&&this.fitCamera(this.region)}safeRect(){const t=this.safeRectFn();return{left:t.left+Lr,top:t.top+Lr,right:t.right-Lr,bottom:t.bottom-Lr}}groundPoint(t,e,i=this.groundPlane){this.raycaster.setFromCamera(new Bt(t/this.w*2-1,-(e/this.h)*2+1),this.camera);const n=new H;return this.raycaster.ray.intersectPlane(i,n)?n:null}placeCamera(t,e){this.camera.position.copy(t).addScaledVector(this.dir,e),this.camera.lookAt(t),this.camera.updateMatrixWorld()}groundRectFor(t,e){Cs.constant=-e;const i=this.groundPoint(t.left,t.top,Cs),n=this.groundPoint(t.right,t.top,Cs),s=this.groundPoint(t.left,t.bottom,Cs),o=this.groundPoint(t.right,t.bottom,Cs),a=this.groundPoint(t.left,t.bottom),l=this.groundPoint(t.right,t.bottom);return!i||!n||!s||!o||!a||!l?null:{x0:Math.max(i.x,s.x),x1:Math.min(n.x,o.x),z0:Math.min(i.z,n.z),z1:Math.max(a.z,l.z)}}baseRect(t,e,i){this.placeCamera(rh,i);let n=this.groundRectFor(t,e);n||(n={x0:-6,x1:6,z0:-4,z1:4});let s=n.x1-n.x0,o=n.z1-n.z0;const a=(n.x0+n.x1)/2,l=(n.z0+n.z1)/2;return s/o>Ir&&(s=o*Ir),o/s>Ir&&(o=s*Ir),{x0:a-s/2,x1:a+s/2,z0:l-o/2,z1:l+o/2}}solveDist(t){let e=Math.log(u_),i=Math.log(f_);for(let n=0;n<40;n++){const s=(e+i)/2,o=this.baseRect(this.safeRect(),this.headroom||0,Math.exp(s));t(o)?i=s:e=s}return Math.exp(i)}computeRegion(t,e=0){this.dir.copy(this.baseDir),this.headroom=e;const i=this.solveDist(s=>(s.x1-s.x0)*(s.z1-s.z0)>=t),n=this.baseRect(this.safeRect(),e,i);return this.setRegion(n),n}computeLayoutRegion(t,e,i=0){this.dir.copy(this.baseDir),this.headroom=i;const n=this.solveDist(o=>o.x1-o.x0>=t&&o.z1-o.z0>=e),s=this.baseRect(this.safeRect(),i,n);return this.setRegion(s),s}setRegion(t){this.region=t;const e=t.x1-t.x0,i=t.z1-t.z0,n=new H((t.x0+t.x1)/2,0,(t.z0+t.z1)/2);this.sun.position.set(n.x+5,14,n.z+7),this.sun.target.position.copy(n),this.sun.target.updateMatrixWorld();const s=Math.max(e,i)/2+2,o=this.sun.shadow.camera;o.left=-s,o.right=s,o.top=s,o.bottom=-s,o.updateProjectionMatrix(),this.fitCamera(t)}fitCamera(t){const e=n=>n.x0<=t.x0&&n.x1>=t.x1&&n.z0<=t.z0&&n.z1>=t.z1,i=this.solveDist(e);this.placeCamera(rh,i)}screenPositionOf(t){const e=t.getWorldPosition(new H).project(this.camera);return{x:(e.x+1)/2*this.w,y:(1-e.y)/2*this.h}}projectedTileWidth(t){const e=t.getWorldPosition(new H),i=new H(1,0,0).applyQuaternion(t.quaternion),n=e.clone().addScaledVector(i,rt.W/2),s=e.project(this.camera),o=n.project(this.camera),a=(o.x-s.x)/2*this.w,l=(1-o.y-(1-s.y))/2*this.h;return Math.max(24,Math.hypot(a,l)*2)}pick(t,e,i){this.raycaster.setFromCamera(new Bt(t/this.w*2-1,-(e/this.h)*2+1),this.camera);const n=this.raycaster.intersectObjects(i,!1)[0];return n?n.object:null}frameTower({x:t=0,y:e=2,spanW:i=4.6,spanH:n=6.8}={}){const s=Qa.degToRad(32);this.dir.set(0,Math.sin(s),Math.cos(s)).normalize();const o=Math.tan(Qa.degToRad(nh)/2),a=this.w/Math.max(1,this.h),l=Math.max(n/(2*o),i/(2*o*a)),c=new H(t,e,0);if(this.placeCamera(c,l),this.sun){this.sun.position.set(t+5,e+11,13),this.sun.target.position.set(t,e,0),this.sun.target.updateMatrixWorld();const h=this.sun.shadow.camera,d=11;h.left=-d,h.right=d,h.top=d,h.bottom=-d,h.near=1,h.far=60,h.updateProjectionMatrix()}this.fill&&(this.fill.position.set(t-7,e+3,14),this.fill.target.position.set(t,e,0),this.fill.target.updateMatrixWorld()),this.region=null}render(){this.renderer.render(this.scene,this.camera)}}const Qs="#f4efe2",we={w:192,h:256,mx:6,my:8},es={w:we.w-we.mx*2,h:we.h-we.my*2},Dr={x:.095,y:.075},ro=10,qd=8,ta=we.w*ro,ea=we.h*qd,sl=ro*qd-2,oh=["#ffffff","#fff8ec","#eef8f0","#eef4ff","#fff0f4","#f7f3ff"],m_='"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji","Twemoji Mozilla",sans-serif',Xd='"PingFang SC","Microsoft YaHei","Noto Sans SC","Helvetica Neue",Arial,sans-serif',Ml=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6),g_=["🐼","🐱","🐶","🐘","🐙","🦁","🐯","🐰","🦊","🐵","🐸","🐔","🐧","🦆","🐢","🦀","🐠","🦋","🐝","🦉","🌸","🌻","🍉","🍇","🍓","🍣","🥐","🧁","🏮","⭐","🔔","🎈","🚀","⚽","🎲","🧩","🎯","🍀","🌙","❄️"],v_=[{id:"bt0",label:"北",color:"#1f1f1f"},{id:"bt1",label:"發",color:"#2e8b57"},{id:"bt3",label:"中",color:"#c62828"}],__=[...g_.map((r,t)=>({id:`b${t}`,label:r,kind:"emoji",bg:oh[t%oh.length]})),...v_.map(r=>({id:r.id,label:r.label,kind:"text",color:r.color,bg:"#fffdf7"}))],ah=["#c62828","#1f1f1f","#2e7d32","#1e5aa8","#d2691e","#7b1fa2"],$d=[{id:"jade",name:"玉格"},{id:"wave",name:"海波"},{id:"bloom",name:"花语"},{id:"night",name:"星夜"},{id:"lucky",name:"吉庆"}],tr="jade",Yd="ddp.patterns.v1";let Ot=Tn(Yd,{custom:[],disabled:[],back:tr,customBacks:[]});Ot.custom=Array.isArray(Ot.custom)?Ot.custom:[];Ot.disabled=Array.isArray(Ot.disabled)?Ot.disabled:[];Ot.customBacks=Array.isArray(Ot.customBacks)?Ot.customBacks:[];typeof Ot.back!="string"&&(Ot.back=tr);function ln(){yi(Yd,Ot)}const rl=new Map,Nr=new Map;function jd(r){return rl.get(r)||null}function er(r){if(rl.has(r))return Promise.resolve();let t=Nr.get(r);return t||(t=new Promise(e=>{const i=new Image;i.onload=()=>{rl.set(r,i),Nr.delete(r),e()},i.onerror=()=>{Nr.delete(r),e()},i.src=r}),Nr.set(r,t)),t}function x_(){const r=[...Ot.custom.filter(t=>t.kind==="image").map(t=>t.image),...Ot.customBacks.map(t=>t.image)];return Promise.all(r.filter(Boolean).map(er))}const Kd=()=>[...__,...Ot.custom],lh=r=>r.id.startsWith("c_"),Zd=r=>!Ot.disabled.includes(r.id),Re=()=>Kd().filter(Zd);function y_(r){const t=Ot.disabled.indexOf(r.id);t>=0?Ot.disabled.splice(t,1):Ot.disabled.push(r.id),ln()}function b_(r,t){const e=E_(r),i={id:`c_${Ml()}`,label:r.trim(),kind:e,color:t||"#c62828",bg:e==="emoji"?"#ffffff":"#fffdf7"};return Ot.custom.push(i),ln(),i}function M_(r){const t={id:`c_${Ml()}`,label:"图片",kind:"image",image:r,bg:"#ffffff"};return er(r),Ot.custom.push(t),ln(),t}function S_(r){Ot.custom=Ot.custom.filter(t=>t.id!==r),Ot.disabled=Ot.disabled.filter(t=>t!==r),ln()}const w_=/^[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{20E3}\u{1F3FB}-\u{1F3FF}\s]+$/u;function E_(r){return w_.test(r.trim())?"emoji":"text"}function Ur(){if($d.some(t=>t.id===Ot.back))return{kind:"builtin",id:Ot.back};const r=Ot.customBacks.find(t=>t.id===Ot.back);return r?{kind:"image",id:r.id,image:r.image}:{kind:"builtin",id:tr}}const T_=()=>Ot.back,A_=()=>[...Ot.customBacks];function C_(r){Ot.back=r,ln()}function R_(r){const t={id:`cb_${Ml()}`,image:r};return er(r),Ot.customBacks.push(t),ln(),t}function P_(r){Ot.customBacks=Ot.customBacks.filter(t=>t.id!==r),Ot.back===r&&(Ot.back=tr),ln()}function L_(){Ot={custom:[],disabled:[],back:tr,customBacks:[]},ln()}function Jd(r,t,e){return new Promise((i,n)=>{const s=new FileReader;s.onerror=n,s.onload=()=>{const o=new Image;o.onerror=n,o.onload=()=>{const a=document.createElement("canvas");a.width=t,a.height=e;const l=a.getContext("2d"),c=Math.max(t/o.naturalWidth,e/o.naturalHeight),h=o.naturalWidth*c,d=o.naturalHeight*c;l.drawImage(o,(t-h)/2,(e-d)/2,h,d),i(a.toDataURL("image/png"))},o.src=s.result},s.readAsDataURL(r)})}async function I_(r){const t=M_(await Jd(r,128,128));return await er(t.image),t}async function D_(r){const t=R_(await Jd(r,144,192));return await er(t.image),t}function Kr(r,t,e,i,n,s){r.beginPath(),r.moveTo(t+s,e),r.arcTo(t+i,e,t+i,e+n,s),r.arcTo(t+i,e+n,t,e+n,s),r.arcTo(t,e+n,t,e,s),r.arcTo(t,e,t+i,e,s),r.closePath()}function Rs(r,t,e,i,n){r.font=t(e);const s=r.measureText(i).width;return s>n&&(e*=n/s,r.font=t(e)),e}function N_(r,t,e,i,n,s){r.beginPath();for(let o=0;o<s*2;o++){const a=o%2?n:i,l=-Math.PI/2+o*Math.PI/s;r.lineTo(t+Math.cos(l)*a,e+Math.sin(l)*a)}r.closePath(),r.fill()}function Sl(r,t,e,i,n,s){Kr(r,t,e,i,n,i*.16),r.fillStyle=s.bg||"#ffffff",r.fill(),r.lineWidth=Math.max(2,i*.02),r.strokeStyle="rgba(60,40,20,0.10)",r.stroke(),Kr(r,t+i*.035,e+i*.035,i-i*.07,n-i*.07,i*.13),r.lineWidth=Math.max(1.5,i*.015),r.strokeStyle="rgba(255,255,255,0.95)",r.stroke(),r.textAlign="center",r.textBaseline="middle";const o=t+i/2,a=e+n/2;if(s.kind==="image"){const d=s.image&&jd(s.image);if(!d||!d.naturalWidth){r.fillStyle="#e5e0d5",Kr(r,t+i*.2,e+n*.28,i*.6,n*.44,i*.08),r.fill();return}const u=i*.17,f=Math.min((i-u*2)/d.naturalWidth,(n-u*2)/d.naturalHeight),g=d.naturalWidth*f,v=d.naturalHeight*f;r.drawImage(d,o-g/2,a-v/2,g,v);return}if(s.kind==="emoji"){const u=Rs(r,f=>`${Math.round(f)}px ${m_}`,n*.56,s.label,i*.8);r.fillStyle="#000",r.fillText(s.label,o,a+u*.06);return}const l=[...s.label],c=d=>`900 ${Math.round(d)}px ${Xd}`;r.fillStyle=s.color||"#c62828";const h=i*.78;if(l.length===1){const d=Rs(r,c,n*.62,l[0],h);r.fillText(l[0],o,a+d*.04)}else if(l.length===2){const d=Rs(r,c,n*.38,l[0],h);r.font=c(d),r.fillText(l[0],o,e+n*.31),r.fillText(l[1],o,e+n*.69)}else if(l.length===3){const d=Rs(r,c,n*.28,l[0],h);r.font=c(d),r.fillText(l[0],o,e+n*.22),r.fillText(l[1],o,e+n*.5),r.fillText(l[2],o,e+n*.78)}else{const d=Rs(r,c,i*.42,l[0],i*.44);r.font=c(d),r.fillText(l[0],t+i*.27,e+n*.27),r.fillText(l[1],t+i*.73,e+n*.27),r.fillText(l[2],t+i*.27,e+n*.73),r.fillText(l[3],t+i*.73,e+n*.73)}}function Qd(r,t,e,i,n,s){const o=i*.16,a=Math.max(2,i*.022),l=(c,h)=>Kr(r,t+c,e+c,i-c*2,n-c*2,h);if(s.kind==="image"){const c=s.image&&jd(s.image);if(l(0,o),r.fillStyle=Qs,r.fill(),c&&c.naturalWidth){r.save(),l(0,o),r.clip();const h=Math.max(i/c.naturalWidth,n/c.naturalHeight),d=c.naturalWidth*h,u=c.naturalHeight*h;r.drawImage(c,t+(i-d)/2,e+(n-u)/2,d,u),r.restore()}r.lineWidth=a,r.strokeStyle="rgba(60,40,20,0.18)",l(0,o),r.stroke();return}switch(s.id){case"wave":{l(0,o),r.fillStyle="#dff1f5",r.fill(),r.lineWidth=a,r.strokeStyle="#2a8ca3",r.stroke(),r.save(),l(a,o-a),r.clip(),r.strokeStyle="rgba(42,140,163,0.55)",r.lineWidth=a*.7;const c=i*.36;for(let h=0;;h++){const d=e+n-h*c*.5;if(d<e-c)break;const u=h%2?c/2:0;for(let f=t-c+u;f<t+i+c;f+=c)for(let g=1;g<=3;g++)r.beginPath(),r.arc(f,d,c/2*(g/3),Math.PI,0),r.stroke()}r.restore();break}case"bloom":{l(0,o),r.fillStyle="#ffe7ee",r.fill(),r.lineWidth=a,r.strokeStyle="#d94f78",r.stroke();const c=t+i/2,h=e+n/2,d=i*.3;r.fillStyle="#f47ea3";for(let u=0;u<5;u++){const f=-Math.PI/2+u*2*Math.PI/5;r.beginPath(),r.ellipse(c+Math.cos(f)*d*.6,h+Math.sin(f)*d*.6,d*.42,d*.28,f,0,Math.PI*2),r.fill()}r.beginPath(),r.arc(c,h,d*.28,0,Math.PI*2),r.fillStyle="#fff1a8",r.fill(),r.lineWidth=a*.6,r.strokeStyle="#e0b73a",r.stroke(),r.fillStyle="rgba(217,79,120,0.45)";for(const[u,f]of[[.2,.13],[.8,.13],[.2,.87],[.8,.87]])r.beginPath(),r.arc(t+i*u,e+n*f,i*.035,0,Math.PI*2),r.fill();break}case"night":{l(0,o),r.fillStyle="#233a6b",r.fill(),r.lineWidth=a,r.strokeStyle="#f4b942",r.stroke(),r.lineWidth=a*.5,r.strokeStyle="rgba(244,185,66,0.6)",l(a*2.2,o*.8),r.stroke();const c=t+i*.5,h=e+n*.4,d=i*.2;r.fillStyle="#f8d56a",r.beginPath(),r.arc(c,h,d,0,Math.PI*2),r.fill(),r.fillStyle="#233a6b",r.beginPath(),r.arc(c+d*.45,h-d*.25,d*.85,0,Math.PI*2),r.fill(),r.fillStyle="#f8d56a";const u=[[.22,.17,.05],[.78,.22,.04],[.3,.64,.035],[.74,.6,.05],[.5,.82,.04],[.24,.87,.03],[.8,.85,.03],[.5,.12,.03]];for(const[f,g,v]of u)N_(r,t+i*f,e+n*g,i*v*2,i*v*.7,4);break}case"lucky":{l(0,o),r.fillStyle="#cf3a2d",r.fill(),r.lineWidth=a,r.strokeStyle="#f6cf5a",r.stroke(),r.lineWidth=a*.6,r.strokeStyle="rgba(246,207,90,0.8)",l(a*2.2,o*.8),r.stroke();const c=t+i/2,h=e+n/2,d=i*.3;r.beginPath(),r.arc(c,h,d,0,Math.PI*2),r.fillStyle="#f6cf5a",r.fill(),r.beginPath(),r.arc(c,h,d*.84,0,Math.PI*2),r.lineWidth=a*.6,r.strokeStyle="#cf3a2d",r.stroke(),r.fillStyle="#cf3a2d",r.font=`900 ${Math.round(i*.38)}px ${Xd}`,r.textAlign="center",r.textBaseline="middle",r.fillText("福",c,h+i*.015),r.fillStyle="#f6cf5a";for(const[u,f]of[[.22,.14],[.78,.14],[.22,.86],[.78,.86]])r.beginPath(),r.arc(t+i*u,e+n*f,i*.035,0,Math.PI*2),r.fill();break}default:{l(0,o),r.fillStyle="#e4efe6",r.fill(),r.lineWidth=a,r.strokeStyle="#3b8f6e",r.stroke(),r.save(),l(2,o*.9),r.clip(),r.strokeStyle="rgba(59,143,110,0.35)",r.lineWidth=Math.max(1.5,i*.015);const c=i*.14;for(let u=-n;u<i+n;u+=c)r.beginPath(),r.moveTo(t+u,e),r.lineTo(t+u+n,e+n),r.stroke(),r.beginPath(),r.moveTo(t+u+n,e),r.lineTo(t+u,e+n),r.stroke();r.restore();const h=t+i/2,d=e+n/2;r.beginPath(),r.moveTo(h,d-n*.16),r.lineTo(h+i*.2,d),r.lineTo(h,d+n*.16),r.lineTo(h-i*.2,d),r.closePath(),r.fillStyle="#f7f3e8",r.fill(),r.lineWidth=Math.max(2,i*.022),r.strokeStyle="#3b8f6e",r.stroke()}}}function U_(r,t,e,i,n){const s=r.createLinearGradient(0,e,0,e+n);s.addColorStop(0,"#fffdf8"),s.addColorStop(1,"#efe7d5"),r.fillStyle=s,r.fillRect(t,e,i,n)}const Ys=(r,t,e=es.w,i=es.h)=>({x:r+e*Dr.x,y:t+i*Dr.y,w:e*(1-Dr.x*2),h:i*(1-Dr.y*2)});function jn(r,t){const e=r.slice(0,sl),i=document.createElement("canvas");i.width=ta,i.height=ea;const n=i.getContext("2d"),s=f=>({x:f%ro*we.w,y:Math.floor(f/ro)*we.h}),o=(f,g)=>{n.fillStyle=Qs,n.fillRect(f,g,we.w,we.h)},a=f=>{const{x:g,y:v}=s(f),m=g+we.mx,p=v+we.my;return{u0:m/ta,u1:(m+es.w)/ta,v0:1-(p+es.h)/ea,v1:1-p/ea}};let l=s(0);o(l.x,l.y),U_(n,l.x+we.mx,l.y+we.my,es.w,es.h);const c={canvas:i,cells:new Map,patterns:e,back:t},h=f=>{const{x:g,y:v}=s(1);o(g,v);const m=Ys(g+we.mx,v+we.my);Qd(n,m.x,m.y,m.w,m.h,f),c.back=f};h(t),c.cells.set("__side",a(0)),c.cells.set("__back",a(1)),e.forEach((f,g)=>{const v=g+2,{x:m,y:p}=s(v);o(m,p);const _=Ys(m+we.mx,p+we.my);Sl(n,_.x,_.y,_.w,_.h,f),c.cells.set(f.id,a(v))});const d=new Dd(i);d.colorSpace=De,d.anisotropy=8,d.generateMipmaps=!0,d.minFilter=en,d.magFilter=oi;const u=new Nd({map:d,roughness:.55,metalness:0});return c.texture=d,c.material=u,c.redrawBack=f=>{h(f),d.needsUpdate=!0},c}const je={w:96,h:128},ch=new Map;function yn(r){let t=ch.get(r.id);if(!t){const e=document.createElement("canvas");e.width=je.w,e.height=je.h;const i=e.getContext("2d");i.fillStyle=Qs,i.fillRect(0,0,je.w,je.h);const n=Ys(0,0,je.w,je.h);Sl(i,n.x,n.y,n.w,n.h,r),t=e.toDataURL(),ch.set(r.id,t)}return t}const Kn={w:288,h:384},hh=new Map;function dh(r){let t=hh.get(r.id);if(!t){const e=document.createElement("canvas");e.width=Kn.w,e.height=Kn.h;const i=e.getContext("2d");i.fillStyle=Qs,i.fillRect(0,0,Kn.w,Kn.h);const n=Ys(0,0,Kn.w,Kn.h);Sl(i,n.x,n.y,n.w,n.h,r),t=e.toDataURL(),hh.set(r.id,t)}return t}const uh=new Map;function fh(r){let t=uh.get(r.id);if(!t){const e=document.createElement("canvas");e.width=je.w,e.height=je.h;const i=e.getContext("2d");i.fillStyle=Qs,i.fillRect(0,0,je.w,je.h);const n=Ys(0,0,je.w,je.h);Qd(i,n.x,n.y,n.w,n.h,r),t=e.toDataURL(),uh.set(r.id,t)}return t}class li{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){const t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){const t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){const e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new y);const e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new y);const i=this.elements,n=t.x,s=t.y,o=t.z;return e.x=i[0]*n+i[1]*s+i[2]*o,e.y=i[3]*n+i[4]*s+i[5]*o,e.z=i[6]*n+i[7]*s+i[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new li);const i=this.elements,n=t.elements,s=e.elements,o=i[0],a=i[1],l=i[2],c=i[3],h=i[4],d=i[5],u=i[6],f=i[7],g=i[8],v=n[0],m=n[1],p=n[2],_=n[3],M=n[4],x=n[5],R=n[6],S=n[7],A=n[8];return s[0]=o*v+a*_+l*R,s[1]=o*m+a*M+l*S,s[2]=o*p+a*x+l*A,s[3]=c*v+h*_+d*R,s[4]=c*m+h*M+d*S,s[5]=c*p+h*x+d*A,s[6]=u*v+f*_+g*R,s[7]=u*m+f*M+g*S,s[8]=u*p+f*x+g*A,e}scale(t,e){e===void 0&&(e=new li);const i=this.elements,n=e.elements;for(let s=0;s!==3;s++)n[3*s+0]=t.x*i[3*s+0],n[3*s+1]=t.y*i[3*s+1],n[3*s+2]=t.z*i[3*s+2];return e}solve(t,e){e===void 0&&(e=new y);const i=3,n=4,s=[];let o,a;for(o=0;o<i*n;o++)s.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)s[o+n*a]=this.elements[o+3*a];s[3]=t.x,s[7]=t.y,s[11]=t.z;let l=3;const c=l;let h;const d=4;let u;do{if(o=c-l,s[o+n*o]===0){for(a=o+1;a<c;a++)if(s[o+n*a]!==0){h=d;do u=d-h,s[u+n*o]+=s[u+n*a];while(--h);break}}if(s[o+n*o]!==0)for(a=o+1;a<c;a++){const f=s[o+n*a]/s[o+n*o];h=d;do u=d-h,s[u+n*a]=u<=o?0:s[u+n*a]-s[u+n*o]*f;while(--h)}}while(--l);if(e.z=s[2*n+3]/s[2*n+2],e.y=(s[1*n+3]-s[1*n+2]*e.z)/s[1*n+1],e.x=(s[0*n+3]-s[0*n+2]*e.z-s[0*n+1]*e.y)/s[0*n+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,i){if(i===void 0)return this.elements[e+3*t];this.elements[e+3*t]=i}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let i=0;i<9;i++)t+=this.elements[i]+",";return t}reverse(t){t===void 0&&(t=new li);const e=3,i=6,n=F_;let s,o;for(s=0;s<3;s++)for(o=0;o<3;o++)n[s+i*o]=this.elements[s+3*o];n[3]=1,n[9]=0,n[15]=0,n[4]=0,n[10]=1,n[16]=0,n[5]=0,n[11]=0,n[17]=1;let a=3;const l=a;let c;const h=i;let d;do{if(s=l-a,n[s+i*s]===0){for(o=s+1;o<l;o++)if(n[s+i*o]!==0){c=h;do d=h-c,n[d+i*s]+=n[d+i*o];while(--c);break}}if(n[s+i*s]!==0)for(o=s+1;o<l;o++){const u=n[s+i*o]/n[s+i*s];c=h;do d=h-c,n[d+i*o]=d<=s?0:n[d+i*o]-n[d+i*s]*u;while(--c)}}while(--a);s=2;do{o=s-1;do{const u=n[s+i*o]/n[s+i*s];c=i;do d=i-c,n[d+i*o]=n[d+i*o]-n[d+i*s]*u;while(--c)}while(o--)}while(--s);s=2;do{const u=1/n[s+i*s];c=i;do d=i-c,n[d+i*s]=n[d+i*s]*u;while(--c)}while(s--);s=2;do{o=2;do{if(d=n[e+o+i*s],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,o,d)}while(o--)}while(s--);return t}setRotationFromQuaternion(t){const e=t.x,i=t.y,n=t.z,s=t.w,o=e+e,a=i+i,l=n+n,c=e*o,h=e*a,d=e*l,u=i*a,f=i*l,g=n*l,v=s*o,m=s*a,p=s*l,_=this.elements;return _[0]=1-(u+g),_[1]=h-p,_[2]=d+m,_[3]=h+p,_[4]=1-(c+g),_[5]=f-v,_[6]=d-m,_[7]=f+v,_[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new li);const e=this.elements,i=t.elements;let n;return i[0]=e[0],i[4]=e[4],i[8]=e[8],n=e[1],i[1]=e[3],i[3]=n,n=e[2],i[2]=e[6],i[6]=n,n=e[5],i[5]=e[7],i[7]=n,t}}const F_=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class y{constructor(t,e,i){t===void 0&&(t=0),e===void 0&&(e=0),i===void 0&&(i=0),this.x=t,this.y=e,this.z=i}cross(t,e){e===void 0&&(e=new y);const i=t.x,n=t.y,s=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*s-l*n,e.y=l*i-o*s,e.z=o*n-a*i,e}set(t,e,i){return this.x=t,this.y=e,this.z=i,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new y(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new y(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new li([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const t=this.x,e=this.y,i=this.z,n=Math.sqrt(t*t+e*e+i*i);if(n>0){const s=1/n;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return n}unit(t){t===void 0&&(t=new y);const e=this.x,i=this.y,n=this.z;let s=Math.sqrt(e*e+i*i+n*n);return s>0?(s=1/s,t.x=e*s,t.y=i*s,t.z=n*s):(t.x=1,t.y=0,t.z=0),t}length(){const t=this.x,e=this.y,i=this.z;return Math.sqrt(t*t+e*e+i*i)}lengthSquared(){return this.dot(this)}distanceTo(t){const e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(o-i)*(o-i)+(a-n)*(a-n))}distanceSquared(t){const e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z;return(s-e)*(s-e)+(o-i)*(o-i)+(a-n)*(a-n)}scale(t,e){e===void 0&&(e=new y);const i=this.x,n=this.y,s=this.z;return e.x=t*i,e.y=t*n,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new y),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,i){return i===void 0&&(i=new y),i.x=this.x+t*e.x,i.y=this.y+t*e.y,i.z=this.z+t*e.z,i}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new y),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){const i=this.length();if(i>0){const n=k_,s=1/i;n.set(this.x*s,this.y*s,this.z*s);const o=B_;Math.abs(n.x)<.9?(o.set(1,0,0),n.cross(o,t)):(o.set(0,1,0),n.cross(o,t)),n.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,i){const n=this.x,s=this.y,o=this.z;i.x=n+(t.x-n)*e,i.y=s+(t.y-s)*e,i.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(ph),ph.almostEquals(t,e)}clone(){return new y(this.x,this.y,this.z)}}y.ZERO=new y(0,0,0);y.UNIT_X=new y(1,0,0);y.UNIT_Y=new y(0,1,0);y.UNIT_Z=new y(0,0,1);const k_=new y,B_=new y,ph=new y;class We{constructor(t){t===void 0&&(t={}),this.lowerBound=new y,this.upperBound=new y,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,i,n){const s=this.lowerBound,o=this.upperBound,a=i;s.copy(t[0]),a&&a.vmult(s,s),o.copy(s);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,mh),c=mh),c.x>o.x&&(o.x=c.x),c.x<s.x&&(s.x=c.x),c.y>o.y&&(o.y=c.y),c.y<s.y&&(s.y=c.y),c.z>o.z&&(o.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(o,o)),n&&(s.x-=n,s.y-=n,s.z-=n,o.x+=n,o.y+=n,o.z+=n),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new We().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){const e=this.lowerBound,i=this.upperBound,n=t.lowerBound,s=t.upperBound,o=n.x<=i.x&&i.x<=s.x||e.x<=s.x&&s.x<=i.x,a=n.y<=i.y&&i.y<=s.y||e.y<=s.y&&s.y<=i.y,l=n.z<=i.z&&i.z<=s.z||e.z<=s.z&&s.z<=i.z;return o&&a&&l}volume(){const t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){const e=this.lowerBound,i=this.upperBound,n=t.lowerBound,s=t.upperBound;return e.x<=n.x&&i.x>=s.x&&e.y<=n.y&&i.y>=s.y&&e.z<=n.z&&i.z>=s.z}getCorners(t,e,i,n,s,o,a,l){const c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),i.set(h.x,h.y,c.z),n.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){const i=gh,n=i[0],s=i[1],o=i[2],a=i[3],l=i[4],c=i[5],h=i[6],d=i[7];this.getCorners(n,s,o,a,l,c,h,d);for(let u=0;u!==8;u++){const f=i[u];t.pointToLocal(f,f)}return e.setFromPoints(i)}toWorldFrame(t,e){const i=gh,n=i[0],s=i[1],o=i[2],a=i[3],l=i[4],c=i[5],h=i[6],d=i[7];this.getCorners(n,s,o,a,l,c,h,d);for(let u=0;u!==8;u++){const f=i[u];t.pointToWorld(f,f)}return e.setFromPoints(i)}overlapsRay(t){const{direction:e,from:i}=t,n=1/e.x,s=1/e.y,o=1/e.z,a=(this.lowerBound.x-i.x)*n,l=(this.upperBound.x-i.x)*n,c=(this.lowerBound.y-i.y)*s,h=(this.upperBound.y-i.y)*s,d=(this.lowerBound.z-i.z)*o,u=(this.upperBound.z-i.z)*o,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(d,u)),g=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(d,u));return!(g<0||f>g)}}const mh=new y,gh=[new y,new y,new y,new y,new y,new y,new y,new y];class vh{constructor(){this.matrix=[]}get(t,e){let{index:i}=t,{index:n}=e;if(n>i){const s=n;n=i,i=s}return this.matrix[(i*(i+1)>>1)+n-1]}set(t,e,i){let{index:n}=t,{index:s}=e;if(s>n){const o=s;s=n,n=o}this.matrix[(n*(n+1)>>1)+s-1]=i?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}}class tu{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;return i[t]===void 0&&(i[t]=[]),i[t].includes(e)||i[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return!!(i[t]!==void 0&&i[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;const i=this._listeners;if(i[t]===void 0)return this;const n=i[t].indexOf(e);return n!==-1&&i[t].splice(n,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;const i=this._listeners[t.type];if(i!==void 0){t.target=this;for(let n=0,s=i.length;n<s;n++)i[n].call(this,t)}return this}}class _e{constructor(t,e,i,n){t===void 0&&(t=0),e===void 0&&(e=0),i===void 0&&(i=0),n===void 0&&(n=1),this.x=t,this.y=e,this.z=i,this.w=n}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){const i=Math.sin(e*.5);return this.x=t.x*i,this.y=t.y*i,this.z=t.z*i,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new y),this.normalize();const e=2*Math.acos(this.w),i=Math.sqrt(1-this.w*this.w);return i<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/i,t.y=this.y/i,t.z=this.z/i),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){const i=O_,n=z_;t.tangents(i,n),this.setFromAxisAngle(i,Math.PI)}else{const i=t.cross(e);this.x=i.x,this.y=i.y,this.z=i.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new _e);const i=this.x,n=this.y,s=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=i*h+o*a+n*c-s*l,e.y=n*h+o*l+s*a-i*c,e.z=s*h+o*c+i*l-n*a,e.w=o*h-i*a-n*l-s*c,e}inverse(t){t===void 0&&(t=new _e);const e=this.x,i=this.y,n=this.z,s=this.w;this.conjugate(t);const o=1/(e*e+i*i+n*n+s*s);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new _e),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){const t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new y);const i=t.x,n=t.y,s=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*i+a*s-l*n,d=c*n+l*i-o*s,u=c*s+o*n-a*i,f=-o*i-a*n-l*s;return e.x=h*c+f*-o+d*-l-u*-a,e.y=d*c+f*-a+u*-o-h*-l,e.z=u*c+f*-l+h*-a-d*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let i,n,s;const o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":const h=o*a+l*c;if(h>.499&&(i=2*Math.atan2(o,c),n=Math.PI/2,s=0),h<-.499&&(i=-2*Math.atan2(o,c),n=-Math.PI/2,s=0),i===void 0){const d=o*o,u=a*a,f=l*l;i=Math.atan2(2*a*c-2*o*l,1-2*u-2*f),n=Math.asin(2*h),s=Math.atan2(2*o*c-2*a*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=i,t.z=n,t.x=s}setFromEuler(t,e,i,n){n===void 0&&(n="XYZ");const s=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(i/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(i/2);return n==="XYZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):n==="YXZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):n==="ZXY"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):n==="ZYX"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):n==="YZX"?(this.x=l*o*a+s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a-l*c*h):n==="XZY"&&(this.x=l*o*a-s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a+l*c*h),this}clone(){return new _e(this.x,this.y,this.z,this.w)}slerp(t,e,i){i===void 0&&(i=new _e);const n=this.x,s=this.y,o=this.z,a=this.w;let l=t.x,c=t.y,h=t.z,d=t.w,u,f,g,v,m;return f=n*l+s*c+o*h+a*d,f<0&&(f=-f,l=-l,c=-c,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),g=Math.sin(u),v=Math.sin((1-e)*u)/g,m=Math.sin(e*u)/g):(v=1-e,m=e),i.x=v*n+m*l,i.y=v*s+m*c,i.z=v*o+m*h,i.w=v*a+m*d,i}integrate(t,e,i,n){n===void 0&&(n=new _e);const s=t.x*i.x,o=t.y*i.y,a=t.z*i.z,l=this.x,c=this.y,h=this.z,d=this.w,u=e*.5;return n.x+=u*(s*d+o*h-a*c),n.y+=u*(o*d+a*l-s*h),n.z+=u*(a*d+s*c-o*l),n.w+=u*(-s*l-o*c-a*h),n}}const O_=new y,z_=new y,H_={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class vt{constructor(t){t===void 0&&(t={}),this.id=vt.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,i,n){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}vt.idCounter=0;vt.types=H_;class Zt{constructor(t){t===void 0&&(t={}),this.position=new y,this.quaternion=new _e,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return Zt.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return Zt.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new y),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,i,n){return n===void 0&&(n=new y),i.vsub(t,n),e.conjugate(_h),_h.vmult(n,n),n}static pointToWorldFrame(t,e,i,n){return n===void 0&&(n=new y),e.vmult(i,n),n.vadd(t,n),n}static vectorToWorldFrame(t,e,i){return i===void 0&&(i=new y),t.vmult(e,i),i}static vectorToLocalFrame(t,e,i,n){return n===void 0&&(n=new y),e.w*=-1,e.vmult(i,n),e.w*=-1,n}}const _h=new _e;class Ws extends vt{constructor(t){t===void 0&&(t={});const{vertices:e=[],faces:i=[],normals:n=[],axes:s,boundingSphereRadius:o}=t;super({type:vt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=i,this.faceNormals=n,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const t=this.faces,e=this.vertices,i=this.uniqueEdges;i.length=0;const n=new y;for(let s=0;s!==t.length;s++){const o=t[s],a=o.length;for(let l=0;l!==a;l++){const c=(l+1)%a;e[o[l]].vsub(e[o[c]],n),n.normalize();let h=!1;for(let d=0;d!==i.length;d++)if(i[d].almostEquals(n)||i[d].almostEquals(n)){h=!0;break}h||i.push(n.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let n=0;n<this.faces[t].length;n++)if(!this.vertices[this.faces[t][n]])throw new Error(`Vertex ${this.faces[t][n]} not found!`);const e=this.faceNormals[t]||new y;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;const i=this.vertices[this.faces[t][0]];if(e.dot(i)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let n=0;n<this.faces[t].length;n++)console.warn(`.vertices[${this.faces[t][n]}] = Vec3(${this.vertices[this.faces[t][n]].toString()})`)}}}getFaceNormal(t,e){const i=this.faces[t],n=this.vertices[i[0]],s=this.vertices[i[1]],o=this.vertices[i[2]];Ws.computeNormal(n,s,o,e)}static computeNormal(t,e,i,n){const s=new y,o=new y;e.vsub(t,o),i.vsub(e,s),s.cross(o,n),n.isZero()||n.normalize()}clipAgainstHull(t,e,i,n,s,o,a,l,c){const h=new y;let d=-1,u=-Number.MAX_VALUE;for(let g=0;g<i.faces.length;g++){h.copy(i.faceNormals[g]),s.vmult(h,h);const v=h.dot(o);v>u&&(u=v,d=g)}const f=[];for(let g=0;g<i.faces[d].length;g++){const v=i.vertices[i.faces[d][g]],m=new y;m.copy(v),s.vmult(m,m),n.vadd(m,m),f.push(m)}d>=0&&this.clipFaceAgainstHull(o,t,e,f,a,l,c)}findSeparatingAxis(t,e,i,n,s,o,a,l){const c=new y,h=new y,d=new y,u=new y,f=new y,g=new y;let v=Number.MAX_VALUE;const m=this;if(m.uniqueAxes)for(let p=0;p!==m.uniqueAxes.length;p++){i.vmult(m.uniqueAxes[p],c);const _=m.testSepAxis(c,t,e,i,n,s);if(_===!1)return!1;_<v&&(v=_,o.copy(c))}else{const p=a?a.length:m.faces.length;for(let _=0;_<p;_++){const M=a?a[_]:_;c.copy(m.faceNormals[M]),i.vmult(c,c);const x=m.testSepAxis(c,t,e,i,n,s);if(x===!1)return!1;x<v&&(v=x,o.copy(c))}}if(t.uniqueAxes)for(let p=0;p!==t.uniqueAxes.length;p++){s.vmult(t.uniqueAxes[p],h);const _=m.testSepAxis(h,t,e,i,n,s);if(_===!1)return!1;_<v&&(v=_,o.copy(h))}else{const p=l?l.length:t.faces.length;for(let _=0;_<p;_++){const M=l?l[_]:_;h.copy(t.faceNormals[M]),s.vmult(h,h);const x=m.testSepAxis(h,t,e,i,n,s);if(x===!1)return!1;x<v&&(v=x,o.copy(h))}}for(let p=0;p!==m.uniqueEdges.length;p++){i.vmult(m.uniqueEdges[p],u);for(let _=0;_!==t.uniqueEdges.length;_++)if(s.vmult(t.uniqueEdges[_],f),u.cross(f,g),!g.almostZero()){g.normalize();const M=m.testSepAxis(g,t,e,i,n,s);if(M===!1)return!1;M<v&&(v=M,o.copy(g))}}return n.vsub(e,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,i,n,s,o){const a=this;Ws.project(a,t,i,n,ia),Ws.project(e,t,s,o,na);const l=ia[0],c=ia[1],h=na[0],d=na[1];if(l<d||h<c)return!1;const u=l-d,f=h-c;return u<f?u:f}calculateLocalInertia(t,e){const i=new y,n=new y;this.computeLocalAABB(n,i);const s=i.x-n.x,o=i.y-n.y,a=i.z-n.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*s*2*s)}getPlaneConstantOfFace(t){const e=this.faces[t],i=this.faceNormals[t],n=this.vertices[e[0]];return-i.dot(n)}clipFaceAgainstHull(t,e,i,n,s,o,a){const l=new y,c=new y,h=new y,d=new y,u=new y,f=new y,g=new y,v=new y,m=this,p=[],_=n,M=p;let x=-1,R=Number.MAX_VALUE;for(let b=0;b<m.faces.length;b++){l.copy(m.faceNormals[b]),i.vmult(l,l);const P=l.dot(t);P<R&&(R=P,x=b)}if(x<0)return;const S=m.faces[x];S.connectedFaces=[];for(let b=0;b<m.faces.length;b++)for(let P=0;P<m.faces[b].length;P++)S.indexOf(m.faces[b][P])!==-1&&b!==x&&S.connectedFaces.indexOf(b)===-1&&S.connectedFaces.push(b);const A=S.length;for(let b=0;b<A;b++){const P=m.vertices[S[b]],V=m.vertices[S[(b+1)%A]];P.vsub(V,c),h.copy(c),i.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[x]),i.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(P),i.vmult(f,f),e.vadd(f,f);const L=S.connectedFaces[b];g.copy(this.faceNormals[L]);const U=this.getPlaneConstantOfFace(L);v.copy(g),i.vmult(v,v);const N=U-v.dot(e);for(this.clipFaceAgainstPlane(_,M,v,N);_.length;)_.shift();for(;M.length;)_.push(M.shift())}g.copy(this.faceNormals[x]);const I=this.getPlaneConstantOfFace(x);v.copy(g),i.vmult(v,v);const T=I-v.dot(e);for(let b=0;b<_.length;b++){let P=v.dot(_[b])+T;if(P<=s&&(console.log(`clamped: depth=${P} to minDist=${s}`),P=s),P<=o){const V=_[b];if(P<=1e-6){const L={point:V,normal:v,depth:P};a.push(L)}}}}clipFaceAgainstPlane(t,e,i,n){let s,o;const a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];s=i.dot(l)+n;for(let h=0;h<a;h++){if(c=t[h],o=i.dot(c)+n,s<0)if(o<0){const d=new y;d.copy(c),e.push(d)}else{const d=new y;l.lerp(c,s/(s-o),d),e.push(d)}else if(o<0){const d=new y;l.lerp(c,s/(s-o),d),e.push(d),e.push(c)}l=c,s=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new y);const i=this.vertices,n=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(i[s],n[s]),t.vadd(n[s],n[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){const i=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let n=0;n<this.vertices.length;n++){const s=i[n];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){const e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new y);const i=this.faceNormals,n=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(i[s],n[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0;const e=this.vertices;for(let i=0;i!==e.length;i++){const n=e[i].lengthSquared();n>t&&(t=n)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,i,n){const s=this.vertices;let o,a,l,c,h,d,u=new y;for(let f=0;f<s.length;f++){u.copy(s[f]),e.vmult(u,u),t.vadd(u,u);const g=u;(o===void 0||g.x<o)&&(o=g.x),(c===void 0||g.x>c)&&(c=g.x),(a===void 0||g.y<a)&&(a=g.y),(h===void 0||g.y>h)&&(h=g.y),(l===void 0||g.z<l)&&(l=g.z),(d===void 0||g.z>d)&&(d=g.z)}i.set(o,a,l),n.set(c,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new y);const e=this.vertices;for(let i=0;i<e.length;i++)t.vadd(e[i],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){const i=this.vertices.length,n=this.vertices;if(e){for(let s=0;s<i;s++){const o=n[s];e.vmult(o,o)}for(let s=0;s<this.faceNormals.length;s++){const o=this.faceNormals[s];e.vmult(o,o)}}if(t)for(let s=0;s<i;s++){const o=n[s];o.vadd(t,o)}}pointIsInside(t){const e=this.vertices,i=this.faces,n=this.faceNormals,s=new y;this.getAveragePointLocal(s);for(let o=0;o<this.faces.length;o++){let a=n[o];const l=e[i[o][0]],c=new y;t.vsub(l,c);const h=a.dot(c),d=new y;s.vsub(l,d);const u=a.dot(d);if(h<0&&u>0||h>0&&u<0)return!1}return-1}static project(t,e,i,n,s){const o=t.vertices.length,a=G_;let l=0,c=0;const h=V_,d=t.vertices;h.setZero(),Zt.vectorToLocalFrame(i,n,e,a),Zt.pointToLocalFrame(i,n,h,h);const u=h.dot(a);c=l=d[0].dot(a);for(let f=1;f<o;f++){const g=d[f].dot(a);g>l&&(l=g),g<c&&(c=g)}if(c-=u,l-=u,c>l){const f=c;c=l,l=f}s[0]=l,s[1]=c}}const ia=[],na=[];new y;const G_=new y,V_=new y;class An extends vt{constructor(t){super({type:vt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const t=this.halfExtents.x,e=this.halfExtents.y,i=this.halfExtents.z,n=y,s=[new n(-t,-e,-i),new n(t,-e,-i),new n(t,e,-i),new n(-t,e,-i),new n(-t,-e,i),new n(t,-e,i),new n(t,e,i),new n(-t,e,i)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new n(0,0,1),new n(0,1,0),new n(1,0,0)],l=new Ws({vertices:s,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new y),An.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,i){const n=t;i.x=1/12*e*(2*n.y*2*n.y+2*n.z*2*n.z),i.y=1/12*e*(2*n.x*2*n.x+2*n.z*2*n.z),i.z=1/12*e*(2*n.y*2*n.y+2*n.x*2*n.x)}getSideNormals(t,e){const i=t,n=this.halfExtents;if(i[0].set(n.x,0,0),i[1].set(0,n.y,0),i[2].set(0,0,n.z),i[3].set(-n.x,0,0),i[4].set(0,-n.y,0),i[5].set(0,0,-n.z),e!==void 0)for(let s=0;s!==i.length;s++)e.vmult(i[s],i[s]);return i}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,i){const n=this.halfExtents,s=[[n.x,n.y,n.z],[-n.x,n.y,n.z],[-n.x,-n.y,n.z],[-n.x,-n.y,-n.z],[n.x,-n.y,-n.z],[n.x,n.y,-n.z],[-n.x,n.y,-n.z],[n.x,-n.y,n.z]];for(let o=0;o<s.length;o++)Zi.set(s[o][0],s[o][1],s[o][2]),e.vmult(Zi,Zi),t.vadd(Zi,Zi),i(Zi.x,Zi.y,Zi.z)}calculateWorldAABB(t,e,i,n){const s=this.halfExtents;fi[0].set(s.x,s.y,s.z),fi[1].set(-s.x,s.y,s.z),fi[2].set(-s.x,-s.y,s.z),fi[3].set(-s.x,-s.y,-s.z),fi[4].set(s.x,-s.y,-s.z),fi[5].set(s.x,s.y,-s.z),fi[6].set(-s.x,s.y,-s.z),fi[7].set(s.x,-s.y,s.z);const o=fi[0];e.vmult(o,o),t.vadd(o,o),n.copy(o),i.copy(o);for(let a=1;a<8;a++){const l=fi[a];e.vmult(l,l),t.vadd(l,l);const c=l.x,h=l.y,d=l.z;c>n.x&&(n.x=c),h>n.y&&(n.y=h),d>n.z&&(n.z=d),c<i.x&&(i.x=c),h<i.y&&(i.y=h),d<i.z&&(i.z=d)}}}const Zi=new y,fi=[new y,new y,new y,new y,new y,new y,new y,new y],wl={DYNAMIC:1,STATIC:2,KINEMATIC:4},El={AWAKE:0,SLEEPY:1,SLEEPING:2};class ct extends tu{constructor(t){t===void 0&&(t={}),super(),this.id=ct.idCounter++,this.index=-1,this.world=null,this.vlambda=new y,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new y,this.previousPosition=new y,this.interpolatedPosition=new y,this.initPosition=new y,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new y,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new y,this.force=new y;const e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?ct.STATIC:ct.DYNAMIC,typeof t.type==typeof ct.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=ct.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new y,this.quaternion=new _e,this.initQuaternion=new _e,this.previousQuaternion=new _e,this.interpolatedQuaternion=new _e,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new y,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new y,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new y,this.invInertia=new y,this.invInertiaWorld=new li,this.invMassSolve=0,this.invInertiaSolve=new y,this.invInertiaWorldSolve=new li,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new y(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new y(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new We,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new y,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){const t=this.sleepState;this.sleepState=ct.AWAKE,this.wakeUpAfterNarrowphase=!1,t===ct.SLEEPING&&this.dispatchEvent(ct.wakeupEvent)}sleep(){this.sleepState=ct.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){const e=this.sleepState,i=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),n=this.sleepSpeedLimit**2;e===ct.AWAKE&&i<n?(this.sleepState=ct.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(ct.sleepyEvent)):e===ct.SLEEPY&&i>n?this.wakeUp():e===ct.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(ct.sleepEvent))}}updateSolveMassProperties(){this.sleepState===ct.SLEEPING||this.type===ct.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new y),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new y),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new y),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new y),this.quaternion.vmult(t,e),e}addShape(t,e,i){const n=new y,s=new _e;return e&&n.copy(e),i&&s.copy(i),this.shapes.push(t),this.shapeOffsets.push(n),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){const e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){const t=this.shapes,e=this.shapeOffsets,i=t.length;let n=0;for(let s=0;s!==i;s++){const o=t[s];o.updateBoundingSphereRadius();const a=e[s].length(),l=o.boundingSphereRadius;a+l>n&&(n=a+l)}this.boundingRadius=n}updateAABB(){const t=this.shapes,e=this.shapeOffsets,i=this.shapeOrientations,n=t.length,s=W_,o=q_,a=this.quaternion,l=this.aabb,c=X_;for(let h=0;h!==n;h++){const d=t[h];a.vmult(e[h],s),s.vadd(this.position,s),a.mult(i[h],o),d.calculateWorldAABB(s,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){const e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){const i=$_,n=Y_;i.setRotationFromQuaternion(this.quaternion),i.transpose(n),i.scale(e,i),i.mmult(n,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new y),this.type!==ct.DYNAMIC)return;this.sleepState===ct.SLEEPING&&this.wakeUp();const i=j_;e.cross(t,i),this.force.vadd(t,this.force),this.torque.vadd(i,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new y),this.type!==ct.DYNAMIC)return;const i=K_,n=Z_;this.vectorToWorldFrame(t,i),this.vectorToWorldFrame(e,n),this.applyForce(i,n)}applyTorque(t){this.type===ct.DYNAMIC&&(this.sleepState===ct.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new y),this.type!==ct.DYNAMIC)return;this.sleepState===ct.SLEEPING&&this.wakeUp();const i=e,n=J_;n.copy(t),n.scale(this.invMass,n),this.velocity.vadd(n,this.velocity);const s=Q_;i.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new y),this.type!==ct.DYNAMIC)return;const i=tx,n=ex;this.vectorToWorldFrame(t,i),this.vectorToWorldFrame(e,n),this.applyImpulse(i,n)}updateMassProperties(){const t=ix;this.invMass=this.mass>0?1/this.mass:0;const e=this.inertia,i=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),An.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!i?1/e.x:0,e.y>0&&!i?1/e.y:0,e.z>0&&!i?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){const i=new y;return t.vsub(this.position,i),this.angularVelocity.cross(i,e),this.velocity.vadd(e,e),e}integrate(t,e,i){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===ct.DYNAMIC||this.type===ct.KINEMATIC)||this.sleepState===ct.SLEEPING)return;const n=this.velocity,s=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*t;n.x+=a.x*f*u.x,n.y+=a.y*f*u.y,n.z+=a.z*f*u.z;const g=d.elements,v=this.angularFactor,m=l.x*v.x,p=l.y*v.y,_=l.z*v.z;s.x+=t*(g[0]*m+g[1]*p+g[2]*_),s.y+=t*(g[3]*m+g[4]*p+g[5]*_),s.z+=t*(g[6]*m+g[7]*p+g[8]*_),o.x+=n.x*t,o.y+=n.y*t,o.z+=n.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(i?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}ct.idCounter=0;ct.COLLIDE_EVENT_NAME="collide";ct.DYNAMIC=wl.DYNAMIC;ct.STATIC=wl.STATIC;ct.KINEMATIC=wl.KINEMATIC;ct.AWAKE=El.AWAKE;ct.SLEEPY=El.SLEEPY;ct.SLEEPING=El.SLEEPING;ct.wakeupEvent={type:"wakeup"};ct.sleepyEvent={type:"sleepy"};ct.sleepEvent={type:"sleep"};const W_=new y,q_=new _e,X_=new We,$_=new li,Y_=new li;new li;const j_=new y,K_=new y,Z_=new y,J_=new y,Q_=new y,tx=new y,ex=new y,ix=new y;class eu{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,i){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&ct.STATIC)!==0||t.sleepState===ct.SLEEPING)&&((e.type&ct.STATIC)!==0||e.sleepState===ct.SLEEPING))}intersectionTest(t,e,i,n){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,i,n):this.doBoundingSphereBroadphase(t,e,i,n)}doBoundingSphereBroadphase(t,e,i,n){const s=nx;e.position.vsub(t.position,s);const o=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<o&&(i.push(t),n.push(e))}doBoundingBoxBroadphase(t,e,i,n){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(i.push(t),n.push(e))}makePairsUnique(t,e){const i=sx,n=rx,s=ox,o=t.length;for(let a=0;a!==o;a++)n[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){const l=n[a].id,c=s[a].id,h=l<c?`${l},${c}`:`${c},${l}`;i[h]=a,i.keys.push(h)}for(let a=0;a!==i.keys.length;a++){const l=i.keys.pop(),c=i[l];t.push(n[c]),e.push(s[c]),delete i[l]}}setWorld(t){}static boundingSphereCheck(t,e){const i=new y;t.position.vsub(e.position,i);const n=t.shapes[0],s=e.shapes[0];return Math.pow(n.boundingSphereRadius+s.boundingSphereRadius,2)>i.lengthSquared()}aabbQuery(t,e,i){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const nx=new y;new y;new _e;new y;const sx={keys:[]},rx=[],ox=[];new y;new y;new y;class ax extends eu{constructor(){super()}collisionPairs(t,e,i){const n=t.bodies,s=n.length;let o,a;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)o=n[l],a=n[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,i)}aabbQuery(t,e,i){i===void 0&&(i=[]);for(let n=0;n<t.bodies.length;n++){const s=t.bodies[n];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&i.push(s)}return i}}class oo{constructor(){this.rayFromWorld=new y,this.rayToWorld=new y,this.hitNormalWorld=new y,this.hitPointWorld=new y,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,i,n,s,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(i),this.hitPointWorld.copy(n),this.shape=s,this.body=o,this.distance=a}}let iu,nu,su,ru,ou,au,lu;const Tl={CLOSEST:1,ANY:2,ALL:4};iu=vt.types.SPHERE;nu=vt.types.PLANE;su=vt.types.BOX;ru=vt.types.CYLINDER;ou=vt.types.CONVEXPOLYHEDRON;au=vt.types.HEIGHTFIELD;lu=vt.types.TRIMESH;class ve{get[iu](){return this._intersectSphere}get[nu](){return this._intersectPlane}get[su](){return this._intersectBox}get[ru](){return this._intersectConvex}get[ou](){return this._intersectConvex}get[au](){return this._intersectHeightfield}get[lu](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new y),e===void 0&&(e=new y),this.from=t.clone(),this.to=e.clone(),this.direction=new y,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=ve.ANY,this.result=new oo,this.hasHit=!1,this.callback=i=>{}}intersectWorld(t,e){return this.mode=e.mode||ve.ANY,this.result=e.result||new oo,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(xh),sa.length=0,t.broadphase.aabbQuery(t,xh,sa),this.intersectBodies(sa),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());const i=this.checkCollisionResponse;if(i&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;const n=lx,s=cx;for(let o=0,a=t.shapes.length;o<a;o++){const l=t.shapes[o];if(!(i&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],s),t.quaternion.vmult(t.shapeOffsets[o],n),n.vadd(t.position,n),this.intersectShape(l,s,n,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let i=0,n=t.length;!this.result.shouldStop&&i<n;i++)this.intersectBody(t[i])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,i,n){const s=this.from;if(Sx(s,this.direction,i)>t.boundingSphereRadius)return;const a=this[t.type];a&&a.call(this,t,e,i,n,t)}_intersectBox(t,e,i,n,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,i,n,s)}_intersectPlane(t,e,i,n,s){const o=this.from,a=this.to,l=this.direction,c=new y(0,0,1);e.vmult(c,c);const h=new y;o.vsub(i,h);const d=h.dot(c);a.vsub(i,h);const u=h.dot(c);if(d*u>0||o.distanceTo(a)<d)return;const f=c.dot(l);if(Math.abs(f)<this.precision)return;const g=new y,v=new y,m=new y;o.vsub(i,g);const p=-c.dot(g)/f;l.scale(p,v),o.vadd(v,m),this.reportIntersection(c,m,s,n,-1)}getAABB(t){const{lowerBound:e,upperBound:i}=t,n=this.to,s=this.from;e.x=Math.min(n.x,s.x),e.y=Math.min(n.y,s.y),e.z=Math.min(n.z,s.z),i.x=Math.max(n.x,s.x),i.y=Math.max(n.y,s.y),i.z=Math.max(n.z,s.z)}_intersectHeightfield(t,e,i,n,s){t.data,t.elementSize;const o=hx;o.from.copy(this.from),o.to.copy(this.to),Zt.pointToLocalFrame(i,e,o.from,o.from),Zt.pointToLocalFrame(i,e,o.to,o.to),o.updateDirection();const a=dx;let l,c,h,d;l=c=0,h=d=t.data.length-1;const u=new We;o.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=l;f<h;f++)for(let g=c;g<d;g++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,g,u),!!u.overlapsRay(o)){if(t.getConvexTrianglePillar(f,g,!1),Zt.pointToWorldFrame(i,e,t.pillarOffset,Fr),this._intersectConvex(t.pillarConvex,e,Fr,n,s,yh),this.result.shouldStop)return;t.getConvexTrianglePillar(f,g,!0),Zt.pointToWorldFrame(i,e,t.pillarOffset,Fr),this._intersectConvex(t.pillarConvex,e,Fr,n,s,yh)}}}_intersectSphere(t,e,i,n,s){const o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-i.x)+(a.y-o.y)*(o.y-i.y)+(a.z-o.z)*(o.z-i.z)),d=(o.x-i.x)**2+(o.y-i.y)**2+(o.z-i.z)**2-l**2,u=h**2-4*c*d,f=ux,g=fx;if(!(u<0))if(u===0)o.lerp(a,u,f),f.vsub(i,g),g.normalize(),this.reportIntersection(g,f,s,n,-1);else{const v=(-h-Math.sqrt(u))/(2*c),m=(-h+Math.sqrt(u))/(2*c);if(v>=0&&v<=1&&(o.lerp(a,v,f),f.vsub(i,g),g.normalize(),this.reportIntersection(g,f,s,n,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,f),f.vsub(i,g),g.normalize(),this.reportIntersection(g,f,s,n,-1))}}_intersectConvex(t,e,i,n,s,o){const a=px,l=bh,c=o&&o.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,f=this.direction,g=this.from,v=this.to,m=g.distanceTo(v),p=c?c.length:h.length,_=this.result;for(let M=0;!_.shouldStop&&M<p;M++){const x=c?c[M]:M,R=h[x],S=u[x],A=e,I=i;l.copy(d[R[0]]),A.vmult(l,l),l.vadd(I,l),l.vsub(g,l),A.vmult(S,a);const T=f.dot(a);if(Math.abs(T)<this.precision)continue;const b=a.dot(l)/T;if(!(b<0)){f.scale(b,ke),ke.vadd(g,ke),ni.copy(d[R[0]]),A.vmult(ni,ni),I.vadd(ni,ni);for(let P=1;!_.shouldStop&&P<R.length-1;P++){pi.copy(d[R[P]]),mi.copy(d[R[P+1]]),A.vmult(pi,pi),A.vmult(mi,mi),I.vadd(pi,pi),I.vadd(mi,mi);const V=ke.distanceTo(g);!(ve.pointInTriangle(ke,ni,pi,mi)||ve.pointInTriangle(ke,pi,ni,mi))||V>m||this.reportIntersection(a,ke,s,n,x)}}}}_intersectTrimesh(t,e,i,n,s,o){const a=mx,l=bx,c=Mx,h=bh,d=gx,u=vx,f=_x,g=yx,v=xx,m=t.indices;t.vertices;const p=this.from,_=this.to,M=this.direction;c.position.copy(i),c.quaternion.copy(e),Zt.vectorToLocalFrame(i,e,M,d),Zt.pointToLocalFrame(i,e,p,u),Zt.pointToLocalFrame(i,e,_,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,f.vsub(u,d),d.normalize();const x=u.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let R=0,S=l.length;!this.result.shouldStop&&R!==S;R++){const A=l[R];t.getNormal(A,a),t.getVertex(m[A*3],ni),ni.vsub(u,h);const I=d.dot(a),T=a.dot(h)/I;if(T<0)continue;d.scale(T,ke),ke.vadd(u,ke),t.getVertex(m[A*3+1],pi),t.getVertex(m[A*3+2],mi);const b=ke.distanceSquared(u);!(ve.pointInTriangle(ke,pi,ni,mi)||ve.pointInTriangle(ke,ni,pi,mi))||b>x||(Zt.vectorToWorldFrame(e,a,v),Zt.pointToWorldFrame(i,e,ke,g),this.reportIntersection(v,g,s,n,A))}l.length=0}reportIntersection(t,e,i,n,s){const o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case ve.ALL:this.hasHit=!0,c.set(o,a,t,e,i,n,l),c.hasHit=!0,this.callback(c);break;case ve.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,i,n,l));break;case ve.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,i,n,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,i,n){n.vsub(e,bn),i.vsub(e,Ps),t.vsub(e,ra);const s=bn.dot(bn),o=bn.dot(Ps),a=bn.dot(ra),l=Ps.dot(Ps),c=Ps.dot(ra);let h,d;return(h=l*a-o*c)>=0&&(d=s*c-o*a)>=0&&h+d<s*l-o*o}}ve.CLOSEST=Tl.CLOSEST;ve.ANY=Tl.ANY;ve.ALL=Tl.ALL;const xh=new We,sa=[],Ps=new y,ra=new y,lx=new y,cx=new _e,ke=new y,ni=new y,pi=new y,mi=new y;new y;new oo;const yh={faceList:[0]},Fr=new y,hx=new ve,dx=[],ux=new y,fx=new y,px=new y;new y;new y;const bh=new y,mx=new y,gx=new y,vx=new y,_x=new y,xx=new y,yx=new y;new We;const bx=[],Mx=new Zt,bn=new y,kr=new y;function Sx(r,t,e){e.vsub(r,bn);const i=bn.dot(t);return t.scale(i,kr),kr.vadd(r,kr),e.distanceTo(kr)}class Sn extends eu{static checkBounds(t,e,i){let n,s;i===0?(n=t.position.x,s=e.position.x):i===1?(n=t.position.y,s=e.position.y):i===2&&(n=t.position.z,s=e.position.z);const o=t.boundingRadius,a=e.boundingRadius,l=n+o;return s-a<l}static insertionSortX(t){for(let e=1,i=t.length;e<i;e++){const n=t[e];let s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.x<=n.aabb.lowerBound.x);s--)t[s+1]=t[s];t[s+1]=n}return t}static insertionSortY(t){for(let e=1,i=t.length;e<i;e++){const n=t[e];let s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.y<=n.aabb.lowerBound.y);s--)t[s+1]=t[s];t[s+1]=n}return t}static insertionSortZ(t){for(let e=1,i=t.length;e<i;e++){const n=t[e];let s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.z<=n.aabb.lowerBound.z);s--)t[s+1]=t[s];t[s+1]=n}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;const e=this.axisList;this._addBodyHandler=i=>{e.push(i.body)},this._removeBodyHandler=i=>{const n=e.indexOf(i.body);n!==-1&&e.splice(n,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,i){const n=this.axisList,s=n.length,o=this.axisIndex;let a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){const c=n[a];for(l=a+1;l<s;l++){const h=n[l];if(this.needBroadphaseCollision(c,h)){if(!Sn.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,i)}}}}sortList(){const t=this.axisList,e=this.axisIndex,i=t.length;for(let n=0;n!==i;n++){const s=t[n];s.aabbNeedsUpdate&&s.updateAABB()}e===0?Sn.insertionSortX(t):e===1?Sn.insertionSortY(t):e===2&&Sn.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,i=0,n=0,s=0,o=0;const a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){const g=a[f],v=g.position.x;t+=v,e+=v*v;const m=g.position.y;i+=m,n+=m*m;const p=g.position.z;s+=p,o+=p*p}const h=e-t*t*c,d=n-i*i*c,u=o-s*s*c;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,i){i===void 0&&(i=[]),this.dirty&&(this.sortList(),this.dirty=!1);const n=this.axisIndex;let s="x";n===1&&(s="y"),n===2&&(s="z");const o=this.axisList;e.lowerBound[s],e.upperBound[s];for(let a=0;a<o.length;a++){const l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&i.push(l)}return i}}class wx{static defaults(t,e){t===void 0&&(t={});for(let i in e)i in t||(t[i]=e[i]);return t}}class Mh{constructor(){this.spatial=new y,this.rotational=new y}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}}class ir{constructor(t,e,i,n){i===void 0&&(i=-1e6),n===void 0&&(n=1e6),this.id=ir.idCounter++,this.minForce=i,this.maxForce=n,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Mh,this.jacobianElementB=new Mh,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,i){const n=e,s=t,o=i;this.a=4/(o*(1+4*n)),this.b=4*n/(1+4*n),this.eps=4/(o*o*s*(1+4*n))}computeB(t,e,i){const n=this.computeGW(),s=this.computeGq(),o=this.computeGiMf();return-s*t-n*e-o*i}computeGq(){const t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,s=i.position,o=n.position;return t.spatial.dot(s)+e.spatial.dot(o)}computeGW(){const t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,s=i.velocity,o=n.velocity,a=i.angularVelocity,l=n.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGWlambda(){const t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,s=i.vlambda,o=n.vlambda,a=i.wlambda,l=n.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGiMf(){const t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,s=i.force,o=i.torque,a=n.force,l=n.torque,c=i.invMassSolve,h=n.invMassSolve;return s.scale(c,Sh),a.scale(h,wh),i.invInertiaWorldSolve.vmult(o,Eh),n.invInertiaWorldSolve.vmult(l,Th),t.multiplyVectors(Sh,Eh)+e.multiplyVectors(wh,Th)}computeGiMGt(){const t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,s=i.invMassSolve,o=n.invMassSolve,a=i.invInertiaWorldSolve,l=n.invInertiaWorldSolve;let c=s+o;return a.vmult(t.rotational,Br),c+=Br.dot(t.rotational),l.vmult(e.rotational,Br),c+=Br.dot(e.rotational),c}addToWlambda(t){const e=this.jacobianElementA,i=this.jacobianElementB,n=this.bi,s=this.bj,o=Ex;n.vlambda.addScaledVector(n.invMassSolve*t,e.spatial,n.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,i.spatial,s.vlambda),n.invInertiaWorldSolve.vmult(e.rotational,o),n.wlambda.addScaledVector(t,o,n.wlambda),s.invInertiaWorldSolve.vmult(i.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}ir.idCounter=0;const Sh=new y,wh=new y,Eh=new y,Th=new y,Br=new y,Ex=new y;class Tx extends ir{constructor(t,e,i){i===void 0&&(i=1e6),super(t,e,0,i),this.restitution=0,this.ri=new y,this.rj=new y,this.ni=new y}computeB(t){const e=this.a,i=this.b,n=this.bi,s=this.bj,o=this.ri,a=this.rj,l=Ax,c=Cx,h=n.velocity,d=n.angularVelocity;n.force,n.torque;const u=s.velocity,f=s.angularVelocity;s.force,s.torque;const g=Rx,v=this.jacobianElementA,m=this.jacobianElementB,p=this.ni;o.cross(p,l),a.cross(p,c),p.negate(v.spatial),l.negate(v.rotational),m.spatial.copy(p),m.rotational.copy(c),g.copy(s.position),g.vadd(a,g),g.vsub(n.position,g),g.vsub(o,g);const _=p.dot(g),M=this.restitution+1,x=M*u.dot(p)-M*h.dot(p)+f.dot(c)-d.dot(l),R=this.computeGiMf();return-_*e-x*i-t*R}getImpactVelocityAlongNormal(){const t=Px,e=Lx,i=Ix,n=Dx,s=Nx;return this.bi.position.vadd(this.ri,i),this.bj.position.vadd(this.rj,n),this.bi.getVelocityAtWorldPoint(i,t),this.bj.getVelocityAtWorldPoint(n,e),t.vsub(e,s),this.ni.dot(s)}}const Ax=new y,Cx=new y,Rx=new y,Px=new y,Lx=new y,Ix=new y,Dx=new y,Nx=new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;class Ah extends ir{constructor(t,e,i){super(t,e,-i,i),this.ri=new y,this.rj=new y,this.t=new y}computeB(t){this.a;const e=this.b;this.bi,this.bj;const i=this.ri,n=this.rj,s=Ux,o=Fx,a=this.t;i.cross(a,s),n.cross(a,o);const l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);const h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}}const Ux=new y,Fx=new y;class go{constructor(t,e,i){i=wx.defaults(i,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=go.idCounter++,this.materials=[t,e],this.friction=i.friction,this.restitution=i.restitution,this.contactEquationStiffness=i.contactEquationStiffness,this.contactEquationRelaxation=i.contactEquationRelaxation,this.frictionEquationStiffness=i.frictionEquationStiffness,this.frictionEquationRelaxation=i.frictionEquationRelaxation}}go.idCounter=0;class vo{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=vo.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}}vo.idCounter=0;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new ve;new y;new y;new y;new y(1,0,0),new y(0,1,0),new y(0,0,1);new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;class cu extends vt{constructor(){super({type:vt.types.PLANE}),this.worldNormal=new y,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){const e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new y),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,i,n){Pi.set(0,0,1),e.vmult(Pi,Pi);const s=Number.MAX_VALUE;i.set(-s,-s,-s),n.set(s,s,s),Pi.x===1?n.x=t.x:Pi.x===-1&&(i.x=t.x),Pi.y===1?n.y=t.y:Pi.y===-1&&(i.y=t.y),Pi.z===1?n.z=t.z:Pi.z===-1&&(i.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}}const Pi=new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new y;new We;new y;new We;new y;new y;new y;new y;new y;new y;new y;new We;new y;new Zt;new We;class kx{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){const e=this.equations,i=e.indexOf(t);i!==-1&&e.splice(i,1)}removeAllEquations(){this.equations.length=0}}class Bx extends kx{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let i=0;const n=this.iterations,s=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t;let d,u,f,g,v,m;if(a!==0)for(let x=0;x!==c;x++)l[x].updateSolveMassProperties();const p=zx,_=Hx,M=Ox;p.length=a,_.length=a,M.length=a;for(let x=0;x!==a;x++){const R=o[x];M[x]=0,_[x]=R.computeB(h),p[x]=1/R.computeC()}if(a!==0){for(let S=0;S!==c;S++){const A=l[S],I=A.vlambda,T=A.wlambda;I.set(0,0,0),T.set(0,0,0)}for(i=0;i!==n;i++){g=0;for(let S=0;S!==a;S++){const A=o[S];d=_[S],u=p[S],m=M[S],v=A.computeGWlambda(),f=u*(d-v-A.eps*m),m+f<A.minForce?f=A.minForce-m:m+f>A.maxForce&&(f=A.maxForce-m),M[S]+=f,g+=f>0?f:-f,A.addToWlambda(f)}if(g*g<s)break}for(let S=0;S!==c;S++){const A=l[S],I=A.velocity,T=A.angularVelocity;A.vlambda.vmul(A.linearFactor,A.vlambda),I.vadd(A.vlambda,I),A.wlambda.vmul(A.angularFactor,A.wlambda),T.vadd(A.wlambda,T)}let x=o.length;const R=1/h;for(;x--;)o[x].multiplier=M[x]*R}return i}}const Ox=[],zx=[],Hx=[];class Gx{constructor(){this.objects=[],this.type=Object}release(){const t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){const e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}}class Vx extends Gx{constructor(){super(...arguments),this.type=y}constructObject(){return new y}}const le={sphereSphere:vt.types.SPHERE,spherePlane:vt.types.SPHERE|vt.types.PLANE,boxBox:vt.types.BOX|vt.types.BOX,sphereBox:vt.types.SPHERE|vt.types.BOX,planeBox:vt.types.PLANE|vt.types.BOX,convexConvex:vt.types.CONVEXPOLYHEDRON,sphereConvex:vt.types.SPHERE|vt.types.CONVEXPOLYHEDRON,planeConvex:vt.types.PLANE|vt.types.CONVEXPOLYHEDRON,boxConvex:vt.types.BOX|vt.types.CONVEXPOLYHEDRON,sphereHeightfield:vt.types.SPHERE|vt.types.HEIGHTFIELD,boxHeightfield:vt.types.BOX|vt.types.HEIGHTFIELD,convexHeightfield:vt.types.CONVEXPOLYHEDRON|vt.types.HEIGHTFIELD,sphereParticle:vt.types.PARTICLE|vt.types.SPHERE,planeParticle:vt.types.PLANE|vt.types.PARTICLE,boxParticle:vt.types.BOX|vt.types.PARTICLE,convexParticle:vt.types.PARTICLE|vt.types.CONVEXPOLYHEDRON,cylinderCylinder:vt.types.CYLINDER,sphereCylinder:vt.types.SPHERE|vt.types.CYLINDER,planeCylinder:vt.types.PLANE|vt.types.CYLINDER,boxCylinder:vt.types.BOX|vt.types.CYLINDER,convexCylinder:vt.types.CONVEXPOLYHEDRON|vt.types.CYLINDER,heightfieldCylinder:vt.types.HEIGHTFIELD|vt.types.CYLINDER,particleCylinder:vt.types.PARTICLE|vt.types.CYLINDER,sphereTrimesh:vt.types.SPHERE|vt.types.TRIMESH,planeTrimesh:vt.types.PLANE|vt.types.TRIMESH};class Wx{get[le.sphereSphere](){return this.sphereSphere}get[le.spherePlane](){return this.spherePlane}get[le.boxBox](){return this.boxBox}get[le.sphereBox](){return this.sphereBox}get[le.planeBox](){return this.planeBox}get[le.convexConvex](){return this.convexConvex}get[le.sphereConvex](){return this.sphereConvex}get[le.planeConvex](){return this.planeConvex}get[le.boxConvex](){return this.boxConvex}get[le.sphereHeightfield](){return this.sphereHeightfield}get[le.boxHeightfield](){return this.boxHeightfield}get[le.convexHeightfield](){return this.convexHeightfield}get[le.sphereParticle](){return this.sphereParticle}get[le.planeParticle](){return this.planeParticle}get[le.boxParticle](){return this.boxParticle}get[le.convexParticle](){return this.convexParticle}get[le.cylinderCylinder](){return this.convexConvex}get[le.sphereCylinder](){return this.sphereConvex}get[le.planeCylinder](){return this.planeConvex}get[le.boxCylinder](){return this.boxConvex}get[le.convexCylinder](){return this.convexConvex}get[le.heightfieldCylinder](){return this.heightfieldCylinder}get[le.particleCylinder](){return this.particleCylinder}get[le.sphereTrimesh](){return this.sphereTrimesh}get[le.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Vx,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,i,n,s,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new Tx(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&i.collisionResponse&&n.collisionResponse;const l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);const c=i.material||t.material,h=n.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=s||i,a.sj=o||n,a}createFrictionEquationsFromContact(t,e){const i=t.bi,n=t.bj,s=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial;let c=l.friction;const h=s.material||i.material,d=o.material||n.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(c=h.friction*d.friction),c>0){const u=c*(a.frictionGravity||a.gravity).length();let f=i.invMass+n.invMass;f>0&&(f=1/f);const g=this.frictionEquationPool,v=g.length?g.pop():new Ah(i,n,u*f),m=g.length?g.pop():new Ah(i,n,u*f);return v.bi=m.bi=i,v.bj=m.bj=n,v.minForce=m.minForce=-u*f,v.maxForce=m.maxForce=u*f,v.ri.copy(t.ri),v.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(v.t,m.t),v.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),v.enabled=m.enabled=t.enabled,e.push(v,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;const i=this.frictionResult[this.frictionResult.length-2],n=this.frictionResult[this.frictionResult.length-1];gn.setZero(),Zn.setZero(),Jn.setZero();const s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(gn.vadd(e.ni,gn),Zn.vadd(e.ri,Zn),Jn.vadd(e.rj,Jn)):(gn.vsub(e.ni,gn),Zn.vadd(e.rj,Zn),Jn.vadd(e.ri,Jn));const o=1/t;Zn.scale(o,i.ri),Jn.scale(o,i.rj),n.ri.copy(i.ri),n.rj.copy(i.rj),gn.normalize(),gn.tangents(i.t,n.t)}getContacts(t,e,i,n,s,o,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=n,this.frictionResult=o;const l=$x,c=Yx,h=qx,d=Xx;for(let u=0,f=t.length;u!==f;u++){const g=t[u],v=e[u];let m=null;g.material&&v.material&&(m=i.getContactMaterial(g.material,v.material)||null);const p=g.type&ct.KINEMATIC&&v.type&ct.STATIC||g.type&ct.STATIC&&v.type&ct.KINEMATIC||g.type&ct.KINEMATIC&&v.type&ct.KINEMATIC;for(let _=0;_<g.shapes.length;_++){g.quaternion.mult(g.shapeOrientations[_],l),g.quaternion.vmult(g.shapeOffsets[_],h),h.vadd(g.position,h);const M=g.shapes[_];for(let x=0;x<v.shapes.length;x++){v.quaternion.mult(v.shapeOrientations[x],c),v.quaternion.vmult(v.shapeOffsets[x],d),d.vadd(v.position,d);const R=v.shapes[x];if(!(M.collisionFilterMask&R.collisionFilterGroup&&R.collisionFilterMask&M.collisionFilterGroup)||h.distanceTo(d)>M.boundingSphereRadius+R.boundingSphereRadius)continue;let S=null;M.material&&R.material&&(S=i.getContactMaterial(M.material,R.material)||null),this.currentContactMaterial=S||m||i.defaultContactMaterial;const A=M.type|R.type,I=this[A];if(I){let T=!1;M.type<R.type?T=I.call(this,M,R,h,d,l,c,g,v,M,R,p):T=I.call(this,R,M,d,h,c,l,v,g,M,R,p),T&&p&&(i.shapeOverlapKeeper.set(M.id,R.id),i.bodyOverlapKeeper.set(g.id,v.id))}}}}}sphereSphere(t,e,i,n,s,o,a,l,c,h,d){if(d)return i.distanceSquared(n)<(t.radius+e.radius)**2;const u=this.createContactEquation(a,l,t,e,c,h);n.vsub(i,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(i,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(n,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,i,n,s,o,a,l,c,h,d){const u=this.createContactEquation(a,l,t,e,c,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),i.vsub(n,Or),u.ni.scale(u.ni.dot(Or),Ch),Or.vsub(Ch,u.rj),-Or.dot(u.ni)<=t.radius){if(d)return!0;const f=u.ri,g=u.rj;f.vadd(i,f),f.vsub(a.position,f),g.vadd(n,g),g.vsub(l.position,g),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,i,n,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,i,n,s,o,a,l,t,e,d)}sphereBox(t,e,i,n,s,o,a,l,c,h,d){const u=this.v3pool,f=yy;i.vsub(n,zr),e.getSideNormals(f,o);const g=t.radius;let v=!1;const m=My,p=Sy,_=wy;let M=null,x=0,R=0,S=0,A=null;for(let D=0,$=f.length;D!==$&&v===!1;D++){const G=vy;G.copy(f[D]);const Z=G.length();G.normalize();const ot=zr.dot(G);if(ot<Z+g&&ot>0){const ut=_y,st=xy;ut.copy(f[(D+1)%3]),st.copy(f[(D+2)%3]);const Ht=ut.length(),j=st.length();ut.normalize(),st.normalize();const et=zr.dot(ut),yt=zr.dot(st);if(et<Ht&&et>-Ht&&yt<j&&yt>-j){const lt=Math.abs(ot-Z-g);if((A===null||lt<A)&&(A=lt,R=et,S=yt,M=Z,m.copy(G),p.copy(ut),_.copy(st),x++,d))return!0}}}if(x){v=!0;const D=this.createContactEquation(a,l,t,e,c,h);m.scale(-g,D.ri),D.ni.copy(m),D.ni.negate(D.ni),m.scale(M,m),p.scale(R,p),m.vadd(p,m),_.scale(S,_),m.vadd(_,D.rj),D.ri.vadd(i,D.ri),D.ri.vsub(a.position,D.ri),D.rj.vadd(n,D.rj),D.rj.vsub(l.position,D.rj),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}let I=u.get();const T=by;for(let D=0;D!==2&&!v;D++)for(let $=0;$!==2&&!v;$++)for(let G=0;G!==2&&!v;G++)if(I.set(0,0,0),D?I.vadd(f[0],I):I.vsub(f[0],I),$?I.vadd(f[1],I):I.vsub(f[1],I),G?I.vadd(f[2],I):I.vsub(f[2],I),n.vadd(I,T),T.vsub(i,T),T.lengthSquared()<g*g){if(d)return!0;v=!0;const Z=this.createContactEquation(a,l,t,e,c,h);Z.ri.copy(T),Z.ri.normalize(),Z.ni.copy(Z.ri),Z.ri.scale(g,Z.ri),Z.rj.copy(I),Z.ri.vadd(i,Z.ri),Z.ri.vsub(a.position,Z.ri),Z.rj.vadd(n,Z.rj),Z.rj.vsub(l.position,Z.rj),this.result.push(Z),this.createFrictionEquationsFromContact(Z,this.frictionResult)}u.release(I),I=null;const b=u.get(),P=u.get(),V=u.get(),L=u.get(),U=u.get(),N=f.length;for(let D=0;D!==N&&!v;D++)for(let $=0;$!==N&&!v;$++)if(D%3!==$%3){f[$].cross(f[D],b),b.normalize(),f[D].vadd(f[$],P),V.copy(i),V.vsub(P,V),V.vsub(n,V);const G=V.dot(b);b.scale(G,L);let Z=0;for(;Z===D%3||Z===$%3;)Z++;U.copy(i),U.vsub(L,U),U.vsub(P,U),U.vsub(n,U);const ot=Math.abs(G),ut=U.length();if(ot<f[Z].length()&&ut<g){if(d)return!0;v=!0;const st=this.createContactEquation(a,l,t,e,c,h);P.vadd(L,st.rj),st.rj.copy(st.rj),U.negate(st.ni),st.ni.normalize(),st.ri.copy(st.rj),st.ri.vadd(n,st.ri),st.ri.vsub(i,st.ri),st.ri.normalize(),st.ri.scale(g,st.ri),st.ri.vadd(i,st.ri),st.ri.vsub(a.position,st.ri),st.rj.vadd(n,st.rj),st.rj.vsub(l.position,st.rj),this.result.push(st),this.createFrictionEquationsFromContact(st,this.frictionResult)}}u.release(b,P,V,L,U)}planeBox(t,e,i,n,s,o,a,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,i,n,s,o,a,l,t,e,d)}convexConvex(t,e,i,n,s,o,a,l,c,h,d,u,f){const g=Oy;if(!(i.distanceTo(n)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,i,s,n,o,g,u,f)){const v=[],m=zy;t.clipAgainstHull(i,s,e,n,o,g,-100,100,v);let p=0;for(let _=0;_!==v.length;_++){if(d)return!0;const M=this.createContactEquation(a,l,t,e,c,h),x=M.ri,R=M.rj;g.negate(M.ni),v[_].normal.negate(m),m.scale(v[_].depth,m),v[_].point.vadd(m,x),R.copy(v[_].point),x.vsub(i,x),R.vsub(n,R),x.vadd(i,x),x.vsub(a.position,x),R.vadd(n,R),R.vsub(l.position,R),this.result.push(M),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(M,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}}sphereConvex(t,e,i,n,s,o,a,l,c,h,d){const u=this.v3pool;i.vsub(n,Ey);const f=e.faceNormals,g=e.faces,v=e.vertices,m=t.radius;let p=!1;for(let _=0;_!==v.length;_++){const M=v[_],x=Ry;o.vmult(M,x),n.vadd(x,x);const R=Cy;if(x.vsub(i,R),R.lengthSquared()<m*m){if(d)return!0;p=!0;const S=this.createContactEquation(a,l,t,e,c,h);S.ri.copy(R),S.ri.normalize(),S.ni.copy(S.ri),S.ri.scale(m,S.ri),x.vsub(n,S.rj),S.ri.vadd(i,S.ri),S.ri.vsub(a.position,S.ri),S.rj.vadd(n,S.rj),S.rj.vsub(l.position,S.rj),this.result.push(S),this.createFrictionEquationsFromContact(S,this.frictionResult);return}}for(let _=0,M=g.length;_!==M&&p===!1;_++){const x=f[_],R=g[_],S=Py;o.vmult(x,S);const A=Ly;o.vmult(v[R[0]],A),A.vadd(n,A);const I=Iy;S.scale(-m,I),i.vadd(I,I);const T=Dy;I.vsub(A,T);const b=T.dot(S),P=Ny;if(i.vsub(A,P),b<0&&P.dot(S)>0){const V=[];for(let L=0,U=R.length;L!==U;L++){const N=u.get();o.vmult(v[R[L]],N),n.vadd(N,N),V.push(N)}if(gy(V,S,i)){if(d)return!0;p=!0;const L=this.createContactEquation(a,l,t,e,c,h);S.scale(-m,L.ri),S.negate(L.ni);const U=u.get();S.scale(-b,U);const N=u.get();S.scale(-m,N),i.vsub(n,L.rj),L.rj.vadd(N,L.rj),L.rj.vadd(U,L.rj),L.rj.vadd(n,L.rj),L.rj.vsub(l.position,L.rj),L.ri.vadd(i,L.ri),L.ri.vsub(a.position,L.ri),u.release(U),u.release(N),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult);for(let D=0,$=V.length;D!==$;D++)u.release(V[D]);return}else for(let L=0;L!==R.length;L++){const U=u.get(),N=u.get();o.vmult(v[R[(L+1)%R.length]],U),o.vmult(v[R[(L+2)%R.length]],N),n.vadd(U,U),n.vadd(N,N);const D=Ty;N.vsub(U,D);const $=Ay;D.unit($);const G=u.get(),Z=u.get();i.vsub(U,Z);const ot=Z.dot($);$.scale(ot,G),G.vadd(U,G);const ut=u.get();if(G.vsub(i,ut),ot>0&&ot*ot<D.lengthSquared()&&ut.lengthSquared()<m*m){if(d)return!0;const st=this.createContactEquation(a,l,t,e,c,h);G.vsub(n,st.rj),G.vsub(i,st.ni),st.ni.normalize(),st.ni.scale(m,st.ri),st.rj.vadd(n,st.rj),st.rj.vsub(l.position,st.rj),st.ri.vadd(i,st.ri),st.ri.vsub(a.position,st.ri),this.result.push(st),this.createFrictionEquationsFromContact(st,this.frictionResult);for(let Ht=0,j=V.length;Ht!==j;Ht++)u.release(V[Ht]);u.release(U),u.release(N),u.release(G),u.release(ut),u.release(Z);return}u.release(U),u.release(N),u.release(G),u.release(ut),u.release(Z)}for(let L=0,U=V.length;L!==U;L++)u.release(V[L])}}}planeConvex(t,e,i,n,s,o,a,l,c,h,d){const u=Uy,f=Fy;f.set(0,0,1),s.vmult(f,f);let g=0;const v=ky;for(let m=0;m!==e.vertices.length;m++)if(u.copy(e.vertices[m]),o.vmult(u,u),n.vadd(u,u),u.vsub(i,v),f.dot(v)<=0){if(d)return!0;const _=this.createContactEquation(a,l,t,e,c,h),M=By;f.scale(f.dot(v),M),u.vsub(M,M),M.vsub(i,_.ri),_.ni.copy(f),u.vsub(n,_.rj),_.ri.vadd(i,_.ri),_.ri.vsub(a.position,_.ri),_.rj.vadd(n,_.rj),_.rj.vsub(l.position,_.rj),this.result.push(_),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}boxConvex(t,e,i,n,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,i,n,s,o,a,l,t,e,d)}sphereHeightfield(t,e,i,n,s,o,a,l,c,h,d){const u=e.data,f=t.radius,g=e.elementSize,v=Jy,m=Zy;Zt.pointToLocalFrame(n,o,i,m);let p=Math.floor((m.x-f)/g)-1,_=Math.ceil((m.x+f)/g)+1,M=Math.floor((m.y-f)/g)-1,x=Math.ceil((m.y+f)/g)+1;if(_<0||x<0||p>u.length||M>u[0].length)return;p<0&&(p=0),_<0&&(_=0),M<0&&(M=0),x<0&&(x=0),p>=u.length&&(p=u.length-1),_>=u.length&&(_=u.length-1),x>=u[0].length&&(x=u[0].length-1),M>=u[0].length&&(M=u[0].length-1);const R=[];e.getRectMinMax(p,M,_,x,R);const S=R[0],A=R[1];if(m.z-f>A||m.z+f<S)return;const I=this.result;for(let T=p;T<_;T++)for(let b=M;b<x;b++){const P=I.length;let V=!1;if(e.getConvexTrianglePillar(T,b,!1),Zt.pointToWorldFrame(n,o,e.pillarOffset,v),i.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(V=this.sphereConvex(t,e.pillarConvex,i,v,s,o,a,l,t,e,d)),d&&V||(e.getConvexTrianglePillar(T,b,!0),Zt.pointToWorldFrame(n,o,e.pillarOffset,v),i.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(V=this.sphereConvex(t,e.pillarConvex,i,v,s,o,a,l,t,e,d)),d&&V))return!0;if(I.length-P>2)return}}boxHeightfield(t,e,i,n,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,i,n,s,o,a,l,t,e,d)}convexHeightfield(t,e,i,n,s,o,a,l,c,h,d){const u=e.data,f=e.elementSize,g=t.boundingSphereRadius,v=jy,m=Ky,p=Yy;Zt.pointToLocalFrame(n,o,i,p);let _=Math.floor((p.x-g)/f)-1,M=Math.ceil((p.x+g)/f)+1,x=Math.floor((p.y-g)/f)-1,R=Math.ceil((p.y+g)/f)+1;if(M<0||R<0||_>u.length||x>u[0].length)return;_<0&&(_=0),M<0&&(M=0),x<0&&(x=0),R<0&&(R=0),_>=u.length&&(_=u.length-1),M>=u.length&&(M=u.length-1),R>=u[0].length&&(R=u[0].length-1),x>=u[0].length&&(x=u[0].length-1);const S=[];e.getRectMinMax(_,x,M,R,S);const A=S[0],I=S[1];if(!(p.z-g>I||p.z+g<A))for(let T=_;T<M;T++)for(let b=x;b<R;b++){let P=!1;if(e.getConvexTrianglePillar(T,b,!1),Zt.pointToWorldFrame(n,o,e.pillarOffset,v),i.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(P=this.convexConvex(t,e.pillarConvex,i,v,s,o,a,l,null,null,d,m,null)),d&&P||(e.getConvexTrianglePillar(T,b,!0),Zt.pointToWorldFrame(n,o,e.pillarOffset,v),i.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(P=this.convexConvex(t,e.pillarConvex,i,v,s,o,a,l,null,null,d,m,null)),d&&P))return!0}}sphereParticle(t,e,i,n,s,o,a,l,c,h,d){const u=Wy;if(u.set(0,0,1),n.vsub(i,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;const g=this.createContactEquation(l,a,e,t,c,h);u.normalize(),g.rj.copy(u),g.rj.scale(t.radius,g.rj),g.ni.copy(u),g.ni.negate(g.ni),g.ri.set(0,0,0),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}planeParticle(t,e,i,n,s,o,a,l,c,h,d){const u=Hy;u.set(0,0,1),a.quaternion.vmult(u,u);const f=Gy;if(n.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;const v=this.createContactEquation(l,a,e,t,c,h);v.ni.copy(u),v.ni.negate(v.ni),v.ri.set(0,0,0);const m=Vy;u.scale(u.dot(n),m),n.vsub(m,m),v.rj.copy(m),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(t,e,i,n,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,i,n,s,o,a,l,t,e,d)}convexParticle(t,e,i,n,s,o,a,l,c,h,d){let u=-1;const f=Xy,g=$y;let v=null;const m=qy;if(m.copy(n),m.vsub(i,m),s.conjugate(Rh),Rh.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(i,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let p=0,_=t.faces.length;p!==_;p++){const M=[t.worldVertices[t.faces[p][0]]],x=t.worldFaceNormals[p];n.vsub(M[0],Ph);const R=-x.dot(Ph);if(v===null||Math.abs(R)<Math.abs(v)){if(d)return!0;v=R,u=p,f.copy(x)}}if(u!==-1){const p=this.createContactEquation(l,a,e,t,c,h);f.scale(v,g),g.vadd(n,g),g.vsub(i,g),p.rj.copy(g),f.negate(p.ni),p.ri.set(0,0,0);const _=p.ri,M=p.rj;_.vadd(n,_),_.vsub(l.position,_),M.vadd(i,M),M.vsub(a.position,M),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,i,n,s,o,a,l,c,h,d){return this.convexHeightfield(e,t,n,i,o,s,l,a,c,h,d)}particleCylinder(t,e,i,n,s,o,a,l,c,h,d){return this.convexParticle(e,t,n,i,o,s,l,a,c,h,d)}sphereTrimesh(t,e,i,n,s,o,a,l,c,h,d){const u=iy,f=ny,g=sy,v=ry,m=oy,p=ay,_=dy,M=ey,x=Qx,R=uy;Zt.pointToLocalFrame(n,o,i,m);const S=t.radius;_.lowerBound.set(m.x-S,m.y-S,m.z-S),_.upperBound.set(m.x+S,m.y+S,m.z+S),e.getTrianglesInAABB(_,R);const A=ty,I=t.radius*t.radius;for(let L=0;L<R.length;L++)for(let U=0;U<3;U++)if(e.getVertex(e.indices[R[L]*3+U],A),A.vsub(m,x),x.lengthSquared()<=I){if(M.copy(A),Zt.pointToWorldFrame(n,o,M,A),A.vsub(i,x),d)return!0;let N=this.createContactEquation(a,l,t,e,c,h);N.ni.copy(x),N.ni.normalize(),N.ri.copy(N.ni),N.ri.scale(t.radius,N.ri),N.ri.vadd(i,N.ri),N.ri.vsub(a.position,N.ri),N.rj.copy(A),N.rj.vsub(l.position,N.rj),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}for(let L=0;L<R.length;L++)for(let U=0;U<3;U++){e.getVertex(e.indices[R[L]*3+U],u),e.getVertex(e.indices[R[L]*3+(U+1)%3],f),f.vsub(u,g),m.vsub(f,p);const N=p.dot(g);m.vsub(u,p);let D=p.dot(g);if(D>0&&N<0&&(m.vsub(u,p),v.copy(g),v.normalize(),D=p.dot(v),v.scale(D,p),p.vadd(u,p),p.distanceTo(m)<t.radius)){if(d)return!0;const G=this.createContactEquation(a,l,t,e,c,h);p.vsub(m,G.ni),G.ni.normalize(),G.ni.scale(t.radius,G.ri),G.ri.vadd(i,G.ri),G.ri.vsub(a.position,G.ri),Zt.pointToWorldFrame(n,o,p,p),p.vsub(l.position,G.rj),Zt.vectorToWorldFrame(o,G.ni,G.ni),Zt.vectorToWorldFrame(o,G.ri,G.ri),this.result.push(G),this.createFrictionEquationsFromContact(G,this.frictionResult)}}const T=ly,b=cy,P=hy,V=Jx;for(let L=0,U=R.length;L!==U;L++){e.getTriangleVertices(R[L],T,b,P),e.getNormal(R[L],V),m.vsub(T,p);let N=p.dot(V);if(V.scale(N,p),m.vsub(p,p),N=p.distanceTo(m),ve.pointInTriangle(p,T,b,P)&&N<t.radius){if(d)return!0;let D=this.createContactEquation(a,l,t,e,c,h);p.vsub(m,D.ni),D.ni.normalize(),D.ni.scale(t.radius,D.ri),D.ri.vadd(i,D.ri),D.ri.vsub(a.position,D.ri),Zt.pointToWorldFrame(n,o,p,p),p.vsub(l.position,D.rj),Zt.vectorToWorldFrame(o,D.ni,D.ni),Zt.vectorToWorldFrame(o,D.ri,D.ri),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}}R.length=0}planeTrimesh(t,e,i,n,s,o,a,l,c,h,d){const u=new y,f=jx;f.set(0,0,1),s.vmult(f,f);for(let g=0;g<e.vertices.length/3;g++){e.getVertex(g,u);const v=new y;v.copy(u),Zt.pointToWorldFrame(n,o,v,u);const m=Kx;if(u.vsub(i,m),f.dot(m)<=0){if(d)return!0;const _=this.createContactEquation(a,l,t,e,c,h);_.ni.copy(f);const M=Zx;f.scale(m.dot(f),M),u.vsub(M,M),_.ri.copy(M),_.ri.vsub(a.position,_.ri),_.rj.copy(u),_.rj.vsub(l.position,_.rj),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}}}const gn=new y,Zn=new y,Jn=new y,qx=new y,Xx=new y,$x=new _e,Yx=new _e,jx=new y,Kx=new y,Zx=new y,Jx=new y,Qx=new y;new y;const ty=new y,ey=new y,iy=new y,ny=new y,sy=new y,ry=new y,oy=new y,ay=new y,ly=new y,cy=new y,hy=new y,dy=new We,uy=[],Or=new y,Ch=new y,fy=new y,py=new y,my=new y;function gy(r,t,e){let i=null;const n=r.length;for(let s=0;s!==n;s++){const o=r[s],a=fy;r[(s+1)%n].vsub(o,a);const l=py;a.cross(t,l);const c=my;e.vsub(o,c);const h=l.dot(c);if(i===null||h>0&&i===!0||h<=0&&i===!1){i===null&&(i=h>0);continue}else return!1}return!0}const zr=new y,vy=new y,_y=new y,xy=new y,yy=[new y,new y,new y,new y,new y,new y],by=new y,My=new y,Sy=new y,wy=new y,Ey=new y,Ty=new y,Ay=new y,Cy=new y,Ry=new y,Py=new y,Ly=new y,Iy=new y,Dy=new y,Ny=new y;new y;new y;const Uy=new y,Fy=new y,ky=new y,By=new y,Oy=new y,zy=new y,Hy=new y,Gy=new y,Vy=new y,Wy=new y,Rh=new _e,qy=new y;new y;const Xy=new y,Ph=new y,$y=new y,Yy=new y,jy=new y,Ky=[0],Zy=new y,Jy=new y;class Lh{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){const i=e;e=t,t=i}return t<<16|e}set(t,e){const i=this.getKey(t,e),n=this.current;let s=0;for(;i>n[s];)s++;if(i!==n[s]){for(let o=n.length-1;o>=s;o--)n[o+1]=n[o];n[s]=i}}tick(){const t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){const i=this.current,n=this.previous,s=i.length,o=n.length;let a=0;for(let l=0;l<s;l++){let c=!1;const h=i[l];for(;h>n[a];)a++;c=h===n[a],c||Ih(t,h)}a=0;for(let l=0;l<o;l++){let c=!1;const h=n[l];for(;h>i[a];)a++;c=i[a]===h,c||Ih(e,h)}}}function Ih(r,t){r.push((t&4294901760)>>16,t&65535)}const oa=(r,t)=>r<t?`${r}-${t}`:`${t}-${r}`;class Qy{constructor(){this.data={keys:[]}}get(t,e){const i=oa(t,e);return this.data[i]}set(t,e,i){const n=oa(t,e);this.get(t,e)||this.data.keys.push(n),this.data[n]=i}delete(t,e){const i=oa(t,e),n=this.data.keys.indexOf(i);n!==-1&&this.data.keys.splice(n,1),delete this.data[i]}reset(){const t=this.data,e=t.keys;for(;e.length>0;){const i=e.pop();delete t[i]}}}class hu extends tu{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new y,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new y,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new ax,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Bx,this.constraints=[],this.narrowphase=new Wx(this),this.collisionMatrix=new vh,this.collisionMatrixPrevious=new vh,this.bodyOverlapKeeper=new Lh,this.shapeOverlapKeeper=new Lh,this.contactmaterials=[],this.contactMaterialTable=new Qy,this.defaultMaterial=new vo("default"),this.defaultContactMaterial=new go(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){const t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){const e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,i){i instanceof oo?this.raycastClosest(t,e,{skipBackfaces:!0},i):this.raycastAll(t,e,{skipBackfaces:!0},i)}raycastAll(t,e,i,n){return i===void 0&&(i={}),i.mode=ve.ALL,i.from=t,i.to=e,i.callback=n,aa.intersectWorld(this,i)}raycastAny(t,e,i,n){return i===void 0&&(i={}),i.mode=ve.ANY,i.from=t,i.to=e,i.result=n,aa.intersectWorld(this,i)}raycastClosest(t,e,i,n){return i===void 0&&(i={}),i.mode=ve.CLOSEST,i.from=t,i.to=e,i.result=n,aa.intersectWorld(this,i)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof ct&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;const e=this.bodies.length-1,i=this.bodies,n=i.indexOf(t);if(n!==-1){i.splice(n,1);for(let s=0;s!==i.length;s++)i[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){const e=this.bodies;for(let i=0;i<e.length;i++){const n=e[i].shapes;for(let s=0;s<n.length;s++){const o=n[s];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){const e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);const i=xe.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{const n=i-this.lastCallTime;this.step(t,n,e)}this.lastCallTime=i}step(t,e,i){if(i===void 0&&(i=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;const n=xe.now();let s=0;for(;this.accumulator>=t&&s<i&&(this.internalStep(t),this.accumulator-=t,s++,!(xe.now()-n>t*1e3)););this.accumulator=this.accumulator%t;const o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){const l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;const e=this.contacts,i=sb,n=rb,s=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,d=ct.DYNAMIC;let u=-1/0;const f=this.constraints,g=nb;l.length();const v=l.x,m=l.y,p=l.z;let _=0;for(c&&(u=xe.now()),_=0;_!==s;_++){const L=o[_];if(L.type===d){const U=L.force,N=L.mass;U.x+=N*v,U.y+=N*m,U.z+=N*p}}for(let L=0,U=this.subsystems.length;L!==U;L++)this.subsystems[L].update();c&&(u=xe.now()),i.length=0,n.length=0,this.broadphase.collisionPairs(this,i,n),c&&(h.broadphase=xe.now()-u);let M=f.length;for(_=0;_!==M;_++){const L=f[_];if(!L.collideConnected)for(let U=i.length-1;U>=0;U-=1)(L.bodyA===i[U]&&L.bodyB===n[U]||L.bodyB===i[U]&&L.bodyA===n[U])&&(i.splice(U,1),n.splice(U,1))}this.collisionMatrixTick(),c&&(u=xe.now());const x=ib,R=e.length;for(_=0;_!==R;_++)x.push(e[_]);e.length=0;const S=this.frictionEquations.length;for(_=0;_!==S;_++)g.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(i,n,this,e,x,this.frictionEquations,g),c&&(h.narrowphase=xe.now()-u),c&&(u=xe.now()),_=0;_<this.frictionEquations.length;_++)a.addEquation(this.frictionEquations[_]);const A=e.length;for(let L=0;L!==A;L++){const U=e[L],N=U.bi,D=U.bj,$=U.si,G=U.sj;let Z;if(N.material&&D.material?Z=this.getContactMaterial(N.material,D.material)||this.defaultContactMaterial:Z=this.defaultContactMaterial,Z.friction,N.material&&D.material&&(N.material.friction>=0&&D.material.friction>=0&&N.material.friction*D.material.friction,N.material.restitution>=0&&D.material.restitution>=0&&(U.restitution=N.material.restitution*D.material.restitution)),a.addEquation(U),N.allowSleep&&N.type===ct.DYNAMIC&&N.sleepState===ct.SLEEPING&&D.sleepState===ct.AWAKE&&D.type!==ct.STATIC){const ot=D.velocity.lengthSquared()+D.angularVelocity.lengthSquared(),ut=D.sleepSpeedLimit**2;ot>=ut*2&&(N.wakeUpAfterNarrowphase=!0)}if(D.allowSleep&&D.type===ct.DYNAMIC&&D.sleepState===ct.SLEEPING&&N.sleepState===ct.AWAKE&&N.type!==ct.STATIC){const ot=N.velocity.lengthSquared()+N.angularVelocity.lengthSquared(),ut=N.sleepSpeedLimit**2;ot>=ut*2&&(D.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(N,D,!0),this.collisionMatrixPrevious.get(N,D)||(Ls.body=D,Ls.contact=U,N.dispatchEvent(Ls),Ls.body=N,D.dispatchEvent(Ls)),this.bodyOverlapKeeper.set(N.id,D.id),this.shapeOverlapKeeper.set($.id,G.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=xe.now()-u,u=xe.now()),_=0;_!==s;_++){const L=o[_];L.wakeUpAfterNarrowphase&&(L.wakeUp(),L.wakeUpAfterNarrowphase=!1)}for(M=f.length,_=0;_!==M;_++){const L=f[_];L.update();for(let U=0,N=L.equations.length;U!==N;U++){const D=L.equations[U];a.addEquation(D)}}a.solve(t,this),c&&(h.solve=xe.now()-u),a.removeAllEquations();const I=Math.pow;for(_=0;_!==s;_++){const L=o[_];if(L.type&d){const U=I(1-L.linearDamping,t),N=L.velocity;N.scale(U,N);const D=L.angularVelocity;if(D){const $=I(1-L.angularDamping,t);D.scale($,D)}}}this.dispatchEvent(eb),c&&(u=xe.now());const b=this.stepnumber%(this.quatNormalizeSkip+1)===0,P=this.quatNormalizeFast;for(_=0;_!==s;_++)o[_].integrate(t,b,P);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=xe.now()-u),this.stepnumber+=1,this.dispatchEvent(tb);let V=!0;if(this.allowSleep)for(V=!1,_=0;_!==s;_++){const L=o[_];L.sleepTick(this.time),L.sleepState!==ct.SLEEPING&&(V=!0)}this.hasActiveBodies=V}emitContactEvents(){const t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Li,Ii),t){for(let s=0,o=Li.length;s<o;s+=2)Is.bodyA=this.getBodyById(Li[s]),Is.bodyB=this.getBodyById(Li[s+1]),this.dispatchEvent(Is);Is.bodyA=Is.bodyB=null}if(e){for(let s=0,o=Ii.length;s<o;s+=2)Ds.bodyA=this.getBodyById(Ii[s]),Ds.bodyB=this.getBodyById(Ii[s+1]),this.dispatchEvent(Ds);Ds.bodyA=Ds.bodyB=null}Li.length=Ii.length=0;const i=this.hasAnyEventListener("beginShapeContact"),n=this.hasAnyEventListener("endShapeContact");if((i||n)&&this.shapeOverlapKeeper.getDiff(Li,Ii),i){for(let s=0,o=Li.length;s<o;s+=2){const a=this.getShapeById(Li[s]),l=this.getShapeById(Li[s+1]);Di.shapeA=a,Di.shapeB=l,a&&(Di.bodyA=a.body),l&&(Di.bodyB=l.body),this.dispatchEvent(Di)}Di.bodyA=Di.bodyB=Di.shapeA=Di.shapeB=null}if(n){for(let s=0,o=Ii.length;s<o;s+=2){const a=this.getShapeById(Ii[s]),l=this.getShapeById(Ii[s+1]);Ni.shapeA=a,Ni.shapeB=l,a&&(Ni.bodyA=a.body),l&&(Ni.bodyB=l.body),this.dispatchEvent(Ni)}Ni.bodyA=Ni.bodyB=Ni.shapeA=Ni.shapeB=null}}clearForces(){const t=this.bodies,e=t.length;for(let i=0;i!==e;i++){const n=t[i];n.force,n.torque,n.force.set(0,0,0),n.torque.set(0,0,0)}}}new We;const aa=new ve,xe=globalThis.performance||{};if(!xe.now){let r=Date.now();xe.timing&&xe.timing.navigationStart&&(r=xe.timing.navigationStart),xe.now=()=>Date.now()-r}new y;const tb={type:"postStep"},eb={type:"preStep"},Ls={type:ct.COLLIDE_EVENT_NAME,body:null,contact:null},ib=[],nb=[],sb=[],rb=[],Li=[],Ii=[],Is={type:"beginContact",bodyA:null,bodyB:null},Ds={type:"endContact",bodyA:null,bodyB:null},Di={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Ni={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},ob=new H(0,1,0),Dh=new bi().setFromAxisAngle(new H(1,0,0),Math.PI),Nh=new H,Uh=new H,ab=.09,lb=4,cb=.22,Hr=new Ze,Fh=new bi;function la(r,t){const e=Math.cos(r.yaw),i=Math.sin(r.yaw),n=Math.cos(t.yaw),s=Math.sin(t.yaw),o=r.x-t.x,a=r.z-t.z;let l=1/0,c=1,h=0;for(const[u,f]of[[e,i],[-i,e],[n,s],[-s,n]]){const g=r.hw*Math.abs(u*e+f*i)+r.hd*Math.abs(-u*i+f*e),v=t.hw*Math.abs(u*n+f*s)+t.hd*Math.abs(-u*s+f*n),m=g+v-Math.abs(o*u+a*f);if(m<=0)return null;m<l&&(l=m,c=u,h=f)}const d=o*c+a*h<0?-1:1;return[d*c*l,d*h*l]}function hb(r,t,e,i){const n=t-r.x,s=e-r.z,o=n*Math.cos(r.yaw)+s*Math.sin(r.yaw),a=-n*Math.sin(r.yaw)+s*Math.cos(r.yaw);return Math.abs(o)<r.hw-i&&Math.abs(a)<r.hd-i}function db(r,t,e){const i=Math.cos(t.yaw),n=Math.sin(t.yaw),s=r.x-t.x,o=r.z-t.z,a=s*i+o*n,l=-s*n+o*i,c=Math.max(-(t.hw-e),Math.min(t.hw-e,a)),h=Math.max(-(t.hd-e),Math.min(t.hd-e,l));r.x+=(c-a)*i-(h-l)*n,r.z+=(c-a)*n+(h-l)*i}function nr(r,t,e,i,n,s){const o=Math.min(i,r/2,t/2,e/2),a={x:r/2,y:t/2,z:e/2},l={x:r/2-o,y:t/2-o,z:e/2-o},c={};for(const x of["x","y","z"]){const R=2*a[x],S=Math.max(l[x],1e-6),A=Math.PI*o/2,I=Math.max(R-2*o,1e-6),T=.5*A/(A+I),b=[S];for(let L=1;L<=n;L++)b.push(S+o*Math.tan(L/n*Math.PI/4));const P=[...b.map(L=>-L).reverse(),...b],V=L=>{const U=Math.abs(L);if(U<=S+1e-9)return T+(L+S)/(2*S)*(1-2*T);const N=Math.atan((U-S)/o)/(Math.PI/4);return L>0?1-T+T*N:T*(1-N)};c[x]={coords:P,uvOf:V}}const h=[{u:"z",v:"y",w:"x",wdir:1,udir:-1,vdir:-1,rect:s.side},{u:"z",v:"y",w:"x",wdir:-1,udir:1,vdir:-1,rect:s.side},{u:"x",v:"z",w:"y",wdir:1,udir:1,vdir:1,rect:s.top},{u:"x",v:"z",w:"y",wdir:-1,udir:1,vdir:-1,rect:s.bottom},{u:"x",v:"y",w:"z",wdir:1,udir:1,vdir:-1,rect:s.side},{u:"x",v:"y",w:"z",wdir:-1,udir:-1,vdir:-1,rect:s.side}],d=[],u=[],f=[],g=[],v=new H,m=new H,p=new H,_=(x,R,S)=>Math.max(R,Math.min(S,x));for(const x of h){const R=c[x.u].coords,S=c[x.v].coords,A=d.length/3;for(let U=0;U<S.length;U++)for(let N=0;N<R.length;N++){v.set(0,0,0),v[x.u]=R[N],v[x.v]=S[U],v[x.w]=a[x.w]*x.wdir,m.set(_(v.x,-l.x,l.x),_(v.y,-l.y,l.y),_(v.z,-l.z,l.z)),p.copy(v).sub(m),p.lengthSq()<1e-12?(p.set(0,0,0),p[x.w]=x.wdir):p.normalize(),v.copy(m).addScaledVector(p,o),d.push(v.x,v.y,v.z),u.push(p.x,p.y,p.z);const D=c[x.u].uvOf(R[N]*x.udir),$=1-c[x.v].uvOf(S[U]*x.vdir);f.push(x.rect.u0+D*(x.rect.u1-x.rect.u0),x.rect.v0+$*(x.rect.v1-x.rect.v0))}const I=R.length,T=new H().fromArray(d,A*3),b=new H().fromArray(d,(A+I)*3),P=new H().fromArray(d,(A+1)*3),V=new H().fromArray(u,A*3),L=b.sub(T).cross(P.sub(T)).dot(V)<0;for(let U=0;U<S.length-1;U++)for(let N=0;N<I-1;N++){const D=A+N+I*U,$=D+I,G=D+1,Z=$+1;L?g.push(D,G,$,$,G,Z):g.push(D,$,G,$,Z,G)}}const M=new di;return M.setAttribute("position",new Pe(d,3)),M.setAttribute("normal",new Pe(u,3)),M.setAttribute("uv",new Pe(f,2)),M.setIndex(g),M}class ub{constructor(t){this.view=t,this.scene=t.scene,this.tiles=[],this.atlas=null,this.material=null,this.geoms=new Map,this.hovered=null,this.anims=[],this.vanishing=[],this.queue=[],this.spawnTimer=0,this.spawnInterval=.22,this.paused=!1,this.settled=!0,this.awakeTime=0,this.onSettled=null,this.nextId=1;const e=new hu({gravity:new y(0,-12,0)});e.broadphase=new Sn(e),e.allowSleep=!0,e.solver.iterations=10,e.defaultContactMaterial.friction=.6,e.defaultContactMaterial.restitution=.02;const i=new ct({mass:0,shape:new cu});i.quaternion.setFromEuler(-Math.PI/2,0,0),e.addBody(i),this.world=e,this.walls=[],this.shape=new An(new y(rt.W/2,rt.H/2,rt.D/2))}setAtlas(t){var e;this.material&&this.material!==t.material&&((e=this.material.map)==null||e.dispose(),this.material.dispose());for(const i of this.geoms.values())i.dispose();this.geoms.clear(),this.atlas=t,this.material=t.material}geometryFor(t){let e=this.geoms.get(t.id);if(!e){const i=this.atlas.cells;e=nr(rt.W,rt.H,rt.D,ab,lb,{top:i.get(t.id),bottom:i.get("__back"),side:i.get("__side")}),this.geoms.set(t.id,e)}return e}setRegion(t){for(const c of this.walls)this.world.removeBody(c);this.walls=[];const e=.5,i=20,n=t.x1-t.x0,s=t.z1-t.z0,o=(t.x0+t.x1)/2,a=(t.z0+t.z1)/2,l=(c,h,d,u)=>{const f=new ct({mass:0,shape:new An(new y(d,i,u)),position:new y(c,i,h)});this.world.addBody(f),this.walls.push(f)};l(t.x0-e/2,a,e/2,s/2+2),l(t.x1+e/2,a,e/2,s/2+2),l(o,t.z1+e/2,n/2+2,e/2),l(o,t.z0-e/2,n/2+2,e/2)}clear(){for(const t of this.tiles)this.world.removeBody(t.body),this.scene.remove(t.mesh);for(const t of this.vanishing)this.scene.remove(t.mesh);this.vanishing=[],this.tiles=[],this.queue=[],this.hovered=null,this.anims=[],this.settled=!0}addTile(t,e,i,n,s,o=Ve(-.3,.3),a=.04){const l=new bi().setFromEuler(new Ze(Ve(-a,a),o,Ve(-a,a),"YXZ"));s&&l.multiply(Dh);const c=new me(this.geometryFor(t),this.material);c.castShadow=!0,c.receiveShadow=!0,c.position.set(e,i,n),c.quaternion.copy(l);const h=new ct({mass:1,shape:this.shape,position:new y(e,i,n),allowSleep:!0,sleepSpeedLimit:.3,sleepTimeLimit:.6});h.quaternion.set(l.x,l.y,l.z,l.w),h.angularDamping=.3,h.linearDamping=.02;const d={id:this.nextId++,pattern:t,mesh:c,body:h,hoverT:0,energy:1,calmT:0};return c.userData.tile=d,this.scene.add(c),this.world.addBody(h),this.tiles.push(d),d}spawnBatches(t,e,i={}){const n=[];for(const h of this.tiles){const d=h.body;Hr.setFromQuaternion(Fh.set(d.quaternion.x,d.quaternion.y,d.quaternion.z,d.quaternion.w),"YXZ"),n.push({x:d.position.x,z:d.position.z,yaw:Hr.y,hw:rt.W/2,hd:rt.D/2,top:d.position.y+rt.H/2,fixed:!0})}const s=[],o=[];for(const h of t){const d=this.findGroundSpot(e,n);if(!d){o.push(h);continue}n.push(d),s.push({item:h,s:d})}for(const h of o){const d=this.findSpot(e,n);n.push(d),s.push({item:h,s:d})}const a=(i.baseY??0)+rt.H/2,l=s.map(({item:h,s:d})=>({pattern:h.pattern,faceDown:h.faceDown,x:d.x,z:d.z,yaw:d.yaw,y:Math.max(d.top-rt.H/2+(d.top===rt.H?Ve(.35,.55):Ve(.15,.3)),a),tilt:0})),c=i.batches?Math.ceil(l.length/i.batches):i.perBatch??24;this.queue=[];for(let h=0;h<l.length;h+=c)this.queue.push(l.slice(h,h+c));this.spawnTimer=0,this.spawnInterval=i.interval??.1,this.settled=!1,this.awakeTime=0}sampleSpot(t){const e=Ve(-.35,.35),i={x:0,z:0,yaw:e,hw:rt.W/2,hd:rt.D/2,top:rt.H},n=Math.abs(Math.cos(e))*i.hw+Math.abs(Math.sin(e))*i.hd,s=Math.abs(Math.sin(e))*i.hw+Math.abs(Math.cos(e))*i.hd;return i.x=Ve(t.x0+n+.06,t.x1-n-.06),i.z=Ve(t.z0+s+.06,t.z1-s-.06),i}clampSpot(t,e){const i=Math.abs(Math.cos(t.yaw))*t.hw+Math.abs(Math.sin(t.yaw))*t.hd,n=Math.abs(Math.sin(t.yaw))*t.hw+Math.abs(Math.cos(t.yaw))*t.hd;t.x=Math.min(Math.max(t.x,e.x0+i+.06),e.x1-i-.06),t.z=Math.min(Math.max(t.z,e.z0+n+.06),e.z1-n-.06)}findGroundSpot(t,e){for(let i=0;i<16;i++){const n=this.sampleSpot(t);for(let s=0;s<8;s++){const o=this.firstHit(n,e);if(!o)return n;const a=Math.hypot(o.m[0],o.m[1])||1;n.x+=o.m[0]+o.m[0]*.04/a,n.z+=o.m[1]+o.m[1]*.04/a,this.clampSpot(n,t)}}return null}firstHit(t,e){for(const i of e){const n=la(t,i);if(n)return{t:i,m:n}}return null}findSpot(t,e){const i=(o,a)=>{let l=0,c=!1,h=null;for(const d of e)la(o,d)&&(d.top<l||(d.top>l&&(l=d.top,c=!1,h=d),hb(d,o.x,o.z,a)&&(c=!0)));return{top:l,supported:c,blocker:h}};let n=null,s=null;for(const[o,a]of[[20,cb],[40,.08]]){for(let l=0;l<o;l++){const c=this.sampleSpot(t);for(let h=0;h<6;h++){const d=i(c,a);if(c.top=d.top+rt.H,(!s||d.top<s.top)&&(s={...c}),d.supported){(!n||d.top<n.top)&&(n=c);break}db(c,d.blocker,a),this.clampSpot(c,t)}if(n&&n.top===rt.H)break}if(n)break}return n??s}spawnBatch(t){const e={x:0,z:0,yaw:0,hw:rt.W/2,hd:rt.D/2},i={x:0,z:0,yaw:0,hw:rt.W/2,hd:rt.D/2};for(const n of t){e.x=n.x,e.z=n.z,e.yaw=n.yaw;let s=n.y;for(const o of this.tiles){const a=o.body;i.x=a.position.x,i.z=a.position.z,Hr.setFromQuaternion(Fh.set(a.quaternion.x,a.quaternion.y,a.quaternion.z,a.quaternion.w),"YXZ"),i.yaw=Hr.y,la(e,i)&&(s=Math.max(s,a.position.y+rt.H+.1))}this.addTile(n.pattern,n.x,s,n.z,n.faceDown,n.yaw,n.tilt)}this.settled=!1,this.awakeTime=0}vanishAll(){for(const t of this.tiles)this.world.removeBody(t.body),this.vanishing.push({mesh:t.mesh,t:0,dur:.32,vy:Ve(10,16)});this.tiles=[],this.queue=[],this.hovered=null,this.anims=[]}removeTile(t){const e=this.tiles.indexOf(t);e<0||(this.tiles.splice(e,1),this.world.removeBody(t.body),this.scene.remove(t.mesh),this.hovered===t&&(this.hovered=null),this.wakeAround(t.body.position,2.2))}wakeAround(t,e){const i=e*e;let n=!1;for(const s of this.tiles){const o=s.body;if(o.sleepState===ct.SLEEPING){const a=o.position.x-t.x,l=o.position.z-t.z;a*a+l*l<i&&(o.wakeUp(),n=!0)}}n&&this.settled&&(this.settled=!1,this.awakeTime=0)}isFaceDown(t){return Nh.copy(ob).applyQuaternion(t.mesh.quaternion),Uh.copy(this.view.camera.position).sub(t.mesh.position).normalize(),Nh.dot(Uh)<.15}hasFaceDown(){return this.tiles.some(t=>this.isFaceDown(t))}flipTiles(t,e){t.forEach((i,n)=>{const s=i.mesh.quaternion.clone().multiply(Dh);this.anims.push({tile:i,start:e+n*35,dur:420,to:s,swapped:!1})})}pick(t,e){const i=this.view.pick(t,e,this.tiles.map(n=>n.mesh));return i?i.userData.tile:null}setHovered(t){this.hovered=t}update(t,e){this.paused||(this.queue.length&&(this.spawnTimer-=t,this.spawnTimer<=0&&(this.spawnBatch(this.queue.shift()),this.spawnTimer=this.spawnInterval)),this.world.step(1/120,t,4),this.settleCheck(t)),this.syncMeshes(t),this.updateVanishing(t),this.updateAnims(e)}syncMeshes(t){const e=Math.min(1,t*14);for(const i of this.tiles){const n=i===this.hovered?1:0;i.hoverT+=(n-i.hoverT)*e,i.mesh.position.copy(i.body.position),i.mesh.quaternion.copy(i.body.quaternion),i.hoverT>.002&&(i.mesh.position.y+=.12*i.hoverT)}}updateVanishing(t){for(let e=this.vanishing.length-1;e>=0;e--){const i=this.vanishing[e];i.t+=t;const n=Math.min(1,i.t/i.dur);i.mesh.position.y+=i.vy*t,i.mesh.scale.setScalar(Math.max(.01,1-n)),n>=1&&(this.scene.remove(i.mesh),this.vanishing.splice(e,1))}}updateAnims(t){for(let e=this.anims.length-1;e>=0;e--){const i=this.anims[e];if(t<i.start)continue;const n=Math.min(1,(t-i.start)/i.dur);i.tile.mesh.scale.y=Math.max(.04,Math.abs(Math.cos(Math.PI*n))),n>=.5&&!i.swapped&&(i.swapped=!0,i.tile.body.quaternion.set(i.to.x,i.to.y,i.to.z,i.to.w),i.tile.mesh.quaternion.copy(i.to)),n>=1&&(i.tile.mesh.scale.y=1,this.anims.splice(e,1))}}settleCheck(t){var n;if(this.queue.length){this.settled=!1;return}const e=1-Math.exp(-t*10);let i=0;for(const s of this.tiles){const o=s.body;if(o.sleepState===ct.SLEEPING){s.wasSleeping=!0;continue}i++,s.wasSleeping&&(s.wasSleeping=!1,s.energy=1,s.calmT=0);const a=o.velocity.lengthSquared()+o.angularVelocity.lengthSquared()*.25;s.energy=s.energy*(1-e)+a*e,s.calmT=s.energy<.02?s.calmT+t:0,s.calmT>.3&&(o.velocity.set(0,0,0),o.angularVelocity.set(0,0,0),o.sleep(),s.wasSleeping=!0,i--)}if(i===0){this.settled||(this.settled=!0,(n=this.onSettled)==null||n.call(this));return}this.settled=!1,this.awakeTime+=t,this.awakeTime>5?this.forceSleep(()=>!0):this.awakeTime>3&&this.forceSleep(s=>s.velocity.lengthSquared()+s.angularVelocity.lengthSquared()*.25<.1)}forceSleep(t){for(const e of this.tiles){const i=e.body;i.sleepState===ct.SLEEPING||!t(i)||(i.velocity.set(0,0,0),i.angularVelocity.set(0,0,0),i.sleep())}}}const fb=.09,pb=4,mb=.004,Gr=1e-4,gb=.3,vb=.12;class _b{constructor(t){this.view=t,this.scene=t.scene,this.tiles=[],this.atlas=null,this.material=null,this.geoms=new Map,this.hovered=null,this.selected=null,this.removing=[],this.paused=!1,this.cfg=null,this.center={x:0,z:0},this.nextId=1}setAtlas(t){var e;this.material&&this.material!==t.material&&((e=this.material.map)==null||e.dispose(),this.material.dispose());for(const i of this.geoms.values())i.dispose();this.geoms.clear(),this.atlas=t,this.material=t.material}geometryFor(t){let e=this.geoms.get(t.id);if(!e){const i=this.atlas.cells;e=nr(rt.W,rt.H,rt.D,fb,pb,{top:i.get(t.id),bottom:i.get("__back"),side:i.get("__side")}),this.geoms.set(t.id,e)}return e}clear(){for(const t of this.tiles)this.scene.remove(t.mesh);for(const t of this.removing)this.scene.remove(t.tile.mesh);this.tiles=[],this.removing=[],this.hovered=null,this.selected=null}build(t,e,i){this.clear(),this.cfg=t,this.center={x:(i.x0+i.x1)/2,z:(i.z0+i.z1)/2};const n=[];for(const a of Hd(t))for(let l=0;l<a.rows;l++)for(let c=0;c<a.cols;c++)n.push({layer:a.layer,col:c,row:l,cols:a.cols,rows:a.rows});const s=this.solveOrder(n),o=e&&e.length?e:[];for(let a=0;a<s.length;a+=2){const l=o[a/2%o.length];n[s[a].idx].pattern=l,n[s[a+1].idx].pattern=l}n.forEach(a=>{const l=a.pattern,c=this.spotFor(a),h=new me(this.geometryFor(l),this.material);h.castShadow=!0,h.receiveShadow=!0,h.position.set(c.x,c.y,c.z);const d={id:this.nextId++,pattern:l,mesh:h,layer:a.layer,col:a.col,row:a.row,cols:a.cols,rows:a.rows,baseY:c.y,x:c.x,z:c.z};h.userData.tile=d,this.scene.add(h),this.tiles.push(d)}),this.solution=s.map(a=>this.tiles[a.idx])}solveOrder(t){const e=t.map((n,s)=>({...n,idx:s,x:(n.col-(n.cols-1)/2)*rt.W,z:(n.row-(n.rows-1)/2)*rt.D,alive:!0})),i=[];for(;i.length<e.length;){let n=[];for(const o of e){if(!o.alive)continue;let a=!1;for(const l of e)if(!(!l.alive||l===o||l.layer<=o.layer)&&Math.abs(l.x-o.x)<rt.W-Gr&&Math.abs(l.z-o.z)<rt.D-Gr){a=!0;break}a||n.push(o)}const s=n[Math.floor(Math.random()*n.length)];s.alive=!1,i.push(s)}return i}spotFor(t){return{x:this.center.x+(t.col-(t.cols-1)/2)*rt.W,z:this.center.z+(t.row-(t.rows-1)/2)*rt.D,y:rt.H/2+t.layer*(rt.H+mb)}}relayout(t){this.center={x:(t.x0+t.x1)/2,z:(t.z0+t.z1)/2};for(const e of this.tiles){const i=this.spotFor(e);e.x=i.x,e.z=i.z,e.baseY=i.y,e.mesh.position.set(i.x,i.y,i.z)}}isFree(t){for(const e of this.tiles)if(!(e===t||e.layer<=t.layer)&&Math.abs(e.x-t.x)<rt.W-Gr&&Math.abs(e.z-t.z)<rt.D-Gr)return!1;return!0}setHovered(t){this.hovered=t}setSelected(t){this.selected=t}pick(t,e){const i=this.view.pick(t,e,this.tiles.map(n=>n.mesh));return i?i.userData.tile:null}setTilePattern(t,e){t.pattern=e,t.mesh.geometry=this.geometryFor(e)}removeTile(t){const e=this.tiles.indexOf(t);e>=0&&this.tiles.splice(e,1),this.scene.remove(t.mesh),this.hovered===t&&(this.hovered=null),this.selected===t&&(this.selected=null)}removePair(t,e){for(const i of[t,e]){const n=this.tiles.indexOf(i);n>=0&&this.tiles.splice(n,1),this.hovered===i&&(this.hovered=null),this.selected===i&&(this.selected=null),this.removing.push({tile:i,t:0,dur:.28,y:i.mesh.position.y})}}update(t){const e=Math.min(1,t*16);for(const i of this.tiles){const n=(this.selected===i?gb:0)+(this.hovered===i?vb:0);i.mesh.position.y+=(i.baseY+n-i.mesh.position.y)*e;const s=this.selected===i?1.06:1;i.mesh.scale.x+=(s-i.mesh.scale.x)*e,i.mesh.scale.z+=(s-i.mesh.scale.z)*e}for(let i=this.removing.length-1;i>=0;i--){const n=this.removing[i];n.t+=t;const s=Math.min(1,n.t/n.dur);n.tile.mesh.scale.setScalar(Math.max(.001,1-s)),n.tile.mesh.position.y=n.y+s*.35,s>=1&&(this.scene.remove(n.tile.mesh),this.removing.splice(i,1))}}}const xb=.09,yb=4,bb=.004,kh=1e-4,Mb=.1,Sb=.3,wb=new H(1,0,0),Bh=new bi().setFromAxisAngle(wb,Math.PI),Eb=new bi;function Oh(r){let t=0,e=0;for(const i of r.layers)t=Math.max(t,i.cols),e=Math.max(e,i.rows);return{width:t*rt.W,depth:e*rt.D,layers:r.layers.length}}class Tb{constructor(t){this.view=t,this.scene=t.scene,this.tiles=[],this.atlas=null,this.material=null,this.geoms=new Map,this.hovered=null,this.flips=[],this.removing=[],this.paused=!1,this.cfg=null,this.center={x:0,z:0},this.nextId=1}setAtlas(t){var e;this.material&&this.material!==t.material&&((e=this.material.map)==null||e.dispose(),this.material.dispose());for(const i of this.geoms.values())i.dispose();this.geoms.clear(),this.atlas=t,this.material=t.material}geometryFor(t){let e=this.geoms.get(t.id);if(!e){const i=this.atlas.cells;e=nr(rt.W,rt.H,rt.D,xb,yb,{top:i.get(t.id),bottom:i.get("__back"),side:i.get("__side")}),this.geoms.set(t.id,e)}return e}clear(){for(const t of this.tiles)this.scene.remove(t.mesh);for(const t of this.removing)this.scene.remove(t.tile.mesh);this.tiles=[],this.flips=[],this.removing=[],this.hovered=null}build(t,e,i){this.clear(),this.cfg=t,this.center={x:(i.x0+i.x1)/2,z:(i.z0+i.z1)/2};const n=e&&e.length?e:[];let s=0;for(const o of t.layers){const a=[];for(let c=0;c<o.rows;c++)for(let h=0;h<o.cols;h++)a.push({layer:o.layer,col:h,row:c,cols:o.cols,rows:o.rows});const l=[];for(let c=0;c<a.length;c+=2){const h=n[s%n.length];s++,l.push(h,h)}for(let c=l.length-1;c>0;c--){const h=Math.floor(Math.random()*(c+1));[l[c],l[h]]=[l[h],l[c]]}a.forEach((c,h)=>{const d=l[h],u=this.spotFor(c.layer,c.cols,c.rows,c.col,c.row),f=new me(this.geometryFor(d),this.material);f.castShadow=!0,f.receiveShadow=!0,f.position.set(u.x,u.y,u.z),f.quaternion.copy(Bh);const g={id:this.nextId++,pattern:d,mesh:f,layer:c.layer,col:c.col,row:c.row,cols:c.cols,rows:c.rows,baseY:u.y,x:u.x,z:u.z,faceDown:!0,state:"down"};f.userData.tile=g,this.scene.add(f),this.tiles.push(g)})}}spotFor(t,e,i,n,s){return{x:this.center.x+(n-(e-1)/2)*rt.W,z:this.center.z+(s-(i-1)/2)*rt.D,y:rt.H/2+t*(rt.H+bb)}}relayout(t){this.center={x:(t.x0+t.x1)/2,z:(t.z0+t.z1)/2};for(const e of this.tiles){const i=this.spotFor(e.layer,e.cols,e.rows,e.col,e.row);e.x=i.x,e.z=i.z,e.baseY=i.y,e.mesh.position.set(i.x,i.y,i.z)}}isFree(t){for(const e of this.tiles)if(!(e===t||e.layer<=t.layer)&&Math.abs(e.x-t.x)<rt.W-kh&&Math.abs(e.z-t.z)<rt.D-kh)return!1;return!0}setHovered(t){this.hovered=t}pick(t,e){const i=this.view.pick(t,e,this.tiles.map(n=>n.mesh));return i?i.userData.tile:null}flipTile(t,e,i=performance.now()){this.flips=this.flips.filter(n=>n.tile!==t),this.flips.push({tile:t,start:i,dur:Sb,to:e?Eb:Bh,swapped:!1}),t.faceDown=!e}removePair(t,e){for(const i of[t,e]){i.state="removing";const n=this.tiles.indexOf(i);n>=0&&this.tiles.splice(n,1),this.hovered===i&&(this.hovered=null),this.flips=this.flips.filter(s=>s.tile!==i),this.removing.push({tile:i,t:0,dur:.26,y:i.mesh.position.y})}}update(t,e=performance.now()){const i=Math.min(1,t*16);for(const n of this.tiles){const s=this.hovered===n?Mb:0;n.mesh.position.y+=(n.baseY+s-n.mesh.position.y)*i}for(let n=this.flips.length-1;n>=0;n--){const s=this.flips[n];if(e<s.start)continue;const o=Math.min(1,(e-s.start)/(s.dur*1e3));s.tile.mesh.scale.y=Math.max(.04,Math.abs(Math.cos(Math.PI*o))),o>=.5&&!s.swapped&&(s.swapped=!0,s.tile.mesh.quaternion.copy(s.to)),o>=1&&(s.tile.mesh.scale.y=1,this.flips.splice(n,1))}for(let n=this.removing.length-1;n>=0;n--){const s=this.removing[n];s.t+=t;const o=Math.min(1,s.t/s.dur);s.tile.mesh.scale.setScalar(Math.max(.001,1-o)),s.tile.mesh.position.y=s.y+o*.35,o>=1&&(this.scene.remove(s.tile.mesh),this.removing.splice(n,1))}}}const Ab='"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji","Twemoji Mozilla",sans-serif',ca=new Map,zh=["eliminate","shuffle","flip","magnet"];function Cb(r){var o;const t=r.kind==="coin"?"coin":`tool:${r.key}`;if(ca.has(t))return ca.get(t);const e=document.createElement("canvas");e.width=128,e.height=128;const i=e.getContext("2d"),n=i.createRadialGradient(54,48,8,64,64,58);r.kind==="coin"?(n.addColorStop(0,"#fffbe0"),n.addColorStop(.55,"#ffd24a"),n.addColorStop(1,"#f0a31a")):(n.addColorStop(0,"#fffef9"),n.addColorStop(.6,"#ffe9bd"),n.addColorStop(1,"#e7aa52")),i.fillStyle=n,i.beginPath(),i.arc(64,64,54,0,Math.PI*2),i.fill(),i.lineWidth=8,i.strokeStyle=r.kind==="coin"?"#b97708":"#9c6b22",i.stroke(),i.lineWidth=3,i.strokeStyle="rgba(255,255,255,0.8)",i.beginPath(),i.arc(64,64,44,0,Math.PI*2),i.stroke(),i.textAlign="center",i.textBaseline="middle",i.font=`62px ${Ab}`,i.fillText(r.kind==="coin"?"💰":((o=Qn[r.key])==null?void 0:o.icon)||"🎁",64,68);const s=new Dd(e);return s.colorSpace=De,ca.set(t,s),s}class Rb{constructor(t){this.view=t,this.scene=t.scene,this.items=[],this.hovered=null}clear(){for(const t of this.items)this.scene.remove(t.sprite),t.sprite.material.dispose();this.items=[],this.hovered=null}spawn(t,e,i=1){this.clear();const n=Math.min(6,2+Math.floor((i-1)/2)+(Math.random()<.4?1:0)),s=t.x1-t.x0,o=t.z1-t.z0,a=[],l=Math.min(.55,.35+i*.015);for(let c=0;c<n;c++){let h;Math.random()<l?h={kind:"tool",key:zh[Math.floor(Math.random()*zh.length)]}:h={kind:"coin",value:3+Math.floor(i/2)+Math.floor(Math.random()*5)};let d=t.x0+.8,u=t.z0+.8;for(let _=0;_<24&&(d=t.x0+.8+Math.random()*Math.max(.2,s-1.6),u=t.z0+.8+Math.random()*Math.max(.2,o-1.6),!a.every(M=>Math.hypot(M.x-d,M.z-u)>1.2));_++);let f=0;for(const _ of e){const M=_.mesh?_.mesh.position:_.body.position;Math.abs(M.x-d)<.95&&Math.abs(M.z-u)<1.15&&(f=Math.max(f,M.y+.35))}const g=f+.45,v=new Ld({map:Cb(h),transparent:!0,depthTest:!0}),m=new qv(v);m.position.set(d,g,u),m.scale.setScalar(.66);const p={...h,sprite:m,baseY:g,phase:Math.random()*Math.PI*2};m.userData.pickup=p,this.scene.add(m),this.items.push(p),a.push({x:d,z:u})}}pick(t,e){if(!this.items.length)return null;const i=this.view.pick(t,e,this.items.map(n=>n.sprite));return i?i.userData.pickup:null}remove(t){const e=this.items.indexOf(t);e>=0&&this.items.splice(e,1),this.hovered===t&&(this.hovered=null),this.scene.remove(t.sprite),t.sprite.material.dispose()}setHovered(t){this.hovered=t}update(t,e){for(const i of this.items){i.sprite.position.y=i.baseY+Math.sin(e*.003+i.phase)*.07;const n=i===this.hovered?.84:.66,s=i.sprite.scale.x;i.sprite.scale.setScalar(s+(n-s)*Math.min(1,t*12))}}}const du="ddp.tetris.v1",ao=[{id:"left",name:"左移",icon:"←"},{id:"right",name:"右移",icon:"→"},{id:"down",name:"下落一格",icon:"↓"},{id:"up",name:"直接落底",icon:"⤓"},{id:"rotate",name:"切换形状",icon:"🔄"}],Pb=Object.fromEntries(ao.map(r=>[r.id,r])),js={left:"ArrowLeft",right:"ArrowRight",down:"ArrowDown",up:"ArrowUp",rotate:"Space"},Al=5,ls=150,is=10,ns=9999,Lb=1,Ib=30,Zr={patterns:null,grow:!1,startKinds:Al,growStep:ls,keys:{...js}};function uu(r){return typeof r!="string"||!r||/^(Shift|Control|Alt|Meta)/.test(r)?!1:!["Escape","CapsLock","ContextMenu","Fn","FnLock","NumLock","ScrollLock"].includes(r)}const Hh={ArrowLeft:"←",ArrowRight:"→",ArrowUp:"↑",ArrowDown:"↓",Space:"空格",Enter:"回车",Backspace:"退格",Delete:"Del",Insert:"Ins",Home:"Home",End:"End",PageUp:"PgUp",PageDown:"PgDn",Tab:"Tab",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backquote:"`",ShiftLeft:"左 Shift",ShiftRight:"右 Shift",ControlLeft:"左 Ctrl",ControlRight:"右 Ctrl",AltLeft:"左 Alt",AltRight:"右 Alt",MetaLeft:"Win",MetaRight:"Win"};function Ui(r){return r?Hh[r]?Hh[r]:r.startsWith("Key")?r.slice(3):r.startsWith("Digit")?r.slice(5):r.startsWith("Numpad")?`小键盘 ${r.slice(6)}`:r:"未设置"}function Cl(r){const t=r&&typeof r=="object"?r:{};let e=null;Array.isArray(t.patterns)&&(e=[...new Set(t.patterns.filter(l=>typeof l=="string"&&l))]);const i=!!t.grow;let n=Number(t.startKinds);Number.isFinite(n)||(n=Al),n=Math.max(Lb,Math.min(Ib,Math.round(n)));let s=Number(t.growStep);Number.isFinite(s)||(s=ls),s=Math.max(is,Math.min(ns,Math.round(s)));const o={},a=new Set;for(const l of ao){const c=t.keys&&typeof t.keys=="object"?t.keys[l.id]:null;let h=typeof c=="string"&&uu(c)?c:js[l.id];a.has(h)&&(h=js[l.id]),o[l.id]=h,a.add(h)}return{patterns:e,grow:i,startKinds:n,growStep:s,keys:o}}function Db(){return Cl(Tn(du,Zr))}function Nb(r){yi(du,Cl(r))}function Ns(r,t){const e=Array.isArray(t)?t:[];if(!e.length)return[];const i=e.slice(0,Math.min(Al,e.length));if(!Array.isArray(r==null?void 0:r.patterns))return i;const n=new Set(r.patterns),s=e.filter(o=>n.has(o.id));return s.length?s:i}const Ub=8,Fb=14,ol=[{id:"single",cells:[[0,0]],weight:8},{id:"domino-h",cells:[[0,0],[0,1]],weight:10},{id:"domino-v",cells:[[0,0],[1,0]],weight:10},{id:"line3-h",cells:[[0,0],[0,1],[0,2]],weight:9},{id:"line3-v",cells:[[0,0],[1,0],[2,0]],weight:9},{id:"corner3",cells:[[0,0],[1,0],[1,1]],weight:8},{id:"t4",cells:[[0,1],[1,0],[1,1],[1,2]],weight:6},{id:"o4",cells:[[0,0],[0,1],[1,0],[1,1]],weight:6},{id:"l4",cells:[[0,0],[0,1],[0,2],[1,0]],weight:6},{id:"j4",cells:[[0,2],[1,0],[1,1],[1,2]],weight:6},{id:"s4",cells:[[0,1],[0,2],[1,0],[1,1]],weight:4},{id:"z4",cells:[[0,0],[0,1],[1,1],[1,2]],weight:4}],kb=ol.reduce((r,t)=>r+t.weight,0),Gh=r=>({h:Math.max(...r.map(([t])=>t))+1,w:Math.max(...r.map(([,t])=>t))+1}),Bb=r=>{const t=Math.min(...r.map(([i])=>i)),e=Math.min(...r.map(([,i])=>i));return r.map(([i,n])=>[i-t,n-e])};function Ob(r){const t=Math.max(...r.map(([e])=>e));return Bb(r.map(([e,i])=>[i,t-e]))}const Vh=r=>r.map(([t,e])=>`${t},${e}`).sort().join("|"),zb=()=>{let r=Math.random()*kb;for(const t of ol)if(r-=t.weight,r<0)return t;return ol[0]};class Hb{constructor({boardEl:t,wrapEl:e,nextEl:i,scoreEl:n,kindEl:s,onClear:o,onGameOver:a,onPatternsChange:l}={}){this.boardEl=t,this.wrapEl=e,this.nextEl=i,this.scoreEl=n,this.kindEl=s,this.onClear=o,this.onGameOver=a,this.onPatternsChange=l,this.cols=Ub,this.rows=Fb,this.grid=[],this.cellEls=[],this.pool=[],this.patterns=[],this.grow=!1,this.startKinds=0,this.growStep=ls,this.active=null,this.next=null,this.running=!1,this.over=!1,this.score=0,this.clearedTiles=0,this.groupsCleared=0,this.fallAcc=0}start({patterns:t=[],grow:e=!1,startKinds:i=0,growStep:n=ls}={}){const s=Array.isArray(t)&&t.length?t.slice():[];this.pool=s,this.grow=!!e,this.startKinds=Math.max(1,Math.min(s.length||1,Math.round(Number(i))||s.length||1));const o=Math.round(Number(n));if(this.growStep=Number.isFinite(o)&&o>0?Math.max(is,Math.min(ns,o)):ls,this.grow&&s.length>1){const a=s.slice();for(let l=a.length-1;l>0;l--){const c=Math.floor(Math.random()*(l+1));[a[l],a[c]]=[a[c],a[l]]}this.patterns=a.slice(0,this.startKinds)}else this.patterns=s.slice();this.grid=Array.from({length:this.rows},()=>Array(this.cols).fill(null)),this.score=0,this.clearedTiles=0,this.groupsCleared=0,this.fallAcc=0,this.over=!1,this.running=!0,this.active=null,this.next=null,this.buildBoardDom(),this.renderScore(!1),this.renderKindCount(),this.next=this.makePiece(),this.spawnPiece(),this.layout()}stop(){this.running=!1}buildBoardDom(){const t=this.boardEl;if(t){t.innerHTML="",this.cellEls=[];for(let e=0;e<this.rows;e++){const i=[];for(let n=0;n<this.cols;n++){const s=document.createElement("div");s.className="tetris-cell",s.dataset.r=String(e),s.dataset.c=String(n);const o=document.createElement("div");o.className="tetris-tile";const a=document.createElement("span");a.className="tetris-face",o.appendChild(a),s.appendChild(o),t.appendChild(s),i.push({el:s,tile:o,face:a})}this.cellEls.push(i)}}}layout(){if(!this.wrapEl||!this.boardEl)return;const t=this.wrapEl.clientWidth,e=this.wrapEl.clientHeight;if(!t||!e)return;const i=Math.min((t-4)/(this.cols*3),(e-4)/(this.rows*4));if(!(i>0))return;const n=Math.max(12,Math.floor(i*3)),s=Math.max(16,Math.floor(i*4));this.boardEl.style.width=`${n*this.cols}px`,this.boardEl.style.height=`${s*this.rows}px`,this.boardEl.style.gridTemplateColumns=`repeat(${this.cols}, ${n}px)`,this.boardEl.style.gridTemplateRows=`repeat(${this.rows}, ${s}px)`;const o=Math.max(2,Math.round(s*.075));this.boardEl.style.setProperty("--depth",`${o}px`)}makePiece(){const t=zb(),e=t.cells.length,i=this.patterns.length?this.patterns:[],n=[];let s=i.slice();for(;n.length<e;){s.length||(s=i.slice());const o=Math.floor(Math.random()*s.length);n.push(s.splice(o,1)[0])}return{shape:t.id,cells:t.cells.map(([o,a])=>[o,a]),patterns:n}}spawnPiece(){const t=this.next;this.next=this.makePiece(),this.renderNext();const{w:e}=t?Gh(t.cells):{w:1},i=Math.floor((this.cols-e)/2);if(!t||!this.canPlace(t.cells,0,i)){this.over=!0,this.running=!1,this.active=null,this.render(),this.onGameOver&&this.onGameOver({score:this.score,cleared:this.clearedTiles,groups:this.groupsCleared});return}this.active={cells:t.cells.map(([n,s])=>[n,s]),patterns:t.patterns.slice(),row:0,col:i},this.fallAcc=0,this.render()}activeReady(){return this.running&&!this.over&&!!this.active}canPlace(t,e,i){for(const[n,s]of t){const o=e+n,a=i+s;if(o<0||o>=this.rows||a<0||a>=this.cols||this.grid[o][a])return!1}return!0}dropInterval(){const t=Math.floor(this.score/150);return Math.max(220,760-Math.min(9,t)*55)}update(t){if(!this.activeReady())return;this.fallAcc+=t*1e3;const e=this.dropInterval();let i=0;for(;this.fallAcc>=e&&i++<4&&this.active;)if(this.fallAcc-=e,this.canPlace(this.active.cells,this.active.row+1,this.active.col))this.active.row+=1,this.render();else{this.lockPiece();break}}moveLeft(){return this.move(-1)}moveRight(){return this.move(1)}move(t){return!this.activeReady()||!this.canPlace(this.active.cells,this.active.row,this.active.col+t)?!1:(this.active.col+=t,this.render(),!0)}softDrop(){return this.activeReady()?this.canPlace(this.active.cells,this.active.row+1,this.active.col)?(this.active.row+=1,this.fallAcc=0,this.render(),!0):(this.lockPiece(),!0):!1}hardDrop(){if(!this.activeReady())return!1;for(;this.canPlace(this.active.cells,this.active.row+1,this.active.col);)this.active.row+=1;return this.fallAcc=0,this.lockPiece(),!0}rotate(){if(!this.activeReady())return!1;const t=this.active.cells,e=Ob(t);if(Vh(e)===Vh(t))return!1;const i=[[0,0],[-1,0],[1,0],[-2,0],[2,0],[0,-1],[0,-2],[-1,-1],[1,-1]];for(const[n,s]of i){const o=this.active.row+s,a=this.active.col+n;if(this.canPlace(e,o,a))return this.active.cells=e,this.active.row=o,this.active.col=a,this.render(),!0}return!1}lockPiece(){if(!this.active)return;const{cells:t,patterns:e,row:i,col:n}=this.active;t.forEach(([s,o],a)=>{this.grid[i+s][n+o]=e[a]}),this.active=null,this.applyGravity(),this.resolveMatches(),this.spawnPiece()}applyGravity(){for(let t=0;t<this.cols;t++){let e=this.rows-1;for(let i=this.rows-1;i>=0;i--){const n=this.grid[i][t];n&&(i!==e&&(this.grid[e][t]=n,this.grid[i][t]=null),e--)}}}findMatches(){const t=new Map,e=i=>{for(const[n,s]of i)t.set(`${n},${s}`,[n,s])};for(let i=0;i<this.rows;i++){let n=0;for(;n<this.cols;){const s=this.grid[i][n];if(!s){n++;continue}let o=n+1;for(;o<this.cols&&this.grid[i][o]&&this.grid[i][o].id===s.id;)o++;if(o-n>=3){const a=[];for(let l=n;l<o;l++)a.push([i,l]);e(a)}n=o}}for(let i=0;i<this.cols;i++){let n=0;for(;n<this.rows;){const s=this.grid[n][i];if(!s){n++;continue}let o=n+1;for(;o<this.rows&&this.grid[o][i]&&this.grid[o][i].id===s.id;)o++;if(o-n>=3){const a=[];for(let l=n;l<o;l++)a.push([l,i]);e(a)}n=o}}return[...t.values()]}resolveMatches(){let t=0,e=0;for(;t<20;){const i=this.findMatches();if(!i.length)break;t++,this.burstCells(i);for(const[s,o]of i)this.grid[s][o]=null;const n=i.length*10*t;this.score+=n,this.clearedTiles+=i.length,this.groupsCleared+=1,e+=i.length,this.onClear&&this.onClear({count:i.length,chain:t,points:n}),this.applyGravity()}e&&(this.renderScore(!0),this.growPatterns())}growPatterns(){if(!this.grow)return[];const t=Math.min(this.pool.length,this.startKinds+Math.floor(this.score/this.growStep));if(t<=this.patterns.length)return[];const e=new Set(this.patterns.map(s=>s.id)),i=this.pool.filter(s=>!e.has(s.id)),n=[];for(;this.patterns.length<t&&i.length;){const s=Math.floor(Math.random()*i.length),o=i.splice(s,1)[0];this.patterns.push(o),n.push(o)}return n.length&&(this.renderKindCount(),this.onPatternsChange&&this.onPatternsChange({added:n,total:this.patterns.length,pool:this.pool.length})),n}renderKindCount(){this.kindEl&&(this.kindEl.textContent=this.grow?`${this.patterns.length}/${this.pool.length}`:String(this.patterns.length),this.kindEl.title=this.grow?`当前 ${this.patterns.length} 种，本局共启用 ${this.pool.length} 种`:`本局共 ${this.patterns.length} 种牌面`)}renderScore(t=!1){if(this.scoreEl&&(this.scoreEl.textContent=String(this.score),t)){const e=this.scoreEl.closest(".tetris-stat")||this.scoreEl;e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}}renderNext(){const t=this.nextEl;if(!t||(t.innerHTML="",!this.next))return;const{cells:e,patterns:i}=this.next,{h:n,w:s}=Gh(e);t.style.gridTemplateColumns=`repeat(${s}, var(--pw))`,t.style.gridTemplateRows=`repeat(${n}, var(--ph))`;const o=new Map(e.map(([a,l],c)=>[`${a},${l}`,i[c]]));for(let a=0;a<n;a++)for(let l=0;l<s;l++){const c=document.createElement("div");c.className="tetris-mini";const h=o.get(`${a},${l}`);h&&(c.classList.add("on"),c.style.backgroundImage=`url(${yn(h)})`),t.appendChild(c)}}burstCells(t){var e;for(const[i,n]of t){const s=(e=this.cellEls[i])==null?void 0:e[n];if(!s)continue;const o=document.createElement("span");o.className="tetris-burst",s.el.appendChild(o),setTimeout(()=>o.remove(),360)}}render(){var e;if(!this.boardEl)return;const t=new Map;this.active&&this.active.cells.forEach(([i,n],s)=>{const o=this.active.row+i,a=this.active.col+n;o>=0&&o<this.rows&&a>=0&&a<this.cols&&t.set(o*this.cols+a,this.active.patterns[s])});for(let i=0;i<this.rows;i++)for(let n=0;n<this.cols;n++){const s=(e=this.cellEls[i])==null?void 0:e[n];if(!s)continue;const o=i*this.cols+n,a=this.grid[i][n]||t.get(o)||null,l=t.has(o),c=s.el;a?(c.dataset.pid!==a.id&&(s.face.style.backgroundImage=`url(${yn(a)})`,c.dataset.pid=a.id),c.classList.add("filled")):(c.dataset.pid&&(s.face.style.backgroundImage="",delete c.dataset.pid),c.classList.remove("filled")),c.classList.toggle("active",l)}}}const fu="ddp.game2048.v1",lo=[2,4,8,16,32,64,128,256,512,1024,2048,4096],tn=lo.length,co=20,Ks=3,pu={patterns:null,undoCount:Ks};function Rl(r){const t=r&&typeof r=="object"?r:{};let e=null;if(Array.isArray(t.patterns)){e=[];for(let s=0;s<tn;s++){const o=t.patterns[s];e.push(typeof o=="string"&&o?o:null)}}const i=Number(t.undoCount),n=Number.isFinite(i)?Math.max(0,Math.min(co,Math.round(i))):Ks;return{patterns:e,undoCount:n}}function Gb(){return Rl(Tn(fu,pu))}function Vb(r){yi(fu,Rl(r))}function Wh(r,t){const e=Array.isArray(t)?t:[];if(!e.length)return[];const i=new Map(e.map(n=>[n.id,n]));return lo.map((n,s)=>{var a;const o=(a=r==null?void 0:r.patterns)==null?void 0:a[s];return o&&i.get(o)||e[s%e.length]})}function Wb(r,t=tn){const e=Math.round(Math.log2(Math.max(2,Number(r)||2)))-1;return Math.max(0,Math.min(t-1,e))}class qb{constructor({boardEl:t,wrapEl:e,cellsEl:i,tilesEl:n,scoreEl:s,bestEl:o,canInput:a,onMove:l,onWin:c,onGameOver:h,onUpdate:d}={}){this.boardEl=t,this.wrapEl=e,this.scoreEl=s,this.bestEl=o,this.canInput=a||(()=>!0),this.onMove=l,this.onWin=c,this.onGameOver=h,this.onUpdate=d,this.size=4,this.cellsEl=i||t&&t.querySelector(".g2048-cells"),this.tilesEl=n||t&&t.querySelector(".g2048-tiles"),this.patterns=[],this.tiles=[],this.score=0,this.best=0,this.moves=0,this.merges=0,this.maxTile=0,this.running=!1,this.over=!1,this.busy=!1,this.won2048=!1,this.nodeId=1,this.gen=0,this.swipe=null,this.undoLimit=Ks,this.undoLeft=this.undoLimit,this.history=[],this.buildBoardDom(),this.bindSwipe()}buildBoardDom(){if(this.boardEl){this.cellsEl||(this.cellsEl=document.createElement("div"),this.cellsEl.className="g2048-cells",this.boardEl.appendChild(this.cellsEl)),this.cellsEl.innerHTML="";for(let t=0;t<this.size*this.size;t++){const e=document.createElement("div");e.className="g2048-cell",this.cellsEl.appendChild(e)}this.tilesEl||(this.tilesEl=document.createElement("div"),this.tilesEl.className="g2048-tiles",this.boardEl.appendChild(this.tilesEl))}}bindSwipe(){if(!this.wrapEl)return;this.wrapEl.addEventListener("pointerdown",e=>{!this.running||this.busy||this.over||!this.canInput()||(this.swipe={x:e.clientX,y:e.clientY,id:e.pointerId})}),this.wrapEl.addEventListener("pointerup",e=>{if(!this.swipe||this.swipe.id!==e.pointerId)return;const i=e.clientX-this.swipe.x,n=e.clientY-this.swipe.y;this.swipe=null;const s=Math.abs(i),o=Math.abs(n);if(Math.max(s,o)<24)return;const a=s>o?i>0?"right":"left":n>0?"down":"up";this.move(a)});const t=()=>{this.swipe=null};this.wrapEl.addEventListener("pointercancel",t),this.wrapEl.addEventListener("pointerleave",t)}start({patterns:t=[],best:e=0,undoCount:i}={}){this.gen++,this.patterns=Array.isArray(t)?t:[],this.best=Math.max(0,Number(e)||0),this.score=0,this.moves=0,this.merges=0,this.maxTile=0,this.over=!1,this.busy=!1,this.running=!0,this.won2048=!1,this.swipe=null;const n=Number(i);this.undoLimit=Number.isFinite(n)?Math.max(0,Math.min(co,Math.round(n))):Ks,this.undoLeft=this.undoLimit,this.history=[],this.tilesEl&&(this.tilesEl.innerHTML=""),this.tiles=[],this.renderScore(!1),this.renderBest(),this.layout(),this.spawnRandomTile(!0),this.spawnRandomTile(!0),this.notify()}stop(){this.running=!1,this.busy=!1,this.gen++,this.swipe=null}notify(){this.onUpdate&&this.onUpdate()}snapshot(){return{tiles:this.tiles.map(t=>({row:t.row,col:t.col,value:t.value})),score:this.score,moves:this.moves,merges:this.merges,maxTile:this.maxTile,won2048:this.won2048}}canUndo(){return!this.busy&&this.history.length>0&&this.undoLeft>0}undo(){if(!this.canUndo())return!1;const t=this.history.pop();this.undoLeft--,this.gen++,this.over=!1,this.running=!0,this.busy=!1,this.swipe=null,this.won2048=!!t.won2048,this.score=t.score,this.moves=t.moves,this.merges=t.merges,this.maxTile=t.maxTile,this.tilesEl&&(this.tilesEl.innerHTML=""),this.tiles=[];for(const e of t.tiles)this.createTile(e.row,e.col,e.value,!1);return this.boardEl&&this.boardEl.classList.remove("impact","impact-strong"),this.renderScore(!0),this.renderBest(),this.notify(),!0}setBest(t){this.best=Math.max(this.best,Number(t)||0),this.renderBest()}renderBest(){this.bestEl&&(this.bestEl.textContent=String(this.best))}renderScore(t=!1){if(this.scoreEl&&(this.scoreEl.textContent=String(this.score),t)){const e=this.scoreEl.closest(".g2048-stat")||this.scoreEl;e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}}layout(){if(!this.wrapEl||!this.boardEl||!this.cellsEl)return;const t=this.wrapEl.clientWidth,e=this.wrapEl.clientHeight;if(!t||!e)return;const i=Math.min((t-12)/(this.size*3),(e-12)/(this.size*4));if(!(i>0))return;const n=Math.max(20,Math.floor(i*3)),s=Math.max(26,Math.floor(i*4));this.boardEl.style.width=`${n*this.size}px`,this.boardEl.style.height=`${s*this.size}px`,this.cellsEl.style.gridTemplateColumns=`repeat(${this.size}, ${n}px)`,this.cellsEl.style.gridTemplateRows=`repeat(${this.size}, ${s}px)`;const o=Math.max(3,Math.round(s*.075));this.boardEl.style.setProperty("--depth",`${o}px`)}patternForValue(t){if(!this.patterns.length)return null;const e=Wb(t,Math.min(tn,this.patterns.length));return this.patterns[e]}createTile(t,e,i,n=!0){if(!this.tilesEl)return null;const s=document.createElement("div");s.className="g2048-tile-slot";const o=document.createElement("div");o.className="g2048-tile";const a=document.createElement("div");a.className="g2048-face";const l=this.patternForValue(i);l&&(a.style.backgroundImage=`url(${dh(l)})`);const c=document.createElement("div");c.className="g2048-value",c.textContent=String(i),o.append(a,c),s.appendChild(o),this.tilesEl.appendChild(s);const h={id:this.nodeId++,row:t,col:e,value:i,el:s,inner:o,face:a,badge:c,_merged:!1,_removed:!1,_grow:!1};return this.placeTile(h,!1),n&&this.playAnim(o,"spawn",200),this.tiles.push(h),h}placeTile(t,e=!0){if(!t||!t.el)return;const i=`translate(${t.col*100}%, ${t.row*100}%)`;e?t.el.style.transform=i:(t.el.style.transition="none",t.el.style.transform=i,t.el.offsetWidth,t.el.style.transition="")}playAnim(t,e,i){if(!t)return;t.classList.remove(e),t.offsetWidth,t.classList.add(e);const n=`_${e}Timer`;clearTimeout(t[n]),t[n]=setTimeout(()=>t.classList.remove(e),i+30)}updateTileValue(t,e){t.value=e,t.badge.textContent=String(e);const i=this.patternForValue(e);t.face.style.backgroundImage=i?`url(${dh(i)})`:""}emptyCells(){const t=new Set(this.tiles.map(i=>i.row*this.size+i.col)),e=[];for(let i=0;i<this.size*this.size;i++)t.has(i)||e.push({row:Math.floor(i/this.size),col:i%this.size});return e}spawnRandomTile(t=!0){const e=this.emptyCells();if(!e.length)return null;const i=e[Math.floor(Math.random()*e.length)],n=Math.random()<.9?2:4,s=this.createTile(i.row,i.col,n,t);return n>this.maxTile&&(this.maxTile=n),s}move(t){if(!this.running||this.busy||this.over||!this.canInput()||!["left","right","up","down"].includes(t))return!1;const e=this.snapshot(),i=t==="left"||t==="right",n=t==="right"||t==="down";let s=!1,o=0,a=0,l=0;const c=[],h=[];for(const u of this.tiles)u._merged=!1;for(let u=0;u<this.size;u++){const f=this.tiles.filter(m=>i?m.row===u:m.col===u);f.sort((m,p)=>{const _=i?m.col:m.row,M=i?p.col:p.row;return n?M-_:_-M});let g=0,v=null;for(const m of f){const p=n?this.size-1-g:g,_=i?u:p,M=i?p:u;v&&!v._merged&&v.value===m.value?(v.value*=2,v._merged=!0,v._grow=!0,m.row=v.row,m.col=v.col,m._removed=!0,c.push(m),s=!0,o+=v.value,a++,l=Math.max(l,v.value),h.push(v)):((m.row!==_||m.col!==M)&&(s=!0),m.row=_,m.col=M,v=m,g++)}}if(!s)return!1;this.history.push(e),this.history.length>60&&this.history.shift();for(const u of this.tiles)this.placeTile(u,!0);this.moves++,o&&(this.score+=o,this.renderScore(!0)),this.busy=!0;const d=this.gen;return this.onMove&&this.onMove({dir:t,points:o,merges:a,maxMerged:l}),setTimeout(()=>{if(d!==this.gen)return;for(const f of c)f.el.remove();this.tiles=this.tiles.filter(f=>!f._removed);let u=!1;for(const f of h){if(!f._grow)continue;f._grow=!1,this.updateTileValue(f,f.value),this.playAnim(f.inner,"merge",220);const g=f.value>=128;g&&(u=!0),this.spawnImpact(f,g),f.value>this.maxTile&&(this.maxTile=f.value),f.value>=2048&&!this.won2048&&(this.won2048=!0,this.onWin&&this.onWin({value:f.value}))}a>0&&this.shakeBoard(u||l>=128);for(const f of this.tiles)f._merged=!1;this.merges+=a,this.spawnRandomTile(!0),this.busy=!1,this.hasMoves()||(this.over=!0,this.running=!1,this.onGameOver&&this.onGameOver({score:this.score,moves:this.moves,merges:this.merges,maxTile:this.maxTile})),this.notify()},120),!0}spawnImpact(t,e=!1){if(!this.tilesEl||!t)return;const i=document.createElement("div");i.className="g2048-impact",i.style.transform=`translate(${t.col*100}%, ${t.row*100}%)`;const n=document.createElement("span");n.className="g2048-impact-ring"+(e?" heavy":""),i.appendChild(n);const s=e?10:7;for(let o=0;o<s;o++){const a=document.createElement("span");a.className="g2048-spark";const l=Math.PI*2*o/s+Math.random()*.5,c=(e?34:26)+Math.random()*16;a.style.setProperty("--dx",`${(Math.cos(l)*c).toFixed(1)}px`),a.style.setProperty("--dy",`${(Math.sin(l)*c).toFixed(1)}px`),a.style.animationDelay=`${(Math.random()*.04).toFixed(3)}s`,a.style.background=o%3===0?"#fff8dc":o%3===1?"#ffd36b":"#ffb347",i.appendChild(a)}this.tilesEl.appendChild(i),setTimeout(()=>i.remove(),520)}shakeBoard(t=!1){if(!this.boardEl)return;const e=t?"impact-strong":"impact";this.boardEl.classList.remove("impact","impact-strong"),this.boardEl.offsetWidth,this.boardEl.classList.add(e),clearTimeout(this._shakeTimer),this._shakeTimer=setTimeout(()=>this.boardEl.classList.remove(e),t?340:260)}hasMoves(){const t=Array.from({length:this.size},()=>Array(this.size).fill(null));for(const e of this.tiles)t[e.row][e.col]=e.value;for(let e=0;e<this.size;e++)for(let i=0;i<this.size;i++){const n=t[e][i];if(n==null||e+1<this.size&&t[e+1][i]===n||i+1<this.size&&t[e][i+1]===n)return!0}return!1}}const Xb=.09,$b=4,Yb=14272418;class jb{constructor(t,{onPlace:e,onFail:i}={}){this.view=t,this.scene=t.scene,this.onPlace=e,this.onFail=i,this.patterns=[],this.placed=[],this.falling=null,this.debris=[],this.active=null,this.phase="idle",this.running=!1,this.paused=!1,this.floor=0,this.perfects=0,this.towerX=0,this.towerTop=Ge.h,this.atlas=null,this.material=null,this.geoms=new Map,this.badgeGeoms=new Map,this.indicator=null,this.baseMesh=null,this.baseMat=new Nd({color:Yb,roughness:.85,metalness:.02}),this.world=null,this.camX=0,this.camY=2.4,this.spawnTimer=0,this.checkT=0,this.time=0,this.expectedTop=Ge.h,this.expectedX=0}setAtlas(t){var e;this.material&&this.material!==t.material&&((e=this.material.map)==null||e.dispose(),this.material.dispose());for(const i of this.geoms.values())i.dispose();for(const i of this.badgeGeoms.values())i.dispose();this.geoms.clear(),this.badgeGeoms.clear(),this.atlas=t,this.material=t.material}geometryFor(t){let e=this.geoms.get(t.id);if(!e){const i=this.atlas.cells;e=nr(rt.W,rt.H,rt.D,Xb,$b,{top:i.get(t.id),bottom:i.get("__back"),side:i.get("__side")}),this.geoms.set(t.id,e)}return e}badgeGeometryFor(t){let e=this.badgeGeoms.get(t.id);if(!e){const i=this.atlas.cells.get(t.id);e=new vs(.3,.4);const n=e.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,i.u0+n.getX(s)*(i.u1-i.u0),i.v0+n.getY(s)*(i.v1-i.v0));n.needsUpdate=!0,this.badgeGeoms.set(t.id,e)}return e}createTileMesh(t){const e=new me(this.geometryFor(t),this.material);e.castShadow=!0,e.receiveShadow=!0;const i=new me(this.badgeGeometryFor(t),this.material);i.position.set(0,0,rt.D/2+.006);const n=new me(this.badgeGeometryFor(t),this.material);return n.position.set(0,0,-1.3333333333333333/2-.006),n.rotation.y=Math.PI,e.add(i,n),e}ensureBase(){if(!this.baseMesh){const t=new Rn(Ge.w,Ge.h,Ge.d);this.baseMesh=new me(t,this.baseMat),this.baseMesh.castShadow=!0,this.baseMesh.receiveShadow=!0,this.scene.add(this.baseMesh)}this.baseMesh.visible=!0,this.baseMesh.position.set(0,Ge.h/2,0)}ensureIndicator(){if(!this.indicator){const t=new yl(.235,.31,36),e=new $s({color:16765803,transparent:!0,opacity:.85,depthWrite:!1,side:xi,toneMapped:!1});this.indicator=new me(t,e),this.indicator.rotation.x=-Math.PI/2,this.indicator.renderOrder=2,this.scene.add(this.indicator)}this.indicator.visible=!0}initWorld(){const t=new hu({gravity:new y(0,-18,0)});t.broadphase=new Sn(t),t.allowSleep=!0,t.solver.iterations=12,t.defaultContactMaterial.friction=.78,t.defaultContactMaterial.restitution=0;const e=new ct({mass:0,shape:new cu});e.quaternion.setFromEuler(-Math.PI/2,0,0),t.addBody(e);const i=new ct({mass:0,shape:new An(new y(Ge.w/2,Ge.h/2,Ge.d/2)),position:new y(0,Ge.h/2,0)});t.addBody(i),this.world=t}start({patterns:t=[],atlas:e,best:i=0}={}){this.stop(),this.patterns=Array.isArray(t)?t:[],this.best=Math.max(0,Number(i)||0),e&&this.setAtlas(e),this.initWorld(),this.ensureBase(),this.floor=0,this.perfects=0,this.towerX=0,this.towerTop=Ge.h,this.camX=0,this.camY=2.4,this.phase="idle",this.running=!0,this.paused=!1,this.time=0,this.checkT=0,this.spawnTimer=.55,this.lastFail=null,this.layout()}stop(){this.running=!1,this.paused=!1,this.phase="idle";for(const t of this.placed)this.scene.remove(t.mesh);this.placed=[],this.falling&&(this.scene.remove(this.falling.mesh),this.falling=null);for(const t of this.debris)this.scene.remove(t.mesh);this.debris=[],this.active&&(this.scene.remove(this.active.mesh),this.active=null),this.indicator&&(this.indicator.visible=!1),this.baseMesh&&(this.baseMesh.visible=!1),this.world=null}layout(){var t;!this.world||!((t=this.view)!=null&&t.frameTower)||this.view.frameTower({x:this.camX,y:this.camY,spanW:4.2,spanH:5.7})}drop(){if(!this.running||this.paused||this.phase!=="moving"||!this.active)return!1;const t=this.active,e=new ct({mass:1,shape:new An(new y(rt.W/2,rt.H/2,rt.D/2)),position:new y(t.x,t.y,0),allowSleep:!0,sleepSpeedLimit:.22,sleepTimeLimit:.4});return e.velocity.set(0,-1.4,0),e.linearDamping=.02,e.angularDamping=.35,this.world.addBody(e),t.mesh.position.set(t.x,t.y,0),this.falling={mesh:t.mesh,body:e,pattern:t.pattern,calmT:0,time:0},this.active=null,this.indicator&&(this.indicator.visible=!1),this.expectedTop=this.towerTop,this.expectedX=this.towerX,this.phase="dropping",!0}update(t){if(!this.world||this.paused)return;if(this.time+=t,this.world.step(1/120,t,4),this.running){if(this.phase==="idle")this.spawnTimer-=t,this.spawnTimer<=0&&this.spawnNext();else if(this.phase==="moving"&&this.active)this.stepActive(t);else if(this.phase==="dropping"&&this.falling&&this.stepFalling(t))return}this.syncMeshes();const e=1-Math.exp(-t*3.2);if(this.running){this.camX+=(this.towerX-this.camX)*e;const i=Math.max(1.9,this.towerTop-.95);this.camY+=(i-this.camY)*e}this.layout()}spawnNext(){if(!this.running||!this.patterns.length)return;const t=Fd(this.patterns),e=this.createTileMesh(t),i=this.towerTop+Ri.dropGap+rt.H/2,n=this.towerX,s=Math.random()<.5,o=n+(s?-1.3:Ri.range);e.position.set(o,i,0),this.scene.add(e),this.active={mesh:e,pattern:t,x:o,dir:s?1:-1,center:n,y:i},this.ensureIndicator(),this.indicator.position.set(o,this.towerTop+.012,0),this.phase="moving",this.checkT=0}stepActive(t){const e=this.active,i=Math.min(Ri.speedMax,Ri.speedBase+this.floor*Ri.speedPerFloor);e.x+=e.dir*i*t;const n=e.center-Ri.range,s=e.center+Ri.range;e.x>=s?(e.x=s,e.dir=-1):e.x<=n&&(e.x=n,e.dir=1),e.mesh.position.set(e.x,e.y,0),this.indicator&&this.indicator.position.set(e.x,this.towerTop+.012,0)}stepFalling(t){const e=this.falling;if(!e)return!1;e.time+=t;const i=e.body,n=i.position,s=i.quaternion,o=n.y-rt.H/2,a=1-2*(s.x*s.x+s.z*s.z),l=i.sleepState===ct.SLEEPING,c=i.velocity.lengthSquared()+i.angularVelocity.lengthSquared()*.25;l||c<.05?e.calmT+=t:e.calmT=0;const h=o<this.expectedTop-.75,d=l||e.calmT>.14,u=e.time>2.6;if(!d&&!h&&!u)return!1;const f=n.x-this.expectedX;return!h&&a>.82&&o>this.expectedTop-.24&&Math.abs(f)<=rt.W/2-.03?(this.accept(e,f),!1):(this.lastFail={reason:"fall",dx:+f.toFixed(3),bottom:+o.toFixed(3),expectedTop:+this.expectedTop.toFixed(3),upDot:+a.toFixed(3),fellOff:h,time:+e.time.toFixed(2),settled:d,placed:this.placed.map(v=>({x:+v.body.position.x.toFixed(2),y:+v.body.position.y.toFixed(2)}))},this.finishFail("fall"),!0)}accept(t,e){const i=t.body;i.velocity.set(0,0,0),i.angularVelocity.set(0,0,0),i.type=ct.STATIC,i.mass=0,i.updateMassProperties(),i.quaternion.set(0,0,0,1),i.aabbNeedsUpdate=!0;const n=i.position.y-rt.H/2,s=Math.abs(e)<=Ri.perfectEps;this.placed.push({mesh:t.mesh,body:i,pattern:t.pattern,y0:i.position.y}),this.floor++,s&&this.perfects++,this.towerTop=n+rt.H,this.towerX=i.position.x,this.falling=null,this.phase="idle",this.spawnTimer=Ri.settleGap,this.onPlace&&this.onPlace({floor:this.floor,perfect:s,dx:e,x:this.towerX,pattern:t.pattern});const o=this.findTopple();o&&this.collapse(o)}findTopple(){const t=this.placed.map(d=>d.body.position.x),e=t.length;if(!e)return null;const i=rt.W/2,n=.02,s=d=>{let u=0;for(let f=d;f<e;f++)u+=t[f];return u/(e-d)},o=(d,u,f)=>{const g=s(d);return g>f?{index:d,dir:1,com:+g.toFixed(3),lo:+u.toFixed(3),hi:+f.toFixed(3)}:g<u?{index:d,dir:-1,com:+g.toFixed(3),lo:+u.toFixed(3),hi:+f.toFixed(3)}:null},a=Ge.w/2,l=Math.max(t[0]-i,-a)+n,c=Math.min(t[0]+i,a)-n;if(l>=c)return{index:0,dir:t[0]>=0?1:-1,com:+s(0).toFixed(3),lo:+l.toFixed(3),hi:+c.toFixed(3)};const h=o(0,l,c);if(h)return h;for(let d=1;d<e;d++){const u=Math.max(t[d-1]-i,t[d]-i)+n,f=Math.min(t[d-1]+i,t[d]+i)-n;if(u>=f)return{index:d,dir:t[d]>=t[d-1]?1:-1,com:+s(d).toFixed(3),lo:+u.toFixed(3),hi:+f.toFixed(3)};const g=o(d,u,f);if(g)return g}return null}collapse(t){if(!this.running)return;const e=t.dir>=0?1:-1;for(let i=t.index;i<this.placed.length;i++){const n=this.placed[i].body;n.type=ct.DYNAMIC,n.mass=1,n.updateMassProperties(),n.wakeUp();const s=Math.max(0,n.position.y-Ge.h);n.angularVelocity.set(0,0,-e*(1.6+s*.65)),n.velocity.set(e*(.5+s*.22),0,0)}this.active&&(this.scene.remove(this.active.mesh),this.active=null),this.falling&&(this.debris.push(this.falling),this.falling=null),this.indicator&&(this.indicator.visible=!1),this.running=!1,this.phase="over",this.lastFail={reason:"topple",dir:e,index:t.index,com:t.com,lo:t.lo,hi:t.hi,floor:this.floor},this.onFail&&this.onFail({floor:this.floor,perfects:this.perfects,reason:"topple"})}finishFail(t){this.running&&((this.lastFail==null||this.lastFail.reason!==t)&&(this.lastFail={reason:t,placed:this.placed.map(e=>({x:+e.body.position.x.toFixed(2),y:+e.body.position.y.toFixed(2),y0:+e.y0.toFixed(2),up:+(1-2*(e.body.quaternion.x**2+e.body.quaternion.z**2)).toFixed(3)}))}),this.running=!1,this.phase="over",this.active&&(this.scene.remove(this.active.mesh),this.active=null),this.falling&&(this.debris.push(this.falling),this.falling=null),this.indicator&&(this.indicator.visible=!1),this.onFail&&this.onFail({floor:this.floor,perfects:this.perfects,reason:t}))}syncMeshes(){for(const e of this.placed){const i=e.body;e.mesh.position.set(i.position.x,i.position.y,i.position.z),e.mesh.quaternion.set(i.quaternion.x,i.quaternion.y,i.quaternion.z,i.quaternion.w)}const t=e=>{const i=e.body;e.mesh.position.set(i.position.x,i.position.y,i.position.z),e.mesh.quaternion.set(i.quaternion.x,i.quaternion.y,i.quaternion.z,i.quaternion.w)};this.falling&&t(this.falling);for(let e=this.debris.length-1;e>=0;e--){const i=this.debris[e];t(i),i.body.position.y<-4&&(this.scene.remove(i.mesh),this.debris.splice(e,1))}}}const Kb=.09,Zb=4,Jb=.12,Qb=.28,tM=1.06,eM=.2,mu=rt.W+.14,gu=rt.D+.14,qh=rt.H+.06;function Xh(r){return{width:(r.cols+2)*mu,depth:(r.rows+2)*gu}}class iM{constructor(t){this.view=t,this.scene=t.scene,this.tiles=[],this.atlas=null,this.material=null,this.geoms=new Map,this.hovered=null,this.selected=null,this.removing=[],this.paused=!1,this.cfg=null,this.grid=[],this.center={x:0,z:0},this.nextId=1,this.pathFx=[],this.hint=null,this.pathMat=new $s({color:16768890,toneMapped:!1,transparent:!0,opacity:1}),this.pathDotMat=new $s({color:16774084,toneMapped:!1,transparent:!0,opacity:1})}setAtlas(t){var e;this.material&&this.material!==t.material&&((e=this.material.map)==null||e.dispose(),this.material.dispose());for(const i of this.geoms.values())i.dispose();this.geoms.clear(),this.atlas=t,this.material=t.material}geometryFor(t){let e=this.geoms.get(t.id);if(!e){const i=this.atlas.cells;e=nr(rt.W,rt.H,rt.D,Kb,Zb,{top:i.get(t.id),bottom:i.get("__back"),side:i.get("__side")}),this.geoms.set(t.id,e)}return e}clear(){for(const t of this.tiles)this.scene.remove(t.mesh);for(const t of this.removing)this.scene.remove(t.tile.mesh);for(const t of this.pathFx)this.scene.remove(t.group),t.group.traverse(e=>{e.geometry&&e.geometry.dispose()});this.pathFx=[],this.tiles=[],this.removing=[],this.hovered=null,this.selected=null,this.hint=null,this.cfg=null,this.grid=[]}build(t,e,i){this.clear(),this.cfg=t;const n=t.cols,s=t.rows;this.center={x:(i.x0+i.x1)/2,z:(i.z0+i.z1)/2};const o=e&&e.length?e:[],a=Math.max(1,Math.min(t.kinds,o.length,t.pairs)),l=[];for(let d=0;d<t.pairs;d++){const u=d<a?o[d]:o[Math.floor(Math.random()*a)];l.push(u,u)}Ji(l),this.grid=Array.from({length:n+2},()=>Array(s+2).fill(null));let c=0;for(let d=0;d<n;d++)for(let u=0;u<s;u++){const f=l[c++],g=d+1,v=u+1,m=this.spotFor(g,v),p=new me(this.geometryFor(f),this.material);p.castShadow=!0,p.receiveShadow=!0,p.position.set(m.x,rt.H/2,m.z);const _={id:this.nextId++,pattern:f,mesh:p,px:g,py:v,x:m.x,z:m.z,baseY:rt.H/2};p.userData.tile=_,this.scene.add(p),this.tiles.push(_),this.grid[g][v]=_}let h=0;for(;!this.findAnyLink()&&h++<80;)this.shufflePatterns()}spotFor(t,e){const i=this.cfg;return{x:this.center.x+(t-(i.cols+1)/2)*mu,z:this.center.z+(e-(i.rows+1)/2)*gu}}relayout(t){this.center={x:(t.x0+t.x1)/2,z:(t.z0+t.z1)/2};for(const e of this.tiles){const i=this.spotFor(e.px,e.py);e.x=i.x,e.z=i.z,e.mesh.position.set(i.x,e.baseY,i.z)}}isEmpty(t,e){const i=this.cfg;return t<0||e<0||t>i.cols+1||e>i.rows+1?!1:this.grid[t][e]===null}segmentClear(t,e,i,n){if(t===i){const s=Math.min(e,n),o=Math.max(e,n);for(let a=s+1;a<o;a++)if(!this.isEmpty(t,a))return!1;return!0}if(e===n){const s=Math.min(t,i),o=Math.max(t,i);for(let a=s+1;a<o;a++)if(!this.isEmpty(a,e))return!1;return!0}return!1}straight(t,e){return t.x!==e.x&&t.y!==e.y?!1:this.segmentClear(t.x,t.y,e.x,e.y)}oneTurn(t,e){const i={x:t.x,y:e.y};if(this.isEmpty(i.x,i.y)&&this.segmentClear(t.x,t.y,i.x,i.y)&&this.segmentClear(i.x,i.y,e.x,e.y))return[t,i,e];const n={x:e.x,y:t.y};return this.isEmpty(n.x,n.y)&&this.segmentClear(t.x,t.y,n.x,n.y)&&this.segmentClear(n.x,n.y,e.x,e.y)?[t,n,e]:null}findPath(t,e){if(!t||!e||t===e||t.pattern.id!==e.pattern.id)return null;const i={x:t.px,y:t.py},n={x:e.px,y:e.py};if(this.straight(i,n))return[i,n];const s=this.oneTurn(i,n);if(s)return s;for(const[o,a]of[[1,0],[-1,0],[0,1],[0,-1]]){let l=i.x+o,c=i.y+a;for(;this.isEmpty(l,c);){const h={x:l,y:c};if(this.straight(h,n))return[i,h,n];const d=this.oneTurn(h,n);if(d)return[i,h,...d.slice(1)];l+=o,c+=a}}return null}findAnyLink(){const t=new Map;for(const e of this.tiles){const i=t.get(e.pattern.id)||[];i.push(e),t.set(e.pattern.id,i)}for(const e of t.values())for(let i=0;i<e.length;i++)for(let n=i+1;n<e.length;n++){const s=this.findPath(e[i],e[n]);if(s)return{a:e[i],b:e[n],path:s}}return null}shufflePatterns(){if(this.tiles.length<2)return;const t=Ji(this.tiles.map(e=>e.pattern));this.tiles.forEach((e,i)=>{e.pattern=t[i],e.mesh.geometry=this.geometryFor(e.pattern)})}shuffleRemaining(){for(let t=0;t<200;t++)if(this.shufflePatterns(),this.findAnyLink())return!0;return!!this.findAnyLink()}pick(t,e){const i=this.view.pick(t,e,this.tiles.map(n=>n.mesh));return i?i.userData.tile:null}setHovered(t){this.hovered=t}setSelected(t){this.selected=t,t&&this.hint&&(this.hint=null)}removePair(t,e){for(const i of[t,e]){const n=this.tiles.indexOf(i);n>=0&&this.tiles.splice(n,1),this.grid[i.px][i.py]=null,this.hovered===i&&(this.hovered=null),this.selected===i&&(this.selected=null),this.hint&&(this.hint.a===i||this.hint.b===i)&&(this.hint=null),this.removing.push({tile:i,t:0,dur:.24,y:i.baseY})}}showHint(t){this.hint={a:t.a,b:t.b,until:performance.now()+1600}}drawPath(t){const e=t.map(n=>{const s=this.spotFor(n.x,n.y);return new H(s.x,qh,s.z)}),i=new Os;for(let n=0;n<e.length-1;n++){const s=e[n],o=e[n+1],a=o.x-s.x,l=o.z-s.z,c=Math.hypot(a,l);if(c<1e-4)continue;const h=new Rn(c+.08,.04,.09),d=new me(h,this.pathMat);d.position.set((s.x+o.x)/2,qh,(s.z+o.z)/2),d.rotation.y=-Math.atan2(l,a),i.add(d)}for(const n of e){const s=new me(new bl(.095,10,8),this.pathDotMat);s.position.copy(n),i.add(s)}this.scene.add(i),this.pathFx.push({group:i,t:0,dur:.42})}update(t,e=performance.now()){const i=Math.min(1,t*16),n=this.hint&&e<this.hint.until;for(const o of this.tiles){let a=0,l=1;this.selected===o?(a=Qb,l=tM):this.hovered===o&&(a=Jb),n&&(this.hint.a===o||this.hint.b===o)&&(a=Math.max(a,eM)),o.mesh.position.y+=(o.baseY+a-o.mesh.position.y)*i,o.mesh.scale.x+=(l-o.mesh.scale.x)*i,o.mesh.scale.z+=(l-o.mesh.scale.z)*i}this.hint&&e>=this.hint.until&&(this.hint=null);for(let o=this.removing.length-1;o>=0;o--){const a=this.removing[o];a.t+=t;const l=Math.min(1,a.t/a.dur);a.tile.mesh.scale.setScalar(Math.max(.001,1-l)),a.tile.mesh.position.y=a.y+l*.3,l>=1&&(this.scene.remove(a.tile.mesh),this.removing.splice(o,1))}let s=1;for(const o of this.pathFx){o.t+=t;const a=Math.min(1,o.t/o.dur),l=a>.5?Math.max(0,1-(a-.5)/.5):1;s=Math.min(s,l)}this.pathMat.opacity=s,this.pathDotMat.opacity=s;for(let o=this.pathFx.length-1;o>=0;o--){const a=this.pathFx[o];a.t>=a.dur&&(this.scene.remove(a.group),a.group.traverse(l=>{l.geometry&&l.geometry.dispose()}),this.pathFx.splice(o,1))}}}const vu="ddp.settings.v2",nM="ddp.settings.v1",Jr=[{id:"green",name:"绿呢",emoji:"🟩",desc:"清爽绿呢牌桌，经典赌场氛围",sfxDesc:"清脆明亮",bgm:"竹风小调",swatch:"radial-gradient(circle at 32% 28%, #7bd0ad, #3f9879 55%, #1e5a46)",themeColor:"#2f6d53"},{id:"wood",name:"木纹",emoji:"🪵",desc:"温润木纹桌面，慢节奏古风韵味",sfxDesc:"温润木质",bgm:"木韵古筝",swatch:"repeating-linear-gradient(92deg, rgba(0,0,0,.08) 0 2px, transparent 2px 14px), linear-gradient(135deg, #c18b55, #8a5a33 55%, #5a351d)",themeColor:"#5a351d"},{id:"night",name:"深色夜场",emoji:"🌃",desc:"深蓝夜场，霓虹灯下的静谧牌局",sfxDesc:"低沉空灵",bgm:"夜场霓虹",swatch:"radial-gradient(circle at 30% 25%, #5566a8, #232c52 55%, #0c1022)",themeColor:"#0c1022"}],Hs=Object.fromEntries(Jr.map(r=>[r.id,r])),Us={theme:"green",bgmEnabled:!1,bgmVolume:.5,sfxVolume:.85,vibrate:!0},$h=(r,t)=>{const e=Number(r);return Number.isFinite(e)?Math.max(0,Math.min(1,e)):t};function Qr(r){const t=r&&typeof r=="object"?r:{};return{theme:Hs[t.theme]?t.theme:Us.theme,bgmEnabled:t.bgmEnabled===void 0?Us.bgmEnabled:!!t.bgmEnabled,bgmVolume:$h(t.bgmVolume,Us.bgmVolume),sfxVolume:$h(t.sfxVolume,Us.sfxVolume),vibrate:t.vibrate===void 0?Us.vibrate:!!t.vibrate}}function sM(){try{const r=localStorage.getItem(vu);if(r)return Qr(JSON.parse(r));const t=localStorage.getItem(nM);if(t){const e=Qr(JSON.parse(t));return e.bgmEnabled=!1,_u(e),e}}catch{}return Qr({})}function _u(r){try{localStorage.setItem(vu,JSON.stringify(Qr(r)))}catch{}}const xu="ddp.stats.v1",yu=[{id:"match",name:"三消模式",modes:[{key:"easy",label:"简单"},{key:"medium",label:"中等"},{key:"hard",label:"困难"},{key:"custom",label:"自定义"},{key:"endless",label:"无尽模式",endless:!0,scoreOnly:!0}]},{id:"tetris",name:"俄罗斯方块",modes:[{key:"tetris",label:"标准",scoreOnly:!0}]},{id:"game2048",name:"2048",modes:[{key:"game2048",label:"标准",scoreOnly:!0}]},{id:"stack",name:"叠叠高",modes:[{key:"stack",label:"标准",scoreOnly:!0}]},{id:"classic",name:"经典模式",modes:[{key:"classic-easy",label:"简单"},{key:"classic-medium",label:"中等"},{key:"classic-hard",label:"困难"},{key:"classic-easy-timed",label:"简单 · 倒计时",optional:!0},{key:"classic-medium-timed",label:"中等 · 倒计时",optional:!0},{key:"classic-hard-timed",label:"困难 · 倒计时",optional:!0}]},{id:"memory",name:"翻牌玩法",modes:[{key:"memory-easy",label:"简单"},{key:"memory-medium",label:"中等"},{key:"memory-hard",label:"困难"},{key:"memory-easy-timed",label:"简单 · 倒计时",optional:!0},{key:"memory-medium-timed",label:"中等 · 倒计时",optional:!0},{key:"memory-hard-timed",label:"困难 · 倒计时",optional:!0}]},{id:"lian",name:"连连看",modes:[{key:"lian-easy",label:"简单"},{key:"lian-medium",label:"中等"},{key:"lian-hard",label:"困难"}]}],Pl=yu.flatMap(r=>r.modes.map(t=>t.key)),Ll=()=>({played:0,wins:0,bestTime:null,bestScore:0,matches:0,eliminated:0,coins:0,time:0,tools:0}),Il=r=>Number.isFinite(Number(r))?Math.max(0,Number(r)):0,si=r=>Math.round(Il(r));function rM(r){const t=r&&typeof r=="object"?r:{},e=t.bestTime==null||!Number.isFinite(Number(t.bestTime))||Number(t.bestTime)<=0?null:Number(t.bestTime);return{played:si(t.played),wins:si(t.wins),bestTime:e,bestScore:si(t.bestScore),matches:si(t.matches),eliminated:si(t.eliminated),coins:si(t.coins),time:Il(t.time),tools:si(t.tools)}}function oM(){let r={};try{r=JSON.parse(localStorage.getItem(xu)||"{}")}catch{r={}}const t=r&&typeof r=="object"&&r.modes&&typeof r.modes=="object"?r.modes:{},e={};for(const i of Pl)e[i]=rM(t[i]);return{modes:e}}function Dl(r){try{localStorage.setItem(xu,JSON.stringify(r))}catch{}}function aM(){const r={modes:{}};for(const t of Pl)r.modes[t]=Ll();return Dl(r),r}function lM(r,t){r.modes[t]||(r.modes[t]=Ll()),r.modes[t].played++,Dl(r)}function Yh(r,t,{win:e=!1,elapsed:i=0,score:n=0,matches:s=0,eliminated:o=0,coins:a=0,tools:l=0,bestTimeEligible:c=!0}={}){r.modes[t]||(r.modes[t]=Ll());const h=r.modes[t];e&&h.wins++,e&&c&&i>0&&(h.bestTime==null||i<h.bestTime)&&(h.bestTime=i),n>h.bestScore&&(h.bestScore=n),h.matches+=si(s),h.eliminated+=si(o),h.coins+=si(a),h.time+=Il(i),h.tools+=si(l),Dl(r)}function cM(r){const t={played:0,wins:0,matches:0,eliminated:0,coins:0,time:0,tools:0,bestScore:0};for(const e of Pl){const i=r.modes[e];i&&(t.played+=i.played,t.wins+=i.wins,t.matches+=i.matches,t.eliminated+=i.eliminated,t.coins+=i.coins,t.time+=i.time,t.tools+=i.tools,i.bestScore>t.bestScore&&(t.bestScore=i.bestScore))}return t}const hM="ddp-bgm",dM=1,ho="tracks";function Nl(){return new Promise((r,t)=>{if(typeof indexedDB>"u"){t(new Error("当前环境不支持 IndexedDB"));return}const e=indexedDB.open(hM,dM);e.onupgradeneeded=()=>{const i=e.result;i.objectStoreNames.contains(ho)||i.createObjectStore(ho,{keyPath:"id"})},e.onsuccess=()=>r(e.result),e.onerror=()=>t(e.error||new Error("打开本地音乐库失败"))})}function Ul(r,t,e){return new Promise((i,n)=>{const s=r.transaction(ho,t),o=s.objectStore(ho);let a;try{a=e(o)}catch(l){n(l);return}s.oncomplete=()=>i(a),s.onerror=()=>n(s.error||new Error("本地音乐库操作失败")),s.onabort=()=>n(s.error||new Error("本地音乐库操作取消"))})}async function uM(){const r=await Nl();try{return(await Ul(r,"readonly",e=>{const i=[],n=e.openCursor();return n.onsuccess=()=>{const s=n.result;s&&(i.push(s.value),s.continue())},i})).sort((e,i)=>(e.addedAt||0)-(i.addedAt||0))}finally{r.close()}}async function fM(r){const t=await Nl(),e=[];try{const i=Array.from(r||[]);for(let n=0;n<i.length;n++){const s=i[n],o=await s.arrayBuffer(),a={id:`${Date.now()}-${n}-${Math.random().toString(36).slice(2,8)}`,name:s.name||`bgm-${n+1}.mp3`,size:s.size||o.byteLength,type:s.type||"audio/mpeg",addedAt:Date.now()+n,buffer:o};await Ul(t,"readwrite",l=>l.put(a)),e.push(a)}return e}finally{t.close()}}async function pM(r){const t=await Nl();try{await Ul(t,"readwrite",e=>e.delete(r))}finally{t.close()}}const Fs="ddp.best.v1",jh=["tetris","game2048","stack","lian"];let mM=1;const gM=r=>{const t=Number(r)||0;return t>=1048576?`${(t/1048576).toFixed(1)} MB`:`${Math.max(1,Math.round(t/1024))} KB`};class vM{constructor(t,e,i){var n;this.view=t,this.audio=e,this.boardArea=i,this.matchBoard=new ub(t),this.classicBoard=new _b(t),this.memoryBoard=new Tb(t),this.lianBoard=new iM(t),this.pickups=new Rb(t),this.board=this.matchBoard,this.state="menu",this.mode="match",this.locked=!0,this.busy=!1,this.slot=[],this.coins=0,this.free={},this.activeTool=null,this.cfg=null,this.diffKey=null,this.patterns=[],this.region=null,this.total=0,this.elapsed=0,this.toolsUsed=0,this.coinsEarned=0,this.score=0,this.matches=0,this.g2048MaxTile=0,this.game2048Settings=Gb(),this.g2048PickerLevel=null,this.g2048SettingsTab="play",this.combo=0,this.comboLeft=0,this.stackPerfect=0,this.stackBest=0,this.comboPop=null,this.timeLeft=0,this.endlessWave=1,this.endlessTarget=0,this.endlessPool=[],this.endlessHidden=.3,this.wavePickupsPending=!1,this.challenge=d_(),this.challengeActive=!1,this.challengeBoost=0,this.selected=null,this.memoryOpen=[],this.memoryBusy=!1,this.setupMode=null,this.inMore=!1,this.tetrisCleared=0,this.tetrisSettings=Db(),this.tetrisSettingsTab="play",this.capturingKey=null,this.resolveTimer=0,this.toastTimer=0,this.pendingStartToast=!1,this.pointer=null,this.pointerDirty=!1,this.down=null,this.lastHud=0,this.customColor=ah[0],this.session=0,this.shufflePending=!1,this.desktop=rn(),this.back=Ur(),this.best=Tn(Fs,{}),this.bestEndless=Number(Tn(th,{best:0}).best)||0,this.custom=e_(),this.prefs=sM(),this.stats=oM(),this.statsSession=null,this.pendingStats=null,this.bgmTracks=[],this.settingsTab="faces",this.resetStatsArm=!1,this.resetStatsTimer=0,this.dom={app:k("#app"),canvas:k("#scene"),level:k("#hud-level"),timer:k("#hud-timer"),timerPill:(n=k("#hud-timer"))==null?void 0:n.closest(".pill"),scorePill:k("#hud-score"),score:k("#score-count"),coins:k("#coin-count"),remain:k("#remain-count"),kinds:k("#kind-count"),total:k("#total-count"),progress:k("#progress-fill"),slotbar:k("#slotbar"),slots:Se("#slotbar .slot"),tools:Se("#toolbar .tool"),toolbar:k("#toolbar"),banner:k("#banner"),bannerText:k("#banner-text"),infoLine:k("#board-info .info-line"),toast:k("#toast"),menu:k("#menu"),homeScreen:k("#home-screen"),setupScreen:k("#setup-screen"),moreScreen:k("#more-screen"),setupEmoji:k("#setup-emoji"),setupTitle:k("#setup-title"),setupDesc:k("#setup-desc"),setupExtra:k("#setup-extra"),setupOptions:k("#setup-options"),settings:k("#modal-settings"),statsModal:k("#modal-stats"),statsSummary:k("#stats-summary"),statsGroups:k("#stats-groups"),pause:k("#modal-pause"),result:k("#modal-result"),customModal:k("#modal-custom"),tetrisSettingsModal:k("#modal-tetris-settings"),tetrisSettingsBody:k("#tetris-settings-body"),game2048SettingsModal:k("#modal-game2048-settings"),game2048SettingsBody:k("#game2048-settings-body"),chipGrid:k("#chip-grid"),poolInfo:k("#pool-info"),customLabel:k("#custom-label"),customColors:k("#custom-colors"),backGrid:k("#back-grid")},this.tetris=new Hb({boardEl:k("#tetris-board"),wrapEl:k("#tetris-board-wrap"),nextEl:k("#tetris-next-preview"),scoreEl:k("#tetris-score"),kindEl:k("#tetris-kinds"),onClear:s=>this.onTetrisClear(s),onGameOver:s=>this.tetrisOver(s),onPatternsChange:s=>this.onTetrisPatternsChange(s)}),this.game2048=new qb({boardEl:k("#g2048-board"),wrapEl:k("#g2048-board-wrap"),cellsEl:k("#g2048-cells"),tilesEl:k("#g2048-tiles"),scoreEl:k("#g2048-score"),bestEl:k("#g2048-best"),canInput:()=>this.mode==="game2048"&&this.state==="playing",onMove:s=>this.on2048Move(s),onWin:s=>this.on2048Win(s),onGameOver:s=>this.game2048Over(s),onUpdate:()=>this.syncG2048Undo()}),this.stack=new jb(t,{onPlace:s=>this.onStackPlace(s),onFail:s=>this.onStackOver(s)}),t.safeRectFn=()=>{if(this.state==="menu")return{left:24,top:24,right:window.innerWidth-24,bottom:window.innerHeight-24};const s=this.boardArea.getBoundingClientRect();return{left:s.left,top:s.top,right:s.right,bottom:s.bottom}},this.matchBoard.onSettled=()=>this.onSettled(),this.dom.app.classList.add("in-menu"),this.bindUI(),this.renderColorSwatches(),this.applyPrefs(),this.applyTheme(this.prefs.theme,!1),this.applyVersion(),this.updateSoundBtn(),this.initBgmTracks(),this.updateOrientationHint()}applyVersion(){Se(".app-version").forEach(t=>t.textContent=`v${Zv}`)}applyPrefs(){this.audio.setSfxVolume(this.prefs.sfxVolume),this.audio.setTheme(this.prefs.theme),this.audio.bgm.setEnabled(this.prefs.bgmEnabled),this.audio.bgm.setVolume(this.prefs.bgmVolume)}savePrefs(){_u(this.prefs)}applyTheme(t,e=!0){const i=Hs[t]?t:"green";e&&(this.prefs.theme=i,this.savePrefs()),this.dom.app.classList.remove("theme-green","theme-wood","theme-night"),this.dom.app.classList.add(`theme-${i}`),this.view.setTheme(i),this.audio.setTheme(i);const n=document.querySelector('meta[name="theme-color"]');n&&(n.content=Hs[i].themeColor),this.renderThemeCards(),this.updateBgmStatus()}async initBgmTracks(){this.audio.bgm.onChange=()=>{this.updateBgmStatus(),this.syncBgmRows()},this.updateBgmStatus();try{const t=await uM();this.bgmTracks=t.map(e=>this.trackFromRecord(e)),this.audio.bgm.setTracks(this.bgmTracks)}catch{this.bgmTracks=[]}this.renderBgmList(),this.updateBgmStatus()}trackFromRecord(t){var i;const e=new Blob([t.buffer],{type:t.type||"audio/mpeg"});return{id:t.id,name:t.name,size:t.size||((i=t.buffer)==null?void 0:i.byteLength)||0,addedAt:t.addedAt||0,url:URL.createObjectURL(e)}}isTrackPlaying(t){const e=this.audio.bgm;return e.mode==="tracks"&&!!e.currentTrack&&e.currentTrack.id===t.id&&e.enabled}updateBgmStatus(){const t=k("#bgm-now");if(!t)return;const e=this.audio.bgm;let i;if(!e.enabled)i="🔇 背景音乐已关闭";else if(e.tracks.length){const n=e.currentTrack,s=e.index%e.tracks.length;i=`🎵 自定义 BGM：${n?n.name:""}（${s+1}/${e.tracks.length}，列表循环）`}else{const n=Hs[this.prefs.theme]||Jr[0];i=`🎵 当前播放主题内置 BGM：《${n.bgm}》· ${n.name}`}t.textContent=i,this.syncBgmRows()}syncBgmRows(){Se("#bgm-list .bgm-track").forEach(t=>{const e=this.bgmTracks.find(i=>i.id===t.dataset.id);e&&t.classList.toggle("playing",this.isTrackPlaying(e))})}init(){this.refreshMenu()}statsKey(){const t=this.diffKey||"easy";return this.challengeActive?`${t}-timed`:t}beginStats(){if(!this.diffKey)return;const t=this.statsKey();this.statsSession={key:t},this.pendingStats=null,lM(this.stats,t),this.isStatsOpen()&&this.renderStats()}finishStats(t){var s;if(!this.statsSession||!this.diffKey)return;const e=this.statsSession,i=this.mode==="classic"||this.mode==="memory"||this.mode==="lian",n={win:!!t,elapsed:this.elapsed,score:this.score,matches:this.matches,eliminated:this.mode==="tetris"?this.tetrisCleared:this.mode==="game2048"||this.mode==="stack"?0:this.matches*(i?2:3),coins:this.coinsEarned,tools:this.toolsUsed,bestTimeEligible:this.diffKey!=="custom"&&this.mode!=="endless"&&this.mode!=="tetris"&&this.mode!=="game2048"&&this.mode!=="stack"};if(!t&&this.mode==="match"&&this.board.tiles.length>0&&this.slot.length>0){this.pendingStats=n;return}if(!t&&this.mode==="game2048"&&((s=this.game2048)!=null&&s.canUndo())){this.pendingStats=n;return}Yh(this.stats,e.key,n),this.statsSession=null,this.pendingStats=null,this.isStatsOpen()&&this.renderStats()}flushPendingStats(){this.pendingStats&&this.statsSession&&(Yh(this.stats,this.statsSession.key,this.pendingStats),this.statsSession=null,this.pendingStats=null)}isStatsOpen(){return!!this.dom.statsModal&&!this.dom.statsModal.classList.contains("hidden")}openStats(){this.audio.ensure(),this.flushPendingStats(),this.resetStatsArm=!1;const t=k("#btn-reset-stats");t&&(t.textContent="清空统计"),this.renderStats(),this.dom.statsModal.classList.remove("hidden")}closeStats(){this.dom.statsModal.classList.add("hidden")}renderStats(){if(!this.dom.statsSummary||!this.dom.statsGroups)return;const t=this.stats,e=cM(t);this.dom.statsSummary.innerHTML=`
      <div class="stat-card"><span>总局数</span><b>${e.played}</b></div>
      <div class="stat-card"><span>通关次数</span><b>${e.wins}</b></div>
      <div class="stat-card"><span>累计消除</span><b>${e.eliminated}</b></div>
      <div class="stat-card"><span>获得金币</span><b>${e.coins}</b></div>
      <div class="stat-card"><span>累计用时</span><b>${pe(e.time)}</b></div>
      <div class="stat-card"><span>使用道具</span><b>${e.tools}</b></div>`;let i="";for(const n of yu){const s=n.modes.filter(a=>{var l;return!a.optional||(((l=t.modes[a.key])==null?void 0:l.played)||0)>0});let o="";for(const a of s){const l=t.modes[a.key]||{},c=a.scoreOnly?l.bestScore?`最高分 ${l.bestScore}`:"—":l.bestTime!=null?`最快 ${pe(l.bestTime)}`:"—",h=a.scoreOnly?"—":String(l.wins||0);o+=`
          <tr>
            <td>${a.label}</td>
            <td>${l.played||0}</td>
            <td>${h}</td>
            <td>${c}</td>
            <td>${l.eliminated||0}</td>
            <td>${l.coins||0}</td>
          </tr>`}i+=`
        <div class="stats-group">
          <h3 class="section-title">${n.name}</h3>
          <div class="stats-table-wrap">
            <table class="stats-table">
              <thead><tr><th>模式</th><th>场次</th><th>通关</th><th>最佳成绩</th><th>消除张数</th><th>金币</th></tr></thead>
              <tbody>${o}</tbody>
            </table>
          </div>
        </div>`}this.dom.statsGroups.innerHTML=i}resetStatsConfirm(){const t=k("#btn-reset-stats");if(!this.resetStatsArm){this.resetStatsArm=!0,t&&(t.textContent="再次点击确认清空"),clearTimeout(this.resetStatsTimer),this.resetStatsTimer=setTimeout(()=>{this.resetStatsArm=!1,t&&(t.textContent="清空统计")},2600);return}this.resetStatsArm=!1,clearTimeout(this.resetStatsTimer),t&&(t.textContent="清空统计"),this.stats=aM(),this.statsSession=null,this.pendingStats=null,this.renderStats(),this.toast("统计数据已清空")}start(t){var l,c,h;const e=Ji(Re());if(e.length===0){this.toast("请先在设置中启用至少一种牌面图案");return}let i,n;if(t.startsWith("classic-")?(i="classic",n=Jc(t)):t.startsWith("memory-")?(i="memory",n=eh(t)):t==="tetris"?(i="tetris",n={key:"tetris",name:"俄罗斯方块",emoji:"🧱"}):t==="game2048"?(i="game2048",n={key:"game2048",name:"2048",emoji:"🔢"}):t==="stack"?(i="stack",n={key:"stack",name:"叠叠高",emoji:"🏠"}):t.startsWith("lian-")?(i="lian",n=ih(t)):t==="endless"?(i="endless",n=Qc()):(i="match",n=t==="custom"?nl(this.custom,e.length):jo(t)),!n||i==="match"&&!n.kinds)return;if(this.audio.ensure(),i!=="tetris"&&this.tetris.stop(),i!=="game2048"&&this.game2048.stop(),i!=="stack"&&this.stack.stop(),this.session++,this.shufflePending=!1,this.setupMode=null,this.inMore=!1,this.capturingKey=null,this.cfg=n,this.diffKey=t,this.mode=i,this.clearSlotDom(),this.slot=[],this.cancelTool(),clearTimeout(this.resolveTimer),this.coins=n.coins??0,this.free={...n.free||{}},this.toolsUsed=0,this.coinsEarned=0,this.elapsed=0,this.lastHud=0,this.score=0,this.matches=0,this.tetrisCleared=0,this.g2048MaxTile=0,this.stackPerfect=0,this.combo=0,this.comboLeft=0,this.hideCombo(),this.challengeActive=(i==="classic"||i==="memory")&&!!((l=this.challenge[i])!=null&&l.enabled),this.challengeBoost=0,this.timeLeft=i==="endless"?n.timeLimit:this.challengeActive?this.challenge[i].seconds:0,this.flushPendingStats(),this.beginStats(),this.endlessWave=1,this.endlessTarget=0,this.selected=null,this.memoryOpen=[],this.memoryBusy=!1,this.pendingStartToast=!1,this.wavePickupsPending=!1,this.endlessPool=[],this.pickups.clear(),this.matchBoard.clear(),this.classicBoard.clear(),this.memoryBoard.clear(),this.lianBoard.clear(),this.back=Ur(),this.startAspect=window.innerWidth/window.innerHeight,this.desktop=rn(),this.dom.menu.classList.add("hidden"),this.dom.pause.classList.add("hidden"),this.dom.result.classList.add("hidden"),this.dom.customModal.classList.add("hidden"),this.dom.tetrisSettingsModal.classList.add("hidden"),this.dom.game2048SettingsModal.classList.add("hidden"),this.dom.settings.classList.add("hidden"),this.dom.statsModal.classList.add("hidden"),this.dom.app.classList.remove("in-menu"),this.dom.app.classList.toggle("mode-classic",i==="classic"),this.dom.app.classList.toggle("mode-memory",i==="memory"),this.dom.app.classList.toggle("mode-endless",i==="endless"),this.dom.app.classList.toggle("mode-tetris",i==="tetris"),this.dom.app.classList.toggle("mode-game2048",i==="game2048"),this.dom.app.classList.toggle("mode-stack",i==="stack"),this.dom.app.classList.toggle("mode-lian",i==="lian"),this.view.setTowerLook(i==="stack"),this.state="playing",i==="tetris"){this.board=this.matchBoard,this.patterns=Ns(this.tetrisSettings,Re()),this.total=0,this.busy=!1,this.locked=!1;const d=!!this.tetrisSettings.grow,u=Math.max(1,Math.min(this.patterns.length,this.tetrisSettings.startKinds||1));this.tetris.start({patterns:this.patterns,grow:d,startKinds:u,growStep:this.tetrisSettings.growStep}),this.updateTetrisKeyHints(),requestAnimationFrame(()=>{this.mode==="tetris"&&this.tetris&&this.tetris.layout()});return}if(i==="game2048"){this.board=this.matchBoard,this.patterns=Wh(this.game2048Settings,Re()),this.total=0,this.busy=!1,this.locked=!1,this.game2048.start({patterns:this.patterns,best:((c=this.stats.modes.game2048)==null?void 0:c.bestScore)||0,undoCount:this.game2048Settings.undoCount}),requestAnimationFrame(()=>{this.mode==="game2048"&&this.game2048&&this.game2048.layout()});return}if(i==="stack"){this.board=this.matchBoard,this.patterns=e.slice(0,sl),this.total=0,this.busy=!1,this.locked=!1,this.stackBest=((h=this.stats.modes.stack)==null?void 0:h.bestScore)||0,this.stack.start({patterns:this.patterns,atlas:jn(this.patterns,this.back),best:this.stackBest}),this.updateStackHud(),requestAnimationFrame(()=>{this.mode==="stack"&&this.stack&&this.stack.layout()});return}if(i==="classic"){this.board=this.classicBoard,this.classicBoard.paused=!1;const d=Math.floor(n.total/2),u=Math.max(1,Math.min(n.kinds,d,e.length)),f=e.slice(0,u);this.patterns=f,this.total=n.total,this.classicBoard.setAtlas(jn(f,this.back)),this.region=this.view.computeLayoutRegion(n.cols*rt.W,n.rows*rt.D,n.layers*rt.H),this.classicBoard.build(n,f,this.region),this.busy=!1,this.locked=!1,this.dom.level.textContent=n.name,this.updateHud(),this.updateInfo(),this.updateTools(),this.updateTimerText(),this.toast("点击没被压住的牌放入候选区，两张相同即消除");return}if(i==="memory"){this.board=this.memoryBoard,this.memoryBoard.paused=!1;const d=n.total,u=n.pairs,f=Math.max(1,Math.min(u,e.length)),g=e.slice(0,f);this.patterns=g,this.total=d,this.memoryBoard.setAtlas(jn(g,this.back));const v=Oh(n);this.region=this.view.computeLayoutRegion(v.width,v.depth,n.layers.length*rt.H),this.memoryBoard.build(n,g,this.region),this.busy=!1,this.locked=!1,this.dom.level.textContent=n.name,this.updateHud(),this.updateInfo(),this.updateTools(),this.updateTimerText(),this.toast("翻开两张相同的牌即可消除，被上层压住的牌不能翻");return}if(i==="lian"){this.board=this.lianBoard,this.lianBoard.paused=!1;const d=Math.max(1,Math.min(n.kinds,n.pairs,e.length)),u=e.slice(0,d);this.patterns=u,this.total=n.total,this.lianBoard.setAtlas(jn(u,this.back));const f=Xh(n);this.region=this.view.computeLayoutRegion(f.width,f.depth,rt.H*1.6),this.lianBoard.build(n,u,this.region),this.busy=!1,this.locked=!1,this.dom.level.textContent=n.name,this.updateHud(),this.updateInfo(),this.updateTools(),this.updateTimerText(),this.toast("点两张相同图案的牌，最多两个转折连线即可消除",2e3);return}if(this.board=this.matchBoard,this.matchBoard.paused=!1,i==="endless"){this.endlessPool=e.slice(0,sl),this.matchBoard.setAtlas(jn(this.endlessPool,this.back)),this.endlessWave=1,this.endlessTarget=this.endlessWaveSize(1);const d=this.prepareEndlessWave();this.region=this.endlessRegion(),this.matchBoard.setRegion(this.region);const u=this.buildEndlessWave(this.endlessTarget,d);this.total=u.length,this.busy=!0,this.locked=!0,this.pendingStartToast=!0,this.wavePickupsPending=!0,this.dom.level.textContent="无尽 · 第1波",this.updateHud(),this.updateInfo(),this.updateTools(),this.updateTimerText(),this.matchBoard.spawnBatches(u,this.region);return}const s=Math.min(n.kinds,e.length),o=e.slice(0,s);this.patterns=o,this.matchBoard.setAtlas(jn(o,this.back)),this.total=s*n.perKind,this.region=this.view.computeRegion(this.total*rt.W*rt.D/n.density,n.stackH),this.matchBoard.setRegion(this.region);const a=[];for(const d of o)for(let u=0;u<n.perKind;u++)a.push({pattern:d,faceDown:Math.random()<n.hidden});Ji(a),this.busy=!0,this.locked=!0,this.pendingStartToast=!0,this.dom.level.textContent=t==="custom"?n.name:`三消 · ${n.name}`,this.updateHud(),this.updateInfo(),this.updateTools(),this.updateTimerText(),this.matchBoard.spawnBatches(a,this.region),t==="custom"&&s<(n.requestedKinds??s)?this.toast(`可用图案只有 ${s} 种，已按 ${s} 种调整`):s<n.kinds&&this.toast(`可用图案只有 ${s} 种，本局使用 ${s} 种`)}endlessWaveSize(t){const e=this.cfg,i=Math.max(0,t-1),n=e.wave+i*(e.waveGrowth??0)+i*i*(e.waveAccel??0),s=e.waveMax??e.wave;return Math.min(s,Math.round(n/3)*3)}endlessStackH(){const t=this.cfg,e=t.waveMax??t.wave,i=t.stackHMax??t.stackH;if(e<=t.wave)return t.stackH;const n=Math.min(1,Math.max(0,(this.endlessTarget-t.wave)/(e-t.wave)));return t.stackH+(i-t.stackH)*n}endlessAreaScale(t){const e=this.cfg,i=e.waveAreaBoost??.06,n=e.waveAreaBoostMax??.6;return 1+Math.min(n,Math.max(0,t-1)*i)}endlessRegion(){const t=this.cfg,i=(this.endlessTarget+Kc+2)*rt.W*rt.D/t.density*this.endlessAreaScale(this.endlessWave);return this.view.computeRegion(i,this.endlessStackH())}endlessWaveHidden(t){const e=this.cfg,i=e.hidden??.3,n=Math.min(.18,Math.max(0,t-1)*.015),s=e.hiddenMin??.15,o=e.hiddenMax??.55;return Math.max(s,Math.min(o,i+n+Ve(-.08,.08)))}endlessWaveKinds(t){const e=this.cfg,i=this.endlessPool.length?this.endlessPool:Re();if(!i.length)return 0;const n=e.kinds??12,s=Math.min(4,Math.floor(Math.max(0,t-1)/2)),o=Math.floor(Ve(-3,4)),a=e.kindsMin??5,l=e.kindsMax??18,c=Math.max(a,Math.min(l,n+s+o));return Math.min(c,i.length)}prepareEndlessWave(){this.endlessHidden=this.endlessWaveHidden(this.endlessWave);const t=this.endlessPool.length?this.endlessPool:Re(),e=this.endlessWaveKinds(this.endlessWave),i=Ji([...t]).slice(0,e);return this.patterns=i,i}buildEndlessWave(t=this.cfg.wave,e=this.patterns){const i=this.endlessHidden??this.cfg.hidden,n=[],s=new Map;for(const a of this.slot)s.set(a.pattern,(s.get(a.pattern)||0)+1);for(const[a,l]of s)for(let c=l;c<3;c++)n.push({pattern:a,faceDown:Math.random()<i});const o=e&&e.length?e:this.patterns.length?this.patterns:Re();for(;n.length+3<=t;){const a=Fd(o);for(let l=0;l<3;l++)n.push({pattern:a,faceDown:Math.random()<i})}return Ji(n),n}refillWave(){this.endlessWave++,this.endlessTarget=this.endlessWaveSize(this.endlessWave);const t=this.prepareEndlessWave(),e=this.buildEndlessWave(this.endlessTarget,t);this.total=e.length,this.busy=!0,this.locked=!0,this.pendingStartToast=!1,this.cancelTool(),this.matchBoard.setHovered(null),this.pickups.clear(),this.region=this.endlessRegion(),this.matchBoard.setRegion(this.region),this.matchBoard.spawnBatches(e,this.region),this.wavePickupsPending=!0,this.dom.level.textContent=`无尽 · 第${this.endlessWave}波`,this.updateInfo(),this.toast(`第 ${this.endlessWave} 波来了 · ${e.length} 张 · 盖牌 ${Math.round((this.endlessHidden??.3)*100)}%`)}onSettled(){!this.busy||this.shufflePending||(this.busy=!1,this.locked=!1,this.updateInfo(),this.state==="playing"&&this.mode==="endless"&&this.wavePickupsPending&&(this.wavePickupsPending=!1,this.pickups.spawn(this.region,this.matchBoard.tiles,this.endlessWave)),this.state==="playing"&&this.pendingStartToast&&(this.pendingStartToast=!1,this.toast("全部落定，点击牌面开始")))}pause(){this.state==="playing"&&(this.state="paused",this.board.paused=!0,this.stack&&(this.stack.paused=!0),this.cancelTool(),this.dom.pause.classList.remove("hidden"))}resume(){this.state==="paused"&&(this.state="playing",this.board.paused=!1,this.stack&&(this.stack.paused=!1),this.dom.pause.classList.add("hidden"))}restart(){this.start(this.diffKey||"easy")}tetrisInput(t){if(this.mode!=="tetris"||this.state!=="playing")return;const i={left:"moveLeft",right:"moveRight",down:"softDrop",up:"hardDrop",rotate:"rotate"}[t];if(!i)return;this.tetris[i]()!==!1&&this.vibrate(6)}onTetrisClear(t){this.audio.play("match"),this.vibrate(22),t.chain>1&&this.toast(`连消 ×${t.chain}！+${t.points} 分`,900)}tetrisOver(t){this.mode!=="tetris"||this.state!=="playing"||(this.state="over",this.locked=!0,this.cancelTool(),this.score=t.score,this.matches=t.groups,this.tetrisCleared=t.cleared,this.audio.play("fail"),this.vibrate([50,40,80]),this.finishStats(!1),this.showResult(!1,`方块堆到顶了！本局得分 ${this.score}`,"🧱 游戏结束"))}game2048Input(t){this.mode!=="game2048"||this.state!=="playing"||this.game2048.move(t)}on2048Move(t){t&&(t.points>0?(this.audio.play("impact"),t.maxMerged>=256&&this.audio.play("coin"),this.vibrate(t.merges>1?[12,22,12]:14)):this.vibrate(3))}on2048Win(){this.audio.play("coin"),this.vibrate(30),this.toast("🎉 合成 2048！可以继续挑战更高分",1800)}game2048Over(t){var i;if(this.mode!=="game2048"||this.state!=="playing")return;this.state="over",this.locked=!0,this.cancelTool(),this.score=t.score,this.matches=t.merges||0,this.g2048MaxTile=t.maxTile||0,this.audio.play("fail"),this.vibrate([50,40,80]),this.finishStats(!1);const e=Math.max(((i=this.stats.modes.game2048)==null?void 0:i.bestScore)||0,this.score);this.game2048.setBest(e),this.showResult(!1,`棋盘已满，无法继续合成了！本局得分 ${this.score}`,"😢 无法合成")}game2048Undo(){this.mode!=="game2048"||!this.game2048||this.state!=="playing"&&this.state!=="over"||this.game2048.undo()&&(this.state==="over"&&(this.pendingStats=null,this.state="playing",this.locked=!1,this.dom.result.classList.add("hidden")),this.audio.play("tool"),this.vibrate(10),this.syncG2048Undo())}syncG2048Undo(){const t=this.game2048;if(!t)return;const e=k("#g2048-undo");e&&(e.classList.toggle("hidden",!(t.undoLimit>0)),e.disabled=!t.canUndo(),e.innerHTML=`↩ 撤销 <b>${t.undoLeft}</b>`,e.title=`撤销上一步（剩余 ${t.undoLeft} 次，Z）`);const i=k("#btn-g2048-undo");if(i){const n=this.mode==="game2048"&&this.state==="over"&&t.undoLimit>0&&t.undoLeft>0&&t.history.length>0;i.classList.toggle("hidden",!n),i.disabled=!t.canUndo(),i.textContent=`↩ 撤销上一步（剩 ${t.undoLeft} 次）`}}renderG2048Setup(t){var i;const e=((i=this.stats.modes.game2048)==null?void 0:i.bestScore)||0;t.className="setup-options",t.innerHTML=`
      <div class="setup-panel g2048-setup">
        <ul class="setup-rules">
          <li>🎮 滑动屏幕或按 <b>← ↑ ↓ → / WASD</b>，所有牌一起移动；相同数值的两张牌相撞后合成为翻倍的新牌</li>
          <li>↩️ 走错一步可以撤销，回到上一步移动前的棋盘；每局可撤销次数在「⚙ 游戏设置 → 游戏玩法」里调整（默认 ${Ks} 次）</li>
          <li>✨ 每次有效移动后会随机出现一张新牌（2 或 4）；棋盘填满且相邻没有相同数值时游戏结束</li>
          <li>🏆 合成到 <b>2048</b> 会提示达成，可继续挑战更高分；历史最高分：<b>${e>0?e:"尚无"}</b></li>
        </ul>
        <div id="g2048-setup-summary" class="g2048-setup-summary"></div>
        <div class="g2048-setup-actions">
          <button id="btn-g2048-settings" class="btn" type="button">⚙ 游戏设置</button>
          <button class="btn primary setup-start" data-start-g2048 type="button">▶ 开始游戏</button>
        </div>
      </div>`,k("#btn-g2048-settings",t).onclick=()=>this.openG2048Settings(),t.querySelector("[data-start-g2048]").onclick=()=>this.start("game2048"),this.syncG2048Setup()}syncG2048Setup(){const t=k("#g2048-setup-summary");if(!t)return;const e=Re(),i=e.length<tn?`当前启用 ${e.length} 种牌面，不足 ${tn} 个等级时会循环使用`:`当前启用 ${e.length} 种牌面`,n=this.game2048Settings.undoCount;t.textContent=`当前设置：每局可撤销 ${n>0?`${n} 次`:"0 次（已关闭）"} · ${tn} 个等级（2 ~ 4096）各自对应牌面图案 · ${i}`}openG2048Settings(){this.g2048PickerLevel=null,this.g2048SettingsTab="play",this.renderG2048SettingsModal(),this.dom.game2048SettingsModal.classList.remove("hidden");const t=this.dom.game2048SettingsModal.querySelector(".panel");t&&(t.scrollTop=0),this.syncG2048Setup()}closeG2048Settings(t=!1){this.g2048PickerLevel=null,this.dom.game2048SettingsModal.classList.add("hidden"),this.syncG2048Setup(),t&&(this.audio.play("pick"),this.toast("2048 设置已保存",1400))}commitG2048Settings(t){this.game2048Settings=Rl({...this.game2048Settings,...t}),Vb(this.game2048Settings),this.syncG2048Setup()}switchG2048SettingsTab(t){if(t!=="play"&&t!=="levels")return;this.g2048SettingsTab=t;const e=this.dom.game2048SettingsBody;if(!e)return;Se(".g2048-tabs .settings-tab",e).forEach(n=>n.classList.toggle("on",n.dataset.gtab===t)),Se("[data-gpane]",e).forEach(n=>n.classList.toggle("hidden",n.dataset.gpane!==t));const i=this.dom.game2048SettingsModal.querySelector(".panel");i&&(i.scrollTop=0)}g2048CurrentPatterns(){return Wh(this.game2048Settings,Re())}renderG2048SettingsModal(){const t=this.dom.game2048SettingsBody;if(!t)return;const e=Re(),i=this.g2048CurrentPatterns(),n=this.g2048PickerLevel,s=n!=null&&n>=0&&n<tn,o=this.game2048Settings.undoCount;if(s){const a=lo[n],l=i[n];t.innerHTML=`
        <div class="g2048-picker-head">
          <button id="btn-g2048-picker-back" class="btn small" type="button">← 返回等级列表</button>
          <span>为 <b>${a}</b> 选择牌面图案</span>
        </div>
        <div id="g2048-picker-grid" class="chip-grid g2048-picker-grid"></div>
        <p class="g2048-settings-tip">点击任意牌面即可设置为「${a}」的图案，并自动返回等级列表；当前图案带金色描边。</p>
        <div class="tetris-modal-foot">
          <button id="btn-g2048-reset" class="btn" type="button">恢复默认图案</button>
          <button id="btn-g2048-save" class="btn primary" type="button">保存设置</button>
        </div>`;const c=k("#g2048-picker-grid",t);e.length||(c.innerHTML='<p class="tetris-pool-empty">当前没有启用的牌面，请先在「⚙ 设置 → 牌面」中启用至少一种。</p>');for(const h of e){const d=document.createElement("button");d.type="button",d.className="chip"+(l&&h.id===l.id?" picked":""),d.dataset.pid=h.id,d.title=h.label,d.style.backgroundImage=`url(${yn(h)})`,d.onclick=()=>{const u=this.g2048CurrentPatterns().map(f=>f.id);u[n]=h.id,this.commitG2048Settings({patterns:u}),this.g2048PickerLevel=null,this.renderG2048SettingsModal()},c.appendChild(d)}k("#btn-g2048-picker-back",t).onclick=()=>{this.g2048PickerLevel=null,this.renderG2048SettingsModal()}}else{const a=this.g2048SettingsTab==="levels"?"levels":"play";t.innerHTML=`
        <div class="settings-tabs tetris-tabs g2048-tabs">
          <button class="settings-tab${a==="play"?" on":""}" data-gtab="play" type="button">🎮 游戏玩法</button>
          <button class="settings-tab${a==="levels"?" on":""}" data-gtab="levels" type="button">🀄 等级图案</button>
        </div>

        <div class="tetris-tab-pane${a==="play"?"":" hidden"}" data-gpane="play">
          <section class="tetris-opt">
            <div class="tetris-opt-head">
              <h3>↩️ 撤销上一步</h3>
              <span id="g2048-undo-note" class="tetris-opt-note">每局可撤销 ${o} 次</span>
            </div>
            <div class="tetris-grow-grid">
              <label class="tetris-grow-field">
                <span>每局撤销次数</span>
                <input id="g2048-undo-count" type="number" min="0" max="${co}" step="1" inputmode="numeric" value="${o}" />
                <em>次</em>
              </label>
            </div>
            <p class="tetris-opt-tip">设为 0 即关闭撤销。游戏中点右上角「↩ 撤销」或按 <b>Z</b>（Ctrl+Z 也可以）可回到上一步移动前的棋盘与分数，上一步随机出现的新牌也会一并去掉；每撤销一次消耗 1 次机会，不会返还。没有撤销次数时游戏结束即结算。</p>
          </section>
        </div>

        <div class="tetris-tab-pane${a==="levels"?"":" hidden"}" data-gpane="levels">
          <p class="g2048-settings-tip">点击任意等级卡片可以更换该等级对应的牌面图案；相同等级（数值）的牌才会相合并，建议不同等级使用不同图案。${e.length<tn?` 当前只启用了 ${e.length} 种牌面，未单独设置的等级会循环使用。`:""}</p>
          <div id="g2048-level-grid" class="g2048-level-grid"></div>
        </div>

        <div class="tetris-modal-foot">
          <button id="btn-g2048-reset" class="btn" type="button">恢复默认设置</button>
          <button id="btn-g2048-save" class="btn primary" type="button">保存设置</button>
        </div>`,Se(".g2048-tabs .settings-tab",t).forEach(h=>{h.onclick=()=>this.switchG2048SettingsTab(h.dataset.gtab)});const l=k("#g2048-undo-count",t);l.onchange=()=>{const h=Number(l.value),d=Number.isFinite(h)&&l.value!==""?Math.max(0,Math.min(co,Math.round(h))):this.game2048Settings.undoCount;this.commitG2048Settings({undoCount:d}),l.value=String(this.game2048Settings.undoCount);const u=k("#g2048-undo-note",t);u&&(u.textContent=`每局可撤销 ${this.game2048Settings.undoCount} 次`)};const c=k("#g2048-level-grid",t);lo.forEach((h,d)=>{const u=i[d],f=document.createElement("button");f.type="button",f.className="g2048-level-card",f.dataset.level=String(d),f.innerHTML=`
          <span class="g2048-level-value">${h}</span>
          <span class="g2048-level-chip" style="background-image:url(${u?yn(u):""})"></span>
          <span class="g2048-level-edit">更换 ›</span>`,f.onclick=()=>{this.g2048PickerLevel=d,this.renderG2048SettingsModal()},c.appendChild(f)})}k("#btn-g2048-reset",t).onclick=()=>{this.g2048PickerLevel=null,this.commitG2048Settings(s?{patterns:null}:{patterns:null,undoCount:pu.undoCount}),this.renderG2048SettingsModal(),this.toast(s?"已恢复 2048 默认图案":"已恢复 2048 默认设置",1400)},k("#btn-g2048-save",t).onclick=()=>this.closeG2048Settings(!0)}syncG2048SettingsIfOpen(){this.dom.game2048SettingsModal&&!this.dom.game2048SettingsModal.classList.contains("hidden")&&this.renderG2048SettingsModal()}renderStackSetup(t){var i;const e=((i=this.stats.modes.stack)==null?void 0:i.bestScore)||0;t.className="setup-options",t.innerHTML=`
      <div class="setup-panel">
        <ul class="setup-rules">
          <li>🏠 牌会在塔顶上方<b>左右来回移动</b>，点击屏幕（或按 <b>空格 / ↓ / 回车</b>）让它落下</li>
          <li>🧱 稳稳定在上一层上就多一层楼；偏移太多会从边缘滑下去，房子就塌了</li>
          <li>✨ 与下一层对齐得越准越稳，几乎完全对齐会提示「完美对齐」；楼越高，牌移动得越快</li>
          <li>🏆 比较搭建层数 · 历史最高：<b>${e>0?`${e} 层`:"尚无"}</b></li>
        </ul>
        <button class="btn primary setup-start" data-start-stack type="button">▶ 开始搭房子</button>
      </div>`,t.querySelector("[data-start-stack]").onclick=()=>this.start("stack")}updateStackHud(){const t=k("#stack-score"),e=k("#stack-best");t&&(t.textContent=String(this.score||0)),e&&(e.textContent=String(Math.max(this.stackBest||0,this.score||0)))}stackDrop(){this.mode!=="stack"||this.state!=="playing"||this.stack.drop()&&this.vibrate(10)}onStackPlace(t){this.mode!=="stack"||this.state!=="playing"||(this.score=t.floor,this.matches=t.floor,t.perfect&&this.stackPerfect++,this.audio.play(t.perfect?"coin":"impact"),this.vibrate(t.perfect?[12,22,12]:16),t.perfect&&this.showStackPerfect(),this.updateStackHud())}showStackPerfect(){const t=this.stack.placed,e=t[t.length-1];if(!e)return;const i=this.view.screenPositionOf(e.mesh),n=qt("div","stack-perfect-pop","✨ 完美对齐");n.style.left=`${i.x}px`,n.style.top=`${i.y-58}px`,this.dom.app.appendChild(n),setTimeout(()=>n.remove(),950)}onStackOver(t){if(this.mode!=="stack"||this.state!=="playing")return;this.state="over",this.locked=!0,this.cancelTool(),this.score=t.floor||0,this.matches=t.floor||0,this.stackPerfect=t.perfects||0;const e=t.reason==="topple";this.audio.play("fail"),e?(this.vibrate([60,50,90]),this.dom.canvas.classList.remove("stack-shake"),this.dom.canvas.offsetWidth,this.dom.canvas.classList.add("stack-shake"),clearTimeout(this.stackShakeTimer),this.stackShakeTimer=setTimeout(()=>this.dom.canvas.classList.remove("stack-shake"),520)):this.vibrate([50,40,80]),this.finishStats(!1),this.updateStackHud();const i=e?`重心歪了，房子倒啦！共搭了 ${this.score} 层`:`这张牌没稳住，从边缘滑下去了！共搭了 ${this.score} 层`,n=this.session;clearTimeout(this.stackResultTimer),this.stackResultTimer=setTimeout(()=>{n!==this.session||this.mode!=="stack"||this.showResult(!1,i,"🏠 房子塌了")},e?1100:650)}onResizeSettled(){const t=window.innerWidth/window.innerHeight,e=rn();if(!(!(this.startAspect&&Math.abs(t/this.startAspect-1)>.3)&&e===this.desktop)&&(this.startAspect=t,this.desktop=e,!(this.state!=="playing"||this.busy))){if(this.mode==="stack"){this.stack.layout();return}if(this.mode==="tetris"){this.tetris.layout();return}if(this.mode==="game2048"){this.game2048.layout();return}if(this.mode==="classic"){this.region=this.view.computeLayoutRegion(this.cfg.cols*rt.W,this.cfg.rows*rt.D,this.cfg.layers*rt.H),this.classicBoard.relayout(this.region);return}if(this.mode==="memory"){const n=Oh(this.cfg);this.region=this.view.computeLayoutRegion(n.width,n.depth,this.cfg.layers.length*rt.H),this.memoryBoard.relayout(this.region);return}if(this.mode==="lian"){const n=Xh(this.cfg);this.region=this.view.computeLayoutRegion(n.width,n.depth,rt.H*1.6),this.lianBoard.relayout(this.region);return}this.board.tiles.length>0&&this.redrop()}}redrop(){const t=this.board.tiles.map(e=>({pattern:e.pattern,faceDown:this.board.isFaceDown(e)}));this.cancelTool(),this.busy=!0,this.locked=!0,this.mode==="endless"?(this.region=this.endlessRegion(),this.pickups.clear(),this.wavePickupsPending=!0):this.region=this.view.computeRegion(this.total*rt.W*rt.D/this.cfg.density,this.cfg.stackH),this.board.clear(),this.board.setRegion(this.region),this.board.spawnBatches(t,this.region,{batches:1}),this.toast("窗口尺寸变化，重新落牌")}toMenu(){this.flushPendingStats(),this.tetris&&this.tetris.stop(),this.game2048&&this.game2048.stop(),this.stack&&this.stack.stop(),this.view.setTowerLook(!1),this.hideCombo(),this.session++,this.shufflePending=!1,this.state="menu",this.mode="match",this.locked=!0,this.busy=!1,this.matchBoard.paused=!1,this.classicBoard.paused=!1,this.memoryBoard.paused=!1,this.lianBoard.paused=!1,this.cancelTool(),this.clearSlotDom(),this.slot=[],this.selected=null,this.memoryOpen=[],this.memoryBusy=!1,this.pickups.clear(),this.wavePickupsPending=!1,this.matchBoard.clear(),this.classicBoard.clear(),this.memoryBoard.clear(),this.lianBoard.clear(),this.board=this.matchBoard,this.dom.app.classList.remove("mode-classic","mode-endless","mode-memory","mode-tetris","mode-game2048","mode-stack","mode-lian"),this.dom.app.classList.add("in-menu"),this.dom.pause.classList.add("hidden"),this.dom.result.classList.add("hidden"),this.dom.customModal.classList.add("hidden"),this.dom.tetrisSettingsModal.classList.add("hidden"),this.dom.game2048SettingsModal.classList.add("hidden"),this.dom.settings.classList.add("hidden"),this.dom.statsModal.classList.add("hidden"),this.statsSession=null,this.pendingStats=null,this.backHome(),this.dom.menu.classList.remove("hidden"),this.refreshMenu()}update(t,e){if(this.mode==="stack"){this.state==="playing"&&(this.elapsed+=t),(this.state==="playing"||this.state==="over")&&this.stack.update(t);return}if(this.mode==="tetris"){this.state==="playing"&&(this.elapsed+=t,this.tetris.update(t));return}if(this.mode==="game2048"){this.state==="playing"&&(this.elapsed+=t);return}this.state==="playing"&&this.comboLeft>0&&(this.comboLeft-=t,this.comboLeft<=0&&(this.comboLeft=0,this.combo=0,this.hideCombo())),this.board.update(t,e),this.pickups.update(t,e);const i=this.state==="playing"&&!this.locked&&!this.busy;if(i&&this.pointerDirty&&this.pointer){this.pointerDirty=!1;const n=this.mode==="endless"?this.pickups.pick(this.pointer.x,this.pointer.y):null;if(this.pickups.setHovered(n),n)this.board.setHovered(null),this.dom.canvas.classList.add("hover");else{const s=this.board.pick(this.pointer.x,this.pointer.y);let o=s;this.mode==="classic"?o=s&&this.classicBoard.isFree(s):this.mode==="memory"&&(o=s&&s.faceDown&&s.state==="down"&&!this.memoryBusy&&this.memoryBoard.isFree(s)),this.board.setHovered(o?s:null),this.dom.canvas.classList.toggle("hover",!!o)}}else i||(this.board.hovered&&this.board.setHovered(null),this.pickups.hovered&&this.pickups.setHovered(null),this.dom.canvas.classList.remove("hover"));if(this.state==="playing"){if(this.elapsed+=t,this.mode==="endless"){if(this.timeLeft-=t,this.timeLeft<=0){this.timeLeft=0,this.updateTimerText(),this.endlessOver();return}}else if(this.challengeActive&&(this.challengeBoost>0?(this.challengeBoost=Math.max(0,this.challengeBoost-t),this.timeLeft-=t*c_):this.timeLeft-=t,this.timeLeft<=0)){this.timeLeft=0,this.updateTimerText(),this.challengeOver();return}e-this.lastHud>300&&(this.lastHud=e,this.updateTimerText(),this.busy&&this.updateInfo())}}onTap(t,e){if(this.state!=="playing"||this.locked||this.busy)return;if(this.mode==="stack"){this.stackDrop();return}if(this.mode==="endless"){const n=this.pickups.pick(t,e);if(n){this.collectPickup(n);return}}if(this.mode==="classic"){this.onClassicTap(t,e);return}if(this.mode==="memory"){this.onMemoryTap(t,e);return}if(this.mode==="lian"){this.onLianTap(t,e);return}const i=this.board.pick(t,e);if(!i){this.activeTool&&this.cancelTool();return}if(this.activeTool==="eliminate"){this.doEliminate(i);return}this.pick(i)}collectPickup(t){if(this.state!=="playing"||!t)return;const e=this.view.screenPositionOf(t.sprite);this.pickups.remove(t),this.vibrate(15),t.kind==="coin"?(this.addCoins(t.value,e),this.toast(`拾取金币 +${t.value}`)):(this.free[t.key]=(this.free[t.key]||0)+1,this.audio.play("tool"),this.updateTools(),this.toast(`拾取道具：${Qn[t.key].name} +1`))}onClassicTap(t,e){if(this.state!=="playing"||this.locked||this.busy)return;const i=this.classicBoard.pick(t,e);i&&this.takeClassicTile(i)}takeClassicTile(t){if(this.state!=="playing"||this.locked||this.busy)return!1;const e=this.classicBoard;if(!e.isFree(t))return this.audio.play("error"),this.challengeActive?this.challengeMistake("点错了！倒计时加快"):(this.vibrate(30),this.toast("这张牌被上层的牌压住了")),!1;const i=this.view.screenPositionOf(t.mesh),n=this.view.projectedTileWidth(t.mesh);return e.removeTile(t),this.addSlotEntry(t.pattern,i,n,!1),this.audio.play("pick"),this.vibrate(8),this.resolveClassicPairs(),this.updateInfo(),e.tiles.length===0&&this.slot.length===0?(this.classicWin(),!0):(this.slot.length>=n_&&this.classicOver(),!0)}findClassicPair(){const t=new Map;for(const e of this.slot){const i=t.get(e.pattern.id);if(i)return[i,e];t.set(e.pattern.id,e)}return null}resolveClassicPairs(){let t,e=!1;for(;t=this.findClassicPair();){e=!0;const i=this.registerCombo();for(const n of t)this.popEntry(n);this.matches++,this.audio.play("match",{combo:i})}return e&&(this.vibrate(22),this.updateInfo()),e}classicOver(){this.state==="playing"&&(this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("fail"),this.vibrate([50,40,80]),this.finishStats(!1),this.showResult(!1,"候选区放满了，没能凑出两张相同图案","😢 候选区满了"))}classicWin(){if(this.state!=="playing")return;this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("win"),this.vibrate([20,40,20,40,60]),this.finishStats(!0);const t=this.best[this.diffKey];(t==null||this.elapsed<t)&&(this.best[this.diffKey]=this.elapsed,yi(Fs,this.best)),this.showResult(!0,`用时 ${pe(this.elapsed)}`,"🎉 全部消除！")}onMemoryTap(t,e){if(this.state!=="playing"||this.locked||this.busy||this.memoryBusy)return;const i=this.memoryBoard.pick(t,e);!i||!i.faceDown||i.state!=="down"||this.flipMemoryTile(i)}flipMemoryTile(t){if(this.state!=="playing"||this.locked||this.busy||this.memoryBusy||!t||!t.faceDown||t.state!=="down")return;const e=this.memoryBoard;if(!e.isFree(t)){this.audio.play("error"),this.challengeActive?this.challengeMistake("点错了！倒计时加快"):(this.vibrate(30),this.toast("这张牌被上层的牌压住了"));return}const i=this.session;if(t.state="up",e.flipTile(t,!0,performance.now()),this.audio.play("flip"),this.vibrate(8),this.memoryOpen.push(t),this.memoryOpen.length<2)return;const[n,s]=this.memoryOpen;this.memoryOpen=[],n.pattern.id===s.pattern.id?(this.memoryBusy=!0,setTimeout(()=>{if(i!==this.session)return;e.removePair(n,s),this.matches++,this.memoryBusy=!1,this.memoryEnsureSolvable();const o=this.registerCombo();this.audio.play("match",{combo:o}),this.vibrate(22),this.updateInfo(),e.tiles.length===0&&this.memoryWin()},360)):(this.memoryBusy=!0,this.challengeActive?this.challengeMistake("翻错了！倒计时加快"):this.vibrate(20),setTimeout(()=>{i===this.session&&(n.state="down",s.state="down",e.flipTile(n,!1,performance.now()),e.flipTile(s,!1,performance.now()),this.audio.play("flip"))},640),setTimeout(()=>{i===this.session&&(this.memoryBusy=!1)},960))}memoryWin(){if(this.state!=="playing")return;this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("win"),this.vibrate([20,40,20,40,60]),this.finishStats(!0);const t=this.best[this.diffKey];(t==null||this.elapsed<t)&&(this.best[this.diffKey]=this.elapsed,yi(Fs,this.best)),this.showResult(!0,`用时 ${pe(this.elapsed)}`,"🎉 全部配对成功！")}memoryEnsureSolvable(){const t=this.memoryBoard;if(t.tiles.length<2)return;const e=()=>{const i=t.tiles.filter(n=>n.faceDown&&n.state==="down"&&t.isFree(n));for(let n=0;n<i.length;n++)for(let s=n+1;s<i.length;s++)if(i[n].pattern.id===i[s].pattern.id)return[i[n],i[s]];return null};if(!e())for(let i=0;i<200;i++){const n=Ji(t.tiles.map(s=>s.pattern));if(t.tiles.forEach((s,o)=>{s.pattern=n[o],s.mesh.geometry=t.geometryFor(s.pattern)}),e())return}}onLianTap(t,e){if(this.state!=="playing"||this.locked||this.busy)return;const i=this.lianBoard,n=i.pick(t,e);if(!n){i.selected&&i.setSelected(null);return}const s=i.selected;if(s===n){i.setSelected(null),this.audio.play("pick");return}if(!s){i.setSelected(n),this.audio.play("pick"),this.vibrate(6);return}if(s.pattern.id!==n.pattern.id){i.setSelected(n),this.audio.play("pick"),this.vibrate(6);return}const o=i.findPath(s,n);if(!o){this.audio.play("error"),this.vibrate(24),this.toast("这两张牌连不上（最多两个转折）",1100),i.setSelected(n);return}i.setSelected(null),i.removePair(s,n),i.drawPath(o),this.matches++;const a=this.registerCombo();if(this.audio.play("match",{combo:a}),this.vibrate(18),this.updateInfo(),i.tiles.length===0){this.lianWin();return}i.findAnyLink()||(i.shuffleRemaining(),this.toast("没有可连的牌了，自动重排",1400))}lianHint(){if(this.mode!=="lian"||this.state!=="playing"||this.locked||this.busy)return;const t=this.lianBoard.findAnyLink();if(!t){this.lianBoard.shuffleRemaining();const e=this.lianBoard.findAnyLink();e&&(this.lianBoard.showHint(e),this.audio.play("tool"),this.toast("自动重排后找到可连的牌啦",1200));return}this.lianBoard.setSelected(null),this.lianBoard.showHint(t),this.audio.play("tool")}lianWin(){if(this.state!=="playing")return;this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("win"),this.vibrate([20,40,20,40,60]),this.finishStats(!0);const t=this.best[this.diffKey];(t==null||this.elapsed<t)&&(this.best[this.diffKey]=this.elapsed,yi(Fs,this.best)),this.showResult(!0,`用时 ${pe(this.elapsed)}`,"🎉 全部消除！")}slotPoints(){const t=this.dom.slotbar.getBoundingClientRect();return this.dom.slots.map(e=>{const i=e.getBoundingClientRect(),n=i.width-10;return{x:i.left-t.left+i.width/2,y:i.top-t.top+i.height/2,w:n,h:n/.75}})}makeTileEl(t,e,i=!1){const n=qt("div","slot-tile"+(i?" ghost":"")),s=qt("div","zoom"),o=qt("div","flip"+(e?" down":"")),a=qt("div","face front");a.style.backgroundImage=`url(${yn(t)})`;const l=qt("div","face back");return l.style.backgroundImage=`url(${fh(this.back||Ur())})`,o.append(a,l),s.append(o),n.append(s),n}setTileTransform(t,e,i,n,s){t.style.width=`${n}px`,t.style.height=`${s}px`,t.style.transform=`translate(${e}px, ${i}px)`}launchTile(t,e,i,n,s,o={x:0,y:0}){const a=e.x-o.x-n.w/2,l=e.y-o.y-n.h/2;this.setTileTransform(t,a,l,n.w,n.h),t.firstChild.style.transform=`scale(${Math.max(.5,i/n.w)})`,t.classList.add("no-anim"),t.getBoundingClientRect(),t.classList.remove("no-anim"),this.setTileTransform(t,n.x-o.x-n.w/2,n.y-o.y-n.h/2,n.w,n.h),t.firstChild.style.transform="scale(1)",s&&t.querySelector(".flip").classList.remove("down")}layoutSlot(){const t=this.slotPoints();this.slot.forEach((e,i)=>{const n=t[Math.min(i,t.length-1)];this.setTileTransform(e.el,n.x-n.w/2,n.y-n.h/2,n.w,n.h),e.el.style.zIndex=10+i})}clearSlotDom(){this.dom.slotbar.querySelectorAll(".slot-tile").forEach(t=>t.remove())}pick(t){const e=this.board.isFaceDown(t),i=this.view.screenPositionOf(t.mesh),n=this.view.projectedTileWidth(t.mesh);if(this.audio.play("pick"),this.vibrate(8),this.board.removeTile(t),this.resolveTriplesNow(),this.addSlotEntry(t.pattern,i,n,e),this.updateInfo(),this.findTriple()){this.scheduleResolve();return}if(this.slot.length>=Kc){this.locked=!0;const s=this.session;setTimeout(()=>{s===this.session&&this.gameOver("full")},450);return}this.afterChange()}addSlotEntry(t,e,i,n){const s={uid:mM++,pattern:t,el:null};let o=this.slot.length;for(let c=this.slot.length-1;c>=0;c--)if(this.slot[c].pattern.id===t.id){o=c+1;break}this.slot.splice(o,0,s);const a=this.slotPoints(),l=a[Math.min(o,a.length-1)];return s.el=this.makeTileEl(t,n),s.el.addEventListener("click",()=>this.onSlotClick(s)),this.dom.slotbar.appendChild(s.el),this.launchTile(s.el,e,i,l,n,this.slotbarOrigin()),this.layoutSlot(),s}slotbarOrigin(){const t=this.dom.slotbar.getBoundingClientRect();return{x:t.left,y:t.top}}slotCenter(){const t=this.dom.slotbar.getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}}onSlotClick(t){this.state==="playing"&&!this.locked&&!this.busy&&this.activeTool==="magnet"&&this.doMagnet(t)}findTriple(){const t=new Map;for(const e of this.slot){const i=t.get(e.pattern.id)||[];if(i.push(e),i.length===3)return i;t.set(e.pattern.id,i)}return null}scheduleResolve(){clearTimeout(this.resolveTimer),this.resolveTimer=setTimeout(()=>this.resolveTriplesNow(),380)}resolveTriplesNow(){clearTimeout(this.resolveTimer);let t,e=!1;for(;t=this.findTriple();)e=!0,this.popTriple(t);e&&this.afterChange()}popTriple(t){const e=t[1].el.getBoundingClientRect();for(const s of t)this.popEntry(s);const i=this.registerCombo(),n=this.comboBonus(i);this.audio.play("match",{combo:i}),this.vibrate(i>=3?[16,18,22]:22),this.addCoins(3+n,{x:e.left+e.width/2,y:e.top+e.height/2}),this.recordMatch(i)}popEntry(t,e=0){const i=this.slot.indexOf(t);i>=0&&this.slot.splice(i,1);const n=t.el,s=()=>{n.classList.add("pop"),setTimeout(()=>n.remove(),480)};e>0?setTimeout(s,e):s(),this.layoutSlot()}afterChange(){if(this.updateInfo(),this.mode==="endless"&&this.state==="playing"){this.board.tiles.length===0&&this.refillWave();return}if(this.board.tiles.length===0&&this.slot.length===0){this.win();return}this.board.tiles.length===0&&!this.findTriple()&&this.gameOver("stuck")}recordMatch(t=1){var e,i;this.matches++,this.score+=(((e=this.cfg)==null?void 0:e.scorePerMatch)??3)+this.comboBonus(t),this.mode==="endless"&&(this.timeLeft+=((i=this.cfg)==null?void 0:i.bonusTime)??3,this.updateTimerText(!0)),this.updateHud()}updateTimerText(t=!1){const e=this.mode==="endless"||this.challengeActive,i=e?Math.max(0,Math.ceil(this.timeLeft)):this.elapsed;this.dom.timer.textContent=pe(i);const n=this.dom.timerPill;n&&(n.classList.toggle("low",e&&this.timeLeft<=30),n.classList.toggle("boosting",this.mode!=="endless"&&this.challengeActive&&this.challengeBoost>0),t&&(n.classList.remove("bump"),n.offsetWidth,n.classList.add("bump")))}challengeMistake(t){!this.challengeActive||this.mode==="endless"||(this.challengeBoost=Math.min(h_,this.challengeBoost+l_),this.vibrate(35),this.updateTimerText(),this.toast(t,1200))}challengeOver(){if(this.state!=="playing")return;this.session++,this.memoryBusy=!1,this.memoryOpen=[],this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("fail"),this.vibrate([50,40,80]),this.finishStats(!1);const t=this.mode==="classic"?"倒计时结束，牌阵还没清空":"倒计时结束，还有牌没配对完成";this.showResult(!1,t,"⏰ 时间到！")}registerCombo(){return this.combo=this.comboLeft>0?this.combo+1:1,this.comboLeft=Jv,this.combo>=2&&this.showCombo(this.combo),this.combo}comboBonus(t){return Math.min(Qv,Math.max(0,t-1))}showCombo(t){this.comboPop||(this.comboPop=qt("div","combo-pop"),this.dom.app.appendChild(this.comboPop));const e=this.comboBonus(t),i=this.mode==="endless"?`得分 +${e}`:this.mode==="match"?`金币 +${e}`:"",n=t>=8?"tier-3":t>=4?"tier-2":"tier-1";this.comboPop.className=`combo-pop ${n}`,this.comboPop.innerHTML=`<span class="combo-fire">🔥</span><b>连击 ×${t}</b>${i?`<em>${i}</em>`:""}`,this.comboPop.classList.remove("show"),this.comboPop.offsetWidth,this.comboPop.classList.add("show")}hideCombo(){this.comboPop&&this.comboPop.classList.remove("show")}addCoins(t,e){this.coins+=t,this.coinsEarned+=t,this.audio.play("coin"),e&&this.burstCoins(e,t),this.updateHud(),this.updateTools()}burstCoins(t,e){for(let i=0;i<Math.min(6,e*2);i++){const n=qt("i","coin-p");n.style.left=`${t.x}px`,n.style.top=`${t.y}px`,n.style.setProperty("--dx",`${Ve(-50,50)}px`),n.style.setProperty("--dy",`${Ve(-90,-40)}px`),n.style.animationDelay=`${i*30}ms`,document.body.appendChild(n),setTimeout(()=>n.remove(),1100)}}toolCost(t){var e,i;return((i=(e=this.cfg)==null?void 0:e.prices)==null?void 0:i[t])??Qn[t].cost}toolDisabled(t){var e,i;return!!((i=(e=this.cfg)==null?void 0:e.disabled)!=null&&i.includes(t))}canPay(t){return(this.free[t]||0)>0||this.coins>=this.toolCost(t)}consume(t){(this.free[t]||0)>0?this.free[t]--:this.coins-=this.toolCost(t),this.toolsUsed++,this.updateHud(),this.updateTools()}useTool(t){if(this.state!=="playing"||this.locked||this.busy||this.mode==="classic"||this.mode==="memory"||this.toolDisabled(t))return;if(this.activeTool===t){this.cancelTool();return}const e=Qn[t],i={flip:[()=>this.board.hasFaceDown(),"没有背面朝上的牌"],magnet:[()=>this.slot.length>0,"候选区没有牌"],eliminate:[()=>this.board.tiles.length>0,"桌面上没有牌"],shuffle:[()=>this.board.tiles.length>1,"桌面上没有牌"]}[t];if(!i[0]()){this.toast(i[1]),this.audio.play("error"),this.vibrate(30);return}if(!this.canPay(t)){this.toast(`金币不足，${e.name}需要 ${this.toolCost(t)} 金币`),this.audio.play("error"),this.vibrate(30);return}if(t==="shuffle"){this.consume(t),this.doShuffle();return}if(t==="flip"){this.consume(t),this.doFlip();return}this.activeTool=t,this.dom.bannerText.textContent=e.hint,this.dom.banner.classList.remove("hidden"),this.dom.infoLine.classList.add("hidden"),this.dom.app.classList.add(`tool-${t}`),this.audio.play("tool"),this.updateTools()}cancelTool(){this.activeTool=null,this.dom.banner.classList.add("hidden"),this.dom.infoLine.classList.remove("hidden");for(const t of Object.keys(Qn))this.dom.app.classList.remove(`tool-${t}`);this.updateTools()}findPartners(t,e,i,n){const s=this.board.tiles.filter(l=>l!==e&&l.pattern.id===t).sort((l,c)=>Number(this.board.isFaceDown(l))-Number(this.board.isFaceDown(c))),o=this.slot.filter(l=>l!==n&&l.pattern.id===t),a=[];for(const l of s){if(a.length>=i)break;a.push({tile:l})}for(const l of o){if(a.length>=i)break;a.push({entry:l})}return a}collectAndPop(t,e,i){for(const o of t){const a=this.view.screenPositionOf(o.mesh),l=this.view.projectedTileWidth(o.mesh),c=this.board.isFaceDown(o);this.board.removeTile(o);const h=56,d=this.makeTileEl(o.pattern,c,!0);document.body.appendChild(d),this.launchTile(d,a,l,{x:i.x,y:i.y,w:h,h:h/.75},c),setTimeout(()=>{d.classList.add("pop"),setTimeout(()=>d.remove(),480)},330)}const n=t.length?330:0;for(const o of e)this.popEntry(o,n);this.audio.play("match");const s=this.session;setTimeout(()=>{if(s!==this.session)return;const o=this.registerCombo();this.addCoins(3+this.comboBonus(o),i),this.recordMatch(o),this.afterChange()},n+60)}doEliminate(t){const e=this.findPartners(t.pattern.id,t,2);if(e.length<2){this.toast("找不到足够的相同牌"),this.audio.play("error");return}this.consume("eliminate"),this.cancelTool(),this.audio.play("fire"),this.collectAndPop([t,...e.filter(i=>i.tile).map(i=>i.tile)],e.filter(i=>i.entry).map(i=>i.entry),this.slotCenter())}doMagnet(t){const e=this.findPartners(t.pattern.id,null,2,t);if(e.length<2){this.toast("找不到足够的相同牌"),this.audio.play("error");return}this.consume("magnet"),this.cancelTool();const i=t.el.getBoundingClientRect(),n={x:i.left+i.width/2,y:i.top+i.height/2};this.audio.play("fire"),this.collectAndPop(e.filter(s=>s.tile).map(s=>s.tile),[t,...e.filter(s=>s.entry).map(s=>s.entry)],n)}doShuffle(){this.cancelTool(),this.busy=!0,this.locked=!0,this.board.setHovered(null),this.audio.play("shuffle");const t=this.board.tiles.map(i=>({pattern:i.pattern,faceDown:this.board.isFaceDown(i)}));this.board.vanishAll(),this.shufflePending=!0,this.toast("洗牌中…");const e=this.session;setTimeout(()=>{this.shufflePending=!1,!(e!==this.session||this.state==="menu")&&this.board.spawnBatches(t,this.region)},380)}doFlip(){const t=this.board.tiles.filter(i=>this.board.isFaceDown(i)),e=Ji(t).slice(0,no);this.cancelTool(),this.audio.play("flip"),this.board.flipTiles(e,performance.now()),this.toast(e.length<no?`只剩 ${e.length} 张背面朝上的牌，全部翻开`:`随机翻开了 ${e.length} 张牌`)}recordEndlessBest(){this.score>(this.bestEndless||0)&&(this.bestEndless=this.score,yi(th,{best:this.bestEndless}))}endlessOver(){this.state==="playing"&&(this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("fail"),this.vibrate([50,40,80]),this.finishStats(!1),this.recordEndlessBest(),this.showResult(!1,`时间到！本局得分 ${this.score}`,"⏰ 时间到！"))}gameOver(t){if(this.state!=="playing")return;this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("fail"),this.vibrate([50,40,80]),this.finishStats(!1),this.mode==="endless"&&this.recordEndlessBest();const e=t==="stuck"?"桌面已清空，但候选区的牌无法凑齐三张":"候选区堆满了";this.showResult(!1,e)}win(){if(this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("win"),this.vibrate([20,40,20,40,60]),this.finishStats(!0),this.diffKey!=="custom"){const t=this.best[this.diffKey];(t==null||this.elapsed<t)&&(this.best[this.diffKey]=this.elapsed,yi(Fs,this.best))}this.showResult(!0,`用时 ${pe(this.elapsed)}`)}showResult(t,e,i=null){var o,a,l;if(this.pickups.clear(),this.wavePickupsPending=!1,k("#result-title").textContent=i||(t?"🎉 通关！":"😢 失败"),k("#result-sub").textContent=e,this.mode==="endless")k("#result-stats").innerHTML=`
        <div><span>模式</span><b>${this.cfg.name}</b></div>
        <div><span>用时</span><b>${pe(this.elapsed)}</b></div>
        <div><span>总得分</span><b>${this.score}</b></div>
        <div><span>消除组数</span><b>${this.matches} 组</b></div>
        <div><span>到达波次</span><b>第 ${this.endlessWave} 波</b></div>
        <div><span>最高得分</span><b>${this.bestEndless||0}</b></div>`;else if(this.mode==="tetris"){const c=((o=this.stats.modes.tetris)==null?void 0:o.bestScore)||0;k("#result-stats").innerHTML=`
        <div><span>模式</span><b>${this.cfg.name}</b></div>
        <div><span>用时</span><b>${pe(this.elapsed)}</b></div>
        <div><span>本局得分</span><b>${this.score}</b></div>
        <div><span>消除张数</span><b>${this.tetrisCleared||0} 张</b></div>
        <div><span>历史最高分</span><b>${c}</b></div>`}else if(this.mode==="game2048"){const c=Math.max(((a=this.stats.modes.game2048)==null?void 0:a.bestScore)||0,this.score);k("#result-stats").innerHTML=`
        <div><span>模式</span><b>2048</b></div>
        <div><span>用时</span><b>${pe(this.elapsed)}</b></div>
        <div><span>本局得分</span><b>${this.score}</b></div>
        <div><span>最大牌</span><b>${this.g2048MaxTile||0}</b></div>
        <div><span>合并次数</span><b>${this.matches||0} 次</b></div>
        <div><span>历史最高分</span><b>${c}</b></div>`}else if(this.mode==="stack"){const c=Math.max(((l=this.stats.modes.stack)==null?void 0:l.bestScore)||0,this.score);k("#result-stats").innerHTML=`
        <div><span>模式</span><b>叠叠高</b></div>
        <div><span>用时</span><b>${pe(this.elapsed)}</b></div>
        <div><span>搭建层数</span><b>${this.score} 层</b></div>
        <div><span>完美对齐</span><b>${this.stackPerfect||0} 次</b></div>
        <div><span>历史最高</span><b>${c} 层</b></div>`}else if(this.mode==="classic")k("#result-stats").innerHTML=`
        <div><span>模式</span><b>${this.cfg.name}</b></div>
        <div><span>用时</span><b>${pe(this.elapsed)}</b></div>
        <div><span>配对数量</span><b>${this.matches} 对</b></div>
        <div><span>牌堆层数</span><b>${this.cfg.layers} 层</b></div>`;else if(this.mode==="memory")k("#result-stats").innerHTML=`
        <div><span>模式</span><b>${this.cfg.name}</b></div>
        <div><span>用时</span><b>${pe(this.elapsed)}</b></div>
        <div><span>配对数量</span><b>${this.matches} 对</b></div>
        <div><span>总张数</span><b>${this.total} 张</b></div>`;else if(this.mode==="lian")k("#result-stats").innerHTML=`
        <div><span>模式</span><b>${this.cfg.name}</b></div>
        <div><span>用时</span><b>${pe(this.elapsed)}</b></div>
        <div><span>配对数量</span><b>${this.matches} 对</b></div>
        <div><span>总张数</span><b>${this.total} 张</b></div>
        <div><span>最快纪录</span><b>${this.best[this.diffKey]!=null?pe(this.best[this.diffKey]):"—"}</b></div>`;else{const c=this.diffKey==="custom"?"自定义":"三消模式",h=this.diffKey==="custom"?"自定义规则":this.cfg.name;k("#result-stats").innerHTML=`
        <div><span>模式</span><b>${c}</b></div>
        <div><span>难度</span><b>${h}</b></div>
        <div><span>用时</span><b>${pe(this.elapsed)}</b></div>
        <div><span>获得金币</span><b>${this.coinsEarned}</b></div>
        <div><span>使用工具</span><b>${this.toolsUsed} 次</b></div>`}const n=k("#btn-revive"),s=!t&&this.mode==="match"&&this.board.tiles.length>0&&this.slot.length>0;n.classList.toggle("hidden",!s),n.disabled=this.coins<Pr,n.textContent=`💀 复活（${Pr} 金币）`,this.mode==="game2048"&&this.syncG2048Undo(),this.dom.result.classList.remove("hidden"),this.refreshMenu()}revive(){if(this.mode!=="match"||this.state!=="over"||this.coins<Pr||this.slot.length===0)return;this.pendingStats=null,this.coins-=Pr;const t=this.slot.splice(0,3);for(const e of t)e.el.remove();this.layoutSlot(),this.dom.result.classList.add("hidden"),this.state="playing",this.locked=!1,this.busy=!1,this.board.spawnBatches(t.map(e=>({pattern:e.pattern,faceDown:!1})),this.region,{batches:1}),this.updateHud(),this.updateInfo(),this.updateTools(),this.toast(`已把 ${t.length} 张牌扔回桌面`)}updateHud(){this.dom.coins.textContent=this.coins,this.dom.scorePill&&this.dom.scorePill.classList.toggle("hidden",this.mode!=="endless"),this.dom.score&&(this.dom.score.textContent=this.score)}updateInfo(){const t=this.board.tiles.length;this.dom.remain.textContent=t,this.dom.kinds.textContent=this.patterns.length,this.dom.total.textContent=this.total;const e=Math.max(0,Math.min(this.total,this.total-t-this.slot.length));this.dom.progress.style.width=`${this.total?Math.round(e/this.total*100):0}%`}updateTools(){if(this.mode==="classic"||this.mode==="memory"||this.mode==="lian"){this.dom.toolbar.classList.add("hidden");return}let t=!1;for(const e of this.dom.tools){const i=e.dataset.tool,n=this.toolDisabled(i);e.classList.toggle("hidden",n);const s=n?0:this.free[i]||0;n||(t=!0),e.classList.toggle("active",!n&&this.activeTool===i),e.classList.toggle("poor",!n&&!this.canPay(i)),e.classList.toggle("free",s>0);const o=e.querySelector(".cost"),a=String(this.toolCost(i));o.dataset.cost!==a&&(o.innerHTML=`<i class="coin"></i>${a}`,o.dataset.cost=a);const l=e.querySelector(".badge");l.textContent=`免费 ${s}`,l.classList.toggle("hidden",n||s<=0)}this.dom.toolbar&&this.dom.toolbar.classList.toggle("hidden",!t)}vibrate(t){var e;if((e=this.prefs)!=null&&e.vibrate&&!(typeof navigator>"u"||typeof navigator.vibrate!="function"))try{navigator.vibrate(t)}catch{}}isPortraitBlocked(){return window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?window.innerWidth>window.innerHeight:!1}updateOrientationHint(){const t=this.isPortraitBlocked(),e=document.getElementById("rotate-hint");e&&e.classList.toggle("hidden",!t),t&&this.state==="playing"&&this.pause()}toast(t,e=1600){this.dom.toast.textContent=t,this.dom.toast.classList.add("show"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.dom.toast.classList.remove("show"),e)}refreshMenu(){this.state==="menu"&&(this.setupMode?this.renderSetup(this.setupMode):this.inMore&&this.renderMoreScreen())}backHome(){this.setupMode=null,this.inMore=!1,this.capturingKey=null,this.dom.tetrisSettingsModal&&this.dom.tetrisSettingsModal.classList.add("hidden"),this.dom.game2048SettingsModal&&this.dom.game2048SettingsModal.classList.add("hidden"),this.dom.setupScreen&&this.dom.setupScreen.classList.add("hidden"),this.dom.moreScreen&&this.dom.moreScreen.classList.add("hidden"),this.dom.homeScreen&&this.dom.homeScreen.classList.remove("hidden")}setupBack(){this.setupMode&&jh.includes(this.setupMode)?this.openMore():this.backHome()}openMore(){this.audio.ensure(),this.capturingKey=null,this.dom.tetrisSettingsModal&&this.dom.tetrisSettingsModal.classList.add("hidden"),this.dom.game2048SettingsModal&&this.dom.game2048SettingsModal.classList.add("hidden"),this.setupMode=null,this.inMore=!0,this.renderMoreScreen(),this.dom.homeScreen&&this.dom.homeScreen.classList.add("hidden"),this.dom.setupScreen&&this.dom.setupScreen.classList.add("hidden"),this.dom.moreScreen&&this.dom.moreScreen.classList.remove("hidden"),this.dom.menu.scrollTop=0}renderMoreScreen(){var s,o,a;const t=k("#more-grid");if(!t)return;const e=this.stats.modes,i=["lian-easy","lian-medium","lian-hard"].map(l=>this.best[l]).filter(l=>l!=null),n=[{mode:"tetris",emoji:"🧱",name:"俄罗斯方块",desc:"牌块从顶部落下，横排或竖排凑齐三张相同牌面即消除；可设置牌面启用、随分数成长与键位",best:((s=e.tetris)==null?void 0:s.bestScore)>0?`🏆 最高分 ${e.tetris.bestScore}`:"尚无记录"},{mode:"game2048",emoji:"🔢",name:"2048",desc:"滑动合并相同数值的牌，合成越大越好；支持撤销一步与各等级图案设置",best:((o=e.game2048)==null?void 0:o.bestScore)>0?`🏆 最高分 ${e.game2048.bestScore}`:"尚无记录"},{mode:"stack",emoji:"🏠",name:"叠叠高",desc:"牌左右移动、点击落下搭房子；落稳就多一层，偏出去或重心歪了房子就倒",best:((a=e.stack)==null?void 0:a.bestScore)>0?`🏆 最高 ${e.stack.bestScore} 层`:"尚无记录"},{mode:"lian",emoji:"🔗",name:"3D 连连看",desc:"点两张相同图案的牌，用不超过两个转折点的折线连起来即可消除；三种难度随机发牌",best:i.length?`🏆 最快 ${pe(Math.min(...i))}`:"尚无记录"}];t.innerHTML=n.map(l=>`
      <button class="setup-card more-card" data-more="${l.mode}" type="button">
        <span class="setup-card-head">
          <span class="setup-card-emoji">${l.emoji}</span>
          <b>${l.name}</b>
          <span class="setup-card-best">${l.best}</span>
        </span>
        <span class="setup-card-desc">${l.desc}</span>
      </button>`).join(""),Se("[data-more]",t).forEach(l=>l.onclick=()=>this.openSetup(l.dataset.more))}openSetup(t){this.audio.ensure(),this.capturingKey=null,this.dom.tetrisSettingsModal&&this.dom.tetrisSettingsModal.classList.add("hidden"),this.dom.game2048SettingsModal&&this.dom.game2048SettingsModal.classList.add("hidden"),this.setupMode=t,this.inMore=!1,this.renderSetup(t);const e=k("#btn-setup-back");e&&(e.textContent=jh.includes(t)?"← 更多玩法":"← 返回主页"),this.dom.homeScreen&&this.dom.homeScreen.classList.add("hidden"),this.dom.moreScreen&&this.dom.moreScreen.classList.add("hidden"),this.dom.setupScreen&&this.dom.setupScreen.classList.remove("hidden"),this.dom.menu.scrollTop=0}renderSetup(t){const e={match:["🀄","三消模式","点牌进候选区，三张相同消除，候选区放满则失败。选一个难度，或试试下面的无尽 / 自定义："],classic:["🀙","经典模式","点击没被上层压住的牌放入候选区（最多 4 张），两张相同即消除；满格且无相同则失败。选一个难度开始："],memory:["🎴","翻牌玩法","所有牌默认背面朝上，翻开两张相同图案即消除，不同则重新盖住。选一个难度开始："],tetris:["🧱","俄罗斯方块","牌块从顶部落下，每个牌块由不同图案的牌组成；横排或竖排凑齐三张相同牌面即消除，被挡住后悬空的牌会继续下落填平。"],game2048:["🔢","2048","向四个方向移动所有牌，相同数值的两张牌相撞合成为翻倍的新牌；无法继续合成即游戏结束。"],stack:["🏠","叠叠高","牌在塔顶左右移动，点击屏幕落下，一层层往上搭房子；没稳住滑下去或把塔砸塌就结束。"],lian:["🔗","3D 连连看","点两张相同图案的牌，用不超过两个转折点的折线连起来即可消除；连线可以走空位和牌阵外圈，无解会自动重排。选一个难度随机发牌："],endless:["♾️","无尽模式","限时挑战，牌堆见底自动补牌，比较总得分。"],custom:["🛠️","自定义","自己定牌面种类、张数、盖牌率、初始金币和道具价格。"]}[t];if(!e)return;t==="classic"||t==="memory"?this.renderChallengeBox(t):(this.dom.setupExtra.innerHTML="",this.dom.setupExtra.classList.add("hidden")),this.dom.setupEmoji.textContent=e[0],this.dom.setupTitle.textContent=e[1],this.dom.setupDesc.textContent=e[2];const i=this.dom.setupOptions;if(i.innerHTML="",t==="tetris"){this.renderTetrisSetup(i);return}if(t==="game2048"){this.renderG2048Setup(i);return}if(t==="stack"){this.renderStackSetup(i);return}if(t==="match"||t==="classic"||t==="memory"||t==="lian"){i.className="setup-options setup-diffs";const s=Object.keys(t==="match"?jr:t==="classic"?zd:t==="memory"?Gd:Vd);for(const o of s){const a=t==="match"?o:`${t}-${o}`,l=t==="match"?jo(o):t==="classic"?Jc(a):t==="memory"?eh(a):ih(a),c=this.best[a],h=t==="match"?t_(l):t==="classic"?r_(l):t==="memory"?o_(l):a_(l),d=qt("button","setup-card");d.innerHTML=`
          <span class="setup-card-head">
            <span class="setup-card-emoji">${l.emoji}</span>
            <b>${l.short||l.name}</b>
            <span class="setup-card-best">${c!=null?`🏆 最快 ${pe(c)}`:"尚未通关"}</span>
          </span>
          <span class="setup-card-desc">${l.desc}</span>
          <span class="setup-card-meta">${h}</span>`,d.onclick=()=>this.start(a),i.appendChild(d)}if(t==="match"){const o=qt("div","setup-submodes");o.innerHTML='<div class="setup-sub-label">更多三消玩法</div><div class="setup-sub-grid"></div>';const a=o.querySelector(".setup-sub-grid"),l=qt("button","setup-card setup-subcard");l.innerHTML=`
          <span class="setup-card-head">
            <span class="setup-card-emoji">♾️</span>
            <b>无尽模式</b>
            <span class="setup-card-best">${this.bestEndless>0?`🏆 最高分 ${this.bestEndless}`:"尚无记录"}</span>
          </span>
          <span class="setup-card-desc">10 分钟限时，每消除 +3 秒；牌堆见底自动补牌，波次越高牌量越多（最高 360 张）、落牌区扩大，种类与盖牌率随机变化，牌堆里还会掉落金币与道具</span>
          <span class="setup-card-meta">点击直接开始挑战</span>`,l.onclick=()=>this.start("endless");const c=qt("button","setup-card setup-subcard");c.innerHTML=`
          <span class="setup-card-head">
            <span class="setup-card-emoji">🛠️</span>
            <b>自定义</b>
            <span class="setup-card-best">调整规则</span>
          </span>
          <span class="setup-card-desc">自己定牌面种类、总张数、盖牌率、初始金币，以及四个道具的价格或禁用</span>
          <span class="setup-card-meta">${Zc(this.custom,Re().length)}</span>`,c.onclick=()=>this.openCustom(),a.append(l,c),i.appendChild(o)}return}if(t==="endless"){const n=Qc();i.className="setup-options",i.innerHTML=`
        <div class="setup-panel">
          <ul class="setup-rules">
            <li>⏱ 初始时间 <b>10:00</b>，时间归零立即结束</li>
            <li>✨ 每消除一组 <b>+3 秒</b>，并得 <b>3 分</b></li>
            <li>🔁 牌堆见底自动补下一波，候选区留下的牌会补齐同伴；牌量随波次加速递增（最高 ${n.waveMax} 张），落牌区域同步扩大</li>
            <li>🎲 每波图案种类在 ${n.kindsMin}~${n.kindsMax} 种间随机变化，盖牌率也会随机浮动</li>
            <li>🎁 牌堆里会随机出现金币和道具，点击即可拾取</li>
            <li>🏆 比较总得分 · 历史最高分：<b>${this.bestEndless>0?this.bestEndless:"尚无"}</b></li>
          </ul>
          <button class="btn primary setup-start" data-start-endless>▶ 开始挑战</button>
        </div>`,i.querySelector("[data-start-endless]").onclick=()=>this.start("endless");return}i.className="setup-options",i.innerHTML=`
      <div class="setup-panel">
        <div class="setup-custom-meta">${Zc(this.custom,Re().length)}</div>
        <div class="setup-custom-desc">当前规则会直接开始一局三消玩法，也可以先调整参数。</div>
        <div class="row">
          <button class="btn" id="btn-setup-custom-edit">🛠 调整规则</button>
          <button class="btn primary" id="btn-setup-custom-start">▶ 开始游戏</button>
        </div>
      </div>`,i.querySelector("#btn-setup-custom-edit").onclick=()=>this.openCustom(),i.querySelector("#btn-setup-custom-start").onclick=()=>this.start("custom")}renderChallengeBox(t){const e=this.dom.setupExtra,i=this.challenge[t];e.classList.remove("hidden"),e.innerHTML=`
      <div class="challenge-box${i.enabled?"":" off"}">
        <label class="challenge-toggle">
          <input type="checkbox" id="challenge-enabled"${i.enabled?" checked":""} />
          <span>⏱ 倒计时挑战</span>
        </label>
        <label class="challenge-time">时长
          <input type="number" id="challenge-seconds" min="${gi.minSeconds}" max="${gi.maxSeconds}" step="10" inputmode="numeric" value="${i.seconds}" />
          秒 <b id="challenge-preview">${pe(i.seconds)}</b>
        </label>
        <p class="challenge-note">开启后需在限定时间内完成，时间归零即失败；${t==="classic"?"点被压住的牌":"翻错一对牌"}会让倒计时短暂加快。</p>
      </div>`;const n=e.querySelector(".challenge-box"),s=e.querySelector("#challenge-enabled"),o=e.querySelector("#challenge-seconds"),a=e.querySelector("#challenge-preview");s.onchange=()=>{i.enabled=s.checked,n.classList.toggle("off",!i.enabled),Jo(this.challenge)};const l=()=>{const c=Math.round(Number(o.value)),h=Number.isFinite(c)?Math.max(gi.minSeconds,Math.min(gi.maxSeconds,c)):gi.defaultSeconds;i.seconds=h,o.value=h,a.textContent=pe(h),Jo(this.challenge)};o.addEventListener("input",()=>{const c=Math.round(Number(o.value));Number.isFinite(c)&&c>=gi.minSeconds&&c<=gi.maxSeconds&&(i.seconds=c,a.textContent=pe(c),Jo(this.challenge))}),o.addEventListener("change",l)}updateSoundBtn(){const t=k("#btn-sound");t&&(t.textContent=this.audio.muted?"🔇 音效：关":"🔊 音效：开",t.classList.toggle("on",!this.audio.muted));const e=k("#pref-sfx-enabled");e&&(e.checked=!this.audio.muted);const i=k("#pref-sfx-volume");i&&(i.value=Math.round(this.audio.sfxVolume*100));const n=k("#sfx-volume-val");n&&(n.textContent=`${Math.round(this.audio.sfxVolume*100)}%`),this.updateVibrateBtn()}updateVibrateBtn(){var s;const t=k("#btn-vibrate");if(!t)return;const e=typeof navigator<"u"&&typeof navigator.vibrate=="function",i=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches;t.classList.toggle("hidden",!(e&&i));const n=!!((s=this.prefs)!=null&&s.vibrate);t.textContent=n?"📳 震动：开":"📴 震动：关",t.classList.toggle("on",n)}openCustom(){this.renderCustomForm(),this.dom.customModal.classList.remove("hidden")}closeCustom(){this.dom.customModal.classList.add("hidden")}renderCustomForm(){const t=as(this.custom);k("#custom-kinds").value=t.kinds,k("#custom-total").value=t.total,k("#custom-coins").value=t.coins,k("#custom-hidden").value=Math.round(t.hidden*100);const e=k("#custom-tools");e.innerHTML="";for(const i of il){const n=Qn[i],s=qt("div","ctool"),o=qt("span","ctool-name",`<span class="icon">${n.icon}</span>${n.name}`),a=qt("label","ctool-price",`价格 <input type="number" min="0" max="${_i.priceMax}" step="1" inputmode="numeric" />`),l=a.querySelector("input");l.dataset.tool=i,l.value=t.prices[i];const c=qt("label","ctool-on",'<input type="checkbox" /> 启用'),h=c.querySelector("input");h.dataset.tool=i,h.checked=!t.disabled.includes(i),s.append(o,a,c),e.appendChild(s)}this.updateCustomPreview()}readCustomForm(){const t={};Se("#custom-tools .ctool-price input").forEach(i=>{t[i.dataset.tool]=i.value});const e=Se("#custom-tools .ctool-on input").filter(i=>!i.checked).map(i=>i.dataset.tool);return as({kinds:k("#custom-kinds").value,total:k("#custom-total").value,coins:k("#custom-coins").value,hidden:Number(k("#custom-hidden").value)/100,prices:t,disabled:e})}updateCustomPreview(){const t=this.readCustomForm(),e=Re().length,i=nl(t,e);k("#custom-hidden-val").textContent=`${Math.round(t.hidden*100)}%`;const n=e>0&&i.kinds<t.kinds?`（当前可用图案只有 ${e} 种，本局按 ${i.kinds} 种）`:"";k("#custom-note").textContent=`实际 ${i.kinds} 种 × 每种 ${i.perKind} 张 = ${i.total} 张（每种牌必须是 3 的倍数才能全部凑成三张，张数会自动就近整理）${n}`}commitCustomForm(){this.custom=this.readCustomForm(),Ko(this.custom),this.renderCustomForm(),this.refreshMenu()}resetCustom(){this.custom=as(Bd),Ko(this.custom),this.renderCustomForm(),this.refreshMenu()}startCustom(){this.custom=this.readCustomForm(),Ko(this.custom),this.refreshMenu(),this.start("custom")}openSettings(){this.audio.ensure(),this.renderSettings(),this.switchSettingsTab(this.settingsTab||"faces"),this.dom.settings.classList.remove("hidden")}closeSettings(){this.dom.settings.classList.add("hidden")}switchSettingsTab(t){const e=Se("#modal-settings .settings-pane"),i=e.some(n=>n.dataset.pane===t);this.settingsTab=i?t:"faces",Se("#settings-tabs .settings-tab").forEach(n=>n.classList.toggle("on",n.dataset.tab===this.settingsTab)),e.forEach(n=>n.classList.toggle("hidden",n.dataset.pane!==this.settingsTab))}renderPrefControls(){const t=(o,a)=>{const l=k(o);l&&(l.checked=!!a)};t("#pref-sfx-enabled",!this.audio.muted),t("#pref-bgm-enabled",this.prefs.bgmEnabled),t("#pref-vibrate",this.prefs.vibrate);const e=k("#pref-sfx-volume");e&&(e.value=Math.round(this.audio.sfxVolume*100));const i=k("#sfx-volume-val");i&&(i.textContent=`${Math.round(this.audio.sfxVolume*100)}%`);const n=k("#pref-bgm-volume");n&&(n.value=Math.round(this.prefs.bgmVolume*100));const s=k("#bgm-volume-val");s&&(s.textContent=`${Math.round(this.prefs.bgmVolume*100)}%`)}renderThemeCards(){const t=k("#theme-grid");if(!t)return;t.innerHTML="";for(const i of Jr){const n=qt("button","theme-card"+(i.id===this.prefs.theme?" on":""));n.dataset.theme=i.id;const s=qt("span","theme-swatch");s.style.background=i.swatch;const o=qt("b");o.textContent=`${i.emoji} ${i.name}`;const a=qt("em");a.textContent=i.desc;const l=qt("small");l.textContent=`音效：${i.sfxDesc} · BGM《${i.bgm}》`,n.append(s,o,a,l),n.onclick=()=>{this.audio.ensure(),this.applyTheme(i.id),this.updateBgmStatus(),this.toast(`已切换牌桌主题：${i.name}`)},t.appendChild(n)}const e=k("#theme-note");if(e){const i=Hs[this.prefs.theme]||Jr[0];e.textContent=`当前主题：${i.name} · 音效「${i.sfxDesc}」 · 主题内置 BGM《${i.bgm}》`}}renderBgmList(){const t=k("#bgm-list");if(t){if(t.innerHTML="",!this.bgmTracks.length){const e=qt("div","bgm-empty");e.textContent="还没有上传 BGM，当前播放主题内置音乐",t.appendChild(e);return}this.bgmTracks.forEach((e,i)=>{const n=qt("div","bgm-track"+(this.isTrackPlaying(e)?" playing":""));n.dataset.id=e.id;const s=qt("button","bgm-play");s.type="button",s.title="点击播放";const o=qt("span","bgm-index");o.textContent=String(i+1);const a=qt("span","bgm-meta"),l=qt("span","bgm-name");l.textContent=e.name;const c=qt("span","bgm-size");c.textContent=`${gM(e.size)} · 点击播放`,a.append(l,c),s.append(o,a),s.onclick=()=>{this.audio.ensure(),this.audio.bgm.playIndex(i),this.updateBgmStatus()};const h=qt("button","bgm-del");h.type="button",h.textContent="删除",h.onclick=()=>this.deleteBgm(e.id),n.append(s,h),t.appendChild(n)})}}async uploadBgm(t){const e=[...t.target.files||[]];if(t.target.value="",!e.length)return;const i=e.filter(n=>n.type&&n.type.startsWith("audio/")||/\.(mp3|m4a|ogg|wav|aac|flac)$/i.test(n.name));if(!i.length){this.toast("请选择 MP3 等音频文件");return}try{const n=await fM(i);for(const s of n)this.bgmTracks.push(this.trackFromRecord(s));this.audio.bgm.setTracks(this.bgmTracks),this.audio.ensure(),this.renderBgmList(),this.updateBgmStatus(),this.toast(`已添加 ${n.length} 首 BGM，保存在本地浏览器`)}catch{this.toast("BGM 保存失败，可能是浏览器存储空间不足")}}async deleteBgm(t){try{await pM(t)}catch{}const e=this.bgmTracks.findIndex(i=>i.id===t);if(e>=0){const[i]=this.bgmTracks.splice(e,1);try{URL.revokeObjectURL(i.url)}catch{}}this.audio.bgm.setTracks(this.bgmTracks),this.audio.ensure(),this.renderBgmList(),this.updateBgmStatus(),this.toast("已删除 BGM")}renderSettings(){const t=this.dom.chipGrid;t.innerHTML="";const e=Kd();for(const s of e){const o=Zd(s),a=qt("button","chip"+(o?"":" off"));if(a.style.backgroundImage=`url(${yn(s)})`,a.title=s.label+(lh(s)?"（自定义，点击 ✕ 删除）":""),a.onclick=l=>{l.stopPropagation(),y_(s),this.renderSettings()},lh(s)){const l=qt("span","del","✕");l.onclick=c=>{c.stopPropagation(),S_(s.id),this.renderSettings()},a.appendChild(l)}t.appendChild(a)}const i=Re().length,n=Object.keys(jr).map(s=>`${jr[s].name} ${jo(s).kinds}`).join(" · ");this.dom.poolInfo.textContent=`已启用 ${i} / ${e.length} 种 · 三消需要：${n}（不足时自动减少；经典和无尽按可用数量自动适配）`+(this.state==="playing"||this.state==="paused"?" · 牌面设置下一局生效":""),this.renderBacks(),this.renderPrefControls(),this.renderThemeCards(),this.renderBgmList(),this.updateBgmStatus(),this.refreshMenu()}renderBacks(){const t=this.dom.backGrid;t.innerHTML="";const e=T_(),i=(n,s,o)=>{const a=qt("button","back-chip"+(n.id===e?" on":""));if(a.style.backgroundImage=`url(${fh(n)})`,a.title=s,a.onclick=()=>this.selectBack(n.id),o){const l=qt("span","del","✕");l.onclick=c=>{c.stopPropagation(),P_(n.id),this.applyBack(),this.renderBacks()},a.appendChild(l)}t.appendChild(a)};for(const n of $d)i({kind:"builtin",id:n.id},n.name,!1);for(const n of A_())i({kind:"image",id:n.id,image:n.image},"自定义牌背",!0)}selectBack(t){C_(t),this.applyBack(),this.renderBacks()}applyBack(){this.back=Ur(),this.board.atlas&&this.board.atlas.redrawBack(this.back)}async uploadBack(t){var i;const e=(i=t.target.files)==null?void 0:i[0];if(e){try{const n=await D_(e);this.selectBack(n.id)}catch{this.toast("图片读取失败")}t.target.value=""}}addCustom(){const t=this.dom.customLabel,e=t.value.trim();if(!e){this.toast("请输入文字或表情");return}if([...e].length>4){this.toast("最多 4 个字符");return}b_(e,this.customColor),t.value="",this.renderSettings()}async uploadImage(t){var i;const e=(i=t.target.files)==null?void 0:i[0];if(e){try{await I_(e),this.renderSettings()}catch{this.toast("图片读取失败")}t.target.value=""}}renderColorSwatches(){const t=this.dom.customColors;t.innerHTML="";for(const e of ah){const i=qt("button","swatch"+(e===this.customColor?" on":""));i.style.background=e,i.onclick=()=>{this.customColor=e,this.renderColorSwatches()},t.appendChild(i)}}renderTetrisSetup(t){var i;const e=((i=this.stats.modes.tetris)==null?void 0:i.bestScore)||0;t.className="setup-options",t.innerHTML=`
      <div class="setup-panel tetris-setup">
        <ul class="setup-rules">
          <li>🧱 每次随机掉落一组连在一起的牌块（单张、横竖 2~3 张、拐角、T 形、田字形、L 形等），<b>同一牌块里每张牌图案各不相同</b></li>
          <li>✨ 横排或竖排凑齐 <b>3 张相同牌面</b>立即消除，连续连消分数翻倍（消除一次 +10 分/张）</li>
          <li>🪨 牌块被挡住后逐个压实填平；方块堆到顶部即结束 · 历史最高分：<b>${e>0?e:"尚无"}</b></li>
        </ul>

        <div id="tetris-setup-summary" class="tetris-setup-summary"></div>

        <div class="tetris-setup-actions">
          <button id="btn-tetris-settings" class="btn" type="button">⚙ 游戏设置</button>
          <button class="btn primary setup-start" data-start-tetris type="button">▶ 开始游戏</button>
        </div>
      </div>`,k("#btn-tetris-settings",t).onclick=()=>this.openTetrisSettings(),t.querySelectorAll("[data-start-tetris]").forEach(n=>{n.onclick=()=>{this.capturingKey=null,this.start("tetris")}}),this.syncTetrisSetupUi()}openTetrisSettings(){this.capturingKey=null,this.tetrisSettingsTab="play",this.renderTetrisSettingsModal(),this.dom.tetrisSettingsModal.classList.remove("hidden");const t=this.dom.tetrisSettingsModal.querySelector(".panel");t&&(t.scrollTop=0),this.syncTetrisSetupUi()}switchTetrisSettingsTab(t){if(t!=="play"&&t!=="keys")return;this.capturingKey=null,this.tetrisSettingsTab=t;const e=this.dom.tetrisSettingsBody;if(!e)return;Se(".tetris-tabs .settings-tab",e).forEach(n=>n.classList.toggle("on",n.dataset.ttab===t)),Se(".tetris-tab-pane",e).forEach(n=>n.classList.toggle("hidden",n.dataset.tpane!==t)),this.refreshKeybindButtons();const i=this.dom.tetrisSettingsModal.querySelector(".panel");i&&(i.scrollTop=0)}closeTetrisSettings(t=!1){this.capturingKey=null,this.refreshKeybindButtons(),this.dom.tetrisSettingsModal.classList.add("hidden"),this.syncTetrisSetupUi(),t&&(this.audio.play("pick"),this.toast("俄罗斯方块设置已保存",1400))}renderTetrisSettingsModal(){const t=this.dom.tetrisSettingsBody;if(!t)return;const e=Re(),i=new Set(Ns(this.tetrisSettings,e).map(h=>h.id)),n=this.tetrisSettingsTab==="keys"?"keys":"play";t.innerHTML=`
      <div class="settings-tabs tetris-tabs">
        <button class="settings-tab${n==="play"?" on":""}" data-ttab="play" type="button">🎮 游戏玩法</button>
        <button class="settings-tab${n==="keys"?" on":""}" data-ttab="keys" type="button">⌨ 键位设置</button>
      </div>

      <div class="tetris-tab-pane${n==="play"?"":" hidden"}" data-tpane="play">
        <section class="tetris-opt">
          <div class="tetris-opt-head">
            <h3>🀄 牌面启用</h3>
            <span id="tetris-pool-note" class="tetris-opt-note"></span>
          </div>
          <div id="tetris-pool-grid" class="chip-grid tetris-pool-grid"></div>
          <p class="tetris-opt-tip">点击牌面启用 / 禁用，至少保留 1 种；只对俄罗斯方块生效，不改动其它模式与全局牌面设置。</p>
        </section>

        <section class="tetris-opt">
          <div class="tetris-opt-head">
            <h3>📈 随分数增加牌面</h3>
            <label class="tetris-check"><input id="tetris-grow" type="checkbox" /><span>开启</span></label>
          </div>
          <div class="tetris-grow-grid">
            <label class="tetris-grow-field">
              <span>起始牌面数</span>
              <input id="tetris-start-kinds" type="number" min="1" step="1" inputmode="numeric" />
              <em>种</em>
            </label>
            <label class="tetris-grow-field">
              <span>每增加 1 种所需分数</span>
              <input id="tetris-grow-step" type="number" min="${is}" max="${ns}" step="10" inputmode="numeric" />
              <em>分</em>
            </label>
          </div>
          <span id="tetris-grow-note" class="tetris-opt-tip"></span>
        </section>
      </div>

      <div class="tetris-tab-pane${n==="keys"?"":" hidden"}" data-tpane="keys">
        <section class="tetris-opt">
          <div class="tetris-opt-head">
            <h3>⌨ 键盘键位</h3>
            <button id="btn-tetris-keys-reset" class="btn small" type="button">恢复默认键位</button>
          </div>
          <div id="tetris-keys" class="tetris-keys"></div>
          <p class="tetris-opt-tip">当前：<span class="tetris-key-rule"></span>；手机用底部虚拟按键。点击键位按钮后直接按新按键即可修改，Esc 取消；方向键、空格、字母键、数字键都可以设置。</p>
        </section>
      </div>

      <div class="tetris-modal-foot">
        <button id="btn-tetris-reset" class="btn" type="button">恢复默认设置</button>
        <button id="btn-tetris-save" class="btn primary" type="button">保存设置</button>
      </div>`,Se(".tetris-tabs .settings-tab",t).forEach(h=>{h.onclick=()=>this.switchTetrisSettingsTab(h.dataset.ttab)});const s=k("#tetris-pool-grid",t);e.length||(s.innerHTML='<p class="tetris-pool-empty">当前没有启用的牌面，请先在「⚙ 设置 → 牌面」中启用至少一种。</p>');for(const h of e){const d=document.createElement("button");d.type="button",d.className="chip"+(i.has(h.id)?"":" off"),d.dataset.pid=h.id,d.title=h.label,d.style.backgroundImage=`url(${yn(h)})`,d.onclick=()=>{const u=new Set(Ns(this.tetrisSettings,e).map(f=>f.id));if(u.has(h.id)){if(u.size<=1){this.toast("至少保留 1 种牌面",1200);return}u.delete(h.id),d.classList.add("off")}else u.add(h.id),d.classList.remove("off");this.commitTetrisSettings({patterns:[...u]})},s.appendChild(d)}const o=k("#tetris-grow",t),a=k("#tetris-start-kinds",t),l=k("#tetris-grow-step",t);o.onchange=()=>this.commitTetrisSettings({grow:o.checked}),a.onchange=()=>{const h=Number(a.value),d=Math.max(1,Ns(this.tetrisSettings,Re()).length),u=Number.isFinite(h)?Math.max(1,Math.min(d,Math.round(h))):this.tetrisSettings.startKinds;this.commitTetrisSettings({startKinds:u})},l.onchange=()=>{const h=Number(l.value),d=Number.isFinite(h)?Math.max(is,Math.min(ns,Math.round(h))):this.tetrisSettings.growStep;this.commitTetrisSettings({growStep:d})};const c=k("#tetris-keys",t);for(const h of ao){const d=document.createElement("div");d.className="tetris-key-row";const u=document.createElement("span");u.className="tetris-key-name",u.textContent=`${h.icon} ${h.name}`;const f=document.createElement("button");f.type="button",f.className="keybind-btn",f.dataset.act=h.id,f.onclick=()=>this.beginKeyCapture(h.id),d.append(u,f),c.appendChild(d)}k("#btn-tetris-keys-reset",t).onclick=()=>{this.capturingKey=null,this.commitTetrisSettings({keys:{...js}}),this.toast("键位已恢复默认",1200)},k("#btn-tetris-reset",t).onclick=()=>{this.capturingKey=null,this.commitTetrisSettings({patterns:null,grow:Zr.grow,startKinds:Zr.startKinds,growStep:Zr.growStep,keys:{...js}}),this.renderTetrisSettingsModal(),this.toast("已恢复俄罗斯方块默认设置",1400)},k("#btn-tetris-save",t).onclick=()=>this.closeTetrisSettings(!0),this.syncTetrisSetupUi()}syncTetrisSetupUi(){const t=this.dom.tetrisSettingsBody,e=Re(),n=Ns(this.tetrisSettings,e).length,s=t?k("#tetris-pool-note",t):null;if(s){const v=n<=1?"只有 1 种，非常容易":n<=3?"很少，比较容易":n<=5?"适中":n<=8?"偏多，偏难":"很多，很难";s.textContent=`已启用 ${n} / ${e.length} 种 · ${v}`}const o=t?k("#tetris-grow",t):null,a=t?k("#tetris-start-kinds",t):null,l=t?k("#tetris-grow-step",t):null,c=t?k("#tetris-grow-note",t):null,h=!!this.tetrisSettings.grow,d=Math.max(1,n),u=Math.min(d,Math.max(1,this.tetrisSettings.startKinds||1)),f=Math.max(is,Math.min(ns,Math.round(Number(this.tetrisSettings.growStep)||ls)));o&&(o.checked=h),a&&(a.max=String(d),a.disabled=!h,(document.activeElement!==a||Number(a.value)!==u)&&(a.value=String(u))),l&&(l.min=String(is),l.max=String(ns),l.disabled=!h,(document.activeElement!==l||Number(l.value)!==f)&&(l.value=String(f)));const g=k("#tetris-setup-summary",this.dom.setupOptions||document);if(g){const v=n<=1?"非常容易":n<=3?"比较容易":n<=5?"适中":n<=8?"偏难":"很难";g.textContent=h?`当前设置：已启用 ${n} 种牌面（${v}）· 随分数成长：起始 ${u} 种，每 ${f} 分增加 1 种，最多 ${n} 种`:`当前设置：已启用 ${n} 种牌面（${v}）· 固定牌面，未开启随分数成长`}c&&(d<=1?c.textContent="只启用了 1 种牌面，开启后也没有更多牌面可增加。":h?u>=n?c.textContent=`起始已是全部 ${n} 种；多启用几种牌面后，随分数才会继续增加。`:c.textContent=`开局先用 ${u} 种，每得 ${f} 分增加 1 种，最多加到 ${n} 种。`:c.textContent=`未开启：本局直接使用全部 ${n} 种已启用牌面。`),this.refreshKeybindButtons(),this.updateTetrisKeyHints()}commitTetrisSettings(t){const e={...this.tetrisSettings,...t,keys:t.keys?{...this.tetrisSettings.keys,...t.keys}:this.tetrisSettings.keys};this.tetrisSettings=Cl(e),Nb(this.tetrisSettings),this.syncTetrisSetupUi()}refreshKeybindButtons(){const t=Se(".keybind-btn");for(const e of t){const i=e.dataset.act;this.capturingKey===i?(e.textContent="按新键…",e.classList.add("listening")):(e.textContent=Ui(this.tetrisSettings.keys[i]),e.classList.remove("listening"))}}beginKeyCapture(t){this.capturingKey=t,document.activeElement&&typeof document.activeElement.blur=="function"&&document.activeElement.blur(),this.refreshKeybindButtons()}endKeyCapture(){this.capturingKey&&(this.capturingKey=null,this.refreshKeybindButtons())}updateTetrisKeyHints(){const t=this.tetrisSettings.keys,e=Ui(t.left),i=Ui(t.right),n=Ui(t.down),s=Ui(t.up),o=Ui(t.rotate),a=k("#tetris-key-hint");a&&(a.textContent=`${e} ${i} 移动 · ${n} 下落一格 · ${s} 直接落底 · ${o} 切换形状方向 · Esc 暂停`);const l=k(".tetris-key-rule");l&&(l.textContent=`桌面：${e} ${i} 移动、${n} 下落一格、${s} 直接落底、${o} 切换形状方向`);const c={"tetris-btn-left":`左移 (${e})`,"tetris-btn-right":`右移 (${i})`,"tetris-btn-down":`下落一格 (${n})`,"tetris-btn-up":`直接落底 (${s})`,"tetris-btn-switch":`切换形状方向 (${o})`};for(const[h,d]of Object.entries(c)){const u=document.getElementById(h);u&&(u.title=d)}}onTetrisPatternsChange(t){var i;if(!t||!((i=t.added)!=null&&i.length))return;const e=t.added.map(n=>n.label).join(" ");this.audio.play("coin"),this.vibrate(12),this.toast(`分数提升！牌面增加到 ${t.total} 种（+${e}）`,1600)}bindUI(){Se("#menu [data-mode]").forEach(S=>S.onclick=()=>{S.dataset.mode==="more"?this.openMore():this.openSetup(S.dataset.mode)}),k("#btn-setup-back").onclick=()=>this.setupBack();const t=k("#btn-more-back");t&&(t.onclick=()=>this.backHome());const e=k("#btn-lian-hint");e&&(e.onclick=()=>this.lianHint());for(const S of["#custom-kinds","#custom-total","#custom-coins","#custom-hidden"]){const A=k(S);A.addEventListener("input",()=>this.updateCustomPreview()),A.addEventListener("change",()=>this.commitCustomForm())}k("#custom-tools").addEventListener("input",()=>this.updateCustomPreview()),k("#custom-tools").addEventListener("change",()=>this.commitCustomForm()),k("#btn-custom-default").onclick=()=>this.resetCustom(),k("#btn-custom-cancel").onclick=()=>this.closeCustom(),k("#btn-custom-start").onclick=()=>this.startCustom(),k("#btn-pause").onclick=()=>this.pause();const i=k("#btn-tetris-pause");i&&(i.onclick=()=>this.pause());const n=k("#btn-g2048-pause");n&&(n.onclick=()=>this.pause());const s=k("#btn-stack-pause");s&&(s.onclick=()=>this.pause());const o=k("#g2048-undo");o&&(o.onclick=()=>this.game2048Undo());const a=k("#btn-g2048-undo");a&&(a.onclick=()=>this.game2048Undo());const l=k("#btn-close-g2048-settings");l&&(l.onclick=()=>this.closeG2048Settings(!1)),this.dom.game2048SettingsModal&&this.dom.game2048SettingsModal.addEventListener("pointerdown",S=>{S.target===this.dom.game2048SettingsModal&&this.closeG2048Settings(!1)});const c=(S,A)=>{const I=k(S);I&&(I.onclick=()=>this.tetrisInput(A))};c("#tetris-btn-left","left"),c("#tetris-btn-right","right"),c("#tetris-btn-down","down"),c("#tetris-btn-up","up"),c("#tetris-btn-switch","rotate"),k("#btn-resume").onclick=()=>this.resume(),k("#btn-restart").onclick=()=>this.restart(),k("#btn-quit").onclick=()=>this.toMenu(),k("#btn-open-settings").onclick=()=>this.openSettings();const h=k("#btn-close-tetris-settings");h&&(h.onclick=()=>this.closeTetrisSettings(!1)),this.dom.tetrisSettingsModal&&this.dom.tetrisSettingsModal.addEventListener("pointerdown",S=>{S.target===this.dom.tetrisSettingsModal&&this.closeTetrisSettings(!1)}),k("#btn-pause-settings").onclick=()=>this.openSettings(),k("#btn-close-settings").onclick=()=>this.closeSettings();const d=k("#btn-close-settings-top");d&&(d.onclick=()=>this.closeSettings()),Se("#settings-tabs .settings-tab").forEach(S=>S.onclick=()=>this.switchSettingsTab(S.dataset.tab));const u=k("#pref-sfx-enabled");u&&(u.onchange=()=>{this.audio.ensure(),this.audio.setMuted(!u.checked),this.updateSoundBtn()});const f=k("#pref-sfx-volume");f&&(f.oninput=()=>{const S=Number(f.value)/100;this.prefs.sfxVolume=Math.max(0,Math.min(1,S)),this.audio.setSfxVolume(this.prefs.sfxVolume),this.savePrefs();const A=k("#sfx-volume-val");A&&(A.textContent=`${Math.round(this.prefs.sfxVolume*100)}%`)});const g=k("#pref-bgm-enabled");g&&(g.onchange=()=>{this.audio.ensure(),this.prefs.bgmEnabled=g.checked,this.audio.bgm.setEnabled(this.prefs.bgmEnabled),this.savePrefs(),this.updateBgmStatus(),this.toast(this.prefs.bgmEnabled?"背景音乐已开启":"背景音乐已关闭")});const v=k("#pref-bgm-volume");v&&(v.oninput=()=>{const S=Number(v.value)/100;this.prefs.bgmVolume=Math.max(0,Math.min(1,S)),this.audio.bgm.setVolume(this.prefs.bgmVolume),this.savePrefs();const A=k("#bgm-volume-val");A&&(A.textContent=`${Math.round(this.prefs.bgmVolume*100)}%`)});const m=k("#pref-vibrate");m&&(m.onchange=()=>{this.prefs.vibrate=m.checked,this.savePrefs(),this.updateVibrateBtn(),this.prefs.vibrate&&this.vibrate(20),this.toast(this.prefs.vibrate?"震动反馈已开启":"震动反馈已关闭")});const p=k("#btn-vibrate");p&&(p.onclick=()=>{this.audio.ensure(),this.prefs.vibrate=!this.prefs.vibrate,this.savePrefs(),this.updateVibrateBtn();const S=k("#pref-vibrate");S&&(S.checked=this.prefs.vibrate),this.prefs.vibrate&&this.vibrate(20),this.toast(this.prefs.vibrate?"震动反馈已开启":"震动反馈已关闭")});const _=k("#btn-upload-bgm"),M=k("#file-upload-bgm");_&&M&&(_.onclick=()=>M.click(),M.onchange=S=>this.uploadBgm(S)),k("#btn-open-stats").onclick=()=>this.openStats(),k("#btn-close-stats").onclick=()=>this.closeStats();const x=k("#btn-close-stats-top");x&&(x.onclick=()=>this.closeStats()),k("#btn-reset-stats").onclick=()=>this.resetStatsConfirm(),k("#btn-sound").onclick=()=>{this.audio.ensure(),this.audio.setMuted(!this.audio.muted),this.updateSoundBtn()},k("#btn-again").onclick=()=>this.restart(),k("#btn-menu").onclick=()=>this.toMenu(),k("#btn-revive").onclick=()=>this.revive(),k("#btn-cancel-tool").onclick=()=>this.cancelTool(),this.dom.tools.forEach(S=>S.onclick=()=>this.useTool(S.dataset.tool)),k("#btn-add-custom").onclick=()=>this.addCustom(),k("#btn-upload").onclick=()=>k("#file-upload").click(),k("#file-upload").onchange=S=>this.uploadImage(S),k("#btn-reset-patterns").onclick=()=>{L_(),this.applyBack(),this.renderSettings()},k("#btn-upload-back").onclick=()=>k("#file-upload-back").click(),k("#file-upload-back").onchange=S=>this.uploadBack(S),this.dom.customLabel.addEventListener("keydown",S=>{S.key==="Enter"&&this.addCustom()});const R=this.dom.canvas;R.addEventListener("pointerdown",S=>{this.down={x:S.clientX,y:S.clientY},this.audio.ensure()}),R.addEventListener("pointerup",S=>{if(!this.down)return;const A=Math.hypot(S.clientX-this.down.x,S.clientY-this.down.y);this.down=null,A<12&&this.onTap(S.clientX,S.clientY)}),R.addEventListener("pointermove",S=>{this.pointer={x:S.clientX,y:S.clientY},this.pointerDirty=!0}),R.addEventListener("pointerleave",()=>{this.pointer=null,this.board.setHovered(null)}),window.addEventListener("resize",()=>{this.layoutSlot(),this.updateOrientationHint(),this.updateVibrateBtn(),this.mode==="tetris"&&this.tetris&&this.tetris.layout(),this.mode==="game2048"&&this.game2048&&this.game2048.layout(),this.mode==="stack"&&this.stack&&this.stack.layout(),clearTimeout(this.resizeTimer),this.resizeTimer=setTimeout(()=>this.onResizeSettled(),350)}),window.addEventListener("orientationchange",()=>{setTimeout(()=>this.updateOrientationHint(),150)}),document.addEventListener("pointerdown",S=>{if(!this.capturingKey)return;const A=S.target;A&&typeof A.closest=="function"&&A.closest(".keybind-btn")||this.endKeyCapture()},!0),window.addEventListener("keydown",S=>{if(this.capturingKey){S.preventDefault();const A=this.capturingKey,I=S.code;if(I==="Escape"){this.endKeyCapture();return}if(!uu(I))return;const T=ao.find(V=>V.id!==A&&this.tetrisSettings.keys[V.id]===I);if(T){this.toast(`「${Ui(I)}」已经绑定给「${T.name}」，请换一个按键`,1600),this.endKeyCapture();return}const b=Pb[A],P=Ui(this.tetrisSettings.keys[A]);this.capturingKey=null,this.commitTetrisSettings({keys:{[A]:I}}),this.toast(`${b.icon} ${b.name}：${P} → ${Ui(I)}`,1400);return}if(S.key==="Escape"){this.activeTool?this.cancelTool():this.state==="playing"?this.pause():this.dom.settings.classList.contains("hidden")?this.dom.statsModal.classList.contains("hidden")?this.dom.customModal.classList.contains("hidden")?this.dom.tetrisSettingsModal&&!this.dom.tetrisSettingsModal.classList.contains("hidden")?this.closeTetrisSettings():this.dom.game2048SettingsModal&&!this.dom.game2048SettingsModal.classList.contains("hidden")?this.closeG2048Settings():this.state==="paused"?this.resume():this.state==="menu"&&this.inMore?this.backHome():this.state==="menu"&&this.setupMode&&this.setupBack():this.closeCustom():this.closeStats():this.closeSettings();return}if(this.mode==="game2048"&&this.state==="playing"){if(S.code==="KeyZ"){S.preventDefault(),this.game2048Undo();return}const I={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",KeyA:"left",KeyD:"right",KeyW:"up",KeyS:"down"}[S.code];I&&(S.preventDefault(),this.game2048Input(I));return}if(this.mode==="stack"&&this.state==="playing"){(S.code==="Space"||S.code==="Enter"||S.code==="ArrowDown")&&(S.preventDefault(),S.repeat||this.stackDrop());return}if(this.mode==="tetris"&&this.state==="playing"){const A=this.tetrisSettings.keys,I=Object.keys(A).find(T=>A[T]===S.code);if(I){if(S.preventDefault(),I==="rotate"&&S.repeat)return;this.tetrisInput(I)}}})}}const ha=r=>440*2**((r-69)/12),da={green:{name:"竹风小调",bpm:82,wave:"triangle",filter:0,noteDur:.32,noteGain:.115,steps:[72,null,76,79,76,null,74,72,69,null,72,74,76,null,72,null,72,76,79,81,79,76,74,null,72,null,69,72,74,76,72,null,79,null,81,84,81,79,76,null,74,null,76,79,76,74,72,null,69,72,74,76,74,72,69,null,67,null,69,72,74,72,69,null,67,null,72,74,76,74,72,69,67,null,69,72,74,null,72,null,69,72,76,79,76,74,72,null,69,null,67,69,72,null,69,null,72,null,76,79,76,null,74,76,72,null,74,76,79,null,76,null,72,76,79,81,79,76,74,76,72,null,69,72,74,76,72,null,79,81,84,81,79,76,74,null,76,null,74,72,69,null,72,null,74,72,69,67,69,72,74,76,72,null,69,72,72,null,null,null],bass:[48,null,null,null,55,null,null,null,45,null,null,null,52,null,null,null,41,null,null,null,48,null,null,null,43,null,null,null,50,null,null,null],bassWave:"sine",bassDur:.5,bassGain:.1,pads:[[48,55,64],[45,52,60],[41,48,57],[43,50,59]],padSpan:8,padWave:"sine",padGain:.024,padAttack:.45},wood:{name:"木韵古筝",bpm:66,wave:"triangle",filter:1500,noteDur:.42,noteGain:.135,steps:[62,null,65,67,69,null,67,65,62,null,65,67,69,67,65,null,63,null,65,67,69,null,72,69,67,null,65,62,62,null,null,null,69,null,72,74,72,69,67,null,65,null,67,69,72,null,69,null,67,null,65,67,69,67,65,62,63,null,65,63,62,null,null,null,74,null,72,69,67,null,65,67,69,null,72,74,72,null,69,null,67,null,69,67,65,67,62,null,60,null,62,65,67,null,65,null,62,null,65,67,69,null,72,69,67,65,67,69,72,69,67,null,65,null,63,65,62,null,60,62,65,null,63,62,62,null,null,null],bass:[50,null,null,null,null,null,null,null,46,null,null,null,null,null,null,null,41,null,null,null,null,null,null,null,48,null,null,null,null,null,null,null],bassWave:"sine",bassDur:.65,bassGain:.1,pads:[[50,57,62,65],[46,53,58,62],[41,48,53,57],[48,55,60,64]],padSpan:8,padWave:"sine",padGain:.026,padAttack:.6},night:{name:"夜场霓虹",bpm:88,wave:"sawtooth",filter:720,noteDur:.24,noteGain:.055,steps:[57,null,60,64,69,null,64,60,57,null,60,64,67,null,64,null,57,60,64,67,69,67,64,60,57,null,55,57,60,null,57,null,62,null,64,67,69,null,72,69,67,null,64,62,60,null,62,null,64,67,69,72,69,67,64,null,62,null,60,62,64,null,60,null,69,null,72,76,74,72,69,67,64,null,67,69,72,null,69,null,67,64,62,60,62,null,64,67,64,null,60,57,60,null,null,null,57,null,60,64,69,67,64,60,57,null,60,64,67,69,64,null,57,60,64,67,69,72,69,67,64,null,62,60,57,null,null,null,62,null,64,67,69,null,72,74,72,null,69,67,64,null,62,null,60,62,64,67,69,null,67,64,62,null,60,57,57,null,null,null],bass:[45,null,null,null,52,null,null,null,41,null,null,null,48,null,null,null,48,null,null,null,55,null,null,null,43,null,null,null,50,null,null,null],bassWave:"sine",bassDur:.45,bassGain:.11,pads:[[57,60,64],[53,57,60],[55,60,64],[55,59,62]],padSpan:8,padWave:"sine",padGain:.034,padAttack:.5}};class _M{constructor(t){this.fx=t,this.theme="green",this.enabled=!0,this.volume=.5,this.tracks=[],this.index=0,this.mode=null,this.timer=null,this.gain=null,this.step=0,this.nextTime=0,this.el=null,this.currentUrl=null,this.onChange=null,this.hidden=typeof document<"u"&&document.visibilityState==="hidden",typeof document<"u"&&document.addEventListener("visibilitychange",()=>{this.hidden=document.visibilityState==="hidden",this.refresh()})}setTheme(t){da[t]&&(this.theme=t,this.mode==="builtin"&&this.timer&&(this.stopBuiltin(),this.startBuiltin()),this.notify())}setEnabled(t){this.enabled=!!t,this.refresh(),this.notify()}setVolume(t){const e=Number(t);this.volume=Number.isFinite(e)?Math.max(0,Math.min(1,e)):.5,this.applyVolume()}applyVolume(){this.el&&(this.el.volume=this.volume),this.gain&&(this.gain.gain.value=this.volume)}setTracks(t){this.tracks=Array.isArray(t)?t:[],this.tracks.length?this.index>=this.tracks.length&&(this.index=0):this.index=0,this.currentUrl=null,this.refresh(),this.notify()}playIndex(t){this.tracks.length&&(this.index=(t%this.tracks.length+this.tracks.length)%this.tracks.length,this.currentUrl=null,this.enabled&&!this.hidden?(this.stopBuiltin(),this.mode="tracks",this.playTrackNow(!0)):this.refresh(),this.notify())}get currentTrack(){return this.tracks.length?this.tracks[this.index%this.tracks.length]:null}notify(){this.onChange&&this.onChange()}onContextRunning(){this.refresh(),this.notify()}refresh(){if(!this.enabled||this.hidden){this.stopBuiltin(),this.stopTrackPlayer();return}this.tracks.length?(this.stopBuiltin(),this.mode="tracks",this.startTrackPlayer()):(this.stopTrackPlayer(),this.mode="builtin",this.startBuiltin())}ensureAudioEl(){if(this.el)return;const t=new Audio;t.preload="auto",this.el=t,t.addEventListener("ended",()=>{this.tracks.length&&(this.index=(this.index+1)%this.tracks.length,this.currentUrl=null,this.playTrackNow(!0))});let e=0;t.addEventListener("playing",()=>{e=0}),t.addEventListener("error",()=>{!this.tracks.length||e>=this.tracks.length||(e++,this.index=(this.index+1)%this.tracks.length,this.currentUrl=null,this.playTrackNow(!0))})}startTrackPlayer(){if(!this.tracks.length)return;this.ensureAudioEl();const t=this.currentTrack;if(t&&(this.currentUrl!==t.url&&(this.currentUrl=t.url,this.el.src=t.url),this.el.volume=this.volume,this.el.paused)){const e=this.el.play();e&&e.catch&&e.catch(()=>{})}}playTrackNow(t=!1){if(!this.tracks.length)return;this.ensureAudioEl();const e=this.currentTrack;if(!e)return;if(this.currentUrl!==e.url)this.currentUrl=e.url,this.el.src=e.url;else if(t)try{this.el.currentTime=0}catch{}this.el.volume=this.volume;const i=this.el.play();i&&i.catch&&i.catch(()=>{})}stopTrackPlayer(){this.el&&!this.el.paused&&this.el.pause()}startBuiltin(){const e=this.fx.ctx;this.mode="builtin",!(!e||e.state!=="running"||!this.enabled||this.hidden||this.tracks.length)&&(this.timer||(this.gain||(this.gain=e.createGain(),this.gain.gain.value=this.volume,this.gain.connect(e.destination)),this.step=0,this.nextTime=e.currentTime+.08,this.timer=setInterval(()=>this.schedule(),100),this.schedule()))}stopBuiltin(){this.timer&&(clearInterval(this.timer),this.timer=null)}schedule(){const t=this.fx.ctx;if(!t||t.state!=="running"||!this.gain)return;const e=da[this.theme]||da.green,i=60/e.bpm/2;this.nextTime<t.currentTime-.3&&(this.nextTime=t.currentTime+.05);let n=0;for(;this.nextTime<t.currentTime+.35&&n++<8;)this.playStep(e,this.step,this.nextTime,i),this.step=(this.step+1)%e.steps.length,this.nextTime+=i}playStep(t,e,i,n){var a,l;const s=t.steps[e%t.steps.length];s!=null&&this.note(ha(s),i,t.noteDur,t.noteGain,t.wave,t.filter);const o=(a=t.bass)==null?void 0:a[e%t.bass.length];if(o!=null&&this.note(ha(o),i,t.bassDur,t.bassGain,t.bassWave,0),(l=t.pads)!=null&&l.length&&t.padSpan&&e%t.padSpan===0){const c=t.pads[Math.floor(e/t.padSpan)%t.pads.length],h=t.padSpan*n*1.04;for(const d of c)this.note(ha(d),i,h,t.padGain,t.padWave||"sine",0,t.padAttack||.45)}}note(t,e,i,n,s,o,a=.025){const l=this.fx.ctx;if(!l||!this.gain)return;const c=l.createOscillator(),h=l.createGain();if(c.type=s,c.frequency.setValueAtTime(t,e),h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(n,e+Math.min(a,i*.4)),h.gain.exponentialRampToValueAtTime(1e-4,e+i),o){const d=l.createBiquadFilter();d.type="lowpass",d.frequency.value=o,c.connect(h).connect(d).connect(this.gain)}else c.connect(h).connect(this.gain);c.start(e),c.stop(e+i+.03)}}const ua={green:{pitch:1,pick:{wave:"triangle",dur:.09,gain:.15,slide:260},match:{notes:[523,659,784],wave:"sine",dur:.16,gain:.16,step:.06},impact:{freq:170,wave:"triangle",dur:.16,gain:.22,slide:-90,noise:.09,notes:[784,1175],noteGain:.075,step:.045},coin:{notes:[1320,1760],wave:"square",gain:.06,dur:.07,lastDur:.14,step:.06},tool:{wave:"triangle",freq:880,dur:.08,gain:.12,slide:200},error:{wave:"square",freq:200,dur:.14,gain:.08},fail:{notes:[392,330,262,196],wave:"triangle",dur:.3,gain:.14,step:.16},win:{notes:[523,659,784,1047,784,1047,1319],wave:"triangle",dur:.25,gain:.14,step:.11},fireWave:"sawtooth",flipWave:"square",flipFrom:2e3,flipTo:600,noise:1,click:!1,echo:!1},wood:{pitch:.84,pick:{wave:"sine",dur:.1,gain:.17,slide:190},match:{notes:[392,523,659],wave:"triangle",dur:.2,gain:.15,step:.075},impact:{freq:130,wave:"triangle",dur:.18,gain:.22,slide:-70,noise:.1,notes:[660,990],noteGain:.08,step:.05},coin:{notes:[988,1319],wave:"triangle",gain:.1,dur:.09,lastDur:.16,step:.08},tool:{wave:"sine",freq:660,dur:.1,gain:.14,slide:160},error:{wave:"sine",freq:185,dur:.16,gain:.11},fail:{notes:[330,294,247,196],wave:"triangle",dur:.34,gain:.14,step:.17},win:{notes:[392,523,659,784,659,784,1047],wave:"triangle",dur:.26,gain:.14,step:.12},fireWave:"triangle",flipWave:"triangle",flipFrom:1500,flipTo:450,noise:.9,click:!0,echo:!1},night:{pitch:.78,pick:{wave:"sine",dur:.12,gain:.16,slide:120},match:{notes:[392,494,587],wave:"sine",dur:.26,gain:.15,step:.08},impact:{freq:110,wave:"sine",dur:.2,gain:.24,slide:-60,noise:.07,notes:[587,880],noteGain:.07,step:.05},coin:{notes:[1047,1319],wave:"sine",gain:.1,dur:.1,lastDur:.2,step:.07},tool:{wave:"sine",freq:740,dur:.12,gain:.13,slide:100},error:{wave:"sawtooth",freq:150,dur:.18,gain:.06},fail:{notes:[349,311,262,196],wave:"sine",dur:.38,gain:.14,step:.18},win:{notes:[440,554,659,880,659,880,1109],wave:"sine",dur:.3,gain:.14,step:.13},fireWave:"sawtooth",flipWave:"sine",flipFrom:1800,flipTo:500,noise:.8,click:!1,echo:!0}};class xM{constructor(){this.ctx=null,this.sfxGain=null,this.muted=localStorage.getItem("ddp.mute")==="1",this.sfxVolume=.85,this.theme="green",this.bgm=new _M(this)}ensure(){let t=!1;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.sfxGain=this.ctx.createGain(),this.sfxGain.connect(this.ctx.destination),this.applySfxGain(),t=!0}this.ctx.state==="suspended"?this.ctx.resume().then(()=>this.bgm.onContextRunning()).catch(()=>{}):t&&this.bgm.onContextRunning()}applySfxGain(){this.sfxGain&&(this.sfxGain.gain.value=this.muted?0:this.sfxVolume)}setMuted(t){this.muted=!!t;try{localStorage.setItem("ddp.mute",this.muted?"1":"0")}catch{}return this.applySfxGain(),this.muted}toggle(){return this.setMuted(!this.muted)}setSfxVolume(t){const e=Number(t);this.sfxVolume=Number.isFinite(e)?Math.max(0,Math.min(1,e)):.85,this.applySfxGain()}setTheme(t){this.theme=ua[t]?t:"green",this.bgm.setTheme(this.theme)}tone(t,e,{type:i="sine",gain:n=.18,at:s=0,slide:o=0}={}){const a=this.ctx;if(!a||!this.sfxGain)return;const l=a.currentTime+s,c=a.createOscillator(),h=a.createGain();c.type=i,c.frequency.setValueAtTime(t,l),o&&c.frequency.exponentialRampToValueAtTime(Math.max(30,t+o),l+e),h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(n,l+.01),h.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(h).connect(this.sfxGain),c.start(l),c.stop(l+e+.02)}noise(t,{gain:e=.15,at:i=0,from:n=800,to:s=3e3}={}){const o=this.ctx;if(!o||!this.sfxGain)return;const a=o.currentTime+i,l=Math.floor(o.sampleRate*t),c=o.createBuffer(1,l,o.sampleRate),h=c.getChannelData(0);for(let g=0;g<l;g++)h[g]=Math.random()*2-1;const d=o.createBufferSource();d.buffer=c;const u=o.createBiquadFilter();u.type="bandpass",u.Q.value=.8,u.frequency.setValueAtTime(n,a),u.frequency.exponentialRampToValueAtTime(s,a+t);const f=o.createGain();f.gain.setValueAtTime(e,a),f.gain.exponentialRampToValueAtTime(1e-4,a+t),d.connect(u).connect(f).connect(this.sfxGain),d.start(a)}play(t,e={}){if(this.muted||(this.ensure(),!this.ctx))return;const i=ua[this.theme]||ua.green,n=Math.max(0,Math.round(Number(e.combo)||0)),s=n>1?Math.pow(2,Math.min(10,(n-1)*2)/12):1,o=l=>l*i.pitch*s,a=(l,c={})=>{l.notes.forEach((h,d)=>{const u=d===l.notes.length-1,f=c.gainScale?l.gain*c.gainScale:l.gain;this.tone(o(h),u?l.lastDur??l.dur:l.dur,{type:l.wave,gain:f,at:(c.at??0)+d*l.step}),i.echo&&d===l.notes.length-1&&this.tone(o(h),(l.lastDur??l.dur)*1.2,{type:l.wave,gain:f*.35,at:(c.at??0)+d*l.step+.11})})};switch(t){case"pick":this.tone(o(520),i.pick.dur,{type:i.pick.wave,gain:i.pick.gain,slide:i.pick.slide}),i.click&&this.noise(.035,{gain:.05,from:1500,to:500}),i.echo&&this.tone(o(520)*1.5,i.pick.dur,{type:i.pick.wave,gain:i.pick.gain*.35,at:.08});break;case"match":a(i.match),i.click&&this.noise(.05,{gain:.06,from:1200,to:400});break;case"impact":{const l=i.impact;this.tone(l.freq*i.pitch,l.dur,{type:l.wave,gain:l.gain,slide:l.slide}),this.noise(l.dur*.7,{gain:l.noise*i.noise,from:1800,to:250}),l.notes.forEach((c,h)=>{this.tone(o(c),.11,{type:i.match.wave,gain:l.noteGain,at:.015+h*l.step})}),i.echo&&this.tone(o(l.notes[l.notes.length-1])*1.4,.14,{type:i.match.wave,gain:l.noteGain*.4,at:.015+l.notes.length*l.step+.06});break}case"coin":a(i.coin);break;case"tool":this.tone(i.tool.freq*i.pitch,i.tool.dur,{type:i.tool.wave,gain:i.tool.gain,slide:i.tool.slide}),i.click&&this.noise(.04,{gain:.05,from:1300,to:500}),i.echo&&this.tone(i.tool.freq*i.pitch*1.5,i.tool.dur,{type:i.tool.wave,gain:i.tool.gain*.35,at:.09});break;case"fire":this.tone(400,.18,{type:i.fireWave,gain:.1,slide:500}),this.noise(.25,{gain:.08*i.noise});break;case"flip":this.noise(.12,{gain:.08*i.noise,from:i.flipFrom,to:i.flipTo}),this.tone(300,.06,{type:i.flipWave,gain:.05});break;case"shuffle":this.noise(.6,{gain:.18*i.noise,from:300,to:2500});break;case"error":this.tone(o(i.error.freq),i.error.dur,{type:i.error.wave,gain:i.error.gain});break;case"fail":a(i.fail);break;case"win":a(i.win);break}}}const al=r=>document.querySelector(r),yM=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0;function bM(){const r=al("#btn-install"),t=al("#install-hint");if(!r||!t)return;let e=null;window.addEventListener("beforeinstallprompt",s=>{s.preventDefault(),e=s,r.classList.remove("hidden")}),r.onclick=async()=>{e&&(await e.prompt(),await e.userChoice,e=null,r.classList.add("hidden"))},window.addEventListener("appinstalled",()=>t.classList.add("hidden"));const i=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,n=/\bSafari\b/.test(navigator.userAgent)&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(navigator.userAgent);i&&n&&!yM()&&t.classList.remove("hidden")}function MM(){const r=al("#btn-fullscreen"),t=document.documentElement,e=t.requestFullscreen||t.webkitRequestFullscreen,i=document.exitFullscreen||document.webkitExitFullscreen;if(!r||!matchMedia("(pointer: coarse)").matches||!e)return;const n=()=>document.fullscreenElement||document.webkitFullscreenElement,s=()=>{const l=e.call(t);l&&typeof l.then=="function"&&l.then(()=>{var c,h,d;try{(d=(h=(c=screen.orientation)==null?void 0:c.lock)==null?void 0:h.call(c,"portrait"))==null||d.catch(()=>{})}catch{}}).catch(()=>{})},o=()=>{r.textContent=n()?"⤡ 退出全屏":"⤢ 全屏"};document.addEventListener("fullscreenchange",o),document.addEventListener("webkitfullscreenchange",o),r.onclick=()=>n()?i.call(document):s(),o(),r.classList.remove("hidden");const a=l=>{l.target instanceof Element&&l.target.closest("#btn-install")||(document.removeEventListener("click",a,!0),n()||s())};document.addEventListener("click",a,!0)}function bu(){bM(),MM()}const SM=document.getElementById("scene"),wM=document.getElementById("board-area"),Mu=new p_(SM,()=>({left:0,top:0,right:window.innerWidth,bottom:window.innerHeight})),Su=new xM,Fl=new vM(Mu,Su,wM);window.__game=Fl;bu();window.__pwa=bu;const uo=()=>{Su.ensure(),window.removeEventListener("pointerdown",uo,!0),window.removeEventListener("keydown",uo,!0)};window.addEventListener("pointerdown",uo,!0);window.addEventListener("keydown",uo,!0);if("serviceWorker"in navigator){const r=!!navigator.serviceWorker.controller,t=document.getElementById("update-toast"),e=document.getElementById("btn-update-reload"),i=document.getElementById("btn-update-dismiss");let n=!1;const s=()=>{!r||n||!t||(n=!0,t.classList.remove("hidden"))};e&&(e.onclick=()=>location.reload()),i&&(i.onclick=()=>{t&&t.classList.add("hidden")}),navigator.serviceWorker.addEventListener("controllerchange",s);const o=()=>navigator.serviceWorker.register("/sw.js").then(a=>{a.update().catch(()=>{}),a.waiting&&navigator.serviceWorker.controller&&s(),a.addEventListener("updatefound",()=>{const l=a.installing;l&&l.addEventListener("statechange",()=>{l.state==="installed"&&navigator.serviceWorker.controller&&s()})})}).catch(()=>{});document.readyState==="complete"?o():window.addEventListener("load",o,{once:!0})}x_().finally(()=>Fl.init());let Kh=performance.now();function wu(r){requestAnimationFrame(wu);const t=Math.min(.1,(r-Kh)/1e3);Kh=r,Fl.update(t,r),Mu.render()}requestAnimationFrame(wu);
