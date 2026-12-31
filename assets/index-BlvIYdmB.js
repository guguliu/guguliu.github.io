(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const al="170",yu=0,Wl=1,Mu=2,Xh=1,$h=2,Fn=3,si=0,ke=1,xn=2,ni=0,ts=1,ql=2,Xl=3,$l=4,bu=5,gi=100,Su=101,wu=102,Eu=103,Tu=104,Au=200,Cu=201,Ru=202,Pu=203,ua=204,fa=205,Lu=206,Iu=207,Du=208,Nu=209,Uu=210,Fu=211,ku=212,Bu=213,Ou=214,pa=0,ma=1,ga=2,os=3,va=4,_a=5,xa=6,ya=7,Yh=0,zu=1,Hu=2,ii=0,Gu=1,Vu=2,Wu=3,qu=4,Xu=5,$u=6,jh=7,Kh=300,as=301,ls=302,Ma=303,ba=304,ho=306,Sa=1e3,yi=1001,wa=1002,hn=1003,Yu=1004,nr=1005,an=1006,_o=1007,ei=1008,Vn=1009,Zh=1010,Jh=1011,Vs=1012,ll=1013,bi=1014,Bn=1015,Ys=1016,cl=1017,hl=1018,cs=1020,Qh=35902,td=1021,ed=1022,ln=1023,nd=1024,id=1025,es=1026,hs=1027,sd=1028,dl=1029,rd=1030,ul=1031,fl=1033,Hr=33776,Gr=33777,Vr=33778,Wr=33779,Ea=35840,Ta=35841,Aa=35842,Ca=35843,Ra=36196,Pa=37492,La=37496,Ia=37808,Da=37809,Na=37810,Ua=37811,Fa=37812,ka=37813,Ba=37814,Oa=37815,za=37816,Ha=37817,Ga=37818,Va=37819,Wa=37820,qa=37821,qr=36492,Xa=36494,$a=36495,od=36283,Ya=36284,ja=36285,Ka=36286,ju=3200,Ku=3201,ad=0,Zu=1,Qn="",Ie="srgb",us="srgb-linear",uo="linear",ne="srgb",Ci=7680,Yl=519,Ju=512,Qu=513,tf=514,ld=515,ef=516,nf=517,sf=518,rf=519,Za=35044,jl="300 es",On=2e3,Jr=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Kl=1234567;const zs=Math.PI/180,Ws=180/Math.PI;function Hn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[r&255]+Ae[r>>8&255]+Ae[r>>16&255]+Ae[r>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function De(r,t,e){return Math.max(t,Math.min(e,r))}function pl(r,t){return(r%t+t)%t}function of(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function af(r,t,e){return r!==t?(e-r)/(t-r):0}function Hs(r,t,e){return(1-e)*r+e*t}function lf(r,t,e,n){return Hs(r,t,1-Math.exp(-e*n))}function cf(r,t=1){return t-Math.abs(pl(r,t*2)-t)}function hf(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function df(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function uf(r,t){return r+Math.floor(Math.random()*(t-r+1))}function ff(r,t){return r+Math.random()*(t-r)}function pf(r){return r*(.5-Math.random())}function mf(r){r!==void 0&&(Kl=r);let t=Kl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gf(r){return r*zs}function vf(r){return r*Ws}function _f(r){return(r&r-1)===0&&r!==0}function xf(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function yf(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Mf(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),d=s((t-n)/2),u=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*d,l*u,a*c);break;case"YZY":r.set(l*u,a*h,l*d,a*c);break;case"ZXZ":r.set(l*d,l*u,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function on(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ee(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Ja={DEG2RAD:zs,RAD2DEG:Ws,generateUUID:Hn,clamp:De,euclideanModulo:pl,mapLinear:of,inverseLerp:af,lerp:Hs,damp:lf,pingpong:cf,smoothstep:hf,smootherstep:df,randInt:uf,randFloat:ff,randFloatSpread:pf,seededRandom:mf,degToRad:gf,radToDeg:vf,isPowerOfTwo:_f,ceilPowerOfTwo:xf,floorPowerOfTwo:yf,setQuaternionFromProperEuler:Mf,normalize:ee,denormalize:on};class Bt{constructor(t=0,e=0){Bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(t,e,n,i,s,o,a,l,c){Ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],_=i[1],y=i[4],x=i[7],R=i[2],T=i[5],A=i[8];return s[0]=o*v+a*_+l*R,s[3]=o*m+a*y+l*T,s[6]=o*p+a*x+l*A,s[1]=c*v+h*_+d*R,s[4]=c*m+h*y+d*T,s[7]=c*p+h*x+d*A,s[2]=u*v+f*_+g*R,s[5]=u*m+f*y+g*T,s[8]=u*p+f*x+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*s,f=c*s-o*l,g=e*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=u*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(xo.makeScale(t,e)),this}rotate(t){return this.premultiply(xo.makeRotation(-t)),this}translate(t,e){return this.premultiply(xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const xo=new Ut;function cd(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Qr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function bf(){const r=Qr("canvas");return r.style.display="block",r}const Zl={};function Fs(r){r in Zl||(Zl[r]=!0,console.warn(r))}function Sf(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function wf(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ef(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const jt={enabled:!0,workingColorSpace:us,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(r.r=Gn(r.r),r.g=Gn(r.g),r.b=Gn(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(r.r=ns(r.r),r.g=ns(r.g),r.b=ns(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qn?uo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Gn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ns(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Jl=[.64,.33,.3,.6,.15,.06],Ql=[.2126,.7152,.0722],tc=[.3127,.329],ec=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nc=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[us]:{primaries:Jl,whitePoint:tc,transfer:uo,toXYZ:ec,fromXYZ:nc,luminanceCoefficients:Ql,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:Jl,whitePoint:tc,transfer:ne,toXYZ:ec,fromXYZ:nc,luminanceCoefficients:Ql,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}});let Ri;class Tf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ri===void 0&&(Ri=Qr("canvas")),Ri.width=t.width,Ri.height=t.height;const n=Ri.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ri}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Gn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gn(e[n]/255)*255):e[n]=Gn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Af=0;class hd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Hn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(yo(i[o].image)):s.push(yo(i[o]))}else s=yo(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function yo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Tf.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cf=0;class Ne extends fs{constructor(t=Ne.DEFAULT_IMAGE,e=Ne.DEFAULT_MAPPING,n=yi,i=yi,s=an,o=ei,a=ln,l=Vn,c=Ne.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Hn(),this.name="",this.source=new hd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sa:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sa:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=Kh;Ne.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,i=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(f+1)/2,R=(p+1)/2,T=(h+u)/4,A=(d+v)/4,I=(g+m)/4;return y>x&&y>R?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=T/n,s=A/n):x>R?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=T/i,s=I/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=A/s,i=I/s),this.set(n,i,s,e),this}let _=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rf extends fs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ne(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new hd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Si extends Rf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class dd extends Ne{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pf extends Ne{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}let yn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==u||c!==f||h!==g){let m=1-a;const p=l*u+c*f+h*g+d*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const R=Math.sqrt(y),T=Math.atan2(R,p*_);m=Math.sin(m*T)/R,a=Math.sin(a*T)/R}const x=a*_;if(l=l*m+u*x,c=c*m+f*x,h=h*m+g*x,d=d*m+v*x,m===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(s/2),u=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};class H{constructor(t=0,e=0,n=0){H.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ic.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ic.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-s*d,this.z=i+l*d+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mo.copy(this).projectOnVector(t),this.sub(Mo)}reflect(t){return this.sub(Mo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mo=new H,ic=new yn;class js{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,tn):tn.fromBufferAttribute(s,o),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ir.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)),ir.applyMatrix4(t.matrixWorld),this.union(ir)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),sr.subVectors(this.max,xs),Pi.subVectors(t.a,xs),Li.subVectors(t.b,xs),Ii.subVectors(t.c,xs),Xn.subVectors(Li,Pi),$n.subVectors(Ii,Li),li.subVectors(Pi,Ii);let e=[0,-Xn.z,Xn.y,0,-$n.z,$n.y,0,-li.z,li.y,Xn.z,0,-Xn.x,$n.z,0,-$n.x,li.z,0,-li.x,-Xn.y,Xn.x,0,-$n.y,$n.x,0,-li.y,li.x,0];return!bo(e,Pi,Li,Ii,sr)||(e=[1,0,0,0,1,0,0,0,1],!bo(e,Pi,Li,Ii,sr))?!1:(rr.crossVectors(Xn,$n),e=[rr.x,rr.y,rr.z],bo(e,Pi,Li,Ii,sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const wn=[new H,new H,new H,new H,new H,new H,new H,new H],tn=new H,ir=new js,Pi=new H,Li=new H,Ii=new H,Xn=new H,$n=new H,li=new H,xs=new H,sr=new H,rr=new H,ci=new H;function bo(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ci.fromArray(r,s);const a=i.x*Math.abs(ci.x)+i.y*Math.abs(ci.y)+i.z*Math.abs(ci.z),l=t.dot(ci),c=e.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Lf=new js,ys=new H,So=new H;class ml{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Lf.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);const e=ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ys,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(So.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(So)),this.expandByPoint(ys.copy(t.center).sub(So))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const En=new H,wo=new H,or=new H,Yn=new H,Eo=new H,ar=new H,To=new H;let ud=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){wo.copy(t).add(e).multiplyScalar(.5),or.copy(e).sub(t).normalize(),Yn.copy(this.origin).sub(wo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(or),a=Yn.dot(this.direction),l=-Yn.dot(or),c=Yn.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(wo).addScaledVector(or,u),f}intersectSphere(t,e){En.subVectors(t.center,this.origin);const n=En.dot(this.direction),i=En.dot(En)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,n,i,s){Eo.subVectors(e,t),ar.subVectors(n,t),To.crossVectors(Eo,ar);let o=this.direction.dot(To),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yn.subVectors(this.origin,t);const l=a*this.direction.dot(ar.crossVectors(Yn,ar));if(l<0)return null;const c=a*this.direction.dot(Eo.cross(Yn));if(c<0||l+c>o)return null;const h=-a*Yn.dot(To);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class ce{constructor(t,e,n,i,s,o,a,l,c,h,d,u,f,g,v,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,d,u,f,g,v,m)}set(t,e,n,i,s,o,a,l,c,h,d,u,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Di.setFromMatrixColumn(t,0).length(),s=1/Di.setFromMatrixColumn(t,1).length(),o=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=o*h,f=o*d,g=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u-v*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=a*h,v=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(If,t,Df)}lookAt(t,e,n){const i=this.elements;return Oe.subVectors(t,e),Oe.lengthSq()===0&&(Oe.z=1),Oe.normalize(),jn.crossVectors(n,Oe),jn.lengthSq()===0&&(Math.abs(n.z)===1?Oe.x+=1e-4:Oe.z+=1e-4,Oe.normalize(),jn.crossVectors(n,Oe)),jn.normalize(),lr.crossVectors(Oe,jn),i[0]=jn.x,i[4]=lr.x,i[8]=Oe.x,i[1]=jn.y,i[5]=lr.y,i[9]=Oe.y,i[2]=jn.z,i[6]=lr.z,i[10]=Oe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],y=n[7],x=n[11],R=n[15],T=i[0],A=i[4],I=i[8],E=i[12],b=i[1],P=i[5],V=i[9],L=i[13],U=i[2],N=i[6],D=i[10],$=i[14],z=i[3],Z=i[7],rt=i[11],ut=i[15];return s[0]=o*T+a*b+l*U+c*z,s[4]=o*A+a*P+l*N+c*Z,s[8]=o*I+a*V+l*D+c*rt,s[12]=o*E+a*L+l*$+c*ut,s[1]=h*T+d*b+u*U+f*z,s[5]=h*A+d*P+u*N+f*Z,s[9]=h*I+d*V+u*D+f*rt,s[13]=h*E+d*L+u*$+f*ut,s[2]=g*T+v*b+m*U+p*z,s[6]=g*A+v*P+m*N+p*Z,s[10]=g*I+v*V+m*D+p*rt,s[14]=g*E+v*L+m*$+p*ut,s[3]=_*T+y*b+x*U+R*z,s[7]=_*A+y*P+x*N+R*Z,s[11]=_*I+y*V+x*D+R*rt,s[15]=_*E+y*L+x*$+R*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*d-i*c*d-s*a*u+n*c*u+i*a*f-n*l*f)+v*(+e*l*f-e*c*u+s*o*u-i*o*f+i*c*h-s*l*h)+m*(+e*c*d-e*a*f-s*o*d+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*d+e*a*u+i*o*d-n*o*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=d*m*c-v*u*c+v*l*f-a*m*f-d*l*p+a*u*p,y=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,x=h*v*c-g*d*c+g*a*f-o*v*f-h*a*p+o*d*p,R=g*d*l-h*v*l-g*a*u+o*v*u+h*a*m-o*d*m,T=e*_+n*y+i*x+s*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=_*A,t[1]=(v*u*s-d*m*s-v*i*f+n*m*f+d*i*p-n*u*p)*A,t[2]=(a*m*s-v*l*s+v*i*c-n*m*c-a*i*p+n*l*p)*A,t[3]=(d*l*s-a*u*s-d*i*c+n*u*c+a*i*f-n*l*f)*A,t[4]=y*A,t[5]=(h*m*s-g*u*s+g*i*f-e*m*f-h*i*p+e*u*p)*A,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*p-e*l*p)*A,t[7]=(o*u*s-h*l*s+h*i*c-e*u*c-o*i*f+e*l*f)*A,t[8]=x*A,t[9]=(g*d*s-h*v*s-g*n*f+e*v*f+h*n*p-e*d*p)*A,t[10]=(o*v*s-g*a*s+g*n*c-e*v*c-o*n*p+e*a*p)*A,t[11]=(h*a*s-o*d*s-h*n*c+e*d*c+o*n*f-e*a*f)*A,t[12]=R*A,t[13]=(h*v*i-g*d*i+g*n*u-e*v*u-h*n*m+e*d*m)*A,t[14]=(g*a*i-o*v*i-g*n*l+e*v*l+o*n*m-e*a*m)*A,t[15]=(o*d*i-h*a*i+h*n*l-e*d*l-o*n*u+e*a*u)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,d=a+a,u=s*c,f=s*h,g=s*d,v=o*h,m=o*d,p=a*d,_=l*c,y=l*h,x=l*d,R=n.x,T=n.y,A=n.z;return i[0]=(1-(v+p))*R,i[1]=(f+x)*R,i[2]=(g-y)*R,i[3]=0,i[4]=(f-x)*T,i[5]=(1-(u+p))*T,i[6]=(m+_)*T,i[7]=0,i[8]=(g+y)*A,i[9]=(m-_)*A,i[10]=(1-(u+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Di.set(i[0],i[1],i[2]).length();const o=Di.set(i[4],i[5],i[6]).length(),a=Di.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],en.copy(this);const c=1/s,h=1/o,d=1/a;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=d,en.elements[9]*=d,en.elements[10]*=d,e.setFromRotationMatrix(en),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=On){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let f,g;if(a===On)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Jr)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=On){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(o-s),u=(e+t)*c,f=(n+i)*h;let g,v;if(a===On)g=(o+s)*d,v=-2*d;else if(a===Jr)g=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Di=new H,en=new ce,If=new H(0,0,0),Df=new H(1,1,1),jn=new H,lr=new H,Oe=new H,sc=new ce,rc=new yn;class Ze{constructor(t=0,e=0,n=0,i=Ze.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(De(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-De(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rc.setFromEuler(this),this.setFromQuaternion(rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ze.DEFAULT_ORDER="XYZ";class gl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Nf=0;const oc=new H,Ni=new yn,Tn=new ce,cr=new H,Ms=new H,Uf=new H,Ff=new yn,ac=new H(1,0,0),lc=new H(0,1,0),cc=new H(0,0,1),hc={type:"added"},kf={type:"removed"},Ui={type:"childadded",child:null},Ao={type:"childremoved",child:null};class Se extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new H,e=new Ze,n=new yn,i=new H(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ce},normalMatrix:{value:new Ut}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.premultiply(Ni),this}rotateX(t){return this.rotateOnAxis(ac,t)}rotateY(t){return this.rotateOnAxis(lc,t)}rotateZ(t){return this.rotateOnAxis(cc,t)}translateOnAxis(t,e){return oc.copy(t).applyQuaternion(this.quaternion),this.position.add(oc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ac,t)}translateY(t){return this.translateOnAxis(lc,t)}translateZ(t){return this.translateOnAxis(cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cr.copy(t):cr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(Ms,cr,this.up):Tn.lookAt(cr,Ms,this.up),this.quaternion.setFromRotationMatrix(Tn),i&&(Tn.extractRotation(i.matrixWorld),Ni.setFromRotationMatrix(Tn),this.quaternion.premultiply(Ni.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hc),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kf),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hc),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,Uf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Ff,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Se.DEFAULT_UP=new H(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const nn=new H,An=new H,Co=new H,Cn=new H,Fi=new H,ki=new H,dc=new H,Ro=new H,Po=new H,Lo=new H,Io=new ue,Do=new ue,No=new ue;class Ke{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),nn.subVectors(t,e),i.cross(nn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){nn.subVectors(i,e),An.subVectors(n,e),Co.subVectors(t,e);const o=nn.dot(nn),a=nn.dot(An),l=nn.dot(Co),c=An.dot(An),h=An.dot(Co),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Cn.x),l.addScaledVector(o,Cn.y),l.addScaledVector(a,Cn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Io.setScalar(0),Do.setScalar(0),No.setScalar(0),Io.fromBufferAttribute(t,e),Do.fromBufferAttribute(t,n),No.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Io,s.x),o.addScaledVector(Do,s.y),o.addScaledVector(No,s.z),o}static isFrontFacing(t,e,n,i){return nn.subVectors(n,e),An.subVectors(t,e),nn.cross(An).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),nn.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ke.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ke.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Ke.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Ke.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ke.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;Fi.subVectors(i,n),ki.subVectors(s,n),Ro.subVectors(t,n);const l=Fi.dot(Ro),c=ki.dot(Ro);if(l<=0&&c<=0)return e.copy(n);Po.subVectors(t,i);const h=Fi.dot(Po),d=ki.dot(Po);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Fi,o);Lo.subVectors(t,s);const f=Fi.dot(Lo),g=ki.dot(Lo);if(g>=0&&f<=g)return e.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ki,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return dc.subVectors(s,i),a=(d-h)/(d-h+(f-g)),e.copy(i).addScaledVector(dc,a);const p=1/(m+v+u);return o=v*p,a=u*p,e.copy(n).addScaledVector(Fi,o).addScaledVector(ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Uo(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=jt.workingColorSpace){if(t=pl(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Uo(o,s,t+1/3),this.g=Uo(o,s,t),this.b=Uo(o,s,t-1/3)}return jt.toWorkingColorSpace(this,i),this}setStyle(t,e=Ie){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const n=fd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return jt.fromWorkingColorSpace(Ce.copy(this),t),Math.round(De(Ce.r*255,0,255))*65536+Math.round(De(Ce.g*255,0,255))*256+Math.round(De(Ce.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(Ce.copy(this),e);const n=Ce.r,i=Ce.g,s=Ce.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Ie){jt.fromWorkingColorSpace(Ce.copy(this),t);const e=Ce.r,n=Ce.g,i=Ce.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(hr);const n=Hs(Kn.h,hr.h,e),i=Hs(Kn.s,hr.s,e),s=Hs(Kn.l,hr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new Xt;Xt.NAMES=fd;let Bf=0,Ti=class extends fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Hn(),this.name="",this.blending=ts,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=fa,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ua&&(n.blendSrc=this.blendSrc),this.blendDst!==fa&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}};class vl extends Ti{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pe=new H,dr=new Bt;class dn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Za,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dr.fromBufferAttribute(this,e),dr.applyMatrix3(t),this.setXY(e,dr.x,dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix3(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix4(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyNormalMatrix(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.transformDirection(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=on(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=on(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=on(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=on(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Za&&(t.usage=this.usage),t}}class pd extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class md extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ve extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Of=0;const $e=new ce,Fo=new Se,Bi=new H,ze=new js,bs=new js,ye=new H;class Mn extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cd(t)?md:pd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ut().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $e.makeRotationFromQuaternion(t),this.applyMatrix4($e),this}rotateX(t){return $e.makeRotationX(t),this.applyMatrix4($e),this}rotateY(t){return $e.makeRotationY(t),this.applyMatrix4($e),this}rotateZ(t){return $e.makeRotationZ(t),this.applyMatrix4($e),this}translate(t,e,n){return $e.makeTranslation(t,e,n),this.applyMatrix4($e),this}scale(t,e,n){return $e.makeScale(t,e,n),this.applyMatrix4($e),this}lookAt(t){return Fo.lookAt(t),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new js);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];ze.setFromBufferAttribute(s),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,ze.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ml);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const n=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];bs.setFromBufferAttribute(a),this.morphTargetsRelative?(ye.addVectors(ze.min,bs.min),ze.expandByPoint(ye),ye.addVectors(ze.max,bs.max),ze.expandByPoint(ye)):(ze.expandByPoint(bs.min),ze.expandByPoint(bs.max))}ze.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)ye.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ye));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ye.fromBufferAttribute(a,c),l&&(Bi.fromBufferAttribute(t,c),ye.add(Bi)),i=Math.max(i,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new H,l[I]=new H;const c=new H,h=new H,d=new H,u=new Bt,f=new Bt,g=new Bt,v=new H,m=new H;function p(I,E,b){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,b),u.fromBufferAttribute(s,I),f.fromBufferAttribute(s,E),g.fromBufferAttribute(s,b),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[I].add(v),a[E].add(v),a[b].add(v),l[I].add(m),l[E].add(m),l[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,E=_.length;I<E;++I){const b=_[I],P=b.start,V=b.count;for(let L=P,U=P+V;L<U;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const y=new H,x=new H,R=new H,T=new H;function A(I){R.fromBufferAttribute(i,I),T.copy(R);const E=a[I];y.copy(E),y.sub(R.multiplyScalar(R.dot(E))).normalize(),x.crossVectors(T,E);const P=x.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,P)}for(let I=0,E=_.length;I<E;++I){const b=_[I],P=b.start,V=b.count;for(let L=P,U=P+V;L<U;L+=3)A(t.getX(L+0)),A(t.getX(L+1)),A(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new H,s=new H,o=new H,a=new H,l=new H,c=new H,h=new H,d=new H;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new dn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Mn,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uc=new ce,hi=new ud,ur=new ml,fc=new H,fr=new H,pr=new H,mr=new H,ko=new H,gr=new H,pc=new H,vr=new H;class be extends Se{constructor(t=new Mn,e=new vl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){gr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],d=s[l];h!==0&&(ko.fromBufferAttribute(d,t),o?gr.addScaledVector(ko,h):gr.addScaledVector(ko.sub(e),h))}e.add(gr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(s),hi.copy(t.ray).recast(t.near),!(ur.containsPoint(hi.origin)===!1&&(hi.intersectSphere(ur,fc)===null||hi.origin.distanceToSquared(fc)>(t.far-t.near)**2))&&(uc.copy(s).invert(),hi.copy(t.ray).applyMatrix4(uc),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,R=y;x<R;x+=3){const T=a.getX(x),A=a.getX(x+1),I=a.getX(x+2);i=_r(this,p,t,n,c,h,d,T,A,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);i=_r(this,o,t,n,c,h,d,_,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,R=y;x<R;x+=3){const T=x,A=x+1,I=x+2;i=_r(this,p,t,n,c,h,d,T,A,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=m,y=m+1,x=m+2;i=_r(this,o,t,n,c,h,d,_,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function zf(r,t,e,n,i,s,o,a){let l;if(t.side===ke?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===si,a),l===null)return null;vr.copy(a),vr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(vr);return c<e.near||c>e.far?null:{distance:c,point:vr.clone(),object:r}}function _r(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,fr),r.getVertexPosition(l,pr),r.getVertexPosition(c,mr);const h=zf(r,t,e,n,fr,pr,mr,pc);if(h){const d=new H;Ke.getBarycoord(pc,fr,pr,mr,d),i&&(h.uv=Ke.getInterpolatedAttribute(i,a,l,c,d,new Bt)),s&&(h.uv1=Ke.getInterpolatedAttribute(s,a,l,c,d,new Bt)),o&&(h.normal=Ke.getInterpolatedAttribute(o,a,l,c,d,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new H,materialIndex:0};Ke.getNormal(fr,pr,mr,u.normal),h.face=u,h.barycoord=d}return h}class ps extends Mn{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(d,2));function g(v,m,p,_,y,x,R,T,A,I,E){const b=x/A,P=R/I,V=x/2,L=R/2,U=T/2,N=A+1,D=I+1;let $=0,z=0;const Z=new H;for(let rt=0;rt<D;rt++){const ut=rt*P-L;for(let st=0;st<N;st++){const Ht=st*b-V;Z[v]=Ht*_,Z[m]=ut*y,Z[p]=U,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[p]=T>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(st/A),d.push(1-rt/I),$+=1}}for(let rt=0;rt<I;rt++)for(let ut=0;ut<A;ut++){const st=u+ut+N*rt,Ht=u+ut+N*(rt+1),j=u+(ut+1)+N*(rt+1),et=u+(ut+1)+N*rt;l.push(st,Ht,et),l.push(Ht,j,et),z+=6}a.addGroup(f,z,E),f+=z,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ds(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Le(r){const t={};for(let e=0;e<r.length;e++){const n=ds(r[e]);for(const i in n)t[i]=n[i]}return t}function Hf(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function gd(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const Gf={clone:ds,merge:Le};var Vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends Ti{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vf,this.fragmentShader=Wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class vd extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zn=new H,mc=new Bt,gc=new Bt;class Ye extends vd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,mc,gc),e.subVectors(gc,mc)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Oi=-90,zi=1;class qf extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ye(Oi,zi,t,e);i.layers=this.layers,this.add(i);const s=new Ye(Oi,zi,t,e);s.layers=this.layers,this.add(s);const o=new Ye(Oi,zi,t,e);o.layers=this.layers,this.add(o);const a=new Ye(Oi,zi,t,e);a.layers=this.layers,this.add(a);const l=new Ye(Oi,zi,t,e);l.layers=this.layers,this.add(l);const c=new Ye(Oi,zi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class _d extends Ne{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:as,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Xf extends Si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new _d(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:an}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ps(5,5,5),s=new ri({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:ni});s.uniforms.tEquirect.value=e;const o=new be(i,s),a=e.minFilter;return e.minFilter===ei&&(e.minFilter=an),new qf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}const Bo=new H,$f=new H,Yf=new Ut;let kn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Bo.subVectors(n,e).cross($f.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Bo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Yf.getNormalMatrix(t),i=this.coplanarPoint(Bo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}};const di=new ml,xr=new H;class _l{constructor(t=new kn,e=new kn,n=new kn,i=new kn,s=new kn,o=new kn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],_=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-s,u-c,m-f,x-p).normalize(),n[1].setComponents(l+s,u+c,m+f,x+p).normalize(),n[2].setComponents(l+o,u+h,m+g,x+_).normalize(),n[3].setComponents(l-o,u-h,m-g,x-_).normalize(),n[4].setComponents(l-a,u-d,m-v,x-y).normalize(),e===On)n[5].setComponents(l+a,u+d,m+v,x+y).normalize();else if(e===Jr)n[5].setComponents(a,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(xr.x=i.normal.x>0?t.max.x:t.min.x,xr.y=i.normal.y>0?t.max.y:t.min.y,xr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(xr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function xd(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function jf(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}class ms extends Mn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const _=p*u-o;for(let y=0;y<c;y++){const x=y*d-s;g.push(x,-_,0),v.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){const y=_+c*p,x=_+c*(p+1),R=_+1+c*(p+1),T=_+1+c*p;f.push(y,x,T),f.push(x,R,T)}this.setIndex(f),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.width,t.height,t.widthSegments,t.heightSegments)}}var Kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zf=`#ifdef USE_ALPHAHASH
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
#endif`,Jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,np=`#ifdef USE_AOMAP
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
#endif`,ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sp=`#ifdef USE_BATCHING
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
#endif`,rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cp=`#ifdef USE_IRIDESCENCE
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
#endif`,hp=`#ifdef USE_BUMPMAP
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xp=`#define PI 3.141592653589793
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
} // validated`,yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mp=`vec3 transformedNormal = objectNormal;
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
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kp=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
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
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$p=`PhysicalMaterial material;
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
#endif`,Yp=`struct PhysicalMaterial {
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
}`,jp=`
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rm=`#if defined( USE_POINTS_UV )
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
#endif`,om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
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
#endif`,um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_m=`#ifdef USE_NORMALMAP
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
#endif`,xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nm=`float getShadowMask() {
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
}`,Um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fm=`#ifdef USE_SKINNING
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
#endif`,km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,Om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Km=`uniform sampler2D t2D;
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,dg=`#define LAMBERT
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
}`,ug=`#define LAMBERT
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
}`,fg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,vg=`#define PHONG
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
}`,_g=`#define PHONG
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
}`,xg=`#define STANDARD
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
}`,yg=`#define STANDARD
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
}`,Mg=`#define TOON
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
}`,bg=`#define TOON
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
}`,Sg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Kf,alphahash_pars_fragment:Zf,alphamap_fragment:Jf,alphamap_pars_fragment:Qf,alphatest_fragment:tp,alphatest_pars_fragment:ep,aomap_fragment:np,aomap_pars_fragment:ip,batching_pars_vertex:sp,batching_vertex:rp,begin_vertex:op,beginnormal_vertex:ap,bsdfs:lp,iridescence_fragment:cp,bumpmap_pars_fragment:hp,clipping_planes_fragment:dp,clipping_planes_pars_fragment:up,clipping_planes_pars_vertex:fp,clipping_planes_vertex:pp,color_fragment:mp,color_pars_fragment:gp,color_pars_vertex:vp,color_vertex:_p,common:xp,cube_uv_reflection_fragment:yp,defaultnormal_vertex:Mp,displacementmap_pars_vertex:bp,displacementmap_vertex:Sp,emissivemap_fragment:wp,emissivemap_pars_fragment:Ep,colorspace_fragment:Tp,colorspace_pars_fragment:Ap,envmap_fragment:Cp,envmap_common_pars_fragment:Rp,envmap_pars_fragment:Pp,envmap_pars_vertex:Lp,envmap_physical_pars_fragment:Gp,envmap_vertex:Ip,fog_vertex:Dp,fog_pars_vertex:Np,fog_fragment:Up,fog_pars_fragment:Fp,gradientmap_pars_fragment:kp,lightmap_pars_fragment:Bp,lights_lambert_fragment:Op,lights_lambert_pars_fragment:zp,lights_pars_begin:Hp,lights_toon_fragment:Vp,lights_toon_pars_fragment:Wp,lights_phong_fragment:qp,lights_phong_pars_fragment:Xp,lights_physical_fragment:$p,lights_physical_pars_fragment:Yp,lights_fragment_begin:jp,lights_fragment_maps:Kp,lights_fragment_end:Zp,logdepthbuf_fragment:Jp,logdepthbuf_pars_fragment:Qp,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:em,map_fragment:nm,map_pars_fragment:im,map_particle_fragment:sm,map_particle_pars_fragment:rm,metalnessmap_fragment:om,metalnessmap_pars_fragment:am,morphinstance_vertex:lm,morphcolor_vertex:cm,morphnormal_vertex:hm,morphtarget_pars_vertex:dm,morphtarget_vertex:um,normal_fragment_begin:fm,normal_fragment_maps:pm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:vm,normalmap_pars_fragment:_m,clearcoat_normal_fragment_begin:xm,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:bm,opaque_fragment:Sm,packing:wm,premultiplied_alpha_fragment:Em,project_vertex:Tm,dithering_fragment:Am,dithering_pars_fragment:Cm,roughnessmap_fragment:Rm,roughnessmap_pars_fragment:Pm,shadowmap_pars_fragment:Lm,shadowmap_pars_vertex:Im,shadowmap_vertex:Dm,shadowmask_pars_fragment:Nm,skinbase_vertex:Um,skinning_pars_vertex:Fm,skinning_vertex:km,skinnormal_vertex:Bm,specularmap_fragment:Om,specularmap_pars_fragment:zm,tonemapping_fragment:Hm,tonemapping_pars_fragment:Gm,transmission_fragment:Vm,transmission_pars_fragment:Wm,uv_pars_fragment:qm,uv_pars_vertex:Xm,uv_vertex:$m,worldpos_vertex:Ym,background_vert:jm,background_frag:Km,backgroundCube_vert:Zm,backgroundCube_frag:Jm,cube_vert:Qm,cube_frag:tg,depth_vert:eg,depth_frag:ng,distanceRGBA_vert:ig,distanceRGBA_frag:sg,equirect_vert:rg,equirect_frag:og,linedashed_vert:ag,linedashed_frag:lg,meshbasic_vert:cg,meshbasic_frag:hg,meshlambert_vert:dg,meshlambert_frag:ug,meshmatcap_vert:fg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:vg,meshphong_frag:_g,meshphysical_vert:xg,meshphysical_frag:yg,meshtoon_vert:Mg,meshtoon_frag:bg,points_vert:Sg,points_frag:wg,shadow_vert:Eg,shadow_frag:Tg,sprite_vert:Ag,sprite_frag:Cg},ot={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},vn={basic:{uniforms:Le([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Le([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Xt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Le([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Le([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Le([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Xt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Le([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Le([ot.points,ot.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Le([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Le([ot.common,ot.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Le([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Le([ot.sprite,ot.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Le([ot.common,ot.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Le([ot.lights,ot.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};vn.physical={uniforms:Le([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const yr={r:0,b:0,g:0},ui=new Ze,Rg=new ce;function Pg(r,t,e,n,i,s,o){const a=new Xt(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function v(_){let y=!1;const x=g(_);x===null?p(a,l):x&&x.isColor&&(p(x,1),y=!0);const R=r.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(_,y){const x=g(y);x&&(x.isCubeTexture||x.mapping===ho)?(h===void 0&&(h=new be(new ps(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:ds(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ui.copy(y.backgroundRotation),ui.x*=-1,ui.y*=-1,ui.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(ui)),h.material.toneMapped=jt.getTransfer(x.colorSpace)!==ne,(d!==x||u!==x.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new be(new ms(2,2),new ri({name:"BackgroundMaterial",uniforms:ds(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=jt.getTransfer(x.colorSpace)!==ne,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,f=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(yr,gd(r)),n.buffers.color.setClear(yr.r,yr.g,yr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:v,addToRenderList:m}}function Lg(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,o=!1;function a(b,P,V,L,U){let N=!1;const D=d(L,V,P);s!==D&&(s=D,c(s.object)),N=f(b,L,V,U),N&&g(b,L,V,U),U!==null&&t.update(U,r.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,x(b,P,V,L),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return r.createVertexArray()}function c(b){return r.bindVertexArray(b)}function h(b){return r.deleteVertexArray(b)}function d(b,P,V){const L=V.wireframe===!0;let U=n[b.id];U===void 0&&(U={},n[b.id]=U);let N=U[P.id];N===void 0&&(N={},U[P.id]=N);let D=N[L];return D===void 0&&(D=u(l()),N[L]=D),D}function u(b){const P=[],V=[],L=[];for(let U=0;U<e;U++)P[U]=0,V[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:L,object:b,attributes:{},index:null}}function f(b,P,V,L){const U=s.attributes,N=P.attributes;let D=0;const $=V.getAttributes();for(const z in $)if($[z].location>=0){const rt=U[z];let ut=N[z];if(ut===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),rt===void 0||rt.attribute!==ut||ut&&rt.data!==ut.data)return!0;D++}return s.attributesNum!==D||s.index!==L}function g(b,P,V,L){const U={},N=P.attributes;let D=0;const $=V.getAttributes();for(const z in $)if($[z].location>=0){let rt=N[z];rt===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor));const ut={};ut.attribute=rt,rt&&rt.data&&(ut.data=rt.data),U[z]=ut,D++}s.attributes=U,s.attributesNum=D,s.index=L}function v(){const b=s.newAttributes;for(let P=0,V=b.length;P<V;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){const V=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;V[b]=1,L[b]===0&&(r.enableVertexAttribArray(b),L[b]=1),U[b]!==P&&(r.vertexAttribDivisor(b,P),U[b]=P)}function _(){const b=s.newAttributes,P=s.enabledAttributes;for(let V=0,L=P.length;V<L;V++)P[V]!==b[V]&&(r.disableVertexAttribArray(V),P[V]=0)}function y(b,P,V,L,U,N,D){D===!0?r.vertexAttribIPointer(b,P,V,U,N):r.vertexAttribPointer(b,P,V,L,U,N)}function x(b,P,V,L){v();const U=L.attributes,N=V.getAttributes(),D=P.defaultAttributeValues;for(const $ in N){const z=N[$];if(z.location>=0){let Z=U[$];if(Z===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){const rt=Z.normalized,ut=Z.itemSize,st=t.get(Z);if(st===void 0)continue;const Ht=st.buffer,j=st.type,et=st.bytesPerElement,yt=j===r.INT||j===r.UNSIGNED_INT||Z.gpuType===ll;if(Z.isInterleavedBufferAttribute){const at=Z.data,Rt=at.stride,It=Z.offset;if(at.isInstancedInterleavedBuffer){for(let zt=0;zt<z.locationSize;zt++)p(z.location+zt,at.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let zt=0;zt<z.locationSize;zt++)m(z.location+zt);r.bindBuffer(r.ARRAY_BUFFER,Ht);for(let zt=0;zt<z.locationSize;zt++)y(z.location+zt,ut/z.locationSize,j,rt,Rt*et,(It+ut/z.locationSize*zt)*et,yt)}else{if(Z.isInstancedBufferAttribute){for(let at=0;at<z.locationSize;at++)p(z.location+at,Z.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let at=0;at<z.locationSize;at++)m(z.location+at);r.bindBuffer(r.ARRAY_BUFFER,Ht);for(let at=0;at<z.locationSize;at++)y(z.location+at,ut/z.locationSize,j,rt,ut*et,ut/z.locationSize*at*et,yt)}}else if(D!==void 0){const rt=D[$];if(rt!==void 0)switch(rt.length){case 2:r.vertexAttrib2fv(z.location,rt);break;case 3:r.vertexAttrib3fv(z.location,rt);break;case 4:r.vertexAttrib4fv(z.location,rt);break;default:r.vertexAttrib1fv(z.location,rt)}}}}_()}function R(){I();for(const b in n){const P=n[b];for(const V in P){const L=P[V];for(const U in L)h(L[U].object),delete L[U];delete P[V]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const V in P){const L=P[V];for(const U in L)h(L[U].object),delete L[U];delete P[V]}delete n[b.id]}function A(b){for(const P in n){const V=n[P];if(V[b.id]===void 0)continue;const L=V[b.id];for(const U in L)h(L[U].object),delete L[U];delete V[b.id]}}function I(){E(),o=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Ig(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(r.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Dg(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==ln&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const I=A===Ys&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Vn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Bn&&!I)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:R,maxSamples:T}}function Ng(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new kn,a=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=r.get(d);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const _=s?0:n,y=_*4;let x=p.clippingState||null;l.value=x,x=h(g,u,y,f);for(let R=0;R!==y;++R)x[R]=e[R];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==v;++y,x+=4)o.copy(d[y]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Ug(r){let t=new WeakMap;function e(o,a){return a===Ma?o.mapping=as:a===ba&&(o.mapping=ls),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ma||a===ba)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Xf(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class yd extends vd{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ki=4,vc=[.125,.215,.35,.446,.526,.582],vi=20,Oo=new yd,_c=new Xt;let zo=null,Ho=0,Go=0,Vo=!1;const mi=(1+Math.sqrt(5))/2,Hi=1/mi,xc=[new H(-mi,Hi,0),new H(mi,Hi,0),new H(-Hi,0,mi),new H(Hi,0,mi),new H(0,mi,-Hi),new H(0,mi,Hi),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)];class yc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){zo=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),Go=this._renderer.getActiveMipmapLevel(),Vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zo,Ho,Go),this._renderer.xr.enabled=Vo,t.scissorTest=!1,Mr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===as||t.mapping===ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zo=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),Go=this._renderer.getActiveMipmapLevel(),Vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:Ys,format:ln,colorSpace:us,depthBuffer:!1},i=Mc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fg(s)),this._blurMaterial=kg(s,t,e)}return i}_compileMaterial(t){const e=new be(this._lodPlanes[0],t);this._renderer.compile(e,Oo)}_sceneToCubeUV(t,e,n,i){const a=new Ye(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(_c),h.toneMapping=ii,h.autoClear=!1;const f=new vl({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new be(new ps,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(_c),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const y=this._cubeSize;Mr(i,_*y,p>2?y:0,y,y),h.setRenderTarget(i),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===as||t.mapping===ls;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bc());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Mr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Oo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=xc[(i-s-1)%xc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new be(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*vi-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):vi;m>vi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);const p=[];let _=0;for(let A=0;A<vi;++A){const I=A/v,E=Math.exp(-I*I/2);p.push(E),A===0?_+=E:A<m&&(_+=2*E)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;const x=this._sizeLods[i],R=3*x*(i>y-Ki?i-y+Ki:0),T=4*(this._cubeSize-x);Mr(e,R,T,3*x,2*x),l.setRenderTarget(e),l.render(d,Oo)}}function Fg(r){const t=[],e=[],n=[];let i=r;const s=r-Ki+1+vc.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Ki?l=vc[o-r+Ki-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,I=T>2?0:-1,E=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];_.set(E,v*g*T),y.set(u,m*g*T);const b=[T,T,T,T,T,T];x.set(b,p*g*T)}const R=new Mn;R.setAttribute("position",new dn(_,v)),R.setAttribute("uv",new dn(y,m)),R.setAttribute("faceIndex",new dn(x,p)),t.push(R),i>Ki&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mc(r,t,e){const n=new Si(r,t,e);return n.texture.mapping=ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function kg(r,t,e){const n=new Float32Array(vi),i=new H(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:xl(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function bc(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xl(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Sc(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function xl(){return`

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
	`}function Bg(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ma||l===ba,h=l===as||l===ls;if(c||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new yc(r)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new yc(r)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Og(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Fs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function zg(r,t,e,n){const i={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}u.removeEventListener("dispose",o),delete i[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],r.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],r.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let y=0,x=_.length;y<x;y+=3){const R=_[y+0],T=_[y+1],A=_[y+2];u.push(R,T,T,A,A,R)}}else if(g!==void 0){const _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const R=y+0,T=y+1,A=y+2;u.push(R,T,T,A,A,R)}}else return;const m=new(cd(u)?md:pd)(u,1);m.version=v;const p=s.get(d);p&&t.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Hg(r,t,e){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,f){r.drawElements(n,f,s,u*o),e.update(f,n,1)}function c(u,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,u*o,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Gg(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Vg(r,t,e){const n=new WeakMap,i=new ue;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let b=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var f=b;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let R=a.attributes.position.count*x,T=1;R>t.maxTextureSize&&(T=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const A=new Float32Array(R*T*4*d),I=new dd(A,R,T,d);I.type=Bn,I.needsUpdate=!0;const E=x*4;for(let P=0;P<d;P++){const V=p[P],L=_[P],U=y[P],N=R*T*4*P;for(let D=0;D<V.count;D++){const $=D*E;g===!0&&(i.fromBufferAttribute(V,D),A[N+$+0]=i.x,A[N+$+1]=i.y,A[N+$+2]=i.z,A[N+$+3]=0),v===!0&&(i.fromBufferAttribute(L,D),A[N+$+4]=i.x,A[N+$+5]=i.y,A[N+$+6]=i.z,A[N+$+7]=0),m===!0&&(i.fromBufferAttribute(U,D),A[N+$+8]=i.x,A[N+$+9]=i.y,A[N+$+10]=i.z,A[N+$+11]=U.itemSize===4?i.w:1)}}u={count:d,texture:I,size:new Bt(R,T)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Wg(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class Md extends Ne{constructor(t,e,n,i,s,o,a,l,c,h=es){if(h!==es&&h!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===es&&(n=bi),n===void 0&&h===hs&&(n=cs),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:hn,this.minFilter=l!==void 0?l:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const bd=new Ne,wc=new Md(1,1),Sd=new dd,wd=new Pf,Ed=new _d,Ec=[],Tc=[],Ac=new Float32Array(16),Cc=new Float32Array(9),Rc=new Float32Array(4);function gs(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Ec[i];if(s===void 0&&(s=new Float32Array(i),Ec[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function _e(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function xe(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function fo(r,t){let e=Tc[t];e===void 0&&(e=new Int32Array(t),Tc[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function qg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Xg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;r.uniform2fv(this.addr,t),xe(e,t)}}function $g(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;r.uniform3fv(this.addr,t),xe(e,t)}}function Yg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;r.uniform4fv(this.addr,t),xe(e,t)}}function jg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;Rc.set(n),r.uniformMatrix2fv(this.addr,!1,Rc),xe(e,n)}}function Kg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;Cc.set(n),r.uniformMatrix3fv(this.addr,!1,Cc),xe(e,n)}}function Zg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;Ac.set(n),r.uniformMatrix4fv(this.addr,!1,Ac),xe(e,n)}}function Jg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Qg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;r.uniform2iv(this.addr,t),xe(e,t)}}function t0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;r.uniform3iv(this.addr,t),xe(e,t)}}function e0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;r.uniform4iv(this.addr,t),xe(e,t)}}function n0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function i0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;r.uniform2uiv(this.addr,t),xe(e,t)}}function s0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;r.uniform3uiv(this.addr,t),xe(e,t)}}function r0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;r.uniform4uiv(this.addr,t),xe(e,t)}}function o0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(wc.compareFunction=ld,s=wc):s=bd,e.setTexture2D(t||s,i)}function a0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||wd,i)}function l0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Ed,i)}function c0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Sd,i)}function h0(r){switch(r){case 5126:return qg;case 35664:return Xg;case 35665:return $g;case 35666:return Yg;case 35674:return jg;case 35675:return Kg;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return Qg;case 35668:case 35672:return t0;case 35669:case 35673:return e0;case 5125:return n0;case 36294:return i0;case 36295:return s0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return c0}}function d0(r,t){r.uniform1fv(this.addr,t)}function u0(r,t){const e=gs(t,this.size,2);r.uniform2fv(this.addr,e)}function f0(r,t){const e=gs(t,this.size,3);r.uniform3fv(this.addr,e)}function p0(r,t){const e=gs(t,this.size,4);r.uniform4fv(this.addr,e)}function m0(r,t){const e=gs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function g0(r,t){const e=gs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function v0(r,t){const e=gs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function _0(r,t){r.uniform1iv(this.addr,t)}function x0(r,t){r.uniform2iv(this.addr,t)}function y0(r,t){r.uniform3iv(this.addr,t)}function M0(r,t){r.uniform4iv(this.addr,t)}function b0(r,t){r.uniform1uiv(this.addr,t)}function S0(r,t){r.uniform2uiv(this.addr,t)}function w0(r,t){r.uniform3uiv(this.addr,t)}function E0(r,t){r.uniform4uiv(this.addr,t)}function T0(r,t,e){const n=this.cache,i=t.length,s=fo(e,i);_e(n,s)||(r.uniform1iv(this.addr,s),xe(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||bd,s[o])}function A0(r,t,e){const n=this.cache,i=t.length,s=fo(e,i);_e(n,s)||(r.uniform1iv(this.addr,s),xe(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||wd,s[o])}function C0(r,t,e){const n=this.cache,i=t.length,s=fo(e,i);_e(n,s)||(r.uniform1iv(this.addr,s),xe(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Ed,s[o])}function R0(r,t,e){const n=this.cache,i=t.length,s=fo(e,i);_e(n,s)||(r.uniform1iv(this.addr,s),xe(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Sd,s[o])}function P0(r){switch(r){case 5126:return d0;case 35664:return u0;case 35665:return f0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return v0;case 5124:case 35670:return _0;case 35667:case 35671:return x0;case 35668:case 35672:return y0;case 35669:case 35673:return M0;case 5125:return b0;case 36294:return S0;case 36295:return w0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return R0}}class L0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h0(e.type)}}class I0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P0(e.type)}}class D0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Wo=/(\w+)(\])?(\[|\.)?/g;function Pc(r,t){r.seq.push(t),r.map[t.id]=t}function N0(r,t,e){const n=r.name,i=n.length;for(Wo.lastIndex=0;;){const s=Wo.exec(n),o=Wo.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Pc(e,c===void 0?new L0(a,r,t):new I0(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new D0(a),Pc(e,d)),e=d}}}class Xr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);N0(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Lc(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const U0=37297;let F0=0;function k0(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Ic=new Ut;function B0(r){jt._getMatrix(Ic,jt.workingColorSpace,r);const t=`mat3( ${Ic.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(r)){case uo:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Dc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+k0(r.getShaderSource(t),o)}else return i}function O0(r,t){const e=B0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function z0(r,t){let e;switch(t){case Gu:e="Linear";break;case Vu:e="Reinhard";break;case Wu:e="Cineon";break;case qu:e="ACESFilmic";break;case $u:e="AgX";break;case jh:e="Neutral";break;case Xu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const br=new H;function H0(){jt.getLuminanceCoefficients(br);const r=br.x.toFixed(4),t=br.y.toFixed(4),e=br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function V0(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function W0(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function ks(r){return r!==""}function Nc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(r){return r.replace(q0,$0)}const X0=new Map;function $0(r,t){let e=kt[t];if(e===void 0){const n=X0.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qa(e)}const Y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fc(r){return r.replace(Y0,j0)}function j0(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function kc(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function K0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Xh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function Z0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case as:case ls:t="ENVMAP_TYPE_CUBE";break;case ho:t="ENVMAP_TYPE_CUBE_UV";break}return t}function J0(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ls:t="ENVMAP_MODE_REFRACTION";break}return t}function Q0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Yh:t="ENVMAP_BLENDING_MULTIPLY";break;case zu:t="ENVMAP_BLENDING_MIX";break;case Hu:t="ENVMAP_BLENDING_ADD";break}return t}function tv(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ev(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=K0(e),c=Z0(e),h=J0(e),d=Q0(e),u=tv(e),f=G0(e),g=V0(s),v=i.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ks).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ks).join(`
`),p.length>0&&(p+=`
`)):(m=[kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),p=[kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?kt.tonemapping_pars_fragment:"",e.toneMapping!==ii?z0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,O0("linearToOutputTexel",e.outputColorSpace),H0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ks).join(`
`)),o=Qa(o),o=Nc(o,e),o=Uc(o,e),a=Qa(a),a=Nc(a,e),a=Uc(a,e),o=Fc(o),a=Fc(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=_+m+o,x=_+p+a,R=Lc(i,i.VERTEX_SHADER,y),T=Lc(i,i.FRAGMENT_SHADER,x);i.attachShader(v,R),i.attachShader(v,T),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(P){if(r.debug.checkShaderErrors){const V=i.getProgramInfoLog(v).trim(),L=i.getShaderInfoLog(R).trim(),U=i.getShaderInfoLog(T).trim();let N=!0,D=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(N=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,R,T);else{const $=Dc(i,R,"vertex"),z=Dc(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+$+`
`+z)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(L===""||U==="")&&(D=!1);D&&(P.diagnostics={runnable:N,programLog:V,vertexShader:{log:L,prefix:m},fragmentShader:{log:U,prefix:p}})}i.deleteShader(R),i.deleteShader(T),I=new Xr(i,v),E=W0(i,v)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(v,U0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=T,this}let nv=0;class iv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new sv(t),e.set(t,n)),n}}class sv{constructor(t){this.id=nv++,this.code=t,this.usedTimes=0}}function rv(r,t,e,n,i,s,o){const a=new gl,l=new iv,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,b,P,V,L){const U=V.fog,N=L.geometry,D=E.isMeshStandardMaterial?V.environment:null,$=(E.isMeshStandardMaterial?e:t).get(E.envMap||D),z=$&&$.mapping===ho?$.image.height:null,Z=g[E.type];E.precision!==null&&(f=i.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const rt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ut=rt!==void 0?rt.length:0;let st=0;N.morphAttributes.position!==void 0&&(st=1),N.morphAttributes.normal!==void 0&&(st=2),N.morphAttributes.color!==void 0&&(st=3);let Ht,j,et,yt;if(Z){const te=vn[Z];Ht=te.vertexShader,j=te.fragmentShader}else Ht=E.vertexShader,j=E.fragmentShader,l.update(E),et=l.getVertexShaderID(E),yt=l.getFragmentShaderID(E);const at=r.getRenderTarget(),Rt=r.state.buffers.depth.getReversed(),It=L.isInstancedMesh===!0,zt=L.isBatchedMesh===!0,he=!!E.map,$t=!!E.matcap,fe=!!$,O=!!E.aoMap,qe=!!E.lightMap,Gt=!!E.bumpMap,Vt=!!E.normalMap,At=!!E.displacementMap,re=!!E.emissiveMap,Tt=!!E.metalnessMap,C=!!E.roughnessMap,S=E.anisotropy>0,W=E.clearcoat>0,J=E.dispersion>0,tt=E.iridescence>0,K=E.sheen>0,wt=E.transmission>0,dt=S&&!!E.anisotropyMap,gt=W&&!!E.clearcoatMap,Yt=W&&!!E.clearcoatNormalMap,nt=W&&!!E.clearcoatRoughnessMap,_t=tt&&!!E.iridescenceMap,Ct=tt&&!!E.iridescenceThicknessMap,Pt=K&&!!E.sheenColorMap,xt=K&&!!E.sheenRoughnessMap,Wt=!!E.specularMap,Ft=!!E.specularColorMap,ie=!!E.specularIntensityMap,F=wt&&!!E.transmissionMap,ht=wt&&!!E.thicknessMap,Y=!!E.gradientMap,Q=!!E.alphaMap,mt=E.alphaTest>0,ft=!!E.alphaHash,Dt=!!E.extensions;let de=ii;E.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(de=r.toneMapping);const Te={shaderID:Z,shaderType:E.type,shaderName:E.name,vertexShader:Ht,fragmentShader:j,defines:E.defines,customVertexShaderID:et,customFragmentShaderID:yt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:zt,batchingColor:zt&&L._colorsTexture!==null,instancing:It,instancingColor:It&&L.instanceColor!==null,instancingMorph:It&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:at===null?r.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:us,alphaToCoverage:!!E.alphaToCoverage,map:he,matcap:$t,envMap:fe,envMapMode:fe&&$.mapping,envMapCubeUVHeight:z,aoMap:O,lightMap:qe,bumpMap:Gt,normalMap:Vt,displacementMap:u&&At,emissiveMap:re,normalMapObjectSpace:Vt&&E.normalMapType===Zu,normalMapTangentSpace:Vt&&E.normalMapType===ad,metalnessMap:Tt,roughnessMap:C,anisotropy:S,anisotropyMap:dt,clearcoat:W,clearcoatMap:gt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:nt,dispersion:J,iridescence:tt,iridescenceMap:_t,iridescenceThicknessMap:Ct,sheen:K,sheenColorMap:Pt,sheenRoughnessMap:xt,specularMap:Wt,specularColorMap:Ft,specularIntensityMap:ie,transmission:wt,transmissionMap:F,thicknessMap:ht,gradientMap:Y,opaque:E.transparent===!1&&E.blending===ts&&E.alphaToCoverage===!1,alphaMap:Q,alphaTest:mt,alphaHash:ft,combine:E.combine,mapUv:he&&v(E.map.channel),aoMapUv:O&&v(E.aoMap.channel),lightMapUv:qe&&v(E.lightMap.channel),bumpMapUv:Gt&&v(E.bumpMap.channel),normalMapUv:Vt&&v(E.normalMap.channel),displacementMapUv:At&&v(E.displacementMap.channel),emissiveMapUv:re&&v(E.emissiveMap.channel),metalnessMapUv:Tt&&v(E.metalnessMap.channel),roughnessMapUv:C&&v(E.roughnessMap.channel),anisotropyMapUv:dt&&v(E.anisotropyMap.channel),clearcoatMapUv:gt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:xt&&v(E.sheenRoughnessMap.channel),specularMapUv:Wt&&v(E.specularMap.channel),specularColorMapUv:Ft&&v(E.specularColorMap.channel),specularIntensityMapUv:ie&&v(E.specularIntensityMap.channel),transmissionMapUv:F&&v(E.transmissionMap.channel),thicknessMapUv:ht&&v(E.thicknessMap.channel),alphaMapUv:Q&&v(E.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Vt||S),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(he||Q),fog:!!U,useFog:E.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Rt,skinning:L.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:st,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:de,decodeVideoTexture:he&&E.map.isVideoTexture===!0&&jt.getTransfer(E.map.colorSpace)===ne,decodeVideoTextureEmissive:re&&E.emissiveMap.isVideoTexture===!0&&jt.getTransfer(E.emissiveMap.colorSpace)===ne,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===xn,flipSided:E.side===ke,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Dt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&E.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function p(E){const b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(const P in E.defines)b.push(P),b.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(_(b,E),y(b,E),b.push(r.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function _(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function y(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){const b=g[E.type];let P;if(b){const V=vn[b];P=Gf.clone(V.uniforms)}else P=E.uniforms;return P}function R(E,b){let P;for(let V=0,L=h.length;V<L;V++){const U=h[V];if(U.cacheKey===b){P=U,++P.usedTimes;break}}return P===void 0&&(P=new ev(r,b,E,s),h.push(P)),P}function T(E){if(--E.usedTimes===0){const b=h.indexOf(E);h[b]=h[h.length-1],h.pop(),E.destroy()}}function A(E){l.remove(E)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:I}}function ov(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function av(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Bc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Oc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,f,g,v,m){let p=r[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},r[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function a(d,u,f,g,v,m){const p=o(d,u,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(d,u,f,g,v,m){const p=o(d,u,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||av),n.length>1&&n.sort(u||Bc),i.length>1&&i.sort(u||Bc)}function h(){for(let d=t,u=r.length;d<u;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function lv(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new Oc,r.set(n,[o])):i>=s.length?(o=new Oc,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function cv(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Xt};break;case"SpotLight":e={position:new H,direction:new H,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new H,halfWidth:new H,halfHeight:new H};break}return r[t.id]=e,e}}}function hv(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let dv=0;function uv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function fv(r){const t=new cv,e=hv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const i=new H,s=new ce,o=new ce;function a(c){let h=0,d=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,y=0,x=0,R=0,T=0,A=0;c.sort(uv);for(let E=0,b=c.length;E<b;E++){const P=c[E],V=P.color,L=P.intensity,U=P.distance,N=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=V.r*L,d+=V.g*L,u+=V.b*L;else if(P.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(P.sh.coefficients[D],L);A++}else if(P.isDirectionalLight){const D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,z=e.get(P);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=P.shadow.matrix,_++}n.directional[f]=D,f++}else if(P.isSpotLight){const D=t.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(V).multiplyScalar(L),D.distance=U,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,n.spot[v]=D;const $=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,$.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[v]=$.matrix,P.castShadow){const z=e.get(P);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=N,x++}v++}else if(P.isRectAreaLight){const D=t.get(P);D.color.copy(V).multiplyScalar(L),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=D,m++}else if(P.isPointLight){const D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){const $=P.shadow,z=e.get(P);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,z.shadowCameraNear=$.camera.near,z.shadowCameraFar=$.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=D,g++}else if(P.isHemisphereLight){const D=t.get(P);D.skyColor.copy(P.color).multiplyScalar(L),D.groundColor.copy(P.groundColor).multiplyScalar(L),n.hemi[p]=D,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==_||I.numPointShadows!==y||I.numSpotShadows!==x||I.numSpotMaps!==R||I.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,I.directionalLength=f,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=_,I.numPointShadows=y,I.numSpotShadows=x,I.numSpotMaps=R,I.numLightProbes=A,n.version=dv++)}function l(c,h){let d=0,u=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const y=c[p];if(y.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function zc(r){const t=new fv(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function pv(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new zc(r),t.set(i,[a])):s>=o.length?(a=new zc(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class mv extends Ti{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gv extends Ti{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
}`;function xv(r,t,e){let n=new _l;const i=new Bt,s=new Bt,o=new ue,a=new mv({depthPacking:Ku}),l=new gv,c={},h=e.maxTextureSize,d={[si]:ke,[ke]:si,[xn]:xn},u=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:vv,fragmentShader:_v}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Mn;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new be(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xh;let p=this.type;this.render=function(T,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=r.getRenderTarget(),b=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),V=r.state;V.setBlending(ni),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const L=p!==Fn&&this.type===Fn,U=p===Fn&&this.type!==Fn;for(let N=0,D=T.length;N<D;N++){const $=T[N],z=$.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const Z=z.getFrameExtents();if(i.multiply(Z),s.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Z.x),i.x=s.x*Z.x,z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Z.y),i.y=s.y*Z.y,z.mapSize.y=s.y)),z.map===null||L===!0||U===!0){const ut=this.type!==Fn?{minFilter:hn,magFilter:hn}:{};z.map!==null&&z.map.dispose(),z.map=new Si(i.x,i.y,ut),z.map.texture.name=$.name+".shadowMap",z.camera.updateProjectionMatrix()}r.setRenderTarget(z.map),r.clear();const rt=z.getViewportCount();for(let ut=0;ut<rt;ut++){const st=z.getViewport(ut);o.set(s.x*st.x,s.y*st.y,s.x*st.z,s.y*st.w),V.viewport(o),z.updateMatrices($,ut),n=z.getFrustum(),x(A,I,z.camera,$,this.type)}z.isPointLightShadow!==!0&&this.type===Fn&&_(z,I),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(E,b,P)};function _(T,A){const I=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Si(i.x,i.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(A,null,I,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(A,null,I,f,v,null)}function y(T,A,I,E){let b=null;const P=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)b=P;else if(b=I.isPointLight===!0?l:a,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const V=b.uuid,L=A.uuid;let U=c[V];U===void 0&&(U={},c[V]=U);let N=U[L];N===void 0&&(N=b.clone(),U[L]=N,A.addEventListener("dispose",R)),b=N}if(b.visible=A.visible,b.wireframe=A.wireframe,E===Fn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:d[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const V=r.properties.get(b);V.light=I}return b}function x(T,A,I,E,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Fn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const L=t.update(T),U=T.material;if(Array.isArray(U)){const N=L.groups;for(let D=0,$=N.length;D<$;D++){const z=N[D],Z=U[z.materialIndex];if(Z&&Z.visible){const rt=y(T,Z,E,b);T.onBeforeShadow(r,T,A,I,L,rt,z),r.renderBufferDirect(I,null,L,rt,T,z),T.onAfterShadow(r,T,A,I,L,rt,z)}}}else if(U.visible){const N=y(T,U,E,b);T.onBeforeShadow(r,T,A,I,L,N,null),r.renderBufferDirect(I,null,L,N,T,null),T.onAfterShadow(r,T,A,I,L,N,null)}}const V=T.children;for(let L=0,U=V.length;L<U;L++)x(V[L],A,I,E,b)}function R(T){T.target.removeEventListener("dispose",R);for(const I in c){const E=c[I],b=T.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}const yv={[pa]:ma,[ga]:xa,[va]:ya,[os]:_a,[ma]:pa,[xa]:ga,[ya]:va,[_a]:os};function Mv(r,t){function e(){let F=!1;const ht=new ue;let Y=null;const Q=new ue(0,0,0,0);return{setMask:function(mt){Y!==mt&&!F&&(r.colorMask(mt,mt,mt,mt),Y=mt)},setLocked:function(mt){F=mt},setClear:function(mt,ft,Dt,de,Te){Te===!0&&(mt*=de,ft*=de,Dt*=de),ht.set(mt,ft,Dt,de),Q.equals(ht)===!1&&(r.clearColor(mt,ft,Dt,de),Q.copy(ht))},reset:function(){F=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let F=!1,ht=!1,Y=null,Q=null,mt=null;return{setReversed:function(ft){if(ht!==ft){const Dt=t.get("EXT_clip_control");ht?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);const de=mt;mt=null,this.setClear(de)}ht=ft},getReversed:function(){return ht},setTest:function(ft){ft?at(r.DEPTH_TEST):Rt(r.DEPTH_TEST)},setMask:function(ft){Y!==ft&&!F&&(r.depthMask(ft),Y=ft)},setFunc:function(ft){if(ht&&(ft=yv[ft]),Q!==ft){switch(ft){case pa:r.depthFunc(r.NEVER);break;case ma:r.depthFunc(r.ALWAYS);break;case ga:r.depthFunc(r.LESS);break;case os:r.depthFunc(r.LEQUAL);break;case va:r.depthFunc(r.EQUAL);break;case _a:r.depthFunc(r.GEQUAL);break;case xa:r.depthFunc(r.GREATER);break;case ya:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Q=ft}},setLocked:function(ft){F=ft},setClear:function(ft){mt!==ft&&(ht&&(ft=1-ft),r.clearDepth(ft),mt=ft)},reset:function(){F=!1,Y=null,Q=null,mt=null,ht=!1}}}function i(){let F=!1,ht=null,Y=null,Q=null,mt=null,ft=null,Dt=null,de=null,Te=null;return{setTest:function(te){F||(te?at(r.STENCIL_TEST):Rt(r.STENCIL_TEST))},setMask:function(te){ht!==te&&!F&&(r.stencilMask(te),ht=te)},setFunc:function(te,Je,bn){(Y!==te||Q!==Je||mt!==bn)&&(r.stencilFunc(te,Je,bn),Y=te,Q=Je,mt=bn)},setOp:function(te,Je,bn){(ft!==te||Dt!==Je||de!==bn)&&(r.stencilOp(te,Je,bn),ft=te,Dt=Je,de=bn)},setLocked:function(te){F=te},setClear:function(te){Te!==te&&(r.clearStencil(te),Te=te)},reset:function(){F=!1,ht=null,Y=null,Q=null,mt=null,ft=null,Dt=null,de=null,Te=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,R=null,T=null,A=new Xt(0,0,0),I=0,E=!1,b=null,P=null,V=null,L=null,U=null;const N=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,$=0;const z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(z)[1]),D=$>=1):z.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),D=$>=2);let Z=null,rt={};const ut=r.getParameter(r.SCISSOR_BOX),st=r.getParameter(r.VIEWPORT),Ht=new ue().fromArray(ut),j=new ue().fromArray(st);function et(F,ht,Y,Q){const mt=new Uint8Array(4),ft=r.createTexture();r.bindTexture(F,ft),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Dt=0;Dt<Y;Dt++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(ht,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,mt):r.texImage2D(ht+Dt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,mt);return ft}const yt={};yt[r.TEXTURE_2D]=et(r.TEXTURE_2D,r.TEXTURE_2D,1),yt[r.TEXTURE_CUBE_MAP]=et(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[r.TEXTURE_2D_ARRAY]=et(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),yt[r.TEXTURE_3D]=et(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(r.DEPTH_TEST),o.setFunc(os),Gt(!1),Vt(Wl),at(r.CULL_FACE),O(ni);function at(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function Rt(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function It(F,ht){return d[F]!==ht?(r.bindFramebuffer(F,ht),d[F]=ht,F===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=ht),F===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=ht),!0):!1}function zt(F,ht){let Y=f,Q=!1;if(F){Y=u.get(ht),Y===void 0&&(Y=[],u.set(ht,Y));const mt=F.textures;if(Y.length!==mt.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let ft=0,Dt=mt.length;ft<Dt;ft++)Y[ft]=r.COLOR_ATTACHMENT0+ft;Y.length=mt.length,Q=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,Q=!0);Q&&r.drawBuffers(Y)}function he(F){return g!==F?(r.useProgram(F),g=F,!0):!1}const $t={[gi]:r.FUNC_ADD,[Su]:r.FUNC_SUBTRACT,[wu]:r.FUNC_REVERSE_SUBTRACT};$t[Eu]=r.MIN,$t[Tu]=r.MAX;const fe={[Au]:r.ZERO,[Cu]:r.ONE,[Ru]:r.SRC_COLOR,[ua]:r.SRC_ALPHA,[Uu]:r.SRC_ALPHA_SATURATE,[Du]:r.DST_COLOR,[Lu]:r.DST_ALPHA,[Pu]:r.ONE_MINUS_SRC_COLOR,[fa]:r.ONE_MINUS_SRC_ALPHA,[Nu]:r.ONE_MINUS_DST_COLOR,[Iu]:r.ONE_MINUS_DST_ALPHA,[Fu]:r.CONSTANT_COLOR,[ku]:r.ONE_MINUS_CONSTANT_COLOR,[Bu]:r.CONSTANT_ALPHA,[Ou]:r.ONE_MINUS_CONSTANT_ALPHA};function O(F,ht,Y,Q,mt,ft,Dt,de,Te,te){if(F===ni){v===!0&&(Rt(r.BLEND),v=!1);return}if(v===!1&&(at(r.BLEND),v=!0),F!==bu){if(F!==m||te!==E){if((p!==gi||x!==gi)&&(r.blendEquation(r.FUNC_ADD),p=gi,x=gi),te)switch(F){case ts:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ql:r.blendFunc(r.ONE,r.ONE);break;case Xl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case $l:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ts:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ql:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Xl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case $l:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,y=null,R=null,T=null,A.set(0,0,0),I=0,m=F,E=te}return}mt=mt||ht,ft=ft||Y,Dt=Dt||Q,(ht!==p||mt!==x)&&(r.blendEquationSeparate($t[ht],$t[mt]),p=ht,x=mt),(Y!==_||Q!==y||ft!==R||Dt!==T)&&(r.blendFuncSeparate(fe[Y],fe[Q],fe[ft],fe[Dt]),_=Y,y=Q,R=ft,T=Dt),(de.equals(A)===!1||Te!==I)&&(r.blendColor(de.r,de.g,de.b,Te),A.copy(de),I=Te),m=F,E=!1}function qe(F,ht){F.side===xn?Rt(r.CULL_FACE):at(r.CULL_FACE);let Y=F.side===ke;ht&&(Y=!Y),Gt(Y),F.blending===ts&&F.transparent===!1?O(ni):O(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const Q=F.stencilWrite;a.setTest(Q),Q&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),re(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?at(r.SAMPLE_ALPHA_TO_COVERAGE):Rt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(F){b!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),b=F)}function Vt(F){F!==yu?(at(r.CULL_FACE),F!==P&&(F===Wl?r.cullFace(r.BACK):F===Mu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Rt(r.CULL_FACE),P=F}function At(F){F!==V&&(D&&r.lineWidth(F),V=F)}function re(F,ht,Y){F?(at(r.POLYGON_OFFSET_FILL),(L!==ht||U!==Y)&&(r.polygonOffset(ht,Y),L=ht,U=Y)):Rt(r.POLYGON_OFFSET_FILL)}function Tt(F){F?at(r.SCISSOR_TEST):Rt(r.SCISSOR_TEST)}function C(F){F===void 0&&(F=r.TEXTURE0+N-1),Z!==F&&(r.activeTexture(F),Z=F)}function S(F,ht,Y){Y===void 0&&(Z===null?Y=r.TEXTURE0+N-1:Y=Z);let Q=rt[Y];Q===void 0&&(Q={type:void 0,texture:void 0},rt[Y]=Q),(Q.type!==F||Q.texture!==ht)&&(Z!==Y&&(r.activeTexture(Y),Z=Y),r.bindTexture(F,ht||yt[F]),Q.type=F,Q.texture=ht)}function W(){const F=rt[Z];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{r.compressedTexImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{r.texSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{r.texSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Yt(){try{r.texStorage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{r.texStorage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{r.texImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{r.texImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(F){Ht.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),Ht.copy(F))}function xt(F){j.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),j.copy(F))}function Wt(F,ht){let Y=c.get(ht);Y===void 0&&(Y=new WeakMap,c.set(ht,Y));let Q=Y.get(F);Q===void 0&&(Q=r.getUniformBlockIndex(ht,F.name),Y.set(F,Q))}function Ft(F,ht){const Q=c.get(ht).get(F);l.get(ht)!==Q&&(r.uniformBlockBinding(ht,Q,F.__bindingPointIndex),l.set(ht,Q))}function ie(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Z=null,rt={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,R=null,T=null,A=new Xt(0,0,0),I=0,E=!1,b=null,P=null,V=null,L=null,U=null,Ht.set(0,0,r.canvas.width,r.canvas.height),j.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:at,disable:Rt,bindFramebuffer:It,drawBuffers:zt,useProgram:he,setBlending:O,setMaterial:qe,setFlipSided:Gt,setCullFace:Vt,setLineWidth:At,setPolygonOffset:re,setScissorTest:Tt,activeTexture:C,bindTexture:S,unbindTexture:W,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:_t,texImage3D:Ct,updateUBOMapping:Wt,uniformBlockBinding:Ft,texStorage2D:Yt,texStorage3D:nt,texSubImage2D:K,texSubImage3D:wt,compressedTexSubImage2D:dt,compressedTexSubImage3D:gt,scissor:Pt,viewport:xt,reset:ie}}function Hc(r,t,e,n){const i=bv(n);switch(e){case td:return r*t;case nd:return r*t;case id:return r*t*2;case sd:return r*t/i.components*i.byteLength;case dl:return r*t/i.components*i.byteLength;case rd:return r*t*2/i.components*i.byteLength;case ul:return r*t*2/i.components*i.byteLength;case ed:return r*t*3/i.components*i.byteLength;case ln:return r*t*4/i.components*i.byteLength;case fl:return r*t*4/i.components*i.byteLength;case Hr:case Gr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Vr:case Wr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ta:case Ca:return Math.max(r,16)*Math.max(t,8)/4;case Ea:case Aa:return Math.max(r,8)*Math.max(t,8)/2;case Ra:case Pa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case La:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Na:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ka:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case za:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Va:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case qa:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case qr:case Xa:case $a:return Math.ceil(r/4)*Math.ceil(t/4)*16;case od:case Ya:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ja:case Ka:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bv(r){switch(r){case Vn:case Zh:return{byteLength:1,components:1};case Vs:case Jh:case Ys:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case bi:case ll:case Bn:return{byteLength:4,components:1};case Qh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Sv(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):Qr("canvas")}function v(C,S,W){let J=1;const tt=Tt(C);if((tt.width>W||tt.height>W)&&(J=W/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const K=Math.floor(J*tt.width),wt=Math.floor(J*tt.height);d===void 0&&(d=g(K,wt));const dt=S?g(K,wt):d;return dt.width=K,dt.height=wt,dt.getContext("2d").drawImage(C,0,0,K,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+wt+")."),dt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){r.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(C,S,W,J,tt=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=S;if(S===r.RED&&(W===r.FLOAT&&(K=r.R32F),W===r.HALF_FLOAT&&(K=r.R16F),W===r.UNSIGNED_BYTE&&(K=r.R8)),S===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(K=r.R8UI),W===r.UNSIGNED_SHORT&&(K=r.R16UI),W===r.UNSIGNED_INT&&(K=r.R32UI),W===r.BYTE&&(K=r.R8I),W===r.SHORT&&(K=r.R16I),W===r.INT&&(K=r.R32I)),S===r.RG&&(W===r.FLOAT&&(K=r.RG32F),W===r.HALF_FLOAT&&(K=r.RG16F),W===r.UNSIGNED_BYTE&&(K=r.RG8)),S===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(K=r.RG8UI),W===r.UNSIGNED_SHORT&&(K=r.RG16UI),W===r.UNSIGNED_INT&&(K=r.RG32UI),W===r.BYTE&&(K=r.RG8I),W===r.SHORT&&(K=r.RG16I),W===r.INT&&(K=r.RG32I)),S===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(K=r.RGB8UI),W===r.UNSIGNED_SHORT&&(K=r.RGB16UI),W===r.UNSIGNED_INT&&(K=r.RGB32UI),W===r.BYTE&&(K=r.RGB8I),W===r.SHORT&&(K=r.RGB16I),W===r.INT&&(K=r.RGB32I)),S===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),W===r.UNSIGNED_INT&&(K=r.RGBA32UI),W===r.BYTE&&(K=r.RGBA8I),W===r.SHORT&&(K=r.RGBA16I),W===r.INT&&(K=r.RGBA32I)),S===r.RGB&&W===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),S===r.RGBA){const wt=tt?uo:jt.getTransfer(J);W===r.FLOAT&&(K=r.RGBA32F),W===r.HALF_FLOAT&&(K=r.RGBA16F),W===r.UNSIGNED_BYTE&&(K=wt===ne?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(C,S){let W;return C?S===null||S===bi||S===cs?W=r.DEPTH24_STENCIL8:S===Bn?W=r.DEPTH32F_STENCIL8:S===Vs&&(W=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===bi||S===cs?W=r.DEPTH_COMPONENT24:S===Bn?W=r.DEPTH_COMPONENT32F:S===Vs&&(W=r.DEPTH_COMPONENT16),W}function R(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==hn&&C.minFilter!==an?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function T(C){const S=C.target;S.removeEventListener("dispose",T),I(S),S.isVideoTexture&&h.delete(S)}function A(C){const S=C.target;S.removeEventListener("dispose",A),b(S)}function I(C){const S=n.get(C);if(S.__webglInit===void 0)return;const W=C.source,J=u.get(W);if(J){const tt=J[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&E(C),Object.keys(J).length===0&&u.delete(W)}n.remove(C)}function E(C){const S=n.get(C);r.deleteTexture(S.__webglTexture);const W=C.source,J=u.get(W);delete J[S.__cacheKey],o.memory.textures--}function b(C){const S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let tt=0;tt<S.__webglFramebuffer[J].length;tt++)r.deleteFramebuffer(S.__webglFramebuffer[J][tt]);else r.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)r.deleteFramebuffer(S.__webglFramebuffer[J]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const W=C.textures;for(let J=0,tt=W.length;J<tt;J++){const K=n.get(W[J]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(W[J])}n.remove(C)}let P=0;function V(){P=0}function L(){const C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function U(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function N(C,S){const W=n.get(C);if(C.isVideoTexture&&At(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){const J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(W,C,S);return}}e.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+S)}function D(C,S){const W=n.get(C);if(C.version>0&&W.__version!==C.version){j(W,C,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+S)}function $(C,S){const W=n.get(C);if(C.version>0&&W.__version!==C.version){j(W,C,S);return}e.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+S)}function z(C,S){const W=n.get(C);if(C.version>0&&W.__version!==C.version){et(W,C,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+S)}const Z={[Sa]:r.REPEAT,[yi]:r.CLAMP_TO_EDGE,[wa]:r.MIRRORED_REPEAT},rt={[hn]:r.NEAREST,[Yu]:r.NEAREST_MIPMAP_NEAREST,[nr]:r.NEAREST_MIPMAP_LINEAR,[an]:r.LINEAR,[_o]:r.LINEAR_MIPMAP_NEAREST,[ei]:r.LINEAR_MIPMAP_LINEAR},ut={[Ju]:r.NEVER,[rf]:r.ALWAYS,[Qu]:r.LESS,[ld]:r.LEQUAL,[tf]:r.EQUAL,[sf]:r.GEQUAL,[ef]:r.GREATER,[nf]:r.NOTEQUAL};function st(C,S){if(S.type===Bn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===an||S.magFilter===_o||S.magFilter===nr||S.magFilter===ei||S.minFilter===an||S.minFilter===_o||S.minFilter===nr||S.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,Z[S.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,Z[S.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,Z[S.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,rt[S.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,rt[S.minFilter]),S.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===hn||S.minFilter!==nr&&S.minFilter!==ei||S.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ht(C,S){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",T));const J=S.source;let tt=u.get(J);tt===void 0&&(tt={},u.set(J,tt));const K=U(S);if(K!==C.__cacheKey){tt[K]===void 0&&(tt[K]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,W=!0),tt[K].usedTimes++;const wt=tt[C.__cacheKey];wt!==void 0&&(tt[C.__cacheKey].usedTimes--,wt.usedTimes===0&&E(S)),C.__cacheKey=K,C.__webglTexture=tt[K].texture}return W}function j(C,S,W){let J=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=r.TEXTURE_3D);const tt=Ht(C,S),K=S.source;e.bindTexture(J,C.__webglTexture,r.TEXTURE0+W);const wt=n.get(K);if(K.version!==wt.__version||tt===!0){e.activeTexture(r.TEXTURE0+W);const dt=jt.getPrimaries(jt.workingColorSpace),gt=S.colorSpace===Qn?null:jt.getPrimaries(S.colorSpace),Yt=S.colorSpace===Qn||dt===gt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let nt=v(S.image,!1,i.maxTextureSize);nt=re(S,nt);const _t=s.convert(S.format,S.colorSpace),Ct=s.convert(S.type);let Pt=y(S.internalFormat,_t,Ct,S.colorSpace,S.isVideoTexture);st(J,S);let xt;const Wt=S.mipmaps,Ft=S.isVideoTexture!==!0,ie=wt.__version===void 0||tt===!0,F=K.dataReady,ht=R(S,nt);if(S.isDepthTexture)Pt=x(S.format===hs,S.type),ie&&(Ft?e.texStorage2D(r.TEXTURE_2D,1,Pt,nt.width,nt.height):e.texImage2D(r.TEXTURE_2D,0,Pt,nt.width,nt.height,0,_t,Ct,null));else if(S.isDataTexture)if(Wt.length>0){Ft&&ie&&e.texStorage2D(r.TEXTURE_2D,ht,Pt,Wt[0].width,Wt[0].height);for(let Y=0,Q=Wt.length;Y<Q;Y++)xt=Wt[Y],Ft?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,xt.width,xt.height,_t,Ct,xt.data):e.texImage2D(r.TEXTURE_2D,Y,Pt,xt.width,xt.height,0,_t,Ct,xt.data);S.generateMipmaps=!1}else Ft?(ie&&e.texStorage2D(r.TEXTURE_2D,ht,Pt,nt.width,nt.height),F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,nt.width,nt.height,_t,Ct,nt.data)):e.texImage2D(r.TEXTURE_2D,0,Pt,nt.width,nt.height,0,_t,Ct,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ft&&ie&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ht,Pt,Wt[0].width,Wt[0].height,nt.depth);for(let Y=0,Q=Wt.length;Y<Q;Y++)if(xt=Wt[Y],S.format!==ln)if(_t!==null)if(Ft){if(F)if(S.layerUpdates.size>0){const mt=Hc(xt.width,xt.height,S.format,S.type);for(const ft of S.layerUpdates){const Dt=xt.data.subarray(ft*mt/xt.data.BYTES_PER_ELEMENT,(ft+1)*mt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,ft,xt.width,xt.height,1,_t,Dt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,xt.width,xt.height,nt.depth,_t,xt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Y,Pt,xt.width,xt.height,nt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?F&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,xt.width,xt.height,nt.depth,_t,Ct,xt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Y,Pt,xt.width,xt.height,nt.depth,0,_t,Ct,xt.data)}else{Ft&&ie&&e.texStorage2D(r.TEXTURE_2D,ht,Pt,Wt[0].width,Wt[0].height);for(let Y=0,Q=Wt.length;Y<Q;Y++)xt=Wt[Y],S.format!==ln?_t!==null?Ft?F&&e.compressedTexSubImage2D(r.TEXTURE_2D,Y,0,0,xt.width,xt.height,_t,xt.data):e.compressedTexImage2D(r.TEXTURE_2D,Y,Pt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,xt.width,xt.height,_t,Ct,xt.data):e.texImage2D(r.TEXTURE_2D,Y,Pt,xt.width,xt.height,0,_t,Ct,xt.data)}else if(S.isDataArrayTexture)if(Ft){if(ie&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ht,Pt,nt.width,nt.height,nt.depth),F)if(S.layerUpdates.size>0){const Y=Hc(nt.width,nt.height,S.format,S.type);for(const Q of S.layerUpdates){const mt=nt.data.subarray(Q*Y/nt.data.BYTES_PER_ELEMENT,(Q+1)*Y/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Q,nt.width,nt.height,1,_t,Ct,mt)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,_t,Ct,nt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Pt,nt.width,nt.height,nt.depth,0,_t,Ct,nt.data);else if(S.isData3DTexture)Ft?(ie&&e.texStorage3D(r.TEXTURE_3D,ht,Pt,nt.width,nt.height,nt.depth),F&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,_t,Ct,nt.data)):e.texImage3D(r.TEXTURE_3D,0,Pt,nt.width,nt.height,nt.depth,0,_t,Ct,nt.data);else if(S.isFramebufferTexture){if(ie)if(Ft)e.texStorage2D(r.TEXTURE_2D,ht,Pt,nt.width,nt.height);else{let Y=nt.width,Q=nt.height;for(let mt=0;mt<ht;mt++)e.texImage2D(r.TEXTURE_2D,mt,Pt,Y,Q,0,_t,Ct,null),Y>>=1,Q>>=1}}else if(Wt.length>0){if(Ft&&ie){const Y=Tt(Wt[0]);e.texStorage2D(r.TEXTURE_2D,ht,Pt,Y.width,Y.height)}for(let Y=0,Q=Wt.length;Y<Q;Y++)xt=Wt[Y],Ft?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,_t,Ct,xt):e.texImage2D(r.TEXTURE_2D,Y,Pt,_t,Ct,xt);S.generateMipmaps=!1}else if(Ft){if(ie){const Y=Tt(nt);e.texStorage2D(r.TEXTURE_2D,ht,Pt,Y.width,Y.height)}F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,_t,Ct,nt)}else e.texImage2D(r.TEXTURE_2D,0,Pt,_t,Ct,nt);m(S)&&p(J),wt.__version=K.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function et(C,S,W){if(S.image.length!==6)return;const J=Ht(C,S),tt=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+W);const K=n.get(tt);if(tt.version!==K.__version||J===!0){e.activeTexture(r.TEXTURE0+W);const wt=jt.getPrimaries(jt.workingColorSpace),dt=S.colorSpace===Qn?null:jt.getPrimaries(S.colorSpace),gt=S.colorSpace===Qn||wt===dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Yt=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,_t=[];for(let Q=0;Q<6;Q++)!Yt&&!nt?_t[Q]=v(S.image[Q],!0,i.maxCubemapSize):_t[Q]=nt?S.image[Q].image:S.image[Q],_t[Q]=re(S,_t[Q]);const Ct=_t[0],Pt=s.convert(S.format,S.colorSpace),xt=s.convert(S.type),Wt=y(S.internalFormat,Pt,xt,S.colorSpace),Ft=S.isVideoTexture!==!0,ie=K.__version===void 0||J===!0,F=tt.dataReady;let ht=R(S,Ct);st(r.TEXTURE_CUBE_MAP,S);let Y;if(Yt){Ft&&ie&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ht,Wt,Ct.width,Ct.height);for(let Q=0;Q<6;Q++){Y=_t[Q].mipmaps;for(let mt=0;mt<Y.length;mt++){const ft=Y[mt];S.format!==ln?Pt!==null?Ft?F&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,ft.width,ft.height,Pt,ft.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,Wt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,ft.width,ft.height,Pt,xt,ft.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,Wt,ft.width,ft.height,0,Pt,xt,ft.data)}}}else{if(Y=S.mipmaps,Ft&&ie){Y.length>0&&ht++;const Q=Tt(_t[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ht,Wt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(nt){Ft?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_t[Q].width,_t[Q].height,Pt,xt,_t[Q].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Wt,_t[Q].width,_t[Q].height,0,Pt,xt,_t[Q].data);for(let mt=0;mt<Y.length;mt++){const Dt=Y[mt].image[Q].image;Ft?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,Dt.width,Dt.height,Pt,xt,Dt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,Wt,Dt.width,Dt.height,0,Pt,xt,Dt.data)}}else{Ft?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Pt,xt,_t[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Wt,Pt,xt,_t[Q]);for(let mt=0;mt<Y.length;mt++){const ft=Y[mt];Ft?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,Pt,xt,ft.image[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,Wt,Pt,xt,ft.image[Q])}}}m(S)&&p(r.TEXTURE_CUBE_MAP),K.__version=tt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function yt(C,S,W,J,tt,K){const wt=s.convert(W.format,W.colorSpace),dt=s.convert(W.type),gt=y(W.internalFormat,wt,dt,W.colorSpace),Yt=n.get(S),nt=n.get(W);if(nt.__renderTarget=S,!Yt.__hasExternalTextures){const _t=Math.max(1,S.width>>K),Ct=Math.max(1,S.height>>K);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,gt,_t,Ct,S.depth,0,wt,dt,null):e.texImage2D(tt,K,gt,_t,Ct,0,wt,dt,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),Vt(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,tt,nt.__webglTexture,0,Gt(S)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,J,tt,nt.__webglTexture,K),e.bindFramebuffer(r.FRAMEBUFFER,null)}function at(C,S,W){if(r.bindRenderbuffer(r.RENDERBUFFER,C),S.depthBuffer){const J=S.depthTexture,tt=J&&J.isDepthTexture?J.type:null,K=x(S.stencilBuffer,tt),wt=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=Gt(S);Vt(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,dt,K,S.width,S.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,dt,K,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,K,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,wt,r.RENDERBUFFER,C)}else{const J=S.textures;for(let tt=0;tt<J.length;tt++){const K=J[tt],wt=s.convert(K.format,K.colorSpace),dt=s.convert(K.type),gt=y(K.internalFormat,wt,dt,K.colorSpace),Yt=Gt(S);W&&Vt(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Yt,gt,S.width,S.height):Vt(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Yt,gt,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,gt,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Rt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),N(S.depthTexture,0);const tt=J.__webglTexture,K=Gt(S);if(S.depthTexture.format===es)Vt(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0);else if(S.depthTexture.format===hs)Vt(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function It(C){const S=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const J=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=J}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Rt(S.__webglFramebuffer,C)}else if(W){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=r.createRenderbuffer(),at(S.__webglDepthbuffer[J],C,!1);else{const tt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[J];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,K)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),at(S.__webglDepthbuffer,C,!1);else{const J=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,tt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function zt(C,S,W){const J=n.get(C);S!==void 0&&yt(J.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&It(C)}function he(C){const S=C.texture,W=n.get(C),J=n.get(S);C.addEventListener("dispose",A);const tt=C.textures,K=C.isWebGLCubeRenderTarget===!0,wt=tt.length>1;if(wt||(J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture()),J.__version=S.version,o.memory.textures++),K){W.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[dt]=[];for(let gt=0;gt<S.mipmaps.length;gt++)W.__webglFramebuffer[dt][gt]=r.createFramebuffer()}else W.__webglFramebuffer[dt]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let dt=0;dt<S.mipmaps.length;dt++)W.__webglFramebuffer[dt]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(wt)for(let dt=0,gt=tt.length;dt<gt;dt++){const Yt=n.get(tt[dt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&Vt(C)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let dt=0;dt<tt.length;dt++){const gt=tt[dt];W.__webglColorRenderbuffer[dt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[dt]);const Yt=s.convert(gt.format,gt.colorSpace),nt=s.convert(gt.type),_t=y(gt.internalFormat,Yt,nt,gt.colorSpace,C.isXRRenderTarget===!0),Ct=Gt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ct,_t,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,W.__webglColorRenderbuffer[dt])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),at(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){e.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),st(r.TEXTURE_CUBE_MAP,S);for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)yt(W.__webglFramebuffer[dt][gt],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,gt);else yt(W.__webglFramebuffer[dt],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(S)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let dt=0,gt=tt.length;dt<gt;dt++){const Yt=tt[dt],nt=n.get(Yt);e.bindTexture(r.TEXTURE_2D,nt.__webglTexture),st(r.TEXTURE_2D,Yt),yt(W.__webglFramebuffer,C,Yt,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,0),m(Yt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let dt=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(dt,J.__webglTexture),st(dt,S),S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)yt(W.__webglFramebuffer[gt],C,S,r.COLOR_ATTACHMENT0,dt,gt);else yt(W.__webglFramebuffer,C,S,r.COLOR_ATTACHMENT0,dt,0);m(S)&&p(dt),e.unbindTexture()}C.depthBuffer&&It(C)}function $t(C){const S=C.textures;for(let W=0,J=S.length;W<J;W++){const tt=S[W];if(m(tt)){const K=_(C),wt=n.get(tt).__webglTexture;e.bindTexture(K,wt),p(K),e.unbindTexture()}}}const fe=[],O=[];function qe(C){if(C.samples>0){if(Vt(C)===!1){const S=C.textures,W=C.width,J=C.height;let tt=r.COLOR_BUFFER_BIT;const K=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,wt=n.get(C),dt=S.length>1;if(dt)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),dt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);const Yt=n.get(S[gt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Yt,0)}r.blitFramebuffer(0,0,W,J,0,0,W,J,tt,r.NEAREST),l===!0&&(fe.length=0,O.length=0,fe.push(r.COLOR_ATTACHMENT0+gt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(fe.push(K),O.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,O)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),dt)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);const Yt=n.get(S[gt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,Yt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const S=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function Gt(C){return Math.min(i.maxSamples,C.samples)}function Vt(C){const S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function At(C){const S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function re(C,S){const W=C.colorSpace,J=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==us&&W!==Qn&&(jt.getTransfer(W)===ne?(J!==ln||tt!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}function Tt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=V,this.setTexture2D=N,this.setTexture2DArray=D,this.setTexture3D=$,this.setTextureCube=z,this.rebindTextures=zt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Vt}function wv(r,t){function e(n,i=Qn){let s;const o=jt.getTransfer(i);if(n===Vn)return r.UNSIGNED_BYTE;if(n===cl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Qh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return r.BYTE;if(n===Jh)return r.SHORT;if(n===Vs)return r.UNSIGNED_SHORT;if(n===ll)return r.INT;if(n===bi)return r.UNSIGNED_INT;if(n===Bn)return r.FLOAT;if(n===Ys)return r.HALF_FLOAT;if(n===td)return r.ALPHA;if(n===ed)return r.RGB;if(n===ln)return r.RGBA;if(n===nd)return r.LUMINANCE;if(n===id)return r.LUMINANCE_ALPHA;if(n===es)return r.DEPTH_COMPONENT;if(n===hs)return r.DEPTH_STENCIL;if(n===sd)return r.RED;if(n===dl)return r.RED_INTEGER;if(n===rd)return r.RG;if(n===ul)return r.RG_INTEGER;if(n===fl)return r.RGBA_INTEGER;if(n===Hr||n===Gr||n===Vr||n===Wr)if(o===ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Hr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Hr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===Ta||n===Aa||n===Ca)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ea)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ta)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Aa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ra||n===Pa||n===La)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ra||n===Pa)return o===ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===La)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ia||n===Da||n===Na||n===Ua||n===Fa||n===ka||n===Ba||n===Oa||n===za||n===Ha||n===Ga||n===Va||n===Wa||n===qa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ia)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ua)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fa)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ka)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ba)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oa)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ha)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ga)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Va)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wa)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qr||n===Xa||n===$a)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===qr)return o===ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$a)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===od||n===Ya||n===ja||n===Ka)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===qr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ya)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ka)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class Ev extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Sr extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tv={type:"move"};class qo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Sr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`;class Rv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ne,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ri({vertexShader:Av,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pv extends fs{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const v=new Rv,m=e.getContextAttributes();let p=null,_=null;const y=[],x=[],R=new Bt;let T=null;const A=new Ye;A.viewport=new ue;const I=new Ye;I.viewport=new ue;const E=[A,I],b=new Ev;let P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let et=y[j];return et===void 0&&(et=new qo,y[j]=et),et.getTargetRaySpace()},this.getControllerGrip=function(j){let et=y[j];return et===void 0&&(et=new qo,y[j]=et),et.getGripSpace()},this.getHand=function(j){let et=y[j];return et===void 0&&(et=new qo,y[j]=et),et.getHandSpace()};function L(j){const et=x.indexOf(j.inputSource);if(et===-1)return;const yt=y[et];yt!==void 0&&(yt.update(j.inputSource,j.frame,c||o),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function U(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",N);for(let j=0;j<y.length;j++){const et=x[j];et!==null&&(x[j]=null,y[j].disconnect(et))}P=null,V=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,i=null,_=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",U),i.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Si(f.framebufferWidth,f.framebufferHeight,{format:ln,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,yt=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?hs:es,yt=m.stencil?cs:bi);const Rt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:s};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(Rt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Si(u.textureWidth,u.textureHeight,{format:ln,type:Vn,depthTexture:new Md(u.textureWidth,u.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ht.setContext(i),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N(j){for(let et=0;et<j.removed.length;et++){const yt=j.removed[et],at=x.indexOf(yt);at>=0&&(x[at]=null,y[at].disconnect(yt))}for(let et=0;et<j.added.length;et++){const yt=j.added[et];let at=x.indexOf(yt);if(at===-1){for(let It=0;It<y.length;It++)if(It>=x.length){x.push(yt),at=It;break}else if(x[It]===null){x[It]=yt,at=It;break}if(at===-1)break}const Rt=y[at];Rt&&Rt.connect(yt)}}const D=new H,$=new H;function z(j,et,yt){D.setFromMatrixPosition(et.matrixWorld),$.setFromMatrixPosition(yt.matrixWorld);const at=D.distanceTo($),Rt=et.projectionMatrix.elements,It=yt.projectionMatrix.elements,zt=Rt[14]/(Rt[10]-1),he=Rt[14]/(Rt[10]+1),$t=(Rt[9]+1)/Rt[5],fe=(Rt[9]-1)/Rt[5],O=(Rt[8]-1)/Rt[0],qe=(It[8]+1)/It[0],Gt=zt*O,Vt=zt*qe,At=at/(-O+qe),re=At*-O;if(et.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(re),j.translateZ(At),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Rt[10]===-1)j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Tt=zt+At,C=he+At,S=Gt-re,W=Vt+(at-re),J=$t*he/C*Tt,tt=fe*he/C*Tt;j.projectionMatrix.makePerspective(S,W,J,tt,Tt,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Z(j,et){et===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(et.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let et=j.near,yt=j.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(yt=v.depthFar)),b.near=I.near=A.near=et,b.far=I.far=A.far=yt,(P!==b.near||V!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,V=b.far),A.layers.mask=j.layers.mask|2,I.layers.mask=j.layers.mask|4,b.layers.mask=A.layers.mask|I.layers.mask;const at=j.parent,Rt=b.cameras;Z(b,at);for(let It=0;It<Rt.length;It++)Z(Rt[It],at);Rt.length===2?z(b,A,I):b.projectionMatrix.copy(A.projectionMatrix),rt(j,b,at)};function rt(j,et,yt){yt===null?j.matrix.copy(et.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(et.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ws*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let ut=null;function st(j,et){if(h=et.getViewerPose(c||o),g=et,h!==null){const yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let at=!1;yt.length!==b.cameras.length&&(b.cameras.length=0,at=!0);for(let It=0;It<yt.length;It++){const zt=yt[It];let he=null;if(f!==null)he=f.getViewport(zt);else{const fe=d.getViewSubImage(u,zt);he=fe.viewport,It===0&&(t.setRenderTargetTextures(_,fe.colorTexture,u.ignoreDepthValues?void 0:fe.depthStencilTexture),t.setRenderTarget(_))}let $t=E[It];$t===void 0&&($t=new Ye,$t.layers.enable(It),$t.viewport=new ue,E[It]=$t),$t.matrix.fromArray(zt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(zt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(he.x,he.y,he.width,he.height),It===0&&(b.matrix.copy($t.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),at===!0&&b.cameras.push($t)}const Rt=i.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const It=d.getDepthInformation(yt[0]);It&&It.isValid&&It.texture&&v.init(t,It,i.renderState)}}for(let yt=0;yt<y.length;yt++){const at=x[yt],Rt=y[yt];at!==null&&Rt!==void 0&&Rt.update(at,et,c||o)}ut&&ut(j,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const Ht=new xd;Ht.setAnimationLoop(st),this.setAnimationLoop=function(j){ut=j},this.dispose=function(){}}}const fi=new Ze,Lv=new ce;function Iv(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,gd(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,fi.copy(x),fi.x*=-1,fi.y*=-1,fi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(fi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Dv(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const x=y.program;n.uniformBlockBinding(_,x)}function c(_,y){let x=i[_.id];x===void 0&&(g(_),x=h(_),i[_.id]=x,_.addEventListener("dispose",m));const R=y.program;n.updateUBOMapping(_,R);const T=t.render.frame;s[_.id]!==T&&(u(_),s[_.id]=T)}function h(_){const y=d();_.__bindingPointIndex=y;const x=r.createBuffer(),R=_.__size,T=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,R,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,x),x}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const y=i[_.id],x=_.uniforms,R=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let T=0,A=x.length;T<A;T++){const I=Array.isArray(x[T])?x[T]:[x[T]];for(let E=0,b=I.length;E<b;E++){const P=I[E];if(f(P,T,E,R)===!0){const V=P.__offset,L=Array.isArray(P.value)?P.value:[P.value];let U=0;for(let N=0;N<L.length;N++){const D=L[N],$=v(D);typeof D=="number"||typeof D=="boolean"?(P.__data[0]=D,r.bufferSubData(r.UNIFORM_BUFFER,V+U,P.__data)):D.isMatrix3?(P.__data[0]=D.elements[0],P.__data[1]=D.elements[1],P.__data[2]=D.elements[2],P.__data[3]=0,P.__data[4]=D.elements[3],P.__data[5]=D.elements[4],P.__data[6]=D.elements[5],P.__data[7]=0,P.__data[8]=D.elements[6],P.__data[9]=D.elements[7],P.__data[10]=D.elements[8],P.__data[11]=0):(D.toArray(P.__data,U),U+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,V,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(_,y,x,R){const T=_.value,A=y+"_"+x;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{const I=R[A];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return R[A]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(_){const y=_.uniforms;let x=0;const R=16;for(let A=0,I=y.length;A<I;A++){const E=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,P=E.length;b<P;b++){const V=E[b],L=Array.isArray(V.value)?V.value:[V.value];for(let U=0,N=L.length;U<N;U++){const D=L[U],$=v(D),z=x%R,Z=z%$.boundary,rt=z+Z;x+=Z,rt!==0&&R-rt<$.storage&&(x+=R-rt),V.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=$.storage}}}const T=x%R;return T>0&&(x+=R-T),_.__size=x,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){const y=_.target;y.removeEventListener("dispose",m);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const _ in i)r.deleteBuffer(i[_]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class Nv{constructor(t={}){const{canvas:e=bf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=ii,this.toneMappingExposure=1;const x=this;let R=!1,T=0,A=0,I=null,E=-1,b=null;const P=new ue,V=new ue;let L=null;const U=new Xt(0);let N=0,D=e.width,$=e.height,z=1,Z=null,rt=null;const ut=new ue(0,0,D,$),st=new ue(0,0,D,$);let Ht=!1;const j=new _l;let et=!1,yt=!1;const at=new ce,Rt=new ce,It=new H,zt=new ue,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function fe(){return I===null?z:1}let O=n;function qe(w,k){return e.getContext(w,k)}try{const w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${al}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),O===null){const k="webgl2";if(O=qe(k,w),O===null)throw qe(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Gt,Vt,At,re,Tt,C,S,W,J,tt,K,wt,dt,gt,Yt,nt,_t,Ct,Pt,xt,Wt,Ft,ie,F;function ht(){Gt=new Og(O),Gt.init(),Ft=new wv(O,Gt),Vt=new Dg(O,Gt,t,Ft),At=new Mv(O,Gt),Vt.reverseDepthBuffer&&u&&At.buffers.depth.setReversed(!0),re=new Gg(O),Tt=new ov,C=new Sv(O,Gt,At,Tt,Vt,Ft,re),S=new Ug(x),W=new Bg(x),J=new jf(O),ie=new Lg(O,J),tt=new zg(O,J,re,ie),K=new Wg(O,tt,J,re),Pt=new Vg(O,Vt,C),nt=new Ng(Tt),wt=new rv(x,S,W,Gt,Vt,ie,nt),dt=new Iv(x,Tt),gt=new lv,Yt=new pv(Gt),Ct=new Pg(x,S,W,At,K,f,l),_t=new xv(x,K,Vt),F=new Dv(O,re,Vt,At),xt=new Ig(O,Gt,re),Wt=new Hg(O,Gt,re),re.programs=wt.programs,x.capabilities=Vt,x.extensions=Gt,x.properties=Tt,x.renderLists=gt,x.shadowMap=_t,x.state=At,x.info=re}ht();const Y=new Pv(x,O);this.xr=Y,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const w=Gt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Gt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(D,$,!1))},this.getSize=function(w){return w.set(D,$)},this.setSize=function(w,k,q=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=w,$=k,e.width=Math.floor(w*z),e.height=Math.floor(k*z),q===!0&&(e.style.width=w+"px",e.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(D*z,$*z).floor()},this.setDrawingBufferSize=function(w,k,q){D=w,$=k,z=q,e.width=Math.floor(w*q),e.height=Math.floor(k*q),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(ut)},this.setViewport=function(w,k,q,X){w.isVector4?ut.set(w.x,w.y,w.z,w.w):ut.set(w,k,q,X),At.viewport(P.copy(ut).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(st)},this.setScissor=function(w,k,q,X){w.isVector4?st.set(w.x,w.y,w.z,w.w):st.set(w,k,q,X),At.scissor(V.copy(st).multiplyScalar(z).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(w){At.setScissorTest(Ht=w)},this.setOpaqueSort=function(w){Z=w},this.setTransparentSort=function(w){rt=w},this.getClearColor=function(w){return w.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(w=!0,k=!0,q=!0){let X=0;if(w){let B=!1;if(I!==null){const it=I.texture.format;B=it===fl||it===ul||it===dl}if(B){const it=I.texture.type,pt=it===Vn||it===bi||it===Vs||it===cs||it===cl||it===hl,Mt=Ct.getClearColor(),bt=Ct.getClearAlpha(),Lt=Mt.r,Nt=Mt.g,St=Mt.b;pt?(g[0]=Lt,g[1]=Nt,g[2]=St,g[3]=bt,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=Lt,v[1]=Nt,v[2]=St,v[3]=bt,O.clearBufferiv(O.COLOR,0,v))}else X|=O.COLOR_BUFFER_BIT}k&&(X|=O.DEPTH_BUFFER_BIT),q&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),gt.dispose(),Yt.dispose(),Tt.dispose(),S.dispose(),W.dispose(),K.dispose(),ie.dispose(),F.dispose(),wt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Fl),Y.removeEventListener("sessionend",kl),ai.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const w=re.autoReset,k=_t.enabled,q=_t.autoUpdate,X=_t.needsUpdate,B=_t.type;ht(),re.autoReset=w,_t.enabled=k,_t.autoUpdate=q,_t.needsUpdate=X,_t.type=B}function ft(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Dt(w){const k=w.target;k.removeEventListener("dispose",Dt),de(k)}function de(w){Te(w),Tt.remove(w)}function Te(w){const k=Tt.get(w).programs;k!==void 0&&(k.forEach(function(q){wt.releaseProgram(q)}),w.isShaderMaterial&&wt.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,q,X,B,it){k===null&&(k=he);const pt=B.isMesh&&B.matrixWorld.determinant()<0,Mt=vu(w,k,q,X,B);At.setMaterial(X,pt);let bt=q.index,Lt=1;if(X.wireframe===!0){if(bt=tt.getWireframeAttribute(q),bt===void 0)return;Lt=2}const Nt=q.drawRange,St=q.attributes.position;let Kt=Nt.start*Lt,se=(Nt.start+Nt.count)*Lt;it!==null&&(Kt=Math.max(Kt,it.start*Lt),se=Math.min(se,(it.start+it.count)*Lt)),bt!==null?(Kt=Math.max(Kt,0),se=Math.min(se,bt.count)):St!=null&&(Kt=Math.max(Kt,0),se=Math.min(se,St.count));const oe=se-Kt;if(oe<0||oe===1/0)return;ie.setup(B,X,Mt,q,bt);let Ue,Jt=xt;if(bt!==null&&(Ue=J.get(bt),Jt=Wt,Jt.setIndex(Ue)),B.isMesh)X.wireframe===!0?(At.setLineWidth(X.wireframeLinewidth*fe()),Jt.setMode(O.LINES)):Jt.setMode(O.TRIANGLES);else if(B.isLine){let Et=X.linewidth;Et===void 0&&(Et=1),At.setLineWidth(Et*fe()),B.isLineSegments?Jt.setMode(O.LINES):B.isLineLoop?Jt.setMode(O.LINE_LOOP):Jt.setMode(O.LINE_STRIP)}else B.isPoints?Jt.setMode(O.POINTS):B.isSprite&&Jt.setMode(O.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Jt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Et=B._multiDrawStarts,Sn=B._multiDrawCounts,Qt=B._multiDrawCount,Qe=bt?J.get(bt).bytesPerElement:1,Ai=Tt.get(X).currentProgram.getUniforms();for(let Be=0;Be<Qt;Be++)Ai.setValue(O,"_gl_DrawID",Be),Jt.render(Et[Be]/Qe,Sn[Be])}else if(B.isInstancedMesh)Jt.renderInstances(Kt,oe,B.count);else if(q.isInstancedBufferGeometry){const Et=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Sn=Math.min(q.instanceCount,Et);Jt.renderInstances(Kt,oe,Sn)}else Jt.render(Kt,oe)};function te(w,k,q){w.transparent===!0&&w.side===xn&&w.forceSinglePass===!1?(w.side=ke,w.needsUpdate=!0,er(w,k,q),w.side=si,w.needsUpdate=!0,er(w,k,q),w.side=xn):er(w,k,q)}this.compile=function(w,k,q=null){q===null&&(q=w),p=Yt.get(q),p.init(k),y.push(p),q.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==q&&w.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const X=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const it=B.material;if(it)if(Array.isArray(it))for(let pt=0;pt<it.length;pt++){const Mt=it[pt];te(Mt,q,B),X.add(Mt)}else te(it,q,B),X.add(it)}),y.pop(),p=null,X},this.compileAsync=function(w,k,q=null){const X=this.compile(w,k,q);return new Promise(B=>{function it(){if(X.forEach(function(pt){Tt.get(pt).currentProgram.isReady()&&X.delete(pt)}),X.size===0){B(w);return}setTimeout(it,10)}Gt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Je=null;function bn(w){Je&&Je(w)}function Fl(){ai.stop()}function kl(){ai.start()}const ai=new xd;ai.setAnimationLoop(bn),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(w){Je=w,Y.setAnimationLoop(w),w===null?ai.stop():ai.start()},Y.addEventListener("sessionstart",Fl),Y.addEventListener("sessionend",kl),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(k),k=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,k,I),p=Yt.get(w,y.length),p.init(k),y.push(p),Rt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),j.setFromProjectionMatrix(Rt),yt=this.localClippingEnabled,et=nt.init(this.clippingPlanes,yt),m=gt.get(w,_.length),m.init(),_.push(m),Y.enabled===!0&&Y.isPresenting===!0){const it=x.xr.getDepthSensingMesh();it!==null&&vo(it,k,-1/0,x.sortObjects)}vo(w,k,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Z,rt),$t=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,$t&&Ct.addToRenderList(m,w),this.info.render.frame++,et===!0&&nt.beginShadows();const q=p.state.shadowsArray;_t.render(q,w,k),et===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,B=m.transmissive;if(p.setupLights(),k.isArrayCamera){const it=k.cameras;if(B.length>0)for(let pt=0,Mt=it.length;pt<Mt;pt++){const bt=it[pt];Ol(X,B,w,bt)}$t&&Ct.render(w);for(let pt=0,Mt=it.length;pt<Mt;pt++){const bt=it[pt];Bl(m,w,bt,bt.viewport)}}else B.length>0&&Ol(X,B,w,k),$t&&Ct.render(w),Bl(m,w,k);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(x,w,k),ie.resetDefaultState(),E=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],et===!0&&nt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function vo(w,k,q,X){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||j.intersectsSprite(w)){X&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Rt);const pt=K.update(w),Mt=w.material;Mt.visible&&m.push(w,pt,Mt,q,zt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||j.intersectsObject(w))){const pt=K.update(w),Mt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),zt.copy(pt.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(Rt)),Array.isArray(Mt)){const bt=pt.groups;for(let Lt=0,Nt=bt.length;Lt<Nt;Lt++){const St=bt[Lt],Kt=Mt[St.materialIndex];Kt&&Kt.visible&&m.push(w,pt,Kt,q,zt.z,St)}}else Mt.visible&&m.push(w,pt,Mt,q,zt.z,null)}}const it=w.children;for(let pt=0,Mt=it.length;pt<Mt;pt++)vo(it[pt],k,q,X)}function Bl(w,k,q,X){const B=w.opaque,it=w.transmissive,pt=w.transparent;p.setupLightsView(q),et===!0&&nt.setGlobalState(x.clippingPlanes,q),X&&At.viewport(P.copy(X)),B.length>0&&tr(B,k,q),it.length>0&&tr(it,k,q),pt.length>0&&tr(pt,k,q),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Ol(w,k,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Si(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Ys:Vn,minFilter:ei,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const it=p.state.transmissionRenderTarget[X.id],pt=X.viewport||P;it.setSize(pt.z,pt.w);const Mt=x.getRenderTarget();x.setRenderTarget(it),x.getClearColor(U),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),$t&&Ct.render(q);const bt=x.toneMapping;x.toneMapping=ii;const Lt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),et===!0&&nt.setGlobalState(x.clippingPlanes,X),tr(w,q,X),C.updateMultisampleRenderTarget(it),C.updateRenderTargetMipmap(it),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let St=0,Kt=k.length;St<Kt;St++){const se=k[St],oe=se.object,Ue=se.geometry,Jt=se.material,Et=se.group;if(Jt.side===xn&&oe.layers.test(X.layers)){const Sn=Jt.side;Jt.side=ke,Jt.needsUpdate=!0,zl(oe,q,X,Ue,Jt,Et),Jt.side=Sn,Jt.needsUpdate=!0,Nt=!0}}Nt===!0&&(C.updateMultisampleRenderTarget(it),C.updateRenderTargetMipmap(it))}x.setRenderTarget(Mt),x.setClearColor(U,N),Lt!==void 0&&(X.viewport=Lt),x.toneMapping=bt}function tr(w,k,q){const X=k.isScene===!0?k.overrideMaterial:null;for(let B=0,it=w.length;B<it;B++){const pt=w[B],Mt=pt.object,bt=pt.geometry,Lt=X===null?pt.material:X,Nt=pt.group;Mt.layers.test(q.layers)&&zl(Mt,k,q,bt,Lt,Nt)}}function zl(w,k,q,X,B,it){w.onBeforeRender(x,k,q,X,B,it),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(x,k,q,X,w,it),B.transparent===!0&&B.side===xn&&B.forceSinglePass===!1?(B.side=ke,B.needsUpdate=!0,x.renderBufferDirect(q,k,X,B,w,it),B.side=si,B.needsUpdate=!0,x.renderBufferDirect(q,k,X,B,w,it),B.side=xn):x.renderBufferDirect(q,k,X,B,w,it),w.onAfterRender(x,k,q,X,B,it)}function er(w,k,q){k.isScene!==!0&&(k=he);const X=Tt.get(w),B=p.state.lights,it=p.state.shadowsArray,pt=B.state.version,Mt=wt.getParameters(w,B.state,it,k,q),bt=wt.getProgramCacheKey(Mt);let Lt=X.programs;X.environment=w.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(w.isMeshStandardMaterial?W:S).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Lt===void 0&&(w.addEventListener("dispose",Dt),Lt=new Map,X.programs=Lt);let Nt=Lt.get(bt);if(Nt!==void 0){if(X.currentProgram===Nt&&X.lightsStateVersion===pt)return Gl(w,Mt),Nt}else Mt.uniforms=wt.getUniforms(w),w.onBeforeCompile(Mt,x),Nt=wt.acquireProgram(Mt,bt),Lt.set(bt,Nt),X.uniforms=Mt.uniforms;const St=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(St.clippingPlanes=nt.uniform),Gl(w,Mt),X.needsLights=xu(w),X.lightsStateVersion=pt,X.needsLights&&(St.ambientLightColor.value=B.state.ambient,St.lightProbe.value=B.state.probe,St.directionalLights.value=B.state.directional,St.directionalLightShadows.value=B.state.directionalShadow,St.spotLights.value=B.state.spot,St.spotLightShadows.value=B.state.spotShadow,St.rectAreaLights.value=B.state.rectArea,St.ltc_1.value=B.state.rectAreaLTC1,St.ltc_2.value=B.state.rectAreaLTC2,St.pointLights.value=B.state.point,St.pointLightShadows.value=B.state.pointShadow,St.hemisphereLights.value=B.state.hemi,St.directionalShadowMap.value=B.state.directionalShadowMap,St.directionalShadowMatrix.value=B.state.directionalShadowMatrix,St.spotShadowMap.value=B.state.spotShadowMap,St.spotLightMatrix.value=B.state.spotLightMatrix,St.spotLightMap.value=B.state.spotLightMap,St.pointShadowMap.value=B.state.pointShadowMap,St.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Nt,X.uniformsList=null,Nt}function Hl(w){if(w.uniformsList===null){const k=w.currentProgram.getUniforms();w.uniformsList=Xr.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Gl(w,k){const q=Tt.get(w);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function vu(w,k,q,X,B){k.isScene!==!0&&(k=he),C.resetTextureUnits();const it=k.fog,pt=X.isMeshStandardMaterial?k.environment:null,Mt=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:us,bt=(X.isMeshStandardMaterial?W:S).get(X.envMap||pt),Lt=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Nt=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),St=!!q.morphAttributes.position,Kt=!!q.morphAttributes.normal,se=!!q.morphAttributes.color;let oe=ii;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(oe=x.toneMapping);const Ue=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Jt=Ue!==void 0?Ue.length:0,Et=Tt.get(X),Sn=p.state.lights;if(et===!0&&(yt===!0||w!==b)){const Xe=w===b&&X.id===E;nt.setState(X,w,Xe)}let Qt=!1;X.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==Sn.state.version||Et.outputColorSpace!==Mt||B.isBatchedMesh&&Et.batching===!1||!B.isBatchedMesh&&Et.batching===!0||B.isBatchedMesh&&Et.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Et.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Et.instancing===!1||!B.isInstancedMesh&&Et.instancing===!0||B.isSkinnedMesh&&Et.skinning===!1||!B.isSkinnedMesh&&Et.skinning===!0||B.isInstancedMesh&&Et.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Et.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Et.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Et.instancingMorph===!1&&B.morphTexture!==null||Et.envMap!==bt||X.fog===!0&&Et.fog!==it||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==nt.numPlanes||Et.numIntersection!==nt.numIntersection)||Et.vertexAlphas!==Lt||Et.vertexTangents!==Nt||Et.morphTargets!==St||Et.morphNormals!==Kt||Et.morphColors!==se||Et.toneMapping!==oe||Et.morphTargetsCount!==Jt)&&(Qt=!0):(Qt=!0,Et.__version=X.version);let Qe=Et.currentProgram;Qt===!0&&(Qe=er(X,k,B));let Ai=!1,Be=!1,vs=!1;const ae=Qe.getUniforms(),un=Et.uniforms;if(At.useProgram(Qe.program)&&(Ai=!0,Be=!0,vs=!0),X.id!==E&&(E=X.id,Be=!0),Ai||b!==w){At.buffers.depth.getReversed()?(at.copy(w.projectionMatrix),wf(at),Ef(at),ae.setValue(O,"projectionMatrix",at)):ae.setValue(O,"projectionMatrix",w.projectionMatrix),ae.setValue(O,"viewMatrix",w.matrixWorldInverse);const Wn=ae.map.cameraPosition;Wn!==void 0&&Wn.setValue(O,It.setFromMatrixPosition(w.matrixWorld)),Vt.logarithmicDepthBuffer&&ae.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ae.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Be=!0,vs=!0)}if(B.isSkinnedMesh){ae.setOptional(O,B,"bindMatrix"),ae.setOptional(O,B,"bindMatrixInverse");const Xe=B.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),ae.setValue(O,"boneTexture",Xe.boneTexture,C))}B.isBatchedMesh&&(ae.setOptional(O,B,"batchingTexture"),ae.setValue(O,"batchingTexture",B._matricesTexture,C),ae.setOptional(O,B,"batchingIdTexture"),ae.setValue(O,"batchingIdTexture",B._indirectTexture,C),ae.setOptional(O,B,"batchingColorTexture"),B._colorsTexture!==null&&ae.setValue(O,"batchingColorTexture",B._colorsTexture,C));const _s=q.morphAttributes;if((_s.position!==void 0||_s.normal!==void 0||_s.color!==void 0)&&Pt.update(B,q,Qe),(Be||Et.receiveShadow!==B.receiveShadow)&&(Et.receiveShadow=B.receiveShadow,ae.setValue(O,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(un.envMap.value=bt,un.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(un.envMapIntensity.value=k.environmentIntensity),Be&&(ae.setValue(O,"toneMappingExposure",x.toneMappingExposure),Et.needsLights&&_u(un,vs),it&&X.fog===!0&&dt.refreshFogUniforms(un,it),dt.refreshMaterialUniforms(un,X,z,$,p.state.transmissionRenderTarget[w.id]),Xr.upload(O,Hl(Et),un,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Xr.upload(O,Hl(Et),un,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ae.setValue(O,"center",B.center),ae.setValue(O,"modelViewMatrix",B.modelViewMatrix),ae.setValue(O,"normalMatrix",B.normalMatrix),ae.setValue(O,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Xe=X.uniformsGroups;for(let Wn=0,qn=Xe.length;Wn<qn;Wn++){const Vl=Xe[Wn];F.update(Vl,Qe),F.bind(Vl,Qe)}}return Qe}function _u(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function xu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,k,q){Tt.get(w.texture).__webglTexture=k,Tt.get(w.depthTexture).__webglTexture=q;const X=Tt.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=q===void 0,X.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,k){const q=Tt.get(w);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,q=0){I=w,T=k,A=q;let X=!0,B=null,it=!1,pt=!1;if(w){const bt=Tt.get(w);if(bt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(O.FRAMEBUFFER,null),X=!1;else if(bt.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(bt.__hasExternalTextures)C.rebindTextures(w,Tt.get(w.texture).__webglTexture,Tt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const St=w.depthTexture;if(bt.__boundDepthTexture!==St){if(St!==null&&Tt.has(St)&&(w.width!==St.image.width||w.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}const Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(pt=!0);const Nt=Tt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Nt[k])?B=Nt[k][q]:B=Nt[k],it=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?B=Tt.get(w).__webglMultisampledFramebuffer:Array.isArray(Nt)?B=Nt[q]:B=Nt,P.copy(w.viewport),V.copy(w.scissor),L=w.scissorTest}else P.copy(ut).multiplyScalar(z).floor(),V.copy(st).multiplyScalar(z).floor(),L=Ht;if(At.bindFramebuffer(O.FRAMEBUFFER,B)&&X&&At.drawBuffers(w,B),At.viewport(P),At.scissor(V),At.setScissorTest(L),it){const bt=Tt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,bt.__webglTexture,q)}else if(pt){const bt=Tt.get(w.texture),Lt=k||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,bt.__webglTexture,q||0,Lt)}E=-1},this.readRenderTargetPixels=function(w,k,q,X,B,it,pt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pt!==void 0&&(Mt=Mt[pt]),Mt){At.bindFramebuffer(O.FRAMEBUFFER,Mt);try{const bt=w.texture,Lt=bt.format,Nt=bt.type;if(!Vt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-X&&q>=0&&q<=w.height-B&&O.readPixels(k,q,X,B,Ft.convert(Lt),Ft.convert(Nt),it)}finally{const bt=I!==null?Tt.get(I).__webglFramebuffer:null;At.bindFramebuffer(O.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(w,k,q,X,B,it,pt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pt!==void 0&&(Mt=Mt[pt]),Mt){const bt=w.texture,Lt=bt.format,Nt=bt.type;if(!Vt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=w.width-X&&q>=0&&q<=w.height-B){At.bindFramebuffer(O.FRAMEBUFFER,Mt);const St=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,St),O.bufferData(O.PIXEL_PACK_BUFFER,it.byteLength,O.STREAM_READ),O.readPixels(k,q,X,B,Ft.convert(Lt),Ft.convert(Nt),0);const Kt=I!==null?Tt.get(I).__webglFramebuffer:null;At.bindFramebuffer(O.FRAMEBUFFER,Kt);const se=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Sf(O,se,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,St),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,it),O.deleteBuffer(St),O.deleteSync(se),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,k=null,q=0){w.isTexture!==!0&&(Fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1]);const X=Math.pow(2,-q),B=Math.floor(w.image.width*X),it=Math.floor(w.image.height*X),pt=k!==null?k.x:0,Mt=k!==null?k.y:0;C.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,pt,Mt,B,it),At.unbindTexture()},this.copyTextureToTexture=function(w,k,q=null,X=null,B=0){w.isTexture!==!0&&(Fs("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],k=arguments[2],B=arguments[3]||0,q=null);let it,pt,Mt,bt,Lt,Nt,St,Kt,se;const oe=w.isCompressedTexture?w.mipmaps[B]:w.image;q!==null?(it=q.max.x-q.min.x,pt=q.max.y-q.min.y,Mt=q.isBox3?q.max.z-q.min.z:1,bt=q.min.x,Lt=q.min.y,Nt=q.isBox3?q.min.z:0):(it=oe.width,pt=oe.height,Mt=oe.depth||1,bt=0,Lt=0,Nt=0),X!==null?(St=X.x,Kt=X.y,se=X.z):(St=0,Kt=0,se=0);const Ue=Ft.convert(k.format),Jt=Ft.convert(k.type);let Et;k.isData3DTexture?(C.setTexture3D(k,0),Et=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(C.setTexture2DArray(k,0),Et=O.TEXTURE_2D_ARRAY):(C.setTexture2D(k,0),Et=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);const Sn=O.getParameter(O.UNPACK_ROW_LENGTH),Qt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Qe=O.getParameter(O.UNPACK_SKIP_PIXELS),Ai=O.getParameter(O.UNPACK_SKIP_ROWS),Be=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,oe.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,oe.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,bt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Lt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Nt);const vs=w.isDataArrayTexture||w.isData3DTexture,ae=k.isDataArrayTexture||k.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const un=Tt.get(w),_s=Tt.get(k),Xe=Tt.get(un.__renderTarget),Wn=Tt.get(_s.__renderTarget);At.bindFramebuffer(O.READ_FRAMEBUFFER,Xe.__webglFramebuffer),At.bindFramebuffer(O.DRAW_FRAMEBUFFER,Wn.__webglFramebuffer);for(let qn=0;qn<Mt;qn++)vs&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Tt.get(w).__webglTexture,B,Nt+qn),w.isDepthTexture?(ae&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Tt.get(k).__webglTexture,B,se+qn),O.blitFramebuffer(bt,Lt,it,pt,St,Kt,it,pt,O.DEPTH_BUFFER_BIT,O.NEAREST)):ae?O.copyTexSubImage3D(Et,B,St,Kt,se+qn,bt,Lt,it,pt):O.copyTexSubImage2D(Et,B,St,Kt,se+qn,bt,Lt,it,pt);At.bindFramebuffer(O.READ_FRAMEBUFFER,null),At.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ae?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Et,B,St,Kt,se,it,pt,Mt,Ue,Jt,oe.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(Et,B,St,Kt,se,it,pt,Mt,Ue,oe.data):O.texSubImage3D(Et,B,St,Kt,se,it,pt,Mt,Ue,Jt,oe):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,B,St,Kt,it,pt,Ue,Jt,oe.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,B,St,Kt,oe.width,oe.height,Ue,oe.data):O.texSubImage2D(O.TEXTURE_2D,B,St,Kt,it,pt,Ue,Jt,oe);O.pixelStorei(O.UNPACK_ROW_LENGTH,Sn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Qt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Qe),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ai),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Be),B===0&&k.generateMipmaps&&O.generateMipmap(Et),At.unbindTexture()},this.copyTextureToTexture3D=function(w,k,q=null,X=null,B=0){return w.isTexture!==!0&&(Fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,X=arguments[1]||null,w=arguments[2],k=arguments[3],B=arguments[4]||0),Fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,k,q,X,B)},this.initRenderTarget=function(w){Tt.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),At.unbindTexture()},this.resetState=function(){T=0,A=0,I=null,At.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}class Uv extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Fv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Za,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Pe=new H;class to{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=on(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=on(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=on(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=on(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new dn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new to(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Td extends Ti{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Gi;const Ss=new H,Vi=new H,Wi=new H,qi=new Bt,ws=new Bt,Ad=new ce,wr=new H,Es=new H,Er=new H,Gc=new Bt,Xo=new Bt,Vc=new Bt;class kv extends Se{constructor(t=new Td){if(super(),this.isSprite=!0,this.type="Sprite",Gi===void 0){Gi=new Mn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fv(e,5);Gi.setIndex([0,1,2,0,2,3]),Gi.setAttribute("position",new to(n,3,0,!1)),Gi.setAttribute("uv",new to(n,2,3,!1))}this.geometry=Gi,this.material=t,this.center=new Bt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vi.setFromMatrixScale(this.matrixWorld),Ad.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vi.multiplyScalar(-Wi.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;Tr(wr.set(-.5,-.5,0),Wi,o,Vi,i,s),Tr(Es.set(.5,-.5,0),Wi,o,Vi,i,s),Tr(Er.set(.5,.5,0),Wi,o,Vi,i,s),Gc.set(0,0),Xo.set(1,0),Vc.set(1,1);let a=t.ray.intersectTriangle(wr,Es,Er,!1,Ss);if(a===null&&(Tr(Es.set(-.5,.5,0),Wi,o,Vi,i,s),Xo.set(0,1),a=t.ray.intersectTriangle(wr,Er,Es,!1,Ss),a===null))return;const l=t.ray.origin.distanceTo(Ss);l<t.near||l>t.far||e.push({distance:l,point:Ss.clone(),uv:Ke.getInterpolation(Ss,wr,Es,Er,Gc,Xo,Vc,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Tr(r,t,e,n,i,s){qi.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(ws.x=s*qi.x-i*qi.y,ws.y=i*qi.x+s*qi.y):ws.copy(qi),r.copy(t),r.x+=ws.x,r.y+=ws.y,r.applyMatrix4(Ad)}class Cd extends Ne{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yl extends Mn{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let d=t;const u=(e-t)/i,f=new H,g=new Bt;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const _=p+m,y=_,x=_+n+1,R=_+n+2,T=_+1;a.push(y,x,T),a.push(x,R,T)}}this.setIndex(a),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Bv extends Ti{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Xt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class Rd extends Ti{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ad,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Pd extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ov extends Pd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const $o=new ce,Wc=new H,qc=new H;class zv{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _l,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wc),qc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qc),e.updateMatrixWorld(),$o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($o),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Hv extends zv{constructor(){super(new yd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xc extends Pd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new Hv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const $c=new ce;class Gv{constructor(t,e,n=0,i=1/0){this.ray=new ud(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new gl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $c.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($c),this}intersectObject(t,e=!0,n=[]){return tl(t,this,n,e),n.sort(Yc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)tl(t[i],this,n,e);return n.sort(Yc),n}}function Yc(r,t){return r.distance-t.distance}function tl(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)tl(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:al}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=al);const G=(r,t=document)=>t.querySelector(r),we=(r,t=document)=>[...t.querySelectorAll(r)];function qt(r,t,e){const n=document.createElement(r);return t&&(n.className=t),e!=null&&(n.innerHTML=e),n}const Ge=(r,t)=>r+Math.random()*(t-r),Ld=r=>r[Math.floor(Math.random()*r.length)];function Ts(r){for(let t=r.length-1;t>0;t--){const e=Math.floor(Math.random()*(t+1));[r[t],r[e]]=[r[e],r[t]]}return r}const Ee=r=>`${String(Math.floor(r/60)).padStart(2,"0")}:${String(Math.floor(r%60)).padStart(2,"0")}`;function wi(r,t){try{const e=localStorage.getItem(r);return e?{...t,...JSON.parse(e)}:t}catch{return t}}function zn(r,t){try{localStorage.setItem(r,JSON.stringify(t))}catch{}}const Vv="1.0",Wv=3,qv=5,He={w:2.6,h:.36,d:1.72},Rn={range:1.3,speedBase:1.45,speedPerFloor:.085,speedMax:4.4,dropGap:1.35,settleGap:.28,perfectEps:.12},ct={W:1,H:.5,D:4/3},jc=7,$r={easy:{key:"easy",name:"简单",emoji:"🌱",hidden:.25,coins:30,free:{eliminate:1,flip:1},desc:"种类少、盖牌少，适合熟悉规则",mobile:{kinds:10,perKind:6,density:1.1,stackH:1.6},desktop:{kinds:10,perKind:9,density:1,stackH:1.6}},medium:{key:"medium",name:"中等",emoji:"🔥",hidden:.35,coins:20,free:{eliminate:1},desc:"牌堆更厚，盖牌更多",mobile:{kinds:16,perKind:6,density:1.3,stackH:2.4},desktop:{kinds:16,perKind:9,density:1.15,stackH:2.4}},hard:{key:"hard",name:"困难",emoji:"💀",hidden:.45,coins:10,free:{},desc:"牌层层叠叠，盖牌近半",mobile:{kinds:20,perKind:9,density:1.6,stackH:3.6},desktop:{kinds:24,perKind:12,density:1.4,stackH:3.6}}},is=()=>window.innerWidth>=1024&&window.innerHeight>=640;function Yo(r){const t=$r[r];return{...t,...is()?t.desktop:t.mobile}}const Xv=r=>`${r.kinds} 种 · ${r.kinds*r.perKind} 张 · 盖牌 ${Math.round(r.hidden*100)}% · ${r.coins} 金币`,eo=5,ji={eliminate:{key:"eliminate",name:"消除",icon:"💥",cost:20,hint:"消除：点击桌面上任意一张牌，连同另外两张同图案的牌一起消除"},shuffle:{key:"shuffle",name:"洗牌",icon:"🔀",cost:30,hint:"洗牌：桌面上的牌全部收回，重新分批随机落下"},flip:{key:"flip",name:"翻牌",icon:"🔄",cost:25,hint:`翻牌：随机翻开 ${eo} 张背面朝上的牌（不足 ${eo} 张时全部翻开）`},magnet:{key:"magnet",name:"磁铁",icon:"🧲",cost:15,hint:"磁铁：点击候选区的一张牌，把桌面上两张同图案的牌吸过来消除"}},el=["eliminate","shuffle","flip","magnet"],Ar=50,Id="ddp.custom.v1",_n={kindsMin:3,kindsMax:40,totalMin:9,totalMax:360,coinsMax:999,priceMax:999},Dd={kinds:12,total:108,hidden:.3,coins:40,prices:{eliminate:20,shuffle:30,flip:25,magnet:15},disabled:[]},Bs=(r,t,e,n)=>{if(r===""||r==null)return n;const i=Math.round(Number(r));return Number.isFinite(i)?Math.max(t,Math.min(e,i)):n};function Nd(r,t){let e=Math.max(3,Math.round(r/(t*3))*3);for(;t*e>_n.totalMax&&e>3;)e-=3;return e}function ss(r){var d;const t=r&&typeof r=="object"?r:{},e=Dd,n=Bs(t.kinds,_n.kindsMin,_n.kindsMax,e.kinds),i=Bs(t.total,_n.totalMin,_n.totalMax,e.total),s=Nd(i,n),o=Number(t.hidden),a=Number.isFinite(o)?Math.max(0,Math.min(1,o)):e.hidden,l=Bs(t.coins,0,_n.coinsMax,e.coins),c={};for(const u of el)c[u]=Bs((d=t.prices)==null?void 0:d[u],0,_n.priceMax,e.prices[u]);const h=el.filter(u=>Array.isArray(t.disabled)&&t.disabled.includes(u));return{kinds:n,total:n*s,perKind:s,hidden:a,coins:l,prices:c,disabled:h}}function $v(){return ss(wi(Id,{}))}function jo(r){zn(Id,ss(r))}function Yv(r){return r<=108?{density:1.1,stackH:1.6}:r<=168?{density:1.2,stackH:2.4}:r<=240?{density:1.35,stackH:3}:{density:1.45,stackH:3.6}}function nl(r,t=_n.kindsMax){const e=ss(r),n=Math.min(e.kinds,Math.max(0,t)),i=Nd(e.total,Math.max(1,n)),s=n*i,o=Yv(s);return{key:"custom",name:"自定义",emoji:"🛠",hidden:e.hidden,coins:e.coins,free:{},kinds:n,perKind:i,total:s,density:o.density,stackH:o.stackH,prices:e.prices,disabled:e.disabled,requestedKinds:e.kinds,desc:"自己定规则"}}const Kc=(r,t=_n.kindsMax)=>{const e=nl(r,t),n=e.disabled.length?` · 禁用 ${e.disabled.length} 个道具`:"";return`${e.kinds} 种 · ${e.total} 张 · 盖牌 ${Math.round(e.hidden*100)}% · ${e.coins} 金币${n}`},jv=4,Ud={easy:{key:"classic-easy",diff:"easy",name:"经典 · 简单",short:"简单",emoji:"🌱",cols:7,rows:4,layers:2,kinds:8,desc:"2 层牌堆，轻松配对"},medium:{key:"classic-medium",diff:"medium",name:"经典 · 中等",short:"中等",emoji:"🔥",cols:8,rows:5,layers:3,kinds:12,desc:"3 层牌堆，需要规划"},hard:{key:"classic-hard",diff:"hard",name:"经典 · 困难",short:"困难",emoji:"💀",cols:8,rows:6,layers:5,kinds:18,desc:"5 层牌堆，层层相压"}},Fd=r=>Array.from({length:r.layers},(t,e)=>({layer:e,cols:r.cols-e,rows:r.rows-e})),Kv=r=>Fd(r).reduce((t,e)=>t+e.cols*e.rows,0);function Zc(r){const t=r.startsWith("classic-")?r.slice(8):r,e=Ud[t];return e?{...e,total:Kv(e),coins:0,free:{}}:null}const Zv=r=>`${r.layers} 层 · ${r.total} 张 · ${r.kinds} 种`,Ko={key:"endless",name:"无尽模式",emoji:"♾️",timeLimit:600,bonusTime:3,scorePerMatch:3,hidden:.3,hiddenMin:.15,hiddenMax:.55,kinds:12,kindsMin:5,kindsMax:18,waveAreaBoost:.06,waveAreaBoostMax:.6,coins:20,free:{eliminate:1},desc:"10 分钟限时，每消除 +3 秒，见底补牌且每波递增，比总得分",mobile:{wave:27,waveGrowth:3,waveAccel:.3,waveMax:360,density:1.25,stackH:2.2,stackHMax:3.2},desktop:{wave:36,waveGrowth:6,waveAccel:.35,waveMax:360,density:1.15,stackH:2.4,stackHMax:3.4}};function Jc(){return{...Ko,...is()?Ko.desktop:Ko.mobile}}const Qc="ddp.endless.v1",kd={easy:{key:"memory-easy",diff:"easy",name:"翻牌 · 简单",short:"简单",emoji:"🌱",desc:"9 对牌 · 2 层叠加，轻松记忆",desktop:{layers:[[4,3],[3,2]]},mobile:{layers:[[3,4],[2,3]]}},medium:{key:"memory-medium",diff:"medium",name:"翻牌 · 中等",short:"中等",emoji:"🔥",desc:"13 对牌 · 3 层叠加，考验记忆",desktop:{layers:[[4,4],[3,2],[2,2]]},mobile:{layers:[[4,4],[3,2],[2,2]]}},hard:{key:"memory-hard",diff:"hard",name:"翻牌 · 困难",short:"困难",emoji:"💀",desc:"23 对牌 · 4 层叠加，层层相压",desktop:{layers:[[6,4],[4,3],[3,2],[2,2]]},mobile:{layers:[[4,6],[3,4],[2,3],[2,2]]}}};function th(r){const t=r.startsWith("memory-")?r.slice(7):r,e=kd[t];if(!e)return null;const i=(is()?e.desktop:e.mobile).layers.map(([o,a],l)=>({layer:l,cols:o,rows:a})),s=i.reduce((o,a)=>o+a.cols*a.rows,0);if(i.some(o=>o.cols*o.rows%2!==0))throw new Error("翻牌玩法每层张数必须为偶数");return{...e,layers:i,cols:i[0].cols,rows:i[0].rows,total:s,pairs:s/2,coins:0,free:{}}}const Jv=r=>`${r.total} 张 · ${r.pairs} 对 · ${r.layers.length} 层`,Bd="ddp.challenge.v1",gn={minSeconds:10,maxSeconds:1800,defaultSeconds:180},Qv=4,t_=2,e_=12;function no(r){const t=r&&typeof r=="object"?r:{};return{enabled:!!t.enabled,seconds:Bs(t.seconds,gn.minSeconds,gn.maxSeconds,gn.defaultSeconds)}}function n_(){const r=wi(Bd,{});return{classic:no(r.classic),memory:no(r.memory)}}function Zo(r){zn(Bd,{classic:no(r.classic),memory:no(r.memory)})}const eh=16,nh=Ja.degToRad(16),Cr=10,Rr=3.2,i_=2,s_=600,ih=new H(0,0,0),As=new kn(new H(0,1,0),0),Jo={green:{sky:16777215,ground:14216930,hemi:1.55,sun:16775663,sunInt:1.75,shadow:.22,tower:{sky:16777215,ground:15135722,hemi:1.95,sun:16775144,sunInt:2,fill:16774109,fillInt:.85,shadow:.2}},wood:{sky:16774371,ground:14861210,hemi:1.5,sun:16769716,sunInt:1.72,shadow:.27,tower:{sky:16775406,ground:15521718,hemi:1.9,sun:16771270,sunInt:1.95,fill:16771789,fillInt:.8,shadow:.24}},night:{sky:15660031,ground:9147847,hemi:1.46,sun:15003135,sunInt:1.66,shadow:.34,tower:{sky:16054271,ground:12831728,hemi:2,sun:16773598,sunInt:2.05,fill:15265535,fillInt:.95,shadow:.3}}};class r_{constructor(t,e){this.canvas=t,this.safeRectFn=e,this.renderer=new Nv({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(0,0),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=$h,this.renderer.outputColorSpace=Ie,this.renderer.toneMapping=jh,this.renderer.toneMappingExposure=1,this.scene=new Uv,this.camera=new Ye(eh,1,.1,1200),this.raycaster=new Gv,this.groundPlane=new kn(new H(0,1,0),0),this.dir=new H(0,Math.cos(nh),Math.sin(nh)).normalize(),this.baseDir=this.dir.clone(),this.region=null,this.hemi=new Ov(16777215,14216930,1.55),this.scene.add(this.hemi);const n=new Xc(16775663,1.75);n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.bias=-4e-4,n.shadow.normalBias=.02,n.shadow.camera.near=1,n.shadow.camera.far=60,this.sun=n,this.scene.add(n,n.target),this.fill=new Xc(16777215,0),this.fill.castShadow=!1,this.scene.add(this.fill,this.fill.target),this.theme="green",this.towerLook=!1;const i=new be(new ms(400,400),new Bv({opacity:.22}));this.shadowMat=i.material,i.rotation.x=-Math.PI/2,i.receiveShadow=!0,this.scene.add(i),window.addEventListener("resize",()=>this.resize()),this.resize()}setTheme(t){this.theme=Jo[t]?t:"green",this.applyLighting()}setTowerLook(t){const e=!!t;this.towerLook!==e&&(this.towerLook=e,this.applyLighting())}applyLighting(){const t=Jo[this.theme]||Jo.green,e=this.towerLook&&t.tower?t.tower:t;this.hemi&&(this.hemi.color.setHex(e.sky),this.hemi.groundColor.setHex(e.ground),this.hemi.intensity=e.hemi),this.sun&&(this.sun.color.setHex(e.sun),this.sun.intensity=e.sunInt),this.fill&&(this.fill.color.setHex(e.fill||16777215),this.fill.intensity=e.fillInt||0),this.shadowMat&&(this.shadowMat.opacity=e.shadow)}resize(){const t=window.innerWidth,e=window.innerHeight;this.w=t,this.h=e,this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.region&&this.fitCamera(this.region)}safeRect(){const t=this.safeRectFn();return{left:t.left+Cr,top:t.top+Cr,right:t.right-Cr,bottom:t.bottom-Cr}}groundPoint(t,e,n=this.groundPlane){this.raycaster.setFromCamera(new Bt(t/this.w*2-1,-(e/this.h)*2+1),this.camera);const i=new H;return this.raycaster.ray.intersectPlane(n,i)?i:null}placeCamera(t,e){this.camera.position.copy(t).addScaledVector(this.dir,e),this.camera.lookAt(t),this.camera.updateMatrixWorld()}groundRectFor(t,e){As.constant=-e;const n=this.groundPoint(t.left,t.top,As),i=this.groundPoint(t.right,t.top,As),s=this.groundPoint(t.left,t.bottom,As),o=this.groundPoint(t.right,t.bottom,As),a=this.groundPoint(t.left,t.bottom),l=this.groundPoint(t.right,t.bottom);return!n||!i||!s||!o||!a||!l?null:{x0:Math.max(n.x,s.x),x1:Math.min(i.x,o.x),z0:Math.min(n.z,i.z),z1:Math.max(a.z,l.z)}}baseRect(t,e,n){this.placeCamera(ih,n);let i=this.groundRectFor(t,e);i||(i={x0:-6,x1:6,z0:-4,z1:4});let s=i.x1-i.x0,o=i.z1-i.z0;const a=(i.x0+i.x1)/2,l=(i.z0+i.z1)/2;return s/o>Rr&&(s=o*Rr),o/s>Rr&&(o=s*Rr),{x0:a-s/2,x1:a+s/2,z0:l-o/2,z1:l+o/2}}solveDist(t){let e=Math.log(i_),n=Math.log(s_);for(let i=0;i<40;i++){const s=(e+n)/2,o=this.baseRect(this.safeRect(),this.headroom||0,Math.exp(s));t(o)?n=s:e=s}return Math.exp(n)}computeRegion(t,e=0){this.dir.copy(this.baseDir),this.headroom=e;const n=this.solveDist(s=>(s.x1-s.x0)*(s.z1-s.z0)>=t),i=this.baseRect(this.safeRect(),e,n);return this.setRegion(i),i}computeLayoutRegion(t,e,n=0){this.dir.copy(this.baseDir),this.headroom=n;const i=this.solveDist(o=>o.x1-o.x0>=t&&o.z1-o.z0>=e),s=this.baseRect(this.safeRect(),n,i);return this.setRegion(s),s}setRegion(t){this.region=t;const e=t.x1-t.x0,n=t.z1-t.z0,i=new H((t.x0+t.x1)/2,0,(t.z0+t.z1)/2);this.sun.position.set(i.x+5,14,i.z+7),this.sun.target.position.copy(i),this.sun.target.updateMatrixWorld();const s=Math.max(e,n)/2+2,o=this.sun.shadow.camera;o.left=-s,o.right=s,o.top=s,o.bottom=-s,o.updateProjectionMatrix(),this.fitCamera(t)}fitCamera(t){const e=i=>i.x0<=t.x0&&i.x1>=t.x1&&i.z0<=t.z0&&i.z1>=t.z1,n=this.solveDist(e);this.placeCamera(ih,n)}screenPositionOf(t){const e=t.getWorldPosition(new H).project(this.camera);return{x:(e.x+1)/2*this.w,y:(1-e.y)/2*this.h}}projectedTileWidth(t){const e=t.getWorldPosition(new H),n=new H(1,0,0).applyQuaternion(t.quaternion),i=e.clone().addScaledVector(n,ct.W/2),s=e.project(this.camera),o=i.project(this.camera),a=(o.x-s.x)/2*this.w,l=(1-o.y-(1-s.y))/2*this.h;return Math.max(24,Math.hypot(a,l)*2)}pick(t,e,n){this.raycaster.setFromCamera(new Bt(t/this.w*2-1,-(e/this.h)*2+1),this.camera);const i=this.raycaster.intersectObjects(n,!1)[0];return i?i.object:null}frameTower({x:t=0,y:e=2,spanW:n=4.6,spanH:i=6.8}={}){const s=Ja.degToRad(32);this.dir.set(0,Math.sin(s),Math.cos(s)).normalize();const o=Math.tan(Ja.degToRad(eh)/2),a=this.w/Math.max(1,this.h),l=Math.max(i/(2*o),n/(2*o*a)),c=new H(t,e,0);if(this.placeCamera(c,l),this.sun){this.sun.position.set(t+5,e+11,13),this.sun.target.position.set(t,e,0),this.sun.target.updateMatrixWorld();const h=this.sun.shadow.camera,d=11;h.left=-d,h.right=d,h.top=d,h.bottom=-d,h.near=1,h.far=60,h.updateProjectionMatrix()}this.fill&&(this.fill.position.set(t-7,e+3,14),this.fill.target.position.set(t,e,0),this.fill.target.updateMatrixWorld()),this.region=null}render(){this.renderer.render(this.scene,this.camera)}}const Ks="#f4efe2",Me={w:192,h:256,mx:6,my:8},Zi={w:Me.w-Me.mx*2,h:Me.h-Me.my*2},Pr={x:.095,y:.075},io=10,Od=8,Qo=Me.w*io,ta=Me.h*Od,il=io*Od-2,sh=["#ffffff","#fff8ec","#eef8f0","#eef4ff","#fff0f4","#f7f3ff"],o_='"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji","Twemoji Mozilla",sans-serif',zd='"PingFang SC","Microsoft YaHei","Noto Sans SC","Helvetica Neue",Arial,sans-serif',Ml=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6),a_=["🐼","🐱","🐶","🐘","🐙","🦁","🐯","🐰","🦊","🐵","🐸","🐔","🐧","🦆","🐢","🦀","🐠","🦋","🐝","🦉","🌸","🌻","🍉","🍇","🍓","🍣","🥐","🧁","🏮","⭐","🔔","🎈","🚀","⚽","🎲","🧩","🎯","🍀","🌙","❄️"],l_=[{id:"bt0",label:"北",color:"#1f1f1f"},{id:"bt1",label:"發",color:"#2e8b57"},{id:"bt3",label:"中",color:"#c62828"}],c_=[...a_.map((r,t)=>({id:`b${t}`,label:r,kind:"emoji",bg:sh[t%sh.length]})),...l_.map(r=>({id:r.id,label:r.label,kind:"text",color:r.color,bg:"#fffdf7"}))],rh=["#c62828","#1f1f1f","#2e7d32","#1e5aa8","#d2691e","#7b1fa2"],Hd=[{id:"jade",name:"玉格"},{id:"wave",name:"海波"},{id:"bloom",name:"花语"},{id:"night",name:"星夜"},{id:"lucky",name:"吉庆"}],Zs="jade",Gd="ddp.patterns.v1";let Ot=wi(Gd,{custom:[],disabled:[],back:Zs,customBacks:[]});Ot.custom=Array.isArray(Ot.custom)?Ot.custom:[];Ot.disabled=Array.isArray(Ot.disabled)?Ot.disabled:[];Ot.customBacks=Array.isArray(Ot.customBacks)?Ot.customBacks:[];typeof Ot.back!="string"&&(Ot.back=Zs);function oi(){zn(Gd,Ot)}const sl=new Map,Lr=new Map;function Vd(r){return sl.get(r)||null}function Js(r){if(sl.has(r))return Promise.resolve();let t=Lr.get(r);return t||(t=new Promise(e=>{const n=new Image;n.onload=()=>{sl.set(r,n),Lr.delete(r),e()},n.onerror=()=>{Lr.delete(r),e()},n.src=r}),Lr.set(r,t)),t}function h_(){const r=[...Ot.custom.filter(t=>t.kind==="image").map(t=>t.image),...Ot.customBacks.map(t=>t.image)];return Promise.all(r.filter(Boolean).map(Js))}const Wd=()=>[...c_,...Ot.custom],oh=r=>r.id.startsWith("c_"),qd=r=>!Ot.disabled.includes(r.id),Re=()=>Wd().filter(qd);function d_(r){const t=Ot.disabled.indexOf(r.id);t>=0?Ot.disabled.splice(t,1):Ot.disabled.push(r.id),oi()}function u_(r,t){const e=g_(r),n={id:`c_${Ml()}`,label:r.trim(),kind:e,color:t||"#c62828",bg:e==="emoji"?"#ffffff":"#fffdf7"};return Ot.custom.push(n),oi(),n}function f_(r){const t={id:`c_${Ml()}`,label:"图片",kind:"image",image:r,bg:"#ffffff"};return Js(r),Ot.custom.push(t),oi(),t}function p_(r){Ot.custom=Ot.custom.filter(t=>t.id!==r),Ot.disabled=Ot.disabled.filter(t=>t!==r),oi()}const m_=/^[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{20E3}\u{1F3FB}-\u{1F3FF}\s]+$/u;function g_(r){return m_.test(r.trim())?"emoji":"text"}function Ir(){if(Hd.some(t=>t.id===Ot.back))return{kind:"builtin",id:Ot.back};const r=Ot.customBacks.find(t=>t.id===Ot.back);return r?{kind:"image",id:r.id,image:r.image}:{kind:"builtin",id:Zs}}const v_=()=>Ot.back,__=()=>[...Ot.customBacks];function x_(r){Ot.back=r,oi()}function y_(r){const t={id:`cb_${Ml()}`,image:r};return Js(r),Ot.customBacks.push(t),oi(),t}function M_(r){Ot.customBacks=Ot.customBacks.filter(t=>t.id!==r),Ot.back===r&&(Ot.back=Zs),oi()}function b_(){Ot={custom:[],disabled:[],back:Zs,customBacks:[]},oi()}function Xd(r,t,e){return new Promise((n,i)=>{const s=new FileReader;s.onerror=i,s.onload=()=>{const o=new Image;o.onerror=i,o.onload=()=>{const a=document.createElement("canvas");a.width=t,a.height=e;const l=a.getContext("2d"),c=Math.max(t/o.naturalWidth,e/o.naturalHeight),h=o.naturalWidth*c,d=o.naturalHeight*c;l.drawImage(o,(t-h)/2,(e-d)/2,h,d),n(a.toDataURL("image/png"))},o.src=s.result},s.readAsDataURL(r)})}async function S_(r){const t=f_(await Xd(r,128,128));return await Js(t.image),t}async function w_(r){const t=y_(await Xd(r,144,192));return await Js(t.image),t}function Yr(r,t,e,n,i,s){r.beginPath(),r.moveTo(t+s,e),r.arcTo(t+n,e,t+n,e+i,s),r.arcTo(t+n,e+i,t,e+i,s),r.arcTo(t,e+i,t,e,s),r.arcTo(t,e,t+n,e,s),r.closePath()}function Cs(r,t,e,n,i){r.font=t(e);const s=r.measureText(n).width;return s>i&&(e*=i/s,r.font=t(e)),e}function E_(r,t,e,n,i,s){r.beginPath();for(let o=0;o<s*2;o++){const a=o%2?i:n,l=-Math.PI/2+o*Math.PI/s;r.lineTo(t+Math.cos(l)*a,e+Math.sin(l)*a)}r.closePath(),r.fill()}function bl(r,t,e,n,i,s){Yr(r,t,e,n,i,n*.16),r.fillStyle=s.bg||"#ffffff",r.fill(),r.lineWidth=Math.max(2,n*.02),r.strokeStyle="rgba(60,40,20,0.10)",r.stroke(),Yr(r,t+n*.035,e+n*.035,n-n*.07,i-n*.07,n*.13),r.lineWidth=Math.max(1.5,n*.015),r.strokeStyle="rgba(255,255,255,0.95)",r.stroke(),r.textAlign="center",r.textBaseline="middle";const o=t+n/2,a=e+i/2;if(s.kind==="image"){const d=s.image&&Vd(s.image);if(!d||!d.naturalWidth){r.fillStyle="#e5e0d5",Yr(r,t+n*.2,e+i*.28,n*.6,i*.44,n*.08),r.fill();return}const u=n*.17,f=Math.min((n-u*2)/d.naturalWidth,(i-u*2)/d.naturalHeight),g=d.naturalWidth*f,v=d.naturalHeight*f;r.drawImage(d,o-g/2,a-v/2,g,v);return}if(s.kind==="emoji"){const u=Cs(r,f=>`${Math.round(f)}px ${o_}`,i*.56,s.label,n*.8);r.fillStyle="#000",r.fillText(s.label,o,a+u*.06);return}const l=[...s.label],c=d=>`900 ${Math.round(d)}px ${zd}`;r.fillStyle=s.color||"#c62828";const h=n*.78;if(l.length===1){const d=Cs(r,c,i*.62,l[0],h);r.fillText(l[0],o,a+d*.04)}else if(l.length===2){const d=Cs(r,c,i*.38,l[0],h);r.font=c(d),r.fillText(l[0],o,e+i*.31),r.fillText(l[1],o,e+i*.69)}else if(l.length===3){const d=Cs(r,c,i*.28,l[0],h);r.font=c(d),r.fillText(l[0],o,e+i*.22),r.fillText(l[1],o,e+i*.5),r.fillText(l[2],o,e+i*.78)}else{const d=Cs(r,c,n*.42,l[0],n*.44);r.font=c(d),r.fillText(l[0],t+n*.27,e+i*.27),r.fillText(l[1],t+n*.73,e+i*.27),r.fillText(l[2],t+n*.27,e+i*.73),r.fillText(l[3],t+n*.73,e+i*.73)}}function $d(r,t,e,n,i,s){const o=n*.16,a=Math.max(2,n*.022),l=(c,h)=>Yr(r,t+c,e+c,n-c*2,i-c*2,h);if(s.kind==="image"){const c=s.image&&Vd(s.image);if(l(0,o),r.fillStyle=Ks,r.fill(),c&&c.naturalWidth){r.save(),l(0,o),r.clip();const h=Math.max(n/c.naturalWidth,i/c.naturalHeight),d=c.naturalWidth*h,u=c.naturalHeight*h;r.drawImage(c,t+(n-d)/2,e+(i-u)/2,d,u),r.restore()}r.lineWidth=a,r.strokeStyle="rgba(60,40,20,0.18)",l(0,o),r.stroke();return}switch(s.id){case"wave":{l(0,o),r.fillStyle="#dff1f5",r.fill(),r.lineWidth=a,r.strokeStyle="#2a8ca3",r.stroke(),r.save(),l(a,o-a),r.clip(),r.strokeStyle="rgba(42,140,163,0.55)",r.lineWidth=a*.7;const c=n*.36;for(let h=0;;h++){const d=e+i-h*c*.5;if(d<e-c)break;const u=h%2?c/2:0;for(let f=t-c+u;f<t+n+c;f+=c)for(let g=1;g<=3;g++)r.beginPath(),r.arc(f,d,c/2*(g/3),Math.PI,0),r.stroke()}r.restore();break}case"bloom":{l(0,o),r.fillStyle="#ffe7ee",r.fill(),r.lineWidth=a,r.strokeStyle="#d94f78",r.stroke();const c=t+n/2,h=e+i/2,d=n*.3;r.fillStyle="#f47ea3";for(let u=0;u<5;u++){const f=-Math.PI/2+u*2*Math.PI/5;r.beginPath(),r.ellipse(c+Math.cos(f)*d*.6,h+Math.sin(f)*d*.6,d*.42,d*.28,f,0,Math.PI*2),r.fill()}r.beginPath(),r.arc(c,h,d*.28,0,Math.PI*2),r.fillStyle="#fff1a8",r.fill(),r.lineWidth=a*.6,r.strokeStyle="#e0b73a",r.stroke(),r.fillStyle="rgba(217,79,120,0.45)";for(const[u,f]of[[.2,.13],[.8,.13],[.2,.87],[.8,.87]])r.beginPath(),r.arc(t+n*u,e+i*f,n*.035,0,Math.PI*2),r.fill();break}case"night":{l(0,o),r.fillStyle="#233a6b",r.fill(),r.lineWidth=a,r.strokeStyle="#f4b942",r.stroke(),r.lineWidth=a*.5,r.strokeStyle="rgba(244,185,66,0.6)",l(a*2.2,o*.8),r.stroke();const c=t+n*.5,h=e+i*.4,d=n*.2;r.fillStyle="#f8d56a",r.beginPath(),r.arc(c,h,d,0,Math.PI*2),r.fill(),r.fillStyle="#233a6b",r.beginPath(),r.arc(c+d*.45,h-d*.25,d*.85,0,Math.PI*2),r.fill(),r.fillStyle="#f8d56a";const u=[[.22,.17,.05],[.78,.22,.04],[.3,.64,.035],[.74,.6,.05],[.5,.82,.04],[.24,.87,.03],[.8,.85,.03],[.5,.12,.03]];for(const[f,g,v]of u)E_(r,t+n*f,e+i*g,n*v*2,n*v*.7,4);break}case"lucky":{l(0,o),r.fillStyle="#cf3a2d",r.fill(),r.lineWidth=a,r.strokeStyle="#f6cf5a",r.stroke(),r.lineWidth=a*.6,r.strokeStyle="rgba(246,207,90,0.8)",l(a*2.2,o*.8),r.stroke();const c=t+n/2,h=e+i/2,d=n*.3;r.beginPath(),r.arc(c,h,d,0,Math.PI*2),r.fillStyle="#f6cf5a",r.fill(),r.beginPath(),r.arc(c,h,d*.84,0,Math.PI*2),r.lineWidth=a*.6,r.strokeStyle="#cf3a2d",r.stroke(),r.fillStyle="#cf3a2d",r.font=`900 ${Math.round(n*.38)}px ${zd}`,r.textAlign="center",r.textBaseline="middle",r.fillText("福",c,h+n*.015),r.fillStyle="#f6cf5a";for(const[u,f]of[[.22,.14],[.78,.14],[.22,.86],[.78,.86]])r.beginPath(),r.arc(t+n*u,e+i*f,n*.035,0,Math.PI*2),r.fill();break}default:{l(0,o),r.fillStyle="#e4efe6",r.fill(),r.lineWidth=a,r.strokeStyle="#3b8f6e",r.stroke(),r.save(),l(2,o*.9),r.clip(),r.strokeStyle="rgba(59,143,110,0.35)",r.lineWidth=Math.max(1.5,n*.015);const c=n*.14;for(let u=-i;u<n+i;u+=c)r.beginPath(),r.moveTo(t+u,e),r.lineTo(t+u+i,e+i),r.stroke(),r.beginPath(),r.moveTo(t+u+i,e),r.lineTo(t+u,e+i),r.stroke();r.restore();const h=t+n/2,d=e+i/2;r.beginPath(),r.moveTo(h,d-i*.16),r.lineTo(h+n*.2,d),r.lineTo(h,d+i*.16),r.lineTo(h-n*.2,d),r.closePath(),r.fillStyle="#f7f3e8",r.fill(),r.lineWidth=Math.max(2,n*.022),r.strokeStyle="#3b8f6e",r.stroke()}}}function T_(r,t,e,n,i){const s=r.createLinearGradient(0,e,0,e+i);s.addColorStop(0,"#fffdf8"),s.addColorStop(1,"#efe7d5"),r.fillStyle=s,r.fillRect(t,e,n,i)}const qs=(r,t,e=Zi.w,n=Zi.h)=>({x:r+e*Pr.x,y:t+n*Pr.y,w:e*(1-Pr.x*2),h:n*(1-Pr.y*2)});function Rs(r,t){const e=r.slice(0,il),n=document.createElement("canvas");n.width=Qo,n.height=ta;const i=n.getContext("2d"),s=f=>({x:f%io*Me.w,y:Math.floor(f/io)*Me.h}),o=(f,g)=>{i.fillStyle=Ks,i.fillRect(f,g,Me.w,Me.h)},a=f=>{const{x:g,y:v}=s(f),m=g+Me.mx,p=v+Me.my;return{u0:m/Qo,u1:(m+Zi.w)/Qo,v0:1-(p+Zi.h)/ta,v1:1-p/ta}};let l=s(0);o(l.x,l.y),T_(i,l.x+Me.mx,l.y+Me.my,Zi.w,Zi.h);const c={canvas:n,cells:new Map,patterns:e,back:t},h=f=>{const{x:g,y:v}=s(1);o(g,v);const m=qs(g+Me.mx,v+Me.my);$d(i,m.x,m.y,m.w,m.h,f),c.back=f};h(t),c.cells.set("__side",a(0)),c.cells.set("__back",a(1)),e.forEach((f,g)=>{const v=g+2,{x:m,y:p}=s(v);o(m,p);const _=qs(m+Me.mx,p+Me.my);bl(i,_.x,_.y,_.w,_.h,f),c.cells.set(f.id,a(v))});const d=new Cd(n);d.colorSpace=Ie,d.anisotropy=8,d.generateMipmaps=!0,d.minFilter=ei,d.magFilter=an;const u=new Rd({map:d,roughness:.55,metalness:0});return c.texture=d,c.material=u,c.redrawBack=f=>{h(f),d.needsUpdate=!0},c}const je={w:96,h:128},ah=new Map;function _i(r){let t=ah.get(r.id);if(!t){const e=document.createElement("canvas");e.width=je.w,e.height=je.h;const n=e.getContext("2d");n.fillStyle=Ks,n.fillRect(0,0,je.w,je.h);const i=qs(0,0,je.w,je.h);bl(n,i.x,i.y,i.w,i.h,r),t=e.toDataURL(),ah.set(r.id,t)}return t}const Xi={w:288,h:384},lh=new Map;function ch(r){let t=lh.get(r.id);if(!t){const e=document.createElement("canvas");e.width=Xi.w,e.height=Xi.h;const n=e.getContext("2d");n.fillStyle=Ks,n.fillRect(0,0,Xi.w,Xi.h);const i=qs(0,0,Xi.w,Xi.h);bl(n,i.x,i.y,i.w,i.h,r),t=e.toDataURL(),lh.set(r.id,t)}return t}const hh=new Map;function dh(r){let t=hh.get(r.id);if(!t){const e=document.createElement("canvas");e.width=je.w,e.height=je.h;const n=e.getContext("2d");n.fillStyle=Ks,n.fillRect(0,0,je.w,je.h);const i=qs(0,0,je.w,je.h);$d(n,i.x,i.y,i.w,i.h,r),t=e.toDataURL(),hh.set(r.id,t)}return t}class cn{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){const t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){const t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){const e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new M);const e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new M);const n=this.elements,i=t.x,s=t.y,o=t.z;return e.x=n[0]*i+n[1]*s+n[2]*o,e.y=n[3]*i+n[4]*s+n[5]*o,e.z=n[6]*i+n[7]*s+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new cn);const n=this.elements,i=t.elements,s=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],d=n[5],u=n[6],f=n[7],g=n[8],v=i[0],m=i[1],p=i[2],_=i[3],y=i[4],x=i[5],R=i[6],T=i[7],A=i[8];return s[0]=o*v+a*_+l*R,s[1]=o*m+a*y+l*T,s[2]=o*p+a*x+l*A,s[3]=c*v+h*_+d*R,s[4]=c*m+h*y+d*T,s[5]=c*p+h*x+d*A,s[6]=u*v+f*_+g*R,s[7]=u*m+f*y+g*T,s[8]=u*p+f*x+g*A,e}scale(t,e){e===void 0&&(e=new cn);const n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new M);const n=3,i=4,s=[];let o,a;for(o=0;o<n*i;o++)s.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)s[o+i*a]=this.elements[o+3*a];s[3]=t.x,s[7]=t.y,s[11]=t.z;let l=3;const c=l;let h;const d=4;let u;do{if(o=c-l,s[o+i*o]===0){for(a=o+1;a<c;a++)if(s[o+i*a]!==0){h=d;do u=d-h,s[u+i*o]+=s[u+i*a];while(--h);break}}if(s[o+i*o]!==0)for(a=o+1;a<c;a++){const f=s[o+i*a]/s[o+i*o];h=d;do u=d-h,s[u+i*a]=u<=o?0:s[u+i*a]-s[u+i*o]*f;while(--h)}}while(--l);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new cn);const e=3,n=6,i=A_;let s,o;for(s=0;s<3;s++)for(o=0;o<3;o++)i[s+n*o]=this.elements[s+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3;const l=a;let c;const h=n;let d;do{if(s=l-a,i[s+n*s]===0){for(o=s+1;o<l;o++)if(i[s+n*o]!==0){c=h;do d=h-c,i[d+n*s]+=i[d+n*o];while(--c);break}}if(i[s+n*s]!==0)for(o=s+1;o<l;o++){const u=i[s+n*o]/i[s+n*s];c=h;do d=h-c,i[d+n*o]=d<=s?0:i[d+n*o]-i[d+n*s]*u;while(--c)}}while(--a);s=2;do{o=s-1;do{const u=i[s+n*o]/i[s+n*s];c=n;do d=n-c,i[d+n*o]=i[d+n*o]-i[d+n*s]*u;while(--c)}while(o--)}while(--s);s=2;do{const u=1/i[s+n*s];c=n;do d=n-c,i[d+n*s]=i[d+n*s]*u;while(--c)}while(s--);s=2;do{o=2;do{if(d=i[e+o+n*s],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,o,d)}while(o--)}while(s--);return t}setRotationFromQuaternion(t){const e=t.x,n=t.y,i=t.z,s=t.w,o=e+e,a=n+n,l=i+i,c=e*o,h=e*a,d=e*l,u=n*a,f=n*l,g=i*l,v=s*o,m=s*a,p=s*l,_=this.elements;return _[0]=1-(u+g),_[1]=h-p,_[2]=d+m,_[3]=h+p,_[4]=1-(c+g),_[5]=f-v,_[6]=d-m,_[7]=f+v,_[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new cn);const e=this.elements,n=t.elements;let i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}}const A_=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class M{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new M);const n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*s-l*i,e.y=l*n-o*s,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new M(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new M(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new cn([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){const s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new M);const e=this.x,n=this.y,i=this.z;let s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){const t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return(s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new M);const n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new M),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new M),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new M),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){const n=this.length();if(n>0){const i=C_,s=1/n;i.set(this.x*s,this.y*s,this.z*s);const o=R_;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){const i=this.x,s=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(uh),uh.almostEquals(t,e)}clone(){return new M(this.x,this.y,this.z)}}M.ZERO=new M(0,0,0);M.UNIT_X=new M(1,0,0);M.UNIT_Y=new M(0,1,0);M.UNIT_Z=new M(0,0,1);const C_=new M,R_=new M,uh=new M;class We{constructor(t){t===void 0&&(t={}),this.lowerBound=new M,this.upperBound=new M,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){const s=this.lowerBound,o=this.upperBound,a=n;s.copy(t[0]),a&&a.vmult(s,s),o.copy(s);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,fh),c=fh),c.x>o.x&&(o.x=c.x),c.x<s.x&&(s.x=c.x),c.y>o.y&&(o.y=c.y),c.y<s.y&&(s.y=c.y),c.z>o.z&&(o.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(o,o)),i&&(s.x-=i,s.y-=i,s.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new We().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,o=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,a=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,l=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return o&&a&&l}volume(){const t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,o,a,l){const c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){const n=ph,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,s,o,a,l,c,h,d);for(let u=0;u!==8;u++){const f=n[u];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){const n=ph,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,s,o,a,l,c,h,d);for(let u=0;u!==8;u++){const f=n[u];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){const{direction:e,from:n}=t,i=1/e.x,s=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,d=(this.lowerBound.z-n.z)*o,u=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(d,u)),g=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(d,u));return!(g<0||f>g)}}const fh=new M,ph=[new M,new M,new M,new M,new M,new M,new M,new M];class mh{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){const s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){const o=s;s=i,i=o}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}}class Yd{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;const n=this._listeners;if(n[t]===void 0)return this;const i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;const n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}}class ge{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){const n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new M),this.normalize();const e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){const n=P_,i=L_;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{const n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new ge);const n=this.x,i=this.y,s=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+o*a+i*c-s*l,e.y=i*h+o*l+s*a-n*c,e.z=s*h+o*c+n*l-i*a,e.w=o*h-n*a-i*l-s*c,e}inverse(t){t===void 0&&(t=new ge);const e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);const o=1/(e*e+n*n+i*i+s*s);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new ge),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){const t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new M);const n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*s-l*i,d=c*i+l*n-o*s,u=c*s+o*i-a*n,f=-o*n-a*i-l*s;return e.x=h*c+f*-o+d*-l-u*-a,e.y=d*c+f*-a+u*-o-h*-l,e.z=u*c+f*-l+h*-a-d*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s;const o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":const h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(o,c),i=-Math.PI/2,s=0),n===void 0){const d=o*o,u=a*a,f=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*u-2*f),i=Math.asin(2*h),s=Math.atan2(2*o*c-2*a*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");const s=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):i==="YXZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):i==="ZXY"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):i==="ZYX"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):i==="YZX"?(this.x=l*o*a+s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a-l*c*h):i==="XZY"&&(this.x=l*o*a-s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a+l*c*h),this}clone(){return new ge(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new ge);const i=this.x,s=this.y,o=this.z,a=this.w;let l=t.x,c=t.y,h=t.z,d=t.w,u,f,g,v,m;return f=i*l+s*c+o*h+a*d,f<0&&(f=-f,l=-l,c=-c,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),g=Math.sin(u),v=Math.sin((1-e)*u)/g,m=Math.sin(e*u)/g):(v=1-e,m=e),n.x=v*i+m*l,n.y=v*s+m*c,n.z=v*o+m*h,n.w=v*a+m*d,n}integrate(t,e,n,i){i===void 0&&(i=new ge);const s=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,d=this.w,u=e*.5;return i.x+=u*(s*d+o*h-a*c),i.y+=u*(o*d+a*l-s*h),i.z+=u*(a*d+s*c-o*l),i.w+=u*(-s*l-o*c-a*h),i}}const P_=new M,L_=new M,I_={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class vt{constructor(t){t===void 0&&(t={}),this.id=vt.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}vt.idCounter=0;vt.types=I_;class Zt{constructor(t){t===void 0&&(t={}),this.position=new M,this.quaternion=new ge,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return Zt.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return Zt.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new M),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new M),n.vsub(t,i),e.conjugate(gh),gh.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new M),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new M),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new M),e.w*=-1,e.vmult(n,i),e.w*=-1,i}}const gh=new ge;class Gs extends vt{constructor(t){t===void 0&&(t={});const{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:o}=t;super({type:vt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;const i=new M;for(let s=0;s!==t.length;s++){const o=t[s],a=o.length;for(let l=0;l!==a;l++){const c=(l+1)%a;e[o[l]].vsub(e[o[c]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);const e=this.faceNormals[t]||new M;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;const n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){const n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],o=this.vertices[n[2]];Gs.computeNormal(i,s,o,e)}static computeNormal(t,e,n,i){const s=new M,o=new M;e.vsub(t,o),n.vsub(e,s),s.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,o,a,l,c){const h=new M;let d=-1,u=-Number.MAX_VALUE;for(let g=0;g<n.faces.length;g++){h.copy(n.faceNormals[g]),s.vmult(h,h);const v=h.dot(o);v>u&&(u=v,d=g)}const f=[];for(let g=0;g<n.faces[d].length;g++){const v=n.vertices[n.faces[d][g]],m=new M;m.copy(v),s.vmult(m,m),i.vadd(m,m),f.push(m)}d>=0&&this.clipFaceAgainstHull(o,t,e,f,a,l,c)}findSeparatingAxis(t,e,n,i,s,o,a,l){const c=new M,h=new M,d=new M,u=new M,f=new M,g=new M;let v=Number.MAX_VALUE;const m=this;if(m.uniqueAxes)for(let p=0;p!==m.uniqueAxes.length;p++){n.vmult(m.uniqueAxes[p],c);const _=m.testSepAxis(c,t,e,n,i,s);if(_===!1)return!1;_<v&&(v=_,o.copy(c))}else{const p=a?a.length:m.faces.length;for(let _=0;_<p;_++){const y=a?a[_]:_;c.copy(m.faceNormals[y]),n.vmult(c,c);const x=m.testSepAxis(c,t,e,n,i,s);if(x===!1)return!1;x<v&&(v=x,o.copy(c))}}if(t.uniqueAxes)for(let p=0;p!==t.uniqueAxes.length;p++){s.vmult(t.uniqueAxes[p],h);const _=m.testSepAxis(h,t,e,n,i,s);if(_===!1)return!1;_<v&&(v=_,o.copy(h))}else{const p=l?l.length:t.faces.length;for(let _=0;_<p;_++){const y=l?l[_]:_;h.copy(t.faceNormals[y]),s.vmult(h,h);const x=m.testSepAxis(h,t,e,n,i,s);if(x===!1)return!1;x<v&&(v=x,o.copy(h))}}for(let p=0;p!==m.uniqueEdges.length;p++){n.vmult(m.uniqueEdges[p],u);for(let _=0;_!==t.uniqueEdges.length;_++)if(s.vmult(t.uniqueEdges[_],f),u.cross(f,g),!g.almostZero()){g.normalize();const y=m.testSepAxis(g,t,e,n,i,s);if(y===!1)return!1;y<v&&(v=y,o.copy(g))}}return i.vsub(e,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,s,o){const a=this;Gs.project(a,t,n,i,ea),Gs.project(e,t,s,o,na);const l=ea[0],c=ea[1],h=na[0],d=na[1];if(l<d||h<c)return!1;const u=l-d,f=h-c;return u<f?u:f}calculateLocalInertia(t,e){const n=new M,i=new M;this.computeLocalAABB(i,n);const s=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*s*2*s)}getPlaneConstantOfFace(t){const e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,o,a){const l=new M,c=new M,h=new M,d=new M,u=new M,f=new M,g=new M,v=new M,m=this,p=[],_=i,y=p;let x=-1,R=Number.MAX_VALUE;for(let b=0;b<m.faces.length;b++){l.copy(m.faceNormals[b]),n.vmult(l,l);const P=l.dot(t);P<R&&(R=P,x=b)}if(x<0)return;const T=m.faces[x];T.connectedFaces=[];for(let b=0;b<m.faces.length;b++)for(let P=0;P<m.faces[b].length;P++)T.indexOf(m.faces[b][P])!==-1&&b!==x&&T.connectedFaces.indexOf(b)===-1&&T.connectedFaces.push(b);const A=T.length;for(let b=0;b<A;b++){const P=m.vertices[T[b]],V=m.vertices[T[(b+1)%A]];P.vsub(V,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[x]),n.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(P),n.vmult(f,f),e.vadd(f,f);const L=T.connectedFaces[b];g.copy(this.faceNormals[L]);const U=this.getPlaneConstantOfFace(L);v.copy(g),n.vmult(v,v);const N=U-v.dot(e);for(this.clipFaceAgainstPlane(_,y,v,N);_.length;)_.shift();for(;y.length;)_.push(y.shift())}g.copy(this.faceNormals[x]);const I=this.getPlaneConstantOfFace(x);v.copy(g),n.vmult(v,v);const E=I-v.dot(e);for(let b=0;b<_.length;b++){let P=v.dot(_[b])+E;if(P<=s&&(console.log(`clamped: depth=${P} to minDist=${s}`),P=s),P<=o){const V=_[b];if(P<=1e-6){const L={point:V,normal:v,depth:P};a.push(L)}}}}clipFaceAgainstPlane(t,e,n,i){let s,o;const a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];s=n.dot(l)+i;for(let h=0;h<a;h++){if(c=t[h],o=n.dot(c)+i,s<0)if(o<0){const d=new M;d.copy(c),e.push(d)}else{const d=new M;l.lerp(c,s/(s-o),d),e.push(d)}else if(o<0){const d=new M;l.lerp(c,s/(s-o),d),e.push(d),e.push(c)}l=c,s=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new M);const n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){const n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){const s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){const e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new M);const n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0;const e=this.vertices;for(let n=0;n!==e.length;n++){const i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){const s=this.vertices;let o,a,l,c,h,d,u=new M;for(let f=0;f<s.length;f++){u.copy(s[f]),e.vmult(u,u),t.vadd(u,u);const g=u;(o===void 0||g.x<o)&&(o=g.x),(c===void 0||g.x>c)&&(c=g.x),(a===void 0||g.y<a)&&(a=g.y),(h===void 0||g.y>h)&&(h=g.y),(l===void 0||g.z<l)&&(l=g.z),(d===void 0||g.z>d)&&(d=g.z)}n.set(o,a,l),i.set(c,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new M);const e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){const n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){const o=i[s];e.vmult(o,o)}for(let s=0;s<this.faceNormals.length;s++){const o=this.faceNormals[s];e.vmult(o,o)}}if(t)for(let s=0;s<n;s++){const o=i[s];o.vadd(t,o)}}pointIsInside(t){const e=this.vertices,n=this.faces,i=this.faceNormals,s=new M;this.getAveragePointLocal(s);for(let o=0;o<this.faces.length;o++){let a=i[o];const l=e[n[o][0]],c=new M;t.vsub(l,c);const h=a.dot(c),d=new M;s.vsub(l,d);const u=a.dot(d);if(h<0&&u>0||h>0&&u<0)return!1}return-1}static project(t,e,n,i,s){const o=t.vertices.length,a=D_;let l=0,c=0;const h=N_,d=t.vertices;h.setZero(),Zt.vectorToLocalFrame(n,i,e,a),Zt.pointToLocalFrame(n,i,h,h);const u=h.dot(a);c=l=d[0].dot(a);for(let f=1;f<o;f++){const g=d[f].dot(a);g>l&&(l=g),g<c&&(c=g)}if(c-=u,l-=u,c>l){const f=c;c=l,l=f}s[0]=l,s[1]=c}}const ea=[],na=[];new M;const D_=new M,N_=new M;class Ei extends vt{constructor(t){super({type:vt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=M,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new Gs({vertices:s,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new M),Ei.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){const i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){const n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){const i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<s.length;o++)Jn.set(s[o][0],s[o][1],s[o][2]),e.vmult(Jn,Jn),t.vadd(Jn,Jn),n(Jn.x,Jn.y,Jn.z)}calculateWorldAABB(t,e,n,i){const s=this.halfExtents;fn[0].set(s.x,s.y,s.z),fn[1].set(-s.x,s.y,s.z),fn[2].set(-s.x,-s.y,s.z),fn[3].set(-s.x,-s.y,-s.z),fn[4].set(s.x,-s.y,-s.z),fn[5].set(s.x,s.y,-s.z),fn[6].set(-s.x,s.y,-s.z),fn[7].set(s.x,-s.y,s.z);const o=fn[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){const l=fn[a];e.vmult(l,l),t.vadd(l,l);const c=l.x,h=l.y,d=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),d>i.z&&(i.z=d),c<n.x&&(n.x=c),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}}const Jn=new M,fn=[new M,new M,new M,new M,new M,new M,new M,new M],Sl={DYNAMIC:1,STATIC:2,KINEMATIC:4},wl={AWAKE:0,SLEEPY:1,SLEEPING:2};class lt extends Yd{constructor(t){t===void 0&&(t={}),super(),this.id=lt.idCounter++,this.index=-1,this.world=null,this.vlambda=new M,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new M,this.previousPosition=new M,this.interpolatedPosition=new M,this.initPosition=new M,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new M,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new M,this.force=new M;const e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?lt.STATIC:lt.DYNAMIC,typeof t.type==typeof lt.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=lt.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new M,this.quaternion=new ge,this.initQuaternion=new ge,this.previousQuaternion=new ge,this.interpolatedQuaternion=new ge,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new M,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new M,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new M,this.invInertia=new M,this.invInertiaWorld=new cn,this.invMassSolve=0,this.invInertiaSolve=new M,this.invInertiaWorldSolve=new cn,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new M(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new M(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new We,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new M,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){const t=this.sleepState;this.sleepState=lt.AWAKE,this.wakeUpAfterNarrowphase=!1,t===lt.SLEEPING&&this.dispatchEvent(lt.wakeupEvent)}sleep(){this.sleepState=lt.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){const e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===lt.AWAKE&&n<i?(this.sleepState=lt.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(lt.sleepyEvent)):e===lt.SLEEPY&&n>i?this.wakeUp():e===lt.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(lt.sleepEvent))}}updateSolveMassProperties(){this.sleepState===lt.SLEEPING||this.type===lt.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new M),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new M),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new M),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new M),this.quaternion.vmult(t,e),e}addShape(t,e,n){const i=new M,s=new ge;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){const e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){const t=this.shapes,e=this.shapeOffsets,n=t.length;let i=0;for(let s=0;s!==n;s++){const o=t[s];o.updateBoundingSphereRadius();const a=e[s].length(),l=o.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){const t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=U_,o=F_,a=this.quaternion,l=this.aabb,c=k_;for(let h=0;h!==i;h++){const d=t[h];a.vmult(e[h],s),s.vadd(this.position,s),a.mult(n[h],o),d.calculateWorldAABB(s,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){const e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){const n=B_,i=O_;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new M),this.type!==lt.DYNAMIC)return;this.sleepState===lt.SLEEPING&&this.wakeUp();const n=z_;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new M),this.type!==lt.DYNAMIC)return;const n=H_,i=G_;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===lt.DYNAMIC&&(this.sleepState===lt.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new M),this.type!==lt.DYNAMIC)return;this.sleepState===lt.SLEEPING&&this.wakeUp();const n=e,i=V_;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);const s=W_;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new M),this.type!==lt.DYNAMIC)return;const n=q_,i=X_;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){const t=$_;this.invMass=this.mass>0?1/this.mass:0;const e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Ei.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){const n=new M;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===lt.DYNAMIC||this.type===lt.KINEMATIC)||this.sleepState===lt.SLEEPING)return;const i=this.velocity,s=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*t;i.x+=a.x*f*u.x,i.y+=a.y*f*u.y,i.z+=a.z*f*u.z;const g=d.elements,v=this.angularFactor,m=l.x*v.x,p=l.y*v.y,_=l.z*v.z;s.x+=t*(g[0]*m+g[1]*p+g[2]*_),s.y+=t*(g[3]*m+g[4]*p+g[5]*_),s.z+=t*(g[6]*m+g[7]*p+g[8]*_),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}lt.idCounter=0;lt.COLLIDE_EVENT_NAME="collide";lt.DYNAMIC=Sl.DYNAMIC;lt.STATIC=Sl.STATIC;lt.KINEMATIC=Sl.KINEMATIC;lt.AWAKE=wl.AWAKE;lt.SLEEPY=wl.SLEEPY;lt.SLEEPING=wl.SLEEPING;lt.wakeupEvent={type:"wakeup"};lt.sleepyEvent={type:"sleepy"};lt.sleepEvent={type:"sleep"};const U_=new M,F_=new ge,k_=new We,B_=new cn,O_=new cn;new cn;const z_=new M,H_=new M,G_=new M,V_=new M,W_=new M,q_=new M,X_=new M,$_=new M;class jd{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&lt.STATIC)!==0||t.sleepState===lt.SLEEPING)&&((e.type&lt.STATIC)!==0||e.sleepState===lt.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){const s=Y_;e.position.vsub(t.position,s);const o=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){const n=j_,i=K_,s=Z_,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){const l=i[a].id,c=s[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){const l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(s[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){const n=new M;t.position.vsub(e.position,n);const i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const Y_=new M;new M;new ge;new M;const j_={keys:[]},K_=[],Z_=[];new M;new M;new M;class J_ extends jd{constructor(){super()}collisionPairs(t,e,n){const i=t.bodies,s=i.length;let o,a;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)o=i[l],a=i[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){const s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}}class so{constructor(){this.rayFromWorld=new M,this.rayToWorld=new M,this.hitNormalWorld=new M,this.hitPointWorld=new M,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=o,this.distance=a}}let Kd,Zd,Jd,Qd,tu,eu,nu;const El={CLOSEST:1,ANY:2,ALL:4};Kd=vt.types.SPHERE;Zd=vt.types.PLANE;Jd=vt.types.BOX;Qd=vt.types.CYLINDER;tu=vt.types.CONVEXPOLYHEDRON;eu=vt.types.HEIGHTFIELD;nu=vt.types.TRIMESH;class me{get[Kd](){return this._intersectSphere}get[Zd](){return this._intersectPlane}get[Jd](){return this._intersectBox}get[Qd](){return this._intersectConvex}get[tu](){return this._intersectConvex}get[eu](){return this._intersectHeightfield}get[nu](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new M),e===void 0&&(e=new M),this.from=t.clone(),this.to=e.clone(),this.direction=new M,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=me.ANY,this.result=new so,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||me.ANY,this.result=e.result||new so,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(vh),ia.length=0,t.broadphase.aabbQuery(t,vh,ia),this.intersectBodies(ia),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());const n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;const i=Q_,s=tx;for(let o=0,a=t.shapes.length;o<a;o++){const l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],s),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(l,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){const s=this.from;if(px(s,this.direction,n)>t.boundingSphereRadius)return;const a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){const o=this.from,a=this.to,l=this.direction,c=new M(0,0,1);e.vmult(c,c);const h=new M;o.vsub(n,h);const d=h.dot(c);a.vsub(n,h);const u=h.dot(c);if(d*u>0||o.distanceTo(a)<d)return;const f=c.dot(l);if(Math.abs(f)<this.precision)return;const g=new M,v=new M,m=new M;o.vsub(n,g);const p=-c.dot(g)/f;l.scale(p,v),o.vadd(v,m),this.reportIntersection(c,m,s,i,-1)}getAABB(t){const{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;const o=ex;o.from.copy(this.from),o.to.copy(this.to),Zt.pointToLocalFrame(n,e,o.from,o.from),Zt.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();const a=nx;let l,c,h,d;l=c=0,h=d=t.data.length-1;const u=new We;o.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=l;f<h;f++)for(let g=c;g<d;g++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,g,u),!!u.overlapsRay(o)){if(t.getConvexTrianglePillar(f,g,!1),Zt.pointToWorldFrame(n,e,t.pillarOffset,Dr),this._intersectConvex(t.pillarConvex,e,Dr,i,s,_h),this.result.shouldStop)return;t.getConvexTrianglePillar(f,g,!0),Zt.pointToWorldFrame(n,e,t.pillarOffset,Dr),this._intersectConvex(t.pillarConvex,e,Dr,i,s,_h)}}}_intersectSphere(t,e,n,i,s){const o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),d=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,u=h**2-4*c*d,f=ix,g=sx;if(!(u<0))if(u===0)o.lerp(a,u,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,s,i,-1);else{const v=(-h-Math.sqrt(u))/(2*c),m=(-h+Math.sqrt(u))/(2*c);if(v>=0&&v<=1&&(o.lerp(a,v,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,s,i,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,s,i,-1))}}_intersectConvex(t,e,n,i,s,o){const a=rx,l=xh,c=o&&o.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,f=this.direction,g=this.from,v=this.to,m=g.distanceTo(v),p=c?c.length:h.length,_=this.result;for(let y=0;!_.shouldStop&&y<p;y++){const x=c?c[y]:y,R=h[x],T=u[x],A=e,I=n;l.copy(d[R[0]]),A.vmult(l,l),l.vadd(I,l),l.vsub(g,l),A.vmult(T,a);const E=f.dot(a);if(Math.abs(E)<this.precision)continue;const b=a.dot(l)/E;if(!(b<0)){f.scale(b,Fe),Fe.vadd(g,Fe),sn.copy(d[R[0]]),A.vmult(sn,sn),I.vadd(sn,sn);for(let P=1;!_.shouldStop&&P<R.length-1;P++){pn.copy(d[R[P]]),mn.copy(d[R[P+1]]),A.vmult(pn,pn),A.vmult(mn,mn),I.vadd(pn,pn),I.vadd(mn,mn);const V=Fe.distanceTo(g);!(me.pointInTriangle(Fe,sn,pn,mn)||me.pointInTriangle(Fe,pn,sn,mn))||V>m||this.reportIntersection(a,Fe,s,i,x)}}}}_intersectTrimesh(t,e,n,i,s,o){const a=ox,l=ux,c=fx,h=xh,d=ax,u=lx,f=cx,g=dx,v=hx,m=t.indices;t.vertices;const p=this.from,_=this.to,y=this.direction;c.position.copy(n),c.quaternion.copy(e),Zt.vectorToLocalFrame(n,e,y,d),Zt.pointToLocalFrame(n,e,p,u),Zt.pointToLocalFrame(n,e,_,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,f.vsub(u,d),d.normalize();const x=u.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let R=0,T=l.length;!this.result.shouldStop&&R!==T;R++){const A=l[R];t.getNormal(A,a),t.getVertex(m[A*3],sn),sn.vsub(u,h);const I=d.dot(a),E=a.dot(h)/I;if(E<0)continue;d.scale(E,Fe),Fe.vadd(u,Fe),t.getVertex(m[A*3+1],pn),t.getVertex(m[A*3+2],mn);const b=Fe.distanceSquared(u);!(me.pointInTriangle(Fe,pn,sn,mn)||me.pointInTriangle(Fe,sn,pn,mn))||b>x||(Zt.vectorToWorldFrame(e,a,v),Zt.pointToWorldFrame(n,e,Fe,g),this.reportIntersection(v,g,s,i,A))}l.length=0}reportIntersection(t,e,n,i,s){const o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case me.ALL:this.hasHit=!0,c.set(o,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case me.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l));break;case me.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,xi),n.vsub(e,Ps),t.vsub(e,sa);const s=xi.dot(xi),o=xi.dot(Ps),a=xi.dot(sa),l=Ps.dot(Ps),c=Ps.dot(sa);let h,d;return(h=l*a-o*c)>=0&&(d=s*c-o*a)>=0&&h+d<s*l-o*o}}me.CLOSEST=El.CLOSEST;me.ANY=El.ANY;me.ALL=El.ALL;const vh=new We,ia=[],Ps=new M,sa=new M,Q_=new M,tx=new ge,Fe=new M,sn=new M,pn=new M,mn=new M;new M;new so;const _h={faceList:[0]},Dr=new M,ex=new me,nx=[],ix=new M,sx=new M,rx=new M;new M;new M;const xh=new M,ox=new M,ax=new M,lx=new M,cx=new M,hx=new M,dx=new M;new We;const ux=[],fx=new Zt,xi=new M,Nr=new M;function px(r,t,e){e.vsub(r,xi);const n=xi.dot(t);return t.scale(n,Nr),Nr.vadd(r,Nr),e.distanceTo(Nr)}class Mi extends jd{static checkBounds(t,e,n){let i,s;n===0?(i=t.position.x,s=e.position.x):n===1?(i=t.position.y,s=e.position.y):n===2&&(i=t.position.z,s=e.position.z);const o=t.boundingRadius,a=e.boundingRadius,l=i+o;return s-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.x<=i.aabb.lowerBound.x);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.y<=i.aabb.lowerBound.y);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.z<=i.aabb.lowerBound.z);s--)t[s+1]=t[s];t[s+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;const e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{const i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){const i=this.axisList,s=i.length,o=this.axisIndex;let a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){const c=i[a];for(l=a+1;l<s;l++){const h=i[l];if(this.needBroadphaseCollision(c,h)){if(!Mi.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,n)}}}}sortList(){const t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){const s=t[i];s.aabbNeedsUpdate&&s.updateAABB()}e===0?Mi.insertionSortX(t):e===1?Mi.insertionSortY(t):e===2&&Mi.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,s=0,o=0;const a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){const g=a[f],v=g.position.x;t+=v,e+=v*v;const m=g.position.y;n+=m,i+=m*m;const p=g.position.z;s+=p,o+=p*p}const h=e-t*t*c,d=i-n*n*c,u=o-s*s*c;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);const i=this.axisIndex;let s="x";i===1&&(s="y"),i===2&&(s="z");const o=this.axisList;e.lowerBound[s],e.upperBound[s];for(let a=0;a<o.length;a++){const l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}}class mx{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}}class yh{constructor(){this.spatial=new M,this.rotational=new M}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}}class Qs{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=Qs.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new yh,this.jacobianElementB=new yh,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){const i=e,s=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*s*(1+4*i))}computeB(t,e,n){const i=this.computeGW(),s=this.computeGq(),o=this.computeGiMf();return-s*t-i*e-o*n}computeGq(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,o=i.position;return t.spatial.dot(s)+e.spatial.dot(o)}computeGW(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,o=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGWlambda(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,o=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGiMf(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,o=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return s.scale(c,Mh),a.scale(h,bh),n.invInertiaWorldSolve.vmult(o,Sh),i.invInertiaWorldSolve.vmult(l,wh),t.multiplyVectors(Mh,Sh)+e.multiplyVectors(bh,wh)}computeGiMGt(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve;let c=s+o;return a.vmult(t.rotational,Ur),c+=Ur.dot(t.rotational),l.vmult(e.rotational,Ur),c+=Ur.dot(e.rotational),c}addToWlambda(t){const e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,o=gx;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}Qs.idCounter=0;const Mh=new M,bh=new M,Sh=new M,wh=new M,Ur=new M,gx=new M;class vx extends Qs{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new M,this.rj=new M,this.ni=new M}computeB(t){const e=this.a,n=this.b,i=this.bi,s=this.bj,o=this.ri,a=this.rj,l=_x,c=xx,h=i.velocity,d=i.angularVelocity;i.force,i.torque;const u=s.velocity,f=s.angularVelocity;s.force,s.torque;const g=yx,v=this.jacobianElementA,m=this.jacobianElementB,p=this.ni;o.cross(p,l),a.cross(p,c),p.negate(v.spatial),l.negate(v.rotational),m.spatial.copy(p),m.rotational.copy(c),g.copy(s.position),g.vadd(a,g),g.vsub(i.position,g),g.vsub(o,g);const _=p.dot(g),y=this.restitution+1,x=y*u.dot(p)-y*h.dot(p)+f.dot(c)-d.dot(l),R=this.computeGiMf();return-_*e-x*n-t*R}getImpactVelocityAlongNormal(){const t=Mx,e=bx,n=Sx,i=wx,s=Ex;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}}const _x=new M,xx=new M,yx=new M,Mx=new M,bx=new M,Sx=new M,wx=new M,Ex=new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;class Eh extends Qs{constructor(t,e,n){super(t,e,-n,n),this.ri=new M,this.rj=new M,this.t=new M}computeB(t){this.a;const e=this.b;this.bi,this.bj;const n=this.ri,i=this.rj,s=Tx,o=Ax,a=this.t;n.cross(a,s),i.cross(a,o);const l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);const h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}}const Tx=new M,Ax=new M;class po{constructor(t,e,n){n=mx.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=po.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}}po.idCounter=0;class mo{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=mo.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}}mo.idCounter=0;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new me;new M;new M;new M;new M(1,0,0),new M(0,1,0),new M(0,0,1);new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;class iu extends vt{constructor(){super({type:vt.types.PLANE}),this.worldNormal=new M,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){const e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new M),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){Pn.set(0,0,1),e.vmult(Pn,Pn);const s=Number.MAX_VALUE;n.set(-s,-s,-s),i.set(s,s,s),Pn.x===1?i.x=t.x:Pn.x===-1&&(n.x=t.x),Pn.y===1?i.y=t.y:Pn.y===-1&&(n.y=t.y),Pn.z===1?i.z=t.z:Pn.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}}const Pn=new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new We;new M;new We;new M;new M;new M;new M;new M;new M;new M;new We;new M;new Zt;new We;class Cx{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){const e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}}class Rx extends Cx{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0;const i=this.iterations,s=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t;let d,u,f,g,v,m;if(a!==0)for(let x=0;x!==c;x++)l[x].updateSolveMassProperties();const p=Lx,_=Ix,y=Px;p.length=a,_.length=a,y.length=a;for(let x=0;x!==a;x++){const R=o[x];y[x]=0,_[x]=R.computeB(h),p[x]=1/R.computeC()}if(a!==0){for(let T=0;T!==c;T++){const A=l[T],I=A.vlambda,E=A.wlambda;I.set(0,0,0),E.set(0,0,0)}for(n=0;n!==i;n++){g=0;for(let T=0;T!==a;T++){const A=o[T];d=_[T],u=p[T],m=y[T],v=A.computeGWlambda(),f=u*(d-v-A.eps*m),m+f<A.minForce?f=A.minForce-m:m+f>A.maxForce&&(f=A.maxForce-m),y[T]+=f,g+=f>0?f:-f,A.addToWlambda(f)}if(g*g<s)break}for(let T=0;T!==c;T++){const A=l[T],I=A.velocity,E=A.angularVelocity;A.vlambda.vmul(A.linearFactor,A.vlambda),I.vadd(A.vlambda,I),A.wlambda.vmul(A.angularFactor,A.wlambda),E.vadd(A.wlambda,E)}let x=o.length;const R=1/h;for(;x--;)o[x].multiplier=y[x]*R}return n}}const Px=[],Lx=[],Ix=[];class Dx{constructor(){this.objects=[],this.type=Object}release(){const t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){const e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}}class Nx extends Dx{constructor(){super(...arguments),this.type=M}constructObject(){return new M}}const le={sphereSphere:vt.types.SPHERE,spherePlane:vt.types.SPHERE|vt.types.PLANE,boxBox:vt.types.BOX|vt.types.BOX,sphereBox:vt.types.SPHERE|vt.types.BOX,planeBox:vt.types.PLANE|vt.types.BOX,convexConvex:vt.types.CONVEXPOLYHEDRON,sphereConvex:vt.types.SPHERE|vt.types.CONVEXPOLYHEDRON,planeConvex:vt.types.PLANE|vt.types.CONVEXPOLYHEDRON,boxConvex:vt.types.BOX|vt.types.CONVEXPOLYHEDRON,sphereHeightfield:vt.types.SPHERE|vt.types.HEIGHTFIELD,boxHeightfield:vt.types.BOX|vt.types.HEIGHTFIELD,convexHeightfield:vt.types.CONVEXPOLYHEDRON|vt.types.HEIGHTFIELD,sphereParticle:vt.types.PARTICLE|vt.types.SPHERE,planeParticle:vt.types.PLANE|vt.types.PARTICLE,boxParticle:vt.types.BOX|vt.types.PARTICLE,convexParticle:vt.types.PARTICLE|vt.types.CONVEXPOLYHEDRON,cylinderCylinder:vt.types.CYLINDER,sphereCylinder:vt.types.SPHERE|vt.types.CYLINDER,planeCylinder:vt.types.PLANE|vt.types.CYLINDER,boxCylinder:vt.types.BOX|vt.types.CYLINDER,convexCylinder:vt.types.CONVEXPOLYHEDRON|vt.types.CYLINDER,heightfieldCylinder:vt.types.HEIGHTFIELD|vt.types.CYLINDER,particleCylinder:vt.types.PARTICLE|vt.types.CYLINDER,sphereTrimesh:vt.types.SPHERE|vt.types.TRIMESH,planeTrimesh:vt.types.PLANE|vt.types.TRIMESH};class Ux{get[le.sphereSphere](){return this.sphereSphere}get[le.spherePlane](){return this.spherePlane}get[le.boxBox](){return this.boxBox}get[le.sphereBox](){return this.sphereBox}get[le.planeBox](){return this.planeBox}get[le.convexConvex](){return this.convexConvex}get[le.sphereConvex](){return this.sphereConvex}get[le.planeConvex](){return this.planeConvex}get[le.boxConvex](){return this.boxConvex}get[le.sphereHeightfield](){return this.sphereHeightfield}get[le.boxHeightfield](){return this.boxHeightfield}get[le.convexHeightfield](){return this.convexHeightfield}get[le.sphereParticle](){return this.sphereParticle}get[le.planeParticle](){return this.planeParticle}get[le.boxParticle](){return this.boxParticle}get[le.convexParticle](){return this.convexParticle}get[le.cylinderCylinder](){return this.convexConvex}get[le.sphereCylinder](){return this.sphereConvex}get[le.planeCylinder](){return this.planeConvex}get[le.boxCylinder](){return this.boxConvex}get[le.convexCylinder](){return this.convexConvex}get[le.heightfieldCylinder](){return this.heightfieldCylinder}get[le.particleCylinder](){return this.particleCylinder}get[le.sphereTrimesh](){return this.sphereTrimesh}get[le.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Nx,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new vx(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;const l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);const c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=s||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){const n=t.bi,i=t.bj,s=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial;let c=l.friction;const h=s.material||n.material,d=o.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(c=h.friction*d.friction),c>0){const u=c*(a.frictionGravity||a.gravity).length();let f=n.invMass+i.invMass;f>0&&(f=1/f);const g=this.frictionEquationPool,v=g.length?g.pop():new Eh(n,i,u*f),m=g.length?g.pop():new Eh(n,i,u*f);return v.bi=m.bi=n,v.bj=m.bj=i,v.minForce=m.minForce=-u*f,v.maxForce=m.maxForce=u*f,v.ri.copy(t.ri),v.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(v.t,m.t),v.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),v.enabled=m.enabled=t.enabled,e.push(v,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;const n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];pi.setZero(),$i.setZero(),Yi.setZero();const s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(pi.vadd(e.ni,pi),$i.vadd(e.ri,$i),Yi.vadd(e.rj,Yi)):(pi.vsub(e.ni,pi),$i.vadd(e.rj,$i),Yi.vadd(e.ri,Yi));const o=1/t;$i.scale(o,n.ri),Yi.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),pi.normalize(),pi.tangents(n.t,i.t)}getContacts(t,e,n,i,s,o,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;const l=Bx,c=Ox,h=Fx,d=kx;for(let u=0,f=t.length;u!==f;u++){const g=t[u],v=e[u];let m=null;g.material&&v.material&&(m=n.getContactMaterial(g.material,v.material)||null);const p=g.type&lt.KINEMATIC&&v.type&lt.STATIC||g.type&lt.STATIC&&v.type&lt.KINEMATIC||g.type&lt.KINEMATIC&&v.type&lt.KINEMATIC;for(let _=0;_<g.shapes.length;_++){g.quaternion.mult(g.shapeOrientations[_],l),g.quaternion.vmult(g.shapeOffsets[_],h),h.vadd(g.position,h);const y=g.shapes[_];for(let x=0;x<v.shapes.length;x++){v.quaternion.mult(v.shapeOrientations[x],c),v.quaternion.vmult(v.shapeOffsets[x],d),d.vadd(v.position,d);const R=v.shapes[x];if(!(y.collisionFilterMask&R.collisionFilterGroup&&R.collisionFilterMask&y.collisionFilterGroup)||h.distanceTo(d)>y.boundingSphereRadius+R.boundingSphereRadius)continue;let T=null;y.material&&R.material&&(T=n.getContactMaterial(y.material,R.material)||null),this.currentContactMaterial=T||m||n.defaultContactMaterial;const A=y.type|R.type,I=this[A];if(I){let E=!1;y.type<R.type?E=I.call(this,y,R,h,d,l,c,g,v,y,R,p):E=I.call(this,R,y,d,h,c,l,v,g,y,R,p),E&&p&&(n.shapeOverlapKeeper.set(y.id,R.id),n.bodyOverlapKeeper.set(g.id,v.id))}}}}}sphereSphere(t,e,n,i,s,o,a,l,c,h,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;const u=this.createContactEquation(a,l,t,e,c,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,s,o,a,l,c,h,d){const u=this.createContactEquation(a,l,t,e,c,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,Fr),u.ni.scale(u.ni.dot(Fr),Th),Fr.vsub(Th,u.rj),-Fr.dot(u.ni)<=t.radius){if(d)return!0;const f=u.ri,g=u.rj;f.vadd(n,f),f.vsub(a.position,f),g.vadd(i,g),g.vsub(l.position,g),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,d)}sphereBox(t,e,n,i,s,o,a,l,c,h,d){const u=this.v3pool,f=dy;n.vsub(i,kr),e.getSideNormals(f,o);const g=t.radius;let v=!1;const m=fy,p=py,_=my;let y=null,x=0,R=0,T=0,A=null;for(let D=0,$=f.length;D!==$&&v===!1;D++){const z=ly;z.copy(f[D]);const Z=z.length();z.normalize();const rt=kr.dot(z);if(rt<Z+g&&rt>0){const ut=cy,st=hy;ut.copy(f[(D+1)%3]),st.copy(f[(D+2)%3]);const Ht=ut.length(),j=st.length();ut.normalize(),st.normalize();const et=kr.dot(ut),yt=kr.dot(st);if(et<Ht&&et>-Ht&&yt<j&&yt>-j){const at=Math.abs(rt-Z-g);if((A===null||at<A)&&(A=at,R=et,T=yt,y=Z,m.copy(z),p.copy(ut),_.copy(st),x++,d))return!0}}}if(x){v=!0;const D=this.createContactEquation(a,l,t,e,c,h);m.scale(-g,D.ri),D.ni.copy(m),D.ni.negate(D.ni),m.scale(y,m),p.scale(R,p),m.vadd(p,m),_.scale(T,_),m.vadd(_,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),D.rj.vadd(i,D.rj),D.rj.vsub(l.position,D.rj),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}let I=u.get();const E=uy;for(let D=0;D!==2&&!v;D++)for(let $=0;$!==2&&!v;$++)for(let z=0;z!==2&&!v;z++)if(I.set(0,0,0),D?I.vadd(f[0],I):I.vsub(f[0],I),$?I.vadd(f[1],I):I.vsub(f[1],I),z?I.vadd(f[2],I):I.vsub(f[2],I),i.vadd(I,E),E.vsub(n,E),E.lengthSquared()<g*g){if(d)return!0;v=!0;const Z=this.createContactEquation(a,l,t,e,c,h);Z.ri.copy(E),Z.ri.normalize(),Z.ni.copy(Z.ri),Z.ri.scale(g,Z.ri),Z.rj.copy(I),Z.ri.vadd(n,Z.ri),Z.ri.vsub(a.position,Z.ri),Z.rj.vadd(i,Z.rj),Z.rj.vsub(l.position,Z.rj),this.result.push(Z),this.createFrictionEquationsFromContact(Z,this.frictionResult)}u.release(I),I=null;const b=u.get(),P=u.get(),V=u.get(),L=u.get(),U=u.get(),N=f.length;for(let D=0;D!==N&&!v;D++)for(let $=0;$!==N&&!v;$++)if(D%3!==$%3){f[$].cross(f[D],b),b.normalize(),f[D].vadd(f[$],P),V.copy(n),V.vsub(P,V),V.vsub(i,V);const z=V.dot(b);b.scale(z,L);let Z=0;for(;Z===D%3||Z===$%3;)Z++;U.copy(n),U.vsub(L,U),U.vsub(P,U),U.vsub(i,U);const rt=Math.abs(z),ut=U.length();if(rt<f[Z].length()&&ut<g){if(d)return!0;v=!0;const st=this.createContactEquation(a,l,t,e,c,h);P.vadd(L,st.rj),st.rj.copy(st.rj),U.negate(st.ni),st.ni.normalize(),st.ri.copy(st.rj),st.ri.vadd(i,st.ri),st.ri.vsub(n,st.ri),st.ri.normalize(),st.ri.scale(g,st.ri),st.ri.vadd(n,st.ri),st.ri.vsub(a.position,st.ri),st.rj.vadd(i,st.rj),st.rj.vsub(l.position,st.rj),this.result.push(st),this.createFrictionEquationsFromContact(st,this.frictionResult)}}u.release(b,P,V,L,U)}planeBox(t,e,n,i,s,o,a,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,d)}convexConvex(t,e,n,i,s,o,a,l,c,h,d,u,f){const g=Py;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,o,g,u,f)){const v=[],m=Ly;t.clipAgainstHull(n,s,e,i,o,g,-100,100,v);let p=0;for(let _=0;_!==v.length;_++){if(d)return!0;const y=this.createContactEquation(a,l,t,e,c,h),x=y.ri,R=y.rj;g.negate(y.ni),v[_].normal.negate(m),m.scale(v[_].depth,m),v[_].point.vadd(m,x),R.copy(v[_].point),x.vsub(n,x),R.vsub(i,R),x.vadd(n,x),x.vsub(a.position,x),R.vadd(i,R),R.vsub(l.position,R),this.result.push(y),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}}sphereConvex(t,e,n,i,s,o,a,l,c,h,d){const u=this.v3pool;n.vsub(i,gy);const f=e.faceNormals,g=e.faces,v=e.vertices,m=t.radius;let p=!1;for(let _=0;_!==v.length;_++){const y=v[_],x=yy;o.vmult(y,x),i.vadd(x,x);const R=xy;if(x.vsub(n,R),R.lengthSquared()<m*m){if(d)return!0;p=!0;const T=this.createContactEquation(a,l,t,e,c,h);T.ri.copy(R),T.ri.normalize(),T.ni.copy(T.ri),T.ri.scale(m,T.ri),x.vsub(i,T.rj),T.ri.vadd(n,T.ri),T.ri.vsub(a.position,T.ri),T.rj.vadd(i,T.rj),T.rj.vsub(l.position,T.rj),this.result.push(T),this.createFrictionEquationsFromContact(T,this.frictionResult);return}}for(let _=0,y=g.length;_!==y&&p===!1;_++){const x=f[_],R=g[_],T=My;o.vmult(x,T);const A=by;o.vmult(v[R[0]],A),A.vadd(i,A);const I=Sy;T.scale(-m,I),n.vadd(I,I);const E=wy;I.vsub(A,E);const b=E.dot(T),P=Ey;if(n.vsub(A,P),b<0&&P.dot(T)>0){const V=[];for(let L=0,U=R.length;L!==U;L++){const N=u.get();o.vmult(v[R[L]],N),i.vadd(N,N),V.push(N)}if(ay(V,T,n)){if(d)return!0;p=!0;const L=this.createContactEquation(a,l,t,e,c,h);T.scale(-m,L.ri),T.negate(L.ni);const U=u.get();T.scale(-b,U);const N=u.get();T.scale(-m,N),n.vsub(i,L.rj),L.rj.vadd(N,L.rj),L.rj.vadd(U,L.rj),L.rj.vadd(i,L.rj),L.rj.vsub(l.position,L.rj),L.ri.vadd(n,L.ri),L.ri.vsub(a.position,L.ri),u.release(U),u.release(N),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult);for(let D=0,$=V.length;D!==$;D++)u.release(V[D]);return}else for(let L=0;L!==R.length;L++){const U=u.get(),N=u.get();o.vmult(v[R[(L+1)%R.length]],U),o.vmult(v[R[(L+2)%R.length]],N),i.vadd(U,U),i.vadd(N,N);const D=vy;N.vsub(U,D);const $=_y;D.unit($);const z=u.get(),Z=u.get();n.vsub(U,Z);const rt=Z.dot($);$.scale(rt,z),z.vadd(U,z);const ut=u.get();if(z.vsub(n,ut),rt>0&&rt*rt<D.lengthSquared()&&ut.lengthSquared()<m*m){if(d)return!0;const st=this.createContactEquation(a,l,t,e,c,h);z.vsub(i,st.rj),z.vsub(n,st.ni),st.ni.normalize(),st.ni.scale(m,st.ri),st.rj.vadd(i,st.rj),st.rj.vsub(l.position,st.rj),st.ri.vadd(n,st.ri),st.ri.vsub(a.position,st.ri),this.result.push(st),this.createFrictionEquationsFromContact(st,this.frictionResult);for(let Ht=0,j=V.length;Ht!==j;Ht++)u.release(V[Ht]);u.release(U),u.release(N),u.release(z),u.release(ut),u.release(Z);return}u.release(U),u.release(N),u.release(z),u.release(ut),u.release(Z)}for(let L=0,U=V.length;L!==U;L++)u.release(V[L])}}}planeConvex(t,e,n,i,s,o,a,l,c,h,d){const u=Ty,f=Ay;f.set(0,0,1),s.vmult(f,f);let g=0;const v=Cy;for(let m=0;m!==e.vertices.length;m++)if(u.copy(e.vertices[m]),o.vmult(u,u),i.vadd(u,u),u.vsub(n,v),f.dot(v)<=0){if(d)return!0;const _=this.createContactEquation(a,l,t,e,c,h),y=Ry;f.scale(f.dot(v),y),u.vsub(y,y),y.vsub(n,_.ri),_.ni.copy(f),u.vsub(i,_.rj),_.ri.vadd(n,_.ri),_.ri.vsub(a.position,_.ri),_.rj.vadd(i,_.rj),_.rj.vsub(l.position,_.rj),this.result.push(_),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}boxConvex(t,e,n,i,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,d)}sphereHeightfield(t,e,n,i,s,o,a,l,c,h,d){const u=e.data,f=t.radius,g=e.elementSize,v=Vy,m=Gy;Zt.pointToLocalFrame(i,o,n,m);let p=Math.floor((m.x-f)/g)-1,_=Math.ceil((m.x+f)/g)+1,y=Math.floor((m.y-f)/g)-1,x=Math.ceil((m.y+f)/g)+1;if(_<0||x<0||p>u.length||y>u[0].length)return;p<0&&(p=0),_<0&&(_=0),y<0&&(y=0),x<0&&(x=0),p>=u.length&&(p=u.length-1),_>=u.length&&(_=u.length-1),x>=u[0].length&&(x=u[0].length-1),y>=u[0].length&&(y=u[0].length-1);const R=[];e.getRectMinMax(p,y,_,x,R);const T=R[0],A=R[1];if(m.z-f>A||m.z+f<T)return;const I=this.result;for(let E=p;E<_;E++)for(let b=y;b<x;b++){const P=I.length;let V=!1;if(e.getConvexTrianglePillar(E,b,!1),Zt.pointToWorldFrame(i,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(V=this.sphereConvex(t,e.pillarConvex,n,v,s,o,a,l,t,e,d)),d&&V||(e.getConvexTrianglePillar(E,b,!0),Zt.pointToWorldFrame(i,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(V=this.sphereConvex(t,e.pillarConvex,n,v,s,o,a,l,t,e,d)),d&&V))return!0;if(I.length-P>2)return}}boxHeightfield(t,e,n,i,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,d)}convexHeightfield(t,e,n,i,s,o,a,l,c,h,d){const u=e.data,f=e.elementSize,g=t.boundingSphereRadius,v=zy,m=Hy,p=Oy;Zt.pointToLocalFrame(i,o,n,p);let _=Math.floor((p.x-g)/f)-1,y=Math.ceil((p.x+g)/f)+1,x=Math.floor((p.y-g)/f)-1,R=Math.ceil((p.y+g)/f)+1;if(y<0||R<0||_>u.length||x>u[0].length)return;_<0&&(_=0),y<0&&(y=0),x<0&&(x=0),R<0&&(R=0),_>=u.length&&(_=u.length-1),y>=u.length&&(y=u.length-1),R>=u[0].length&&(R=u[0].length-1),x>=u[0].length&&(x=u[0].length-1);const T=[];e.getRectMinMax(_,x,y,R,T);const A=T[0],I=T[1];if(!(p.z-g>I||p.z+g<A))for(let E=_;E<y;E++)for(let b=x;b<R;b++){let P=!1;if(e.getConvexTrianglePillar(E,b,!1),Zt.pointToWorldFrame(i,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(P=this.convexConvex(t,e.pillarConvex,n,v,s,o,a,l,null,null,d,m,null)),d&&P||(e.getConvexTrianglePillar(E,b,!0),Zt.pointToWorldFrame(i,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(P=this.convexConvex(t,e.pillarConvex,n,v,s,o,a,l,null,null,d,m,null)),d&&P))return!0}}sphereParticle(t,e,n,i,s,o,a,l,c,h,d){const u=Uy;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;const g=this.createContactEquation(l,a,e,t,c,h);u.normalize(),g.rj.copy(u),g.rj.scale(t.radius,g.rj),g.ni.copy(u),g.ni.negate(g.ni),g.ri.set(0,0,0),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}planeParticle(t,e,n,i,s,o,a,l,c,h,d){const u=Iy;u.set(0,0,1),a.quaternion.vmult(u,u);const f=Dy;if(i.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;const v=this.createContactEquation(l,a,e,t,c,h);v.ni.copy(u),v.ni.negate(v.ni),v.ri.set(0,0,0);const m=Ny;u.scale(u.dot(i),m),i.vsub(m,m),v.rj.copy(m),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(t,e,n,i,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,d)}convexParticle(t,e,n,i,s,o,a,l,c,h,d){let u=-1;const f=ky,g=By;let v=null;const m=Fy;if(m.copy(i),m.vsub(n,m),s.conjugate(Ah),Ah.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let p=0,_=t.faces.length;p!==_;p++){const y=[t.worldVertices[t.faces[p][0]]],x=t.worldFaceNormals[p];i.vsub(y[0],Ch);const R=-x.dot(Ch);if(v===null||Math.abs(R)<Math.abs(v)){if(d)return!0;v=R,u=p,f.copy(x)}}if(u!==-1){const p=this.createContactEquation(l,a,e,t,c,h);f.scale(v,g),g.vadd(i,g),g.vsub(n,g),p.rj.copy(g),f.negate(p.ni),p.ri.set(0,0,0);const _=p.ri,y=p.rj;_.vadd(i,_),_.vsub(l.position,_),y.vadd(n,y),y.vsub(a.position,y),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,o,a,l,c,h,d){return this.convexHeightfield(e,t,i,n,o,s,l,a,c,h,d)}particleCylinder(t,e,n,i,s,o,a,l,c,h,d){return this.convexParticle(e,t,i,n,o,s,l,a,c,h,d)}sphereTrimesh(t,e,n,i,s,o,a,l,c,h,d){const u=$x,f=Yx,g=jx,v=Kx,m=Zx,p=Jx,_=ny,y=Xx,x=Wx,R=iy;Zt.pointToLocalFrame(i,o,n,m);const T=t.radius;_.lowerBound.set(m.x-T,m.y-T,m.z-T),_.upperBound.set(m.x+T,m.y+T,m.z+T),e.getTrianglesInAABB(_,R);const A=qx,I=t.radius*t.radius;for(let L=0;L<R.length;L++)for(let U=0;U<3;U++)if(e.getVertex(e.indices[R[L]*3+U],A),A.vsub(m,x),x.lengthSquared()<=I){if(y.copy(A),Zt.pointToWorldFrame(i,o,y,A),A.vsub(n,x),d)return!0;let N=this.createContactEquation(a,l,t,e,c,h);N.ni.copy(x),N.ni.normalize(),N.ri.copy(N.ni),N.ri.scale(t.radius,N.ri),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),N.rj.copy(A),N.rj.vsub(l.position,N.rj),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}for(let L=0;L<R.length;L++)for(let U=0;U<3;U++){e.getVertex(e.indices[R[L]*3+U],u),e.getVertex(e.indices[R[L]*3+(U+1)%3],f),f.vsub(u,g),m.vsub(f,p);const N=p.dot(g);m.vsub(u,p);let D=p.dot(g);if(D>0&&N<0&&(m.vsub(u,p),v.copy(g),v.normalize(),D=p.dot(v),v.scale(D,p),p.vadd(u,p),p.distanceTo(m)<t.radius)){if(d)return!0;const z=this.createContactEquation(a,l,t,e,c,h);p.vsub(m,z.ni),z.ni.normalize(),z.ni.scale(t.radius,z.ri),z.ri.vadd(n,z.ri),z.ri.vsub(a.position,z.ri),Zt.pointToWorldFrame(i,o,p,p),p.vsub(l.position,z.rj),Zt.vectorToWorldFrame(o,z.ni,z.ni),Zt.vectorToWorldFrame(o,z.ri,z.ri),this.result.push(z),this.createFrictionEquationsFromContact(z,this.frictionResult)}}const E=Qx,b=ty,P=ey,V=Vx;for(let L=0,U=R.length;L!==U;L++){e.getTriangleVertices(R[L],E,b,P),e.getNormal(R[L],V),m.vsub(E,p);let N=p.dot(V);if(V.scale(N,p),m.vsub(p,p),N=p.distanceTo(m),me.pointInTriangle(p,E,b,P)&&N<t.radius){if(d)return!0;let D=this.createContactEquation(a,l,t,e,c,h);p.vsub(m,D.ni),D.ni.normalize(),D.ni.scale(t.radius,D.ri),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),Zt.pointToWorldFrame(i,o,p,p),p.vsub(l.position,D.rj),Zt.vectorToWorldFrame(o,D.ni,D.ni),Zt.vectorToWorldFrame(o,D.ri,D.ri),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}}R.length=0}planeTrimesh(t,e,n,i,s,o,a,l,c,h,d){const u=new M,f=zx;f.set(0,0,1),s.vmult(f,f);for(let g=0;g<e.vertices.length/3;g++){e.getVertex(g,u);const v=new M;v.copy(u),Zt.pointToWorldFrame(i,o,v,u);const m=Hx;if(u.vsub(n,m),f.dot(m)<=0){if(d)return!0;const _=this.createContactEquation(a,l,t,e,c,h);_.ni.copy(f);const y=Gx;f.scale(m.dot(f),y),u.vsub(y,y),_.ri.copy(y),_.ri.vsub(a.position,_.ri),_.rj.copy(u),_.rj.vsub(l.position,_.rj),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}}}const pi=new M,$i=new M,Yi=new M,Fx=new M,kx=new M,Bx=new ge,Ox=new ge,zx=new M,Hx=new M,Gx=new M,Vx=new M,Wx=new M;new M;const qx=new M,Xx=new M,$x=new M,Yx=new M,jx=new M,Kx=new M,Zx=new M,Jx=new M,Qx=new M,ty=new M,ey=new M,ny=new We,iy=[],Fr=new M,Th=new M,sy=new M,ry=new M,oy=new M;function ay(r,t,e){let n=null;const i=r.length;for(let s=0;s!==i;s++){const o=r[s],a=sy;r[(s+1)%i].vsub(o,a);const l=ry;a.cross(t,l);const c=oy;e.vsub(o,c);const h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}const kr=new M,ly=new M,cy=new M,hy=new M,dy=[new M,new M,new M,new M,new M,new M],uy=new M,fy=new M,py=new M,my=new M,gy=new M,vy=new M,_y=new M,xy=new M,yy=new M,My=new M,by=new M,Sy=new M,wy=new M,Ey=new M;new M;new M;const Ty=new M,Ay=new M,Cy=new M,Ry=new M,Py=new M,Ly=new M,Iy=new M,Dy=new M,Ny=new M,Uy=new M,Ah=new ge,Fy=new M;new M;const ky=new M,Ch=new M,By=new M,Oy=new M,zy=new M,Hy=[0],Gy=new M,Vy=new M;class Rh{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){const n=e;e=t,t=n}return t<<16|e}set(t,e){const n=this.getKey(t,e),i=this.current;let s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let o=i.length-1;o>=s;o--)i[o+1]=i[o];i[s]=n}}tick(){const t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){const n=this.current,i=this.previous,s=n.length,o=i.length;let a=0;for(let l=0;l<s;l++){let c=!1;const h=n[l];for(;h>i[a];)a++;c=h===i[a],c||Ph(t,h)}a=0;for(let l=0;l<o;l++){let c=!1;const h=i[l];for(;h>n[a];)a++;c=n[a]===h,c||Ph(e,h)}}}function Ph(r,t){r.push((t&4294901760)>>16,t&65535)}const ra=(r,t)=>r<t?`${r}-${t}`:`${t}-${r}`;class Wy{constructor(){this.data={keys:[]}}get(t,e){const n=ra(t,e);return this.data[n]}set(t,e,n){const i=ra(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){const n=ra(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){const t=this.data,e=t.keys;for(;e.length>0;){const n=e.pop();delete t[n]}}}class su extends Yd{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new M,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new M,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new J_,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Rx,this.constraints=[],this.narrowphase=new Ux(this),this.collisionMatrix=new mh,this.collisionMatrixPrevious=new mh,this.bodyOverlapKeeper=new Rh,this.shapeOverlapKeeper=new Rh,this.contactmaterials=[],this.contactMaterialTable=new Wy,this.defaultMaterial=new mo("default"),this.defaultContactMaterial=new po(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){const t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){const e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof so?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=me.ALL,n.from=t,n.to=e,n.callback=i,oa.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=me.ANY,n.from=t,n.to=e,n.result=i,oa.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=me.CLOSEST,n.from=t,n.to=e,n.result=i,oa.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof lt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;const e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){const e=this.bodies;for(let n=0;n<e.length;n++){const i=e[n].shapes;for(let s=0;s<i.length;s++){const o=i[s];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){const e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);const n=ve.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{const i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;const i=ve.now();let s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(ve.now()-i>t*1e3)););this.accumulator=this.accumulator%t;const o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){const l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;const e=this.contacts,n=jy,i=Ky,s=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,d=lt.DYNAMIC;let u=-1/0;const f=this.constraints,g=Yy;l.length();const v=l.x,m=l.y,p=l.z;let _=0;for(c&&(u=ve.now()),_=0;_!==s;_++){const L=o[_];if(L.type===d){const U=L.force,N=L.mass;U.x+=N*v,U.y+=N*m,U.z+=N*p}}for(let L=0,U=this.subsystems.length;L!==U;L++)this.subsystems[L].update();c&&(u=ve.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=ve.now()-u);let y=f.length;for(_=0;_!==y;_++){const L=f[_];if(!L.collideConnected)for(let U=n.length-1;U>=0;U-=1)(L.bodyA===n[U]&&L.bodyB===i[U]||L.bodyB===n[U]&&L.bodyA===i[U])&&(n.splice(U,1),i.splice(U,1))}this.collisionMatrixTick(),c&&(u=ve.now());const x=$y,R=e.length;for(_=0;_!==R;_++)x.push(e[_]);e.length=0;const T=this.frictionEquations.length;for(_=0;_!==T;_++)g.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,x,this.frictionEquations,g),c&&(h.narrowphase=ve.now()-u),c&&(u=ve.now()),_=0;_<this.frictionEquations.length;_++)a.addEquation(this.frictionEquations[_]);const A=e.length;for(let L=0;L!==A;L++){const U=e[L],N=U.bi,D=U.bj,$=U.si,z=U.sj;let Z;if(N.material&&D.material?Z=this.getContactMaterial(N.material,D.material)||this.defaultContactMaterial:Z=this.defaultContactMaterial,Z.friction,N.material&&D.material&&(N.material.friction>=0&&D.material.friction>=0&&N.material.friction*D.material.friction,N.material.restitution>=0&&D.material.restitution>=0&&(U.restitution=N.material.restitution*D.material.restitution)),a.addEquation(U),N.allowSleep&&N.type===lt.DYNAMIC&&N.sleepState===lt.SLEEPING&&D.sleepState===lt.AWAKE&&D.type!==lt.STATIC){const rt=D.velocity.lengthSquared()+D.angularVelocity.lengthSquared(),ut=D.sleepSpeedLimit**2;rt>=ut*2&&(N.wakeUpAfterNarrowphase=!0)}if(D.allowSleep&&D.type===lt.DYNAMIC&&D.sleepState===lt.SLEEPING&&N.sleepState===lt.AWAKE&&N.type!==lt.STATIC){const rt=N.velocity.lengthSquared()+N.angularVelocity.lengthSquared(),ut=N.sleepSpeedLimit**2;rt>=ut*2&&(D.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(N,D,!0),this.collisionMatrixPrevious.get(N,D)||(Ls.body=D,Ls.contact=U,N.dispatchEvent(Ls),Ls.body=N,D.dispatchEvent(Ls)),this.bodyOverlapKeeper.set(N.id,D.id),this.shapeOverlapKeeper.set($.id,z.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=ve.now()-u,u=ve.now()),_=0;_!==s;_++){const L=o[_];L.wakeUpAfterNarrowphase&&(L.wakeUp(),L.wakeUpAfterNarrowphase=!1)}for(y=f.length,_=0;_!==y;_++){const L=f[_];L.update();for(let U=0,N=L.equations.length;U!==N;U++){const D=L.equations[U];a.addEquation(D)}}a.solve(t,this),c&&(h.solve=ve.now()-u),a.removeAllEquations();const I=Math.pow;for(_=0;_!==s;_++){const L=o[_];if(L.type&d){const U=I(1-L.linearDamping,t),N=L.velocity;N.scale(U,N);const D=L.angularVelocity;if(D){const $=I(1-L.angularDamping,t);D.scale($,D)}}}this.dispatchEvent(Xy),c&&(u=ve.now());const b=this.stepnumber%(this.quatNormalizeSkip+1)===0,P=this.quatNormalizeFast;for(_=0;_!==s;_++)o[_].integrate(t,b,P);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=ve.now()-u),this.stepnumber+=1,this.dispatchEvent(qy);let V=!0;if(this.allowSleep)for(V=!1,_=0;_!==s;_++){const L=o[_];L.sleepTick(this.time),L.sleepState!==lt.SLEEPING&&(V=!0)}this.hasActiveBodies=V}emitContactEvents(){const t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Ln,In),t){for(let s=0,o=Ln.length;s<o;s+=2)Is.bodyA=this.getBodyById(Ln[s]),Is.bodyB=this.getBodyById(Ln[s+1]),this.dispatchEvent(Is);Is.bodyA=Is.bodyB=null}if(e){for(let s=0,o=In.length;s<o;s+=2)Ds.bodyA=this.getBodyById(In[s]),Ds.bodyB=this.getBodyById(In[s+1]),this.dispatchEvent(Ds);Ds.bodyA=Ds.bodyB=null}Ln.length=In.length=0;const n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(Ln,In),n){for(let s=0,o=Ln.length;s<o;s+=2){const a=this.getShapeById(Ln[s]),l=this.getShapeById(Ln[s+1]);Dn.shapeA=a,Dn.shapeB=l,a&&(Dn.bodyA=a.body),l&&(Dn.bodyB=l.body),this.dispatchEvent(Dn)}Dn.bodyA=Dn.bodyB=Dn.shapeA=Dn.shapeB=null}if(i){for(let s=0,o=In.length;s<o;s+=2){const a=this.getShapeById(In[s]),l=this.getShapeById(In[s+1]);Nn.shapeA=a,Nn.shapeB=l,a&&(Nn.bodyA=a.body),l&&(Nn.bodyB=l.body),this.dispatchEvent(Nn)}Nn.bodyA=Nn.bodyB=Nn.shapeA=Nn.shapeB=null}}clearForces(){const t=this.bodies,e=t.length;for(let n=0;n!==e;n++){const i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}}new We;const oa=new me,ve=globalThis.performance||{};if(!ve.now){let r=Date.now();ve.timing&&ve.timing.navigationStart&&(r=ve.timing.navigationStart),ve.now=()=>Date.now()-r}new M;const qy={type:"postStep"},Xy={type:"preStep"},Ls={type:lt.COLLIDE_EVENT_NAME,body:null,contact:null},$y=[],Yy=[],jy=[],Ky=[],Ln=[],In=[],Is={type:"beginContact",bodyA:null,bodyB:null},Ds={type:"endContact",bodyA:null,bodyB:null},Dn={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Nn={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Zy=new H(0,1,0),Lh=new yn().setFromAxisAngle(new H(1,0,0),Math.PI),Ih=new H,Dh=new H,Jy=.09,Qy=4,tM=.22,Br=new Ze,Nh=new yn;function aa(r,t){const e=Math.cos(r.yaw),n=Math.sin(r.yaw),i=Math.cos(t.yaw),s=Math.sin(t.yaw),o=r.x-t.x,a=r.z-t.z;let l=1/0,c=1,h=0;for(const[u,f]of[[e,n],[-n,e],[i,s],[-s,i]]){const g=r.hw*Math.abs(u*e+f*n)+r.hd*Math.abs(-u*n+f*e),v=t.hw*Math.abs(u*i+f*s)+t.hd*Math.abs(-u*s+f*i),m=g+v-Math.abs(o*u+a*f);if(m<=0)return null;m<l&&(l=m,c=u,h=f)}const d=o*c+a*h<0?-1:1;return[d*c*l,d*h*l]}function eM(r,t,e,n){const i=t-r.x,s=e-r.z,o=i*Math.cos(r.yaw)+s*Math.sin(r.yaw),a=-i*Math.sin(r.yaw)+s*Math.cos(r.yaw);return Math.abs(o)<r.hw-n&&Math.abs(a)<r.hd-n}function nM(r,t,e){const n=Math.cos(t.yaw),i=Math.sin(t.yaw),s=r.x-t.x,o=r.z-t.z,a=s*n+o*i,l=-s*i+o*n,c=Math.max(-(t.hw-e),Math.min(t.hw-e,a)),h=Math.max(-(t.hd-e),Math.min(t.hd-e,l));r.x+=(c-a)*n-(h-l)*i,r.z+=(c-a)*i+(h-l)*n}function go(r,t,e,n,i,s){const o=Math.min(n,r/2,t/2,e/2),a={x:r/2,y:t/2,z:e/2},l={x:r/2-o,y:t/2-o,z:e/2-o},c={};for(const x of["x","y","z"]){const R=2*a[x],T=Math.max(l[x],1e-6),A=Math.PI*o/2,I=Math.max(R-2*o,1e-6),E=.5*A/(A+I),b=[T];for(let L=1;L<=i;L++)b.push(T+o*Math.tan(L/i*Math.PI/4));const P=[...b.map(L=>-L).reverse(),...b],V=L=>{const U=Math.abs(L);if(U<=T+1e-9)return E+(L+T)/(2*T)*(1-2*E);const N=Math.atan((U-T)/o)/(Math.PI/4);return L>0?1-E+E*N:E*(1-N)};c[x]={coords:P,uvOf:V}}const h=[{u:"z",v:"y",w:"x",wdir:1,udir:-1,vdir:-1,rect:s.side},{u:"z",v:"y",w:"x",wdir:-1,udir:1,vdir:-1,rect:s.side},{u:"x",v:"z",w:"y",wdir:1,udir:1,vdir:1,rect:s.top},{u:"x",v:"z",w:"y",wdir:-1,udir:1,vdir:-1,rect:s.bottom},{u:"x",v:"y",w:"z",wdir:1,udir:1,vdir:-1,rect:s.side},{u:"x",v:"y",w:"z",wdir:-1,udir:-1,vdir:-1,rect:s.side}],d=[],u=[],f=[],g=[],v=new H,m=new H,p=new H,_=(x,R,T)=>Math.max(R,Math.min(T,x));for(const x of h){const R=c[x.u].coords,T=c[x.v].coords,A=d.length/3;for(let U=0;U<T.length;U++)for(let N=0;N<R.length;N++){v.set(0,0,0),v[x.u]=R[N],v[x.v]=T[U],v[x.w]=a[x.w]*x.wdir,m.set(_(v.x,-l.x,l.x),_(v.y,-l.y,l.y),_(v.z,-l.z,l.z)),p.copy(v).sub(m),p.lengthSq()<1e-12?(p.set(0,0,0),p[x.w]=x.wdir):p.normalize(),v.copy(m).addScaledVector(p,o),d.push(v.x,v.y,v.z),u.push(p.x,p.y,p.z);const D=c[x.u].uvOf(R[N]*x.udir),$=1-c[x.v].uvOf(T[U]*x.vdir);f.push(x.rect.u0+D*(x.rect.u1-x.rect.u0),x.rect.v0+$*(x.rect.v1-x.rect.v0))}const I=R.length,E=new H().fromArray(d,A*3),b=new H().fromArray(d,(A+I)*3),P=new H().fromArray(d,(A+1)*3),V=new H().fromArray(u,A*3),L=b.sub(E).cross(P.sub(E)).dot(V)<0;for(let U=0;U<T.length-1;U++)for(let N=0;N<I-1;N++){const D=A+N+I*U,$=D+I,z=D+1,Z=$+1;L?g.push(D,z,$,$,z,Z):g.push(D,$,z,$,Z,z)}}const y=new Mn;return y.setAttribute("position",new Ve(d,3)),y.setAttribute("normal",new Ve(u,3)),y.setAttribute("uv",new Ve(f,2)),y.setIndex(g),y}class iM{constructor(t){this.view=t,this.scene=t.scene,this.tiles=[],this.atlas=null,this.material=null,this.geoms=new Map,this.hovered=null,this.anims=[],this.vanishing=[],this.queue=[],this.spawnTimer=0,this.spawnInterval=.22,this.paused=!1,this.settled=!0,this.awakeTime=0,this.onSettled=null,this.nextId=1;const e=new su({gravity:new M(0,-12,0)});e.broadphase=new Mi(e),e.allowSleep=!0,e.solver.iterations=10,e.defaultContactMaterial.friction=.6,e.defaultContactMaterial.restitution=.02;const n=new lt({mass:0,shape:new iu});n.quaternion.setFromEuler(-Math.PI/2,0,0),e.addBody(n),this.world=e,this.walls=[],this.shape=new Ei(new M(ct.W/2,ct.H/2,ct.D/2))}setAtlas(t){var e;this.material&&this.material!==t.material&&((e=this.material.map)==null||e.dispose(),this.material.dispose());for(const n of this.geoms.values())n.dispose();this.geoms.clear(),this.atlas=t,this.material=t.material}geometryFor(t){let e=this.geoms.get(t.id);if(!e){const n=this.atlas.cells;e=go(ct.W,ct.H,ct.D,Jy,Qy,{top:n.get(t.id),bottom:n.get("__back"),side:n.get("__side")}),this.geoms.set(t.id,e)}return e}setRegion(t){for(const c of this.walls)this.world.removeBody(c);this.walls=[];const e=.5,n=20,i=t.x1-t.x0,s=t.z1-t.z0,o=(t.x0+t.x1)/2,a=(t.z0+t.z1)/2,l=(c,h,d,u)=>{const f=new lt({mass:0,shape:new Ei(new M(d,n,u)),position:new M(c,n,h)});this.world.addBody(f),this.walls.push(f)};l(t.x0-e/2,a,e/2,s/2+2),l(t.x1+e/2,a,e/2,s/2+2),l(o,t.z1+e/2,i/2+2,e/2),l(o,t.z0-e/2,i/2+2,e/2)}clear(){for(const t of this.tiles)this.world.removeBody(t.body),this.scene.remove(t.mesh);for(const t of this.vanishing)this.scene.remove(t.mesh);this.vanishing=[],this.tiles=[],this.queue=[],this.hovered=null,this.anims=[],this.settled=!0}addTile(t,e,n,i,s,o=Ge(-.3,.3),a=.04){const l=new yn().setFromEuler(new Ze(Ge(-a,a),o,Ge(-a,a),"YXZ"));s&&l.multiply(Lh);const c=new be(this.geometryFor(t),this.material);c.castShadow=!0,c.receiveShadow=!0,c.position.set(e,n,i),c.quaternion.copy(l);const h=new lt({mass:1,shape:this.shape,position:new M(e,n,i),allowSleep:!0,sleepSpeedLimit:.3,sleepTimeLimit:.6});h.quaternion.set(l.x,l.y,l.z,l.w),h.angularDamping=.3,h.linearDamping=.02;const d={id:this.nextId++,pattern:t,mesh:c,body:h,hoverT:0,energy:1,calmT:0};return c.userData.tile=d,this.scene.add(c),this.world.addBody(h),this.tiles.push(d),d}spawnBatches(t,e,n={}){const i=[];for(const h of this.tiles){const d=h.body;Br.setFromQuaternion(Nh.set(d.quaternion.x,d.quaternion.y,d.quaternion.z,d.quaternion.w),"YXZ"),i.push({x:d.position.x,z:d.position.z,yaw:Br.y,hw:ct.W/2,hd:ct.D/2,top:d.position.y+ct.H/2,fixed:!0})}const s=[],o=[];for(const h of t){const d=this.findGroundSpot(e,i);if(!d){o.push(h);continue}i.push(d),s.push({item:h,s:d})}for(const h of o){const d=this.findSpot(e,i);i.push(d),s.push({item:h,s:d})}const a=(n.baseY??0)+ct.H/2,l=s.map(({item:h,s:d})=>({pattern:h.pattern,faceDown:h.faceDown,x:d.x,z:d.z,yaw:d.yaw,y:Math.max(d.top-ct.H/2+(d.top===ct.H?Ge(.35,.55):Ge(.15,.3)),a),tilt:0})),c=n.batches?Math.ceil(l.length/n.batches):n.perBatch??24;this.queue=[];for(let h=0;h<l.length;h+=c)this.queue.push(l.slice(h,h+c));this.spawnTimer=0,this.spawnInterval=n.interval??.1,this.settled=!1,this.awakeTime=0}sampleSpot(t){const e=Ge(-.35,.35),n={x:0,z:0,yaw:e,hw:ct.W/2,hd:ct.D/2,top:ct.H},i=Math.abs(Math.cos(e))*n.hw+Math.abs(Math.sin(e))*n.hd,s=Math.abs(Math.sin(e))*n.hw+Math.abs(Math.cos(e))*n.hd;return n.x=Ge(t.x0+i+.06,t.x1-i-.06),n.z=Ge(t.z0+s+.06,t.z1-s-.06),n}clampSpot(t,e){const n=Math.abs(Math.cos(t.yaw))*t.hw+Math.abs(Math.sin(t.yaw))*t.hd,i=Math.abs(Math.sin(t.yaw))*t.hw+Math.abs(Math.cos(t.yaw))*t.hd;t.x=Math.min(Math.max(t.x,e.x0+n+.06),e.x1-n-.06),t.z=Math.min(Math.max(t.z,e.z0+i+.06),e.z1-i-.06)}findGroundSpot(t,e){for(let n=0;n<16;n++){const i=this.sampleSpot(t);for(let s=0;s<8;s++){const o=this.firstHit(i,e);if(!o)return i;const a=Math.hypot(o.m[0],o.m[1])||1;i.x+=o.m[0]+o.m[0]*.04/a,i.z+=o.m[1]+o.m[1]*.04/a,this.clampSpot(i,t)}}return null}firstHit(t,e){for(const n of e){const i=aa(t,n);if(i)return{t:n,m:i}}return null}findSpot(t,e){const n=(o,a)=>{let l=0,c=!1,h=null;for(const d of e)aa(o,d)&&(d.top<l||(d.top>l&&(l=d.top,c=!1,h=d),eM(d,o.x,o.z,a)&&(c=!0)));return{top:l,supported:c,blocker:h}};let i=null,s=null;for(const[o,a]of[[20,tM],[40,.08]]){for(let l=0;l<o;l++){const c=this.sampleSpot(t);for(let h=0;h<6;h++){const d=n(c,a);if(c.top=d.top+ct.H,(!s||d.top<s.top)&&(s={...c}),d.supported){(!i||d.top<i.top)&&(i=c);break}nM(c,d.blocker,a),this.clampSpot(c,t)}if(i&&i.top===ct.H)break}if(i)break}return i??s}spawnBatch(t){const e={x:0,z:0,yaw:0,hw:ct.W/2,hd:ct.D/2},n={x:0,z:0,yaw:0,hw:ct.W/2,hd:ct.D/2};for(const i of t){e.x=i.x,e.z=i.z,e.yaw=i.yaw;let s=i.y;for(const o of this.tiles){const a=o.body;n.x=a.position.x,n.z=a.position.z,Br.setFromQuaternion(Nh.set(a.quaternion.x,a.quaternion.y,a.quaternion.z,a.quaternion.w),"YXZ"),n.yaw=Br.y,aa(e,n)&&(s=Math.max(s,a.position.y+ct.H+.1))}this.addTile(i.pattern,i.x,s,i.z,i.faceDown,i.yaw,i.tilt)}this.settled=!1,this.awakeTime=0}vanishAll(){for(const t of this.tiles)this.world.removeBody(t.body),this.vanishing.push({mesh:t.mesh,t:0,dur:.32,vy:Ge(10,16)});this.tiles=[],this.queue=[],this.hovered=null,this.anims=[]}removeTile(t){const e=this.tiles.indexOf(t);e<0||(this.tiles.splice(e,1),this.world.removeBody(t.body),this.scene.remove(t.mesh),this.hovered===t&&(this.hovered=null),this.wakeAround(t.body.position,2.2))}wakeAround(t,e){const n=e*e;let i=!1;for(const s of this.tiles){const o=s.body;if(o.sleepState===lt.SLEEPING){const a=o.position.x-t.x,l=o.position.z-t.z;a*a+l*l<n&&(o.wakeUp(),i=!0)}}i&&this.settled&&(this.settled=!1,this.awakeTime=0)}isFaceDown(t){return Ih.copy(Zy).applyQuaternion(t.mesh.quaternion),Dh.copy(this.view.camera.position).sub(t.mesh.position).normalize(),Ih.dot(Dh)<.15}hasFaceDown(){return this.tiles.some(t=>this.isFaceDown(t))}flipTiles(t,e){t.forEach((n,i)=>{const s=n.mesh.quaternion.clone().multiply(Lh);this.anims.push({tile:n,start:e+i*35,dur:420,to:s,swapped:!1})})}pick(t,e){const n=this.view.pick(t,e,this.tiles.map(i=>i.mesh));return n?n.userData.tile:null}setHovered(t){this.hovered=t}update(t,e){this.paused||(this.queue.length&&(this.spawnTimer-=t,this.spawnTimer<=0&&(this.spawnBatch(this.queue.shift()),this.spawnTimer=this.spawnInterval)),this.world.step(1/120,t,4),this.settleCheck(t)),this.syncMeshes(t),this.updateVanishing(t),this.updateAnims(e)}syncMeshes(t){const e=Math.min(1,t*14);for(const n of this.tiles){const i=n===this.hovered?1:0;n.hoverT+=(i-n.hoverT)*e,n.mesh.position.copy(n.body.position),n.mesh.quaternion.copy(n.body.quaternion),n.hoverT>.002&&(n.mesh.position.y+=.12*n.hoverT)}}updateVanishing(t){for(let e=this.vanishing.length-1;e>=0;e--){const n=this.vanishing[e];n.t+=t;const i=Math.min(1,n.t/n.dur);n.mesh.position.y+=n.vy*t,n.mesh.scale.setScalar(Math.max(.01,1-i)),i>=1&&(this.scene.remove(n.mesh),this.vanishing.splice(e,1))}}updateAnims(t){for(let e=this.anims.length-1;e>=0;e--){const n=this.anims[e];if(t<n.start)continue;const i=Math.min(1,(t-n.start)/n.dur);n.tile.mesh.scale.y=Math.max(.04,Math.abs(Math.cos(Math.PI*i))),i>=.5&&!n.swapped&&(n.swapped=!0,n.tile.body.quaternion.set(n.to.x,n.to.y,n.to.z,n.to.w),n.tile.mesh.quaternion.copy(n.to)),i>=1&&(n.tile.mesh.scale.y=1,this.anims.splice(e,1))}}settleCheck(t){var i;if(this.queue.length){this.settled=!1;return}const e=1-Math.exp(-t*10);let n=0;for(const s of this.tiles){const o=s.body;if(o.sleepState===lt.SLEEPING){s.wasSleeping=!0;continue}n++,s.wasSleeping&&(s.wasSleeping=!1,s.energy=1,s.calmT=0);const a=o.velocity.lengthSquared()+o.angularVelocity.lengthSquared()*.25;s.energy=s.energy*(1-e)+a*e,s.calmT=s.energy<.02?s.calmT+t:0,s.calmT>.3&&(o.velocity.set(0,0,0),o.angularVelocity.set(0,0,0),o.sleep(),s.wasSleeping=!0,n--)}if(n===0){this.settled||(this.settled=!0,(i=this.onSettled)==null||i.call(this));return}this.settled=!1,this.awakeTime+=t,this.awakeTime>5?this.forceSleep(()=>!0):this.awakeTime>3&&this.forceSleep(s=>s.velocity.lengthSquared()+s.angularVelocity.lengthSquared()*.25<.1)}forceSleep(t){for(const e of this.tiles){const n=e.body;n.sleepState===lt.SLEEPING||!t(n)||(n.velocity.set(0,0,0),n.angularVelocity.set(0,0,0),n.sleep())}}}const sM=.09,rM=4,oM=.004,Or=1e-4,aM=.3,lM=.12;class cM{constructor(t){this.view=t,this.scene=t.scene,this.tiles=[],this.atlas=null,this.material=null,this.geoms=new Map,this.hovered=null,this.selected=null,this.removing=[],this.paused=!1,this.cfg=null,this.center={x:0,z:0},this.nextId=1}setAtlas(t){var e;this.material&&this.material!==t.material&&((e=this.material.map)==null||e.dispose(),this.material.dispose());for(const n of this.geoms.values())n.dispose();this.geoms.clear(),this.atlas=t,this.material=t.material}geometryFor(t){let e=this.geoms.get(t.id);if(!e){const n=this.atlas.cells;e=go(ct.W,ct.H,ct.D,sM,rM,{top:n.get(t.id),bottom:n.get("__back"),side:n.get("__side")}),this.geoms.set(t.id,e)}return e}clear(){for(const t of this.tiles)this.scene.remove(t.mesh);for(const t of this.removing)this.scene.remove(t.tile.mesh);this.tiles=[],this.removing=[],this.hovered=null,this.selected=null}build(t,e,n){this.clear(),this.cfg=t,this.center={x:(n.x0+n.x1)/2,z:(n.z0+n.z1)/2};const i=[];for(const a of Fd(t))for(let l=0;l<a.rows;l++)for(let c=0;c<a.cols;c++)i.push({layer:a.layer,col:c,row:l,cols:a.cols,rows:a.rows});const s=this.solveOrder(i),o=e&&e.length?e:[];for(let a=0;a<s.length;a+=2){const l=o[a/2%o.length];i[s[a].idx].pattern=l,i[s[a+1].idx].pattern=l}i.forEach(a=>{const l=a.pattern,c=this.spotFor(a),h=new be(this.geometryFor(l),this.material);h.castShadow=!0,h.receiveShadow=!0,h.position.set(c.x,c.y,c.z);const d={id:this.nextId++,pattern:l,mesh:h,layer:a.layer,col:a.col,row:a.row,cols:a.cols,rows:a.rows,baseY:c.y,x:c.x,z:c.z};h.userData.tile=d,this.scene.add(h),this.tiles.push(d)}),this.solution=s.map(a=>this.tiles[a.idx])}solveOrder(t){const e=t.map((i,s)=>({...i,idx:s,x:(i.col-(i.cols-1)/2)*ct.W,z:(i.row-(i.rows-1)/2)*ct.D,alive:!0})),n=[];for(;n.length<e.length;){let i=[];for(const o of e){if(!o.alive)continue;let a=!1;for(const l of e)if(!(!l.alive||l===o||l.layer<=o.layer)&&Math.abs(l.x-o.x)<ct.W-Or&&Math.abs(l.z-o.z)<ct.D-Or){a=!0;break}a||i.push(o)}const s=i[Math.floor(Math.random()*i.length)];s.alive=!1,n.push(s)}return n}spotFor(t){return{x:this.center.x+(t.col-(t.cols-1)/2)*ct.W,z:this.center.z+(t.row-(t.rows-1)/2)*ct.D,y:ct.H/2+t.layer*(ct.H+oM)}}relayout(t){this.center={x:(t.x0+t.x1)/2,z:(t.z0+t.z1)/2};for(const e of this.tiles){const n=this.spotFor(e);e.x=n.x,e.z=n.z,e.baseY=n.y,e.mesh.position.set(n.x,n.y,n.z)}}isFree(t){for(const e of this.tiles)if(!(e===t||e.layer<=t.layer)&&Math.abs(e.x-t.x)<ct.W-Or&&Math.abs(e.z-t.z)<ct.D-Or)return!1;return!0}setHovered(t){this.hovered=t}setSelected(t){this.selected=t}pick(t,e){const n=this.view.pick(t,e,this.tiles.map(i=>i.mesh));return n?n.userData.tile:null}setTilePattern(t,e){t.pattern=e,t.mesh.geometry=this.geometryFor(e)}removeTile(t){const e=this.tiles.indexOf(t);e>=0&&this.tiles.splice(e,1),this.scene.remove(t.mesh),this.hovered===t&&(this.hovered=null),this.selected===t&&(this.selected=null)}removePair(t,e){for(const n of[t,e]){const i=this.tiles.indexOf(n);i>=0&&this.tiles.splice(i,1),this.hovered===n&&(this.hovered=null),this.selected===n&&(this.selected=null),this.removing.push({tile:n,t:0,dur:.28,y:n.mesh.position.y})}}update(t){const e=Math.min(1,t*16);for(const n of this.tiles){const i=(this.selected===n?aM:0)+(this.hovered===n?lM:0);n.mesh.position.y+=(n.baseY+i-n.mesh.position.y)*e;const s=this.selected===n?1.06:1;n.mesh.scale.x+=(s-n.mesh.scale.x)*e,n.mesh.scale.z+=(s-n.mesh.scale.z)*e}for(let n=this.removing.length-1;n>=0;n--){const i=this.removing[n];i.t+=t;const s=Math.min(1,i.t/i.dur);i.tile.mesh.scale.setScalar(Math.max(.001,1-s)),i.tile.mesh.position.y=i.y+s*.35,s>=1&&(this.scene.remove(i.tile.mesh),this.removing.splice(n,1))}}}const hM=.09,dM=4,uM=.004,Uh=1e-4,fM=.1,pM=.3,mM=new H(1,0,0),Fh=new yn().setFromAxisAngle(mM,Math.PI),gM=new yn;function kh(r){let t=0,e=0;for(const n of r.layers)t=Math.max(t,n.cols),e=Math.max(e,n.rows);return{width:t*ct.W,depth:e*ct.D,layers:r.layers.length}}class vM{constructor(t){this.view=t,this.scene=t.scene,this.tiles=[],this.atlas=null,this.material=null,this.geoms=new Map,this.hovered=null,this.flips=[],this.removing=[],this.paused=!1,this.cfg=null,this.center={x:0,z:0},this.nextId=1}setAtlas(t){var e;this.material&&this.material!==t.material&&((e=this.material.map)==null||e.dispose(),this.material.dispose());for(const n of this.geoms.values())n.dispose();this.geoms.clear(),this.atlas=t,this.material=t.material}geometryFor(t){let e=this.geoms.get(t.id);if(!e){const n=this.atlas.cells;e=go(ct.W,ct.H,ct.D,hM,dM,{top:n.get(t.id),bottom:n.get("__back"),side:n.get("__side")}),this.geoms.set(t.id,e)}return e}clear(){for(const t of this.tiles)this.scene.remove(t.mesh);for(const t of this.removing)this.scene.remove(t.tile.mesh);this.tiles=[],this.flips=[],this.removing=[],this.hovered=null}build(t,e,n){this.clear(),this.cfg=t,this.center={x:(n.x0+n.x1)/2,z:(n.z0+n.z1)/2};const i=e&&e.length?e:[];let s=0;for(const o of t.layers){const a=[];for(let c=0;c<o.rows;c++)for(let h=0;h<o.cols;h++)a.push({layer:o.layer,col:h,row:c,cols:o.cols,rows:o.rows});const l=[];for(let c=0;c<a.length;c+=2){const h=i[s%i.length];s++,l.push(h,h)}for(let c=l.length-1;c>0;c--){const h=Math.floor(Math.random()*(c+1));[l[c],l[h]]=[l[h],l[c]]}a.forEach((c,h)=>{const d=l[h],u=this.spotFor(c.layer,c.cols,c.rows,c.col,c.row),f=new be(this.geometryFor(d),this.material);f.castShadow=!0,f.receiveShadow=!0,f.position.set(u.x,u.y,u.z),f.quaternion.copy(Fh);const g={id:this.nextId++,pattern:d,mesh:f,layer:c.layer,col:c.col,row:c.row,cols:c.cols,rows:c.rows,baseY:u.y,x:u.x,z:u.z,faceDown:!0,state:"down"};f.userData.tile=g,this.scene.add(f),this.tiles.push(g)})}}spotFor(t,e,n,i,s){return{x:this.center.x+(i-(e-1)/2)*ct.W,z:this.center.z+(s-(n-1)/2)*ct.D,y:ct.H/2+t*(ct.H+uM)}}relayout(t){this.center={x:(t.x0+t.x1)/2,z:(t.z0+t.z1)/2};for(const e of this.tiles){const n=this.spotFor(e.layer,e.cols,e.rows,e.col,e.row);e.x=n.x,e.z=n.z,e.baseY=n.y,e.mesh.position.set(n.x,n.y,n.z)}}isFree(t){for(const e of this.tiles)if(!(e===t||e.layer<=t.layer)&&Math.abs(e.x-t.x)<ct.W-Uh&&Math.abs(e.z-t.z)<ct.D-Uh)return!1;return!0}setHovered(t){this.hovered=t}pick(t,e){const n=this.view.pick(t,e,this.tiles.map(i=>i.mesh));return n?n.userData.tile:null}flipTile(t,e,n=performance.now()){this.flips=this.flips.filter(i=>i.tile!==t),this.flips.push({tile:t,start:n,dur:pM,to:e?gM:Fh,swapped:!1}),t.faceDown=!e}removePair(t,e){for(const n of[t,e]){n.state="removing";const i=this.tiles.indexOf(n);i>=0&&this.tiles.splice(i,1),this.hovered===n&&(this.hovered=null),this.flips=this.flips.filter(s=>s.tile!==n),this.removing.push({tile:n,t:0,dur:.26,y:n.mesh.position.y})}}update(t,e=performance.now()){const n=Math.min(1,t*16);for(const i of this.tiles){const s=this.hovered===i?fM:0;i.mesh.position.y+=(i.baseY+s-i.mesh.position.y)*n}for(let i=this.flips.length-1;i>=0;i--){const s=this.flips[i];if(e<s.start)continue;const o=Math.min(1,(e-s.start)/(s.dur*1e3));s.tile.mesh.scale.y=Math.max(.04,Math.abs(Math.cos(Math.PI*o))),o>=.5&&!s.swapped&&(s.swapped=!0,s.tile.mesh.quaternion.copy(s.to)),o>=1&&(s.tile.mesh.scale.y=1,this.flips.splice(i,1))}for(let i=this.removing.length-1;i>=0;i--){const s=this.removing[i];s.t+=t;const o=Math.min(1,s.t/s.dur);s.tile.mesh.scale.setScalar(Math.max(.001,1-o)),s.tile.mesh.position.y=s.y+o*.35,o>=1&&(this.scene.remove(s.tile.mesh),this.removing.splice(i,1))}}}const _M='"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji","Twemoji Mozilla",sans-serif',la=new Map,Bh=["eliminate","shuffle","flip","magnet"];function xM(r){var o;const t=r.kind==="coin"?"coin":`tool:${r.key}`;if(la.has(t))return la.get(t);const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d"),i=n.createRadialGradient(54,48,8,64,64,58);r.kind==="coin"?(i.addColorStop(0,"#fffbe0"),i.addColorStop(.55,"#ffd24a"),i.addColorStop(1,"#f0a31a")):(i.addColorStop(0,"#fffef9"),i.addColorStop(.6,"#ffe9bd"),i.addColorStop(1,"#e7aa52")),n.fillStyle=i,n.beginPath(),n.arc(64,64,54,0,Math.PI*2),n.fill(),n.lineWidth=8,n.strokeStyle=r.kind==="coin"?"#b97708":"#9c6b22",n.stroke(),n.lineWidth=3,n.strokeStyle="rgba(255,255,255,0.8)",n.beginPath(),n.arc(64,64,44,0,Math.PI*2),n.stroke(),n.textAlign="center",n.textBaseline="middle",n.font=`62px ${_M}`,n.fillText(r.kind==="coin"?"💰":((o=ji[r.key])==null?void 0:o.icon)||"🎁",64,68);const s=new Cd(e);return s.colorSpace=Ie,la.set(t,s),s}class yM{constructor(t){this.view=t,this.scene=t.scene,this.items=[],this.hovered=null}clear(){for(const t of this.items)this.scene.remove(t.sprite),t.sprite.material.dispose();this.items=[],this.hovered=null}spawn(t,e,n=1){this.clear();const i=Math.min(6,2+Math.floor((n-1)/2)+(Math.random()<.4?1:0)),s=t.x1-t.x0,o=t.z1-t.z0,a=[],l=Math.min(.55,.35+n*.015);for(let c=0;c<i;c++){let h;Math.random()<l?h={kind:"tool",key:Bh[Math.floor(Math.random()*Bh.length)]}:h={kind:"coin",value:3+Math.floor(n/2)+Math.floor(Math.random()*5)};let d=t.x0+.8,u=t.z0+.8;for(let _=0;_<24&&(d=t.x0+.8+Math.random()*Math.max(.2,s-1.6),u=t.z0+.8+Math.random()*Math.max(.2,o-1.6),!a.every(y=>Math.hypot(y.x-d,y.z-u)>1.2));_++);let f=0;for(const _ of e){const y=_.mesh?_.mesh.position:_.body.position;Math.abs(y.x-d)<.95&&Math.abs(y.z-u)<1.15&&(f=Math.max(f,y.y+.35))}const g=f+.45,v=new Td({map:xM(h),transparent:!0,depthTest:!0}),m=new kv(v);m.position.set(d,g,u),m.scale.setScalar(.66);const p={...h,sprite:m,baseY:g,phase:Math.random()*Math.PI*2};m.userData.pickup=p,this.scene.add(m),this.items.push(p),a.push({x:d,z:u})}}pick(t,e){if(!this.items.length)return null;const n=this.view.pick(t,e,this.items.map(i=>i.sprite));return n?n.userData.pickup:null}remove(t){const e=this.items.indexOf(t);e>=0&&this.items.splice(e,1),this.hovered===t&&(this.hovered=null),this.scene.remove(t.sprite),t.sprite.material.dispose()}setHovered(t){this.hovered=t}update(t,e){for(const n of this.items){n.sprite.position.y=n.baseY+Math.sin(e*.003+n.phase)*.07;const i=n===this.hovered?.84:.66,s=n.sprite.scale.x;n.sprite.scale.setScalar(s+(i-s)*Math.min(1,t*12))}}}const ru="ddp.tetris.v1",ro=[{id:"left",name:"左移",icon:"←"},{id:"right",name:"右移",icon:"→"},{id:"down",name:"下落一格",icon:"↓"},{id:"up",name:"直接落底",icon:"⤓"},{id:"rotate",name:"切换形状",icon:"🔄"}],MM=Object.fromEntries(ro.map(r=>[r.id,r])),Xs={left:"ArrowLeft",right:"ArrowRight",down:"ArrowDown",up:"ArrowUp",rotate:"Space"},Tl=5,rs=150,Ji=10,Qi=9999,bM=1,SM=30,jr={patterns:null,grow:!1,startKinds:Tl,growStep:rs,keys:{...Xs}};function ou(r){return typeof r!="string"||!r||/^(Shift|Control|Alt|Meta)/.test(r)?!1:!["Escape","CapsLock","ContextMenu","Fn","FnLock","NumLock","ScrollLock"].includes(r)}const Oh={ArrowLeft:"←",ArrowRight:"→",ArrowUp:"↑",ArrowDown:"↓",Space:"空格",Enter:"回车",Backspace:"退格",Delete:"Del",Insert:"Ins",Home:"Home",End:"End",PageUp:"PgUp",PageDown:"PgDn",Tab:"Tab",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backquote:"`",ShiftLeft:"左 Shift",ShiftRight:"右 Shift",ControlLeft:"左 Ctrl",ControlRight:"右 Ctrl",AltLeft:"左 Alt",AltRight:"右 Alt",MetaLeft:"Win",MetaRight:"Win"};function Un(r){return r?Oh[r]?Oh[r]:r.startsWith("Key")?r.slice(3):r.startsWith("Digit")?r.slice(5):r.startsWith("Numpad")?`小键盘 ${r.slice(6)}`:r:"未设置"}function Al(r){const t=r&&typeof r=="object"?r:{};let e=null;Array.isArray(t.patterns)&&(e=[...new Set(t.patterns.filter(l=>typeof l=="string"&&l))]);const n=!!t.grow;let i=Number(t.startKinds);Number.isFinite(i)||(i=Tl),i=Math.max(bM,Math.min(SM,Math.round(i)));let s=Number(t.growStep);Number.isFinite(s)||(s=rs),s=Math.max(Ji,Math.min(Qi,Math.round(s)));const o={},a=new Set;for(const l of ro){const c=t.keys&&typeof t.keys=="object"?t.keys[l.id]:null;let h=typeof c=="string"&&ou(c)?c:Xs[l.id];a.has(h)&&(h=Xs[l.id]),o[l.id]=h,a.add(h)}return{patterns:e,grow:n,startKinds:i,growStep:s,keys:o}}function wM(){return Al(wi(ru,jr))}function EM(r){zn(ru,Al(r))}function Ns(r,t){const e=Array.isArray(t)?t:[];if(!e.length)return[];const n=e.slice(0,Math.min(Tl,e.length));if(!Array.isArray(r==null?void 0:r.patterns))return n;const i=new Set(r.patterns),s=e.filter(o=>i.has(o.id));return s.length?s:n}const TM=8,AM=14,rl=[{id:"single",cells:[[0,0]],weight:8},{id:"domino-h",cells:[[0,0],[0,1]],weight:10},{id:"domino-v",cells:[[0,0],[1,0]],weight:10},{id:"line3-h",cells:[[0,0],[0,1],[0,2]],weight:9},{id:"line3-v",cells:[[0,0],[1,0],[2,0]],weight:9},{id:"corner3",cells:[[0,0],[1,0],[1,1]],weight:8},{id:"t4",cells:[[0,1],[1,0],[1,1],[1,2]],weight:6},{id:"o4",cells:[[0,0],[0,1],[1,0],[1,1]],weight:6},{id:"l4",cells:[[0,0],[0,1],[0,2],[1,0]],weight:6},{id:"j4",cells:[[0,2],[1,0],[1,1],[1,2]],weight:6},{id:"s4",cells:[[0,1],[0,2],[1,0],[1,1]],weight:4},{id:"z4",cells:[[0,0],[0,1],[1,1],[1,2]],weight:4}],CM=rl.reduce((r,t)=>r+t.weight,0),zh=r=>({h:Math.max(...r.map(([t])=>t))+1,w:Math.max(...r.map(([,t])=>t))+1}),RM=r=>{const t=Math.min(...r.map(([n])=>n)),e=Math.min(...r.map(([,n])=>n));return r.map(([n,i])=>[n-t,i-e])};function PM(r){const t=Math.max(...r.map(([e])=>e));return RM(r.map(([e,n])=>[n,t-e]))}const Hh=r=>r.map(([t,e])=>`${t},${e}`).sort().join("|"),LM=()=>{let r=Math.random()*CM;for(const t of rl)if(r-=t.weight,r<0)return t;return rl[0]};class IM{constructor({boardEl:t,wrapEl:e,nextEl:n,scoreEl:i,kindEl:s,onClear:o,onGameOver:a,onPatternsChange:l}={}){this.boardEl=t,this.wrapEl=e,this.nextEl=n,this.scoreEl=i,this.kindEl=s,this.onClear=o,this.onGameOver=a,this.onPatternsChange=l,this.cols=TM,this.rows=AM,this.grid=[],this.cellEls=[],this.pool=[],this.patterns=[],this.grow=!1,this.startKinds=0,this.growStep=rs,this.active=null,this.next=null,this.running=!1,this.over=!1,this.score=0,this.clearedTiles=0,this.groupsCleared=0,this.fallAcc=0}start({patterns:t=[],grow:e=!1,startKinds:n=0,growStep:i=rs}={}){const s=Array.isArray(t)&&t.length?t.slice():[];this.pool=s,this.grow=!!e,this.startKinds=Math.max(1,Math.min(s.length||1,Math.round(Number(n))||s.length||1));const o=Math.round(Number(i));if(this.growStep=Number.isFinite(o)&&o>0?Math.max(Ji,Math.min(Qi,o)):rs,this.grow&&s.length>1){const a=s.slice();for(let l=a.length-1;l>0;l--){const c=Math.floor(Math.random()*(l+1));[a[l],a[c]]=[a[c],a[l]]}this.patterns=a.slice(0,this.startKinds)}else this.patterns=s.slice();this.grid=Array.from({length:this.rows},()=>Array(this.cols).fill(null)),this.score=0,this.clearedTiles=0,this.groupsCleared=0,this.fallAcc=0,this.over=!1,this.running=!0,this.active=null,this.next=null,this.buildBoardDom(),this.renderScore(!1),this.renderKindCount(),this.next=this.makePiece(),this.spawnPiece(),this.layout()}stop(){this.running=!1}buildBoardDom(){const t=this.boardEl;if(t){t.innerHTML="",this.cellEls=[];for(let e=0;e<this.rows;e++){const n=[];for(let i=0;i<this.cols;i++){const s=document.createElement("div");s.className="tetris-cell",s.dataset.r=String(e),s.dataset.c=String(i);const o=document.createElement("div");o.className="tetris-tile";const a=document.createElement("span");a.className="tetris-face",o.appendChild(a),s.appendChild(o),t.appendChild(s),n.push({el:s,tile:o,face:a})}this.cellEls.push(n)}}}layout(){if(!this.wrapEl||!this.boardEl)return;const t=this.wrapEl.clientWidth,e=this.wrapEl.clientHeight;if(!t||!e)return;const n=Math.min((t-4)/(this.cols*3),(e-4)/(this.rows*4));if(!(n>0))return;const i=Math.max(12,Math.floor(n*3)),s=Math.max(16,Math.floor(n*4));this.boardEl.style.width=`${i*this.cols}px`,this.boardEl.style.height=`${s*this.rows}px`,this.boardEl.style.gridTemplateColumns=`repeat(${this.cols}, ${i}px)`,this.boardEl.style.gridTemplateRows=`repeat(${this.rows}, ${s}px)`;const o=Math.max(2,Math.round(s*.075));this.boardEl.style.setProperty("--depth",`${o}px`)}makePiece(){const t=LM(),e=t.cells.length,n=this.patterns.length?this.patterns:[],i=[];let s=n.slice();for(;i.length<e;){s.length||(s=n.slice());const o=Math.floor(Math.random()*s.length);i.push(s.splice(o,1)[0])}return{shape:t.id,cells:t.cells.map(([o,a])=>[o,a]),patterns:i}}spawnPiece(){const t=this.next;this.next=this.makePiece(),this.renderNext();const{w:e}=t?zh(t.cells):{w:1},n=Math.floor((this.cols-e)/2);if(!t||!this.canPlace(t.cells,0,n)){this.over=!0,this.running=!1,this.active=null,this.render(),this.onGameOver&&this.onGameOver({score:this.score,cleared:this.clearedTiles,groups:this.groupsCleared});return}this.active={cells:t.cells.map(([i,s])=>[i,s]),patterns:t.patterns.slice(),row:0,col:n},this.fallAcc=0,this.render()}activeReady(){return this.running&&!this.over&&!!this.active}canPlace(t,e,n){for(const[i,s]of t){const o=e+i,a=n+s;if(o<0||o>=this.rows||a<0||a>=this.cols||this.grid[o][a])return!1}return!0}dropInterval(){const t=Math.floor(this.score/150);return Math.max(220,760-Math.min(9,t)*55)}update(t){if(!this.activeReady())return;this.fallAcc+=t*1e3;const e=this.dropInterval();let n=0;for(;this.fallAcc>=e&&n++<4&&this.active;)if(this.fallAcc-=e,this.canPlace(this.active.cells,this.active.row+1,this.active.col))this.active.row+=1,this.render();else{this.lockPiece();break}}moveLeft(){return this.move(-1)}moveRight(){return this.move(1)}move(t){return!this.activeReady()||!this.canPlace(this.active.cells,this.active.row,this.active.col+t)?!1:(this.active.col+=t,this.render(),!0)}softDrop(){return this.activeReady()?this.canPlace(this.active.cells,this.active.row+1,this.active.col)?(this.active.row+=1,this.fallAcc=0,this.render(),!0):(this.lockPiece(),!0):!1}hardDrop(){if(!this.activeReady())return!1;for(;this.canPlace(this.active.cells,this.active.row+1,this.active.col);)this.active.row+=1;return this.fallAcc=0,this.lockPiece(),!0}rotate(){if(!this.activeReady())return!1;const t=this.active.cells,e=PM(t);if(Hh(e)===Hh(t))return!1;const n=[[0,0],[-1,0],[1,0],[-2,0],[2,0],[0,-1],[0,-2],[-1,-1],[1,-1]];for(const[i,s]of n){const o=this.active.row+s,a=this.active.col+i;if(this.canPlace(e,o,a))return this.active.cells=e,this.active.row=o,this.active.col=a,this.render(),!0}return!1}lockPiece(){if(!this.active)return;const{cells:t,patterns:e,row:n,col:i}=this.active;t.forEach(([s,o],a)=>{this.grid[n+s][i+o]=e[a]}),this.active=null,this.applyGravity(),this.resolveMatches(),this.spawnPiece()}applyGravity(){for(let t=0;t<this.cols;t++){let e=this.rows-1;for(let n=this.rows-1;n>=0;n--){const i=this.grid[n][t];i&&(n!==e&&(this.grid[e][t]=i,this.grid[n][t]=null),e--)}}}findMatches(){const t=new Map,e=n=>{for(const[i,s]of n)t.set(`${i},${s}`,[i,s])};for(let n=0;n<this.rows;n++){let i=0;for(;i<this.cols;){const s=this.grid[n][i];if(!s){i++;continue}let o=i+1;for(;o<this.cols&&this.grid[n][o]&&this.grid[n][o].id===s.id;)o++;if(o-i>=3){const a=[];for(let l=i;l<o;l++)a.push([n,l]);e(a)}i=o}}for(let n=0;n<this.cols;n++){let i=0;for(;i<this.rows;){const s=this.grid[i][n];if(!s){i++;continue}let o=i+1;for(;o<this.rows&&this.grid[o][n]&&this.grid[o][n].id===s.id;)o++;if(o-i>=3){const a=[];for(let l=i;l<o;l++)a.push([l,n]);e(a)}i=o}}return[...t.values()]}resolveMatches(){let t=0,e=0;for(;t<20;){const n=this.findMatches();if(!n.length)break;t++,this.burstCells(n);for(const[s,o]of n)this.grid[s][o]=null;const i=n.length*10*t;this.score+=i,this.clearedTiles+=n.length,this.groupsCleared+=1,e+=n.length,this.onClear&&this.onClear({count:n.length,chain:t,points:i}),this.applyGravity()}e&&(this.renderScore(!0),this.growPatterns())}growPatterns(){if(!this.grow)return[];const t=Math.min(this.pool.length,this.startKinds+Math.floor(this.score/this.growStep));if(t<=this.patterns.length)return[];const e=new Set(this.patterns.map(s=>s.id)),n=this.pool.filter(s=>!e.has(s.id)),i=[];for(;this.patterns.length<t&&n.length;){const s=Math.floor(Math.random()*n.length),o=n.splice(s,1)[0];this.patterns.push(o),i.push(o)}return i.length&&(this.renderKindCount(),this.onPatternsChange&&this.onPatternsChange({added:i,total:this.patterns.length,pool:this.pool.length})),i}renderKindCount(){this.kindEl&&(this.kindEl.textContent=this.grow?`${this.patterns.length}/${this.pool.length}`:String(this.patterns.length),this.kindEl.title=this.grow?`当前 ${this.patterns.length} 种，本局共启用 ${this.pool.length} 种`:`本局共 ${this.patterns.length} 种牌面`)}renderScore(t=!1){if(this.scoreEl&&(this.scoreEl.textContent=String(this.score),t)){const e=this.scoreEl.closest(".tetris-stat")||this.scoreEl;e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}}renderNext(){const t=this.nextEl;if(!t||(t.innerHTML="",!this.next))return;const{cells:e,patterns:n}=this.next,{h:i,w:s}=zh(e);t.style.gridTemplateColumns=`repeat(${s}, var(--pw))`,t.style.gridTemplateRows=`repeat(${i}, var(--ph))`;const o=new Map(e.map(([a,l],c)=>[`${a},${l}`,n[c]]));for(let a=0;a<i;a++)for(let l=0;l<s;l++){const c=document.createElement("div");c.className="tetris-mini";const h=o.get(`${a},${l}`);h&&(c.classList.add("on"),c.style.backgroundImage=`url(${_i(h)})`),t.appendChild(c)}}burstCells(t){var e;for(const[n,i]of t){const s=(e=this.cellEls[n])==null?void 0:e[i];if(!s)continue;const o=document.createElement("span");o.className="tetris-burst",s.el.appendChild(o),setTimeout(()=>o.remove(),360)}}render(){var e;if(!this.boardEl)return;const t=new Map;this.active&&this.active.cells.forEach(([n,i],s)=>{const o=this.active.row+n,a=this.active.col+i;o>=0&&o<this.rows&&a>=0&&a<this.cols&&t.set(o*this.cols+a,this.active.patterns[s])});for(let n=0;n<this.rows;n++)for(let i=0;i<this.cols;i++){const s=(e=this.cellEls[n])==null?void 0:e[i];if(!s)continue;const o=n*this.cols+i,a=this.grid[n][i]||t.get(o)||null,l=t.has(o),c=s.el;a?(c.dataset.pid!==a.id&&(s.face.style.backgroundImage=`url(${_i(a)})`,c.dataset.pid=a.id),c.classList.add("filled")):(c.dataset.pid&&(s.face.style.backgroundImage="",delete c.dataset.pid),c.classList.remove("filled")),c.classList.toggle("active",l)}}}const au="ddp.game2048.v1",oo=[2,4,8,16,32,64,128,256,512,1024,2048,4096],ti=oo.length,ao=20,$s=3,lu={patterns:null,undoCount:$s};function Cl(r){const t=r&&typeof r=="object"?r:{};let e=null;if(Array.isArray(t.patterns)){e=[];for(let s=0;s<ti;s++){const o=t.patterns[s];e.push(typeof o=="string"&&o?o:null)}}const n=Number(t.undoCount),i=Number.isFinite(n)?Math.max(0,Math.min(ao,Math.round(n))):$s;return{patterns:e,undoCount:i}}function DM(){return Cl(wi(au,lu))}function NM(r){zn(au,Cl(r))}function Gh(r,t){const e=Array.isArray(t)?t:[];if(!e.length)return[];const n=new Map(e.map(i=>[i.id,i]));return oo.map((i,s)=>{var a;const o=(a=r==null?void 0:r.patterns)==null?void 0:a[s];return o&&n.get(o)||e[s%e.length]})}function UM(r,t=ti){const e=Math.round(Math.log2(Math.max(2,Number(r)||2)))-1;return Math.max(0,Math.min(t-1,e))}class FM{constructor({boardEl:t,wrapEl:e,cellsEl:n,tilesEl:i,scoreEl:s,bestEl:o,canInput:a,onMove:l,onWin:c,onGameOver:h,onUpdate:d}={}){this.boardEl=t,this.wrapEl=e,this.scoreEl=s,this.bestEl=o,this.canInput=a||(()=>!0),this.onMove=l,this.onWin=c,this.onGameOver=h,this.onUpdate=d,this.size=4,this.cellsEl=n||t&&t.querySelector(".g2048-cells"),this.tilesEl=i||t&&t.querySelector(".g2048-tiles"),this.patterns=[],this.tiles=[],this.score=0,this.best=0,this.moves=0,this.merges=0,this.maxTile=0,this.running=!1,this.over=!1,this.busy=!1,this.won2048=!1,this.nodeId=1,this.gen=0,this.swipe=null,this.undoLimit=$s,this.undoLeft=this.undoLimit,this.history=[],this.buildBoardDom(),this.bindSwipe()}buildBoardDom(){if(this.boardEl){this.cellsEl||(this.cellsEl=document.createElement("div"),this.cellsEl.className="g2048-cells",this.boardEl.appendChild(this.cellsEl)),this.cellsEl.innerHTML="";for(let t=0;t<this.size*this.size;t++){const e=document.createElement("div");e.className="g2048-cell",this.cellsEl.appendChild(e)}this.tilesEl||(this.tilesEl=document.createElement("div"),this.tilesEl.className="g2048-tiles",this.boardEl.appendChild(this.tilesEl))}}bindSwipe(){if(!this.wrapEl)return;this.wrapEl.addEventListener("pointerdown",e=>{!this.running||this.busy||this.over||!this.canInput()||(this.swipe={x:e.clientX,y:e.clientY,id:e.pointerId})}),this.wrapEl.addEventListener("pointerup",e=>{if(!this.swipe||this.swipe.id!==e.pointerId)return;const n=e.clientX-this.swipe.x,i=e.clientY-this.swipe.y;this.swipe=null;const s=Math.abs(n),o=Math.abs(i);if(Math.max(s,o)<24)return;const a=s>o?n>0?"right":"left":i>0?"down":"up";this.move(a)});const t=()=>{this.swipe=null};this.wrapEl.addEventListener("pointercancel",t),this.wrapEl.addEventListener("pointerleave",t)}start({patterns:t=[],best:e=0,undoCount:n}={}){this.gen++,this.patterns=Array.isArray(t)?t:[],this.best=Math.max(0,Number(e)||0),this.score=0,this.moves=0,this.merges=0,this.maxTile=0,this.over=!1,this.busy=!1,this.running=!0,this.won2048=!1,this.swipe=null;const i=Number(n);this.undoLimit=Number.isFinite(i)?Math.max(0,Math.min(ao,Math.round(i))):$s,this.undoLeft=this.undoLimit,this.history=[],this.tilesEl&&(this.tilesEl.innerHTML=""),this.tiles=[],this.renderScore(!1),this.renderBest(),this.layout(),this.spawnRandomTile(!0),this.spawnRandomTile(!0),this.notify()}stop(){this.running=!1,this.busy=!1,this.gen++,this.swipe=null}notify(){this.onUpdate&&this.onUpdate()}snapshot(){return{tiles:this.tiles.map(t=>({row:t.row,col:t.col,value:t.value})),score:this.score,moves:this.moves,merges:this.merges,maxTile:this.maxTile,won2048:this.won2048}}canUndo(){return!this.busy&&this.history.length>0&&this.undoLeft>0}undo(){if(!this.canUndo())return!1;const t=this.history.pop();this.undoLeft--,this.gen++,this.over=!1,this.running=!0,this.busy=!1,this.swipe=null,this.won2048=!!t.won2048,this.score=t.score,this.moves=t.moves,this.merges=t.merges,this.maxTile=t.maxTile,this.tilesEl&&(this.tilesEl.innerHTML=""),this.tiles=[];for(const e of t.tiles)this.createTile(e.row,e.col,e.value,!1);return this.boardEl&&this.boardEl.classList.remove("impact","impact-strong"),this.renderScore(!0),this.renderBest(),this.notify(),!0}setBest(t){this.best=Math.max(this.best,Number(t)||0),this.renderBest()}renderBest(){this.bestEl&&(this.bestEl.textContent=String(this.best))}renderScore(t=!1){if(this.scoreEl&&(this.scoreEl.textContent=String(this.score),t)){const e=this.scoreEl.closest(".g2048-stat")||this.scoreEl;e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}}layout(){if(!this.wrapEl||!this.boardEl||!this.cellsEl)return;const t=this.wrapEl.clientWidth,e=this.wrapEl.clientHeight;if(!t||!e)return;const n=Math.min((t-12)/(this.size*3),(e-12)/(this.size*4));if(!(n>0))return;const i=Math.max(20,Math.floor(n*3)),s=Math.max(26,Math.floor(n*4));this.boardEl.style.width=`${i*this.size}px`,this.boardEl.style.height=`${s*this.size}px`,this.cellsEl.style.gridTemplateColumns=`repeat(${this.size}, ${i}px)`,this.cellsEl.style.gridTemplateRows=`repeat(${this.size}, ${s}px)`;const o=Math.max(3,Math.round(s*.075));this.boardEl.style.setProperty("--depth",`${o}px`)}patternForValue(t){if(!this.patterns.length)return null;const e=UM(t,Math.min(ti,this.patterns.length));return this.patterns[e]}createTile(t,e,n,i=!0){if(!this.tilesEl)return null;const s=document.createElement("div");s.className="g2048-tile-slot";const o=document.createElement("div");o.className="g2048-tile";const a=document.createElement("div");a.className="g2048-face";const l=this.patternForValue(n);l&&(a.style.backgroundImage=`url(${ch(l)})`);const c=document.createElement("div");c.className="g2048-value",c.textContent=String(n),o.append(a,c),s.appendChild(o),this.tilesEl.appendChild(s);const h={id:this.nodeId++,row:t,col:e,value:n,el:s,inner:o,face:a,badge:c,_merged:!1,_removed:!1,_grow:!1};return this.placeTile(h,!1),i&&this.playAnim(o,"spawn",200),this.tiles.push(h),h}placeTile(t,e=!0){if(!t||!t.el)return;const n=`translate(${t.col*100}%, ${t.row*100}%)`;e?t.el.style.transform=n:(t.el.style.transition="none",t.el.style.transform=n,t.el.offsetWidth,t.el.style.transition="")}playAnim(t,e,n){if(!t)return;t.classList.remove(e),t.offsetWidth,t.classList.add(e);const i=`_${e}Timer`;clearTimeout(t[i]),t[i]=setTimeout(()=>t.classList.remove(e),n+30)}updateTileValue(t,e){t.value=e,t.badge.textContent=String(e);const n=this.patternForValue(e);t.face.style.backgroundImage=n?`url(${ch(n)})`:""}emptyCells(){const t=new Set(this.tiles.map(n=>n.row*this.size+n.col)),e=[];for(let n=0;n<this.size*this.size;n++)t.has(n)||e.push({row:Math.floor(n/this.size),col:n%this.size});return e}spawnRandomTile(t=!0){const e=this.emptyCells();if(!e.length)return null;const n=e[Math.floor(Math.random()*e.length)],i=Math.random()<.9?2:4,s=this.createTile(n.row,n.col,i,t);return i>this.maxTile&&(this.maxTile=i),s}move(t){if(!this.running||this.busy||this.over||!this.canInput()||!["left","right","up","down"].includes(t))return!1;const e=this.snapshot(),n=t==="left"||t==="right",i=t==="right"||t==="down";let s=!1,o=0,a=0,l=0;const c=[],h=[];for(const u of this.tiles)u._merged=!1;for(let u=0;u<this.size;u++){const f=this.tiles.filter(m=>n?m.row===u:m.col===u);f.sort((m,p)=>{const _=n?m.col:m.row,y=n?p.col:p.row;return i?y-_:_-y});let g=0,v=null;for(const m of f){const p=i?this.size-1-g:g,_=n?u:p,y=n?p:u;v&&!v._merged&&v.value===m.value?(v.value*=2,v._merged=!0,v._grow=!0,m.row=v.row,m.col=v.col,m._removed=!0,c.push(m),s=!0,o+=v.value,a++,l=Math.max(l,v.value),h.push(v)):((m.row!==_||m.col!==y)&&(s=!0),m.row=_,m.col=y,v=m,g++)}}if(!s)return!1;this.history.push(e),this.history.length>60&&this.history.shift();for(const u of this.tiles)this.placeTile(u,!0);this.moves++,o&&(this.score+=o,this.renderScore(!0)),this.busy=!0;const d=this.gen;return this.onMove&&this.onMove({dir:t,points:o,merges:a,maxMerged:l}),setTimeout(()=>{if(d!==this.gen)return;for(const f of c)f.el.remove();this.tiles=this.tiles.filter(f=>!f._removed);let u=!1;for(const f of h){if(!f._grow)continue;f._grow=!1,this.updateTileValue(f,f.value),this.playAnim(f.inner,"merge",220);const g=f.value>=128;g&&(u=!0),this.spawnImpact(f,g),f.value>this.maxTile&&(this.maxTile=f.value),f.value>=2048&&!this.won2048&&(this.won2048=!0,this.onWin&&this.onWin({value:f.value}))}a>0&&this.shakeBoard(u||l>=128);for(const f of this.tiles)f._merged=!1;this.merges+=a,this.spawnRandomTile(!0),this.busy=!1,this.hasMoves()||(this.over=!0,this.running=!1,this.onGameOver&&this.onGameOver({score:this.score,moves:this.moves,merges:this.merges,maxTile:this.maxTile})),this.notify()},120),!0}spawnImpact(t,e=!1){if(!this.tilesEl||!t)return;const n=document.createElement("div");n.className="g2048-impact",n.style.transform=`translate(${t.col*100}%, ${t.row*100}%)`;const i=document.createElement("span");i.className="g2048-impact-ring"+(e?" heavy":""),n.appendChild(i);const s=e?10:7;for(let o=0;o<s;o++){const a=document.createElement("span");a.className="g2048-spark";const l=Math.PI*2*o/s+Math.random()*.5,c=(e?34:26)+Math.random()*16;a.style.setProperty("--dx",`${(Math.cos(l)*c).toFixed(1)}px`),a.style.setProperty("--dy",`${(Math.sin(l)*c).toFixed(1)}px`),a.style.animationDelay=`${(Math.random()*.04).toFixed(3)}s`,a.style.background=o%3===0?"#fff8dc":o%3===1?"#ffd36b":"#ffb347",n.appendChild(a)}this.tilesEl.appendChild(n),setTimeout(()=>n.remove(),520)}shakeBoard(t=!1){if(!this.boardEl)return;const e=t?"impact-strong":"impact";this.boardEl.classList.remove("impact","impact-strong"),this.boardEl.offsetWidth,this.boardEl.classList.add(e),clearTimeout(this._shakeTimer),this._shakeTimer=setTimeout(()=>this.boardEl.classList.remove(e),t?340:260)}hasMoves(){const t=Array.from({length:this.size},()=>Array(this.size).fill(null));for(const e of this.tiles)t[e.row][e.col]=e.value;for(let e=0;e<this.size;e++)for(let n=0;n<this.size;n++){const i=t[e][n];if(i==null||e+1<this.size&&t[e+1][n]===i||n+1<this.size&&t[e][n+1]===i)return!0}return!1}}const kM=.09,BM=4,OM=14272418;class zM{constructor(t,{onPlace:e,onFail:n}={}){this.view=t,this.scene=t.scene,this.onPlace=e,this.onFail=n,this.patterns=[],this.placed=[],this.falling=null,this.debris=[],this.active=null,this.phase="idle",this.running=!1,this.paused=!1,this.floor=0,this.perfects=0,this.towerX=0,this.towerTop=He.h,this.atlas=null,this.material=null,this.geoms=new Map,this.badgeGeoms=new Map,this.indicator=null,this.baseMesh=null,this.baseMat=new Rd({color:OM,roughness:.85,metalness:.02}),this.world=null,this.camX=0,this.camY=2.4,this.spawnTimer=0,this.checkT=0,this.time=0,this.expectedTop=He.h,this.expectedX=0}setAtlas(t){var e;this.material&&this.material!==t.material&&((e=this.material.map)==null||e.dispose(),this.material.dispose());for(const n of this.geoms.values())n.dispose();for(const n of this.badgeGeoms.values())n.dispose();this.geoms.clear(),this.badgeGeoms.clear(),this.atlas=t,this.material=t.material}geometryFor(t){let e=this.geoms.get(t.id);if(!e){const n=this.atlas.cells;e=go(ct.W,ct.H,ct.D,kM,BM,{top:n.get(t.id),bottom:n.get("__back"),side:n.get("__side")}),this.geoms.set(t.id,e)}return e}badgeGeometryFor(t){let e=this.badgeGeoms.get(t.id);if(!e){const n=this.atlas.cells.get(t.id);e=new ms(.3,.4);const i=e.attributes.uv;for(let s=0;s<i.count;s++)i.setXY(s,n.u0+i.getX(s)*(n.u1-n.u0),n.v0+i.getY(s)*(n.v1-n.v0));i.needsUpdate=!0,this.badgeGeoms.set(t.id,e)}return e}createTileMesh(t){const e=new be(this.geometryFor(t),this.material);e.castShadow=!0,e.receiveShadow=!0;const n=new be(this.badgeGeometryFor(t),this.material);n.position.set(0,0,ct.D/2+.006);const i=new be(this.badgeGeometryFor(t),this.material);return i.position.set(0,0,-1.3333333333333333/2-.006),i.rotation.y=Math.PI,e.add(n,i),e}ensureBase(){if(!this.baseMesh){const t=new ps(He.w,He.h,He.d);this.baseMesh=new be(t,this.baseMat),this.baseMesh.castShadow=!0,this.baseMesh.receiveShadow=!0,this.scene.add(this.baseMesh)}this.baseMesh.visible=!0,this.baseMesh.position.set(0,He.h/2,0)}ensureIndicator(){if(!this.indicator){const t=new yl(.235,.31,36),e=new vl({color:16765803,transparent:!0,opacity:.85,depthWrite:!1,side:xn,toneMapped:!1});this.indicator=new be(t,e),this.indicator.rotation.x=-Math.PI/2,this.indicator.renderOrder=2,this.scene.add(this.indicator)}this.indicator.visible=!0}initWorld(){const t=new su({gravity:new M(0,-18,0)});t.broadphase=new Mi(t),t.allowSleep=!0,t.solver.iterations=12,t.defaultContactMaterial.friction=.78,t.defaultContactMaterial.restitution=0;const e=new lt({mass:0,shape:new iu});e.quaternion.setFromEuler(-Math.PI/2,0,0),t.addBody(e);const n=new lt({mass:0,shape:new Ei(new M(He.w/2,He.h/2,He.d/2)),position:new M(0,He.h/2,0)});t.addBody(n),this.world=t}start({patterns:t=[],atlas:e,best:n=0}={}){this.stop(),this.patterns=Array.isArray(t)?t:[],this.best=Math.max(0,Number(n)||0),e&&this.setAtlas(e),this.initWorld(),this.ensureBase(),this.floor=0,this.perfects=0,this.towerX=0,this.towerTop=He.h,this.camX=0,this.camY=2.4,this.phase="idle",this.running=!0,this.paused=!1,this.time=0,this.checkT=0,this.spawnTimer=.55,this.lastFail=null,this.layout()}stop(){this.running=!1,this.paused=!1,this.phase="idle";for(const t of this.placed)this.scene.remove(t.mesh);this.placed=[],this.falling&&(this.scene.remove(this.falling.mesh),this.falling=null);for(const t of this.debris)this.scene.remove(t.mesh);this.debris=[],this.active&&(this.scene.remove(this.active.mesh),this.active=null),this.indicator&&(this.indicator.visible=!1),this.baseMesh&&(this.baseMesh.visible=!1),this.world=null}layout(){var t;!this.world||!((t=this.view)!=null&&t.frameTower)||this.view.frameTower({x:this.camX,y:this.camY,spanW:4.2,spanH:5.7})}drop(){if(!this.running||this.paused||this.phase!=="moving"||!this.active)return!1;const t=this.active,e=new lt({mass:1,shape:new Ei(new M(ct.W/2,ct.H/2,ct.D/2)),position:new M(t.x,t.y,0),allowSleep:!0,sleepSpeedLimit:.22,sleepTimeLimit:.4});return e.velocity.set(0,-1.4,0),e.linearDamping=.02,e.angularDamping=.35,this.world.addBody(e),t.mesh.position.set(t.x,t.y,0),this.falling={mesh:t.mesh,body:e,pattern:t.pattern,calmT:0,time:0},this.active=null,this.indicator&&(this.indicator.visible=!1),this.expectedTop=this.towerTop,this.expectedX=this.towerX,this.phase="dropping",!0}update(t){if(!this.world||this.paused)return;if(this.time+=t,this.world.step(1/120,t,4),this.running){if(this.phase==="idle")this.spawnTimer-=t,this.spawnTimer<=0&&this.spawnNext();else if(this.phase==="moving"&&this.active)this.stepActive(t);else if(this.phase==="dropping"&&this.falling&&this.stepFalling(t))return}this.syncMeshes();const e=1-Math.exp(-t*3.2);if(this.running){this.camX+=(this.towerX-this.camX)*e;const n=Math.max(1.9,this.towerTop-.95);this.camY+=(n-this.camY)*e}this.layout()}spawnNext(){if(!this.running||!this.patterns.length)return;const t=Ld(this.patterns),e=this.createTileMesh(t),n=this.towerTop+Rn.dropGap+ct.H/2,i=this.towerX,s=Math.random()<.5,o=i+(s?-1.3:Rn.range);e.position.set(o,n,0),this.scene.add(e),this.active={mesh:e,pattern:t,x:o,dir:s?1:-1,center:i,y:n},this.ensureIndicator(),this.indicator.position.set(o,this.towerTop+.012,0),this.phase="moving",this.checkT=0}stepActive(t){const e=this.active,n=Math.min(Rn.speedMax,Rn.speedBase+this.floor*Rn.speedPerFloor);e.x+=e.dir*n*t;const i=e.center-Rn.range,s=e.center+Rn.range;e.x>=s?(e.x=s,e.dir=-1):e.x<=i&&(e.x=i,e.dir=1),e.mesh.position.set(e.x,e.y,0),this.indicator&&this.indicator.position.set(e.x,this.towerTop+.012,0)}stepFalling(t){const e=this.falling;if(!e)return!1;e.time+=t;const n=e.body,i=n.position,s=n.quaternion,o=i.y-ct.H/2,a=1-2*(s.x*s.x+s.z*s.z),l=n.sleepState===lt.SLEEPING,c=n.velocity.lengthSquared()+n.angularVelocity.lengthSquared()*.25;l||c<.05?e.calmT+=t:e.calmT=0;const h=o<this.expectedTop-.75,d=l||e.calmT>.14,u=e.time>2.6;if(!d&&!h&&!u)return!1;const f=i.x-this.expectedX;return!h&&a>.82&&o>this.expectedTop-.24&&Math.abs(f)<=ct.W/2-.03?(this.accept(e,f),!1):(this.lastFail={reason:"fall",dx:+f.toFixed(3),bottom:+o.toFixed(3),expectedTop:+this.expectedTop.toFixed(3),upDot:+a.toFixed(3),fellOff:h,time:+e.time.toFixed(2),settled:d,placed:this.placed.map(v=>({x:+v.body.position.x.toFixed(2),y:+v.body.position.y.toFixed(2)}))},this.finishFail("fall"),!0)}accept(t,e){const n=t.body;n.velocity.set(0,0,0),n.angularVelocity.set(0,0,0),n.type=lt.STATIC,n.mass=0,n.updateMassProperties(),n.quaternion.set(0,0,0,1),n.aabbNeedsUpdate=!0;const i=n.position.y-ct.H/2,s=Math.abs(e)<=Rn.perfectEps;this.placed.push({mesh:t.mesh,body:n,pattern:t.pattern,y0:n.position.y}),this.floor++,s&&this.perfects++,this.towerTop=i+ct.H,this.towerX=n.position.x,this.falling=null,this.phase="idle",this.spawnTimer=Rn.settleGap,this.onPlace&&this.onPlace({floor:this.floor,perfect:s,dx:e,x:this.towerX,pattern:t.pattern});const o=this.findTopple();o&&this.collapse(o)}findTopple(){const t=this.placed.map(d=>d.body.position.x),e=t.length;if(!e)return null;const n=ct.W/2,i=.02,s=d=>{let u=0;for(let f=d;f<e;f++)u+=t[f];return u/(e-d)},o=(d,u,f)=>{const g=s(d);return g>f?{index:d,dir:1,com:+g.toFixed(3),lo:+u.toFixed(3),hi:+f.toFixed(3)}:g<u?{index:d,dir:-1,com:+g.toFixed(3),lo:+u.toFixed(3),hi:+f.toFixed(3)}:null},a=He.w/2,l=Math.max(t[0]-n,-a)+i,c=Math.min(t[0]+n,a)-i;if(l>=c)return{index:0,dir:t[0]>=0?1:-1,com:+s(0).toFixed(3),lo:+l.toFixed(3),hi:+c.toFixed(3)};const h=o(0,l,c);if(h)return h;for(let d=1;d<e;d++){const u=Math.max(t[d-1]-n,t[d]-n)+i,f=Math.min(t[d-1]+n,t[d]+n)-i;if(u>=f)return{index:d,dir:t[d]>=t[d-1]?1:-1,com:+s(d).toFixed(3),lo:+u.toFixed(3),hi:+f.toFixed(3)};const g=o(d,u,f);if(g)return g}return null}collapse(t){if(!this.running)return;const e=t.dir>=0?1:-1;for(let n=t.index;n<this.placed.length;n++){const i=this.placed[n].body;i.type=lt.DYNAMIC,i.mass=1,i.updateMassProperties(),i.wakeUp();const s=Math.max(0,i.position.y-He.h);i.angularVelocity.set(0,0,-e*(1.6+s*.65)),i.velocity.set(e*(.5+s*.22),0,0)}this.active&&(this.scene.remove(this.active.mesh),this.active=null),this.falling&&(this.debris.push(this.falling),this.falling=null),this.indicator&&(this.indicator.visible=!1),this.running=!1,this.phase="over",this.lastFail={reason:"topple",dir:e,index:t.index,com:t.com,lo:t.lo,hi:t.hi,floor:this.floor},this.onFail&&this.onFail({floor:this.floor,perfects:this.perfects,reason:"topple"})}finishFail(t){this.running&&((this.lastFail==null||this.lastFail.reason!==t)&&(this.lastFail={reason:t,placed:this.placed.map(e=>({x:+e.body.position.x.toFixed(2),y:+e.body.position.y.toFixed(2),y0:+e.y0.toFixed(2),up:+(1-2*(e.body.quaternion.x**2+e.body.quaternion.z**2)).toFixed(3)}))}),this.running=!1,this.phase="over",this.active&&(this.scene.remove(this.active.mesh),this.active=null),this.falling&&(this.debris.push(this.falling),this.falling=null),this.indicator&&(this.indicator.visible=!1),this.onFail&&this.onFail({floor:this.floor,perfects:this.perfects,reason:t}))}syncMeshes(){for(const e of this.placed){const n=e.body;e.mesh.position.set(n.position.x,n.position.y,n.position.z),e.mesh.quaternion.set(n.quaternion.x,n.quaternion.y,n.quaternion.z,n.quaternion.w)}const t=e=>{const n=e.body;e.mesh.position.set(n.position.x,n.position.y,n.position.z),e.mesh.quaternion.set(n.quaternion.x,n.quaternion.y,n.quaternion.z,n.quaternion.w)};this.falling&&t(this.falling);for(let e=this.debris.length-1;e>=0;e--){const n=this.debris[e];t(n),n.body.position.y<-4&&(this.scene.remove(n.mesh),this.debris.splice(e,1))}}}const cu="ddp.settings.v2",HM="ddp.settings.v1",Kr=[{id:"green",name:"绿呢",emoji:"🟩",desc:"清爽绿呢牌桌，经典赌场氛围",sfxDesc:"清脆明亮",bgm:"竹风小调",swatch:"radial-gradient(circle at 32% 28%, #7bd0ad, #3f9879 55%, #1e5a46)",themeColor:"#2f6d53"},{id:"wood",name:"木纹",emoji:"🪵",desc:"温润木纹桌面，慢节奏古风韵味",sfxDesc:"温润木质",bgm:"木韵古筝",swatch:"repeating-linear-gradient(92deg, rgba(0,0,0,.08) 0 2px, transparent 2px 14px), linear-gradient(135deg, #c18b55, #8a5a33 55%, #5a351d)",themeColor:"#5a351d"},{id:"night",name:"深色夜场",emoji:"🌃",desc:"深蓝夜场，霓虹灯下的静谧牌局",sfxDesc:"低沉空灵",bgm:"夜场霓虹",swatch:"radial-gradient(circle at 30% 25%, #5566a8, #232c52 55%, #0c1022)",themeColor:"#0c1022"}],Os=Object.fromEntries(Kr.map(r=>[r.id,r])),Us={theme:"green",bgmEnabled:!1,bgmVolume:.5,sfxVolume:.85,vibrate:!0},Vh=(r,t)=>{const e=Number(r);return Number.isFinite(e)?Math.max(0,Math.min(1,e)):t};function Zr(r){const t=r&&typeof r=="object"?r:{};return{theme:Os[t.theme]?t.theme:Us.theme,bgmEnabled:t.bgmEnabled===void 0?Us.bgmEnabled:!!t.bgmEnabled,bgmVolume:Vh(t.bgmVolume,Us.bgmVolume),sfxVolume:Vh(t.sfxVolume,Us.sfxVolume),vibrate:t.vibrate===void 0?Us.vibrate:!!t.vibrate}}function GM(){try{const r=localStorage.getItem(cu);if(r)return Zr(JSON.parse(r));const t=localStorage.getItem(HM);if(t){const e=Zr(JSON.parse(t));return e.bgmEnabled=!1,hu(e),e}}catch{}return Zr({})}function hu(r){try{localStorage.setItem(cu,JSON.stringify(Zr(r)))}catch{}}const du="ddp.stats.v1",uu=[{id:"match",name:"三消模式",modes:[{key:"easy",label:"简单"},{key:"medium",label:"中等"},{key:"hard",label:"困难"},{key:"custom",label:"自定义"},{key:"endless",label:"无尽模式",endless:!0,scoreOnly:!0}]},{id:"tetris",name:"俄罗斯方块",modes:[{key:"tetris",label:"标准",scoreOnly:!0}]},{id:"game2048",name:"2048",modes:[{key:"game2048",label:"标准",scoreOnly:!0}]},{id:"stack",name:"叠叠高",modes:[{key:"stack",label:"标准",scoreOnly:!0}]},{id:"classic",name:"经典模式",modes:[{key:"classic-easy",label:"简单"},{key:"classic-medium",label:"中等"},{key:"classic-hard",label:"困难"},{key:"classic-easy-timed",label:"简单 · 倒计时",optional:!0},{key:"classic-medium-timed",label:"中等 · 倒计时",optional:!0},{key:"classic-hard-timed",label:"困难 · 倒计时",optional:!0}]},{id:"memory",name:"翻牌玩法",modes:[{key:"memory-easy",label:"简单"},{key:"memory-medium",label:"中等"},{key:"memory-hard",label:"困难"},{key:"memory-easy-timed",label:"简单 · 倒计时",optional:!0},{key:"memory-medium-timed",label:"中等 · 倒计时",optional:!0},{key:"memory-hard-timed",label:"困难 · 倒计时",optional:!0}]}],Rl=uu.flatMap(r=>r.modes.map(t=>t.key)),Pl=()=>({played:0,wins:0,bestTime:null,bestScore:0,matches:0,eliminated:0,coins:0,time:0,tools:0}),Ll=r=>Number.isFinite(Number(r))?Math.max(0,Number(r)):0,rn=r=>Math.round(Ll(r));function VM(r){const t=r&&typeof r=="object"?r:{},e=t.bestTime==null||!Number.isFinite(Number(t.bestTime))||Number(t.bestTime)<=0?null:Number(t.bestTime);return{played:rn(t.played),wins:rn(t.wins),bestTime:e,bestScore:rn(t.bestScore),matches:rn(t.matches),eliminated:rn(t.eliminated),coins:rn(t.coins),time:Ll(t.time),tools:rn(t.tools)}}function WM(){let r={};try{r=JSON.parse(localStorage.getItem(du)||"{}")}catch{r={}}const t=r&&typeof r=="object"&&r.modes&&typeof r.modes=="object"?r.modes:{},e={};for(const n of Rl)e[n]=VM(t[n]);return{modes:e}}function Il(r){try{localStorage.setItem(du,JSON.stringify(r))}catch{}}function qM(){const r={modes:{}};for(const t of Rl)r.modes[t]=Pl();return Il(r),r}function XM(r,t){r.modes[t]||(r.modes[t]=Pl()),r.modes[t].played++,Il(r)}function Wh(r,t,{win:e=!1,elapsed:n=0,score:i=0,matches:s=0,eliminated:o=0,coins:a=0,tools:l=0,bestTimeEligible:c=!0}={}){r.modes[t]||(r.modes[t]=Pl());const h=r.modes[t];e&&h.wins++,e&&c&&n>0&&(h.bestTime==null||n<h.bestTime)&&(h.bestTime=n),i>h.bestScore&&(h.bestScore=i),h.matches+=rn(s),h.eliminated+=rn(o),h.coins+=rn(a),h.time+=Ll(n),h.tools+=rn(l),Il(r)}function $M(r){const t={played:0,wins:0,matches:0,eliminated:0,coins:0,time:0,tools:0,bestScore:0};for(const e of Rl){const n=r.modes[e];n&&(t.played+=n.played,t.wins+=n.wins,t.matches+=n.matches,t.eliminated+=n.eliminated,t.coins+=n.coins,t.time+=n.time,t.tools+=n.tools,n.bestScore>t.bestScore&&(t.bestScore=n.bestScore))}return t}const YM="ddp-bgm",jM=1,lo="tracks";function Dl(){return new Promise((r,t)=>{if(typeof indexedDB>"u"){t(new Error("当前环境不支持 IndexedDB"));return}const e=indexedDB.open(YM,jM);e.onupgradeneeded=()=>{const n=e.result;n.objectStoreNames.contains(lo)||n.createObjectStore(lo,{keyPath:"id"})},e.onsuccess=()=>r(e.result),e.onerror=()=>t(e.error||new Error("打开本地音乐库失败"))})}function Nl(r,t,e){return new Promise((n,i)=>{const s=r.transaction(lo,t),o=s.objectStore(lo);let a;try{a=e(o)}catch(l){i(l);return}s.oncomplete=()=>n(a),s.onerror=()=>i(s.error||new Error("本地音乐库操作失败")),s.onabort=()=>i(s.error||new Error("本地音乐库操作取消"))})}async function KM(){const r=await Dl();try{return(await Nl(r,"readonly",e=>{const n=[],i=e.openCursor();return i.onsuccess=()=>{const s=i.result;s&&(n.push(s.value),s.continue())},n})).sort((e,n)=>(e.addedAt||0)-(n.addedAt||0))}finally{r.close()}}async function ZM(r){const t=await Dl(),e=[];try{const n=Array.from(r||[]);for(let i=0;i<n.length;i++){const s=n[i],o=await s.arrayBuffer(),a={id:`${Date.now()}-${i}-${Math.random().toString(36).slice(2,8)}`,name:s.name||`bgm-${i+1}.mp3`,size:s.size||o.byteLength,type:s.type||"audio/mpeg",addedAt:Date.now()+i,buffer:o};await Nl(t,"readwrite",l=>l.put(a)),e.push(a)}return e}finally{t.close()}}async function JM(r){const t=await Dl();try{await Nl(t,"readwrite",e=>e.delete(r))}finally{t.close()}}const zr="ddp.best.v1";let QM=1;const tb=r=>{const t=Number(r)||0;return t>=1048576?`${(t/1048576).toFixed(1)} MB`:`${Math.max(1,Math.round(t/1024))} KB`};class eb{constructor(t,e,n){var i;this.view=t,this.audio=e,this.boardArea=n,this.matchBoard=new iM(t),this.classicBoard=new cM(t),this.memoryBoard=new vM(t),this.pickups=new yM(t),this.board=this.matchBoard,this.state="menu",this.mode="match",this.locked=!0,this.busy=!1,this.slot=[],this.coins=0,this.free={},this.activeTool=null,this.cfg=null,this.diffKey=null,this.patterns=[],this.region=null,this.total=0,this.elapsed=0,this.toolsUsed=0,this.coinsEarned=0,this.score=0,this.matches=0,this.g2048MaxTile=0,this.game2048Settings=DM(),this.g2048PickerLevel=null,this.g2048SettingsTab="play",this.combo=0,this.comboLeft=0,this.stackPerfect=0,this.stackBest=0,this.comboPop=null,this.timeLeft=0,this.endlessWave=1,this.endlessTarget=0,this.endlessPool=[],this.endlessHidden=.3,this.wavePickupsPending=!1,this.challenge=n_(),this.challengeActive=!1,this.challengeBoost=0,this.selected=null,this.memoryOpen=[],this.memoryBusy=!1,this.setupMode=null,this.tetrisCleared=0,this.tetrisSettings=wM(),this.tetrisSettingsTab="play",this.capturingKey=null,this.resolveTimer=0,this.toastTimer=0,this.pendingStartToast=!1,this.pointer=null,this.pointerDirty=!1,this.down=null,this.lastHud=0,this.customColor=rh[0],this.session=0,this.shufflePending=!1,this.desktop=is(),this.back=Ir(),this.best=wi(zr,{}),this.bestEndless=Number(wi(Qc,{best:0}).best)||0,this.custom=$v(),this.prefs=GM(),this.stats=WM(),this.statsSession=null,this.pendingStats=null,this.bgmTracks=[],this.settingsTab="faces",this.resetStatsArm=!1,this.resetStatsTimer=0,this.dom={app:G("#app"),canvas:G("#scene"),level:G("#hud-level"),timer:G("#hud-timer"),timerPill:(i=G("#hud-timer"))==null?void 0:i.closest(".pill"),scorePill:G("#hud-score"),score:G("#score-count"),coins:G("#coin-count"),remain:G("#remain-count"),kinds:G("#kind-count"),total:G("#total-count"),progress:G("#progress-fill"),slotbar:G("#slotbar"),slots:we("#slotbar .slot"),tools:we("#toolbar .tool"),toolbar:G("#toolbar"),banner:G("#banner"),bannerText:G("#banner-text"),infoLine:G("#board-info .info-line"),toast:G("#toast"),menu:G("#menu"),homeScreen:G("#home-screen"),setupScreen:G("#setup-screen"),setupEmoji:G("#setup-emoji"),setupTitle:G("#setup-title"),setupDesc:G("#setup-desc"),setupExtra:G("#setup-extra"),setupOptions:G("#setup-options"),settings:G("#modal-settings"),statsModal:G("#modal-stats"),statsSummary:G("#stats-summary"),statsGroups:G("#stats-groups"),pause:G("#modal-pause"),result:G("#modal-result"),customModal:G("#modal-custom"),tetrisSettingsModal:G("#modal-tetris-settings"),tetrisSettingsBody:G("#tetris-settings-body"),game2048SettingsModal:G("#modal-game2048-settings"),game2048SettingsBody:G("#game2048-settings-body"),chipGrid:G("#chip-grid"),poolInfo:G("#pool-info"),customLabel:G("#custom-label"),customColors:G("#custom-colors"),backGrid:G("#back-grid")},this.tetris=new IM({boardEl:G("#tetris-board"),wrapEl:G("#tetris-board-wrap"),nextEl:G("#tetris-next-preview"),scoreEl:G("#tetris-score"),kindEl:G("#tetris-kinds"),onClear:s=>this.onTetrisClear(s),onGameOver:s=>this.tetrisOver(s),onPatternsChange:s=>this.onTetrisPatternsChange(s)}),this.game2048=new FM({boardEl:G("#g2048-board"),wrapEl:G("#g2048-board-wrap"),cellsEl:G("#g2048-cells"),tilesEl:G("#g2048-tiles"),scoreEl:G("#g2048-score"),bestEl:G("#g2048-best"),canInput:()=>this.mode==="game2048"&&this.state==="playing",onMove:s=>this.on2048Move(s),onWin:s=>this.on2048Win(s),onGameOver:s=>this.game2048Over(s),onUpdate:()=>this.syncG2048Undo()}),this.stack=new zM(t,{onPlace:s=>this.onStackPlace(s),onFail:s=>this.onStackOver(s)}),t.safeRectFn=()=>{if(this.state==="menu")return{left:24,top:24,right:window.innerWidth-24,bottom:window.innerHeight-24};const s=this.boardArea.getBoundingClientRect();return{left:s.left,top:s.top,right:s.right,bottom:s.bottom}},this.matchBoard.onSettled=()=>this.onSettled(),this.dom.app.classList.add("in-menu"),this.bindUI(),this.renderColorSwatches(),this.applyPrefs(),this.applyTheme(this.prefs.theme,!1),this.applyVersion(),this.updateSoundBtn(),this.initBgmTracks()}applyVersion(){we(".app-version").forEach(t=>t.textContent=`v${Vv}`)}applyPrefs(){this.audio.setSfxVolume(this.prefs.sfxVolume),this.audio.setTheme(this.prefs.theme),this.audio.bgm.setEnabled(this.prefs.bgmEnabled),this.audio.bgm.setVolume(this.prefs.bgmVolume)}savePrefs(){hu(this.prefs)}applyTheme(t,e=!0){const n=Os[t]?t:"green";e&&(this.prefs.theme=n,this.savePrefs()),this.dom.app.classList.remove("theme-green","theme-wood","theme-night"),this.dom.app.classList.add(`theme-${n}`),this.view.setTheme(n),this.audio.setTheme(n);const i=document.querySelector('meta[name="theme-color"]');i&&(i.content=Os[n].themeColor),this.renderThemeCards(),this.updateBgmStatus()}async initBgmTracks(){this.audio.bgm.onChange=()=>{this.updateBgmStatus(),this.syncBgmRows()},this.updateBgmStatus();try{const t=await KM();this.bgmTracks=t.map(e=>this.trackFromRecord(e)),this.audio.bgm.setTracks(this.bgmTracks)}catch{this.bgmTracks=[]}this.renderBgmList(),this.updateBgmStatus()}trackFromRecord(t){var n;const e=new Blob([t.buffer],{type:t.type||"audio/mpeg"});return{id:t.id,name:t.name,size:t.size||((n=t.buffer)==null?void 0:n.byteLength)||0,addedAt:t.addedAt||0,url:URL.createObjectURL(e)}}isTrackPlaying(t){const e=this.audio.bgm;return e.mode==="tracks"&&!!e.currentTrack&&e.currentTrack.id===t.id&&e.enabled}updateBgmStatus(){const t=G("#bgm-now");if(!t)return;const e=this.audio.bgm;let n;if(!e.enabled)n="🔇 背景音乐已关闭";else if(e.tracks.length){const i=e.currentTrack,s=e.index%e.tracks.length;n=`🎵 自定义 BGM：${i?i.name:""}（${s+1}/${e.tracks.length}，列表循环）`}else{const i=Os[this.prefs.theme]||Kr[0];n=`🎵 当前播放主题内置 BGM：《${i.bgm}》· ${i.name}`}t.textContent=n,this.syncBgmRows()}syncBgmRows(){we("#bgm-list .bgm-track").forEach(t=>{const e=this.bgmTracks.find(n=>n.id===t.dataset.id);e&&t.classList.toggle("playing",this.isTrackPlaying(e))})}init(){this.refreshMenu()}statsKey(){const t=this.diffKey||"easy";return this.challengeActive?`${t}-timed`:t}beginStats(){if(!this.diffKey)return;const t=this.statsKey();this.statsSession={key:t},this.pendingStats=null,XM(this.stats,t),this.isStatsOpen()&&this.renderStats()}finishStats(t){var s;if(!this.statsSession||!this.diffKey)return;const e=this.statsSession,n=this.mode==="classic"||this.mode==="memory",i={win:!!t,elapsed:this.elapsed,score:this.score,matches:this.matches,eliminated:this.mode==="tetris"?this.tetrisCleared:this.mode==="game2048"||this.mode==="stack"?0:this.matches*(n?2:3),coins:this.coinsEarned,tools:this.toolsUsed,bestTimeEligible:this.diffKey!=="custom"&&this.mode!=="endless"&&this.mode!=="tetris"&&this.mode!=="game2048"&&this.mode!=="stack"};if(!t&&this.mode==="match"&&this.board.tiles.length>0&&this.slot.length>0){this.pendingStats=i;return}if(!t&&this.mode==="game2048"&&((s=this.game2048)!=null&&s.canUndo())){this.pendingStats=i;return}Wh(this.stats,e.key,i),this.statsSession=null,this.pendingStats=null,this.isStatsOpen()&&this.renderStats()}flushPendingStats(){this.pendingStats&&this.statsSession&&(Wh(this.stats,this.statsSession.key,this.pendingStats),this.statsSession=null,this.pendingStats=null)}isStatsOpen(){return!!this.dom.statsModal&&!this.dom.statsModal.classList.contains("hidden")}openStats(){this.audio.ensure(),this.flushPendingStats(),this.resetStatsArm=!1;const t=G("#btn-reset-stats");t&&(t.textContent="清空统计"),this.renderStats(),this.dom.statsModal.classList.remove("hidden")}closeStats(){this.dom.statsModal.classList.add("hidden")}renderStats(){if(!this.dom.statsSummary||!this.dom.statsGroups)return;const t=this.stats,e=$M(t);this.dom.statsSummary.innerHTML=`
      <div class="stat-card"><span>总局数</span><b>${e.played}</b></div>
      <div class="stat-card"><span>通关次数</span><b>${e.wins}</b></div>
      <div class="stat-card"><span>累计消除</span><b>${e.eliminated}</b></div>
      <div class="stat-card"><span>获得金币</span><b>${e.coins}</b></div>
      <div class="stat-card"><span>累计用时</span><b>${Ee(e.time)}</b></div>
      <div class="stat-card"><span>使用道具</span><b>${e.tools}</b></div>`;let n="";for(const i of uu){const s=i.modes.filter(a=>{var l;return!a.optional||(((l=t.modes[a.key])==null?void 0:l.played)||0)>0});let o="";for(const a of s){const l=t.modes[a.key]||{},c=a.scoreOnly?l.bestScore?`最高分 ${l.bestScore}`:"—":l.bestTime!=null?`最快 ${Ee(l.bestTime)}`:"—",h=a.scoreOnly?"—":String(l.wins||0);o+=`
          <tr>
            <td>${a.label}</td>
            <td>${l.played||0}</td>
            <td>${h}</td>
            <td>${c}</td>
            <td>${l.eliminated||0}</td>
            <td>${l.coins||0}</td>
          </tr>`}n+=`
        <div class="stats-group">
          <h3 class="section-title">${i.name}</h3>
          <div class="stats-table-wrap">
            <table class="stats-table">
              <thead><tr><th>模式</th><th>场次</th><th>通关</th><th>最佳成绩</th><th>消除张数</th><th>金币</th></tr></thead>
              <tbody>${o}</tbody>
            </table>
          </div>
        </div>`}this.dom.statsGroups.innerHTML=n}resetStatsConfirm(){const t=G("#btn-reset-stats");if(!this.resetStatsArm){this.resetStatsArm=!0,t&&(t.textContent="再次点击确认清空"),clearTimeout(this.resetStatsTimer),this.resetStatsTimer=setTimeout(()=>{this.resetStatsArm=!1,t&&(t.textContent="清空统计")},2600);return}this.resetStatsArm=!1,clearTimeout(this.resetStatsTimer),t&&(t.textContent="清空统计"),this.stats=qM(),this.statsSession=null,this.pendingStats=null,this.renderStats(),this.toast("统计数据已清空")}start(t){var l,c,h;const e=Ts(Re());if(e.length===0){this.toast("请先在设置中启用至少一种牌面图案");return}let n,i;if(t.startsWith("classic-")?(n="classic",i=Zc(t)):t.startsWith("memory-")?(n="memory",i=th(t)):t==="tetris"?(n="tetris",i={key:"tetris",name:"俄罗斯方块",emoji:"🧱"}):t==="game2048"?(n="game2048",i={key:"game2048",name:"2048",emoji:"🔢"}):t==="stack"?(n="stack",i={key:"stack",name:"叠叠高",emoji:"🏠"}):t==="endless"?(n="endless",i=Jc()):(n="match",i=t==="custom"?nl(this.custom,e.length):Yo(t)),!i||n==="match"&&!i.kinds)return;if(this.audio.ensure(),n!=="tetris"&&this.tetris.stop(),n!=="game2048"&&this.game2048.stop(),n!=="stack"&&this.stack.stop(),this.session++,this.shufflePending=!1,this.setupMode=null,this.capturingKey=null,this.cfg=i,this.diffKey=t,this.mode=n,this.clearSlotDom(),this.slot=[],this.cancelTool(),clearTimeout(this.resolveTimer),this.coins=i.coins??0,this.free={...i.free||{}},this.toolsUsed=0,this.coinsEarned=0,this.elapsed=0,this.lastHud=0,this.score=0,this.matches=0,this.tetrisCleared=0,this.g2048MaxTile=0,this.stackPerfect=0,this.combo=0,this.comboLeft=0,this.hideCombo(),this.challengeActive=(n==="classic"||n==="memory")&&!!((l=this.challenge[n])!=null&&l.enabled),this.challengeBoost=0,this.timeLeft=n==="endless"?i.timeLimit:this.challengeActive?this.challenge[n].seconds:0,this.flushPendingStats(),this.beginStats(),this.endlessWave=1,this.endlessTarget=0,this.selected=null,this.memoryOpen=[],this.memoryBusy=!1,this.pendingStartToast=!1,this.wavePickupsPending=!1,this.endlessPool=[],this.pickups.clear(),this.matchBoard.clear(),this.classicBoard.clear(),this.memoryBoard.clear(),this.back=Ir(),this.startAspect=window.innerWidth/window.innerHeight,this.desktop=is(),this.dom.menu.classList.add("hidden"),this.dom.pause.classList.add("hidden"),this.dom.result.classList.add("hidden"),this.dom.customModal.classList.add("hidden"),this.dom.tetrisSettingsModal.classList.add("hidden"),this.dom.game2048SettingsModal.classList.add("hidden"),this.dom.settings.classList.add("hidden"),this.dom.statsModal.classList.add("hidden"),this.dom.app.classList.remove("in-menu"),this.dom.app.classList.toggle("mode-classic",n==="classic"),this.dom.app.classList.toggle("mode-memory",n==="memory"),this.dom.app.classList.toggle("mode-endless",n==="endless"),this.dom.app.classList.toggle("mode-tetris",n==="tetris"),this.dom.app.classList.toggle("mode-game2048",n==="game2048"),this.dom.app.classList.toggle("mode-stack",n==="stack"),this.view.setTowerLook(n==="stack"),this.state="playing",n==="tetris"){this.board=this.matchBoard,this.patterns=Ns(this.tetrisSettings,Re()),this.total=0,this.busy=!1,this.locked=!1;const d=!!this.tetrisSettings.grow,u=Math.max(1,Math.min(this.patterns.length,this.tetrisSettings.startKinds||1));this.tetris.start({patterns:this.patterns,grow:d,startKinds:u,growStep:this.tetrisSettings.growStep}),this.updateTetrisKeyHints(),requestAnimationFrame(()=>{this.mode==="tetris"&&this.tetris&&this.tetris.layout()});return}if(n==="game2048"){this.board=this.matchBoard,this.patterns=Gh(this.game2048Settings,Re()),this.total=0,this.busy=!1,this.locked=!1,this.game2048.start({patterns:this.patterns,best:((c=this.stats.modes.game2048)==null?void 0:c.bestScore)||0,undoCount:this.game2048Settings.undoCount}),requestAnimationFrame(()=>{this.mode==="game2048"&&this.game2048&&this.game2048.layout()});return}if(n==="stack"){this.board=this.matchBoard,this.patterns=e.slice(0,il),this.total=0,this.busy=!1,this.locked=!1,this.stackBest=((h=this.stats.modes.stack)==null?void 0:h.bestScore)||0,this.stack.start({patterns:this.patterns,atlas:Rs(this.patterns,this.back),best:this.stackBest}),this.updateStackHud(),requestAnimationFrame(()=>{this.mode==="stack"&&this.stack&&this.stack.layout()});return}if(n==="classic"){this.board=this.classicBoard,this.classicBoard.paused=!1;const d=Math.floor(i.total/2),u=Math.max(1,Math.min(i.kinds,d,e.length)),f=e.slice(0,u);this.patterns=f,this.total=i.total,this.classicBoard.setAtlas(Rs(f,this.back)),this.region=this.view.computeLayoutRegion(i.cols*ct.W,i.rows*ct.D,i.layers*ct.H),this.classicBoard.build(i,f,this.region),this.busy=!1,this.locked=!1,this.dom.level.textContent=i.name,this.updateHud(),this.updateInfo(),this.updateTools(),this.updateTimerText(),this.toast("点击没被压住的牌放入候选区，两张相同即消除");return}if(n==="memory"){this.board=this.memoryBoard,this.memoryBoard.paused=!1;const d=i.total,u=i.pairs,f=Math.max(1,Math.min(u,e.length)),g=e.slice(0,f);this.patterns=g,this.total=d,this.memoryBoard.setAtlas(Rs(g,this.back));const v=kh(i);this.region=this.view.computeLayoutRegion(v.width,v.depth,i.layers.length*ct.H),this.memoryBoard.build(i,g,this.region),this.busy=!1,this.locked=!1,this.dom.level.textContent=i.name,this.updateHud(),this.updateInfo(),this.updateTools(),this.updateTimerText(),this.toast("翻开两张相同的牌即可消除，被上层压住的牌不能翻");return}if(this.board=this.matchBoard,this.matchBoard.paused=!1,n==="endless"){this.endlessPool=e.slice(0,il),this.matchBoard.setAtlas(Rs(this.endlessPool,this.back)),this.endlessWave=1,this.endlessTarget=this.endlessWaveSize(1);const d=this.prepareEndlessWave();this.region=this.endlessRegion(),this.matchBoard.setRegion(this.region);const u=this.buildEndlessWave(this.endlessTarget,d);this.total=u.length,this.busy=!0,this.locked=!0,this.pendingStartToast=!0,this.wavePickupsPending=!0,this.dom.level.textContent="无尽 · 第1波",this.updateHud(),this.updateInfo(),this.updateTools(),this.updateTimerText(),this.matchBoard.spawnBatches(u,this.region);return}const s=Math.min(i.kinds,e.length),o=e.slice(0,s);this.patterns=o,this.matchBoard.setAtlas(Rs(o,this.back)),this.total=s*i.perKind,this.region=this.view.computeRegion(this.total*ct.W*ct.D/i.density,i.stackH),this.matchBoard.setRegion(this.region);const a=[];for(const d of o)for(let u=0;u<i.perKind;u++)a.push({pattern:d,faceDown:Math.random()<i.hidden});Ts(a),this.busy=!0,this.locked=!0,this.pendingStartToast=!0,this.dom.level.textContent=t==="custom"?i.name:`三消 · ${i.name}`,this.updateHud(),this.updateInfo(),this.updateTools(),this.updateTimerText(),this.matchBoard.spawnBatches(a,this.region),t==="custom"&&s<(i.requestedKinds??s)?this.toast(`可用图案只有 ${s} 种，已按 ${s} 种调整`):s<i.kinds&&this.toast(`可用图案只有 ${s} 种，本局使用 ${s} 种`)}endlessWaveSize(t){const e=this.cfg,n=Math.max(0,t-1),i=e.wave+n*(e.waveGrowth??0)+n*n*(e.waveAccel??0),s=e.waveMax??e.wave;return Math.min(s,Math.round(i/3)*3)}endlessStackH(){const t=this.cfg,e=t.waveMax??t.wave,n=t.stackHMax??t.stackH;if(e<=t.wave)return t.stackH;const i=Math.min(1,Math.max(0,(this.endlessTarget-t.wave)/(e-t.wave)));return t.stackH+(n-t.stackH)*i}endlessAreaScale(t){const e=this.cfg,n=e.waveAreaBoost??.06,i=e.waveAreaBoostMax??.6;return 1+Math.min(i,Math.max(0,t-1)*n)}endlessRegion(){const t=this.cfg,n=(this.endlessTarget+jc+2)*ct.W*ct.D/t.density*this.endlessAreaScale(this.endlessWave);return this.view.computeRegion(n,this.endlessStackH())}endlessWaveHidden(t){const e=this.cfg,n=e.hidden??.3,i=Math.min(.18,Math.max(0,t-1)*.015),s=e.hiddenMin??.15,o=e.hiddenMax??.55;return Math.max(s,Math.min(o,n+i+Ge(-.08,.08)))}endlessWaveKinds(t){const e=this.cfg,n=this.endlessPool.length?this.endlessPool:Re();if(!n.length)return 0;const i=e.kinds??12,s=Math.min(4,Math.floor(Math.max(0,t-1)/2)),o=Math.floor(Ge(-3,4)),a=e.kindsMin??5,l=e.kindsMax??18,c=Math.max(a,Math.min(l,i+s+o));return Math.min(c,n.length)}prepareEndlessWave(){this.endlessHidden=this.endlessWaveHidden(this.endlessWave);const t=this.endlessPool.length?this.endlessPool:Re(),e=this.endlessWaveKinds(this.endlessWave),n=Ts([...t]).slice(0,e);return this.patterns=n,n}buildEndlessWave(t=this.cfg.wave,e=this.patterns){const n=this.endlessHidden??this.cfg.hidden,i=[],s=new Map;for(const a of this.slot)s.set(a.pattern,(s.get(a.pattern)||0)+1);for(const[a,l]of s)for(let c=l;c<3;c++)i.push({pattern:a,faceDown:Math.random()<n});const o=e&&e.length?e:this.patterns.length?this.patterns:Re();for(;i.length+3<=t;){const a=Ld(o);for(let l=0;l<3;l++)i.push({pattern:a,faceDown:Math.random()<n})}return Ts(i),i}refillWave(){this.endlessWave++,this.endlessTarget=this.endlessWaveSize(this.endlessWave);const t=this.prepareEndlessWave(),e=this.buildEndlessWave(this.endlessTarget,t);this.total=e.length,this.busy=!0,this.locked=!0,this.pendingStartToast=!1,this.cancelTool(),this.matchBoard.setHovered(null),this.pickups.clear(),this.region=this.endlessRegion(),this.matchBoard.setRegion(this.region),this.matchBoard.spawnBatches(e,this.region),this.wavePickupsPending=!0,this.dom.level.textContent=`无尽 · 第${this.endlessWave}波`,this.updateInfo(),this.toast(`第 ${this.endlessWave} 波来了 · ${e.length} 张 · 盖牌 ${Math.round((this.endlessHidden??.3)*100)}%`)}onSettled(){!this.busy||this.shufflePending||(this.busy=!1,this.locked=!1,this.updateInfo(),this.state==="playing"&&this.mode==="endless"&&this.wavePickupsPending&&(this.wavePickupsPending=!1,this.pickups.spawn(this.region,this.matchBoard.tiles,this.endlessWave)),this.state==="playing"&&this.pendingStartToast&&(this.pendingStartToast=!1,this.toast("全部落定，点击牌面开始")))}pause(){this.state==="playing"&&(this.state="paused",this.board.paused=!0,this.stack&&(this.stack.paused=!0),this.cancelTool(),this.dom.pause.classList.remove("hidden"))}resume(){this.state==="paused"&&(this.state="playing",this.board.paused=!1,this.stack&&(this.stack.paused=!1),this.dom.pause.classList.add("hidden"))}restart(){this.start(this.diffKey||"easy")}tetrisInput(t){if(this.mode!=="tetris"||this.state!=="playing")return;const n={left:"moveLeft",right:"moveRight",down:"softDrop",up:"hardDrop",rotate:"rotate"}[t];if(!n)return;this.tetris[n]()!==!1&&this.vibrate(6)}onTetrisClear(t){this.audio.play("match"),this.vibrate(22),t.chain>1&&this.toast(`连消 ×${t.chain}！+${t.points} 分`,900)}tetrisOver(t){this.mode!=="tetris"||this.state!=="playing"||(this.state="over",this.locked=!0,this.cancelTool(),this.score=t.score,this.matches=t.groups,this.tetrisCleared=t.cleared,this.audio.play("fail"),this.vibrate([50,40,80]),this.finishStats(!1),this.showResult(!1,`方块堆到顶了！本局得分 ${this.score}`,"🧱 游戏结束"))}game2048Input(t){this.mode!=="game2048"||this.state!=="playing"||this.game2048.move(t)}on2048Move(t){t&&(t.points>0?(this.audio.play("impact"),t.maxMerged>=256&&this.audio.play("coin"),this.vibrate(t.merges>1?[12,22,12]:14)):this.vibrate(3))}on2048Win(){this.audio.play("coin"),this.vibrate(30),this.toast("🎉 合成 2048！可以继续挑战更高分",1800)}game2048Over(t){var n;if(this.mode!=="game2048"||this.state!=="playing")return;this.state="over",this.locked=!0,this.cancelTool(),this.score=t.score,this.matches=t.merges||0,this.g2048MaxTile=t.maxTile||0,this.audio.play("fail"),this.vibrate([50,40,80]),this.finishStats(!1);const e=Math.max(((n=this.stats.modes.game2048)==null?void 0:n.bestScore)||0,this.score);this.game2048.setBest(e),this.showResult(!1,`棋盘已满，无法继续合成了！本局得分 ${this.score}`,"😢 无法合成")}game2048Undo(){this.mode!=="game2048"||!this.game2048||this.state!=="playing"&&this.state!=="over"||this.game2048.undo()&&(this.state==="over"&&(this.pendingStats=null,this.state="playing",this.locked=!1,this.dom.result.classList.add("hidden")),this.audio.play("tool"),this.vibrate(10),this.syncG2048Undo())}syncG2048Undo(){const t=this.game2048;if(!t)return;const e=G("#g2048-undo");e&&(e.classList.toggle("hidden",!(t.undoLimit>0)),e.disabled=!t.canUndo(),e.innerHTML=`↩ 撤销 <b>${t.undoLeft}</b>`,e.title=`撤销上一步（剩余 ${t.undoLeft} 次，Z）`);const n=G("#btn-g2048-undo");if(n){const i=this.mode==="game2048"&&this.state==="over"&&t.undoLimit>0&&t.undoLeft>0&&t.history.length>0;n.classList.toggle("hidden",!i),n.disabled=!t.canUndo(),n.textContent=`↩ 撤销上一步（剩 ${t.undoLeft} 次）`}}renderG2048Setup(t){var n;const e=((n=this.stats.modes.game2048)==null?void 0:n.bestScore)||0;t.className="setup-options",t.innerHTML=`
      <div class="setup-panel g2048-setup">
        <ul class="setup-rules">
          <li>🎮 滑动屏幕或按 <b>← ↑ ↓ → / WASD</b>，所有牌一起移动；相同数值的两张牌相撞后合成为翻倍的新牌</li>
          <li>↩️ 走错一步可以撤销，回到上一步移动前的棋盘；每局可撤销次数在「⚙ 游戏设置 → 游戏玩法」里调整（默认 ${$s} 次）</li>
          <li>✨ 每次有效移动后会随机出现一张新牌（2 或 4）；棋盘填满且相邻没有相同数值时游戏结束</li>
          <li>🏆 合成到 <b>2048</b> 会提示达成，可继续挑战更高分；历史最高分：<b>${e>0?e:"尚无"}</b></li>
        </ul>
        <div id="g2048-setup-summary" class="g2048-setup-summary"></div>
        <div class="g2048-setup-actions">
          <button id="btn-g2048-settings" class="btn" type="button">⚙ 游戏设置</button>
          <button class="btn primary setup-start" data-start-g2048 type="button">▶ 开始游戏</button>
        </div>
      </div>`,G("#btn-g2048-settings",t).onclick=()=>this.openG2048Settings(),t.querySelector("[data-start-g2048]").onclick=()=>this.start("game2048"),this.syncG2048Setup()}syncG2048Setup(){const t=G("#g2048-setup-summary");if(!t)return;const e=Re(),n=e.length<ti?`当前启用 ${e.length} 种牌面，不足 ${ti} 个等级时会循环使用`:`当前启用 ${e.length} 种牌面`,i=this.game2048Settings.undoCount;t.textContent=`当前设置：每局可撤销 ${i>0?`${i} 次`:"0 次（已关闭）"} · ${ti} 个等级（2 ~ 4096）各自对应牌面图案 · ${n}`}openG2048Settings(){this.g2048PickerLevel=null,this.g2048SettingsTab="play",this.renderG2048SettingsModal(),this.dom.game2048SettingsModal.classList.remove("hidden");const t=this.dom.game2048SettingsModal.querySelector(".panel");t&&(t.scrollTop=0),this.syncG2048Setup()}closeG2048Settings(t=!1){this.g2048PickerLevel=null,this.dom.game2048SettingsModal.classList.add("hidden"),this.syncG2048Setup(),t&&(this.audio.play("pick"),this.toast("2048 设置已保存",1400))}commitG2048Settings(t){this.game2048Settings=Cl({...this.game2048Settings,...t}),NM(this.game2048Settings),this.syncG2048Setup()}switchG2048SettingsTab(t){if(t!=="play"&&t!=="levels")return;this.g2048SettingsTab=t;const e=this.dom.game2048SettingsBody;if(!e)return;we(".g2048-tabs .settings-tab",e).forEach(i=>i.classList.toggle("on",i.dataset.gtab===t)),we("[data-gpane]",e).forEach(i=>i.classList.toggle("hidden",i.dataset.gpane!==t));const n=this.dom.game2048SettingsModal.querySelector(".panel");n&&(n.scrollTop=0)}g2048CurrentPatterns(){return Gh(this.game2048Settings,Re())}renderG2048SettingsModal(){const t=this.dom.game2048SettingsBody;if(!t)return;const e=Re(),n=this.g2048CurrentPatterns(),i=this.g2048PickerLevel,s=i!=null&&i>=0&&i<ti,o=this.game2048Settings.undoCount;if(s){const a=oo[i],l=n[i];t.innerHTML=`
        <div class="g2048-picker-head">
          <button id="btn-g2048-picker-back" class="btn small" type="button">← 返回等级列表</button>
          <span>为 <b>${a}</b> 选择牌面图案</span>
        </div>
        <div id="g2048-picker-grid" class="chip-grid g2048-picker-grid"></div>
        <p class="g2048-settings-tip">点击任意牌面即可设置为「${a}」的图案，并自动返回等级列表；当前图案带金色描边。</p>
        <div class="tetris-modal-foot">
          <button id="btn-g2048-reset" class="btn" type="button">恢复默认图案</button>
          <button id="btn-g2048-save" class="btn primary" type="button">保存设置</button>
        </div>`;const c=G("#g2048-picker-grid",t);e.length||(c.innerHTML='<p class="tetris-pool-empty">当前没有启用的牌面，请先在「⚙ 设置 → 牌面」中启用至少一种。</p>');for(const h of e){const d=document.createElement("button");d.type="button",d.className="chip"+(l&&h.id===l.id?" picked":""),d.dataset.pid=h.id,d.title=h.label,d.style.backgroundImage=`url(${_i(h)})`,d.onclick=()=>{const u=this.g2048CurrentPatterns().map(f=>f.id);u[i]=h.id,this.commitG2048Settings({patterns:u}),this.g2048PickerLevel=null,this.renderG2048SettingsModal()},c.appendChild(d)}G("#btn-g2048-picker-back",t).onclick=()=>{this.g2048PickerLevel=null,this.renderG2048SettingsModal()}}else{const a=this.g2048SettingsTab==="levels"?"levels":"play";t.innerHTML=`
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
                <input id="g2048-undo-count" type="number" min="0" max="${ao}" step="1" inputmode="numeric" value="${o}" />
                <em>次</em>
              </label>
            </div>
            <p class="tetris-opt-tip">设为 0 即关闭撤销。游戏中点右上角「↩ 撤销」或按 <b>Z</b>（Ctrl+Z 也可以）可回到上一步移动前的棋盘与分数，上一步随机出现的新牌也会一并去掉；每撤销一次消耗 1 次机会，不会返还。没有撤销次数时游戏结束即结算。</p>
          </section>
        </div>

        <div class="tetris-tab-pane${a==="levels"?"":" hidden"}" data-gpane="levels">
          <p class="g2048-settings-tip">点击任意等级卡片可以更换该等级对应的牌面图案；相同等级（数值）的牌才会相合并，建议不同等级使用不同图案。${e.length<ti?` 当前只启用了 ${e.length} 种牌面，未单独设置的等级会循环使用。`:""}</p>
          <div id="g2048-level-grid" class="g2048-level-grid"></div>
        </div>

        <div class="tetris-modal-foot">
          <button id="btn-g2048-reset" class="btn" type="button">恢复默认设置</button>
          <button id="btn-g2048-save" class="btn primary" type="button">保存设置</button>
        </div>`,we(".g2048-tabs .settings-tab",t).forEach(h=>{h.onclick=()=>this.switchG2048SettingsTab(h.dataset.gtab)});const l=G("#g2048-undo-count",t);l.onchange=()=>{const h=Number(l.value),d=Number.isFinite(h)&&l.value!==""?Math.max(0,Math.min(ao,Math.round(h))):this.game2048Settings.undoCount;this.commitG2048Settings({undoCount:d}),l.value=String(this.game2048Settings.undoCount);const u=G("#g2048-undo-note",t);u&&(u.textContent=`每局可撤销 ${this.game2048Settings.undoCount} 次`)};const c=G("#g2048-level-grid",t);oo.forEach((h,d)=>{const u=n[d],f=document.createElement("button");f.type="button",f.className="g2048-level-card",f.dataset.level=String(d),f.innerHTML=`
          <span class="g2048-level-value">${h}</span>
          <span class="g2048-level-chip" style="background-image:url(${u?_i(u):""})"></span>
          <span class="g2048-level-edit">更换 ›</span>`,f.onclick=()=>{this.g2048PickerLevel=d,this.renderG2048SettingsModal()},c.appendChild(f)})}G("#btn-g2048-reset",t).onclick=()=>{this.g2048PickerLevel=null,this.commitG2048Settings(s?{patterns:null}:{patterns:null,undoCount:lu.undoCount}),this.renderG2048SettingsModal(),this.toast(s?"已恢复 2048 默认图案":"已恢复 2048 默认设置",1400)},G("#btn-g2048-save",t).onclick=()=>this.closeG2048Settings(!0)}syncG2048SettingsIfOpen(){this.dom.game2048SettingsModal&&!this.dom.game2048SettingsModal.classList.contains("hidden")&&this.renderG2048SettingsModal()}renderStackSetup(t){var n;const e=((n=this.stats.modes.stack)==null?void 0:n.bestScore)||0;t.className="setup-options",t.innerHTML=`
      <div class="setup-panel">
        <ul class="setup-rules">
          <li>🏠 牌会在塔顶上方<b>左右来回移动</b>，点击屏幕（或按 <b>空格 / ↓ / 回车</b>）让它落下</li>
          <li>🧱 稳稳定在上一层上就多一层楼；偏移太多会从边缘滑下去，房子就塌了</li>
          <li>✨ 与下一层对齐得越准越稳，几乎完全对齐会提示「完美对齐」；楼越高，牌移动得越快</li>
          <li>🏆 比较搭建层数 · 历史最高：<b>${e>0?`${e} 层`:"尚无"}</b></li>
        </ul>
        <button class="btn primary setup-start" data-start-stack type="button">▶ 开始搭房子</button>
      </div>`,t.querySelector("[data-start-stack]").onclick=()=>this.start("stack")}updateStackHud(){const t=G("#stack-score"),e=G("#stack-best");t&&(t.textContent=String(this.score||0)),e&&(e.textContent=String(Math.max(this.stackBest||0,this.score||0)))}stackDrop(){this.mode!=="stack"||this.state!=="playing"||this.stack.drop()&&this.vibrate(10)}onStackPlace(t){this.mode!=="stack"||this.state!=="playing"||(this.score=t.floor,this.matches=t.floor,t.perfect&&this.stackPerfect++,this.audio.play(t.perfect?"coin":"impact"),this.vibrate(t.perfect?[12,22,12]:16),t.perfect&&this.showStackPerfect(),this.updateStackHud())}showStackPerfect(){const t=this.stack.placed,e=t[t.length-1];if(!e)return;const n=this.view.screenPositionOf(e.mesh),i=qt("div","stack-perfect-pop","✨ 完美对齐");i.style.left=`${n.x}px`,i.style.top=`${n.y-58}px`,this.dom.app.appendChild(i),setTimeout(()=>i.remove(),950)}onStackOver(t){if(this.mode!=="stack"||this.state!=="playing")return;this.state="over",this.locked=!0,this.cancelTool(),this.score=t.floor||0,this.matches=t.floor||0,this.stackPerfect=t.perfects||0;const e=t.reason==="topple";this.audio.play("fail"),e?(this.vibrate([60,50,90]),this.dom.canvas.classList.remove("stack-shake"),this.dom.canvas.offsetWidth,this.dom.canvas.classList.add("stack-shake"),clearTimeout(this.stackShakeTimer),this.stackShakeTimer=setTimeout(()=>this.dom.canvas.classList.remove("stack-shake"),520)):this.vibrate([50,40,80]),this.finishStats(!1),this.updateStackHud();const n=e?`重心歪了，房子倒啦！共搭了 ${this.score} 层`:`这张牌没稳住，从边缘滑下去了！共搭了 ${this.score} 层`,i=this.session;clearTimeout(this.stackResultTimer),this.stackResultTimer=setTimeout(()=>{i!==this.session||this.mode!=="stack"||this.showResult(!1,n,"🏠 房子塌了")},e?1100:650)}onResizeSettled(){const t=window.innerWidth/window.innerHeight,e=is();if(!(!(this.startAspect&&Math.abs(t/this.startAspect-1)>.3)&&e===this.desktop)&&(this.startAspect=t,this.desktop=e,!(this.state!=="playing"||this.busy))){if(this.mode==="stack"){this.stack.layout();return}if(this.mode==="tetris"){this.tetris.layout();return}if(this.mode==="game2048"){this.game2048.layout();return}if(this.mode==="classic"){this.region=this.view.computeLayoutRegion(this.cfg.cols*ct.W,this.cfg.rows*ct.D,this.cfg.layers*ct.H),this.classicBoard.relayout(this.region);return}if(this.mode==="memory"){const i=kh(this.cfg);this.region=this.view.computeLayoutRegion(i.width,i.depth,this.cfg.layers.length*ct.H),this.memoryBoard.relayout(this.region);return}this.board.tiles.length>0&&this.redrop()}}redrop(){const t=this.board.tiles.map(e=>({pattern:e.pattern,faceDown:this.board.isFaceDown(e)}));this.cancelTool(),this.busy=!0,this.locked=!0,this.mode==="endless"?(this.region=this.endlessRegion(),this.pickups.clear(),this.wavePickupsPending=!0):this.region=this.view.computeRegion(this.total*ct.W*ct.D/this.cfg.density,this.cfg.stackH),this.board.clear(),this.board.setRegion(this.region),this.board.spawnBatches(t,this.region,{batches:1}),this.toast("窗口尺寸变化，重新落牌")}toMenu(){this.flushPendingStats(),this.tetris&&this.tetris.stop(),this.game2048&&this.game2048.stop(),this.stack&&this.stack.stop(),this.view.setTowerLook(!1),this.hideCombo(),this.session++,this.shufflePending=!1,this.state="menu",this.mode="match",this.locked=!0,this.busy=!1,this.matchBoard.paused=!1,this.classicBoard.paused=!1,this.memoryBoard.paused=!1,this.cancelTool(),this.clearSlotDom(),this.slot=[],this.selected=null,this.memoryOpen=[],this.memoryBusy=!1,this.pickups.clear(),this.wavePickupsPending=!1,this.matchBoard.clear(),this.classicBoard.clear(),this.memoryBoard.clear(),this.board=this.matchBoard,this.dom.app.classList.remove("mode-classic","mode-endless","mode-memory","mode-tetris","mode-game2048","mode-stack"),this.dom.app.classList.add("in-menu"),this.dom.pause.classList.add("hidden"),this.dom.result.classList.add("hidden"),this.dom.customModal.classList.add("hidden"),this.dom.tetrisSettingsModal.classList.add("hidden"),this.dom.game2048SettingsModal.classList.add("hidden"),this.dom.settings.classList.add("hidden"),this.dom.statsModal.classList.add("hidden"),this.statsSession=null,this.pendingStats=null,this.backHome(),this.dom.menu.classList.remove("hidden"),this.refreshMenu()}update(t,e){if(this.mode==="stack"){this.state==="playing"&&(this.elapsed+=t),(this.state==="playing"||this.state==="over")&&this.stack.update(t);return}if(this.mode==="tetris"){this.state==="playing"&&(this.elapsed+=t,this.tetris.update(t));return}if(this.mode==="game2048"){this.state==="playing"&&(this.elapsed+=t);return}this.state==="playing"&&this.comboLeft>0&&(this.comboLeft-=t,this.comboLeft<=0&&(this.comboLeft=0,this.combo=0,this.hideCombo())),this.board.update(t,e),this.pickups.update(t,e);const n=this.state==="playing"&&!this.locked&&!this.busy;if(n&&this.pointerDirty&&this.pointer){this.pointerDirty=!1;const i=this.mode==="endless"?this.pickups.pick(this.pointer.x,this.pointer.y):null;if(this.pickups.setHovered(i),i)this.board.setHovered(null),this.dom.canvas.classList.add("hover");else{const s=this.board.pick(this.pointer.x,this.pointer.y);let o=s;this.mode==="classic"?o=s&&this.classicBoard.isFree(s):this.mode==="memory"&&(o=s&&s.faceDown&&s.state==="down"&&!this.memoryBusy&&this.memoryBoard.isFree(s)),this.board.setHovered(o?s:null),this.dom.canvas.classList.toggle("hover",!!o)}}else n||(this.board.hovered&&this.board.setHovered(null),this.pickups.hovered&&this.pickups.setHovered(null),this.dom.canvas.classList.remove("hover"));if(this.state==="playing"){if(this.elapsed+=t,this.mode==="endless"){if(this.timeLeft-=t,this.timeLeft<=0){this.timeLeft=0,this.updateTimerText(),this.endlessOver();return}}else if(this.challengeActive&&(this.challengeBoost>0?(this.challengeBoost=Math.max(0,this.challengeBoost-t),this.timeLeft-=t*t_):this.timeLeft-=t,this.timeLeft<=0)){this.timeLeft=0,this.updateTimerText(),this.challengeOver();return}e-this.lastHud>300&&(this.lastHud=e,this.updateTimerText(),this.busy&&this.updateInfo())}}onTap(t,e){if(this.state!=="playing"||this.locked||this.busy)return;if(this.mode==="stack"){this.stackDrop();return}if(this.mode==="endless"){const i=this.pickups.pick(t,e);if(i){this.collectPickup(i);return}}if(this.mode==="classic"){this.onClassicTap(t,e);return}if(this.mode==="memory"){this.onMemoryTap(t,e);return}const n=this.board.pick(t,e);if(!n){this.activeTool&&this.cancelTool();return}if(this.activeTool==="eliminate"){this.doEliminate(n);return}this.pick(n)}collectPickup(t){if(this.state!=="playing"||!t)return;const e=this.view.screenPositionOf(t.sprite);this.pickups.remove(t),this.vibrate(15),t.kind==="coin"?(this.addCoins(t.value,e),this.toast(`拾取金币 +${t.value}`)):(this.free[t.key]=(this.free[t.key]||0)+1,this.audio.play("tool"),this.updateTools(),this.toast(`拾取道具：${ji[t.key].name} +1`))}onClassicTap(t,e){if(this.state!=="playing"||this.locked||this.busy)return;const n=this.classicBoard.pick(t,e);n&&this.takeClassicTile(n)}takeClassicTile(t){if(this.state!=="playing"||this.locked||this.busy)return!1;const e=this.classicBoard;if(!e.isFree(t))return this.audio.play("error"),this.challengeActive?this.challengeMistake("点错了！倒计时加快"):(this.vibrate(30),this.toast("这张牌被上层的牌压住了")),!1;const n=this.view.screenPositionOf(t.mesh),i=this.view.projectedTileWidth(t.mesh);return e.removeTile(t),this.addSlotEntry(t.pattern,n,i,!1),this.audio.play("pick"),this.vibrate(8),this.resolveClassicPairs(),this.updateInfo(),e.tiles.length===0&&this.slot.length===0?(this.classicWin(),!0):(this.slot.length>=jv&&this.classicOver(),!0)}findClassicPair(){const t=new Map;for(const e of this.slot){const n=t.get(e.pattern.id);if(n)return[n,e];t.set(e.pattern.id,e)}return null}resolveClassicPairs(){let t,e=!1;for(;t=this.findClassicPair();){e=!0;const n=this.registerCombo();for(const i of t)this.popEntry(i);this.matches++,this.audio.play("match",{combo:n})}return e&&(this.vibrate(22),this.updateInfo()),e}classicOver(){this.state==="playing"&&(this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("fail"),this.vibrate([50,40,80]),this.finishStats(!1),this.showResult(!1,"候选区放满了，没能凑出两张相同图案","😢 候选区满了"))}classicWin(){if(this.state!=="playing")return;this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("win"),this.vibrate([20,40,20,40,60]),this.finishStats(!0);const t=this.best[this.diffKey];(t==null||this.elapsed<t)&&(this.best[this.diffKey]=this.elapsed,zn(zr,this.best)),this.showResult(!0,`用时 ${Ee(this.elapsed)}`,"🎉 全部消除！")}onMemoryTap(t,e){if(this.state!=="playing"||this.locked||this.busy||this.memoryBusy)return;const n=this.memoryBoard.pick(t,e);!n||!n.faceDown||n.state!=="down"||this.flipMemoryTile(n)}flipMemoryTile(t){if(this.state!=="playing"||this.locked||this.busy||this.memoryBusy||!t||!t.faceDown||t.state!=="down")return;const e=this.memoryBoard;if(!e.isFree(t)){this.audio.play("error"),this.challengeActive?this.challengeMistake("点错了！倒计时加快"):(this.vibrate(30),this.toast("这张牌被上层的牌压住了"));return}const n=this.session;if(t.state="up",e.flipTile(t,!0,performance.now()),this.audio.play("flip"),this.vibrate(8),this.memoryOpen.push(t),this.memoryOpen.length<2)return;const[i,s]=this.memoryOpen;this.memoryOpen=[],i.pattern.id===s.pattern.id?(this.memoryBusy=!0,setTimeout(()=>{if(n!==this.session)return;e.removePair(i,s),this.matches++,this.memoryBusy=!1;const o=this.registerCombo();this.audio.play("match",{combo:o}),this.vibrate(22),this.updateInfo(),e.tiles.length===0&&this.memoryWin()},360)):(this.memoryBusy=!0,this.challengeActive?this.challengeMistake("翻错了！倒计时加快"):this.vibrate(20),setTimeout(()=>{n===this.session&&(i.state="down",s.state="down",e.flipTile(i,!1,performance.now()),e.flipTile(s,!1,performance.now()),this.audio.play("flip"))},640),setTimeout(()=>{n===this.session&&(this.memoryBusy=!1)},960))}memoryWin(){if(this.state!=="playing")return;this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("win"),this.vibrate([20,40,20,40,60]),this.finishStats(!0);const t=this.best[this.diffKey];(t==null||this.elapsed<t)&&(this.best[this.diffKey]=this.elapsed,zn(zr,this.best)),this.showResult(!0,`用时 ${Ee(this.elapsed)}`,"🎉 全部配对成功！")}slotPoints(){const t=this.dom.slotbar.getBoundingClientRect();return this.dom.slots.map(e=>{const n=e.getBoundingClientRect(),i=n.width-10;return{x:n.left-t.left+n.width/2,y:n.top-t.top+n.height/2,w:i,h:i/.75}})}makeTileEl(t,e,n=!1){const i=qt("div","slot-tile"+(n?" ghost":"")),s=qt("div","zoom"),o=qt("div","flip"+(e?" down":"")),a=qt("div","face front");a.style.backgroundImage=`url(${_i(t)})`;const l=qt("div","face back");return l.style.backgroundImage=`url(${dh(this.back||Ir())})`,o.append(a,l),s.append(o),i.append(s),i}setTileTransform(t,e,n,i,s){t.style.width=`${i}px`,t.style.height=`${s}px`,t.style.transform=`translate(${e}px, ${n}px)`}launchTile(t,e,n,i,s,o={x:0,y:0}){const a=e.x-o.x-i.w/2,l=e.y-o.y-i.h/2;this.setTileTransform(t,a,l,i.w,i.h),t.firstChild.style.transform=`scale(${Math.max(.5,n/i.w)})`,t.classList.add("no-anim"),t.getBoundingClientRect(),t.classList.remove("no-anim"),this.setTileTransform(t,i.x-o.x-i.w/2,i.y-o.y-i.h/2,i.w,i.h),t.firstChild.style.transform="scale(1)",s&&t.querySelector(".flip").classList.remove("down")}layoutSlot(){const t=this.slotPoints();this.slot.forEach((e,n)=>{const i=t[Math.min(n,t.length-1)];this.setTileTransform(e.el,i.x-i.w/2,i.y-i.h/2,i.w,i.h),e.el.style.zIndex=10+n})}clearSlotDom(){this.dom.slotbar.querySelectorAll(".slot-tile").forEach(t=>t.remove())}pick(t){const e=this.board.isFaceDown(t),n=this.view.screenPositionOf(t.mesh),i=this.view.projectedTileWidth(t.mesh);if(this.audio.play("pick"),this.vibrate(8),this.board.removeTile(t),this.resolveTriplesNow(),this.addSlotEntry(t.pattern,n,i,e),this.updateInfo(),this.findTriple()){this.scheduleResolve();return}if(this.slot.length>=jc){this.locked=!0;const s=this.session;setTimeout(()=>{s===this.session&&this.gameOver("full")},450);return}this.afterChange()}addSlotEntry(t,e,n,i){const s={uid:QM++,pattern:t,el:null};let o=this.slot.length;for(let c=this.slot.length-1;c>=0;c--)if(this.slot[c].pattern.id===t.id){o=c+1;break}this.slot.splice(o,0,s);const a=this.slotPoints(),l=a[Math.min(o,a.length-1)];return s.el=this.makeTileEl(t,i),s.el.addEventListener("click",()=>this.onSlotClick(s)),this.dom.slotbar.appendChild(s.el),this.launchTile(s.el,e,n,l,i,this.slotbarOrigin()),this.layoutSlot(),s}slotbarOrigin(){const t=this.dom.slotbar.getBoundingClientRect();return{x:t.left,y:t.top}}slotCenter(){const t=this.dom.slotbar.getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}}onSlotClick(t){this.state==="playing"&&!this.locked&&!this.busy&&this.activeTool==="magnet"&&this.doMagnet(t)}findTriple(){const t=new Map;for(const e of this.slot){const n=t.get(e.pattern.id)||[];if(n.push(e),n.length===3)return n;t.set(e.pattern.id,n)}return null}scheduleResolve(){clearTimeout(this.resolveTimer),this.resolveTimer=setTimeout(()=>this.resolveTriplesNow(),380)}resolveTriplesNow(){clearTimeout(this.resolveTimer);let t,e=!1;for(;t=this.findTriple();)e=!0,this.popTriple(t);e&&this.afterChange()}popTriple(t){const e=t[1].el.getBoundingClientRect();for(const s of t)this.popEntry(s);const n=this.registerCombo(),i=this.comboBonus(n);this.audio.play("match",{combo:n}),this.vibrate(n>=3?[16,18,22]:22),this.addCoins(3+i,{x:e.left+e.width/2,y:e.top+e.height/2}),this.recordMatch(n)}popEntry(t,e=0){const n=this.slot.indexOf(t);n>=0&&this.slot.splice(n,1);const i=t.el,s=()=>{i.classList.add("pop"),setTimeout(()=>i.remove(),480)};e>0?setTimeout(s,e):s(),this.layoutSlot()}afterChange(){if(this.updateInfo(),this.mode==="endless"&&this.state==="playing"){this.board.tiles.length===0&&this.refillWave();return}if(this.board.tiles.length===0&&this.slot.length===0){this.win();return}this.board.tiles.length===0&&!this.findTriple()&&this.gameOver("stuck")}recordMatch(t=1){var e,n;this.matches++,this.score+=(((e=this.cfg)==null?void 0:e.scorePerMatch)??3)+this.comboBonus(t),this.mode==="endless"&&(this.timeLeft+=((n=this.cfg)==null?void 0:n.bonusTime)??3,this.updateTimerText(!0)),this.updateHud()}updateTimerText(t=!1){const e=this.mode==="endless"||this.challengeActive,n=e?Math.max(0,Math.ceil(this.timeLeft)):this.elapsed;this.dom.timer.textContent=Ee(n);const i=this.dom.timerPill;i&&(i.classList.toggle("low",e&&this.timeLeft<=30),i.classList.toggle("boosting",this.mode!=="endless"&&this.challengeActive&&this.challengeBoost>0),t&&(i.classList.remove("bump"),i.offsetWidth,i.classList.add("bump")))}challengeMistake(t){!this.challengeActive||this.mode==="endless"||(this.challengeBoost=Math.min(e_,this.challengeBoost+Qv),this.vibrate(35),this.updateTimerText(),this.toast(t,1200))}challengeOver(){if(this.state!=="playing")return;this.session++,this.memoryBusy=!1,this.memoryOpen=[],this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("fail"),this.vibrate([50,40,80]),this.finishStats(!1);const t=this.mode==="classic"?"倒计时结束，牌阵还没清空":"倒计时结束，还有牌没配对完成";this.showResult(!1,t,"⏰ 时间到！")}registerCombo(){return this.combo=this.comboLeft>0?this.combo+1:1,this.comboLeft=Wv,this.combo>=2&&this.showCombo(this.combo),this.combo}comboBonus(t){return Math.min(qv,Math.max(0,t-1))}showCombo(t){this.comboPop||(this.comboPop=qt("div","combo-pop"),this.dom.app.appendChild(this.comboPop));const e=this.comboBonus(t),n=this.mode==="endless"?`得分 +${e}`:this.mode==="match"?`金币 +${e}`:"",i=t>=8?"tier-3":t>=4?"tier-2":"tier-1";this.comboPop.className=`combo-pop ${i}`,this.comboPop.innerHTML=`<span class="combo-fire">🔥</span><b>连击 ×${t}</b>${n?`<em>${n}</em>`:""}`,this.comboPop.classList.remove("show"),this.comboPop.offsetWidth,this.comboPop.classList.add("show")}hideCombo(){this.comboPop&&this.comboPop.classList.remove("show")}addCoins(t,e){this.coins+=t,this.coinsEarned+=t,this.audio.play("coin"),e&&this.burstCoins(e,t),this.updateHud(),this.updateTools()}burstCoins(t,e){for(let n=0;n<Math.min(6,e*2);n++){const i=qt("i","coin-p");i.style.left=`${t.x}px`,i.style.top=`${t.y}px`,i.style.setProperty("--dx",`${Ge(-50,50)}px`),i.style.setProperty("--dy",`${Ge(-90,-40)}px`),i.style.animationDelay=`${n*30}ms`,document.body.appendChild(i),setTimeout(()=>i.remove(),1100)}}toolCost(t){var e,n;return((n=(e=this.cfg)==null?void 0:e.prices)==null?void 0:n[t])??ji[t].cost}toolDisabled(t){var e,n;return!!((n=(e=this.cfg)==null?void 0:e.disabled)!=null&&n.includes(t))}canPay(t){return(this.free[t]||0)>0||this.coins>=this.toolCost(t)}consume(t){(this.free[t]||0)>0?this.free[t]--:this.coins-=this.toolCost(t),this.toolsUsed++,this.updateHud(),this.updateTools()}useTool(t){if(this.state!=="playing"||this.locked||this.busy||this.mode==="classic"||this.mode==="memory"||this.toolDisabled(t))return;if(this.activeTool===t){this.cancelTool();return}const e=ji[t],n={flip:[()=>this.board.hasFaceDown(),"没有背面朝上的牌"],magnet:[()=>this.slot.length>0,"候选区没有牌"],eliminate:[()=>this.board.tiles.length>0,"桌面上没有牌"],shuffle:[()=>this.board.tiles.length>1,"桌面上没有牌"]}[t];if(!n[0]()){this.toast(n[1]),this.audio.play("error"),this.vibrate(30);return}if(!this.canPay(t)){this.toast(`金币不足，${e.name}需要 ${this.toolCost(t)} 金币`),this.audio.play("error"),this.vibrate(30);return}if(t==="shuffle"){this.consume(t),this.doShuffle();return}if(t==="flip"){this.consume(t),this.doFlip();return}this.activeTool=t,this.dom.bannerText.textContent=e.hint,this.dom.banner.classList.remove("hidden"),this.dom.infoLine.classList.add("hidden"),this.dom.app.classList.add(`tool-${t}`),this.audio.play("tool"),this.updateTools()}cancelTool(){this.activeTool=null,this.dom.banner.classList.add("hidden"),this.dom.infoLine.classList.remove("hidden");for(const t of Object.keys(ji))this.dom.app.classList.remove(`tool-${t}`);this.updateTools()}findPartners(t,e,n,i){const s=this.board.tiles.filter(l=>l!==e&&l.pattern.id===t).sort((l,c)=>Number(this.board.isFaceDown(l))-Number(this.board.isFaceDown(c))),o=this.slot.filter(l=>l!==i&&l.pattern.id===t),a=[];for(const l of s){if(a.length>=n)break;a.push({tile:l})}for(const l of o){if(a.length>=n)break;a.push({entry:l})}return a}collectAndPop(t,e,n){for(const o of t){const a=this.view.screenPositionOf(o.mesh),l=this.view.projectedTileWidth(o.mesh),c=this.board.isFaceDown(o);this.board.removeTile(o);const h=56,d=this.makeTileEl(o.pattern,c,!0);document.body.appendChild(d),this.launchTile(d,a,l,{x:n.x,y:n.y,w:h,h:h/.75},c),setTimeout(()=>{d.classList.add("pop"),setTimeout(()=>d.remove(),480)},330)}const i=t.length?330:0;for(const o of e)this.popEntry(o,i);this.audio.play("match");const s=this.session;setTimeout(()=>{if(s!==this.session)return;const o=this.registerCombo();this.addCoins(3+this.comboBonus(o),n),this.recordMatch(o),this.afterChange()},i+60)}doEliminate(t){const e=this.findPartners(t.pattern.id,t,2);if(e.length<2){this.toast("找不到足够的相同牌"),this.audio.play("error");return}this.consume("eliminate"),this.cancelTool(),this.audio.play("fire"),this.collectAndPop([t,...e.filter(n=>n.tile).map(n=>n.tile)],e.filter(n=>n.entry).map(n=>n.entry),this.slotCenter())}doMagnet(t){const e=this.findPartners(t.pattern.id,null,2,t);if(e.length<2){this.toast("找不到足够的相同牌"),this.audio.play("error");return}this.consume("magnet"),this.cancelTool();const n=t.el.getBoundingClientRect(),i={x:n.left+n.width/2,y:n.top+n.height/2};this.audio.play("fire"),this.collectAndPop(e.filter(s=>s.tile).map(s=>s.tile),[t,...e.filter(s=>s.entry).map(s=>s.entry)],i)}doShuffle(){this.cancelTool(),this.busy=!0,this.locked=!0,this.board.setHovered(null),this.audio.play("shuffle");const t=this.board.tiles.map(n=>({pattern:n.pattern,faceDown:this.board.isFaceDown(n)}));this.board.vanishAll(),this.shufflePending=!0,this.toast("洗牌中…");const e=this.session;setTimeout(()=>{this.shufflePending=!1,!(e!==this.session||this.state==="menu")&&this.board.spawnBatches(t,this.region)},380)}doFlip(){const t=this.board.tiles.filter(n=>this.board.isFaceDown(n)),e=Ts(t).slice(0,eo);this.cancelTool(),this.audio.play("flip"),this.board.flipTiles(e,performance.now()),this.toast(e.length<eo?`只剩 ${e.length} 张背面朝上的牌，全部翻开`:`随机翻开了 ${e.length} 张牌`)}recordEndlessBest(){this.score>(this.bestEndless||0)&&(this.bestEndless=this.score,zn(Qc,{best:this.bestEndless}))}endlessOver(){this.state==="playing"&&(this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("fail"),this.vibrate([50,40,80]),this.finishStats(!1),this.recordEndlessBest(),this.showResult(!1,`时间到！本局得分 ${this.score}`,"⏰ 时间到！"))}gameOver(t){if(this.state!=="playing")return;this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("fail"),this.vibrate([50,40,80]),this.finishStats(!1),this.mode==="endless"&&this.recordEndlessBest();const e=t==="stuck"?"桌面已清空，但候选区的牌无法凑齐三张":"候选区堆满了";this.showResult(!1,e)}win(){if(this.state="over",this.locked=!0,this.cancelTool(),this.audio.play("win"),this.vibrate([20,40,20,40,60]),this.finishStats(!0),this.diffKey!=="custom"){const t=this.best[this.diffKey];(t==null||this.elapsed<t)&&(this.best[this.diffKey]=this.elapsed,zn(zr,this.best))}this.showResult(!0,`用时 ${Ee(this.elapsed)}`)}showResult(t,e,n=null){var o,a,l;if(this.pickups.clear(),this.wavePickupsPending=!1,G("#result-title").textContent=n||(t?"🎉 通关！":"😢 失败"),G("#result-sub").textContent=e,this.mode==="endless")G("#result-stats").innerHTML=`
        <div><span>模式</span><b>${this.cfg.name}</b></div>
        <div><span>用时</span><b>${Ee(this.elapsed)}</b></div>
        <div><span>总得分</span><b>${this.score}</b></div>
        <div><span>消除组数</span><b>${this.matches} 组</b></div>
        <div><span>到达波次</span><b>第 ${this.endlessWave} 波</b></div>
        <div><span>最高得分</span><b>${this.bestEndless||0}</b></div>`;else if(this.mode==="tetris"){const c=((o=this.stats.modes.tetris)==null?void 0:o.bestScore)||0;G("#result-stats").innerHTML=`
        <div><span>模式</span><b>${this.cfg.name}</b></div>
        <div><span>用时</span><b>${Ee(this.elapsed)}</b></div>
        <div><span>本局得分</span><b>${this.score}</b></div>
        <div><span>消除张数</span><b>${this.tetrisCleared||0} 张</b></div>
        <div><span>历史最高分</span><b>${c}</b></div>`}else if(this.mode==="game2048"){const c=Math.max(((a=this.stats.modes.game2048)==null?void 0:a.bestScore)||0,this.score);G("#result-stats").innerHTML=`
        <div><span>模式</span><b>2048</b></div>
        <div><span>用时</span><b>${Ee(this.elapsed)}</b></div>
        <div><span>本局得分</span><b>${this.score}</b></div>
        <div><span>最大牌</span><b>${this.g2048MaxTile||0}</b></div>
        <div><span>合并次数</span><b>${this.matches||0} 次</b></div>
        <div><span>历史最高分</span><b>${c}</b></div>`}else if(this.mode==="stack"){const c=Math.max(((l=this.stats.modes.stack)==null?void 0:l.bestScore)||0,this.score);G("#result-stats").innerHTML=`
        <div><span>模式</span><b>叠叠高</b></div>
        <div><span>用时</span><b>${Ee(this.elapsed)}</b></div>
        <div><span>搭建层数</span><b>${this.score} 层</b></div>
        <div><span>完美对齐</span><b>${this.stackPerfect||0} 次</b></div>
        <div><span>历史最高</span><b>${c} 层</b></div>`}else if(this.mode==="classic")G("#result-stats").innerHTML=`
        <div><span>模式</span><b>${this.cfg.name}</b></div>
        <div><span>用时</span><b>${Ee(this.elapsed)}</b></div>
        <div><span>配对数量</span><b>${this.matches} 对</b></div>
        <div><span>牌堆层数</span><b>${this.cfg.layers} 层</b></div>`;else if(this.mode==="memory")G("#result-stats").innerHTML=`
        <div><span>模式</span><b>${this.cfg.name}</b></div>
        <div><span>用时</span><b>${Ee(this.elapsed)}</b></div>
        <div><span>配对数量</span><b>${this.matches} 对</b></div>
        <div><span>总张数</span><b>${this.total} 张</b></div>`;else{const c=this.diffKey==="custom"?"自定义":"三消模式",h=this.diffKey==="custom"?"自定义规则":this.cfg.name;G("#result-stats").innerHTML=`
        <div><span>模式</span><b>${c}</b></div>
        <div><span>难度</span><b>${h}</b></div>
        <div><span>用时</span><b>${Ee(this.elapsed)}</b></div>
        <div><span>获得金币</span><b>${this.coinsEarned}</b></div>
        <div><span>使用工具</span><b>${this.toolsUsed} 次</b></div>`}const i=G("#btn-revive"),s=!t&&this.mode==="match"&&this.board.tiles.length>0&&this.slot.length>0;i.classList.toggle("hidden",!s),i.disabled=this.coins<Ar,i.textContent=`💀 复活（${Ar} 金币）`,this.mode==="game2048"&&this.syncG2048Undo(),this.dom.result.classList.remove("hidden"),this.refreshMenu()}revive(){if(this.mode!=="match"||this.state!=="over"||this.coins<Ar||this.slot.length===0)return;this.pendingStats=null,this.coins-=Ar;const t=this.slot.splice(0,3);for(const e of t)e.el.remove();this.layoutSlot(),this.dom.result.classList.add("hidden"),this.state="playing",this.locked=!1,this.busy=!1,this.board.spawnBatches(t.map(e=>({pattern:e.pattern,faceDown:!1})),this.region,{batches:1}),this.updateHud(),this.updateInfo(),this.updateTools(),this.toast(`已把 ${t.length} 张牌扔回桌面`)}updateHud(){this.dom.coins.textContent=this.coins,this.dom.scorePill&&this.dom.scorePill.classList.toggle("hidden",this.mode!=="endless"),this.dom.score&&(this.dom.score.textContent=this.score)}updateInfo(){const t=this.board.tiles.length;this.dom.remain.textContent=t,this.dom.kinds.textContent=this.patterns.length,this.dom.total.textContent=this.total;const e=Math.max(0,Math.min(this.total,this.total-t-this.slot.length));this.dom.progress.style.width=`${this.total?Math.round(e/this.total*100):0}%`}updateTools(){if(this.mode==="classic"||this.mode==="memory"){this.dom.toolbar.classList.add("hidden");return}let t=!1;for(const e of this.dom.tools){const n=e.dataset.tool,i=this.toolDisabled(n);e.classList.toggle("hidden",i);const s=i?0:this.free[n]||0;i||(t=!0),e.classList.toggle("active",!i&&this.activeTool===n),e.classList.toggle("poor",!i&&!this.canPay(n)),e.classList.toggle("free",s>0);const o=e.querySelector(".cost"),a=String(this.toolCost(n));o.dataset.cost!==a&&(o.innerHTML=`<i class="coin"></i>${a}`,o.dataset.cost=a);const l=e.querySelector(".badge");l.textContent=`免费 ${s}`,l.classList.toggle("hidden",i||s<=0)}this.dom.toolbar&&this.dom.toolbar.classList.toggle("hidden",!t)}vibrate(t){var e;if((e=this.prefs)!=null&&e.vibrate&&!(typeof navigator>"u"||typeof navigator.vibrate!="function"))try{navigator.vibrate(t)}catch{}}toast(t,e=1600){this.dom.toast.textContent=t,this.dom.toast.classList.add("show"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.dom.toast.classList.remove("show"),e)}refreshMenu(){this.state==="menu"&&this.setupMode&&this.renderSetup(this.setupMode)}backHome(){this.setupMode=null,this.capturingKey=null,this.dom.tetrisSettingsModal&&this.dom.tetrisSettingsModal.classList.add("hidden"),this.dom.game2048SettingsModal&&this.dom.game2048SettingsModal.classList.add("hidden"),this.dom.setupScreen&&this.dom.setupScreen.classList.add("hidden"),this.dom.homeScreen&&this.dom.homeScreen.classList.remove("hidden")}openSetup(t){this.audio.ensure(),this.capturingKey=null,this.dom.tetrisSettingsModal&&this.dom.tetrisSettingsModal.classList.add("hidden"),this.dom.game2048SettingsModal&&this.dom.game2048SettingsModal.classList.add("hidden"),this.setupMode=t,this.renderSetup(t),this.dom.homeScreen.classList.add("hidden"),this.dom.setupScreen.classList.remove("hidden"),this.dom.menu.scrollTop=0}renderSetup(t){const e={match:["🀄","三消模式","点牌进候选区，三张相同消除，候选区放满则失败。选一个难度，或试试下面的无尽 / 自定义："],classic:["🀙","经典模式","点击没被上层压住的牌放入候选区（最多 4 张），两张相同即消除；满格且无相同则失败。选一个难度开始："],memory:["🎴","翻牌玩法","所有牌默认背面朝上，翻开两张相同图案即消除，不同则重新盖住。选一个难度开始："],tetris:["🧱","俄罗斯方块","牌块从顶部落下，每个牌块由不同图案的牌组成；横排或竖排凑齐三张相同牌面即消除，被挡住后悬空的牌会继续下落填平。"],game2048:["🔢","2048","向四个方向移动所有牌，相同数值的两张牌相撞合成为翻倍的新牌；无法继续合成即游戏结束。"],stack:["🏠","叠叠高","牌在塔顶左右移动，点击屏幕落下，一层层往上搭房子；没稳住滑下去或把塔砸塌就结束。"],endless:["♾️","无尽模式","限时挑战，牌堆见底自动补牌，比较总得分。"],custom:["🛠️","自定义","自己定牌面种类、张数、盖牌率、初始金币和道具价格。"]}[t];if(!e)return;t==="classic"||t==="memory"?this.renderChallengeBox(t):(this.dom.setupExtra.innerHTML="",this.dom.setupExtra.classList.add("hidden")),this.dom.setupEmoji.textContent=e[0],this.dom.setupTitle.textContent=e[1],this.dom.setupDesc.textContent=e[2];const n=this.dom.setupOptions;if(n.innerHTML="",t==="tetris"){this.renderTetrisSetup(n);return}if(t==="game2048"){this.renderG2048Setup(n);return}if(t==="stack"){this.renderStackSetup(n);return}if(t==="match"||t==="classic"||t==="memory"){n.className="setup-options setup-diffs";const s=Object.keys(t==="match"?$r:t==="classic"?Ud:kd);for(const o of s){const a=t==="match"?o:`${t}-${o}`,l=t==="match"?Yo(o):t==="classic"?Zc(a):th(a),c=this.best[a],h=t==="match"?Xv(l):t==="classic"?Zv(l):Jv(l),d=qt("button","setup-card");d.innerHTML=`
          <span class="setup-card-head">
            <span class="setup-card-emoji">${l.emoji}</span>
            <b>${l.short||l.name}</b>
            <span class="setup-card-best">${c!=null?`🏆 最快 ${Ee(c)}`:"尚未通关"}</span>
          </span>
          <span class="setup-card-desc">${l.desc}</span>
          <span class="setup-card-meta">${h}</span>`,d.onclick=()=>this.start(a),n.appendChild(d)}if(t==="match"){const o=qt("div","setup-submodes");o.innerHTML='<div class="setup-sub-label">更多三消玩法</div><div class="setup-sub-grid"></div>';const a=o.querySelector(".setup-sub-grid"),l=qt("button","setup-card setup-subcard");l.innerHTML=`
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
          <span class="setup-card-meta">${Kc(this.custom,Re().length)}</span>`,c.onclick=()=>this.openCustom(),a.append(l,c),n.appendChild(o)}return}if(t==="endless"){const i=Jc();n.className="setup-options",n.innerHTML=`
        <div class="setup-panel">
          <ul class="setup-rules">
            <li>⏱ 初始时间 <b>10:00</b>，时间归零立即结束</li>
            <li>✨ 每消除一组 <b>+3 秒</b>，并得 <b>3 分</b></li>
            <li>🔁 牌堆见底自动补下一波，候选区留下的牌会补齐同伴；牌量随波次加速递增（最高 ${i.waveMax} 张），落牌区域同步扩大</li>
            <li>🎲 每波图案种类在 ${i.kindsMin}~${i.kindsMax} 种间随机变化，盖牌率也会随机浮动</li>
            <li>🎁 牌堆里会随机出现金币和道具，点击即可拾取</li>
            <li>🏆 比较总得分 · 历史最高分：<b>${this.bestEndless>0?this.bestEndless:"尚无"}</b></li>
          </ul>
          <button class="btn primary setup-start" data-start-endless>▶ 开始挑战</button>
        </div>`,n.querySelector("[data-start-endless]").onclick=()=>this.start("endless");return}n.className="setup-options",n.innerHTML=`
      <div class="setup-panel">
        <div class="setup-custom-meta">${Kc(this.custom,Re().length)}</div>
        <div class="setup-custom-desc">当前规则会直接开始一局三消玩法，也可以先调整参数。</div>
        <div class="row">
          <button class="btn" id="btn-setup-custom-edit">🛠 调整规则</button>
          <button class="btn primary" id="btn-setup-custom-start">▶ 开始游戏</button>
        </div>
      </div>`,n.querySelector("#btn-setup-custom-edit").onclick=()=>this.openCustom(),n.querySelector("#btn-setup-custom-start").onclick=()=>this.start("custom")}renderChallengeBox(t){const e=this.dom.setupExtra,n=this.challenge[t];e.classList.remove("hidden"),e.innerHTML=`
      <div class="challenge-box${n.enabled?"":" off"}">
        <label class="challenge-toggle">
          <input type="checkbox" id="challenge-enabled"${n.enabled?" checked":""} />
          <span>⏱ 倒计时挑战</span>
        </label>
        <label class="challenge-time">时长
          <input type="number" id="challenge-seconds" min="${gn.minSeconds}" max="${gn.maxSeconds}" step="10" inputmode="numeric" value="${n.seconds}" />
          秒 <b id="challenge-preview">${Ee(n.seconds)}</b>
        </label>
        <p class="challenge-note">开启后需在限定时间内完成，时间归零即失败；${t==="classic"?"点被压住的牌":"翻错一对牌"}会让倒计时短暂加快。</p>
      </div>`;const i=e.querySelector(".challenge-box"),s=e.querySelector("#challenge-enabled"),o=e.querySelector("#challenge-seconds"),a=e.querySelector("#challenge-preview");s.onchange=()=>{n.enabled=s.checked,i.classList.toggle("off",!n.enabled),Zo(this.challenge)};const l=()=>{const c=Math.round(Number(o.value)),h=Number.isFinite(c)?Math.max(gn.minSeconds,Math.min(gn.maxSeconds,c)):gn.defaultSeconds;n.seconds=h,o.value=h,a.textContent=Ee(h),Zo(this.challenge)};o.addEventListener("input",()=>{const c=Math.round(Number(o.value));Number.isFinite(c)&&c>=gn.minSeconds&&c<=gn.maxSeconds&&(n.seconds=c,a.textContent=Ee(c),Zo(this.challenge))}),o.addEventListener("change",l)}updateSoundBtn(){const t=G("#btn-sound");t&&(t.textContent=this.audio.muted?"🔇 音效：关":"🔊 音效：开");const e=G("#pref-sfx-enabled");e&&(e.checked=!this.audio.muted);const n=G("#pref-sfx-volume");n&&(n.value=Math.round(this.audio.sfxVolume*100));const i=G("#sfx-volume-val");i&&(i.textContent=`${Math.round(this.audio.sfxVolume*100)}%`)}openCustom(){this.renderCustomForm(),this.dom.customModal.classList.remove("hidden")}closeCustom(){this.dom.customModal.classList.add("hidden")}renderCustomForm(){const t=ss(this.custom);G("#custom-kinds").value=t.kinds,G("#custom-total").value=t.total,G("#custom-coins").value=t.coins,G("#custom-hidden").value=Math.round(t.hidden*100);const e=G("#custom-tools");e.innerHTML="";for(const n of el){const i=ji[n],s=qt("div","ctool"),o=qt("span","ctool-name",`<span class="icon">${i.icon}</span>${i.name}`),a=qt("label","ctool-price",`价格 <input type="number" min="0" max="${_n.priceMax}" step="1" inputmode="numeric" />`),l=a.querySelector("input");l.dataset.tool=n,l.value=t.prices[n];const c=qt("label","ctool-on",'<input type="checkbox" /> 启用'),h=c.querySelector("input");h.dataset.tool=n,h.checked=!t.disabled.includes(n),s.append(o,a,c),e.appendChild(s)}this.updateCustomPreview()}readCustomForm(){const t={};we("#custom-tools .ctool-price input").forEach(n=>{t[n.dataset.tool]=n.value});const e=we("#custom-tools .ctool-on input").filter(n=>!n.checked).map(n=>n.dataset.tool);return ss({kinds:G("#custom-kinds").value,total:G("#custom-total").value,coins:G("#custom-coins").value,hidden:Number(G("#custom-hidden").value)/100,prices:t,disabled:e})}updateCustomPreview(){const t=this.readCustomForm(),e=Re().length,n=nl(t,e);G("#custom-hidden-val").textContent=`${Math.round(t.hidden*100)}%`;const i=e>0&&n.kinds<t.kinds?`（当前可用图案只有 ${e} 种，本局按 ${n.kinds} 种）`:"";G("#custom-note").textContent=`实际 ${n.kinds} 种 × 每种 ${n.perKind} 张 = ${n.total} 张（每种牌必须是 3 的倍数才能全部凑成三张，张数会自动就近整理）${i}`}commitCustomForm(){this.custom=this.readCustomForm(),jo(this.custom),this.renderCustomForm(),this.refreshMenu()}resetCustom(){this.custom=ss(Dd),jo(this.custom),this.renderCustomForm(),this.refreshMenu()}startCustom(){this.custom=this.readCustomForm(),jo(this.custom),this.refreshMenu(),this.start("custom")}openSettings(){this.audio.ensure(),this.renderSettings(),this.switchSettingsTab(this.settingsTab||"faces"),this.dom.settings.classList.remove("hidden")}closeSettings(){this.dom.settings.classList.add("hidden")}switchSettingsTab(t){const e=we("#modal-settings .settings-pane"),n=e.some(i=>i.dataset.pane===t);this.settingsTab=n?t:"faces",we("#settings-tabs .settings-tab").forEach(i=>i.classList.toggle("on",i.dataset.tab===this.settingsTab)),e.forEach(i=>i.classList.toggle("hidden",i.dataset.pane!==this.settingsTab))}renderPrefControls(){const t=(o,a)=>{const l=G(o);l&&(l.checked=!!a)};t("#pref-sfx-enabled",!this.audio.muted),t("#pref-bgm-enabled",this.prefs.bgmEnabled),t("#pref-vibrate",this.prefs.vibrate);const e=G("#pref-sfx-volume");e&&(e.value=Math.round(this.audio.sfxVolume*100));const n=G("#sfx-volume-val");n&&(n.textContent=`${Math.round(this.audio.sfxVolume*100)}%`);const i=G("#pref-bgm-volume");i&&(i.value=Math.round(this.prefs.bgmVolume*100));const s=G("#bgm-volume-val");s&&(s.textContent=`${Math.round(this.prefs.bgmVolume*100)}%`)}renderThemeCards(){const t=G("#theme-grid");if(!t)return;t.innerHTML="";for(const n of Kr){const i=qt("button","theme-card"+(n.id===this.prefs.theme?" on":""));i.dataset.theme=n.id;const s=qt("span","theme-swatch");s.style.background=n.swatch;const o=qt("b");o.textContent=`${n.emoji} ${n.name}`;const a=qt("em");a.textContent=n.desc;const l=qt("small");l.textContent=`音效：${n.sfxDesc} · BGM《${n.bgm}》`,i.append(s,o,a,l),i.onclick=()=>{this.audio.ensure(),this.applyTheme(n.id),this.updateBgmStatus(),this.toast(`已切换牌桌主题：${n.name}`)},t.appendChild(i)}const e=G("#theme-note");if(e){const n=Os[this.prefs.theme]||Kr[0];e.textContent=`当前主题：${n.name} · 音效「${n.sfxDesc}」 · 主题内置 BGM《${n.bgm}》`}}renderBgmList(){const t=G("#bgm-list");if(t){if(t.innerHTML="",!this.bgmTracks.length){const e=qt("div","bgm-empty");e.textContent="还没有上传 BGM，当前播放主题内置音乐",t.appendChild(e);return}this.bgmTracks.forEach((e,n)=>{const i=qt("div","bgm-track"+(this.isTrackPlaying(e)?" playing":""));i.dataset.id=e.id;const s=qt("button","bgm-play");s.type="button",s.title="点击播放";const o=qt("span","bgm-index");o.textContent=String(n+1);const a=qt("span","bgm-meta"),l=qt("span","bgm-name");l.textContent=e.name;const c=qt("span","bgm-size");c.textContent=`${tb(e.size)} · 点击播放`,a.append(l,c),s.append(o,a),s.onclick=()=>{this.audio.ensure(),this.audio.bgm.playIndex(n),this.updateBgmStatus()};const h=qt("button","bgm-del");h.type="button",h.textContent="删除",h.onclick=()=>this.deleteBgm(e.id),i.append(s,h),t.appendChild(i)})}}async uploadBgm(t){const e=[...t.target.files||[]];if(t.target.value="",!e.length)return;const n=e.filter(i=>i.type&&i.type.startsWith("audio/")||/\.(mp3|m4a|ogg|wav|aac|flac)$/i.test(i.name));if(!n.length){this.toast("请选择 MP3 等音频文件");return}try{const i=await ZM(n);for(const s of i)this.bgmTracks.push(this.trackFromRecord(s));this.audio.bgm.setTracks(this.bgmTracks),this.audio.ensure(),this.renderBgmList(),this.updateBgmStatus(),this.toast(`已添加 ${i.length} 首 BGM，保存在本地浏览器`)}catch{this.toast("BGM 保存失败，可能是浏览器存储空间不足")}}async deleteBgm(t){try{await JM(t)}catch{}const e=this.bgmTracks.findIndex(n=>n.id===t);if(e>=0){const[n]=this.bgmTracks.splice(e,1);try{URL.revokeObjectURL(n.url)}catch{}}this.audio.bgm.setTracks(this.bgmTracks),this.audio.ensure(),this.renderBgmList(),this.updateBgmStatus(),this.toast("已删除 BGM")}renderSettings(){const t=this.dom.chipGrid;t.innerHTML="";const e=Wd();for(const s of e){const o=qd(s),a=qt("button","chip"+(o?"":" off"));if(a.style.backgroundImage=`url(${_i(s)})`,a.title=s.label+(oh(s)?"（自定义，点击 ✕ 删除）":""),a.onclick=l=>{l.stopPropagation(),d_(s),this.renderSettings()},oh(s)){const l=qt("span","del","✕");l.onclick=c=>{c.stopPropagation(),p_(s.id),this.renderSettings()},a.appendChild(l)}t.appendChild(a)}const n=Re().length,i=Object.keys($r).map(s=>`${$r[s].name} ${Yo(s).kinds}`).join(" · ");this.dom.poolInfo.textContent=`已启用 ${n} / ${e.length} 种 · 三消需要：${i}（不足时自动减少；经典和无尽按可用数量自动适配）`+(this.state==="playing"||this.state==="paused"?" · 牌面设置下一局生效":""),this.renderBacks(),this.renderPrefControls(),this.renderThemeCards(),this.renderBgmList(),this.updateBgmStatus(),this.refreshMenu()}renderBacks(){const t=this.dom.backGrid;t.innerHTML="";const e=v_(),n=(i,s,o)=>{const a=qt("button","back-chip"+(i.id===e?" on":""));if(a.style.backgroundImage=`url(${dh(i)})`,a.title=s,a.onclick=()=>this.selectBack(i.id),o){const l=qt("span","del","✕");l.onclick=c=>{c.stopPropagation(),M_(i.id),this.applyBack(),this.renderBacks()},a.appendChild(l)}t.appendChild(a)};for(const i of Hd)n({kind:"builtin",id:i.id},i.name,!1);for(const i of __())n({kind:"image",id:i.id,image:i.image},"自定义牌背",!0)}selectBack(t){x_(t),this.applyBack(),this.renderBacks()}applyBack(){this.back=Ir(),this.board.atlas&&this.board.atlas.redrawBack(this.back)}async uploadBack(t){var n;const e=(n=t.target.files)==null?void 0:n[0];if(e){try{const i=await w_(e);this.selectBack(i.id)}catch{this.toast("图片读取失败")}t.target.value=""}}addCustom(){const t=this.dom.customLabel,e=t.value.trim();if(!e){this.toast("请输入文字或表情");return}if([...e].length>4){this.toast("最多 4 个字符");return}u_(e,this.customColor),t.value="",this.renderSettings()}async uploadImage(t){var n;const e=(n=t.target.files)==null?void 0:n[0];if(e){try{await S_(e),this.renderSettings()}catch{this.toast("图片读取失败")}t.target.value=""}}renderColorSwatches(){const t=this.dom.customColors;t.innerHTML="";for(const e of rh){const n=qt("button","swatch"+(e===this.customColor?" on":""));n.style.background=e,n.onclick=()=>{this.customColor=e,this.renderColorSwatches()},t.appendChild(n)}}renderTetrisSetup(t){var n;const e=((n=this.stats.modes.tetris)==null?void 0:n.bestScore)||0;t.className="setup-options",t.innerHTML=`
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
      </div>`,G("#btn-tetris-settings",t).onclick=()=>this.openTetrisSettings(),t.querySelectorAll("[data-start-tetris]").forEach(i=>{i.onclick=()=>{this.capturingKey=null,this.start("tetris")}}),this.syncTetrisSetupUi()}openTetrisSettings(){this.capturingKey=null,this.tetrisSettingsTab="play",this.renderTetrisSettingsModal(),this.dom.tetrisSettingsModal.classList.remove("hidden");const t=this.dom.tetrisSettingsModal.querySelector(".panel");t&&(t.scrollTop=0),this.syncTetrisSetupUi()}switchTetrisSettingsTab(t){if(t!=="play"&&t!=="keys")return;this.capturingKey=null,this.tetrisSettingsTab=t;const e=this.dom.tetrisSettingsBody;if(!e)return;we(".tetris-tabs .settings-tab",e).forEach(i=>i.classList.toggle("on",i.dataset.ttab===t)),we(".tetris-tab-pane",e).forEach(i=>i.classList.toggle("hidden",i.dataset.tpane!==t)),this.refreshKeybindButtons();const n=this.dom.tetrisSettingsModal.querySelector(".panel");n&&(n.scrollTop=0)}closeTetrisSettings(t=!1){this.capturingKey=null,this.refreshKeybindButtons(),this.dom.tetrisSettingsModal.classList.add("hidden"),this.syncTetrisSetupUi(),t&&(this.audio.play("pick"),this.toast("俄罗斯方块设置已保存",1400))}renderTetrisSettingsModal(){const t=this.dom.tetrisSettingsBody;if(!t)return;const e=Re(),n=new Set(Ns(this.tetrisSettings,e).map(h=>h.id)),i=this.tetrisSettingsTab==="keys"?"keys":"play";t.innerHTML=`
      <div class="settings-tabs tetris-tabs">
        <button class="settings-tab${i==="play"?" on":""}" data-ttab="play" type="button">🎮 游戏玩法</button>
        <button class="settings-tab${i==="keys"?" on":""}" data-ttab="keys" type="button">⌨ 键位设置</button>
      </div>

      <div class="tetris-tab-pane${i==="play"?"":" hidden"}" data-tpane="play">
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
              <input id="tetris-grow-step" type="number" min="${Ji}" max="${Qi}" step="10" inputmode="numeric" />
              <em>分</em>
            </label>
          </div>
          <span id="tetris-grow-note" class="tetris-opt-tip"></span>
        </section>
      </div>

      <div class="tetris-tab-pane${i==="keys"?"":" hidden"}" data-tpane="keys">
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
      </div>`,we(".tetris-tabs .settings-tab",t).forEach(h=>{h.onclick=()=>this.switchTetrisSettingsTab(h.dataset.ttab)});const s=G("#tetris-pool-grid",t);e.length||(s.innerHTML='<p class="tetris-pool-empty">当前没有启用的牌面，请先在「⚙ 设置 → 牌面」中启用至少一种。</p>');for(const h of e){const d=document.createElement("button");d.type="button",d.className="chip"+(n.has(h.id)?"":" off"),d.dataset.pid=h.id,d.title=h.label,d.style.backgroundImage=`url(${_i(h)})`,d.onclick=()=>{const u=new Set(Ns(this.tetrisSettings,e).map(f=>f.id));if(u.has(h.id)){if(u.size<=1){this.toast("至少保留 1 种牌面",1200);return}u.delete(h.id),d.classList.add("off")}else u.add(h.id),d.classList.remove("off");this.commitTetrisSettings({patterns:[...u]})},s.appendChild(d)}const o=G("#tetris-grow",t),a=G("#tetris-start-kinds",t),l=G("#tetris-grow-step",t);o.onchange=()=>this.commitTetrisSettings({grow:o.checked}),a.onchange=()=>{const h=Number(a.value),d=Math.max(1,Ns(this.tetrisSettings,Re()).length),u=Number.isFinite(h)?Math.max(1,Math.min(d,Math.round(h))):this.tetrisSettings.startKinds;this.commitTetrisSettings({startKinds:u})},l.onchange=()=>{const h=Number(l.value),d=Number.isFinite(h)?Math.max(Ji,Math.min(Qi,Math.round(h))):this.tetrisSettings.growStep;this.commitTetrisSettings({growStep:d})};const c=G("#tetris-keys",t);for(const h of ro){const d=document.createElement("div");d.className="tetris-key-row";const u=document.createElement("span");u.className="tetris-key-name",u.textContent=`${h.icon} ${h.name}`;const f=document.createElement("button");f.type="button",f.className="keybind-btn",f.dataset.act=h.id,f.onclick=()=>this.beginKeyCapture(h.id),d.append(u,f),c.appendChild(d)}G("#btn-tetris-keys-reset",t).onclick=()=>{this.capturingKey=null,this.commitTetrisSettings({keys:{...Xs}}),this.toast("键位已恢复默认",1200)},G("#btn-tetris-reset",t).onclick=()=>{this.capturingKey=null,this.commitTetrisSettings({patterns:null,grow:jr.grow,startKinds:jr.startKinds,growStep:jr.growStep,keys:{...Xs}}),this.renderTetrisSettingsModal(),this.toast("已恢复俄罗斯方块默认设置",1400)},G("#btn-tetris-save",t).onclick=()=>this.closeTetrisSettings(!0),this.syncTetrisSetupUi()}syncTetrisSetupUi(){const t=this.dom.tetrisSettingsBody,e=Re(),i=Ns(this.tetrisSettings,e).length,s=t?G("#tetris-pool-note",t):null;if(s){const v=i<=1?"只有 1 种，非常容易":i<=3?"很少，比较容易":i<=5?"适中":i<=8?"偏多，偏难":"很多，很难";s.textContent=`已启用 ${i} / ${e.length} 种 · ${v}`}const o=t?G("#tetris-grow",t):null,a=t?G("#tetris-start-kinds",t):null,l=t?G("#tetris-grow-step",t):null,c=t?G("#tetris-grow-note",t):null,h=!!this.tetrisSettings.grow,d=Math.max(1,i),u=Math.min(d,Math.max(1,this.tetrisSettings.startKinds||1)),f=Math.max(Ji,Math.min(Qi,Math.round(Number(this.tetrisSettings.growStep)||rs)));o&&(o.checked=h),a&&(a.max=String(d),a.disabled=!h,(document.activeElement!==a||Number(a.value)!==u)&&(a.value=String(u))),l&&(l.min=String(Ji),l.max=String(Qi),l.disabled=!h,(document.activeElement!==l||Number(l.value)!==f)&&(l.value=String(f)));const g=G("#tetris-setup-summary",this.dom.setupOptions||document);if(g){const v=i<=1?"非常容易":i<=3?"比较容易":i<=5?"适中":i<=8?"偏难":"很难";g.textContent=h?`当前设置：已启用 ${i} 种牌面（${v}）· 随分数成长：起始 ${u} 种，每 ${f} 分增加 1 种，最多 ${i} 种`:`当前设置：已启用 ${i} 种牌面（${v}）· 固定牌面，未开启随分数成长`}c&&(d<=1?c.textContent="只启用了 1 种牌面，开启后也没有更多牌面可增加。":h?u>=i?c.textContent=`起始已是全部 ${i} 种；多启用几种牌面后，随分数才会继续增加。`:c.textContent=`开局先用 ${u} 种，每得 ${f} 分增加 1 种，最多加到 ${i} 种。`:c.textContent=`未开启：本局直接使用全部 ${i} 种已启用牌面。`),this.refreshKeybindButtons(),this.updateTetrisKeyHints()}commitTetrisSettings(t){const e={...this.tetrisSettings,...t,keys:t.keys?{...this.tetrisSettings.keys,...t.keys}:this.tetrisSettings.keys};this.tetrisSettings=Al(e),EM(this.tetrisSettings),this.syncTetrisSetupUi()}refreshKeybindButtons(){const t=we(".keybind-btn");for(const e of t){const n=e.dataset.act;this.capturingKey===n?(e.textContent="按新键…",e.classList.add("listening")):(e.textContent=Un(this.tetrisSettings.keys[n]),e.classList.remove("listening"))}}beginKeyCapture(t){this.capturingKey=t,document.activeElement&&typeof document.activeElement.blur=="function"&&document.activeElement.blur(),this.refreshKeybindButtons()}endKeyCapture(){this.capturingKey&&(this.capturingKey=null,this.refreshKeybindButtons())}updateTetrisKeyHints(){const t=this.tetrisSettings.keys,e=Un(t.left),n=Un(t.right),i=Un(t.down),s=Un(t.up),o=Un(t.rotate),a=G("#tetris-key-hint");a&&(a.textContent=`${e} ${n} 移动 · ${i} 下落一格 · ${s} 直接落底 · ${o} 切换形状方向 · Esc 暂停`);const l=G(".tetris-key-rule");l&&(l.textContent=`桌面：${e} ${n} 移动、${i} 下落一格、${s} 直接落底、${o} 切换形状方向`);const c={"tetris-btn-left":`左移 (${e})`,"tetris-btn-right":`右移 (${n})`,"tetris-btn-down":`下落一格 (${i})`,"tetris-btn-up":`直接落底 (${s})`,"tetris-btn-switch":`切换形状方向 (${o})`};for(const[h,d]of Object.entries(c)){const u=document.getElementById(h);u&&(u.title=d)}}onTetrisPatternsChange(t){var n;if(!t||!((n=t.added)!=null&&n.length))return;const e=t.added.map(i=>i.label).join(" ");this.audio.play("coin"),this.vibrate(12),this.toast(`分数提升！牌面增加到 ${t.total} 种（+${e}）`,1600)}bindUI(){we("#menu [data-mode]").forEach(y=>y.onclick=()=>this.openSetup(y.dataset.mode)),G("#btn-setup-back").onclick=()=>this.backHome();for(const y of["#custom-kinds","#custom-total","#custom-coins","#custom-hidden"]){const x=G(y);x.addEventListener("input",()=>this.updateCustomPreview()),x.addEventListener("change",()=>this.commitCustomForm())}G("#custom-tools").addEventListener("input",()=>this.updateCustomPreview()),G("#custom-tools").addEventListener("change",()=>this.commitCustomForm()),G("#btn-custom-default").onclick=()=>this.resetCustom(),G("#btn-custom-cancel").onclick=()=>this.closeCustom(),G("#btn-custom-start").onclick=()=>this.startCustom(),G("#btn-pause").onclick=()=>this.pause();const t=G("#btn-tetris-pause");t&&(t.onclick=()=>this.pause());const e=G("#btn-g2048-pause");e&&(e.onclick=()=>this.pause());const n=G("#btn-stack-pause");n&&(n.onclick=()=>this.pause());const i=G("#g2048-undo");i&&(i.onclick=()=>this.game2048Undo());const s=G("#btn-g2048-undo");s&&(s.onclick=()=>this.game2048Undo());const o=G("#btn-close-g2048-settings");o&&(o.onclick=()=>this.closeG2048Settings(!1)),this.dom.game2048SettingsModal&&this.dom.game2048SettingsModal.addEventListener("pointerdown",y=>{y.target===this.dom.game2048SettingsModal&&this.closeG2048Settings(!1)});const a=(y,x)=>{const R=G(y);R&&(R.onclick=()=>this.tetrisInput(x))};a("#tetris-btn-left","left"),a("#tetris-btn-right","right"),a("#tetris-btn-down","down"),a("#tetris-btn-up","up"),a("#tetris-btn-switch","rotate"),G("#btn-resume").onclick=()=>this.resume(),G("#btn-restart").onclick=()=>this.restart(),G("#btn-quit").onclick=()=>this.toMenu(),G("#btn-open-settings").onclick=()=>this.openSettings();const l=G("#btn-close-tetris-settings");l&&(l.onclick=()=>this.closeTetrisSettings(!1)),this.dom.tetrisSettingsModal&&this.dom.tetrisSettingsModal.addEventListener("pointerdown",y=>{y.target===this.dom.tetrisSettingsModal&&this.closeTetrisSettings(!1)}),G("#btn-pause-settings").onclick=()=>this.openSettings(),G("#btn-close-settings").onclick=()=>this.closeSettings();const c=G("#btn-close-settings-top");c&&(c.onclick=()=>this.closeSettings()),we("#settings-tabs .settings-tab").forEach(y=>y.onclick=()=>this.switchSettingsTab(y.dataset.tab));const h=G("#pref-sfx-enabled");h&&(h.onchange=()=>{this.audio.ensure(),this.audio.setMuted(!h.checked),this.updateSoundBtn()});const d=G("#pref-sfx-volume");d&&(d.oninput=()=>{const y=Number(d.value)/100;this.prefs.sfxVolume=Math.max(0,Math.min(1,y)),this.audio.setSfxVolume(this.prefs.sfxVolume),this.savePrefs();const x=G("#sfx-volume-val");x&&(x.textContent=`${Math.round(this.prefs.sfxVolume*100)}%`)});const u=G("#pref-bgm-enabled");u&&(u.onchange=()=>{this.audio.ensure(),this.prefs.bgmEnabled=u.checked,this.audio.bgm.setEnabled(this.prefs.bgmEnabled),this.savePrefs(),this.updateBgmStatus(),this.toast(this.prefs.bgmEnabled?"背景音乐已开启":"背景音乐已关闭")});const f=G("#pref-bgm-volume");f&&(f.oninput=()=>{const y=Number(f.value)/100;this.prefs.bgmVolume=Math.max(0,Math.min(1,y)),this.audio.bgm.setVolume(this.prefs.bgmVolume),this.savePrefs();const x=G("#bgm-volume-val");x&&(x.textContent=`${Math.round(this.prefs.bgmVolume*100)}%`)});const g=G("#pref-vibrate");g&&(g.onchange=()=>{this.prefs.vibrate=g.checked,this.savePrefs(),this.prefs.vibrate&&this.vibrate(20),this.toast(this.prefs.vibrate?"震动反馈已开启":"震动反馈已关闭")});const v=G("#btn-upload-bgm"),m=G("#file-upload-bgm");v&&m&&(v.onclick=()=>m.click(),m.onchange=y=>this.uploadBgm(y)),G("#btn-open-stats").onclick=()=>this.openStats(),G("#btn-close-stats").onclick=()=>this.closeStats();const p=G("#btn-close-stats-top");p&&(p.onclick=()=>this.closeStats()),G("#btn-reset-stats").onclick=()=>this.resetStatsConfirm(),G("#btn-sound").onclick=()=>{this.audio.ensure(),this.audio.setMuted(!this.audio.muted),this.updateSoundBtn()},G("#btn-again").onclick=()=>this.restart(),G("#btn-menu").onclick=()=>this.toMenu(),G("#btn-revive").onclick=()=>this.revive(),G("#btn-cancel-tool").onclick=()=>this.cancelTool(),this.dom.tools.forEach(y=>y.onclick=()=>this.useTool(y.dataset.tool)),G("#btn-add-custom").onclick=()=>this.addCustom(),G("#btn-upload").onclick=()=>G("#file-upload").click(),G("#file-upload").onchange=y=>this.uploadImage(y),G("#btn-reset-patterns").onclick=()=>{b_(),this.applyBack(),this.renderSettings()},G("#btn-upload-back").onclick=()=>G("#file-upload-back").click(),G("#file-upload-back").onchange=y=>this.uploadBack(y),this.dom.customLabel.addEventListener("keydown",y=>{y.key==="Enter"&&this.addCustom()});const _=this.dom.canvas;_.addEventListener("pointerdown",y=>{this.down={x:y.clientX,y:y.clientY},this.audio.ensure()}),_.addEventListener("pointerup",y=>{if(!this.down)return;const x=Math.hypot(y.clientX-this.down.x,y.clientY-this.down.y);this.down=null,x<12&&this.onTap(y.clientX,y.clientY)}),_.addEventListener("pointermove",y=>{this.pointer={x:y.clientX,y:y.clientY},this.pointerDirty=!0}),_.addEventListener("pointerleave",()=>{this.pointer=null,this.board.setHovered(null)}),window.addEventListener("resize",()=>{this.layoutSlot(),this.mode==="tetris"&&this.tetris&&this.tetris.layout(),this.mode==="game2048"&&this.game2048&&this.game2048.layout(),this.mode==="stack"&&this.stack&&this.stack.layout(),clearTimeout(this.resizeTimer),this.resizeTimer=setTimeout(()=>this.onResizeSettled(),350)}),document.addEventListener("pointerdown",y=>{if(!this.capturingKey)return;const x=y.target;x&&typeof x.closest=="function"&&x.closest(".keybind-btn")||this.endKeyCapture()},!0),window.addEventListener("keydown",y=>{if(this.capturingKey){y.preventDefault();const x=this.capturingKey,R=y.code;if(R==="Escape"){this.endKeyCapture();return}if(!ou(R))return;const T=ro.find(E=>E.id!==x&&this.tetrisSettings.keys[E.id]===R);if(T){this.toast(`「${Un(R)}」已经绑定给「${T.name}」，请换一个按键`,1600),this.endKeyCapture();return}const A=MM[x],I=Un(this.tetrisSettings.keys[x]);this.capturingKey=null,this.commitTetrisSettings({keys:{[x]:R}}),this.toast(`${A.icon} ${A.name}：${I} → ${Un(R)}`,1400);return}if(y.key==="Escape"){this.activeTool?this.cancelTool():this.state==="playing"?this.pause():this.dom.settings.classList.contains("hidden")?this.dom.statsModal.classList.contains("hidden")?this.dom.customModal.classList.contains("hidden")?this.dom.tetrisSettingsModal&&!this.dom.tetrisSettingsModal.classList.contains("hidden")?this.closeTetrisSettings():this.dom.game2048SettingsModal&&!this.dom.game2048SettingsModal.classList.contains("hidden")?this.closeG2048Settings():this.state==="paused"?this.resume():this.state==="menu"&&this.setupMode&&this.backHome():this.closeCustom():this.closeStats():this.closeSettings();return}if(this.mode==="game2048"&&this.state==="playing"){if(y.code==="KeyZ"){y.preventDefault(),this.game2048Undo();return}const R={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",KeyA:"left",KeyD:"right",KeyW:"up",KeyS:"down"}[y.code];R&&(y.preventDefault(),this.game2048Input(R));return}if(this.mode==="stack"&&this.state==="playing"){(y.code==="Space"||y.code==="Enter"||y.code==="ArrowDown")&&(y.preventDefault(),y.repeat||this.stackDrop());return}if(this.mode==="tetris"&&this.state==="playing"){const x=this.tetrisSettings.keys,R=Object.keys(x).find(T=>x[T]===y.code);if(R){if(y.preventDefault(),R==="rotate"&&y.repeat)return;this.tetrisInput(R)}}})}}const ca=r=>440*2**((r-69)/12),ha={green:{name:"竹风小调",bpm:82,wave:"triangle",filter:0,noteDur:.32,noteGain:.115,steps:[72,null,76,79,76,null,74,72,69,null,72,74,76,null,72,null,72,76,79,81,79,76,74,null,72,null,69,72,74,76,72,null,79,null,81,84,81,79,76,null,74,null,76,79,76,74,72,null,69,72,74,76,74,72,69,null,67,null,69,72,74,72,69,null,67,null,72,74,76,74,72,69,67,null,69,72,74,null,72,null,69,72,76,79,76,74,72,null,69,null,67,69,72,null,69,null,72,null,76,79,76,null,74,76,72,null,74,76,79,null,76,null,72,76,79,81,79,76,74,76,72,null,69,72,74,76,72,null,79,81,84,81,79,76,74,null,76,null,74,72,69,null,72,null,74,72,69,67,69,72,74,76,72,null,69,72,72,null,null,null],bass:[48,null,null,null,55,null,null,null,45,null,null,null,52,null,null,null,41,null,null,null,48,null,null,null,43,null,null,null,50,null,null,null],bassWave:"sine",bassDur:.5,bassGain:.1,pads:[[48,55,64],[45,52,60],[41,48,57],[43,50,59]],padSpan:8,padWave:"sine",padGain:.024,padAttack:.45},wood:{name:"木韵古筝",bpm:66,wave:"triangle",filter:1500,noteDur:.42,noteGain:.135,steps:[62,null,65,67,69,null,67,65,62,null,65,67,69,67,65,null,63,null,65,67,69,null,72,69,67,null,65,62,62,null,null,null,69,null,72,74,72,69,67,null,65,null,67,69,72,null,69,null,67,null,65,67,69,67,65,62,63,null,65,63,62,null,null,null,74,null,72,69,67,null,65,67,69,null,72,74,72,null,69,null,67,null,69,67,65,67,62,null,60,null,62,65,67,null,65,null,62,null,65,67,69,null,72,69,67,65,67,69,72,69,67,null,65,null,63,65,62,null,60,62,65,null,63,62,62,null,null,null],bass:[50,null,null,null,null,null,null,null,46,null,null,null,null,null,null,null,41,null,null,null,null,null,null,null,48,null,null,null,null,null,null,null],bassWave:"sine",bassDur:.65,bassGain:.1,pads:[[50,57,62,65],[46,53,58,62],[41,48,53,57],[48,55,60,64]],padSpan:8,padWave:"sine",padGain:.026,padAttack:.6},night:{name:"夜场霓虹",bpm:88,wave:"sawtooth",filter:720,noteDur:.24,noteGain:.055,steps:[57,null,60,64,69,null,64,60,57,null,60,64,67,null,64,null,57,60,64,67,69,67,64,60,57,null,55,57,60,null,57,null,62,null,64,67,69,null,72,69,67,null,64,62,60,null,62,null,64,67,69,72,69,67,64,null,62,null,60,62,64,null,60,null,69,null,72,76,74,72,69,67,64,null,67,69,72,null,69,null,67,64,62,60,62,null,64,67,64,null,60,57,60,null,null,null,57,null,60,64,69,67,64,60,57,null,60,64,67,69,64,null,57,60,64,67,69,72,69,67,64,null,62,60,57,null,null,null,62,null,64,67,69,null,72,74,72,null,69,67,64,null,62,null,60,62,64,67,69,null,67,64,62,null,60,57,57,null,null,null],bass:[45,null,null,null,52,null,null,null,41,null,null,null,48,null,null,null,48,null,null,null,55,null,null,null,43,null,null,null,50,null,null,null],bassWave:"sine",bassDur:.45,bassGain:.11,pads:[[57,60,64],[53,57,60],[55,60,64],[55,59,62]],padSpan:8,padWave:"sine",padGain:.034,padAttack:.5}};class nb{constructor(t){this.fx=t,this.theme="green",this.enabled=!0,this.volume=.5,this.tracks=[],this.index=0,this.mode=null,this.timer=null,this.gain=null,this.step=0,this.nextTime=0,this.el=null,this.currentUrl=null,this.onChange=null,this.hidden=typeof document<"u"&&document.visibilityState==="hidden",typeof document<"u"&&document.addEventListener("visibilitychange",()=>{this.hidden=document.visibilityState==="hidden",this.refresh()})}setTheme(t){ha[t]&&(this.theme=t,this.mode==="builtin"&&this.timer&&(this.stopBuiltin(),this.startBuiltin()),this.notify())}setEnabled(t){this.enabled=!!t,this.refresh(),this.notify()}setVolume(t){const e=Number(t);this.volume=Number.isFinite(e)?Math.max(0,Math.min(1,e)):.5,this.applyVolume()}applyVolume(){this.el&&(this.el.volume=this.volume),this.gain&&(this.gain.gain.value=this.volume)}setTracks(t){this.tracks=Array.isArray(t)?t:[],this.tracks.length?this.index>=this.tracks.length&&(this.index=0):this.index=0,this.currentUrl=null,this.refresh(),this.notify()}playIndex(t){this.tracks.length&&(this.index=(t%this.tracks.length+this.tracks.length)%this.tracks.length,this.currentUrl=null,this.enabled&&!this.hidden?(this.stopBuiltin(),this.mode="tracks",this.playTrackNow(!0)):this.refresh(),this.notify())}get currentTrack(){return this.tracks.length?this.tracks[this.index%this.tracks.length]:null}notify(){this.onChange&&this.onChange()}onContextRunning(){this.refresh(),this.notify()}refresh(){if(!this.enabled||this.hidden){this.stopBuiltin(),this.stopTrackPlayer();return}this.tracks.length?(this.stopBuiltin(),this.mode="tracks",this.startTrackPlayer()):(this.stopTrackPlayer(),this.mode="builtin",this.startBuiltin())}ensureAudioEl(){if(this.el)return;const t=new Audio;t.preload="auto",this.el=t,t.addEventListener("ended",()=>{this.tracks.length&&(this.index=(this.index+1)%this.tracks.length,this.currentUrl=null,this.playTrackNow(!0))});let e=0;t.addEventListener("playing",()=>{e=0}),t.addEventListener("error",()=>{!this.tracks.length||e>=this.tracks.length||(e++,this.index=(this.index+1)%this.tracks.length,this.currentUrl=null,this.playTrackNow(!0))})}startTrackPlayer(){if(!this.tracks.length)return;this.ensureAudioEl();const t=this.currentTrack;if(t&&(this.currentUrl!==t.url&&(this.currentUrl=t.url,this.el.src=t.url),this.el.volume=this.volume,this.el.paused)){const e=this.el.play();e&&e.catch&&e.catch(()=>{})}}playTrackNow(t=!1){if(!this.tracks.length)return;this.ensureAudioEl();const e=this.currentTrack;if(!e)return;if(this.currentUrl!==e.url)this.currentUrl=e.url,this.el.src=e.url;else if(t)try{this.el.currentTime=0}catch{}this.el.volume=this.volume;const n=this.el.play();n&&n.catch&&n.catch(()=>{})}stopTrackPlayer(){this.el&&!this.el.paused&&this.el.pause()}startBuiltin(){const e=this.fx.ctx;this.mode="builtin",!(!e||e.state!=="running"||!this.enabled||this.hidden||this.tracks.length)&&(this.timer||(this.gain||(this.gain=e.createGain(),this.gain.gain.value=this.volume,this.gain.connect(e.destination)),this.step=0,this.nextTime=e.currentTime+.08,this.timer=setInterval(()=>this.schedule(),100),this.schedule()))}stopBuiltin(){this.timer&&(clearInterval(this.timer),this.timer=null)}schedule(){const t=this.fx.ctx;if(!t||t.state!=="running"||!this.gain)return;const e=ha[this.theme]||ha.green,n=60/e.bpm/2;this.nextTime<t.currentTime-.3&&(this.nextTime=t.currentTime+.05);let i=0;for(;this.nextTime<t.currentTime+.35&&i++<8;)this.playStep(e,this.step,this.nextTime,n),this.step=(this.step+1)%e.steps.length,this.nextTime+=n}playStep(t,e,n,i){var a,l;const s=t.steps[e%t.steps.length];s!=null&&this.note(ca(s),n,t.noteDur,t.noteGain,t.wave,t.filter);const o=(a=t.bass)==null?void 0:a[e%t.bass.length];if(o!=null&&this.note(ca(o),n,t.bassDur,t.bassGain,t.bassWave,0),(l=t.pads)!=null&&l.length&&t.padSpan&&e%t.padSpan===0){const c=t.pads[Math.floor(e/t.padSpan)%t.pads.length],h=t.padSpan*i*1.04;for(const d of c)this.note(ca(d),n,h,t.padGain,t.padWave||"sine",0,t.padAttack||.45)}}note(t,e,n,i,s,o,a=.025){const l=this.fx.ctx;if(!l||!this.gain)return;const c=l.createOscillator(),h=l.createGain();if(c.type=s,c.frequency.setValueAtTime(t,e),h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(i,e+Math.min(a,n*.4)),h.gain.exponentialRampToValueAtTime(1e-4,e+n),o){const d=l.createBiquadFilter();d.type="lowpass",d.frequency.value=o,c.connect(h).connect(d).connect(this.gain)}else c.connect(h).connect(this.gain);c.start(e),c.stop(e+n+.03)}}const da={green:{pitch:1,pick:{wave:"triangle",dur:.09,gain:.15,slide:260},match:{notes:[523,659,784],wave:"sine",dur:.16,gain:.16,step:.06},impact:{freq:170,wave:"triangle",dur:.16,gain:.22,slide:-90,noise:.09,notes:[784,1175],noteGain:.075,step:.045},coin:{notes:[1320,1760],wave:"square",gain:.06,dur:.07,lastDur:.14,step:.06},tool:{wave:"triangle",freq:880,dur:.08,gain:.12,slide:200},error:{wave:"square",freq:200,dur:.14,gain:.08},fail:{notes:[392,330,262,196],wave:"triangle",dur:.3,gain:.14,step:.16},win:{notes:[523,659,784,1047,784,1047,1319],wave:"triangle",dur:.25,gain:.14,step:.11},fireWave:"sawtooth",flipWave:"square",flipFrom:2e3,flipTo:600,noise:1,click:!1,echo:!1},wood:{pitch:.84,pick:{wave:"sine",dur:.1,gain:.17,slide:190},match:{notes:[392,523,659],wave:"triangle",dur:.2,gain:.15,step:.075},impact:{freq:130,wave:"triangle",dur:.18,gain:.22,slide:-70,noise:.1,notes:[660,990],noteGain:.08,step:.05},coin:{notes:[988,1319],wave:"triangle",gain:.1,dur:.09,lastDur:.16,step:.08},tool:{wave:"sine",freq:660,dur:.1,gain:.14,slide:160},error:{wave:"sine",freq:185,dur:.16,gain:.11},fail:{notes:[330,294,247,196],wave:"triangle",dur:.34,gain:.14,step:.17},win:{notes:[392,523,659,784,659,784,1047],wave:"triangle",dur:.26,gain:.14,step:.12},fireWave:"triangle",flipWave:"triangle",flipFrom:1500,flipTo:450,noise:.9,click:!0,echo:!1},night:{pitch:.78,pick:{wave:"sine",dur:.12,gain:.16,slide:120},match:{notes:[392,494,587],wave:"sine",dur:.26,gain:.15,step:.08},impact:{freq:110,wave:"sine",dur:.2,gain:.24,slide:-60,noise:.07,notes:[587,880],noteGain:.07,step:.05},coin:{notes:[1047,1319],wave:"sine",gain:.1,dur:.1,lastDur:.2,step:.07},tool:{wave:"sine",freq:740,dur:.12,gain:.13,slide:100},error:{wave:"sawtooth",freq:150,dur:.18,gain:.06},fail:{notes:[349,311,262,196],wave:"sine",dur:.38,gain:.14,step:.18},win:{notes:[440,554,659,880,659,880,1109],wave:"sine",dur:.3,gain:.14,step:.13},fireWave:"sawtooth",flipWave:"sine",flipFrom:1800,flipTo:500,noise:.8,click:!1,echo:!0}};class ib{constructor(){this.ctx=null,this.sfxGain=null,this.muted=localStorage.getItem("ddp.mute")==="1",this.sfxVolume=.85,this.theme="green",this.bgm=new nb(this)}ensure(){let t=!1;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.sfxGain=this.ctx.createGain(),this.sfxGain.connect(this.ctx.destination),this.applySfxGain(),t=!0}this.ctx.state==="suspended"?this.ctx.resume().then(()=>this.bgm.onContextRunning()).catch(()=>{}):t&&this.bgm.onContextRunning()}applySfxGain(){this.sfxGain&&(this.sfxGain.gain.value=this.muted?0:this.sfxVolume)}setMuted(t){this.muted=!!t;try{localStorage.setItem("ddp.mute",this.muted?"1":"0")}catch{}return this.applySfxGain(),this.muted}toggle(){return this.setMuted(!this.muted)}setSfxVolume(t){const e=Number(t);this.sfxVolume=Number.isFinite(e)?Math.max(0,Math.min(1,e)):.85,this.applySfxGain()}setTheme(t){this.theme=da[t]?t:"green",this.bgm.setTheme(this.theme)}tone(t,e,{type:n="sine",gain:i=.18,at:s=0,slide:o=0}={}){const a=this.ctx;if(!a||!this.sfxGain)return;const l=a.currentTime+s,c=a.createOscillator(),h=a.createGain();c.type=n,c.frequency.setValueAtTime(t,l),o&&c.frequency.exponentialRampToValueAtTime(Math.max(30,t+o),l+e),h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(i,l+.01),h.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(h).connect(this.sfxGain),c.start(l),c.stop(l+e+.02)}noise(t,{gain:e=.15,at:n=0,from:i=800,to:s=3e3}={}){const o=this.ctx;if(!o||!this.sfxGain)return;const a=o.currentTime+n,l=Math.floor(o.sampleRate*t),c=o.createBuffer(1,l,o.sampleRate),h=c.getChannelData(0);for(let g=0;g<l;g++)h[g]=Math.random()*2-1;const d=o.createBufferSource();d.buffer=c;const u=o.createBiquadFilter();u.type="bandpass",u.Q.value=.8,u.frequency.setValueAtTime(i,a),u.frequency.exponentialRampToValueAtTime(s,a+t);const f=o.createGain();f.gain.setValueAtTime(e,a),f.gain.exponentialRampToValueAtTime(1e-4,a+t),d.connect(u).connect(f).connect(this.sfxGain),d.start(a)}play(t,e={}){if(this.muted||(this.ensure(),!this.ctx))return;const n=da[this.theme]||da.green,i=Math.max(0,Math.round(Number(e.combo)||0)),s=i>1?Math.pow(2,Math.min(10,(i-1)*2)/12):1,o=l=>l*n.pitch*s,a=(l,c={})=>{l.notes.forEach((h,d)=>{const u=d===l.notes.length-1,f=c.gainScale?l.gain*c.gainScale:l.gain;this.tone(o(h),u?l.lastDur??l.dur:l.dur,{type:l.wave,gain:f,at:(c.at??0)+d*l.step}),n.echo&&d===l.notes.length-1&&this.tone(o(h),(l.lastDur??l.dur)*1.2,{type:l.wave,gain:f*.35,at:(c.at??0)+d*l.step+.11})})};switch(t){case"pick":this.tone(o(520),n.pick.dur,{type:n.pick.wave,gain:n.pick.gain,slide:n.pick.slide}),n.click&&this.noise(.035,{gain:.05,from:1500,to:500}),n.echo&&this.tone(o(520)*1.5,n.pick.dur,{type:n.pick.wave,gain:n.pick.gain*.35,at:.08});break;case"match":a(n.match),n.click&&this.noise(.05,{gain:.06,from:1200,to:400});break;case"impact":{const l=n.impact;this.tone(l.freq*n.pitch,l.dur,{type:l.wave,gain:l.gain,slide:l.slide}),this.noise(l.dur*.7,{gain:l.noise*n.noise,from:1800,to:250}),l.notes.forEach((c,h)=>{this.tone(o(c),.11,{type:n.match.wave,gain:l.noteGain,at:.015+h*l.step})}),n.echo&&this.tone(o(l.notes[l.notes.length-1])*1.4,.14,{type:n.match.wave,gain:l.noteGain*.4,at:.015+l.notes.length*l.step+.06});break}case"coin":a(n.coin);break;case"tool":this.tone(n.tool.freq*n.pitch,n.tool.dur,{type:n.tool.wave,gain:n.tool.gain,slide:n.tool.slide}),n.click&&this.noise(.04,{gain:.05,from:1300,to:500}),n.echo&&this.tone(n.tool.freq*n.pitch*1.5,n.tool.dur,{type:n.tool.wave,gain:n.tool.gain*.35,at:.09});break;case"fire":this.tone(400,.18,{type:n.fireWave,gain:.1,slide:500}),this.noise(.25,{gain:.08*n.noise});break;case"flip":this.noise(.12,{gain:.08*n.noise,from:n.flipFrom,to:n.flipTo}),this.tone(300,.06,{type:n.flipWave,gain:.05});break;case"shuffle":this.noise(.6,{gain:.18*n.noise,from:300,to:2500});break;case"error":this.tone(o(n.error.freq),n.error.dur,{type:n.error.wave,gain:n.error.gain});break;case"fail":a(n.fail);break;case"win":a(n.win);break}}}const ol=r=>document.querySelector(r),sb=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0;function rb(){const r=ol("#btn-install"),t=ol("#install-hint");if(!r||!t)return;let e=null;window.addEventListener("beforeinstallprompt",s=>{s.preventDefault(),e=s,r.classList.remove("hidden")}),r.onclick=async()=>{e&&(await e.prompt(),await e.userChoice,e=null,r.classList.add("hidden"))},window.addEventListener("appinstalled",()=>t.classList.add("hidden"));const n=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,i=/\bSafari\b/.test(navigator.userAgent)&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(navigator.userAgent);n&&i&&!sb()&&t.classList.remove("hidden")}function ob(){const r=ol("#btn-fullscreen"),t=document.documentElement,e=t.requestFullscreen||t.webkitRequestFullscreen,n=document.exitFullscreen||document.webkitExitFullscreen;if(!r||!matchMedia("(pointer: coarse)").matches||!e)return;const i=()=>document.fullscreenElement||document.webkitFullscreenElement,s=()=>{var l;return(l=e.call(t))==null?void 0:l.catch(()=>{})},o=()=>{r.textContent=i()?"⤡ 退出全屏":"⤢ 全屏"};document.addEventListener("fullscreenchange",o),document.addEventListener("webkitfullscreenchange",o),r.onclick=()=>i()?n.call(document):s(),o(),r.classList.remove("hidden");const a=l=>{l.target instanceof Element&&l.target.closest("#btn-install")||(document.removeEventListener("click",a,!0),i()||s())};document.addEventListener("click",a,!0)}function fu(){rb(),ob()}const ab=document.getElementById("scene"),lb=document.getElementById("board-area"),pu=new r_(ab,()=>({left:0,top:0,right:window.innerWidth,bottom:window.innerHeight})),mu=new ib,Ul=new eb(pu,mu,lb);window.__game=Ul;fu();window.__pwa=fu;const co=()=>{mu.ensure(),window.removeEventListener("pointerdown",co,!0),window.removeEventListener("keydown",co,!0)};window.addEventListener("pointerdown",co,!0);window.addEventListener("keydown",co,!0);if("serviceWorker"in navigator){const r=!!navigator.serviceWorker.controller,t=document.getElementById("update-toast"),e=document.getElementById("btn-update-reload"),n=document.getElementById("btn-update-dismiss");let i=!1;const s=()=>{!r||i||!t||(i=!0,t.classList.remove("hidden"))};e&&(e.onclick=()=>location.reload()),n&&(n.onclick=()=>{t&&t.classList.add("hidden")}),navigator.serviceWorker.addEventListener("controllerchange",s);const o=()=>navigator.serviceWorker.register("/sw.js").then(a=>{a.update().catch(()=>{}),a.waiting&&navigator.serviceWorker.controller&&s(),a.addEventListener("updatefound",()=>{const l=a.installing;l&&l.addEventListener("statechange",()=>{l.state==="installed"&&navigator.serviceWorker.controller&&s()})})}).catch(()=>{});document.readyState==="complete"?o():window.addEventListener("load",o,{once:!0})}h_().finally(()=>Ul.init());let qh=performance.now();function gu(r){requestAnimationFrame(gu);const t=Math.min(.1,(r-qh)/1e3);qh=r,Ul.update(t,r),pu.render()}requestAnimationFrame(gu);
