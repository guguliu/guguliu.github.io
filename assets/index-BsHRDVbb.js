(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bl="170",yf=0,Cc=1,_f=2,Ud=1,Fd=2,Vi=3,vn=0,ke=1,ti=2,mn=0,_s=1,za=2,Rc=3,Pc=4,xf=5,Dn=100,Mf=101,bf=102,Sf=103,wf=104,Ef=200,Tf=201,Af=202,Cf=203,Ha=204,Ga=205,Rf=206,Pf=207,Lf=208,If=209,Df=210,Nf=211,Uf=212,Ff=213,kf=214,Va=0,Wa=1,qa=2,ws=3,$a=4,Xa=5,Ya=6,ja=7,kd=0,Bf=1,Of=2,gn=0,zf=1,Hf=2,Gf=3,Vf=4,Wf=5,qf=6,Ol=7,Bd=300,Es=301,Ts=302,Ka=303,Za=304,Fr=306,br=1e3,kn=1001,Ja=1002,gi=1003,$f=1004,Ao=1005,fi=1006,Vr=1007,fn=1008,Ji=1009,Od=1010,zd=1011,lo=1012,zl=1013,On=1014,$i=1015,po=1016,Hl=1017,Gl=1018,As=1020,Hd=35902,Gd=1021,Vd=1022,pi=1023,Wd=1024,qd=1025,xs=1026,Cs=1027,$d=1028,Vl=1029,Xd=1030,Wl=1031,ql=1033,dr=33776,ur=33777,fr=33778,pr=33779,Qa=35840,tl=35841,el=35842,il=35843,nl=36196,sl=37492,ol=37496,rl=37808,al=37809,ll=37810,cl=37811,hl=37812,dl=37813,ul=37814,fl=37815,pl=37816,ml=37817,gl=37818,vl=37819,yl=37820,_l=37821,mr=36492,xl=36494,Ml=36495,Yd=36283,bl=36284,Sl=36285,wl=36286,Xf=3200,Yf=3201,jd=0,jf=1,dn="",Le="srgb",Ls="srgb-linear",kr="linear",ne="srgb",qn=7680,Lc=519,Kf=512,Zf=513,Jf=514,Kd=515,Qf=516,tp=517,ep=518,ip=519,El=35044,Ic="300 es",Xi=2e3,Sr=2001;class Is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Dc=1234567;const oo=Math.PI/180,co=180/Math.PI;function ji(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(De[o&255]+De[o>>8&255]+De[o>>16&255]+De[o>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]).toLowerCase()}function Ce(o,t,e){return Math.max(t,Math.min(e,o))}function $l(o,t){return(o%t+t)%t}function np(o,t,e,i,n){return i+(o-t)*(n-i)/(e-t)}function sp(o,t,e){return o!==t?(e-o)/(t-o):0}function ro(o,t,e){return(1-e)*o+e*t}function op(o,t,e,i){return ro(o,t,1-Math.exp(-e*i))}function rp(o,t=1){return t-Math.abs($l(o,t*2)-t)}function ap(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*(3-2*o))}function lp(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*o*(o*(o*6-15)+10))}function cp(o,t){return o+Math.floor(Math.random()*(t-o+1))}function hp(o,t){return o+Math.random()*(t-o)}function dp(o){return o*(.5-Math.random())}function up(o){o!==void 0&&(Dc=o);let t=Dc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fp(o){return o*oo}function pp(o){return o*co}function mp(o){return(o&o-1)===0&&o!==0}function gp(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function vp(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function yp(o,t,e,i,n){const s=Math.cos,r=Math.sin,a=s(e/2),l=r(e/2),c=s((t+i)/2),h=r((t+i)/2),d=s((t-i)/2),u=r((t-i)/2),f=s((i-t)/2),g=r((i-t)/2);switch(n){case"XYX":o.set(a*h,l*d,l*u,a*c);break;case"YZY":o.set(l*u,a*h,l*d,a*c);break;case"ZXZ":o.set(l*d,l*u,a*h,a*c);break;case"XZX":o.set(a*h,l*g,l*f,a*c);break;case"YXY":o.set(l*f,a*h,l*g,a*c);break;case"ZYZ":o.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function ui(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ie(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Tl={DEG2RAD:oo,RAD2DEG:co,generateUUID:ji,clamp:Ce,euclideanModulo:$l,mapLinear:np,inverseLerp:sp,lerp:ro,damp:op,pingpong:rp,smoothstep:ap,smootherstep:lp,randInt:cp,randFloat:hp,randFloatSpread:dp,seededRandom:up,degToRad:fp,radToDeg:pp,isPowerOfTwo:mp,ceilPowerOfTwo:gp,floorPowerOfTwo:vp,setQuaternionFromProperEuler:yp,normalize:ie,denormalize:ui};class Tt{constructor(t=0,e=0){Tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,i,n,s,r,a,l,c){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,a,l,c)}set(t,e,i,n,s,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],v=n[0],m=n[3],p=n[6],y=n[1],x=n[4],_=n[7],R=n[2],T=n[5],C=n[8];return s[0]=r*v+a*y+l*R,s[3]=r*m+a*x+l*T,s[6]=r*p+a*_+l*C,s[1]=c*v+h*y+d*R,s[4]=c*m+h*x+d*T,s[7]=c*p+h*_+d*C,s[2]=u*v+f*y+g*R,s[5]=u*m+f*x+g*T,s[8]=u*p+f*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-i*s*h+i*a*l+n*s*c-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*r-a*c,u=a*l-h*s,f=c*s-r*l,g=e*d+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(n*c-h*i)*v,t[2]=(a*i-n*r)*v,t[3]=u*v,t[4]=(h*e-n*l)*v,t[5]=(n*s-a*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(r*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-n*c,n*l,-n*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wr.makeScale(t,e)),this}rotate(t){return this.premultiply(Wr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wr=new kt;function Zd(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function wr(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function _p(){const o=wr("canvas");return o.style.display="block",o}const Nc={};function eo(o){o in Nc||(Nc[o]=!0,console.warn(o))}function xp(o,t,e){return new Promise(function(i,n){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:n();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Mp(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bp(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Kt={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(o,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(o.r=Ki(o.r),o.g=Ki(o.g),o.b=Ki(o.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(o.applyMatrix3(this.spaces[t].toXYZ),o.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(o.r=Ms(o.r),o.g=Ms(o.g),o.b=Ms(o.b))),o},fromWorkingColorSpace:function(o,t){return this.convert(o,this.workingColorSpace,t)},toWorkingColorSpace:function(o,t){return this.convert(o,t,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===dn?kr:this.spaces[o].transfer},getLuminanceCoefficients:function(o,t=this.workingColorSpace){return o.fromArray(this.spaces[t].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,t,e){return o.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function Ki(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Ms(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const Uc=[.64,.33,.3,.6,.15,.06],Fc=[.2126,.7152,.0722],kc=[.3127,.329],Bc=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[Ls]:{primaries:Uc,whitePoint:kc,transfer:kr,toXYZ:Bc,fromXYZ:Oc,luminanceCoefficients:Fc,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:Uc,whitePoint:kc,transfer:ne,toXYZ:Bc,fromXYZ:Oc,luminanceCoefficients:Fc,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}});let $n;class Sp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$n===void 0&&($n=wr("canvas")),$n.width=t.width,$n.height=t.height;const i=$n.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=$n}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=wr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=Ki(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wp=0;class Jd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=ji(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,a=n.length;r<a;r++)n[r].isDataTexture?s.push(qr(n[r].image)):s.push(qr(n[r]))}else s=qr(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function qr(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Sp.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ep=0;class Be extends Is{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,i=kn,n=kn,s=fi,r=fn,a=pi,l=Ji,c=Be.DEFAULT_ANISOTROPY,h=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=ji(),this.name="",this.source=new Jd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case br:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case br:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Bd;Be.DEFAULT_ANISOTROPY=1;class se{constructor(t=0,e=0,i=0,n=1){se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,_=(f+1)/2,R=(p+1)/2,T=(h+u)/4,C=(d+v)/4,I=(g+m)/4;return x>_&&x>R?x<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(x),n=T/i,s=C/i):_>R?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=T/n,s=I/n):R<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(R),i=C/s,n=I/s),this.set(i,n,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tp extends Is{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Be(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Jd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends Tp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Qd extends Be{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=gi,this.minFilter=gi,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ap extends Be{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=gi,this.minFilter=gi,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}let Ci=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,a){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3];const u=s[r+0],f=s[r+1],g=s[r+2],v=s[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==u||c!==f||h!==g){let m=1-a;const p=l*u+c*f+h*g+d*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const R=Math.sqrt(x),T=Math.atan2(R,p*y);m=Math.sin(m*T)/R,a=Math.sin(a*T)/R}const _=a*y;if(l=l*m+u*_,c=c*m+f*_,h=h*m+g*_,d=d*m+v*_,m===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,r){const a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[r],u=s[r+1],f=s[r+2],g=s[r+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),d=a(s/2),u=l(i/2),f=l(n/2),g=l(s/2);switch(r){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-n)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+r)/f,this._z=(s+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(s-c)/f,this._x=(n+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(r-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*a+n*c-s*l,this._y=n*h+r*l+s*a-i*c,this._z=s*h+r*c+i*l-n*a,this._w=r*h-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,r=this._w;let a=r*t._w+i*t._x+n*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=n,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=r*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*n-a*i),h=2*(a*e-s*n),d=2*(s*i-r*e);return this.x=e+l*c+r*d-a*h,this.y=i+l*h+a*c-s*d,this.z=n+l*d+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=n*l-s*a,this.y=s*r-i*l,this.z=i*a-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $r.copy(this).projectOnVector(t),this.sub($r)}reflect(t){return this.sub($r.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $r=new U,zc=new Ci;class mo{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,ai):ai.fromBufferAttribute(s,r),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Co.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Co.copy(i.boundingBox)),Co.applyMatrix4(t.matrixWorld),this.union(Co)}const n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),Ro.subVectors(this.max,ks),Xn.subVectors(t.a,ks),Yn.subVectors(t.b,ks),jn.subVectors(t.c,ks),sn.subVectors(Yn,Xn),on.subVectors(jn,Yn),Sn.subVectors(Xn,jn);let e=[0,-sn.z,sn.y,0,-on.z,on.y,0,-Sn.z,Sn.y,sn.z,0,-sn.x,on.z,0,-on.x,Sn.z,0,-Sn.x,-sn.y,sn.x,0,-on.y,on.x,0,-Sn.y,Sn.x,0];return!Xr(e,Xn,Yn,jn,Ro)||(e=[1,0,0,0,1,0,0,0,1],!Xr(e,Xn,Yn,jn,Ro))?!1:(Po.crossVectors(sn,on),e=[Po.x,Po.y,Po.z],Xr(e,Xn,Yn,jn,Ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Li=[new U,new U,new U,new U,new U,new U,new U,new U],ai=new U,Co=new mo,Xn=new U,Yn=new U,jn=new U,sn=new U,on=new U,Sn=new U,ks=new U,Ro=new U,Po=new U,wn=new U;function Xr(o,t,e,i,n){for(let s=0,r=o.length-3;s<=r;s+=3){wn.fromArray(o,s);const a=n.x*Math.abs(wn.x)+n.y*Math.abs(wn.y)+n.z*Math.abs(wn.z),l=t.dot(wn),c=e.dot(wn),h=i.dot(wn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Cp=new mo,Bs=new U,Yr=new U;class Xl{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Cp.setFromPoints(t).getCenter(i);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);const e=Bs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Bs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(Yr)),this.expandByPoint(Bs.copy(t.center).sub(Yr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ii=new U,jr=new U,Lo=new U,rn=new U,Kr=new U,Io=new U,Zr=new U;let tu=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){jr.copy(t).add(e).multiplyScalar(.5),Lo.copy(e).sub(t).normalize(),rn.copy(this.origin).sub(jr);const s=t.distanceTo(e)*.5,r=-this.direction.dot(Lo),a=rn.dot(this.direction),l=-rn.dot(Lo),c=rn.lengthSq(),h=Math.abs(1-r*r);let d,u,f,g;if(h>0)if(d=r*l-a,u=r*a-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,f=d*(d+r*u+2*a)+u*(r*d+u+2*l)+c}else u=s,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(r*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=r>0?-s:s,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(jr).addScaledVector(Lo,u),f}intersectSphere(t,e){Ii.subVectors(t.center,this.origin);const i=Ii.dot(this.direction),n=Ii.dot(Ii)-i*i,s=t.radius*t.radius;if(n>s)return null;const r=Math.sqrt(s-n),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,i,n,s){Kr.subVectors(e,t),Io.subVectors(i,t),Zr.crossVectors(Kr,Io);let r=this.direction.dot(Zr),a;if(r>0){if(n)return null;a=1}else if(r<0)a=-1,r=-r;else return null;rn.subVectors(this.origin,t);const l=a*this.direction.dot(Io.crossVectors(rn,Io));if(l<0)return null;const c=a*this.direction.dot(Kr.cross(rn));if(c<0||l+c>r)return null;const h=-a*rn.dot(Zr);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class le{constructor(t,e,i,n,s,r,a,l,c,h,d,u,f,g,v,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,a,l,c,h,d,u,f,g,v,m)}set(t,e,i,n,s,r,a,l,c,h,d,u,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Kn.setFromMatrixColumn(t,0).length(),s=1/Kn.setFromMatrixColumn(t,1).length(),r=1/Kn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=r*h,f=r*d,g=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u+v*a,e[4]=g*a-f,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=v+u*a,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u-v*a,e[4]=-r*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=v-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,f=r*d,g=a*h,v=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+f,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=r*l,f=r*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=r*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rp,t,Pp)}lookAt(t,e,i){const n=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),an.crossVectors(i,We),an.lengthSq()===0&&(Math.abs(i.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),an.crossVectors(i,We)),an.normalize(),Do.crossVectors(We,an),n[0]=an.x,n[4]=Do.x,n[8]=We.x,n[1]=an.y,n[5]=Do.y,n[9]=We.y,n[2]=an.z,n[6]=Do.z,n[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],y=i[3],x=i[7],_=i[11],R=i[15],T=n[0],C=n[4],I=n[8],w=n[12],M=n[1],L=n[5],H=n[9],A=n[13],D=n[2],F=n[6],N=n[10],X=n[14],V=n[3],K=n[7],rt=n[11],ut=n[15];return s[0]=r*T+a*M+l*D+c*V,s[4]=r*C+a*L+l*F+c*K,s[8]=r*I+a*H+l*N+c*rt,s[12]=r*w+a*A+l*X+c*ut,s[1]=h*T+d*M+u*D+f*V,s[5]=h*C+d*L+u*F+f*K,s[9]=h*I+d*H+u*N+f*rt,s[13]=h*w+d*A+u*X+f*ut,s[2]=g*T+v*M+m*D+p*V,s[6]=g*C+v*L+m*F+p*K,s[10]=g*I+v*H+m*N+p*rt,s[14]=g*w+v*A+m*X+p*ut,s[3]=y*T+x*M+_*D+R*V,s[7]=y*C+x*L+_*F+R*K,s[11]=y*I+x*H+_*N+R*rt,s[15]=y*w+x*A+_*X+R*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*d-n*c*d-s*a*u+i*c*u+n*a*f-i*l*f)+v*(+e*l*f-e*c*u+s*r*u-n*r*f+n*c*h-s*l*h)+m*(+e*c*d-e*a*f-s*r*d+i*r*f+s*a*h-i*c*h)+p*(-n*a*h-e*l*d+e*a*u+n*r*d-i*r*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=d*m*c-v*u*c+v*l*f-a*m*f-d*l*p+a*u*p,x=g*u*c-h*m*c-g*l*f+r*m*f+h*l*p-r*u*p,_=h*v*c-g*d*c+g*a*f-r*v*f-h*a*p+r*d*p,R=g*d*l-h*v*l-g*a*u+r*v*u+h*a*m-r*d*m,T=e*y+i*x+n*_+s*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=y*C,t[1]=(v*u*s-d*m*s-v*n*f+i*m*f+d*n*p-i*u*p)*C,t[2]=(a*m*s-v*l*s+v*n*c-i*m*c-a*n*p+i*l*p)*C,t[3]=(d*l*s-a*u*s-d*n*c+i*u*c+a*n*f-i*l*f)*C,t[4]=x*C,t[5]=(h*m*s-g*u*s+g*n*f-e*m*f-h*n*p+e*u*p)*C,t[6]=(g*l*s-r*m*s-g*n*c+e*m*c+r*n*p-e*l*p)*C,t[7]=(r*u*s-h*l*s+h*n*c-e*u*c-r*n*f+e*l*f)*C,t[8]=_*C,t[9]=(g*d*s-h*v*s-g*i*f+e*v*f+h*i*p-e*d*p)*C,t[10]=(r*v*s-g*a*s+g*i*c-e*v*c-r*i*p+e*a*p)*C,t[11]=(h*a*s-r*d*s-h*i*c+e*d*c+r*i*f-e*a*f)*C,t[12]=R*C,t[13]=(h*v*n-g*d*n+g*i*u-e*v*u-h*i*m+e*d*m)*C,t[14]=(g*a*n-r*v*n-g*i*l+e*v*l+r*i*m-e*a*m)*C,t[15]=(r*d*n-h*a*n+h*i*l-e*d*l-r*i*u+e*a*u)*C,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,a=t.y,l=t.z,c=s*r,h=s*a;return this.set(c*r+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*r,0,c*l-n*a,h*l+n*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,c=s+s,h=r+r,d=a+a,u=s*c,f=s*h,g=s*d,v=r*h,m=r*d,p=a*d,y=l*c,x=l*h,_=l*d,R=i.x,T=i.y,C=i.z;return n[0]=(1-(v+p))*R,n[1]=(f+_)*R,n[2]=(g-x)*R,n[3]=0,n[4]=(f-_)*T,n[5]=(1-(u+p))*T,n[6]=(m+y)*T,n[7]=0,n[8]=(g+x)*C,n[9]=(m-y)*C,n[10]=(1-(u+v))*C,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=Kn.set(n[0],n[1],n[2]).length();const r=Kn.set(n[4],n[5],n[6]).length(),a=Kn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],li.copy(this);const c=1/s,h=1/r,d=1/a;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=d,li.elements[9]*=d,li.elements[10]*=d,e.setFromRotationMatrix(li),i.x=s,i.y=r,i.z=a,this}makePerspective(t,e,i,n,s,r,a=Xi){const l=this.elements,c=2*s/(e-t),h=2*s/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n);let f,g;if(a===Xi)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===Sr)f=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,r,a=Xi){const l=this.elements,c=1/(e-t),h=1/(i-n),d=1/(r-s),u=(e+t)*c,f=(i+n)*h;let g,v;if(a===Xi)g=(r+s)*d,v=-2*d;else if(a===Sr)g=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Kn=new U,li=new le,Rp=new U(0,0,0),Pp=new U(1,1,1),an=new U,Do=new U,We=new U,Hc=new le,Gc=new Ci;class ni{constructor(t=0,e=0,i=0,n=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],r=n[4],a=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ce(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gc.setFromEuler(this),this.setFromQuaternion(Gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class Yl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Lp=0;const Vc=new U,Zn=new Ci,Di=new le,No=new U,Os=new U,Ip=new U,Dp=new Ci,Wc=new U(1,0,0),qc=new U(0,1,0),$c=new U(0,0,1),Xc={type:"added"},Np={type:"removed"},Jn={type:"childadded",child:null},Jr={type:"childremoved",child:null};class Re extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new U,e=new ni,i=new Ci,n=new U(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new le},normalMatrix:{value:new kt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zn.setFromAxisAngle(t,e),this.quaternion.multiply(Zn),this}rotateOnWorldAxis(t,e){return Zn.setFromAxisAngle(t,e),this.quaternion.premultiply(Zn),this}rotateX(t){return this.rotateOnAxis(Wc,t)}rotateY(t){return this.rotateOnAxis(qc,t)}rotateZ(t){return this.rotateOnAxis($c,t)}translateOnAxis(t,e){return Vc.copy(t).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wc,t)}translateY(t){return this.translateOnAxis(qc,t)}translateZ(t){return this.translateOnAxis($c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?No.copy(t):No.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Os,No,this.up):Di.lookAt(No,Os,this.up),this.quaternion.setFromRotationMatrix(Di),n&&(Di.extractRotation(n.matrixWorld),Zn.setFromRotationMatrix(Di),this.quaternion.premultiply(Zn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xc),Jn.child=t,this.dispatchEvent(Jn),Jn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Np),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xc),Jn.child=t,this.dispatchEvent(Jn),Jn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,Ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];n.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Re.DEFAULT_UP=new U(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ci=new U,Ni=new U,Qr=new U,Ui=new U,Qn=new U,ts=new U,Yc=new U,ta=new U,ea=new U,ia=new U,na=new se,sa=new se,oa=new se;class ei{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ci.subVectors(t,e),n.cross(ci);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){ci.subVectors(n,e),Ni.subVectors(i,e),Qr.subVectors(t,e);const r=ci.dot(ci),a=ci.dot(Ni),l=ci.dot(Qr),c=Ni.dot(Ni),h=Ni.dot(Qr),d=r*c-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,g=(r*h-a*l)*u;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,i,n,s,r,a,l){return this.getBarycoord(t,e,i,n,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ui.x),l.addScaledVector(r,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(t,e,i,n,s,r){return na.setScalar(0),sa.setScalar(0),oa.setScalar(0),na.fromBufferAttribute(t,e),sa.fromBufferAttribute(t,i),oa.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(na,s.x),r.addScaledVector(sa,s.y),r.addScaledVector(oa,s.z),r}static isFrontFacing(t,e,i,n){return ci.subVectors(i,e),Ni.subVectors(t,e),ci.cross(Ni).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ci.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return ei.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let r,a;Qn.subVectors(n,i),ts.subVectors(s,i),ta.subVectors(t,i);const l=Qn.dot(ta),c=ts.dot(ta);if(l<=0&&c<=0)return e.copy(i);ea.subVectors(t,n);const h=Qn.dot(ea),d=ts.dot(ea);if(h>=0&&d<=h)return e.copy(n);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(i).addScaledVector(Qn,r);ia.subVectors(t,s);const f=Qn.dot(ia),g=ts.dot(ia);if(g>=0&&f<=g)return e.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(ts,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Yc.subVectors(s,n),a=(d-h)/(d-h+(f-g)),e.copy(n).addScaledVector(Yc,a);const p=1/(m+v+u);return r=v*p,a=u*p,e.copy(i).addScaledVector(Qn,r).addScaledVector(ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ln={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function ra(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class Vt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Kt.workingColorSpace){if(t=$l(t,1),e=Ce(e,0,1),i=Ce(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=ra(r,s,t+1/3),this.g=ra(r,s,t),this.b=ra(r,s,t-1/3)}return Kt.toWorkingColorSpace(this,n),this}setStyle(t,e=Le){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=n[1],a=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){const i=eu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return Kt.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Ce(Ne.r*255,0,255))*65536+Math.round(Ce(Ne.g*255,0,255))*256+Math.round(Ce(Ne.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Ne.copy(this),e);const i=Ne.r,n=Ne.g,s=Ne.b,r=Math.max(i,n,s),a=Math.min(i,n,s);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Le){Kt.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,i=Ne.g,n=Ne.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ln),this.setHSL(ln.h+t,ln.s+e,ln.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ln),t.getHSL(Uo);const i=ro(ln.h,Uo.h,e),n=ro(ln.s,Uo.s,e),s=ro(ln.l,Uo.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new Vt;Vt.NAMES=eu;let Up=0,Vn=class extends Is{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ji(),this.name="",this.blending=_s,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=Ga,this.blendEquation=Dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qn,this.stencilZFail=qn,this.stencilZPass=qn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(i.blending=this.blending),this.side!==vn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ha&&(i.blendSrc=this.blendSrc),this.blendDst!==Ga&&(i.blendDst=this.blendDst),this.blendEquation!==Dn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=n(t.textures),r=n(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}};class yn extends Vn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=kd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ye=new U,Fo=new Tt;class vi{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=El,this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fo.fromBufferAttribute(this,e),Fo.applyMatrix3(t),this.setXY(e,Fo.x,Fo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ie(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),i=ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),i=ie(i,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),i=ie(i,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==El&&(t.usage=this.usage),t}}class iu extends vi{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class nu extends vi{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class oe extends vi{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Fp=0;const Ze=new le,aa=new Re,es=new U,qe=new mo,zs=new mo,we=new U;class Oe extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zd(t)?nu:iu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new kt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,i){return Ze.makeTranslation(t,e,i),this.applyMatrix4(Ze),this}scale(t,e,i){return Ze.makeScale(t,e,i),this.applyMatrix4(Ze),this}lookAt(t){return aa.lookAt(t),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new oe(i,3))}else{for(let i=0,n=e.count;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];qe.setFromBufferAttribute(s),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xl);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];zs.setFromBufferAttribute(a),this.morphTargetsRelative?(we.addVectors(qe.min,zs.min),qe.expandByPoint(we),we.addVectors(qe.max,zs.max),qe.expandByPoint(we)):(qe.expandByPoint(zs.min),qe.expandByPoint(zs.max))}qe.getCenter(i);let n=0;for(let s=0,r=t.count;s<r;s++)we.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(we));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)we.fromBufferAttribute(a,c),l&&(es.fromBufferAttribute(t,c),we.add(es)),n=Math.max(n,i.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vi(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new U,l[I]=new U;const c=new U,h=new U,d=new U,u=new Tt,f=new Tt,g=new Tt,v=new U,m=new U;function p(I,w,M){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,M),u.fromBufferAttribute(s,I),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(L),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[I].add(v),a[w].add(v),a[M].add(v),l[I].add(m),l[w].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,w=y.length;I<w;++I){const M=y[I],L=M.start,H=M.count;for(let A=L,D=L+H;A<D;A+=3)p(t.getX(A+0),t.getX(A+1),t.getX(A+2))}const x=new U,_=new U,R=new U,T=new U;function C(I){R.fromBufferAttribute(n,I),T.copy(R);const w=a[I];x.copy(w),x.sub(R.multiplyScalar(R.dot(w))).normalize(),_.crossVectors(T,w);const L=_.dot(l[I])<0?-1:1;r.setXYZW(I,x.x,x.y,x.z,L)}for(let I=0,w=y.length;I<w;++I){const M=y[I],L=M.start,H=M.count;for(let A=L,D=L+H;A<D;A+=3)C(t.getX(A+0)),C(t.getX(A+1)),C(t.getX(A+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new U,s=new U,r=new U,a=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,s),d.subVectors(n,s),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new vi(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Oe,i=this.index.array,n=this.attributes;for(const a in n){const l=n[a],c=t(l,i);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jc=new le,En=new tu,ko=new Xl,Kc=new U,Bo=new U,Oo=new U,zo=new U,la=new U,Ho=new U,Zc=new U,Go=new U;class At extends Re{constructor(t=new Oe,e=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const a=this.morphTargetInfluences;if(s&&a){Ho.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],d=s[l];h!==0&&(la.fromBufferAttribute(d,t),r?Ho.addScaledVector(la,h):Ho.addScaledVector(la.sub(e),h))}e.add(Ho)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ko.copy(i.boundingSphere),ko.applyMatrix4(s),En.copy(t.ray).recast(t.near),!(ko.containsPoint(En.origin)===!1&&(En.intersectSphere(ko,Kc)===null||En.origin.distanceToSquared(Kc)>(t.far-t.near)**2))&&(jc.copy(s).invert(),En.copy(t.ray).applyMatrix4(jc),!(i.boundingBox!==null&&En.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,En)))}_computeIntersections(t,e,i){let n;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,R=x;_<R;_+=3){const T=a.getX(_),C=a.getX(_+1),I=a.getX(_+2);n=Vo(this,p,t,i,c,h,d,T,C,I),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);n=Vo(this,r,t,i,c,h,d,y,x,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,R=x;_<R;_+=3){const T=_,C=_+1,I=_+2;n=Vo(this,p,t,i,c,h,d,T,C,I),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,x=m+1,_=m+2;n=Vo(this,r,t,i,c,h,d,y,x,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function kp(o,t,e,i,n,s,r,a){let l;if(t.side===ke?l=i.intersectTriangle(r,s,n,!0,a):l=i.intersectTriangle(n,s,r,t.side===vn,a),l===null)return null;Go.copy(a),Go.applyMatrix4(o.matrixWorld);const c=e.ray.origin.distanceTo(Go);return c<e.near||c>e.far?null:{distance:c,point:Go.clone(),object:o}}function Vo(o,t,e,i,n,s,r,a,l,c){o.getVertexPosition(a,Bo),o.getVertexPosition(l,Oo),o.getVertexPosition(c,zo);const h=kp(o,t,e,i,Bo,Oo,zo,Zc);if(h){const d=new U;ei.getBarycoord(Zc,Bo,Oo,zo,d),n&&(h.uv=ei.getInterpolatedAttribute(n,a,l,c,d,new Tt)),s&&(h.uv1=ei.getInterpolatedAttribute(s,a,l,c,d,new Tt)),r&&(h.normal=ei.getInterpolatedAttribute(r,a,l,c,d,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new U,materialIndex:0};ei.getNormal(Bo,Oo,zo,u.normal),h.face=u,h.barycoord=d}return h}class tn extends Oe{constructor(t=1,e=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};const a=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,r,s,0),g("z","y","x",1,-1,i,e,-t,r,s,1),g("x","z","y",1,1,t,i,e,n,r,2),g("x","z","y",1,-1,t,i,-e,n,r,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2));function g(v,m,p,y,x,_,R,T,C,I,w){const M=_/C,L=R/I,H=_/2,A=R/2,D=T/2,F=C+1,N=I+1;let X=0,V=0;const K=new U;for(let rt=0;rt<N;rt++){const ut=rt*L-A;for(let st=0;st<F;st++){const Wt=st*M-H;K[v]=Wt*y,K[m]=ut*x,K[p]=D,c.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[p]=T>0?1:-1,h.push(K.x,K.y,K.z),d.push(st/C),d.push(1-rt/I),X+=1}}for(let rt=0;rt<I;rt++)for(let ut=0;ut<C;ut++){const st=u+ut+F*rt,Wt=u+ut+F*(rt+1),j=u+(ut+1)+F*(rt+1),et=u+(ut+1)+F*rt;l.push(st,Wt,et),l.push(Wt,j,et),V+=6}a.addGroup(f,V,w),f+=V,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Rs(o){const t={};for(const e in o){t[e]={};for(const i in o[e]){const n=o[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Fe(o){const t={};for(let e=0;e<o.length;e++){const i=Rs(o[e]);for(const n in i)t[n]=i[n]}return t}function Bp(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function su(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const Op={clone:Rs,merge:Fe};var zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends Vn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=Hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=Bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class ou extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const cn=new U,Jc=new Tt,Qc=new Tt;class Ge extends ou{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return co*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cn.x,cn.y).multiplyScalar(-t/cn.z),cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cn.x,cn.y).multiplyScalar(-t/cn.z)}getViewSize(t,e){return this.getViewBounds(t,Jc,Qc),e.subVectors(Qc,Jc)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(oo*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*n/l,e-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const is=-90,ns=1;class Gp extends Re{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ge(is,ns,t,e);n.layers=this.layers,this.add(n);const s=new Ge(is,ns,t,e);s.layers=this.layers,this.add(s);const r=new Ge(is,ns,t,e);r.layers=this.layers,this.add(r);const a=new Ge(is,ns,t,e);a.layers=this.layers,this.add(a);const l=new Ge(is,ns,t,e);l.layers=this.layers,this.add(l);const c=new Ge(is,ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,r,a,l]=e;for(const c of e)this.remove(c);if(t===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class ru extends Be{constructor(t,e,i,n,s,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Es,super(t,e,i,n,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vp extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ru(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new tn(5,5,5),s=new _n({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ke,blending:mn});s.uniforms.tEquirect.value=e;const r=new At(n,s),a=e.minFilter;return e.minFilter===fn&&(e.minFilter=fi),new Gp(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(s)}}const ca=new U,Wp=new U,qp=new kt;let Wi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=ca.subVectors(i,e).cross(Wp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ca),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||qp.getNormalMatrix(t),n=this.coplanarPoint(ca).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}};const Tn=new Xl,Wo=new U;class jl{constructor(t=new Wi,e=new Wi,i=new Wi,n=new Wi,s=new Wi,r=new Wi){this.planes=[t,e,i,n,s,r]}set(t,e,i,n,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Xi){const i=this.planes,n=t.elements,s=n[0],r=n[1],a=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],f=n[8],g=n[9],v=n[10],m=n[11],p=n[12],y=n[13],x=n[14],_=n[15];if(i[0].setComponents(l-s,u-c,m-f,_-p).normalize(),i[1].setComponents(l+s,u+c,m+f,_+p).normalize(),i[2].setComponents(l+r,u+h,m+g,_+y).normalize(),i[3].setComponents(l-r,u-h,m-g,_-y).normalize(),i[4].setComponents(l-a,u-d,m-v,_-x).normalize(),e===Xi)i[5].setComponents(l+a,u+d,m+v,_+x).normalize();else if(e===Sr)i[5].setComponents(a,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Tn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tn)}intersectsSprite(t){return Tn.center.set(0,0,0),Tn.radius=.7071067811865476,Tn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Wo.x=n.normal.x>0?t.max.x:t.min.x,Wo.y=n.normal.y>0?t.max.y:t.min.y,Wo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function au(){let o=null,t=!1,e=null,i=null;function n(s,r){e(s,r),i=o.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=o.requestAnimationFrame(n),t=!0)},stop:function(){o.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function $p(o){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=o.createBuffer();o.bindBuffer(l,u),o.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const h=l.array,d=l.updateRanges;if(o.bindBuffer(c,a),d.length===0)o.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];o.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(o.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:s,update:r}}class Ds extends Oe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,r=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const y=p*u-r;for(let x=0;x<c;x++){const _=x*d-s;g.push(_,-y,0),v.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const x=y+c*p,_=y+c*(p+1),R=y+1+c*(p+1),T=y+1+c*p;f.push(x,_,T),f.push(_,R,T)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ds(t.width,t.height,t.widthSegments,t.heightSegments)}}var Xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yp=`#ifdef USE_ALPHAHASH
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
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qp=`#ifdef USE_AOMAP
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
#endif`,tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,em=`#ifdef USE_BATCHING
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
#endif`,im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rm=`#ifdef USE_IRIDESCENCE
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
#endif`,am=`#ifdef USE_BUMPMAP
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gm=`#define PI 3.141592653589793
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
} // validated`,vm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ym=`vec3 transformedNormal = objectNormal;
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
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Em=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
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
}`,Um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bm=`uniform bool receiveShadow;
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
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wm=`PhysicalMaterial material;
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
#endif`,qm=`struct PhysicalMaterial {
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
}`,$m=`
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Km=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i0=`#if defined( USE_POINTS_UV )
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
#endif`,n0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`#ifdef USE_MORPHTARGETS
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
#endif`,c0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,m0=`#ifdef USE_NORMALMAP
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
#endif`,g0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L0=`float getShadowMask() {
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
}`,I0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D0=`#ifdef USE_SKINNING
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
#endif`,N0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,F0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X0=`uniform sampler2D t2D;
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`#include <common>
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
}`,Q0=`#if DEPTH_PACKING == 3200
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
}`,tg=`#define DISTANCE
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
}`,eg=`#define DISTANCE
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`uniform float scale;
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
}`,og=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,ag=`uniform vec3 diffuse;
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
}`,lg=`#define LAMBERT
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
}`,cg=`#define LAMBERT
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
}`,hg=`#define MATCAP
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
}`,dg=`#define MATCAP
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
}`,ug=`#define NORMAL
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
}`,fg=`#define NORMAL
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
}`,pg=`#define PHONG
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
}`,mg=`#define PHONG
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
}`,gg=`#define STANDARD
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
}`,vg=`#define STANDARD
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
}`,yg=`#define TOON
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
}`,_g=`#define TOON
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
}`,xg=`uniform float size;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Sg=`uniform vec3 color;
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
}`,wg=`uniform float rotation;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Xp,alphahash_pars_fragment:Yp,alphamap_fragment:jp,alphamap_pars_fragment:Kp,alphatest_fragment:Zp,alphatest_pars_fragment:Jp,aomap_fragment:Qp,aomap_pars_fragment:tm,batching_pars_vertex:em,batching_vertex:im,begin_vertex:nm,beginnormal_vertex:sm,bsdfs:om,iridescence_fragment:rm,bumpmap_pars_fragment:am,clipping_planes_fragment:lm,clipping_planes_pars_fragment:cm,clipping_planes_pars_vertex:hm,clipping_planes_vertex:dm,color_fragment:um,color_pars_fragment:fm,color_pars_vertex:pm,color_vertex:mm,common:gm,cube_uv_reflection_fragment:vm,defaultnormal_vertex:ym,displacementmap_pars_vertex:_m,displacementmap_vertex:xm,emissivemap_fragment:Mm,emissivemap_pars_fragment:bm,colorspace_fragment:Sm,colorspace_pars_fragment:wm,envmap_fragment:Em,envmap_common_pars_fragment:Tm,envmap_pars_fragment:Am,envmap_pars_vertex:Cm,envmap_physical_pars_fragment:Om,envmap_vertex:Rm,fog_vertex:Pm,fog_pars_vertex:Lm,fog_fragment:Im,fog_pars_fragment:Dm,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:Um,lights_lambert_fragment:Fm,lights_lambert_pars_fragment:km,lights_pars_begin:Bm,lights_toon_fragment:zm,lights_toon_pars_fragment:Hm,lights_phong_fragment:Gm,lights_phong_pars_fragment:Vm,lights_physical_fragment:Wm,lights_physical_pars_fragment:qm,lights_fragment_begin:$m,lights_fragment_maps:Xm,lights_fragment_end:Ym,logdepthbuf_fragment:jm,logdepthbuf_pars_fragment:Km,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:Jm,map_fragment:Qm,map_pars_fragment:t0,map_particle_fragment:e0,map_particle_pars_fragment:i0,metalnessmap_fragment:n0,metalnessmap_pars_fragment:s0,morphinstance_vertex:o0,morphcolor_vertex:r0,morphnormal_vertex:a0,morphtarget_pars_vertex:l0,morphtarget_vertex:c0,normal_fragment_begin:h0,normal_fragment_maps:d0,normal_pars_fragment:u0,normal_pars_vertex:f0,normal_vertex:p0,normalmap_pars_fragment:m0,clearcoat_normal_fragment_begin:g0,clearcoat_normal_fragment_maps:v0,clearcoat_pars_fragment:y0,iridescence_pars_fragment:_0,opaque_fragment:x0,packing:M0,premultiplied_alpha_fragment:b0,project_vertex:S0,dithering_fragment:w0,dithering_pars_fragment:E0,roughnessmap_fragment:T0,roughnessmap_pars_fragment:A0,shadowmap_pars_fragment:C0,shadowmap_pars_vertex:R0,shadowmap_vertex:P0,shadowmask_pars_fragment:L0,skinbase_vertex:I0,skinning_pars_vertex:D0,skinning_vertex:N0,skinnormal_vertex:U0,specularmap_fragment:F0,specularmap_pars_fragment:k0,tonemapping_fragment:B0,tonemapping_pars_fragment:O0,transmission_fragment:z0,transmission_pars_fragment:H0,uv_pars_fragment:G0,uv_pars_vertex:V0,uv_vertex:W0,worldpos_vertex:q0,background_vert:$0,background_frag:X0,backgroundCube_vert:Y0,backgroundCube_frag:j0,cube_vert:K0,cube_frag:Z0,depth_vert:J0,depth_frag:Q0,distanceRGBA_vert:tg,distanceRGBA_frag:eg,equirect_vert:ig,equirect_frag:ng,linedashed_vert:sg,linedashed_frag:og,meshbasic_vert:rg,meshbasic_frag:ag,meshlambert_vert:lg,meshlambert_frag:cg,meshmatcap_vert:hg,meshmatcap_frag:dg,meshnormal_vert:ug,meshnormal_frag:fg,meshphong_vert:pg,meshphong_frag:mg,meshphysical_vert:gg,meshphysical_frag:vg,meshtoon_vert:yg,meshtoon_frag:_g,points_vert:xg,points_frag:Mg,shadow_vert:bg,shadow_frag:Sg,sprite_vert:wg,sprite_frag:Eg},lt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Si={basic:{uniforms:Fe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Fe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Fe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Fe([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Fe([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Fe([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Fe([lt.points,lt.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Fe([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Fe([lt.common,lt.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Fe([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Fe([lt.sprite,lt.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Fe([lt.common,lt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Fe([lt.lights,lt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Si.physical={uniforms:Fe([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const qo={r:0,b:0,g:0},An=new ni,Tg=new le;function Ag(o,t,e,i,n,s,r){const a=new Vt(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const _=g(y);_===null?p(a,l):_&&_.isColor&&(p(_,1),x=!0);const R=o.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(o.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function m(y,x){const _=g(x);_&&(_.isCubeTexture||_.mapping===Fr)?(h===void 0&&(h=new At(new tn(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Rs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),An.copy(x.backgroundRotation),An.x*=-1,An.y*=-1,An.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(An.y*=-1,An.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(An)),h.material.toneMapped=Kt.getTransfer(_.colorSpace)!==ne,(d!==_||u!==_.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,f=o.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new At(new Ds(2,2),new _n({name:"BackgroundMaterial",uniforms:Rs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(_.colorSpace)!==ne,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,f=o.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(qo,su(o)),i.buffers.color.setClear(qo.r,qo.g,qo.b,x,r)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:v,addToRenderList:m}}function Cg(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,r=!1;function a(M,L,H,A,D){let F=!1;const N=d(A,H,L);s!==N&&(s=N,c(s.object)),F=f(M,A,H,D),F&&g(M,A,H,D),D!==null&&t.update(D,o.ELEMENT_ARRAY_BUFFER),(F||r)&&(r=!1,_(M,L,H,A),D!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return o.createVertexArray()}function c(M){return o.bindVertexArray(M)}function h(M){return o.deleteVertexArray(M)}function d(M,L,H){const A=H.wireframe===!0;let D=i[M.id];D===void 0&&(D={},i[M.id]=D);let F=D[L.id];F===void 0&&(F={},D[L.id]=F);let N=F[A];return N===void 0&&(N=u(l()),F[A]=N),N}function u(M){const L=[],H=[],A=[];for(let D=0;D<e;D++)L[D]=0,H[D]=0,A[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:A,object:M,attributes:{},index:null}}function f(M,L,H,A){const D=s.attributes,F=L.attributes;let N=0;const X=H.getAttributes();for(const V in X)if(X[V].location>=0){const rt=D[V];let ut=F[V];if(ut===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),rt===void 0||rt.attribute!==ut||ut&&rt.data!==ut.data)return!0;N++}return s.attributesNum!==N||s.index!==A}function g(M,L,H,A){const D={},F=L.attributes;let N=0;const X=H.getAttributes();for(const V in X)if(X[V].location>=0){let rt=F[V];rt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor));const ut={};ut.attribute=rt,rt&&rt.data&&(ut.data=rt.data),D[V]=ut,N++}s.attributes=D,s.attributesNum=N,s.index=A}function v(){const M=s.newAttributes;for(let L=0,H=M.length;L<H;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){const H=s.newAttributes,A=s.enabledAttributes,D=s.attributeDivisors;H[M]=1,A[M]===0&&(o.enableVertexAttribArray(M),A[M]=1),D[M]!==L&&(o.vertexAttribDivisor(M,L),D[M]=L)}function y(){const M=s.newAttributes,L=s.enabledAttributes;for(let H=0,A=L.length;H<A;H++)L[H]!==M[H]&&(o.disableVertexAttribArray(H),L[H]=0)}function x(M,L,H,A,D,F,N){N===!0?o.vertexAttribIPointer(M,L,H,D,F):o.vertexAttribPointer(M,L,H,A,D,F)}function _(M,L,H,A){v();const D=A.attributes,F=H.getAttributes(),N=L.defaultAttributeValues;for(const X in F){const V=F[X];if(V.location>=0){let K=D[X];if(K===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){const rt=K.normalized,ut=K.itemSize,st=t.get(K);if(st===void 0)continue;const Wt=st.buffer,j=st.type,et=st.bytesPerElement,xt=j===o.INT||j===o.UNSIGNED_INT||K.gpuType===zl;if(K.isInterleavedBufferAttribute){const ct=K.data,Lt=ct.stride,Nt=K.offset;if(ct.isInstancedInterleavedBuffer){for(let Gt=0;Gt<V.locationSize;Gt++)p(V.location+Gt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Gt=0;Gt<V.locationSize;Gt++)m(V.location+Gt);o.bindBuffer(o.ARRAY_BUFFER,Wt);for(let Gt=0;Gt<V.locationSize;Gt++)x(V.location+Gt,ut/V.locationSize,j,rt,Lt*et,(Nt+ut/V.locationSize*Gt)*et,xt)}else{if(K.isInstancedBufferAttribute){for(let ct=0;ct<V.locationSize;ct++)p(V.location+ct,K.meshPerAttribute);M.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ct=0;ct<V.locationSize;ct++)m(V.location+ct);o.bindBuffer(o.ARRAY_BUFFER,Wt);for(let ct=0;ct<V.locationSize;ct++)x(V.location+ct,ut/V.locationSize,j,rt,ut*et,ut/V.locationSize*ct*et,xt)}}else if(N!==void 0){const rt=N[X];if(rt!==void 0)switch(rt.length){case 2:o.vertexAttrib2fv(V.location,rt);break;case 3:o.vertexAttrib3fv(V.location,rt);break;case 4:o.vertexAttrib4fv(V.location,rt);break;default:o.vertexAttrib1fv(V.location,rt)}}}}y()}function R(){I();for(const M in i){const L=i[M];for(const H in L){const A=L[H];for(const D in A)h(A[D].object),delete A[D];delete L[H]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;const L=i[M.id];for(const H in L){const A=L[H];for(const D in A)h(A[D].object),delete A[D];delete L[H]}delete i[M.id]}function C(M){for(const L in i){const H=i[L];if(H[M.id]===void 0)continue;const A=H[M.id];for(const D in A)h(A[D].object),delete A[D];delete H[M.id]}}function I(){w(),r=!0,s!==n&&(s=n,c(s.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Rg(o,t,e){let i;function n(c){i=c}function s(c,h){o.drawArrays(i,c,h),e.update(h,i,1)}function r(c,h,d){d!==0&&(o.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Pg(o,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");n=o.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(C){return!(C!==pi&&i.convert(C)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===po&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Ji&&i.convert(C)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==$i&&!I)}function l(C){if(C==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),g=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),m=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),p=o.getParameter(o.MAX_VERTEX_ATTRIBS),y=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),x=o.getParameter(o.MAX_VARYING_VECTORS),_=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:R,maxSamples:T}}function Lg(o){const t=this;let e=null,i=0,n=!1,s=!1;const r=new Wi,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=o.get(d);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{const y=s?0:i,x=y*4;let _=p.clippingState||null;l.value=_,_=h(g,u,x,f);for(let R=0;R!==x;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=f;x!==v;++x,_+=4)r.copy(d[x]).applyMatrix4(y,a),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Ig(o){let t=new WeakMap;function e(r,a){return a===Ka?r.mapping=Es:a===Za&&(r.mapping=Ts),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===Ka||a===Za)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Vp(l.height);return c.fromEquirectangularTexture(o,r),t.set(r,c),r.addEventListener("dispose",n),e(c.texture,r.mapping)}else return null}}return r}function n(r){const a=r.target;a.removeEventListener("dispose",n);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class lu extends ou{constructor(t=-1,e=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,r=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ms=4,th=[.125,.215,.35,.446,.526,.582],Nn=20,ha=new lu,eh=new Vt;let da=null,ua=0,fa=0,pa=!1;const In=(1+Math.sqrt(5))/2,ss=1/In,ih=[new U(-In,ss,0),new U(In,ss,0),new U(-ss,0,In),new U(ss,0,In),new U(0,In,-ss),new U(0,In,ss),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Al{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){da=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(da,ua,fa),this._renderer.xr.enabled=pa,t.scissorTest=!1,$o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Es||t.mapping===Ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),da=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:po,format:pi,colorSpace:Ls,depthBuffer:!1},n=nh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nh(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dg(s)),this._blurMaterial=Ng(s,t,e)}return n}_compileMaterial(t){const e=new At(this._lodPlanes[0],t);this._renderer.compile(e,ha)}_sceneToCubeUV(t,e,i,n){const a=new Ge(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(eh),h.toneMapping=gn,h.autoClear=!1;const f=new yn({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new At(new tn,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(eh),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const x=this._cubeSize;$o(n,y*x,p>2?x:0,x,x),h.setRenderTarget(n),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===Es||t.mapping===Ts;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sh());const s=n?this._cubemapMaterial:this._equirectMaterial,r=new At(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;$o(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,ha)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ih[(n-s-1)%ih.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,n,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",s),this._halfBlur(r,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new At(this._lodPlanes[n],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Nn-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Nn;m>Nn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Nn}`);const p=[];let y=0;for(let C=0;C<Nn;++C){const I=C/v,w=Math.exp(-I*I/2);p.push(w),C===0?y+=w:C<m&&(y+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-i;const _=this._sizeLods[n],R=3*_*(n>x-ms?n-x+ms:0),T=4*(this._cubeSize-_);$o(e,R,T,3*_,2*_),l.setRenderTarget(e),l.render(d,ha)}}function Dg(o){const t=[],e=[],i=[];let n=o;const s=o-ms+1+th.length;for(let r=0;r<s;r++){const a=Math.pow(2,n);e.push(a);let l=1/a;r>o-ms?l=th[r-o+ms-1]:r===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),x=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,I=T>2?0:-1,w=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];y.set(w,v*g*T),x.set(u,m*g*T);const M=[T,T,T,T,T,T];_.set(M,p*g*T)}const R=new Oe;R.setAttribute("position",new vi(y,v)),R.setAttribute("uv",new vi(x,m)),R.setAttribute("faceIndex",new vi(_,p)),t.push(R),n>ms&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function nh(o,t,e){const i=new zn(o,t,e);return i.texture.mapping=Fr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $o(o,t,e,i,n){o.viewport.set(t,e,i,n),o.scissor.set(t,e,i,n)}function Ng(o,t,e){const i=new Float32Array(Nn),n=new U(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Nn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:mn,depthTest:!1,depthWrite:!1})}function sh(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:mn,depthTest:!1,depthWrite:!1})}function oh(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mn,depthTest:!1,depthWrite:!1})}function Kl(){return`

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
	`}function Ug(o){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ka||l===Za,h=l===Es||l===Ts;if(c||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Al(o)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new Al(o)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function n(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Fg(o){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=o.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&eo("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function kg(o,t,e,i){const n={},s=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}u.removeEventListener("dispose",r),delete n[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return n[u.id]===!0||(u.addEventListener("dispose",r),n[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],o.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],o.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let x=0,_=y.length;x<_;x+=3){const R=y[x+0],T=y[x+1],C=y[x+2];u.push(R,T,T,C,C,R)}}else if(g!==void 0){const y=g.array;v=g.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const R=x+0,T=x+1,C=x+2;u.push(R,T,T,C,C,R)}}else return;const m=new(Zd(u)?nu:iu)(u,1);m.version=v;const p=s.get(d);p&&t.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Bg(o,t,e){let i;function n(u){i=u}let s,r;function a(u){s=u.type,r=u.bytesPerElement}function l(u,f){o.drawElements(i,f,s,u*r),e.update(f,i,1)}function c(u,f,g){g!==0&&(o.drawElementsInstanced(i,f,s,u*r,g),e.update(f,i,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function d(u,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,u,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Og(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(s/3);break;case o.LINES:e.lines+=a*(s/2);break;case o.LINE_STRIP:e.lines+=a*(s-1);break;case o.LINE_LOOP:e.lines+=a*s;break;case o.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function zg(o,t,e){const i=new WeakMap,n=new se;function s(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==d){let M=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var f=M;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let R=a.attributes.position.count*_,T=1;R>t.maxTextureSize&&(T=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const C=new Float32Array(R*T*4*d),I=new Qd(C,R,T,d);I.type=$i,I.needsUpdate=!0;const w=_*4;for(let L=0;L<d;L++){const H=p[L],A=y[L],D=x[L],F=R*T*4*L;for(let N=0;N<H.count;N++){const X=N*w;g===!0&&(n.fromBufferAttribute(H,N),C[F+X+0]=n.x,C[F+X+1]=n.y,C[F+X+2]=n.z,C[F+X+3]=0),v===!0&&(n.fromBufferAttribute(A,N),C[F+X+4]=n.x,C[F+X+5]=n.y,C[F+X+6]=n.z,C[F+X+7]=0),m===!0&&(n.fromBufferAttribute(D,N),C[F+X+8]=n.x,C[F+X+9]=n.y,C[F+X+10]=n.z,C[F+X+11]=D.itemSize===4?n.w:1)}}u={count:d,texture:I,size:new Tt(R,T)},i.set(a,u),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(o,"morphTargetBaseInfluence",v),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(o,"morphTargetsTextureSize",u.size)}return{update:s}}function Hg(o,t,e,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,o.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function r(){n=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}class cu extends Be{constructor(t,e,i,n,s,r,a,l,c,h=xs){if(h!==xs&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===xs&&(i=On),i===void 0&&h===Cs&&(i=As),super(null,n,s,r,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:gi,this.minFilter=l!==void 0?l:gi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const hu=new Be,rh=new cu(1,1),du=new Qd,uu=new Ap,fu=new ru,ah=[],lh=[],ch=new Float32Array(16),hh=new Float32Array(9),dh=new Float32Array(4);function Ns(o,t,e){const i=o[0];if(i<=0||i>0)return o;const n=t*e;let s=ah[n];if(s===void 0&&(s=new Float32Array(n),ah[n]=s),t!==0){i.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(s,a)}return s}function be(o,t){if(o.length!==t.length)return!1;for(let e=0,i=o.length;e<i;e++)if(o[e]!==t[e])return!1;return!0}function Se(o,t){for(let e=0,i=t.length;e<i;e++)o[e]=t[e]}function Br(o,t){let e=lh[t];e===void 0&&(e=new Int32Array(t),lh[t]=e);for(let i=0;i!==t;++i)e[i]=o.allocateTextureUnit();return e}function Gg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function Vg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;o.uniform2fv(this.addr,t),Se(e,t)}}function Wg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;o.uniform3fv(this.addr,t),Se(e,t)}}function qg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;o.uniform4fv(this.addr,t),Se(e,t)}}function $g(o,t){const e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(be(e,i))return;dh.set(i),o.uniformMatrix2fv(this.addr,!1,dh),Se(e,i)}}function Xg(o,t){const e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(be(e,i))return;hh.set(i),o.uniformMatrix3fv(this.addr,!1,hh),Se(e,i)}}function Yg(o,t){const e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(be(e,i))return;ch.set(i),o.uniformMatrix4fv(this.addr,!1,ch),Se(e,i)}}function jg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function Kg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;o.uniform2iv(this.addr,t),Se(e,t)}}function Zg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;o.uniform3iv(this.addr,t),Se(e,t)}}function Jg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;o.uniform4iv(this.addr,t),Se(e,t)}}function Qg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function tv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;o.uniform2uiv(this.addr,t),Se(e,t)}}function ev(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;o.uniform3uiv(this.addr,t),Se(e,t)}}function iv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;o.uniform4uiv(this.addr,t),Se(e,t)}}function nv(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n);let s;this.type===o.SAMPLER_2D_SHADOW?(rh.compareFunction=Kd,s=rh):s=hu,e.setTexture2D(t||s,n)}function sv(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||uu,n)}function ov(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||fu,n)}function rv(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||du,n)}function av(o){switch(o){case 5126:return Gg;case 35664:return Vg;case 35665:return Wg;case 35666:return qg;case 35674:return $g;case 35675:return Xg;case 35676:return Yg;case 5124:case 35670:return jg;case 35667:case 35671:return Kg;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return Qg;case 36294:return tv;case 36295:return ev;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return rv}}function lv(o,t){o.uniform1fv(this.addr,t)}function cv(o,t){const e=Ns(t,this.size,2);o.uniform2fv(this.addr,e)}function hv(o,t){const e=Ns(t,this.size,3);o.uniform3fv(this.addr,e)}function dv(o,t){const e=Ns(t,this.size,4);o.uniform4fv(this.addr,e)}function uv(o,t){const e=Ns(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function fv(o,t){const e=Ns(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function pv(o,t){const e=Ns(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function mv(o,t){o.uniform1iv(this.addr,t)}function gv(o,t){o.uniform2iv(this.addr,t)}function vv(o,t){o.uniform3iv(this.addr,t)}function yv(o,t){o.uniform4iv(this.addr,t)}function _v(o,t){o.uniform1uiv(this.addr,t)}function xv(o,t){o.uniform2uiv(this.addr,t)}function Mv(o,t){o.uniform3uiv(this.addr,t)}function bv(o,t){o.uniform4uiv(this.addr,t)}function Sv(o,t,e){const i=this.cache,n=t.length,s=Br(e,n);be(i,s)||(o.uniform1iv(this.addr,s),Se(i,s));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||hu,s[r])}function wv(o,t,e){const i=this.cache,n=t.length,s=Br(e,n);be(i,s)||(o.uniform1iv(this.addr,s),Se(i,s));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||uu,s[r])}function Ev(o,t,e){const i=this.cache,n=t.length,s=Br(e,n);be(i,s)||(o.uniform1iv(this.addr,s),Se(i,s));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||fu,s[r])}function Tv(o,t,e){const i=this.cache,n=t.length,s=Br(e,n);be(i,s)||(o.uniform1iv(this.addr,s),Se(i,s));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||du,s[r])}function Av(o){switch(o){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return dv;case 35674:return uv;case 35675:return fv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return vv;case 35669:case 35673:return yv;case 5125:return _v;case 36294:return xv;case 36295:return Mv;case 36296:return bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Tv}}class Cv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=av(e.type)}}class Rv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Av(e.type)}}class Pv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,r=n.length;s!==r;++s){const a=n[s];a.setValue(t,e[a.id],i)}}}const ma=/(\w+)(\])?(\[|\.)?/g;function uh(o,t){o.seq.push(t),o.map[t.id]=t}function Lv(o,t,e){const i=o.name,n=i.length;for(ma.lastIndex=0;;){const s=ma.exec(i),r=ma.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===n){uh(e,c===void 0?new Cv(a,o,t):new Rv(a,o,t));break}else{let d=e.map[a];d===void 0&&(d=new Pv(a),uh(e,d)),e=d}}}class gr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),r=t.getUniformLocation(e,s.name);Lv(s,r,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function fh(o,t,e){const i=o.createShader(t);return o.shaderSource(i,e),o.compileShader(i),i}const Iv=37297;let Dv=0;function Nv(o,t){const e=o.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=n;r<s;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const ph=new kt;function Uv(o){Kt._getMatrix(ph,Kt.workingColorSpace,o);const t=`mat3( ${ph.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(o)){case kr:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function mh(o,t,e){const i=o.getShaderParameter(t,o.COMPILE_STATUS),n=o.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+Nv(o.getShaderSource(t),r)}else return n}function Fv(o,t){const e=Uv(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function kv(o,t){let e;switch(t){case zf:e="Linear";break;case Hf:e="Reinhard";break;case Gf:e="Cineon";break;case Vf:e="ACESFilmic";break;case qf:e="AgX";break;case Ol:e="Neutral";break;case Wf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xo=new U;function Bv(){Kt.getLuminanceCoefficients(Xo);const o=Xo.x.toFixed(4),t=Xo.y.toFixed(4),e=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ov(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function zv(o){const t=[];for(const e in o){const i=o[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Hv(o,t){const e={},i=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=o.getActiveAttrib(t,n),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function io(o){return o!==""}function gh(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vh(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(o){return o.replace(Gv,Wv)}const Vv=new Map;function Wv(o,t){let e=Ot[t];if(e===void 0){const i=Vv.get(t);if(i!==void 0)e=Ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Cl(e)}const qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yh(o){return o.replace(qv,$v)}function $v(o,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function _h(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Xv(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Ud?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===Fd?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Vi&&(t="SHADOWMAP_TYPE_VSM"),t}function Yv(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Es:case Ts:t="ENVMAP_TYPE_CUBE";break;case Fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jv(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Ts:t="ENVMAP_MODE_REFRACTION";break}return t}function Kv(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case kd:t="ENVMAP_BLENDING_MULTIPLY";break;case Bf:t="ENVMAP_BLENDING_MIX";break;case Of:t="ENVMAP_BLENDING_ADD";break}return t}function Zv(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Jv(o,t,e,i){const n=o.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Xv(e),c=Yv(e),h=jv(e),d=Kv(e),u=Zv(e),f=Ov(e),g=zv(s),v=n.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(io).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(io).join(`
`),p.length>0&&(p+=`
`)):(m=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),p=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gn?"#define TONE_MAPPING":"",e.toneMapping!==gn?Ot.tonemapping_pars_fragment:"",e.toneMapping!==gn?kv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Fv("linearToOutputTexel",e.outputColorSpace),Bv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(io).join(`
`)),r=Cl(r),r=gh(r,e),r=vh(r,e),a=Cl(a),a=gh(a,e),a=vh(a,e),r=yh(r),a=yh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+r,_=y+p+a,R=fh(n,n.VERTEX_SHADER,x),T=fh(n,n.FRAGMENT_SHADER,_);n.attachShader(v,R),n.attachShader(v,T),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function C(L){if(o.debug.checkShaderErrors){const H=n.getProgramInfoLog(v).trim(),A=n.getShaderInfoLog(R).trim(),D=n.getShaderInfoLog(T).trim();let F=!0,N=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(F=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(n,v,R,T);else{const X=mh(n,R,"vertex"),V=mh(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+X+`
`+V)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(A===""||D==="")&&(N=!1);N&&(L.diagnostics={runnable:F,programLog:H,vertexShader:{log:A,prefix:m},fragmentShader:{log:D,prefix:p}})}n.deleteShader(R),n.deleteShader(T),I=new gr(n,v),w=Hv(n,v)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(v,Iv)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=T,this}let Qv=0;class ty{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new ey(t),e.set(t,i)),i}}class ey{constructor(t){this.id=Qv++,this.code=t,this.usedTimes=0}}function iy(o,t,e,i,n,s,r){const a=new Yl,l=new ty,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,L,H,A){const D=H.fog,F=A.geometry,N=w.isMeshStandardMaterial?H.environment:null,X=(w.isMeshStandardMaterial?e:t).get(w.envMap||N),V=X&&X.mapping===Fr?X.image.height:null,K=g[w.type];w.precision!==null&&(f=n.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const rt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ut=rt!==void 0?rt.length:0;let st=0;F.morphAttributes.position!==void 0&&(st=1),F.morphAttributes.normal!==void 0&&(st=2),F.morphAttributes.color!==void 0&&(st=3);let Wt,j,et,xt;if(K){const ee=Si[K];Wt=ee.vertexShader,j=ee.fragmentShader}else Wt=w.vertexShader,j=w.fragmentShader,l.update(w),et=l.getVertexShaderID(w),xt=l.getFragmentShaderID(w);const ct=o.getRenderTarget(),Lt=o.state.buffers.depth.getReversed(),Nt=A.isInstancedMesh===!0,Gt=A.isBatchedMesh===!0,pe=!!w.map,Yt=!!w.matcap,ve=!!X,G=!!w.aoMap,je=!!w.lightMap,qt=!!w.bumpMap,$t=!!w.normalMap,Rt=!!w.displacementMap,ce=!!w.emissiveMap,Ct=!!w.metalnessMap,P=!!w.roughnessMap,S=w.anisotropy>0,W=w.clearcoat>0,J=w.dispersion>0,tt=w.iridescence>0,Z=w.sheen>0,wt=w.transmission>0,dt=S&&!!w.anisotropyMap,gt=W&&!!w.clearcoatMap,jt=W&&!!w.clearcoatNormalMap,it=W&&!!w.clearcoatRoughnessMap,yt=tt&&!!w.iridescenceMap,Pt=tt&&!!w.iridescenceThicknessMap,It=Z&&!!w.sheenColorMap,_t=Z&&!!w.sheenRoughnessMap,Xt=!!w.specularMap,Bt=!!w.specularColorMap,re=!!w.specularIntensityMap,B=wt&&!!w.transmissionMap,ht=wt&&!!w.thicknessMap,Y=!!w.gradientMap,Q=!!w.alphaMap,mt=w.alphaTest>0,ft=!!w.alphaHash,Ut=!!w.extensions;let ge=gn;w.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ge=o.toneMapping);const Ie={shaderID:K,shaderType:w.type,shaderName:w.name,vertexShader:Wt,fragmentShader:j,defines:w.defines,customVertexShaderID:et,customFragmentShaderID:xt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Gt,batchingColor:Gt&&A._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&A.instanceColor!==null,instancingMorph:Nt&&A.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?o.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ls,alphaToCoverage:!!w.alphaToCoverage,map:pe,matcap:Yt,envMap:ve,envMapMode:ve&&X.mapping,envMapCubeUVHeight:V,aoMap:G,lightMap:je,bumpMap:qt,normalMap:$t,displacementMap:u&&Rt,emissiveMap:ce,normalMapObjectSpace:$t&&w.normalMapType===jf,normalMapTangentSpace:$t&&w.normalMapType===jd,metalnessMap:Ct,roughnessMap:P,anisotropy:S,anisotropyMap:dt,clearcoat:W,clearcoatMap:gt,clearcoatNormalMap:jt,clearcoatRoughnessMap:it,dispersion:J,iridescence:tt,iridescenceMap:yt,iridescenceThicknessMap:Pt,sheen:Z,sheenColorMap:It,sheenRoughnessMap:_t,specularMap:Xt,specularColorMap:Bt,specularIntensityMap:re,transmission:wt,transmissionMap:B,thicknessMap:ht,gradientMap:Y,opaque:w.transparent===!1&&w.blending===_s&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:mt,alphaHash:ft,combine:w.combine,mapUv:pe&&v(w.map.channel),aoMapUv:G&&v(w.aoMap.channel),lightMapUv:je&&v(w.lightMap.channel),bumpMapUv:qt&&v(w.bumpMap.channel),normalMapUv:$t&&v(w.normalMap.channel),displacementMapUv:Rt&&v(w.displacementMap.channel),emissiveMapUv:ce&&v(w.emissiveMap.channel),metalnessMapUv:Ct&&v(w.metalnessMap.channel),roughnessMapUv:P&&v(w.roughnessMap.channel),anisotropyMapUv:dt&&v(w.anisotropyMap.channel),clearcoatMapUv:gt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:jt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:It&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:_t&&v(w.sheenRoughnessMap.channel),specularMapUv:Xt&&v(w.specularMap.channel),specularColorMapUv:Bt&&v(w.specularColorMap.channel),specularIntensityMapUv:re&&v(w.specularIntensityMap.channel),transmissionMapUv:B&&v(w.transmissionMap.channel),thicknessMapUv:ht&&v(w.thicknessMap.channel),alphaMapUv:Q&&v(w.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&($t||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!F.attributes.uv&&(pe||Q),fog:!!D,useFog:w.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Lt,skinning:A.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:st,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&L.length>0,shadowMapType:o.shadowMap.type,toneMapping:ge,decodeVideoTexture:pe&&w.map.isVideoTexture===!0&&Kt.getTransfer(w.map.colorSpace)===ne,decodeVideoTextureEmissive:ce&&w.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(w.emissiveMap.colorSpace)===ne,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ti,flipSided:w.side===ke,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ut&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&w.extensions.multiDraw===!0||Gt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)M.push(L),M.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(y(M,w),x(M,w),M.push(o.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const M=g[w.type];let L;if(M){const H=Si[M];L=Op.clone(H.uniforms)}else L=w.uniforms;return L}function R(w,M){let L;for(let H=0,A=h.length;H<A;H++){const D=h[H];if(D.cacheKey===M){L=D,++L.usedTimes;break}}return L===void 0&&(L=new Jv(o,M,w,s),h.push(L)),L}function T(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:I}}function ny(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function i(r){o.delete(r)}function n(r,a,l){o.get(r)[a]=l}function s(){o=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function sy(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function xh(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Mh(){const o=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function r(d,u,f,g,v,m){let p=o[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},o[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function a(d,u,f,g,v,m){const p=r(d,u,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(d,u,f,g,v,m){const p=r(d,u,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||sy),i.length>1&&i.sort(u||xh),n.length>1&&n.sort(u||xh)}function h(){for(let d=t,u=o.length;d<u;d++){const f=o[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:a,unshift:l,finish:h,sort:c}}function oy(){let o=new WeakMap;function t(i,n){const s=o.get(i);let r;return s===void 0?(r=new Mh,o.set(i,[r])):n>=s.length?(r=new Mh,s.push(r)):r=s[n],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function ry(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Vt};break;case"SpotLight":e={position:new U,direction:new U,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new U,halfWidth:new U,halfHeight:new U};break}return o[t.id]=e,e}}}function ay(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let ly=0;function cy(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function hy(o){const t=new ry,e=ay(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const n=new U,s=new le,r=new le;function a(c){let h=0,d=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,x=0,_=0,R=0,T=0,C=0;c.sort(cy);for(let w=0,M=c.length;w<M;w++){const L=c[w],H=L.color,A=L.intensity,D=L.distance,F=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=H.r*A,d+=H.g*A,u+=H.b*A;else if(L.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(L.sh.coefficients[N],A);C++}else if(L.isDirectionalLight){const N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const X=L.shadow,V=e.get(L);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=F,i.directionalShadowMatrix[f]=L.shadow.matrix,y++}i.directional[f]=N,f++}else if(L.isSpotLight){const N=t.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(H).multiplyScalar(A),N.distance=D,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,i.spot[v]=N;const X=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,X.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[v]=X.matrix,L.castShadow){const V=e.get(L);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=F,_++}v++}else if(L.isRectAreaLight){const N=t.get(L);N.color.copy(H).multiplyScalar(A),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=N,m++}else if(L.isPointLight){const N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){const X=L.shadow,V=e.get(L);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,V.shadowCameraNear=X.camera.near,V.shadowCameraFar=X.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=L.shadow.matrix,x++}i.point[g]=N,g++}else if(L.isHemisphereLight){const N=t.get(L);N.skyColor.copy(L.color).multiplyScalar(A),N.groundColor.copy(L.groundColor).multiplyScalar(A),i.hemi[p]=N,p++}}m>0&&(o.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=lt.LTC_FLOAT_1,i.rectAreaLTC2=lt.LTC_FLOAT_2):(i.rectAreaLTC1=lt.LTC_HALF_1,i.rectAreaLTC2=lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==x||I.numSpotShadows!==_||I.numSpotMaps!==R||I.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=_+R-T,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,I.directionalLength=f,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=x,I.numSpotShadows=_,I.numSpotMaps=R,I.numLightProbes=C,i.version=ly++)}function l(c,h){let d=0,u=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const x=c[p];if(x.isDirectionalLight){const _=i.directional[d];_.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),d++}else if(x.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),r.identity(),s.copy(x.matrixWorld),s.premultiply(m),r.extractRotation(s),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const _=i.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function bh(o){const t=new hy(o),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function r(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function dy(o){let t=new WeakMap;function e(n,s=0){const r=t.get(n);let a;return r===void 0?(a=new bh(o),t.set(n,[a])):s>=r.length?(a=new bh(o),r.push(a)):a=r[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class uy extends Vn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class fy extends Vn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,my=`uniform sampler2D shadow_pass;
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
}`;function gy(o,t,e){let i=new jl;const n=new Tt,s=new Tt,r=new se,a=new uy({depthPacking:Yf}),l=new fy,c={},h=e.maxTextureSize,d={[vn]:ke,[ke]:vn,[ti]:ti},u=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:py,fragmentShader:my}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Oe;g.setAttribute("position",new vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new At(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ud;let p=this.type;this.render=function(T,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const w=o.getRenderTarget(),M=o.getActiveCubeFace(),L=o.getActiveMipmapLevel(),H=o.state;H.setBlending(mn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const A=p!==Vi&&this.type===Vi,D=p===Vi&&this.type!==Vi;for(let F=0,N=T.length;F<N;F++){const X=T[F],V=X.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);const K=V.getFrameExtents();if(n.multiply(K),s.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/K.x),n.x=s.x*K.x,V.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/K.y),n.y=s.y*K.y,V.mapSize.y=s.y)),V.map===null||A===!0||D===!0){const ut=this.type!==Vi?{minFilter:gi,magFilter:gi}:{};V.map!==null&&V.map.dispose(),V.map=new zn(n.x,n.y,ut),V.map.texture.name=X.name+".shadowMap",V.camera.updateProjectionMatrix()}o.setRenderTarget(V.map),o.clear();const rt=V.getViewportCount();for(let ut=0;ut<rt;ut++){const st=V.getViewport(ut);r.set(s.x*st.x,s.y*st.y,s.x*st.z,s.y*st.w),H.viewport(r),V.updateMatrices(X,ut),i=V.getFrustum(),_(C,I,V.camera,X,this.type)}V.isPointLightShadow!==!0&&this.type===Vi&&y(V,I),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,o.setRenderTarget(w,M,L)};function y(T,C){const I=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new zn(n.x,n.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,o.setRenderTarget(T.mapPass),o.clear(),o.renderBufferDirect(C,null,I,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,o.setRenderTarget(T.map),o.clear(),o.renderBufferDirect(C,null,I,f,v,null)}function x(T,C,I,w){let M=null;const L=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)M=L;else if(M=I.isPointLight===!0?l:a,o.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const H=M.uuid,A=C.uuid;let D=c[H];D===void 0&&(D={},c[H]=D);let F=D[A];F===void 0&&(F=M.clone(),D[A]=F,C.addEventListener("dispose",R)),M=F}if(M.visible=C.visible,M.wireframe=C.wireframe,w===Vi?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:d[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const H=o.properties.get(M);H.light=I}return M}function _(T,C,I,w,M){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Vi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const A=t.update(T),D=T.material;if(Array.isArray(D)){const F=A.groups;for(let N=0,X=F.length;N<X;N++){const V=F[N],K=D[V.materialIndex];if(K&&K.visible){const rt=x(T,K,w,M);T.onBeforeShadow(o,T,C,I,A,rt,V),o.renderBufferDirect(I,null,A,rt,T,V),T.onAfterShadow(o,T,C,I,A,rt,V)}}}else if(D.visible){const F=x(T,D,w,M);T.onBeforeShadow(o,T,C,I,A,F,null),o.renderBufferDirect(I,null,A,F,T,null),T.onAfterShadow(o,T,C,I,A,F,null)}}const H=T.children;for(let A=0,D=H.length;A<D;A++)_(H[A],C,I,w,M)}function R(T){T.target.removeEventListener("dispose",R);for(const I in c){const w=c[I],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const vy={[Va]:Wa,[qa]:Ya,[$a]:ja,[ws]:Xa,[Wa]:Va,[Ya]:qa,[ja]:$a,[Xa]:ws};function yy(o,t){function e(){let B=!1;const ht=new se;let Y=null;const Q=new se(0,0,0,0);return{setMask:function(mt){Y!==mt&&!B&&(o.colorMask(mt,mt,mt,mt),Y=mt)},setLocked:function(mt){B=mt},setClear:function(mt,ft,Ut,ge,Ie){Ie===!0&&(mt*=ge,ft*=ge,Ut*=ge),ht.set(mt,ft,Ut,ge),Q.equals(ht)===!1&&(o.clearColor(mt,ft,Ut,ge),Q.copy(ht))},reset:function(){B=!1,Y=null,Q.set(-1,0,0,0)}}}function i(){let B=!1,ht=!1,Y=null,Q=null,mt=null;return{setReversed:function(ft){if(ht!==ft){const Ut=t.get("EXT_clip_control");ht?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);const ge=mt;mt=null,this.setClear(ge)}ht=ft},getReversed:function(){return ht},setTest:function(ft){ft?ct(o.DEPTH_TEST):Lt(o.DEPTH_TEST)},setMask:function(ft){Y!==ft&&!B&&(o.depthMask(ft),Y=ft)},setFunc:function(ft){if(ht&&(ft=vy[ft]),Q!==ft){switch(ft){case Va:o.depthFunc(o.NEVER);break;case Wa:o.depthFunc(o.ALWAYS);break;case qa:o.depthFunc(o.LESS);break;case ws:o.depthFunc(o.LEQUAL);break;case $a:o.depthFunc(o.EQUAL);break;case Xa:o.depthFunc(o.GEQUAL);break;case Ya:o.depthFunc(o.GREATER);break;case ja:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Q=ft}},setLocked:function(ft){B=ft},setClear:function(ft){mt!==ft&&(ht&&(ft=1-ft),o.clearDepth(ft),mt=ft)},reset:function(){B=!1,Y=null,Q=null,mt=null,ht=!1}}}function n(){let B=!1,ht=null,Y=null,Q=null,mt=null,ft=null,Ut=null,ge=null,Ie=null;return{setTest:function(ee){B||(ee?ct(o.STENCIL_TEST):Lt(o.STENCIL_TEST))},setMask:function(ee){ht!==ee&&!B&&(o.stencilMask(ee),ht=ee)},setFunc:function(ee,oi,Ri){(Y!==ee||Q!==oi||mt!==Ri)&&(o.stencilFunc(ee,oi,Ri),Y=ee,Q=oi,mt=Ri)},setOp:function(ee,oi,Ri){(ft!==ee||Ut!==oi||ge!==Ri)&&(o.stencilOp(ee,oi,Ri),ft=ee,Ut=oi,ge=Ri)},setLocked:function(ee){B=ee},setClear:function(ee){Ie!==ee&&(o.clearStencil(ee),Ie=ee)},reset:function(){B=!1,ht=null,Y=null,Q=null,mt=null,ft=null,Ut=null,ge=null,Ie=null}}}const s=new e,r=new i,a=new n,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,x=null,_=null,R=null,T=null,C=new Vt(0,0,0),I=0,w=!1,M=null,L=null,H=null,A=null,D=null;const F=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,X=0;const V=o.getParameter(o.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=X>=2);let K=null,rt={};const ut=o.getParameter(o.SCISSOR_BOX),st=o.getParameter(o.VIEWPORT),Wt=new se().fromArray(ut),j=new se().fromArray(st);function et(B,ht,Y,Q){const mt=new Uint8Array(4),ft=o.createTexture();o.bindTexture(B,ft),o.texParameteri(B,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(B,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ut=0;Ut<Y;Ut++)B===o.TEXTURE_3D||B===o.TEXTURE_2D_ARRAY?o.texImage3D(ht,0,o.RGBA,1,1,Q,0,o.RGBA,o.UNSIGNED_BYTE,mt):o.texImage2D(ht+Ut,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,mt);return ft}const xt={};xt[o.TEXTURE_2D]=et(o.TEXTURE_2D,o.TEXTURE_2D,1),xt[o.TEXTURE_CUBE_MAP]=et(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[o.TEXTURE_2D_ARRAY]=et(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),xt[o.TEXTURE_3D]=et(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ct(o.DEPTH_TEST),r.setFunc(ws),qt(!1),$t(Cc),ct(o.CULL_FACE),G(mn);function ct(B){h[B]!==!0&&(o.enable(B),h[B]=!0)}function Lt(B){h[B]!==!1&&(o.disable(B),h[B]=!1)}function Nt(B,ht){return d[B]!==ht?(o.bindFramebuffer(B,ht),d[B]=ht,B===o.DRAW_FRAMEBUFFER&&(d[o.FRAMEBUFFER]=ht),B===o.FRAMEBUFFER&&(d[o.DRAW_FRAMEBUFFER]=ht),!0):!1}function Gt(B,ht){let Y=f,Q=!1;if(B){Y=u.get(ht),Y===void 0&&(Y=[],u.set(ht,Y));const mt=B.textures;if(Y.length!==mt.length||Y[0]!==o.COLOR_ATTACHMENT0){for(let ft=0,Ut=mt.length;ft<Ut;ft++)Y[ft]=o.COLOR_ATTACHMENT0+ft;Y.length=mt.length,Q=!0}}else Y[0]!==o.BACK&&(Y[0]=o.BACK,Q=!0);Q&&o.drawBuffers(Y)}function pe(B){return g!==B?(o.useProgram(B),g=B,!0):!1}const Yt={[Dn]:o.FUNC_ADD,[Mf]:o.FUNC_SUBTRACT,[bf]:o.FUNC_REVERSE_SUBTRACT};Yt[Sf]=o.MIN,Yt[wf]=o.MAX;const ve={[Ef]:o.ZERO,[Tf]:o.ONE,[Af]:o.SRC_COLOR,[Ha]:o.SRC_ALPHA,[Df]:o.SRC_ALPHA_SATURATE,[Lf]:o.DST_COLOR,[Rf]:o.DST_ALPHA,[Cf]:o.ONE_MINUS_SRC_COLOR,[Ga]:o.ONE_MINUS_SRC_ALPHA,[If]:o.ONE_MINUS_DST_COLOR,[Pf]:o.ONE_MINUS_DST_ALPHA,[Nf]:o.CONSTANT_COLOR,[Uf]:o.ONE_MINUS_CONSTANT_COLOR,[Ff]:o.CONSTANT_ALPHA,[kf]:o.ONE_MINUS_CONSTANT_ALPHA};function G(B,ht,Y,Q,mt,ft,Ut,ge,Ie,ee){if(B===mn){v===!0&&(Lt(o.BLEND),v=!1);return}if(v===!1&&(ct(o.BLEND),v=!0),B!==xf){if(B!==m||ee!==w){if((p!==Dn||_!==Dn)&&(o.blendEquation(o.FUNC_ADD),p=Dn,_=Dn),ee)switch(B){case _s:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case za:o.blendFunc(o.ONE,o.ONE);break;case Rc:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Pc:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case _s:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case za:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Rc:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Pc:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,x=null,R=null,T=null,C.set(0,0,0),I=0,m=B,w=ee}return}mt=mt||ht,ft=ft||Y,Ut=Ut||Q,(ht!==p||mt!==_)&&(o.blendEquationSeparate(Yt[ht],Yt[mt]),p=ht,_=mt),(Y!==y||Q!==x||ft!==R||Ut!==T)&&(o.blendFuncSeparate(ve[Y],ve[Q],ve[ft],ve[Ut]),y=Y,x=Q,R=ft,T=Ut),(ge.equals(C)===!1||Ie!==I)&&(o.blendColor(ge.r,ge.g,ge.b,Ie),C.copy(ge),I=Ie),m=B,w=!1}function je(B,ht){B.side===ti?Lt(o.CULL_FACE):ct(o.CULL_FACE);let Y=B.side===ke;ht&&(Y=!Y),qt(Y),B.blending===_s&&B.transparent===!1?G(mn):G(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),s.setMask(B.colorWrite);const Q=B.stencilWrite;a.setTest(Q),Q&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ce(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ct(o.SAMPLE_ALPHA_TO_COVERAGE):Lt(o.SAMPLE_ALPHA_TO_COVERAGE)}function qt(B){M!==B&&(B?o.frontFace(o.CW):o.frontFace(o.CCW),M=B)}function $t(B){B!==yf?(ct(o.CULL_FACE),B!==L&&(B===Cc?o.cullFace(o.BACK):B===_f?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Lt(o.CULL_FACE),L=B}function Rt(B){B!==H&&(N&&o.lineWidth(B),H=B)}function ce(B,ht,Y){B?(ct(o.POLYGON_OFFSET_FILL),(A!==ht||D!==Y)&&(o.polygonOffset(ht,Y),A=ht,D=Y)):Lt(o.POLYGON_OFFSET_FILL)}function Ct(B){B?ct(o.SCISSOR_TEST):Lt(o.SCISSOR_TEST)}function P(B){B===void 0&&(B=o.TEXTURE0+F-1),K!==B&&(o.activeTexture(B),K=B)}function S(B,ht,Y){Y===void 0&&(K===null?Y=o.TEXTURE0+F-1:Y=K);let Q=rt[Y];Q===void 0&&(Q={type:void 0,texture:void 0},rt[Y]=Q),(Q.type!==B||Q.texture!==ht)&&(K!==Y&&(o.activeTexture(Y),K=Y),o.bindTexture(B,ht||xt[B]),Q.type=B,Q.texture=ht)}function W(){const B=rt[K];B!==void 0&&B.type!==void 0&&(o.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function J(){try{o.compressedTexImage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{o.texSubImage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function wt(){try{o.texSubImage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function dt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function jt(){try{o.texStorage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{o.texStorage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function yt(){try{o.texImage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pt(){try{o.texImage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function It(B){Wt.equals(B)===!1&&(o.scissor(B.x,B.y,B.z,B.w),Wt.copy(B))}function _t(B){j.equals(B)===!1&&(o.viewport(B.x,B.y,B.z,B.w),j.copy(B))}function Xt(B,ht){let Y=c.get(ht);Y===void 0&&(Y=new WeakMap,c.set(ht,Y));let Q=Y.get(B);Q===void 0&&(Q=o.getUniformBlockIndex(ht,B.name),Y.set(B,Q))}function Bt(B,ht){const Q=c.get(ht).get(B);l.get(ht)!==Q&&(o.uniformBlockBinding(ht,Q,B.__bindingPointIndex),l.set(ht,Q))}function re(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},K=null,rt={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,x=null,_=null,R=null,T=null,C=new Vt(0,0,0),I=0,w=!1,M=null,L=null,H=null,A=null,D=null,Wt.set(0,0,o.canvas.width,o.canvas.height),j.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ct,disable:Lt,bindFramebuffer:Nt,drawBuffers:Gt,useProgram:pe,setBlending:G,setMaterial:je,setFlipSided:qt,setCullFace:$t,setLineWidth:Rt,setPolygonOffset:ce,setScissorTest:Ct,activeTexture:P,bindTexture:S,unbindTexture:W,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:yt,texImage3D:Pt,updateUBOMapping:Xt,uniformBlockBinding:Bt,texStorage2D:jt,texStorage3D:it,texSubImage2D:Z,texSubImage3D:wt,compressedTexSubImage2D:dt,compressedTexSubImage3D:gt,scissor:It,viewport:_t,reset:re}}function Sh(o,t,e,i){const n=_y(i);switch(e){case Gd:return o*t;case Wd:return o*t;case qd:return o*t*2;case $d:return o*t/n.components*n.byteLength;case Vl:return o*t/n.components*n.byteLength;case Xd:return o*t*2/n.components*n.byteLength;case Wl:return o*t*2/n.components*n.byteLength;case Vd:return o*t*3/n.components*n.byteLength;case pi:return o*t*4/n.components*n.byteLength;case ql:return o*t*4/n.components*n.byteLength;case dr:case ur:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case fr:case pr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case tl:case il:return Math.max(o,16)*Math.max(t,8)/4;case Qa:case el:return Math.max(o,8)*Math.max(t,8)/2;case nl:case sl:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case ol:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case ll:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case hl:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case pl:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case ml:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case gl:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case _l:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case mr:case xl:case Ml:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Yd:case bl:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Sl:case wl:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _y(o){switch(o){case Ji:case Od:return{byteLength:1,components:1};case lo:case zd:case po:return{byteLength:2,components:1};case Hl:case Gl:return{byteLength:2,components:4};case On:case zl:case $i:return{byteLength:4,components:1};case Hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function xy(o,t,e,i,n,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return f?new OffscreenCanvas(P,S):wr("canvas")}function v(P,S,W){let J=1;const tt=Ct(P);if((tt.width>W||tt.height>W)&&(J=W/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Z=Math.floor(J*tt.width),wt=Math.floor(J*tt.height);d===void 0&&(d=g(Z,wt));const dt=S?g(Z,wt):d;return dt.width=Z,dt.height=wt,dt.getContext("2d").drawImage(P,0,0,Z,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+wt+")."),dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){o.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function x(P,S,W,J,tt=!1){if(P!==null){if(o[P]!==void 0)return o[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=S;if(S===o.RED&&(W===o.FLOAT&&(Z=o.R32F),W===o.HALF_FLOAT&&(Z=o.R16F),W===o.UNSIGNED_BYTE&&(Z=o.R8)),S===o.RED_INTEGER&&(W===o.UNSIGNED_BYTE&&(Z=o.R8UI),W===o.UNSIGNED_SHORT&&(Z=o.R16UI),W===o.UNSIGNED_INT&&(Z=o.R32UI),W===o.BYTE&&(Z=o.R8I),W===o.SHORT&&(Z=o.R16I),W===o.INT&&(Z=o.R32I)),S===o.RG&&(W===o.FLOAT&&(Z=o.RG32F),W===o.HALF_FLOAT&&(Z=o.RG16F),W===o.UNSIGNED_BYTE&&(Z=o.RG8)),S===o.RG_INTEGER&&(W===o.UNSIGNED_BYTE&&(Z=o.RG8UI),W===o.UNSIGNED_SHORT&&(Z=o.RG16UI),W===o.UNSIGNED_INT&&(Z=o.RG32UI),W===o.BYTE&&(Z=o.RG8I),W===o.SHORT&&(Z=o.RG16I),W===o.INT&&(Z=o.RG32I)),S===o.RGB_INTEGER&&(W===o.UNSIGNED_BYTE&&(Z=o.RGB8UI),W===o.UNSIGNED_SHORT&&(Z=o.RGB16UI),W===o.UNSIGNED_INT&&(Z=o.RGB32UI),W===o.BYTE&&(Z=o.RGB8I),W===o.SHORT&&(Z=o.RGB16I),W===o.INT&&(Z=o.RGB32I)),S===o.RGBA_INTEGER&&(W===o.UNSIGNED_BYTE&&(Z=o.RGBA8UI),W===o.UNSIGNED_SHORT&&(Z=o.RGBA16UI),W===o.UNSIGNED_INT&&(Z=o.RGBA32UI),W===o.BYTE&&(Z=o.RGBA8I),W===o.SHORT&&(Z=o.RGBA16I),W===o.INT&&(Z=o.RGBA32I)),S===o.RGB&&W===o.UNSIGNED_INT_5_9_9_9_REV&&(Z=o.RGB9_E5),S===o.RGBA){const wt=tt?kr:Kt.getTransfer(J);W===o.FLOAT&&(Z=o.RGBA32F),W===o.HALF_FLOAT&&(Z=o.RGBA16F),W===o.UNSIGNED_BYTE&&(Z=wt===ne?o.SRGB8_ALPHA8:o.RGBA8),W===o.UNSIGNED_SHORT_4_4_4_4&&(Z=o.RGBA4),W===o.UNSIGNED_SHORT_5_5_5_1&&(Z=o.RGB5_A1)}return(Z===o.R16F||Z===o.R32F||Z===o.RG16F||Z===o.RG32F||Z===o.RGBA16F||Z===o.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(P,S){let W;return P?S===null||S===On||S===As?W=o.DEPTH24_STENCIL8:S===$i?W=o.DEPTH32F_STENCIL8:S===lo&&(W=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===On||S===As?W=o.DEPTH_COMPONENT24:S===$i?W=o.DEPTH_COMPONENT32F:S===lo&&(W=o.DEPTH_COMPONENT16),W}function R(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==gi&&P.minFilter!==fi?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function T(P){const S=P.target;S.removeEventListener("dispose",T),I(S),S.isVideoTexture&&h.delete(S)}function C(P){const S=P.target;S.removeEventListener("dispose",C),M(S)}function I(P){const S=i.get(P);if(S.__webglInit===void 0)return;const W=P.source,J=u.get(W);if(J){const tt=J[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&w(P),Object.keys(J).length===0&&u.delete(W)}i.remove(P)}function w(P){const S=i.get(P);o.deleteTexture(S.__webglTexture);const W=P.source,J=u.get(W);delete J[S.__cacheKey],r.memory.textures--}function M(P){const S=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let tt=0;tt<S.__webglFramebuffer[J].length;tt++)o.deleteFramebuffer(S.__webglFramebuffer[J][tt]);else o.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&o.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)o.deleteFramebuffer(S.__webglFramebuffer[J]);else o.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&o.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&o.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&o.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&o.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const W=P.textures;for(let J=0,tt=W.length;J<tt;J++){const Z=i.get(W[J]);Z.__webglTexture&&(o.deleteTexture(Z.__webglTexture),r.memory.textures--),i.remove(W[J])}i.remove(P)}let L=0;function H(){L=0}function A(){const P=L;return P>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+n.maxTextures),L+=1,P}function D(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function F(P,S){const W=i.get(P);if(P.isVideoTexture&&Rt(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(W,P,S);return}}e.bindTexture(o.TEXTURE_2D,W.__webglTexture,o.TEXTURE0+S)}function N(P,S){const W=i.get(P);if(P.version>0&&W.__version!==P.version){j(W,P,S);return}e.bindTexture(o.TEXTURE_2D_ARRAY,W.__webglTexture,o.TEXTURE0+S)}function X(P,S){const W=i.get(P);if(P.version>0&&W.__version!==P.version){j(W,P,S);return}e.bindTexture(o.TEXTURE_3D,W.__webglTexture,o.TEXTURE0+S)}function V(P,S){const W=i.get(P);if(P.version>0&&W.__version!==P.version){et(W,P,S);return}e.bindTexture(o.TEXTURE_CUBE_MAP,W.__webglTexture,o.TEXTURE0+S)}const K={[br]:o.REPEAT,[kn]:o.CLAMP_TO_EDGE,[Ja]:o.MIRRORED_REPEAT},rt={[gi]:o.NEAREST,[$f]:o.NEAREST_MIPMAP_NEAREST,[Ao]:o.NEAREST_MIPMAP_LINEAR,[fi]:o.LINEAR,[Vr]:o.LINEAR_MIPMAP_NEAREST,[fn]:o.LINEAR_MIPMAP_LINEAR},ut={[Kf]:o.NEVER,[ip]:o.ALWAYS,[Zf]:o.LESS,[Kd]:o.LEQUAL,[Jf]:o.EQUAL,[ep]:o.GEQUAL,[Qf]:o.GREATER,[tp]:o.NOTEQUAL};function st(P,S){if(S.type===$i&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===fi||S.magFilter===Vr||S.magFilter===Ao||S.magFilter===fn||S.minFilter===fi||S.minFilter===Vr||S.minFilter===Ao||S.minFilter===fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,K[S.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,K[S.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,K[S.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,rt[S.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,rt[S.minFilter]),S.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===gi||S.minFilter!==Ao&&S.minFilter!==fn||S.type===$i&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");o.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Wt(P,S){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",T));const J=S.source;let tt=u.get(J);tt===void 0&&(tt={},u.set(J,tt));const Z=D(S);if(Z!==P.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,W=!0),tt[Z].usedTimes++;const wt=tt[P.__cacheKey];wt!==void 0&&(tt[P.__cacheKey].usedTimes--,wt.usedTimes===0&&w(S)),P.__cacheKey=Z,P.__webglTexture=tt[Z].texture}return W}function j(P,S,W){let J=o.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=o.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=o.TEXTURE_3D);const tt=Wt(P,S),Z=S.source;e.bindTexture(J,P.__webglTexture,o.TEXTURE0+W);const wt=i.get(Z);if(Z.version!==wt.__version||tt===!0){e.activeTexture(o.TEXTURE0+W);const dt=Kt.getPrimaries(Kt.workingColorSpace),gt=S.colorSpace===dn?null:Kt.getPrimaries(S.colorSpace),jt=S.colorSpace===dn||dt===gt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,S.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,S.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let it=v(S.image,!1,n.maxTextureSize);it=ce(S,it);const yt=s.convert(S.format,S.colorSpace),Pt=s.convert(S.type);let It=x(S.internalFormat,yt,Pt,S.colorSpace,S.isVideoTexture);st(J,S);let _t;const Xt=S.mipmaps,Bt=S.isVideoTexture!==!0,re=wt.__version===void 0||tt===!0,B=Z.dataReady,ht=R(S,it);if(S.isDepthTexture)It=_(S.format===Cs,S.type),re&&(Bt?e.texStorage2D(o.TEXTURE_2D,1,It,it.width,it.height):e.texImage2D(o.TEXTURE_2D,0,It,it.width,it.height,0,yt,Pt,null));else if(S.isDataTexture)if(Xt.length>0){Bt&&re&&e.texStorage2D(o.TEXTURE_2D,ht,It,Xt[0].width,Xt[0].height);for(let Y=0,Q=Xt.length;Y<Q;Y++)_t=Xt[Y],Bt?B&&e.texSubImage2D(o.TEXTURE_2D,Y,0,0,_t.width,_t.height,yt,Pt,_t.data):e.texImage2D(o.TEXTURE_2D,Y,It,_t.width,_t.height,0,yt,Pt,_t.data);S.generateMipmaps=!1}else Bt?(re&&e.texStorage2D(o.TEXTURE_2D,ht,It,it.width,it.height),B&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,it.width,it.height,yt,Pt,it.data)):e.texImage2D(o.TEXTURE_2D,0,It,it.width,it.height,0,yt,Pt,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Bt&&re&&e.texStorage3D(o.TEXTURE_2D_ARRAY,ht,It,Xt[0].width,Xt[0].height,it.depth);for(let Y=0,Q=Xt.length;Y<Q;Y++)if(_t=Xt[Y],S.format!==pi)if(yt!==null)if(Bt){if(B)if(S.layerUpdates.size>0){const mt=Sh(_t.width,_t.height,S.format,S.type);for(const ft of S.layerUpdates){const Ut=_t.data.subarray(ft*mt/_t.data.BYTES_PER_ELEMENT,(ft+1)*mt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Y,0,0,ft,_t.width,_t.height,1,yt,Ut)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Y,0,0,0,_t.width,_t.height,it.depth,yt,_t.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Y,It,_t.width,_t.height,it.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?B&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,Y,0,0,0,_t.width,_t.height,it.depth,yt,Pt,_t.data):e.texImage3D(o.TEXTURE_2D_ARRAY,Y,It,_t.width,_t.height,it.depth,0,yt,Pt,_t.data)}else{Bt&&re&&e.texStorage2D(o.TEXTURE_2D,ht,It,Xt[0].width,Xt[0].height);for(let Y=0,Q=Xt.length;Y<Q;Y++)_t=Xt[Y],S.format!==pi?yt!==null?Bt?B&&e.compressedTexSubImage2D(o.TEXTURE_2D,Y,0,0,_t.width,_t.height,yt,_t.data):e.compressedTexImage2D(o.TEXTURE_2D,Y,It,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?B&&e.texSubImage2D(o.TEXTURE_2D,Y,0,0,_t.width,_t.height,yt,Pt,_t.data):e.texImage2D(o.TEXTURE_2D,Y,It,_t.width,_t.height,0,yt,Pt,_t.data)}else if(S.isDataArrayTexture)if(Bt){if(re&&e.texStorage3D(o.TEXTURE_2D_ARRAY,ht,It,it.width,it.height,it.depth),B)if(S.layerUpdates.size>0){const Y=Sh(it.width,it.height,S.format,S.type);for(const Q of S.layerUpdates){const mt=it.data.subarray(Q*Y/it.data.BYTES_PER_ELEMENT,(Q+1)*Y/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,yt,Pt,mt)}S.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,yt,Pt,it.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,It,it.width,it.height,it.depth,0,yt,Pt,it.data);else if(S.isData3DTexture)Bt?(re&&e.texStorage3D(o.TEXTURE_3D,ht,It,it.width,it.height,it.depth),B&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,yt,Pt,it.data)):e.texImage3D(o.TEXTURE_3D,0,It,it.width,it.height,it.depth,0,yt,Pt,it.data);else if(S.isFramebufferTexture){if(re)if(Bt)e.texStorage2D(o.TEXTURE_2D,ht,It,it.width,it.height);else{let Y=it.width,Q=it.height;for(let mt=0;mt<ht;mt++)e.texImage2D(o.TEXTURE_2D,mt,It,Y,Q,0,yt,Pt,null),Y>>=1,Q>>=1}}else if(Xt.length>0){if(Bt&&re){const Y=Ct(Xt[0]);e.texStorage2D(o.TEXTURE_2D,ht,It,Y.width,Y.height)}for(let Y=0,Q=Xt.length;Y<Q;Y++)_t=Xt[Y],Bt?B&&e.texSubImage2D(o.TEXTURE_2D,Y,0,0,yt,Pt,_t):e.texImage2D(o.TEXTURE_2D,Y,It,yt,Pt,_t);S.generateMipmaps=!1}else if(Bt){if(re){const Y=Ct(it);e.texStorage2D(o.TEXTURE_2D,ht,It,Y.width,Y.height)}B&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,yt,Pt,it)}else e.texImage2D(o.TEXTURE_2D,0,It,yt,Pt,it);m(S)&&p(J),wt.__version=Z.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function et(P,S,W){if(S.image.length!==6)return;const J=Wt(P,S),tt=S.source;e.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+W);const Z=i.get(tt);if(tt.version!==Z.__version||J===!0){e.activeTexture(o.TEXTURE0+W);const wt=Kt.getPrimaries(Kt.workingColorSpace),dt=S.colorSpace===dn?null:Kt.getPrimaries(S.colorSpace),gt=S.colorSpace===dn||wt===dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,S.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,S.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const jt=S.isCompressedTexture||S.image[0].isCompressedTexture,it=S.image[0]&&S.image[0].isDataTexture,yt=[];for(let Q=0;Q<6;Q++)!jt&&!it?yt[Q]=v(S.image[Q],!0,n.maxCubemapSize):yt[Q]=it?S.image[Q].image:S.image[Q],yt[Q]=ce(S,yt[Q]);const Pt=yt[0],It=s.convert(S.format,S.colorSpace),_t=s.convert(S.type),Xt=x(S.internalFormat,It,_t,S.colorSpace),Bt=S.isVideoTexture!==!0,re=Z.__version===void 0||J===!0,B=tt.dataReady;let ht=R(S,Pt);st(o.TEXTURE_CUBE_MAP,S);let Y;if(jt){Bt&&re&&e.texStorage2D(o.TEXTURE_CUBE_MAP,ht,Xt,Pt.width,Pt.height);for(let Q=0;Q<6;Q++){Y=yt[Q].mipmaps;for(let mt=0;mt<Y.length;mt++){const ft=Y[mt];S.format!==pi?It!==null?Bt?B&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,ft.width,ft.height,It,ft.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,Xt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?B&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,ft.width,ft.height,It,_t,ft.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,Xt,ft.width,ft.height,0,It,_t,ft.data)}}}else{if(Y=S.mipmaps,Bt&&re){Y.length>0&&ht++;const Q=Ct(yt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,ht,Xt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){Bt?B&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,yt[Q].width,yt[Q].height,It,_t,yt[Q].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Xt,yt[Q].width,yt[Q].height,0,It,_t,yt[Q].data);for(let mt=0;mt<Y.length;mt++){const Ut=Y[mt].image[Q].image;Bt?B&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,Ut.width,Ut.height,It,_t,Ut.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,Xt,Ut.width,Ut.height,0,It,_t,Ut.data)}}else{Bt?B&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,It,_t,yt[Q]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Xt,It,_t,yt[Q]);for(let mt=0;mt<Y.length;mt++){const ft=Y[mt];Bt?B&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,It,_t,ft.image[Q]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,Xt,It,_t,ft.image[Q])}}}m(S)&&p(o.TEXTURE_CUBE_MAP),Z.__version=tt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function xt(P,S,W,J,tt,Z){const wt=s.convert(W.format,W.colorSpace),dt=s.convert(W.type),gt=x(W.internalFormat,wt,dt,W.colorSpace),jt=i.get(S),it=i.get(W);if(it.__renderTarget=S,!jt.__hasExternalTextures){const yt=Math.max(1,S.width>>Z),Pt=Math.max(1,S.height>>Z);tt===o.TEXTURE_3D||tt===o.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,gt,yt,Pt,S.depth,0,wt,dt,null):e.texImage2D(tt,Z,gt,yt,Pt,0,wt,dt,null)}e.bindFramebuffer(o.FRAMEBUFFER,P),$t(S)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,J,tt,it.__webglTexture,0,qt(S)):(tt===o.TEXTURE_2D||tt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,J,tt,it.__webglTexture,Z),e.bindFramebuffer(o.FRAMEBUFFER,null)}function ct(P,S,W){if(o.bindRenderbuffer(o.RENDERBUFFER,P),S.depthBuffer){const J=S.depthTexture,tt=J&&J.isDepthTexture?J.type:null,Z=_(S.stencilBuffer,tt),wt=S.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=qt(S);$t(S)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,dt,Z,S.width,S.height):W?o.renderbufferStorageMultisample(o.RENDERBUFFER,dt,Z,S.width,S.height):o.renderbufferStorage(o.RENDERBUFFER,Z,S.width,S.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,wt,o.RENDERBUFFER,P)}else{const J=S.textures;for(let tt=0;tt<J.length;tt++){const Z=J[tt],wt=s.convert(Z.format,Z.colorSpace),dt=s.convert(Z.type),gt=x(Z.internalFormat,wt,dt,Z.colorSpace),jt=qt(S);W&&$t(S)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,jt,gt,S.width,S.height):$t(S)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,jt,gt,S.width,S.height):o.renderbufferStorage(o.RENDERBUFFER,gt,S.width,S.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Lt(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),F(S.depthTexture,0);const tt=J.__webglTexture,Z=qt(S);if(S.depthTexture.format===xs)$t(S)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,tt,0,Z):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,tt,0);else if(S.depthTexture.format===Cs)$t(S)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,tt,0,Z):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Nt(P){const S=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=J}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Lt(S.__webglFramebuffer,P)}else if(W){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(o.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=o.createRenderbuffer(),ct(S.__webglDepthbuffer[J],P,!1);else{const tt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[J];o.bindRenderbuffer(o.RENDERBUFFER,Z),o.framebufferRenderbuffer(o.FRAMEBUFFER,tt,o.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(o.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=o.createRenderbuffer(),ct(S.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,tt),o.framebufferRenderbuffer(o.FRAMEBUFFER,J,o.RENDERBUFFER,tt)}e.bindFramebuffer(o.FRAMEBUFFER,null)}function Gt(P,S,W){const J=i.get(P);S!==void 0&&xt(J.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),W!==void 0&&Nt(P)}function pe(P){const S=P.texture,W=i.get(P),J=i.get(S);P.addEventListener("dispose",C);const tt=P.textures,Z=P.isWebGLCubeRenderTarget===!0,wt=tt.length>1;if(wt||(J.__webglTexture===void 0&&(J.__webglTexture=o.createTexture()),J.__version=S.version,r.memory.textures++),Z){W.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[dt]=[];for(let gt=0;gt<S.mipmaps.length;gt++)W.__webglFramebuffer[dt][gt]=o.createFramebuffer()}else W.__webglFramebuffer[dt]=o.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let dt=0;dt<S.mipmaps.length;dt++)W.__webglFramebuffer[dt]=o.createFramebuffer()}else W.__webglFramebuffer=o.createFramebuffer();if(wt)for(let dt=0,gt=tt.length;dt<gt;dt++){const jt=i.get(tt[dt]);jt.__webglTexture===void 0&&(jt.__webglTexture=o.createTexture(),r.memory.textures++)}if(P.samples>0&&$t(P)===!1){W.__webglMultisampledFramebuffer=o.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let dt=0;dt<tt.length;dt++){const gt=tt[dt];W.__webglColorRenderbuffer[dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,W.__webglColorRenderbuffer[dt]);const jt=s.convert(gt.format,gt.colorSpace),it=s.convert(gt.type),yt=x(gt.internalFormat,jt,it,gt.colorSpace,P.isXRRenderTarget===!0),Pt=qt(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,Pt,yt,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+dt,o.RENDERBUFFER,W.__webglColorRenderbuffer[dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=o.createRenderbuffer(),ct(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Z){e.bindTexture(o.TEXTURE_CUBE_MAP,J.__webglTexture),st(o.TEXTURE_CUBE_MAP,S);for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)xt(W.__webglFramebuffer[dt][gt],P,S,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,gt);else xt(W.__webglFramebuffer[dt],P,S,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(S)&&p(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let dt=0,gt=tt.length;dt<gt;dt++){const jt=tt[dt],it=i.get(jt);e.bindTexture(o.TEXTURE_2D,it.__webglTexture),st(o.TEXTURE_2D,jt),xt(W.__webglFramebuffer,P,jt,o.COLOR_ATTACHMENT0+dt,o.TEXTURE_2D,0),m(jt)&&p(o.TEXTURE_2D)}e.unbindTexture()}else{let dt=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(dt,J.__webglTexture),st(dt,S),S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)xt(W.__webglFramebuffer[gt],P,S,o.COLOR_ATTACHMENT0,dt,gt);else xt(W.__webglFramebuffer,P,S,o.COLOR_ATTACHMENT0,dt,0);m(S)&&p(dt),e.unbindTexture()}P.depthBuffer&&Nt(P)}function Yt(P){const S=P.textures;for(let W=0,J=S.length;W<J;W++){const tt=S[W];if(m(tt)){const Z=y(P),wt=i.get(tt).__webglTexture;e.bindTexture(Z,wt),p(Z),e.unbindTexture()}}}const ve=[],G=[];function je(P){if(P.samples>0){if($t(P)===!1){const S=P.textures,W=P.width,J=P.height;let tt=o.COLOR_BUFFER_BIT;const Z=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=i.get(P),dt=S.length>1;if(dt)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(o.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+gt,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,wt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+gt,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=o.STENCIL_BUFFER_BIT)),dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);const jt=i.get(S[gt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,jt,0)}o.blitFramebuffer(0,0,W,J,0,0,W,J,tt,o.NEAREST),l===!0&&(ve.length=0,G.length=0,ve.push(o.COLOR_ATTACHMENT0+gt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ve.push(Z),G.push(Z),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,G)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),dt)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(o.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+gt,o.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);const jt=i.get(S[gt]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,wt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+gt,o.TEXTURE_2D,jt,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const S=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[S])}}}function qt(P){return Math.min(n.maxSamples,P.samples)}function $t(P){const S=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Rt(P){const S=r.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function ce(P,S){const W=P.colorSpace,J=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Ls&&W!==dn&&(Kt.getTransfer(W)===ne?(J!==pi||tt!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}function Ct(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=H,this.setTexture2D=F,this.setTexture2DArray=N,this.setTexture3D=X,this.setTextureCube=V,this.rebindTextures=Gt,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=$t}function My(o,t){function e(i,n=dn){let s;const r=Kt.getTransfer(n);if(i===Ji)return o.UNSIGNED_BYTE;if(i===Hl)return o.UNSIGNED_SHORT_4_4_4_4;if(i===Gl)return o.UNSIGNED_SHORT_5_5_5_1;if(i===Hd)return o.UNSIGNED_INT_5_9_9_9_REV;if(i===Od)return o.BYTE;if(i===zd)return o.SHORT;if(i===lo)return o.UNSIGNED_SHORT;if(i===zl)return o.INT;if(i===On)return o.UNSIGNED_INT;if(i===$i)return o.FLOAT;if(i===po)return o.HALF_FLOAT;if(i===Gd)return o.ALPHA;if(i===Vd)return o.RGB;if(i===pi)return o.RGBA;if(i===Wd)return o.LUMINANCE;if(i===qd)return o.LUMINANCE_ALPHA;if(i===xs)return o.DEPTH_COMPONENT;if(i===Cs)return o.DEPTH_STENCIL;if(i===$d)return o.RED;if(i===Vl)return o.RED_INTEGER;if(i===Xd)return o.RG;if(i===Wl)return o.RG_INTEGER;if(i===ql)return o.RGBA_INTEGER;if(i===dr||i===ur||i===fr||i===pr)if(r===ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===dr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ur)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===dr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ur)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qa||i===tl||i===el||i===il)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Qa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===el)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===il)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nl||i===sl||i===ol)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===nl||i===sl)return r===ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ol)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===rl||i===al||i===ll||i===cl||i===hl||i===dl||i===ul||i===fl||i===pl||i===ml||i===gl||i===vl||i===yl||i===_l)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===rl)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===al)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ll)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cl)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hl)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dl)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ul)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fl)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pl)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ml)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gl)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vl)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_l)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mr||i===xl||i===Ml)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===mr)return r===ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ml)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yd||i===bl||i===Sl||i===wl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===mr)return s.COMPRESSED_RED_RGTC1_EXT;if(i===bl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===As?o.UNSIGNED_INT_24_8:o[i]!==void 0?o[i]:null}return{convert:e}}class by extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class pn extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sy={type:"move"};class ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sy)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new pn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ey=`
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

}`;class Ty{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Be,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new _n({vertexShader:wy,fragmentShader:Ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new At(new Ds(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ay extends Is{constructor(t,e){super();const i=this;let n=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const v=new Ty,m=e.getContextAttributes();let p=null,y=null;const x=[],_=[],R=new Tt;let T=null;const C=new Ge;C.viewport=new se;const I=new Ge;I.viewport=new se;const w=[C,I],M=new by;let L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let et=x[j];return et===void 0&&(et=new ga,x[j]=et),et.getTargetRaySpace()},this.getControllerGrip=function(j){let et=x[j];return et===void 0&&(et=new ga,x[j]=et),et.getGripSpace()},this.getHand=function(j){let et=x[j];return et===void 0&&(et=new ga,x[j]=et),et.getHandSpace()};function A(j){const et=_.indexOf(j.inputSource);if(et===-1)return;const xt=x[et];xt!==void 0&&(xt.update(j.inputSource,j.frame,c||r),xt.dispatchEvent({type:j.type,data:j.inputSource}))}function D(){n.removeEventListener("select",A),n.removeEventListener("selectstart",A),n.removeEventListener("selectend",A),n.removeEventListener("squeeze",A),n.removeEventListener("squeezestart",A),n.removeEventListener("squeezeend",A),n.removeEventListener("end",D),n.removeEventListener("inputsourceschange",F);for(let j=0;j<x.length;j++){const et=_[j];et!==null&&(_[j]=null,x[j].disconnect(et))}L=null,H=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,n=null,y=null,Wt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(j){if(n=j,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",A),n.addEventListener("selectstart",A),n.addEventListener("selectend",A),n.addEventListener("squeeze",A),n.addEventListener("squeezestart",A),n.addEventListener("squeezeend",A),n.addEventListener("end",D),n.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),n.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,et),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new zn(f.framebufferWidth,f.framebufferHeight,{format:pi,type:Ji,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,xt=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?Cs:xs,xt=m.stencil?As:On);const Lt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};d=new XRWebGLBinding(n,e),u=d.createProjectionLayer(Lt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new zn(u.textureWidth,u.textureHeight,{format:pi,type:Ji,depthTexture:new cu(u.textureWidth,u.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(a),Wt.setContext(n),Wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F(j){for(let et=0;et<j.removed.length;et++){const xt=j.removed[et],ct=_.indexOf(xt);ct>=0&&(_[ct]=null,x[ct].disconnect(xt))}for(let et=0;et<j.added.length;et++){const xt=j.added[et];let ct=_.indexOf(xt);if(ct===-1){for(let Nt=0;Nt<x.length;Nt++)if(Nt>=_.length){_.push(xt),ct=Nt;break}else if(_[Nt]===null){_[Nt]=xt,ct=Nt;break}if(ct===-1)break}const Lt=x[ct];Lt&&Lt.connect(xt)}}const N=new U,X=new U;function V(j,et,xt){N.setFromMatrixPosition(et.matrixWorld),X.setFromMatrixPosition(xt.matrixWorld);const ct=N.distanceTo(X),Lt=et.projectionMatrix.elements,Nt=xt.projectionMatrix.elements,Gt=Lt[14]/(Lt[10]-1),pe=Lt[14]/(Lt[10]+1),Yt=(Lt[9]+1)/Lt[5],ve=(Lt[9]-1)/Lt[5],G=(Lt[8]-1)/Lt[0],je=(Nt[8]+1)/Nt[0],qt=Gt*G,$t=Gt*je,Rt=ct/(-G+je),ce=Rt*-G;if(et.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ce),j.translateZ(Rt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Lt[10]===-1)j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Ct=Gt+Rt,P=pe+Rt,S=qt-ce,W=$t+(ct-ce),J=Yt*pe/P*Ct,tt=ve*pe/P*Ct;j.projectionMatrix.makePerspective(S,W,J,tt,Ct,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function K(j,et){et===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(et.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(n===null)return;let et=j.near,xt=j.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(xt=v.depthFar)),M.near=I.near=C.near=et,M.far=I.far=C.far=xt,(L!==M.near||H!==M.far)&&(n.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,H=M.far),C.layers.mask=j.layers.mask|2,I.layers.mask=j.layers.mask|4,M.layers.mask=C.layers.mask|I.layers.mask;const ct=j.parent,Lt=M.cameras;K(M,ct);for(let Nt=0;Nt<Lt.length;Nt++)K(Lt[Nt],ct);Lt.length===2?V(M,C,I):M.projectionMatrix.copy(C.projectionMatrix),rt(j,M,ct)};function rt(j,et,xt){xt===null?j.matrix.copy(et.matrixWorld):(j.matrix.copy(xt.matrixWorld),j.matrix.invert(),j.matrix.multiply(et.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=co*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let ut=null;function st(j,et){if(h=et.getViewerPose(c||r),g=et,h!==null){const xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ct=!1;xt.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let Nt=0;Nt<xt.length;Nt++){const Gt=xt[Nt];let pe=null;if(f!==null)pe=f.getViewport(Gt);else{const ve=d.getViewSubImage(u,Gt);pe=ve.viewport,Nt===0&&(t.setRenderTargetTextures(y,ve.colorTexture,u.ignoreDepthValues?void 0:ve.depthStencilTexture),t.setRenderTarget(y))}let Yt=w[Nt];Yt===void 0&&(Yt=new Ge,Yt.layers.enable(Nt),Yt.viewport=new se,w[Nt]=Yt),Yt.matrix.fromArray(Gt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Gt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(pe.x,pe.y,pe.width,pe.height),Nt===0&&(M.matrix.copy(Yt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(Yt)}const Lt=n.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){const Nt=d.getDepthInformation(xt[0]);Nt&&Nt.isValid&&Nt.texture&&v.init(t,Nt,n.renderState)}}for(let xt=0;xt<x.length;xt++){const ct=_[xt],Lt=x[xt];ct!==null&&Lt!==void 0&&Lt.update(ct,et,c||r)}ut&&ut(j,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}const Wt=new au;Wt.setAnimationLoop(st),this.setAnimationLoop=function(j){ut=j},this.dispose=function(){}}}const Cn=new ni,Cy=new le;function Ry(o,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,su(o)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,y,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,_=y.envMapRotation;x&&(m.envMap.value=x,Cn.copy(_),Cn.x*=-1,Cn.y*=-1,Cn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Cn.y*=-1,Cn.z*=-1),m.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(Cn)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Py(o,t,e,i){let n={},s={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const _=x.program;i.uniformBlockBinding(y,_)}function c(y,x){let _=n[y.id];_===void 0&&(g(y),_=h(y),n[y.id]=_,y.addEventListener("dispose",m));const R=x.program;i.updateUBOMapping(y,R);const T=t.render.frame;s[y.id]!==T&&(u(y),s[y.id]=T)}function h(y){const x=d();y.__bindingPointIndex=x;const _=o.createBuffer(),R=y.__size,T=y.usage;return o.bindBuffer(o.UNIFORM_BUFFER,_),o.bufferData(o.UNIFORM_BUFFER,R,T),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,x,_),_}function d(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const x=n[y.id],_=y.uniforms,R=y.__cache;o.bindBuffer(o.UNIFORM_BUFFER,x);for(let T=0,C=_.length;T<C;T++){const I=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,M=I.length;w<M;w++){const L=I[w];if(f(L,T,w,R)===!0){const H=L.__offset,A=Array.isArray(L.value)?L.value:[L.value];let D=0;for(let F=0;F<A.length;F++){const N=A[F],X=v(N);typeof N=="number"||typeof N=="boolean"?(L.__data[0]=N,o.bufferSubData(o.UNIFORM_BUFFER,H+D,L.__data)):N.isMatrix3?(L.__data[0]=N.elements[0],L.__data[1]=N.elements[1],L.__data[2]=N.elements[2],L.__data[3]=0,L.__data[4]=N.elements[3],L.__data[5]=N.elements[4],L.__data[6]=N.elements[5],L.__data[7]=0,L.__data[8]=N.elements[6],L.__data[9]=N.elements[7],L.__data[10]=N.elements[8],L.__data[11]=0):(N.toArray(L.__data,D),D+=X.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,H,L.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(y,x,_,R){const T=y.value,C=x+"_"+_;if(R[C]===void 0)return typeof T=="number"||typeof T=="boolean"?R[C]=T:R[C]=T.clone(),!0;{const I=R[C];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return R[C]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(y){const x=y.uniforms;let _=0;const R=16;for(let C=0,I=x.length;C<I;C++){const w=Array.isArray(x[C])?x[C]:[x[C]];for(let M=0,L=w.length;M<L;M++){const H=w[M],A=Array.isArray(H.value)?H.value:[H.value];for(let D=0,F=A.length;D<F;D++){const N=A[D],X=v(N),V=_%R,K=V%X.boundary,rt=V+K;_+=K,rt!==0&&R-rt<X.storage&&(_+=R-rt),H.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=X.storage}}}const T=_%R;return T>0&&(_+=R-T),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const _=r.indexOf(x.__bindingPointIndex);r.splice(_,1),o.deleteBuffer(n[x.id]),delete n[x.id],delete s[x.id]}function p(){for(const y in n)o.deleteBuffer(n[y]);r=[],n={},s={}}return{bind:l,update:c,dispose:p}}class pu{constructor(t={}){const{canvas:e=_p(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=gn,this.toneMappingExposure=1;const _=this;let R=!1,T=0,C=0,I=null,w=-1,M=null;const L=new se,H=new se;let A=null;const D=new Vt(0);let F=0,N=e.width,X=e.height,V=1,K=null,rt=null;const ut=new se(0,0,N,X),st=new se(0,0,N,X);let Wt=!1;const j=new jl;let et=!1,xt=!1;const ct=new le,Lt=new le,Nt=new U,Gt=new se,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function ve(){return I===null?V:1}let G=i;function je(E,O){return e.getContext(E,O)}try{const E={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bl}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),G===null){const O="webgl2";if(G=je(O,E),G===null)throw je(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let qt,$t,Rt,ce,Ct,P,S,W,J,tt,Z,wt,dt,gt,jt,it,yt,Pt,It,_t,Xt,Bt,re,B;function ht(){qt=new Fg(G),qt.init(),Bt=new My(G,qt),$t=new Pg(G,qt,t,Bt),Rt=new yy(G,qt),$t.reverseDepthBuffer&&u&&Rt.buffers.depth.setReversed(!0),ce=new Og(G),Ct=new ny,P=new xy(G,qt,Rt,Ct,$t,Bt,ce),S=new Ig(_),W=new Ug(_),J=new $p(G),re=new Cg(G,J),tt=new kg(G,J,ce,re),Z=new Hg(G,tt,J,ce),It=new zg(G,$t,P),it=new Lg(Ct),wt=new iy(_,S,W,qt,$t,re,it),dt=new Ry(_,Ct),gt=new oy,jt=new dy(qt),Pt=new Ag(_,S,W,Rt,Z,f,l),yt=new gy(_,Z,$t),B=new Py(G,ce,$t,Rt),_t=new Rg(G,qt,ce),Xt=new Bg(G,qt,ce),ce.programs=wt.programs,_.capabilities=$t,_.extensions=qt,_.properties=Ct,_.renderLists=gt,_.shadowMap=yt,_.state=Rt,_.info=ce}ht();const Y=new Ay(_,G);this.xr=Y,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const E=qt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=qt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(N,X,!1))},this.getSize=function(E){return E.set(N,X)},this.setSize=function(E,O,q=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=E,X=O,e.width=Math.floor(E*V),e.height=Math.floor(O*V),q===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(N*V,X*V).floor()},this.setDrawingBufferSize=function(E,O,q){N=E,X=O,V=q,e.width=Math.floor(E*q),e.height=Math.floor(O*q),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(ut)},this.setViewport=function(E,O,q,$){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,O,q,$),Rt.viewport(L.copy(ut).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(st)},this.setScissor=function(E,O,q,$){E.isVector4?st.set(E.x,E.y,E.z,E.w):st.set(E,O,q,$),Rt.scissor(H.copy(st).multiplyScalar(V).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(E){Rt.setScissorTest(Wt=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){rt=E},this.getClearColor=function(E){return E.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(E=!0,O=!0,q=!0){let $=0;if(E){let z=!1;if(I!==null){const nt=I.texture.format;z=nt===ql||nt===Wl||nt===Vl}if(z){const nt=I.texture.type,pt=nt===Ji||nt===On||nt===lo||nt===As||nt===Hl||nt===Gl,Mt=Pt.getClearColor(),bt=Pt.getClearAlpha(),Dt=Mt.r,Ft=Mt.g,St=Mt.b;pt?(g[0]=Dt,g[1]=Ft,g[2]=St,g[3]=bt,G.clearBufferuiv(G.COLOR,0,g)):(v[0]=Dt,v[1]=Ft,v[2]=St,v[3]=bt,G.clearBufferiv(G.COLOR,0,v))}else $|=G.COLOR_BUFFER_BIT}O&&($|=G.DEPTH_BUFFER_BIT),q&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),gt.dispose(),jt.dispose(),Ct.dispose(),S.dispose(),W.dispose(),Z.dispose(),re.dispose(),B.dispose(),wt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",xc),Y.removeEventListener("sessionend",Mc),bn.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=ce.autoReset,O=yt.enabled,q=yt.autoUpdate,$=yt.needsUpdate,z=yt.type;ht(),ce.autoReset=E,yt.enabled=O,yt.autoUpdate=q,yt.needsUpdate=$,yt.type=z}function ft(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ut(E){const O=E.target;O.removeEventListener("dispose",Ut),ge(O)}function ge(E){Ie(E),Ct.remove(E)}function Ie(E){const O=Ct.get(E).programs;O!==void 0&&(O.forEach(function(q){wt.releaseProgram(q)}),E.isShaderMaterial&&wt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,q,$,z,nt){O===null&&(O=pe);const pt=z.isMesh&&z.matrixWorld.determinant()<0,Mt=mf(E,O,q,$,z);Rt.setMaterial($,pt);let bt=q.index,Dt=1;if($.wireframe===!0){if(bt=tt.getWireframeAttribute(q),bt===void 0)return;Dt=2}const Ft=q.drawRange,St=q.attributes.position;let Zt=Ft.start*Dt,ae=(Ft.start+Ft.count)*Dt;nt!==null&&(Zt=Math.max(Zt,nt.start*Dt),ae=Math.min(ae,(nt.start+nt.count)*Dt)),bt!==null?(Zt=Math.max(Zt,0),ae=Math.min(ae,bt.count)):St!=null&&(Zt=Math.max(Zt,0),ae=Math.min(ae,St.count));const he=ae-Zt;if(he<0||he===1/0)return;re.setup(z,$,Mt,q,bt);let ze,Qt=_t;if(bt!==null&&(ze=J.get(bt),Qt=Xt,Qt.setIndex(ze)),z.isMesh)$.wireframe===!0?(Rt.setLineWidth($.wireframeLinewidth*ve()),Qt.setMode(G.LINES)):Qt.setMode(G.TRIANGLES);else if(z.isLine){let Et=$.linewidth;Et===void 0&&(Et=1),Rt.setLineWidth(Et*ve()),z.isLineSegments?Qt.setMode(G.LINES):z.isLineLoop?Qt.setMode(G.LINE_LOOP):Qt.setMode(G.LINE_STRIP)}else z.isPoints?Qt.setMode(G.POINTS):z.isSprite&&Qt.setMode(G.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Qt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Et=z._multiDrawStarts,Pi=z._multiDrawCounts,te=z._multiDrawCount,ri=bt?J.get(bt).bytesPerElement:1,Wn=Ct.get($).currentProgram.getUniforms();for(let Ve=0;Ve<te;Ve++)Wn.setValue(G,"_gl_DrawID",Ve),Qt.render(Et[Ve]/ri,Pi[Ve])}else if(z.isInstancedMesh)Qt.renderInstances(Zt,he,z.count);else if(q.isInstancedBufferGeometry){const Et=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pi=Math.min(q.instanceCount,Et);Qt.renderInstances(Zt,he,Pi)}else Qt.render(Zt,he)};function ee(E,O,q){E.transparent===!0&&E.side===ti&&E.forceSinglePass===!1?(E.side=ke,E.needsUpdate=!0,To(E,O,q),E.side=vn,E.needsUpdate=!0,To(E,O,q),E.side=ti):To(E,O,q)}this.compile=function(E,O,q=null){q===null&&(q=E),p=jt.get(q),p.init(O),x.push(p),q.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==q&&E.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const $=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const nt=z.material;if(nt)if(Array.isArray(nt))for(let pt=0;pt<nt.length;pt++){const Mt=nt[pt];ee(Mt,q,z),$.add(Mt)}else ee(nt,q,z),$.add(nt)}),x.pop(),p=null,$},this.compileAsync=function(E,O,q=null){const $=this.compile(E,O,q);return new Promise(z=>{function nt(){if($.forEach(function(pt){Ct.get(pt).currentProgram.isReady()&&$.delete(pt)}),$.size===0){z(E);return}setTimeout(nt,10)}qt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let oi=null;function Ri(E){oi&&oi(E)}function xc(){bn.stop()}function Mc(){bn.start()}const bn=new au;bn.setAnimationLoop(Ri),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(E){oi=E,Y.setAnimationLoop(E),E===null?bn.stop():bn.start()},Y.addEventListener("sessionstart",xc),Y.addEventListener("sessionend",Mc),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,O,I),p=jt.get(E,x.length),p.init(O),x.push(p),Lt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),j.setFromProjectionMatrix(Lt),xt=this.localClippingEnabled,et=it.init(this.clippingPlanes,xt),m=gt.get(E,y.length),m.init(),y.push(m),Y.enabled===!0&&Y.isPresenting===!0){const nt=_.xr.getDepthSensingMesh();nt!==null&&Gr(nt,O,-1/0,_.sortObjects)}Gr(E,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(K,rt),Yt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Yt&&Pt.addToRenderList(m,E),this.info.render.frame++,et===!0&&it.beginShadows();const q=p.state.shadowsArray;yt.render(q,E,O),et===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,z=m.transmissive;if(p.setupLights(),O.isArrayCamera){const nt=O.cameras;if(z.length>0)for(let pt=0,Mt=nt.length;pt<Mt;pt++){const bt=nt[pt];Sc($,z,E,bt)}Yt&&Pt.render(E);for(let pt=0,Mt=nt.length;pt<Mt;pt++){const bt=nt[pt];bc(m,E,bt,bt.viewport)}}else z.length>0&&Sc($,z,E,O),Yt&&Pt.render(E),bc(m,E,O);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(_,E,O),re.resetDefaultState(),w=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],et===!0&&it.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Gr(E,O,q,$){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||j.intersectsSprite(E)){$&&Gt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Lt);const pt=Z.update(E),Mt=E.material;Mt.visible&&m.push(E,pt,Mt,q,Gt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||j.intersectsObject(E))){const pt=Z.update(E),Mt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Gt.copy(E.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Gt.copy(pt.boundingSphere.center)),Gt.applyMatrix4(E.matrixWorld).applyMatrix4(Lt)),Array.isArray(Mt)){const bt=pt.groups;for(let Dt=0,Ft=bt.length;Dt<Ft;Dt++){const St=bt[Dt],Zt=Mt[St.materialIndex];Zt&&Zt.visible&&m.push(E,pt,Zt,q,Gt.z,St)}}else Mt.visible&&m.push(E,pt,Mt,q,Gt.z,null)}}const nt=E.children;for(let pt=0,Mt=nt.length;pt<Mt;pt++)Gr(nt[pt],O,q,$)}function bc(E,O,q,$){const z=E.opaque,nt=E.transmissive,pt=E.transparent;p.setupLightsView(q),et===!0&&it.setGlobalState(_.clippingPlanes,q),$&&Rt.viewport(L.copy($)),z.length>0&&Eo(z,O,q),nt.length>0&&Eo(nt,O,q),pt.length>0&&Eo(pt,O,q),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Sc(E,O,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new zn(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?po:Ji,minFilter:fn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const nt=p.state.transmissionRenderTarget[$.id],pt=$.viewport||L;nt.setSize(pt.z,pt.w);const Mt=_.getRenderTarget();_.setRenderTarget(nt),_.getClearColor(D),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),Yt&&Pt.render(q);const bt=_.toneMapping;_.toneMapping=gn;const Dt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),et===!0&&it.setGlobalState(_.clippingPlanes,$),Eo(E,q,$),P.updateMultisampleRenderTarget(nt),P.updateRenderTargetMipmap(nt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let St=0,Zt=O.length;St<Zt;St++){const ae=O[St],he=ae.object,ze=ae.geometry,Qt=ae.material,Et=ae.group;if(Qt.side===ti&&he.layers.test($.layers)){const Pi=Qt.side;Qt.side=ke,Qt.needsUpdate=!0,wc(he,q,$,ze,Qt,Et),Qt.side=Pi,Qt.needsUpdate=!0,Ft=!0}}Ft===!0&&(P.updateMultisampleRenderTarget(nt),P.updateRenderTargetMipmap(nt))}_.setRenderTarget(Mt),_.setClearColor(D,F),Dt!==void 0&&($.viewport=Dt),_.toneMapping=bt}function Eo(E,O,q){const $=O.isScene===!0?O.overrideMaterial:null;for(let z=0,nt=E.length;z<nt;z++){const pt=E[z],Mt=pt.object,bt=pt.geometry,Dt=$===null?pt.material:$,Ft=pt.group;Mt.layers.test(q.layers)&&wc(Mt,O,q,bt,Dt,Ft)}}function wc(E,O,q,$,z,nt){E.onBeforeRender(_,O,q,$,z,nt),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(_,O,q,$,E,nt),z.transparent===!0&&z.side===ti&&z.forceSinglePass===!1?(z.side=ke,z.needsUpdate=!0,_.renderBufferDirect(q,O,$,z,E,nt),z.side=vn,z.needsUpdate=!0,_.renderBufferDirect(q,O,$,z,E,nt),z.side=ti):_.renderBufferDirect(q,O,$,z,E,nt),E.onAfterRender(_,O,q,$,z,nt)}function To(E,O,q){O.isScene!==!0&&(O=pe);const $=Ct.get(E),z=p.state.lights,nt=p.state.shadowsArray,pt=z.state.version,Mt=wt.getParameters(E,z.state,nt,O,q),bt=wt.getProgramCacheKey(Mt);let Dt=$.programs;$.environment=E.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(E.isMeshStandardMaterial?W:S).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Dt===void 0&&(E.addEventListener("dispose",Ut),Dt=new Map,$.programs=Dt);let Ft=Dt.get(bt);if(Ft!==void 0){if($.currentProgram===Ft&&$.lightsStateVersion===pt)return Tc(E,Mt),Ft}else Mt.uniforms=wt.getUniforms(E),E.onBeforeCompile(Mt,_),Ft=wt.acquireProgram(Mt,bt),Dt.set(bt,Ft),$.uniforms=Mt.uniforms;const St=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(St.clippingPlanes=it.uniform),Tc(E,Mt),$.needsLights=vf(E),$.lightsStateVersion=pt,$.needsLights&&(St.ambientLightColor.value=z.state.ambient,St.lightProbe.value=z.state.probe,St.directionalLights.value=z.state.directional,St.directionalLightShadows.value=z.state.directionalShadow,St.spotLights.value=z.state.spot,St.spotLightShadows.value=z.state.spotShadow,St.rectAreaLights.value=z.state.rectArea,St.ltc_1.value=z.state.rectAreaLTC1,St.ltc_2.value=z.state.rectAreaLTC2,St.pointLights.value=z.state.point,St.pointLightShadows.value=z.state.pointShadow,St.hemisphereLights.value=z.state.hemi,St.directionalShadowMap.value=z.state.directionalShadowMap,St.directionalShadowMatrix.value=z.state.directionalShadowMatrix,St.spotShadowMap.value=z.state.spotShadowMap,St.spotLightMatrix.value=z.state.spotLightMatrix,St.spotLightMap.value=z.state.spotLightMap,St.pointShadowMap.value=z.state.pointShadowMap,St.pointShadowMatrix.value=z.state.pointShadowMatrix),$.currentProgram=Ft,$.uniformsList=null,Ft}function Ec(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=gr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Tc(E,O){const q=Ct.get(E);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function mf(E,O,q,$,z){O.isScene!==!0&&(O=pe),P.resetTextureUnits();const nt=O.fog,pt=$.isMeshStandardMaterial?O.environment:null,Mt=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ls,bt=($.isMeshStandardMaterial?W:S).get($.envMap||pt),Dt=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ft=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),St=!!q.morphAttributes.position,Zt=!!q.morphAttributes.normal,ae=!!q.morphAttributes.color;let he=gn;$.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(he=_.toneMapping);const ze=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Qt=ze!==void 0?ze.length:0,Et=Ct.get($),Pi=p.state.lights;if(et===!0&&(xt===!0||E!==M)){const Ke=E===M&&$.id===w;it.setState($,E,Ke)}let te=!1;$.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==Pi.state.version||Et.outputColorSpace!==Mt||z.isBatchedMesh&&Et.batching===!1||!z.isBatchedMesh&&Et.batching===!0||z.isBatchedMesh&&Et.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Et.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Et.instancing===!1||!z.isInstancedMesh&&Et.instancing===!0||z.isSkinnedMesh&&Et.skinning===!1||!z.isSkinnedMesh&&Et.skinning===!0||z.isInstancedMesh&&Et.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Et.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Et.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Et.instancingMorph===!1&&z.morphTexture!==null||Et.envMap!==bt||$.fog===!0&&Et.fog!==nt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==it.numPlanes||Et.numIntersection!==it.numIntersection)||Et.vertexAlphas!==Dt||Et.vertexTangents!==Ft||Et.morphTargets!==St||Et.morphNormals!==Zt||Et.morphColors!==ae||Et.toneMapping!==he||Et.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Et.__version=$.version);let ri=Et.currentProgram;te===!0&&(ri=To($,O,z));let Wn=!1,Ve=!1,Us=!1;const de=ri.getUniforms(),yi=Et.uniforms;if(Rt.useProgram(ri.program)&&(Wn=!0,Ve=!0,Us=!0),$.id!==w&&(w=$.id,Ve=!0),Wn||M!==E){Rt.buffers.depth.getReversed()?(ct.copy(E.projectionMatrix),Mp(ct),bp(ct),de.setValue(G,"projectionMatrix",ct)):de.setValue(G,"projectionMatrix",E.projectionMatrix),de.setValue(G,"viewMatrix",E.matrixWorldInverse);const en=de.map.cameraPosition;en!==void 0&&en.setValue(G,Nt.setFromMatrixPosition(E.matrixWorld)),$t.logarithmicDepthBuffer&&de.setValue(G,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&de.setValue(G,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Ve=!0,Us=!0)}if(z.isSkinnedMesh){de.setOptional(G,z,"bindMatrix"),de.setOptional(G,z,"bindMatrixInverse");const Ke=z.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),de.setValue(G,"boneTexture",Ke.boneTexture,P))}z.isBatchedMesh&&(de.setOptional(G,z,"batchingTexture"),de.setValue(G,"batchingTexture",z._matricesTexture,P),de.setOptional(G,z,"batchingIdTexture"),de.setValue(G,"batchingIdTexture",z._indirectTexture,P),de.setOptional(G,z,"batchingColorTexture"),z._colorsTexture!==null&&de.setValue(G,"batchingColorTexture",z._colorsTexture,P));const Fs=q.morphAttributes;if((Fs.position!==void 0||Fs.normal!==void 0||Fs.color!==void 0)&&It.update(z,q,ri),(Ve||Et.receiveShadow!==z.receiveShadow)&&(Et.receiveShadow=z.receiveShadow,de.setValue(G,"receiveShadow",z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(yi.envMap.value=bt,yi.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(yi.envMapIntensity.value=O.environmentIntensity),Ve&&(de.setValue(G,"toneMappingExposure",_.toneMappingExposure),Et.needsLights&&gf(yi,Us),nt&&$.fog===!0&&dt.refreshFogUniforms(yi,nt),dt.refreshMaterialUniforms(yi,$,V,X,p.state.transmissionRenderTarget[E.id]),gr.upload(G,Ec(Et),yi,P)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(gr.upload(G,Ec(Et),yi,P),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&de.setValue(G,"center",z.center),de.setValue(G,"modelViewMatrix",z.modelViewMatrix),de.setValue(G,"normalMatrix",z.normalMatrix),de.setValue(G,"modelMatrix",z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Ke=$.uniformsGroups;for(let en=0,nn=Ke.length;en<nn;en++){const Ac=Ke[en];B.update(Ac,ri),B.bind(Ac,ri)}}return ri}function gf(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function vf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,O,q){Ct.get(E.texture).__webglTexture=O,Ct.get(E.depthTexture).__webglTexture=q;const $=Ct.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){const q=Ct.get(E);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,q=0){I=E,T=O,C=q;let $=!0,z=null,nt=!1,pt=!1;if(E){const bt=Ct.get(E);if(bt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(G.FRAMEBUFFER,null),$=!1;else if(bt.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(bt.__hasExternalTextures)P.rebindTextures(E,Ct.get(E.texture).__webglTexture,Ct.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const St=E.depthTexture;if(bt.__boundDepthTexture!==St){if(St!==null&&Ct.has(St)&&(E.width!==St.image.width||E.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}const Dt=E.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(pt=!0);const Ft=Ct.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ft[O])?z=Ft[O][q]:z=Ft[O],nt=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?z=Ct.get(E).__webglMultisampledFramebuffer:Array.isArray(Ft)?z=Ft[q]:z=Ft,L.copy(E.viewport),H.copy(E.scissor),A=E.scissorTest}else L.copy(ut).multiplyScalar(V).floor(),H.copy(st).multiplyScalar(V).floor(),A=Wt;if(Rt.bindFramebuffer(G.FRAMEBUFFER,z)&&$&&Rt.drawBuffers(E,z),Rt.viewport(L),Rt.scissor(H),Rt.setScissorTest(A),nt){const bt=Ct.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+O,bt.__webglTexture,q)}else if(pt){const bt=Ct.get(E.texture),Dt=O||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,bt.__webglTexture,q||0,Dt)}w=-1},this.readRenderTargetPixels=function(E,O,q,$,z,nt,pt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(Mt=Mt[pt]),Mt){Rt.bindFramebuffer(G.FRAMEBUFFER,Mt);try{const bt=E.texture,Dt=bt.format,Ft=bt.type;if(!$t.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-$&&q>=0&&q<=E.height-z&&G.readPixels(O,q,$,z,Bt.convert(Dt),Bt.convert(Ft),nt)}finally{const bt=I!==null?Ct.get(I).__webglFramebuffer:null;Rt.bindFramebuffer(G.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(E,O,q,$,z,nt,pt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(Mt=Mt[pt]),Mt){const bt=E.texture,Dt=bt.format,Ft=bt.type;if(!$t.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-$&&q>=0&&q<=E.height-z){Rt.bindFramebuffer(G.FRAMEBUFFER,Mt);const St=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,St),G.bufferData(G.PIXEL_PACK_BUFFER,nt.byteLength,G.STREAM_READ),G.readPixels(O,q,$,z,Bt.convert(Dt),Bt.convert(Ft),0);const Zt=I!==null?Ct.get(I).__webglFramebuffer:null;Rt.bindFramebuffer(G.FRAMEBUFFER,Zt);const ae=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await xp(G,ae,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,St),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,nt),G.deleteBuffer(St),G.deleteSync(ae),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,q=0){E.isTexture!==!0&&(eo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);const $=Math.pow(2,-q),z=Math.floor(E.image.width*$),nt=Math.floor(E.image.height*$),pt=O!==null?O.x:0,Mt=O!==null?O.y:0;P.setTexture2D(E,0),G.copyTexSubImage2D(G.TEXTURE_2D,q,0,0,pt,Mt,z,nt),Rt.unbindTexture()},this.copyTextureToTexture=function(E,O,q=null,$=null,z=0){E.isTexture!==!0&&(eo("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1],O=arguments[2],z=arguments[3]||0,q=null);let nt,pt,Mt,bt,Dt,Ft,St,Zt,ae;const he=E.isCompressedTexture?E.mipmaps[z]:E.image;q!==null?(nt=q.max.x-q.min.x,pt=q.max.y-q.min.y,Mt=q.isBox3?q.max.z-q.min.z:1,bt=q.min.x,Dt=q.min.y,Ft=q.isBox3?q.min.z:0):(nt=he.width,pt=he.height,Mt=he.depth||1,bt=0,Dt=0,Ft=0),$!==null?(St=$.x,Zt=$.y,ae=$.z):(St=0,Zt=0,ae=0);const ze=Bt.convert(O.format),Qt=Bt.convert(O.type);let Et;O.isData3DTexture?(P.setTexture3D(O,0),Et=G.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(P.setTexture2DArray(O,0),Et=G.TEXTURE_2D_ARRAY):(P.setTexture2D(O,0),Et=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,O.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,O.unpackAlignment);const Pi=G.getParameter(G.UNPACK_ROW_LENGTH),te=G.getParameter(G.UNPACK_IMAGE_HEIGHT),ri=G.getParameter(G.UNPACK_SKIP_PIXELS),Wn=G.getParameter(G.UNPACK_SKIP_ROWS),Ve=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,he.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,he.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,bt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Dt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ft);const Us=E.isDataArrayTexture||E.isData3DTexture,de=O.isDataArrayTexture||O.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const yi=Ct.get(E),Fs=Ct.get(O),Ke=Ct.get(yi.__renderTarget),en=Ct.get(Fs.__renderTarget);Rt.bindFramebuffer(G.READ_FRAMEBUFFER,Ke.__webglFramebuffer),Rt.bindFramebuffer(G.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let nn=0;nn<Mt;nn++)Us&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ct.get(E).__webglTexture,z,Ft+nn),E.isDepthTexture?(de&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ct.get(O).__webglTexture,z,ae+nn),G.blitFramebuffer(bt,Dt,nt,pt,St,Zt,nt,pt,G.DEPTH_BUFFER_BIT,G.NEAREST)):de?G.copyTexSubImage3D(Et,z,St,Zt,ae+nn,bt,Dt,nt,pt):G.copyTexSubImage2D(Et,z,St,Zt,ae+nn,bt,Dt,nt,pt);Rt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else de?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(Et,z,St,Zt,ae,nt,pt,Mt,ze,Qt,he.data):O.isCompressedArrayTexture?G.compressedTexSubImage3D(Et,z,St,Zt,ae,nt,pt,Mt,ze,he.data):G.texSubImage3D(Et,z,St,Zt,ae,nt,pt,Mt,ze,Qt,he):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,z,St,Zt,nt,pt,ze,Qt,he.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,z,St,Zt,he.width,he.height,ze,he.data):G.texSubImage2D(G.TEXTURE_2D,z,St,Zt,nt,pt,ze,Qt,he);G.pixelStorei(G.UNPACK_ROW_LENGTH,Pi),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,te),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ri),G.pixelStorei(G.UNPACK_SKIP_ROWS,Wn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ve),z===0&&O.generateMipmaps&&G.generateMipmap(Et),Rt.unbindTexture()},this.copyTextureToTexture3D=function(E,O,q=null,$=null,z=0){return E.isTexture!==!0&&(eo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,$=arguments[1]||null,E=arguments[2],O=arguments[3],z=arguments[4]||0),eo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,q,$,z)},this.initRenderTarget=function(E){Ct.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),Rt.unbindTexture()},this.resetState=function(){T=0,C=0,I=null,Rt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}class Zl extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ly{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=El,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ue=new U;class Er{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ie(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ui(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),i=ie(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),i=ie(i,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),i=ie(i,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new vi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Er(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class mu extends Vn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let os;const Hs=new U,rs=new U,as=new U,ls=new Tt,Gs=new Tt,gu=new le,Yo=new U,Vs=new U,jo=new U,wh=new Tt,va=new Tt,Eh=new Tt;class Iy extends Re{constructor(t=new mu){if(super(),this.isSprite=!0,this.type="Sprite",os===void 0){os=new Oe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ly(e,5);os.setIndex([0,1,2,0,2,3]),os.setAttribute("position",new Er(i,3,0,!1)),os.setAttribute("uv",new Er(i,2,3,!1))}this.geometry=os,this.material=t,this.center=new Tt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rs.setFromMatrixScale(this.matrixWorld),gu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-as.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const r=this.center;Ko(Yo.set(-.5,-.5,0),as,r,rs,n,s),Ko(Vs.set(.5,-.5,0),as,r,rs,n,s),Ko(jo.set(.5,.5,0),as,r,rs,n,s),wh.set(0,0),va.set(1,0),Eh.set(1,1);let a=t.ray.intersectTriangle(Yo,Vs,jo,!1,Hs);if(a===null&&(Ko(Vs.set(-.5,.5,0),as,r,rs,n,s),va.set(0,1),a=t.ray.intersectTriangle(Yo,jo,Vs,!1,Hs),a===null))return;const l=t.ray.origin.distanceTo(Hs);l<t.near||l>t.far||e.push({distance:l,point:Hs.clone(),uv:ei.getInterpolation(Hs,Yo,Vs,jo,wh,va,Eh,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ko(o,t,e,i,n,s){ls.subVectors(o,e).addScalar(.5).multiply(i),n!==void 0?(Gs.x=s*ls.x-n*ls.y,Gs.y=n*ls.x+s*ls.y):Gs.copy(ls),o.copy(t),o.x+=Gs.x,o.y+=Gs.y,o.applyMatrix4(gu)}class Jl extends Be{constructor(t,e,i,n,s,r,a,l,c){super(t,e,i,n,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dy{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const s=i.length;let r;e?r=e:r=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-r,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===r)return n/(s-1);const h=i[n],u=i[n+1]-h,f=(r-h)/u;return(n+f)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const r=this.getPoint(n),a=this.getPoint(s),l=e||(r.isVector2?new Tt:new U);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new U,n=[],s=[],r=[],a=new U,l=new le;for(let f=0;f<=t;f++){const g=f/t;n[f]=this.getTangentAt(g,new U)}s[0]=new U,r[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),r[0].crossVectors(n[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ce(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(n[f],s[f])}if(e===!0){let f=Math.acos(Ce(s[0].dot(s[t]),-1,1));f/=t,n[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(n[g],f*g)),r[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Th(o,t,e,i,n){const s=(i-t)*.5,r=(n-e)*.5,a=o*o,l=o*a;return(2*e-2*i+s+r)*l+(-3*e+3*i-2*s-r)*a+s*o+e}class Ny extends Dy{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){const i=e,n=this.points,s=(n.length-1)*t,r=Math.floor(s),a=s-r,l=n[r===0?r:r-1],c=n[r],h=n[r>n.length-2?n.length-1:r+1],d=n[r>n.length-3?n.length-1:r+2];return i.set(Th(a,l.x,c.x,h.x,d.x),Th(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new Tt().fromArray(n))}return this}}class Ql extends Oe{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Ce(n,0,Math.PI*2);const s=[],r=[],a=[],l=[],c=[],h=1/e,d=new U,u=new Tt,f=new U,g=new U,v=new U;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=e;y++){const x=i+y*h*n,_=Math.sin(x),R=Math.cos(x);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*_,d.y=t[T].y,d.z=t[T].x*R,r.push(d.x,d.y,d.z),u.x=y/e,u.y=T/(t.length-1),a.push(u.x,u.y);const C=l[3*T+0]*_,I=l[3*T+1],w=l[3*T+0]*R;c.push(C,I,w)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const _=x+y*t.length,R=_,T=_+t.length,C=_+t.length+1,I=_+1;s.push(R,T,I),s.push(C,I,T)}this.setIndex(s),this.setAttribute("position",new oe(r,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ql(t.points,t.segments,t.phiStart,t.phiLength)}}class go extends Oe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],r=[],a=[],l=[],c=new U,h=new Tt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=i+d/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new go(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Hn extends Oe{constructor(t=1,e=1,i=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],d=[],u=[],f=[];let g=0;const v=[],m=i/2;let p=0;y(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2));function y(){const _=new U,R=new U;let T=0;const C=(e-t)/i;for(let I=0;I<=s;I++){const w=[],M=I/s,L=M*(e-t)+t;for(let H=0;H<=n;H++){const A=H/n,D=A*l+a,F=Math.sin(D),N=Math.cos(D);R.x=L*F,R.y=-M*i+m,R.z=L*N,d.push(R.x,R.y,R.z),_.set(F,C,N).normalize(),u.push(_.x,_.y,_.z),f.push(A,1-M),w.push(g++)}v.push(w)}for(let I=0;I<n;I++)for(let w=0;w<s;w++){const M=v[w][I],L=v[w+1][I],H=v[w+1][I+1],A=v[w][I+1];(t>0||w!==0)&&(h.push(M,L,A),T+=3),(e>0||w!==s-1)&&(h.push(L,H,A),T+=3)}c.addGroup(p,T,0),p+=T}function x(_){const R=g,T=new Tt,C=new U;let I=0;const w=_===!0?t:e,M=_===!0?1:-1;for(let H=1;H<=n;H++)d.push(0,m*M,0),u.push(0,M,0),f.push(.5,.5),g++;const L=g;for(let H=0;H<=n;H++){const D=H/n*l+a,F=Math.cos(D),N=Math.sin(D);C.x=w*N,C.y=m*M,C.z=w*F,d.push(C.x,C.y,C.z),u.push(0,M,0),T.x=F*.5+.5,T.y=N*.5*M+.5,f.push(T.x,T.y),g++}for(let H=0;H<n;H++){const A=R+H,D=L+H;_===!0?h.push(D,D+1,A):h.push(D+1,D,A),I+=3}c.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tc extends Oe{constructor(t=.5,e=1,i=32,n=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const a=[],l=[],c=[],h=[];let d=t;const u=(e-t)/n,f=new U,g=new Tt;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const p=s+m/i*r;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<n;v++){const m=v*(i+1);for(let p=0;p<i;p++){const y=p+m,x=y,_=y+i+1,R=y+i+2,T=y+1;a.push(x,_,T),a.push(_,R,T)}}this.setIndex(a),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Qi extends Oe{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const h=[],d=new U,u=new U,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const y=[],x=p/i;let _=0;p===0&&r===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){const T=R/e;d.x=-t*Math.cos(n+T*s)*Math.sin(r+x*a),d.y=t*Math.cos(r+x*a),d.z=t*Math.sin(n+T*s)*Math.sin(r+x*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(T+_,1-x),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){const x=h[p][y+1],_=h[p][y],R=h[p+1][y],T=h[p+1][y+1];(p!==0||r>0)&&f.push(x,_,T),(p!==i-1||l<Math.PI)&&f.push(_,R,T)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ec extends Oe{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const r=[],a=[],l=[],c=[],h=new U,d=new U,u=new U;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){const v=g/n*s,m=f/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){const v=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,y=(n+1)*f+g;r.push(v,m,y),r.push(m,p,y)}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ec(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Uy extends Vn{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Vt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class Ps extends Vn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jd,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ic extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class vu extends ic{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ya=new le,Ah=new U,Ch=new U;class yu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jl,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ah),Ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ch),e.updateMatrixWorld(),ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ya),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Rh=new le,Ws=new U,_a=new U;class Fy extends yu{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Tt(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ws.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ws),_a.copy(i.position),_a.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(_a),i.updateMatrixWorld(),n.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Rh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rh)}}class ky extends ic{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Fy}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class By extends yu{constructor(){super(new lu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rl extends ic{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new By}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ph=new le;class Oy{constructor(t,e,i=0,n=1/0){this.ray=new tu(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Yl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ph.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ph),this}intersectObject(t,e=!0,i=[]){return Pl(t,this,i,e),i.sort(Lh),i}intersectObjects(t,e=!0,i=[]){for(let n=0,s=t.length;n<s;n++)Pl(t[n],this,i,e);return i.sort(Lh),i}}function Lh(o,t){return o.distance-t.distance}function Pl(o,t,e,i){let n=!0;if(o.layers.test(t.layers)&&o.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const s=o.children;for(let r=0,a=s.length;r<a;r++)Pl(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bl);const k=(o,t=document)=>t.querySelector(o),Ee=(o,t=document)=>[...t.querySelectorAll(o)];function zt(o,t,e){const i=document.createElement(o);return t&&(i.className=t),e!=null&&(i.innerHTML=e),i}const Pe=(o,t)=>o+Math.random()*(t-o),_u=o=>o[Math.floor(Math.random()*o.length)];function qi(o,t=Math.random){for(let e=o.length-1;e>0;e--){const i=Math.floor(t()*(e+1));[o[e],o[i]]=[o[i],o[e]]}return o}const me=o=>`${String(Math.floor(o/60)).padStart(2,"0")}:${String(Math.floor(o%60)).padStart(2,"0")}`;function Zi(o,t){try{const e=localStorage.getItem(o);return e?{...t,...JSON.parse(e)}:t}catch{return t}}function Je(o,t){try{localStorage.setItem(o,JSON.stringify(t))}catch{}}const zy="2.0",Hy=3,Gy=5,$e={w:2.6,h:.36,d:1.72},Fi={range:1.3,speedBase:1.45,speedPerFloor:.085,speedMax:4.4,dropGap:1.35,settleGap:.28,perfectEps:.12},ot={W:1,H:.5,D:4/3},Ih=7,vr={easy:{key:"easy",name:"简单",emoji:"🌱",hidden:.25,coins:30,free:{eliminate:1,flip:1},desc:"种类少、盖牌少，适合熟悉规则",mobile:{kinds:10,perKind:6,density:1.1,stackH:1.6},desktop:{kinds:10,perKind:9,density:1,stackH:1.6}},medium:{key:"medium",name:"中等",emoji:"🔥",hidden:.35,coins:20,free:{eliminate:1},desc:"牌堆更厚，盖牌更多",mobile:{kinds:16,perKind:6,density:1.3,stackH:2.4},desktop:{kinds:16,perKind:9,density:1.15,stackH:2.4}},hard:{key:"hard",name:"困难",emoji:"💀",hidden:.45,coins:10,free:{},desc:"牌层层叠叠，盖牌近半",mobile:{kinds:20,perKind:9,density:1.6,stackH:3.6},desktop:{kinds:24,perKind:12,density:1.4,stackH:3.6}}},Yi=()=>window.innerWidth>=1024&&window.innerHeight>=640;function xa(o){const t=vr[o];return{...t,...Yi()?t.desktop:t.mobile}}const Vy=o=>`${o.kinds} 种 · ${o.kinds*o.perKind} 张 · 盖牌 ${Math.round(o.hidden*100)}% · ${o.coins} 金币`,Tr=5,ps={eliminate:{key:"eliminate",name:"消除",icon:"💥",cost:20,hint:"消除：点击桌面上任意一张牌，连同另外两张同图案的牌一起消除"},shuffle:{key:"shuffle",name:"洗牌",icon:"🔀",cost:30,hint:"洗牌：桌面上的牌全部收回，重新分批随机落下"},flip:{key:"flip",name:"翻牌",icon:"🔄",cost:25,hint:`翻牌：随机翻开 ${Tr} 张背面朝上的牌（不足 ${Tr} 张时全部翻开）`},magnet:{key:"magnet",name:"磁铁",icon:"🧲",cost:15,hint:"磁铁：点击候选区的一张牌，把桌面上两张同图案的牌吸过来消除"}},Ll=["eliminate","shuffle","flip","magnet"],Zo=50,xu="ddp.custom.v1",wi={kindsMin:3,kindsMax:40,totalMin:9,totalMax:360,coinsMax:999,priceMax:999},Mu={kinds:12,total:108,hidden:.3,coins:40,prices:{eliminate:20,shuffle:30,flip:25,magnet:15},disabled:[]},no=(o,t,e,i)=>{if(o===""||o==null)return i;const n=Math.round(Number(o));return Number.isFinite(n)?Math.max(t,Math.min(e,n)):i};function bu(o,t){let e=Math.max(3,Math.round(o/(t*3))*3);for(;t*e>wi.totalMax&&e>3;)e-=3;return e}function bs(o){var d;const t=o&&typeof o=="object"?o:{},e=Mu,i=no(t.kinds,wi.kindsMin,wi.kindsMax,e.kinds),n=no(t.total,wi.totalMin,wi.totalMax,e.total),s=bu(n,i),r=Number(t.hidden),a=Number.isFinite(r)?Math.max(0,Math.min(1,r)):e.hidden,l=no(t.coins,0,wi.coinsMax,e.coins),c={};for(const u of Ll)c[u]=no((d=t.prices)==null?void 0:d[u],0,wi.priceMax,e.prices[u]);const h=Ll.filter(u=>Array.isArray(t.disabled)&&t.disabled.includes(u));return{kinds:i,total:i*s,perKind:s,hidden:a,coins:l,prices:c,disabled:h}}function Wy(){return bs(Zi(xu,{}))}function Ma(o){Je(xu,bs(o))}function qy(o){return o<=108?{density:1.1,stackH:1.6}:o<=168?{density:1.2,stackH:2.4}:o<=240?{density:1.35,stackH:3}:{density:1.45,stackH:3.6}}function Il(o,t=wi.kindsMax){const e=bs(o),i=Math.min(e.kinds,Math.max(0,t)),n=bu(e.total,Math.max(1,i)),s=i*n,r=qy(s);return{key:"custom",name:"自定义",emoji:"🛠",hidden:e.hidden,coins:e.coins,free:{},kinds:i,perKind:n,total:s,density:r.density,stackH:r.stackH,prices:e.prices,disabled:e.disabled,requestedKinds:e.kinds,desc:"自己定规则"}}const Dh=(o,t=wi.kindsMax)=>{const e=Il(o,t),i=e.disabled.length?` · 禁用 ${e.disabled.length} 个道具`:"";return`${e.kinds} 种 · ${e.total} 张 · 盖牌 ${Math.round(e.hidden*100)}% · ${e.coins} 金币${i}`},$y=4,Su={easy:{key:"classic-easy",diff:"easy",name:"经典 · 简单",short:"简单",emoji:"🌱",cols:7,rows:4,layers:2,kinds:8,desc:"2 层牌堆，轻松配对"},medium:{key:"classic-medium",diff:"medium",name:"经典 · 中等",short:"中等",emoji:"🔥",cols:9,rows:6,layers:4,kinds:14,mobile:{cols:6,rows:9},desc:"4 层牌堆 · 140 张，需要规划"},hard:{key:"classic-hard",diff:"hard",name:"经典 · 困难",short:"困难",emoji:"💀",cols:10,rows:7,layers:6,kinds:20,mobile:{cols:7,rows:10},desc:"6 层牌堆 · 220 张，层层相压"}},wu=o=>Array.from({length:o.layers},(t,e)=>({layer:e,cols:o.cols-e,rows:o.rows-e})),Xy=o=>wu(o).reduce((t,e)=>t+e.cols*e.rows,0),nc={easy:30,medium:20,hard:10};function Nh(o){const t=o.startsWith("classic-")?o.slice(8):o,e=Su[t];if(!e)return null;const i=!Yi()&&e.mobile?{...e,...e.mobile}:e;return{...i,total:Xy(i),coins:nc[e.diff]??0,free:{}}}const Yy=o=>`${o.layers} 层 · ${o.total} 张 · ${o.kinds} 种 · 初始 ${o.coins} 金币`,ba={key:"endless",name:"无尽模式",emoji:"♾️",timeLimit:600,bonusTime:3,scorePerMatch:3,hidden:.3,hiddenMin:.15,hiddenMax:.55,kinds:12,kindsMin:5,kindsMax:18,waveAreaBoost:.06,waveAreaBoostMax:.6,coins:20,free:{eliminate:1},desc:"10 分钟限时，每消除 +3 秒，见底补牌且每波递增，比总得分",mobile:{wave:27,waveGrowth:3,waveAccel:.3,waveMax:360,density:1.25,stackH:2.2,stackHMax:3.2},desktop:{wave:36,waveGrowth:6,waveAccel:.35,waveMax:360,density:1.15,stackH:2.4,stackHMax:3.4}};function Uh(){return{...ba,...Yi()?ba.desktop:ba.mobile}}const Fh="ddp.endless.v1",Eu={easy:{key:"memory-easy",diff:"easy",name:"翻牌 · 简单",short:"简单",emoji:"🌱",desc:"9 对牌 · 2 层叠加，轻松记忆",desktop:{layers:[[4,3],[3,2]]},mobile:{layers:[[3,4],[2,3]]}},medium:{key:"memory-medium",diff:"medium",name:"翻牌 · 中等",short:"中等",emoji:"🔥",desc:"34 对牌 · 4 层叠加，考验记忆",desktop:{layers:[[6,5],[5,4],[4,3],[3,2]]},mobile:{layers:[[5,6],[4,5],[3,4],[2,3]]}},hard:{key:"memory-hard",diff:"hard",name:"翻牌 · 困难",short:"困难",emoji:"💀",desc:"55 对牌 · 5 层叠加，层层相压",desktop:{layers:[[7,6],[6,5],[5,4],[4,3],[3,2]]},mobile:{layers:[[6,7],[5,6],[4,5],[3,4],[2,3]]}}};function kh(o){const t=o.startsWith("memory-")?o.slice(7):o,e=Eu[t];if(!e)return null;const n=(Yi()?e.desktop:e.mobile).layers.map(([r,a],l)=>({layer:l,cols:r,rows:a})),s=n.reduce((r,a)=>r+a.cols*a.rows,0);if(n.some(r=>r.cols*r.rows%2!==0))throw new Error("翻牌玩法每层张数必须为偶数");return{...e,layers:n,cols:n[0].cols,rows:n[0].rows,total:s,pairs:s/2,coins:nc[e.diff]??0,free:{}}}const jy=o=>`${o.total} 张 · ${o.pairs} 对 · ${o.layers.length} 层 · 初始 ${o.coins} 金币`,Tu={easy:{key:"lian-easy",diff:"easy",name:"连连看 · 简单",short:"简单",emoji:"🌱",cols:6,rows:4,kinds:6,desc:"牌少种类少，轻松上手"},medium:{key:"lian-medium",diff:"medium",name:"连连看 · 中等",short:"中等",emoji:"🔥",cols:8,rows:6,kinds:11,mobileCols:6,mobileRows:8,desc:"牌阵变大，需要规划"},hard:{key:"lian-hard",diff:"hard",name:"连连看 · 困难",short:"困难",emoji:"💀",cols:10,rows:8,kinds:15,mobileCols:8,mobileRows:10,desc:"牌最多、种类最多，考验眼力"}};function Bh(o){const t=o.startsWith("lian-")?o.slice(5):o,e=Tu[t];if(!e)return null;const i=Yi(),n=i?e.cols:e.mobileCols??e.cols,s=i?e.rows:e.mobileRows??e.rows,r=n*s;if(r%2!==0)throw new Error("连连看总张数必须为偶数");const a=Math.max(1,Math.min(i?e.kinds:e.mobileKinds??e.kinds,r/2));return{...e,cols:n,rows:s,kinds:a,total:r,pairs:r/2,coins:nc[e.diff]??0,free:{}}}const Ky=o=>`${o.cols}×${o.rows} · ${o.total} 张 · ${o.kinds} 种 · 初始 ${o.coins} 金币`,Au="ddp.challenge.v1",bi={minSeconds:10,maxSeconds:1800,defaultSeconds:180},Zy=4,Jy=2,Qy=12;function Ar(o){const t=o&&typeof o=="object"?o:{};return{enabled:!!t.enabled,seconds:no(t.seconds,bi.minSeconds,bi.maxSeconds,bi.defaultSeconds)}}function t_(){const o=Zi(Au,{});return{classic:Ar(o.classic),memory:Ar(o.memory)}}function Sa(o){Je(Au,{classic:Ar(o.classic),memory:Ar(o.memory)})}const Oh=16,zh=Tl.degToRad(16),Jo=10,Qo=3.2,e_=2,i_=600,Hh=new U(0,0,0),qs=new Wi(new U(0,1,0),0),wa={green:{sky:16777215,ground:14216930,hemi:1.55,sun:16775663,sunInt:1.75,shadow:.22,tower:{sky:16777215,ground:15135722,hemi:1.95,sun:16775144,sunInt:2,fill:16774109,fillInt:.85,shadow:.2}},wood:{sky:16774371,ground:14861210,hemi:1.5,sun:16769716,sunInt:1.72,shadow:.27,tower:{sky:16775406,ground:15521718,hemi:1.9,sun:16771270,sunInt:1.95,fill:16771789,fillInt:.8,shadow:.24}},night:{sky:15660031,ground:9147847,hemi:1.46,sun:15003135,sunInt:1.66,shadow:.34,tower:{sky:16054271,ground:12831728,hemi:2,sun:16773598,sunInt:2.05,fill:15265535,fillInt:.95,shadow:.3}}};class n_{constructor(t,e){this.canvas=t,this.safeRectFn=e,this.renderer=new pu({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(0,0),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Fd,this.renderer.outputColorSpace=Le,this.renderer.toneMapping=Ol,this.renderer.toneMappingExposure=1,this.scene=new Zl,this.camera=new Ge(Oh,1,.1,1200),this.raycaster=new Oy,this.groundPlane=new Wi(new U(0,1,0),0),this.dir=new U(0,Math.cos(zh),Math.sin(zh)).normalize(),this.baseDir=this.dir.clone(),this.region=null,this.hemi=new vu(16777215,14216930,1.55),this.scene.add(this.hemi);const i=new Rl(16775663,1.75);i.castShadow=!0,i.shadow.mapSize.set(2048,2048),i.shadow.bias=-4e-4,i.shadow.normalBias=.02,i.shadow.camera.near=1,i.shadow.camera.far=60,this.sun=i,this.scene.add(i,i.target),this.fill=new Rl(16777215,0),this.fill.castShadow=!1,this.scene.add(this.fill,this.fill.target),this.theme="green",this.towerLook=!1;const n=new At(new Ds(400,400),new Uy({opacity:.22}));this.shadowMat=n.material,n.rotation.x=-Math.PI/2,n.receiveShadow=!0,this.scene.add(n),window.addEventListener("resize",()=>this.resize()),this.resize()}setTheme(t){this.theme=wa[t]?t:"green",this.applyLighting()}setTowerLook(t){const e=!!t;this.towerLook!==e&&(this.towerLook=e,this.applyLighting())}applyLighting(){const t=wa[this.theme]||wa.green,e=this.towerLook&&t.tower?t.tower:t;this.hemi&&(this.hemi.color.setHex(e.sky),this.hemi.groundColor.setHex(e.ground),this.hemi.intensity=e.hemi),this.sun&&(this.sun.color.setHex(e.sun),this.sun.intensity=e.sunInt),this.fill&&(this.fill.color.setHex(e.fill||16777215),this.fill.intensity=e.fillInt||0),this.shadowMat&&(this.shadowMat.opacity=e.shadow)}resize(){const t=window.innerWidth,e=window.innerHeight;this.w=t,this.h=e,this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.region&&this.fitCamera(this.region)}safeRect(){const t=this.safeRectFn();return{left:t.left+Jo,top:t.top+Jo,right:t.right-Jo,bottom:t.bottom-Jo}}groundPoint(t,e,i=this.groundPlane){this.raycaster.setFromCamera(new Tt(t/this.w*2-1,-(e/this.h)*2+1),this.camera);const n=new U;return this.raycaster.ray.intersectPlane(i,n)?n:null}placeCamera(t,e){this.camera.position.copy(t).addScaledVector(this.dir,e),this.camera.lookAt(t),this.camera.updateMatrixWorld()}groundRectFor(t,e){qs.constant=-e;const i=this.groundPoint(t.left,t.top,qs),n=this.groundPoint(t.right,t.top,qs),s=this.groundPoint(t.left,t.bottom,qs),r=this.groundPoint(t.right,t.bottom,qs),a=this.groundPoint(t.left,t.bottom),l=this.groundPoint(t.right,t.bottom);return!i||!n||!s||!r||!a||!l?null:{x0:Math.max(i.x,s.x),x1:Math.min(n.x,r.x),z0:Math.min(i.z,n.z),z1:Math.max(a.z,l.z)}}baseRect(t,e,i){this.placeCamera(Hh,i);let n=this.groundRectFor(t,e);n||(n={x0:-6,x1:6,z0:-4,z1:4});let s=n.x1-n.x0,r=n.z1-n.z0;const a=(n.x0+n.x1)/2,l=(n.z0+n.z1)/2;return s/r>Qo&&(s=r*Qo),r/s>Qo&&(r=s*Qo),{x0:a-s/2,x1:a+s/2,z0:l-r/2,z1:l+r/2}}solveDist(t){let e=Math.log(e_),i=Math.log(i_);for(let n=0;n<40;n++){const s=(e+i)/2,r=this.baseRect(this.safeRect(),this.headroom||0,Math.exp(s));t(r)?i=s:e=s}return Math.exp(i)}computeRegion(t,e=0){this.dir.copy(this.baseDir),this.headroom=e;const i=this.solveDist(s=>(s.x1-s.x0)*(s.z1-s.z0)>=t),n=this.baseRect(this.safeRect(),e,i);return this.setRegion(n),n}computeLayoutRegion(t,e,i=0){this.dir.copy(this.baseDir),this.headroom=i;const n=this.solveDist(r=>r.x1-r.x0>=t&&r.z1-r.z0>=e),s=this.baseRect(this.safeRect(),i,n);return this.setRegion(s),s}setRegion(t){this.region=t;const e=t.x1-t.x0,i=t.z1-t.z0,n=new U((t.x0+t.x1)/2,0,(t.z0+t.z1)/2);this.sun.position.set(n.x+5,14,n.z+7),this.sun.target.position.copy(n),this.sun.target.updateMatrixWorld();const s=Math.max(e,i)/2+2,r=this.sun.shadow.camera;r.left=-s,r.right=s,r.top=s,r.bottom=-s,r.updateProjectionMatrix(),this.fitCamera(t)}fitCamera(t){const e=n=>n.x0<=t.x0&&n.x1>=t.x1&&n.z0<=t.z0&&n.z1>=t.z1,i=this.solveDist(e);this.placeCamera(Hh,i)}screenPositionOf(t){const e=t.getWorldPosition(new U).project(this.camera);return{x:(e.x+1)/2*this.w,y:(1-e.y)/2*this.h}}projectedTileWidth(t){const e=t.getWorldPosition(new U),i=new U(1,0,0).applyQuaternion(t.quaternion),n=e.clone().addScaledVector(i,ot.W/2),s=e.project(this.camera),r=n.project(this.camera),a=(r.x-s.x)/2*this.w,l=(1-r.y-(1-s.y))/2*this.h;return Math.max(24,Math.hypot(a,l)*2)}pick(t,e,i){this.raycaster.setFromCamera(new Tt(t/this.w*2-1,-(e/this.h)*2+1),this.camera);const n=this.raycaster.intersectObjects(i,!1)[0];return n?n.object:null}frameTower({x:t=0,y:e=2,spanW:i=4.6,spanH:n=6.8}={}){const s=Tl.degToRad(32);this.dir.set(0,Math.sin(s),Math.cos(s)).normalize();const r=Math.tan(Tl.degToRad(Oh)/2),a=this.w/Math.max(1,this.h),l=Math.max(n/(2*r),i/(2*r*a)),c=new U(t,e,0);if(this.placeCamera(c,l),this.sun){this.sun.position.set(t+5,e+11,13),this.sun.target.position.set(t,e,0),this.sun.target.updateMatrixWorld();const h=this.sun.shadow.camera,d=11;h.left=-d,h.right=d,h.top=d,h.bottom=-d,h.near=1,h.far=60,h.updateProjectionMatrix()}this.fill&&(this.fill.position.set(t-7,e+3,14),this.fill.target.position.set(t,e,0),this.fill.target.updateMatrixWorld()),this.region=null}render(){this.renderer.render(this.scene,this.camera)}}const vo="#f4efe2",Ae={w:192,h:256,mx:6,my:8},gs={w:Ae.w-Ae.mx*2,h:Ae.h-Ae.my*2},tr={x:.095,y:.075},Cr=10,Cu=8,Ea=Ae.w*Cr,Ta=Ae.h*Cu,Dl=Cr*Cu-2,Gh=["#ffffff","#fff8ec","#eef8f0","#eef4ff","#fff0f4","#f7f3ff"],s_='"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji","Twemoji Mozilla",sans-serif',Ru='"PingFang SC","Microsoft YaHei","Noto Sans SC","Helvetica Neue",Arial,sans-serif',sc=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6),o_=["🐼","🐱","🐶","🐘","🐙","🦁","🐯","🐰","🦊","🐵","🐸","🐔","🐧","🦆","🐢","🦀","🐠","🦋","🐝","🦉","🌸","🌻","🍉","🍇","🍓","🍣","🥐","🧁","🏮","⭐","🔔","🎈","🚀","⚽","🎲","🧩","🎯","🍀","🌙","❄️"],r_=[{id:"bt0",label:"北",color:"#1f1f1f"},{id:"bt1",label:"發",color:"#2e8b57"},{id:"bt3",label:"中",color:"#c62828"}],a_=[...o_.map((o,t)=>({id:`b${t}`,label:o,kind:"emoji",bg:Gh[t%Gh.length]})),...r_.map(o=>({id:o.id,label:o.label,kind:"text",color:o.color,bg:"#fffdf7"}))],Vh=["#c62828","#1f1f1f","#2e7d32","#1e5aa8","#d2691e","#7b1fa2"],Pu=[{id:"jade",name:"玉格"},{id:"wave",name:"海波"},{id:"bloom",name:"花语"},{id:"night",name:"星夜"},{id:"lucky",name:"吉庆"},{id:"qinghua",name:"青花"},{id:"xuanjin",name:"玄金"}],yo="jade",Lu="ddp.patterns.v1";let Ht=Zi(Lu,{custom:[],disabled:[],back:yo,customBacks:[]});Ht.custom=Array.isArray(Ht.custom)?Ht.custom:[];Ht.disabled=Array.isArray(Ht.disabled)?Ht.disabled:[];Ht.customBacks=Array.isArray(Ht.customBacks)?Ht.customBacks:[];typeof Ht.back!="string"&&(Ht.back=yo);function xn(){Je(Lu,Ht)}const Nl=new Map,er=new Map;function Iu(o){return Nl.get(o)||null}function _o(o){if(Nl.has(o))return Promise.resolve();let t=er.get(o);return t||(t=new Promise(e=>{const i=new Image;i.onload=()=>{Nl.set(o,i),er.delete(o),e()},i.onerror=()=>{er.delete(o),e()},i.src=o}),er.set(o,t)),t}function l_(){const o=[...Ht.custom.filter(t=>t.kind==="image").map(t=>t.image),...Ht.customBacks.map(t=>t.image)];return Promise.all(o.filter(Boolean).map(_o))}const Du=()=>[...a_,...Ht.custom],Wh=o=>o.id.startsWith("c_"),Nu=o=>!Ht.disabled.includes(o.id),Te=()=>Du().filter(Nu);function c_(o){const t=Ht.disabled.indexOf(o.id);t>=0?Ht.disabled.splice(t,1):Ht.disabled.push(o.id),xn()}function h_(o,t){const e=p_(o),i={id:`c_${sc()}`,label:o.trim(),kind:e,color:t||"#c62828",bg:e==="emoji"?"#ffffff":"#fffdf7"};return Ht.custom.push(i),xn(),i}function d_(o){const t={id:`c_${sc()}`,label:"图片",kind:"image",image:o,bg:"#ffffff"};return _o(o),Ht.custom.push(t),xn(),t}function u_(o){Ht.custom=Ht.custom.filter(t=>t.id!==o),Ht.disabled=Ht.disabled.filter(t=>t!==o),xn()}const f_=/^[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{20E3}\u{1F3FB}-\u{1F3FF}\s]+$/u;function p_(o){return f_.test(o.trim())?"emoji":"text"}function ir(){if(Pu.some(t=>t.id===Ht.back))return{kind:"builtin",id:Ht.back};const o=Ht.customBacks.find(t=>t.id===Ht.back);return o?{kind:"image",id:o.id,image:o.image}:{kind:"builtin",id:yo}}const m_=()=>Ht.back,g_=()=>[...Ht.customBacks];function v_(o){Ht.back=o,xn()}function y_(o){const t={id:`cb_${sc()}`,image:o};return _o(o),Ht.customBacks.push(t),xn(),t}function __(o){Ht.customBacks=Ht.customBacks.filter(t=>t.id!==o),Ht.back===o&&(Ht.back=yo),xn()}function x_(){Ht={custom:[],disabled:[],back:yo,customBacks:[]},xn()}function Uu(o,t,e){return new Promise((i,n)=>{const s=new FileReader;s.onerror=n,s.onload=()=>{const r=new Image;r.onerror=n,r.onload=()=>{const a=document.createElement("canvas");a.width=t,a.height=e;const l=a.getContext("2d"),c=Math.max(t/r.naturalWidth,e/r.naturalHeight),h=r.naturalWidth*c,d=r.naturalHeight*c;l.drawImage(r,(t-h)/2,(e-d)/2,h,d),i(a.toDataURL("image/png"))},r.src=s.result},s.readAsDataURL(o)})}async function M_(o){const t=d_(await Uu(o,128,128));return await _o(t.image),t}async function b_(o){const t=y_(await Uu(o,144,192));return await _o(t.image),t}function yr(o,t,e,i,n,s){o.beginPath(),o.moveTo(t+s,e),o.arcTo(t+i,e,t+i,e+n,s),o.arcTo(t+i,e+n,t,e+n,s),o.arcTo(t,e+n,t,e,s),o.arcTo(t,e,t+i,e,s),o.closePath()}function $s(o,t,e,i,n){o.font=t(e);const s=o.measureText(i).width;return s>n&&(e*=n/s,o.font=t(e)),e}function S_(o,t,e,i,n,s){o.beginPath();for(let r=0;r<s*2;r++){const a=r%2?n:i,l=-Math.PI/2+r*Math.PI/s;o.lineTo(t+Math.cos(l)*a,e+Math.sin(l)*a)}o.closePath(),o.fill()}function oc(o,t,e,i,n,s){yr(o,t,e,i,n,i*.16),o.fillStyle=s.bg||"#ffffff",o.fill(),o.lineWidth=Math.max(2,i*.02),o.strokeStyle="rgba(60,40,20,0.10)",o.stroke(),yr(o,t+i*.035,e+i*.035,i-i*.07,n-i*.07,i*.13),o.lineWidth=Math.max(1.5,i*.015),o.strokeStyle="rgba(255,255,255,0.95)",o.stroke(),o.textAlign="center",o.textBaseline="middle";const r=t+i/2,a=e+n/2;if(s.kind==="image"){const d=s.image&&Iu(s.image);if(!d||!d.naturalWidth){o.fillStyle="#e5e0d5",yr(o,t+i*.2,e+n*.28,i*.6,n*.44,i*.08),o.fill();return}const u=i*.17,f=Math.min((i-u*2)/d.naturalWidth,(n-u*2)/d.naturalHeight),g=d.naturalWidth*f,v=d.naturalHeight*f;o.drawImage(d,r-g/2,a-v/2,g,v);return}if(s.kind==="emoji"){const u=$s(o,f=>`${Math.round(f)}px ${s_}`,n*.56,s.label,i*.8);o.fillStyle="#000",o.fillText(s.label,r,a+u*.06);return}const l=[...s.label],c=d=>`900 ${Math.round(d)}px ${Ru}`;o.fillStyle=s.color||"#c62828";const h=i*.78;if(l.length===1){const d=$s(o,c,n*.62,l[0],h);o.fillText(l[0],r,a+d*.04)}else if(l.length===2){const d=$s(o,c,n*.38,l[0],h);o.font=c(d),o.fillText(l[0],r,e+n*.31),o.fillText(l[1],r,e+n*.69)}else if(l.length===3){const d=$s(o,c,n*.28,l[0],h);o.font=c(d),o.fillText(l[0],r,e+n*.22),o.fillText(l[1],r,e+n*.5),o.fillText(l[2],r,e+n*.78)}else{const d=$s(o,c,i*.42,l[0],i*.44);o.font=c(d),o.fillText(l[0],t+i*.27,e+n*.27),o.fillText(l[1],t+i*.73,e+n*.27),o.fillText(l[2],t+i*.27,e+n*.73),o.fillText(l[3],t+i*.73,e+n*.73)}}function Fu(o,t,e,i,n,s){const r=i*.16,a=Math.max(2,i*.022),l=(c,h)=>yr(o,t+c,e+c,i-c*2,n-c*2,h);if(s.kind==="image"){const c=s.image&&Iu(s.image);if(l(0,r),o.fillStyle=vo,o.fill(),c&&c.naturalWidth){o.save(),l(0,r),o.clip();const h=Math.max(i/c.naturalWidth,n/c.naturalHeight),d=c.naturalWidth*h,u=c.naturalHeight*h;o.drawImage(c,t+(i-d)/2,e+(n-u)/2,d,u),o.restore()}o.lineWidth=a,o.strokeStyle="rgba(60,40,20,0.18)",l(0,r),o.stroke();return}switch(s.id){case"wave":{l(0,r),o.fillStyle="#dff1f5",o.fill(),o.lineWidth=a,o.strokeStyle="#2a8ca3",o.stroke(),o.save(),l(a,r-a),o.clip(),o.strokeStyle="rgba(42,140,163,0.55)",o.lineWidth=a*.7;const c=i*.36;for(let h=0;;h++){const d=e+n-h*c*.5;if(d<e-c)break;const u=h%2?c/2:0;for(let f=t-c+u;f<t+i+c;f+=c)for(let g=1;g<=3;g++)o.beginPath(),o.arc(f,d,c/2*(g/3),Math.PI,0),o.stroke()}o.restore();break}case"bloom":{l(0,r),o.fillStyle="#ffe7ee",o.fill(),o.lineWidth=a,o.strokeStyle="#d94f78",o.stroke();const c=t+i/2,h=e+n/2,d=i*.3;o.fillStyle="#f47ea3";for(let u=0;u<5;u++){const f=-Math.PI/2+u*2*Math.PI/5;o.beginPath(),o.ellipse(c+Math.cos(f)*d*.6,h+Math.sin(f)*d*.6,d*.42,d*.28,f,0,Math.PI*2),o.fill()}o.beginPath(),o.arc(c,h,d*.28,0,Math.PI*2),o.fillStyle="#fff1a8",o.fill(),o.lineWidth=a*.6,o.strokeStyle="#e0b73a",o.stroke(),o.fillStyle="rgba(217,79,120,0.45)";for(const[u,f]of[[.2,.13],[.8,.13],[.2,.87],[.8,.87]])o.beginPath(),o.arc(t+i*u,e+n*f,i*.035,0,Math.PI*2),o.fill();break}case"night":{l(0,r),o.fillStyle="#233a6b",o.fill(),o.lineWidth=a,o.strokeStyle="#f4b942",o.stroke(),o.lineWidth=a*.5,o.strokeStyle="rgba(244,185,66,0.6)",l(a*2.2,r*.8),o.stroke();const c=t+i*.5,h=e+n*.4,d=i*.2;o.fillStyle="#f8d56a",o.beginPath(),o.arc(c,h,d,0,Math.PI*2),o.fill(),o.fillStyle="#233a6b",o.beginPath(),o.arc(c+d*.45,h-d*.25,d*.85,0,Math.PI*2),o.fill(),o.fillStyle="#f8d56a";const u=[[.22,.17,.05],[.78,.22,.04],[.3,.64,.035],[.74,.6,.05],[.5,.82,.04],[.24,.87,.03],[.8,.85,.03],[.5,.12,.03]];for(const[f,g,v]of u)S_(o,t+i*f,e+n*g,i*v*2,i*v*.7,4);break}case"lucky":{l(0,r),o.fillStyle="#cf3a2d",o.fill(),o.lineWidth=a,o.strokeStyle="#f6cf5a",o.stroke(),o.lineWidth=a*.6,o.strokeStyle="rgba(246,207,90,0.8)",l(a*2.2,r*.8),o.stroke();const c=t+i/2,h=e+n/2,d=i*.3;o.beginPath(),o.arc(c,h,d,0,Math.PI*2),o.fillStyle="#f6cf5a",o.fill(),o.beginPath(),o.arc(c,h,d*.84,0,Math.PI*2),o.lineWidth=a*.6,o.strokeStyle="#cf3a2d",o.stroke(),o.fillStyle="#cf3a2d",o.font=`900 ${Math.round(i*.38)}px ${Ru}`,o.textAlign="center",o.textBaseline="middle",o.fillText("福",c,h+i*.015),o.fillStyle="#f6cf5a";for(const[u,f]of[[.22,.14],[.78,.14],[.22,.86],[.78,.86]])o.beginPath(),o.arc(t+i*u,e+n*f,i*.035,0,Math.PI*2),o.fill();break}case"qinghua":{const c="#2b5cab",h="#f7f9fd";l(0,r),o.fillStyle=h,o.fill(),o.lineWidth=a,o.strokeStyle=c,o.stroke(),o.lineWidth=a*.5,o.strokeStyle="rgba(43,92,171,0.55)",l(a*2.2,r*.8),o.stroke();const d=t+i/2,u=e+n/2,f=i*.28;o.fillStyle=c;for(let g=0;g<8;g++){const v=g/8*Math.PI*2;o.beginPath(),o.ellipse(d+Math.cos(v)*f*.66,u+Math.sin(v)*f*.66,f*.42,f*.2,v,0,Math.PI*2),o.fill()}o.fillStyle=h;for(let g=0;g<8;g++){const v=(g+.5)/8*Math.PI*2;o.beginPath(),o.ellipse(d+Math.cos(v)*f*.38,u+Math.sin(v)*f*.38,f*.3,f*.13,v,0,Math.PI*2),o.fill()}o.beginPath(),o.arc(d,u,f*.2,0,Math.PI*2),o.fillStyle=c,o.fill(),o.beginPath(),o.arc(d,u,f*.09,0,Math.PI*2),o.fillStyle=h,o.fill(),o.beginPath(),o.arc(d,u,f*1.2,0,Math.PI*2),o.lineWidth=a*.6,o.strokeStyle=c,o.stroke();for(const[g,v]of[[.2,.12],[.8,.12],[.2,.88],[.8,.88]]){const m=t+i*g,p=e+n*v,y=i*.055;o.fillStyle=c;for(let x=0;x<4;x++){const _=x/4*Math.PI*2+Math.PI/4;o.beginPath(),o.ellipse(m+Math.cos(_)*y*.75,p+Math.sin(_)*y*.75,y*.62,y*.34,_,0,Math.PI*2),o.fill()}o.beginPath(),o.arc(m,p,y*.3,0,Math.PI*2),o.fillStyle=h,o.fill()}break}case"xuanjin":{const c="#e0b65c",h="#8a6420";l(0,r);const d=o.createLinearGradient(0,e,0,e+n);d.addColorStop(0,"#32353d"),d.addColorStop(1,"#1b1d23"),o.fillStyle=d,o.fill(),o.lineWidth=a,o.strokeStyle=c,o.stroke(),o.lineWidth=a*.45,o.strokeStyle="rgba(224,182,92,0.55)",l(a*2.2,r*.8),o.stroke(),o.strokeStyle=c,o.lineWidth=a*.6,o.lineJoin="miter";const u=i*.05,f=a*3.6;for(const[x,_]of[[1,1],[-1,1],[1,-1],[-1,-1]]){const R=x>0?t+f:t+i-f,T=_>0?e+f:e+n-f;o.beginPath(),o.moveTo(R,T+_*u*3.2),o.lineTo(R,T),o.lineTo(R+x*u*3.2,T),o.lineTo(R+x*u*3.2,T+_*u*2.1),o.lineTo(R+x*u*1.1,T+_*u*2.1),o.lineTo(R+x*u*1.1,T+_*u*1.1),o.lineTo(R+x*u*2.1,T+_*u*1.1),o.stroke()}const g=t+i/2,v=e+n/2,m=i*.27,p=o.createLinearGradient(g-m,v-m,g+m,v+m);p.addColorStop(0,"#f5d98f"),p.addColorStop(1,"#c4903a"),o.beginPath(),o.arc(g,v,m,0,Math.PI*2),o.fillStyle=p,o.fill(),o.lineWidth=a*.6,o.strokeStyle=h,o.stroke();const y=m*.32;o.beginPath(),o.arc(g,v,m*.78,0,Math.PI*2),o.lineWidth=a*.45,o.strokeStyle="rgba(138,100,32,0.75)",o.stroke(),o.fillStyle="#20232a",o.fillRect(g-y,v-y,y*2,y*2),o.lineWidth=a*.6,o.strokeStyle=h,o.strokeRect(g-y,v-y,y*2,y*2);break}case"jade":default:{l(0,r);const c=o.createLinearGradient(0,e,0,e+n);c.addColorStop(0,"#eef6ef"),c.addColorStop(1,"#cbe3d4"),o.fillStyle=c,o.fill(),o.lineWidth=a,o.strokeStyle="#2f8a68",o.stroke(),o.save(),l(a*1.2,r-a*.8),o.clip();const h=i*.2;for(let p=0;p<2;p++){o.strokeStyle=p?"rgba(255,255,255,0.6)":"rgba(47,138,104,0.4)",o.lineWidth=p?Math.max(1,i*.008):Math.max(1.5,i*.02);const y=p?i*.016:0;for(let x=-n;x<i+n;x+=h)o.beginPath(),o.moveTo(t+x+y,e),o.lineTo(t+x+n+y,e+n),o.stroke(),o.beginPath(),o.moveTo(t+x+n+y,e),o.lineTo(t+x+y,e+n),o.stroke()}o.restore(),o.lineWidth=a*.5,o.strokeStyle="rgba(186,146,66,0.8)",l(a*2.6,r*.8),o.stroke();const d=t+i/2,u=e+n/2,f=i*.24,g=n*.17,v=p=>{o.beginPath(),o.moveTo(d,u-g*p),o.lineTo(d+f*p,u),o.lineTo(d,u+g*p),o.lineTo(d-f*p,u),o.closePath()};o.save(),o.shadowColor="rgba(20,70,50,0.35)",o.shadowBlur=i*.05,o.shadowOffsetY=i*.012,v(1);const m=o.createLinearGradient(d-f,u-g,d+f,u+g);m.addColorStop(0,"#a4e0c3"),m.addColorStop(.5,"#4fae8b"),m.addColorStop(1,"#2a7a5c"),o.fillStyle=m,o.fill(),o.restore(),v(1),o.lineWidth=Math.max(2,i*.022),o.strokeStyle="#256b50",o.stroke(),v(.62),o.lineWidth=Math.max(1.5,i*.014),o.strokeStyle="rgba(255,255,255,0.88)",o.stroke(),o.beginPath(),o.arc(d,u,i*.035,0,Math.PI*2),o.fillStyle="#e2b659",o.fill(),o.fillStyle="rgba(226,182,89,0.9)";for(const[p,y]of[[.2,.12],[.8,.12],[.2,.88],[.8,.88]])o.beginPath(),o.arc(t+i*p,e+n*y,i*.022,0,Math.PI*2),o.fill()}}}function w_(o,t,e,i,n){const s=o.createLinearGradient(0,e,0,e+n);s.addColorStop(0,"#fffdf8"),s.addColorStop(1,"#efe7d5"),o.fillStyle=s,o.fillRect(t,e,i,n)}const ho=(o,t,e=gs.w,i=gs.h)=>({x:o+e*tr.x,y:t+i*tr.y,w:e*(1-tr.x*2),h:i*(1-tr.y*2)});function cs(o,t){const e=o.slice(0,Dl),i=document.createElement("canvas");i.width=Ea,i.height=Ta;const n=i.getContext("2d"),s=f=>({x:f%Cr*Ae.w,y:Math.floor(f/Cr)*Ae.h}),r=(f,g)=>{n.fillStyle=vo,n.fillRect(f,g,Ae.w,Ae.h)},a=f=>{const{x:g,y:v}=s(f),m=g+Ae.mx,p=v+Ae.my;return{u0:m/Ea,u1:(m+gs.w)/Ea,v0:1-(p+gs.h)/Ta,v1:1-p/Ta}};let l=s(0);r(l.x,l.y),w_(n,l.x+Ae.mx,l.y+Ae.my,gs.w,gs.h);const c={canvas:i,cells:new Map,patterns:e,back:t},h=f=>{const{x:g,y:v}=s(1);r(g,v);const m=ho(g+Ae.mx,v+Ae.my);Fu(n,m.x,m.y,m.w,m.h,f),c.back=f};h(t),c.cells.set("__side",a(0)),c.cells.set("__back",a(1)),e.forEach((f,g)=>{const v=g+2,{x:m,y:p}=s(v);r(m,p);const y=ho(m+Ae.mx,p+Ae.my);oc(n,y.x,y.y,y.w,y.h,f),c.cells.set(f.id,a(v))});const d=new Jl(i);d.colorSpace=Le,d.anisotropy=8,d.generateMipmaps=!0,d.minFilter=fn,d.magFilter=fi;const u=new Ps({map:d,roughness:.55,metalness:0});return c.texture=d,c.material=u,c.redrawBack=f=>{h(f),d.needsUpdate=!0},c}const Qe={w:96,h:128},qh=new Map;function Un(o){let t=qh.get(o.id);if(!t){const e=document.createElement("canvas");e.width=Qe.w,e.height=Qe.h;const i=e.getContext("2d");i.fillStyle=vo,i.fillRect(0,0,Qe.w,Qe.h);const n=ho(0,0,Qe.w,Qe.h);oc(i,n.x,n.y,n.w,n.h,o),t=e.toDataURL(),qh.set(o.id,t)}return t}const hs={w:288,h:384},$h=new Map;function Xh(o){let t=$h.get(o.id);if(!t){const e=document.createElement("canvas");e.width=hs.w,e.height=hs.h;const i=e.getContext("2d");i.fillStyle=vo,i.fillRect(0,0,hs.w,hs.h);const n=ho(0,0,hs.w,hs.h);oc(i,n.x,n.y,n.w,n.h,o),t=e.toDataURL(),$h.set(o.id,t)}return t}const Yh=new Map;function jh(o){let t=Yh.get(o.id);if(!t){const e=document.createElement("canvas");e.width=Qe.w,e.height=Qe.h;const i=e.getContext("2d");i.fillStyle=vo,i.fillRect(0,0,Qe.w,Qe.h);const n=ho(0,0,Qe.w,Qe.h);Fu(i,n.x,n.y,n.w,n.h,o),t=e.toDataURL(),Yh.set(o.id,t)}return t}class mi{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){const t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){const t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){const e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new b);const e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new b);const i=this.elements,n=t.x,s=t.y,r=t.z;return e.x=i[0]*n+i[1]*s+i[2]*r,e.y=i[3]*n+i[4]*s+i[5]*r,e.z=i[6]*n+i[7]*s+i[8]*r,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new mi);const i=this.elements,n=t.elements,s=e.elements,r=i[0],a=i[1],l=i[2],c=i[3],h=i[4],d=i[5],u=i[6],f=i[7],g=i[8],v=n[0],m=n[1],p=n[2],y=n[3],x=n[4],_=n[5],R=n[6],T=n[7],C=n[8];return s[0]=r*v+a*y+l*R,s[1]=r*m+a*x+l*T,s[2]=r*p+a*_+l*C,s[3]=c*v+h*y+d*R,s[4]=c*m+h*x+d*T,s[5]=c*p+h*_+d*C,s[6]=u*v+f*y+g*R,s[7]=u*m+f*x+g*T,s[8]=u*p+f*_+g*C,e}scale(t,e){e===void 0&&(e=new mi);const i=this.elements,n=e.elements;for(let s=0;s!==3;s++)n[3*s+0]=t.x*i[3*s+0],n[3*s+1]=t.y*i[3*s+1],n[3*s+2]=t.z*i[3*s+2];return e}solve(t,e){e===void 0&&(e=new b);const i=3,n=4,s=[];let r,a;for(r=0;r<i*n;r++)s.push(0);for(r=0;r<3;r++)for(a=0;a<3;a++)s[r+n*a]=this.elements[r+3*a];s[3]=t.x,s[7]=t.y,s[11]=t.z;let l=3;const c=l;let h;const d=4;let u;do{if(r=c-l,s[r+n*r]===0){for(a=r+1;a<c;a++)if(s[r+n*a]!==0){h=d;do u=d-h,s[u+n*r]+=s[u+n*a];while(--h);break}}if(s[r+n*r]!==0)for(a=r+1;a<c;a++){const f=s[r+n*a]/s[r+n*r];h=d;do u=d-h,s[u+n*a]=u<=r?0:s[u+n*a]-s[u+n*r]*f;while(--h)}}while(--l);if(e.z=s[2*n+3]/s[2*n+2],e.y=(s[1*n+3]-s[1*n+2]*e.z)/s[1*n+1],e.x=(s[0*n+3]-s[0*n+2]*e.z-s[0*n+1]*e.y)/s[0*n+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,i){if(i===void 0)return this.elements[e+3*t];this.elements[e+3*t]=i}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let i=0;i<9;i++)t+=this.elements[i]+",";return t}reverse(t){t===void 0&&(t=new mi);const e=3,i=6,n=E_;let s,r;for(s=0;s<3;s++)for(r=0;r<3;r++)n[s+i*r]=this.elements[s+3*r];n[3]=1,n[9]=0,n[15]=0,n[4]=0,n[10]=1,n[16]=0,n[5]=0,n[11]=0,n[17]=1;let a=3;const l=a;let c;const h=i;let d;do{if(s=l-a,n[s+i*s]===0){for(r=s+1;r<l;r++)if(n[s+i*r]!==0){c=h;do d=h-c,n[d+i*s]+=n[d+i*r];while(--c);break}}if(n[s+i*s]!==0)for(r=s+1;r<l;r++){const u=n[s+i*r]/n[s+i*s];c=h;do d=h-c,n[d+i*r]=d<=s?0:n[d+i*r]-n[d+i*s]*u;while(--c)}}while(--a);s=2;do{r=s-1;do{const u=n[s+i*r]/n[s+i*s];c=i;do d=i-c,n[d+i*r]=n[d+i*r]-n[d+i*s]*u;while(--c)}while(r--)}while(--s);s=2;do{const u=1/n[s+i*s];c=i;do d=i-c,n[d+i*s]=n[d+i*s]*u;while(--c)}while(s--);s=2;do{r=2;do{if(d=n[e+r+i*s],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,r,d)}while(r--)}while(s--);return t}setRotationFromQuaternion(t){const e=t.x,i=t.y,n=t.z,s=t.w,r=e+e,a=i+i,l=n+n,c=e*r,h=e*a,d=e*l,u=i*a,f=i*l,g=n*l,v=s*r,m=s*a,p=s*l,y=this.elements;return y[0]=1-(u+g),y[1]=h-p,y[2]=d+m,y[3]=h+p,y[4]=1-(c+g),y[5]=f-v,y[6]=d-m,y[7]=f+v,y[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new mi);const e=this.elements,i=t.elements;let n;return i[0]=e[0],i[4]=e[4],i[8]=e[8],n=e[1],i[1]=e[3],i[3]=n,n=e[2],i[2]=e[6],i[6]=n,n=e[5],i[5]=e[7],i[7]=n,t}}const E_=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class b{constructor(t,e,i){t===void 0&&(t=0),e===void 0&&(e=0),i===void 0&&(i=0),this.x=t,this.y=e,this.z=i}cross(t,e){e===void 0&&(e=new b);const i=t.x,n=t.y,s=t.z,r=this.x,a=this.y,l=this.z;return e.x=a*s-l*n,e.y=l*i-r*s,e.z=r*n-a*i,e}set(t,e,i){return this.x=t,this.y=e,this.z=i,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new b(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new b(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new mi([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const t=this.x,e=this.y,i=this.z,n=Math.sqrt(t*t+e*e+i*i);if(n>0){const s=1/n;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return n}unit(t){t===void 0&&(t=new b);const e=this.x,i=this.y,n=this.z;let s=Math.sqrt(e*e+i*i+n*n);return s>0?(s=1/s,t.x=e*s,t.y=i*s,t.z=n*s):(t.x=1,t.y=0,t.z=0),t}length(){const t=this.x,e=this.y,i=this.z;return Math.sqrt(t*t+e*e+i*i)}lengthSquared(){return this.dot(this)}distanceTo(t){const e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(r-i)*(r-i)+(a-n)*(a-n))}distanceSquared(t){const e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,a=t.z;return(s-e)*(s-e)+(r-i)*(r-i)+(a-n)*(a-n)}scale(t,e){e===void 0&&(e=new b);const i=this.x,n=this.y,s=this.z;return e.x=t*i,e.y=t*n,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new b),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,i){return i===void 0&&(i=new b),i.x=this.x+t*e.x,i.y=this.y+t*e.y,i.z=this.z+t*e.z,i}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new b),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){const i=this.length();if(i>0){const n=T_,s=1/i;n.set(this.x*s,this.y*s,this.z*s);const r=A_;Math.abs(n.x)<.9?(r.set(1,0,0),n.cross(r,t)):(r.set(0,1,0),n.cross(r,t)),n.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,i){const n=this.x,s=this.y,r=this.z;i.x=n+(t.x-n)*e,i.y=s+(t.y-s)*e,i.z=r+(t.z-r)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Kh),Kh.almostEquals(t,e)}clone(){return new b(this.x,this.y,this.z)}}b.ZERO=new b(0,0,0);b.UNIT_X=new b(1,0,0);b.UNIT_Y=new b(0,1,0);b.UNIT_Z=new b(0,0,1);const T_=new b,A_=new b,Kh=new b;class Ye{constructor(t){t===void 0&&(t={}),this.lowerBound=new b,this.upperBound=new b,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,i,n){const s=this.lowerBound,r=this.upperBound,a=i;s.copy(t[0]),a&&a.vmult(s,s),r.copy(s);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,Zh),c=Zh),c.x>r.x&&(r.x=c.x),c.x<s.x&&(s.x=c.x),c.y>r.y&&(r.y=c.y),c.y<s.y&&(s.y=c.y),c.z>r.z&&(r.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(r,r)),n&&(s.x-=n,s.y-=n,s.z-=n,r.x+=n,r.y+=n,r.z+=n),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new Ye().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){const e=this.lowerBound,i=this.upperBound,n=t.lowerBound,s=t.upperBound,r=n.x<=i.x&&i.x<=s.x||e.x<=s.x&&s.x<=i.x,a=n.y<=i.y&&i.y<=s.y||e.y<=s.y&&s.y<=i.y,l=n.z<=i.z&&i.z<=s.z||e.z<=s.z&&s.z<=i.z;return r&&a&&l}volume(){const t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){const e=this.lowerBound,i=this.upperBound,n=t.lowerBound,s=t.upperBound;return e.x<=n.x&&i.x>=s.x&&e.y<=n.y&&i.y>=s.y&&e.z<=n.z&&i.z>=s.z}getCorners(t,e,i,n,s,r,a,l){const c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),i.set(h.x,h.y,c.z),n.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),r.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){const i=Jh,n=i[0],s=i[1],r=i[2],a=i[3],l=i[4],c=i[5],h=i[6],d=i[7];this.getCorners(n,s,r,a,l,c,h,d);for(let u=0;u!==8;u++){const f=i[u];t.pointToLocal(f,f)}return e.setFromPoints(i)}toWorldFrame(t,e){const i=Jh,n=i[0],s=i[1],r=i[2],a=i[3],l=i[4],c=i[5],h=i[6],d=i[7];this.getCorners(n,s,r,a,l,c,h,d);for(let u=0;u!==8;u++){const f=i[u];t.pointToWorld(f,f)}return e.setFromPoints(i)}overlapsRay(t){const{direction:e,from:i}=t,n=1/e.x,s=1/e.y,r=1/e.z,a=(this.lowerBound.x-i.x)*n,l=(this.upperBound.x-i.x)*n,c=(this.lowerBound.y-i.y)*s,h=(this.upperBound.y-i.y)*s,d=(this.lowerBound.z-i.z)*r,u=(this.upperBound.z-i.z)*r,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(d,u)),g=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(d,u));return!(g<0||f>g)}}const Zh=new b,Jh=[new b,new b,new b,new b,new b,new b,new b,new b];class Qh{constructor(){this.matrix=[]}get(t,e){let{index:i}=t,{index:n}=e;if(n>i){const s=n;n=i,i=s}return this.matrix[(i*(i+1)>>1)+n-1]}set(t,e,i){let{index:n}=t,{index:s}=e;if(s>n){const r=s;s=n,n=r}this.matrix[(n*(n+1)>>1)+s-1]=i?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}}class ku{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;return i[t]===void 0&&(i[t]=[]),i[t].includes(e)||i[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return!!(i[t]!==void 0&&i[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;const i=this._listeners;if(i[t]===void 0)return this;const n=i[t].indexOf(e);return n!==-1&&i[t].splice(n,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;const i=this._listeners[t.type];if(i!==void 0){t.target=this;for(let n=0,s=i.length;n<s;n++)i[n].call(this,t)}return this}}class xe{constructor(t,e,i,n){t===void 0&&(t=0),e===void 0&&(e=0),i===void 0&&(i=0),n===void 0&&(n=1),this.x=t,this.y=e,this.z=i,this.w=n}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){const i=Math.sin(e*.5);return this.x=t.x*i,this.y=t.y*i,this.z=t.z*i,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new b),this.normalize();const e=2*Math.acos(this.w),i=Math.sqrt(1-this.w*this.w);return i<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/i,t.y=this.y/i,t.z=this.z/i),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){const i=C_,n=R_;t.tangents(i,n),this.setFromAxisAngle(i,Math.PI)}else{const i=t.cross(e);this.x=i.x,this.y=i.y,this.z=i.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new xe);const i=this.x,n=this.y,s=this.z,r=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=i*h+r*a+n*c-s*l,e.y=n*h+r*l+s*a-i*c,e.z=s*h+r*c+i*l-n*a,e.w=r*h-i*a-n*l-s*c,e}inverse(t){t===void 0&&(t=new xe);const e=this.x,i=this.y,n=this.z,s=this.w;this.conjugate(t);const r=1/(e*e+i*i+n*n+s*s);return t.x*=r,t.y*=r,t.z*=r,t.w*=r,t}conjugate(t){return t===void 0&&(t=new xe),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){const t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new b);const i=t.x,n=t.y,s=t.z,r=this.x,a=this.y,l=this.z,c=this.w,h=c*i+a*s-l*n,d=c*n+l*i-r*s,u=c*s+r*n-a*i,f=-r*i-a*n-l*s;return e.x=h*c+f*-r+d*-l-u*-a,e.y=d*c+f*-a+u*-r-h*-l,e.z=u*c+f*-l+h*-a-d*-r,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let i,n,s;const r=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":const h=r*a+l*c;if(h>.499&&(i=2*Math.atan2(r,c),n=Math.PI/2,s=0),h<-.499&&(i=-2*Math.atan2(r,c),n=-Math.PI/2,s=0),i===void 0){const d=r*r,u=a*a,f=l*l;i=Math.atan2(2*a*c-2*r*l,1-2*u-2*f),n=Math.asin(2*h),s=Math.atan2(2*r*c-2*a*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=i,t.z=n,t.x=s}setFromEuler(t,e,i,n){n===void 0&&(n="XYZ");const s=Math.cos(t/2),r=Math.cos(e/2),a=Math.cos(i/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(i/2);return n==="XYZ"?(this.x=l*r*a+s*c*h,this.y=s*c*a-l*r*h,this.z=s*r*h+l*c*a,this.w=s*r*a-l*c*h):n==="YXZ"?(this.x=l*r*a+s*c*h,this.y=s*c*a-l*r*h,this.z=s*r*h-l*c*a,this.w=s*r*a+l*c*h):n==="ZXY"?(this.x=l*r*a-s*c*h,this.y=s*c*a+l*r*h,this.z=s*r*h+l*c*a,this.w=s*r*a-l*c*h):n==="ZYX"?(this.x=l*r*a-s*c*h,this.y=s*c*a+l*r*h,this.z=s*r*h-l*c*a,this.w=s*r*a+l*c*h):n==="YZX"?(this.x=l*r*a+s*c*h,this.y=s*c*a+l*r*h,this.z=s*r*h-l*c*a,this.w=s*r*a-l*c*h):n==="XZY"&&(this.x=l*r*a-s*c*h,this.y=s*c*a-l*r*h,this.z=s*r*h+l*c*a,this.w=s*r*a+l*c*h),this}clone(){return new xe(this.x,this.y,this.z,this.w)}slerp(t,e,i){i===void 0&&(i=new xe);const n=this.x,s=this.y,r=this.z,a=this.w;let l=t.x,c=t.y,h=t.z,d=t.w,u,f,g,v,m;return f=n*l+s*c+r*h+a*d,f<0&&(f=-f,l=-l,c=-c,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),g=Math.sin(u),v=Math.sin((1-e)*u)/g,m=Math.sin(e*u)/g):(v=1-e,m=e),i.x=v*n+m*l,i.y=v*s+m*c,i.z=v*r+m*h,i.w=v*a+m*d,i}integrate(t,e,i,n){n===void 0&&(n=new xe);const s=t.x*i.x,r=t.y*i.y,a=t.z*i.z,l=this.x,c=this.y,h=this.z,d=this.w,u=e*.5;return n.x+=u*(s*d+r*h-a*c),n.y+=u*(r*d+a*l-s*h),n.z+=u*(a*d+s*c-r*l),n.w+=u*(-s*l-r*c-a*h),n}}const C_=new b,R_=new b,P_={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class vt{constructor(t){t===void 0&&(t={}),this.id=vt.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,i,n){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}vt.idCounter=0;vt.types=P_;class Jt{constructor(t){t===void 0&&(t={}),this.position=new b,this.quaternion=new xe,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return Jt.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return Jt.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new b),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,i,n){return n===void 0&&(n=new b),i.vsub(t,n),e.conjugate(td),td.vmult(n,n),n}static pointToWorldFrame(t,e,i,n){return n===void 0&&(n=new b),e.vmult(i,n),n.vadd(t,n),n}static vectorToWorldFrame(t,e,i){return i===void 0&&(i=new b),t.vmult(e,i),i}static vectorToLocalFrame(t,e,i,n){return n===void 0&&(n=new b),e.w*=-1,e.vmult(i,n),e.w*=-1,n}}const td=new xe;class ao extends vt{constructor(t){t===void 0&&(t={});const{vertices:e=[],faces:i=[],normals:n=[],axes:s,boundingSphereRadius:r}=t;super({type:vt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=i,this.faceNormals=n,this.faceNormals.length===0&&this.computeNormals(),r?this.boundingSphereRadius=r:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const t=this.faces,e=this.vertices,i=this.uniqueEdges;i.length=0;const n=new b;for(let s=0;s!==t.length;s++){const r=t[s],a=r.length;for(let l=0;l!==a;l++){const c=(l+1)%a;e[r[l]].vsub(e[r[c]],n),n.normalize();let h=!1;for(let d=0;d!==i.length;d++)if(i[d].almostEquals(n)||i[d].almostEquals(n)){h=!0;break}h||i.push(n.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let n=0;n<this.faces[t].length;n++)if(!this.vertices[this.faces[t][n]])throw new Error(`Vertex ${this.faces[t][n]} not found!`);const e=this.faceNormals[t]||new b;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;const i=this.vertices[this.faces[t][0]];if(e.dot(i)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let n=0;n<this.faces[t].length;n++)console.warn(`.vertices[${this.faces[t][n]}] = Vec3(${this.vertices[this.faces[t][n]].toString()})`)}}}getFaceNormal(t,e){const i=this.faces[t],n=this.vertices[i[0]],s=this.vertices[i[1]],r=this.vertices[i[2]];ao.computeNormal(n,s,r,e)}static computeNormal(t,e,i,n){const s=new b,r=new b;e.vsub(t,r),i.vsub(e,s),s.cross(r,n),n.isZero()||n.normalize()}clipAgainstHull(t,e,i,n,s,r,a,l,c){const h=new b;let d=-1,u=-Number.MAX_VALUE;for(let g=0;g<i.faces.length;g++){h.copy(i.faceNormals[g]),s.vmult(h,h);const v=h.dot(r);v>u&&(u=v,d=g)}const f=[];for(let g=0;g<i.faces[d].length;g++){const v=i.vertices[i.faces[d][g]],m=new b;m.copy(v),s.vmult(m,m),n.vadd(m,m),f.push(m)}d>=0&&this.clipFaceAgainstHull(r,t,e,f,a,l,c)}findSeparatingAxis(t,e,i,n,s,r,a,l){const c=new b,h=new b,d=new b,u=new b,f=new b,g=new b;let v=Number.MAX_VALUE;const m=this;if(m.uniqueAxes)for(let p=0;p!==m.uniqueAxes.length;p++){i.vmult(m.uniqueAxes[p],c);const y=m.testSepAxis(c,t,e,i,n,s);if(y===!1)return!1;y<v&&(v=y,r.copy(c))}else{const p=a?a.length:m.faces.length;for(let y=0;y<p;y++){const x=a?a[y]:y;c.copy(m.faceNormals[x]),i.vmult(c,c);const _=m.testSepAxis(c,t,e,i,n,s);if(_===!1)return!1;_<v&&(v=_,r.copy(c))}}if(t.uniqueAxes)for(let p=0;p!==t.uniqueAxes.length;p++){s.vmult(t.uniqueAxes[p],h);const y=m.testSepAxis(h,t,e,i,n,s);if(y===!1)return!1;y<v&&(v=y,r.copy(h))}else{const p=l?l.length:t.faces.length;for(let y=0;y<p;y++){const x=l?l[y]:y;h.copy(t.faceNormals[x]),s.vmult(h,h);const _=m.testSepAxis(h,t,e,i,n,s);if(_===!1)return!1;_<v&&(v=_,r.copy(h))}}for(let p=0;p!==m.uniqueEdges.length;p++){i.vmult(m.uniqueEdges[p],u);for(let y=0;y!==t.uniqueEdges.length;y++)if(s.vmult(t.uniqueEdges[y],f),u.cross(f,g),!g.almostZero()){g.normalize();const x=m.testSepAxis(g,t,e,i,n,s);if(x===!1)return!1;x<v&&(v=x,r.copy(g))}}return n.vsub(e,d),d.dot(r)>0&&r.negate(r),!0}testSepAxis(t,e,i,n,s,r){const a=this;ao.project(a,t,i,n,Aa),ao.project(e,t,s,r,Ca);const l=Aa[0],c=Aa[1],h=Ca[0],d=Ca[1];if(l<d||h<c)return!1;const u=l-d,f=h-c;return u<f?u:f}calculateLocalInertia(t,e){const i=new b,n=new b;this.computeLocalAABB(n,i);const s=i.x-n.x,r=i.y-n.y,a=i.z-n.z;e.x=1/12*t*(2*r*2*r+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*r*2*r+2*s*2*s)}getPlaneConstantOfFace(t){const e=this.faces[t],i=this.faceNormals[t],n=this.vertices[e[0]];return-i.dot(n)}clipFaceAgainstHull(t,e,i,n,s,r,a){const l=new b,c=new b,h=new b,d=new b,u=new b,f=new b,g=new b,v=new b,m=this,p=[],y=n,x=p;let _=-1,R=Number.MAX_VALUE;for(let M=0;M<m.faces.length;M++){l.copy(m.faceNormals[M]),i.vmult(l,l);const L=l.dot(t);L<R&&(R=L,_=M)}if(_<0)return;const T=m.faces[_];T.connectedFaces=[];for(let M=0;M<m.faces.length;M++)for(let L=0;L<m.faces[M].length;L++)T.indexOf(m.faces[M][L])!==-1&&M!==_&&T.connectedFaces.indexOf(M)===-1&&T.connectedFaces.push(M);const C=T.length;for(let M=0;M<C;M++){const L=m.vertices[T[M]],H=m.vertices[T[(M+1)%C]];L.vsub(H,c),h.copy(c),i.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[_]),i.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(L),i.vmult(f,f),e.vadd(f,f);const A=T.connectedFaces[M];g.copy(this.faceNormals[A]);const D=this.getPlaneConstantOfFace(A);v.copy(g),i.vmult(v,v);const F=D-v.dot(e);for(this.clipFaceAgainstPlane(y,x,v,F);y.length;)y.shift();for(;x.length;)y.push(x.shift())}g.copy(this.faceNormals[_]);const I=this.getPlaneConstantOfFace(_);v.copy(g),i.vmult(v,v);const w=I-v.dot(e);for(let M=0;M<y.length;M++){let L=v.dot(y[M])+w;if(L<=s&&(console.log(`clamped: depth=${L} to minDist=${s}`),L=s),L<=r){const H=y[M];if(L<=1e-6){const A={point:H,normal:v,depth:L};a.push(A)}}}}clipFaceAgainstPlane(t,e,i,n){let s,r;const a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];s=i.dot(l)+n;for(let h=0;h<a;h++){if(c=t[h],r=i.dot(c)+n,s<0)if(r<0){const d=new b;d.copy(c),e.push(d)}else{const d=new b;l.lerp(c,s/(s-r),d),e.push(d)}else if(r<0){const d=new b;l.lerp(c,s/(s-r),d),e.push(d),e.push(c)}l=c,s=r}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new b);const i=this.vertices,n=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(i[s],n[s]),t.vadd(n[s],n[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){const i=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let n=0;n<this.vertices.length;n++){const s=i[n];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){const e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new b);const i=this.faceNormals,n=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(i[s],n[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0;const e=this.vertices;for(let i=0;i!==e.length;i++){const n=e[i].lengthSquared();n>t&&(t=n)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,i,n){const s=this.vertices;let r,a,l,c,h,d,u=new b;for(let f=0;f<s.length;f++){u.copy(s[f]),e.vmult(u,u),t.vadd(u,u);const g=u;(r===void 0||g.x<r)&&(r=g.x),(c===void 0||g.x>c)&&(c=g.x),(a===void 0||g.y<a)&&(a=g.y),(h===void 0||g.y>h)&&(h=g.y),(l===void 0||g.z<l)&&(l=g.z),(d===void 0||g.z>d)&&(d=g.z)}i.set(r,a,l),n.set(c,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new b);const e=this.vertices;for(let i=0;i<e.length;i++)t.vadd(e[i],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){const i=this.vertices.length,n=this.vertices;if(e){for(let s=0;s<i;s++){const r=n[s];e.vmult(r,r)}for(let s=0;s<this.faceNormals.length;s++){const r=this.faceNormals[s];e.vmult(r,r)}}if(t)for(let s=0;s<i;s++){const r=n[s];r.vadd(t,r)}}pointIsInside(t){const e=this.vertices,i=this.faces,n=this.faceNormals,s=new b;this.getAveragePointLocal(s);for(let r=0;r<this.faces.length;r++){let a=n[r];const l=e[i[r][0]],c=new b;t.vsub(l,c);const h=a.dot(c),d=new b;s.vsub(l,d);const u=a.dot(d);if(h<0&&u>0||h>0&&u<0)return!1}return-1}static project(t,e,i,n,s){const r=t.vertices.length,a=L_;let l=0,c=0;const h=I_,d=t.vertices;h.setZero(),Jt.vectorToLocalFrame(i,n,e,a),Jt.pointToLocalFrame(i,n,h,h);const u=h.dot(a);c=l=d[0].dot(a);for(let f=1;f<r;f++){const g=d[f].dot(a);g>l&&(l=g),g<c&&(c=g)}if(c-=u,l-=u,c>l){const f=c;c=l,l=f}s[0]=l,s[1]=c}}const Aa=[],Ca=[];new b;const L_=new b,I_=new b;class Gn extends vt{constructor(t){super({type:vt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const t=this.halfExtents.x,e=this.halfExtents.y,i=this.halfExtents.z,n=b,s=[new n(-t,-e,-i),new n(t,-e,-i),new n(t,e,-i),new n(-t,e,-i),new n(-t,-e,i),new n(t,-e,i),new n(t,e,i),new n(-t,e,i)],r=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new n(0,0,1),new n(0,1,0),new n(1,0,0)],l=new ao({vertices:s,faces:r,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new b),Gn.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,i){const n=t;i.x=1/12*e*(2*n.y*2*n.y+2*n.z*2*n.z),i.y=1/12*e*(2*n.x*2*n.x+2*n.z*2*n.z),i.z=1/12*e*(2*n.y*2*n.y+2*n.x*2*n.x)}getSideNormals(t,e){const i=t,n=this.halfExtents;if(i[0].set(n.x,0,0),i[1].set(0,n.y,0),i[2].set(0,0,n.z),i[3].set(-n.x,0,0),i[4].set(0,-n.y,0),i[5].set(0,0,-n.z),e!==void 0)for(let s=0;s!==i.length;s++)e.vmult(i[s],i[s]);return i}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,i){const n=this.halfExtents,s=[[n.x,n.y,n.z],[-n.x,n.y,n.z],[-n.x,-n.y,n.z],[-n.x,-n.y,-n.z],[n.x,-n.y,-n.z],[n.x,n.y,-n.z],[-n.x,n.y,-n.z],[n.x,-n.y,n.z]];for(let r=0;r<s.length;r++)hn.set(s[r][0],s[r][1],s[r][2]),e.vmult(hn,hn),t.vadd(hn,hn),i(hn.x,hn.y,hn.z)}calculateWorldAABB(t,e,i,n){const s=this.halfExtents;_i[0].set(s.x,s.y,s.z),_i[1].set(-s.x,s.y,s.z),_i[2].set(-s.x,-s.y,s.z),_i[3].set(-s.x,-s.y,-s.z),_i[4].set(s.x,-s.y,-s.z),_i[5].set(s.x,s.y,-s.z),_i[6].set(-s.x,s.y,-s.z),_i[7].set(s.x,-s.y,s.z);const r=_i[0];e.vmult(r,r),t.vadd(r,r),n.copy(r),i.copy(r);for(let a=1;a<8;a++){const l=_i[a];e.vmult(l,l),t.vadd(l,l);const c=l.x,h=l.y,d=l.z;c>n.x&&(n.x=c),h>n.y&&(n.y=h),d>n.z&&(n.z=d),c<i.x&&(i.x=c),h<i.y&&(i.y=h),d<i.z&&(i.z=d)}}}const hn=new b,_i=[new b,new b,new b,new b,new b,new b,new b,new b],rc={DYNAMIC:1,STATIC:2,KINEMATIC:4},ac={AWAKE:0,SLEEPY:1,SLEEPING:2};class at extends ku{constructor(t){t===void 0&&(t={}),super(),this.id=at.idCounter++,this.index=-1,this.world=null,this.vlambda=new b,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new b,this.previousPosition=new b,this.interpolatedPosition=new b,this.initPosition=new b,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new b,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new b,this.force=new b;const e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?at.STATIC:at.DYNAMIC,typeof t.type==typeof at.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=at.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new b,this.quaternion=new xe,this.initQuaternion=new xe,this.previousQuaternion=new xe,this.interpolatedQuaternion=new xe,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new b,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new b,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new b,this.invInertia=new b,this.invInertiaWorld=new mi,this.invMassSolve=0,this.invInertiaSolve=new b,this.invInertiaWorldSolve=new mi,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new b(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new b(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Ye,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new b,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){const t=this.sleepState;this.sleepState=at.AWAKE,this.wakeUpAfterNarrowphase=!1,t===at.SLEEPING&&this.dispatchEvent(at.wakeupEvent)}sleep(){this.sleepState=at.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){const e=this.sleepState,i=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),n=this.sleepSpeedLimit**2;e===at.AWAKE&&i<n?(this.sleepState=at.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(at.sleepyEvent)):e===at.SLEEPY&&i>n?this.wakeUp():e===at.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(at.sleepEvent))}}updateSolveMassProperties(){this.sleepState===at.SLEEPING||this.type===at.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new b),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new b),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new b),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new b),this.quaternion.vmult(t,e),e}addShape(t,e,i){const n=new b,s=new xe;return e&&n.copy(e),i&&s.copy(i),this.shapes.push(t),this.shapeOffsets.push(n),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){const e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){const t=this.shapes,e=this.shapeOffsets,i=t.length;let n=0;for(let s=0;s!==i;s++){const r=t[s];r.updateBoundingSphereRadius();const a=e[s].length(),l=r.boundingSphereRadius;a+l>n&&(n=a+l)}this.boundingRadius=n}updateAABB(){const t=this.shapes,e=this.shapeOffsets,i=this.shapeOrientations,n=t.length,s=D_,r=N_,a=this.quaternion,l=this.aabb,c=U_;for(let h=0;h!==n;h++){const d=t[h];a.vmult(e[h],s),s.vadd(this.position,s),a.mult(i[h],r),d.calculateWorldAABB(s,r,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){const e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){const i=F_,n=k_;i.setRotationFromQuaternion(this.quaternion),i.transpose(n),i.scale(e,i),i.mmult(n,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new b),this.type!==at.DYNAMIC)return;this.sleepState===at.SLEEPING&&this.wakeUp();const i=B_;e.cross(t,i),this.force.vadd(t,this.force),this.torque.vadd(i,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new b),this.type!==at.DYNAMIC)return;const i=O_,n=z_;this.vectorToWorldFrame(t,i),this.vectorToWorldFrame(e,n),this.applyForce(i,n)}applyTorque(t){this.type===at.DYNAMIC&&(this.sleepState===at.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new b),this.type!==at.DYNAMIC)return;this.sleepState===at.SLEEPING&&this.wakeUp();const i=e,n=H_;n.copy(t),n.scale(this.invMass,n),this.velocity.vadd(n,this.velocity);const s=G_;i.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new b),this.type!==at.DYNAMIC)return;const i=V_,n=W_;this.vectorToWorldFrame(t,i),this.vectorToWorldFrame(e,n),this.applyImpulse(i,n)}updateMassProperties(){const t=q_;this.invMass=this.mass>0?1/this.mass:0;const e=this.inertia,i=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Gn.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!i?1/e.x:0,e.y>0&&!i?1/e.y:0,e.z>0&&!i?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){const i=new b;return t.vsub(this.position,i),this.angularVelocity.cross(i,e),this.velocity.vadd(e,e),e}integrate(t,e,i){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===at.DYNAMIC||this.type===at.KINEMATIC)||this.sleepState===at.SLEEPING)return;const n=this.velocity,s=this.angularVelocity,r=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*t;n.x+=a.x*f*u.x,n.y+=a.y*f*u.y,n.z+=a.z*f*u.z;const g=d.elements,v=this.angularFactor,m=l.x*v.x,p=l.y*v.y,y=l.z*v.z;s.x+=t*(g[0]*m+g[1]*p+g[2]*y),s.y+=t*(g[3]*m+g[4]*p+g[5]*y),s.z+=t*(g[6]*m+g[7]*p+g[8]*y),r.x+=n.x*t,r.y+=n.y*t,r.z+=n.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(i?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}at.idCounter=0;at.COLLIDE_EVENT_NAME="collide";at.DYNAMIC=rc.DYNAMIC;at.STATIC=rc.STATIC;at.KINEMATIC=rc.KINEMATIC;at.AWAKE=ac.AWAKE;at.SLEEPY=ac.SLEEPY;at.SLEEPING=ac.SLEEPING;at.wakeupEvent={type:"wakeup"};at.sleepyEvent={type:"sleepy"};at.sleepEvent={type:"sleep"};const D_=new b,N_=new xe,U_=new Ye,F_=new mi,k_=new mi;new mi;const B_=new b,O_=new b,z_=new b,H_=new b,G_=new b,V_=new b,W_=new b,q_=new b;class Bu{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,i){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&at.STATIC)!==0||t.sleepState===at.SLEEPING)&&((e.type&at.STATIC)!==0||e.sleepState===at.SLEEPING))}intersectionTest(t,e,i,n){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,i,n):this.doBoundingSphereBroadphase(t,e,i,n)}doBoundingSphereBroadphase(t,e,i,n){const s=$_;e.position.vsub(t.position,s);const r=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<r&&(i.push(t),n.push(e))}doBoundingBoxBroadphase(t,e,i,n){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(i.push(t),n.push(e))}makePairsUnique(t,e){const i=X_,n=Y_,s=j_,r=t.length;for(let a=0;a!==r;a++)n[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==r;a++){const l=n[a].id,c=s[a].id,h=l<c?`${l},${c}`:`${c},${l}`;i[h]=a,i.keys.push(h)}for(let a=0;a!==i.keys.length;a++){const l=i.keys.pop(),c=i[l];t.push(n[c]),e.push(s[c]),delete i[l]}}setWorld(t){}static boundingSphereCheck(t,e){const i=new b;t.position.vsub(e.position,i);const n=t.shapes[0],s=e.shapes[0];return Math.pow(n.boundingSphereRadius+s.boundingSphereRadius,2)>i.lengthSquared()}aabbQuery(t,e,i){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const $_=new b;new b;new xe;new b;const X_={keys:[]},Y_=[],j_=[];new b;new b;new b;class K_ extends Bu{constructor(){super()}collisionPairs(t,e,i){const n=t.bodies,s=n.length;let r,a;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)r=n[l],a=n[c],this.needBroadphaseCollision(r,a)&&this.intersectionTest(r,a,e,i)}aabbQuery(t,e,i){i===void 0&&(i=[]);for(let n=0;n<t.bodies.length;n++){const s=t.bodies[n];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&i.push(s)}return i}}class Rr{constructor(){this.rayFromWorld=new b,this.rayToWorld=new b,this.hitNormalWorld=new b,this.hitPointWorld=new b,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,i,n,s,r,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(i),this.hitPointWorld.copy(n),this.shape=s,this.body=r,this.distance=a}}let Ou,zu,Hu,Gu,Vu,Wu,qu;const lc={CLOSEST:1,ANY:2,ALL:4};Ou=vt.types.SPHERE;zu=vt.types.PLANE;Hu=vt.types.BOX;Gu=vt.types.CYLINDER;Vu=vt.types.CONVEXPOLYHEDRON;Wu=vt.types.HEIGHTFIELD;qu=vt.types.TRIMESH;class _e{get[Ou](){return this._intersectSphere}get[zu](){return this._intersectPlane}get[Hu](){return this._intersectBox}get[Gu](){return this._intersectConvex}get[Vu](){return this._intersectConvex}get[Wu](){return this._intersectHeightfield}get[qu](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new b),e===void 0&&(e=new b),this.from=t.clone(),this.to=e.clone(),this.direction=new b,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=_e.ANY,this.result=new Rr,this.hasHit=!1,this.callback=i=>{}}intersectWorld(t,e){return this.mode=e.mode||_e.ANY,this.result=e.result||new Rr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(ed),Ra.length=0,t.broadphase.aabbQuery(t,ed,Ra),this.intersectBodies(Ra),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());const i=this.checkCollisionResponse;if(i&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;const n=Z_,s=J_;for(let r=0,a=t.shapes.length;r<a;r++){const l=t.shapes[r];if(!(i&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[r],s),t.quaternion.vmult(t.shapeOffsets[r],n),n.vadd(t.position,n),this.intersectShape(l,s,n,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let i=0,n=t.length;!this.result.shouldStop&&i<n;i++)this.intersectBody(t[i])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,i,n){const s=this.from;if(ux(s,this.direction,i)>t.boundingSphereRadius)return;const a=this[t.type];a&&a.call(this,t,e,i,n,t)}_intersectBox(t,e,i,n,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,i,n,s)}_intersectPlane(t,e,i,n,s){const r=this.from,a=this.to,l=this.direction,c=new b(0,0,1);e.vmult(c,c);const h=new b;r.vsub(i,h);const d=h.dot(c);a.vsub(i,h);const u=h.dot(c);if(d*u>0||r.distanceTo(a)<d)return;const f=c.dot(l);if(Math.abs(f)<this.precision)return;const g=new b,v=new b,m=new b;r.vsub(i,g);const p=-c.dot(g)/f;l.scale(p,v),r.vadd(v,m),this.reportIntersection(c,m,s,n,-1)}getAABB(t){const{lowerBound:e,upperBound:i}=t,n=this.to,s=this.from;e.x=Math.min(n.x,s.x),e.y=Math.min(n.y,s.y),e.z=Math.min(n.z,s.z),i.x=Math.max(n.x,s.x),i.y=Math.max(n.y,s.y),i.z=Math.max(n.z,s.z)}_intersectHeightfield(t,e,i,n,s){t.data,t.elementSize;const r=Q_;r.from.copy(this.from),r.to.copy(this.to),Jt.pointToLocalFrame(i,e,r.from,r.from),Jt.pointToLocalFrame(i,e,r.to,r.to),r.updateDirection();const a=tx;let l,c,h,d;l=c=0,h=d=t.data.length-1;const u=new Ye;r.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=l;f<h;f++)for(let g=c;g<d;g++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,g,u),!!u.overlapsRay(r)){if(t.getConvexTrianglePillar(f,g,!1),Jt.pointToWorldFrame(i,e,t.pillarOffset,nr),this._intersectConvex(t.pillarConvex,e,nr,n,s,id),this.result.shouldStop)return;t.getConvexTrianglePillar(f,g,!0),Jt.pointToWorldFrame(i,e,t.pillarOffset,nr),this._intersectConvex(t.pillarConvex,e,nr,n,s,id)}}}_intersectSphere(t,e,i,n,s){const r=this.from,a=this.to,l=t.radius,c=(a.x-r.x)**2+(a.y-r.y)**2+(a.z-r.z)**2,h=2*((a.x-r.x)*(r.x-i.x)+(a.y-r.y)*(r.y-i.y)+(a.z-r.z)*(r.z-i.z)),d=(r.x-i.x)**2+(r.y-i.y)**2+(r.z-i.z)**2-l**2,u=h**2-4*c*d,f=ex,g=ix;if(!(u<0))if(u===0)r.lerp(a,u,f),f.vsub(i,g),g.normalize(),this.reportIntersection(g,f,s,n,-1);else{const v=(-h-Math.sqrt(u))/(2*c),m=(-h+Math.sqrt(u))/(2*c);if(v>=0&&v<=1&&(r.lerp(a,v,f),f.vsub(i,g),g.normalize(),this.reportIntersection(g,f,s,n,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(r.lerp(a,m,f),f.vsub(i,g),g.normalize(),this.reportIntersection(g,f,s,n,-1))}}_intersectConvex(t,e,i,n,s,r){const a=nx,l=nd,c=r&&r.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,f=this.direction,g=this.from,v=this.to,m=g.distanceTo(v),p=c?c.length:h.length,y=this.result;for(let x=0;!y.shouldStop&&x<p;x++){const _=c?c[x]:x,R=h[_],T=u[_],C=e,I=i;l.copy(d[R[0]]),C.vmult(l,l),l.vadd(I,l),l.vsub(g,l),C.vmult(T,a);const w=f.dot(a);if(Math.abs(w)<this.precision)continue;const M=a.dot(l)/w;if(!(M<0)){f.scale(M,He),He.vadd(g,He),hi.copy(d[R[0]]),C.vmult(hi,hi),I.vadd(hi,hi);for(let L=1;!y.shouldStop&&L<R.length-1;L++){xi.copy(d[R[L]]),Mi.copy(d[R[L+1]]),C.vmult(xi,xi),C.vmult(Mi,Mi),I.vadd(xi,xi),I.vadd(Mi,Mi);const H=He.distanceTo(g);!(_e.pointInTriangle(He,hi,xi,Mi)||_e.pointInTriangle(He,xi,hi,Mi))||H>m||this.reportIntersection(a,He,s,n,_)}}}}_intersectTrimesh(t,e,i,n,s,r){const a=sx,l=hx,c=dx,h=nd,d=ox,u=rx,f=ax,g=cx,v=lx,m=t.indices;t.vertices;const p=this.from,y=this.to,x=this.direction;c.position.copy(i),c.quaternion.copy(e),Jt.vectorToLocalFrame(i,e,x,d),Jt.pointToLocalFrame(i,e,p,u),Jt.pointToLocalFrame(i,e,y,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,f.vsub(u,d),d.normalize();const _=u.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let R=0,T=l.length;!this.result.shouldStop&&R!==T;R++){const C=l[R];t.getNormal(C,a),t.getVertex(m[C*3],hi),hi.vsub(u,h);const I=d.dot(a),w=a.dot(h)/I;if(w<0)continue;d.scale(w,He),He.vadd(u,He),t.getVertex(m[C*3+1],xi),t.getVertex(m[C*3+2],Mi);const M=He.distanceSquared(u);!(_e.pointInTriangle(He,xi,hi,Mi)||_e.pointInTriangle(He,hi,xi,Mi))||M>_||(Jt.vectorToWorldFrame(e,a,v),Jt.pointToWorldFrame(i,e,He,g),this.reportIntersection(v,g,s,n,C))}l.length=0}reportIntersection(t,e,i,n,s){const r=this.from,a=this.to,l=r.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case _e.ALL:this.hasHit=!0,c.set(r,a,t,e,i,n,l),c.hasHit=!0,this.callback(c);break;case _e.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(r,a,t,e,i,n,l));break;case _e.ANY:this.hasHit=!0,c.hasHit=!0,c.set(r,a,t,e,i,n,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,i,n){n.vsub(e,Fn),i.vsub(e,Xs),t.vsub(e,Pa);const s=Fn.dot(Fn),r=Fn.dot(Xs),a=Fn.dot(Pa),l=Xs.dot(Xs),c=Xs.dot(Pa);let h,d;return(h=l*a-r*c)>=0&&(d=s*c-r*a)>=0&&h+d<s*l-r*r}}_e.CLOSEST=lc.CLOSEST;_e.ANY=lc.ANY;_e.ALL=lc.ALL;const ed=new Ye,Ra=[],Xs=new b,Pa=new b,Z_=new b,J_=new xe,He=new b,hi=new b,xi=new b,Mi=new b;new b;new Rr;const id={faceList:[0]},nr=new b,Q_=new _e,tx=[],ex=new b,ix=new b,nx=new b;new b;new b;const nd=new b,sx=new b,ox=new b,rx=new b,ax=new b,lx=new b,cx=new b;new Ye;const hx=[],dx=new Jt,Fn=new b,sr=new b;function ux(o,t,e){e.vsub(o,Fn);const i=Fn.dot(t);return t.scale(i,sr),sr.vadd(o,sr),e.distanceTo(sr)}class Bn extends Bu{static checkBounds(t,e,i){let n,s;i===0?(n=t.position.x,s=e.position.x):i===1?(n=t.position.y,s=e.position.y):i===2&&(n=t.position.z,s=e.position.z);const r=t.boundingRadius,a=e.boundingRadius,l=n+r;return s-a<l}static insertionSortX(t){for(let e=1,i=t.length;e<i;e++){const n=t[e];let s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.x<=n.aabb.lowerBound.x);s--)t[s+1]=t[s];t[s+1]=n}return t}static insertionSortY(t){for(let e=1,i=t.length;e<i;e++){const n=t[e];let s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.y<=n.aabb.lowerBound.y);s--)t[s+1]=t[s];t[s+1]=n}return t}static insertionSortZ(t){for(let e=1,i=t.length;e<i;e++){const n=t[e];let s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.z<=n.aabb.lowerBound.z);s--)t[s+1]=t[s];t[s+1]=n}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;const e=this.axisList;this._addBodyHandler=i=>{e.push(i.body)},this._removeBodyHandler=i=>{const n=e.indexOf(i.body);n!==-1&&e.splice(n,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,i){const n=this.axisList,s=n.length,r=this.axisIndex;let a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){const c=n[a];for(l=a+1;l<s;l++){const h=n[l];if(this.needBroadphaseCollision(c,h)){if(!Bn.checkBounds(c,h,r))break;this.intersectionTest(c,h,e,i)}}}}sortList(){const t=this.axisList,e=this.axisIndex,i=t.length;for(let n=0;n!==i;n++){const s=t[n];s.aabbNeedsUpdate&&s.updateAABB()}e===0?Bn.insertionSortX(t):e===1?Bn.insertionSortY(t):e===2&&Bn.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,i=0,n=0,s=0,r=0;const a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){const g=a[f],v=g.position.x;t+=v,e+=v*v;const m=g.position.y;i+=m,n+=m*m;const p=g.position.z;s+=p,r+=p*p}const h=e-t*t*c,d=n-i*i*c,u=r-s*s*c;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,i){i===void 0&&(i=[]),this.dirty&&(this.sortList(),this.dirty=!1);const n=this.axisIndex;let s="x";n===1&&(s="y"),n===2&&(s="z");const r=this.axisList;e.lowerBound[s],e.upperBound[s];for(let a=0;a<r.length;a++){const l=r[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&i.push(l)}return i}}class fx{static defaults(t,e){t===void 0&&(t={});for(let i in e)i in t||(t[i]=e[i]);return t}}class sd{constructor(){this.spatial=new b,this.rotational=new b}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}}class xo{constructor(t,e,i,n){i===void 0&&(i=-1e6),n===void 0&&(n=1e6),this.id=xo.idCounter++,this.minForce=i,this.maxForce=n,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new sd,this.jacobianElementB=new sd,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,i){const n=e,s=t,r=i;this.a=4/(r*(1+4*n)),this.b=4*n/(1+4*n),this.eps=4/(r*r*s*(1+4*n))}computeB(t,e,i){const n=this.computeGW(),s=this.computeGq(),r=this.computeGiMf();return-s*t-n*e-r*i}computeGq(){const t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,s=i.position,r=n.position;return t.spatial.dot(s)+e.spatial.dot(r)}computeGW(){const t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,s=i.velocity,r=n.velocity,a=i.angularVelocity,l=n.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(r,l)}computeGWlambda(){const t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,s=i.vlambda,r=n.vlambda,a=i.wlambda,l=n.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(r,l)}computeGiMf(){const t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,s=i.force,r=i.torque,a=n.force,l=n.torque,c=i.invMassSolve,h=n.invMassSolve;return s.scale(c,od),a.scale(h,rd),i.invInertiaWorldSolve.vmult(r,ad),n.invInertiaWorldSolve.vmult(l,ld),t.multiplyVectors(od,ad)+e.multiplyVectors(rd,ld)}computeGiMGt(){const t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,s=i.invMassSolve,r=n.invMassSolve,a=i.invInertiaWorldSolve,l=n.invInertiaWorldSolve;let c=s+r;return a.vmult(t.rotational,or),c+=or.dot(t.rotational),l.vmult(e.rotational,or),c+=or.dot(e.rotational),c}addToWlambda(t){const e=this.jacobianElementA,i=this.jacobianElementB,n=this.bi,s=this.bj,r=px;n.vlambda.addScaledVector(n.invMassSolve*t,e.spatial,n.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,i.spatial,s.vlambda),n.invInertiaWorldSolve.vmult(e.rotational,r),n.wlambda.addScaledVector(t,r,n.wlambda),s.invInertiaWorldSolve.vmult(i.rotational,r),s.wlambda.addScaledVector(t,r,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}xo.idCounter=0;const od=new b,rd=new b,ad=new b,ld=new b,or=new b,px=new b;class mx extends xo{constructor(t,e,i){i===void 0&&(i=1e6),super(t,e,0,i),this.restitution=0,this.ri=new b,this.rj=new b,this.ni=new b}computeB(t){const e=this.a,i=this.b,n=this.bi,s=this.bj,r=this.ri,a=this.rj,l=gx,c=vx,h=n.velocity,d=n.angularVelocity;n.force,n.torque;const u=s.velocity,f=s.angularVelocity;s.force,s.torque;const g=yx,v=this.jacobianElementA,m=this.jacobianElementB,p=this.ni;r.cross(p,l),a.cross(p,c),p.negate(v.spatial),l.negate(v.rotational),m.spatial.copy(p),m.rotational.copy(c),g.copy(s.position),g.vadd(a,g),g.vsub(n.position,g),g.vsub(r,g);const y=p.dot(g),x=this.restitution+1,_=x*u.dot(p)-x*h.dot(p)+f.dot(c)-d.dot(l),R=this.computeGiMf();return-y*e-_*i-t*R}getImpactVelocityAlongNormal(){const t=_x,e=xx,i=Mx,n=bx,s=Sx;return this.bi.position.vadd(this.ri,i),this.bj.position.vadd(this.rj,n),this.bi.getVelocityAtWorldPoint(i,t),this.bj.getVelocityAtWorldPoint(n,e),t.vsub(e,s),this.ni.dot(s)}}const gx=new b,vx=new b,yx=new b,_x=new b,xx=new b,Mx=new b,bx=new b,Sx=new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;class cd extends xo{constructor(t,e,i){super(t,e,-i,i),this.ri=new b,this.rj=new b,this.t=new b}computeB(t){this.a;const e=this.b;this.bi,this.bj;const i=this.ri,n=this.rj,s=wx,r=Ex,a=this.t;i.cross(a,s),n.cross(a,r);const l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(r);const h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}}const wx=new b,Ex=new b;class Or{constructor(t,e,i){i=fx.defaults(i,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=Or.idCounter++,this.materials=[t,e],this.friction=i.friction,this.restitution=i.restitution,this.contactEquationStiffness=i.contactEquationStiffness,this.contactEquationRelaxation=i.contactEquationRelaxation,this.frictionEquationStiffness=i.frictionEquationStiffness,this.frictionEquationRelaxation=i.frictionEquationRelaxation}}Or.idCounter=0;class zr{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=zr.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}}zr.idCounter=0;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new _e;new b;new b;new b;new b(1,0,0),new b(0,1,0),new b(0,0,1);new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;class $u extends vt{constructor(){super({type:vt.types.PLANE}),this.worldNormal=new b,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){const e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new b),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,i,n){ki.set(0,0,1),e.vmult(ki,ki);const s=Number.MAX_VALUE;i.set(-s,-s,-s),n.set(s,s,s),ki.x===1?n.x=t.x:ki.x===-1&&(i.x=t.x),ki.y===1?n.y=t.y:ki.y===-1&&(i.y=t.y),ki.z===1?n.z=t.z:ki.z===-1&&(i.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}}const ki=new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new b;new Ye;new b;new Ye;new b;new b;new b;new b;new b;new b;new b;new Ye;new b;new Jt;new Ye;class Tx{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){const e=this.equations,i=e.indexOf(t);i!==-1&&e.splice(i,1)}removeAllEquations(){this.equations.length=0}}class Ax extends Tx{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let i=0;const n=this.iterations,s=this.tolerance*this.tolerance,r=this.equations,a=r.length,l=e.bodies,c=l.length,h=t;let d,u,f,g,v,m;if(a!==0)for(let _=0;_!==c;_++)l[_].updateSolveMassProperties();const p=Rx,y=Px,x=Cx;p.length=a,y.length=a,x.length=a;for(let _=0;_!==a;_++){const R=r[_];x[_]=0,y[_]=R.computeB(h),p[_]=1/R.computeC()}if(a!==0){for(let T=0;T!==c;T++){const C=l[T],I=C.vlambda,w=C.wlambda;I.set(0,0,0),w.set(0,0,0)}for(i=0;i!==n;i++){g=0;for(let T=0;T!==a;T++){const C=r[T];d=y[T],u=p[T],m=x[T],v=C.computeGWlambda(),f=u*(d-v-C.eps*m),m+f<C.minForce?f=C.minForce-m:m+f>C.maxForce&&(f=C.maxForce-m),x[T]+=f,g+=f>0?f:-f,C.addToWlambda(f)}if(g*g<s)break}for(let T=0;T!==c;T++){const C=l[T],I=C.velocity,w=C.angularVelocity;C.vlambda.vmul(C.linearFactor,C.vlambda),I.vadd(C.vlambda,I),C.wlambda.vmul(C.angularFactor,C.wlambda),w.vadd(C.wlambda,w)}let _=r.length;const R=1/h;for(;_--;)r[_].multiplier=x[_]*R}return i}}const Cx=[],Rx=[],Px=[];class Lx{constructor(){this.objects=[],this.type=Object}release(){const t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){const e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}}class Ix extends Lx{constructor(){super(...arguments),this.type=b}constructObject(){return new b}}const ue={sphereSphere:vt.types.SPHERE,spherePlane:vt.types.SPHERE|vt.types.PLANE,boxBox:vt.types.BOX|vt.types.BOX,sphereBox:vt.types.SPHERE|vt.types.BOX,planeBox:vt.types.PLANE|vt.types.BOX,convexConvex:vt.types.CONVEXPOLYHEDRON,sphereConvex:vt.types.SPHERE|vt.types.CONVEXPOLYHEDRON,planeConvex:vt.types.PLANE|vt.types.CONVEXPOLYHEDRON,boxConvex:vt.types.BOX|vt.types.CONVEXPOLYHEDRON,sphereHeightfield:vt.types.SPHERE|vt.types.HEIGHTFIELD,boxHeightfield:vt.types.BOX|vt.types.HEIGHTFIELD,convexHeightfield:vt.types.CONVEXPOLYHEDRON|vt.types.HEIGHTFIELD,sphereParticle:vt.types.PARTICLE|vt.types.SPHERE,planeParticle:vt.types.PLANE|vt.types.PARTICLE,boxParticle:vt.types.BOX|vt.types.PARTICLE,convexParticle:vt.types.PARTICLE|vt.types.CONVEXPOLYHEDRON,cylinderCylinder:vt.types.CYLINDER,sphereCylinder:vt.types.SPHERE|vt.types.CYLINDER,planeCylinder:vt.types.PLANE|vt.types.CYLINDER,boxCylinder:vt.types.BOX|vt.types.CYLINDER,convexCylinder:vt.types.CONVEXPOLYHEDRON|vt.types.CYLINDER,heightfieldCylinder:vt.types.HEIGHTFIELD|vt.types.CYLINDER,particleCylinder:vt.types.PARTICLE|vt.types.CYLINDER,sphereTrimesh:vt.types.SPHERE|vt.types.TRIMESH,planeTrimesh:vt.types.PLANE|vt.types.TRIMESH};class Dx{get[ue.sphereSphere](){return this.sphereSphere}get[ue.spherePlane](){return this.spherePlane}get[ue.boxBox](){return this.boxBox}get[ue.sphereBox](){return this.sphereBox}get[ue.planeBox](){return this.planeBox}get[ue.convexConvex](){return this.convexConvex}get[ue.sphereConvex](){return this.sphereConvex}get[ue.planeConvex](){return this.planeConvex}get[ue.boxConvex](){return this.boxConvex}get[ue.sphereHeightfield](){return this.sphereHeightfield}get[ue.boxHeightfield](){return this.boxHeightfield}get[ue.convexHeightfield](){return this.convexHeightfield}get[ue.sphereParticle](){return this.sphereParticle}get[ue.planeParticle](){return this.planeParticle}get[ue.boxParticle](){return this.boxParticle}get[ue.convexParticle](){return this.convexParticle}get[ue.cylinderCylinder](){return this.convexConvex}get[ue.sphereCylinder](){return this.sphereConvex}get[ue.planeCylinder](){return this.planeConvex}get[ue.boxCylinder](){return this.boxConvex}get[ue.convexCylinder](){return this.convexConvex}get[ue.heightfieldCylinder](){return this.heightfieldCylinder}get[ue.particleCylinder](){return this.particleCylinder}get[ue.sphereTrimesh](){return this.sphereTrimesh}get[ue.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Ix,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,i,n,s,r){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new mx(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&i.collisionResponse&&n.collisionResponse;const l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);const c=i.material||t.material,h=n.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=s||i,a.sj=r||n,a}createFrictionEquationsFromContact(t,e){const i=t.bi,n=t.bj,s=t.si,r=t.sj,a=this.world,l=this.currentContactMaterial;let c=l.friction;const h=s.material||i.material,d=r.material||n.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(c=h.friction*d.friction),c>0){const u=c*(a.frictionGravity||a.gravity).length();let f=i.invMass+n.invMass;f>0&&(f=1/f);const g=this.frictionEquationPool,v=g.length?g.pop():new cd(i,n,u*f),m=g.length?g.pop():new cd(i,n,u*f);return v.bi=m.bi=i,v.bj=m.bj=n,v.minForce=m.minForce=-u*f,v.maxForce=m.maxForce=u*f,v.ri.copy(t.ri),v.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(v.t,m.t),v.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),v.enabled=m.enabled=t.enabled,e.push(v,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;const i=this.frictionResult[this.frictionResult.length-2],n=this.frictionResult[this.frictionResult.length-1];Rn.setZero(),ds.setZero(),us.setZero();const s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(Rn.vadd(e.ni,Rn),ds.vadd(e.ri,ds),us.vadd(e.rj,us)):(Rn.vsub(e.ni,Rn),ds.vadd(e.rj,ds),us.vadd(e.ri,us));const r=1/t;ds.scale(r,i.ri),us.scale(r,i.rj),n.ri.copy(i.ri),n.rj.copy(i.rj),Rn.normalize(),Rn.tangents(i.t,n.t)}getContacts(t,e,i,n,s,r,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=n,this.frictionResult=r;const l=Fx,c=kx,h=Nx,d=Ux;for(let u=0,f=t.length;u!==f;u++){const g=t[u],v=e[u];let m=null;g.material&&v.material&&(m=i.getContactMaterial(g.material,v.material)||null);const p=g.type&at.KINEMATIC&&v.type&at.STATIC||g.type&at.STATIC&&v.type&at.KINEMATIC||g.type&at.KINEMATIC&&v.type&at.KINEMATIC;for(let y=0;y<g.shapes.length;y++){g.quaternion.mult(g.shapeOrientations[y],l),g.quaternion.vmult(g.shapeOffsets[y],h),h.vadd(g.position,h);const x=g.shapes[y];for(let _=0;_<v.shapes.length;_++){v.quaternion.mult(v.shapeOrientations[_],c),v.quaternion.vmult(v.shapeOffsets[_],d),d.vadd(v.position,d);const R=v.shapes[_];if(!(x.collisionFilterMask&R.collisionFilterGroup&&R.collisionFilterMask&x.collisionFilterGroup)||h.distanceTo(d)>x.boundingSphereRadius+R.boundingSphereRadius)continue;let T=null;x.material&&R.material&&(T=i.getContactMaterial(x.material,R.material)||null),this.currentContactMaterial=T||m||i.defaultContactMaterial;const C=x.type|R.type,I=this[C];if(I){let w=!1;x.type<R.type?w=I.call(this,x,R,h,d,l,c,g,v,x,R,p):w=I.call(this,R,x,d,h,c,l,v,g,x,R,p),w&&p&&(i.shapeOverlapKeeper.set(x.id,R.id),i.bodyOverlapKeeper.set(g.id,v.id))}}}}}sphereSphere(t,e,i,n,s,r,a,l,c,h,d){if(d)return i.distanceSquared(n)<(t.radius+e.radius)**2;const u=this.createContactEquation(a,l,t,e,c,h);n.vsub(i,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(i,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(n,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,i,n,s,r,a,l,c,h,d){const u=this.createContactEquation(a,l,t,e,c,h);if(u.ni.set(0,0,1),r.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),i.vsub(n,rr),u.ni.scale(u.ni.dot(rr),hd),rr.vsub(hd,u.rj),-rr.dot(u.ni)<=t.radius){if(d)return!0;const f=u.ri,g=u.rj;f.vadd(i,f),f.vsub(a.position,f),g.vadd(n,g),g.vsub(l.position,g),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,i,n,s,r,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,i,n,s,r,a,l,t,e,d)}sphereBox(t,e,i,n,s,r,a,l,c,h,d){const u=this.v3pool,f=cM;i.vsub(n,ar),e.getSideNormals(f,r);const g=t.radius;let v=!1;const m=dM,p=uM,y=fM;let x=null,_=0,R=0,T=0,C=null;for(let N=0,X=f.length;N!==X&&v===!1;N++){const V=rM;V.copy(f[N]);const K=V.length();V.normalize();const rt=ar.dot(V);if(rt<K+g&&rt>0){const ut=aM,st=lM;ut.copy(f[(N+1)%3]),st.copy(f[(N+2)%3]);const Wt=ut.length(),j=st.length();ut.normalize(),st.normalize();const et=ar.dot(ut),xt=ar.dot(st);if(et<Wt&&et>-Wt&&xt<j&&xt>-j){const ct=Math.abs(rt-K-g);if((C===null||ct<C)&&(C=ct,R=et,T=xt,x=K,m.copy(V),p.copy(ut),y.copy(st),_++,d))return!0}}}if(_){v=!0;const N=this.createContactEquation(a,l,t,e,c,h);m.scale(-g,N.ri),N.ni.copy(m),N.ni.negate(N.ni),m.scale(x,m),p.scale(R,p),m.vadd(p,m),y.scale(T,y),m.vadd(y,N.rj),N.ri.vadd(i,N.ri),N.ri.vsub(a.position,N.ri),N.rj.vadd(n,N.rj),N.rj.vsub(l.position,N.rj),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}let I=u.get();const w=hM;for(let N=0;N!==2&&!v;N++)for(let X=0;X!==2&&!v;X++)for(let V=0;V!==2&&!v;V++)if(I.set(0,0,0),N?I.vadd(f[0],I):I.vsub(f[0],I),X?I.vadd(f[1],I):I.vsub(f[1],I),V?I.vadd(f[2],I):I.vsub(f[2],I),n.vadd(I,w),w.vsub(i,w),w.lengthSquared()<g*g){if(d)return!0;v=!0;const K=this.createContactEquation(a,l,t,e,c,h);K.ri.copy(w),K.ri.normalize(),K.ni.copy(K.ri),K.ri.scale(g,K.ri),K.rj.copy(I),K.ri.vadd(i,K.ri),K.ri.vsub(a.position,K.ri),K.rj.vadd(n,K.rj),K.rj.vsub(l.position,K.rj),this.result.push(K),this.createFrictionEquationsFromContact(K,this.frictionResult)}u.release(I),I=null;const M=u.get(),L=u.get(),H=u.get(),A=u.get(),D=u.get(),F=f.length;for(let N=0;N!==F&&!v;N++)for(let X=0;X!==F&&!v;X++)if(N%3!==X%3){f[X].cross(f[N],M),M.normalize(),f[N].vadd(f[X],L),H.copy(i),H.vsub(L,H),H.vsub(n,H);const V=H.dot(M);M.scale(V,A);let K=0;for(;K===N%3||K===X%3;)K++;D.copy(i),D.vsub(A,D),D.vsub(L,D),D.vsub(n,D);const rt=Math.abs(V),ut=D.length();if(rt<f[K].length()&&ut<g){if(d)return!0;v=!0;const st=this.createContactEquation(a,l,t,e,c,h);L.vadd(A,st.rj),st.rj.copy(st.rj),D.negate(st.ni),st.ni.normalize(),st.ri.copy(st.rj),st.ri.vadd(n,st.ri),st.ri.vsub(i,st.ri),st.ri.normalize(),st.ri.scale(g,st.ri),st.ri.vadd(i,st.ri),st.ri.vsub(a.position,st.ri),st.rj.vadd(n,st.rj),st.rj.vsub(l.position,st.rj),this.result.push(st),this.createFrictionEquationsFromContact(st,this.frictionResult)}}u.release(M,L,H,A,D)}planeBox(t,e,i,n,s,r,a,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,i,n,s,r,a,l,t,e,d)}convexConvex(t,e,i,n,s,r,a,l,c,h,d,u,f){const g=CM;if(!(i.distanceTo(n)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,i,s,n,r,g,u,f)){const v=[],m=RM;t.clipAgainstHull(i,s,e,n,r,g,-100,100,v);let p=0;for(let y=0;y!==v.length;y++){if(d)return!0;const x=this.createContactEquation(a,l,t,e,c,h),_=x.ri,R=x.rj;g.negate(x.ni),v[y].normal.negate(m),m.scale(v[y].depth,m),v[y].point.vadd(m,_),R.copy(v[y].point),_.vsub(i,_),R.vsub(n,R),_.vadd(i,_),_.vsub(a.position,_),R.vadd(n,R),R.vsub(l.position,R),this.result.push(x),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(x,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}}sphereConvex(t,e,i,n,s,r,a,l,c,h,d){const u=this.v3pool;i.vsub(n,pM);const f=e.faceNormals,g=e.faces,v=e.vertices,m=t.radius;let p=!1;for(let y=0;y!==v.length;y++){const x=v[y],_=yM;r.vmult(x,_),n.vadd(_,_);const R=vM;if(_.vsub(i,R),R.lengthSquared()<m*m){if(d)return!0;p=!0;const T=this.createContactEquation(a,l,t,e,c,h);T.ri.copy(R),T.ri.normalize(),T.ni.copy(T.ri),T.ri.scale(m,T.ri),_.vsub(n,T.rj),T.ri.vadd(i,T.ri),T.ri.vsub(a.position,T.ri),T.rj.vadd(n,T.rj),T.rj.vsub(l.position,T.rj),this.result.push(T),this.createFrictionEquationsFromContact(T,this.frictionResult);return}}for(let y=0,x=g.length;y!==x&&p===!1;y++){const _=f[y],R=g[y],T=_M;r.vmult(_,T);const C=xM;r.vmult(v[R[0]],C),C.vadd(n,C);const I=MM;T.scale(-m,I),i.vadd(I,I);const w=bM;I.vsub(C,w);const M=w.dot(T),L=SM;if(i.vsub(C,L),M<0&&L.dot(T)>0){const H=[];for(let A=0,D=R.length;A!==D;A++){const F=u.get();r.vmult(v[R[A]],F),n.vadd(F,F),H.push(F)}if(oM(H,T,i)){if(d)return!0;p=!0;const A=this.createContactEquation(a,l,t,e,c,h);T.scale(-m,A.ri),T.negate(A.ni);const D=u.get();T.scale(-M,D);const F=u.get();T.scale(-m,F),i.vsub(n,A.rj),A.rj.vadd(F,A.rj),A.rj.vadd(D,A.rj),A.rj.vadd(n,A.rj),A.rj.vsub(l.position,A.rj),A.ri.vadd(i,A.ri),A.ri.vsub(a.position,A.ri),u.release(D),u.release(F),this.result.push(A),this.createFrictionEquationsFromContact(A,this.frictionResult);for(let N=0,X=H.length;N!==X;N++)u.release(H[N]);return}else for(let A=0;A!==R.length;A++){const D=u.get(),F=u.get();r.vmult(v[R[(A+1)%R.length]],D),r.vmult(v[R[(A+2)%R.length]],F),n.vadd(D,D),n.vadd(F,F);const N=mM;F.vsub(D,N);const X=gM;N.unit(X);const V=u.get(),K=u.get();i.vsub(D,K);const rt=K.dot(X);X.scale(rt,V),V.vadd(D,V);const ut=u.get();if(V.vsub(i,ut),rt>0&&rt*rt<N.lengthSquared()&&ut.lengthSquared()<m*m){if(d)return!0;const st=this.createContactEquation(a,l,t,e,c,h);V.vsub(n,st.rj),V.vsub(i,st.ni),st.ni.normalize(),st.ni.scale(m,st.ri),st.rj.vadd(n,st.rj),st.rj.vsub(l.position,st.rj),st.ri.vadd(i,st.ri),st.ri.vsub(a.position,st.ri),this.result.push(st),this.createFrictionEquationsFromContact(st,this.frictionResult);for(let Wt=0,j=H.length;Wt!==j;Wt++)u.release(H[Wt]);u.release(D),u.release(F),u.release(V),u.release(ut),u.release(K);return}u.release(D),u.release(F),u.release(V),u.release(ut),u.release(K)}for(let A=0,D=H.length;A!==D;A++)u.release(H[A])}}}planeConvex(t,e,i,n,s,r,a,l,c,h,d){const u=wM,f=EM;f.set(0,0,1),s.vmult(f,f);let g=0;const v=TM;for(let m=0;m!==e.vertices.length;m++)if(u.copy(e.vertices[m]),r.vmult(u,u),n.vadd(u,u),u.vsub(i,v),f.dot(v)<=0){if(d)return!0;const y=this.createContactEquation(a,l,t,e,c,h),x=AM;f.scale(f.dot(v),x),u.vsub(x,x),x.vsub(i,y.ri),y.ni.copy(f),u.vsub(n,y.rj),y.ri.vadd(i,y.ri),y.ri.vsub(a.position,y.ri),y.rj.vadd(n,y.rj),y.rj.vsub(l.position,y.rj),this.result.push(y),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}boxConvex(t,e,i,n,s,r,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,i,n,s,r,a,l,t,e,d)}sphereHeightfield(t,e,i,n,s,r,a,l,c,h,d){const u=e.data,f=t.radius,g=e.elementSize,v=HM,m=zM;Jt.pointToLocalFrame(n,r,i,m);let p=Math.floor((m.x-f)/g)-1,y=Math.ceil((m.x+f)/g)+1,x=Math.floor((m.y-f)/g)-1,_=Math.ceil((m.y+f)/g)+1;if(y<0||_<0||p>u.length||x>u[0].length)return;p<0&&(p=0),y<0&&(y=0),x<0&&(x=0),_<0&&(_=0),p>=u.length&&(p=u.length-1),y>=u.length&&(y=u.length-1),_>=u[0].length&&(_=u[0].length-1),x>=u[0].length&&(x=u[0].length-1);const R=[];e.getRectMinMax(p,x,y,_,R);const T=R[0],C=R[1];if(m.z-f>C||m.z+f<T)return;const I=this.result;for(let w=p;w<y;w++)for(let M=x;M<_;M++){const L=I.length;let H=!1;if(e.getConvexTrianglePillar(w,M,!1),Jt.pointToWorldFrame(n,r,e.pillarOffset,v),i.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(H=this.sphereConvex(t,e.pillarConvex,i,v,s,r,a,l,t,e,d)),d&&H||(e.getConvexTrianglePillar(w,M,!0),Jt.pointToWorldFrame(n,r,e.pillarOffset,v),i.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(H=this.sphereConvex(t,e.pillarConvex,i,v,s,r,a,l,t,e,d)),d&&H))return!0;if(I.length-L>2)return}}boxHeightfield(t,e,i,n,s,r,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,i,n,s,r,a,l,t,e,d)}convexHeightfield(t,e,i,n,s,r,a,l,c,h,d){const u=e.data,f=e.elementSize,g=t.boundingSphereRadius,v=BM,m=OM,p=kM;Jt.pointToLocalFrame(n,r,i,p);let y=Math.floor((p.x-g)/f)-1,x=Math.ceil((p.x+g)/f)+1,_=Math.floor((p.y-g)/f)-1,R=Math.ceil((p.y+g)/f)+1;if(x<0||R<0||y>u.length||_>u[0].length)return;y<0&&(y=0),x<0&&(x=0),_<0&&(_=0),R<0&&(R=0),y>=u.length&&(y=u.length-1),x>=u.length&&(x=u.length-1),R>=u[0].length&&(R=u[0].length-1),_>=u[0].length&&(_=u[0].length-1);const T=[];e.getRectMinMax(y,_,x,R,T);const C=T[0],I=T[1];if(!(p.z-g>I||p.z+g<C))for(let w=y;w<x;w++)for(let M=_;M<R;M++){let L=!1;if(e.getConvexTrianglePillar(w,M,!1),Jt.pointToWorldFrame(n,r,e.pillarOffset,v),i.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.convexConvex(t,e.pillarConvex,i,v,s,r,a,l,null,null,d,m,null)),d&&L||(e.getConvexTrianglePillar(w,M,!0),Jt.pointToWorldFrame(n,r,e.pillarOffset,v),i.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.convexConvex(t,e.pillarConvex,i,v,s,r,a,l,null,null,d,m,null)),d&&L))return!0}}sphereParticle(t,e,i,n,s,r,a,l,c,h,d){const u=DM;if(u.set(0,0,1),n.vsub(i,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;const g=this.createContactEquation(l,a,e,t,c,h);u.normalize(),g.rj.copy(u),g.rj.scale(t.radius,g.rj),g.ni.copy(u),g.ni.negate(g.ni),g.ri.set(0,0,0),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}planeParticle(t,e,i,n,s,r,a,l,c,h,d){const u=PM;u.set(0,0,1),a.quaternion.vmult(u,u);const f=LM;if(n.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;const v=this.createContactEquation(l,a,e,t,c,h);v.ni.copy(u),v.ni.negate(v.ni),v.ri.set(0,0,0);const m=IM;u.scale(u.dot(n),m),n.vsub(m,m),v.rj.copy(m),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(t,e,i,n,s,r,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,i,n,s,r,a,l,t,e,d)}convexParticle(t,e,i,n,s,r,a,l,c,h,d){let u=-1;const f=UM,g=FM;let v=null;const m=NM;if(m.copy(n),m.vsub(i,m),s.conjugate(dd),dd.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(i,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let p=0,y=t.faces.length;p!==y;p++){const x=[t.worldVertices[t.faces[p][0]]],_=t.worldFaceNormals[p];n.vsub(x[0],ud);const R=-_.dot(ud);if(v===null||Math.abs(R)<Math.abs(v)){if(d)return!0;v=R,u=p,f.copy(_)}}if(u!==-1){const p=this.createContactEquation(l,a,e,t,c,h);f.scale(v,g),g.vadd(n,g),g.vsub(i,g),p.rj.copy(g),f.negate(p.ni),p.ri.set(0,0,0);const y=p.ri,x=p.rj;y.vadd(n,y),y.vsub(l.position,y),x.vadd(i,x),x.vsub(a.position,x),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,i,n,s,r,a,l,c,h,d){return this.convexHeightfield(e,t,n,i,r,s,l,a,c,h,d)}particleCylinder(t,e,i,n,s,r,a,l,c,h,d){return this.convexParticle(e,t,n,i,r,s,l,a,c,h,d)}sphereTrimesh(t,e,i,n,s,r,a,l,c,h,d){const u=qx,f=$x,g=Xx,v=Yx,m=jx,p=Kx,y=tM,x=Wx,_=Gx,R=eM;Jt.pointToLocalFrame(n,r,i,m);const T=t.radius;y.lowerBound.set(m.x-T,m.y-T,m.z-T),y.upperBound.set(m.x+T,m.y+T,m.z+T),e.getTrianglesInAABB(y,R);const C=Vx,I=t.radius*t.radius;for(let A=0;A<R.length;A++)for(let D=0;D<3;D++)if(e.getVertex(e.indices[R[A]*3+D],C),C.vsub(m,_),_.lengthSquared()<=I){if(x.copy(C),Jt.pointToWorldFrame(n,r,x,C),C.vsub(i,_),d)return!0;let F=this.createContactEquation(a,l,t,e,c,h);F.ni.copy(_),F.ni.normalize(),F.ri.copy(F.ni),F.ri.scale(t.radius,F.ri),F.ri.vadd(i,F.ri),F.ri.vsub(a.position,F.ri),F.rj.copy(C),F.rj.vsub(l.position,F.rj),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}for(let A=0;A<R.length;A++)for(let D=0;D<3;D++){e.getVertex(e.indices[R[A]*3+D],u),e.getVertex(e.indices[R[A]*3+(D+1)%3],f),f.vsub(u,g),m.vsub(f,p);const F=p.dot(g);m.vsub(u,p);let N=p.dot(g);if(N>0&&F<0&&(m.vsub(u,p),v.copy(g),v.normalize(),N=p.dot(v),v.scale(N,p),p.vadd(u,p),p.distanceTo(m)<t.radius)){if(d)return!0;const V=this.createContactEquation(a,l,t,e,c,h);p.vsub(m,V.ni),V.ni.normalize(),V.ni.scale(t.radius,V.ri),V.ri.vadd(i,V.ri),V.ri.vsub(a.position,V.ri),Jt.pointToWorldFrame(n,r,p,p),p.vsub(l.position,V.rj),Jt.vectorToWorldFrame(r,V.ni,V.ni),Jt.vectorToWorldFrame(r,V.ri,V.ri),this.result.push(V),this.createFrictionEquationsFromContact(V,this.frictionResult)}}const w=Zx,M=Jx,L=Qx,H=Hx;for(let A=0,D=R.length;A!==D;A++){e.getTriangleVertices(R[A],w,M,L),e.getNormal(R[A],H),m.vsub(w,p);let F=p.dot(H);if(H.scale(F,p),m.vsub(p,p),F=p.distanceTo(m),_e.pointInTriangle(p,w,M,L)&&F<t.radius){if(d)return!0;let N=this.createContactEquation(a,l,t,e,c,h);p.vsub(m,N.ni),N.ni.normalize(),N.ni.scale(t.radius,N.ri),N.ri.vadd(i,N.ri),N.ri.vsub(a.position,N.ri),Jt.pointToWorldFrame(n,r,p,p),p.vsub(l.position,N.rj),Jt.vectorToWorldFrame(r,N.ni,N.ni),Jt.vectorToWorldFrame(r,N.ri,N.ri),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}}R.length=0}planeTrimesh(t,e,i,n,s,r,a,l,c,h,d){const u=new b,f=Bx;f.set(0,0,1),s.vmult(f,f);for(let g=0;g<e.vertices.length/3;g++){e.getVertex(g,u);const v=new b;v.copy(u),Jt.pointToWorldFrame(n,r,v,u);const m=Ox;if(u.vsub(i,m),f.dot(m)<=0){if(d)return!0;const y=this.createContactEquation(a,l,t,e,c,h);y.ni.copy(f);const x=zx;f.scale(m.dot(f),x),u.vsub(x,x),y.ri.copy(x),y.ri.vsub(a.position,y.ri),y.rj.copy(u),y.rj.vsub(l.position,y.rj),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}}}const Rn=new b,ds=new b,us=new b,Nx=new b,Ux=new b,Fx=new xe,kx=new xe,Bx=new b,Ox=new b,zx=new b,Hx=new b,Gx=new b;new b;const Vx=new b,Wx=new b,qx=new b,$x=new b,Xx=new b,Yx=new b,jx=new b,Kx=new b,Zx=new b,Jx=new b,Qx=new b,tM=new Ye,eM=[],rr=new b,hd=new b,iM=new b,nM=new b,sM=new b;function oM(o,t,e){let i=null;const n=o.length;for(let s=0;s!==n;s++){const r=o[s],a=iM;o[(s+1)%n].vsub(r,a);const l=nM;a.cross(t,l);const c=sM;e.vsub(r,c);const h=l.dot(c);if(i===null||h>0&&i===!0||h<=0&&i===!1){i===null&&(i=h>0);continue}else return!1}return!0}const ar=new b,rM=new b,aM=new b,lM=new b,cM=[new b,new b,new b,new b,new b,new b],hM=new b,dM=new b,uM=new b,fM=new b,pM=new b,mM=new b,gM=new b,vM=new b,yM=new b,_M=new b,xM=new b,MM=new b,bM=new b,SM=new b;new b;new b;const wM=new b,EM=new b,TM=new b,AM=new b,CM=new b,RM=new b,PM=new b,LM=new b,IM=new b,DM=new b,dd=new xe,NM=new b;new b;const UM=new b,ud=new b,FM=new b,kM=new b,BM=new b,OM=[0],zM=new b,HM=new b;class fd{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){const i=e;e=t,t=i}return t<<16|e}set(t,e){const i=this.getKey(t,e),n=this.current;let s=0;for(;i>n[s];)s++;if(i!==n[s]){for(let r=n.length-1;r>=s;r--)n[r+1]=n[r];n[s]=i}}tick(){const t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){const i=this.current,n=this.previous,s=i.length,r=n.length;let a=0;for(let l=0;l<s;l++){let c=!1;const h=i[l];for(;h>n[a];)a++;c=h===n[a],c||pd(t,h)}a=0;for(let l=0;l<r;l++){let c=!1;const h=n[l];for(;h>i[a];)a++;c=i[a]===h,c||pd(e,h)}}}function pd(o,t){o.push((t&4294901760)>>16,t&65535)}const La=(o,t)=>o<t?`${o}-${t}`:`${t}-${o}`;class GM{constructor(){this.data={keys:[]}}get(t,e){const i=La(t,e);return this.data[i]}set(t,e,i){const n=La(t,e);this.get(t,e)||this.data.keys.push(n),this.data[n]=i}delete(t,e){const i=La(t,e),n=this.data.keys.indexOf(i);n!==-1&&this.data.keys.splice(n,1),delete this.data[i]}reset(){const t=this.data,e=t.keys;for(;e.length>0;){const i=e.pop();delete t[i]}}}class Xu extends ku{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new b,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new b,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new K_,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Ax,this.constraints=[],this.narrowphase=new Dx(this),this.collisionMatrix=new Qh,this.collisionMatrixPrevious=new Qh,this.bodyOverlapKeeper=new fd,this.shapeOverlapKeeper=new fd,this.contactmaterials=[],this.contactMaterialTable=new GM,this.defaultMaterial=new zr("default"),this.defaultContactMaterial=new Or(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){const t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){const e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,i){i instanceof Rr?this.raycastClosest(t,e,{skipBackfaces:!0},i):this.raycastAll(t,e,{skipBackfaces:!0},i)}raycastAll(t,e,i,n){return i===void 0&&(i={}),i.mode=_e.ALL,i.from=t,i.to=e,i.callback=n,Ia.intersectWorld(this,i)}raycastAny(t,e,i,n){return i===void 0&&(i={}),i.mode=_e.ANY,i.from=t,i.to=e,i.result=n,Ia.intersectWorld(this,i)}raycastClosest(t,e,i,n){return i===void 0&&(i={}),i.mode=_e.CLOSEST,i.from=t,i.to=e,i.result=n,Ia.intersectWorld(this,i)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof at&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;const e=this.bodies.length-1,i=this.bodies,n=i.indexOf(t);if(n!==-1){i.splice(n,1);for(let s=0;s!==i.length;s++)i[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){const e=this.bodies;for(let i=0;i<e.length;i++){const n=e[i].shapes;for(let s=0;s<n.length;s++){const r=n[s];if(r.id===t)return r}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){const e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);const i=Me.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{const n=i-this.lastCallTime;this.step(t,n,e)}this.lastCallTime=i}step(t,e,i){if(i===void 0&&(i=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;const n=Me.now();let s=0;for(;this.accumulator>=t&&s<i&&(this.internalStep(t),this.accumulator-=t,s++,!(Me.now()-n>t*1e3)););this.accumulator=this.accumulator%t;const r=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){const l=this.bodies[a];l.previousPosition.lerp(l.position,r,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,r,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;const e=this.contacts,i=XM,n=YM,s=this.bodies.length,r=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,d=at.DYNAMIC;let u=-1/0;const f=this.constraints,g=$M;l.length();const v=l.x,m=l.y,p=l.z;let y=0;for(c&&(u=Me.now()),y=0;y!==s;y++){const A=r[y];if(A.type===d){const D=A.force,F=A.mass;D.x+=F*v,D.y+=F*m,D.z+=F*p}}for(let A=0,D=this.subsystems.length;A!==D;A++)this.subsystems[A].update();c&&(u=Me.now()),i.length=0,n.length=0,this.broadphase.collisionPairs(this,i,n),c&&(h.broadphase=Me.now()-u);let x=f.length;for(y=0;y!==x;y++){const A=f[y];if(!A.collideConnected)for(let D=i.length-1;D>=0;D-=1)(A.bodyA===i[D]&&A.bodyB===n[D]||A.bodyB===i[D]&&A.bodyA===n[D])&&(i.splice(D,1),n.splice(D,1))}this.collisionMatrixTick(),c&&(u=Me.now());const _=qM,R=e.length;for(y=0;y!==R;y++)_.push(e[y]);e.length=0;const T=this.frictionEquations.length;for(y=0;y!==T;y++)g.push(this.frictionEquations[y]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(i,n,this,e,_,this.frictionEquations,g),c&&(h.narrowphase=Me.now()-u),c&&(u=Me.now()),y=0;y<this.frictionEquations.length;y++)a.addEquation(this.frictionEquations[y]);const C=e.length;for(let A=0;A!==C;A++){const D=e[A],F=D.bi,N=D.bj,X=D.si,V=D.sj;let K;if(F.material&&N.material?K=this.getContactMaterial(F.material,N.material)||this.defaultContactMaterial:K=this.defaultContactMaterial,K.friction,F.material&&N.material&&(F.material.friction>=0&&N.material.friction>=0&&F.material.friction*N.material.friction,F.material.restitution>=0&&N.material.restitution>=0&&(D.restitution=F.material.restitution*N.material.restitution)),a.addEquation(D),F.allowSleep&&F.type===at.DYNAMIC&&F.sleepState===at.SLEEPING&&N.sleepState===at.AWAKE&&N.type!==at.STATIC){const rt=N.velocity.lengthSquared()+N.angularVelocity.lengthSquared(),ut=N.sleepSpeedLimit**2;rt>=ut*2&&(F.wakeUpAfterNarrowphase=!0)}if(N.allowSleep&&N.type===at.DYNAMIC&&N.sleepState===at.SLEEPING&&F.sleepState===at.AWAKE&&F.type!==at.STATIC){const rt=F.velocity.lengthSquared()+F.angularVelocity.lengthSquared(),ut=F.sleepSpeedLimit**2;rt>=ut*2&&(N.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(F,N,!0),this.collisionMatrixPrevious.get(F,N)||(Ys.body=N,Ys.contact=D,F.dispatchEvent(Ys),Ys.body=F,N.dispatchEvent(Ys)),this.bodyOverlapKeeper.set(F.id,N.id),this.shapeOverlapKeeper.set(X.id,V.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Me.now()-u,u=Me.now()),y=0;y!==s;y++){const A=r[y];A.wakeUpAfterNarrowphase&&(A.wakeUp(),A.wakeUpAfterNarrowphase=!1)}for(x=f.length,y=0;y!==x;y++){const A=f[y];A.update();for(let D=0,F=A.equations.length;D!==F;D++){const N=A.equations[D];a.addEquation(N)}}a.solve(t,this),c&&(h.solve=Me.now()-u),a.removeAllEquations();const I=Math.pow;for(y=0;y!==s;y++){const A=r[y];if(A.type&d){const D=I(1-A.linearDamping,t),F=A.velocity;F.scale(D,F);const N=A.angularVelocity;if(N){const X=I(1-A.angularDamping,t);N.scale(X,N)}}}this.dispatchEvent(WM),c&&(u=Me.now());const M=this.stepnumber%(this.quatNormalizeSkip+1)===0,L=this.quatNormalizeFast;for(y=0;y!==s;y++)r[y].integrate(t,M,L);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Me.now()-u),this.stepnumber+=1,this.dispatchEvent(VM);let H=!0;if(this.allowSleep)for(H=!1,y=0;y!==s;y++){const A=r[y];A.sleepTick(this.time),A.sleepState!==at.SLEEPING&&(H=!0)}this.hasActiveBodies=H}emitContactEvents(){const t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Bi,Oi),t){for(let s=0,r=Bi.length;s<r;s+=2)js.bodyA=this.getBodyById(Bi[s]),js.bodyB=this.getBodyById(Bi[s+1]),this.dispatchEvent(js);js.bodyA=js.bodyB=null}if(e){for(let s=0,r=Oi.length;s<r;s+=2)Ks.bodyA=this.getBodyById(Oi[s]),Ks.bodyB=this.getBodyById(Oi[s+1]),this.dispatchEvent(Ks);Ks.bodyA=Ks.bodyB=null}Bi.length=Oi.length=0;const i=this.hasAnyEventListener("beginShapeContact"),n=this.hasAnyEventListener("endShapeContact");if((i||n)&&this.shapeOverlapKeeper.getDiff(Bi,Oi),i){for(let s=0,r=Bi.length;s<r;s+=2){const a=this.getShapeById(Bi[s]),l=this.getShapeById(Bi[s+1]);zi.shapeA=a,zi.shapeB=l,a&&(zi.bodyA=a.body),l&&(zi.bodyB=l.body),this.dispatchEvent(zi)}zi.bodyA=zi.bodyB=zi.shapeA=zi.shapeB=null}if(n){for(let s=0,r=Oi.length;s<r;s+=2){const a=this.getShapeById(Oi[s]),l=this.getShapeById(Oi[s+1]);Hi.shapeA=a,Hi.shapeB=l,a&&(Hi.bodyA=a.body),l&&(Hi.bodyB=l.body),this.dispatchEvent(Hi)}Hi.bodyA=Hi.bodyB=Hi.shapeA=Hi.shapeB=null}}clearForces(){const t=this.bodies,e=t.length;for(let i=0;i!==e;i++){const n=t[i];n.force,n.torque,n.force.set(0,0,0),n.torque.set(0,0,0)}}}new Ye;const Ia=new _e,Me=globalThis.performance||{};if(!Me.now){let o=Date.now();Me.timing&&Me.timing.navigationStart&&(o=Me.timing.navigationStart),Me.now=()=>Date.now()-o}new b;const VM={type:"postStep"},WM={type:"preStep"},Ys={type:at.COLLIDE_EVENT_NAME,body:null,contact:null},qM=[],$M=[],XM=[],YM=[],Bi=[],Oi=[],js={type:"beginContact",bodyA:null,bodyB:null},Ks={type:"endContact",bodyA:null,bodyB:null},zi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Hi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},jM=new U(0,1,0),md=new Ci().setFromAxisAngle(new U(1,0,0),Math.PI),gd=new U,vd=new U,KM=.09,ZM=4,JM=.22,lr=new ni,yd=new Ci;function Da(o,t){const e=Math.cos(o.yaw),i=Math.sin(o.yaw),n=Math.cos(t.yaw),s=Math.sin(t.yaw),r=o.x-t.x,a=o.z-t.z;let l=1/0,c=1,h=0;for(const[u,f]of[[e,i],[-i,e],[n,s],[-s,n]]){const g=o.hw*Math.abs(u*e+f*i)+o.hd*Math.abs(-u*i+f*e),v=t.hw*Math.abs(u*n+f*s)+t.hd*Math.abs(-u*s+f*n),m=g+v-Math.abs(r*u+a*f);if(m<=0)return null;m<l&&(l=m,c=u,h=f)}const d=r*c+a*h<0?-1:1;return[d*c*l,d*h*l]}function QM(o,t,e,i){const n=t-o.x,s=e-o.z,r=n*Math.cos(o.yaw)+s*Math.sin(o.yaw),a=-n*Math.sin(o.yaw)+s*Math.cos(o.yaw);return Math.abs(r)<o.hw-i&&Math.abs(a)<o.hd-i}function tb(o,t,e){const i=Math.cos(t.yaw),n=Math.sin(t.yaw),s=o.x-t.x,r=o.z-t.z,a=s*i+r*n,l=-s*n+r*i,c=Math.max(-(t.hw-e),Math.min(t.hw-e,a)),h=Math.max(-(t.hd-e),Math.min(t.hd-e,l));o.x+=(c-a)*i-(h-l)*n,o.z+=(c-a)*n+(h-l)*i}function Mo(o,t,e,i,n,s){const r=Math.min(i,o/2,t/2,e/2),a={x:o/2,y:t/2,z:e/2},l={x:o/2-r,y:t/2-r,z:e/2-r},c={};for(const _ of["x","y","z"]){const R=2*a[_],T=Math.max(l[_],1e-6),C=Math.PI*r/2,I=Math.max(R-2*r,1e-6),w=.5*C/(C+I),M=[T];for(let A=1;A<=n;A++)M.push(T+r*Math.tan(A/n*Math.PI/4));const L=[...M.map(A=>-A).reverse(),...M],H=A=>{const D=Math.abs(A);if(D<=T+1e-9)return w+(A+T)/(2*T)*(1-2*w);const F=Math.atan((D-T)/r)/(Math.PI/4);return A>0?1-w+w*F:w*(1-F)};c[_]={coords:L,uvOf:H}}const h=[{u:"z",v:"y",w:"x",wdir:1,udir:-1,vdir:-1,rect:s.side},{u:"z",v:"y",w:"x",wdir:-1,udir:1,vdir:-1,rect:s.side},{u:"x",v:"z",w:"y",wdir:1,udir:1,vdir:1,rect:s.top},{u:"x",v:"z",w:"y",wdir:-1,udir:1,vdir:-1,rect:s.bottom},{u:"x",v:"y",w:"z",wdir:1,udir:1,vdir:-1,rect:s.side},{u:"x",v:"y",w:"z",wdir:-1,udir:-1,vdir:-1,rect:s.side}],d=[],u=[],f=[],g=[],v=new U,m=new U,p=new U,y=(_,R,T)=>Math.max(R,Math.min(T,_));for(const _ of h){const R=c[_.u].coords,T=c[_.v].coords,C=d.length/3;for(let D=0;D<T.length;D++)for(let F=0;F<R.length;F++){v.set(0,0,0),v[_.u]=R[F],v[_.v]=T[D],v[_.w]=a[_.w]*_.wdir,m.set(y(v.x,-l.x,l.x),y(v.y,-l.y,l.y),y(v.z,-l.z,l.z)),p.copy(v).sub(m),p.lengthSq()<1e-12?(p.set(0,0,0),p[_.w]=_.wdir):p.normalize(),v.copy(m).addScaledVector(p,r),d.push(v.x,v.y,v.z),u.push(p.x,p.y,p.z);const N=c[_.u].uvOf(R[F]*_.udir),X=1-c[_.v].uvOf(T[D]*_.vdir);f.push(_.rect.u0+N*(_.rect.u1-_.rect.u0),_.rect.v0+X*(_.rect.v1-_.rect.v0))}const I=R.length,w=new U().fromArray(d,C*3),M=new U().fromArray(d,(C+I)*3),L=new U().fromArray(d,(C+1)*3),H=new U().fromArray(u,C*3),A=M.sub(w).cross(L.sub(w)).dot(H)<0;for(let D=0;D<T.length-1;D++)for(let F=0;F<I-1;F++){const N=C+F+I*D,X=N+I,V=N+1,K=X+1;A?g.push(N,V,X,X,V,K):g.push(N,X,V,X,K,V)}}const x=new Oe;return x.setAttribute("position",new oe(d,3)),x.setAttribute("normal",new oe(u,3)),x.setAttribute("uv",new oe(f,2)),x.setIndex(g),x}class eb{constructor(t){this.view=t,this.scene=t.scene,this.tiles=[],this.atlas=null,this.material=null,this.geoms=new Map,this.hovered=null,this.anims=[],this.vanishing=[],this.queue=[],this.dropAnims=[],this.onTileDrop=null,this.spawnTimer=0,this.spawnInterval=.22,this.dealer=null,this.paused=!1,this.settled=!0,this.awakeTime=0,this.onSettled=null,this.nextId=1;const e=new Xu({gravity:new b(0,-12,0)});e.broadphase=new Bn(e),e.allowSleep=!0,e.solver.iterations=10,e.defaultContactMaterial.friction=.6,e.defaultContactMaterial.restitution=.02;const i=new at({mass:0,shape:new $u});i.quaternion.setFromEuler(-Math.PI/2,0,0),e.addBody(i),this.world=e,this.walls=[],this.shape=new Gn(new b(ot.W/2,ot.H/2,ot.D/2))}setAtlas(t){var e;this.material&&this.material!==t.material&&((e=this.material.map)==null||e.dispose(),this.material.dispose());for(const i of this.geoms.values())i.dispose();this.geoms.clear(),this.atlas=t,this.material=t.material}geometryFor(t){let e=this.geoms.get(t.id);if(!e){const i=this.atlas.cells;e=Mo(ot.W,ot.H,ot.D,KM,ZM,{top:i.get(t.id),bottom:i.get("__back"),side:i.get("__side")}),this.geoms.set(t.id,e)}return e}setRegion(t){for(const c of this.walls)this.world.removeBody(c);this.walls=[];const e=.5,i=20,n=t.x1-t.x0,s=t.z1-t.z0,r=(t.x0+t.x1)/2,a=(t.z0+t.z1)/2,l=(c,h,d,u)=>{const f=new at({mass:0,shape:new Gn(new b(d,i,u)),position:new b(c,i,h)});this.world.addBody(f),this.walls.push(f)};l(t.x0-e/2,a,e/2,s/2+2),l(t.x1+e/2,a,e/2,s/2+2),l(r,t.z1+e/2,n/2+2,e/2),l(r,t.z0-e/2,n/2+2,e/2)}clear(){for(const t of this.tiles)this.world.removeBody(t.body),this.scene.remove(t.mesh);for(const t of this.vanishing)this.scene.remove(t.mesh);this.vanishing=[],this.tiles=[],this.queue=[],this.dropAnims=[],this.hovered=null,this.anims=[],this.settled=!0,this.dealer&&this.dealer.stop()}addTile(t,e,i,n,s,r=Pe(-.3,.3),a=.04){const l=new Ci().setFromEuler(new ni(Pe(-a,a),r,Pe(-a,a),"YXZ"));s&&l.multiply(md);const c=new At(this.geometryFor(t),this.material);c.castShadow=!0,c.receiveShadow=!0,c.position.set(e,i,n),c.quaternion.copy(l);const h=new at({mass:1,shape:this.shape,position:new b(e,i,n),allowSleep:!0,sleepSpeedLimit:.3,sleepTimeLimit:.6});h.quaternion.set(l.x,l.y,l.z,l.w),h.angularDamping=.3,h.linearDamping=.02;const d={id:this.nextId++,pattern:t,mesh:c,body:h,hoverT:0,energy:1,calmT:0};return c.userData.tile=d,this.scene.add(c),this.world.addBody(h),this.tiles.push(d),d}spawnBatches(t,e,i={}){const n=[];for(const d of this.tiles){const u=d.body;lr.setFromQuaternion(yd.set(u.quaternion.x,u.quaternion.y,u.quaternion.z,u.quaternion.w),"YXZ"),n.push({x:u.position.x,z:u.position.z,yaw:lr.y,hw:ot.W/2,hd:ot.D/2,top:u.position.y+ot.H/2,fixed:!0})}const s=[],r=[];for(const d of t){const u=this.findGroundSpot(e,n);if(!u){r.push(d);continue}n.push(u),s.push({item:d,s:u})}for(const d of r){const u=this.findSpot(e,n);n.push(u),s.push({item:d,s:u})}const a=(i.baseY??0)+ot.H/2,l=s.map(({item:d,s:u})=>({pattern:d.pattern,faceDown:d.faceDown,x:u.x,z:u.z,yaw:u.yaw,y:Math.max(u.top-ot.H/2+(u.top===ot.H?Pe(.35,.55):Pe(.15,.3)),a),tilt:0})),c=i.batches?Math.ceil(l.length/i.batches):0;let h;if(c>0){h=[];for(let d=0;d<l.length;d+=c)h.push(l.slice(d,d+c))}else h=this.groupByStops(l,this.planStops(e,l.length));this.queue=h.filter(d=>d.length),this.spawnTimer=0,this.spawnInterval=i.interval??(this.dealer?.95:.1),this.settled=!1,this.awakeTime=0,this.dealer&&this.dealer.start(e)}planStops(t,e){const i=Math.max(4,Math.min(10,4+Math.round(e/55))),n=.9,s=(t.x0+t.x1)/2,r=(t.z0+t.z1)/2,a=[{x:t.x0+n,z:t.z0+n},{x:t.x1-n,z:t.z0+n},{x:t.x0+n,z:t.z1-n},{x:t.x1-n,z:t.z1-n},{x:s,z:r},{x:s,z:t.z0+n},{x:s,z:t.z1-n},{x:t.x0+n,z:r},{x:t.x1-n,z:r}],l=h=>({x:Math.min(Math.max(h.x,t.x0+n),t.x1-n),z:Math.min(Math.max(h.z,t.z0+n),t.z1-n)}),c=[l(a[Math.floor(Math.random()*4)])];for(;c.length<i;){const h=c[c.length-1],d=a.map(f=>({c:f,d:(f.x-h.x)**2+(f.z-h.z)**2})).sort((f,g)=>g.d-f.d),u=d[Math.floor(Math.random()*Math.min(3,d.length))].c;c.push(l({x:u.x+Pe(-.7,.7),z:u.z+Pe(-.7,.7)}))}return c}groupByStops(t,e){const i=Math.ceil(t.length/e.length)+1,n=e.map(()=>[]);for(const s of qi(t.slice())){let r=-1,a=1/0;for(let l=0;l<e.length;l++){if(n[l].length>=i)continue;const c=(s.x-e[l].x)**2+(s.z-e[l].z)**2;c<a&&(a=c,r=l)}if(r<0)for(let l=0;l<e.length;l++){const c=(s.x-e[l].x)**2+(s.z-e[l].z)**2;c<a&&(a=c,r=l)}n[r].push(s)}return n}sampleSpot(t){const e=Pe(-.35,.35),i={x:0,z:0,yaw:e,hw:ot.W/2,hd:ot.D/2,top:ot.H},n=Math.abs(Math.cos(e))*i.hw+Math.abs(Math.sin(e))*i.hd,s=Math.abs(Math.sin(e))*i.hw+Math.abs(Math.cos(e))*i.hd;return i.x=Pe(t.x0+n+.06,t.x1-n-.06),i.z=Pe(t.z0+s+.06,t.z1-s-.06),i}clampSpot(t,e){const i=Math.abs(Math.cos(t.yaw))*t.hw+Math.abs(Math.sin(t.yaw))*t.hd,n=Math.abs(Math.sin(t.yaw))*t.hw+Math.abs(Math.cos(t.yaw))*t.hd;t.x=Math.min(Math.max(t.x,e.x0+i+.06),e.x1-i-.06),t.z=Math.min(Math.max(t.z,e.z0+n+.06),e.z1-n-.06)}findGroundSpot(t,e){for(let i=0;i<16;i++){const n=this.sampleSpot(t);for(let s=0;s<8;s++){const r=this.firstHit(n,e);if(!r)return n;const a=Math.hypot(r.m[0],r.m[1])||1;n.x+=r.m[0]+r.m[0]*.04/a,n.z+=r.m[1]+r.m[1]*.04/a,this.clampSpot(n,t)}}return null}firstHit(t,e){for(const i of e){const n=Da(t,i);if(n)return{t:i,m:n}}return null}findSpot(t,e){const i=(r,a)=>{let l=0,c=!1,h=null;for(const d of e)Da(r,d)&&(d.top<l||(d.top>l&&(l=d.top,c=!1,h=d),QM(d,r.x,r.z,a)&&(c=!0)));return{top:l,supported:c,blocker:h}};let n=null,s=null;for(const[r,a]of[[20,JM],[40,.08]]){for(let l=0;l<r;l++){const c=this.sampleSpot(t);for(let h=0;h<6;h++){const d=i(c,a);if(c.top=d.top+ot.H,(!s||d.top<s.top)&&(s={...c}),d.supported){(!n||d.top<n.top)&&(n=c);break}tb(c,d.blocker,a),this.clampSpot(c,t)}if(n&&n.top===ot.H)break}if(n)break}return n??s}spawnBatch(t){this.dealer&&this.dealer.onDropping();const e={x:0,z:0,yaw:0,hw:ot.W/2,hd:ot.D/2},i={x:0,z:0,yaw:0,hw:ot.W/2,hd:ot.D/2};for(const n of t){e.x=n.x,e.z=n.z,e.yaw=n.yaw;let s=n.y;for(const a of this.tiles){const l=a.body;i.x=l.position.x,i.z=l.position.z,lr.setFromQuaternion(yd.set(l.quaternion.x,l.quaternion.y,l.quaternion.z,l.quaternion.w),"YXZ"),i.yaw=lr.y,Da(e,i)&&(s=Math.max(s,l.position.y+ot.H+.1))}const r=this.addTile(n.pattern,n.x,s,n.z,n.faceDown,n.yaw,n.tilt);if(this.dealer&&this.dealer.active&&!this.dealer.leaving){r.body.type=at.STATIC,r.body.updateMassProperties(),r.body.velocity.setZero();const a=new U(n.x,r.body.position.y,n.z),l=this.dealer.dropOrigin(),c=l.clone().lerp(a,.5).add(new U(Pe(-.6,.6),.35+Math.random()*.4,Pe(-.6,.6)));this.dropAnims.push({tile:r,from:l,mid:c,to:a,t:0,delay:Math.random()*.18,dur:.3+Math.random()*.15})}}this.settled=!1,this.awakeTime=0}vanishAll(){for(const t of this.tiles)this.world.removeBody(t.body),this.vanishing.push({mesh:t.mesh,t:0,dur:.32,vy:Pe(10,16)});this.tiles=[],this.queue=[],this.hovered=null,this.anims=[]}removeTile(t){const e=this.tiles.indexOf(t);e<0||(this.tiles.splice(e,1),this.world.removeBody(t.body),this.scene.remove(t.mesh),this.hovered===t&&(this.hovered=null),this.wakeAround(t.body.position,2.2))}wakeAround(t,e){const i=e*e;let n=!1;for(const s of this.tiles){const r=s.body;if(r.sleepState===at.SLEEPING){const a=r.position.x-t.x,l=r.position.z-t.z;a*a+l*l<i&&(r.wakeUp(),n=!0)}}n&&this.settled&&(this.settled=!1,this.awakeTime=0)}isFaceDown(t){return gd.copy(jM).applyQuaternion(t.mesh.quaternion),vd.copy(this.view.camera.position).sub(t.mesh.position).normalize(),gd.dot(vd)<.15}hasFaceDown(){return this.tiles.some(t=>this.isFaceDown(t))}flipTiles(t,e){t.forEach((i,n)=>{const s=i.mesh.quaternion.clone().multiply(md);this.anims.push({tile:i,start:e+n*35,dur:420,to:s,swapped:!1})})}pick(t,e){const i=this.view.pick(t,e,this.tiles.map(n=>n.mesh));return i?i.userData.tile:null}setHovered(t){this.hovered=t}update(t,e){if(!this.paused){if(this.dealer&&this.dealer.update(t),this.queue.length&&(this.spawnTimer-=t,this.spawnTimer<=0)){this.spawnTimer=this.spawnInterval;const i=this.queue.shift(),n=()=>{this.spawnBatch(i),!this.queue.length&&this.dealer&&this.dealer.done()};this.dealer?this.dealer.flyTo(i,n):n()}this.world.step(1/120,t,4),this.settleCheck(t)}this.syncMeshes(t),this.updateDropAnims(t),this.updateVanishing(t),this.updateAnims(e)}updateDropAnims(t){var e;for(let i=this.dropAnims.length-1;i>=0;i--){const n=this.dropAnims[i];n.t+=t;const s=Math.max(0,Math.min(1,(n.t-n.delay)/n.dur)),r=s*s*(3-2*s),a=n.tile.mesh,l=1-r;if(a.position.set(l*l*n.from.x+2*l*r*n.mid.x+r*r*n.to.x,l*l*n.from.y+2*l*r*n.mid.y+r*r*n.to.y,l*l*n.from.z+2*l*r*n.mid.z+r*r*n.to.z),a.scale.setScalar(.55+.45*r),s>=1){a.scale.setScalar(1);const c=n.tile.body;c.type=at.DYNAMIC,c.updateMassProperties(),c.velocity.setZero(),c.angularVelocity.setZero(),c.wakeUp(),(e=this.onTileDrop)==null||e.call(this,n.tile),this.dropAnims.splice(i,1)}}this.dropAnims.length&&(this.settled=!1)}syncMeshes(t){const e=Math.min(1,t*14);for(const i of this.tiles){const n=i===this.hovered?1:0;i.hoverT+=(n-i.hoverT)*e,i.mesh.position.copy(i.body.position),i.mesh.quaternion.copy(i.body.quaternion),i.hoverT>.002&&(i.mesh.position.y+=.12*i.hoverT)}}updateVanishing(t){for(let e=this.vanishing.length-1;e>=0;e--){const i=this.vanishing[e];i.t+=t;const n=Math.min(1,i.t/i.dur);i.mesh.position.y+=i.vy*t,i.mesh.scale.setScalar(Math.max(.01,1-n)),n>=1&&(this.scene.remove(i.mesh),this.vanishing.splice(e,1))}}updateAnims(t){for(let e=this.anims.length-1;e>=0;e--){const i=this.anims[e];if(t<i.start)continue;const n=Math.min(1,(t-i.start)/i.dur);i.tile.mesh.scale.y=Math.max(.04,Math.abs(Math.cos(Math.PI*n))),n>=.5&&!i.swapped&&(i.swapped=!0,i.tile.body.quaternion.set(i.to.x,i.to.y,i.to.z,i.to.w),i.tile.mesh.quaternion.copy(i.to)),n>=1&&(i.tile.mesh.scale.y=1,this.anims.splice(e,1))}}settleCheck(t){var n;if(this.queue.length){this.settled=!1;return}const e=1-Math.exp(-t*10);let i=0;for(const s of this.tiles){const r=s.body;if(r.sleepState===at.SLEEPING){s.wasSleeping=!0;continue}i++,s.wasSleeping&&(s.wasSleeping=!1,s.energy=1,s.calmT=0);const a=r.velocity.lengthSquared()+r.angularVelocity.lengthSquared()*.25;s.energy=s.energy*(1-e)+a*e,s.calmT=s.energy<.02?s.calmT+t:0,s.calmT>.3&&(r.velocity.set(0,0,0),r.angularVelocity.set(0,0,0),r.sleep(),s.wasSleeping=!0,i--)}if(i===0){this.settled||(this.settled=!0,(n=this.onSettled)==null||n.call(this));return}this.settled=!1,this.awakeTime+=t,this.awakeTime>5?this.forceSleep(()=>!0):this.awakeTime>3&&this.forceSleep(s=>s.velocity.lengthSquared()+s.angularVelocity.lengthSquared()*.25<.1)}forceSleep(t){for(const e of this.tiles){const i=e.body;i.sleepState===at.SLEEPING||!t(i)||(i.velocity.set(0,0,0),i.angularVelocity.set(0,0,0),i.sleep())}}}class ib extends Zl{constructor(){super();const t=new tn;t.deleteAttribute("uv");const e=new Ps({side:ke}),i=new Ps,n=new ky(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);const s=new At(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const r=new At(t,i);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);const a=new At(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new At(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new At(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new At(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new At(t,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new At(t,fs(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const f=new At(t,fs(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new At(t,fs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new At(t,fs(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new At(t,fs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new At(t,fs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function fs(o){const t=new yn;return t.color.setScalar(o),t}const Xe=Math.PI*2,_d="ddp.ufo.v1",cr=[{id:"silver",name:"经典银碟",emoji:"🛸",desc:"十二瓣银灰碟身 · 镀铬腰线 · 玻璃舱 · 旋转跑马灯"},{id:"candy",name:"糖果飞碟",emoji:"🍬",desc:"奶白圆碟 · 红色粗边 · 薄荷玻璃舱 · 闪烁光点"},{id:"neon",name:"暗夜黑碟",emoji:"🌑",desc:"六瓣装甲碟身 · 橙色光环呼吸 · 三根天线"},{id:"gold",name:"黄金飞碟",emoji:"🌟",desc:"亮黄高圆顶 · 靛蓝碟身 · 六盏同步呼吸灯"},{id:"minimal",name:"简约白碟",emoji:"⚪",desc:"珠光白薄碟 · 一圈青色细线 · 没有多余装饰"}];function nb(o,t){return new Ny(o.map(([i,n])=>new Tt(i,n))).getPoints(t).map(i=>new Tt(Math.max(.001,i.x),i.y))}function ii(o,t,{seg:e=48,phiStart:i=0,phiLength:n=Xe,n:s=36,scale:r=1}={}){const a=new At(new Ql(nb(o,s),e,i,n),t);return r!==1&&a.scale.setScalar(r),a}function si(o,t,e,i,n=48){const s=new At(new ec(o,t,12,n),e);return s.rotation.x=Math.PI/2,s.position.y=i,s}function Yu(o,t,e,i,n,s=.4){const r=new At(new Qi(o,14,10),t);return r.scale.y=s,r.position.set(Math.cos(i)*e,n,Math.sin(i)*e),r}function Ti(o,t){for(let e=0;e<o.length-1;e++){const[i,n]=o[e],[s,r]=o[e+1];if(t>=Math.min(i,s)&&t<=Math.max(i,s))return n+(t-i)/(s-i||1)*(r-n)}return o[o.length-1][1]}function bo({rings:o=[],spokes:t=0,ringAlpha:e=.22,spokeAlpha:i=.16,grain:n=.06,shade:s=.14,width:r=512,bands:a=[],lineWidth:l=2}={}){const c=document.createElement("canvas");c.width=r,c.height=r/2;const h=c.getContext("2d");if(h.fillStyle="#ffffff",h.fillRect(0,0,c.width,c.height),s>0){const u=h.createLinearGradient(0,0,0,c.height);u.addColorStop(0,`rgba(0,0,0,${s})`),u.addColorStop(.3,"rgba(0,0,0,0)"),u.addColorStop(.75,"rgba(0,0,0,0)"),u.addColorStop(1,`rgba(0,0,0,${s})`),h.fillStyle=u,h.fillRect(0,0,c.width,c.height)}for(const[u,f,g]of a)h.fillStyle=`rgba(0,0,0,${g})`,h.fillRect(0,u*c.height,c.width,(f-u)*c.height);if(n>0){const u=h.getImageData(0,0,c.width,c.height),f=u.data;for(let g=0;g<f.length;g+=4){const v=(Math.random()-.5)*255*n;f[g]=Math.max(0,Math.min(255,f[g]+v)),f[g+1]=Math.max(0,Math.min(255,f[g+1]+v)),f[g+2]=Math.max(0,Math.min(255,f[g+2]+v))}h.putImageData(u,0,0)}h.lineWidth=l,h.strokeStyle=`rgba(0,0,0,${e})`;for(const u of o){const f=Math.round(u*c.height)+.5;h.beginPath(),h.moveTo(0,f),h.lineTo(c.width,f),h.stroke()}if(t>0){h.strokeStyle=`rgba(0,0,0,${i})`;for(let u=0;u<t;u++){const f=Math.round(u/t*c.width)+.5;h.beginPath(),h.moveTo(f,0),h.lineTo(f,c.height),h.stroke()}}const d=new Jl(c);return d.colorSpace=Le,d.wrapS=br,d.anisotropy=4,d}function fe(o,t,{rough:e=.38,metal:i=.25,opacity:n,env:s=1,side:r,tex:a,bump:l=.6}={}){const c=new Ps({color:t,roughness:e,metalness:i,transparent:n!=null&&n<1,opacity:n??1});return a&&(c.map=a,c.bumpMap=a,c.bumpScale=l),r&&(c.side=r),o.env&&(c.envMap=o.env,c.envMapIntensity=s),c}function Mn(o,t=1.2){return new Ps({color:o,emissive:new Vt(o),emissiveIntensity:t,roughness:.35,metalness:0,toneMapped:!1})}function cc(o,t,e){const i=fe(o,t,{rough:.05,metal:.1,opacity:e,env:1.5});return i.depthWrite=!1,i}const Na=new WeakMap;function sb(o){if(!o)return null;if(Na.has(o))return Na.get(o);let t=null;try{const e=new Al(o);t=e.fromScene(new ib,.04).texture,e.dispose()}catch{t=null}return Na.set(o,t),t}function ju(o){return{g:new pn,rotor:new pn,lightMats:[],windowMats:[],ringMat:null,glassMat:null,glassBase:1,coreMat:null,antennaMat:null,beamColor:6088904,rotorSpeed:1.6,windowMode:"pulse",env:sb(o)}}function So(o,t,e,i=.5){o.ringMat=Mn(e,1.2);const n=new At(new go(i*.72,32),o.ringMat);n.rotation.x=Math.PI/2,n.position.y=.02;const s=new At(new Hn(i*.5,i*.66,.08,28,1,!0),t);s.material.side=ti,s.position.y=.05,o.g.add(si(i,.045,o.ringMat,.06,40),n,s);for(let r=0;r<8;r++){const a=r/8*Xe,l=new At(new tn(.22,.026,.045),t);l.position.set(Math.cos(a)*(i+.16),.085,Math.sin(a)*(i+.16)),l.rotation.y=-a,o.g.add(l)}}function wo(o,{radius:t,y:e,glass:i,collar:n,core:s,coreColor:r=12580607,floorColor:a=2831680,scaleY:l=1}){const c=new At(new Qi(t,36,18,0,Xe,0,Math.PI*.5),i);c.position.y=e,c.scale.y=l;const h=si(t+.01,.045,n,e+.01,48),d=new At(new go(t+.02,32),fe(o,a,{rough:.6,metal:.2}));if(d.rotation.x=-Math.PI/2,d.position.y=e+.005,o.g.add(h,d,c),r!=null){o.coreMat=Mn(r,1.3);const u=new At(new Qi(s,20,14),o.coreMat);u.position.y=e+s*.85;const f=si(t*.66,.028,n,e+.03,32);o.g.add(u,f)}}function Ku(o,t,e,i){const n=new At(new Hn(.012,.022,.24,8),i);n.position.y=t+.1,o.antennaMat=Mn(e,1);const s=new At(new Qi(.05,12,10),o.antennaMat);s.position.y=t+.24,o.g.add(n,s)}function ob(o,{count:t,radius:e,y:i,size:n,colors:s,intensity:r=1.2}){for(let a=0;a<t;a++){const l=Mn(s[a%s.length],r);o.lightMats.push(l),o.rotor.add(Yu(n,l,e,a/t*Xe,i,.85))}}function Hr(o,{count:t,radius:e,y:i,size:n,color:s,offset:r=0,flat:a=.4,intensity:l=1.4}){for(let c=0;c<t;c++){const h=Mn(s,l);o.windowMats.push(h),o.rotor.add(Yu(n,h,e,c/t*Xe+r,i,a))}}function Ul(o,t,e,i,n,s=1){const r=Mn(n,s);return o.windowMats.push(r),o.g.add(si(t,e,r,i,64)),r}function rb(o){const t=[[.001,.02],[.28,.035],[.55,.075],[.8,.14],[.97,.225],[1.05,.3]],e=[[1.05,.3],[1.035,.35],[.93,.395],[.76,.435],[.58,.47],[.46,.5]],i=bo({rings:[.34,.68],ringAlpha:.34,lineWidth:3,bands:[[0,.16,.1]],grain:.06,shade:.2}),n=fe(o,14541802,{rough:.3,metal:.45,env:.85,tex:i}),s=fe(o,12765910,{rough:.36,metal:.45,env:.85,tex:i}),r=fe(o,4608352,{rough:.5,metal:.3}),a=fe(o,15133681,{rough:.18,metal:.7,env:1}),l=fe(o,3752783,{rough:.45,metal:.35}),c=5235649;o.beamColor=6088904,o.g.add(ii(t,l,{seg:56})),o.g.add(ii(e,r,{seg:56,scale:.992}));const h=12,d=.045;for(let u=0;u<h;u++)o.g.add(ii(e,u%2?s:n,{seg:6,n:28,phiStart:u/h*Xe+d/2,phiLength:Xe/h-d}));o.g.add(si(1.05,.052,a,.3,64)),o.g.add(si(.6,.013,Mn(c,.9),Ti(e,.6)+.004,56)),o.glassMat=cc(o,13167871,.42),o.glassBase=.42,wo(o,{radius:.44,y:.5,glass:o.glassMat,collar:a,core:.15}),Ku(o,.94,16735324,r),So(o,l,c),ob(o,{count:12,radius:1.03,y:.352,size:.075,colors:[c,16758364]}),Hr(o,{count:12,radius:.78,y:Ti(e,.78)+.006,size:.072,color:16771496,offset:Xe/24})}function ab(o){const t=[[.001,0],[.3,.012],[.6,.05],[.85,.12],[1.02,.22],[1.08,.3]],e=[[1.08,.3],[1.06,.37],[.95,.43],[.78,.47],[.6,.5],[.48,.52]],i=bo({rings:[.46],spokes:8,ringAlpha:.13,spokeAlpha:.1,grain:.04,shade:.15}),n=fe(o,15788508,{rough:.45,metal:.05,env:.65,tex:i}),s=fe(o,13358820,{rough:.45,metal:.1,env:.6}),r=fe(o,15222076,{rough:.3,metal:.1,env:.9}),a=fe(o,8378575,{rough:.3,metal:.05,env:.8}),l=5235672;o.beamColor=8384742,o.g.add(ii(t,s,{seg:56})),o.g.add(ii(e,n,{seg:56})),o.g.add(si(1.08,.1,r,.29,64)),o.g.add(si(.68,.016,a,Ti(e,.68)+.004,56)),o.glassMat=cc(o,7331058,.88),o.glassBase=.88,wo(o,{radius:.48,y:.5,glass:o.glassMat,collar:n,core:0,coreColor:null,floorColor:15333371});const c=new At(new Qi(.1,16,12),n);c.position.y=1,o.g.add(c),So(o,s,l,.52),o.rotorSpeed=.9,o.windowMode="twinkle",Hr(o,{count:8,radius:.84,y:Ti(e,.84)+.006,size:.09,color:l,offset:Xe/16})}function lb(o){const t=[[.001,.03],[.3,.04],[.6,.08],[.85,.15],[1.02,.23],[1.08,.3]],e=[[1.08,.3],[1.06,.34],[.94,.38],[.76,.415],[.58,.445],[.46,.47]],i=bo({rings:[.28,.55,.8],ringAlpha:.45,grain:.09,shade:.22}),n=fe(o,4016213,{rough:.34,metal:.55,env:.9,tex:i}),s=fe(o,2896959,{rough:.4,metal:.55,env:.9,tex:i}),r=fe(o,921879,{rough:.6,metal:.3}),a=fe(o,5661299,{rough:.22,metal:.7,env:1.1}),l=fe(o,1448739,{rough:.5,metal:.4}),c=16747068,h=6084863;o.beamColor=16753244,o.g.add(ii(t,l,{seg:56})),o.g.add(ii(e,r,{seg:56,scale:.992}));const d=6,u=.07;for(let f=0;f<d;f++)o.g.add(ii(e,f%2?s:n,{seg:10,n:28,phiStart:f/d*Xe+u/2,phiLength:Xe/d-u}));o.g.add(si(1.08,.05,a,.3,64)),o.rotorSpeed=0,o.windowMode="breathe",Ul(o,.92,.022,Ti(e,.92)+.005,c,1.1),Ul(o,.62,.012,Ti(e,.62)+.004,c,.9),o.glassMat=cc(o,5926812,.55),o.glassBase=.55,wo(o,{radius:.44,y:.47,glass:o.glassMat,collar:a,core:.15,coreColor:16756848,floorColor:1185309});for(let f=0;f<3;f++){const g=f/3*Xe+.5,v=f===0?.46:.3,m=Ti(e,.54),p=Math.cos(g)*.54,y=Math.sin(g)*.54,x=new At(new Hn(.01,.02,v,8),r);x.position.set(p,m+v/2,y);const _=Mn(c,1.2);o.windowMats.push(_);const R=new At(new Qi(.04,10,8),_);R.position.set(p,m+v+.02,y),o.g.add(x,R)}So(o,l,c),Hr(o,{count:6,radius:.76,y:Ti(e,.76)+.006,size:.06,color:h,offset:Xe/12})}function cb(o){const t=[[.001,.02],[.3,.03],[.6,.07],[.85,.14],[1.02,.23],[1.08,.3]],e=[[1.08,.3],[1.06,.36],[.95,.415],[.78,.455],[.6,.485],[.5,.5]],i=bo({rings:[.5],spokes:6,ringAlpha:.14,spokeAlpha:.12,grain:.04,shade:.15}),n=fe(o,7176396,{rough:.36,metal:.2,env:.75,tex:i}),s=fe(o,4871864,{rough:.3,metal:.25,env:.9}),r=fe(o,4872342,{rough:.45,metal:.2,env:.7}),a=fe(o,15330806,{rough:.32,metal:.05,env:.75}),l=16765503;o.beamColor=8382975,o.g.add(ii(t,r,{seg:56})),o.g.add(ii(e,n,{seg:56})),o.g.add(si(1.08,.075,s,.3,64)),o.g.add(si(.72,.016,a,Ti(e,.72)+.004,56)),o.glassMat=fe(o,l,{rough:.14,metal:.05,env:1.1}),o.glassBase=1,wo(o,{radius:.5,y:.49,glass:o.glassMat,collar:a,core:0,coreColor:null,floorColor:16774084,scaleY:1.22}),Ku(o,1.09,16747068,a),So(o,r,8382975,.52),o.rotorSpeed=0,o.windowMode="breathe",Hr(o,{count:6,radius:1.04,y:.385,size:.1,color:16769357,flat:.85})}function hb(o){const t=[[.001,.08],[.35,.09],[.7,.13],[.95,.19],[1.08,.25]],e=[[1.08,.25],[1.06,.285],[.9,.315],[.66,.345],[.42,.37]],i=bo({rings:[.2,.42,.64,.84],spokes:6,ringAlpha:.45,spokeAlpha:.34,lineWidth:4,bands:[[0,.2,.12],[.42,.64,.07]],grain:.1,shade:.26}),n=fe(o,13683906,{rough:.6,metal:.04,env:.4,tex:i,bump:1.2}),s=fe(o,12368304,{rough:.6,metal:.04,env:.35}),r=5232324;o.beamColor=9433314,o.rotorSpeed=0,o.windowMode="breathe",o.g.add(ii(t,s,{seg:64})),o.g.add(ii(e,n,{seg:64})),o.g.add(si(1.08,.03,n,.25,64)),Ul(o,.8,.012,Ti(e,.8)+.004,r,.9),o.glassMat=fe(o,14473682,{rough:.3,metal:.02,env:.6}),o.glassBase=1,wo(o,{radius:.34,y:.36,glass:o.glassMat,collar:n,core:0,coreColor:null,floorColor:15789800,scaleY:.8}),So(o,s,r,.44)}const Pr={silver:rb,candy:ab,neon:lb,gold:cb,minimal:hb};function db(o,t){const e=ju(t);return(Pr[o]||Pr.silver)(e),e.g.add(e.rotor),e}function Zu(o){o.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){const e=Array.isArray(t.material)?t.material:[t.material];for(const i of e)i.map&&i.map.dispose(),i.bumpMap&&i.bumpMap!==i.map&&i.bumpMap.dispose(),i.dispose()}})}class ub{constructor(t,e,i="silver"){this.view=t,this.audio=e,this.scene=t.scene,this.skinId=i,this.skinBuilt=null,this.group=null,this.ctx=null,this.rotor=null,this.ringMat=null,this.beam=null,this.beamOuterMat=null,this.beamInnerMat=null,this.antennaMat=null,this.coreMat=null,this.lightMats=[],this.windowMats=[],this.rotorSpeed=1.6,this.windowMode="pulse",this.glassMat=null,this.glassBase=1,this.shadow=null,this.shadowMat=null,this.active=!1,this.leaving=!1,this.leaveT=0,this.t=0,this.flight=null,this.pos=new U(0,9,0),this.target=new U(0,3,0),this.flash=0,this.hoverY=3.8,this.scale=1,this.speedLevel=0}ensureModel(){var e;if(this.group&&this.skinBuilt===this.skinId)return;this.group&&this.disposeModel(),this.shadow||this.buildShadow();const t=ju((e=this.view)==null?void 0:e.renderer);(Pr[this.skinId]||Pr.silver)(t),this.buildBeam(t),t.g.add(t.rotor),t.g.visible=!1,this.ctx=t,this.group=t.g,this.rotor=t.rotor,this.ringMat=t.ringMat,this.glassMat=t.glassMat,this.glassBase=t.glassBase,this.coreMat=t.coreMat,this.antennaMat=t.antennaMat,this.lightMats=t.lightMats,this.windowMats=t.windowMats,this.rotorSpeed=t.rotorSpeed,this.windowMode=t.windowMode,this.scene.add(t.g),this.skinBuilt=this.skinId}setSkin(t){if(t===this.skinId)return;this.skinId=t;const e=!!(this.group&&this.group.visible);this.disposeModel(),this.ensureModel(),e&&this.group&&(this.group.visible=!0)}disposeModel(){this.group&&(this.scene.remove(this.group),Zu(this.group),this.group=null,this.ctx=null,this.rotor=null,this.beam=null,this.skinBuilt=null)}buildShadow(){this.shadowMat=new yn({color:662034,transparent:!0,opacity:0,depthWrite:!1}),this.shadow=new At(new go(1,28),this.shadowMat),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.02,this.shadow.visible=!1,this.scene.add(this.shadow)}buildBeam(t){const e=()=>new yn({color:t.beamColor,transparent:!0,opacity:0,depthWrite:!1,blending:za,side:ti,toneMapped:!1});this.beamOuterMat=e(),this.beamInnerMat=e();const i=new At(new Hn(.2,.95,3.2,28,1,!0),this.beamOuterMat),n=new At(new Hn(.08,.42,3.2,20,1,!0),this.beamInnerMat),s=new pn;s.add(i,n),s.position.y=-1.7,s.visible=!1,this.beam=s,t.g.add(s)}start(t){var a,l;this.ensureModel(),this.active=!0,this.leaving=!1,this.leaveT=0,this.flight=null,this.t=Math.random()*10;const e=t.x1-t.x0,i=t.z1-t.z0,n=Math.max(2.4,Math.min(4.2,Math.sqrt(e*i/Math.PI)*.62));this.scale=n/2.1,this.group.scale.setScalar(this.scale),this.group.visible=!0,this.hoverY=Math.max(3.8,this.scale*2);const s=(t.x0+t.x1)/2,r=(t.z0+t.z1)/2;this.pos.set(s,this.hoverY+5,r),this.target.set(s,this.hoverY,r),this.flash=0,(l=(a=this.audio)==null?void 0:a.startUfo)==null||l.call(a,this.skinId)}flyTo(t,e){if(!this.active){e==null||e();return}let i=0,n=0,s=0;for(const d of t)i+=d.x,n+=d.z,s=Math.max(s,d.y);i/=t.length,n/=t.length;const r=new U(i,Math.max(this.hoverY,s+this.scale*.5),n),a=this.pos.clone(),l=r.clone().sub(a),c=new U(-l.z,0,l.x).normalize().multiplyScalar((Math.random()-.5)*2.2),h=a.clone().lerp(r,.5).add(c).add(new U(0,.7+Math.random()*.6,0));this.flight={from:a,mid:h,to:r,t:0,dur:.85,onArrive:e}}onDropping(){var t,e;this.active&&(this.flash=1,this.beam.visible=!0,(e=(t=this.audio)==null?void 0:t.playUfoBeam)==null||e.call(t,this.skinId))}dropOrigin(){const t=this.scale*.5,e=Math.random()*Math.PI*2,i=Math.random()*t;return new U(this.group.position.x+Math.cos(e)*i,this.group.position.y-this.scale*.3,this.group.position.z+Math.sin(e)*i)}done(){!this.active||this.leaving||(this.leaving=!0,this.leaveT=0,this.flight?this.flight.to.y=this.pos.y+7:this.target.y=this.pos.y+7)}stop(){var t,e;this.active=!1,this.leaving=!1,this.flight=null,this.group&&(this.group.visible=!1),this.shadow&&(this.shadow.visible=!1),(e=(t=this.audio)==null?void 0:t.stopUfo)==null||e.call(t)}update(t){var h,d;if(!this.active||!this.group)return;this.t+=t;let e=0;if(this.flight){const u=this.flight;u.t+=t;const f=Math.min(1,u.t/u.dur),g=f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2,v=u.from.clone().lerp(u.mid,g),m=u.mid.clone().lerp(u.to,g);if(this.pos.copy(v.lerp(m,g)),e=u.from.distanceTo(u.to)/Math.max(u.dur,.01),f>=1){this.target.copy(u.to);const p=u.onArrive;this.flight=null,p==null||p()}}else{const u=Math.min(1,t*3);this.pos.lerp(this.target,u),e=this.pos.distanceTo(this.target)}const i=Math.sin(this.t*2.4)*this.jitterSafe(),n=Math.cos(this.t*1.9)*this.jitterSafe(),s=Math.sin(this.t*2.7)*.16+this.flash*this.scale*-.12;this.group.position.set(this.pos.x+i,this.pos.y+s,this.pos.z+n),this.rotor.rotation.y-=t*this.rotorSpeed;const r=this.flight?Math.max(-.24,Math.min(.24,e*.05)):0;this.group.rotation.z+=(r-this.group.rotation.z)*Math.min(1,t*3),this.group.rotation.x+=(r*.6-this.group.rotation.x)*Math.min(1,t*3),this.flash+=(0-this.flash)*Math.min(1,t*4),this.ringMat&&(this.ringMat.emissiveIntensity=1.2+this.flash*2.8),this.coreMat&&(this.coreMat.emissiveIntensity=1.3+this.flash*2.2+Math.sin(this.t*4)*.25),this.glassMat&&this.glassBase<1&&(this.glassMat.opacity=Math.min(1,this.glassBase+this.flash*.14));const a=this.flash;this.beam.visible=a>.05&&!this.leaving,this.beamOuterMat.opacity=a*.24,this.beamInnerMat.opacity=a*.3,this.beam.scale.set(1,1+(1-a)*.15,1);for(let u=0;u<this.lightMats.length;u++){const f=Math.sin(this.t*5-u/this.lightMats.length*Math.PI*2);this.lightMats[u].emissiveIntensity=.9+Math.max(0,f)*2.4}this.antennaMat&&(this.antennaMat.emissiveIntensity=.8+Math.sin(this.t*3.4)*.7);for(let u=0;u<this.windowMats.length;u++){const f=this.windowMats[u];this.windowMode==="twinkle"?f.emissiveIntensity=.7+Math.max(0,Math.sin(this.t*3.1+u*2.4))*1.9+this.flash*1.4:this.windowMode==="breathe"?f.emissiveIntensity=1.15+Math.sin(this.t*1.7)*.55+this.flash*1.8:f.emissiveIntensity=1.4+this.flash*1.6}const l=Math.max(0,this.group.position.y-1.2),c=this.scale*(1+l*.1);this.shadow.position.set(this.group.position.x,.02,this.group.position.z),this.shadow.scale.setScalar(c),this.shadowMat.opacity=this.leaving?Math.max(0,this.shadowMat.opacity-t*.5):Math.max(0,.3-l*.045),this.speedLevel+=(Math.min(1,e/4)-this.speedLevel)*Math.min(1,t*3),(d=(h=this.audio)==null?void 0:h.setUfoLevel)==null||d.call(h,this.leaving?.2:this.speedLevel),this.leaving&&(this.leaveT+=t,this.leaveT>1&&this.stop())}jitterSafe(){return Math.min(.5,.14+this.scale*.08)}}let Zs=null;function fb(o,t=220){if(!Zs){const l=document.createElement("canvas");Zs=new pu({canvas:l,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Zs.outputColorSpace=Le,Zs.toneMapping=Ol}const e=Zs;e.setPixelRatio(1),e.setSize(t,t,!1);const i=new Zl;i.add(new vu(16777215,11060408,1.05));const n=new Rl(16774888,1.45);n.position.set(3,6,4),i.add(n);const s=db(o,e);s.g.rotation.y=.35,i.add(s.g);const r=new Ge(26,1,.1,50);r.position.set(0,2.6,5.5),r.lookAt(0,.3,0),e.render(i,r);const a=e.domElement.toDataURL("image/png");return Zu(s.g),a}const pb=.09,mb=4,gb=.004,hr=1e-4,vb=.3,yb=.12;class _b{constructor(t){this.view=t,this.scene=t.scene,this.tiles=[],this.atlas=null,this.material=null,this.geoms=new Map,this.hovered=null,this.selected=null,this.removing=[],this.hintTiles=[],this.paused=!1,this.cfg=null,this.center={x:0,z:0},this.nextId=1}setAtlas(t){var e;this.material&&this.material!==t.material&&((e=this.material.map)==null||e.dispose(),this.material.dispose());for(const i of this.geoms.values())i.dispose();this.geoms.clear(),this.atlas=t,this.material=t.material}geometryFor(t){let e=this.geoms.get(t.id);if(!e){const i=this.atlas.cells;e=Mo(ot.W,ot.H,ot.D,pb,mb,{top:i.get(t.id),bottom:i.get("__back"),side:i.get("__side")}),this.geoms.set(t.id,e)}return e}clear(){for(const t of this.tiles)this.scene.remove(t.mesh);for(const t of this.removing)this.scene.remove(t.tile.mesh);this.tiles=[],this.removing=[],this.hintTiles=[],this.hovered=null,this.selected=null}build(t,e,i,n=Math.random){this.clear(),this.cfg=t,this.center={x:(i.x0+i.x1)/2,z:(i.z0+i.z1)/2};const s=[];for(const l of wu(t))for(let c=0;c<l.rows;c++)for(let h=0;h<l.cols;h++)s.push({layer:l.layer,col:h,row:c,cols:l.cols,rows:l.rows});const r=this.solveOrder(s,n),a=e&&e.length?e:[];for(let l=0;l<r.length;l+=2){const c=a[l/2%a.length];s[r[l].idx].pattern=c,s[r[l+1].idx].pattern=c}s.forEach(l=>{const c=l.pattern,h=this.spotFor(l),d=new At(this.geometryFor(c),this.material);d.castShadow=!0,d.receiveShadow=!0,d.position.set(h.x,h.y,h.z);const u={id:this.nextId++,pattern:c,mesh:d,layer:l.layer,col:l.col,row:l.row,cols:l.cols,rows:l.rows,baseY:h.y,x:h.x,z:h.z};d.userData.tile=u,this.scene.add(d),this.tiles.push(u)}),this.solution=r.map(l=>this.tiles[l.idx])}solveOrder(t,e=Math.random){const i=t.map((s,r)=>({...s,idx:r,x:(s.col-(s.cols-1)/2)*ot.W,z:(s.row-(s.rows-1)/2)*ot.D,alive:!0})),n=[];for(;n.length<i.length;){let s=[];for(const a of i){if(!a.alive)continue;let l=!1;for(const c of i)if(!(!c.alive||c===a||c.layer<=a.layer)&&Math.abs(c.x-a.x)<ot.W-hr&&Math.abs(c.z-a.z)<ot.D-hr){l=!0;break}l||s.push(a)}const r=s[Math.floor(e()*s.length)];r.alive=!1,n.push(r)}return n}spotFor(t){return{x:this.center.x+(t.col-(t.cols-1)/2)*ot.W,z:this.center.z+(t.row-(t.rows-1)/2)*ot.D,y:ot.H/2+t.layer*(ot.H+gb)}}relayout(t){this.center={x:(t.x0+t.x1)/2,z:(t.z0+t.z1)/2};for(const e of this.tiles){const i=this.spotFor(e);e.x=i.x,e.z=i.z,e.baseY=i.y,e.mesh.position.set(i.x,i.y,i.z)}}isFree(t){for(const e of this.tiles)if(!(e===t||e.layer<=t.layer)&&Math.abs(e.x-t.x)<ot.W-hr&&Math.abs(e.z-t.z)<ot.D-hr)return!1;return!0}setHovered(t){this.hovered=t}setSelected(t){this.selected=t}pick(t,e){const i=this.view.pick(t,e,this.tiles.map(n=>n.mesh));return i?i.userData.tile:null}setTilePattern(t,e){t.pattern=e,t.mesh.geometry=this.geometryFor(e)}removeTile(t){const e=this.tiles.indexOf(t);e>=0&&this.tiles.splice(e,1),this.scene.remove(t.mesh),this.hovered===t&&(this.hovered=null),this.selected===t&&(this.selected=null)}removePair(t,e){for(const i of[t,e]){const n=this.tiles.indexOf(i);n>=0&&this.tiles.splice(n,1),this.hovered===i&&(this.hovered=null),this.selected===i&&(this.selected=null),this.removing.push({tile:i,t:0,dur:.28,y:i.mesh.position.y})}}restoreTile(t){const e=this.removing.findIndex(i=>i.tile===t);e>=0&&this.removing.splice(e,1),t.mesh.scale.set(1,1,1),t.mesh.position.set(t.x,t.baseY,t.z),this.scene.add(t.mesh),this.tiles.includes(t)||this.tiles.push(t)}setHintTiles(t,e){this.hintTiles=[t,e]}clearHint(){this.hintTiles=[]}update(t){const e=Math.min(1,t*16);for(const i of this.tiles){const n=(this.selected===i?vb:0)+(this.hovered===i?yb:0)+(this.hintTiles&&this.hintTiles.includes(i)?.22:0);i.mesh.position.y+=(i.baseY+n-i.mesh.position.y)*e;const s=this.selected===i?1.06:1;i.mesh.scale.x+=(s-i.mesh.scale.x)*e,i.mesh.scale.z+=(s-i.mesh.scale.z)*e}for(let i=this.removing.length-1;i>=0;i--){const n=this.removing[i];n.t+=t;const s=Math.min(1,n.t/n.dur);n.tile.mesh.scale.setScalar(Math.max(.001,1-s)),n.tile.mesh.position.y=n.y+s*.35,s>=1&&(this.scene.remove(n.tile.mesh),this.removing.splice(i,1))}}}const xb=.09,Mb=4,bb=.004,xd=1e-4,Sb=.1,wb=.3,Eb=new U(1,0,0),Ua=new Ci().setFromAxisAngle(Eb,Math.PI),Tb=new Ci;function Md(o){let t=0,e=0;for(const i of o.layers)t=Math.max(t,i.cols),e=Math.max(e,i.rows);return{width:t*ot.W,depth:e*ot.D,layers:o.layers.length}}class Ab{constructor(t){this.view=t,this.scene=t.scene,this.tiles=[],this.atlas=null,this.material=null,this.geoms=new Map,this.hovered=null,this.flips=[],this.removing=[],this.paused=!1,this.cfg=null,this.center={x:0,z:0},this.nextId=1}setAtlas(t){var e;this.material&&this.material!==t.material&&((e=this.material.map)==null||e.dispose(),this.material.dispose());for(const i of this.geoms.values())i.dispose();this.geoms.clear(),this.atlas=t,this.material=t.material}geometryFor(t){let e=this.geoms.get(t.id);if(!e){const i=this.atlas.cells;e=Mo(ot.W,ot.H,ot.D,xb,Mb,{top:i.get(t.id),bottom:i.get("__back"),side:i.get("__side")}),this.geoms.set(t.id,e)}return e}clear(){for(const t of this.tiles)this.scene.remove(t.mesh);for(const t of this.removing)this.scene.remove(t.tile.mesh);this.tiles=[],this.flips=[],this.removing=[],this.hovered=null}build(t,e,i,n=Math.random){this.clear(),this.cfg=t,this.center={x:(i.x0+i.x1)/2,z:(i.z0+i.z1)/2};const s=e&&e.length?e:[];let r=0;for(const a of t.layers){const l=[];for(let h=0;h<a.rows;h++)for(let d=0;d<a.cols;d++)l.push({layer:a.layer,col:d,row:h,cols:a.cols,rows:a.rows});const c=[];for(let h=0;h<l.length;h+=2){const d=s[r%s.length];r++,c.push(d,d)}for(let h=c.length-1;h>0;h--){const d=Math.floor(n()*(h+1));[c[h],c[d]]=[c[d],c[h]]}l.forEach((h,d)=>{const u=c[d],f=this.spotFor(h.layer,h.cols,h.rows,h.col,h.row),g=new At(this.geometryFor(u),this.material);g.castShadow=!0,g.receiveShadow=!0,g.position.set(f.x,f.y,f.z),g.quaternion.copy(Ua);const v={id:this.nextId++,pattern:u,mesh:g,layer:h.layer,col:h.col,row:h.row,cols:h.cols,rows:h.rows,baseY:f.y,x:f.x,z:f.z,faceDown:!0,state:"down"};g.userData.tile=v,this.scene.add(g),this.tiles.push(v)})}}spotFor(t,e,i,n,s){return{x:this.center.x+(n-(e-1)/2)*ot.W,z:this.center.z+(s-(i-1)/2)*ot.D,y:ot.H/2+t*(ot.H+bb)}}relayout(t){this.center={x:(t.x0+t.x1)/2,z:(t.z0+t.z1)/2};for(const e of this.tiles){const i=this.spotFor(e.layer,e.cols,e.rows,e.col,e.row);e.x=i.x,e.z=i.z,e.baseY=i.y,e.mesh.position.set(i.x,i.y,i.z)}}isFree(t){for(const e of this.tiles)if(!(e===t||e.layer<=t.layer)&&Math.abs(e.x-t.x)<ot.W-xd&&Math.abs(e.z-t.z)<ot.D-xd)return!1;return!0}setHovered(t){this.hovered=t}pick(t,e){const i=this.view.pick(t,e,this.tiles.map(n=>n.mesh));return i?i.userData.tile:null}flipTile(t,e,i=performance.now()){this.flips=this.flips.filter(n=>n.tile!==t),this.flips.push({tile:t,start:i,dur:wb,to:e?Tb:Ua,swapped:!1}),t.faceDown=!e}removePair(t,e){for(const i of[t,e]){i.state="removing";const n=this.tiles.indexOf(i);n>=0&&this.tiles.splice(n,1),this.hovered===i&&(this.hovered=null),this.flips=this.flips.filter(s=>s.tile!==i),this.removing.push({tile:i,t:0,dur:.26,y:i.mesh.position.y})}}restoreTile(t){const e=this.removing.findIndex(i=>i.tile===t);e>=0&&this.removing.splice(e,1),this.flips=this.flips.filter(i=>i.tile!==t),t.state="down",t.faceDown=!0,t.mesh.scale.set(1,1,1),t.mesh.position.set(t.x,t.baseY,t.z),t.mesh.quaternion.copy(Ua),this.scene.add(t.mesh),this.tiles.includes(t)||this.tiles.push(t)}update(t,e=performance.now()){const i=Math.min(1,t*16);for(const n of this.tiles){const s=this.hovered===n?Sb:0;n.mesh.position.y+=(n.baseY+s-n.mesh.position.y)*i}for(let n=this.flips.length-1;n>=0;n--){const s=this.flips[n];if(e<s.start)continue;const r=Math.min(1,(e-s.start)/(s.dur*1e3));s.tile.mesh.scale.y=Math.max(.04,Math.abs(Math.cos(Math.PI*r))),r>=.5&&!s.swapped&&(s.swapped=!0,s.tile.mesh.quaternion.copy(s.to)),r>=1&&(s.tile.mesh.scale.y=1,this.flips.splice(n,1))}for(let n=this.removing.length-1;n>=0;n--){const s=this.removing[n];s.t+=t;const r=Math.min(1,s.t/s.dur);s.tile.mesh.scale.setScalar(Math.max(.001,1-r)),s.tile.mesh.position.y=s.y+r*.35,r>=1&&(this.scene.remove(s.tile.mesh),this.removing.splice(n,1))}}}const Cb='"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji","Twemoji Mozilla",sans-serif',Fa=new Map,bd=["eliminate","shuffle","flip","magnet"];function Rb(o){var r;const t=o.kind==="coin"?"coin":`tool:${o.key}`;if(Fa.has(t))return Fa.get(t);const e=document.createElement("canvas");e.width=128,e.height=128;const i=e.getContext("2d"),n=i.createRadialGradient(54,48,8,64,64,58);o.kind==="coin"?(n.addColorStop(0,"#fffbe0"),n.addColorStop(.55,"#ffd24a"),n.addColorStop(1,"#f0a31a")):(n.addColorStop(0,"#fffef9"),n.addColorStop(.6,"#ffe9bd"),n.addColorStop(1,"#e7aa52")),i.fillStyle=n,i.beginPath(),i.arc(64,64,54,0,Math.PI*2),i.fill(),i.lineWidth=8,i.strokeStyle=o.kind==="coin"?"#b97708":"#9c6b22",i.stroke(),i.lineWidth=3,i.strokeStyle="rgba(255,255,255,0.8)",i.beginPath(),i.arc(64,64,44,0,Math.PI*2),i.stroke(),i.textAlign="center",i.textBaseline="middle",i.font=`62px ${Cb}`,i.fillText(o.kind==="coin"?"💰":((r=ps[o.key])==null?void 0:r.icon)||"🎁",64,68);const s=new Jl(e);return s.colorSpace=Le,Fa.set(t,s),s}class Pb{constructor(t){this.view=t,this.scene=t.scene,this.items=[],this.hovered=null}clear(){for(const t of this.items)this.scene.remove(t.sprite),t.sprite.material.dispose();this.items=[],this.hovered=null}spawn(t,e,i=1){this.clear();const n=Math.min(6,2+Math.floor((i-1)/2)+(Math.random()<.4?1:0)),s=t.x1-t.x0,r=t.z1-t.z0,a=[],l=Math.min(.55,.35+i*.015);for(let c=0;c<n;c++){let h;Math.random()<l?h={kind:"tool",key:bd[Math.floor(Math.random()*bd.length)]}:h={kind:"coin",value:3+Math.floor(i/2)+Math.floor(Math.random()*5)};let d=t.x0+.8,u=t.z0+.8;for(let y=0;y<24&&(d=t.x0+.8+Math.random()*Math.max(.2,s-1.6),u=t.z0+.8+Math.random()*Math.max(.2,r-1.6),!a.every(x=>Math.hypot(x.x-d,x.z-u)>1.2));y++);let f=0;for(const y of e){const x=y.mesh?y.mesh.position:y.body.position;Math.abs(x.x-d)<.95&&Math.abs(x.z-u)<1.15&&(f=Math.max(f,x.y+.35))}const g=f+.45,v=new mu({map:Rb(h),transparent:!0,depthTest:!0}),m=new Iy(v);m.position.set(d,g,u),m.scale.setScalar(.66);const p={...h,sprite:m,baseY:g,phase:Math.random()*Math.PI*2};m.userData.pickup=p,this.scene.add(m),this.items.push(p),a.push({x:d,z:u})}}pick(t,e){if(!this.items.length)return null;const i=this.view.pick(t,e,this.items.map(n=>n.sprite));return i?i.userData.pickup:null}remove(t){const e=this.items.indexOf(t);e>=0&&this.items.splice(e,1),this.hovered===t&&(this.hovered=null),this.scene.remove(t.sprite),t.sprite.material.dispose()}setHovered(t){this.hovered=t}update(t,e){for(const i of this.items){i.sprite.position.y=i.baseY+Math.sin(e*.003+i.phase)*.07;const n=i===this.hovered?.84:.66,s=i.sprite.scale.x;i.sprite.scale.setScalar(s+(n-s)*Math.min(1,t*12))}}}const Ju="ddp.tetris.v1",Lr=[{id:"left",name:"左移",icon:"←"},{id:"right",name:"右移",icon:"→"},{id:"down",name:"下落一格",icon:"↓"},{id:"up",name:"直接落底",icon:"⤓"},{id:"rotate",name:"切换形状",icon:"🔄"}],Lb=Object.fromEntries(Lr.map(o=>[o.id,o])),uo={left:"ArrowLeft",right:"ArrowRight",down:"ArrowDown",up:"ArrowUp",rotate:"Space"},hc=5,Ss=150,vs=10,ys=9999,Ib=1,Db=30,_r={patterns:null,grow:!1,startKinds:hc,growStep:Ss,keys:{...uo}};function Qu(o){return typeof o!="string"||!o||/^(Shift|Control|Alt|Meta)/.test(o)?!1:!["Escape","CapsLock","ContextMenu","Fn","FnLock","NumLock","ScrollLock"].includes(o)}const Sd={ArrowLeft:"←",ArrowRight:"→",ArrowUp:"↑",ArrowDown:"↓",Space:"空格",Enter:"回车",Backspace:"退格",Delete:"Del",Insert:"Ins",Home:"Home",End:"End",PageUp:"PgUp",PageDown:"PgDn",Tab:"Tab",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backquote:"`",ShiftLeft:"左 Shift",ShiftRight:"右 Shift",ControlLeft:"左 Ctrl",ControlRight:"右 Ctrl",AltLeft:"左 Alt",AltRight:"右 Alt",MetaLeft:"Win",MetaRight:"Win"};function Gi(o){return o?Sd[o]?Sd[o]:o.startsWith("Key")?o.slice(3):o.startsWith("Digit")?o.slice(5):o.startsWith("Numpad")?`小键盘 ${o.slice(6)}`:o:"未设置"}function dc(o){const t=o&&typeof o=="object"?o:{};let e=null;Array.isArray(t.patterns)&&(e=[...new Set(t.patterns.filter(l=>typeof l=="string"&&l))]);const i=!!t.grow;let n=Number(t.startKinds);Number.isFinite(n)||(n=hc),n=Math.max(Ib,Math.min(Db,Math.round(n)));let s=Number(t.growStep);Number.isFinite(s)||(s=Ss),s=Math.max(vs,Math.min(ys,Math.round(s)));const r={},a=new Set;for(const l of Lr){const c=t.keys&&typeof t.keys=="object"?t.keys[l.id]:null;let h=typeof c=="string"&&Qu(c)?c:uo[l.id];a.has(h)&&(h=uo[l.id]),r[l.id]=h,a.add(h)}return{patterns:e,grow:i,startKinds:n,growStep:s,keys:r}}function Nb(){return dc(Zi(Ju,_r))}function Ub(o){Je(Ju,dc(o))}function Js(o,t){const e=Array.isArray(t)?t:[];if(!e.length)return[];const i=e.slice(0,Math.min(hc,e.length));if(!Array.isArray(o==null?void 0:o.patterns))return i;const n=new Set(o.patterns),s=e.filter(r=>n.has(r.id));return s.length?s:i}const Fb=8,kb=14,Fl=[{id:"single",cells:[[0,0]],weight:8},{id:"domino-h",cells:[[0,0],[0,1]],weight:10},{id:"domino-v",cells:[[0,0],[1,0]],weight:10},{id:"line3-h",cells:[[0,0],[0,1],[0,2]],weight:9},{id:"line3-v",cells:[[0,0],[1,0],[2,0]],weight:9},{id:"corner3",cells:[[0,0],[1,0],[1,1]],weight:8},{id:"t4",cells:[[0,1],[1,0],[1,1],[1,2]],weight:6},{id:"o4",cells:[[0,0],[0,1],[1,0],[1,1]],weight:6},{id:"l4",cells:[[0,0],[0,1],[0,2],[1,0]],weight:6},{id:"j4",cells:[[0,2],[1,0],[1,1],[1,2]],weight:6},{id:"s4",cells:[[0,1],[0,2],[1,0],[1,1]],weight:4},{id:"z4",cells:[[0,0],[0,1],[1,1],[1,2]],weight:4}],Bb=Fl.reduce((o,t)=>o+t.weight,0),wd=o=>({h:Math.max(...o.map(([t])=>t))+1,w:Math.max(...o.map(([,t])=>t))+1}),Ob=o=>{const t=Math.min(...o.map(([i])=>i)),e=Math.min(...o.map(([,i])=>i));return o.map(([i,n])=>[i-t,n-e])};function zb(o){const t=Math.max(...o.map(([e])=>e));return Ob(o.map(([e,i])=>[i,t-e]))}const Ed=o=>o.map(([t,e])=>`${t},${e}`).sort().join("|"),Hb=()=>{let o=Math.random()*Bb;for(const t of Fl)if(o-=t.weight,o<0)return t;return Fl[0]};class Gb{constructor({boardEl:t,wrapEl:e,nextEl:i,scoreEl:n,kindEl:s,onClear:r,onGameOver:a,onPatternsChange:l}={}){this.boardEl=t,this.wrapEl=e,this.nextEl=i,this.scoreEl=n,this.kindEl=s,this.onClear=r,this.onGameOver=a,this.onPatternsChange=l,this.cols=Fb,this.rows=kb,this.grid=[],this.cellEls=[],this.pool=[],this.patterns=[],this.grow=!1,this.startKinds=0,this.growStep=Ss,this.active=null,this.next=null,this.running=!1,this.over=!1,this.score=0,this.clearedTiles=0,this.groupsCleared=0,this.fallAcc=0}start({patterns:t=[],grow:e=!1,startKinds:i=0,growStep:n=Ss}={}){const s=Array.isArray(t)&&t.length?t.slice():[];this.pool=s,this.grow=!!e,this.startKinds=Math.max(1,Math.min(s.length||1,Math.round(Number(i))||s.length||1));const r=Math.round(Number(n));if(this.growStep=Number.isFinite(r)&&r>0?Math.max(vs,Math.min(ys,r)):Ss,this.grow&&s.length>1){const a=s.slice();for(let l=a.length-1;l>0;l--){const c=Math.floor(Math.random()*(l+1));[a[l],a[c]]=[a[c],a[l]]}this.patterns=a.slice(0,this.startKinds)}else this.patterns=s.slice();this.grid=Array.from({length:this.rows},()=>Array(this.cols).fill(null)),this.score=0,this.clearedTiles=0,this.groupsCleared=0,this.fallAcc=0,this.over=!1,this.running=!0,this.active=null,this.next=null,this.buildBoardDom(),this.renderScore(!1),this.renderKindCount(),this.next=this.makePiece(),this.spawnPiece(),this.layout()}stop(){this.running=!1}buildBoardDom(){const t=this.boardEl;if(t){t.innerHTML="",this.cellEls=[];for(let e=0;e<this.rows;e++){const i=[];for(let n=0;n<this.cols;n++){const s=document.createElement("div");s.className="tetris-cell",s.dataset.r=String(e),s.dataset.c=String(n);const r=document.createElement("div");r.className="tetris-tile";const a=document.createElement("span");a.className="tetris-face",r.appendChild(a),s.appendChild(r),t.appendChild(s),i.push({el:s,tile:r,face:a})}this.cellEls.push(i)}}}layout(){if(!this.wrapEl||!this.boardEl)return;const t=this.wrapEl.clientWidth,e=this.wrapEl.clientHeight;if(!t||!e)return;const i=Math.min((t-4)/(this.cols*3),(e-4)/(this.rows*4));if(!(i>0))return;const n=Math.max(12,Math.floor(i*3)),s=Math.max(16,Math.floor(i*4));this.boardEl.style.width=`${n*this.cols}px`,this.boardEl.style.height=`${s*this.rows}px`,this.boardEl.style.gridTemplateColumns=`repeat(${this.cols}, ${n}px)`,this.boardEl.style.gridTemplateRows=`repeat(${this.rows}, ${s}px)`;const r=Math.max(2,Math.round(s*.075));this.boardEl.style.setProperty("--depth",`${r}px`)}makePiece(){const t=Hb(),e=t.cells.length,i=this.patterns.length?this.patterns:[],n=[];let s=i.slice();for(;n.length<e;){s.length||(s=i.slice());const r=Math.floor(Math.random()*s.length);n.push(s.splice(r,1)[0])}return{shape:t.id,cells:t.cells.map(([r,a])=>[r,a]),patterns:n}}spawnPiece(){const t=this.next;this.next=this.makePiece(),this.renderNext();const{w:e}=t?wd(t.cells):{w:1},i=Math.floor((this.cols-e)/2);if(!t||!this.canPlace(t.cells,0,i)){this.over=!0,this.running=!1,this.active=null,this.render(),this.onGameOver&&this.onGameOver({score:this.score,cleared:this.clearedTiles,groups:this.groupsCleared});return}this.active={cells:t.cells.map(([n,s])=>[n,s]),patterns:t.patterns.slice(),row:0,col:i},this.fallAcc=0,this.render()}activeReady(){return this.running&&!this.over&&!!this.active}canPlace(t,e,i){for(const[n,s]of t){const r=e+n,a=i+s;if(r<0||r>=this.rows||a<0||a>=this.cols||this.grid[r][a])return!1}return!0}dropInterval(){const t=Math.floor(this.score/150);return Math.max(220,760-Math.min(9,t)*55)}update(t){if(!this.activeReady())return;this.fallAcc+=t*1e3;const e=this.dropInterval();let i=0;for(;this.fallAcc>=e&&i++<4&&this.active;)if(this.fallAcc-=e,this.canPlace(this.active.cells,this.active.row+1,this.active.col))this.active.row+=1,this.render();else{this.lockPiece();break}}moveLeft(){return this.move(-1)}moveRight(){return this.move(1)}move(t){return!this.activeReady()||!this.canPlace(this.active.cells,this.active.row,this.active.col+t)?!1:(this.active.col+=t,this.render(),!0)}softDrop(){return this.activeReady()?this.canPlace(this.active.cells,this.active.row+1,this.active.col)?(this.active.row+=1,this.fallAcc=0,this.render(),!0):(this.lockPiece(),!0):!1}hardDrop(){if(!this.activeReady())return!1;for(;this.canPlace(this.active.cells,this.active.row+1,this.active.col);)this.active.row+=1;return this.fallAcc=0,this.lockPiece(),!0}rotate(){if(!this.activeReady())return!1;const t=this.active.cells,e=zb(t);if(Ed(e)===Ed(t))return!1;const i=[[0,0],[-1,0],[1,0],[-2,0],[2,0],[0,-1],[0,-2],[-1,-1],[1,-1]];for(const[n,s]of i){const r=this.active.row+s,a=this.active.col+n;if(this.canPlace(e,r,a))return this.active.cells=e,this.active.row=r,this.active.col=a,this.render(),!0}return!1}lockPiece(){if(!this.active)return;const{cells:t,patterns:e,row:i,col:n}=this.active;t.forEach(([s,r],a)=>{this.grid[i+s][n+r]=e[a]}),this.active=null,this.applyGravity(),this.resolveMatches(),this.spawnPiece()}applyGravity(){for(let t=0;t<this.cols;t++){let e=this.rows-1;for(let i=this.rows-1;i>=0;i--){const n=this.grid[i][t];n&&(i!==e&&(this.grid[e][t]=n,this.grid[i][t]=null),e--)}}}findMatches(){const t=new Map,e=i=>{for(const[n,s]of i)t.set(`${n},${s}`,[n,s])};for(let i=0;i<this.rows;i++){let n=0;for(;n<this.cols;){const s=this.grid[i][n];if(!s){n++;continue}let r=n+1;for(;r<this.cols&&this.grid[i][r]&&this.grid[i][r].id===s.id;)r++;if(r-n>=3){const a=[];for(let l=n;l<r;l++)a.push([i,l]);e(a)}n=r}}for(let i=0;i<this.cols;i++){let n=0;for(;n<this.rows;){const s=this.grid[n][i];if(!s){n++;continue}let r=n+1;for(;r<this.rows&&this.grid[r][i]&&this.grid[r][i].id===s.id;)r++;if(r-n>=3){const a=[];for(let l=n;l<r;l++)a.push([l,i]);e(a)}n=r}}return[...t.values()]}resolveMatches(){let t=0,e=0;for(;t<20;){const i=this.findMatches();if(!i.length)break;t++,this.burstCells(i);for(const[s,r]of i)this.grid[s][r]=null;const n=i.length*10*t;this.score+=n,this.clearedTiles+=i.length,this.groupsCleared+=1,e+=i.length,this.onClear&&this.onClear({count:i.length,chain:t,points:n}),this.applyGravity()}e&&(this.renderScore(!0),this.growPatterns())}growPatterns(){if(!this.grow)return[];const t=Math.min(this.pool.length,this.startKinds+Math.floor(this.score/this.growStep));if(t<=this.patterns.length)return[];const e=new Set(this.patterns.map(s=>s.id)),i=this.pool.filter(s=>!e.has(s.id)),n=[];for(;this.patterns.length<t&&i.length;){const s=Math.floor(Math.random()*i.length),r=i.splice(s,1)[0];this.patterns.push(r),n.push(r)}return n.length&&(this.renderKindCount(),this.onPatternsChange&&this.onPatternsChange({added:n,total:this.patterns.length,pool:this.pool.length})),n}renderKindCount(){this.kindEl&&(this.kindEl.textContent=this.grow?`${this.patterns.length}/${this.pool.length}`:String(this.patterns.length),this.kindEl.title=this.grow?`当前 ${this.patterns.length} 种，本局共启用 ${this.pool.length} 种`:`本局共 ${this.patterns.length} 种牌面`)}renderScore(t=!1){if(this.scoreEl&&(this.scoreEl.textContent=String(this.score),t)){const e=this.scoreEl.closest(".tetris-stat")||this.scoreEl;e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}}renderNext(){const t=this.nextEl;if(!t||(t.innerHTML="",!this.next))return;const{cells:e,patterns:i}=this.next,{h:n,w:s}=wd(e);t.style.gridTemplateColumns=`repeat(${s}, var(--pw))`,t.style.gridTemplateRows=`repeat(${n}, var(--ph))`;const r=new Map(e.map(([a,l],c)=>[`${a},${l}`,i[c]]));for(let a=0;a<n;a++)for(let l=0;l<s;l++){const c=document.createElement("div");c.className="tetris-mini";const h=r.get(`${a},${l}`);h&&(c.classList.add("on"),c.style.backgroundImage=`url(${Un(h)})`),t.appendChild(c)}}burstCells(t){var e;for(const[i,n]of t){const s=(e=this.cellEls[i])==null?void 0:e[n];if(!s)continue;const r=document.createElement("span");r.className="tetris-burst",s.el.appendChild(r),setTimeout(()=>r.remove(),360)}}render(){var e;if(!this.boardEl)return;const t=new Map;this.active&&this.active.cells.forEach(([i,n],s)=>{const r=this.active.row+i,a=this.active.col+n;r>=0&&r<this.rows&&a>=0&&a<this.cols&&t.set(r*this.cols+a,this.active.patterns[s])});for(let i=0;i<this.rows;i++)for(let n=0;n<this.cols;n++){const s=(e=this.cellEls[i])==null?void 0:e[n];if(!s)continue;const r=i*this.cols+n,a=this.grid[i][n]||t.get(r)||null,l=t.has(r),c=s.el;a?(c.dataset.pid!==a.id&&(s.face.style.backgroundImage=`url(${Un(a)})`,c.dataset.pid=a.id),c.classList.add("filled")):(c.dataset.pid&&(s.face.style.backgroundImage="",delete c.dataset.pid),c.classList.remove("filled")),c.classList.toggle("active",l)}}}const tf="ddp.game2048.v1",Ir=[2,4,8,16,32,64,128,256,512,1024,2048,4096],un=Ir.length,Dr=20,fo=3,ef={patterns:null,undoCount:fo};function uc(o){const t=o&&typeof o=="object"?o:{};let e=null;if(Array.isArray(t.patterns)){e=[];for(let s=0;s<un;s++){const r=t.patterns[s];e.push(typeof r=="string"&&r?r:null)}}const i=Number(t.undoCount),n=Number.isFinite(i)?Math.max(0,Math.min(Dr,Math.round(i))):fo;return{patterns:e,undoCount:n}}function Vb(){return uc(Zi(tf,ef))}function Wb(o){Je(tf,uc(o))}function Td(o,t){const e=Array.isArray(t)?t:[];if(!e.length)return[];const i=new Map(e.map(n=>[n.id,n]));return Ir.map((n,s)=>{var a;const r=(a=o==null?void 0:o.patterns)==null?void 0:a[s];return r&&i.get(r)||e[s%e.length]})}function qb(o,t=un){const e=Math.round(Math.log2(Math.max(2,Number(o)||2)))-1;return Math.max(0,Math.min(t-1,e))}class $b{constructor({boardEl:t,wrapEl:e,cellsEl:i,tilesEl:n,scoreEl:s,bestEl:r,canInput:a,onMove:l,onWin:c,onGameOver:h,onUpdate:d}={}){this.boardEl=t,this.wrapEl=e,this.scoreEl=s,this.bestEl=r,this.canInput=a||(()=>!0),this.onMove=l,this.onWin=c,this.onGameOver=h,this.onUpdate=d,this.size=4,this.cellsEl=i||t&&t.querySelector(".g2048-cells"),this.tilesEl=n||t&&t.querySelector(".g2048-tiles"),this.patterns=[],this.tiles=[],this.score=0,this.best=0,this.moves=0,this.merges=0,this.maxTile=0,this.running=!1,this.over=!1,this.busy=!1,this.won2048=!1,this.nodeId=1,this.gen=0,this.swipe=null,this.undoLimit=fo,this.undoLeft=this.undoLimit,this.history=[],this.buildBoardDom(),this.bindSwipe()}buildBoardDom(){if(this.boardEl){this.cellsEl||(this.cellsEl=document.createElement("div"),this.cellsEl.className="g2048-cells",this.boardEl.appendChild(this.cellsEl)),this.cellsEl.innerHTML="";for(let t=0;t<this.size*this.size;t++){const e=document.createElement("div");e.className="g2048-cell",this.cellsEl.appendChild(e)}this.tilesEl||(this.tilesEl=document.createElement("div"),this.tilesEl.className="g2048-tiles",this.boardEl.appendChild(this.tilesEl))}}bindSwipe(){if(!this.wrapEl)return;this.wrapEl.addEventListener("pointerdown",e=>{!this.running||this.busy||this.over||!this.canInput()||(this.swipe={x:e.clientX,y:e.clientY,id:e.pointerId})}),this.wrapEl.addEventListener("pointerup",e=>{if(!this.swipe||this.swipe.id!==e.pointerId)return;const i=e.clientX-this.swipe.x,n=e.clientY-this.swipe.y;this.swipe=null;const s=Math.abs(i),r=Math.abs(n);if(Math.max(s,r)<24)return;const a=s>r?i>0?"right":"left":n>0?"down":"up";this.move(a)});const t=()=>{this.swipe=null};this.wrapEl.addEventListener("pointercancel",t),this.wrapEl.addEventListener("pointerleave",t)}start({patterns:t=[],best:e=0,undoCount:i}={}){this.gen++,this.patterns=Array.isArray(t)?t:[],this.best=Math.max(0,Number(e)||0),this.score=0,this.moves=0,this.merges=0,this.maxTile=0,this.over=!1,this.busy=!1,this.running=!0,this.won2048=!1,this.swipe=null;const n=Number(i);this.undoLimit=Number.isFinite(n)?Math.max(0,Math.min(Dr,Math.round(n))):fo,this.undoLeft=this.undoLimit,this.history=[],this.tilesEl&&(this.tilesEl.innerHTML=""),this.tiles=[],this.renderScore(!1),this.renderBest(),this.layout(),this.spawnRandomTile(!0),this.spawnRandomTile(!0),this.notify()}stop(){this.running=!1,this.busy=!1,this.gen++,this.swipe=null}notify(){this.onUpdate&&this.onUpdate()}snapshot(){return{tiles:this.tiles.map(t=>({row:t.row,col:t.col,value:t.value})),score:this.score,moves:this.moves,merges:this.merges,maxTile:this.maxTile,won2048:this.won2048}}canUndo(){return!this.busy&&this.history.length>0&&this.undoLeft>0}undo(){if(!this.canUndo())return!1;const t=this.history.pop();this.undoLeft--,this.gen++,this.over=!1,this.running=!0,this.busy=!1,this.swipe=null,this.won2048=!!t.won2048,this.score=t.score,this.moves=t.moves,this.merges=t.merges,this.maxTile=t.maxTile,this.tilesEl&&(this.tilesEl.innerHTML=""),this.tiles=[];for(const e of t.tiles)this.createTile(e.row,e.col,e.value,!1);return this.boardEl&&this.boardEl.classList.remove("impact","impact-strong"),this.renderScore(!0),this.renderBest(),this.notify(),!0}setBest(t){this.best=Math.max(this.best,Number(t)||0),this.renderBest()}renderBest(){this.bestEl&&(this.bestEl.textContent=String(this.best))}renderScore(t=!1){if(this.scoreEl&&(this.scoreEl.textContent=String(this.score),t)){const e=this.scoreEl.closest(".g2048-stat")||this.scoreEl;e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}}layout(){if(!this.wrapEl||!this.boardEl||!this.cellsEl)return;const t=this.wrapEl.clientWidth,e=this.wrapEl.clientHeight;if(!t||!e)return;const i=Math.min((t-12)/(this.size*3),(e-12)/(this.size*4));if(!(i>0))return;const n=Math.max(20,Math.floor(i*3)),s=Math.max(26,Math.floor(i*4));this.boardEl.style.width=`${n*this.size}px`,this.boardEl.style.height=`${s*this.size}px`,this.cellsEl.style.gridTemplateColumns=`repeat(${this.size}, ${n}px)`,this.cellsEl.style.gridTemplateRows=`repeat(${this.size}, ${s}px)`;const r=Math.max(3,Math.round(s*.075));this.boardEl.style.setProperty("--depth",`${r}px`)}patternForValue(t){if(!this.patterns.length)return null;const e=qb(t,Math.min(un,this.patterns.length));return this.patterns[e]}createTile(t,e,i,n=!0){if(!this.tilesEl)return null;const s=document.createElement("div");s.className="g2048-tile-slot";const r=document.createElement("div");r.className="g2048-tile";const a=document.createElement("div");a.className="g2048-face";const l=this.patternForValue(i);l&&(a.style.backgroundImage=`url(${Xh(l)})`);const c=document.createElement("div");c.className="g2048-value",c.textContent=String(i),r.append(a,c),s.appendChild(r),this.tilesEl.appendChild(s);const h={id:this.nodeId++,row:t,col:e,value:i,el:s,inner:r,face:a,badge:c,_merged:!1,_removed:!1,_grow:!1};return this.placeTile(h,!1),n&&this.playAnim(r,"spawn",200),this.tiles.push(h),h}placeTile(t,e=!0){if(!t||!t.el)return;const i=`translate(${t.col*100}%, ${t.row*100}%)`;e?t.el.style.transform=i:(t.el.style.transition="none",t.el.style.transform=i,t.el.offsetWidth,t.el.style.transition="")}playAnim(t,e,i){if(!t)return;t.classList.remove(e),t.offsetWidth,t.classList.add(e);const n=`_${e}Timer`;clearTimeout(t[n]),t[n]=setTimeout(()=>t.classList.remove(e),i+30)}updateTileValue(t,e){t.value=e,t.badge.textContent=String(e);const i=this.patternForValue(e);t.face.style.backgroundImage=i?`url(${Xh(i)})`:""}emptyCells(){const t=new Set(this.tiles.map(i=>i.row*this.size+i.col)),e=[];for(let i=0;i<this.size*this.size;i++)t.has(i)||e.push({row:Math.floor(i/this.size),col:i%this.size});return e}spawnRandomTile(t=!0){const e=this.emptyCells();if(!e.length)return null;const i=e[Math.floor(Math.random()*e.length)],n=Math.random()<.9?2:4,s=this.createTile(i.row,i.col,n,t);return n>this.maxTile&&(this.maxTile=n),s}move(t){if(!this.running||this.busy||this.over||!this.canInput()||!["left","right","up","down"].includes(t))return!1;const e=this.snapshot(),i=t==="left"||t==="right",n=t==="right"||t==="down";let s=!1,r=0,a=0,l=0;const c=[],h=[];for(const u of this.tiles)u._merged=!1;for(let u=0;u<this.size;u++){const f=this.tiles.filter(m=>i?m.row===u:m.col===u);f.sort((m,p)=>{const y=i?m.col:m.row,x=i?p.col:p.row;return n?x-y:y-x});let g=0,v=null;for(const m of f){const p=n?this.size-1-g:g,y=i?u:p,x=i?p:u;v&&!v._merged&&v.value===m.value?(v.value*=2,v._merged=!0,v._grow=!0,m.row=v.row,m.col=v.col,m._removed=!0,c.push(m),s=!0,r+=v.value,a++,l=Math.max(l,v.value),h.push(v)):((m.row!==y||m.col!==x)&&(s=!0),m.row=y,m.col=x,v=m,g++)}}if(!s)return!1;this.history.push(e),this.history.length>60&&this.history.shift();for(const u of this.tiles)this.placeTile(u,!0);this.moves++,r&&(this.score+=r,this.renderScore(!0)),this.busy=!0;const d=this.gen;return this.onMove&&this.onMove({dir:t,points:r,merges:a,maxMerged:l}),setTimeout(()=>{if(d!==this.gen)return;for(const f of c)f.el.remove();this.tiles=this.tiles.filter(f=>!f._removed);let u=!1;for(const f of h){if(!f._grow)continue;f._grow=!1,this.updateTileValue(f,f.value),this.playAnim(f.inner,"merge",220);const g=f.value>=128;g&&(u=!0),this.spawnImpact(f,g),f.value>this.maxTile&&(this.maxTile=f.value),f.value>=2048&&!this.won2048&&(this.won2048=!0,this.onWin&&this.onWin({value:f.value}))}a>0&&this.shakeBoard(u||l>=128);for(const f of this.tiles)f._merged=!1;this.merges+=a,this.spawnRandomTile(!0),this.busy=!1,this.hasMoves()||(this.over=!0,this.running=!1,this.onGameOver&&this.onGameOver({score:this.score,moves:this.moves,merges:this.merges,maxTile:this.maxTile})),this.notify()},120),!0}spawnImpact(t,e=!1){if(!this.tilesEl||!t)return;const i=document.createElement("div");i.className="g2048-impact",i.style.transform=`translate(${t.col*100}%, ${t.row*100}%)`;const n=document.createElement("span");n.className="g2048-impact-ring"+(e?" heavy":""),i.appendChild(n);const s=e?10:7;for(let r=0;r<s;r++){const a=document.createElement("span");a.className="g2048-spark";const l=Math.PI*2*r/s+Math.random()*.5,c=(e?34:26)+Math.random()*16;a.style.setProperty("--dx",`${(Math.cos(l)*c).toFixed(1)}px`),a.style.setProperty("--dy",`${(Math.sin(l)*c).toFixed(1)}px`),a.style.animationDelay=`${(Math.random()*.04).toFixed(3)}s`,a.style.background=r%3===0?"#fff8dc":r%3===1?"#ffd36b":"#ffb347",i.appendChild(a)}this.tilesEl.appendChild(i),setTimeout(()=>i.remove(),520)}shakeBoard(t=!1){if(!this.boardEl)return;const e=t?"impact-strong":"impact";this.boardEl.classList.remove("impact","impact-strong"),this.boardEl.offsetWidth,this.boardEl.classList.add(e),clearTimeout(this._shakeTimer),this._shakeTimer=setTimeout(()=>this.boardEl.classList.remove(e),t?340:260)}hasMoves(){const t=Array.from({length:this.size},()=>Array(this.size).fill(null));for(const e of this.tiles)t[e.row][e.col]=e.value;for(let e=0;e<this.size;e++)for(let i=0;i<this.size;i++){const n=t[e][i];if(n==null||e+1<this.size&&t[e+1][i]===n||i+1<this.size&&t[e][i+1]===n)return!0}return!1}}const Ei=100,nf=["classic","memory","lian"],sf="ddp.levels.v1",Pn={hint:{key:"hint",name:"提示",icon:"💡",cost:15},undo:{key:"undo",name:"撤销",icon:"↩",cost:10}},ka=2;function Xb(o){let t=1779033703^o.length;for(let e=0;e<o.length;e++)t=Math.imul(t^o.charCodeAt(e),3432918353),t=t<<13|t>>>19;return(t^=t>>>16)>>>0}function Yb(o){let t=Xb(o);return function(){t|=0,t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}const jb=(o,t)=>`ddp-levels-${o}-${t}`;function Kb(){const o=Zi(sf,{}),t={};for(const e of nf){const i=o[e]&&typeof o[e]=="object"?o[e]:{},n={};if(i.best&&typeof i.best=="object")for(const r of Object.keys(i.best)){const a=Number(i.best[r]);Number.isFinite(a)&&a>0&&(n[r]=a)}const s=Math.round(Number(i.unlocked));t[e]={unlocked:Number.isFinite(s)?Math.max(1,Math.min(Ei,s)):1,best:n}}return t}function Zb(o){Je(sf,o)}const Jb=(o,t,e)=>o+(t-o)*e,Ai=(o,t,e)=>Math.round(Jb(o,t,e));function Qb(o){const t=(o-1)/(Ei-1);let e=Ai(6,10,t),i=Ai(4,8,t),n=Math.min(Ai(2,7,t),Math.min(e,i));const s=(l,c,h)=>{let d=0;for(let u=0;u<h;u++)d+=(l-u)*(c-u);return d},r=(l,c,h)=>l>=h&&c>=h&&l-h+1>=1&&c-h+1>=1;if(s(e,i,n)%2!==0){const l=[[0,1,0],[1,0,0],[0,0,1],[0,2,0],[2,0,0],[1,1,0],[0,1,1],[1,0,1]];let c=!1;for(const[d,u,f]of l)if(r(e+d,i+u,n+f)&&s(e+d,i+u,n+f)%2===0){e+=d,i+=u,n+=f,c=!0;break}let h=0;for(;!c&&s(e,i+h,n)%2!==0&&h++<60;);c||(i+=h)}const a=Math.max(2,Math.min(Ai(6,22,t),Math.floor(s(e,i,n)/2)));return{cols:e,rows:i,layers:n,kinds:a}}function tS(o){const t=(o-1)/(Ei-1),e=2+Math.min(4,Math.floor(t*5)),i=Math.max(e+1,Ai(4,9,t)),n=Math.max(e+1,Ai(3,7,t)),s=[];for(let l=0;l<e;l++){const c=i-l;let h=n-l;c*h%2!==0&&(h+=1),s.push({layer:l,cols:c,rows:h})}const r=s.reduce((l,c)=>l+c.cols*c.rows,0),a=Math.max(2,Math.min(Ai(4,18,t),Math.floor(r/2)));return{layers:s,total:r,pairs:r/2,kinds:a}}function eS(o){const t=(o-1)/(Ei-1);let e=Ai(5,10,t),i=Ai(4,9,t);e*i%2!==0&&(i+=1);const n=e*i,s=Math.max(2,Math.min(Ai(4,16,t),Math.floor(n/2)));return{cols:e,rows:i,kinds:s,total:n,pairs:n/2}}const iS=.09,nS=4,sS=14272418;class oS{constructor(t,{onPlace:e,onFail:i}={}){this.view=t,this.scene=t.scene,this.onPlace=e,this.onFail=i,this.patterns=[],this.placed=[],this.falling=null,this.debris=[],this.active=null,this.phase="idle",this.running=!1,this.paused=!1,this.floor=0,this.perfects=0,this.towerX=0,this.towerTop=$e.h,this.atlas=null,this.material=null,this.geoms=new Map,this.badgeGeoms=new Map,this.indicator=null,this.baseMesh=null,this.baseMat=new Ps({color:sS,roughness:.85,metalness:.02}),this.world=null,this.camX=0,this.camY=2.4,this.spawnTimer=0,this.checkT=0,this.time=0,this.expectedTop=$e.h,this.expectedX=0}setAtlas(t){var e;this.material&&this.material!==t.material&&((e=this.material.map)==null||e.dispose(),this.material.dispose());for(const i of this.geoms.values())i.dispose();for(const i of this.badgeGeoms.values())i.dispose();this.geoms.clear(),this.badgeGeoms.clear(),this.atlas=t,this.material=t.material}geometryFor(t){let e=this.geoms.get(t.id);if(!e){const i=this.atlas.cells;e=Mo(ot.W,ot.H,ot.D,iS,nS,{top:i.get(t.id),bottom:i.get("__back"),side:i.get("__side")}),this.geoms.set(t.id,e)}return e}badgeGeometryFor(t){let e=this.badgeGeoms.get(t.id);if(!e){const i=this.atlas.cells.get(t.id);e=new Ds(.3,.4);const n=e.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,i.u0+n.getX(s)*(i.u1-i.u0),i.v0+n.getY(s)*(i.v1-i.v0));n.needsUpdate=!0,this.badgeGeoms.set(t.id,e)}return e}createTileMesh(t){const e=new At(this.geometryFor(t),this.material);e.castShadow=!0,e.receiveShadow=!0;const i=new At(this.badgeGeometryFor(t),this.material);i.position.set(0,0,ot.D/2+.006);const n=new At(this.badgeGeometryFor(t),this.material);return n.position.set(0,0,-1.3333333333333333/2-.006),n.rotation.y=Math.PI,e.add(i,n),e}ensureBase(){if(!this.baseMesh){const t=new tn($e.w,$e.h,$e.d);this.baseMesh=new At(t,this.baseMat),this.baseMesh.castShadow=!0,this.baseMesh.receiveShadow=!0,this.scene.add(this.baseMesh)}this.baseMesh.visible=!0,this.baseMesh.position.set(0,$e.h/2,0)}ensureIndicator(){if(!this.indicator){const t=new tc(.235,.31,36),e=new yn({color:16765803,transparent:!0,opacity:.85,depthWrite:!1,side:ti,toneMapped:!1});this.indicator=new At(t,e),this.indicator.rotation.x=-Math.PI/2,this.indicator.renderOrder=2,this.scene.add(this.indicator)}this.indicator.visible=!0}initWorld(){const t=new Xu({gravity:new b(0,-18,0)});t.broadphase=new Bn(t),t.allowSleep=!0,t.solver.iterations=12,t.defaultContactMaterial.friction=.78,t.defaultContactMaterial.restitution=0;const e=new at({mass:0,shape:new $u});e.quaternion.setFromEuler(-Math.PI/2,0,0),t.addBody(e);const i=new at({mass:0,shape:new Gn(new b($e.w/2,$e.h/2,$e.d/2)),position:new b(0,$e.h/2,0)});t.addBody(i),this.world=t}start({patterns:t=[],atlas:e,best:i=0}={}){this.stop(),this.patterns=Array.isArray(t)?t:[],this.best=Math.max(0,Number(i)||0),e&&this.setAtlas(e),this.initWorld(),this.ensureBase(),this.floor=0,this.perfects=0,this.towerX=0,this.towerTop=$e.h,this.camX=0,this.camY=2.4,this.phase="idle",this.running=!0,this.paused=!1,this.time=0,this.checkT=0,this.spawnTimer=.55,this.lastFail=null,this.layout()}stop(){this.running=!1,this.paused=!1,this.phase="idle";for(const t of this.placed)this.scene.remove(t.mesh);this.placed=[],this.falling&&(this.scene.remove(this.falling.mesh),this.falling=null);for(const t of this.debris)this.scene.remove(t.mesh);this.debris=[],this.active&&(this.scene.remove(this.active.mesh),this.active=null),this.indicator&&(this.indicator.visible=!1),this.baseMesh&&(this.baseMesh.visible=!1),this.world=null}layout(){var t;!this.world||!((t=this.view)!=null&&t.frameTower)||this.view.frameTower({x:this.camX,y:this.camY,spanW:4.2,spanH:5.7})}drop(){if(!this.running||this.paused||this.phase!=="moving"||!this.active)return!1;const t=this.active,e=new at({mass:1,shape:new Gn(new b(ot.W/2,ot.H/2,ot.D/2)),position:new b(t.x,t.y,0),allowSleep:!0,sleepSpeedLimit:.22,sleepTimeLimit:.4});return e.velocity.set(0,-1.4,0),e.linearDamping=.02,e.angularDamping=.35,this.world.addBody(e),t.mesh.position.set(t.x,t.y,0),this.falling={mesh:t.mesh,body:e,pattern:t.pattern,calmT:0,time:0},this.active=null,this.indicator&&(this.indicator.visible=!1),this.expectedTop=this.towerTop,this.expectedX=this.towerX,this.phase="dropping",!0}update(t){if(!this.world||this.paused)return;if(this.time+=t,this.world.step(1/120,t,4),this.running){if(this.phase==="idle")this.spawnTimer-=t,this.spawnTimer<=0&&this.spawnNext();else if(this.phase==="moving"&&this.active)this.stepActive(t);else if(this.phase==="dropping"&&this.falling&&this.stepFalling(t))return}this.syncMeshes();const e=1-Math.exp(-t*3.2);if(this.running){this.camX+=(this.towerX-this.camX)*e;const i=Math.max(1.9,this.towerTop-.95);this.camY+=(i-this.camY)*e}this.layout()}spawnNext(){if(!this.running||!this.patterns.length)return;const t=_u(this.patterns),e=this.createTileMesh(t),i=this.towerTop+Fi.dropGap+ot.H/2,n=this.towerX,s=Math.random()<.5,r=n+(s?-1.3:Fi.range);e.position.set(r,i,0),this.scene.add(e),this.active={mesh:e,pattern:t,x:r,dir:s?1:-1,center:n,y:i},this.ensureIndicator(),this.indicator.position.set(r,this.towerTop+.012,0),this.phase="moving",this.checkT=0}stepActive(t){const e=this.active,i=Math.min(Fi.speedMax,Fi.speedBase+this.floor*Fi.speedPerFloor);e.x+=e.dir*i*t;const n=e.center-Fi.range,s=e.center+Fi.range;e.x>=s?(e.x=s,e.dir=-1):e.x<=n&&(e.x=n,e.dir=1),e.mesh.position.set(e.x,e.y,0),this.indicator&&this.indicator.position.set(e.x,this.towerTop+.012,0)}stepFalling(t){const e=this.falling;if(!e)return!1;e.time+=t;const i=e.body,n=i.position,s=i.quaternion,r=n.y-ot.H/2,a=1-2*(s.x*s.x+s.z*s.z),l=i.sleepState===at.SLEEPING,c=i.velocity.lengthSquared()+i.angularVelocity.lengthSquared()*.25;l||c<.05?e.calmT+=t:e.calmT=0;const h=r<this.expectedTop-.75,d=l||e.calmT>.14,u=e.time>2.6;if(!d&&!h&&!u)return!1;const f=n.x-this.expectedX;return!h&&a>.82&&r>this.expectedTop-.24&&Math.abs(f)<=ot.W/2-.03?(this.accept(e,f),!1):(this.lastFail={reason:"fall",dx:+f.toFixed(3),bottom:+r.toFixed(3),expectedTop:+this.expectedTop.toFixed(3),upDot:+a.toFixed(3),fellOff:h,time:+e.time.toFixed(2),settled:d,placed:this.placed.map(v=>({x:+v.body.position.x.toFixed(2),y:+v.body.position.y.toFixed(2)}))},this.finishFail("fall"),!0)}accept(t,e){const i=t.body;i.velocity.set(0,0,0),i.angularVelocity.set(0,0,0),i.type=at.STATIC,i.mass=0,i.updateMassProperties(),i.quaternion.set(0,0,0,1),i.aabbNeedsUpdate=!0;const n=i.position.y-ot.H/2,s=Math.abs(e)<=Fi.perfectEps;this.placed.push({mesh:t.mesh,body:i,pattern:t.pattern,y0:i.position.y}),this.floor++,s&&this.perfects++,this.towerTop=n+ot.H,this.towerX=i.position.x,this.falling=null,this.phase="idle",this.spawnTimer=Fi.settleGap,this.onPlace&&this.onPlace({floor:this.floor,perfect:s,dx:e,x:this.towerX,pattern:t.pattern});const r=this.findTopple();r&&this.collapse(r)}findTopple(){const t=this.placed.map(d=>d.body.position.x),e=t.length;if(!e)return null;const i=ot.W/2,n=.02,s=d=>{let u=0;for(let f=d;f<e;f++)u+=t[f];return u/(e-d)},r=(d,u,f)=>{const g=s(d);return g>f?{index:d,dir:1,com:+g.toFixed(3),lo:+u.toFixed(3),hi:+f.toFixed(3)}:g<u?{index:d,dir:-1,com:+g.toFixed(3),lo:+u.toFixed(3),hi:+f.toFixed(3)}:null},a=$e.w/2,l=Math.max(t[0]-i,-a)+n,c=Math.min(t[0]+i,a)-n;if(l>=c)return{index:0,dir:t[0]>=0?1:-1,com:+s(0).toFixed(3),lo:+l.toFixed(3),hi:+c.toFixed(3)};const h=r(0,l,c);if(h)return h;for(let d=1;d<e;d++){const u=Math.max(t[d-1]-i,t[d]-i)+n,f=Math.min(t[d-1]+i,t[d]+i)-n;if(u>=f)return{index:d,dir:t[d]>=t[d-1]?1:-1,com:+s(d).toFixed(3),lo:+u.toFixed(3),hi:+f.toFixed(3)};const g=r(d,u,f);if(g)return g}return null}collapse(t){if(!this.running)return;const e=t.dir>=0?1:-1;for(let i=t.index;i<this.placed.length;i++){const n=this.placed[i].body;n.type=at.DYNAMIC,n.mass=1,n.updateMassProperties(),n.wakeUp();const s=Math.max(0,n.position.y-$e.h);n.angularVelocity.set(0,0,-e*(1.6+s*.65)),n.velocity.set(e*(.5+s*.22),0,0)}this.active&&(this.scene.remove(this.active.mesh),this.active=null),this.falling&&(this.debris.push(this.falling),this.falling=null),this.indicator&&(this.indicator.visible=!1),this.running=!1,this.phase="over",this.lastFail={reason:"topple",dir:e,index:t.index,com:t.com,lo:t.lo,hi:t.hi,floor:this.floor},this.onFail&&this.onFail({floor:this.floor,perfects:this.perfects,reason:"topple"})}finishFail(t){this.running&&((this.lastFail==null||this.lastFail.reason!==t)&&(this.lastFail={reason:t,placed:this.placed.map(e=>({x:+e.body.position.x.toFixed(2),y:+e.body.position.y.toFixed(2),y0:+e.y0.toFixed(2),up:+(1-2*(e.body.quaternion.x**2+e.body.quaternion.z**2)).toFixed(3)}))}),this.running=!1,this.phase="over",this.active&&(this.scene.remove(this.active.mesh),this.active=null),this.falling&&(this.debris.push(this.falling),this.falling=null),this.indicator&&(this.indicator.visible=!1),this.onFail&&this.onFail({floor:this.floor,perfects:this.perfects,reason:t}))}syncMeshes(){for(const e of this.placed){const i=e.body;e.mesh.position.set(i.position.x,i.position.y,i.position.z),e.mesh.quaternion.set(i.quaternion.x,i.quaternion.y,i.quaternion.z,i.quaternion.w)}const t=e=>{const i=e.body;e.mesh.position.set(i.position.x,i.position.y,i.position.z),e.mesh.quaternion.set(i.quaternion.x,i.quaternion.y,i.quaternion.z,i.quaternion.w)};this.falling&&t(this.falling);for(let e=this.debris.length-1;e>=0;e--){const i=this.debris[e];t(i),i.body.position.y<-4&&(this.scene.remove(i.mesh),this.debris.splice(e,1))}}}const rS=.09,aS=4,lS=.12,cS=.28,hS=1.06,dS=.2,of=ot.W+.14,rf=ot.D+.14,Ad=ot.H+.06;function Cd(o){return{width:(o.cols+2)*of,depth:(o.rows+2)*rf}}class uS{constructor(t){this.view=t,this.scene=t.scene,this.tiles=[],this.atlas=null,this.material=null,this.geoms=new Map,this.hovered=null,this.selected=null,this.removing=[],this.paused=!1,this.cfg=null,this.grid=[],this.center={x:0,z:0},this.nextId=1,this.pathFx=[],this.hint=null,this.pathMat=new yn({color:16768890,toneMapped:!1,transparent:!0,opacity:1}),this.pathDotMat=new yn({color:16774084,toneMapped:!1,transparent:!0,opacity:1})}setAtlas(t){var e;this.material&&this.material!==t.material&&((e=this.material.map)==null||e.dispose(),this.material.dispose());for(const i of this.geoms.values())i.dispose();this.geoms.clear(),this.atlas=t,this.material=t.material}geometryFor(t){let e=this.geoms.get(t.id);if(!e){const i=this.atlas.cells;e=Mo(ot.W,ot.H,ot.D,rS,aS,{top:i.get(t.id),bottom:i.get("__back"),side:i.get("__side")}),this.geoms.set(t.id,e)}return e}clear(){for(const t of this.tiles)this.scene.remove(t.mesh);for(const t of this.removing)this.scene.remove(t.tile.mesh);for(const t of this.pathFx)this.scene.remove(t.group),t.group.traverse(e=>{e.geometry&&e.geometry.dispose()});this.pathFx=[],this.tiles=[],this.removing=[],this.hovered=null,this.selected=null,this.hint=null,this.cfg=null,this.grid=[]}build(t,e,i,n=Math.random){this.clear(),this.cfg=t;const s=t.cols,r=t.rows;this.center={x:(i.x0+i.x1)/2,z:(i.z0+i.z1)/2};const a=e&&e.length?e:[],l=Math.max(1,Math.min(t.kinds,a.length,t.pairs)),c=[];for(let u=0;u<t.pairs;u++){const f=u<l?a[u]:a[Math.floor(n()*l)];c.push(f,f)}qi(c,n),this.grid=Array.from({length:s+2},()=>Array(r+2).fill(null));let h=0;for(let u=0;u<s;u++)for(let f=0;f<r;f++){const g=c[h++],v=u+1,m=f+1,p=this.spotFor(v,m),y=new At(this.geometryFor(g),this.material);y.castShadow=!0,y.receiveShadow=!0,y.position.set(p.x,ot.H/2,p.z);const x={id:this.nextId++,pattern:g,mesh:y,px:v,py:m,x:p.x,z:p.z,baseY:ot.H/2};y.userData.tile=x,this.scene.add(y),this.tiles.push(x),this.grid[v][m]=x}let d=0;for(;!this.findAnyLink()&&d++<80;)this.shufflePatterns(n)}spotFor(t,e){const i=this.cfg;return{x:this.center.x+(t-(i.cols+1)/2)*of,z:this.center.z+(e-(i.rows+1)/2)*rf}}relayout(t){this.center={x:(t.x0+t.x1)/2,z:(t.z0+t.z1)/2};for(const e of this.tiles){const i=this.spotFor(e.px,e.py);e.x=i.x,e.z=i.z,e.mesh.position.set(i.x,e.baseY,i.z)}}isEmpty(t,e){const i=this.cfg;return t<0||e<0||t>i.cols+1||e>i.rows+1?!1:this.grid[t][e]===null}segmentClear(t,e,i,n){if(t===i){const s=Math.min(e,n),r=Math.max(e,n);for(let a=s+1;a<r;a++)if(!this.isEmpty(t,a))return!1;return!0}if(e===n){const s=Math.min(t,i),r=Math.max(t,i);for(let a=s+1;a<r;a++)if(!this.isEmpty(a,e))return!1;return!0}return!1}straight(t,e){return t.x!==e.x&&t.y!==e.y?!1:this.segmentClear(t.x,t.y,e.x,e.y)}oneTurn(t,e){const i={x:t.x,y:e.y};if(this.isEmpty(i.x,i.y)&&this.segmentClear(t.x,t.y,i.x,i.y)&&this.segmentClear(i.x,i.y,e.x,e.y))return[t,i,e];const n={x:e.x,y:t.y};return this.isEmpty(n.x,n.y)&&this.segmentClear(t.x,t.y,n.x,n.y)&&this.segmentClear(n.x,n.y,e.x,e.y)?[t,n,e]:null}findPath(t,e){if(!t||!e||t===e||t.pattern.id!==e.pattern.id)return null;const i={x:t.px,y:t.py},n={x:e.px,y:e.py};if(this.straight(i,n))return[i,n];const s=this.oneTurn(i,n);if(s)return s;for(const[r,a]of[[1,0],[-1,0],[0,1],[0,-1]]){let l=i.x+r,c=i.y+a;for(;this.isEmpty(l,c);){const h={x:l,y:c};if(this.straight(h,n))return[i,h,n];const d=this.oneTurn(h,n);if(d)return[i,h,...d.slice(1)];l+=r,c+=a}}return null}findAnyLink(){const t=new Map;for(const e of this.tiles){const i=t.get(e.pattern.id)||[];i.push(e),t.set(e.pattern.id,i)}for(const e of t.values())for(let i=0;i<e.length;i++)for(let n=i+1;n<e.length;n++){const s=this.findPath(e[i],e[n]);if(s)return{a:e[i],b:e[n],path:s}}return null}shufflePatterns(t=Math.random){if(this.tiles.length<2)return;const e=qi(this.tiles.map(i=>i.pattern),t);this.tiles.forEach((i,n)=>{i.pattern=e[n],i.mesh.geometry=this.geometryFor(i.pattern)})}shuffleRemaining(){for(let t=0;t<200;t++)if(this.shufflePatterns(),this.findAnyLink())return!0;return!!this.findAnyLink()}pick(t,e){const i=this.view.pick(t,e,this.tiles.map(n=>n.mesh));return i?i.userData.tile:null}setHovered(t){this.hovered=t}setSelected(t){this.selected=t,t&&this.hint&&(this.hint=null)}removePair(t,e){for(const i of[t,e]){const n=this.tiles.indexOf(i);n>=0&&this.tiles.splice(n,1),this.grid[i.px][i.py]=null,this.hovered===i&&(this.hovered=null),this.selected===i&&(this.selected=null),this.hint&&(this.hint.a===i||this.hint.b===i)&&(this.hint=null),this.removing.push({tile:i,t:0,dur:.24,y:i.baseY})}}restorePair(t,e){for(const i of[t,e]){const n=this.removing.findIndex(s=>s.tile===i);n>=0&&this.removing.splice(n,1),i.mesh.scale.set(1,1,1),i.mesh.position.set(i.x,i.baseY,i.z),this.scene.add(i.mesh),this.tiles.includes(i)||this.tiles.push(i),this.grid[i.px][i.py]=i}}showHint(t){this.hint={a:t.a,b:t.b,until:performance.now()+1600}}drawPath(t){const e=t.map(n=>{const s=this.spotFor(n.x,n.y);return new U(s.x,Ad,s.z)}),i=new pn;for(let n=0;n<e.length-1;n++){const s=e[n],r=e[n+1],a=r.x-s.x,l=r.z-s.z,c=Math.hypot(a,l);if(c<1e-4)continue;const h=new tn(c+.08,.04,.09),d=new At(h,this.pathMat);d.position.set((s.x+r.x)/2,Ad,(s.z+r.z)/2),d.rotation.y=-Math.atan2(l,a),i.add(d)}for(const n of e){const s=new At(new Qi(.095,10,8),this.pathDotMat);s.position.copy(n),i.add(s)}this.scene.add(i),this.pathFx.push({group:i,t:0,dur:.42})}update(t,e=performance.now()){const i=Math.min(1,t*16),n=this.hint&&e<this.hint.until;for(const r of this.tiles){let a=0,l=1;this.selected===r?(a=cS,l=hS):this.hovered===r&&(a=lS),n&&(this.hint.a===r||this.hint.b===r)&&(a=Math.max(a,dS)),r.mesh.position.y+=(r.baseY+a-r.mesh.position.y)*i,r.mesh.scale.x+=(l-r.mesh.scale.x)*i,r.mesh.scale.z+=(l-r.mesh.scale.z)*i}this.hint&&e>=this.hint.until&&(this.hint=null);for(let r=this.removing.length-1;r>=0;r--){const a=this.removing[r];a.t+=t;const l=Math.min(1,a.t/a.dur);a.tile.mesh.scale.setScalar(Math.max(.001,1-l)),a.tile.mesh.position.y=a.y+l*.3,l>=1&&(this.scene.remove(a.tile.mesh),this.removing.splice(r,1))}let s=1;for(const r of this.pathFx){r.t+=t;const a=Math.min(1,r.t/r.dur),l=a>.5?Math.max(0,1-(a-.5)/.5):1;s=Math.min(s,l)}this.pathMat.opacity=s,this.pathDotMat.opacity=s;for(let r=this.pathFx.length-1;r>=0;r--){const a=this.pathFx[r];a.t>=a.dur&&(this.scene.remove(a.group),a.group.traverse(l=>{l.geometry&&l.geometry.dispose()}),this.pathFx.splice(r,1))}}}const af="ddp.settings.v2",fS="ddp.settings.v1",xr=[{id:"green",name:"绿呢",emoji:"🟩",desc:"清爽绿呢牌桌，经典赌场氛围",sfxDesc:"清脆明亮",bgm:"竹风小调",swatch:"radial-gradient(circle at 32% 28%, #7bd0ad, #3f9879 55%, #1e5a46)",themeColor:"#2f6d53"},{id:"wood",name:"木纹",emoji:"🪵",desc:"温润木纹桌面，慢节奏古风韵味",sfxDesc:"温润木质",bgm:"木韵古筝",swatch:"repeating-linear-gradient(92deg, rgba(0,0,0,.08) 0 2px, transparent 2px 14px), linear-gradient(135deg, #c18b55, #8a5a33 55%, #5a351d)",themeColor:"#5a351d"},{id:"night",name:"深色夜场",emoji:"🌃",desc:"深蓝夜场，霓虹灯下的静谧牌局",sfxDesc:"低沉空灵",bgm:"夜场霓虹",swatch:"radial-gradient(circle at 30% 25%, #5566a8, #232c52 55%, #0c1022)",themeColor:"#0c1022"}],so=Object.fromEntries(xr.map(o=>[o.id,o])),Qs={theme:"green",bgmEnabled:!1,bgmVolume:.5,sfxVolume:.85,vibrate:!0},Rd=(o,t)=>{const e=Number(o);return Number.isFinite(e)?Math.max(0,Math.min(1,e)):t};function Mr(o){const t=o&&typeof o=="object"?o:{};return{theme:so[t.theme]?t.theme:Qs.theme,bgmEnabled:t.bgmEnabled===void 0?Qs.bgmEnabled:!!t.bgmEnabled,bgmVolume:Rd(t.bgmVolume,Qs.bgmVolume),sfxVolume:Rd(t.sfxVolume,Qs.sfxVolume),vibrate:t.vibrate===void 0?Qs.vibrate:!!t.vibrate}}function pS(){try{const o=localStorage.getItem(af);if(o)return Mr(JSON.parse(o));const t=localStorage.getItem(fS);if(t){const e=Mr(JSON.parse(t));return e.bgmEnabled=!1,lf(e),e}}catch{}return Mr({})}function lf(o){try{localStorage.setItem(af,JSON.stringify(Mr(o)))}catch{}}const cf="ddp.stats.v1",hf=[{id:"match",name:"三消模式",modes:[{key:"easy",label:"简单"},{key:"medium",label:"中等"},{key:"hard",label:"困难"},{key:"custom",label:"自定义"},{key:"endless",label:"无尽模式",endless:!0,scoreOnly:!0}]},{id:"tetris",name:"俄罗斯方块",modes:[{key:"tetris",label:"标准",scoreOnly:!0}]},{id:"game2048",name:"2048",modes:[{key:"game2048",label:"标准",scoreOnly:!0}]},{id:"stack",name:"叠叠高",modes:[{key:"stack",label:"标准",scoreOnly:!0}]},{id:"classic",name:"经典模式",modes:[{key:"classic-easy",label:"简单"},{key:"classic-medium",label:"中等"},{key:"classic-hard",label:"困难"},{key:"classic-level",label:"闯关",optional:!0},{key:"classic-easy-timed",label:"简单 · 倒计时",optional:!0},{key:"classic-medium-timed",label:"中等 · 倒计时",optional:!0},{key:"classic-hard-timed",label:"困难 · 倒计时",optional:!0}]},{id:"memory",name:"翻牌玩法",modes:[{key:"memory-easy",label:"简单"},{key:"memory-medium",label:"中等"},{key:"memory-hard",label:"困难"},{key:"memory-level",label:"闯关",optional:!0},{key:"memory-easy-timed",label:"简单 · 倒计时",optional:!0},{key:"memory-medium-timed",label:"中等 · 倒计时",optional:!0},{key:"memory-hard-timed",label:"困难 · 倒计时",optional:!0}]},{id:"lian",name:"连连看",modes:[{key:"lian-easy",label:"简单"},{key:"lian-medium",label:"中等"},{key:"lian-hard",label:"困难"},{key:"lian-level",label:"闯关",optional:!0}]}],fc=hf.flatMap(o=>o.modes.map(t=>t.key)),pc=()=>({played:0,wins:0,bestTime:null,bestScore:0,matches:0,eliminated:0,coins:0,time:0,tools:0}),mc=o=>Number.isFinite(Number(o))?Math.max(0,Number(o)):0,di=o=>Math.round(mc(o));function mS(o){const t=o&&typeof o=="object"?o:{},e=t.bestTime==null||!Number.isFinite(Number(t.bestTime))||Number(t.bestTime)<=0?null:Number(t.bestTime);return{played:di(t.played),wins:di(t.wins),bestTime:e,bestScore:di(t.bestScore),matches:di(t.matches),eliminated:di(t.eliminated),coins:di(t.coins),time:mc(t.time),tools:di(t.tools)}}function gS(){let o={};try{o=JSON.parse(localStorage.getItem(cf)||"{}")}catch{o={}}const t=o&&typeof o=="object"&&o.modes&&typeof o.modes=="object"?o.modes:{},e={};for(const i of fc)e[i]=mS(t[i]);return{modes:e}}function gc(o){try{localStorage.setItem(cf,JSON.stringify(o))}catch{}}function vS(){const o={modes:{}};for(const t of fc)o.modes[t]=pc();return gc(o),o}function yS(o,t){o.modes[t]||(o.modes[t]=pc()),o.modes[t].played++,gc(o)}function Pd(o,t,{win:e=!1,elapsed:i=0,score:n=0,matches:s=0,eliminated:r=0,coins:a=0,tools:l=0,bestTimeEligible:c=!0}={}){o.modes[t]||(o.modes[t]=pc());const h=o.modes[t];e&&h.wins++,e&&c&&i>0&&(h.bestTime==null||i<h.bestTime)&&(h.bestTime=i),n>h.bestScore&&(h.bestScore=n),h.matches+=di(s),h.eliminated+=di(r),h.coins+=di(a),h.time+=mc(i),h.tools+=di(l),gc(o)}function _S(o){const t={played:0,wins:0,matches:0,eliminated:0,coins:0,time:0,tools:0,bestScore:0};for(const e of fc){const i=o.modes[e];i&&(t.played+=i.played,t.wins+=i.wins,t.matches+=i.matches,t.eliminated+=i.eliminated,t.coins+=i.coins,t.time+=i.time,t.tools+=i.tools,i.bestScore>t.bestScore&&(t.bestScore=i.bestScore))}return t}const xS="ddp-bgm",MS=1,Nr="tracks";function vc(){return new Promise((o,t)=>{if(typeof indexedDB>"u"){t(new Error("当前环境不支持 IndexedDB"));return}const e=indexedDB.open(xS,MS);e.onupgradeneeded=()=>{const i=e.result;i.objectStoreNames.contains(Nr)||i.createObjectStore(Nr,{keyPath:"id"})},e.onsuccess=()=>o(e.result),e.onerror=()=>t(e.error||new Error("打开本地音乐库失败"))})}function yc(o,t,e){return new Promise((i,n)=>{const s=o.transaction(Nr,t),r=s.objectStore(Nr);let a;try{a=e(r)}catch(l){n(l);return}s.oncomplete=()=>i(a),s.onerror=()=>n(s.error||new Error("本地音乐库操作失败")),s.onabort=()=>n(s.error||new Error("本地音乐库操作取消"))})}async function bS(){const o=await vc();try{return(await yc(o,"readonly",e=>{const i=[],n=e.openCursor();return n.onsuccess=()=>{const s=n.result;s&&(i.push(s.value),s.continue())},i})).sort((e,i)=>(e.addedAt||0)-(i.addedAt||0))}finally{o.close()}}async function SS(o){const t=await vc(),e=[];try{const i=Array.from(o||[]);for(let n=0;n<i.length;n++){const s=i[n],r=await s.arrayBuffer(),a={id:`${Date.now()}-${n}-${Math.random().toString(36).slice(2,8)}`,name:s.name||`bgm-${n+1}.mp3`,size:s.size||r.byteLength,type:s.type||"audio/mpeg",addedAt:Date.now()+n,buffer:r};await yc(t,"readwrite",l=>l.put(a)),e.push(a)}return e}finally{t.close()}}async function wS(o){const t=await vc();try{await yc(t,"readwrite",e=>e.delete(o))}finally{t.close()}}const to="ddp.best.v1",Ld=["tetris","game2048","stack","lian"];let ES=1;const TS=o=>{const t=Number(o)||0;return t>=1048576?`${(t/1048576).toFixed(1)} MB`:`${Math.max(1,Math.round(t/1024))} KB`};class AS{constructor(t,e,i){var s;this.view=t,this.audio=e,this.boardArea=i,this.matchBoard=new eb(t);const n=Zi(_d,{skin:cr[0].id}).skin;this.ufoSkin=cr.some(r=>r.id===n)?n:cr[0].id,this.ufoThumbs={},this.matchBoard.dealer=new ub(t,this.audio,this.ufoSkin),this.matchBoard.onTileDrop=()=>{const r=performance.now();r-(this.lastDropSfx||0)<30||(this.lastDropSfx=r,this.audio.play("clack",{gain:.7+Math.random()*.5,skin:this.ufoSkin}))},this.classicBoard=new _b(t),this.memoryBoard=new Ab(t),this.lianBoard=new uS(t),this.pickups=new Pb(t),this.board=this.matchBoard,this.state="menu",this.mode="match",this.locked=!0,this.busy=!1,this.slot=[],this.coins=0,this.free={},this.activeTool=null,this.cfg=null,this.diffKey=null,this.patterns=[],this.region=null,this.total=0,this.elapsed=0,this.timerStarted=!1,this.toolsUsed=0,this.coinsEarned=0,this.score=0,this.matches=0,this.g2048MaxTile=0,this.game2048Settings=Vb(),this.g2048PickerLevel=null,this.g2048SettingsTab="play",this.combo=0,this.comboLeft=0,this.stackPerfect=0,this.stackBest=0,this.comboPop=null,this.timeLeft=0,this.endlessWave=1,this.endlessTarget=0,this.endlessPool=[],this.endlessHidden=.3,this.wavePickupsPending=!1,this.challenge=t_(),this.challengeActive=!1,this.challengeBoost=0,this.selected=null,this.memoryOpen=[],this.memoryBusy=!1,this.setupMode=null,this.inMore=!1,this.tetrisCleared=0,this.tetrisSettings=Nb(),this.tetrisSettingsTab="play",this.capturingKey=null,this.resolveTimer=0,this.toastTimer=0,this.pendingStartToast=!1,this.pointer=null,this.pointerDirty=!1,this.down=null,this.lastHud=0,this.customColor=Vh[0],this.session=0,this.shufflePending=!1,this.desktop=Yi(),this.back=ir(),this.best=Zi(to,{}),this.bestEndless=Number(Zi(Fh,{best:0}).best)||0,this.custom=Wy(),this.prefs=pS(),this.stats=gS(),this.statsSession=null,this.pendingStats=null,this.levelProgress=Kb(),this.levelInfo=null,this.levelHistory=[],this.memoryLastPair=null,this.lianLastPair=null,this.bgmTracks=[],this.settingsTab="faces",this.resetStatsArm=!1,this.resetStatsTimer=0,this.dom={app:k("#app"),canvas:k("#scene"),level:k("#hud-level"),timer:k("#hud-timer"),timerPill:(s=k("#hud-timer"))==null?void 0:s.closest(".pill"),scorePill:k("#hud-score"),score:k("#score-count"),coins:k("#coin-count"),remain:k("#remain-count"),kinds:k("#kind-count"),total:k("#total-count"),progress:k("#progress-fill"),slotbar:k("#slotbar"),slots:Ee("#slotbar .slot"),tools:Ee("#toolbar .tool"),toolbar:k("#toolbar"),banner:k("#banner"),bannerText:k("#banner-text"),infoLine:k("#board-info .info-line"),toast:k("#toast"),menu:k("#menu"),homeScreen:k("#home-screen"),setupScreen:k("#setup-screen"),moreScreen:k("#more-screen"),levelsModal:k("#modal-levels"),levelsTitle:k("#levels-title"),levelsSub:k("#levels-sub"),levelsSummary:k("#levels-summary"),levelsGrid:k("#levels-grid"),ufoBtn:k("#btn-open-ufo"),ufoModal:k("#modal-ufo"),ufoGrid:k("#ufo-grid"),levelBar:k("#level-bar"),setupEmoji:k("#setup-emoji"),setupTitle:k("#setup-title"),setupDesc:k("#setup-desc"),setupExtra:k("#setup-extra"),setupOptions:k("#setup-options"),settings:k("#modal-settings"),statsModal:k("#modal-stats"),statsSummary:k("#stats-summary"),statsGroups:k("#stats-groups"),pause:k("#modal-pause"),result:k("#modal-result"),customModal:k("#modal-custom"),tetrisSettingsModal:k("#modal-tetris-settings"),tetrisSettingsBody:k("#tetris-settings-body"),game2048SettingsModal:k("#modal-game2048-settings"),game2048SettingsBody:k("#game2048-settings-body"),chipGrid:k("#chip-grid"),poolInfo:k("#pool-info"),customLabel:k("#custom-label"),customColors:k("#custom-colors"),backGrid:k("#back-grid")},this.tetris=new Gb({boardEl:k("#tetris-board"),wrapEl:k("#tetris-board-wrap"),nextEl:k("#tetris-next-preview"),scoreEl:k("#tetris-score"),kindEl:k("#tetris-kinds"),onClear:r=>this.onTetrisClear(r),onGameOver:r=>this.tetrisOver(r),onPatternsChange:r=>this.onTetrisPatternsChange(r)}),this.game2048=new $b({boardEl:k("#g2048-board"),wrapEl:k("#g2048-board-wrap"),cellsEl:k("#g2048-cells"),tilesEl:k("#g2048-tiles"),scoreEl:k("#g2048-score"),bestEl:k("#g2048-best"),canInput:()=>this.mode==="game2048"&&this.state==="playing",onMove:r=>this.on2048Move(r),onWin:r=>this.on2048Win(r),onGameOver:r=>this.game2048Over(r),onUpdate:()=>this.syncG2048Undo()}),this.stack=new oS(t,{onPlace:r=>this.onStackPlace(r),onFail:r=>this.onStackOver(r)}),t.safeRectFn=()=>{if(this.state==="menu")return{left:24,top:24,right:window.innerWidth-24,bottom:window.innerHeight-24};const r=this.boardArea.getBoundingClientRect();return{left:r.left,top:r.top,right:r.right,bottom:r.bottom}},this.matchBoard.onSettled=()=>this.onSettled(),this.dom.app.classList.add("in-menu"),this.bindUI(),this.renderColorSwatches(),this.applyPrefs(),this.applyTheme(this.prefs.theme,!1),this.applyVersion(),this.updateSoundBtn(),this.initBgmTracks(),this.updateOrientationHint()}applyVersion(){Ee(".app-version").forEach(t=>t.textContent=`v${zy}`)}applyPrefs(){this.audio.setSfxVolume(this.prefs.sfxVolume),this.audio.setTheme(this.prefs.theme),this.audio.bgm.setEnabled(this.prefs.bgmEnabled),this.audio.bgm.setVolume(this.prefs.bgmVolume)}savePrefs(){lf(this.prefs)}applyTheme(t,e=!0){const i=so[t]?t:"green";e&&(this.prefs.theme=i,this.savePrefs()),this.dom.app.classList.remove("theme-green","theme-wood","theme-night"),this.dom.app.classList.add(`theme-${i}`),this.view.setTheme(i),this.audio.setTheme(i);const n=document.querySelector('meta[name="theme-color"]');n&&(n.content=so[i].themeColor),this.renderThemeCards(),this.updateBgmStatus()}async initBgmTracks(){this.audio.bgm.onChange=()=>{this.updateBgmStatus(),this.syncBgmRows()},this.updateBgmStatus();try{const t=await bS();this.bgmTracks=t.map(e=>this.trackFromRecord(e)),this.audio.bgm.setTracks(this.bgmTracks)}catch{this.bgmTracks=[]}this.renderBgmList(),this.updateBgmStatus()}trackFromRecord(t){var i;const e=new Blob([t.buffer],{type:t.type||"audio/mpeg"});return{id:t.id,name:t.name,size:t.size||((i=t.buffer)==null?void 0:i.byteLength)||0,addedAt:t.addedAt||0,url:URL.createObjectURL(e)}}isTrackPlaying(t){const e=this.audio.bgm;return e.mode==="tracks"&&!!e.currentTrack&&e.currentTrack.id===t.id&&e.enabled}updateBgmStatus(){const t=k("#bgm-now");if(!t)return;const e=this.audio.bgm;let i;if(!e.enabled)i="🔇 背景音乐已关闭";else if(e.tracks.length){const n=e.currentTrack,s=e.index%e.tracks.length;i=`🎵 自定义 BGM：${n?n.name:""}（${s+1}/${e.tracks.length}，列表循环）`}else{const n=so[this.prefs.theme]||xr[0];i=`🎵 当前播放主题内置 BGM：《${n.bgm}》· ${n.name}`}t.textContent=i,this.syncBgmRows()}syncBgmRows(){Ee("#bgm-list .bgm-track").forEach(t=>{const e=this.bgmTracks.find(i=>i.id===t.dataset.id);e&&t.classList.toggle("playing",this.isTrackPlaying(e))})}init(){this.refreshMenu()}statsKey(){const t=this.diffKey||"easy",e=t.match(/^(classic|memory|lian)-level-\d+$/);return e?`${e[1]}-level`:this.challengeActive?`${t}-timed`:t}beginStats(){if(!this.diffKey)return;const t=this.statsKey();this.statsSession={key:t},this.pendingStats=null,yS(this.stats,t),this.isStatsOpen()&&this.renderStats()}finishStats(t){var s;if(!this.statsSession||!this.diffKey)return;const e=this.statsSession,i=this.mode==="classic"||this.mode==="memory"||this.mode==="lian",n={win:!!t,elapsed:this.elapsed,score:this.score,matches:this.matches,eliminated:this.mode==="tetris"?this.tetrisCleared:this.mode==="game2048"||this.mode==="stack"?0:this.matches*(i?2:3),coins:this.coinsEarned,tools:this.toolsUsed,bestTimeEligible:this.diffKey!=="custom"&&this.mode!=="endless"&&this.mode!=="tetris"&&this.mode!=="game2048"&&this.mode!=="stack"};if(!t&&this.mode==="match"&&this.board.tiles.length>0&&this.slot.length>0){this.pendingStats=n;return}if(!t&&this.mode==="game2048"&&((s=this.game2048)!=null&&s.canUndo())){this.pendingStats=n;return}Pd(this.stats,e.key,n),this.statsSession=null,this.pendingStats=null,this.isStatsOpen()&&this.renderStats()}flushPendingStats(){this.pendingStats&&this.statsSession&&(Pd(this.stats,this.statsSession.key,this.pendingStats),this.statsSession=null,this.pendingStats=null)}isStatsOpen(){return!!this.dom.statsModal&&!this.dom.statsModal.classList.contains("hidden")}openStats(){this.audio.ensure(),this.flushPendingStats(),this.resetStatsArm=!1;const t=k("#btn-reset-stats");t&&(t.textContent="清空统计"),this.renderStats(),this.dom.statsModal.classList.remove("hidden")}closeStats(){this.dom.statsModal.classList.add("hidden")}renderStats(){if(!this.dom.statsSummary||!this.dom.statsGroups)return;const t=this.stats,e=_S(t);this.dom.statsSummary.innerHTML=`
      <div class="stat-card"><span>总局数</span><b>${e.played}</b></div>
      <div class="stat-card"><span>通关次数</span><b>${e.wins}</b></div>
      <div class="stat-card"><span>累计消除</span><b>${e.eliminated}</b></div>
      <div class="stat-card"><span>获得金币</span><b>${e.coins}</b></div>
      <div class="stat-card"><span>累计用时</span><b>${me(e.time)}</b></div>
      <div class="stat-card"><span>使用道具</span><b>${e.tools}</b></div>`;let i="";for(const n of hf){const s=n.modes.filter(a=>{var l;return!a.optional||(((l=t.modes[a.key])==null?void 0:l.played)||0)>0});let r="";for(const a of s){const l=t.modes[a.key]||{},c=a.scoreOnly?l.bestScore?`最高分 ${l.bestScore}`:"—":l.bestTime!=null?`最快 ${me(l.bestTime)}`:"—",h=a.scoreOnly?"—":String(l.wins||0);r+=`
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
              <tbody>${r}</tbody>
            </table>
          </div>
        </div>`}this.dom.statsGroups.innerHTML=i}resetStatsConfirm(){const t=k("#btn-reset-stats");if(!this.resetStatsArm){this.resetStatsArm=!0,t&&(t.textContent="再次点击确认清空"),clearTimeout(this.resetStatsTimer),this.resetStatsTimer=setTimeout(()=>{this.resetStatsArm=!1,t&&(t.textContent="清空统计")},2600);return}this.resetStatsArm=!1,clearTimeout(this.resetStatsTimer),t&&(t.textContent="清空统计"),this.stats=vS(),this.statsSession=null,this.pendingStats=null,this.renderStats(),this.toast("统计数据已清空")}start(t){var u,f,g;const e=t.match(/^(classic|memory|lian)-level-(\d+)$/);let i=null,n,s;if(e){const[,v,m]=e,p=Math.max(1,Math.min(Ei,parseInt(m,10)||1));i={mode:v,n:p},n=v;const y=!Yi();if(v==="classic"){const x=Qb(p),_=y?x.rows:x.cols,R=y?x.cols:x.rows;if(s={key:t,diff:"level",name:`经典 · 第 ${p} 关`,short:`第 ${p} 关`,emoji:"🗺️",cols:_,rows:R,layers:x.layers,kinds:x.kinds,total:null,coins:0,free:{}},s.total=(()=>{let T=0;for(let C=0;C<s.layers;C++)T+=(s.cols-C)*(s.rows-C);return T})(),s.total%2!==0)throw new Error(`经典第 ${p} 关总张数为奇数`)}else if(v==="memory"){const x=tS(p),_=x.layers.map(R=>y?{layer:R.layer,cols:R.rows,rows:R.cols}:{...R});s={key:t,diff:"level",name:`翻牌 · 第 ${p} 关`,short:`第 ${p} 关`,emoji:"🗺️",layers:_,total:x.total,pairs:x.total/2,kinds:x.kinds,coins:0,free:{}},s.cols=_[0].cols,s.rows=_[0].rows}else{const x=eS(p);s={key:t,diff:"level",name:`连连看 · 第 ${p} 关`,short:`第 ${p} 关`,emoji:"🗺️",cols:y?x.rows:x.cols,rows:y?x.cols:x.rows,kinds:x.kinds,total:x.total,pairs:x.total/2,coins:0,free:{}}}}else t.startsWith("classic-")?(n="classic",s=Nh(t)):t.startsWith("memory-")?(n="memory",s=kh(t)):t==="tetris"?(n="tetris",s={key:"tetris",name:"俄罗斯方块",emoji:"🧱"}):t==="game2048"?(n="game2048",s={key:"game2048",name:"2048",emoji:"🔢"}):t==="stack"?(n="stack",s={key:"stack",name:"叠叠高",emoji:"🏠"}):t.startsWith("lian-")?(n="lian",s=Bh(t)):t==="endless"?(n="endless",s=Uh()):(n="match",s=t==="custom"?Il(this.custom,Te().length):xa(t));const r=i?Te():qi(Te());if(r.length===0){this.toast("请先在设置中启用至少一种牌面图案");return}if(!s||n==="match"&&!s.kinds)return;this.audio.ensure(),n!=="tetris"&&this.tetris.stop(),n!=="game2048"&&this.game2048.stop(),n!=="stack"&&this.stack.stop(),this.session++,this.shufflePending=!1,this.setupMode=null,this.inMore=!1,this.capturingKey=null,this.cfg=s,this.diffKey=t,this.mode=n,this.levelInfo=i,this.levelHistory=[],this.memoryLastPair=null,this.lianLastPair=null;const a=i?Yb(jb(i.mode,i.n)):Math.random;this.clearSlotDom(),this.slot=[],this.cancelTool(),clearTimeout(this.resolveTimer),this.coins=s.coins??0,this.free={...s.free||{}},this.toolsUsed=0,this.coinsEarned=0,this.elapsed=0,this.timerStarted=!1,this.lastHud=0,this.score=0,this.matches=0,this.tetrisCleared=0,this.g2048MaxTile=0,this.stackPerfect=0,this.combo=0,this.comboLeft=0,this.hideCombo(),this.challengeActive=(n==="classic"||n==="memory")&&!!((u=this.challenge[n])!=null&&u.enabled),this.challengeBoost=0,this.timeLeft=n==="endless"?s.timeLimit:this.challengeActive?this.challenge[n].seconds:0,this.flushPendingStats(),this.beginStats(),this.endlessWave=1,this.endlessTarget=0,this.selected=null,this.memoryOpen=[],this.memoryBusy=!1,this.pendingStartToast=!1,this.wavePickupsPending=!1,this.endlessPool=[],this.pickups.clear(),this.matchBoard.clear(),this.classicBoard.clear(),this.memoryBoard.clear(),this.lianBoard.clear(),this.back=ir(),this.startAspect=window.innerWidth/window.innerHeight,this.desktop=Yi(),this.dom.menu.classList.add("hidden"),this.dom.pause.classList.add("hidden"),this.dom.result.classList.add("hidden"),this.dom.customModal.classList.add("hidden"),this.dom.tetrisSettingsModal.classList.add("hidden"),this.dom.game2048SettingsModal.classList.add("hidden"),this.dom.settings.classList.add("hidden"),this.dom.statsModal.classList.add("hidden"),this.dom.app.classList.remove("in-menu"),this.dom.app.classList.toggle("mode-classic",n==="classic"),this.dom.app.classList.toggle("mode-memory",n==="memory"),this.dom.app.classList.toggle("mode-endless",n==="endless"),this.dom.app.classList.toggle("mode-tetris",n==="tetris"),this.dom.app.classList.toggle("mode-game2048",n==="game2048"),this.dom.app.classList.toggle("mode-stack",n==="stack"),this.dom.app.classList.toggle("mode-lian",n==="lian"),this.dom.app.classList.toggle("level-mode",!!i),this.dom.levelBar&&this.dom.levelBar.classList.toggle("hidden",!["classic","memory","lian"].includes(n));const l=k("#lian-bar");if(l&&l.classList.toggle("hidden",n==="lian"),this.view.setTowerLook(n==="stack"),this.state="playing",n==="tetris"){this.board=this.matchBoard,this.patterns=Js(this.tetrisSettings,Te()),this.total=0,this.busy=!1,this.locked=!1;const v=!!this.tetrisSettings.grow,m=Math.max(1,Math.min(this.patterns.length,this.tetrisSettings.startKinds||1));this.tetris.start({patterns:this.patterns,grow:v,startKinds:m,growStep:this.tetrisSettings.growStep}),this.updateTetrisKeyHints(),requestAnimationFrame(()=>{this.mode==="tetris"&&this.tetris&&this.tetris.layout()});return}if(n==="game2048"){this.board=this.matchBoard,this.patterns=Td(this.game2048Settings,Te()),this.total=0,this.busy=!1,this.locked=!1,this.game2048.start({patterns:this.patterns,best:((f=this.stats.modes.game2048)==null?void 0:f.bestScore)||0,undoCount:this.game2048Settings.undoCount}),requestAnimationFrame(()=>{this.mode==="game2048"&&this.game2048&&this.game2048.layout()});return}if(n==="stack"){this.board=this.matchBoard,this.patterns=r.slice(0,Dl),this.total=0,this.busy=!1,this.locked=!1,this.stackBest=((g=this.stats.modes.stack)==null?void 0:g.bestScore)||0,this.stack.start({patterns:this.patterns,atlas:cs(this.patterns,this.back),best:this.stackBest}),this.updateStackHud(),requestAnimationFrame(()=>{this.mode==="stack"&&this.stack&&this.stack.layout()});return}if(n==="classic"){this.board=this.classicBoard,this.classicBoard.paused=!1;const v=Math.floor(s.total/2),m=Math.max(1,Math.min(s.kinds,v,r.length)),p=r.slice(0,m);this.patterns=p,this.total=s.total,this.classicBoard.setAtlas(cs(p,this.back)),this.region=this.view.computeLayoutRegion(s.cols*ot.W,s.rows*ot.D,s.layers*ot.H),this.classicBoard.build(s,p,this.region,a),this.busy=!1,this.locked=!1,this.dom.level.textContent=s.name,this.updateHud(),this.updateInfo(),this.updateTools(),this.updateTimerText(),this.toast("点击没被压住的牌放入候选区，两张相同即消除");return}if(n==="memory"){this.board=this.memoryBoard,this.memoryBoard.paused=!1;const v=s.total,m=s.pairs,p=Math.max(1,Math.min(m,r.length)),y=r.slice(0,p);this.patterns=y,this.total=v,this.memoryBoard.setAtlas(cs(y,this.back));const x=Md(s);this.region=this.view.computeLayoutRegion(x.width,x.depth,s.layers.length*ot.H),this.memoryBoard.build(s,y,this.region,a),this.busy=!1,this.locked=!1,this.dom.level.textContent=s.name,this.updateHud(),this.updateInfo(),this.updateTools(),this.updateTimerText(),this.toast("翻开两张相同的牌即可消除，被上层压住的牌不能翻");return}if(n==="lian"){this.board=this.lianBoard,this.lianBoard.paused=!1;const v=Math.max(1,Math.min(s.kinds,s.pairs,r.length)),m=r.slice(0,v);this.patterns=m,this.total=s.total,this.lianBoard.setAtlas(cs(m,this.back));const p=Cd(s);this.region=this.view.computeLayoutRegion(p.width,p.depth,ot.H*1.6),this.lianBoard.build(s,m,this.region,a),this.busy=!1,this.locked=!1,this.dom.level.textContent=s.name,this.updateHud(),this.updateInfo(),this.updateTools(),this.updateTimerText(),this.toast("点两张相同图案的牌，最多两个转折连线即可消除",2e3);return}if(this.board=this.matchBoard,this.matchBoard.paused=!1,n==="endless"){this.endlessPool=r.slice(0,Dl),this.matchBoard.setAtlas(cs(this.endlessPool,this.back)),this.endlessWave=1,this.endlessTarget=this.endlessWaveSize(1);const v=this.prepareEndlessWave();this.region=this.endlessRegion(),this.matchBoard.setRegion(this.region);const m=this.buildEndlessWave(this.endlessTarget,v);this.total=m.length,this.busy=!0,this.locked=!0,this.pendingStartToast=!0,this.wavePickupsPending=!0,this.dom.level.textContent="无尽 · 第1波",this.updateHud(),this.updateInfo(),this.updateTools(),this.updateTimerText(),this.matchBoard.spawnBatches(m,this.region);return}const c=Math.min(s.kinds,r.length),h=r.slice(0,c);this.patterns=h,this.matchBoard.setAtlas(cs(h,this.back)),this.total=c*s.perKind,this.region=this.view.computeRegion(this.total*ot.W*ot.D/s.density,s.stackH),this.matchBoard.setRegion(this.region);const d=[];for(const v of h)for(let m=0;m<s.perKind;m++)d.push({pattern:v,faceDown:Math.random()<s.hidden});qi(d),this.busy=!0,this.locked=!0,this.pendingStartToast=!0,this.dom.level.textContent=t==="custom"?s.name:`三消 · ${s.name}`,this.updateHud(),this.updateInfo(),this.updateTools(),this.updateTimerText(),this.matchBoard.spawnBatches(d,this.region),t==="custom"&&c<(s.requestedKinds??c)?this.toast(`可用图案只有 ${c} 种，已按 ${c} 种调整`):c<s.kinds&&this.toast(`可用图案只有 ${c} 种，本局使用 ${c} 种`)}endlessWaveSize(t){const e=this.cfg,i=Math.max(0,t-1),n=e.wave+i*(e.waveGrowth??0)+i*i*(e.waveAccel??0),s=e.waveMax??e.wave;return Math.min(s,Math.round(n/3)*3)}endlessStackH(){const t=this.cfg,e=t.waveMax??t.wave,i=t.stackHMax??t.stackH;if(e<=t.wave)return t.stackH;const n=Math.min(1,Math.max(0,(this.endlessTarget-t.wave)/(e-t.wave)));return t.stackH+(i-t.stackH)*n}endlessAreaScale(t){const e=this.cfg,i=e.waveAreaBoost??.06,n=e.waveAreaBoostMax??.6;return 1+Math.min(n,Math.max(0,t-1)*i)}endlessRegion(){const t=this.cfg,i=(this.endlessTarget+Ih+2)*ot.W*ot.D/t.density*this.endlessAreaScale(this.endlessWave);return this.view.computeRegion(i,this.endlessStackH())}endlessWaveHidden(t){const e=this.cfg,i=e.hidden??.3,n=Math.min(.18,Math.max(0,t-1)*.015),s=e.hiddenMin??.15,r=e.hiddenMax??.55;return Math.max(s,Math.min(r,i+n+Pe(-.08,.08)))}endlessWaveKinds(t){const e=this.cfg,i=this.endlessPool.length?this.endlessPool:Te();if(!i.length)return 0;const n=e.kinds??12,s=Math.min(4,Math.floor(Math.max(0,t-1)/2)),r=Math.floor(Pe(-3,4)),a=e.kindsMin??5,l=e.kindsMax??18,c=Math.max(a,Math.min(l,n+s+r));return Math.min(c,i.length)}prepareEndlessWave(){this.endlessHidden=this.endlessWaveHidden(this.endlessWave);const t=this.endlessPool.length?this.endlessPool:Te(),e=this.endlessWaveKinds(this.endlessWave),i=qi([...t]).slice(0,e);return this.patterns=i,i}buildEndlessWave(t=this.cfg.wave,e=this.patterns){const i=this.endlessHidden??this.cfg.hidden,n=[],s=new Map;for(const a of this.slot)s.set(a.pattern,(s.get(a.pattern)||0)+1);for(const[a,l]of s)for(let c=l;c<3;c++)n.push({pattern:a,faceDown:Math.random()<i});const r=e&&e.length?e:this.patterns.length?this.patterns:Te();for(;n.length+3<=t;){const a=_u(r);for(let l=0;l<3;l++)n.push({pattern:a,faceDown:Math.random()<i})}return qi(n),n}refillWave(){this.endlessWave++,this.endlessTarget=this.endlessWaveSize(this.endlessWave);const t=this.prepareEndlessWave(),e=this.buildEndlessWave(this.endlessTarget,t);this.total=e.length,this.busy=!0,this.locked=!0,this.pendingStartToast=!1,this.cancelTool(),this.matchBoard.setHovered(null),this.pickups.clear(),this.region=this.endlessRegion(),this.matchBoard.setRegion(this.region),this.matchBoard.spawnBatches(e,this.region),this.wavePickupsPending=!0,this.dom.level.textContent=`无尽 · 第${this.endlessWave}波`,this.updateInfo(),this.toast(`第 ${this.endlessWave} 波来了 · ${e.length} 张 · 盖牌 ${Math.round((this.endlessHidden??.3)*100)}%`)}onSettled(){!this.busy||this.shufflePending||(this.busy=!1,this.locked=!1,this.updateInfo(),this.state==="playing"&&this.mode==="endless"&&this.wavePickupsPending&&(this.wavePickupsPending=!1,this.pickups.spawn(this.region,this.matchBoard.tiles,this.endlessWave)),this.state==="playing"&&this.pendingStartToast&&(this.pendingStartToast=!1,this.toast("全部落定，点击牌面开始")))}pause(){this.state==="playing"&&(this.state="paused",this.board.paused=!0,this.stack&&(this.stack.paused=!0),this.cancelTool(),this.dom.pause.classList.remove("hidden"))}resume(){this.state==="paused"&&(this.state="playing",this.board.paused=!1,this.stack&&(this.stack.paused=!1),this.dom.pause.classList.add("hidden"))}restart(){this.start(this.diffKey||"easy")}tetrisInput(t){if(this.mode!=="tetris"||this.state!=="playing")return;const i={left:"moveLeft",right:"moveRight",down:"softDrop",up:"hardDrop",rotate:"rotate"}[t];if(!i)return;this.tetris[i]()!==!1&&this.vibrate(6)}onTetrisClear(t){this.audio.play("match"),this.vibrate(22),t.chain>1&&this.toast(`连消 ×${t.chain}！+${t.points} 分`,900)}tetrisOver(t){this.mode!=="tetris"||this.state!=="playing"||(this.state="over",this.locked=!0,this.cancelTool(),this.score=t.score,this.matches=t.groups,this.tetrisCleared=t.cleared,this.audio.play("fail"),this.vibrate([50,40,80]),this.finishStats(!1),this.showResult(!1,`方块堆到顶了！本局得分 ${this.score}`,"🧱 游戏结束"))}game2048Input(t){this.mode!=="game2048"||this.state!=="playing"||this.game2048.move(t)}on2048Move(t){t&&(t.points>0?(this.audio.play("impact"),t.maxMerged>=256&&this.audio.play("coin"),this.vibrate(t.merges>1?[12,22,12]:14)):this.vibrate(3))}on2048Win(){this.audio.play("coin"),this.vibrate(30),this.toast("🎉 合成 2048！可以继续挑战更高分",1800)}game2048Over(t){var i;if(this.mode!=="game2048"||this.state!=="playing")return;this.state="over",this.locked=!0,this.cancelTool(),this.score=t.score,this.matches=t.merges||0,this.g2048MaxTile=t.maxTile||0,this.audio.play("fail"),this.vibrate([50,40,80]),this.finishStats(!1);const e=Math.max(((i=this.stats.modes.game2048)==null?void 0:i.bestScore)||0,this.score);this.game2048.setBest(e),this.showResult(!1,`棋盘已满，无法继续合成了！本局得分 ${this.score}`,"😢 无法合成")}game2048Undo(){this.mode!=="game2048"||!this.game2048||this.state!=="playing"&&this.state!=="over"||this.game2048.undo()&&(this.state==="over"&&(this.pendingStats=null,this.state="playing",this.locked=!1,this.dom.result.classList.add("hidden")),this.audio.play("tool"),this.vibrate(10),this.syncG2048Undo())}syncG2048Undo(){const t=this.game2048;if(!t)return;const e=k("#g2048-undo");e&&(e.classList.toggle("hidden",!(t.undoLimit>0)),e.disabled=!t.canUndo(),e.innerHTML=`↩ 撤销 <b>${t.undoLeft}</b>`,e.title=`撤销上一步（剩余 ${t.undoLeft} 次，Z）`);const i=k("#btn-g2048-undo");if(i){const n=this.mode==="game2048"&&this.state==="over"&&t.undoLimit>0&&t.undoLeft>0&&t.history.length>0;i.classList.toggle("hidden",!n),i.disabled=!t.canUndo(),i.textContent=`↩ 撤销上一步（剩 ${t.undoLeft} 次）`}}renderG2048Setup(t){var i;const e=((i=this.stats.modes.game2048)==null?void 0:i.bestScore)||0;t.className="setup-options",t.innerHTML=`
      <div class="setup-panel g2048-setup">
        <ul class="setup-rules">
          <li>🎮 滑动屏幕或按 <b>← ↑ ↓ → / WASD</b>，所有牌一起移动；相同数值的两张牌相撞后合成为翻倍的新牌</li>
          <li>↩️ 走错一步可以撤销，回到上一步移动前的棋盘；每局可撤销次数在「⚙ 游戏设置 → 游戏玩法」里调整（默认 ${fo} 次）</li>
          <li>✨ 每次有效移动后会随机出现一张新牌（2 或 4）；棋盘填满且相邻没有相同数值时游戏结束</li>
          <li>🏆 合成到 <b>2048</b> 会提示达成，可继续挑战更高分；历史最高分：<b>${e>0?e:"尚无"}</b></li>
        </ul>
        <div id="g2048-setup-summary" class="g2048-setup-summary"></div>
        <div class="g2048-setup-actions">
          <button id="btn-g2048-settings" class="btn" type="button">⚙ 游戏设置</button>
          <button class="btn primary setup-start" data-start-g2048 type="button">▶ 开始游戏</button>
        </div>
      </div>`,k("#btn-g2048-settings",t).onclick=()=>this.openG2048Settings(),t.querySelector("[data-start-g2048]").onclick=()=>this.start("game2048"),this.syncG2048Setup()}syncG2048Setup(){const t=k("#g2048-setup-summary");if(!t)return;const e=Te(),i=e.length<un?`当前启用 ${e.length} 种牌面，不足 ${un} 个等级时会循环使用`:`当前启用 ${e.length} 种牌面`,n=this.game2048Settings.undoCount;t.textContent=`当前设置：每局可撤销 ${n>0?`${n} 次`:"0 次（已关闭）"} · ${un} 个等级（2 ~ 4096）各自对应牌面图案 · ${i}`}openG2048Settings(){this.g2048PickerLevel=null,this.g2048SettingsTab="play",this.renderG2048SettingsModal(),this.dom.game2048SettingsModal.classList.remove("hidden");const t=this.dom.game2048SettingsModal.querySelector(".panel");t&&(t.scrollTop=0),this.syncG2048Setup()}closeG2048Settings(t=!1){this.g2048PickerLevel=null,this.dom.game2048SettingsModal.classList.add("hidden"),this.syncG2048Setup(),t&&(this.audio.play("pick"),this.toast("2048 设置已保存",1400))}commitG2048Settings(t){this.game2048Settings=uc({...this.game2048Settings,...t}),Wb(this.game2048Settings),this.syncG2048Setup()}switchG2048SettingsTab(t){if(t!=="play"&&t!=="levels")return;this.g2048SettingsTab=t;const e=this.dom.game2048SettingsBody;if(!e)return;Ee(".g2048-tabs .settings-tab",e).forEach(n=>n.classList.toggle("on",n.dataset.gtab===t)),Ee("[data-gpane]",e).forEach(n=>n.classList.toggle("hidden",n.dataset.gpane!==t));const i=this.dom.game2048SettingsModal.querySelector(".panel");i&&(i.scrollTop=0)}g2048CurrentPatterns(){return Td(this.game2048Settings,Te())}renderG2048SettingsModal(){const t=this.dom.game2048SettingsBody;if(!t)return;const e=Te(),i=this.g2048CurrentPatterns(),n=this.g2048PickerLevel,s=n!=null&&n>=0&&n<un,r=this.game2048Settings.undoCount;if(s){const a=Ir[n],l=i[n];t.innerHTML=`
        <div class="g2048-picker-head">
          <button id="btn-g2048-picker-back" class="btn small" type="button">← 返回等级列表</button>
          <span>为 <b>${a}</b> 选择牌面图案</span>
        </div>
        <div id="g2048-picker-grid" class="chip-grid g2048-picker-grid"></div>
        <p class="g2048-settings-tip">点击任意牌面即可设置为「${a}」的图案，并自动返回等级列表；当前图案带金色描边。</p>
        <div class="tetris-modal-foot">
          <button id="btn-g2048-reset" class="btn" type="button">恢复默认图案</button>
          <button id="btn-g2048-save" class="btn primary" type="button">保存设置</button>
        </div>`;const c=k("#g2048-picker-grid",t);e.length||(c.innerHTML='<p class="tetris-pool-empty">当前没有启用的牌面，请先在「⚙ 设置 → 牌面」中启用至少一种。</p>');for(const h of e){const d=document.createElement("button");d.type="button",d.className="chip"+(l&&h.id===l.id?" picked":""),d.dataset.pid=h.id,d.title=h.label,d.style.backgroundImage=`url(${Un(h)})`,d.onclick=()=>{const u=this.g2048CurrentPatterns().map(f=>f.id);u[n]=h.id,this.commitG2048Settings({patterns:u}),this.g2048PickerLevel=null,this.renderG2048SettingsModal()},c.appendChild(d)}k("#btn-g2048-picker-back",t).onclick=()=>{this.g2048PickerLevel=null,this.renderG2048SettingsModal()}}else{const a=this.g2048SettingsTab==="levels"?"levels":"play";t.innerHTML=`
        <div class="settings-tabs tetris-tabs g2048-tabs">
          <button class="settings-tab${a==="play"?" on":""}" data-gtab="play" type="button">🎮 游戏玩法</button>
          <button class="settings-tab${a==="levels"?" on":""}" data-gtab="levels" type="button">🀄 等级图案</button>
        </div>

        <div class="tetris-tab-pane${a==="play"?"":" hidden"}" data-gpane="play">
          <section class="tetris-opt">
            <div class="tetris-opt-head">
              <h3>↩️ 撤销上一步</h3>
              <span id="g2048-undo-note" class="tetris-opt-note">每局可撤销 ${r} 次</span>
            </div>
            <div class="tetris-grow-grid">
              <label class="tetris-grow-field">
                <span>每局撤销次数</span>
                <input id="g2048-undo-count" type="number" min="0" max="${Dr}" step="1" inputmode="numeric" value="${r}" />
                <em>次</em>
              </label>
            </div>
            <p class="tetris-opt-tip">设为 0 即关闭撤销。游戏中点右上角「↩ 撤销」或按 <b>Z</b>（Ctrl+Z 也可以）可回到上一步移动前的棋盘与分数，上一步随机出现的新牌也会一并去掉；每撤销一次消耗 1 次机会，不会返还。没有撤销次数时游戏结束即结算。</p>
          </section>
        </div>

        <div class="tetris-tab-pane${a==="levels"?"":" hidden"}" data-gpane="levels">
          <p class="g2048-settings-tip">点击任意等级卡片可以更换该等级对应的牌面图案；相同等级（数值）的牌才会相合并，建议不同等级使用不同图案。${e.length<un?` 当前只启用了 ${e.length} 种牌面，未单独设置的等级会循环使用。`:""}</p>
          <div id="g2048-level-grid" class="g2048-level-grid"></div>
        </div>

        <div class="tetris-modal-foot">
          <button id="btn-g2048-reset" class="btn" type="button">恢复默认设置</button>
          <button id="btn-g2048-save" class="btn primary" type="button">保存设置</button>
        </div>`,Ee(".g2048-tabs .settings-tab",t).forEach(h=>{h.onclick=()=>this.switchG2048SettingsTab(h.dataset.gtab)});const l=k("#g2048-undo-count",t);l.onchange=()=>{const h=Number(l.value),d=Number.isFinite(h)&&l.value!==""?Math.max(0,Math.min(Dr,Math.round(h))):this.game2048Settings.undoCount;this.commitG2048Settings({undoCount:d}),l.value=String(this.game2048Settings.undoCount);const u=k("#g2048-undo-note",t);u&&(u.textContent=`每局可撤销 ${this.game2048Settings.undoCount} 次`)};const c=k("#g2048-level-grid",t);Ir.forEach((h,d)=>{const u=i[d],f=document.createElement("button");f.type="button",f.className="g2048-level-card",f.dataset.level=String(d),f.innerHTML=`
          <span class="g2048-level-value">${h}</span>
          <span class="g2048-level-chip" style="background-image:url(${u?Un(u):""})"></span>
          <span class="g2048-level-edit">更换 ›</span>`,f.onclick=()=>{this.g2048PickerLevel=d,this.renderG2048SettingsModal()},c.appendChild(f)})}k("#btn-g2048-reset",t).onclick=()=>{this.g2048PickerLevel=null,this.commitG2048Settings(s?{patterns:null}:{patterns:null,undoCount:ef.undoCount}),this.renderG2048SettingsModal(),this.toast(s?"已恢复 2048 默认图案":"已恢复 2048 默认设置",1400)},k("#btn-g2048-save",t).onclick=()=>this.closeG2048Settings(!0)}syncG2048SettingsIfOpen(){this.dom.game2048SettingsModal&&!this.dom.game2048SettingsModal.classList.contains("hidden")&&this.renderG2048SettingsModal()}renderStackSetup(t){var i;const e=((i=this.stats.modes.stack)==null?void 0:i.bestScore)||0;t.className="setup-options",t.innerHTML=`
      <div class="setup-panel">
        <ul class="setup-rules">
          <li>🏠 牌会在塔顶上方<b>左右来回移动</b>，点击屏幕（或按 <b>空格 / ↓ / 回车</b>）让它落下</li>
          <li>🧱 稳稳定在上一层上就多一层楼；偏移太多会从边缘滑下去，房子就塌了</li>
          <li>✨ 与下一层对齐得越准越稳，几乎完全对齐会提示「完美对齐」；楼越高，牌移动得越快</li>
          <li>🏆 比较搭建层数 · 历史最高：<b>${e>0?`${e} 层`:"尚无"}</b></li>
        </ul>
        <button class="btn primary setup-start" data-start-stack type="button">▶ 开始搭房子</button>
      </div>`,t.querySelector("[data-start-stack]").onclick=()=>this.start("stack")}updateStackHud(){const t=k("#stack-score"),e=k("#stack-best");t&&(t.textContent=String(this.score||0)),e&&(e.textContent=String(Math.max(this.stackBest||0,this.score||0)))}stackDrop(){this.mode!=="stack"||this.state!=="playing"||this.stack.drop()&&this.vibrate(10)}onStackPlace(t){this.mode!=="stack"||this.state!=="playing"||(this.score=t.floor,this.matches=t.floor,t.perfect&&this.stackPerfect++,this.audio.play(t.perfect?"coin":"impact"),this.vibrate(t.perfect?[12,22,12]:16),t.perfect&&this.showStackPerfect(),this.updateStackHud())}showStackPerfect(){const t=this.stack.placed,e=t[t.length-1];if(!e)return;const i=this.view.screenPositionOf(e.mesh),n=zt("div","stack-perfect-pop","✨ 完美对齐");n.style.left=`${i.x}px`,n.style.top=`${i.y-58}px`,this.dom.app.appendChild(n),setTimeout(()=>n.remove(),950)}onStackOver(t){if(this.mode!=="stack"||this.state!=="playing")return;this.state="over",this.locked=!0,this.cancelTool(),this.score=t.floor||0,this.matches=t.floor||0,this.stackPerfect=t.perfects||0;const e=t.reason==="topple";this.audio.play("fail"),e?(this.vibrate([60,50,90]),this.dom.canvas.classList.remove("stack-shake"),this.dom.canvas.offsetWidth,this.dom.canvas.classList.add("stack-shake"),clearTimeout(this.stackShakeTimer),this.stackShakeTimer=setTimeout(()=>this.dom.canvas.classList.remove("stack-shake"),520)):this.vibrate([50,40,80]),this.finishStats(!1),this.updateStackHud();const i=e?`重心歪了，房子倒啦！共搭了 ${this.score} 层`:`这张牌没稳住，从边缘滑下去了！共搭了 ${this.score} 层`,n=this.session;clearTimeout(this.stackResultTimer),this.stackResultTimer=setTimeout(()=>{n!==this.session||this.mode!=="stack"||this.showResult(!1,i,"🏠 房子塌了")},e?1100:650)}onResizeSettled(){const t=window.innerWidth/window.innerHeight,e=Yi();if(!(!(this.startAspect&&Math.abs(t/this.startAspect-1)>.3)&&e===this.desktop)&&(this.startAspect=t,this.desktop=e,!(this.state!=="playing"||this.busy))){if(this.mode==="stack"){this.stack.layout();return}if(this.mode==="tetris"){this.tetris.layout();return}if(this.mode==="game2048"){this.game2048.layout();return}if(this.mode==="classic"){this.region=this.view.computeLayoutRegion(this.cfg.cols*ot.W,this.cfg.rows*ot.D,this.cfg.layers*ot.H),this.classicBoard.relayout(this.region);return}if(this.mode==="memory"){const n=Md(this.cfg);this.region=this.view.computeLayoutRegion(n.width,n.depth,this.cfg.layers.length*ot.H),this.memoryBoard.relayout(this.region);return}if(this.mode==="lian"){const n=Cd(this.cfg);this.region=this.view.computeLayoutRegion(n.width,n.depth,ot.H*1.6),this.lianBoard.relayout(this.region);return}this.board.tiles.length>0&&this.redrop()}}redrop(){const t=this.board.tiles.map(e=>({pattern:e.pattern,faceDown:this.board.isFaceDown(e)}));this.cancelTool(),this.busy=!0,this.locked=!0,this.mode==="endless"?(this.region=this.endlessRegion(),this.pickups.clear(),this.wavePickupsPending=!0):this.region=this.view.computeRegion(this.total*ot.W*ot.D/this.cfg.density,this.cfg.stackH),this.board.clear(),this.board.setRegion(this.region),this.board.spawnBatches(t,this.region,{batches:1}),this.toast("窗口尺寸变化，重新落牌")}toMenu(){this.flushPendingStats(),this.tetris&&this.tetris.stop(),this.game2048&&this.game2048.stop(),this.stack&&this.stack.stop(),this.view.setTowerLook(!1),this.hideCombo(),this.session++,this.shufflePending=!1,this.state="menu",this.mode="match",this.locked=!0,this.busy=!1,this.matchBoard.paused=!1,this.classicBoard.paused=!1,this.memoryBoard.paused=!1,this.lianBoard.paused=!1,this.cancelTool(),this.clearSlotDom(),this.slot=[],this.selected=null,this.memoryOpen=[],this.memoryBusy=!1,this.pickups.clear(),this.wavePickupsPending=!1,this.matchBoard.clear(),this.classicBoard.clear(),this.memoryBoard.clear(),this.lianBoard.clear(),this.board=this.matchBoard,this.dom.app.classList.remove("mode-classic","mode-endless","mode-memory","mode-tetris","mode-game2048","mode-stack","mode-lian"),this.dom.app.classList.add("in-menu"),this.dom.pause.classList.add("hidden"),this.dom.result.classList.add("hidden"),this.dom.customModal.classList.add("hidden"),this.dom.tetrisSettingsModal.classList.add("hidden"),this.dom.game2048SettingsModal.classList.add("hidden"),this.dom.settings.classList.add("hidden"),this.dom.statsModal.classList.add("hidden"),this.statsSession=null,this.pendingStats=null,this.backHome(),this.dom.menu.classList.remove("hidden"),this.refreshMenu()}update(t,e){if(this.mode==="stack"){this.state==="playing"&&(this.elapsed+=t),(this.state==="playing"||this.state==="over")&&this.stack.update(t);return}if(this.mode==="tetris"){this.state==="playing"&&(this.elapsed+=t,this.tetris.update(t));return}if(this.mode==="game2048"){this.state==="playing"&&(this.elapsed+=t);return}this.state==="playing"&&this.comboLeft>0&&(this.comboLeft-=t,this.comboLeft<=0&&(this.comboLeft=0,this.combo=0,this.hideCombo())),this.board.update(t,e),this.pickups.update(t,e);const i=this.state==="playing"&&!this.locked&&!this.busy;if(i&&this.pointerDirty&&this.pointer){this.pointerDirty=!1;const n=this.mode==="endless"?this.pickups.pick(this.pointer.x,this.pointer.y):null;if(this.pickups.setHovered(n),n)this.board.setHovered(null),this.dom.canvas.classList.add("hover");else{const s=this.board.pick(this.pointer.x,this.pointer.y);let r=s;this.mode==="classic"?r=s&&this.classicBoard.isFree(s):this.mode==="memory"&&(r=s&&s.faceDown&&s.state==="down"&&!this.memoryBusy&&this.memoryBoard.isFree(s)),this.board.setHovered(r?s:null),this.dom.canvas.classList.toggle("hover",!!r)}}else i||(this.board.hovered&&this.board.setHovered(null),this.pickups.hovered&&this.pickups.setHovered(null),this.dom.canvas.classList.remove("hover"));if(this.state==="playing"){if(this.timerStarted){if(this.elapsed+=t,this.mode==="endless"){if(this.timeLeft-=t,this.timeLeft<=0){this.timeLeft=0,this.updateTimerText(),this.endlessOver();return}}else if(this.challengeActive&&(this.challengeBoost>0?(this.challengeBoost=Math.max(0,this.challengeBoost-t),this.timeLeft-=t*Jy):this.timeLeft-=t,this.timeLeft<=0)){this.timeLeft=0,this.updateTimerText(),this.challengeOver();return}}e-this.lastHud>300&&(this.lastHud=e,this.updateTimerText(),this.busy&&this.updateInfo())}}anyTileAt(t,e){return this.mode==="stack"?!0:this.mode==="classic"?!!this.classicBoard.pick(t,e):this.mode==="memory"?!!this.memoryBoard.pick(t,e):this.mode==="lian"?!!this.lianBoard.pick(t,e):this.mode==="endless"&&this.pickups.pick(t,e)?!0:!!this.board.pick(t,e)}onTap(t,e){if(this.state!=="playing"||this.locked||this.busy)return;if(!this.timerStarted&&this.anyTileAt(t,e)&&(this.timerStarted=!0),this.mode==="stack"){this.stackDrop();return}if(this.mode==="endless"){const n=this.pickups.pick(t,e);if(n){this.collectPickup(n);return}}if(this.mode==="classic"){this.onClassicTap(t,e);return}if(this.mode==="memory"){this.onMemoryTap(t,e);return}if(this.mode==="lian"){this.onLianTap(t,e);return}const i=this.board.pick(t,e);if(!i){this.activeTool&&this.cancelTool();return}if(this.activeTool==="eliminate"){this.doEliminate(i);return}this.pick(i)}collectPickup(t){if(this.state!=="playing"||!t)return;const e=this.view.screenPositionOf(t.sprite);this.pickups.remove(t),this.vibrate(15),t.kind==="coin"?(this.addCoins(t.value,e),this.toast(`拾取金币 +${t.value}`)):(this.free[t.key]=(this.free[t.key]||0)+1,this.audio.play("tool"),this.updateTools(),this.toast(`拾取道具：${ps[t.key].name} +1`))}onClassicTap(t,e){if(this.state!=="playing"||this.locked||this.busy)return;const i=this.classicBoard.pick(t,e);i&&this.takeClassicTile(i)}takeClassicTile(t){if(this.state!=="playing"||this.locked||this.busy)return!1;const e=this.classicBoard;if(!e.isFree(t))return this.audio.play("error"),this.challengeActive?this.challengeMistake("点错了！倒计时加快"):(this.vibrate(30),this.toast("这张牌被上层的牌压住了")),!1;const i=this.view.screenPositionOf(t.mesh),n=this.view.projectedTileWidth(t.mesh);e.removeTile(t);const s=this.addSlotEntry(t.pattern,i,n,!1);if(this.audio.play("pick"),this.vibrate(8),this.resolveClassicPairs(),this.mode==="classic"){const r={tile:t,entry:s,partner:null};if(!this.slot.includes(s))for(let a=this.levelHistory.length-1;a>=0;a--){const l=this.levelHistory[a];if(!l.partner&&l.tile.pattern.id===t.pattern.id){l.partner=r,r.partner=l;break}}this.levelHistory.push(r)}return this.updateInfo(),e.tiles.length===0&&this.slot.length===0?(this.classicWin(),!0):(this.slot.length>=$y&&this.classicOver(),!0)}findClassicPair(){const t=new Map;for(const e of this.slot){const i=t.get(e.pattern.id);if(i)return[i,e];t.set(e.pattern.id,e)}return null}resolveClassicPairs(){let t,e=!1;for(;t=this.findClassicPair();){e=!0;const i=this.registerCombo();for(const n of t)this.popEntry(n);this.matches++,this.mode==="classic"&&this.addCoins(ka+this.comboBonus(i),this.slotCenter()),this.audio.play("match",{combo:i})}return e&&(this.vibrate(22),this.updateInfo()),e}classicOver(){this.state==="playing"&&(this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("fail"),this.vibrate([50,40,80]),this.finishStats(!1),this.showResult(!1,"候选区放满了，没能凑出两张相同图案","😢 候选区满了"))}classicWin(){if(this.state!=="playing")return;this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("win"),this.vibrate([20,40,20,40,60]),this.finishStats(!0);const t=this.best[this.diffKey];(t==null||this.elapsed<t)&&(this.best[this.diffKey]=this.elapsed,Je(to,this.best)),this.completeLevel(),this.showResult(!0,`用时 ${me(this.elapsed)}`,"🎉 全部消除！")}onMemoryTap(t,e){if(this.state!=="playing"||this.locked||this.busy||this.memoryBusy)return;const i=this.memoryBoard.pick(t,e);!i||!i.faceDown||i.state!=="down"||this.flipMemoryTile(i)}flipMemoryTile(t){if(this.state!=="playing"||this.locked||this.busy||this.memoryBusy||!t||!t.faceDown||t.state!=="down")return;const e=this.memoryBoard;if(!e.isFree(t)){this.audio.play("error"),this.challengeActive?this.challengeMistake("点错了！倒计时加快"):(this.vibrate(30),this.toast("这张牌被上层的牌压住了"));return}const i=this.session;if(t.state="up",e.flipTile(t,!0,performance.now()),this.audio.play("flip"),this.vibrate(8),this.memoryOpen.push(t),this.memoryOpen.length<2)return;const[n,s]=this.memoryOpen;this.memoryOpen=[],n.pattern.id===s.pattern.id?(this.memoryBusy=!0,setTimeout(()=>{if(i!==this.session)return;e.removePair(n,s),this.matches++;const r=this.registerCombo();this.mode==="memory"&&(this.memoryLastPair=[n,s],this.addCoins(ka+this.comboBonus(r),this.view.screenPositionOf(s.mesh))),this.memoryBusy=!1,this.memoryEnsureSolvable(),this.audio.play("match",{combo:r}),this.vibrate(22),this.updateInfo(),e.tiles.length===0&&this.memoryWin()},360)):(this.memoryBusy=!0,this.challengeActive?this.challengeMistake("翻错了！倒计时加快"):this.vibrate(20),setTimeout(()=>{i===this.session&&(n.state="down",s.state="down",e.flipTile(n,!1,performance.now()),e.flipTile(s,!1,performance.now()),this.audio.play("flip"))},640),setTimeout(()=>{i===this.session&&(this.memoryBusy=!1)},960))}memoryWin(){if(this.state!=="playing")return;this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("win"),this.vibrate([20,40,20,40,60]),this.finishStats(!0);const t=this.best[this.diffKey];(t==null||this.elapsed<t)&&(this.best[this.diffKey]=this.elapsed,Je(to,this.best)),this.completeLevel(),this.showResult(!0,`用时 ${me(this.elapsed)}`,"🎉 全部配对成功！")}memoryEnsureSolvable(){const t=this.memoryBoard;if(t.tiles.length<2)return;const e=()=>{const i=t.tiles.filter(n=>n.faceDown&&n.state==="down"&&t.isFree(n));for(let n=0;n<i.length;n++)for(let s=n+1;s<i.length;s++)if(i[n].pattern.id===i[s].pattern.id)return[i[n],i[s]];return null};if(!e())for(let i=0;i<200;i++){const n=qi(t.tiles.map(s=>s.pattern));if(t.tiles.forEach((s,r)=>{s.pattern=n[r],s.mesh.geometry=t.geometryFor(s.pattern)}),e())return}}onLianTap(t,e){if(this.state!=="playing"||this.locked||this.busy)return;const i=this.lianBoard,n=i.pick(t,e);if(!n){i.selected&&i.setSelected(null);return}const s=i.selected;if(s===n){i.setSelected(null),this.audio.play("pick");return}if(!s){i.setSelected(n),this.audio.play("pick"),this.vibrate(6);return}if(s.pattern.id!==n.pattern.id){i.setSelected(n),this.audio.play("pick"),this.vibrate(6);return}const r=i.findPath(s,n);if(!r){this.audio.play("error"),this.vibrate(24),this.toast("这两张牌连不上（最多两个转折）",1100),i.setSelected(n);return}i.setSelected(null),i.removePair(s,n),i.drawPath(r),this.matches++;const a=this.registerCombo();if(this.mode==="lian"&&(this.lianLastPair=[s,n],this.addCoins(ka+this.comboBonus(a),this.view.screenPositionOf(n.mesh))),this.audio.play("match",{combo:a}),this.vibrate(18),this.updateInfo(),i.tiles.length===0){this.lianWin();return}i.findAnyLink()||(i.shuffleRemaining(),this.toast("没有可连的牌了，自动重排",1400))}lianHint(){if(this.mode!=="lian"||this.state!=="playing"||this.locked||this.busy)return;const t=this.lianBoard.findAnyLink();if(!t){this.lianBoard.shuffleRemaining();const e=this.lianBoard.findAnyLink();e&&(this.lianBoard.showHint(e),this.audio.play("tool"),this.toast("自动重排后找到可连的牌啦",1200));return}this.lianBoard.setSelected(null),this.lianBoard.showHint(t),this.audio.play("tool")}lianWin(){if(this.state!=="playing")return;this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("win"),this.vibrate([20,40,20,40,60]),this.finishStats(!0);const t=this.best[this.diffKey];(t==null||this.elapsed<t)&&(this.best[this.diffKey]=this.elapsed,Je(to,this.best)),this.completeLevel(),this.showResult(!0,`用时 ${me(this.elapsed)}`,"🎉 全部消除！")}completeLevel(){if(!this.levelInfo)return;const{mode:t,n:e}=this.levelInfo,i=this.levelProgress[t],n=i.best[e];(n==null||this.elapsed<n)&&(i.best[e]=this.elapsed),e>=i.unlocked&&(i.unlocked=Math.min(Ei,e+1)),Zb(this.levelProgress)}payLevelTool(t){const e=Pn[t].cost;return this.coins<e?(this.toast(`金币不足，「${Pn[t].name}」需要 ${e} 金币（消除得金币，仅本局内使用）`,1800),this.audio.play("error"),this.vibrate(30),!1):(this.coins-=e,this.toolsUsed++,this.updateHud(),!0)}useLevelHint(){if(!(this.state!=="playing"||this.locked||this.busy||this.memoryBusy)){if(this.mode==="classic"){const t=this.classicBoard,e=t.tiles.filter(s=>t.isFree(s));let i=null;t:for(let s=0;s<e.length;s++)for(let r=s+1;r<e.length;r++)if(e[s].pattern.id===e[r].pattern.id){i=[e[s],e[r]];break t}if(!i){this.toast("当前没有被压住的同图案明牌，先收走上面的牌");return}if(!this.payLevelTool("hint"))return;t.setHintTiles(i[0],i[1]),this.audio.play("tool");const n=this.session;setTimeout(()=>{n===this.session&&t.clearHint()},1800)}else if(this.mode==="memory"){const t=this.memoryBoard,e=t.tiles.filter(s=>s.faceDown&&s.state==="down"&&t.isFree(s));let i=null;t:for(let s=0;s<e.length;s++)for(let r=s+1;r<e.length;r++)if(e[s].pattern.id===e[r].pattern.id){i=[e[s],e[r]];break t}if(!i){this.toast("当前没有可翻开的同图案牌");return}if(!this.payLevelTool("hint"))return;this.memoryBusy=!0;const n=this.session;t.flipTile(i[0],!0,performance.now()),t.flipTile(i[1],!0,performance.now()),this.audio.play("flip"),setTimeout(()=>{if(n===this.session){for(const s of i)s.state==="down"&&!s.faceDown&&(s.state="down",t.flipTile(s,!1,performance.now()));this.audio.play("flip")}},1200),setTimeout(()=>{n===this.session&&(this.memoryBusy=!1)},1540)}else if(this.mode==="lian"){if(!this.payLevelTool("hint"))return;this.lianHint()}}}useLevelUndo(){if(this.state!=="playing"||this.locked||this.busy)return;if(this.coins<Pn.undo.cost){this.payLevelTool("undo");return}let t=!1;this.mode==="classic"?t=this.undoClassicStep():this.mode==="memory"?t=this.undoMemoryStep():this.mode==="lian"&&(t=this.undoLianStep()),t&&(this.payLevelTool("undo"),this.audio.play("tool"),this.vibrate(10))}undoClassicStep(){const t=this.levelHistory.pop();if(!t)return this.toast("没有可以撤销的操作"),!1;const e=this.classicBoard;if(t.partner){const i=this.levelHistory.indexOf(t.partner);i>=0&&this.levelHistory.splice(i,1),e.restoreTile(t.tile),e.restoreTile(t.partner.tile),this.matches--,this.toast("已撤销一次配对")}else{const i=t.entry?this.slot.indexOf(t.entry):-1;i>=0&&(this.slot.splice(i,1),t.entry.el.remove(),this.layoutSlot()),e.restoreTile(t.tile),this.toast("已把最后一张牌放回牌阵")}return this.updateInfo(),!0}undoMemoryStep(){if(this.memoryBusy)return!1;const t=this.memoryBoard;if(this.memoryOpen.length===1){const i=this.memoryOpen.pop();return i.state="down",t.flipTile(i,!1,performance.now()),this.audio.play("flip"),this.toast("已把翻开的牌盖回去"),!0}const e=this.memoryLastPair;if(!e)return this.toast("没有可以撤销的操作"),!1;for(const i of e)t.restoreTile(i);return this.memoryLastPair=null,this.matches--,this.updateInfo(),this.toast("已撤销一次配对"),!0}undoLianStep(){const t=this.lianLastPair;if(!t)return this.toast("没有可以撤销的操作"),!1;const e=this.lianBoard;return e.restorePair(t[0],t[1]),this.lianLastPair=null,this.matches--,this.updateInfo(),e.findAnyLink()||e.shuffleRemaining(),this.toast("已撤销一次消除"),!0}openLevels(t){nf.includes(t)&&(this.levelsMode=t,this.renderLevels(),this.dom.levelsModal.classList.remove("hidden"))}closeLevels(){this.dom.levelsModal.classList.add("hidden"),this.levelsMode=null}renderLevels(){const t=this.levelsMode;if(!t||!this.dom.levelsGrid)return;const e={classic:"经典模式",memory:"翻牌玩法",lian:"3D 连连看"},i=this.levelProgress[t],n=Object.keys(i.best).length;this.dom.levelsTitle&&(this.dom.levelsTitle.textContent=`🗺 ${e[t]} · 闯关模式`),this.dom.levelsSub&&(this.dom.levelsSub.textContent="100 个固定关卡，难度递增；同一关每次进入牌阵相同，通关解锁下一关"),this.dom.levelsSummary&&(this.dom.levelsSummary.innerHTML=`已通关 <b>${n}</b>/${Ei} 关 · 解锁至 <b>第 ${i.unlocked} 关</b> · 每关金币从 <b>0</b> 开始（消除得币） · 💡提示 ${Pn.hint.cost} · ↩撤销 ${Pn.undo.cost}`);const s=this.dom.levelsGrid;s.innerHTML="";for(let r=1;r<=Ei;r++){const a=i.best[r]!=null,l=r<=i.unlocked,c=zt("button","level-cell"+(a?" done":"")+(l?"":" locked"));c.type="button",c.innerHTML=l?`<b>${r}</b>${a?`<small>${me(i.best[r])}</small>`:"<small>未通关</small>"}`:"<b>🔒</b>",l?c.onclick=()=>{this.closeLevels(),this.start(`${t}-level-${r}`)}:c.disabled=!0,s.appendChild(c)}}slotPoints(){const t=this.dom.slotbar.getBoundingClientRect();return this.dom.slots.map(e=>{const i=e.getBoundingClientRect(),n=i.width-10;return{x:i.left-t.left+i.width/2,y:i.top-t.top+i.height/2,w:n,h:n/.75}})}makeTileEl(t,e,i=!1){const n=zt("div","slot-tile"+(i?" ghost":"")),s=zt("div","zoom"),r=zt("div","flip"+(e?" down":"")),a=zt("div","face front");a.style.backgroundImage=`url(${Un(t)})`;const l=zt("div","face back");return l.style.backgroundImage=`url(${jh(this.back||ir())})`,r.append(a,l),s.append(r),n.append(s),n}setTileTransform(t,e,i,n,s){t.style.width=`${n}px`,t.style.height=`${s}px`,t.style.transform=`translate(${e}px, ${i}px)`}launchTile(t,e,i,n,s,r={x:0,y:0}){const a=e.x-r.x-n.w/2,l=e.y-r.y-n.h/2;this.setTileTransform(t,a,l,n.w,n.h),t.firstChild.style.transform=`scale(${Math.max(.5,i/n.w)})`,t.classList.add("no-anim"),t.getBoundingClientRect(),t.classList.remove("no-anim"),this.setTileTransform(t,n.x-r.x-n.w/2,n.y-r.y-n.h/2,n.w,n.h),t.firstChild.style.transform="scale(1)",s&&t.querySelector(".flip").classList.remove("down")}layoutSlot(){const t=this.slotPoints();this.slot.forEach((e,i)=>{const n=t[Math.min(i,t.length-1)];this.setTileTransform(e.el,n.x-n.w/2,n.y-n.h/2,n.w,n.h),e.el.style.zIndex=10+i})}clearSlotDom(){this.dom.slotbar.querySelectorAll(".slot-tile").forEach(t=>t.remove())}pick(t){const e=this.board.isFaceDown(t),i=this.view.screenPositionOf(t.mesh),n=this.view.projectedTileWidth(t.mesh);if(this.audio.play("pick"),this.vibrate(8),this.board.removeTile(t),this.resolveTriplesNow(),this.addSlotEntry(t.pattern,i,n,e),this.updateInfo(),this.findTriple()){this.scheduleResolve();return}if(this.slot.length>=Ih){this.locked=!0;const s=this.session;setTimeout(()=>{s===this.session&&this.gameOver("full")},450);return}this.afterChange()}addSlotEntry(t,e,i,n){const s={uid:ES++,pattern:t,el:null};let r=this.slot.length;for(let c=this.slot.length-1;c>=0;c--)if(this.slot[c].pattern.id===t.id){r=c+1;break}this.slot.splice(r,0,s);const a=this.slotPoints(),l=a[Math.min(r,a.length-1)];return s.el=this.makeTileEl(t,n),s.el.addEventListener("click",()=>this.onSlotClick(s)),this.dom.slotbar.appendChild(s.el),this.launchTile(s.el,e,i,l,n,this.slotbarOrigin()),this.layoutSlot(),s}slotbarOrigin(){const t=this.dom.slotbar.getBoundingClientRect();return{x:t.left,y:t.top}}slotCenter(){const t=this.dom.slotbar.getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}}onSlotClick(t){this.state==="playing"&&!this.locked&&!this.busy&&this.activeTool==="magnet"&&this.doMagnet(t)}findTriple(){const t=new Map;for(const e of this.slot){const i=t.get(e.pattern.id)||[];if(i.push(e),i.length===3)return i;t.set(e.pattern.id,i)}return null}scheduleResolve(){clearTimeout(this.resolveTimer),this.resolveTimer=setTimeout(()=>this.resolveTriplesNow(),380)}resolveTriplesNow(){clearTimeout(this.resolveTimer);let t,e=!1;for(;t=this.findTriple();)e=!0,this.popTriple(t);e&&this.afterChange()}popTriple(t){const e=t[1].el.getBoundingClientRect();for(const s of t)this.popEntry(s);const i=this.registerCombo(),n=this.comboBonus(i);this.audio.play("match",{combo:i}),this.vibrate(i>=3?[16,18,22]:22),this.addCoins(3+n,{x:e.left+e.width/2,y:e.top+e.height/2}),this.recordMatch(i)}popEntry(t,e=0){const i=this.slot.indexOf(t);i>=0&&this.slot.splice(i,1);const n=t.el,s=()=>{n.classList.add("pop"),setTimeout(()=>n.remove(),480)};e>0?setTimeout(s,e):s(),this.layoutSlot()}afterChange(){if(this.updateInfo(),this.mode==="endless"&&this.state==="playing"){this.board.tiles.length===0&&this.refillWave();return}if(this.board.tiles.length===0&&this.slot.length===0){this.win();return}this.board.tiles.length===0&&!this.findTriple()&&this.gameOver("stuck")}recordMatch(t=1){var e,i;this.matches++,this.score+=(((e=this.cfg)==null?void 0:e.scorePerMatch)??3)+this.comboBonus(t),this.mode==="endless"&&(this.timeLeft+=((i=this.cfg)==null?void 0:i.bonusTime)??3,this.updateTimerText(!0)),this.updateHud()}updateTimerText(t=!1){const e=this.mode==="endless"||this.challengeActive,i=e?Math.max(0,Math.ceil(this.timeLeft)):this.elapsed;this.dom.timer.textContent=me(i);const n=this.dom.timerPill;n&&(n.classList.toggle("low",e&&this.timeLeft<=30),n.classList.toggle("boosting",this.mode!=="endless"&&this.challengeActive&&this.challengeBoost>0),t&&(n.classList.remove("bump"),n.offsetWidth,n.classList.add("bump")))}challengeMistake(t){!this.challengeActive||this.mode==="endless"||(this.challengeBoost=Math.min(Qy,this.challengeBoost+Zy),this.vibrate(35),this.updateTimerText(),this.toast(t,1200))}challengeOver(){if(this.state!=="playing")return;this.session++,this.memoryBusy=!1,this.memoryOpen=[],this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("fail"),this.vibrate([50,40,80]),this.finishStats(!1);const t=this.mode==="classic"?"倒计时结束，牌阵还没清空":"倒计时结束，还有牌没配对完成";this.showResult(!1,t,"⏰ 时间到！")}registerCombo(){return this.combo=this.comboLeft>0?this.combo+1:1,this.comboLeft=Hy,this.combo>=2&&this.showCombo(this.combo),this.combo}comboBonus(t){return Math.min(Gy,Math.max(0,t-1))}showCombo(t){this.comboPop||(this.comboPop=zt("div","combo-pop"),this.dom.app.appendChild(this.comboPop));const e=this.comboBonus(t),i=this.mode==="endless"?`得分 +${e}`:this.mode==="match"?`金币 +${e}`:"",n=t>=8?"tier-3":t>=4?"tier-2":"tier-1";this.comboPop.className=`combo-pop ${n}`,this.comboPop.innerHTML=`<span class="combo-fire">🔥</span><b>连击 ×${t}</b>${i?`<em>${i}</em>`:""}`,this.comboPop.classList.remove("show"),this.comboPop.offsetWidth,this.comboPop.classList.add("show")}hideCombo(){this.comboPop&&this.comboPop.classList.remove("show")}addCoins(t,e){this.coins+=t,this.coinsEarned+=t,this.audio.play("coin"),e&&this.burstCoins(e,t),this.updateHud(),this.updateTools()}burstCoins(t,e){for(let i=0;i<Math.min(6,e*2);i++){const n=zt("i","coin-p");n.style.left=`${t.x}px`,n.style.top=`${t.y}px`,n.style.setProperty("--dx",`${Pe(-50,50)}px`),n.style.setProperty("--dy",`${Pe(-90,-40)}px`),n.style.animationDelay=`${i*30}ms`,document.body.appendChild(n),setTimeout(()=>n.remove(),1100)}}toolCost(t){var e,i;return((i=(e=this.cfg)==null?void 0:e.prices)==null?void 0:i[t])??ps[t].cost}toolDisabled(t){var e,i;return!!((i=(e=this.cfg)==null?void 0:e.disabled)!=null&&i.includes(t))}canPay(t){return(this.free[t]||0)>0||this.coins>=this.toolCost(t)}consume(t){(this.free[t]||0)>0?this.free[t]--:this.coins-=this.toolCost(t),this.toolsUsed++,this.updateHud(),this.updateTools()}useTool(t){if(this.state!=="playing"||this.locked||this.busy||this.mode==="classic"||this.mode==="memory"||this.toolDisabled(t))return;if(this.activeTool===t){this.cancelTool();return}const e=ps[t],i={flip:[()=>this.board.hasFaceDown(),"没有背面朝上的牌"],magnet:[()=>this.slot.length>0,"候选区没有牌"],eliminate:[()=>this.board.tiles.length>0,"桌面上没有牌"],shuffle:[()=>this.board.tiles.length>1,"桌面上没有牌"]}[t];if(!i[0]()){this.toast(i[1]),this.audio.play("error"),this.vibrate(30);return}if(!this.canPay(t)){this.toast(`金币不足，${e.name}需要 ${this.toolCost(t)} 金币`),this.audio.play("error"),this.vibrate(30);return}if(this.timerStarted=!0,t==="shuffle"){this.consume(t),this.doShuffle();return}if(t==="flip"){this.consume(t),this.doFlip();return}this.activeTool=t,this.dom.bannerText.textContent=e.hint,this.dom.banner.classList.remove("hidden"),this.dom.infoLine.classList.add("hidden"),this.dom.app.classList.add(`tool-${t}`),this.audio.play("tool"),this.updateTools()}cancelTool(){this.activeTool=null,this.dom.banner.classList.add("hidden"),this.dom.infoLine.classList.remove("hidden");for(const t of Object.keys(ps))this.dom.app.classList.remove(`tool-${t}`);this.updateTools()}findPartners(t,e,i,n){const s=this.board.tiles.filter(l=>l!==e&&l.pattern.id===t).sort((l,c)=>Number(this.board.isFaceDown(l))-Number(this.board.isFaceDown(c))),r=this.slot.filter(l=>l!==n&&l.pattern.id===t),a=[];for(const l of s){if(a.length>=i)break;a.push({tile:l})}for(const l of r){if(a.length>=i)break;a.push({entry:l})}return a}collectAndPop(t,e,i){for(const r of t){const a=this.view.screenPositionOf(r.mesh),l=this.view.projectedTileWidth(r.mesh),c=this.board.isFaceDown(r);this.board.removeTile(r);const h=56,d=this.makeTileEl(r.pattern,c,!0);document.body.appendChild(d),this.launchTile(d,a,l,{x:i.x,y:i.y,w:h,h:h/.75},c),setTimeout(()=>{d.classList.add("pop"),setTimeout(()=>d.remove(),480)},330)}const n=t.length?330:0;for(const r of e)this.popEntry(r,n);this.audio.play("match");const s=this.session;setTimeout(()=>{if(s!==this.session)return;const r=this.registerCombo();this.addCoins(3+this.comboBonus(r),i),this.recordMatch(r),this.afterChange()},n+60)}doEliminate(t){const e=this.findPartners(t.pattern.id,t,2);if(e.length<2){this.toast("找不到足够的相同牌"),this.audio.play("error");return}this.consume("eliminate"),this.cancelTool(),this.audio.play("fire"),this.collectAndPop([t,...e.filter(i=>i.tile).map(i=>i.tile)],e.filter(i=>i.entry).map(i=>i.entry),this.slotCenter())}doMagnet(t){const e=this.findPartners(t.pattern.id,null,2,t);if(e.length<2){this.toast("找不到足够的相同牌"),this.audio.play("error");return}this.consume("magnet"),this.cancelTool();const i=t.el.getBoundingClientRect(),n={x:i.left+i.width/2,y:i.top+i.height/2};this.audio.play("fire"),this.collectAndPop(e.filter(s=>s.tile).map(s=>s.tile),[t,...e.filter(s=>s.entry).map(s=>s.entry)],n)}doShuffle(){this.cancelTool(),this.busy=!0,this.locked=!0,this.board.setHovered(null),this.audio.play("shuffle");const t=this.board.tiles.map(i=>({pattern:i.pattern,faceDown:this.board.isFaceDown(i)}));this.board.vanishAll(),this.shufflePending=!0,this.toast("洗牌中…");const e=this.session;setTimeout(()=>{this.shufflePending=!1,!(e!==this.session||this.state==="menu")&&this.board.spawnBatches(t,this.region)},380)}doFlip(){const t=this.board.tiles.filter(i=>this.board.isFaceDown(i)),e=qi(t).slice(0,Tr);this.cancelTool(),this.audio.play("flip"),this.board.flipTiles(e,performance.now()),this.toast(e.length<Tr?`只剩 ${e.length} 张背面朝上的牌，全部翻开`:`随机翻开了 ${e.length} 张牌`)}recordEndlessBest(){this.score>(this.bestEndless||0)&&(this.bestEndless=this.score,Je(Fh,{best:this.bestEndless}))}endlessOver(){this.state==="playing"&&(this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("fail"),this.vibrate([50,40,80]),this.finishStats(!1),this.recordEndlessBest(),this.showResult(!1,`时间到！本局得分 ${this.score}`,"⏰ 时间到！"))}gameOver(t){if(this.state!=="playing")return;this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("fail"),this.vibrate([50,40,80]),this.finishStats(!1),this.mode==="endless"&&this.recordEndlessBest();const e=t==="stuck"?"桌面已清空，但候选区的牌无法凑齐三张":"候选区堆满了";this.showResult(!1,e)}win(){if(this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("win"),this.vibrate([20,40,20,40,60]),this.finishStats(!0),this.diffKey!=="custom"){const t=this.best[this.diffKey];(t==null||this.elapsed<t)&&(this.best[this.diffKey]=this.elapsed,Je(to,this.best))}this.showResult(!0,`用时 ${me(this.elapsed)}`)}showResult(t,e,i=null){var l,c,h;if(this.pickups.clear(),this.wavePickupsPending=!1,k("#result-title").textContent=i||(t?"🎉 通关！":"😢 失败"),k("#result-sub").textContent=e,this.mode==="endless")k("#result-stats").innerHTML=`
        <div><span>模式</span><b>${this.cfg.name}</b></div>
        <div><span>用时</span><b>${me(this.elapsed)}</b></div>
        <div><span>总得分</span><b>${this.score}</b></div>
        <div><span>消除组数</span><b>${this.matches} 组</b></div>
        <div><span>到达波次</span><b>第 ${this.endlessWave} 波</b></div>
        <div><span>最高得分</span><b>${this.bestEndless||0}</b></div>`;else if(this.mode==="tetris"){const d=((l=this.stats.modes.tetris)==null?void 0:l.bestScore)||0;k("#result-stats").innerHTML=`
        <div><span>模式</span><b>${this.cfg.name}</b></div>
        <div><span>用时</span><b>${me(this.elapsed)}</b></div>
        <div><span>本局得分</span><b>${this.score}</b></div>
        <div><span>消除张数</span><b>${this.tetrisCleared||0} 张</b></div>
        <div><span>历史最高分</span><b>${d}</b></div>`}else if(this.mode==="game2048"){const d=Math.max(((c=this.stats.modes.game2048)==null?void 0:c.bestScore)||0,this.score);k("#result-stats").innerHTML=`
        <div><span>模式</span><b>2048</b></div>
        <div><span>用时</span><b>${me(this.elapsed)}</b></div>
        <div><span>本局得分</span><b>${this.score}</b></div>
        <div><span>最大牌</span><b>${this.g2048MaxTile||0}</b></div>
        <div><span>合并次数</span><b>${this.matches||0} 次</b></div>
        <div><span>历史最高分</span><b>${d}</b></div>`}else if(this.mode==="stack"){const d=Math.max(((h=this.stats.modes.stack)==null?void 0:h.bestScore)||0,this.score);k("#result-stats").innerHTML=`
        <div><span>模式</span><b>叠叠高</b></div>
        <div><span>用时</span><b>${me(this.elapsed)}</b></div>
        <div><span>搭建层数</span><b>${this.score} 层</b></div>
        <div><span>完美对齐</span><b>${this.stackPerfect||0} 次</b></div>
        <div><span>历史最高</span><b>${d} 层</b></div>`}else if(this.mode==="classic")k("#result-stats").innerHTML=`
        <div><span>模式</span><b>${this.cfg.name}</b></div>
        <div><span>用时</span><b>${me(this.elapsed)}</b></div>
        <div><span>配对数量</span><b>${this.matches} 对</b></div>
        <div><span>牌堆层数</span><b>${this.cfg.layers} 层</b></div>
        <div><span>获得金币</span><b>${this.coinsEarned}</b></div>`;else if(this.mode==="memory")k("#result-stats").innerHTML=`
        <div><span>模式</span><b>${this.cfg.name}</b></div>
        <div><span>用时</span><b>${me(this.elapsed)}</b></div>
        <div><span>配对数量</span><b>${this.matches} 对</b></div>
        <div><span>总张数</span><b>${this.total} 张</b></div>
        <div><span>获得金币</span><b>${this.coinsEarned}</b></div>`;else if(this.mode==="lian")k("#result-stats").innerHTML=`
        <div><span>模式</span><b>${this.cfg.name}</b></div>
        <div><span>用时</span><b>${me(this.elapsed)}</b></div>
        <div><span>配对数量</span><b>${this.matches} 对</b></div>
        <div><span>总张数</span><b>${this.total} 张</b></div>
        <div><span>获得金币</span><b>${this.coinsEarned}</b></div>
        <div><span>最快纪录</span><b>${this.best[this.diffKey]!=null?me(this.best[this.diffKey]):"—"}</b></div>`;else{const d=this.diffKey==="custom"?"自定义":"三消模式",u=this.diffKey==="custom"?"自定义规则":this.cfg.name;k("#result-stats").innerHTML=`
        <div><span>模式</span><b>${d}</b></div>
        <div><span>难度</span><b>${u}</b></div>
        <div><span>用时</span><b>${me(this.elapsed)}</b></div>
        <div><span>获得金币</span><b>${this.coinsEarned}</b></div>
        <div><span>使用工具</span><b>${this.toolsUsed} 次</b></div>`}const n=k("#btn-revive"),s=!t&&this.mode==="match"&&this.board.tiles.length>0&&this.slot.length>0;if(n.classList.toggle("hidden",!s),n.disabled=this.coins<Zo,n.textContent=`💀 复活（${Zo} 金币）`,this.mode==="game2048"&&this.syncG2048Undo(),this.levelInfo&&(this.mode==="classic"||this.mode==="memory"||this.mode==="lian")){const u=this.levelProgress[this.levelInfo.mode].best[this.levelInfo.n];k("#result-stats").insertAdjacentHTML("afterbegin",`<div><span>关卡</span><b>第 ${this.levelInfo.n} 关</b></div><div><span>本关最快</span><b>${u!=null?me(u):"—"}</b></div><div><span>剩余金币</span><b>${this.coins}</b></div>`)}const r=k("#btn-next-level");if(r){const d=!!(t&&this.levelInfo&&this.levelInfo.n<Ei);r.classList.toggle("hidden",!d),d&&(r.textContent=`▶ 下一关（第 ${this.levelInfo.n+1} 关）`)}const a=k("#btn-again");a&&(a.textContent=this.levelInfo?"🔄 重玩本关":"🔁 再来一局"),this.dom.result.classList.remove("hidden"),this.refreshMenu()}revive(){if(this.mode!=="match"||this.state!=="over"||this.coins<Zo||this.slot.length===0)return;this.pendingStats=null,this.coins-=Zo;const t=this.slot.splice(0,3);for(const e of t)e.el.remove();this.layoutSlot(),this.dom.result.classList.add("hidden"),this.state="playing",this.locked=!1,this.busy=!1,this.board.spawnBatches(t.map(e=>({pattern:e.pattern,faceDown:!1})),this.region,{batches:1}),this.updateHud(),this.updateInfo(),this.updateTools(),this.toast(`已把 ${t.length} 张牌扔回桌面`)}updateHud(){this.dom.coins.textContent=this.coins,this.dom.scorePill&&this.dom.scorePill.classList.toggle("hidden",this.mode!=="endless"),this.dom.score&&(this.dom.score.textContent=this.score)}updateInfo(){const t=this.board.tiles.length;this.dom.remain.textContent=t,this.dom.kinds.textContent=this.patterns.length,this.dom.total.textContent=this.total;const e=Math.max(0,Math.min(this.total,this.total-t-this.slot.length));this.dom.progress.style.width=`${this.total?Math.round(e/this.total*100):0}%`}updateTools(){if(this.mode==="classic"||this.mode==="memory"||this.mode==="lian"){this.dom.toolbar.classList.add("hidden");return}let t=!1;for(const e of this.dom.tools){const i=e.dataset.tool,n=this.toolDisabled(i);e.classList.toggle("hidden",n);const s=n?0:this.free[i]||0;n||(t=!0),e.classList.toggle("active",!n&&this.activeTool===i),e.classList.toggle("poor",!n&&!this.canPay(i)),e.classList.toggle("free",s>0);const r=e.querySelector(".cost"),a=String(this.toolCost(i));r.dataset.cost!==a&&(r.innerHTML=`<i class="coin"></i>${a}`,r.dataset.cost=a);const l=e.querySelector(".badge");l.textContent=`免费 ${s}`,l.classList.toggle("hidden",n||s<=0)}this.dom.toolbar&&this.dom.toolbar.classList.toggle("hidden",!t)}vibrate(t){var e;if((e=this.prefs)!=null&&e.vibrate&&!(typeof navigator>"u"||typeof navigator.vibrate!="function"))try{navigator.vibrate(t)}catch{}}isPortraitBlocked(){return window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?window.innerWidth>window.innerHeight:!1}updateOrientationHint(){const t=this.isPortraitBlocked(),e=document.getElementById("rotate-hint");e&&e.classList.toggle("hidden",!t),t&&this.state==="playing"&&this.pause()}toast(t,e=1600){this.dom.toast.textContent=t,this.dom.toast.classList.add("show"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.dom.toast.classList.remove("show"),e)}refreshMenu(){this.state==="menu"&&(this.setupMode?this.renderSetup(this.setupMode):this.inMore&&this.renderMoreScreen())}backHome(){this.setupMode=null,this.inMore=!1,this.capturingKey=null,this.dom.tetrisSettingsModal&&this.dom.tetrisSettingsModal.classList.add("hidden"),this.dom.game2048SettingsModal&&this.dom.game2048SettingsModal.classList.add("hidden"),this.dom.ufoModal&&this.dom.ufoModal.classList.add("hidden"),this.dom.setupScreen&&this.dom.setupScreen.classList.add("hidden"),this.dom.moreScreen&&this.dom.moreScreen.classList.add("hidden"),this.dom.homeScreen&&this.dom.homeScreen.classList.remove("hidden"),this.syncUfoButton()}syncUfoButton(){const t=this.dom.ufoBtn;t&&t.classList.toggle("hidden",this.setupMode!=="match")}openUfoSkins(){this.audio.ensure(),this.renderUfoSkins(),this.dom.ufoModal&&this.dom.ufoModal.classList.remove("hidden")}closeUfoSkins(){this.dom.ufoModal&&this.dom.ufoModal.classList.add("hidden")}renderUfoSkins(){const t=this.dom.ufoGrid;if(t){t.innerHTML="";for(const e of cr){const i=this.ufoSkin===e.id,n=zt("button","ufo-card"+(i?" picked":""));n.type="button";let s=this.ufoThumbs[e.id];if(s===void 0){try{s=fb(e.id,312)}catch{s=null}this.ufoThumbs[e.id]=s}const r=s?`<img class="ufo-thumb" src="${s}" alt="${e.name}" draggable="false" />`:`<span class="ufo-thumb ufo-thumb-fallback">${e.emoji}</span>`;n.innerHTML=`
        ${r}
        <span class="ufo-card-body">
          <span class="ufo-card-title">${e.emoji} ${e.name}</span>
          <span class="ufo-card-desc">${e.desc}</span>
          <span class="ufo-card-state${i?" on":""}">${i?"✓ 使用中":"点击选用"}</span>
        </span>`,n.onclick=()=>{this.ufoSkin!==e.id&&(this.ufoSkin=e.id,Je(_d,{skin:e.id}),this.matchBoard.dealer.setSkin(e.id),this.audio.play("pick"),this.vibrate(10),this.toast(`飞碟皮肤已切换：${e.name}`),this.renderUfoSkins())},t.appendChild(n)}}}setupBack(){this.setupMode&&Ld.includes(this.setupMode)?this.openMore():this.backHome()}openMore(){this.audio.ensure(),this.capturingKey=null,this.dom.tetrisSettingsModal&&this.dom.tetrisSettingsModal.classList.add("hidden"),this.dom.game2048SettingsModal&&this.dom.game2048SettingsModal.classList.add("hidden"),this.setupMode=null,this.inMore=!0,this.renderMoreScreen(),this.syncUfoButton(),this.dom.homeScreen&&this.dom.homeScreen.classList.add("hidden"),this.dom.setupScreen&&this.dom.setupScreen.classList.add("hidden"),this.dom.moreScreen&&this.dom.moreScreen.classList.remove("hidden"),this.dom.menu.scrollTop=0}renderMoreScreen(){var s,r,a;const t=k("#more-grid");if(!t)return;const e=this.stats.modes,i=["lian-easy","lian-medium","lian-hard"].map(l=>this.best[l]).filter(l=>l!=null),n=[{mode:"tetris",emoji:"🧱",name:"俄罗斯方块",desc:"牌块从顶部落下，横排或竖排凑齐三张相同牌面即消除；可设置牌面启用、随分数成长与键位",best:((s=e.tetris)==null?void 0:s.bestScore)>0?`🏆 最高分 ${e.tetris.bestScore}`:"尚无记录"},{mode:"game2048",emoji:"🔢",name:"2048",desc:"滑动合并相同数值的牌，合成越大越好；支持撤销一步与各等级图案设置",best:((r=e.game2048)==null?void 0:r.bestScore)>0?`🏆 最高分 ${e.game2048.bestScore}`:"尚无记录"},{mode:"stack",emoji:"🏠",name:"叠叠高",desc:"牌左右移动、点击落下搭房子；落稳就多一层，偏出去或重心歪了房子就倒",best:((a=e.stack)==null?void 0:a.bestScore)>0?`🏆 最高 ${e.stack.bestScore} 层`:"尚无记录"},{mode:"lian",emoji:"🔗",name:"3D 连连看",desc:"点两张相同图案的牌，用不超过两个转折点的折线连起来即可消除；三种难度随机发牌",best:i.length?`🏆 最快 ${me(Math.min(...i))}`:"尚无记录"}];t.innerHTML=n.map(l=>`
      <button class="setup-card more-card" data-more="${l.mode}" type="button">
        <span class="setup-card-head">
          <span class="setup-card-emoji">${l.emoji}</span>
          <b>${l.name}</b>
          <span class="setup-card-best">${l.best}</span>
        </span>
        <span class="setup-card-desc">${l.desc}</span>
      </button>`).join(""),Ee("[data-more]",t).forEach(l=>l.onclick=()=>this.openSetup(l.dataset.more))}openSetup(t){this.audio.ensure(),this.capturingKey=null,this.dom.tetrisSettingsModal&&this.dom.tetrisSettingsModal.classList.add("hidden"),this.dom.game2048SettingsModal&&this.dom.game2048SettingsModal.classList.add("hidden"),this.setupMode=t,this.inMore=!1,this.renderSetup(t),this.syncUfoButton();const e=k("#btn-setup-back");e&&(e.textContent=Ld.includes(t)?"← 更多玩法":"← 返回主页"),this.dom.homeScreen&&this.dom.homeScreen.classList.add("hidden"),this.dom.moreScreen&&this.dom.moreScreen.classList.add("hidden"),this.dom.setupScreen&&this.dom.setupScreen.classList.remove("hidden"),this.dom.menu.scrollTop=0}renderSetup(t){const e={match:["🀄","三消模式","点牌进候选区，三张相同消除，候选区放满则失败。选一个难度，或试试下面的无尽 / 自定义："],classic:["🀙","经典模式","点击没被上层压住的牌放入候选区（最多 4 张），两张相同即消除；满格且无相同则失败。选一个难度开始："],memory:["🎴","翻牌玩法","所有牌默认背面朝上，翻开两张相同图案即消除，不同则重新盖住。选一个难度开始："],tetris:["🧱","俄罗斯方块","牌块从顶部落下，每个牌块由不同图案的牌组成；横排或竖排凑齐三张相同牌面即消除，被挡住后悬空的牌会继续下落填平。"],game2048:["🔢","2048","向四个方向移动所有牌，相同数值的两张牌相撞合成为翻倍的新牌；无法继续合成即游戏结束。"],stack:["🏠","叠叠高","牌在塔顶左右移动，点击屏幕落下，一层层往上搭房子；没稳住滑下去或把塔砸塌就结束。"],lian:["🔗","3D 连连看","点两张相同图案的牌，用不超过两个转折点的折线连起来即可消除；连线可以走空位和牌阵外圈，无解会自动重排。选一个难度随机发牌："],endless:["♾️","无尽模式","限时挑战，牌堆见底自动补牌，比较总得分。"],custom:["🛠️","自定义","自己定牌面种类、张数、盖牌率、初始金币和道具价格。"]}[t];if(!e)return;t==="classic"||t==="memory"?this.renderChallengeBox(t):(this.dom.setupExtra.innerHTML="",this.dom.setupExtra.classList.add("hidden")),this.dom.setupEmoji.textContent=e[0],this.dom.setupTitle.textContent=e[1],this.dom.setupDesc.textContent=e[2];const i=this.dom.setupOptions;if(i.innerHTML="",t==="tetris"){this.renderTetrisSetup(i);return}if(t==="game2048"){this.renderG2048Setup(i);return}if(t==="stack"){this.renderStackSetup(i);return}if(t==="match"||t==="classic"||t==="memory"||t==="lian"){i.className="setup-options setup-diffs";const s=Object.keys(t==="match"?vr:t==="classic"?Su:t==="memory"?Eu:Tu);for(const r of s){const a=t==="match"?r:`${t}-${r}`,l=t==="match"?xa(r):t==="classic"?Nh(a):t==="memory"?kh(a):Bh(a),c=this.best[a],h=t==="match"?Vy(l):t==="classic"?Yy(l):t==="memory"?jy(l):Ky(l),d=zt("button","setup-card");d.innerHTML=`
          <span class="setup-card-head">
            <span class="setup-card-emoji">${l.emoji}</span>
            <b>${l.short||l.name}</b>
            <span class="setup-card-best">${c!=null?`🏆 最快 ${me(c)}`:"尚未通关"}</span>
          </span>
          <span class="setup-card-desc">${l.desc}</span>
          <span class="setup-card-meta">${h}</span>`,d.onclick=()=>this.start(a),i.appendChild(d)}if(t==="match"){const r=zt("div","setup-submodes");r.innerHTML='<div class="setup-sub-label">更多三消玩法</div><div class="setup-sub-grid"></div>';const a=r.querySelector(".setup-sub-grid"),l=zt("button","setup-card setup-subcard");l.innerHTML=`
          <span class="setup-card-head">
            <span class="setup-card-emoji">♾️</span>
            <b>无尽模式</b>
            <span class="setup-card-best">${this.bestEndless>0?`🏆 最高分 ${this.bestEndless}`:"尚无记录"}</span>
          </span>
          <span class="setup-card-desc">10 分钟限时，每消除 +3 秒；牌堆见底自动补牌，波次越高牌量越多（最高 360 张）、落牌区扩大，种类与盖牌率随机变化，牌堆里还会掉落金币与道具</span>
          <span class="setup-card-meta">点击直接开始挑战</span>`,l.onclick=()=>this.start("endless");const c=zt("button","setup-card setup-subcard");c.innerHTML=`
          <span class="setup-card-head">
            <span class="setup-card-emoji">🛠️</span>
            <b>自定义</b>
            <span class="setup-card-best">调整规则</span>
          </span>
          <span class="setup-card-desc">自己定牌面种类、总张数、盖牌率、初始金币，以及四个道具的价格或禁用</span>
          <span class="setup-card-meta">${Dh(this.custom,Te().length)}</span>`,c.onclick=()=>this.openCustom(),a.append(l,c),i.appendChild(r)}if(t==="classic"||t==="memory"||t==="lian"){const r=this.levelProgress[t],a=Object.keys(r.best).length,l=zt("div","setup-submodes");l.innerHTML='<div class="setup-sub-label">闯关模式</div><div class="setup-sub-grid"></div>';const c=zt("button","setup-card setup-subcard");c.innerHTML=`
          <span class="setup-card-head">
            <span class="setup-card-emoji">🗺️</span>
            <b>关卡挑战 · ${Ei} 关</b>
            <span class="setup-card-best">${a>0?`已通关 ${a} 关`:"尚未通关"}</span>
          </span>
          <span class="setup-card-desc">固定牌阵、难度递增，通关解锁下一关；每关金币从 0 开始，消除得币（仅本局内使用），可花金币使用提示 / 撤销道具</span>
          <span class="setup-card-meta">解锁至第 ${r.unlocked} 关 · 💡 提示 ${Pn.hint.cost} 金币 · ↩ 撤销 ${Pn.undo.cost} 金币</span>`,c.onclick=()=>this.openLevels(t),l.querySelector(".setup-sub-grid").appendChild(c),i.appendChild(l)}return}if(t==="endless"){const n=Uh();i.className="setup-options",i.innerHTML=`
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
        <div class="setup-custom-meta">${Dh(this.custom,Te().length)}</div>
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
          <input type="number" id="challenge-seconds" min="${bi.minSeconds}" max="${bi.maxSeconds}" step="10" inputmode="numeric" value="${i.seconds}" />
          秒 <b id="challenge-preview">${me(i.seconds)}</b>
        </label>
        <p class="challenge-note">开启后需在限定时间内完成，时间归零即失败；${t==="classic"?"点被压住的牌":"翻错一对牌"}会让倒计时短暂加快。</p>
      </div>`;const n=e.querySelector(".challenge-box"),s=e.querySelector("#challenge-enabled"),r=e.querySelector("#challenge-seconds"),a=e.querySelector("#challenge-preview");s.onchange=()=>{i.enabled=s.checked,n.classList.toggle("off",!i.enabled),Sa(this.challenge)};const l=()=>{const c=Math.round(Number(r.value)),h=Number.isFinite(c)?Math.max(bi.minSeconds,Math.min(bi.maxSeconds,c)):bi.defaultSeconds;i.seconds=h,r.value=h,a.textContent=me(h),Sa(this.challenge)};r.addEventListener("input",()=>{const c=Math.round(Number(r.value));Number.isFinite(c)&&c>=bi.minSeconds&&c<=bi.maxSeconds&&(i.seconds=c,a.textContent=me(c),Sa(this.challenge))}),r.addEventListener("change",l)}updateSoundBtn(){const t=k("#btn-sound");t&&(t.textContent=this.audio.muted?"🔇 音效：关":"🔊 音效：开",t.classList.toggle("on",!this.audio.muted));const e=k("#pref-sfx-enabled");e&&(e.checked=!this.audio.muted);const i=k("#pref-sfx-volume");i&&(i.value=Math.round(this.audio.sfxVolume*100));const n=k("#sfx-volume-val");n&&(n.textContent=`${Math.round(this.audio.sfxVolume*100)}%`),this.updateVibrateBtn()}updateVibrateBtn(){var s;const t=k("#btn-vibrate");if(!t)return;const e=typeof navigator<"u"&&typeof navigator.vibrate=="function",i=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches;t.classList.toggle("hidden",!(e&&i));const n=!!((s=this.prefs)!=null&&s.vibrate);t.textContent=n?"📳 震动：开":"📴 震动：关",t.classList.toggle("on",n)}openCustom(){this.renderCustomForm(),this.dom.customModal.classList.remove("hidden")}closeCustom(){this.dom.customModal.classList.add("hidden")}renderCustomForm(){const t=bs(this.custom);k("#custom-kinds").value=t.kinds,k("#custom-total").value=t.total,k("#custom-coins").value=t.coins,k("#custom-hidden").value=Math.round(t.hidden*100);const e=k("#custom-tools");e.innerHTML="";for(const i of Ll){const n=ps[i],s=zt("div","ctool"),r=zt("span","ctool-name",`<span class="icon">${n.icon}</span>${n.name}`),a=zt("label","ctool-price",`价格 <input type="number" min="0" max="${wi.priceMax}" step="1" inputmode="numeric" />`),l=a.querySelector("input");l.dataset.tool=i,l.value=t.prices[i];const c=zt("label","ctool-on",'<input type="checkbox" /> 启用'),h=c.querySelector("input");h.dataset.tool=i,h.checked=!t.disabled.includes(i),s.append(r,a,c),e.appendChild(s)}this.updateCustomPreview()}readCustomForm(){const t={};Ee("#custom-tools .ctool-price input").forEach(i=>{t[i.dataset.tool]=i.value});const e=Ee("#custom-tools .ctool-on input").filter(i=>!i.checked).map(i=>i.dataset.tool);return bs({kinds:k("#custom-kinds").value,total:k("#custom-total").value,coins:k("#custom-coins").value,hidden:Number(k("#custom-hidden").value)/100,prices:t,disabled:e})}updateCustomPreview(){const t=this.readCustomForm(),e=Te().length,i=Il(t,e);k("#custom-hidden-val").textContent=`${Math.round(t.hidden*100)}%`;const n=e>0&&i.kinds<t.kinds?`（当前可用图案只有 ${e} 种，本局按 ${i.kinds} 种）`:"";k("#custom-note").textContent=`实际 ${i.kinds} 种 × 每种 ${i.perKind} 张 = ${i.total} 张（每种牌必须是 3 的倍数才能全部凑成三张，张数会自动就近整理）${n}`}commitCustomForm(){this.custom=this.readCustomForm(),Ma(this.custom),this.renderCustomForm(),this.refreshMenu()}resetCustom(){this.custom=bs(Mu),Ma(this.custom),this.renderCustomForm(),this.refreshMenu()}startCustom(){this.custom=this.readCustomForm(),Ma(this.custom),this.refreshMenu(),this.start("custom")}openSettings(){this.audio.ensure(),this.renderSettings(),this.switchSettingsTab(this.settingsTab||"faces"),this.dom.settings.classList.remove("hidden")}closeSettings(){this.dom.settings.classList.add("hidden")}switchSettingsTab(t){const e=Ee("#modal-settings .settings-pane"),i=e.some(n=>n.dataset.pane===t);this.settingsTab=i?t:"faces",Ee("#settings-tabs .settings-tab").forEach(n=>n.classList.toggle("on",n.dataset.tab===this.settingsTab)),e.forEach(n=>n.classList.toggle("hidden",n.dataset.pane!==this.settingsTab))}renderPrefControls(){const t=(r,a)=>{const l=k(r);l&&(l.checked=!!a)};t("#pref-sfx-enabled",!this.audio.muted),t("#pref-bgm-enabled",this.prefs.bgmEnabled),t("#pref-vibrate",this.prefs.vibrate);const e=k("#pref-sfx-volume");e&&(e.value=Math.round(this.audio.sfxVolume*100));const i=k("#sfx-volume-val");i&&(i.textContent=`${Math.round(this.audio.sfxVolume*100)}%`);const n=k("#pref-bgm-volume");n&&(n.value=Math.round(this.prefs.bgmVolume*100));const s=k("#bgm-volume-val");s&&(s.textContent=`${Math.round(this.prefs.bgmVolume*100)}%`)}renderThemeCards(){const t=k("#theme-grid");if(!t)return;t.innerHTML="";for(const i of xr){const n=zt("button","theme-card"+(i.id===this.prefs.theme?" on":""));n.dataset.theme=i.id;const s=zt("span","theme-swatch");s.style.background=i.swatch;const r=zt("b");r.textContent=`${i.emoji} ${i.name}`;const a=zt("em");a.textContent=i.desc;const l=zt("small");l.textContent=`音效：${i.sfxDesc} · BGM《${i.bgm}》`,n.append(s,r,a,l),n.onclick=()=>{this.audio.ensure(),this.applyTheme(i.id),this.updateBgmStatus(),this.toast(`已切换牌桌主题：${i.name}`)},t.appendChild(n)}const e=k("#theme-note");if(e){const i=so[this.prefs.theme]||xr[0];e.textContent=`当前主题：${i.name} · 音效「${i.sfxDesc}」 · 主题内置 BGM《${i.bgm}》`}}renderBgmList(){const t=k("#bgm-list");if(t){if(t.innerHTML="",!this.bgmTracks.length){const e=zt("div","bgm-empty");e.textContent="还没有上传 BGM，当前播放主题内置音乐",t.appendChild(e);return}this.bgmTracks.forEach((e,i)=>{const n=zt("div","bgm-track"+(this.isTrackPlaying(e)?" playing":""));n.dataset.id=e.id;const s=zt("button","bgm-play");s.type="button",s.title="点击播放";const r=zt("span","bgm-index");r.textContent=String(i+1);const a=zt("span","bgm-meta"),l=zt("span","bgm-name");l.textContent=e.name;const c=zt("span","bgm-size");c.textContent=`${TS(e.size)} · 点击播放`,a.append(l,c),s.append(r,a),s.onclick=()=>{this.audio.ensure(),this.audio.bgm.playIndex(i),this.updateBgmStatus()};const h=zt("button","bgm-del");h.type="button",h.textContent="删除",h.onclick=()=>this.deleteBgm(e.id),n.append(s,h),t.appendChild(n)})}}async uploadBgm(t){const e=[...t.target.files||[]];if(t.target.value="",!e.length)return;const i=e.filter(n=>n.type&&n.type.startsWith("audio/")||/\.(mp3|m4a|ogg|wav|aac|flac)$/i.test(n.name));if(!i.length){this.toast("请选择 MP3 等音频文件");return}try{const n=await SS(i);for(const s of n)this.bgmTracks.push(this.trackFromRecord(s));this.audio.bgm.setTracks(this.bgmTracks),this.audio.ensure(),this.renderBgmList(),this.updateBgmStatus(),this.toast(`已添加 ${n.length} 首 BGM，保存在本地浏览器`)}catch{this.toast("BGM 保存失败，可能是浏览器存储空间不足")}}async deleteBgm(t){try{await wS(t)}catch{}const e=this.bgmTracks.findIndex(i=>i.id===t);if(e>=0){const[i]=this.bgmTracks.splice(e,1);try{URL.revokeObjectURL(i.url)}catch{}}this.audio.bgm.setTracks(this.bgmTracks),this.audio.ensure(),this.renderBgmList(),this.updateBgmStatus(),this.toast("已删除 BGM")}renderSettings(){const t=this.dom.chipGrid;t.innerHTML="";const e=Du();for(const s of e){const r=Nu(s),a=zt("button","chip"+(r?"":" off"));if(a.style.backgroundImage=`url(${Un(s)})`,a.title=s.label+(Wh(s)?"（自定义，点击 ✕ 删除）":""),a.onclick=l=>{l.stopPropagation(),c_(s),this.renderSettings()},Wh(s)){const l=zt("span","del","✕");l.onclick=c=>{c.stopPropagation(),u_(s.id),this.renderSettings()},a.appendChild(l)}t.appendChild(a)}const i=Te().length,n=Object.keys(vr).map(s=>`${vr[s].name} ${xa(s).kinds}`).join(" · ");this.dom.poolInfo.textContent=`已启用 ${i} / ${e.length} 种 · 三消需要：${n}（不足时自动减少；经典和无尽按可用数量自动适配）`+(this.state==="playing"||this.state==="paused"?" · 牌面设置下一局生效":""),this.renderBacks(),this.renderPrefControls(),this.renderThemeCards(),this.renderBgmList(),this.updateBgmStatus(),this.refreshMenu()}renderBacks(){const t=this.dom.backGrid;t.innerHTML="";const e=m_(),i=(n,s,r)=>{const a=zt("button","back-chip"+(n.id===e?" on":""));if(a.style.backgroundImage=`url(${jh(n)})`,a.title=s,a.onclick=()=>this.selectBack(n.id),r){const l=zt("span","del","✕");l.onclick=c=>{c.stopPropagation(),__(n.id),this.applyBack(),this.renderBacks()},a.appendChild(l)}t.appendChild(a)};for(const n of Pu)i({kind:"builtin",id:n.id},n.name,!1);for(const n of g_())i({kind:"image",id:n.id,image:n.image},"自定义牌背",!0)}selectBack(t){v_(t),this.applyBack(),this.renderBacks()}applyBack(){this.back=ir(),this.board.atlas&&this.board.atlas.redrawBack(this.back)}async uploadBack(t){var i;const e=(i=t.target.files)==null?void 0:i[0];if(e){try{const n=await b_(e);this.selectBack(n.id)}catch{this.toast("图片读取失败")}t.target.value=""}}addCustom(){const t=this.dom.customLabel,e=t.value.trim();if(!e){this.toast("请输入文字或表情");return}if([...e].length>4){this.toast("最多 4 个字符");return}h_(e,this.customColor),t.value="",this.renderSettings()}async uploadImage(t){var i;const e=(i=t.target.files)==null?void 0:i[0];if(e){try{await M_(e),this.renderSettings()}catch{this.toast("图片读取失败")}t.target.value=""}}renderColorSwatches(){const t=this.dom.customColors;t.innerHTML="";for(const e of Vh){const i=zt("button","swatch"+(e===this.customColor?" on":""));i.style.background=e,i.onclick=()=>{this.customColor=e,this.renderColorSwatches()},t.appendChild(i)}}renderTetrisSetup(t){var i;const e=((i=this.stats.modes.tetris)==null?void 0:i.bestScore)||0;t.className="setup-options",t.innerHTML=`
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
      </div>`,k("#btn-tetris-settings",t).onclick=()=>this.openTetrisSettings(),t.querySelectorAll("[data-start-tetris]").forEach(n=>{n.onclick=()=>{this.capturingKey=null,this.start("tetris")}}),this.syncTetrisSetupUi()}openTetrisSettings(){this.capturingKey=null,this.tetrisSettingsTab="play",this.renderTetrisSettingsModal(),this.dom.tetrisSettingsModal.classList.remove("hidden");const t=this.dom.tetrisSettingsModal.querySelector(".panel");t&&(t.scrollTop=0),this.syncTetrisSetupUi()}switchTetrisSettingsTab(t){if(t!=="play"&&t!=="keys")return;this.capturingKey=null,this.tetrisSettingsTab=t;const e=this.dom.tetrisSettingsBody;if(!e)return;Ee(".tetris-tabs .settings-tab",e).forEach(n=>n.classList.toggle("on",n.dataset.ttab===t)),Ee(".tetris-tab-pane",e).forEach(n=>n.classList.toggle("hidden",n.dataset.tpane!==t)),this.refreshKeybindButtons();const i=this.dom.tetrisSettingsModal.querySelector(".panel");i&&(i.scrollTop=0)}closeTetrisSettings(t=!1){this.capturingKey=null,this.refreshKeybindButtons(),this.dom.tetrisSettingsModal.classList.add("hidden"),this.syncTetrisSetupUi(),t&&(this.audio.play("pick"),this.toast("俄罗斯方块设置已保存",1400))}renderTetrisSettingsModal(){const t=this.dom.tetrisSettingsBody;if(!t)return;const e=Te(),i=new Set(Js(this.tetrisSettings,e).map(h=>h.id)),n=this.tetrisSettingsTab==="keys"?"keys":"play";t.innerHTML=`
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
              <input id="tetris-grow-step" type="number" min="${vs}" max="${ys}" step="10" inputmode="numeric" />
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
      </div>`,Ee(".tetris-tabs .settings-tab",t).forEach(h=>{h.onclick=()=>this.switchTetrisSettingsTab(h.dataset.ttab)});const s=k("#tetris-pool-grid",t);e.length||(s.innerHTML='<p class="tetris-pool-empty">当前没有启用的牌面，请先在「⚙ 设置 → 牌面」中启用至少一种。</p>');for(const h of e){const d=document.createElement("button");d.type="button",d.className="chip"+(i.has(h.id)?"":" off"),d.dataset.pid=h.id,d.title=h.label,d.style.backgroundImage=`url(${Un(h)})`,d.onclick=()=>{const u=new Set(Js(this.tetrisSettings,e).map(f=>f.id));if(u.has(h.id)){if(u.size<=1){this.toast("至少保留 1 种牌面",1200);return}u.delete(h.id),d.classList.add("off")}else u.add(h.id),d.classList.remove("off");this.commitTetrisSettings({patterns:[...u]})},s.appendChild(d)}const r=k("#tetris-grow",t),a=k("#tetris-start-kinds",t),l=k("#tetris-grow-step",t);r.onchange=()=>this.commitTetrisSettings({grow:r.checked}),a.onchange=()=>{const h=Number(a.value),d=Math.max(1,Js(this.tetrisSettings,Te()).length),u=Number.isFinite(h)?Math.max(1,Math.min(d,Math.round(h))):this.tetrisSettings.startKinds;this.commitTetrisSettings({startKinds:u})},l.onchange=()=>{const h=Number(l.value),d=Number.isFinite(h)?Math.max(vs,Math.min(ys,Math.round(h))):this.tetrisSettings.growStep;this.commitTetrisSettings({growStep:d})};const c=k("#tetris-keys",t);for(const h of Lr){const d=document.createElement("div");d.className="tetris-key-row";const u=document.createElement("span");u.className="tetris-key-name",u.textContent=`${h.icon} ${h.name}`;const f=document.createElement("button");f.type="button",f.className="keybind-btn",f.dataset.act=h.id,f.onclick=()=>this.beginKeyCapture(h.id),d.append(u,f),c.appendChild(d)}k("#btn-tetris-keys-reset",t).onclick=()=>{this.capturingKey=null,this.commitTetrisSettings({keys:{...uo}}),this.toast("键位已恢复默认",1200)},k("#btn-tetris-reset",t).onclick=()=>{this.capturingKey=null,this.commitTetrisSettings({patterns:null,grow:_r.grow,startKinds:_r.startKinds,growStep:_r.growStep,keys:{...uo}}),this.renderTetrisSettingsModal(),this.toast("已恢复俄罗斯方块默认设置",1400)},k("#btn-tetris-save",t).onclick=()=>this.closeTetrisSettings(!0),this.syncTetrisSetupUi()}syncTetrisSetupUi(){const t=this.dom.tetrisSettingsBody,e=Te(),n=Js(this.tetrisSettings,e).length,s=t?k("#tetris-pool-note",t):null;if(s){const v=n<=1?"只有 1 种，非常容易":n<=3?"很少，比较容易":n<=5?"适中":n<=8?"偏多，偏难":"很多，很难";s.textContent=`已启用 ${n} / ${e.length} 种 · ${v}`}const r=t?k("#tetris-grow",t):null,a=t?k("#tetris-start-kinds",t):null,l=t?k("#tetris-grow-step",t):null,c=t?k("#tetris-grow-note",t):null,h=!!this.tetrisSettings.grow,d=Math.max(1,n),u=Math.min(d,Math.max(1,this.tetrisSettings.startKinds||1)),f=Math.max(vs,Math.min(ys,Math.round(Number(this.tetrisSettings.growStep)||Ss)));r&&(r.checked=h),a&&(a.max=String(d),a.disabled=!h,(document.activeElement!==a||Number(a.value)!==u)&&(a.value=String(u))),l&&(l.min=String(vs),l.max=String(ys),l.disabled=!h,(document.activeElement!==l||Number(l.value)!==f)&&(l.value=String(f)));const g=k("#tetris-setup-summary",this.dom.setupOptions||document);if(g){const v=n<=1?"非常容易":n<=3?"比较容易":n<=5?"适中":n<=8?"偏难":"很难";g.textContent=h?`当前设置：已启用 ${n} 种牌面（${v}）· 随分数成长：起始 ${u} 种，每 ${f} 分增加 1 种，最多 ${n} 种`:`当前设置：已启用 ${n} 种牌面（${v}）· 固定牌面，未开启随分数成长`}c&&(d<=1?c.textContent="只启用了 1 种牌面，开启后也没有更多牌面可增加。":h?u>=n?c.textContent=`起始已是全部 ${n} 种；多启用几种牌面后，随分数才会继续增加。`:c.textContent=`开局先用 ${u} 种，每得 ${f} 分增加 1 种，最多加到 ${n} 种。`:c.textContent=`未开启：本局直接使用全部 ${n} 种已启用牌面。`),this.refreshKeybindButtons(),this.updateTetrisKeyHints()}commitTetrisSettings(t){const e={...this.tetrisSettings,...t,keys:t.keys?{...this.tetrisSettings.keys,...t.keys}:this.tetrisSettings.keys};this.tetrisSettings=dc(e),Ub(this.tetrisSettings),this.syncTetrisSetupUi()}refreshKeybindButtons(){const t=Ee(".keybind-btn");for(const e of t){const i=e.dataset.act;this.capturingKey===i?(e.textContent="按新键…",e.classList.add("listening")):(e.textContent=Gi(this.tetrisSettings.keys[i]),e.classList.remove("listening"))}}beginKeyCapture(t){this.capturingKey=t,document.activeElement&&typeof document.activeElement.blur=="function"&&document.activeElement.blur(),this.refreshKeybindButtons()}endKeyCapture(){this.capturingKey&&(this.capturingKey=null,this.refreshKeybindButtons())}updateTetrisKeyHints(){const t=this.tetrisSettings.keys,e=Gi(t.left),i=Gi(t.right),n=Gi(t.down),s=Gi(t.up),r=Gi(t.rotate),a=k("#tetris-key-hint");a&&(a.textContent=`${e} ${i} 移动 · ${n} 下落一格 · ${s} 直接落底 · ${r} 切换形状方向 · Esc 暂停`);const l=k(".tetris-key-rule");l&&(l.textContent=`桌面：${e} ${i} 移动、${n} 下落一格、${s} 直接落底、${r} 切换形状方向`);const c={"tetris-btn-left":`左移 (${e})`,"tetris-btn-right":`右移 (${i})`,"tetris-btn-down":`下落一格 (${n})`,"tetris-btn-up":`直接落底 (${s})`,"tetris-btn-switch":`切换形状方向 (${r})`};for(const[h,d]of Object.entries(c)){const u=document.getElementById(h);u&&(u.title=d)}}onTetrisPatternsChange(t){var i;if(!t||!((i=t.added)!=null&&i.length))return;const e=t.added.map(n=>n.label).join(" ");this.audio.play("coin"),this.vibrate(12),this.toast(`分数提升！牌面增加到 ${t.total} 种（+${e}）`,1600)}bindUI(){Ee("#menu [data-mode]").forEach(A=>A.onclick=()=>{A.dataset.mode==="more"?this.openMore():this.openSetup(A.dataset.mode)}),k("#btn-setup-back").onclick=()=>this.setupBack();const t=k("#btn-more-back");t&&(t.onclick=()=>this.backHome());const e=k("#btn-lian-hint");e&&(e.onclick=()=>this.lianHint());const i=k("#btn-level-hint");i&&(i.onclick=()=>this.useLevelHint());const n=k("#btn-level-undo");n&&(n.onclick=()=>this.useLevelUndo());const s=k("#btn-next-level");s&&(s.onclick=()=>{this.levelInfo&&this.start(`${this.levelInfo.mode}-level-${this.levelInfo.n+1}`)});const r=k("#btn-close-levels");r&&(r.onclick=()=>this.closeLevels());const a=k("#modal-levels");a&&a.addEventListener("pointerdown",A=>{A.target===a&&this.closeLevels()});const l=k("#btn-open-ufo");l&&(l.onclick=()=>this.openUfoSkins());const c=k("#btn-close-ufo");c&&(c.onclick=()=>this.closeUfoSkins()),this.dom.ufoModal&&this.dom.ufoModal.addEventListener("pointerdown",A=>{A.target===this.dom.ufoModal&&this.closeUfoSkins()});for(const A of["#custom-kinds","#custom-total","#custom-coins","#custom-hidden"]){const D=k(A);D.addEventListener("input",()=>this.updateCustomPreview()),D.addEventListener("change",()=>this.commitCustomForm())}k("#custom-tools").addEventListener("input",()=>this.updateCustomPreview()),k("#custom-tools").addEventListener("change",()=>this.commitCustomForm()),k("#btn-custom-default").onclick=()=>this.resetCustom(),k("#btn-custom-cancel").onclick=()=>this.closeCustom(),k("#btn-custom-start").onclick=()=>this.startCustom(),k("#btn-pause").onclick=()=>this.pause();const h=k("#btn-tetris-pause");h&&(h.onclick=()=>this.pause());const d=k("#btn-g2048-pause");d&&(d.onclick=()=>this.pause());const u=k("#btn-stack-pause");u&&(u.onclick=()=>this.pause());const f=k("#g2048-undo");f&&(f.onclick=()=>this.game2048Undo());const g=k("#btn-g2048-undo");g&&(g.onclick=()=>this.game2048Undo());const v=k("#btn-close-g2048-settings");v&&(v.onclick=()=>this.closeG2048Settings(!1)),this.dom.game2048SettingsModal&&this.dom.game2048SettingsModal.addEventListener("pointerdown",A=>{A.target===this.dom.game2048SettingsModal&&this.closeG2048Settings(!1)});const m=(A,D)=>{const F=k(A);F&&(F.onclick=()=>this.tetrisInput(D))};m("#tetris-btn-left","left"),m("#tetris-btn-right","right"),m("#tetris-btn-down","down"),m("#tetris-btn-up","up"),m("#tetris-btn-switch","rotate"),k("#btn-resume").onclick=()=>this.resume(),k("#btn-restart").onclick=()=>this.restart(),k("#btn-quit").onclick=()=>this.toMenu(),k("#btn-open-settings").onclick=()=>this.openSettings();const p=k("#btn-close-tetris-settings");p&&(p.onclick=()=>this.closeTetrisSettings(!1)),this.dom.tetrisSettingsModal&&this.dom.tetrisSettingsModal.addEventListener("pointerdown",A=>{A.target===this.dom.tetrisSettingsModal&&this.closeTetrisSettings(!1)}),k("#btn-pause-settings").onclick=()=>this.openSettings(),k("#btn-close-settings").onclick=()=>this.closeSettings();const y=k("#btn-close-settings-top");y&&(y.onclick=()=>this.closeSettings()),Ee("#settings-tabs .settings-tab").forEach(A=>A.onclick=()=>this.switchSettingsTab(A.dataset.tab));const x=k("#pref-sfx-enabled");x&&(x.onchange=()=>{this.audio.ensure(),this.audio.setMuted(!x.checked),this.updateSoundBtn()});const _=k("#pref-sfx-volume");_&&(_.oninput=()=>{const A=Number(_.value)/100;this.prefs.sfxVolume=Math.max(0,Math.min(1,A)),this.audio.setSfxVolume(this.prefs.sfxVolume),this.savePrefs();const D=k("#sfx-volume-val");D&&(D.textContent=`${Math.round(this.prefs.sfxVolume*100)}%`)});const R=k("#pref-bgm-enabled");R&&(R.onchange=()=>{this.audio.ensure(),this.prefs.bgmEnabled=R.checked,this.audio.bgm.setEnabled(this.prefs.bgmEnabled),this.savePrefs(),this.updateBgmStatus(),this.toast(this.prefs.bgmEnabled?"背景音乐已开启":"背景音乐已关闭")});const T=k("#pref-bgm-volume");T&&(T.oninput=()=>{const A=Number(T.value)/100;this.prefs.bgmVolume=Math.max(0,Math.min(1,A)),this.audio.bgm.setVolume(this.prefs.bgmVolume),this.savePrefs();const D=k("#bgm-volume-val");D&&(D.textContent=`${Math.round(this.prefs.bgmVolume*100)}%`)});const C=k("#pref-vibrate");C&&(C.onchange=()=>{this.prefs.vibrate=C.checked,this.savePrefs(),this.updateVibrateBtn(),this.prefs.vibrate&&this.vibrate(20),this.toast(this.prefs.vibrate?"震动反馈已开启":"震动反馈已关闭")});const I=k("#btn-vibrate");I&&(I.onclick=()=>{this.audio.ensure(),this.prefs.vibrate=!this.prefs.vibrate,this.savePrefs(),this.updateVibrateBtn();const A=k("#pref-vibrate");A&&(A.checked=this.prefs.vibrate),this.prefs.vibrate&&this.vibrate(20),this.toast(this.prefs.vibrate?"震动反馈已开启":"震动反馈已关闭")});const w=k("#btn-upload-bgm"),M=k("#file-upload-bgm");w&&M&&(w.onclick=()=>M.click(),M.onchange=A=>this.uploadBgm(A)),k("#btn-open-stats").onclick=()=>this.openStats(),k("#btn-close-stats").onclick=()=>this.closeStats();const L=k("#btn-close-stats-top");L&&(L.onclick=()=>this.closeStats()),k("#btn-reset-stats").onclick=()=>this.resetStatsConfirm(),k("#btn-sound").onclick=()=>{this.audio.ensure(),this.audio.setMuted(!this.audio.muted),this.updateSoundBtn()},k("#btn-again").onclick=()=>this.restart(),k("#btn-menu").onclick=()=>this.toMenu(),k("#btn-revive").onclick=()=>this.revive(),k("#btn-cancel-tool").onclick=()=>this.cancelTool(),this.dom.tools.forEach(A=>A.onclick=()=>this.useTool(A.dataset.tool)),k("#btn-add-custom").onclick=()=>this.addCustom(),k("#btn-upload").onclick=()=>k("#file-upload").click(),k("#file-upload").onchange=A=>this.uploadImage(A),k("#btn-reset-patterns").onclick=()=>{x_(),this.applyBack(),this.renderSettings()},k("#btn-upload-back").onclick=()=>k("#file-upload-back").click(),k("#file-upload-back").onchange=A=>this.uploadBack(A),this.dom.customLabel.addEventListener("keydown",A=>{A.key==="Enter"&&this.addCustom()});const H=this.dom.canvas;H.addEventListener("pointerdown",A=>{this.down={x:A.clientX,y:A.clientY},this.audio.ensure()}),H.addEventListener("pointerup",A=>{if(!this.down)return;const D=Math.hypot(A.clientX-this.down.x,A.clientY-this.down.y);this.down=null,D<12&&this.onTap(A.clientX,A.clientY)}),H.addEventListener("pointermove",A=>{this.pointer={x:A.clientX,y:A.clientY},this.pointerDirty=!0}),H.addEventListener("pointerleave",()=>{this.pointer=null,this.board.setHovered(null)}),window.addEventListener("resize",()=>{this.layoutSlot(),this.updateOrientationHint(),this.updateVibrateBtn(),this.mode==="tetris"&&this.tetris&&this.tetris.layout(),this.mode==="game2048"&&this.game2048&&this.game2048.layout(),this.mode==="stack"&&this.stack&&this.stack.layout(),clearTimeout(this.resizeTimer),this.resizeTimer=setTimeout(()=>this.onResizeSettled(),350)}),window.addEventListener("orientationchange",()=>{setTimeout(()=>this.updateOrientationHint(),150)}),document.addEventListener("pointerdown",A=>{if(!this.capturingKey)return;const D=A.target;D&&typeof D.closest=="function"&&D.closest(".keybind-btn")||this.endKeyCapture()},!0),window.addEventListener("keydown",A=>{if(this.capturingKey){A.preventDefault();const D=this.capturingKey,F=A.code;if(F==="Escape"){this.endKeyCapture();return}if(!Qu(F))return;const N=Lr.find(K=>K.id!==D&&this.tetrisSettings.keys[K.id]===F);if(N){this.toast(`「${Gi(F)}」已经绑定给「${N.name}」，请换一个按键`,1600),this.endKeyCapture();return}const X=Lb[D],V=Gi(this.tetrisSettings.keys[D]);this.capturingKey=null,this.commitTetrisSettings({keys:{[D]:F}}),this.toast(`${X.icon} ${X.name}：${V} → ${Gi(F)}`,1400);return}if(A.key==="Escape"){this.activeTool?this.cancelTool():this.state==="playing"?this.pause():this.dom.settings.classList.contains("hidden")?this.dom.statsModal.classList.contains("hidden")?this.dom.levelsModal&&!this.dom.levelsModal.classList.contains("hidden")?this.closeLevels():this.dom.ufoModal&&!this.dom.ufoModal.classList.contains("hidden")?this.closeUfoSkins():this.dom.customModal.classList.contains("hidden")?this.dom.tetrisSettingsModal&&!this.dom.tetrisSettingsModal.classList.contains("hidden")?this.closeTetrisSettings():this.dom.game2048SettingsModal&&!this.dom.game2048SettingsModal.classList.contains("hidden")?this.closeG2048Settings():this.state==="paused"?this.resume():this.state==="menu"&&this.inMore?this.backHome():this.state==="menu"&&this.setupMode&&this.setupBack():this.closeCustom():this.closeStats():this.closeSettings();return}if(this.mode==="game2048"&&this.state==="playing"){if(A.code==="KeyZ"){A.preventDefault(),this.game2048Undo();return}const F={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",KeyA:"left",KeyD:"right",KeyW:"up",KeyS:"down"}[A.code];F&&(A.preventDefault(),this.game2048Input(F));return}if(this.mode==="stack"&&this.state==="playing"){(A.code==="Space"||A.code==="Enter"||A.code==="ArrowDown")&&(A.preventDefault(),A.repeat||this.stackDrop());return}if(this.mode==="tetris"&&this.state==="playing"){const D=this.tetrisSettings.keys,F=Object.keys(D).find(N=>D[N]===A.code);if(F){if(A.preventDefault(),F==="rotate"&&A.repeat)return;this.tetrisInput(F)}}})}}const Ba=o=>440*2**((o-69)/12),Oa={green:{name:"竹风小调",bpm:82,wave:"triangle",filter:0,noteDur:.32,noteGain:.115,steps:[72,null,76,79,76,null,74,72,69,null,72,74,76,null,72,null,72,76,79,81,79,76,74,null,72,null,69,72,74,76,72,null,79,null,81,84,81,79,76,null,74,null,76,79,76,74,72,null,69,72,74,76,74,72,69,null,67,null,69,72,74,72,69,null,67,null,72,74,76,74,72,69,67,null,69,72,74,null,72,null,69,72,76,79,76,74,72,null,69,null,67,69,72,null,69,null,72,null,76,79,76,null,74,76,72,null,74,76,79,null,76,null,72,76,79,81,79,76,74,76,72,null,69,72,74,76,72,null,79,81,84,81,79,76,74,null,76,null,74,72,69,null,72,null,74,72,69,67,69,72,74,76,72,null,69,72,72,null,null,null],bass:[48,null,null,null,55,null,null,null,45,null,null,null,52,null,null,null,41,null,null,null,48,null,null,null,43,null,null,null,50,null,null,null],bassWave:"sine",bassDur:.5,bassGain:.1,pads:[[48,55,64],[45,52,60],[41,48,57],[43,50,59]],padSpan:8,padWave:"sine",padGain:.024,padAttack:.45},wood:{name:"木韵古筝",bpm:66,wave:"triangle",filter:1500,noteDur:.42,noteGain:.135,steps:[62,null,65,67,69,null,67,65,62,null,65,67,69,67,65,null,63,null,65,67,69,null,72,69,67,null,65,62,62,null,null,null,69,null,72,74,72,69,67,null,65,null,67,69,72,null,69,null,67,null,65,67,69,67,65,62,63,null,65,63,62,null,null,null,74,null,72,69,67,null,65,67,69,null,72,74,72,null,69,null,67,null,69,67,65,67,62,null,60,null,62,65,67,null,65,null,62,null,65,67,69,null,72,69,67,65,67,69,72,69,67,null,65,null,63,65,62,null,60,62,65,null,63,62,62,null,null,null],bass:[50,null,null,null,null,null,null,null,46,null,null,null,null,null,null,null,41,null,null,null,null,null,null,null,48,null,null,null,null,null,null,null],bassWave:"sine",bassDur:.65,bassGain:.1,pads:[[50,57,62,65],[46,53,58,62],[41,48,53,57],[48,55,60,64]],padSpan:8,padWave:"sine",padGain:.026,padAttack:.6},night:{name:"夜场霓虹",bpm:88,wave:"sawtooth",filter:720,noteDur:.24,noteGain:.055,steps:[57,null,60,64,69,null,64,60,57,null,60,64,67,null,64,null,57,60,64,67,69,67,64,60,57,null,55,57,60,null,57,null,62,null,64,67,69,null,72,69,67,null,64,62,60,null,62,null,64,67,69,72,69,67,64,null,62,null,60,62,64,null,60,null,69,null,72,76,74,72,69,67,64,null,67,69,72,null,69,null,67,64,62,60,62,null,64,67,64,null,60,57,60,null,null,null,57,null,60,64,69,67,64,60,57,null,60,64,67,69,64,null,57,60,64,67,69,72,69,67,64,null,62,60,57,null,null,null,62,null,64,67,69,null,72,74,72,null,69,67,64,null,62,null,60,62,64,67,69,null,67,64,62,null,60,57,57,null,null,null],bass:[45,null,null,null,52,null,null,null,41,null,null,null,48,null,null,null,48,null,null,null,55,null,null,null,43,null,null,null,50,null,null,null],bassWave:"sine",bassDur:.45,bassGain:.11,pads:[[57,60,64],[53,57,60],[55,60,64],[55,59,62]],padSpan:8,padWave:"sine",padGain:.034,padAttack:.5}};class CS{constructor(t){this.fx=t,this.theme="green",this.enabled=!0,this.volume=.5,this.tracks=[],this.index=0,this.mode=null,this.timer=null,this.gain=null,this.step=0,this.nextTime=0,this.el=null,this.currentUrl=null,this.onChange=null,this.hidden=typeof document<"u"&&document.visibilityState==="hidden",typeof document<"u"&&document.addEventListener("visibilitychange",()=>{this.hidden=document.visibilityState==="hidden",this.refresh()})}setTheme(t){Oa[t]&&(this.theme=t,this.mode==="builtin"&&this.timer&&(this.stopBuiltin(),this.startBuiltin()),this.notify())}setEnabled(t){this.enabled=!!t,this.refresh(),this.notify()}setVolume(t){const e=Number(t);this.volume=Number.isFinite(e)?Math.max(0,Math.min(1,e)):.5,this.applyVolume()}applyVolume(){this.el&&(this.el.volume=this.volume),this.gain&&(this.gain.gain.value=this.volume)}setTracks(t){this.tracks=Array.isArray(t)?t:[],this.tracks.length?this.index>=this.tracks.length&&(this.index=0):this.index=0,this.currentUrl=null,this.refresh(),this.notify()}playIndex(t){this.tracks.length&&(this.index=(t%this.tracks.length+this.tracks.length)%this.tracks.length,this.currentUrl=null,this.enabled&&!this.hidden?(this.stopBuiltin(),this.mode="tracks",this.playTrackNow(!0)):this.refresh(),this.notify())}get currentTrack(){return this.tracks.length?this.tracks[this.index%this.tracks.length]:null}notify(){this.onChange&&this.onChange()}onContextRunning(){this.refresh(),this.notify()}refresh(){if(!this.enabled||this.hidden){this.stopBuiltin(),this.stopTrackPlayer();return}this.tracks.length?(this.stopBuiltin(),this.mode="tracks",this.startTrackPlayer()):(this.stopTrackPlayer(),this.mode="builtin",this.startBuiltin())}ensureAudioEl(){if(this.el)return;const t=new Audio;t.preload="auto",this.el=t,t.addEventListener("ended",()=>{this.tracks.length&&(this.index=(this.index+1)%this.tracks.length,this.currentUrl=null,this.playTrackNow(!0))});let e=0;t.addEventListener("playing",()=>{e=0}),t.addEventListener("error",()=>{!this.tracks.length||e>=this.tracks.length||(e++,this.index=(this.index+1)%this.tracks.length,this.currentUrl=null,this.playTrackNow(!0))})}startTrackPlayer(){if(!this.tracks.length)return;this.ensureAudioEl();const t=this.currentTrack;if(t&&(this.currentUrl!==t.url&&(this.currentUrl=t.url,this.el.src=t.url),this.el.volume=this.volume,this.el.paused)){const e=this.el.play();e&&e.catch&&e.catch(()=>{})}}playTrackNow(t=!1){if(!this.tracks.length)return;this.ensureAudioEl();const e=this.currentTrack;if(!e)return;if(this.currentUrl!==e.url)this.currentUrl=e.url,this.el.src=e.url;else if(t)try{this.el.currentTime=0}catch{}this.el.volume=this.volume;const i=this.el.play();i&&i.catch&&i.catch(()=>{})}stopTrackPlayer(){this.el&&!this.el.paused&&this.el.pause()}startBuiltin(){const e=this.fx.ctx;this.mode="builtin",!(!e||e.state!=="running"||!this.enabled||this.hidden||this.tracks.length)&&(this.timer||(this.gain||(this.gain=e.createGain(),this.gain.gain.value=this.volume,this.gain.connect(e.destination)),this.step=0,this.nextTime=e.currentTime+.08,this.timer=setInterval(()=>this.schedule(),100),this.schedule()))}stopBuiltin(){this.timer&&(clearInterval(this.timer),this.timer=null)}schedule(){const t=this.fx.ctx;if(!t||t.state!=="running"||!this.gain)return;const e=Oa[this.theme]||Oa.green,i=60/e.bpm/2;this.nextTime<t.currentTime-.3&&(this.nextTime=t.currentTime+.05);let n=0;for(;this.nextTime<t.currentTime+.35&&n++<8;)this.playStep(e,this.step,this.nextTime,i),this.step=(this.step+1)%e.steps.length,this.nextTime+=i}playStep(t,e,i,n){var a,l;const s=t.steps[e%t.steps.length];s!=null&&this.note(Ba(s),i,t.noteDur,t.noteGain,t.wave,t.filter);const r=(a=t.bass)==null?void 0:a[e%t.bass.length];if(r!=null&&this.note(Ba(r),i,t.bassDur,t.bassGain,t.bassWave,0),(l=t.pads)!=null&&l.length&&t.padSpan&&e%t.padSpan===0){const c=t.pads[Math.floor(e/t.padSpan)%t.pads.length],h=t.padSpan*n*1.04;for(const d of c)this.note(Ba(d),i,h,t.padGain,t.padWave||"sine",0,t.padAttack||.45)}}note(t,e,i,n,s,r,a=.025){const l=this.fx.ctx;if(!l||!this.gain)return;const c=l.createOscillator(),h=l.createGain();if(c.type=s,c.frequency.setValueAtTime(t,e),h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(n,e+Math.min(a,i*.4)),h.gain.exponentialRampToValueAtTime(1e-4,e+i),r){const d=l.createBiquadFilter();d.type="lowpass",d.frequency.value=r,c.connect(h).connect(d).connect(this.gain)}else c.connect(h).connect(this.gain);c.start(e),c.stop(e+i+.03)}}const Ln={green:{pitch:1,pick:{wave:"triangle",dur:.09,gain:.15,slide:260},match:{notes:[523,659,784],wave:"sine",dur:.16,gain:.16,step:.06},impact:{freq:170,wave:"triangle",dur:.16,gain:.22,slide:-90,noise:.09,notes:[784,1175],noteGain:.075,step:.045},coin:{notes:[1320,1760],wave:"square",gain:.06,dur:.07,lastDur:.14,step:.06},tool:{wave:"triangle",freq:880,dur:.08,gain:.12,slide:200},error:{wave:"square",freq:200,dur:.14,gain:.08},fail:{notes:[392,330,262,196],wave:"triangle",dur:.3,gain:.14,step:.16},win:{notes:[523,659,784,1047,784,1047,1319],wave:"triangle",dur:.25,gain:.14,step:.11},fireWave:"sawtooth",flipWave:"square",flipFrom:2e3,flipTo:600,noise:1,click:!1,echo:!1},wood:{pitch:.84,pick:{wave:"sine",dur:.1,gain:.17,slide:190},match:{notes:[392,523,659],wave:"triangle",dur:.2,gain:.15,step:.075},impact:{freq:130,wave:"triangle",dur:.18,gain:.22,slide:-70,noise:.1,notes:[660,990],noteGain:.08,step:.05},coin:{notes:[988,1319],wave:"triangle",gain:.1,dur:.09,lastDur:.16,step:.08},tool:{wave:"sine",freq:660,dur:.1,gain:.14,slide:160},error:{wave:"sine",freq:185,dur:.16,gain:.11},fail:{notes:[330,294,247,196],wave:"triangle",dur:.34,gain:.14,step:.17},win:{notes:[392,523,659,784,659,784,1047],wave:"triangle",dur:.26,gain:.14,step:.12},fireWave:"triangle",flipWave:"triangle",flipFrom:1500,flipTo:450,noise:.9,click:!0,echo:!1},night:{pitch:.78,pick:{wave:"sine",dur:.12,gain:.16,slide:120},match:{notes:[392,494,587],wave:"sine",dur:.26,gain:.15,step:.08},impact:{freq:110,wave:"sine",dur:.2,gain:.24,slide:-60,noise:.07,notes:[587,880],noteGain:.07,step:.05},coin:{notes:[1047,1319],wave:"sine",gain:.1,dur:.1,lastDur:.2,step:.07},tool:{wave:"sine",freq:740,dur:.12,gain:.13,slide:100},error:{wave:"sawtooth",freq:150,dur:.18,gain:.06},fail:{notes:[349,311,262,196],wave:"sine",dur:.38,gain:.14,step:.18},win:{notes:[440,554,659,880,659,880,1109],wave:"sine",dur:.3,gain:.14,step:.13},fireWave:"sawtooth",flipWave:"sine",flipFrom:1800,flipTo:500,noise:.8,click:!1,echo:!0}},Id={silver:{wave:"sine",freqs:[46,69,92],gains:[1,.35,.16],cutoff:220,level:.02,lfoRate:1.3,lfoDepth:.006},candy:{wave:"triangle",freqs:[98,147,196],gains:[1,.4,.18],cutoff:420,level:.012,lfoRate:3.4,lfoDepth:.006},neon:{wave:"sawtooth",freqs:[36,54,72.6],gains:[1,.5,.25],cutoff:150,level:.03,lfoRate:.7,lfoDepth:.008},gold:{wave:"sine",freqs:[62,93,124,186],gains:[1,.4,.2,.08],cutoff:320,level:.015,lfoRate:1.9,lfoDepth:.005},minimal:{wave:"sine",freqs:[58,116],gains:[1,.22],cutoff:260,level:.012,lfoRate:.9,lfoDepth:.004}},Dd={silver:{freq:[2600,5200],q:3.4,body:[800,1500],bodyGain:1,dur:1,bounces:[1,2],gain:1,ring:{freq:[3200,4400],gain:.018,dur:.09},zap:0},candy:{freq:[1300,2400],q:2.2,body:[520,900],bodyGain:1.5,dur:1.25,bounces:[1,2],gain:1.05,ring:null,zap:0},neon:{freq:[900,1800],q:2.8,body:[260,460],bodyGain:1.8,dur:1.4,bounces:[0,1],gain:1.1,ring:null,zap:.018},gold:{freq:[3e3,5600],q:3.6,body:[1e3,1700],bodyGain:.8,dur:1,bounces:[1,3],gain:.95,ring:{freq:[2400,3300],gain:.032,dur:.16},zap:0},minimal:{freq:[1800,3200],q:2.6,body:[600,1e3],bodyGain:.9,dur:.8,bounces:[0,1],gain:.7,ring:null,zap:0}};class RS{constructor(){this.ctx=null,this.sfxGain=null,this.muted=localStorage.getItem("ddp.mute")==="1",this.sfxVolume=.85,this.theme="green",this.bgm=new CS(this)}ensure(){let t=!1;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.sfxGain=this.ctx.createGain(),this.sfxGain.connect(this.ctx.destination),this.applySfxGain(),t=!0}this.ctx.state==="suspended"?this.ctx.resume().then(()=>this.bgm.onContextRunning()).catch(()=>{}):t&&this.bgm.onContextRunning()}applySfxGain(){this.sfxGain&&(this.sfxGain.gain.value=this.muted?0:this.sfxVolume)}setMuted(t){this.muted=!!t;try{localStorage.setItem("ddp.mute",this.muted?"1":"0")}catch{}return this.applySfxGain(),this.muted}toggle(){return this.setMuted(!this.muted)}setSfxVolume(t){const e=Number(t);this.sfxVolume=Number.isFinite(e)?Math.max(0,Math.min(1,e)):.85,this.applySfxGain()}setTheme(t){this.theme=Ln[t]?t:"green",this.bgm.setTheme(this.theme)}startUfo(t="silver"){if(this.muted||(this.ensure(),!this.ctx||this.ufoNodes))return;const e=Id[t]||Id.silver,i=this.ctx,n=i.createGain();n.gain.value=0;const s=i.createBiquadFilter();s.type="lowpass",s.frequency.value=e.cutoff;const r=[];e.freqs.forEach((c,h)=>{const d=i.createOscillator();if(d.type=e.wave,d.frequency.value=c,h===0)d.connect(s);else{const u=i.createGain();u.gain.value=e.gains[h]??.2,d.connect(u).connect(s)}r.push(d)});const a=i.createOscillator();a.frequency.value=e.lfoRate;const l=i.createGain();l.gain.value=e.lfoDepth,a.connect(l).connect(n.gain),s.connect(n).connect(this.sfxGain),r.forEach(c=>c.start()),a.start(),this.ufoNodes={g:n,osc:[...r,a],level:e.level},n.gain.linearRampToValueAtTime(e.level*.6,i.currentTime+.6)}setUfoLevel(t){if(!this.ufoNodes||!this.ctx)return;const e=Math.max(0,Math.min(1,t)),i=this.ufoNodes.level||.02;this.ufoNodes.g.gain.setTargetAtTime(i*(.6+e*.8),this.ctx.currentTime,.15)}stopUfo(){if(!this.ufoNodes||!this.ctx)return;const{g:t,osc:e}=this.ufoNodes;t.gain.setTargetAtTime(0,this.ctx.currentTime,.14);const i=e;setTimeout(()=>i.forEach(n=>{try{n.stop()}catch{}}),600),this.ufoNodes=null}playUfoBeam(t="silver"){if(this.muted||(this.ensure(),!this.ctx))return;const e=performance.now();if(e-(this.lastBeamSfx||0)<260)return;this.lastBeamSfx=e;const i=Ln[this.theme]||Ln.green,n=i.pitch;switch(t){case"candy":this.tone(520*n,.09,{type:"triangle",gain:.05,slide:260}),this.tone(680*n,.09,{type:"triangle",gain:.045,slide:300,at:.08});break;case"neon":this.tone(210*n,.2,{type:"sawtooth",gain:.032,slide:-90}),this.noise(.1,{gain:.03*i.noise,from:2600,to:700});break;case"gold":this.tone(1047*n,.22,{type:"sine",gain:.05}),this.tone(1568*n,.18,{type:"sine",gain:.03,at:.02});break;case"minimal":this.noise(.16,{gain:.025*i.noise,from:900,to:2400});break;default:this.tone(660*n,.14,{type:"sine",gain:.05,slide:420})}}tone(t,e,{type:i="sine",gain:n=.18,at:s=0,slide:r=0}={}){const a=this.ctx;if(!a||!this.sfxGain)return;const l=a.currentTime+s,c=a.createOscillator(),h=a.createGain();c.type=i,c.frequency.setValueAtTime(t,l),r&&c.frequency.exponentialRampToValueAtTime(Math.max(30,t+r),l+e),h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(n,l+.01),h.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(h).connect(this.sfxGain),c.start(l),c.stop(l+e+.02)}noise(t,{gain:e=.15,at:i=0,from:n=800,to:s=3e3}={}){const r=this.ctx;if(!r||!this.sfxGain)return;const a=r.currentTime+i,l=Math.floor(r.sampleRate*t),c=r.createBuffer(1,l,r.sampleRate),h=c.getChannelData(0);for(let g=0;g<l;g++)h[g]=Math.random()*2-1;const d=r.createBufferSource();d.buffer=c;const u=r.createBiquadFilter();u.type="bandpass",u.Q.value=.8,u.frequency.setValueAtTime(n,a),u.frequency.exponentialRampToValueAtTime(s,a+t);const f=r.createGain();f.gain.setValueAtTime(e,a),f.gain.exponentialRampToValueAtTime(1e-4,a+t),d.connect(u).connect(f).connect(this.sfxGain),d.start(a)}click(t,{gain:e=.08,freq:i=3e3,q:n=3.2,dur:s=.03,body:r=900,bodyGain:a=.03,ring:l=null,zap:c=0}){const h=this.ctx;if(!h||!this.sfxGain)return;const d=h.currentTime+t,u=Math.max(8,Math.floor(h.sampleRate*s)),f=h.createBuffer(1,u,h.sampleRate),g=f.getChannelData(0);for(let y=0;y<u;y++)g[y]=(Math.random()*2-1)*Math.pow(1-y/u,2.4);const v=h.createBufferSource();v.buffer=f;const m=h.createBiquadFilter();m.type="bandpass",m.frequency.value=i,m.Q.value=n;const p=h.createGain();if(p.gain.value=e,v.connect(m).connect(p).connect(this.sfxGain),v.start(d),a>0){const y=h.createOscillator();y.type="triangle",y.frequency.setValueAtTime(r,d),y.frequency.exponentialRampToValueAtTime(r*.72,d+s*1.6);const x=h.createGain();x.gain.setValueAtTime(a,d),x.gain.exponentialRampToValueAtTime(1e-4,d+s*1.6),y.connect(x).connect(this.sfxGain),y.start(d),y.stop(d+s*1.6+.02)}if(l){const y=h.createOscillator();y.type=l.type||"sine",y.frequency.setValueAtTime(l.freq,d);const x=h.createGain();x.gain.setValueAtTime(l.gain,d),x.gain.exponentialRampToValueAtTime(1e-4,d+l.dur),y.connect(x).connect(this.sfxGain),y.start(d),y.stop(d+l.dur+.02)}if(c>0){const y=h.createOscillator();y.type="sawtooth",y.frequency.setValueAtTime(1100,d),y.frequency.exponentialRampToValueAtTime(240,d+.06);const x=h.createGain();x.gain.setValueAtTime(c,d),x.gain.exponentialRampToValueAtTime(1e-4,d+.06),y.connect(x).connect(this.sfxGain),y.start(d),y.stop(d+.08)}}clack({gain:t=1,skin:e="silver"}={}){if(this.muted||(this.ensure(),!this.ctx))return;const i=Ln[this.theme]||Ln.green,n=Dd[e]||Dd.silver,s=(c,h)=>c+Math.random()*(h-c),r=n.bounces[0]+Math.floor(Math.random()*(n.bounces[1]-n.bounces[0]+1)),a=t*n.gain;let l=0;for(let c=0;c<=r;c++){const h=c===0?1:.3+Math.random()*.3;this.click(l,{gain:.085*a*h,freq:s(n.freq[0],n.freq[1])*i.pitch,q:n.q,dur:s(.024,.044)*n.dur,body:s(n.body[0],n.body[1])*i.pitch,bodyGain:.032*a*n.bodyGain*h,ring:c===0&&n.ring?{freq:s(n.ring.freq[0],n.ring.freq[1])*i.pitch,gain:n.ring.gain*t,dur:n.ring.dur,type:n.ring.type}:null,zap:c===0?n.zap*t:0}),l+=s(.03,.085)}}play(t,e={}){if(this.muted||(this.ensure(),!this.ctx))return;const i=Ln[this.theme]||Ln.green,n=Math.max(0,Math.round(Number(e.combo)||0)),s=n>1?Math.pow(2,Math.min(10,(n-1)*2)/12):1,r=l=>l*i.pitch*s,a=(l,c={})=>{l.notes.forEach((h,d)=>{const u=d===l.notes.length-1,f=c.gainScale?l.gain*c.gainScale:l.gain;this.tone(r(h),u?l.lastDur??l.dur:l.dur,{type:l.wave,gain:f,at:(c.at??0)+d*l.step}),i.echo&&d===l.notes.length-1&&this.tone(r(h),(l.lastDur??l.dur)*1.2,{type:l.wave,gain:f*.35,at:(c.at??0)+d*l.step+.11})})};switch(t){case"pick":this.tone(r(520),i.pick.dur,{type:i.pick.wave,gain:i.pick.gain,slide:i.pick.slide}),i.click&&this.noise(.035,{gain:.05,from:1500,to:500}),i.echo&&this.tone(r(520)*1.5,i.pick.dur,{type:i.pick.wave,gain:i.pick.gain*.35,at:.08});break;case"match":a(i.match),i.click&&this.noise(.05,{gain:.06,from:1200,to:400});break;case"impact":{const l=i.impact;this.tone(l.freq*i.pitch,l.dur,{type:l.wave,gain:l.gain,slide:l.slide}),this.noise(l.dur*.7,{gain:l.noise*i.noise,from:1800,to:250}),l.notes.forEach((c,h)=>{this.tone(r(c),.11,{type:i.match.wave,gain:l.noteGain,at:.015+h*l.step})}),i.echo&&this.tone(r(l.notes[l.notes.length-1])*1.4,.14,{type:i.match.wave,gain:l.noteGain*.4,at:.015+l.notes.length*l.step+.06});break}case"coin":a(i.coin);break;case"tool":this.tone(i.tool.freq*i.pitch,i.tool.dur,{type:i.tool.wave,gain:i.tool.gain,slide:i.tool.slide}),i.click&&this.noise(.04,{gain:.05,from:1300,to:500}),i.echo&&this.tone(i.tool.freq*i.pitch*1.5,i.tool.dur,{type:i.tool.wave,gain:i.tool.gain*.35,at:.09});break;case"fire":this.tone(400,.18,{type:i.fireWave,gain:.1,slide:500}),this.noise(.25,{gain:.08*i.noise});break;case"flip":this.noise(.12,{gain:.08*i.noise,from:i.flipFrom,to:i.flipTo}),this.tone(300,.06,{type:i.flipWave,gain:.05});break;case"drop":this.tone(88*i.pitch,.11,{type:"sine",gain:.11,slide:-30}),this.tone(210*i.pitch,.045,{type:"triangle",gain:.035,slide:-100}),this.noise(.04,{gain:.04*i.noise,from:620,to:160});break;case"clack":this.clack({gain:Number(e.gain)||1,skin:e.skin});break;case"shuffle":this.noise(.6,{gain:.18*i.noise,from:300,to:2500});break;case"error":this.tone(r(i.error.freq),i.error.dur,{type:i.error.wave,gain:i.error.gain});break;case"fail":a(i.fail);break;case"win":a(i.win);break}}}const kl=o=>document.querySelector(o),PS=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0;function LS(){const o=kl("#btn-install"),t=kl("#install-hint");if(!o||!t)return;let e=null;window.addEventListener("beforeinstallprompt",s=>{s.preventDefault(),e=s,o.classList.remove("hidden")}),o.onclick=async()=>{e&&(await e.prompt(),await e.userChoice,e=null,o.classList.add("hidden"))},window.addEventListener("appinstalled",()=>t.classList.add("hidden"));const i=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,n=/\bSafari\b/.test(navigator.userAgent)&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(navigator.userAgent);i&&n&&!PS()&&t.classList.remove("hidden")}function IS(){const o=kl("#btn-fullscreen"),t=document.documentElement,e=t.requestFullscreen||t.webkitRequestFullscreen,i=document.exitFullscreen||document.webkitExitFullscreen;if(!o||!matchMedia("(pointer: coarse)").matches||!e)return;const n=()=>document.fullscreenElement||document.webkitFullscreenElement,s=()=>{const l=e.call(t);l&&typeof l.then=="function"&&l.then(()=>{var c,h,d;try{(d=(h=(c=screen.orientation)==null?void 0:c.lock)==null?void 0:h.call(c,"portrait"))==null||d.catch(()=>{})}catch{}}).catch(()=>{})},r=()=>{o.textContent=n()?"⤡ 退出全屏":"⤢ 全屏"};document.addEventListener("fullscreenchange",r),document.addEventListener("webkitfullscreenchange",r),o.onclick=()=>n()?i.call(document):s(),r(),o.classList.remove("hidden");const a=l=>{l.target instanceof Element&&l.target.closest("#btn-install")||(document.removeEventListener("click",a,!0),n()||s())};document.addEventListener("click",a,!0)}function df(){LS(),IS()}const DS=document.getElementById("scene"),NS=document.getElementById("board-area"),uf=new n_(DS,()=>({left:0,top:0,right:window.innerWidth,bottom:window.innerHeight})),ff=new RS,_c=new AS(uf,ff,NS);window.__game=_c;df();window.__pwa=df;const Ur=()=>{ff.ensure(),window.removeEventListener("pointerdown",Ur,!0),window.removeEventListener("keydown",Ur,!0)};window.addEventListener("pointerdown",Ur,!0);window.addEventListener("keydown",Ur,!0);if("serviceWorker"in navigator){const o=!!navigator.serviceWorker.controller,t=document.getElementById("update-toast"),e=document.getElementById("btn-update-reload"),i=document.getElementById("btn-update-dismiss");let n=!1;const s=()=>{!o||n||!t||(n=!0,t.classList.remove("hidden"))};e&&(e.onclick=()=>location.reload()),i&&(i.onclick=()=>{t&&t.classList.add("hidden")}),navigator.serviceWorker.addEventListener("controllerchange",s);const r=()=>navigator.serviceWorker.register("/sw.js").then(a=>{a.update().catch(()=>{}),a.waiting&&navigator.serviceWorker.controller&&s(),a.addEventListener("updatefound",()=>{const l=a.installing;l&&l.addEventListener("statechange",()=>{l.state==="installed"&&navigator.serviceWorker.controller&&s()})})}).catch(()=>{});document.readyState==="complete"?r():window.addEventListener("load",r,{once:!0})}l_().finally(()=>_c.init());let Nd=performance.now();function pf(o){requestAnimationFrame(pf);const t=Math.min(.1,(o-Nd)/1e3);Nd=o,_c.update(t,o),uf.render()}requestAnimationFrame(pf);
