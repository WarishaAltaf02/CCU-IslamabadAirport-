(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sa="160",Cn={ROTATE:0,DOLLY:1,PAN:2},bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dh=0,sc=1,hh=2,Du=1,Iu=2,Tn=3,Zn=0,Gt=1,Ht=2,Xn=0,Qi=1,rc=2,oc=3,ac=4,fh=5,ui=100,ph=101,mh=102,cc=103,lc=104,gh=200,_h=201,vh=202,xh=203,ra=204,oa=205,yh=206,Mh=207,Sh=208,bh=209,Eh=210,wh=211,Th=212,Ah=213,Ch=214,Rh=0,Lh=1,Ph=2,Nr=3,Dh=4,Ih=5,Uh=6,zh=7,Uu=0,Nh=1,Oh=2,qn=0,Fh=1,kh=2,Bh=3,Hh=4,Gh=5,Vh=6,zu=300,ss=301,rs=302,aa=303,ca=304,Qr=306,Ls=1e3,dn=1001,la=1002,Bt=1003,uc=1004,uo=1005,en=1006,Wh=1007,Ps=1008,Yn=1009,$h=1010,Xh=1011,ba=1012,Nu=1013,Wn=1014,$n=1015,Ds=1016,Ou=1017,Fu=1018,fi=1020,qh=1021,hn=1023,Yh=1024,jh=1025,pi=1026,os=1027,Kh=1028,ku=1029,Zh=1030,Bu=1031,Hu=1033,ho=33776,fo=33777,po=33778,mo=33779,dc=35840,hc=35841,fc=35842,pc=35843,Gu=36196,mc=37492,gc=37496,_c=37808,vc=37809,xc=37810,yc=37811,Mc=37812,Sc=37813,bc=37814,Ec=37815,wc=37816,Tc=37817,Ac=37818,Cc=37819,Rc=37820,Lc=37821,go=36492,Pc=36494,Dc=36495,Jh=36283,Ic=36284,Uc=36285,zc=36286,Vu=3e3,mi=3001,Qh=3200,ef=3201,Wu=0,tf=1,sn="",Ct="srgb",In="srgb-linear",Ea="display-p3",eo="display-p3-linear",Or="linear",mt="srgb",Fr="rec709",kr="p3",Ei=7680,Nc=519,nf=512,sf=513,rf=514,$u=515,of=516,af=517,cf=518,lf=519,Oc=35044,Fc="300 es",ua=1035,Ln=2e3,Br=2001;class Jn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kc=1234567;const es=Math.PI/180,Is=180/Math.PI;function Mi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]).toLowerCase()}function Rt(n,e,t){return Math.max(e,Math.min(t,n))}function wa(n,e){return(n%e+e)%e}function uf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function df(n,e,t){return n!==e?(t-n)/(e-n):0}function bs(n,e,t){return(1-t)*n+t*e}function hf(n,e,t,i){return bs(n,e,1-Math.exp(-t*i))}function ff(n,e=1){return e-Math.abs(wa(n,e*2)-e)}function pf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function mf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function gf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function _f(n,e){return n+Math.random()*(e-n)}function vf(n){return n*(.5-Math.random())}function xf(n){n!==void 0&&(kc=n);let e=kc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yf(n){return n*es}function Mf(n){return n*Is}function da(n){return(n&n-1)===0&&n!==0}function Sf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Hr(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bf(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),f=o((e-i)/2),p=r((i-e)/2),_=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*d,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*d,a*l);break;case"ZXZ":n.set(c*d,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*_,c*p,a*l);break;case"YXY":n.set(c*p,a*u,c*_,a*l);break;case"ZYZ":n.set(c*_,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Nt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Xu={DEG2RAD:es,RAD2DEG:Is,generateUUID:Mi,clamp:Rt,euclideanModulo:wa,mapLinear:uf,inverseLerp:df,lerp:bs,damp:hf,pingpong:ff,smoothstep:pf,smootherstep:mf,randInt:gf,randFloat:_f,randFloatSpread:vf,seededRandom:xf,degToRad:yf,radToDeg:Mf,isPowerOfTwo:da,ceilPowerOfTwo:Sf,floorPowerOfTwo:Hr,setQuaternionFromProperEuler:bf,normalize:Nt,denormalize:Yi};class me{constructor(e=0,t=0){me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class it{constructor(e,t,i,s,r,o,a,c,l){it.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],f=i[2],p=i[5],_=i[8],g=s[0],m=s[3],h=s[6],y=s[1],v=s[4],x=s[7],C=s[2],w=s[5],S=s[8];return r[0]=o*g+a*y+c*C,r[3]=o*m+a*v+c*w,r[6]=o*h+a*x+c*S,r[1]=l*g+u*y+d*C,r[4]=l*m+u*v+d*w,r[7]=l*h+u*x+d*S,r[2]=f*g+p*y+_*C,r[5]=f*m+p*v+_*w,r[8]=f*h+p*x+_*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,f=a*c-u*r,p=l*r-o*c,_=t*d+i*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=d*g,e[1]=(s*l-u*i)*g,e[2]=(a*i-s*o)*g,e[3]=f*g,e[4]=(u*t-s*c)*g,e[5]=(s*r-a*t)*g,e[6]=p*g,e[7]=(i*c-l*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_o.makeScale(e,t)),this}rotate(e){return this.premultiply(_o.makeRotation(-e)),this}translate(e,t){return this.premultiply(_o.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _o=new it;function qu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ef(){const n=Gr("canvas");return n.style.display="block",n}const Bc={};function Es(n){n in Bc||(Bc[n]=!0,console.warn(n))}const Hc=new it().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gc=new it().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),qs={[In]:{transfer:Or,primaries:Fr,toReference:n=>n,fromReference:n=>n},[Ct]:{transfer:mt,primaries:Fr,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[eo]:{transfer:Or,primaries:kr,toReference:n=>n.applyMatrix3(Gc),fromReference:n=>n.applyMatrix3(Hc)},[Ea]:{transfer:mt,primaries:kr,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Gc),fromReference:n=>n.applyMatrix3(Hc).convertLinearToSRGB()}},wf=new Set([In,eo]),ut={enabled:!0,_workingColorSpace:In,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!wf.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=qs[e].toReference,s=qs[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return qs[n].primaries},getTransfer:function(n){return n===sn?Or:qs[n].transfer}};function ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let wi;class Yu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wi===void 0&&(wi=Gr("canvas")),wi.width=e.width,wi.height=e.height;const i=wi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=wi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Gr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ts(t[i]/255)*255):t[i]=ts(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Tf=0;class ju{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Mi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xo(s[o].image)):r.push(xo(s[o]))}else r=xo(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function xo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Af=0;class Vt extends Jn{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,i=dn,s=dn,r=en,o=Ps,a=hn,c=Yn,l=Vt.DEFAULT_ANISOTROPY,u=sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Mi(),this.name="",this.source=new ju(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Es("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===mi?Ct:sn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case la:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case la:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Es("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ct?mi:Vu}set encoding(e){Es("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===mi?Ct:sn}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=zu;Vt.DEFAULT_ANISOTROPY=1;class Lt{constructor(e=0,t=0,i=0,s=1){Lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],_=c[9],g=c[2],m=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+g)<.1&&Math.abs(_+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,x=(p+1)/2,C=(h+1)/2,w=(u+f)/4,S=(d+g)/4,U=(_+m)/4;return v>x&&v>C?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=S/i):x>C?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=U/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=S/r,s=U/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-_)*(m-_)+(d-g)*(d-g)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(d-g)/y,this.z=(f-u)/y,this.w=Math.acos((l+p+h-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cf extends Jn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);const s={width:e,height:t,depth:1};i.encoding!==void 0&&(Es("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===mi?Ct:sn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Vt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ju(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _i extends Cf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ku extends Vt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rf extends Vt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Un{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3];const f=r[o+0],p=r[o+1],_=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=_,e[t+3]=g;return}if(d!==g||c!==f||l!==p||u!==_){let m=1-a;const h=c*f+l*p+u*_+d*g,y=h>=0?1:-1,v=1-h*h;if(v>Number.EPSILON){const C=Math.sqrt(v),w=Math.atan2(C,h*y);m=Math.sin(m*w)/C,a=Math.sin(a*w)/C}const x=a*y;if(c=c*m+f*x,l=l*m+p*x,u=u*m+_*x,d=d*m+g*x,m===1-a){const C=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=C,l*=C,u*=C,d*=C}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[o],f=r[o+1],p=r[o+2],_=r[o+3];return e[t]=a*_+u*d+c*p-l*f,e[t+1]=c*_+u*f+l*d-a*p,e[t+2]=l*_+u*p+a*f-c*d,e[t+3]=u*_-a*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),d=a(r/2),f=c(i/2),p=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=f*u*d+l*p*_,this._y=l*p*d-f*u*_,this._z=l*u*_+f*p*d,this._w=l*u*d-f*p*_;break;case"YXZ":this._x=f*u*d+l*p*_,this._y=l*p*d-f*u*_,this._z=l*u*_-f*p*d,this._w=l*u*d+f*p*_;break;case"ZXY":this._x=f*u*d-l*p*_,this._y=l*p*d+f*u*_,this._z=l*u*_+f*p*d,this._w=l*u*d-f*p*_;break;case"ZYX":this._x=f*u*d-l*p*_,this._y=l*p*d+f*u*_,this._z=l*u*_-f*p*d,this._w=l*u*d+f*p*_;break;case"YZX":this._x=f*u*d+l*p*_,this._y=l*p*d+f*u*_,this._z=l*u*_-f*p*d,this._w=l*u*d-f*p*_;break;case"XZY":this._x=f*u*d-l*p*_,this._y=l*p*d-f*u*_,this._z=l*u*_+f*p*d,this._w=l*u*d+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,i=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yo.copy(this).projectOnVector(e),this.sub(yo)}reflect(e){return this.sub(yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yo=new P,Vc=new Un;class Si{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,an):an.fromBufferAttribute(r,o),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ys.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ys.copy(i.boundingBox)),Ys.applyMatrix4(e.matrixWorld),this.union(Ys)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ps),js.subVectors(this.max,ps),Ti.subVectors(e.a,ps),Ai.subVectors(e.b,ps),Ci.subVectors(e.c,ps),zn.subVectors(Ai,Ti),Nn.subVectors(Ci,Ai),ni.subVectors(Ti,Ci);let t=[0,-zn.z,zn.y,0,-Nn.z,Nn.y,0,-ni.z,ni.y,zn.z,0,-zn.x,Nn.z,0,-Nn.x,ni.z,0,-ni.x,-zn.y,zn.x,0,-Nn.y,Nn.x,0,-ni.y,ni.x,0];return!Mo(t,Ti,Ai,Ci,js)||(t=[1,0,0,0,1,0,0,0,1],!Mo(t,Ti,Ai,Ci,js))?!1:(Ks.crossVectors(zn,Nn),t=[Ks.x,Ks.y,Ks.z],Mo(t,Ti,Ai,Ci,js))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xn=[new P,new P,new P,new P,new P,new P,new P,new P],an=new P,Ys=new Si,Ti=new P,Ai=new P,Ci=new P,zn=new P,Nn=new P,ni=new P,ps=new P,js=new P,Ks=new P,ii=new P;function Mo(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ii.fromArray(n,r);const a=s.x*Math.abs(ii.x)+s.y*Math.abs(ii.y)+s.z*Math.abs(ii.z),c=e.dot(ii),l=t.dot(ii),u=i.dot(ii);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Lf=new Si,ms=new P,So=new P;class us{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Lf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ms.subVectors(e,this.center);const t=ms.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ms,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(So.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ms.copy(e.center).add(So)),this.expandByPoint(ms.copy(e.center).sub(So))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const yn=new P,bo=new P,Zs=new P,On=new P,Eo=new P,Js=new P,wo=new P;class to{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yn.copy(this.origin).addScaledVector(this.direction,t),yn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){bo.copy(e).add(t).multiplyScalar(.5),Zs.copy(t).sub(e).normalize(),On.copy(this.origin).sub(bo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Zs),a=On.dot(this.direction),c=-On.dot(Zs),l=On.lengthSq(),u=Math.abs(1-o*o);let d,f,p,_;if(u>0)if(d=o*c-a,f=o*a-c,_=r*u,d>=0)if(f>=-_)if(f<=_){const g=1/u;d*=g,f*=g,p=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f<=-_?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=_?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(bo).addScaledVector(Zs,f),p}intersectSphere(e,t){yn.subVectors(e.center,this.origin);const i=yn.dot(this.direction),s=yn.dot(yn)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,yn)!==null}intersectTriangle(e,t,i,s,r){Eo.subVectors(t,e),Js.subVectors(i,e),wo.crossVectors(Eo,Js);let o=this.direction.dot(wo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;On.subVectors(this.origin,e);const c=a*this.direction.dot(Js.crossVectors(On,Js));if(c<0)return null;const l=a*this.direction.dot(Eo.cross(On));if(l<0||c+l>o)return null;const u=-a*On.dot(wo);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class at{constructor(e,t,i,s,r,o,a,c,l,u,d,f,p,_,g,m){at.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,d,f,p,_,g,m)}set(e,t,i,s,r,o,a,c,l,u,d,f,p,_,g,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=_,h[11]=g,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new at().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Ri.setFromMatrixColumn(e,0).length(),r=1/Ri.setFromMatrixColumn(e,1).length(),o=1/Ri.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=o*u,p=o*d,_=a*u,g=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+_*l,t[5]=f-g*l,t[9]=-a*c,t[2]=g-f*l,t[6]=_+p*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,p=c*d,_=l*u,g=l*d;t[0]=f+g*a,t[4]=_*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-_,t[6]=g+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,p=c*d,_=l*u,g=l*d;t[0]=f-g*a,t[4]=-o*d,t[8]=_+p*a,t[1]=p+_*a,t[5]=o*u,t[9]=g-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,p=o*d,_=a*u,g=a*d;t[0]=c*u,t[4]=_*l-p,t[8]=f*l+g,t[1]=c*d,t[5]=g*l+f,t[9]=p*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,p=o*l,_=a*c,g=a*l;t[0]=c*u,t[4]=g-f*d,t[8]=_*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*d+_,t[10]=f-g*d}else if(e.order==="XZY"){const f=o*c,p=o*l,_=a*c,g=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+g,t[5]=o*u,t[9]=p*d-_,t[2]=_*d-p,t[6]=a*u,t[10]=g*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pf,e,Df)}lookAt(e,t,i){const s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Fn.crossVectors(i,$t),Fn.lengthSq()===0&&(Math.abs(i.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Fn.crossVectors(i,$t)),Fn.normalize(),Qs.crossVectors($t,Fn),s[0]=Fn.x,s[4]=Qs.x,s[8]=$t.x,s[1]=Fn.y,s[5]=Qs.y,s[9]=$t.y,s[2]=Fn.z,s[6]=Qs.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],f=i[9],p=i[13],_=i[2],g=i[6],m=i[10],h=i[14],y=i[3],v=i[7],x=i[11],C=i[15],w=s[0],S=s[4],U=s[8],M=s[12],E=s[1],k=s[5],W=s[9],J=s[13],D=s[2],O=s[6],B=s[10],H=s[14],Z=s[3],Q=s[7],re=s[11],de=s[15];return r[0]=o*w+a*E+c*D+l*Z,r[4]=o*S+a*k+c*O+l*Q,r[8]=o*U+a*W+c*B+l*re,r[12]=o*M+a*J+c*H+l*de,r[1]=u*w+d*E+f*D+p*Z,r[5]=u*S+d*k+f*O+p*Q,r[9]=u*U+d*W+f*B+p*re,r[13]=u*M+d*J+f*H+p*de,r[2]=_*w+g*E+m*D+h*Z,r[6]=_*S+g*k+m*O+h*Q,r[10]=_*U+g*W+m*B+h*re,r[14]=_*M+g*J+m*H+h*de,r[3]=y*w+v*E+x*D+C*Z,r[7]=y*S+v*k+x*O+C*Q,r[11]=y*U+v*W+x*B+C*re,r[15]=y*M+v*J+x*H+C*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],p=e[14],_=e[3],g=e[7],m=e[11],h=e[15];return _*(+r*c*d-s*l*d-r*a*f+i*l*f+s*a*p-i*c*p)+g*(+t*c*p-t*l*f+r*o*f-s*o*p+s*l*u-r*c*u)+m*(+t*l*d-t*a*p-r*o*d+i*o*p+r*a*u-i*l*u)+h*(-s*a*u-t*c*d+t*a*f+s*o*d-i*o*f+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],p=e[11],_=e[12],g=e[13],m=e[14],h=e[15],y=d*m*l-g*f*l+g*c*p-a*m*p-d*c*h+a*f*h,v=_*f*l-u*m*l-_*c*p+o*m*p+u*c*h-o*f*h,x=u*g*l-_*d*l+_*a*p-o*g*p-u*a*h+o*d*h,C=_*d*c-u*g*c-_*a*f+o*g*f+u*a*m-o*d*m,w=t*y+i*v+s*x+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/w;return e[0]=y*S,e[1]=(g*f*r-d*m*r-g*s*p+i*m*p+d*s*h-i*f*h)*S,e[2]=(a*m*r-g*c*r+g*s*l-i*m*l-a*s*h+i*c*h)*S,e[3]=(d*c*r-a*f*r-d*s*l+i*f*l+a*s*p-i*c*p)*S,e[4]=v*S,e[5]=(u*m*r-_*f*r+_*s*p-t*m*p-u*s*h+t*f*h)*S,e[6]=(_*c*r-o*m*r-_*s*l+t*m*l+o*s*h-t*c*h)*S,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*p+t*c*p)*S,e[8]=x*S,e[9]=(_*d*r-u*g*r-_*i*p+t*g*p+u*i*h-t*d*h)*S,e[10]=(o*g*r-_*a*r+_*i*l-t*g*l-o*i*h+t*a*h)*S,e[11]=(u*a*r-o*d*r-u*i*l+t*d*l+o*i*p-t*a*p)*S,e[12]=C*S,e[13]=(u*g*s-_*d*s+_*i*f-t*g*f-u*i*m+t*d*m)*S,e[14]=(_*a*s-o*g*s-_*i*c+t*g*c+o*i*m-t*a*m)*S,e[15]=(o*d*s-u*a*s+u*i*c-t*d*c-o*i*f+t*a*f)*S,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,f=r*l,p=r*u,_=r*d,g=o*u,m=o*d,h=a*d,y=c*l,v=c*u,x=c*d,C=i.x,w=i.y,S=i.z;return s[0]=(1-(g+h))*C,s[1]=(p+x)*C,s[2]=(_-v)*C,s[3]=0,s[4]=(p-x)*w,s[5]=(1-(f+h))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(_+v)*S,s[9]=(m-y)*S,s[10]=(1-(f+g))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Ri.set(s[0],s[1],s[2]).length();const o=Ri.set(s[4],s[5],s[6]).length(),a=Ri.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],cn.copy(this);const l=1/r,u=1/o,d=1/a;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=u,cn.elements[5]*=u,cn.elements[6]*=u,cn.elements[8]*=d,cn.elements[9]*=d,cn.elements[10]*=d,t.setFromRotationMatrix(cn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ln){const c=this.elements,l=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let p,_;if(a===Ln)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Br)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ln){const c=this.elements,l=1/(t-e),u=1/(i-s),d=1/(o-r),f=(t+e)*l,p=(i+s)*u;let _,g;if(a===Ln)_=(o+r)*d,g=-2*d;else if(a===Br)_=r*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ri=new P,cn=new at,Pf=new P(0,0,0),Df=new P(1,1,1),Fn=new P,Qs=new P,$t=new P,Wc=new at,$c=new Un;class Hs{constructor(e=0,t=0,i=0,s=Hs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $c.setFromEuler(this),this.setFromQuaternion($c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hs.DEFAULT_ORDER="XYZ";class Ta{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let If=0;const Xc=new P,Li=new Un,Mn=new at,er=new P,gs=new P,Uf=new P,zf=new Un,qc=new P(1,0,0),Yc=new P(0,1,0),jc=new P(0,0,1),Nf={type:"added"},Of={type:"removed"};class ht extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ht.DEFAULT_UP.clone();const e=new P,t=new Hs,i=new Un,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new it}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(qc,e)}rotateY(e){return this.rotateOnAxis(Yc,e)}rotateZ(e){return this.rotateOnAxis(jc,e)}translateOnAxis(e,t){return Xc.copy(e).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qc,e)}translateY(e){return this.translateOnAxis(Yc,e)}translateZ(e){return this.translateOnAxis(jc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?er.copy(e):er.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(gs,er,this.up):Mn.lookAt(er,gs,this.up),this.quaternion.setFromRotationMatrix(Mn),s&&(Mn.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(Mn),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Nf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Of)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,Uf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,zf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++){const r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++){const a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}ht.DEFAULT_UP=new P(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new P,Sn=new P,To=new P,bn=new P,Pi=new P,Di=new P,Kc=new P,Ao=new P,Co=new P,Ro=new P;let tr=!1;class tn{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ln.subVectors(e,t),s.cross(ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ln.subVectors(s,t),Sn.subVectors(i,t),To.subVectors(e,t);const o=ln.dot(ln),a=ln.dot(Sn),c=ln.dot(To),l=Sn.dot(Sn),u=Sn.dot(To),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,p=(l*c-a*u)*f,_=(o*u-a*c)*f;return r.set(1-p-_,_,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getUV(e,t,i,s,r,o,a,c){return tr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),tr=!0),this.getInterpolation(e,t,i,s,r,o,a,c)}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bn.x),c.addScaledVector(o,bn.y),c.addScaledVector(a,bn.z),c)}static isFrontFacing(e,t,i,s){return ln.subVectors(i,t),Sn.subVectors(e,t),ln.cross(Sn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),ln.cross(Sn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return tn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return tr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),tr=!0),tn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return tn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Pi.subVectors(s,i),Di.subVectors(r,i),Ao.subVectors(e,i);const c=Pi.dot(Ao),l=Di.dot(Ao);if(c<=0&&l<=0)return t.copy(i);Co.subVectors(e,s);const u=Pi.dot(Co),d=Di.dot(Co);if(u>=0&&d<=u)return t.copy(s);const f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Pi,o);Ro.subVectors(e,r);const p=Pi.dot(Ro),_=Di.dot(Ro);if(_>=0&&p<=_)return t.copy(r);const g=p*l-c*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(i).addScaledVector(Di,a);const m=u*_-p*d;if(m<=0&&d-u>=0&&p-_>=0)return Kc.subVectors(r,s),a=(d-u)/(d-u+(p-_)),t.copy(s).addScaledVector(Kc,a);const h=1/(m+g+f);return o=g*h,a=f*h,t.copy(i).addScaledVector(Pi,o).addScaledVector(Di,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},nr={h:0,s:0,l:0};function Lo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=wa(e,1),t=Rt(t,0,1),i=Rt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Lo(o,r,e+1/3),this.g=Lo(o,r,e),this.b=Lo(o,r,e-1/3)}return ut.toWorkingColorSpace(this,s),this}setStyle(e,t=Ct){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){const i=Zu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=vo(e.r),this.g=vo(e.g),this.b=vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return ut.fromWorkingColorSpace(zt.copy(this),e),Math.round(Rt(zt.r*255,0,255))*65536+Math.round(Rt(zt.g*255,0,255))*256+Math.round(Rt(zt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(zt.copy(this),t);const i=zt.r,s=zt.g,r=zt.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Ct){ut.fromWorkingColorSpace(zt.copy(this),e);const t=zt.r,i=zt.g,s=zt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(nr);const i=bs(kn.h,nr.h,t),s=bs(kn.s,nr.s,t),r=bs(kn.l,nr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new Je;Je.NAMES=Zu;let Ff=0;class ds extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=Qi,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ra,this.blendDst=oa,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ei,this.stencilZFail=Ei,this.stencilZPass=Ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(i.blending=this.blending),this.side!==Zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ra&&(i.blendSrc=this.blendSrc),this.blendDst!==oa&&(i.blendDst=this.blendDst),this.blendEquation!==ui&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ei&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ei&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ei&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Qn extends ds{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const St=new P,ir=new me;class Kt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Oc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ir.fromBufferAttribute(this,t),ir.applyMatrix3(e),this.setXY(t,ir.x,ir.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),s=Nt(s,this.array),r=Nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oc&&(e.usage=this.usage),e}}class Ju extends Kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Qu extends Kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class lt extends Kt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let kf=0;const Jt=new at,Po=new ht,Ii=new P,Xt=new Si,_s=new Si,Tt=new P;class Dt extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qu(e)?Qu:Ju)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new it().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,i){return Jt.makeTranslation(e,t,i),this.applyMatrix4(Jt),this}scale(e,t,i){return Jt.makeScale(e,t,i),this.applyMatrix4(Jt),this}lookAt(e){return Po.lookAt(e),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(e){const t=[];for(let i=0,s=e.length;i<s;i++){const r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new lt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Xt.setFromBufferAttribute(r),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];_s.setFromBufferAttribute(a),this.morphTargetsRelative?(Tt.addVectors(Xt.min,_s.min),Xt.expandByPoint(Tt),Tt.addVectors(Xt.max,_s.max),Xt.expandByPoint(Tt)):(Xt.expandByPoint(_s.min),Xt.expandByPoint(_s.max))}Xt.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Tt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Tt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Tt.fromBufferAttribute(a,l),c&&(Ii.fromBufferAttribute(e,l),Tt.add(Ii)),s=Math.max(s,i.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*a),4));const c=this.getAttribute("tangent").array,l=[],u=[];for(let E=0;E<a;E++)l[E]=new P,u[E]=new P;const d=new P,f=new P,p=new P,_=new me,g=new me,m=new me,h=new P,y=new P;function v(E,k,W){d.fromArray(s,E*3),f.fromArray(s,k*3),p.fromArray(s,W*3),_.fromArray(o,E*2),g.fromArray(o,k*2),m.fromArray(o,W*2),f.sub(d),p.sub(d),g.sub(_),m.sub(_);const J=1/(g.x*m.y-m.x*g.y);isFinite(J)&&(h.copy(f).multiplyScalar(m.y).addScaledVector(p,-g.y).multiplyScalar(J),y.copy(p).multiplyScalar(g.x).addScaledVector(f,-m.x).multiplyScalar(J),l[E].add(h),l[k].add(h),l[W].add(h),u[E].add(y),u[k].add(y),u[W].add(y))}let x=this.groups;x.length===0&&(x=[{start:0,count:i.length}]);for(let E=0,k=x.length;E<k;++E){const W=x[E],J=W.start,D=W.count;for(let O=J,B=J+D;O<B;O+=3)v(i[O+0],i[O+1],i[O+2])}const C=new P,w=new P,S=new P,U=new P;function M(E){S.fromArray(r,E*3),U.copy(S);const k=l[E];C.copy(k),C.sub(S.multiplyScalar(S.dot(k))).normalize(),w.crossVectors(U,k);const J=w.dot(u[E])<0?-1:1;c[E*4]=C.x,c[E*4+1]=C.y,c[E*4+2]=C.z,c[E*4+3]=J}for(let E=0,k=x.length;E<k;++E){const W=x[E],J=W.start,D=W.count;for(let O=J,B=J+D;O<B;O+=3)M(i[O+0]),M(i[O+1]),M(i[O+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,u=new P,d=new P;if(e)for(let f=0,p=e.count;f<p;f+=3){const _=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u);let p=0,_=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?p=c[g]*a.data.stride+a.offset:p=c[g]*u;for(let h=0;h<u;h++)f[_++]=l[p++]}return new Kt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Dt,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,i);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){const f=l[u],p=e(f,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){const p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],d=r[l];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zc=new at,si=new to,sr=new us,Jc=new P,Ui=new P,zi=new P,Ni=new P,Do=new P,rr=new P,or=new me,ar=new me,cr=new me,Qc=new P,el=new P,tl=new P,lr=new P,ur=new P;class Fe extends ht{constructor(e=new Dt,t=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){rr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],d=r[c];u!==0&&(Do.fromBufferAttribute(d,e),o?rr.addScaledVector(Do,u):rr.addScaledVector(Do.sub(t),u))}t.add(rr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sr.copy(i.boundingSphere),sr.applyMatrix4(r),si.copy(e.ray).recast(e.near),!(sr.containsPoint(si.origin)===!1&&(si.intersectSphere(sr,Jc)===null||si.origin.distanceToSquared(Jc)>(e.far-e.near)**2))&&(Zc.copy(r).invert(),si.copy(e.ray).applyMatrix4(Zc),!(i.boundingBox!==null&&si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,si)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){const m=f[_],h=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,C=v;x<C;x+=3){const w=a.getX(x),S=a.getX(x+1),U=a.getX(x+2);s=dr(this,h,e,i,l,u,d,w,S,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=_,h=g;m<h;m+=3){const y=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=dr(this,o,e,i,l,u,d,y,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){const m=f[_],h=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,C=v;x<C;x+=3){const w=x,S=x+1,U=x+2;s=dr(this,h,e,i,l,u,d,w,S,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=_,h=g;m<h;m+=3){const y=m,v=m+1,x=m+2;s=dr(this,o,e,i,l,u,d,y,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Bf(n,e,t,i,s,r,o,a){let c;if(e.side===Gt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Zn,a),c===null)return null;ur.copy(a),ur.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(ur);return l<t.near||l>t.far?null:{distance:l,point:ur.clone(),object:n}}function dr(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Ui),n.getVertexPosition(c,zi),n.getVertexPosition(l,Ni);const u=Bf(n,e,t,i,Ui,zi,Ni,lr);if(u){s&&(or.fromBufferAttribute(s,a),ar.fromBufferAttribute(s,c),cr.fromBufferAttribute(s,l),u.uv=tn.getInterpolation(lr,Ui,zi,Ni,or,ar,cr,new me)),r&&(or.fromBufferAttribute(r,a),ar.fromBufferAttribute(r,c),cr.fromBufferAttribute(r,l),u.uv1=tn.getInterpolation(lr,Ui,zi,Ni,or,ar,cr,new me),u.uv2=u.uv1),o&&(Qc.fromBufferAttribute(o,a),el.fromBufferAttribute(o,c),tl.fromBufferAttribute(o,l),u.normal=tn.getInterpolation(lr,Ui,zi,Ni,Qc,el,tl,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new P,materialIndex:0};tn.getNormal(Ui,zi,Ni,d.normal),u.face=d}return u}class et extends Dt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],d=[];let f=0,p=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(d,2));function _(g,m,h,y,v,x,C,w,S,U,M){const E=x/S,k=C/U,W=x/2,J=C/2,D=w/2,O=S+1,B=U+1;let H=0,Z=0;const Q=new P;for(let re=0;re<B;re++){const de=re*k-J;for(let fe=0;fe<O;fe++){const j=fe*E-W;Q[g]=j*y,Q[m]=de*v,Q[h]=D,l.push(Q.x,Q.y,Q.z),Q[g]=0,Q[m]=0,Q[h]=w>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(fe/S),d.push(1-re/U),H+=1}}for(let re=0;re<U;re++)for(let de=0;de<S;de++){const fe=f+de+O*re,j=f+de+O*(re+1),oe=f+(de+1)+O*(re+1),be=f+(de+1)+O*re;c.push(fe,j,be),c.push(j,oe,be),Z+=6}a.addGroup(p,Z,M),p+=Z,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new et(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function as(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Ft(n){const e={};for(let t=0;t<n.length;t++){const i=as(n[t]);for(const s in i)e[s]=i[s]}return e}function Hf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ed(n){return n.getRenderTarget()===null?n.outputColorSpace:ut.workingColorSpace}const Gf={clone:as,merge:Ft};var Vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vi extends ds{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vf,this.fragmentShader=Wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=as(e.uniforms),this.uniformsGroups=Hf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class td extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Ln}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class nn extends td{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(es*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Oi=-90,Fi=1;class $f extends ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new nn(Oi,Fi,e,t);s.layers=this.layers,this.add(s);const r=new nn(Oi,Fi,e,t);r.layers=this.layers,this.add(r);const o=new nn(Oi,Fi,e,t);o.layers=this.layers,this.add(o);const a=new nn(Oi,Fi,e,t);a.layers=this.layers,this.add(a);const c=new nn(Oi,Fi,e,t);c.layers=this.layers,this.add(c);const l=new nn(Oi,Fi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Ln)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class nd extends Vt{constructor(e,t,i,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:ss,super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xf extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(Es("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===mi?Ct:sn),this.texture=new nd(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:en}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new et(5,5,5),r=new vi({name:"CubemapFromEquirect",uniforms:as(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gt,blending:Xn});r.uniforms.tEquirect.value=t;const o=new Fe(s,r),a=t.minFilter;return t.minFilter===Ps&&(t.minFilter=en),new $f(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const Io=new P,qf=new P,Yf=new it;class Gn{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Io.subVectors(i,t).cross(qf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Io),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Yf.getNormalMatrix(e),s=this.coplanarPoint(Io).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new us,hr=new P;class Aa{constructor(e=new Gn,t=new Gn,i=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ln){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],f=s[7],p=s[8],_=s[9],g=s[10],m=s[11],h=s[12],y=s[13],v=s[14],x=s[15];if(i[0].setComponents(c-r,f-l,m-p,x-h).normalize(),i[1].setComponents(c+r,f+l,m+p,x+h).normalize(),i[2].setComponents(c+o,f+u,m+_,x+y).normalize(),i[3].setComponents(c-o,f-u,m-_,x-y).normalize(),i[4].setComponents(c-a,f-d,m-g,x-v).normalize(),t===Ln)i[5].setComponents(c+a,f+d,m+g,x+v).normalize();else if(t===Br)i[5].setComponents(a,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(e){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(hr.x=s.normal.x>0?e.max.x:e.min.x,hr.y=s.normal.y>0?e.max.y:e.min.y,hr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function id(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function jf(n,e){const t=e.isWebGL2,i=new WeakMap;function s(l,u){const d=l.array,f=l.usage,p=d.byteLength,_=n.createBuffer();n.bindBuffer(u,_),n.bufferData(u,d,f),l.onUploadCallback();let g;if(d instanceof Float32Array)g=n.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=n.SHORT;else if(d instanceof Uint32Array)g=n.UNSIGNED_INT;else if(d instanceof Int32Array)g=n.INT;else if(d instanceof Int8Array)g=n.BYTE;else if(d instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,u,d){const f=u.array,p=u._updateRange,_=u.updateRanges;if(n.bindBuffer(d,l),p.count===-1&&_.length===0&&n.bufferSubData(d,0,f),_.length!==0){for(let g=0,m=_.length;g<m;g++){const h=_[g];t?n.bufferSubData(d,h.start*f.BYTES_PER_ELEMENT,f,h.start,h.count):n.bufferSubData(d,h.start*f.BYTES_PER_ELEMENT,f.subarray(h.start,h.start+h.count))}u.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(d,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):n.bufferSubData(d,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=i.get(l);u&&(n.deleteBuffer(u.buffer),i.delete(l))}function c(l,u){if(l.isGLBufferAttribute){const f=i.get(l);(!f||f.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const d=i.get(l);if(d===void 0)i.set(l,s(l,u));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,u),d.version=l.version}}return{get:o,remove:a,update:c}}class Gs extends Dt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,d=e/a,f=t/c,p=[],_=[],g=[],m=[];for(let h=0;h<u;h++){const y=h*f-o;for(let v=0;v<l;v++){const x=v*d-r;_.push(x,-y,0),g.push(0,0,1),m.push(v/a),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let y=0;y<a;y++){const v=y+l*h,x=y+l*(h+1),C=y+1+l*(h+1),w=y+1+l*h;p.push(v,x,w),p.push(x,C,w)}this.setIndex(p),this.setAttribute("position",new lt(_,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gs(e.width,e.height,e.widthSegments,e.heightSegments)}}var Kf=`#ifdef USE_ALPHAHASH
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
#endif`,ep=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,tp=`#ifdef USE_ALPHATEST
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
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lp=`#ifdef USE_IRIDESCENCE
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
#endif`,up=`#ifdef USE_BUMPMAP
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ap=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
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
}`,Fp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gp=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Vp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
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
#endif`,jp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Kp=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,em=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,nm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,om=`#if defined( USE_POINTS_UV )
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
#endif`,am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,dm=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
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
#endif`,_m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vm=`#ifdef USE_NORMALMAP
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
#endif`,Sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Em=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,wm=`#ifdef PREMULTIPLIED_ALPHA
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
#endif`,Lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Um=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fm=`#ifdef USE_SKINNING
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
#endif`,km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bm=`#ifdef USE_SPECULARMAP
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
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
}`,e0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`#include <common>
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
}`,n0=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,i0=`#define DISTANCE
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
}`,s0=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,c0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,l0=`#include <common>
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
}`,u0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,d0=`#define LAMBERT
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
}`,h0=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,f0=`#define MATCAP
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
}`,p0=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,m0=`#define NORMAL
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
}`,g0=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_0=`#define PHONG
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
}`,v0=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,x0=`#define STANDARD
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
}`,y0=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,M0=`#define TOON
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
}`,S0=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,b0=`uniform float size;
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
}`,E0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,w0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,T0=`uniform vec3 color;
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
}`,A0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,C0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ze={alphahash_fragment:Kf,alphahash_pars_fragment:Zf,alphamap_fragment:Jf,alphamap_pars_fragment:Qf,alphatest_fragment:ep,alphatest_pars_fragment:tp,aomap_fragment:np,aomap_pars_fragment:ip,batching_pars_vertex:sp,batching_vertex:rp,begin_vertex:op,beginnormal_vertex:ap,bsdfs:cp,iridescence_fragment:lp,bumpmap_pars_fragment:up,clipping_planes_fragment:dp,clipping_planes_pars_fragment:hp,clipping_planes_pars_vertex:fp,clipping_planes_vertex:pp,color_fragment:mp,color_pars_fragment:gp,color_pars_vertex:_p,color_vertex:vp,common:xp,cube_uv_reflection_fragment:yp,defaultnormal_vertex:Mp,displacementmap_pars_vertex:Sp,displacementmap_vertex:bp,emissivemap_fragment:Ep,emissivemap_pars_fragment:wp,colorspace_fragment:Tp,colorspace_pars_fragment:Ap,envmap_fragment:Cp,envmap_common_pars_fragment:Rp,envmap_pars_fragment:Lp,envmap_pars_vertex:Pp,envmap_physical_pars_fragment:Vp,envmap_vertex:Dp,fog_vertex:Ip,fog_pars_vertex:Up,fog_fragment:zp,fog_pars_fragment:Np,gradientmap_pars_fragment:Op,lightmap_fragment:Fp,lightmap_pars_fragment:kp,lights_lambert_fragment:Bp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Gp,lights_toon_fragment:Wp,lights_toon_pars_fragment:$p,lights_phong_fragment:Xp,lights_phong_pars_fragment:qp,lights_physical_fragment:Yp,lights_physical_pars_fragment:jp,lights_fragment_begin:Kp,lights_fragment_maps:Zp,lights_fragment_end:Jp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:nm,map_fragment:im,map_pars_fragment:sm,map_particle_fragment:rm,map_particle_pars_fragment:om,metalnessmap_fragment:am,metalnessmap_pars_fragment:cm,morphcolor_vertex:lm,morphnormal_vertex:um,morphtarget_pars_vertex:dm,morphtarget_vertex:hm,normal_fragment_begin:fm,normal_fragment_maps:pm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:_m,normalmap_pars_fragment:vm,clearcoat_normal_fragment_begin:xm,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:Sm,opaque_fragment:bm,packing:Em,premultiplied_alpha_fragment:wm,project_vertex:Tm,dithering_fragment:Am,dithering_pars_fragment:Cm,roughnessmap_fragment:Rm,roughnessmap_pars_fragment:Lm,shadowmap_pars_fragment:Pm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Im,shadowmask_pars_fragment:Um,skinbase_vertex:zm,skinning_pars_vertex:Nm,skinning_vertex:Om,skinnormal_vertex:Fm,specularmap_fragment:km,specularmap_pars_fragment:Bm,tonemapping_fragment:Hm,tonemapping_pars_fragment:Gm,transmission_fragment:Vm,transmission_pars_fragment:Wm,uv_pars_fragment:$m,uv_pars_vertex:Xm,uv_vertex:qm,worldpos_vertex:Ym,background_vert:jm,background_frag:Km,backgroundCube_vert:Zm,backgroundCube_frag:Jm,cube_vert:Qm,cube_frag:e0,depth_vert:t0,depth_frag:n0,distanceRGBA_vert:i0,distanceRGBA_frag:s0,equirect_vert:r0,equirect_frag:o0,linedashed_vert:a0,linedashed_frag:c0,meshbasic_vert:l0,meshbasic_frag:u0,meshlambert_vert:d0,meshlambert_frag:h0,meshmatcap_vert:f0,meshmatcap_frag:p0,meshnormal_vert:m0,meshnormal_frag:g0,meshphong_vert:_0,meshphong_frag:v0,meshphysical_vert:x0,meshphysical_frag:y0,meshtoon_vert:M0,meshtoon_frag:S0,points_vert:b0,points_frag:E0,shadow_vert:w0,shadow_frag:T0,sprite_vert:A0,sprite_frag:C0},ve={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},gn={basic:{uniforms:Ft([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Ft([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Ft([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Ft([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Ft([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Ft([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Ft([ve.points,ve.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Ft([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Ft([ve.common,ve.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Ft([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Ft([ve.sprite,ve.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Ft([ve.common,ve.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Ft([ve.lights,ve.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};gn.physical={uniforms:Ft([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const fr={r:0,b:0,g:0};function R0(n,e,t,i,s,r,o){const a=new Je(0);let c=r===!0?0:1,l,u,d=null,f=0,p=null;function _(m,h){let y=!1,v=h.isScene===!0?h.background:null;v&&v.isTexture&&(v=(h.backgroundBlurriness>0?t:e).get(v)),v===null?g(a,c):v&&v.isColor&&(g(v,1),y=!0);const x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Qr)?(u===void 0&&(u=new Fe(new et(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:as(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=h.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,u.material.toneMapped=ut.getTransfer(v.colorSpace)!==mt,(d!==v||f!==v.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=v,f=v.version,p=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Fe(new Gs(2,2),new vi({name:"BackgroundMaterial",uniforms:as(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,l.material.toneMapped=ut.getTransfer(v.colorSpace)!==mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||f!==v.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=v,f=v.version,p=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,h){m.getRGB(fr,ed(n)),i.buffers.color.setClear(fr.r,fr.g,fr.b,h,o)}return{getClearColor:function(){return a},setClearColor:function(m,h=1){a.set(m),c=h,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,g(a,c)},render:_}}function L0(n,e,t,i){const s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=m(null);let l=c,u=!1;function d(D,O,B,H,Z){let Q=!1;if(o){const re=g(H,B,O);l!==re&&(l=re,p(l.object)),Q=h(D,H,B,Z),Q&&y(D,H,B,Z)}else{const re=O.wireframe===!0;(l.geometry!==H.id||l.program!==B.id||l.wireframe!==re)&&(l.geometry=H.id,l.program=B.id,l.wireframe=re,Q=!0)}Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(Q||u)&&(u=!1,U(D,O,B,H),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(D){return i.isWebGL2?n.bindVertexArray(D):r.bindVertexArrayOES(D)}function _(D){return i.isWebGL2?n.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function g(D,O,B){const H=B.wireframe===!0;let Z=a[D.id];Z===void 0&&(Z={},a[D.id]=Z);let Q=Z[O.id];Q===void 0&&(Q={},Z[O.id]=Q);let re=Q[H];return re===void 0&&(re=m(f()),Q[H]=re),re}function m(D){const O=[],B=[],H=[];for(let Z=0;Z<s;Z++)O[Z]=0,B[Z]=0,H[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:B,attributeDivisors:H,object:D,attributes:{},index:null}}function h(D,O,B,H){const Z=l.attributes,Q=O.attributes;let re=0;const de=B.getAttributes();for(const fe in de)if(de[fe].location>=0){const oe=Z[fe];let be=Q[fe];if(be===void 0&&(fe==="instanceMatrix"&&D.instanceMatrix&&(be=D.instanceMatrix),fe==="instanceColor"&&D.instanceColor&&(be=D.instanceColor)),oe===void 0||oe.attribute!==be||be&&oe.data!==be.data)return!0;re++}return l.attributesNum!==re||l.index!==H}function y(D,O,B,H){const Z={},Q=O.attributes;let re=0;const de=B.getAttributes();for(const fe in de)if(de[fe].location>=0){let oe=Q[fe];oe===void 0&&(fe==="instanceMatrix"&&D.instanceMatrix&&(oe=D.instanceMatrix),fe==="instanceColor"&&D.instanceColor&&(oe=D.instanceColor));const be={};be.attribute=oe,oe&&oe.data&&(be.data=oe.data),Z[fe]=be,re++}l.attributes=Z,l.attributesNum=re,l.index=H}function v(){const D=l.newAttributes;for(let O=0,B=D.length;O<B;O++)D[O]=0}function x(D){C(D,0)}function C(D,O){const B=l.newAttributes,H=l.enabledAttributes,Z=l.attributeDivisors;B[D]=1,H[D]===0&&(n.enableVertexAttribArray(D),H[D]=1),Z[D]!==O&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,O),Z[D]=O)}function w(){const D=l.newAttributes,O=l.enabledAttributes;for(let B=0,H=O.length;B<H;B++)O[B]!==D[B]&&(n.disableVertexAttribArray(B),O[B]=0)}function S(D,O,B,H,Z,Q,re){re===!0?n.vertexAttribIPointer(D,O,B,Z,Q):n.vertexAttribPointer(D,O,B,H,Z,Q)}function U(D,O,B,H){if(i.isWebGL2===!1&&(D.isInstancedMesh||H.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();const Z=H.attributes,Q=B.getAttributes(),re=O.defaultAttributeValues;for(const de in Q){const fe=Q[de];if(fe.location>=0){let j=Z[de];if(j===void 0&&(de==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),de==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){const oe=j.normalized,be=j.itemSize,Ue=t.get(j);if(Ue===void 0)continue;const Te=Ue.buffer,ke=Ue.type,He=Ue.bytesPerElement,Ie=i.isWebGL2===!0&&(ke===n.INT||ke===n.UNSIGNED_INT||j.gpuType===Nu);if(j.isInterleavedBufferAttribute){const Ge=j.data,z=Ge.stride,ge=j.offset;if(Ge.isInstancedInterleavedBuffer){for(let ne=0;ne<fe.locationSize;ne++)C(fe.location+ne,Ge.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Ge.meshPerAttribute*Ge.count)}else for(let ne=0;ne<fe.locationSize;ne++)x(fe.location+ne);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let ne=0;ne<fe.locationSize;ne++)S(fe.location+ne,be/fe.locationSize,ke,oe,z*He,(ge+be/fe.locationSize*ne)*He,Ie)}else{if(j.isInstancedBufferAttribute){for(let Ge=0;Ge<fe.locationSize;Ge++)C(fe.location+Ge,j.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ge=0;Ge<fe.locationSize;Ge++)x(fe.location+Ge);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let Ge=0;Ge<fe.locationSize;Ge++)S(fe.location+Ge,be/fe.locationSize,ke,oe,be*He,be/fe.locationSize*Ge*He,Ie)}}else if(re!==void 0){const oe=re[de];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(fe.location,oe);break;case 3:n.vertexAttrib3fv(fe.location,oe);break;case 4:n.vertexAttrib4fv(fe.location,oe);break;default:n.vertexAttrib1fv(fe.location,oe)}}}}w()}function M(){W();for(const D in a){const O=a[D];for(const B in O){const H=O[B];for(const Z in H)_(H[Z].object),delete H[Z];delete O[B]}delete a[D]}}function E(D){if(a[D.id]===void 0)return;const O=a[D.id];for(const B in O){const H=O[B];for(const Z in H)_(H[Z].object),delete H[Z];delete O[B]}delete a[D.id]}function k(D){for(const O in a){const B=a[O];if(B[D.id]===void 0)continue;const H=B[D.id];for(const Z in H)_(H[Z].object),delete H[Z];delete B[D.id]}}function W(){J(),u=!0,l!==c&&(l=c,p(l.object))}function J(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:W,resetDefaultState:J,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:k,initAttributes:v,enableAttribute:x,disableUnusedAttributes:w}}function P0(n,e,t,i){const s=i.isWebGL2;let r;function o(u){r=u}function a(u,d){n.drawArrays(r,u,d),t.update(d,r,1)}function c(u,d,f){if(f===0)return;let p,_;if(s)p=n,_="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[_](r,u,d,f),t.update(d,r,f)}function l(u,d,f){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<f;_++)this.render(u[_],d[_]);else{p.multiDrawArraysWEBGL(r,u,0,d,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function D0(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let a=t.precision!==void 0?t.precision:"highp";const c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);const l=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),h=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,x=o||e.has("OES_texture_float"),C=v&&x,w=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:m,maxVaryings:h,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:x,floatVertexTextures:C,maxSamples:w}}function I0(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Gn,a=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){const _=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,h=n.get(d);if(!s||_===null||_.length===0||r&&!m)r?u(null):l();else{const y=r?0:i,v=y*4;let x=h.clippingState||null;c.value=x,x=u(_,f,v,p);for(let C=0;C!==v;++C)x[C]=t[C];h.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,_){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=c.value,_!==!0||m===null){const h=p+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<h)&&(m=new Float32Array(h));for(let v=0,x=p;v!==g;++v,x+=4)o.copy(d[v]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function U0(n){let e=new WeakMap;function t(o,a){return a===aa?o.mapping=ss:a===ca&&(o.mapping=rs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===aa||a===ca)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Xf(c.height/2);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class Ca extends td{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ji=4,nl=[.125,.215,.35,.446,.526,.582],di=20,Uo=new Ca,il=new Je;let zo=null,No=0,Oo=0;const li=(1+Math.sqrt(5))/2,ki=1/li,sl=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,li,ki),new P(0,li,-ki),new P(ki,0,li),new P(-ki,0,li),new P(li,ki,0),new P(-li,ki,0)];class rl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){zo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=al(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zo,No,Oo),e.scissorTest=!1,pr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ss||e.mapping===rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel();const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:en,minFilter:en,generateMipmaps:!1,type:Ds,format:hn,colorSpace:In,depthBuffer:!1},s=ol(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ol(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z0(r)),this._blurMaterial=N0(r,e,t)}return s}_compileMaterial(e){const t=new Fe(this._lodPlanes[0],e);this._renderer.compile(t,Uo)}_sceneToCubeUV(e,t,i,s){const a=new nn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(il),u.toneMapping=qn,u.autoClear=!1;const p=new Qn({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),_=new Fe(new et,p);let g=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,g=!0):(p.color.copy(il),g=!0);for(let h=0;h<6;h++){const y=h%3;y===0?(a.up.set(0,c[h],0),a.lookAt(l[h],0,0)):y===1?(a.up.set(0,0,c[h]),a.lookAt(0,l[h],0)):(a.up.set(0,c[h],0),a.lookAt(0,0,l[h]));const v=this._cubeSize;pr(s,y*v,h>2?v:0,v,v),u.setRenderTarget(s),g&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===ss||e.mapping===rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=al());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;pr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Uo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=sl[(s-1)%sl.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Fe(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*di-1),g=r/_,m=isFinite(r)?1+Math.floor(u*g):di;m>di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${di}`);const h=[];let y=0;for(let S=0;S<di;++S){const U=S/g,M=Math.exp(-U*U/2);h.push(M),S===0?y+=M:S<m&&(y+=2*M)}for(let S=0;S<h.length;S++)h[S]=h[S]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:v}=this;f.dTheta.value=_,f.mipInt.value=v-i;const x=this._sizeLods[s],C=3*x*(s>v-ji?s-v+ji:0),w=4*(this._cubeSize-x);pr(t,C,w,3*x,2*x),c.setRenderTarget(t),c.render(d,Uo)}}function z0(n){const e=[],t=[],i=[];let s=n;const r=n-ji+1+nl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>n-ji?c=nl[o-n+ji-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,_=6,g=3,m=2,h=1,y=new Float32Array(g*_*p),v=new Float32Array(m*_*p),x=new Float32Array(h*_*p);for(let w=0;w<p;w++){const S=w%3*2/3-1,U=w>2?0:-1,M=[S,U,0,S+2/3,U,0,S+2/3,U+1,0,S,U,0,S+2/3,U+1,0,S,U+1,0];y.set(M,g*_*w),v.set(f,m*_*w);const E=[w,w,w,w,w,w];x.set(E,h*_*w)}const C=new Dt;C.setAttribute("position",new Kt(y,g)),C.setAttribute("uv",new Kt(v,m)),C.setAttribute("faceIndex",new Kt(x,h)),e.push(C),s>ji&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ol(n,e,t){const i=new _i(n,e,t);return i.texture.mapping=Qr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function pr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function N0(n,e,t){const i=new Float32Array(di),s=new P(0,1,0);return new vi({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ra(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function al(){return new vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ra(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function cl(){return new vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ra(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Ra(){return`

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
	`}function O0(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===aa||c===ca,u=c===ss||c===rs;if(l||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new rl(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{const d=a.image;if(l&&d&&d.height>0||u&&d&&s(d)){t===null&&(t=new rl(n));const f=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function F0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){const s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function k0(n,e,t,i){const s={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);for(const _ in f.morphAttributes){const g=f.morphAttributes[_];for(let m=0,h=g.length;m<h;m++)e.remove(g[m])}f.removeEventListener("dispose",o),delete s[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(d){const f=d.attributes;for(const _ in f)e.update(f[_],n.ARRAY_BUFFER);const p=d.morphAttributes;for(const _ in p){const g=p[_];for(let m=0,h=g.length;m<h;m++)e.update(g[m],n.ARRAY_BUFFER)}}function l(d){const f=[],p=d.index,_=d.attributes.position;let g=0;if(p!==null){const y=p.array;g=p.version;for(let v=0,x=y.length;v<x;v+=3){const C=y[v+0],w=y[v+1],S=y[v+2];f.push(C,w,w,S,S,C)}}else if(_!==void 0){const y=_.array;g=_.version;for(let v=0,x=y.length/3-1;v<x;v+=3){const C=v+0,w=v+1,S=v+2;f.push(C,w,w,S,S,C)}}else return;const m=new(qu(f)?Qu:Ju)(f,1);m.version=g;const h=r.get(d);h&&e.remove(h),r.set(d,m)}function u(d){const f=r.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function B0(n,e,t,i){const s=i.isWebGL2;let r;function o(p){r=p}let a,c;function l(p){a=p.type,c=p.bytesPerElement}function u(p,_){n.drawElements(r,_,a,p*c),t.update(_,r,1)}function d(p,_,g){if(g===0)return;let m,h;if(s)m=n,h="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),h="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[h](r,_,a,p*c,g),t.update(_,r,g)}function f(p,_,g){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<g;h++)this.render(p[h]/c,_[h]);else{m.multiDrawElementsWEBGL(r,_,0,a,p,0,g);let h=0;for(let y=0;y<g;y++)h+=_[y];t.update(h,r,1)}}this.setMode=o,this.setIndex=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function H0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function G0(n,e){return n[0]-e[0]}function V0(n,e){return Math.abs(e[1])-Math.abs(n[1])}function W0(n,e,t){const i={},s=new Float32Array(8),r=new WeakMap,o=new Lt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,u,d){const f=l.morphTargetInfluences;if(e.isWebGL2===!0){const _=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=_!==void 0?_.length:0;let m=r.get(u);if(m===void 0||m.count!==g){let O=function(){J.dispose(),r.delete(u),u.removeEventListener("dispose",O)};var p=O;m!==void 0&&m.texture.dispose();const v=u.morphAttributes.position!==void 0,x=u.morphAttributes.normal!==void 0,C=u.morphAttributes.color!==void 0,w=u.morphAttributes.position||[],S=u.morphAttributes.normal||[],U=u.morphAttributes.color||[];let M=0;v===!0&&(M=1),x===!0&&(M=2),C===!0&&(M=3);let E=u.attributes.position.count*M,k=1;E>e.maxTextureSize&&(k=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const W=new Float32Array(E*k*4*g),J=new Ku(W,E,k,g);J.type=$n,J.needsUpdate=!0;const D=M*4;for(let B=0;B<g;B++){const H=w[B],Z=S[B],Q=U[B],re=E*k*4*B;for(let de=0;de<H.count;de++){const fe=de*D;v===!0&&(o.fromBufferAttribute(H,de),W[re+fe+0]=o.x,W[re+fe+1]=o.y,W[re+fe+2]=o.z,W[re+fe+3]=0),x===!0&&(o.fromBufferAttribute(Z,de),W[re+fe+4]=o.x,W[re+fe+5]=o.y,W[re+fe+6]=o.z,W[re+fe+7]=0),C===!0&&(o.fromBufferAttribute(Q,de),W[re+fe+8]=o.x,W[re+fe+9]=o.y,W[re+fe+10]=o.z,W[re+fe+11]=Q.itemSize===4?o.w:1)}}m={count:g,texture:J,size:new me(E,k)},r.set(u,m),u.addEventListener("dispose",O)}let h=0;for(let v=0;v<f.length;v++)h+=f[v];const y=u.morphTargetsRelative?1:1-h;d.getUniforms().setValue(n,"morphTargetBaseInfluence",y),d.getUniforms().setValue(n,"morphTargetInfluences",f),d.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}else{const _=f===void 0?0:f.length;let g=i[u.id];if(g===void 0||g.length!==_){g=[];for(let x=0;x<_;x++)g[x]=[x,0];i[u.id]=g}for(let x=0;x<_;x++){const C=g[x];C[0]=x,C[1]=f[x]}g.sort(V0);for(let x=0;x<8;x++)x<_&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(G0);const m=u.morphAttributes.position,h=u.morphAttributes.normal;let y=0;for(let x=0;x<8;x++){const C=a[x],w=C[0],S=C[1];w!==Number.MAX_SAFE_INTEGER&&S?(m&&u.getAttribute("morphTarget"+x)!==m[w]&&u.setAttribute("morphTarget"+x,m[w]),h&&u.getAttribute("morphNormal"+x)!==h[w]&&u.setAttribute("morphNormal"+x,h[w]),s[x]=S,y+=S):(m&&u.hasAttribute("morphTarget"+x)===!0&&u.deleteAttribute("morphTarget"+x),h&&u.hasAttribute("morphNormal"+x)===!0&&u.deleteAttribute("morphNormal"+x),s[x]=0)}const v=u.morphTargetsRelative?1:1-y;d.getUniforms().setValue(n,"morphTargetBaseInfluence",v),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function $0(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class sd extends Vt{constructor(e,t,i,s,r,o,a,c,l,u){if(u=u!==void 0?u:pi,u!==pi&&u!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===pi&&(i=Wn),i===void 0&&u===os&&(i=fi),super(null,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Bt,this.minFilter=c!==void 0?c:Bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const rd=new Vt,od=new sd(1,1);od.compareFunction=$u;const ad=new Ku,cd=new Rf,ld=new nd,ll=[],ul=[],dl=new Float32Array(16),hl=new Float32Array(9),fl=new Float32Array(4);function hs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=ll[s];if(r===void 0&&(r=new Float32Array(s),ll[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Et(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function no(n,e){let t=ul[e];t===void 0&&(t=new Int32Array(e),ul[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function X0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function q0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2fv(this.addr,e),Et(t,e)}}function Y0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;n.uniform3fv(this.addr,e),Et(t,e)}}function j0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4fv(this.addr,e),Et(t,e)}}function K0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,i))return;fl.set(i),n.uniformMatrix2fv(this.addr,!1,fl),Et(t,i)}}function Z0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,i))return;hl.set(i),n.uniformMatrix3fv(this.addr,!1,hl),Et(t,i)}}function J0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,i))return;dl.set(i),n.uniformMatrix4fv(this.addr,!1,dl),Et(t,i)}}function Q0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function e1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2iv(this.addr,e),Et(t,e)}}function t1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;n.uniform3iv(this.addr,e),Et(t,e)}}function n1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4iv(this.addr,e),Et(t,e)}}function i1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function s1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2uiv(this.addr,e),Et(t,e)}}function r1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;n.uniform3uiv(this.addr,e),Et(t,e)}}function o1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4uiv(this.addr,e),Et(t,e)}}function a1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);const r=this.type===n.SAMPLER_2D_SHADOW?od:rd;t.setTexture2D(e||r,s)}function c1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cd,s)}function l1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ld,s)}function u1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ad,s)}function d1(n){switch(n){case 5126:return X0;case 35664:return q0;case 35665:return Y0;case 35666:return j0;case 35674:return K0;case 35675:return Z0;case 35676:return J0;case 5124:case 35670:return Q0;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return u1}}function h1(n,e){n.uniform1fv(this.addr,e)}function f1(n,e){const t=hs(e,this.size,2);n.uniform2fv(this.addr,t)}function p1(n,e){const t=hs(e,this.size,3);n.uniform3fv(this.addr,t)}function m1(n,e){const t=hs(e,this.size,4);n.uniform4fv(this.addr,t)}function g1(n,e){const t=hs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _1(n,e){const t=hs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function v1(n,e){const t=hs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function x1(n,e){n.uniform1iv(this.addr,e)}function y1(n,e){n.uniform2iv(this.addr,e)}function M1(n,e){n.uniform3iv(this.addr,e)}function S1(n,e){n.uniform4iv(this.addr,e)}function b1(n,e){n.uniform1uiv(this.addr,e)}function E1(n,e){n.uniform2uiv(this.addr,e)}function w1(n,e){n.uniform3uiv(this.addr,e)}function T1(n,e){n.uniform4uiv(this.addr,e)}function A1(n,e,t){const i=this.cache,s=e.length,r=no(t,s);bt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||rd,r[o])}function C1(n,e,t){const i=this.cache,s=e.length,r=no(t,s);bt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||cd,r[o])}function R1(n,e,t){const i=this.cache,s=e.length,r=no(t,s);bt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ld,r[o])}function L1(n,e,t){const i=this.cache,s=e.length,r=no(t,s);bt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ad,r[o])}function P1(n){switch(n){case 5126:return h1;case 35664:return f1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return _1;case 35676:return v1;case 5124:case 35670:return x1;case 35667:case 35671:return y1;case 35668:case 35672:return M1;case 35669:case 35673:return S1;case 5125:return b1;case 36294:return E1;case 36295:return w1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return L1}}class D1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=d1(t.type)}}class I1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P1(t.type)}}class U1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const Fo=/(\w+)(\])?(\[|\.)?/g;function pl(n,e){n.seq.push(e),n.map[e.id]=e}function z1(n,e,t){const i=n.name,s=i.length;for(Fo.lastIndex=0;;){const r=Fo.exec(i),o=Fo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){pl(t,l===void 0?new D1(a,n,e):new I1(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new U1(a),pl(t,d)),t=d}}}class Pr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);z1(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function ml(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const N1=37297;let O1=0;function F1(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function k1(n){const e=ut.getPrimaries(ut.workingColorSpace),t=ut.getPrimaries(n);let i;switch(e===t?i="":e===kr&&t===Fr?i="LinearDisplayP3ToLinearSRGB":e===Fr&&t===kr&&(i="LinearSRGBToLinearDisplayP3"),n){case In:case eo:return[i,"LinearTransferOETF"];case Ct:case Ea:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function gl(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+F1(n.getShaderSource(e),o)}else return s}function B1(n,e){const t=k1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function H1(n,e){let t;switch(e){case Fh:t="Linear";break;case kh:t="Reinhard";break;case Bh:t="OptimizedCineon";break;case Hh:t="ACESFilmic";break;case Vh:t="AgX";break;case Gh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function G1(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ki).join(`
`)}function V1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ki).join(`
`)}function W1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ki(n){return n!==""}function _l(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ha(n){return n.replace(X1,Y1)}const q1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Y1(n,e){let t=Ze[e];if(t===void 0){const i=q1.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ha(t)}const j1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xl(n){return n.replace(j1,K1)}function K1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yl(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Z1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Du?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Iu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Tn&&(e="SHADOWMAP_TYPE_VSM"),e}function J1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ss:case rs:e="ENVMAP_TYPE_CUBE";break;case Qr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q1(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case rs:e="ENVMAP_MODE_REFRACTION";break}return e}function e2(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Uu:e="ENVMAP_BLENDING_MULTIPLY";break;case Nh:e="ENVMAP_BLENDING_MIX";break;case Oh:e="ENVMAP_BLENDING_ADD";break}return e}function t2(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function n2(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Z1(t),l=J1(t),u=Q1(t),d=e2(t),f=t2(t),p=t.isWebGL2?"":G1(t),_=V1(t),g=W1(r),m=s.createProgram();let h,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ki).join(`
`),h.length>0&&(h+=`
`),y=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ki).join(`
`),y.length>0&&(y+=`
`)):(h=[yl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ki).join(`
`),y=[p,yl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==qn?H1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,B1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ki).join(`
`)),o=ha(o),o=_l(o,t),o=vl(o,t),a=ha(a),a=_l(a,t),a=vl(a,t),o=xl(o),a=xl(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const x=v+h+o,C=v+y+a,w=ml(s,s.VERTEX_SHADER,x),S=ml(s,s.FRAGMENT_SHADER,C);s.attachShader(m,w),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function U(W){if(n.debug.checkShaderErrors){const J=s.getProgramInfoLog(m).trim(),D=s.getShaderInfoLog(w).trim(),O=s.getShaderInfoLog(S).trim();let B=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,w,S);else{const Z=gl(s,w,"vertex"),Q=gl(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+J+`
`+Z+`
`+Q)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(D===""||O==="")&&(H=!1);H&&(W.diagnostics={runnable:B,programLog:J,vertexShader:{log:D,prefix:h},fragmentShader:{log:O,prefix:y}})}s.deleteShader(w),s.deleteShader(S),M=new Pr(s,m),E=$1(s,m)}let M;this.getUniforms=function(){return M===void 0&&U(this),M};let E;this.getAttributes=function(){return E===void 0&&U(this),E};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(m,N1)),k},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=S,this}let i2=0;class s2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new r2(e),t.set(e,i)),i}}class r2{constructor(e){this.id=i2++,this.code=e,this.usedTimes=0}}function o2(n,e,t,i,s,r,o){const a=new Ta,c=new s2,l=[],u=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return M===0?"uv":`uv${M}`}function m(M,E,k,W,J){const D=W.fog,O=J.geometry,B=M.isMeshStandardMaterial?W.environment:null,H=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),Z=H&&H.mapping===Qr?H.image.height:null,Q=_[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const re=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,de=re!==void 0?re.length:0;let fe=0;O.morphAttributes.position!==void 0&&(fe=1),O.morphAttributes.normal!==void 0&&(fe=2),O.morphAttributes.color!==void 0&&(fe=3);let j,oe,be,Ue;if(Q){const pt=gn[Q];j=pt.vertexShader,oe=pt.fragmentShader}else j=M.vertexShader,oe=M.fragmentShader,c.update(M),be=c.getVertexShaderID(M),Ue=c.getFragmentShaderID(M);const Te=n.getRenderTarget(),ke=J.isInstancedMesh===!0,He=J.isBatchedMesh===!0,Ie=!!M.map,Ge=!!M.matcap,z=!!H,ge=!!M.aoMap,ne=!!M.lightMap,pe=!!M.bumpMap,ee=!!M.normalMap,ze=!!M.displacementMap,Me=!!M.emissiveMap,T=!!M.metalnessMap,b=!!M.roughnessMap,V=M.anisotropy>0,ce=M.clearcoat>0,le=M.iridescence>0,ae=M.sheen>0,Pe=M.transmission>0,Se=V&&!!M.anisotropyMap,Ee=ce&&!!M.clearcoatMap,I=ce&&!!M.clearcoatNormalMap,X=ce&&!!M.clearcoatRoughnessMap,G=le&&!!M.iridescenceMap,ie=le&&!!M.iridescenceThicknessMap,xe=ae&&!!M.sheenColorMap,Le=ae&&!!M.sheenRoughnessMap,_e=!!M.specularMap,ye=!!M.specularColorMap,L=!!M.specularIntensityMap,he=Pe&&!!M.transmissionMap,Ne=Pe&&!!M.thicknessMap,Ae=!!M.gradientMap,ue=!!M.alphaMap,R=M.alphaTest>0,F=!!M.alphaHash,se=!!M.extensions,we=!!O.attributes.uv1,Re=!!O.attributes.uv2,qe=!!O.attributes.uv3;let Ke=qn;return M.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(Ke=n.toneMapping),{isWebGL2:u,shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:j,fragmentShader:oe,defines:M.defines,customVertexShaderID:be,customFragmentShaderID:Ue,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:He,instancing:ke,instancingColor:ke&&J.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:In,map:Ie,matcap:Ge,envMap:z,envMapMode:z&&H.mapping,envMapCubeUVHeight:Z,aoMap:ge,lightMap:ne,bumpMap:pe,normalMap:ee,displacementMap:f&&ze,emissiveMap:Me,normalMapObjectSpace:ee&&M.normalMapType===tf,normalMapTangentSpace:ee&&M.normalMapType===Wu,metalnessMap:T,roughnessMap:b,anisotropy:V,anisotropyMap:Se,clearcoat:ce,clearcoatMap:Ee,clearcoatNormalMap:I,clearcoatRoughnessMap:X,iridescence:le,iridescenceMap:G,iridescenceThicknessMap:ie,sheen:ae,sheenColorMap:xe,sheenRoughnessMap:Le,specularMap:_e,specularColorMap:ye,specularIntensityMap:L,transmission:Pe,transmissionMap:he,thicknessMap:Ne,gradientMap:Ae,opaque:M.transparent===!1&&M.blending===Qi,alphaMap:ue,alphaTest:R,alphaHash:F,combine:M.combine,mapUv:Ie&&g(M.map.channel),aoMapUv:ge&&g(M.aoMap.channel),lightMapUv:ne&&g(M.lightMap.channel),bumpMapUv:pe&&g(M.bumpMap.channel),normalMapUv:ee&&g(M.normalMap.channel),displacementMapUv:ze&&g(M.displacementMap.channel),emissiveMapUv:Me&&g(M.emissiveMap.channel),metalnessMapUv:T&&g(M.metalnessMap.channel),roughnessMapUv:b&&g(M.roughnessMap.channel),anisotropyMapUv:Se&&g(M.anisotropyMap.channel),clearcoatMapUv:Ee&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:I&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Le&&g(M.sheenRoughnessMap.channel),specularMapUv:_e&&g(M.specularMap.channel),specularColorMapUv:ye&&g(M.specularColorMap.channel),specularIntensityMapUv:L&&g(M.specularIntensityMap.channel),transmissionMapUv:he&&g(M.transmissionMap.channel),thicknessMapUv:Ne&&g(M.thicknessMap.channel),alphaMapUv:ue&&g(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ee||V),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:we,vertexUv2s:Re,vertexUv3s:qe,pointsUvs:J.isPoints===!0&&!!O.attributes.uv&&(Ie||ue),fog:!!D,useFog:M.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:J.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:fe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ke,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ie&&M.map.isVideoTexture===!0&&ut.getTransfer(M.map.colorSpace)===mt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ht,flipSided:M.side===Gt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:se&&M.extensions.derivatives===!0,extensionFragDepth:se&&M.extensions.fragDepth===!0,extensionDrawBuffers:se&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:se&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:se&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function h(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const k in M.defines)E.push(k),E.push(M.defines[k]);return M.isRawShaderMaterial===!1&&(y(E,M),v(E,M),E.push(n.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function y(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function v(M,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function x(M){const E=_[M.type];let k;if(E){const W=gn[E];k=Gf.clone(W.uniforms)}else k=M.uniforms;return k}function C(M,E){let k;for(let W=0,J=l.length;W<J;W++){const D=l[W];if(D.cacheKey===E){k=D,++k.usedTimes;break}}return k===void 0&&(k=new n2(n,E,M,r),l.push(k)),k}function w(M){if(--M.usedTimes===0){const E=l.indexOf(M);l[E]=l[l.length-1],l.pop(),M.destroy()}}function S(M){c.remove(M)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:x,acquireProgram:C,releaseProgram:w,releaseShaderCache:S,programs:l,dispose:U}}function a2(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function c2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ml(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sl(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,f,p,_,g,m){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},n[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=_,h.renderOrder=d.renderOrder,h.z=g,h.group=m),e++,h}function a(d,f,p,_,g,m){const h=o(d,f,p,_,g,m);p.transmission>0?i.push(h):p.transparent===!0?s.push(h):t.push(h)}function c(d,f,p,_,g,m){const h=o(d,f,p,_,g,m);p.transmission>0?i.unshift(h):p.transparent===!0?s.unshift(h):t.unshift(h)}function l(d,f){t.length>1&&t.sort(d||c2),i.length>1&&i.sort(f||Ml),s.length>1&&s.sort(f||Ml)}function u(){for(let d=e,f=n.length;d<f;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function l2(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Sl,n.set(i,[o])):s>=r.length?(o=new Sl,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function u2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Je};break;case"SpotLight":t={position:new P,direction:new P,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function d2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let h2=0;function f2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function p2(n,e){const t=new u2,i=d2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new P);const r=new P,o=new at,a=new at;function c(u,d){let f=0,p=0,_=0;for(let W=0;W<9;W++)s.probe[W].set(0,0,0);let g=0,m=0,h=0,y=0,v=0,x=0,C=0,w=0,S=0,U=0,M=0;u.sort(f2);const E=d===!0?Math.PI:1;for(let W=0,J=u.length;W<J;W++){const D=u[W],O=D.color,B=D.intensity,H=D.distance,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=O.r*B*E,p+=O.g*B*E,_+=O.b*B*E;else if(D.isLightProbe){for(let Q=0;Q<9;Q++)s.probe[Q].addScaledVector(D.sh.coefficients[Q],B);M++}else if(D.isDirectionalLight){const Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity*E),D.castShadow){const re=D.shadow,de=i.get(D);de.shadowBias=re.bias,de.shadowNormalBias=re.normalBias,de.shadowRadius=re.radius,de.shadowMapSize=re.mapSize,s.directionalShadow[g]=de,s.directionalShadowMap[g]=Z,s.directionalShadowMatrix[g]=D.shadow.matrix,x++}s.directional[g]=Q,g++}else if(D.isSpotLight){const Q=t.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(O).multiplyScalar(B*E),Q.distance=H,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,s.spot[h]=Q;const re=D.shadow;if(D.map&&(s.spotLightMap[S]=D.map,S++,re.updateMatrices(D),D.castShadow&&U++),s.spotLightMatrix[h]=re.matrix,D.castShadow){const de=i.get(D);de.shadowBias=re.bias,de.shadowNormalBias=re.normalBias,de.shadowRadius=re.radius,de.shadowMapSize=re.mapSize,s.spotShadow[h]=de,s.spotShadowMap[h]=Z,w++}h++}else if(D.isRectAreaLight){const Q=t.get(D);Q.color.copy(O).multiplyScalar(B),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),s.rectArea[y]=Q,y++}else if(D.isPointLight){const Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity*E),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){const re=D.shadow,de=i.get(D);de.shadowBias=re.bias,de.shadowNormalBias=re.normalBias,de.shadowRadius=re.radius,de.shadowMapSize=re.mapSize,de.shadowCameraNear=re.camera.near,de.shadowCameraFar=re.camera.far,s.pointShadow[m]=de,s.pointShadowMap[m]=Z,s.pointShadowMatrix[m]=D.shadow.matrix,C++}s.point[m]=Q,m++}else if(D.isHemisphereLight){const Q=t.get(D);Q.skyColor.copy(D.color).multiplyScalar(B*E),Q.groundColor.copy(D.groundColor).multiplyScalar(B*E),s.hemi[v]=Q,v++}}y>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ve.LTC_FLOAT_1,s.rectAreaLTC2=ve.LTC_FLOAT_2):(s.rectAreaLTC1=ve.LTC_HALF_1,s.rectAreaLTC2=ve.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ve.LTC_FLOAT_1,s.rectAreaLTC2=ve.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ve.LTC_HALF_1,s.rectAreaLTC2=ve.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=_;const k=s.hash;(k.directionalLength!==g||k.pointLength!==m||k.spotLength!==h||k.rectAreaLength!==y||k.hemiLength!==v||k.numDirectionalShadows!==x||k.numPointShadows!==C||k.numSpotShadows!==w||k.numSpotMaps!==S||k.numLightProbes!==M)&&(s.directional.length=g,s.spot.length=h,s.rectArea.length=y,s.point.length=m,s.hemi.length=v,s.directionalShadow.length=x,s.directionalShadowMap.length=x,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=x,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=w+S-U,s.spotLightMap.length=S,s.numSpotLightShadowsWithMaps=U,s.numLightProbes=M,k.directionalLength=g,k.pointLength=m,k.spotLength=h,k.rectAreaLength=y,k.hemiLength=v,k.numDirectionalShadows=x,k.numPointShadows=C,k.numSpotShadows=w,k.numSpotMaps=S,k.numLightProbes=M,s.version=h2++)}function l(u,d){let f=0,p=0,_=0,g=0,m=0;const h=d.matrixWorldInverse;for(let y=0,v=u.length;y<v;y++){const x=u[y];if(x.isDirectionalLight){const C=s.directional[f];C.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(h),f++}else if(x.isSpotLight){const C=s.spot[_];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(h),C.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(h),_++}else if(x.isRectAreaLight){const C=s.rectArea[g];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(h),a.identity(),o.copy(x.matrixWorld),o.premultiply(h),a.extractRotation(o),C.halfWidth.set(x.width*.5,0,0),C.halfHeight.set(0,x.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const C=s.point[p];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(h),p++}else if(x.isHemisphereLight){const C=s.hemi[m];C.direction.setFromMatrixPosition(x.matrixWorld),C.direction.transformDirection(h),m++}}}return{setup:c,setupView:l,state:s}}function bl(n,e){const t=new p2(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(d){i.push(d)}function a(d){s.push(d)}function c(d){t.setup(i,d)}function l(d){t.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function m2(n,e){let t=new WeakMap;function i(r,o=0){const a=t.get(r);let c;return a===void 0?(c=new bl(n,e),t.set(r,[c])):o>=a.length?(c=new bl(n,e),a.push(c)):c=a[o],c}function s(){t=new WeakMap}return{get:i,dispose:s}}class g2 extends ds{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _2 extends ds{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const v2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x2=`uniform sampler2D shadow_pass;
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
}`;function y2(n,e,t){let i=new Aa;const s=new me,r=new me,o=new Lt,a=new g2({depthPacking:ef}),c=new _2,l={},u=t.maxTextureSize,d={[Zn]:Gt,[Gt]:Zn,[Ht]:Ht},f=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:v2,fragmentShader:x2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const _=new Dt;_.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Fe(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Du;let h=this.type;this.render=function(w,S,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const M=n.getRenderTarget(),E=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Xn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const J=h!==Tn&&this.type===Tn,D=h===Tn&&this.type!==Tn;for(let O=0,B=w.length;O<B;O++){const H=w[O],Z=H.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);const Q=Z.getFrameExtents();if(s.multiply(Q),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,Z.mapSize.y=r.y)),Z.map===null||J===!0||D===!0){const de=this.type!==Tn?{minFilter:Bt,magFilter:Bt}:{};Z.map!==null&&Z.map.dispose(),Z.map=new _i(s.x,s.y,de),Z.map.texture.name=H.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();const re=Z.getViewportCount();for(let de=0;de<re;de++){const fe=Z.getViewport(de);o.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),W.viewport(o),Z.updateMatrices(H,de),i=Z.getFrustum(),x(S,U,Z.camera,H,this.type)}Z.isPointLightShadow!==!0&&this.type===Tn&&y(Z,U),Z.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(M,E,k)};function y(w,S){const U=e.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new _i(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(S,null,U,f,g,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(S,null,U,p,g,null)}function v(w,S,U,M){let E=null;const k=U.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)E=k;else if(E=U.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const W=E.uuid,J=S.uuid;let D=l[W];D===void 0&&(D={},l[W]=D);let O=D[J];O===void 0&&(O=E.clone(),D[J]=O,S.addEventListener("dispose",C)),E=O}if(E.visible=S.visible,E.wireframe=S.wireframe,M===Tn?E.side=S.shadowSide!==null?S.shadowSide:S.side:E.side=S.shadowSide!==null?S.shadowSide:d[S.side],E.alphaMap=S.alphaMap,E.alphaTest=S.alphaTest,E.map=S.map,E.clipShadows=S.clipShadows,E.clippingPlanes=S.clippingPlanes,E.clipIntersection=S.clipIntersection,E.displacementMap=S.displacementMap,E.displacementScale=S.displacementScale,E.displacementBias=S.displacementBias,E.wireframeLinewidth=S.wireframeLinewidth,E.linewidth=S.linewidth,U.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const W=n.properties.get(E);W.light=U}return E}function x(w,S,U,M,E){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===Tn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,w.matrixWorld);const J=e.update(w),D=w.material;if(Array.isArray(D)){const O=J.groups;for(let B=0,H=O.length;B<H;B++){const Z=O[B],Q=D[Z.materialIndex];if(Q&&Q.visible){const re=v(w,Q,M,E);w.onBeforeShadow(n,w,S,U,J,re,Z),n.renderBufferDirect(U,null,J,re,w,Z),w.onAfterShadow(n,w,S,U,J,re,Z)}}}else if(D.visible){const O=v(w,D,M,E);w.onBeforeShadow(n,w,S,U,J,O,null),n.renderBufferDirect(U,null,J,O,w,null),w.onAfterShadow(n,w,S,U,J,O,null)}}const W=w.children;for(let J=0,D=W.length;J<D;J++)x(W[J],S,U,M,E)}function C(w){w.target.removeEventListener("dispose",C);for(const U in l){const M=l[U],E=w.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}function M2(n,e,t){const i=t.isWebGL2;function s(){let R=!1;const F=new Lt;let se=null;const we=new Lt(0,0,0,0);return{setMask:function(Re){se!==Re&&!R&&(n.colorMask(Re,Re,Re,Re),se=Re)},setLocked:function(Re){R=Re},setClear:function(Re,qe,Ke,ft,pt){pt===!0&&(Re*=ft,qe*=ft,Ke*=ft),F.set(Re,qe,Ke,ft),we.equals(F)===!1&&(n.clearColor(Re,qe,Ke,ft),we.copy(F))},reset:function(){R=!1,se=null,we.set(-1,0,0,0)}}}function r(){let R=!1,F=null,se=null,we=null;return{setTest:function(Re){Re?He(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(Re){F!==Re&&!R&&(n.depthMask(Re),F=Re)},setFunc:function(Re){if(se!==Re){switch(Re){case Rh:n.depthFunc(n.NEVER);break;case Lh:n.depthFunc(n.ALWAYS);break;case Ph:n.depthFunc(n.LESS);break;case Nr:n.depthFunc(n.LEQUAL);break;case Dh:n.depthFunc(n.EQUAL);break;case Ih:n.depthFunc(n.GEQUAL);break;case Uh:n.depthFunc(n.GREATER);break;case zh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=Re}},setLocked:function(Re){R=Re},setClear:function(Re){we!==Re&&(n.clearDepth(Re),we=Re)},reset:function(){R=!1,F=null,se=null,we=null}}}function o(){let R=!1,F=null,se=null,we=null,Re=null,qe=null,Ke=null,ft=null,pt=null;return{setTest:function(st){R||(st?He(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(st){F!==st&&!R&&(n.stencilMask(st),F=st)},setFunc:function(st,_t,pn){(se!==st||we!==_t||Re!==pn)&&(n.stencilFunc(st,_t,pn),se=st,we=_t,Re=pn)},setOp:function(st,_t,pn){(qe!==st||Ke!==_t||ft!==pn)&&(n.stencilOp(st,_t,pn),qe=st,Ke=_t,ft=pn)},setLocked:function(st){R=st},setClear:function(st){pt!==st&&(n.clearStencil(st),pt=st)},reset:function(){R=!1,F=null,se=null,we=null,Re=null,qe=null,Ke=null,ft=null,pt=null}}}const a=new s,c=new r,l=new o,u=new WeakMap,d=new WeakMap;let f={},p={},_=new WeakMap,g=[],m=null,h=!1,y=null,v=null,x=null,C=null,w=null,S=null,U=null,M=new Je(0,0,0),E=0,k=!1,W=null,J=null,D=null,O=null,B=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,Q=0;const re=n.getParameter(n.VERSION);re.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(re)[1]),Z=Q>=1):re.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),Z=Q>=2);let de=null,fe={};const j=n.getParameter(n.SCISSOR_BOX),oe=n.getParameter(n.VIEWPORT),be=new Lt().fromArray(j),Ue=new Lt().fromArray(oe);function Te(R,F,se,we){const Re=new Uint8Array(4),qe=n.createTexture();n.bindTexture(R,qe),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<se;Ke++)i&&(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)?n.texImage3D(F,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(F+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return qe}const ke={};ke[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),ke[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(ke[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ke[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),He(n.DEPTH_TEST),c.setFunc(Nr),Me(!1),T(sc),He(n.CULL_FACE),ee(Xn);function He(R){f[R]!==!0&&(n.enable(R),f[R]=!0)}function Ie(R){f[R]!==!1&&(n.disable(R),f[R]=!1)}function Ge(R,F){return p[R]!==F?(n.bindFramebuffer(R,F),p[R]=F,i&&(R===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=F),R===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=F)),!0):!1}function z(R,F){let se=g,we=!1;if(R)if(se=_.get(F),se===void 0&&(se=[],_.set(F,se)),R.isWebGLMultipleRenderTargets){const Re=R.texture;if(se.length!==Re.length||se[0]!==n.COLOR_ATTACHMENT0){for(let qe=0,Ke=Re.length;qe<Ke;qe++)se[qe]=n.COLOR_ATTACHMENT0+qe;se.length=Re.length,we=!0}}else se[0]!==n.COLOR_ATTACHMENT0&&(se[0]=n.COLOR_ATTACHMENT0,we=!0);else se[0]!==n.BACK&&(se[0]=n.BACK,we=!0);we&&(t.isWebGL2?n.drawBuffers(se):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(se))}function ge(R){return m!==R?(n.useProgram(R),m=R,!0):!1}const ne={[ui]:n.FUNC_ADD,[ph]:n.FUNC_SUBTRACT,[mh]:n.FUNC_REVERSE_SUBTRACT};if(i)ne[cc]=n.MIN,ne[lc]=n.MAX;else{const R=e.get("EXT_blend_minmax");R!==null&&(ne[cc]=R.MIN_EXT,ne[lc]=R.MAX_EXT)}const pe={[gh]:n.ZERO,[_h]:n.ONE,[vh]:n.SRC_COLOR,[ra]:n.SRC_ALPHA,[Eh]:n.SRC_ALPHA_SATURATE,[Sh]:n.DST_COLOR,[yh]:n.DST_ALPHA,[xh]:n.ONE_MINUS_SRC_COLOR,[oa]:n.ONE_MINUS_SRC_ALPHA,[bh]:n.ONE_MINUS_DST_COLOR,[Mh]:n.ONE_MINUS_DST_ALPHA,[wh]:n.CONSTANT_COLOR,[Th]:n.ONE_MINUS_CONSTANT_COLOR,[Ah]:n.CONSTANT_ALPHA,[Ch]:n.ONE_MINUS_CONSTANT_ALPHA};function ee(R,F,se,we,Re,qe,Ke,ft,pt,st){if(R===Xn){h===!0&&(Ie(n.BLEND),h=!1);return}if(h===!1&&(He(n.BLEND),h=!0),R!==fh){if(R!==y||st!==k){if((v!==ui||w!==ui)&&(n.blendEquation(n.FUNC_ADD),v=ui,w=ui),st)switch(R){case Qi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rc:n.blendFunc(n.ONE,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ac:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case Qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ac:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}x=null,C=null,S=null,U=null,M.set(0,0,0),E=0,y=R,k=st}return}Re=Re||F,qe=qe||se,Ke=Ke||we,(F!==v||Re!==w)&&(n.blendEquationSeparate(ne[F],ne[Re]),v=F,w=Re),(se!==x||we!==C||qe!==S||Ke!==U)&&(n.blendFuncSeparate(pe[se],pe[we],pe[qe],pe[Ke]),x=se,C=we,S=qe,U=Ke),(ft.equals(M)===!1||pt!==E)&&(n.blendColor(ft.r,ft.g,ft.b,pt),M.copy(ft),E=pt),y=R,k=!1}function ze(R,F){R.side===Ht?Ie(n.CULL_FACE):He(n.CULL_FACE);let se=R.side===Gt;F&&(se=!se),Me(se),R.blending===Qi&&R.transparent===!1?ee(Xn):ee(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),c.setFunc(R.depthFunc),c.setTest(R.depthTest),c.setMask(R.depthWrite),a.setMask(R.colorWrite);const we=R.stencilWrite;l.setTest(we),we&&(l.setMask(R.stencilWriteMask),l.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),l.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),V(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?He(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(R){W!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),W=R)}function T(R){R!==dh?(He(n.CULL_FACE),R!==J&&(R===sc?n.cullFace(n.BACK):R===hh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),J=R}function b(R){R!==D&&(Z&&n.lineWidth(R),D=R)}function V(R,F,se){R?(He(n.POLYGON_OFFSET_FILL),(O!==F||B!==se)&&(n.polygonOffset(F,se),O=F,B=se)):Ie(n.POLYGON_OFFSET_FILL)}function ce(R){R?He(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function le(R){R===void 0&&(R=n.TEXTURE0+H-1),de!==R&&(n.activeTexture(R),de=R)}function ae(R,F,se){se===void 0&&(de===null?se=n.TEXTURE0+H-1:se=de);let we=fe[se];we===void 0&&(we={type:void 0,texture:void 0},fe[se]=we),(we.type!==R||we.texture!==F)&&(de!==se&&(n.activeTexture(se),de=se),n.bindTexture(R,F||ke[R]),we.type=R,we.texture=F)}function Pe(){const R=fe[de];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Se(){try{n.compressedTexImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function I(){try{n.texSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function X(){try{n.texSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function G(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ie(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function xe(){try{n.texStorage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Le(){try{n.texStorage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function _e(){try{n.texImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ye(){try{n.texImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function L(R){be.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),be.copy(R))}function he(R){Ue.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),Ue.copy(R))}function Ne(R,F){let se=d.get(F);se===void 0&&(se=new WeakMap,d.set(F,se));let we=se.get(R);we===void 0&&(we=n.getUniformBlockIndex(F,R.name),se.set(R,we))}function Ae(R,F){const we=d.get(F).get(R);u.get(F)!==we&&(n.uniformBlockBinding(F,we,R.__bindingPointIndex),u.set(F,we))}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},de=null,fe={},p={},_=new WeakMap,g=[],m=null,h=!1,y=null,v=null,x=null,C=null,w=null,S=null,U=null,M=new Je(0,0,0),E=0,k=!1,W=null,J=null,D=null,O=null,B=null,be.set(0,0,n.canvas.width,n.canvas.height),Ue.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:He,disable:Ie,bindFramebuffer:Ge,drawBuffers:z,useProgram:ge,setBlending:ee,setMaterial:ze,setFlipSided:Me,setCullFace:T,setLineWidth:b,setPolygonOffset:V,setScissorTest:ce,activeTexture:le,bindTexture:ae,unbindTexture:Pe,compressedTexImage2D:Se,compressedTexImage3D:Ee,texImage2D:_e,texImage3D:ye,updateUBOMapping:Ne,uniformBlockBinding:Ae,texStorage2D:xe,texStorage3D:Le,texSubImage2D:I,texSubImage3D:X,compressedTexSubImage2D:G,compressedTexSubImage3D:ie,scissor:L,viewport:he,reset:ue}}function S2(n,e,t,i,s,r,o){const a=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,b){return p?new OffscreenCanvas(T,b):Gr("canvas")}function g(T,b,V,ce){let le=1;if((T.width>ce||T.height>ce)&&(le=ce/Math.max(T.width,T.height)),le<1||b===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){const ae=b?Hr:Math.floor,Pe=ae(le*T.width),Se=ae(le*T.height);d===void 0&&(d=_(Pe,Se));const Ee=V?_(Pe,Se):d;return Ee.width=Pe,Ee.height=Se,Ee.getContext("2d").drawImage(T,0,0,Pe,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Pe+"x"+Se+")."),Ee}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return da(T.width)&&da(T.height)}function h(T){return a?!1:T.wrapS!==dn||T.wrapT!==dn||T.minFilter!==Bt&&T.minFilter!==en}function y(T,b){return T.generateMipmaps&&b&&T.minFilter!==Bt&&T.minFilter!==en}function v(T){n.generateMipmap(T)}function x(T,b,V,ce,le=!1){if(a===!1)return b;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ae=b;if(b===n.RED&&(V===n.FLOAT&&(ae=n.R32F),V===n.HALF_FLOAT&&(ae=n.R16F),V===n.UNSIGNED_BYTE&&(ae=n.R8)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(ae=n.R8UI),V===n.UNSIGNED_SHORT&&(ae=n.R16UI),V===n.UNSIGNED_INT&&(ae=n.R32UI),V===n.BYTE&&(ae=n.R8I),V===n.SHORT&&(ae=n.R16I),V===n.INT&&(ae=n.R32I)),b===n.RG&&(V===n.FLOAT&&(ae=n.RG32F),V===n.HALF_FLOAT&&(ae=n.RG16F),V===n.UNSIGNED_BYTE&&(ae=n.RG8)),b===n.RGBA){const Pe=le?Or:ut.getTransfer(ce);V===n.FLOAT&&(ae=n.RGBA32F),V===n.HALF_FLOAT&&(ae=n.RGBA16F),V===n.UNSIGNED_BYTE&&(ae=Pe===mt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function C(T,b,V){return y(T,V)===!0||T.isFramebufferTexture&&T.minFilter!==Bt&&T.minFilter!==en?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function w(T){return T===Bt||T===uc||T===uo?n.NEAREST:n.LINEAR}function S(T){const b=T.target;b.removeEventListener("dispose",S),M(b),b.isVideoTexture&&u.delete(b)}function U(T){const b=T.target;b.removeEventListener("dispose",U),k(b)}function M(T){const b=i.get(T);if(b.__webglInit===void 0)return;const V=T.source,ce=f.get(V);if(ce){const le=ce[b.__cacheKey];le.usedTimes--,le.usedTimes===0&&E(T),Object.keys(ce).length===0&&f.delete(V)}i.remove(T)}function E(T){const b=i.get(T);n.deleteTexture(b.__webglTexture);const V=T.source,ce=f.get(V);delete ce[b.__cacheKey],o.memory.textures--}function k(T){const b=T.texture,V=i.get(T),ce=i.get(b);if(ce.__webglTexture!==void 0&&(n.deleteTexture(ce.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(V.__webglFramebuffer[le]))for(let ae=0;ae<V.__webglFramebuffer[le].length;ae++)n.deleteFramebuffer(V.__webglFramebuffer[le][ae]);else n.deleteFramebuffer(V.__webglFramebuffer[le]);V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer[le])}else{if(Array.isArray(V.__webglFramebuffer))for(let le=0;le<V.__webglFramebuffer.length;le++)n.deleteFramebuffer(V.__webglFramebuffer[le]);else n.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&n.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let le=0;le<V.__webglColorRenderbuffer.length;le++)V.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(V.__webglColorRenderbuffer[le]);V.__webglDepthRenderbuffer&&n.deleteRenderbuffer(V.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let le=0,ae=b.length;le<ae;le++){const Pe=i.get(b[le]);Pe.__webglTexture&&(n.deleteTexture(Pe.__webglTexture),o.memory.textures--),i.remove(b[le])}i.remove(b),i.remove(T)}let W=0;function J(){W=0}function D(){const T=W;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),W+=1,T}function O(T){const b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function B(T,b){const V=i.get(T);if(T.isVideoTexture&&ze(T),T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){const ce=T.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{be(V,T,b);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function H(T,b){const V=i.get(T);if(T.version>0&&V.__version!==T.version){be(V,T,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function Z(T,b){const V=i.get(T);if(T.version>0&&V.__version!==T.version){be(V,T,b);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function Q(T,b){const V=i.get(T);if(T.version>0&&V.__version!==T.version){Ue(V,T,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}const re={[Ls]:n.REPEAT,[dn]:n.CLAMP_TO_EDGE,[la]:n.MIRRORED_REPEAT},de={[Bt]:n.NEAREST,[uc]:n.NEAREST_MIPMAP_NEAREST,[uo]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[Wh]:n.LINEAR_MIPMAP_NEAREST,[Ps]:n.LINEAR_MIPMAP_LINEAR},fe={[nf]:n.NEVER,[lf]:n.ALWAYS,[sf]:n.LESS,[$u]:n.LEQUAL,[rf]:n.EQUAL,[cf]:n.GEQUAL,[of]:n.GREATER,[af]:n.NOTEQUAL};function j(T,b,V){if(V?(n.texParameteri(T,n.TEXTURE_WRAP_S,re[b.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,re[b.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,re[b.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,de[b.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,de[b.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==dn||b.wrapT!==dn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,w(b.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,w(b.minFilter)),b.minFilter!==Bt&&b.minFilter!==en&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,fe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const ce=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===Bt||b.minFilter!==uo&&b.minFilter!==Ps||b.type===$n&&e.has("OES_texture_float_linear")===!1||a===!1&&b.type===Ds&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(T,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function oe(T,b){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",S));const ce=b.source;let le=f.get(ce);le===void 0&&(le={},f.set(ce,le));const ae=O(b);if(ae!==T.__cacheKey){le[ae]===void 0&&(le[ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),le[ae].usedTimes++;const Pe=le[T.__cacheKey];Pe!==void 0&&(le[T.__cacheKey].usedTimes--,Pe.usedTimes===0&&E(b)),T.__cacheKey=ae,T.__webglTexture=le[ae].texture}return V}function be(T,b,V){let ce=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ce=n.TEXTURE_3D);const le=oe(T,b),ae=b.source;t.bindTexture(ce,T.__webglTexture,n.TEXTURE0+V);const Pe=i.get(ae);if(ae.version!==Pe.__version||le===!0){t.activeTexture(n.TEXTURE0+V);const Se=ut.getPrimaries(ut.workingColorSpace),Ee=b.colorSpace===sn?null:ut.getPrimaries(b.colorSpace),I=b.colorSpace===sn||Se===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,I);const X=h(b)&&m(b.image)===!1;let G=g(b.image,X,!1,s.maxTextureSize);G=Me(b,G);const ie=m(G)||a,xe=r.convert(b.format,b.colorSpace);let Le=r.convert(b.type),_e=x(b.internalFormat,xe,Le,b.colorSpace,b.isVideoTexture);j(ce,b,ie);let ye;const L=b.mipmaps,he=a&&b.isVideoTexture!==!0&&_e!==Gu,Ne=Pe.__version===void 0||le===!0,Ae=C(b,G,ie);if(b.isDepthTexture)_e=n.DEPTH_COMPONENT,a?b.type===$n?_e=n.DEPTH_COMPONENT32F:b.type===Wn?_e=n.DEPTH_COMPONENT24:b.type===fi?_e=n.DEPTH24_STENCIL8:_e=n.DEPTH_COMPONENT16:b.type===$n&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===pi&&_e===n.DEPTH_COMPONENT&&b.type!==ba&&b.type!==Wn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=Wn,Le=r.convert(b.type)),b.format===os&&_e===n.DEPTH_COMPONENT&&(_e=n.DEPTH_STENCIL,b.type!==fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=fi,Le=r.convert(b.type))),Ne&&(he?t.texStorage2D(n.TEXTURE_2D,1,_e,G.width,G.height):t.texImage2D(n.TEXTURE_2D,0,_e,G.width,G.height,0,xe,Le,null));else if(b.isDataTexture)if(L.length>0&&ie){he&&Ne&&t.texStorage2D(n.TEXTURE_2D,Ae,_e,L[0].width,L[0].height);for(let ue=0,R=L.length;ue<R;ue++)ye=L[ue],he?t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ye.width,ye.height,xe,Le,ye.data):t.texImage2D(n.TEXTURE_2D,ue,_e,ye.width,ye.height,0,xe,Le,ye.data);b.generateMipmaps=!1}else he?(Ne&&t.texStorage2D(n.TEXTURE_2D,Ae,_e,G.width,G.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,G.width,G.height,xe,Le,G.data)):t.texImage2D(n.TEXTURE_2D,0,_e,G.width,G.height,0,xe,Le,G.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){he&&Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,_e,L[0].width,L[0].height,G.depth);for(let ue=0,R=L.length;ue<R;ue++)ye=L[ue],b.format!==hn?xe!==null?he?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,ye.width,ye.height,G.depth,xe,ye.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,_e,ye.width,ye.height,G.depth,0,ye.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,ye.width,ye.height,G.depth,xe,Le,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,_e,ye.width,ye.height,G.depth,0,xe,Le,ye.data)}else{he&&Ne&&t.texStorage2D(n.TEXTURE_2D,Ae,_e,L[0].width,L[0].height);for(let ue=0,R=L.length;ue<R;ue++)ye=L[ue],b.format!==hn?xe!==null?he?t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,ye.width,ye.height,xe,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,_e,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ye.width,ye.height,xe,Le,ye.data):t.texImage2D(n.TEXTURE_2D,ue,_e,ye.width,ye.height,0,xe,Le,ye.data)}else if(b.isDataArrayTexture)he?(Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,_e,G.width,G.height,G.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,xe,Le,G.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,_e,G.width,G.height,G.depth,0,xe,Le,G.data);else if(b.isData3DTexture)he?(Ne&&t.texStorage3D(n.TEXTURE_3D,Ae,_e,G.width,G.height,G.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,xe,Le,G.data)):t.texImage3D(n.TEXTURE_3D,0,_e,G.width,G.height,G.depth,0,xe,Le,G.data);else if(b.isFramebufferTexture){if(Ne)if(he)t.texStorage2D(n.TEXTURE_2D,Ae,_e,G.width,G.height);else{let ue=G.width,R=G.height;for(let F=0;F<Ae;F++)t.texImage2D(n.TEXTURE_2D,F,_e,ue,R,0,xe,Le,null),ue>>=1,R>>=1}}else if(L.length>0&&ie){he&&Ne&&t.texStorage2D(n.TEXTURE_2D,Ae,_e,L[0].width,L[0].height);for(let ue=0,R=L.length;ue<R;ue++)ye=L[ue],he?t.texSubImage2D(n.TEXTURE_2D,ue,0,0,xe,Le,ye):t.texImage2D(n.TEXTURE_2D,ue,_e,xe,Le,ye);b.generateMipmaps=!1}else he?(Ne&&t.texStorage2D(n.TEXTURE_2D,Ae,_e,G.width,G.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Le,G)):t.texImage2D(n.TEXTURE_2D,0,_e,xe,Le,G);y(b,ie)&&v(ce),Pe.__version=ae.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Ue(T,b,V){if(b.image.length!==6)return;const ce=oe(T,b),le=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+V);const ae=i.get(le);if(le.version!==ae.__version||ce===!0){t.activeTexture(n.TEXTURE0+V);const Pe=ut.getPrimaries(ut.workingColorSpace),Se=b.colorSpace===sn?null:ut.getPrimaries(b.colorSpace),Ee=b.colorSpace===sn||Pe===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const I=b.isCompressedTexture||b.image[0].isCompressedTexture,X=b.image[0]&&b.image[0].isDataTexture,G=[];for(let ue=0;ue<6;ue++)!I&&!X?G[ue]=g(b.image[ue],!1,!0,s.maxCubemapSize):G[ue]=X?b.image[ue].image:b.image[ue],G[ue]=Me(b,G[ue]);const ie=G[0],xe=m(ie)||a,Le=r.convert(b.format,b.colorSpace),_e=r.convert(b.type),ye=x(b.internalFormat,Le,_e,b.colorSpace),L=a&&b.isVideoTexture!==!0,he=ae.__version===void 0||ce===!0;let Ne=C(b,ie,xe);j(n.TEXTURE_CUBE_MAP,b,xe);let Ae;if(I){L&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,ye,ie.width,ie.height);for(let ue=0;ue<6;ue++){Ae=G[ue].mipmaps;for(let R=0;R<Ae.length;R++){const F=Ae[R];b.format!==hn?Le!==null?L?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,R,0,0,F.width,F.height,Le,F.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,R,ye,F.width,F.height,0,F.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,R,0,0,F.width,F.height,Le,_e,F.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,R,ye,F.width,F.height,0,Le,_e,F.data)}}}else{Ae=b.mipmaps,L&&he&&(Ae.length>0&&Ne++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,ye,G[0].width,G[0].height));for(let ue=0;ue<6;ue++)if(X){L?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,G[ue].width,G[ue].height,Le,_e,G[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ye,G[ue].width,G[ue].height,0,Le,_e,G[ue].data);for(let R=0;R<Ae.length;R++){const se=Ae[R].image[ue].image;L?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,R+1,0,0,se.width,se.height,Le,_e,se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,R+1,ye,se.width,se.height,0,Le,_e,se.data)}}else{L?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Le,_e,G[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ye,Le,_e,G[ue]);for(let R=0;R<Ae.length;R++){const F=Ae[R];L?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,R+1,0,0,Le,_e,F.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,R+1,ye,Le,_e,F.image[ue])}}}y(b,xe)&&v(n.TEXTURE_CUBE_MAP),ae.__version=le.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Te(T,b,V,ce,le,ae){const Pe=r.convert(V.format,V.colorSpace),Se=r.convert(V.type),Ee=x(V.internalFormat,Pe,Se,V.colorSpace);if(!i.get(b).__hasExternalTextures){const X=Math.max(1,b.width>>ae),G=Math.max(1,b.height>>ae);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,ae,Ee,X,G,b.depth,0,Pe,Se,null):t.texImage2D(le,ae,Ee,X,G,0,Pe,Se,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),ee(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,le,i.get(V).__webglTexture,0,pe(b)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,le,i.get(V).__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(T,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,T),b.depthBuffer&&!b.stencilBuffer){let ce=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(V||ee(b)){const le=b.depthTexture;le&&le.isDepthTexture&&(le.type===$n?ce=n.DEPTH_COMPONENT32F:le.type===Wn&&(ce=n.DEPTH_COMPONENT24));const ae=pe(b);ee(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,ce,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,ce,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,ce,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(b.depthBuffer&&b.stencilBuffer){const ce=pe(b);V&&ee(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,n.DEPTH24_STENCIL8,b.width,b.height):ee(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{const ce=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let le=0;le<ce.length;le++){const ae=ce[le],Pe=r.convert(ae.format,ae.colorSpace),Se=r.convert(ae.type),Ee=x(ae.internalFormat,Pe,Se,ae.colorSpace),I=pe(b);V&&ee(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,I,Ee,b.width,b.height):ee(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I,Ee,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),B(b.depthTexture,0);const ce=i.get(b.depthTexture).__webglTexture,le=pe(b);if(b.depthTexture.format===pi)ee(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(b.depthTexture.format===os)ee(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ie(T){const b=i.get(T),V=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");He(b.__webglFramebuffer,T)}else if(V){b.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ce]),b.__webglDepthbuffer[ce]=n.createRenderbuffer(),ke(b.__webglDepthbuffer[ce],T,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),ke(b.__webglDepthbuffer,T,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(T,b,V){const ce=i.get(T);b!==void 0&&Te(ce.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Ie(T)}function z(T){const b=T.texture,V=i.get(T),ce=i.get(b);T.addEventListener("dispose",U),T.isWebGLMultipleRenderTargets!==!0&&(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=b.version,o.memory.textures++);const le=T.isWebGLCubeRenderTarget===!0,ae=T.isWebGLMultipleRenderTargets===!0,Pe=m(T)||a;if(le){V.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(a&&b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[Se]=[];for(let Ee=0;Ee<b.mipmaps.length;Ee++)V.__webglFramebuffer[Se][Ee]=n.createFramebuffer()}else V.__webglFramebuffer[Se]=n.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let Se=0;Se<b.mipmaps.length;Se++)V.__webglFramebuffer[Se]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ae)if(s.drawBuffers){const Se=T.texture;for(let Ee=0,I=Se.length;Ee<I;Ee++){const X=i.get(Se[Ee]);X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&ee(T)===!1){const Se=ae?b:[b];V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Ee=0;Ee<Se.length;Ee++){const I=Se[Ee];V.__webglColorRenderbuffer[Ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Ee]);const X=r.convert(I.format,I.colorSpace),G=r.convert(I.type),ie=x(I.internalFormat,X,G,I.colorSpace,T.isXRRenderTarget===!0),xe=pe(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,ie,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,V.__webglColorRenderbuffer[Ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(V.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),j(n.TEXTURE_CUBE_MAP,b,Pe);for(let Se=0;Se<6;Se++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let Ee=0;Ee<b.mipmaps.length;Ee++)Te(V.__webglFramebuffer[Se][Ee],T,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ee);else Te(V.__webglFramebuffer[Se],T,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);y(b,Pe)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){const Se=T.texture;for(let Ee=0,I=Se.length;Ee<I;Ee++){const X=Se[Ee],G=i.get(X);t.bindTexture(n.TEXTURE_2D,G.__webglTexture),j(n.TEXTURE_2D,X,Pe),Te(V.__webglFramebuffer,T,X,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,0),y(X,Pe)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let Se=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?Se=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Se,ce.__webglTexture),j(Se,b,Pe),a&&b.mipmaps&&b.mipmaps.length>0)for(let Ee=0;Ee<b.mipmaps.length;Ee++)Te(V.__webglFramebuffer[Ee],T,b,n.COLOR_ATTACHMENT0,Se,Ee);else Te(V.__webglFramebuffer,T,b,n.COLOR_ATTACHMENT0,Se,0);y(b,Pe)&&v(Se),t.unbindTexture()}T.depthBuffer&&Ie(T)}function ge(T){const b=m(T)||a,V=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let ce=0,le=V.length;ce<le;ce++){const ae=V[ce];if(y(ae,b)){const Pe=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Se=i.get(ae).__webglTexture;t.bindTexture(Pe,Se),v(Pe),t.unbindTexture()}}}function ne(T){if(a&&T.samples>0&&ee(T)===!1){const b=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],V=T.width,ce=T.height;let le=n.COLOR_BUFFER_BIT;const ae=[],Pe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(T),Ee=T.isWebGLMultipleRenderTargets===!0;if(Ee)for(let I=0;I<b.length;I++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let I=0;I<b.length;I++){ae.push(n.COLOR_ATTACHMENT0+I),T.depthBuffer&&ae.push(Pe);const X=Se.__ignoreDepthValues!==void 0?Se.__ignoreDepthValues:!1;if(X===!1&&(T.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),Ee&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[I]),X===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Pe]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Pe])),Ee){const G=i.get(b[I]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,G,0)}n.blitFramebuffer(0,0,V,ce,0,0,V,ce,le,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ae)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ee)for(let I=0;I<b.length;I++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.RENDERBUFFER,Se.__webglColorRenderbuffer[I]);const X=i.get(b[I]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.TEXTURE_2D,X,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}}function pe(T){return Math.min(s.maxSamples,T.samples)}function ee(T){const b=i.get(T);return a&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ze(T){const b=o.render.frame;u.get(T)!==b&&(u.set(T,b),T.update())}function Me(T,b){const V=T.colorSpace,ce=T.format,le=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===ua||V!==In&&V!==sn&&(ut.getTransfer(V)===mt?a===!1?e.has("EXT_sRGB")===!0&&ce===hn?(T.format=ua,T.minFilter=en,T.generateMipmaps=!1):b=Yu.sRGBToLinear(b):(ce!==hn||le!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}this.allocateTextureUnit=D,this.resetTextureUnits=J,this.setTexture2D=B,this.setTexture2DArray=H,this.setTexture3D=Z,this.setTextureCube=Q,this.rebindTextures=Ge,this.setupRenderTarget=z,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ee}function b2(n,e,t){const i=t.isWebGL2;function s(r,o=sn){let a;const c=ut.getTransfer(o);if(r===Yn)return n.UNSIGNED_BYTE;if(r===Ou)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Fu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===$h)return n.BYTE;if(r===Xh)return n.SHORT;if(r===ba)return n.UNSIGNED_SHORT;if(r===Nu)return n.INT;if(r===Wn)return n.UNSIGNED_INT;if(r===$n)return n.FLOAT;if(r===Ds)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===qh)return n.ALPHA;if(r===hn)return n.RGBA;if(r===Yh)return n.LUMINANCE;if(r===jh)return n.LUMINANCE_ALPHA;if(r===pi)return n.DEPTH_COMPONENT;if(r===os)return n.DEPTH_STENCIL;if(r===ua)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Kh)return n.RED;if(r===ku)return n.RED_INTEGER;if(r===Zh)return n.RG;if(r===Bu)return n.RG_INTEGER;if(r===Hu)return n.RGBA_INTEGER;if(r===ho||r===fo||r===po||r===mo)if(c===mt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ho)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===fo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===po)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===mo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ho)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===fo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===po)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===mo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===dc||r===hc||r===fc||r===pc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===dc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===hc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===fc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===pc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Gu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===mc||r===gc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===mc)return c===mt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===gc)return c===mt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===_c||r===vc||r===xc||r===yc||r===Mc||r===Sc||r===bc||r===Ec||r===wc||r===Tc||r===Ac||r===Cc||r===Rc||r===Lc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===_c)return c===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===vc)return c===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===xc)return c===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===yc)return c===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Mc)return c===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Sc)return c===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===bc)return c===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ec)return c===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===wc)return c===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Tc)return c===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ac)return c===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Cc)return c===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Rc)return c===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Lc)return c===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===go||r===Pc||r===Dc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===go)return c===mt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Pc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Dc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Jh||r===Ic||r===Uc||r===zc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===go)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ic)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Uc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===zc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===fi?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}class E2 extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class tt extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const w2={type:"move"};class ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),h=this._getHandJoint(l,g);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,_=.005;l.inputState.pinching&&f>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new tt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class T2 extends Jn{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,p=null,_=null;const g=t.getContextAttributes();let m=null,h=null;const y=[],v=[],x=new me;let C=null;const w=new nn;w.layers.enable(1),w.viewport=new Lt;const S=new nn;S.layers.enable(2),S.viewport=new Lt;const U=[w,S],M=new E2;M.layers.enable(1),M.layers.enable(2);let E=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let oe=y[j];return oe===void 0&&(oe=new ko,y[j]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(j){let oe=y[j];return oe===void 0&&(oe=new ko,y[j]=oe),oe.getGripSpace()},this.getHand=function(j){let oe=y[j];return oe===void 0&&(oe=new ko,y[j]=oe),oe.getHandSpace()};function W(j){const oe=v.indexOf(j.inputSource);if(oe===-1)return;const be=y[oe];be!==void 0&&(be.update(j.inputSource,j.frame,l||o),be.dispatchEvent({type:j.type,data:j.inputSource}))}function J(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",D);for(let j=0;j<y.length;j++){const oe=v[j];oe!==null&&(v[j]=null,y[j].disconnect(oe))}E=null,k=null,e.setRenderTarget(m),p=null,f=null,d=null,s=null,h=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(x.width,x.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",J),s.addEventListener("inputsourceschange",D),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(x),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const oe={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),h=new _i(p.framebufferWidth,p.framebufferHeight,{format:hn,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let oe=null,be=null,Ue=null;g.depth&&(Ue=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=g.stencil?os:pi,be=g.stencil?fi:Wn);const Te={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(Te),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),h=new _i(f.textureWidth,f.textureHeight,{format:hn,type:Yn,depthTexture:new sd(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});const ke=e.properties.get(h);ke.__ignoreDepthValues=f.ignoreDepthValues}h.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),fe.setContext(s),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function D(j){for(let oe=0;oe<j.removed.length;oe++){const be=j.removed[oe],Ue=v.indexOf(be);Ue>=0&&(v[Ue]=null,y[Ue].disconnect(be))}for(let oe=0;oe<j.added.length;oe++){const be=j.added[oe];let Ue=v.indexOf(be);if(Ue===-1){for(let ke=0;ke<y.length;ke++)if(ke>=v.length){v.push(be),Ue=ke;break}else if(v[ke]===null){v[ke]=be,Ue=ke;break}if(Ue===-1)break}const Te=y[Ue];Te&&Te.connect(be)}}const O=new P,B=new P;function H(j,oe,be){O.setFromMatrixPosition(oe.matrixWorld),B.setFromMatrixPosition(be.matrixWorld);const Ue=O.distanceTo(B),Te=oe.projectionMatrix.elements,ke=be.projectionMatrix.elements,He=Te[14]/(Te[10]-1),Ie=Te[14]/(Te[10]+1),Ge=(Te[9]+1)/Te[5],z=(Te[9]-1)/Te[5],ge=(Te[8]-1)/Te[0],ne=(ke[8]+1)/ke[0],pe=He*ge,ee=He*ne,ze=Ue/(-ge+ne),Me=ze*-ge;oe.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Me),j.translateZ(ze),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();const T=He+ze,b=Ie+ze,V=pe-Me,ce=ee+(Ue-Me),le=Ge*Ie/b*T,ae=z*Ie/b*T;j.projectionMatrix.makePerspective(V,ce,le,ae,T,b),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}function Z(j,oe){oe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(oe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;M.near=S.near=w.near=j.near,M.far=S.far=w.far=j.far,(E!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,k=M.far);const oe=j.parent,be=M.cameras;Z(M,oe);for(let Ue=0;Ue<be.length;Ue++)Z(be[Ue],oe);be.length===2?H(M,w,S):M.projectionMatrix.copy(w.projectionMatrix),Q(j,M,oe)};function Q(j,oe,be){be===null?j.matrix.copy(oe.matrixWorld):(j.matrix.copy(be.matrixWorld),j.matrix.invert(),j.matrix.multiply(oe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(oe.projectionMatrix),j.projectionMatrixInverse.copy(oe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Is*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)};let re=null;function de(j,oe){if(u=oe.getViewerPose(l||o),_=oe,u!==null){const be=u.views;p!==null&&(e.setRenderTargetFramebuffer(h,p.framebuffer),e.setRenderTarget(h));let Ue=!1;be.length!==M.cameras.length&&(M.cameras.length=0,Ue=!0);for(let Te=0;Te<be.length;Te++){const ke=be[Te];let He=null;if(p!==null)He=p.getViewport(ke);else{const Ge=d.getViewSubImage(f,ke);He=Ge.viewport,Te===0&&(e.setRenderTargetTextures(h,Ge.colorTexture,f.ignoreDepthValues?void 0:Ge.depthStencilTexture),e.setRenderTarget(h))}let Ie=U[Te];Ie===void 0&&(Ie=new nn,Ie.layers.enable(Te),Ie.viewport=new Lt,U[Te]=Ie),Ie.matrix.fromArray(ke.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(ke.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(He.x,He.y,He.width,He.height),Te===0&&(M.matrix.copy(Ie.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Ue===!0&&M.cameras.push(Ie)}}for(let be=0;be<y.length;be++){const Ue=v[be],Te=y[be];Ue!==null&&Te!==void 0&&Te.update(Ue,oe,l||o)}re&&re(j,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),_=null}const fe=new id;fe.setAnimationLoop(de),this.setAnimationLoop=function(j){re=j},this.dispose=function(){}}}function A2(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,ed(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,y,v,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),d(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h)):h.isMeshStandardMaterial?(r(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,x)):h.isMeshMatcapMaterial?(r(m,h),_(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),g(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?c(m,h,y,v):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Gt&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Gt&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const y=e.get(h).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap){m.lightMap.value=h.lightMap;const v=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=h.lightMapIntensity*v,t(h.lightMap,m.lightMapTransform)}h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,y,v){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*y,m.scale.value=v*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),e.get(h).envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,y){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Gt&&m.clearcoatNormalScale.value.negate())),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,h){h.matcap&&(m.matcap.value=h.matcap)}function g(m,h){const y=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function C2(n,e,t,i){let s={},r={},o=[];const a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,v){const x=v.program;i.uniformBlockBinding(y,x)}function l(y,v){let x=s[y.id];x===void 0&&(_(y),x=u(y),s[y.id]=x,y.addEventListener("dispose",m));const C=v.program;i.updateUBOMapping(y,C);const w=e.render.frame;r[y.id]!==w&&(f(y),r[y.id]=w)}function u(y){const v=d();y.__bindingPointIndex=v;const x=n.createBuffer(),C=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const v=s[y.id],x=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,S=x.length;w<S;w++){const U=Array.isArray(x[w])?x[w]:[x[w]];for(let M=0,E=U.length;M<E;M++){const k=U[M];if(p(k,w,M,C)===!0){const W=k.__offset,J=Array.isArray(k.value)?k.value:[k.value];let D=0;for(let O=0;O<J.length;O++){const B=J[O],H=g(B);typeof B=="number"||typeof B=="boolean"?(k.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,W+D,k.__data)):B.isMatrix3?(k.__data[0]=B.elements[0],k.__data[1]=B.elements[1],k.__data[2]=B.elements[2],k.__data[3]=0,k.__data[4]=B.elements[3],k.__data[5]=B.elements[4],k.__data[6]=B.elements[5],k.__data[7]=0,k.__data[8]=B.elements[6],k.__data[9]=B.elements[7],k.__data[10]=B.elements[8],k.__data[11]=0):(B.toArray(k.__data,D),D+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,v,x,C){const w=y.value,S=v+"_"+x;if(C[S]===void 0)return typeof w=="number"||typeof w=="boolean"?C[S]=w:C[S]=w.clone(),!0;{const U=C[S];if(typeof w=="number"||typeof w=="boolean"){if(U!==w)return C[S]=w,!0}else if(U.equals(w)===!1)return U.copy(w),!0}return!1}function _(y){const v=y.uniforms;let x=0;const C=16;for(let S=0,U=v.length;S<U;S++){const M=Array.isArray(v[S])?v[S]:[v[S]];for(let E=0,k=M.length;E<k;E++){const W=M[E],J=Array.isArray(W.value)?W.value:[W.value];for(let D=0,O=J.length;D<O;D++){const B=J[D],H=g(B),Z=x%C;Z!==0&&C-Z<H.boundary&&(x+=C-Z),W.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=x,x+=H.storage}}}const w=x%C;return w>0&&(x+=C-w),y.__size=x,y.__cache={},this}function g(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){const v=y.target;v.removeEventListener("dispose",m);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function h(){for(const y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:h}}class ud{constructor(e={}){const{canvas:t=Ef(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const h=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ct,this._useLegacyLights=!1,this.toneMapping=qn,this.toneMappingExposure=1;const v=this;let x=!1,C=0,w=0,S=null,U=-1,M=null;const E=new Lt,k=new Lt;let W=null;const J=new Je(0);let D=0,O=t.width,B=t.height,H=1,Z=null,Q=null;const re=new Lt(0,0,O,B),de=new Lt(0,0,O,B);let fe=!1;const j=new Aa;let oe=!1,be=!1,Ue=null;const Te=new at,ke=new me,He=new P,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ge(){return S===null?H:1}let z=i;function ge(A,$){for(let Y=0;Y<A.length;Y++){const K=A[Y],q=t.getContext(K,$);if(q!==null)return q}return null}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sa}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",R,!1),t.addEventListener("webglcontextcreationerror",F,!1),z===null){const $=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&$.shift(),z=ge($,A),z===null)throw ge($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ne,pe,ee,ze,Me,T,b,V,ce,le,ae,Pe,Se,Ee,I,X,G,ie,xe,Le,_e,ye,L,he;function Ne(){ne=new F0(z),pe=new D0(z,ne,e),ne.init(pe),ye=new b2(z,ne,pe),ee=new M2(z,ne,pe),ze=new H0(z),Me=new a2,T=new S2(z,ne,ee,Me,pe,ye,ze),b=new U0(v),V=new O0(v),ce=new jf(z,pe),L=new L0(z,ne,ce,pe),le=new k0(z,ce,ze,L),ae=new $0(z,le,ce,ze),xe=new W0(z,pe,T),X=new I0(Me),Pe=new o2(v,b,V,ne,pe,L,X),Se=new A2(v,Me),Ee=new l2,I=new m2(ne,pe),ie=new R0(v,b,V,ee,ae,f,c),G=new y2(v,ae,pe),he=new C2(z,ze,pe,ee),Le=new P0(z,ne,ze,pe),_e=new B0(z,ne,ze,pe),ze.programs=Pe.programs,v.capabilities=pe,v.extensions=ne,v.properties=Me,v.renderLists=Ee,v.shadowMap=G,v.state=ee,v.info=ze}Ne();const Ae=new T2(v,z);this.xr=Ae,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const A=ne.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ne.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(O,B,!1))},this.getSize=function(A){return A.set(O,B)},this.setSize=function(A,$,Y=!0){if(Ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=A,B=$,t.width=Math.floor(A*H),t.height=Math.floor($*H),Y===!0&&(t.style.width=A+"px",t.style.height=$+"px"),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(O*H,B*H).floor()},this.setDrawingBufferSize=function(A,$,Y){O=A,B=$,H=Y,t.width=Math.floor(A*Y),t.height=Math.floor($*Y),this.setViewport(0,0,A,$)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(re)},this.setViewport=function(A,$,Y,K){A.isVector4?re.set(A.x,A.y,A.z,A.w):re.set(A,$,Y,K),ee.viewport(E.copy(re).multiplyScalar(H).floor())},this.getScissor=function(A){return A.copy(de)},this.setScissor=function(A,$,Y,K){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,$,Y,K),ee.scissor(k.copy(de).multiplyScalar(H).floor())},this.getScissorTest=function(){return fe},this.setScissorTest=function(A){ee.setScissorTest(fe=A)},this.setOpaqueSort=function(A){Z=A},this.setTransparentSort=function(A){Q=A},this.getClearColor=function(A){return A.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(A=!0,$=!0,Y=!0){let K=0;if(A){let q=!1;if(S!==null){const Ce=S.texture.format;q=Ce===Hu||Ce===Bu||Ce===ku}if(q){const Ce=S.texture.type,Oe=Ce===Yn||Ce===Wn||Ce===ba||Ce===fi||Ce===Ou||Ce===Fu,Ve=ie.getClearColor(),Xe=ie.getClearAlpha(),Qe=Ve.r,Ye=Ve.g,je=Ve.b;Oe?(p[0]=Qe,p[1]=Ye,p[2]=je,p[3]=Xe,z.clearBufferuiv(z.COLOR,0,p)):(_[0]=Qe,_[1]=Ye,_[2]=je,_[3]=Xe,z.clearBufferiv(z.COLOR,0,_))}else K|=z.COLOR_BUFFER_BIT}$&&(K|=z.DEPTH_BUFFER_BIT),Y&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",R,!1),t.removeEventListener("webglcontextcreationerror",F,!1),Ee.dispose(),I.dispose(),Me.dispose(),b.dispose(),V.dispose(),ae.dispose(),L.dispose(),he.dispose(),Pe.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",pt),Ae.removeEventListener("sessionend",st),Ue&&(Ue.dispose(),Ue=null),_t.stop()};function ue(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function R(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const A=ze.autoReset,$=G.enabled,Y=G.autoUpdate,K=G.needsUpdate,q=G.type;Ne(),ze.autoReset=A,G.enabled=$,G.autoUpdate=Y,G.needsUpdate=K,G.type=q}function F(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function se(A){const $=A.target;$.removeEventListener("dispose",se),we($)}function we(A){Re(A),Me.remove(A)}function Re(A){const $=Me.get(A).programs;$!==void 0&&($.forEach(function(Y){Pe.releaseProgram(Y)}),A.isShaderMaterial&&Pe.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,Y,K,q,Ce){$===null&&($=Ie);const Oe=q.isMesh&&q.matrixWorld.determinant()<0,Ve=ah(A,$,Y,K,q);ee.setMaterial(K,Oe);let Xe=Y.index,Qe=1;if(K.wireframe===!0){if(Xe=le.getWireframeAttribute(Y),Xe===void 0)return;Qe=2}const Ye=Y.drawRange,je=Y.attributes.position;let Mt=Ye.start*Qe,Wt=(Ye.start+Ye.count)*Qe;Ce!==null&&(Mt=Math.max(Mt,Ce.start*Qe),Wt=Math.min(Wt,(Ce.start+Ce.count)*Qe)),Xe!==null?(Mt=Math.max(Mt,0),Wt=Math.min(Wt,Xe.count)):je!=null&&(Mt=Math.max(Mt,0),Wt=Math.min(Wt,je.count));const wt=Wt-Mt;if(wt<0||wt===1/0)return;L.setup(q,K,Ve,Y,Xe);let vn,vt=Le;if(Xe!==null&&(vn=ce.get(Xe),vt=_e,vt.setIndex(vn)),q.isMesh)K.wireframe===!0?(ee.setLineWidth(K.wireframeLinewidth*Ge()),vt.setMode(z.LINES)):vt.setMode(z.TRIANGLES);else if(q.isLine){let nt=K.linewidth;nt===void 0&&(nt=1),ee.setLineWidth(nt*Ge()),q.isLineSegments?vt.setMode(z.LINES):q.isLineLoop?vt.setMode(z.LINE_LOOP):vt.setMode(z.LINE_STRIP)}else q.isPoints?vt.setMode(z.POINTS):q.isSprite&&vt.setMode(z.TRIANGLES);if(q.isBatchedMesh)vt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)vt.renderInstances(Mt,wt,q.count);else if(Y.isInstancedBufferGeometry){const nt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,oo=Math.min(Y.instanceCount,nt);vt.renderInstances(Mt,wt,oo)}else vt.render(Mt,wt)};function qe(A,$,Y){A.transparent===!0&&A.side===Ht&&A.forceSinglePass===!1?(A.side=Gt,A.needsUpdate=!0,Xs(A,$,Y),A.side=Zn,A.needsUpdate=!0,Xs(A,$,Y),A.side=Ht):Xs(A,$,Y)}this.compile=function(A,$,Y=null){Y===null&&(Y=A),m=I.get(Y),m.init(),y.push(m),Y.traverseVisible(function(q){q.isLight&&q.layers.test($.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),A!==Y&&A.traverseVisible(function(q){q.isLight&&q.layers.test($.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights(v._useLegacyLights);const K=new Set;return A.traverse(function(q){const Ce=q.material;if(Ce)if(Array.isArray(Ce))for(let Oe=0;Oe<Ce.length;Oe++){const Ve=Ce[Oe];qe(Ve,Y,q),K.add(Ve)}else qe(Ce,Y,q),K.add(Ce)}),y.pop(),m=null,K},this.compileAsync=function(A,$,Y=null){const K=this.compile(A,$,Y);return new Promise(q=>{function Ce(){if(K.forEach(function(Oe){Me.get(Oe).currentProgram.isReady()&&K.delete(Oe)}),K.size===0){q(A);return}setTimeout(Ce,10)}ne.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Ke=null;function ft(A){Ke&&Ke(A)}function pt(){_t.stop()}function st(){_t.start()}const _t=new id;_t.setAnimationLoop(ft),typeof self<"u"&&_t.setContext(self),this.setAnimationLoop=function(A){Ke=A,Ae.setAnimationLoop(A),A===null?_t.stop():_t.start()},Ae.addEventListener("sessionstart",pt),Ae.addEventListener("sessionend",st),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera($),$=Ae.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,$,S),m=I.get(A,y.length),m.init(),y.push(m),Te.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),j.setFromProjectionMatrix(Te),be=this.localClippingEnabled,oe=X.init(this.clippingPlanes,be),g=Ee.get(A,h.length),g.init(),h.push(g),pn(A,$,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Z,Q),this.info.render.frame++,oe===!0&&X.beginShadows();const Y=m.state.shadowsArray;if(G.render(Y,A,$),oe===!0&&X.endShadows(),this.info.autoReset===!0&&this.info.reset(),ie.render(g,A),m.setupLights(v._useLegacyLights),$.isArrayCamera){const K=$.cameras;for(let q=0,Ce=K.length;q<Ce;q++){const Oe=K[q];Ja(g,A,Oe,Oe.viewport)}}else Ja(g,A,$);S!==null&&(T.updateMultisampleRenderTarget(S),T.updateRenderTargetMipmap(S)),A.isScene===!0&&A.onAfterRender(v,A,$),L.resetDefaultState(),U=-1,M=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,h.pop(),h.length>0?g=h[h.length-1]:g=null};function pn(A,$,Y,K){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||j.intersectsSprite(A)){K&&He.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Te);const Oe=ae.update(A),Ve=A.material;Ve.visible&&g.push(A,Oe,Ve,Y,He.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||j.intersectsObject(A))){const Oe=ae.update(A),Ve=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),He.copy(A.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),He.copy(Oe.boundingSphere.center)),He.applyMatrix4(A.matrixWorld).applyMatrix4(Te)),Array.isArray(Ve)){const Xe=Oe.groups;for(let Qe=0,Ye=Xe.length;Qe<Ye;Qe++){const je=Xe[Qe],Mt=Ve[je.materialIndex];Mt&&Mt.visible&&g.push(A,Oe,Mt,Y,He.z,je)}}else Ve.visible&&g.push(A,Oe,Ve,Y,He.z,null)}}const Ce=A.children;for(let Oe=0,Ve=Ce.length;Oe<Ve;Oe++)pn(Ce[Oe],$,Y,K)}function Ja(A,$,Y,K){const q=A.opaque,Ce=A.transmissive,Oe=A.transparent;m.setupLightsView(Y),oe===!0&&X.setGlobalState(v.clippingPlanes,Y),Ce.length>0&&oh(q,Ce,$,Y),K&&ee.viewport(E.copy(K)),q.length>0&&$s(q,$,Y),Ce.length>0&&$s(Ce,$,Y),Oe.length>0&&$s(Oe,$,Y),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function oh(A,$,Y,K){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;const Ce=pe.isWebGL2;Ue===null&&(Ue=new _i(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")?Ds:Yn,minFilter:Ps,samples:Ce?4:0})),v.getDrawingBufferSize(ke),Ce?Ue.setSize(ke.x,ke.y):Ue.setSize(Hr(ke.x),Hr(ke.y));const Oe=v.getRenderTarget();v.setRenderTarget(Ue),v.getClearColor(J),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear();const Ve=v.toneMapping;v.toneMapping=qn,$s(A,Y,K),T.updateMultisampleRenderTarget(Ue),T.updateRenderTargetMipmap(Ue);let Xe=!1;for(let Qe=0,Ye=$.length;Qe<Ye;Qe++){const je=$[Qe],Mt=je.object,Wt=je.geometry,wt=je.material,vn=je.group;if(wt.side===Ht&&Mt.layers.test(K.layers)){const vt=wt.side;wt.side=Gt,wt.needsUpdate=!0,Qa(Mt,Y,K,Wt,wt,vn),wt.side=vt,wt.needsUpdate=!0,Xe=!0}}Xe===!0&&(T.updateMultisampleRenderTarget(Ue),T.updateRenderTargetMipmap(Ue)),v.setRenderTarget(Oe),v.setClearColor(J,D),v.toneMapping=Ve}function $s(A,$,Y){const K=$.isScene===!0?$.overrideMaterial:null;for(let q=0,Ce=A.length;q<Ce;q++){const Oe=A[q],Ve=Oe.object,Xe=Oe.geometry,Qe=K===null?Oe.material:K,Ye=Oe.group;Ve.layers.test(Y.layers)&&Qa(Ve,$,Y,Xe,Qe,Ye)}}function Qa(A,$,Y,K,q,Ce){A.onBeforeRender(v,$,Y,K,q,Ce),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(v,$,Y,K,A,Ce),q.transparent===!0&&q.side===Ht&&q.forceSinglePass===!1?(q.side=Gt,q.needsUpdate=!0,v.renderBufferDirect(Y,$,K,q,A,Ce),q.side=Zn,q.needsUpdate=!0,v.renderBufferDirect(Y,$,K,q,A,Ce),q.side=Ht):v.renderBufferDirect(Y,$,K,q,A,Ce),A.onAfterRender(v,$,Y,K,q,Ce)}function Xs(A,$,Y){$.isScene!==!0&&($=Ie);const K=Me.get(A),q=m.state.lights,Ce=m.state.shadowsArray,Oe=q.state.version,Ve=Pe.getParameters(A,q.state,Ce,$,Y),Xe=Pe.getProgramCacheKey(Ve);let Qe=K.programs;K.environment=A.isMeshStandardMaterial?$.environment:null,K.fog=$.fog,K.envMap=(A.isMeshStandardMaterial?V:b).get(A.envMap||K.environment),Qe===void 0&&(A.addEventListener("dispose",se),Qe=new Map,K.programs=Qe);let Ye=Qe.get(Xe);if(Ye!==void 0){if(K.currentProgram===Ye&&K.lightsStateVersion===Oe)return tc(A,Ve),Ye}else Ve.uniforms=Pe.getUniforms(A),A.onBuild(Y,Ve,v),A.onBeforeCompile(Ve,v),Ye=Pe.acquireProgram(Ve,Xe),Qe.set(Xe,Ye),K.uniforms=Ve.uniforms;const je=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(je.clippingPlanes=X.uniform),tc(A,Ve),K.needsLights=lh(A),K.lightsStateVersion=Oe,K.needsLights&&(je.ambientLightColor.value=q.state.ambient,je.lightProbe.value=q.state.probe,je.directionalLights.value=q.state.directional,je.directionalLightShadows.value=q.state.directionalShadow,je.spotLights.value=q.state.spot,je.spotLightShadows.value=q.state.spotShadow,je.rectAreaLights.value=q.state.rectArea,je.ltc_1.value=q.state.rectAreaLTC1,je.ltc_2.value=q.state.rectAreaLTC2,je.pointLights.value=q.state.point,je.pointLightShadows.value=q.state.pointShadow,je.hemisphereLights.value=q.state.hemi,je.directionalShadowMap.value=q.state.directionalShadowMap,je.directionalShadowMatrix.value=q.state.directionalShadowMatrix,je.spotShadowMap.value=q.state.spotShadowMap,je.spotLightMatrix.value=q.state.spotLightMatrix,je.spotLightMap.value=q.state.spotLightMap,je.pointShadowMap.value=q.state.pointShadowMap,je.pointShadowMatrix.value=q.state.pointShadowMatrix),K.currentProgram=Ye,K.uniformsList=null,Ye}function ec(A){if(A.uniformsList===null){const $=A.currentProgram.getUniforms();A.uniformsList=Pr.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function tc(A,$){const Y=Me.get(A);Y.outputColorSpace=$.outputColorSpace,Y.batching=$.batching,Y.instancing=$.instancing,Y.instancingColor=$.instancingColor,Y.skinning=$.skinning,Y.morphTargets=$.morphTargets,Y.morphNormals=$.morphNormals,Y.morphColors=$.morphColors,Y.morphTargetsCount=$.morphTargetsCount,Y.numClippingPlanes=$.numClippingPlanes,Y.numIntersection=$.numClipIntersection,Y.vertexAlphas=$.vertexAlphas,Y.vertexTangents=$.vertexTangents,Y.toneMapping=$.toneMapping}function ah(A,$,Y,K,q){$.isScene!==!0&&($=Ie),T.resetTextureUnits();const Ce=$.fog,Oe=K.isMeshStandardMaterial?$.environment:null,Ve=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:In,Xe=(K.isMeshStandardMaterial?V:b).get(K.envMap||Oe),Qe=K.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ye=!!Y.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),je=!!Y.morphAttributes.position,Mt=!!Y.morphAttributes.normal,Wt=!!Y.morphAttributes.color;let wt=qn;K.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(wt=v.toneMapping);const vn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,vt=vn!==void 0?vn.length:0,nt=Me.get(K),oo=m.state.lights;if(oe===!0&&(be===!0||A!==M)){const Zt=A===M&&K.id===U;X.setState(K,A,Zt)}let yt=!1;K.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==oo.state.version||nt.outputColorSpace!==Ve||q.isBatchedMesh&&nt.batching===!1||!q.isBatchedMesh&&nt.batching===!0||q.isInstancedMesh&&nt.instancing===!1||!q.isInstancedMesh&&nt.instancing===!0||q.isSkinnedMesh&&nt.skinning===!1||!q.isSkinnedMesh&&nt.skinning===!0||q.isInstancedMesh&&nt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&nt.instancingColor===!1&&q.instanceColor!==null||nt.envMap!==Xe||K.fog===!0&&nt.fog!==Ce||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==X.numPlanes||nt.numIntersection!==X.numIntersection)||nt.vertexAlphas!==Qe||nt.vertexTangents!==Ye||nt.morphTargets!==je||nt.morphNormals!==Mt||nt.morphColors!==Wt||nt.toneMapping!==wt||pe.isWebGL2===!0&&nt.morphTargetsCount!==vt)&&(yt=!0):(yt=!0,nt.__version=K.version);let ei=nt.currentProgram;yt===!0&&(ei=Xs(K,$,q));let nc=!1,fs=!1,ao=!1;const It=ei.getUniforms(),ti=nt.uniforms;if(ee.useProgram(ei.program)&&(nc=!0,fs=!0,ao=!0),K.id!==U&&(U=K.id,fs=!0),nc||M!==A){It.setValue(z,"projectionMatrix",A.projectionMatrix),It.setValue(z,"viewMatrix",A.matrixWorldInverse);const Zt=It.map.cameraPosition;Zt!==void 0&&Zt.setValue(z,He.setFromMatrixPosition(A.matrixWorld)),pe.logarithmicDepthBuffer&&It.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&It.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,fs=!0,ao=!0)}if(q.isSkinnedMesh){It.setOptional(z,q,"bindMatrix"),It.setOptional(z,q,"bindMatrixInverse");const Zt=q.skeleton;Zt&&(pe.floatVertexTextures?(Zt.boneTexture===null&&Zt.computeBoneTexture(),It.setValue(z,"boneTexture",Zt.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(It.setOptional(z,q,"batchingTexture"),It.setValue(z,"batchingTexture",q._matricesTexture,T));const co=Y.morphAttributes;if((co.position!==void 0||co.normal!==void 0||co.color!==void 0&&pe.isWebGL2===!0)&&xe.update(q,Y,ei),(fs||nt.receiveShadow!==q.receiveShadow)&&(nt.receiveShadow=q.receiveShadow,It.setValue(z,"receiveShadow",q.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ti.envMap.value=Xe,ti.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),fs&&(It.setValue(z,"toneMappingExposure",v.toneMappingExposure),nt.needsLights&&ch(ti,ao),Ce&&K.fog===!0&&Se.refreshFogUniforms(ti,Ce),Se.refreshMaterialUniforms(ti,K,H,B,Ue),Pr.upload(z,ec(nt),ti,T)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Pr.upload(z,ec(nt),ti,T),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&It.setValue(z,"center",q.center),It.setValue(z,"modelViewMatrix",q.modelViewMatrix),It.setValue(z,"normalMatrix",q.normalMatrix),It.setValue(z,"modelMatrix",q.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Zt=K.uniformsGroups;for(let lo=0,uh=Zt.length;lo<uh;lo++)if(pe.isWebGL2){const ic=Zt[lo];he.update(ic,ei),he.bind(ic,ei)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ei}function ch(A,$){A.ambientLightColor.needsUpdate=$,A.lightProbe.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function lh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(A,$,Y){Me.get(A.texture).__webglTexture=$,Me.get(A.depthTexture).__webglTexture=Y;const K=Me.get(A);K.__hasExternalTextures=!0,K.__hasExternalTextures&&(K.__autoAllocateDepthBuffer=Y===void 0,K.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,$){const Y=Me.get(A);Y.__webglFramebuffer=$,Y.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(A,$=0,Y=0){S=A,C=$,w=Y;let K=!0,q=null,Ce=!1,Oe=!1;if(A){const Xe=Me.get(A);Xe.__useDefaultFramebuffer!==void 0?(ee.bindFramebuffer(z.FRAMEBUFFER,null),K=!1):Xe.__webglFramebuffer===void 0?T.setupRenderTarget(A):Xe.__hasExternalTextures&&T.rebindTextures(A,Me.get(A.texture).__webglTexture,Me.get(A.depthTexture).__webglTexture);const Qe=A.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Oe=!0);const Ye=Me.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ye[$])?q=Ye[$][Y]:q=Ye[$],Ce=!0):pe.isWebGL2&&A.samples>0&&T.useMultisampledRTT(A)===!1?q=Me.get(A).__webglMultisampledFramebuffer:Array.isArray(Ye)?q=Ye[Y]:q=Ye,E.copy(A.viewport),k.copy(A.scissor),W=A.scissorTest}else E.copy(re).multiplyScalar(H).floor(),k.copy(de).multiplyScalar(H).floor(),W=fe;if(ee.bindFramebuffer(z.FRAMEBUFFER,q)&&pe.drawBuffers&&K&&ee.drawBuffers(A,q),ee.viewport(E),ee.scissor(k),ee.setScissorTest(W),Ce){const Xe=Me.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+$,Xe.__webglTexture,Y)}else if(Oe){const Xe=Me.get(A.texture),Qe=$||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xe.__webglTexture,Y||0,Qe)}U=-1},this.readRenderTargetPixels=function(A,$,Y,K,q,Ce,Oe){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve){ee.bindFramebuffer(z.FRAMEBUFFER,Ve);try{const Xe=A.texture,Qe=Xe.format,Ye=Xe.type;if(Qe!==hn&&ye.convert(Qe)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const je=Ye===Ds&&(ne.has("EXT_color_buffer_half_float")||pe.isWebGL2&&ne.has("EXT_color_buffer_float"));if(Ye!==Yn&&ye.convert(Ye)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ye===$n&&(pe.isWebGL2||ne.has("OES_texture_float")||ne.has("WEBGL_color_buffer_float")))&&!je){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-K&&Y>=0&&Y<=A.height-q&&z.readPixels($,Y,K,q,ye.convert(Qe),ye.convert(Ye),Ce)}finally{const Xe=S!==null?Me.get(S).__webglFramebuffer:null;ee.bindFramebuffer(z.FRAMEBUFFER,Xe)}}},this.copyFramebufferToTexture=function(A,$,Y=0){const K=Math.pow(2,-Y),q=Math.floor($.image.width*K),Ce=Math.floor($.image.height*K);T.setTexture2D($,0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,A.x,A.y,q,Ce),ee.unbindTexture()},this.copyTextureToTexture=function(A,$,Y,K=0){const q=$.image.width,Ce=$.image.height,Oe=ye.convert(Y.format),Ve=ye.convert(Y.type);T.setTexture2D(Y,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment),$.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,K,A.x,A.y,q,Ce,Oe,Ve,$.image.data):$.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,K,A.x,A.y,$.mipmaps[0].width,$.mipmaps[0].height,Oe,$.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,K,A.x,A.y,Oe,Ve,$.image),K===0&&Y.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),ee.unbindTexture()},this.copyTextureToTexture3D=function(A,$,Y,K,q=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Ce=A.max.x-A.min.x+1,Oe=A.max.y-A.min.y+1,Ve=A.max.z-A.min.z+1,Xe=ye.convert(K.format),Qe=ye.convert(K.type);let Ye;if(K.isData3DTexture)T.setTexture3D(K,0),Ye=z.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)T.setTexture2DArray(K,0),Ye=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,K.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,K.unpackAlignment);const je=z.getParameter(z.UNPACK_ROW_LENGTH),Mt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Wt=z.getParameter(z.UNPACK_SKIP_PIXELS),wt=z.getParameter(z.UNPACK_SKIP_ROWS),vn=z.getParameter(z.UNPACK_SKIP_IMAGES),vt=Y.isCompressedTexture?Y.mipmaps[q]:Y.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,vt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,vt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,A.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,A.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,A.min.z),Y.isDataTexture||Y.isData3DTexture?z.texSubImage3D(Ye,q,$.x,$.y,$.z,Ce,Oe,Ve,Xe,Qe,vt.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(Ye,q,$.x,$.y,$.z,Ce,Oe,Ve,Xe,vt.data)):z.texSubImage3D(Ye,q,$.x,$.y,$.z,Ce,Oe,Ve,Xe,Qe,vt),z.pixelStorei(z.UNPACK_ROW_LENGTH,je),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Mt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Wt),z.pixelStorei(z.UNPACK_SKIP_ROWS,wt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,vn),q===0&&K.generateMipmaps&&z.generateMipmap(Ye),ee.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?T.setTextureCube(A,0):A.isData3DTexture?T.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?T.setTexture2DArray(A,0):T.setTexture2D(A,0),ee.unbindTexture()},this.resetState=function(){C=0,w=0,S=null,ee.reset(),L.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Ea?"display-p3":"srgb",t.unpackColorSpace=ut.workingColorSpace===eo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ct?mi:Vu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===mi?Ct:In}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class R2 extends ud{}R2.prototype.isWebGL1Renderer=!0;class La{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=i}clone(){return new La(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class L2 extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class fa extends Kt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Bi=new at,El=new at,mr=[],wl=new Si,P2=new at,vs=new Fe,xs=new us;class jt extends Fe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fa(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,P2)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bi),wl.copy(e.boundingBox).applyMatrix4(Bi),this.boundingBox.union(wl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bi),xs.copy(e.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const i=this.matrixWorld,s=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(i),e.ray.intersectsSphere(xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bi),El.multiplyMatrices(i,Bi),vs.matrixWorld=El,vs.raycast(e,mr);for(let o=0,a=mr.length;o<a;o++){const c=mr[o];c.instanceId=r,c.object=this,t.push(c)}mr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fa(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Pa extends ds{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Tl=new P,Al=new P,Cl=new at,Bo=new to,gr=new us;class D2 extends ht{constructor(e=new Dt,t=new Pa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Tl.fromBufferAttribute(t,s-1),Al.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Tl.distanceTo(Al);e.setAttribute("lineDistance",new lt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gr.copy(i.boundingSphere),gr.applyMatrix4(s),gr.radius+=r,e.ray.intersectsSphere(gr)===!1)return;Cl.copy(s).invert(),Bo.copy(e.ray).applyMatrix4(Cl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new P,u=new P,d=new P,f=new P,p=this.isLineSegments?2:1,_=i.index,m=i.attributes.position;if(_!==null){const h=Math.max(0,o.start),y=Math.min(_.count,o.start+o.count);for(let v=h,x=y-1;v<x;v+=p){const C=_.getX(v),w=_.getX(v+1);if(l.fromBufferAttribute(m,C),u.fromBufferAttribute(m,w),Bo.distanceSqToSegment(l,u,f,d)>c)continue;f.applyMatrix4(this.matrixWorld);const U=e.ray.origin.distanceTo(f);U<e.near||U>e.far||t.push({distance:U,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{const h=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let v=h,x=y-1;v<x;v+=p){if(l.fromBufferAttribute(m,v),u.fromBufferAttribute(m,v+1),Bo.distanceSqToSegment(l,u,f,d)>c)continue;f.applyMatrix4(this.matrixWorld);const w=e.ray.origin.distanceTo(f);w<e.near||w>e.far||t.push({distance:w,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}const Rl=new P,Ll=new P;class dd extends D2{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Rl.fromBufferAttribute(t,s),Ll.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Rl.distanceTo(Ll);e.setAttribute("lineDistance",new lt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hd extends Vt{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _n{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const r=i.length;let o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const u=i[s],f=i[s+1]-u,p=(o-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new me:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new P,s=[],r=[],o=[],a=new P,c=new at;for(let p=0;p<=e;p++){const _=p/e;s[p]=this.getTangentAt(_,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(Rt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Rt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Da extends _n{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t){const i=t||new me,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*u-p*d+this.aX,l=f*d+p*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class I2 extends Da{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ia(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+d)+(c-a)/d;f*=u,p*=u,s(o,a,f,p)},calc:function(r){const o=r*r,a=o*r;return n+e*r+t*o+i*a}}}const _r=new P,Ho=new Ia,Go=new Ia,Vo=new Ia;class io extends _n{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){const i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(_r.subVectors(s[0],s[1]).add(s[0]),l=_r);const d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(_r.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=_r),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(l.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),Ho.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,_,g,m),Go.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,_,g,m),Vo.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,_,g,m)}else this.curveType==="catmullrom"&&(Ho.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Go.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),Vo.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return i.set(Ho.calc(c),Go.calc(c),Vo.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Pl(n,e,t,i,s){const r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function U2(n,e){const t=1-n;return t*t*e}function z2(n,e){return 2*(1-n)*n*e}function N2(n,e){return n*n*e}function ws(n,e,t,i){return U2(n,e)+z2(n,t)+N2(n,i)}function O2(n,e){const t=1-n;return t*t*t*e}function F2(n,e){const t=1-n;return 3*t*t*n*e}function k2(n,e){return 3*(1-n)*n*n*e}function B2(n,e){return n*n*n*e}function Ts(n,e,t,i,s){return O2(n,e)+F2(n,t)+k2(n,i)+B2(n,s)}class fd extends _n{constructor(e=new me,t=new me,i=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new me){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ts(e,s.x,r.x,o.x,a.x),Ts(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class H2 extends _n{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ts(e,s.x,r.x,o.x,a.x),Ts(e,s.y,r.y,o.y,a.y),Ts(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class pd extends _n{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class G2 extends _n{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class md extends _n{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ws(e,s.x,r.x,o.x),ws(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gd extends _n{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ws(e,s.x,r.x,o.x),ws(e,s.y,r.y,o.y),ws(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _d extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Pl(a,c.x,l.x,u.x,d.x),Pl(a,c.y,l.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new me().fromArray(s))}return this}}var Vr=Object.freeze({__proto__:null,ArcCurve:I2,CatmullRomCurve3:io,CubicBezierCurve:fd,CubicBezierCurve3:H2,EllipseCurve:Da,LineCurve:pd,LineCurve3:G2,QuadraticBezierCurve:md,QuadraticBezierCurve3:gd,SplineCurve:_d});class V2 extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vr[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Vr[s.type]().fromJSON(s))}return this}}class Dl extends V2{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new pd(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new md(this.currentPoint.clone(),new me(e,t),new me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){const a=new fd(this.currentPoint.clone(),new me(e,t),new me(i,s),new me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new _d(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){const l=new Da(e,t,i,s,r,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Pt extends Dt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],f=[],p=[];let _=0;const g=[],m=i/2;let h=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(p,2));function y(){const x=new P,C=new P;let w=0;const S=(t-e)/i;for(let U=0;U<=r;U++){const M=[],E=U/r,k=E*(t-e)+e;for(let W=0;W<=s;W++){const J=W/s,D=J*c+a,O=Math.sin(D),B=Math.cos(D);C.x=k*O,C.y=-E*i+m,C.z=k*B,d.push(C.x,C.y,C.z),x.set(O,S,B).normalize(),f.push(x.x,x.y,x.z),p.push(J,1-E),M.push(_++)}g.push(M)}for(let U=0;U<s;U++)for(let M=0;M<r;M++){const E=g[M][U],k=g[M+1][U],W=g[M+1][U+1],J=g[M][U+1];u.push(E,k,J),u.push(k,W,J),w+=6}l.addGroup(h,w,0),h+=w}function v(x){const C=_,w=new me,S=new P;let U=0;const M=x===!0?e:t,E=x===!0?1:-1;for(let W=1;W<=s;W++)d.push(0,m*E,0),f.push(0,E,0),p.push(.5,.5),_++;const k=_;for(let W=0;W<=s;W++){const D=W/s*c+a,O=Math.cos(D),B=Math.sin(D);S.x=M*B,S.y=m*E,S.z=M*O,d.push(S.x,S.y,S.z),f.push(0,E,0),w.x=O*.5+.5,w.y=B*.5*E+.5,p.push(w.x,w.y),_++}for(let W=0;W<s;W++){const J=C+W,D=k+W;x===!0?u.push(D,D+1,J):u.push(D+1,D,J),U+=3}l.addGroup(h,U,x===!0?1:2),h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Us extends Pt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Us(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ua extends Dt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const v=new P,x=new P,C=new P;for(let w=0;w<t.length;w+=3)p(t[w+0],v),p(t[w+1],x),p(t[w+2],C),c(v,x,C,y)}function c(y,v,x,C){const w=C+1,S=[];for(let U=0;U<=w;U++){S[U]=[];const M=y.clone().lerp(x,U/w),E=v.clone().lerp(x,U/w),k=w-U;for(let W=0;W<=k;W++)W===0&&U===w?S[U][W]=M:S[U][W]=M.clone().lerp(E,W/k)}for(let U=0;U<w;U++)for(let M=0;M<2*(w-U)-1;M++){const E=Math.floor(M/2);M%2===0?(f(S[U][E+1]),f(S[U+1][E]),f(S[U][E])):(f(S[U][E+1]),f(S[U+1][E+1]),f(S[U+1][E]))}}function l(y){const v=new P;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(y),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function u(){const y=new P;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];const x=m(y)/2/Math.PI+.5,C=h(y)/Math.PI+.5;o.push(x,1-C)}_(),d()}function d(){for(let y=0;y<o.length;y+=6){const v=o[y+0],x=o[y+2],C=o[y+4],w=Math.max(v,x,C),S=Math.min(v,x,C);w>.9&&S<.1&&(v<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,v){const x=y*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function _(){const y=new P,v=new P,x=new P,C=new P,w=new me,S=new me,U=new me;for(let M=0,E=0;M<r.length;M+=9,E+=6){y.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),w.set(o[E+0],o[E+1]),S.set(o[E+2],o[E+3]),U.set(o[E+4],o[E+5]),C.copy(y).add(v).add(x).divideScalar(3);const k=m(C);g(w,E+0,y,k),g(S,E+2,v,k),g(U,E+4,x,k)}}function g(y,v,x,C){C<0&&y.x===1&&(o[v]=y.x-1),x.x===0&&x.z===0&&(o[v]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function h(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ua(e.vertices,e.indices,e.radius,e.details)}}const vr=new P,xr=new P,Wo=new P,yr=new tn;class W2 extends Dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(es*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],d=new Array(3),f={},p=[];for(let _=0;_<c;_+=3){o?(l[0]=o.getX(_),l[1]=o.getX(_+1),l[2]=o.getX(_+2)):(l[0]=_,l[1]=_+1,l[2]=_+2);const{a:g,b:m,c:h}=yr;if(g.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),h.fromBufferAttribute(a,l[2]),yr.getNormal(Wo),d[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(h.x*s)},${Math.round(h.y*s)},${Math.round(h.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){const v=(y+1)%3,x=d[y],C=d[v],w=yr[u[y]],S=yr[u[v]],U=`${x}_${C}`,M=`${C}_${x}`;M in f&&f[M]?(Wo.dot(f[M].normal)<=r&&(p.push(w.x,w.y,w.z),p.push(S.x,S.y,S.z)),f[M]=null):U in f||(f[U]={index0:l[y],index1:l[v],normal:Wo.clone()})}}for(const _ in f)if(f[_]){const{index0:g,index1:m}=f[_];vr.fromBufferAttribute(a,g),xr.fromBufferAttribute(a,m),p.push(vr.x,vr.y,vr.z),p.push(xr.x,xr.y,xr.z)}this.setAttribute("position",new lt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class za extends Dl{constructor(e){super(e),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new Dl().fromJSON(s))}return this}}const $2={triangulate:function(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=vd(n,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,d,f,p;if(i&&(r=K2(n,e,r,t)),n.length>80*t){a=l=n[0],c=u=n[1];for(let _=t;_<s;_+=t)d=n[_],f=n[_+1],d<a&&(a=d),f<c&&(c=f),d>l&&(l=d),f>u&&(u=f);p=Math.max(l-a,u-c),p=p!==0?32767/p:0}return zs(r,o,t,a,c,p,0),o}};function vd(n,e,t,i,s){let r,o;if(s===ag(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Il(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Il(r,n[r],n[r+1],o);return o&&so(o,o.next)&&(Os(o),o=o.next),o}function xi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(so(t,t.next)||xt(t.prev,t,t.next)===0)){if(Os(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function zs(n,e,t,i,s,r,o){if(!n)return;!o&&r&&tg(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?q2(n,i,s,r):X2(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Os(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Y2(xi(n),e,t),zs(n,e,t,i,s,r,2)):o===2&&j2(n,e,t,i,s,r):zs(xi(n),e,t,i,s,r,1);break}}}function X2(n){const e=n.prev,t=n,i=n.next;if(xt(e,t,i)>=0)return!1;const s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l;let _=i.next;for(;_!==e;){if(_.x>=u&&_.x<=f&&_.y>=d&&_.y<=p&&Zi(s,a,r,c,o,l,_.x,_.y)&&xt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function q2(n,e,t,i){const s=n.prev,r=n,o=n.next;if(xt(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,f=o.y,p=a<c?a<l?a:l:c<l?c:l,_=u<d?u<f?u:f:d<f?d:f,g=a>c?a>l?a:l:c>l?c:l,m=u>d?u>f?u:f:d>f?d:f,h=pa(p,_,e,t,i),y=pa(g,m,e,t,i);let v=n.prevZ,x=n.nextZ;for(;v&&v.z>=h&&x&&x.z<=y;){if(v.x>=p&&v.x<=g&&v.y>=_&&v.y<=m&&v!==s&&v!==o&&Zi(a,u,c,d,l,f,v.x,v.y)&&xt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=p&&x.x<=g&&x.y>=_&&x.y<=m&&x!==s&&x!==o&&Zi(a,u,c,d,l,f,x.x,x.y)&&xt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=h;){if(v.x>=p&&v.x<=g&&v.y>=_&&v.y<=m&&v!==s&&v!==o&&Zi(a,u,c,d,l,f,v.x,v.y)&&xt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=g&&x.y>=_&&x.y<=m&&x!==s&&x!==o&&Zi(a,u,c,d,l,f,x.x,x.y)&&xt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Y2(n,e,t){let i=n;do{const s=i.prev,r=i.next.next;!so(s,r)&&xd(s,i,i.next,r)&&Ns(s,r)&&Ns(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Os(i),Os(i.next),i=n=r),i=i.next}while(i!==n);return xi(i)}function j2(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&sg(o,a)){let c=yd(o,a);o=xi(o,o.next),c=xi(c,c.next),zs(o,e,t,i,s,r,0),zs(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function K2(n,e,t,i){const s=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=vd(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(ig(l));for(s.sort(Z2),r=0;r<s.length;r++)t=J2(s[r],t);return t}function Z2(n,e){return n.x-e.x}function J2(n,e){const t=Q2(n,e);if(!t)return e;const i=yd(t,n);return xi(i,i.next),xi(t,t.next)}function Q2(n,e){let t=e,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,c=s.x,l=s.y;let u=1/0,d;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Zi(o<l?r:i,o,c,l,o<l?i:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),Ns(t,n)&&(d<u||d===u&&(t.x>s.x||t.x===s.x&&eg(s,t)))&&(s=t,u=d)),t=t.next;while(t!==a);return s}function eg(n,e){return xt(n.prev,n,e.prev)<0&&xt(e.next,n,n.next)<0}function tg(n,e,t,i){let s=n;do s.z===0&&(s.z=pa(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ng(s)}function ng(n){let e,t,i,s,r,o,a,c,l=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<l&&(a++,i=i.nextZ,!!i);e++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(o>1);return n}function pa(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ig(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Zi(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function sg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!rg(n,e)&&(Ns(n,e)&&Ns(e,n)&&og(n,e)&&(xt(n.prev,n,e.prev)||xt(n,e.prev,e))||so(n,e)&&xt(n.prev,n,n.next)>0&&xt(e.prev,e,e.next)>0)}function xt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function so(n,e){return n.x===e.x&&n.y===e.y}function xd(n,e,t,i){const s=Sr(xt(n,e,t)),r=Sr(xt(n,e,i)),o=Sr(xt(t,i,n)),a=Sr(xt(t,i,e));return!!(s!==r&&o!==a||s===0&&Mr(n,t,e)||r===0&&Mr(n,i,e)||o===0&&Mr(t,n,i)||a===0&&Mr(t,e,i))}function Mr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Sr(n){return n>0?1:n<0?-1:0}function rg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&xd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ns(n,e){return xt(n.prev,n,n.next)<0?xt(n,e,n.next)>=0&&xt(n,n.prev,e)>=0:xt(n,e,n.prev)<0||xt(n,n.next,e)<0}function og(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function yd(n,e){const t=new ma(n.i,n.x,n.y),i=new ma(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Il(n,e,t,i){const s=new ma(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Os(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ma(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ag(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class As{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return As.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Ul(e),zl(i,e);let o=e.length;t.forEach(Ul);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,zl(i,t[c]);const a=$2.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Ul(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function zl(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Fs extends Dt{constructor(e=new za([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:cg;let v,x=!1,C,w,S,U;h&&(v=h.getSpacedPoints(u),x=!0,f=!1,C=h.computeFrenetFrames(u,!1),w=new P,S=new P,U=new P),f||(m=0,p=0,_=0,g=0);const M=a.extractPoints(l);let E=M.shape;const k=M.holes;if(!As.isClockWise(E)){E=E.reverse();for(let z=0,ge=k.length;z<ge;z++){const ne=k[z];As.isClockWise(ne)&&(k[z]=ne.reverse())}}const J=As.triangulateShape(E,k),D=E;for(let z=0,ge=k.length;z<ge;z++){const ne=k[z];E=E.concat(ne)}function O(z,ge,ne){return ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(ge,ne)}const B=E.length,H=J.length;function Z(z,ge,ne){let pe,ee,ze;const Me=z.x-ge.x,T=z.y-ge.y,b=ne.x-z.x,V=ne.y-z.y,ce=Me*Me+T*T,le=Me*V-T*b;if(Math.abs(le)>Number.EPSILON){const ae=Math.sqrt(ce),Pe=Math.sqrt(b*b+V*V),Se=ge.x-T/ae,Ee=ge.y+Me/ae,I=ne.x-V/Pe,X=ne.y+b/Pe,G=((I-Se)*V-(X-Ee)*b)/(Me*V-T*b);pe=Se+Me*G-z.x,ee=Ee+T*G-z.y;const ie=pe*pe+ee*ee;if(ie<=2)return new me(pe,ee);ze=Math.sqrt(ie/2)}else{let ae=!1;Me>Number.EPSILON?b>Number.EPSILON&&(ae=!0):Me<-Number.EPSILON?b<-Number.EPSILON&&(ae=!0):Math.sign(T)===Math.sign(V)&&(ae=!0),ae?(pe=-T,ee=Me,ze=Math.sqrt(ce)):(pe=Me,ee=T,ze=Math.sqrt(ce/2))}return new me(pe/ze,ee/ze)}const Q=[];for(let z=0,ge=D.length,ne=ge-1,pe=z+1;z<ge;z++,ne++,pe++)ne===ge&&(ne=0),pe===ge&&(pe=0),Q[z]=Z(D[z],D[ne],D[pe]);const re=[];let de,fe=Q.concat();for(let z=0,ge=k.length;z<ge;z++){const ne=k[z];de=[];for(let pe=0,ee=ne.length,ze=ee-1,Me=pe+1;pe<ee;pe++,ze++,Me++)ze===ee&&(ze=0),Me===ee&&(Me=0),de[pe]=Z(ne[pe],ne[ze],ne[Me]);re.push(de),fe=fe.concat(de)}for(let z=0;z<m;z++){const ge=z/m,ne=p*Math.cos(ge*Math.PI/2),pe=_*Math.sin(ge*Math.PI/2)+g;for(let ee=0,ze=D.length;ee<ze;ee++){const Me=O(D[ee],Q[ee],pe);Te(Me.x,Me.y,-ne)}for(let ee=0,ze=k.length;ee<ze;ee++){const Me=k[ee];de=re[ee];for(let T=0,b=Me.length;T<b;T++){const V=O(Me[T],de[T],pe);Te(V.x,V.y,-ne)}}}const j=_+g;for(let z=0;z<B;z++){const ge=f?O(E[z],fe[z],j):E[z];x?(S.copy(C.normals[0]).multiplyScalar(ge.x),w.copy(C.binormals[0]).multiplyScalar(ge.y),U.copy(v[0]).add(S).add(w),Te(U.x,U.y,U.z)):Te(ge.x,ge.y,0)}for(let z=1;z<=u;z++)for(let ge=0;ge<B;ge++){const ne=f?O(E[ge],fe[ge],j):E[ge];x?(S.copy(C.normals[z]).multiplyScalar(ne.x),w.copy(C.binormals[z]).multiplyScalar(ne.y),U.copy(v[z]).add(S).add(w),Te(U.x,U.y,U.z)):Te(ne.x,ne.y,d/u*z)}for(let z=m-1;z>=0;z--){const ge=z/m,ne=p*Math.cos(ge*Math.PI/2),pe=_*Math.sin(ge*Math.PI/2)+g;for(let ee=0,ze=D.length;ee<ze;ee++){const Me=O(D[ee],Q[ee],pe);Te(Me.x,Me.y,d+ne)}for(let ee=0,ze=k.length;ee<ze;ee++){const Me=k[ee];de=re[ee];for(let T=0,b=Me.length;T<b;T++){const V=O(Me[T],de[T],pe);x?Te(V.x,V.y+v[u-1].y,v[u-1].x+ne):Te(V.x,V.y,d+ne)}}}oe(),be();function oe(){const z=s.length/3;if(f){let ge=0,ne=B*ge;for(let pe=0;pe<H;pe++){const ee=J[pe];ke(ee[2]+ne,ee[1]+ne,ee[0]+ne)}ge=u+m*2,ne=B*ge;for(let pe=0;pe<H;pe++){const ee=J[pe];ke(ee[0]+ne,ee[1]+ne,ee[2]+ne)}}else{for(let ge=0;ge<H;ge++){const ne=J[ge];ke(ne[2],ne[1],ne[0])}for(let ge=0;ge<H;ge++){const ne=J[ge];ke(ne[0]+B*u,ne[1]+B*u,ne[2]+B*u)}}i.addGroup(z,s.length/3-z,0)}function be(){const z=s.length/3;let ge=0;Ue(D,ge),ge+=D.length;for(let ne=0,pe=k.length;ne<pe;ne++){const ee=k[ne];Ue(ee,ge),ge+=ee.length}i.addGroup(z,s.length/3-z,1)}function Ue(z,ge){let ne=z.length;for(;--ne>=0;){const pe=ne;let ee=ne-1;ee<0&&(ee=z.length-1);for(let ze=0,Me=u+m*2;ze<Me;ze++){const T=B*ze,b=B*(ze+1),V=ge+pe+T,ce=ge+ee+T,le=ge+ee+b,ae=ge+pe+b;He(V,ce,le,ae)}}}function Te(z,ge,ne){c.push(z),c.push(ge),c.push(ne)}function ke(z,ge,ne){Ie(z),Ie(ge),Ie(ne);const pe=s.length/3,ee=y.generateTopUV(i,s,pe-3,pe-2,pe-1);Ge(ee[0]),Ge(ee[1]),Ge(ee[2])}function He(z,ge,ne,pe){Ie(z),Ie(ge),Ie(pe),Ie(ge),Ie(ne),Ie(pe);const ee=s.length/3,ze=y.generateSideWallUV(i,s,ee-6,ee-3,ee-2,ee-1);Ge(ze[0]),Ge(ze[1]),Ge(ze[3]),Ge(ze[1]),Ge(ze[2]),Ge(ze[3])}function Ie(z){s.push(c[z*3+0]),s.push(c[z*3+1]),s.push(c[z*3+2])}function Ge(z){r.push(z.x),r.push(z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return lg(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];i.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Vr[s.type]().fromJSON(s)),new Fs(i,e.options)}}const cg={generateTopUV:function(n,e,t,i,s){const r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new me(r,o),new me(a,c),new me(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],d=e[i*3+2],f=e[s*3],p=e[s*3+1],_=e[s*3+2],g=e[r*3],m=e[r*3+1],h=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new me(o,1-c),new me(l,1-d),new me(f,1-_),new me(g,1-h)]:[new me(a,1-c),new me(u,1-d),new me(p,1-_),new me(m,1-h)]}};function lg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Na extends Ua{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Na(e.radius,e.detail)}}class Oa extends Dt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let d=e;const f=(t-e)/s,p=new P,_=new me;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){const h=r+m/i*o;p.x=d*Math.cos(h),p.y=d*Math.sin(h),c.push(p.x,p.y,p.z),l.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,u.push(_.x,_.y)}d+=f}for(let g=0;g<s;g++){const m=g*(i+1);for(let h=0;h<i;h++){const y=h+m,v=y,x=y+i+1,C=y+i+2,w=y+1;a.push(v,x,w),a.push(x,C,w)}}this.setIndex(a),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Fa extends Dt{constructor(e=new gd(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,c=new P,l=new me;let u=new P;const d=[],f=[],p=[],_=[];g(),this.setIndex(_),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(p,2));function g(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),y(),h()}function m(v){u=e.getPointAt(v/t,u);const x=o.normals[v],C=o.binormals[v];for(let w=0;w<=s;w++){const S=w/s*Math.PI*2,U=Math.sin(S),M=-Math.cos(S);c.x=M*x.x+U*C.x,c.y=M*x.y+U*C.y,c.z=M*x.z+U*C.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,d.push(a.x,a.y,a.z)}}function h(){for(let v=1;v<=t;v++)for(let x=1;x<=s;x++){const C=(s+1)*(v-1)+(x-1),w=(s+1)*v+(x-1),S=(s+1)*v+x,U=(s+1)*(v-1)+x;_.push(C,w,U),_.push(w,S,U)}}function y(){for(let v=0;v<=t;v++)for(let x=0;x<=s;x++)l.x=v/t,l.y=x/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Fa(new Vr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Be extends ds{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wu,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ka extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class ug extends ka{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const $o=new at,Nl=new P,Ol=new P;class dg{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Aa,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Nl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nl),Ol.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ol),t.updateMatrixWorld(),$o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($o),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($o)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class hg extends dg{constructor(){super(new Ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fg extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new hg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class pg extends ka{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class mg{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Fl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Fl();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Fl(){return(typeof performance>"u"?Date:performance).now()}class gg{constructor(e,t,i=0,s=1/0){this.ray=new to(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return ga(e,this,i,t),i.sort(kl),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)ga(e[s],this,i,t);return i.sort(kl),i}}function kl(n,e){return n.distance-e.distance}function ga(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){const s=n.children;for(let r=0,o=s.length;r<o;r++)ga(s[r],e,t,!0)}}class Bl{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Rt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class _g extends dd{constructor(e=10,t=10,i=4473924,s=8947848){i=new Je(i),s=new Je(s);const r=t/2,o=e/t,a=e/2,c=[],l=[];for(let f=0,p=0,_=-a;f<=t;f++,_+=o){c.push(-a,0,_,a,0,_),c.push(_,0,-a,_,0,a);const g=f===r?i:s;g.toArray(l,p),p+=3,g.toArray(l,p),p+=3,g.toArray(l,p),p+=3,g.toArray(l,p),p+=3}const u=new Dt;u.setAttribute("position",new lt(c,3)),u.setAttribute("color",new lt(l,3));const d=new Pa({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sa);const N={scene:null,camera:null,controls:null,renderer:null,labelRenderer:null,layers:{},gateMeshes:[],aircraftMeshes:[],sim:null,selection:null,walkthrough:!1,clock:0};class vg extends ht{constructor(e=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new me(.5,.5),this.addEventListener("removed",function(){this.traverse(function(t){t.element instanceof Element&&t.element.parentNode!==null&&t.element.parentNode.removeChild(t.element)})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this}}const Hi=new P,Hl=new at,Gl=new at,Vl=new P,Wl=new P;class xg{constructor(e={}){const t=this;let i,s,r,o;const a={objects:new WeakMap},c=e.element!==void 0?e.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c,this.getSize=function(){return{width:i,height:s}},this.render=function(p,_){p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),Hl.copy(_.matrixWorldInverse),Gl.multiplyMatrices(_.projectionMatrix,Hl),l(p,p,_),f(p)},this.setSize=function(p,_){i=p,s=_,r=i/2,o=s/2,c.style.width=p+"px",c.style.height=_+"px"};function l(p,_,g){if(p.isCSS2DObject){Hi.setFromMatrixPosition(p.matrixWorld),Hi.applyMatrix4(Gl);const m=p.visible===!0&&Hi.z>=-1&&Hi.z<=1&&p.layers.test(g.layers)===!0;if(p.element.style.display=m===!0?"":"none",m===!0){p.onBeforeRender(t,_,g);const y=p.element;y.style.transform="translate("+-100*p.center.x+"%,"+-100*p.center.y+"%)translate("+(Hi.x*r+r)+"px,"+(-Hi.y*o+o)+"px)",y.parentNode!==c&&c.appendChild(y),p.onAfterRender(t,_,g)}const h={distanceToCameraSquared:u(g,p)};a.objects.set(p,h)}for(let m=0,h=p.children.length;m<h;m++)l(p.children[m],_,g)}function u(p,_){return Vl.setFromMatrixPosition(p.matrixWorld),Wl.setFromMatrixPosition(_.matrixWorld),Vl.distanceToSquared(Wl)}function d(p){const _=[];return p.traverse(function(g){g.isCSS2DObject&&_.push(g)}),_}function f(p){const _=d(p).sort(function(m,h){if(m.renderOrder!==h.renderOrder)return h.renderOrder-m.renderOrder;const y=a.objects.get(m).distanceToCameraSquared,v=a.objects.get(h).distanceToCameraSquared;return y-v}),g=_.length;for(let m=0,h=_.length;m<h;m++)_[m].element.style.zIndex=g-m}}}function yg(){const n=document.getElementById("viewport")||document.body;N.viewEl=n,N.viewSize=()=>({w:Math.max(1,n.clientWidth),h:Math.max(1,n.clientHeight)});const{w:e,h:t}=N.viewSize(),i=new ud({antialias:!0,powerPreference:"high-performance"});i.setPixelRatio(Math.min(2,window.devicePixelRatio)),i.setSize(e,t),i.shadowMap.enabled=!0,i.shadowMap.type=Iu,i.outputColorSpace=Ct,document.getElementById("app").appendChild(i.domElement);const s=new xg;return s.setSize(e,t),document.getElementById("labels").appendChild(s.domElement),N.renderer=i,N.labelRenderer=s,new ResizeObserver($l).observe(n),window.addEventListener("resize",$l),{renderer:i,labelRenderer:s}}function $l(){if(!N.renderer)return;const{w:n,h:e}=N.viewSize();N.renderer.setSize(n,e),N.labelRenderer.setSize(n,e);const t=N.camera;if(t&&t.isOrthographicCamera){const i=t.userData.halfH,s=n/e;t.left=-i*s,t.right=i*s,t.top=i,t.bottom=-i,t.updateProjectionMatrix()}else t&&t.isPerspectiveCamera&&(t.aspect=n/e,t.updateProjectionMatrix())}const Xl={type:"change"},Xo={type:"start"},ql={type:"end"},br=new to,Yl=new Gn,Mg=Math.cos(70*Xu.DEG2RAD);class Sg extends Jn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cn.ROTATE,MIDDLE:Cn.DOLLY,RIGHT:Cn.PAN},this.touches={ONE:bi.ROTATE,TWO:bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(L){L.addEventListener("keydown",I),this._domElementKeyEvents=L},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",I),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(Xl),i.update(),r=s.NONE},this.update=function(){const L=new P,he=new Un().setFromUnitVectors(e.up,new P(0,1,0)),Ne=he.clone().invert(),Ae=new P,ue=new Un,R=new P,F=2*Math.PI;return function(we=null){const Re=i.object.position;L.copy(Re).sub(i.target),L.applyQuaternion(he),a.setFromVector3(L),i.autoRotate&&r===s.NONE&&W(E(we)),i.enableDamping?(a.theta+=c.theta*i.dampingFactor,a.phi+=c.phi*i.dampingFactor):(a.theta+=c.theta,a.phi+=c.phi);let qe=i.minAzimuthAngle,Ke=i.maxAzimuthAngle;isFinite(qe)&&isFinite(Ke)&&(qe<-Math.PI?qe+=F:qe>Math.PI&&(qe-=F),Ke<-Math.PI?Ke+=F:Ke>Math.PI&&(Ke-=F),qe<=Ke?a.theta=Math.max(qe,Math.min(Ke,a.theta)):a.theta=a.theta>(qe+Ke)/2?Math.max(qe,a.theta):Math.min(Ke,a.theta)),a.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,a.phi)),a.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(u,i.dampingFactor):i.target.add(u),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&w||i.object.isOrthographicCamera?a.radius=re(a.radius):a.radius=re(a.radius*l),L.setFromSpherical(a),L.applyQuaternion(Ne),Re.copy(i.target).add(L),i.object.lookAt(i.target),i.enableDamping===!0?(c.theta*=1-i.dampingFactor,c.phi*=1-i.dampingFactor,u.multiplyScalar(1-i.dampingFactor)):(c.set(0,0,0),u.set(0,0,0));let ft=!1;if(i.zoomToCursor&&w){let pt=null;if(i.object.isPerspectiveCamera){const st=L.length();pt=re(st*l);const _t=st-pt;i.object.position.addScaledVector(x,_t),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){const st=new P(C.x,C.y,0);st.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),ft=!0;const _t=new P(C.x,C.y,0);_t.unproject(i.object),i.object.position.sub(_t).add(st),i.object.updateMatrixWorld(),pt=L.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;pt!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(pt).add(i.object.position):(br.origin.copy(i.object.position),br.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(br.direction))<Mg?e.lookAt(i.target):(Yl.setFromNormalAndCoplanarPoint(i.object.up,i.target),br.intersectPlane(Yl,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),ft=!0);return l=1,w=!1,ft||Ae.distanceToSquared(i.object.position)>o||8*(1-ue.dot(i.object.quaternion))>o||R.distanceToSquared(i.target)>0?(i.dispatchEvent(Xl),Ae.copy(i.object.position),ue.copy(i.object.quaternion),R.copy(i.target),!0):!1}}(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",ie),i.domElement.removeEventListener("pointerdown",T),i.domElement.removeEventListener("pointercancel",V),i.domElement.removeEventListener("wheel",ae),i.domElement.removeEventListener("pointermove",b),i.domElement.removeEventListener("pointerup",V),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",I),i._domElementKeyEvents=null)};const i=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=s.NONE;const o=1e-6,a=new Bl,c=new Bl;let l=1;const u=new P,d=new me,f=new me,p=new me,_=new me,g=new me,m=new me,h=new me,y=new me,v=new me,x=new P,C=new me;let w=!1;const S=[],U={};let M=!1;function E(L){return L!==null?2*Math.PI/60*i.autoRotateSpeed*L:2*Math.PI/60/60*i.autoRotateSpeed}function k(L){const he=Math.abs(L*.01);return Math.pow(.95,i.zoomSpeed*he)}function W(L){c.theta-=L}function J(L){c.phi-=L}const D=function(){const L=new P;return function(Ne,Ae){L.setFromMatrixColumn(Ae,0),L.multiplyScalar(-Ne),u.add(L)}}(),O=function(){const L=new P;return function(Ne,Ae){i.screenSpacePanning===!0?L.setFromMatrixColumn(Ae,1):(L.setFromMatrixColumn(Ae,0),L.crossVectors(i.object.up,L)),L.multiplyScalar(Ne),u.add(L)}}(),B=function(){const L=new P;return function(Ne,Ae){const ue=i.domElement;if(i.object.isPerspectiveCamera){const R=i.object.position;L.copy(R).sub(i.target);let F=L.length();F*=Math.tan(i.object.fov/2*Math.PI/180),D(2*Ne*F/ue.clientHeight,i.object.matrix),O(2*Ae*F/ue.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(D(Ne*(i.object.right-i.object.left)/i.object.zoom/ue.clientWidth,i.object.matrix),O(Ae*(i.object.top-i.object.bottom)/i.object.zoom/ue.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}}();function H(L){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l/=L:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function Z(L){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l*=L:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function Q(L,he){if(!i.zoomToCursor)return;w=!0;const Ne=i.domElement.getBoundingClientRect(),Ae=L-Ne.left,ue=he-Ne.top,R=Ne.width,F=Ne.height;C.x=Ae/R*2-1,C.y=-(ue/F)*2+1,x.set(C.x,C.y,1).unproject(i.object).sub(i.object.position).normalize()}function re(L){return Math.max(i.minDistance,Math.min(i.maxDistance,L))}function de(L){d.set(L.clientX,L.clientY)}function fe(L){Q(L.clientX,L.clientX),h.set(L.clientX,L.clientY)}function j(L){_.set(L.clientX,L.clientY)}function oe(L){f.set(L.clientX,L.clientY),p.subVectors(f,d).multiplyScalar(i.rotateSpeed);const he=i.domElement;W(2*Math.PI*p.x/he.clientHeight),J(2*Math.PI*p.y/he.clientHeight),d.copy(f),i.update()}function be(L){y.set(L.clientX,L.clientY),v.subVectors(y,h),v.y>0?H(k(v.y)):v.y<0&&Z(k(v.y)),h.copy(y),i.update()}function Ue(L){g.set(L.clientX,L.clientY),m.subVectors(g,_).multiplyScalar(i.panSpeed),B(m.x,m.y),_.copy(g),i.update()}function Te(L){Q(L.clientX,L.clientY),L.deltaY<0?Z(k(L.deltaY)):L.deltaY>0&&H(k(L.deltaY)),i.update()}function ke(L){let he=!1;switch(L.code){case i.keys.UP:L.ctrlKey||L.metaKey||L.shiftKey?J(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):B(0,i.keyPanSpeed),he=!0;break;case i.keys.BOTTOM:L.ctrlKey||L.metaKey||L.shiftKey?J(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):B(0,-i.keyPanSpeed),he=!0;break;case i.keys.LEFT:L.ctrlKey||L.metaKey||L.shiftKey?W(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):B(i.keyPanSpeed,0),he=!0;break;case i.keys.RIGHT:L.ctrlKey||L.metaKey||L.shiftKey?W(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):B(-i.keyPanSpeed,0),he=!0;break}he&&(L.preventDefault(),i.update())}function He(L){if(S.length===1)d.set(L.pageX,L.pageY);else{const he=ye(L),Ne=.5*(L.pageX+he.x),Ae=.5*(L.pageY+he.y);d.set(Ne,Ae)}}function Ie(L){if(S.length===1)_.set(L.pageX,L.pageY);else{const he=ye(L),Ne=.5*(L.pageX+he.x),Ae=.5*(L.pageY+he.y);_.set(Ne,Ae)}}function Ge(L){const he=ye(L),Ne=L.pageX-he.x,Ae=L.pageY-he.y,ue=Math.sqrt(Ne*Ne+Ae*Ae);h.set(0,ue)}function z(L){i.enableZoom&&Ge(L),i.enablePan&&Ie(L)}function ge(L){i.enableZoom&&Ge(L),i.enableRotate&&He(L)}function ne(L){if(S.length==1)f.set(L.pageX,L.pageY);else{const Ne=ye(L),Ae=.5*(L.pageX+Ne.x),ue=.5*(L.pageY+Ne.y);f.set(Ae,ue)}p.subVectors(f,d).multiplyScalar(i.rotateSpeed);const he=i.domElement;W(2*Math.PI*p.x/he.clientHeight),J(2*Math.PI*p.y/he.clientHeight),d.copy(f)}function pe(L){if(S.length===1)g.set(L.pageX,L.pageY);else{const he=ye(L),Ne=.5*(L.pageX+he.x),Ae=.5*(L.pageY+he.y);g.set(Ne,Ae)}m.subVectors(g,_).multiplyScalar(i.panSpeed),B(m.x,m.y),_.copy(g)}function ee(L){const he=ye(L),Ne=L.pageX-he.x,Ae=L.pageY-he.y,ue=Math.sqrt(Ne*Ne+Ae*Ae);y.set(0,ue),v.set(0,Math.pow(y.y/h.y,i.zoomSpeed)),H(v.y),h.copy(y);const R=(L.pageX+he.x)*.5,F=(L.pageY+he.y)*.5;Q(R,F)}function ze(L){i.enableZoom&&ee(L),i.enablePan&&pe(L)}function Me(L){i.enableZoom&&ee(L),i.enableRotate&&ne(L)}function T(L){i.enabled!==!1&&(S.length===0&&(i.domElement.setPointerCapture(L.pointerId),i.domElement.addEventListener("pointermove",b),i.domElement.addEventListener("pointerup",V)),xe(L),L.pointerType==="touch"?X(L):ce(L))}function b(L){i.enabled!==!1&&(L.pointerType==="touch"?G(L):le(L))}function V(L){Le(L),S.length===0&&(i.domElement.releasePointerCapture(L.pointerId),i.domElement.removeEventListener("pointermove",b),i.domElement.removeEventListener("pointerup",V)),i.dispatchEvent(ql),r=s.NONE}function ce(L){let he;switch(L.button){case 0:he=i.mouseButtons.LEFT;break;case 1:he=i.mouseButtons.MIDDLE;break;case 2:he=i.mouseButtons.RIGHT;break;default:he=-1}switch(he){case Cn.DOLLY:if(i.enableZoom===!1)return;fe(L),r=s.DOLLY;break;case Cn.ROTATE:if(L.ctrlKey||L.metaKey||L.shiftKey){if(i.enablePan===!1)return;j(L),r=s.PAN}else{if(i.enableRotate===!1)return;de(L),r=s.ROTATE}break;case Cn.PAN:if(L.ctrlKey||L.metaKey||L.shiftKey){if(i.enableRotate===!1)return;de(L),r=s.ROTATE}else{if(i.enablePan===!1)return;j(L),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(Xo)}function le(L){switch(r){case s.ROTATE:if(i.enableRotate===!1)return;oe(L);break;case s.DOLLY:if(i.enableZoom===!1)return;be(L);break;case s.PAN:if(i.enablePan===!1)return;Ue(L);break}}function ae(L){i.enabled===!1||i.enableZoom===!1||r!==s.NONE||(L.preventDefault(),i.dispatchEvent(Xo),Te(Pe(L)),i.dispatchEvent(ql))}function Pe(L){const he=L.deltaMode,Ne={clientX:L.clientX,clientY:L.clientY,deltaY:L.deltaY};switch(he){case 1:Ne.deltaY*=16;break;case 2:Ne.deltaY*=100;break}return L.ctrlKey&&!M&&(Ne.deltaY*=10),Ne}function Se(L){L.key==="Control"&&(M=!0,document.addEventListener("keyup",Ee,{passive:!0,capture:!0}))}function Ee(L){L.key==="Control"&&(M=!1,document.removeEventListener("keyup",Ee,{passive:!0,capture:!0}))}function I(L){i.enabled===!1||i.enablePan===!1||ke(L)}function X(L){switch(_e(L),S.length){case 1:switch(i.touches.ONE){case bi.ROTATE:if(i.enableRotate===!1)return;He(L),r=s.TOUCH_ROTATE;break;case bi.PAN:if(i.enablePan===!1)return;Ie(L),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(i.touches.TWO){case bi.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;z(L),r=s.TOUCH_DOLLY_PAN;break;case bi.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;ge(L),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(Xo)}function G(L){switch(_e(L),r){case s.TOUCH_ROTATE:if(i.enableRotate===!1)return;ne(L),i.update();break;case s.TOUCH_PAN:if(i.enablePan===!1)return;pe(L),i.update();break;case s.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;ze(L),i.update();break;case s.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;Me(L),i.update();break;default:r=s.NONE}}function ie(L){i.enabled!==!1&&L.preventDefault()}function xe(L){S.push(L.pointerId)}function Le(L){delete U[L.pointerId];for(let he=0;he<S.length;he++)if(S[he]==L.pointerId){S.splice(he,1);return}}function _e(L){let he=U[L.pointerId];he===void 0&&(he=new me,U[L.pointerId]=he),he.set(L.pageX,L.pageY)}function ye(L){const he=L.pointerId===S[0]?S[1]:S[0];return U[he]}i.domElement.addEventListener("contextmenu",ie),i.domElement.addEventListener("pointerdown",T),i.domElement.addEventListener("pointercancel",V),i.domElement.addEventListener("wheel",ae,{passive:!1}),document.addEventListener("keydown",Se,{passive:!0,capture:!0}),this.update()}}const bg={bbox:[0,0,849.88,746.34]},Eg=[[504.75,5.66],[498.28,12.13],[490.19,12.13],[483.72,5.66],[477.25,12.13],[441.66,12.13],[435.19,5.66],[428.72,12.13],[376.95,12.13],[368.86,5.66],[362.39,12.13],[346.21,12.13],[342.97,8.9],[336.5,13.75],[323.56,13.75],[315.47,7.28],[308.19,14.56],[314.66,21.03],[314.66,58.24],[309,63.9],[287.97,63.9],[281.5,54.2],[242.67,54.2],[234.58,63.9],[198.99,63.9],[196.56,66.33],[238.62,108.39],[233.77,113.25],[271.79,151.26],[278.26,148.03],[287.16,156.93],[276.64,164.21],[273.41,160.97],[258.85,164.21],[245.91,160.97],[243.48,166.63],[246.71,169.87],[241.05,175.53],[236.2,175.53],[165.82,105.16],[160.97,98.69],[162.59,72.8],[158.54,68.76],[155.31,71.99],[150.46,71.99],[145.6,67.14],[140.75,71.99],[126.19,70.37],[118.1,59.05],[111.63,59.05],[105.16,70.37],[96.26,72.8],[110.82,88.98],[112.44,95.45],[128.61,110.01],[103.54,133.47],[83.32,118.1],[86.55,113.25],[84.13,109.2],[64.71,125.38],[59.86,120.53],[53.39,123.76],[32.36,120.53],[29.93,122.95],[32.36,125.38],[45.3,130.23],[52.58,137.51],[35.59,154.5],[27.5,152.88],[25.08,155.31],[40.44,172.3],[42.87,158.54],[58.24,143.17],[65.52,150.46],[72.8,165.82],[75.23,156.93],[70.37,142.37],[77.65,135.09],[95.45,141.56],[108.39,151.26],[114.05,140.75],[110.82,134.28],[131.04,114.05],[186.86,171.49],[163.4,193.33],[143.17,177.96],[142.37,170.68],[135.89,172.3],[119.72,188.47],[111.63,182],[105.16,188.47],[76.04,182],[73.61,184.43],[76.04,186.86],[95.45,194.94],[102.73,202.22],[82.51,225.68],[74.42,222.45],[68.76,224.87],[84.93,242.67],[87.36,245.1],[91.41,242.67],[88.17,236.2],[89.79,229.73],[111.63,211.12],[117.29,216.78],[127,241.05],[135.89,248.33],[158.54,258.04],[165.82,265.32],[145.6,285.54],[131.85,287.97],[150.46,306.57],[152.88,291.2],[173.1,272.6],[190.9,303.34],[193.33,296.06],[188.47,271.79],[193.33,265.32],[190.09,260.47],[195.75,254.8],[208.7,261.27],[211.93,259.66],[228.11,274.22],[228.92,268.55],[235.39,262.08],[232.15,257.23],[253.99,237.01],[322.75,305.76],[304.15,324.37],[278.26,316.28],[268.55,303.34],[244.29,319.51],[236.2,309.81],[228.11,316.28],[220.02,306.57],[211.93,313.04],[205.46,308.19],[195.75,311.43],[193.33,313.85],[195.75,317.9],[215.17,329.22],[223.26,329.22],[230.54,336.5],[213.55,353.49],[195.75,351.87],[193.33,354.3],[207.89,365.62],[218.4,380.99],[224.06,375.33],[220.83,372.09],[220.83,360.77],[239.43,343.78],[245.1,349.44],[248.33,364],[260.47,385.84],[264.51,381.8],[261.27,365.62],[267.75,354.3],[259.66,346.21],[264.51,341.35],[262.89,339.74],[270.17,332.46],[276.64,335.69],[291.2,334.07],[302.53,343.78],[309.81,333.27],[308.19,326.79],[326.79,309.81],[380.18,363.2],[383.42,361.58],[406.88,385.04],[406.88,435.19],[401.21,440.85],[378.56,440.85],[358.34,415.77],[356.72,407.68],[359.96,404.45],[357.53,402.02],[333.27,410.11],[323.56,398.79],[315.47,402.02],[309,390.7],[299.29,395.55],[284.73,387.46],[280.69,393.12],[311.43,420.63],[292.82,434.38],[275.03,427.91],[269.36,431.95],[280.69,441.66],[279.07,444.89],[287.16,452.98],[285.54,456.22],[289.59,463.5],[295.25,454.6],[293.63,446.51],[315.47,432.76],[321.13,438.42],[321.13,454.6],[328.41,476.44],[332.46,474.01],[334.07,459.45],[342.16,451.37],[335.69,443.28],[346.21,432.76],[352.68,436],[368.86,455.41],[381.8,445.7],[401.21,445.7],[406.88,451.37],[403.64,454.6],[406.88,457.84],[406.88,554.9],[401.21,560.57],[368.86,560.57],[356.72,545.2],[364.81,537.11],[360.77,533.06],[342.97,533.06],[331.65,524.97],[315.47,505.56],[313.04,507.99],[321.13,530.64],[315.47,536.3],[305.76,536.3],[289.59,524.97],[287.16,546.82],[289.59,549.24],[297.67,541.15],[315.47,541.15],[321.13,546.82],[313.04,566.23],[315.47,568.66],[324.37,556.52],[342.97,541.15],[355.11,550.05],[363.2,562.99],[355.11,572.7],[357.53,575.13],[365.62,570.27],[375.33,571.89],[381.8,565.42],[401.21,565.42],[408.49,572.7],[408.49,645.5],[402.83,651.16],[376.95,651.16],[366.43,635.79],[366.43,626.09],[371.28,621.23],[364,617.19],[344.59,617.19],[336.5,605.86],[331.65,607.48],[325.99,601.82],[312.23,581.6],[309.81,585.64],[319.51,609.91],[312.23,617.19],[291.2,618.81],[279.88,607.48],[277.45,609.91],[279.07,618],[275.83,621.23],[279.07,624.47],[277.45,632.56],[279.88,634.98],[291.2,625.28],[312.23,626.9],[319.51,634.18],[309.81,658.44],[312.23,660.87],[324.37,643.88],[333.27,634.98],[340.55,632.56],[335.69,627.7],[341.35,622.04],[363.2,653.59],[356.72,661.68],[359.15,665.72],[367.24,660.87],[375.33,660.87],[380.18,656.02],[419.01,657.63],[428.72,665.72],[441.66,657.63],[475.63,656.02],[494.24,671.39],[495.85,677.86],[489.38,684.33],[495.05,688.37],[511.22,689.99],[519.31,685.14],[524.97,690.8],[521.74,694.03],[525.78,698.08],[540.34,701.31],[542.77,694.03],[551.67,685.14],[556.52,688.37],[567.85,686.75],[580.79,698.08],[583.22,695.65],[579.98,687.56],[583.22,684.33],[579.98,681.09],[583.22,674.62],[580.79,670.58],[571.08,680.28],[548.43,680.28],[541.15,673],[552.48,645.5],[550.05,643.07],[536.3,661.68],[516.08,678.67],[493.43,644.69],[485.34,644.69],[478.87,651.16],[459.45,651.16],[453.79,645.5],[453.79,629.32],[463.5,621.23],[463.5,593.73],[453.79,585.64],[453.79,571.08],[459.45,565.42],[475.63,565.42],[485.34,573.51],[492.62,580.79],[494.24,588.88],[489.38,593.73],[491.81,597.78],[506.37,599.39],[519.31,591.3],[524.97,596.97],[521.74,605.06],[534.68,614.76],[550.05,636.6],[552.48,634.18],[541.15,606.67],[555.71,596.97],[541.15,582.41],[552.48,554.9],[550.05,552.48],[534.68,574.32],[516.08,588.07],[493.43,554.1],[485.34,554.1],[478.87,560.57],[459.45,560.57],[453.79,554.9],[453.79,488.57],[458.65,483.72],[455.41,478.87],[460.26,474.01],[453.79,467.54],[453.79,385.04],[491.81,347.02],[495.05,348.64],[503.13,340.55],[507.99,342.16],[514.46,337.31],[528.21,351.06],[523.36,355.92],[531.45,364],[516.89,383.42],[541.15,401.21],[537.92,407.68],[546.01,415.77],[549.24,441.66],[551.67,444.09],[554.1,441.66],[555.71,415.77],[561.38,410.11],[580.79,418.2],[589.69,427.1],[588.07,430.33],[592.11,434.38],[601.01,423.86],[597.78,419.01],[605.86,410.92],[601.82,408.49],[587.26,413.35],[565.42,397.98],[588.07,373.71],[585.64,371.28],[559.76,385.84],[551.67,382.61],[546.82,387.46],[541.15,381.8],[544.39,372.09],[541.15,365.62],[546.01,352.68],[540.34,347.02],[533.87,350.25],[513.65,328.41],[572.7,270.98],[579.17,274.22],[585.64,269.36],[601.01,284.73],[599.39,294.44],[607.48,302.53],[594.54,312.23],[610.72,331.65],[605.86,338.12],[610.72,342.97],[605.86,365.62],[608.29,368.05],[610.72,365.62],[617.19,349.44],[622.85,343.78],[639.84,360.77],[641.46,365.62],[638.22,370.48],[640.65,372.9],[657.63,355.92],[655.21,353.49],[645.5,355.11],[628.51,338.12],[651.16,323.56],[647.12,321.13],[632.56,325.99],[622.85,321.13],[616.38,325.99],[605.86,315.47],[615.57,284.73],[608.29,277.45],[603.44,280.69],[586.45,263.7],[631.75,220.02],[628.51,215.17],[637.41,206.27],[660.87,231.34],[657.63,236.2],[662.49,241.05],[659.25,245.91],[661.68,248.33],[673.81,226.49],[668.15,220.83],[661.68,224.06],[643.07,203.84],[659.25,194.14],[656.02,190.9],[660.87,182.81],[666.53,177.15],[669.77,180.38],[670.58,173.1],[684.33,160.97],[707.79,182.81],[704.55,189.28],[710.21,191.71],[713.45,188.47],[723.96,203.84],[715.87,213.55],[727.2,224.87],[723.96,229.73],[727.2,234.58],[723.96,244.29],[726.39,249.95],[737.72,235.39],[748.23,245.91],[750.66,254.8],[761.17,244.29],[752.28,241.86],[741.76,229.73],[747.42,224.06],[758.75,220.83],[774.92,198.18],[785.44,208.7],[787.87,215.98],[796.76,205.46],[791.1,204.65],[778.97,192.52],[791.91,182.81],[789.48,180.38],[776.54,182],[773.31,178.77],[770.07,182],[764.41,176.34],[769.26,171.49],[754.7,145.6],[757.94,140.75],[752.28,135.09],[747.42,138.32],[730.43,121.33],[736.91,113.25],[733.67,110.01],[764.41,74.42],[747.42,59.05],[740.95,59.05],[731.24,71.99],[705.36,70.37],[699.7,80.89],[699.7,98.69],[632.56,167.44],[627.7,164.21],[582.41,165.82],[571.89,158.54],[577.55,152.88],[580.79,154.5],[625.28,110.01],[622.04,106.77],[664.11,66.33],[661.68,63.9],[637.41,63.9],[630.94,52.58],[593.73,52.58],[587.26,63.9],[550.05,63.9],[544.39,58.24],[544.39,21.03],[550.86,14.56],[543.58,7.28],[537.11,13.75],[522.55,13.75],[511.22,12.13],[504.75,5.66]],wg=[{id:"south_pier",name:"South Pier",type:"pier",polygon:[[499.04,463.44],[360.01,571.73],[360.55,662.54],[441,662.54],[485.45,660.38]]},{id:"east_concourse",name:"East Concourse",type:"concourse",polygon:[[441,371.38],[108.61,147.76],[367.89,451.9]]},{id:"north_concourse",name:"North Concourse",type:"concourse",polygon:[[747.75,151.64],[441,371.38],[528.7,355.05],[603.22,292.71]]},{id:"main_terminal_core",name:"Main Terminal",type:"core",polygon:[[365.51,446.88],[516.5,446.88],[516.5,295.88],[365.51,295.88]]}],Tg=[{id:"A1",position:[367.89,451.9],bearing:132.2,pier:"east",source:"text"},{id:"A2",position:[302.53,340.49],bearing:-167.4,pier:"east",source:"text"},{id:"A3",position:[228,271.36],bearing:-154.8,pier:"east",source:"text"},{id:"A4",position:[166.74,207.29],bearing:-149.1,pier:"east",source:"text"},{id:"A5",position:[108.61,147.76],bearing:-146.1,pier:"east",source:"text"},{id:"B1",position:[499.04,463.44],bearing:57.8,pier:"south",source:"text"},{id:"B3",position:[360.01,571.73],bearing:112,pier:"south",source:"text"},{id:"B4",position:[485.45,571.19],bearing:77.5,pier:"south",source:"text"},{id:"B5",position:[485.45,660.38],bearing:81.3,pier:"south",source:"text"},{id:"B6",position:[360.55,662.54],bearing:105.4,pier:"south",source:"text"},{id:"C2",position:[528.7,355.05],bearing:-10.5,pier:"north",source:"text"},{id:"C3",position:[603.22,292.71],bearing:-25.9,pier:"north",source:"text"},{id:"C4",position:[661.79,234.8],bearing:-31.7,pier:"north",source:"text"},{id:"C5",position:[709.35,188.42],bearing:-34.3,pier:"north",source:"text"},{id:"C6",position:[747.75,151.64],bearing:-35.6,pier:"north",source:"text"}],Ag=[{gate_id:"A1",type:"narrowbody",aircraft_footprint:[[359.72,494.5],[331.51,475.52],[352.72,443.99],[380.93,462.97]]},{gate_id:"A2",type:"narrowbody",aircraft_footprint:[[294.36,383.09],[266.15,364.11],[287.36,332.58],[315.57,351.56]]},{gate_id:"A3",type:"narrowbody",aircraft_footprint:[[219.83,313.95],[191.62,294.97],[212.84,263.45],[241.05,282.42]]},{gate_id:"A4",type:"narrowbody",aircraft_footprint:[[158.57,249.89],[130.36,230.91],[151.58,199.38],[179.79,218.36]]},{gate_id:"A5",type:"narrowbody",aircraft_footprint:[[100.44,190.35],[72.23,171.37],[93.44,139.85],[121.65,158.82]]},{gate_id:"B1",type:"777-300ER",aircraft_footprint:[[576.63,431.04],[576.63,495.84],[502.73,495.84],[502.73,431.04]]},{gate_id:"B3",type:"777-300ER",aircraft_footprint:[[282.42,604.13],[282.42,539.33],[356.32,539.33],[356.32,604.13]]},{gate_id:"B4",type:"777-300ER",aircraft_footprint:[[563.04,538.79],[563.04,603.59],[489.14,603.59],[489.14,538.79]]},{gate_id:"B5",type:"777-300ER",aircraft_footprint:[[563.04,627.98],[563.04,692.78],[489.14,692.78],[489.14,627.98]]},{gate_id:"B6",type:"777-300ER",aircraft_footprint:[[282.96,694.94],[282.96,630.14],[356.86,630.14],[356.86,694.94]]},{gate_id:"C2",type:"narrowbody",aircraft_footprint:[[565.75,377.59],[538.11,397.39],[515.98,366.5],[543.62,346.7]]},{gate_id:"C3",type:"narrowbody",aircraft_footprint:[[640.28,315.25],[612.64,335.05],[590.51,304.16],[618.15,284.36]]},{gate_id:"C4",type:"narrowbody",aircraft_footprint:[[698.84,257.33],[671.2,277.13],[649.07,246.24],[676.71,226.44]]},{gate_id:"C5",type:"narrowbody",aircraft_footprint:[[746.41,210.96],[718.77,230.76],[696.64,199.86],[724.28,180.06]]},{gate_id:"C6",type:"narrowbody",aircraft_footprint:[[784.8,174.18],[757.16,193.98],[735.03,163.09],[762.67,143.29]]}],Cg=[{id:"unit_0",type:"unit",position:[369.5,657.26],size:[2.4,4],zone:"south_pier"},{id:"unit_1",type:"unit",position:[490.52,651.97],size:[8.1,3.2],zone:"core"},{id:"unit_2",type:"unit",position:[487.6,647.12],size:[2.4,4.9],zone:"core"},{id:"unit_3",type:"unit",position:[493.32,647.12],size:[2.4,4.9],zone:"core"},{id:"unit_4",type:"unit",position:[461.72,595.78],size:[3.5,2.4],zone:"south_pier"},{id:"unit_5",type:"unit",position:[413.19,580.79],size:[2.4,3.2],zone:"south_pier"},{id:"unit_6",type:"unit",position:[419.66,572.27],size:[2.4,2.4],zone:"south_pier"},{id:"unit_7",type:"unit",position:[416.42,568.28],size:[8.9,4],zone:"south_pier"},{id:"unit_8",type:"unit",position:[369.5,567.42],size:[2.4,4],zone:"south_pier"},{id:"unit_9",type:"unit",position:[490.52,562.13],size:[8.1,3.2],zone:"south_pier"},{id:"unit_10",type:"unit",position:[487.6,557.38],size:[2.4,4.9],zone:"south_pier"},{id:"unit_11",type:"unit",position:[493.32,557.38],size:[2.4,4.9],zone:"core"},{id:"unit_12",type:"unit",position:[447.16,511.65],size:[7.3,7.3],zone:"south_pier"},{id:"unit_13",type:"unit",position:[449.21,504.75],size:[3.2,3.2],zone:"south_pier"},{id:"unit_14",type:"unit",position:[448.02,500.33],size:[5.7,2.4],zone:"core"},{id:"unit_15",type:"unit",position:[443.92,494.18],size:[5.7,6.5],zone:"core"},{id:"unit_16",type:"unit",position:[447.59,493.43],size:[6.5,8.1],zone:"core"},{id:"unit_17",type:"unit",position:[447.16,486.53],size:[4,2.4],zone:"core"},{id:"unit_18",type:"unit",position:[443.17,478.44],size:[2.4,2.4],zone:"core"},{id:"unit_19",type:"unit",position:[413.19,465.49],size:[4,4],zone:"core"},{id:"unit_20",type:"unit",position:[415.67,447.7],size:[7.3,2.4],zone:"core"},{id:"unit_21",type:"unit",position:[371.55,442.84],size:[8.1,4],zone:"east_concourse"},{id:"unit_22",type:"unit",position:[442.74,385.47],size:[6.5,4],zone:"main_terminal_core"},{id:"unit_23",type:"unit",position:[538.19,355.48],size:[8.1,7.3],zone:"core"},{id:"unit_24",type:"unit",position:[523.63,340.6],size:[22.6,22.6],zone:"north_concourse"},{id:"unit_25",type:"unit",position:[540.24,349.88],size:[4,4],zone:"core"},{id:"unit_26",type:"unit",position:[453.2,345.78],size:[8.1,7.3],zone:"main_terminal_core"},{id:"unit_27",type:"unit",position:[374.79,343.4],size:[3.2,2.4],zone:"east_concourse"},{id:"unit_28",type:"unit",position:[495.69,340.92],size:[5.7,5.7],zone:"north_concourse"},{id:"unit_29",type:"unit",position:[437.02,334.45],size:[14.6,12.1],zone:"main_terminal_core"},{id:"unit_30",type:"unit",position:[499.79,335.64],size:[5.7,6.5],zone:"north_concourse"},{id:"unit_31",type:"unit",position:[460.53,334.13],size:[11.3,8.1],zone:"main_terminal_core"},{id:"unit_32",type:"unit",position:[479.51,334.13],size:[4,8.1],zone:"main_terminal_core"},{id:"unit_33",type:"unit",position:[303.17,335.32],size:[4,4],zone:"east_concourse"},{id:"unit_34",type:"unit",position:[358.61,332.4],size:[9.7,8.1],zone:"east_concourse"},{id:"unit_35",type:"unit",position:[426.56,332.4],size:[16.2,8.1],zone:"main_terminal_core"},{id:"unit_36",type:"unit",position:[503.78,332.83],size:[2.4,4],zone:"north_concourse"},{id:"unit_37",type:"unit",position:[302.42,329.6],size:[7.3,7.3],zone:"east_concourse"},{id:"unit_38",type:"unit",position:[308.03,331.22],size:[4,4],zone:"east_concourse"},{id:"unit_39",type:"unit",position:[361.09,330.03],size:[3.2,3.2],zone:"east_concourse"},{id:"unit_40",type:"unit",position:[492.03,329.17],size:[3.2,3.2],zone:"main_terminal_core"},{id:"unit_41",type:"unit",position:[349.34,327.98],size:[4,4],zone:"east_concourse"},{id:"unit_42",type:"unit",position:[369.07,327.66],size:[3.2,3.2],zone:"east_concourse"},{id:"unit_43",type:"unit",position:[364.65,326.79],size:[4,3.2],zone:"east_concourse"},{id:"unit_44",type:"unit",position:[503.03,325.61],size:[4,5.7],zone:"main_terminal_core"},{id:"unit_45",type:"unit",position:[308.46,324.42],size:[3.2,3.2],zone:"east_concourse"},{id:"unit_46",type:"unit",position:[346.1,324.75],size:[2.4,2.4],zone:"east_concourse"},{id:"unit_47",type:"unit",position:[316.12,314.72],size:[21.8,21],zone:"east_concourse"},{id:"unit_48",type:"unit",position:[343.62,322.37],size:[2.4,2.4],zone:"east_concourse"},{id:"unit_49",type:"unit",position:[311.26,321.51],size:[2.4,2.4],zone:"east_concourse"},{id:"unit_50",type:"unit",position:[341.25,319.89],size:[2.4,2.4],zone:"east_concourse"},{id:"unit_51",type:"unit",position:[314.5,318.27],size:[4,4],zone:"east_concourse"},{id:"unit_52",type:"unit",position:[338.44,317.09],size:[3.2,3.2],zone:"east_concourse"},{id:"unit_53",type:"unit",position:[317.74,315.04],size:[2.4,2.4],zone:"east_concourse"},{id:"unit_54",type:"unit",position:[258.74,312.23],size:[2.4,3.2],zone:"east_concourse"},{id:"unit_55",type:"unit",position:[321.83,311.05],size:[2.4,2.4],zone:"east_concourse"},{id:"unit_56",type:"unit",position:[456.11,307.38],size:[7.3,9.7],zone:"main_terminal_core"},{id:"unit_57",type:"unit",position:[468.62,306.52],size:[14.6,9.7],zone:"main_terminal_core"},{id:"unit_58",type:"unit",position:[325.07,307.81],size:[4,4],zone:"east_concourse"},{id:"unit_59",type:"unit",position:[469.38,306.52],size:[4.9,3.2],zone:"main_terminal_core"},{id:"unit_60",type:"unit",position:[326.26,299.72],size:[9.7,8.9],zone:"east_concourse"},{id:"unit_61",type:"unit",position:[466.14,299.29],size:[9.7,3.2],zone:"main_terminal_core"},{id:"unit_62",type:"unit",position:[382.45,294.87],size:[4,4],zone:"core"},{id:"unit_63",type:"unit",position:[388.49,294.44],size:[4.9,4.9],zone:"core"},{id:"unit_64",type:"unit",position:[467.44,294.87],size:[4,4],zone:"core"},{id:"unit_65",type:"unit",position:[472.61,294.87],size:[4.9,4],zone:"core"},{id:"unit_66",type:"unit",position:[468.62,282.36],size:[8.1,19.4],zone:"core"},{id:"unit_67",type:"unit",position:[382.45,289.15],size:[4,4],zone:"core"},{id:"unit_68",type:"unit",position:[387.3,289.59],size:[2.4,3.2],zone:"core"},{id:"unit_69",type:"unit",position:[474.66,289.59],size:[2.4,3.2],zone:"core"},{id:"unit_70",type:"unit",position:[551.13,290.02],size:[3.2,2.4],zone:"core"},{id:"unit_71",type:"unit",position:[607.32,286.35],size:[7.3,8.1],zone:"north_concourse"},{id:"unit_72",type:"unit",position:[553.18,287.54],size:[2.4,2.4],zone:"core"},{id:"unit_73",type:"unit",position:[389.35,285.16],size:[6.5,5.7],zone:"core"},{id:"unit_74",type:"unit",position:[454.92,286.78],size:[4.9,2.4],zone:"core"},{id:"unit_75",type:"unit",position:[394.63,284.73],size:[2.4,4.9],zone:"core"},{id:"unit_76",type:"unit",position:[400.24,284.3],size:[2.4,5.7],zone:"core"},{id:"unit_77",type:"unit",position:[404.34,281.93],size:[5.7,10.5],zone:"core"},{id:"unit_78",type:"unit",position:[382.45,283.87],size:[4,4.9],zone:"core"},{id:"unit_79",type:"unit",position:[462.58,284.3],size:[2.4,4],zone:"core"},{id:"unit_80",type:"unit",position:[454.92,283.55],size:[4.9,2.4],zone:"core"},{id:"unit_81",type:"unit",position:[557.17,283.55],size:[2.4,2.4],zone:"core"},{id:"unit_82",type:"unit",position:[303.17,281.93],size:[2.4,2.4],zone:"east_concourse"},{id:"unit_83",type:"unit",position:[592.33,271.79],size:[22.6,22.6],zone:"north_concourse"},{id:"unit_84",type:"unit",position:[608.94,280.31],size:[4,4],zone:"north_concourse"},{id:"unit_85",type:"unit",position:[495.26,276.64],size:[8.1,9.7],zone:"core"},{id:"unit_86",type:"unit",position:[300.37,279.12],size:[3.2,3.2],zone:"east_concourse"},{id:"unit_87",type:"unit",position:[382.45,278.69],size:[4,4],zone:"core"},{id:"unit_88",type:"unit",position:[397.44,278.69],size:[6.5,4],zone:"core"},{id:"unit_89",type:"unit",position:[454.49,278.26],size:[5.7,3.2],zone:"core"},{id:"unit_90",type:"unit",position:[296.7,275.46],size:[2.4,2.4],zone:"east_concourse"},{id:"unit_91",type:"unit",position:[294.33,272.98],size:[2.4,2.4],zone:"east_concourse"},{id:"unit_92",type:"unit",position:[564.5,263.7],size:[5.7,4.9],zone:"core"},{id:"unit_93",type:"unit",position:[580.68,255.61],size:[21.8,21],zone:"core"},{id:"unit_94",type:"unit",position:[393.77,260.47],size:[4,9.7],zone:"core"},{id:"unit_95",type:"unit",position:[233.18,260.47],size:[3.2,4.9],zone:"east_concourse"},{id:"unit_96",type:"unit",position:[227.14,258.42],size:[7.3,7.3],zone:"east_concourse"},{id:"unit_97",type:"unit",position:[580.68,259.28],size:[2.4,2.4],zone:"core"},{id:"unit_98",type:"unit",position:[242.56,243.86],size:[21.8,21.8],zone:"east_concourse"},{id:"unit_99",type:"unit",position:[568.17,252.81],size:[3.2,4],zone:"core"},{id:"unit_100",type:"unit",position:[594.05,253.24],size:[3.2,3.2],zone:"core"},{id:"unit_101",type:"unit",position:[282.58,249.14],size:[4.9,4.9],zone:"core"},{id:"unit_102",type:"unit",position:[274.92,247.95],size:[5.7,5.7],zone:"core"},{id:"unit_103",type:"unit",position:[729.95,240.3],size:[6.5,14.6],zone:"core"},{id:"unit_104",type:"unit",position:[591.57,244.72],size:[3.2,2.4],zone:"core"},{id:"unit_105",type:"unit",position:[599.23,237.38],size:[13.8,13.8],zone:"core"},{id:"unit_106",type:"unit",position:[287,240.3],size:[4,4.9],zone:"core"},{id:"unit_107",type:"unit",position:[278.48,237.38],size:[3.2,4],zone:"core"},{id:"unit_108",type:"unit",position:[609.37,237.82],size:[3.2,3.2],zone:"core"},{id:"unit_109",type:"unit",position:[732.32,229.73],size:[4.9,6.5],zone:"core"},{id:"unit_110",type:"unit",position:[664.81,228.54],size:[7.3,7.3],zone:"north_concourse"},{id:"unit_111",type:"unit",position:[606.13,229.73],size:[3.2,3.2],zone:"core"},{id:"unit_112",type:"unit",position:[618.43,228.65],size:[3.5,3.2],zone:"core"},{id:"unit_113",type:"unit",position:[669.66,227.68],size:[2.4,4],zone:"north_concourse"},{id:"unit_114",type:"unit",position:[672.03,226.06],size:[2.4,2.4],zone:"core"},{id:"unit_115",type:"unit",position:[737.93,224.12],size:[6.5,4.9],zone:"core"},{id:"unit_116",type:"unit",position:[658.77,223.69],size:[3.2,4],zone:"north_concourse"},{id:"unit_117",type:"unit",position:[666.75,222.82],size:[4.9,4],zone:"north_concourse"},{id:"unit_118",type:"unit",position:[748.5,221.64],size:[14.6,6.5],zone:"core"},{id:"unit_119",type:"unit",position:[651,213.12],size:[21.8,21.8],zone:"core"},{id:"unit_120",type:"unit",position:[292.28,220.88],size:[4.9,3.2],zone:"core"},{id:"unit_121",type:"unit",position:[301.56,217.22],size:[20.2,10.5],zone:"core"},{id:"unit_122",type:"unit",position:[622.74,221.21],size:[2.4,2.4],zone:"core"},{id:"unit_123",type:"unit",position:[653.81,218.4],size:[6.5,6.5],zone:"core"},{id:"unit_124",type:"unit",position:[279.77,217.97],size:[4,5.7],zone:"core"},{id:"unit_125",type:"unit",position:[295.95,218.83],size:[2.4,4],zone:"core"},{id:"unit_126",type:"unit",position:[335.96,217.65],size:[8.1,6.5],zone:"core"},{id:"unit_127",type:"unit",position:[277.29,217.65],size:[2.4,3.2],zone:"core"},{id:"unit_128",type:"unit",position:[286.67,216.78],size:[4.9,3.2],zone:"core"},{id:"unit_129",type:"unit",position:[291.85,216.78],size:[4,3.2],zone:"core"},{id:"unit_130",type:"unit",position:[223.8,214.84],size:[3.2,3.2],zone:"core"},{id:"unit_131",type:"unit",position:[648.63,213.12],size:[4,4],zone:"core"},{id:"unit_132",type:"unit",position:[345.24,212.36],size:[8.9,4],zone:"core"},{id:"unit_133",type:"unit",position:[370.37,211.93],size:[4,3.2],zone:"core"},{id:"unit_134",type:"unit",position:[377.27,211.5],size:[4.9,2.4],zone:"core"},{id:"unit_135",type:"unit",position:[262.3,209.88],size:[3.2,2.4],zone:"core"},{id:"unit_136",type:"unit",position:[279.77,209.45],size:[4,3.2],zone:"core"},{id:"unit_137",type:"unit",position:[291.85,209.45],size:[18.6,3.2],zone:"core"},{id:"unit_138",type:"unit",position:[643.34,207.94],size:[6.5,6.5],zone:"core"},{id:"unit_139",type:"unit",position:[767.05,202.22],size:[4.9,12.9],zone:"core"},{id:"unit_140",type:"unit",position:[214.63,205.78],size:[3.2,3.2],zone:"core"},{id:"unit_141",type:"unit",position:[266.83,205.03],size:[4,4],zone:"core"},{id:"unit_142",type:"unit",position:[279.77,204.27],size:[4,4],zone:"core"},{id:"unit_143",type:"unit",position:[286.67,204.27],size:[8.1,4],zone:"core"},{id:"unit_144",type:"unit",position:[293.47,204.27],size:[4,4],zone:"core"},{id:"unit_145",type:"unit",position:[301.56,204.27],size:[2.4,4],zone:"core"},{id:"unit_146",type:"unit",position:[307.6,204.27],size:[8.1,4],zone:"core"},{id:"unit_147",type:"unit",position:[167.28,203.41],size:[2.4,2.4],zone:"east_concourse"},{id:"unit_148",type:"unit",position:[256.26,203.41],size:[2.4,2.4],zone:"core"},{id:"unit_149",type:"unit",position:[263.59,201.79],size:[2.4,2.4],zone:"core"},{id:"unit_150",type:"unit",position:[557.6,198.56],size:[6.5,5.7],zone:"core"},{id:"unit_151",type:"unit",position:[570.11,198.56],size:[2.4,5.7],zone:"core"},{id:"unit_152",type:"unit",position:[638.49,197.8],size:[8.1,7.3],zone:"core"},{id:"unit_153",type:"unit",position:[170.95,198.56],size:[3.2,4],zone:"east_concourse"},{id:"unit_154",type:"unit",position:[404.66,197.37],size:[3.2,6.5],zone:"core"},{id:"unit_155",type:"unit",position:[457.3,197.37],size:[3.2,6.5],zone:"core"},{id:"unit_156",type:"unit",position:[165.23,196.18],size:[8.1,7.3],zone:"east_concourse"},{id:"unit_157",type:"unit",position:[249.79,197.37],size:[2.4,3.2],zone:"core"},{id:"unit_158",type:"unit",position:[309.65,197.37],size:[4,3.2],zone:"core"},{id:"unit_159",type:"unit",position:[305.22,194.57],size:[3.2,4],zone:"core"},{id:"unit_160",type:"unit",position:[643.77,192.95],size:[4,4],zone:"core"},{id:"unit_161",type:"unit",position:[179.04,181.62],size:[22.6,21.8],zone:"core"},{id:"unit_162",type:"unit",position:[243.75,191.33],size:[3.2,2.4],zone:"core"},{id:"unit_163",type:"unit",position:[625.12,191.33],size:[2.4,2.4],zone:"core"},{id:"unit_164",type:"unit",position:[174.18,188.53],size:[6.5,6.5],zone:"core"},{id:"unit_165",type:"unit",position:[283.76,190.04],size:[4,3.2],zone:"core"},{id:"unit_166",type:"unit",position:[646.58,190.04],size:[3.2,3.2],zone:"core"},{id:"unit_167",type:"unit",position:[574.21,189.28],size:[4,3.2],zone:"core"},{id:"unit_168",type:"unit",position:[612.61,184],size:[8.1,13.8],zone:"core"},{id:"unit_169",type:"unit",position:[244.18,188.1],size:[2.4,2.4],zone:"core"},{id:"unit_170",type:"unit",position:[652.3,184],size:[9.7,10.5],zone:"core"},{id:"unit_171",type:"unit",position:[782.91,184.43],size:[7.3,4.9],zone:"core"},{id:"unit_172",type:"unit",position:[237.71,184.86],size:[2.4,2.4],zone:"core"},{id:"unit_173",type:"unit",position:[244.18,181.19],size:[4,9.7],zone:"core"},{id:"unit_174",type:"unit",position:[179.47,183.24],size:[4,4],zone:"core"},{id:"unit_175",type:"unit",position:[712.05,181.19],size:[8.1,8.1],zone:"north_concourse"},{id:"unit_176",type:"unit",position:[790.56,181.62],size:[6.5,2.4],zone:"core"},{id:"unit_177",type:"unit",position:[240.08,180.33],size:[2.4,3.2],zone:"core"},{id:"unit_178",type:"unit",position:[274.05,179.58],size:[2.4,4.9],zone:"core"},{id:"unit_179",type:"unit",position:[300.37,179.14],size:[22.6,5.7],zone:"core"},{id:"unit_180",type:"unit",position:[588.77,179.58],size:[2.4,4.9],zone:"core"},{id:"unit_181",type:"unit",position:[594.38,179.58],size:[2.4,4.9],zone:"core"},{id:"unit_182",type:"unit",position:[622.74,180.33],size:[2.4,3.2],zone:"core"},{id:"unit_183",type:"unit",position:[182.7,180.01],size:[2.4,2.4],zone:"core"},{id:"unit_184",type:"unit",position:[278.48,178.39],size:[4.9,4],zone:"core"},{id:"unit_185",type:"unit",position:[286.67,178.39],size:[3.2,4],zone:"core"},{id:"unit_186",type:"unit",position:[576.58,178.39],size:[2.4,2.4],zone:"core"},{id:"unit_187",type:"unit",position:[585.1,178.39],size:[3.2,2.4],zone:"core"},{id:"unit_188",type:"unit",position:[185.94,176.77],size:[4,4],zone:"core"},{id:"unit_189",type:"unit",position:[663.19,173.86],size:[8.9,9.7],zone:"core"},{id:"unit_190",type:"unit",position:[697.16,167.06],size:[21.8,21.8],zone:"core"},{id:"unit_191",type:"unit",position:[714.1,175.58],size:[4,3.2],zone:"core"},{id:"unit_192",type:"unit",position:[705.25,173.54],size:[4,4],zone:"core"},{id:"unit_193",type:"unit",position:[189.61,173.1],size:[3.2,3.2],zone:"core"},{id:"unit_194",type:"unit",position:[702.02,170.3],size:[2.4,2.4],zone:"core"},{id:"unit_195",type:"unit",position:[668.04,169.44],size:[2.4,2.4],zone:"core"},{id:"unit_196",type:"unit",position:[698.78,167.06],size:[4,4],zone:"core"},{id:"unit_197",type:"unit",position:[576.58,165.55],size:[3,3.2],zone:"core"},{id:"unit_198",type:"unit",position:[185.08,163.83],size:[2.4,2.4],zone:"core"},{id:"unit_199",type:"unit",position:[695.54,163.83],size:[2.4,2.4],zone:"core"},{id:"unit_200",type:"unit",position:[664.37,159.73],size:[8.1,8.9],zone:"core"},{id:"unit_201",type:"unit",position:[691.45,159.73],size:[2.4,2.4],zone:"core"},{id:"unit_202",type:"unit",position:[688.64,156.93],size:[3.2,3.2],zone:"core"},{id:"unit_203",type:"unit",position:[684.97,151.64],size:[12.1,12.1],zone:"core"},{id:"unit_204",type:"unit",position:[512.73,154.88],size:[2.4,2.4],zone:"core"},{id:"unit_205",type:"unit",position:[672.9,154.12],size:[2.4,2.4],zone:"core"},{id:"unit_206",type:"unit",position:[580.68,150.02],size:[2.4,4],zone:"core"},{id:"unit_207",type:"unit",position:[584.56,147.22],size:[3.2,3.2],zone:"core"},{id:"unit_208",type:"unit",position:[673.22,147.22],size:[3.2,3.2],zone:"core"},{id:"unit_209",type:"unit",position:[754.54,147.65],size:[2.4,2.4],zone:"core"},{id:"unit_210",type:"unit",position:[750.55,143.23],size:[7.3,8.1],zone:"core"},{id:"unit_211",type:"unit",position:[692.63,143.55],size:[6.5,5.7],zone:"core"},{id:"unit_212",type:"unit",position:[107.85,143.55],size:[3.2,2.4],zone:"core"},{id:"unit_213",type:"unit",position:[512.73,141.93],size:[2.4,2.4],zone:"core"},{id:"unit_214",type:"unit",position:[591.03,140.42],size:[3.8,4.3],zone:"core"},{id:"unit_215",type:"unit",position:[105.8,141.18],size:[2.4,2.4],zone:"core"},{id:"unit_216",type:"unit",position:[690.69,139.13],size:[8.9,6.5],zone:"core"},{id:"unit_217",type:"unit",position:[698.78,137.51],size:[7.3,8.1],zone:"core"},{id:"unit_218",type:"unit",position:[757.02,140.32],size:[2.4,2.4],zone:"core"},{id:"unit_219",type:"unit",position:[111.52,138.7],size:[4,4],zone:"core"},{id:"unit_220",type:"unit",position:[105.8,136.33],size:[7.3,7.3],zone:"core"},{id:"unit_221",type:"unit",position:[592.11,138.16],size:[2.7,3],zone:"core"},{id:"unit_222",type:"unit",position:[735.99,128.24],size:[21.8,21.8],zone:"core"},{id:"unit_223",type:"unit",position:[752.17,137.08],size:[4,4],zone:"core"},{id:"unit_224",type:"unit",position:[742.46,136.33],size:[4,4],zone:"core"},{id:"unit_225",type:"unit",position:[509.5,131.8],size:[10.5,6.5],zone:"core"},{id:"unit_226",type:"unit",position:[596.86,133.31],size:[2.4,3],zone:"core"},{id:"unit_227",type:"unit",position:[113.46,129.86],size:[8.1,8.9],zone:"core"},{id:"unit_228",type:"unit",position:[737.18,131.04],size:[6.5,6.5],zone:"core"},{id:"unit_229",type:"unit",position:[705.25,130.61],size:[2.4,2.4],zone:"core"},{id:"unit_230",type:"unit",position:[113.46,127.81],size:[6.5,6.5],zone:"core"},{id:"unit_231",type:"unit",position:[162.86,128.99],size:[4.9,4],zone:"core"},{id:"unit_232",type:"unit",position:[707.3,129.42],size:[3.2,3.2],zone:"core"},{id:"unit_233",type:"unit",position:[601.71,128.88],size:[2.4,3.8],zone:"core"},{id:"unit_234",type:"unit",position:[730.7,124.57],size:[6.5,6.5],zone:"core"},{id:"unit_235",type:"unit",position:[124.46,118.53],size:[13.8,13.8],zone:"core"},{id:"unit_236",type:"unit",position:[121.98,119.29],size:[10.5,10.5],zone:"core"},{id:"unit_237",type:"unit",position:[59.32,122.09],size:[3.2,3.2],zone:"core"},{id:"unit_238",type:"unit",position:[725.42,119.72],size:[4,3.2],zone:"core"},{id:"unit_239",type:"unit",position:[158.76,117.34],size:[3.2,3.2],zone:"core"},{id:"unit_240",type:"unit",position:[128.88,112.38],size:[3.2,3.2],zone:"core"},{id:"unit_241",type:"unit",position:[621.77,108.72],size:[2.2,3.8],zone:"core"},{id:"unit_242",type:"unit",position:[740.41,95.88],size:[9.7,10.5],zone:"core"},{id:"unit_243",type:"unit",position:[741.6,85.74],size:[12.1,11.3],zone:"core"},{id:"unit_244",type:"unit",position:[709.67,79.7],size:[12.9,15.4],zone:"core"},{id:"unit_245",type:"unit",position:[320.54,84.13],size:[3.2,3.2],zone:"core"},{id:"unit_246",type:"unit",position:[324.64,84.13],size:[3.2,3.2],zone:"core"},{id:"unit_247",type:"unit",position:[537.76,83.69],size:[2.4,4],zone:"core"},{id:"unit_248",type:"unit",position:[541.85,83.69],size:[4,4],zone:"core"},{id:"unit_249",type:"unit",position:[139.35,80.89],size:[4.9,4.9],zone:"core"},{id:"unit_250",type:"unit",position:[721.43,82.08],size:[2.4,2.4],zone:"core"},{id:"unit_251",type:"unit",position:[322.59,80.03],size:[7.3,3.2],zone:"core"},{id:"unit_252",type:"unit",position:[540.24,79.7],size:[7.3,2.4],zone:"core"},{id:"unit_253",type:"unit",position:[748.93,78.09],size:[2.4,2.4],zone:"core"},{id:"unit_254",type:"unit",position:[753.35,76.47],size:[11.3,5.7],zone:"core"},{id:"unit_255",type:"unit",position:[137.84,76.47],size:[3.2,2.4],zone:"core"},{id:"unit_256",type:"unit",position:[541.42,74.42],size:[4.9,6.5],zone:"core"},{id:"unit_257",type:"unit",position:[134.6,73.99],size:[3.2,2.4],zone:"core"},{id:"unit_258",type:"unit",position:[139.78,73.99],size:[4,2.4],zone:"core"},{id:"unit_259",type:"unit",position:[721.75,73.56],size:[3.2,3.2],zone:"core"},{id:"unit_260",type:"unit",position:[320.54,72.8],size:[3.2,3.2],zone:"core"},{id:"unit_261",type:"unit",position:[114.32,66.33],size:[11.3,8.1],zone:"core"},{id:"unit_262",type:"unit",position:[540.24,64.28],size:[7.3,4],zone:"core"},{id:"unit_263",type:"unit",position:[746.13,63.53],size:[4.9,2.4],zone:"core"},{id:"unit_264",type:"unit",position:[266.83,55.65],size:[3,3.5],zone:"core"},{id:"unit_265",type:"unit",position:[617.78,54.57],size:[3.2,3.5],zone:"core"},{id:"unit_266",type:"unit",position:[434.65,31.49],size:[17.8,17.8],zone:"core"},{id:"unit_267",type:"unit",position:[376.84,25.02],size:[15.4,16.2],zone:"core"},{id:"unit_268",type:"unit",position:[484.8,25.02],size:[16.2,16.2],zone:"core"},{id:"unit_269",type:"unit",position:[426.56,23.51],size:[17.8,17.8],zone:"core"},{id:"unit_270",type:"unit",position:[328.3,19.84],size:[21.8,12.1],zone:"core"},{id:"unit_271",type:"unit",position:[532.9,19.84],size:[21.8,12.1],zone:"core"},{id:"unit_272",type:"unit",position:[333.48,14.99],size:[6.5,2.4],zone:"core"},{id:"unit_273",type:"unit",position:[527.62,14.99],size:[6.5,2.4],zone:"core"}],Rg=[{id:"esc_0",type:"escalator",polygon:[[332.19,175.53],[359.96,175.53],[359.96,115.13],[332.19,115.13]],position:[346.07,145.33],rotation:0,direction:"unknown"},{id:"esc_1",type:"escalator",polygon:[[389.35,176.34],[406.07,176.34],[406.07,115.13],[389.35,115.13]],position:[397.71,145.74],rotation:0,direction:"unknown"},{id:"esc_2",type:"escalator",polygon:[[429.79,177.15],[445.7,177.15],[445.7,111.09],[429.79,111.09]],position:[437.75,144.12],rotation:0,direction:"unknown"}],Lg=[{id:"column_grid",type:"column_grid",count:50,columns:[[429.36,586.83],[430.98,360.34],[401.11,342.11],[415.67,342.11],[445.54,342.11],[235.23,328.41],[452.01,319.46],[266.83,308.24],[388.16,285.16],[355.81,281.93],[435.51,270.93],[361.09,264.46],[584.35,256.04],[355.81,251.94],[397.01,243.53],[323.77,240.62],[202.12,237.38],[596,237.06],[487.6,231.34],[559.97,229.73],[361.09,228.86],[611.42,222.39],[505.4,222.07],[764.25,210.31],[565.69,206.65],[361.09,199.42],[397.01,190.04],[543.47,186.8],[577.01,184],[469.38,170.3],[376.84,154.45],[422.14,154.88],[527.62,154.45],[331.97,149.27],[464.63,139.99],[487.6,139.99],[334.34,109.15],[504.64,106.77],[386.98,105.91],[470.24,104.73],[347.29,101.49],[358.61,101.49],[512.3,101.49],[536.14,95.02],[452.01,89.73],[739.98,76.47],[512.3,70.32],[435.08,51.77],[351.39,33.22],[385.68,27.5]]},{id:"atrium_1",type:"atrium_void",polygon:[[401.21,266.4],[455.14,266.4],[455.14,190.9],[401.21,190.9]]},{id:"atrium_2",type:"atrium_void",polygon:[[361.31,86.28],[501.52,86.28],[501.52,56.08],[361.31,56.08]]}],Pg=[{id:"green_0",color:"green",label:"green flow branch",polyline:[[429.79,468.08],[427.64,468.08],[425.48,468.08],[423.32,468.08],[421.17,468.08],[419.01,468.08],[416.85,468.08],[414.7,468.89],[413.08,470.24],[412.27,472.4],[412.27,474.55],[412.27,476.71],[412.27,478.87],[412.27,481.02],[412.27,483.18],[412.27,485.34],[412.27,487.5],[412.27,489.65],[412.27,491.81],[412,493.97],[412,496.12],[412,498.28],[411.73,500.44],[411.73,500.71]],source:"raster_traced"},{id:"green_1",color:"green",label:"green flow branch",polyline:[[430.33,378.03],[428.45,375.87],[426.29,373.71],[424.13,371.55],[421.98,369.4],[419.82,367.24],[417.66,365.08],[415.5,362.93],[413.35,360.77],[411.19,358.61],[409.03,356.45],[406.88,354.3],[404.72,352.14],[402.56,349.98],[400.4,347.83],[398.25,345.67],[396.09,343.51],[393.93,341.35],[391.78,339.2],[389.62,337.58],[387.46,336.77],[385.57,335.96]],source:"raster_traced"},{id:"green_2",color:"green",label:"green flow branch",polyline:[[125.11,93.56],[127.27,95.72],[129.42,97.88],[131.31,100.03],[133.47,102.19],[135.63,104.08],[137.78,106.24],[139.94,108.39],[142.1,110.55],[144.25,112.71],[146.41,114.86],[148.57,115.94],[150.72,115.67],[152.88,114.86],[155.04,112.98],[157.2,111.09],[159.35,110.28],[161.51,110.28],[163.67,111.09],[165.82,113.25],[167.98,115.4],[170.14,117.56],[172.3,119.72],[174.45,121.87],[176.61,124.03],[178.77,126.19],[180.92,128.35],[183.08,130.5],[185.24,132.66],[187.39,134.82],[189.55,136.97],[191.71,139.13],[193.87,141.29],[196.02,143.44],[198.18,145.6],[200.34,147.76],[202.49,149.92],[204.65,152.07],[206.81,154.23],[208.97,156.39],[211.12,158.54],[213.28,160.7],[215.44,162.86],[217.59,165.02],[219.75,167.17],[221.91,169.33],[224.06,171.49],[226.22,173.64],[228.38,175.8],[230.54,177.96],[232.69,180.11],[234.85,182.27],[237.01,184.43],[239.16,186.59],[241.32,188.74],[243.48,190.9],[245.64,193.06],[247.79,195.21],[249.95,197.37],[252.11,199.53],[254.26,201.69],[256.42,203.84],[258.58,206],[260.73,208.16],[262.89,210.31],[265.05,212.47],[267.21,214.63],[269.36,216.78],[271.52,218.94],[273.68,221.1],[275.83,223.26],[276.91,225.41],[277.72,227.57],[278.53,228.92]],source:"raster_traced"},{id:"green_3",color:"green",label:"green flow branch",polyline:[[430.6,513.65],[430.33,515.81],[430.33,517.96],[430.33,520.12],[430.33,522.28],[430.33,524.44],[430.33,526.59],[430.33,528.75],[430.33,530.91],[430.33,533.06],[430.33,535.22],[430.33,537.38],[430.33,539.53],[430.33,541.69],[430.33,543.85],[430.33,546.01],[430.33,548.16],[430.33,550.32],[430.33,552.48],[430.33,554.63],[430.33,556.79],[430.33,558.95],[430.33,561.11],[430.33,563.26],[430.33,565.42],[430.33,567.58],[430.33,569.73],[430.33,571.89],[430.33,574.05],[430.33,576.21],[430.33,578.36],[430.33,580.52],[430.33,582.68],[430.06,584.83],[428.99,586.99],[426.83,587.8],[424.67,587.8],[422.51,587.8],[420.36,587.8],[418.2,587.8],[416.04,588.07],[413.89,588.88],[412.81,590.77],[412.27,592.92],[412.27,595.08],[412.27,597.24],[412.27,599.39],[412.27,601.55],[412.27,603.71],[412.27,605.86],[412.27,608.02],[412.27,610.18],[412.27,612.34],[412.27,614.49],[412,616.65],[411.46,618.27]],source:"raster_traced"},{id:"green_4",color:"green",label:"green flow branch",polyline:[[351.6,293.36],[349.44,292.82],[347.29,292.01],[345.13,291.2],[342.97,290.39],[340.82,288.24],[338.66,286.08],[336.5,283.92],[334.34,281.77],[332.19,279.61],[330.03,277.45],[327.87,275.29],[325.72,273.14],[323.56,270.98],[321.4,268.82],[319.25,266.67],[317.09,264.51],[314.93,262.35],[312.77,260.2],[310.62,258.04],[308.46,255.88],[306.3,253.72],[304.15,251.57],[301.99,249.41],[299.83,247.25],[297.67,245.1],[295.52,242.94],[293.36,240.78],[291.2,238.62],[289.05,236.47],[286.89,234.31],[284.73,232.15],[282.58,230.27],[280.42,229.73],[278.53,228.92]],source:"raster_traced"},{id:"green_5",color:"green",label:"green flow branch",polyline:[[278.53,228.92],[276.37,231.08],[274.49,233.23],[272.33,235.12],[270.17,235.39],[268.01,235.39],[265.86,234.31],[263.7,232.15],[261.54,230],[259.39,228.11],[257.23,225.95],[255.34,223.8],[253.19,221.64],[251.03,219.48],[248.87,217.59],[246.71,215.44],[244.83,213.28]],source:"raster_traced"},{id:"green_6",color:"green",label:"green flow branch",polyline:[[352.41,60.4],[352.41,62.55],[352.41,64.71],[352.41,66.87],[352.41,69.03],[352.41,71.18],[352.41,73.34],[352.41,75.5],[352.41,77.65],[352.41,79.81],[352.41,81.97],[352.41,84.13],[352.41,86.28],[352.41,88.44],[352.41,90.6],[352.41,92.75],[352.41,94.91],[352.41,97.07],[352.14,99.22],[352.14,101.38],[352.14,103.54],[352.41,105.7],[352.95,107.85],[354.03,110.01],[355.65,112.17],[357.8,114.32],[359.96,116.21],[362.12,118.37],[364.27,120.53],[366.43,122.68],[367.51,124.84],[368.05,127],[368.05,129.15],[368.05,131.31],[368.32,133.47],[368.05,135.63],[367.78,137.78],[367.78,139.94],[367.78,142.1],[367.78,144.25],[367.78,146.41],[367.78,148.57],[367.78,150.72],[367.78,152.88],[367.78,155.04],[367.78,157.2],[367.78,159.35],[367.24,161.51],[367.78,163.67],[368.05,165.82],[368.05,167.98],[368.05,170.14],[367.51,172.3],[366.43,174.45],[364.27,176.61],[362.12,178.77],[360.23,180.92],[358.07,183.08],[355.92,185.24],[353.76,187.39],[353.22,189.55],[352.68,191.71],[352.68,193.87],[352.68,196.02],[352.68,198.18],[352.68,200.34],[352.41,202.49],[352.41,204.65],[352.41,206.81],[352.41,208.97],[352.41,211.12],[352.41,213.28],[352.41,215.44],[352.41,217.59],[352.41,219.75],[352.41,221.91],[352.41,224.06],[352.41,226.22],[352.41,228.38],[352.41,230.54],[352.41,232.69],[352.41,234.85],[352.41,237.01],[352.41,239.16],[352.41,241.32],[352.41,243.48],[352.41,245.64],[352.41,247.79],[352.41,249.95],[352.41,252.11],[352.41,254.26],[352.41,256.42],[352.41,258.58],[352.41,260.73],[352.41,262.89],[352.41,265.05],[352.41,267.21],[352.41,269.36],[352.41,271.52],[352.41,273.68],[352.41,275.83],[352.41,277.99],[352.41,280.15],[352.41,282.31],[352.41,284.46],[352.41,286.62],[352.41,288.78],[352.41,290.93],[352.14,293.09],[351.87,293.36]],source:"raster_traced"},{id:"green_7",color:"green",label:"green flow branch",polyline:[[385.31,335.96],[383.15,338.12],[381.26,340.28],[379.91,342.43],[379.1,344.59],[379.64,346.75],[380.99,348.9],[383.15,350.79],[384.77,352.95],[386.92,354.84],[388.54,356.99],[390.7,359.15],[392.85,360.77],[394.74,362.93],[396.63,365.08],[398.79,367.24],[400.94,369.4],[401.21,369.67]],source:"raster_traced"},{id:"green_8",color:"green",label:"green flow branch",polyline:[[430.87,513.65],[433.03,514.19],[435.19,514.19],[437.34,514.19],[439.5,514.19],[441.66,514.73],[443.55,516.08],[444.09,518.23],[444.09,520.39],[444.09,522.55],[444.09,524.71],[443.82,526.86],[443.82,529.02],[443.82,531.18],[443.82,533.33],[443.82,535.49],[443.82,537.65],[443.55,539.8],[443.01,541.42]],source:"raster_traced"},{id:"green_9",color:"green",label:"green flow branch",polyline:[[351.87,293.63],[352.41,295.79],[352.95,297.94],[353.76,300.1],[354.84,302.26],[356.99,304.42],[359.15,306.57],[361.31,308.73],[363.46,310.89],[365.62,313.04],[367.24,315.2],[367.78,317.36],[368.59,318.98]],source:"raster_traced"},{id:"green_10",color:"green",label:"green flow branch",polyline:[[430.06,432.22],[430.33,434.38],[430.33,436.54],[430.33,438.69],[430.33,440.85],[430.33,443.01],[430.33,445.16],[430.33,447.32],[430.33,449.48],[430.33,451.63],[430.33,453.79],[430.33,455.95],[430.33,458.11],[430.33,460.26],[430.33,462.42],[430.33,464.58],[430.33,466.73],[430.06,467.81]],source:"raster_traced"},{id:"green_11",color:"green",label:"green flow branch",polyline:[[368.59,319.25],[366.43,321.4],[364.27,323.56],[362.12,324.91],[359.96,325.72],[357.8,325.45],[355.92,324.37],[353.76,322.21],[351.6,320.05],[349.44,317.9],[347.29,315.74],[345.13,313.58],[342.97,311.43],[340.82,309.27],[338.66,307.38],[336.5,305.22],[334.61,303.07]],source:"raster_traced"},{id:"green_12",color:"green",label:"green flow branch",polyline:[[430.33,378.56],[430.33,380.72],[430.33,382.88],[430.33,385.04],[430.33,387.19],[430.33,389.35],[430.33,391.51],[430.33,393.66],[430.33,395.82],[430.33,397.98],[430.33,400.13],[430.33,402.29],[430.33,404.45],[430.33,406.61],[430.33,408.76],[430.33,410.92],[430.33,413.08],[430.33,415.23],[430.33,417.39],[430.33,419.55],[430.33,421.71],[430.33,423.86],[430.33,426.02],[430.33,428.18],[430.33,430.33],[430.06,431.95]],source:"raster_traced"},{id:"green_13",color:"green",label:"green flow branch",polyline:[[430.06,468.35],[430.33,470.51],[430.33,472.67],[430.33,474.82],[430.33,476.98],[430.33,479.14],[430.33,481.29],[430.33,483.45],[430.33,485.61],[430.33,487.77],[430.33,489.92],[430.33,492.08],[430.33,494.24],[430.33,496.39],[430.33,498.55],[430.33,500.71],[430.33,502.86],[430.33,505.02],[430.33,507.18],[430.33,509.34],[430.33,511.49],[430.6,513.38]],source:"raster_traced"},{id:"magenta_0",color:"magenta",label:"magenta flow branch",polyline:[[672.73,137.78],[674.89,138.59],[677.05,139.94],[679.2,142.1],[681.36,143.17],[683.52,143.71],[685.68,142.91],[687.83,141.56],[689.99,139.4],[692.15,137.24],[694.3,135.09],[696.46,132.93],[696.73,132.66]],source:"raster_traced"},{id:"magenta_1",color:"magenta",label:"magenta flow branch",polyline:[[672.46,137.78],[670.31,138.32],[668.15,139.4],[665.99,141.56],[664.37,143.44],[662.22,145.6],[660.06,147.76],[658.17,149.92],[656.29,152.07],[654.13,153.96],[652.24,155.58],[650.08,157.47],[648.47,159.62],[646.58,160.97],[644.69,163.13],[642.53,165.28],[640.38,167.17],[638.76,169.33],[636.87,171.49],[634.72,173.64],[632.56,175.53],[630.4,177.42],[628.24,179.58],[626.09,181.46],[623.93,183.62],[622.31,185.78],[620.42,187.93],[618.27,190.09],[616.11,191.71],[613.95,193.6],[612.61,195.75],[610.45,197.91],[608.29,199.53],[606.13,201.42],[604.79,203.57],[602.63,205.73],[600.47,207.35],[598.31,209.23],[596.97,211.39],[594.81,213.55],[592.65,215.44],[590.77,217.05],[589.42,218.94],[587.26,221.1],[585.1,222.99],[582.95,224.6],[581.33,226.76],[579.44,228.92],[577.28,230.81],[575.4,232.69],[573.51,234.58],[571.62,236.47],[569.73,238.62],[569.19,240.78],[568.92,242.94],[568.66,243.48]],source:"raster_traced"},{id:"magenta_2",color:"magenta",label:"magenta flow branch",polyline:[[509.07,293.63],[508.26,295.79],[507.72,297.94],[506.91,300.1],[506.1,302.26],[503.94,303.61],[502.06,305.76],[501.52,307.92],[501.79,310.08],[502.6,312.23],[504.48,314.39],[506.64,316.28],[508.8,317.09],[509.61,317.36]],source:"raster_traced"},{id:"magenta_3",color:"magenta",label:"magenta flow branch",polyline:[[509.34,293.36],[511.49,292.82],[513.65,292.01],[515.81,291.47],[517.96,289.86],[519.58,288.24],[521.47,286.35],[523.63,284.46],[525.24,282.58],[527.4,280.96],[529.29,279.07],[531.45,276.91],[533.06,274.76],[535.22,273.14],[536.57,270.98],[538.73,269.36],[540.88,267.48],[542.77,265.32],[544.66,263.43],[546.82,261.54],[548.97,259.39],[550.32,257.5],[552.21,255.88],[554.36,253.99],[556.52,251.84],[557.87,249.95],[559.76,248.33],[561.91,246.44],[564.07,244.83],[566.23,244.02],[568.39,243.75]],source:"raster_traced"},{id:"magenta_4",color:"magenta",label:"magenta flow branch",polyline:[[509.07,293.36],[508.53,291.2],[508.53,289.05],[508.53,286.89],[508.53,284.73],[508.53,282.58],[508.53,280.42],[508.53,278.26],[508.53,276.1],[508.53,273.95],[508.53,271.79],[508.53,269.63],[508.53,267.48],[508.53,265.32],[508.53,263.16],[508.53,261],[508.53,258.85],[508.53,256.69],[508.53,254.53],[508.53,252.38],[508.53,250.22],[508.53,248.06],[508.53,245.91],[508.53,243.75],[508.53,241.59],[508.53,239.43],[508.53,237.28],[508.53,235.12],[508.53,232.96],[508.53,230.81],[508.53,228.65],[508.53,226.49],[508.53,224.33],[508.53,222.18],[508.53,220.02],[508.53,217.86],[508.53,215.71],[508.53,213.55],[508.53,211.39],[508.53,209.23],[508.53,207.08],[508.53,204.92],[508.53,202.76],[508.53,200.61],[508.53,198.45],[508.53,196.29],[508.53,194.14],[508.53,191.98],[508.26,189.82],[507.72,187.66],[506.91,185.51],[504.75,183.62],[502.6,182.27],[501.25,180.11],[499.9,177.96],[497.74,176.61],[495.58,174.45],[494.51,172.3],[493.7,170.14],[493.16,167.98],[493.16,165.82],[493.16,163.67],[493.16,161.51],[493.16,159.35],[493.16,157.2],[493.16,155.04],[493.16,152.88],[493.16,150.72],[493.16,148.57],[493.16,146.41],[493.16,144.25],[493.16,142.1],[493.16,139.94],[493.16,137.78],[493.16,135.63],[492.89,133.47],[492.62,131.31],[492.62,129.15],[493.16,127],[493.97,124.84],[494.78,122.68],[496.66,120.53],[498.01,118.64],[500.17,116.48],[502.33,114.59],[504.48,112.71],[506.37,110.82],[507.18,108.66],[507.72,106.5],[508.53,104.35],[508.53,102.19],[508.53,100.03],[508.53,97.88],[508.53,95.72],[508.53,93.56],[508.53,91.41],[508.53,89.25],[508.53,87.09],[508.53,84.93],[508.53,82.78],[508.53,80.62],[508.53,78.46],[508.53,76.31],[508.53,74.15],[508.53,71.99],[508.53,69.83],[508.53,67.68],[508.53,65.52],[508.53,63.36],[508.53,61.21],[508.53,60.4]],source:"raster_traced"},{id:"green_kerb",color:"green",polyline:[[352.14,50.91],[352.14,30.18],[352.14,9.45]],source:"raster_traced"},{id:"magenta_kerb",color:"magenta",polyline:[[508.64,50.8],[508.64,30.12],[508.64,9.45]],source:"raster_traced"}],Dg=[{id:"entry_1",type:"entry_marker",position:[352.14,50.91],source:"raster_traced"},{id:"entry_2",type:"entry_marker",position:[508.64,50.8],source:"raster_traced"}],Ig=[{id:"portal_1",name:"MAIN PORTAL",position:[272.76,55.54]},{id:"portal_2",name:"MAIN PORTAL",position:[623.61,54.47]}],Ug=[{id:"roadway_slab",type:"roadway_slab",polygon:[[163.94,10.79],[166.09,10.79],[168.25,10.79],[170.41,10.79],[172.56,10.79],[174.72,10.79],[176.88,10.79],[179.04,10.79],[181.19,10.79],[183.35,10.79],[185.51,10.79],[187.66,10.79],[189.82,10.79],[191.98,10.79],[194.14,10.79],[196.29,10.79],[198.45,10.79],[200.61,10.79],[202.76,10.79],[204.92,10.79],[207.08,10.79],[209.23,10.79],[211.39,10.79],[213.55,10.79],[215.71,10.79],[217.86,10.79],[220.02,10.79],[222.18,10.79],[224.33,10.79],[226.49,10.79],[228.65,11.21],[230.81,11.63],[232.96,12.06],[235.12,12.48],[237.28,12.9],[239.43,13.33],[241.59,13.75],[243.75,13.75],[245.9,13.75],[248.06,13.75],[250.22,13.75],[252.38,13.75],[254.53,13.75],[256.69,13.75],[258.85,13.75],[261,13.75],[263.16,13.75],[265.32,13.75],[267.48,13.75],[269.63,13.75],[271.79,13.75],[273.95,13.75],[276.1,13.75],[278.26,13.75],[280.42,13.75],[282.57,13.75],[284.73,13.75],[286.89,13.75],[289.05,13.75],[291.2,13.75],[293.36,13.75],[295.52,13.75],[297.67,13.75],[299.83,13.75],[301.99,13.75],[304.15,13.75],[306.3,13.75],[308.46,13.75],[310.62,14.25],[312.77,14.25],[314.93,14.25],[317.09,14.25],[319.24,14.25],[321.4,14.25],[323.56,14.71],[325.72,14.68],[327.87,15.14],[330.03,15.6],[332.19,15.6],[334.34,15.37],[336.5,15.14],[338.66,14.44],[340.82,13.75],[342.97,13.06],[345.13,12.36],[347.29,12.13],[349.44,12.13],[351.6,12.13],[353.76,12.13],[355.91,12.13],[358.07,12.13],[360.23,12.13],[362.39,12.13],[364.54,12.13],[366.7,12.87],[368.86,13.56],[371.01,13.56],[373.17,13.56],[375.33,13.56],[377.49,13.56],[379.64,13.56],[381.8,12.83],[383.96,12.13],[386.11,12.13],[388.27,12.13],[390.43,12.13],[392.58,12.13],[394.74,12.13],[396.9,12.13],[399.06,12.87],[401.21,13.6],[403.37,14.33],[405.53,14.33],[407.68,14.33],[409.84,14.33],[412,14.33],[414.16,13.6],[416.31,12.87],[418.47,12.13],[420.63,12.87],[422.78,13.33],[424.94,13.79],[427.1,14.48],[429.25,14.48],[431.41,14.48],[433.57,14.48],[435.73,13.75],[437.88,13.29],[440.04,12.83],[442.2,12.13],[444.35,12.87],[446.51,13.56],[448.67,14.29],[450.83,14.29],[452.98,14.29],[455.14,14.29],[457.3,14.29],[459.45,13.56],[461.61,12.87],[463.77,12.13],[465.92,12.13],[468.08,12.13],[470.24,12.13],[472.4,12.13],[474.55,12.13],[476.71,12.13],[478.87,12.87],[481.02,13.56],[483.18,13.56],[485.34,13.56],[487.5,13.56],[489.65,13.56],[491.81,13.56],[493.97,12.83],[496.12,12.13],[498.28,12.13],[500.44,12.13],[502.59,12.13],[504.75,12.13],[506.91,12.13],[509.07,12.13],[511.22,12.13],[513.38,12.13],[515.54,12.36],[517.69,13.06],[519.85,13.75],[522.01,14.44],[524.17,15.14],[526.32,15.37],[528.48,15.6],[530.64,15.6],[532.79,15.14],[534.95,14.68],[537.11,14.33],[539.26,13.87],[541.42,13.87],[543.58,13.87],[545.74,13.87],[547.89,13.87],[550.05,13.87],[552.21,13.75],[554.36,13.75],[556.52,13.75],[558.68,13.75],[560.84,13.75],[562.99,13.75],[565.15,13.75],[567.31,13.75],[569.46,13.75],[571.62,13.75],[573.78,13.75],[575.94,13.75],[578.09,13.75],[580.25,13.75],[582.41,13.75],[584.56,13.75],[586.72,13.75],[588.88,13.75],[591.03,13.75],[593.19,13.75],[595.35,13.75],[597.51,13.75],[599.66,13.75],[601.82,13.75],[603.98,13.75],[606.13,13.75],[608.29,13.75],[610.45,13.75],[612.61,13.75],[614.76,13.75],[616.92,13.75],[619.08,13.75],[621.23,13.33],[623.39,12.9],[625.55,12.48],[627.7,12.06],[629.86,11.63],[632.02,11.21],[634.18,10.79],[636.33,10.79],[638.49,10.79],[640.65,10.79],[642.8,10.79],[644.96,10.79],[647.12,10.79],[649.28,10.79],[651.43,10.79],[653.59,10.79],[655.75,10.79],[657.9,10.79],[660.06,10.79],[662.22,10.79],[664.37,10.79],[666.53,10.79],[668.69,10.79],[670.85,10.79],[673,10.79],[675.16,10.79],[677.32,10.79],[679.47,10.79],[681.63,10.79],[683.79,10.79],[685.95,10.79],[688.1,10.79],[690.26,10.79],[692.42,10.79],[694.57,10.79],[696.73,10.79],[698.89,10.79],[701.04,10.79],[703.2,10.79],[705.36,10.79],[707.52,10.79],[709.67,10.79],[711.83,10.79],[713.99,10.79],[716.14,10.79],[718.3,10.79],[720.46,10.79],[722.62,10.79],[724.77,10.79],[726.93,10.79],[729.09,10.79],[731.24,10.79],[731.24,-70.27],[729.09,-69.3],[726.93,-67.68],[724.77,-65.57],[722.62,-65.74],[720.46,-66.06],[718.3,-66.55],[716.14,-66.71],[713.99,-67.03],[711.83,-64.93],[709.67,-62.82],[707.52,-60.56],[705.36,-58.46],[703.2,-56.19],[701.04,-54.09],[698.89,-51.99],[696.73,-49.88],[694.57,-48.1],[692.42,-46.48],[690.26,-44.87],[688.1,-43.57],[685.95,-42.44],[683.79,-41.31],[681.63,-40.5],[679.47,-39.85],[677.32,-39.04],[675.16,-38.56],[673,-38.23],[670.85,-37.91],[668.69,-37.75],[666.53,-37.91],[664.37,-38.07],[662.22,-38.23],[660.06,-38.56],[657.9,-38.88],[655.75,-39.2],[653.59,-39.69],[651.43,-40.18],[649.28,-40.66],[647.12,-41.31],[644.96,-42.12],[642.8,-42.76],[640.65,-43.41],[638.49,-43.9],[636.33,-44.22],[634.18,-44.22],[632.02,-44.22],[629.86,-44.22],[627.7,-44.22],[625.55,-44.22],[623.39,-44.22],[621.23,-44.22],[619.08,-44.22],[616.92,-44.22],[614.76,-44.22],[612.61,-44.22],[610.45,-44.22],[608.29,-44.22],[606.13,-44.22],[603.98,-44.22],[601.82,-44.22],[599.66,-44.22],[597.51,-44.22],[595.35,-44.22],[593.19,-44.22],[591.03,-44.22],[588.88,-44.22],[586.72,-44.22],[584.56,-44.22],[582.41,-44.22],[580.25,-44.22],[578.09,-44.22],[575.94,-44.22],[573.78,-44.22],[571.62,-44.22],[569.46,-44.22],[567.31,-44.22],[565.15,-44.22],[562.99,-44.22],[560.84,-44.22],[558.68,-44.22],[556.52,-44.22],[554.36,-44.22],[552.21,-44.22],[550.05,-44.22],[547.89,-44.22],[545.74,-44.22],[543.58,-44.22],[541.42,-44.22],[539.26,-44.22],[537.11,-44.22],[534.95,-44.22],[532.79,-44.22],[530.64,-44.22],[528.48,-44.22],[526.32,-44.22],[524.17,-44.22],[522.01,-44.22],[519.85,-44.22],[517.69,-44.22],[515.54,-44.22],[513.38,-44.22],[511.22,-44.22],[509.07,-44.22],[506.91,-44.22],[504.75,-44.22],[502.59,-44.22],[500.44,-44.22],[498.28,-44.22],[496.12,-44.22],[493.97,-44.22],[491.81,-44.22],[489.65,-44.22],[487.5,-44.22],[485.34,-44.22],[483.18,-44.22],[481.02,-44.22],[478.87,-44.22],[476.71,-44.22],[474.55,-44.22],[472.4,-44.22],[470.24,-44.22],[468.08,-44.22],[465.92,-44.22],[463.77,-44.22],[461.61,-44.22],[459.45,-44.22],[457.3,-44.22],[455.14,-44.22],[452.98,-44.22],[450.83,-44.22],[448.67,-44.22],[446.51,-44.22],[444.35,-44.22],[442.2,-44.22],[440.04,-44.22],[437.88,-44.22],[435.73,-44.22],[433.57,-44.22],[431.41,-44.22],[429.25,-44.22],[427.1,-44.22],[424.94,-44.22],[422.78,-44.22],[420.63,-44.22],[418.47,-44.22],[416.31,-44.22],[414.16,-44.22],[412,-44.22],[409.84,-44.22],[407.68,-44.22],[405.53,-44.22],[403.37,-44.22],[401.21,-44.22],[399.06,-44.22],[396.9,-44.22],[394.74,-44.22],[392.58,-44.22],[390.43,-44.22],[388.27,-44.22],[386.11,-44.22],[383.96,-44.22],[381.8,-44.22],[379.64,-44.22],[377.49,-44.22],[375.33,-44.22],[373.17,-44.22],[371.01,-44.22],[368.86,-44.22],[366.7,-44.22],[364.54,-44.22],[362.39,-44.22],[360.23,-44.22],[358.07,-44.22],[355.91,-44.22],[353.76,-44.22],[351.6,-44.22],[349.44,-44.22],[347.29,-44.22],[345.13,-44.22],[342.97,-44.22],[340.82,-44.22],[338.66,-44.22],[336.5,-44.22],[334.34,-44.22],[332.19,-44.22],[330.03,-44.22],[327.87,-44.22],[325.72,-44.22],[323.56,-44.22],[321.4,-44.22],[319.24,-44.22],[317.09,-44.22],[314.93,-44.22],[312.77,-44.22],[310.62,-44.22],[308.46,-44.22],[306.3,-44.22],[304.15,-44.22],[301.99,-44.22],[299.83,-44.22],[297.67,-44.22],[295.52,-44.22],[293.36,-44.22],[291.2,-44.22],[289.05,-44.22],[286.89,-44.22],[284.73,-44.22],[282.57,-44.22],[280.42,-44.22],[278.26,-44.22],[276.1,-44.22],[273.95,-44.22],[271.79,-44.22],[269.63,-44.22],[267.48,-44.22],[265.32,-44.22],[263.16,-44.22],[261,-44.22],[258.85,-44.22],[256.69,-44.22],[254.53,-44.22],[252.38,-44.22],[250.22,-44.22],[248.06,-44.22],[245.9,-44.22],[243.75,-44.22],[241.59,-44.22],[239.43,-44.22],[237.28,-44.22],[235.12,-44.22],[232.96,-44.22],[230.81,-44.22],[228.65,-44.22],[226.49,-44.22],[224.33,-44.06],[222.18,-43.73],[220.02,-43.25],[217.86,-42.6],[215.71,-41.95],[213.55,-41.31],[211.39,-40.66],[209.23,-40.18],[207.08,-39.69],[204.92,-39.2],[202.76,-38.72],[200.61,-38.4],[198.45,-38.07],[196.29,-37.91],[194.14,-37.75],[191.98,-37.91],[189.82,-38.07],[187.66,-38.4],[185.51,-38.72],[183.35,-39.2],[181.19,-39.85],[179.04,-40.66],[176.88,-41.47],[174.72,-42.6],[172.56,-43.9],[170.41,-45.19],[168.25,-46.81],[166.09,-48.26],[163.94,-48.91]],provenance:"traced"},{id:"kerb_edge",type:"kerb_edge",polyline:[[163.94,10.79],[166.09,10.79],[168.25,10.79],[170.41,10.79],[172.56,10.79],[174.72,10.79],[176.88,10.79],[179.04,10.79],[181.19,10.79],[183.35,10.79],[185.51,10.79],[187.66,10.79],[189.82,10.79],[191.98,10.79],[194.14,10.79],[196.29,10.79],[198.45,10.79],[200.61,10.79],[202.76,10.79],[204.92,10.79],[207.08,10.79],[209.23,10.79],[211.39,10.79],[213.55,10.79],[215.71,10.79],[217.86,10.79],[220.02,10.79],[222.18,10.79],[224.33,10.79],[226.49,10.79],[228.65,11.21],[230.81,11.63],[232.96,12.06],[235.12,12.48],[237.28,12.9],[239.43,13.33],[241.59,13.75],[243.75,13.75],[245.9,13.75],[248.06,13.75],[250.22,13.75],[252.38,13.75],[254.53,13.75],[256.69,13.75],[258.85,13.75],[261,13.75],[263.16,13.75],[265.32,13.75],[267.48,13.75],[269.63,13.75],[271.79,13.75],[273.95,13.75],[276.1,13.75],[278.26,13.75],[280.42,13.75],[282.57,13.75],[284.73,13.75],[286.89,13.75],[289.05,13.75],[291.2,13.75],[293.36,13.75],[295.52,13.75],[297.67,13.75],[299.83,13.75],[301.99,13.75],[304.15,13.75],[306.3,13.75],[308.46,13.75],[310.62,14.25],[312.77,14.25],[314.93,14.25],[317.09,14.25],[319.24,14.25],[321.4,14.25],[323.56,14.71],[325.72,14.68],[327.87,15.14],[330.03,15.6],[332.19,15.6],[334.34,15.37],[336.5,15.14],[338.66,14.44],[340.82,13.75],[342.97,13.06],[345.13,12.36],[347.29,12.13],[349.44,12.13],[351.6,12.13],[353.76,12.13],[355.91,12.13],[358.07,12.13],[360.23,12.13],[362.39,12.13],[364.54,12.13],[366.7,12.87],[368.86,13.56],[371.01,13.56],[373.17,13.56],[375.33,13.56],[377.49,13.56],[379.64,13.56],[381.8,12.83],[383.96,12.13],[386.11,12.13],[388.27,12.13],[390.43,12.13],[392.58,12.13],[394.74,12.13],[396.9,12.13],[399.06,12.87],[401.21,13.6],[403.37,14.33],[405.53,14.33],[407.68,14.33],[409.84,14.33],[412,14.33],[414.16,13.6],[416.31,12.87],[418.47,12.13],[420.63,12.87],[422.78,13.33],[424.94,13.79],[427.1,14.48],[429.25,14.48],[431.41,14.48],[433.57,14.48],[435.73,13.75],[437.88,13.29],[440.04,12.83],[442.2,12.13],[444.35,12.87],[446.51,13.56],[448.67,14.29],[450.83,14.29],[452.98,14.29],[455.14,14.29],[457.3,14.29],[459.45,13.56],[461.61,12.87],[463.77,12.13],[465.92,12.13],[468.08,12.13],[470.24,12.13],[472.4,12.13],[474.55,12.13],[476.71,12.13],[478.87,12.87],[481.02,13.56],[483.18,13.56],[485.34,13.56],[487.5,13.56],[489.65,13.56],[491.81,13.56],[493.97,12.83],[496.12,12.13],[498.28,12.13],[500.44,12.13],[502.59,12.13],[504.75,12.13],[506.91,12.13],[509.07,12.13],[511.22,12.13],[513.38,12.13],[515.54,12.36],[517.69,13.06],[519.85,13.75],[522.01,14.44],[524.17,15.14],[526.32,15.37],[528.48,15.6],[530.64,15.6],[532.79,15.14],[534.95,14.68],[537.11,14.33],[539.26,13.87],[541.42,13.87],[543.58,13.87],[545.74,13.87],[547.89,13.87],[550.05,13.87],[552.21,13.75],[554.36,13.75],[556.52,13.75],[558.68,13.75],[560.84,13.75],[562.99,13.75],[565.15,13.75],[567.31,13.75],[569.46,13.75],[571.62,13.75],[573.78,13.75],[575.94,13.75],[578.09,13.75],[580.25,13.75],[582.41,13.75],[584.56,13.75],[586.72,13.75],[588.88,13.75],[591.03,13.75],[593.19,13.75],[595.35,13.75],[597.51,13.75],[599.66,13.75],[601.82,13.75],[603.98,13.75],[606.13,13.75],[608.29,13.75],[610.45,13.75],[612.61,13.75],[614.76,13.75],[616.92,13.75],[619.08,13.75],[621.23,13.33],[623.39,12.9],[625.55,12.48],[627.7,12.06],[629.86,11.63],[632.02,11.21],[634.18,10.79],[636.33,10.79],[638.49,10.79],[640.65,10.79],[642.8,10.79],[644.96,10.79],[647.12,10.79],[649.28,10.79],[651.43,10.79],[653.59,10.79],[655.75,10.79],[657.9,10.79],[660.06,10.79],[662.22,10.79],[664.37,10.79],[666.53,10.79],[668.69,10.79],[670.85,10.79],[673,10.79],[675.16,10.79],[677.32,10.79],[679.47,10.79],[681.63,10.79],[683.79,10.79],[685.95,10.79],[688.1,10.79],[690.26,10.79],[692.42,10.79],[694.57,10.79],[696.73,10.79],[698.89,10.79],[701.04,10.79],[703.2,10.79],[705.36,10.79],[707.52,10.79],[709.67,10.79],[711.83,10.79],[713.99,10.79],[716.14,10.79],[718.3,10.79],[720.46,10.79],[722.62,10.79],[724.77,10.79],[726.93,10.79],[729.09,10.79],[731.24,10.79]],provenance:"traced"},{id:"ramp_w",type:"ramp",polyline:[[163.94,-48.91],[166.09,-48.26],[168.25,-46.81],[170.41,-45.19],[172.56,-43.9],[174.72,-42.6],[176.88,-41.47],[179.04,-40.66],[181.19,-39.85],[183.35,-39.2],[185.51,-38.72],[187.66,-38.4],[189.82,-38.07],[191.98,-37.91]],provenance:"traced"},{id:"ramp_e",type:"ramp",polyline:[[703.2,-56.19],[705.36,-58.46],[707.52,-60.56],[709.67,-62.82],[711.83,-64.93],[713.99,-67.03],[716.14,-66.71],[718.3,-66.55],[720.46,-66.06],[722.62,-65.74],[724.77,-65.57],[726.93,-67.68],[729.09,-69.3],[731.24,-70.27]],provenance:"traced"},{id:"median_0",type:"median_island",polygon:[[183.35,-36.4],[215.17,-36.4],[215.17,-40.71],[183.35,-40.71]],provenance:"traced"},{id:"median_1",type:"median_island",polygon:[[218.67,-26.69],[298.48,-26.69],[298.48,-31.28],[218.67,-31.28]],provenance:"traced"},{id:"median_2",type:"median_island",polygon:[[308.46,-26.69],[417.39,-26.69],[417.39,-31.28],[308.46,-31.28]],provenance:"traced"},{id:"median_3",type:"median_island",polygon:[[316.55,-8.63],[544.39,-8.63],[544.39,-10.25],[316.55,-10.25]],provenance:"traced"},{id:"median_4",type:"median_island",polygon:[[428.99,-26.69],[551.67,-26.69],[551.67,-31.28],[428.99,-31.28]],provenance:"traced"},{id:"median_5",type:"median_island",polygon:[[562.45,-26.69],[642.26,-26.69],[642.26,-31.28],[562.45,-31.28]],provenance:"traced"},{id:"median_6",type:"median_island",polygon:[[644.96,-37.21],[685.14,-37.21],[685.14,-40.71],[644.96,-40.71]],provenance:"traced"},{id:"canopy_col_0",type:"canopy_column",polygon:[[378.43,19.14]],provenance:"traced"},{id:"canopy_col_1",type:"canopy_column",polygon:[[435.86,19.55]],provenance:"traced"},{id:"canopy_col_2",type:"canopy_column",polygon:[[483.59,19.14]],provenance:"traced"},{id:"canopy_col_3",type:"canopy_column",polygon:[[424.54,19.82]],provenance:"traced"},{id:"canopy_col_4",type:"canopy_column",polygon:[[425.35,19.01]],provenance:"traced"},{id:"canopy_col_5",type:"canopy_column",polygon:[[426.15,18.2]],provenance:"traced"},{id:"canopy_col_6",type:"canopy_column",polygon:[[435.05,18.2]],provenance:"traced"},{id:"canopy_col_7",type:"canopy_column",polygon:[[376,17.39]],provenance:"traced"},{id:"canopy_col_8",type:"canopy_column",polygon:[[426.96,17.39]],provenance:"traced"},{id:"canopy_col_9",type:"canopy_column",polygon:[[434.24,17.39]],provenance:"traced"},{id:"canopy_col_10",type:"canopy_column",polygon:[[486.01,17.39]],provenance:"traced"},{id:"canopy_col_11",type:"canopy_column",polygon:[[427.77,16.58]],provenance:"traced"},{id:"canopy_col_12",type:"canopy_column",polygon:[[433.43,16.58]],provenance:"traced"},{id:"canopy_col_13",type:"canopy_column",polygon:[[428.58,15.77]],provenance:"traced"},{id:"canopy_col_14",type:"canopy_column",polygon:[[432.63,15.77]],provenance:"traced"},{id:"canopy_col_15",type:"canopy_column",polygon:[[429.39,14.96]],provenance:"traced"},{id:"canopy_col_16",type:"canopy_column",polygon:[[431.82,14.96]],provenance:"traced"},{id:"canopy_col_17",type:"canopy_column",polygon:[[370.74,4.04]],provenance:"traced"},{id:"canopy_col_18",type:"canopy_column",polygon:[[436.27,4.04]],provenance:"traced"},{id:"face_wall",type:"face_wall",polyline:[[314.93,58.24],[763.6,58.24]],provenance:"reconstructed"},{id:"bay_0",type:"dropoff_bay",polygon:[[346.75,13.76],[370.48,13.76],[370.48,5.13],[346.75,5.13]],provenance:"reconstructed"},{id:"bay_1",type:"dropoff_bay",polygon:[[416.85,13.76],[440.58,13.76],[440.58,5.13],[416.85,5.13]],provenance:"reconstructed"},{id:"bay_2",type:"dropoff_bay",polygon:[[486.96,13.76],[510.68,13.76],[510.68,5.13],[486.96,5.13]],provenance:"reconstructed"},{id:"bay_3",type:"dropoff_bay",polygon:[[557.06,13.76],[580.79,13.76],[580.79,5.13],[557.06,5.13]],provenance:"reconstructed"},{id:"bay_4",type:"dropoff_bay",polygon:[[627.17,13.76],[650.89,13.76],[650.89,5.13],[627.17,5.13]],provenance:"reconstructed"},{id:"bay_5",type:"dropoff_bay",polygon:[[697.27,13.76],[721,13.76],[721,5.13],[697.27,5.13]],provenance:"reconstructed"}],zg=[{id:"kerb_dep",lane:"kerb",direction:"eastbound",width_m:3.5,centreline:[[163.94,7.55],[166.09,7.55],[168.25,7.55],[170.41,7.55],[172.56,7.55],[174.72,7.55],[176.88,7.55],[179.04,7.55],[181.19,7.55],[183.35,7.55],[185.51,7.55],[187.66,7.55],[189.82,7.55],[191.98,7.55],[194.14,7.55],[196.29,7.55],[198.45,7.55],[200.61,7.55],[202.76,7.55],[204.92,7.55],[207.08,7.55],[209.23,7.55],[211.39,7.55],[213.55,7.55],[215.71,7.55],[217.86,7.55],[220.02,7.55],[222.18,7.55],[224.33,7.55],[226.49,7.55],[228.65,7.97],[230.81,8.4],[232.96,8.82],[235.12,9.24],[237.28,9.67],[239.43,10.09],[241.59,10.52],[243.75,10.52],[245.9,10.52],[248.06,10.52],[250.22,10.52],[252.38,10.52],[254.53,10.52],[256.69,10.52],[258.85,10.52],[261,10.52],[263.16,10.52],[265.32,10.52],[267.48,10.52],[269.63,10.52],[271.79,10.52],[273.95,10.52],[276.1,10.52],[278.26,10.52],[280.42,10.52],[282.57,10.52],[284.73,10.52],[286.89,10.52],[289.05,10.52],[291.2,10.52],[293.36,10.52],[295.52,10.52],[297.67,10.52],[299.83,10.52],[301.99,10.52],[304.15,10.52],[306.3,10.52],[308.46,10.52],[310.62,11.02],[312.77,11.02],[314.93,11.02],[317.09,11.02],[319.24,11.02],[321.4,11.02],[323.56,11.48],[325.72,11.44],[327.87,11.9],[330.03,12.36],[332.19,12.36],[334.34,12.13],[336.5,11.9],[338.66,11.21],[340.82,10.52],[342.97,9.82],[345.13,9.13],[347.29,8.9],[349.44,8.9],[351.6,8.9],[353.76,8.9],[355.91,8.9],[358.07,8.9],[360.23,8.9],[362.39,8.9],[364.54,8.9],[366.7,9.63],[368.86,10.32],[371.01,10.32],[373.17,10.32],[375.33,10.32],[377.49,10.32],[379.64,10.32],[381.8,9.59],[383.96,8.9],[386.11,8.9],[388.27,8.9],[390.43,8.9],[392.58,8.9],[394.74,8.9],[396.9,8.9],[399.06,9.63],[401.21,10.36],[403.37,11.09],[405.53,11.09],[407.68,11.09],[409.84,11.09],[412,11.09],[414.16,10.36],[416.31,9.63],[418.47,8.9],[420.63,9.63],[422.78,10.09],[424.94,10.55],[427.1,11.25],[429.25,11.25],[431.41,11.25],[433.57,11.25],[435.73,10.52],[437.88,10.05],[440.04,9.59],[442.2,8.9],[444.35,9.63],[446.51,10.32],[448.67,11.05],[450.83,11.05],[452.98,11.05],[455.14,11.05],[457.3,11.05],[459.45,10.32],[461.61,9.63],[463.77,8.9],[465.92,8.9],[468.08,8.9],[470.24,8.9],[472.4,8.9],[474.55,8.9],[476.71,8.9],[478.87,9.63],[481.02,10.32],[483.18,10.32],[485.34,10.32],[487.5,10.32],[489.65,10.32],[491.81,10.32],[493.97,9.59],[496.12,8.9],[498.28,8.9],[500.44,8.9],[502.59,8.9],[504.75,8.9],[506.91,8.9],[509.07,8.9],[511.22,8.9],[513.38,8.9],[515.54,9.13],[517.69,9.82],[519.85,10.52],[522.01,11.21],[524.17,11.9],[526.32,12.13],[528.48,12.36],[530.64,12.36],[532.79,11.9],[534.95,11.44],[537.11,11.09],[539.26,10.63],[541.42,10.63],[543.58,10.63],[545.74,10.63],[547.89,10.63],[550.05,10.63],[552.21,10.52],[554.36,10.52],[556.52,10.52],[558.68,10.52],[560.84,10.52],[562.99,10.52],[565.15,10.52],[567.31,10.52],[569.46,10.52],[571.62,10.52],[573.78,10.52],[575.94,10.52],[578.09,10.52],[580.25,10.52],[582.41,10.52],[584.56,10.52],[586.72,10.52],[588.88,10.52],[591.03,10.52],[593.19,10.52],[595.35,10.52],[597.51,10.52],[599.66,10.52],[601.82,10.52],[603.98,10.52],[606.13,10.52],[608.29,10.52],[610.45,10.52],[612.61,10.52],[614.76,10.52],[616.92,10.52],[619.08,10.52],[621.23,10.09],[623.39,9.67],[625.55,9.24],[627.7,8.82],[629.86,8.4],[632.02,7.97],[634.18,7.55],[636.33,7.55],[638.49,7.55],[640.65,7.55],[642.8,7.55],[644.96,7.55],[647.12,7.55],[649.28,7.55],[651.43,7.55],[653.59,7.55],[655.75,7.55],[657.9,7.55],[660.06,7.55],[662.22,7.55],[664.37,7.55],[666.53,7.55],[668.69,7.55],[670.85,7.55],[673,7.55],[675.16,7.55],[677.32,7.55],[679.47,7.55],[681.63,7.55],[683.79,7.55],[685.95,7.55],[688.1,7.55],[690.26,7.55],[692.42,7.55],[694.57,7.55],[696.73,7.55],[698.89,7.55],[701.04,7.55],[703.2,7.55],[705.36,7.55],[707.52,7.55],[709.67,7.55],[711.83,7.55],[713.99,7.55],[716.14,7.55],[718.3,7.55],[720.46,7.55],[722.62,7.55],[724.77,7.55],[726.93,7.55],[729.09,7.55],[731.24,7.55]],derivation:"kerb edge offset -8pt (toward the face): innermost lane at the drop-off bays / under the canopy columns"},{id:"through_e",lane:"departures",direction:"eastbound",width_m:3.5,centreline:[[163.94,-5.39],[166.09,-5.39],[168.25,-5.39],[170.41,-5.39],[172.56,-5.39],[174.72,-5.39],[176.88,-5.39],[179.04,-5.39],[181.19,-5.39],[183.35,-5.39],[185.51,-5.39],[187.66,-5.39],[189.82,-5.39],[191.98,-5.39],[194.14,-5.39],[196.29,-5.39],[198.45,-5.39],[200.61,-5.39],[202.76,-5.39],[204.92,-5.39],[207.08,-5.39],[209.23,-5.39],[211.39,-5.39],[213.55,-5.39],[215.71,-5.39],[217.86,-5.39],[220.02,-5.39],[222.18,-5.39],[224.33,-5.39],[226.49,-5.39],[228.65,-4.97],[230.81,-4.55],[232.96,-4.12],[235.12,-3.7],[237.28,-3.27],[239.43,-2.85],[241.59,-2.43],[243.75,-2.43],[245.9,-2.43],[248.06,-2.43],[250.22,-2.43],[252.38,-2.43],[254.53,-2.43],[256.69,-2.43],[258.85,-2.43],[261,-2.43],[263.16,-2.43],[265.32,-2.43],[267.48,-2.43],[269.63,-2.43],[271.79,-2.43],[273.95,-2.43],[276.1,-2.43],[278.26,-2.43],[280.42,-2.43],[282.57,-2.43],[284.73,-2.43],[286.89,-2.43],[289.05,-2.43],[291.2,-2.43],[293.36,-2.43],[295.52,-2.43],[297.67,-2.43],[299.83,-2.43],[301.99,-2.43],[304.15,-2.43],[306.3,-2.43],[308.46,-2.43],[310.62,-1.93],[312.77,-1.93],[314.93,-1.93],[317.09,-1.93],[319.24,-1.93],[321.4,-1.93],[323.56,-1.46],[325.72,-1.5],[327.87,-1.04],[330.03,-.58],[332.19,-.58],[334.34,-.81],[336.5,-1.04],[338.66,-1.73],[340.82,-2.43],[342.97,-3.12],[345.13,-3.81],[347.29,-4.04],[349.44,-4.04],[351.6,-4.04],[353.76,-4.04],[355.91,-4.04],[358.07,-4.04],[360.23,-4.04],[362.39,-4.04],[364.54,-4.04],[366.7,-3.31],[368.86,-2.62],[371.01,-2.62],[373.17,-2.62],[375.33,-2.62],[377.49,-2.62],[379.64,-2.62],[381.8,-3.35],[383.96,-4.04],[386.11,-4.04],[388.27,-4.04],[390.43,-4.04],[392.58,-4.04],[394.74,-4.04],[396.9,-4.04],[399.06,-3.31],[401.21,-2.58],[403.37,-1.85],[405.53,-1.85],[407.68,-1.85],[409.84,-1.85],[412,-1.85],[414.16,-2.58],[416.31,-3.31],[418.47,-4.04],[420.63,-3.31],[422.78,-2.85],[424.94,-2.39],[427.1,-1.69],[429.25,-1.69],[431.41,-1.69],[433.57,-1.69],[435.73,-2.43],[437.88,-2.89],[440.04,-3.35],[442.2,-4.04],[444.35,-3.31],[446.51,-2.62],[448.67,-1.89],[450.83,-1.89],[452.98,-1.89],[455.14,-1.89],[457.3,-1.89],[459.45,-2.62],[461.61,-3.31],[463.77,-4.04],[465.92,-4.04],[468.08,-4.04],[470.24,-4.04],[472.4,-4.04],[474.55,-4.04],[476.71,-4.04],[478.87,-3.31],[481.02,-2.62],[483.18,-2.62],[485.34,-2.62],[487.5,-2.62],[489.65,-2.62],[491.81,-2.62],[493.97,-3.35],[496.12,-4.04],[498.28,-4.04],[500.44,-4.04],[502.59,-4.04],[504.75,-4.04],[506.91,-4.04],[509.07,-4.04],[511.22,-4.04],[513.38,-4.04],[515.54,-3.81],[517.69,-3.12],[519.85,-2.43],[522.01,-1.73],[524.17,-1.04],[526.32,-.81],[528.48,-.58],[530.64,-.58],[532.79,-1.04],[534.95,-1.5],[537.11,-1.85],[539.26,-2.31],[541.42,-2.31],[543.58,-2.31],[545.74,-2.31],[547.89,-2.31],[550.05,-2.31],[552.21,-2.43],[554.36,-2.43],[556.52,-2.43],[558.68,-2.43],[560.84,-2.43],[562.99,-2.43],[565.15,-2.43],[567.31,-2.43],[569.46,-2.43],[571.62,-2.43],[573.78,-2.43],[575.94,-2.43],[578.09,-2.43],[580.25,-2.43],[582.41,-2.43],[584.56,-2.43],[586.72,-2.43],[588.88,-2.43],[591.03,-2.43],[593.19,-2.43],[595.35,-2.43],[597.51,-2.43],[599.66,-2.43],[601.82,-2.43],[603.98,-2.43],[606.13,-2.43],[608.29,-2.43],[610.45,-2.43],[612.61,-2.43],[614.76,-2.43],[616.92,-2.43],[619.08,-2.43],[621.23,-2.85],[623.39,-3.27],[625.55,-3.7],[627.7,-4.12],[629.86,-4.55],[632.02,-4.97],[634.18,-5.39],[636.33,-5.39],[638.49,-5.39],[640.65,-5.39],[642.8,-5.39],[644.96,-5.39],[647.12,-5.39],[649.28,-5.39],[651.43,-5.39],[653.59,-5.39],[655.75,-5.39],[657.9,-5.39],[660.06,-5.39],[662.22,-5.39],[664.37,-5.39],[666.53,-5.39],[668.69,-5.39],[670.85,-5.39],[673,-5.39],[675.16,-5.39],[677.32,-5.39],[679.47,-5.39],[681.63,-5.39],[683.79,-5.39],[685.95,-5.39],[688.1,-5.39],[690.26,-5.39],[692.42,-5.39],[694.57,-5.39],[696.73,-5.39],[698.89,-5.39],[701.04,-5.39],[703.2,-5.39],[705.36,-5.39],[707.52,-5.39],[709.67,-5.39],[711.83,-5.39],[713.99,-5.39],[716.14,-5.39],[718.3,-5.39],[720.46,-5.39],[722.62,-5.39],[724.77,-5.39],[726.93,-5.39],[729.09,-5.39],[731.24,-5.39]],derivation:"kerb edge offset +10pt out into the deck"},{id:"through_w",lane:"bypass",direction:"westbound",width_m:3.5,centreline:[[163.94,-22.65],[166.09,-22.65],[168.25,-22.65],[170.41,-22.65],[172.56,-22.65],[174.72,-22.65],[176.88,-22.65],[179.04,-22.65],[181.19,-22.65],[183.35,-22.65],[185.51,-22.65],[187.66,-22.65],[189.82,-22.65],[191.98,-22.65],[194.14,-22.65],[196.29,-22.65],[198.45,-22.65],[200.61,-22.65],[202.76,-22.65],[204.92,-22.65],[207.08,-22.65],[209.23,-22.65],[211.39,-22.65],[213.55,-22.65],[215.71,-22.65],[217.86,-22.65],[220.02,-22.65],[222.18,-22.65],[224.33,-22.65],[226.49,-22.65],[228.65,-22.23],[230.81,-21.8],[232.96,-21.38],[235.12,-20.95],[237.28,-20.53],[239.43,-20.11],[241.59,-19.68],[243.75,-19.68],[245.9,-19.68],[248.06,-19.68],[250.22,-19.68],[252.38,-19.68],[254.53,-19.68],[256.69,-19.68],[258.85,-19.68],[261,-19.68],[263.16,-19.68],[265.32,-19.68],[267.48,-19.68],[269.63,-19.68],[271.79,-19.68],[273.95,-19.68],[276.1,-19.68],[278.26,-19.68],[280.42,-19.68],[282.57,-19.68],[284.73,-19.68],[286.89,-19.68],[289.05,-19.68],[291.2,-19.68],[293.36,-19.68],[295.52,-19.68],[297.67,-19.68],[299.83,-19.68],[301.99,-19.68],[304.15,-19.68],[306.3,-19.68],[308.46,-19.68],[310.62,-19.18],[312.77,-19.18],[314.93,-19.18],[317.09,-19.18],[319.24,-19.18],[321.4,-19.18],[323.56,-18.72],[325.72,-18.76],[327.87,-18.3],[330.03,-17.83],[332.19,-17.83],[334.34,-18.07],[336.5,-18.3],[338.66,-18.99],[340.82,-19.68],[342.97,-20.38],[345.13,-21.07],[347.29,-21.3],[349.44,-21.3],[351.6,-21.3],[353.76,-21.3],[355.91,-21.3],[358.07,-21.3],[360.23,-21.3],[362.39,-21.3],[364.54,-21.3],[366.7,-20.57],[368.86,-19.88],[371.01,-19.88],[373.17,-19.88],[375.33,-19.88],[377.49,-19.88],[379.64,-19.88],[381.8,-20.61],[383.96,-21.3],[386.11,-21.3],[388.27,-21.3],[390.43,-21.3],[392.58,-21.3],[394.74,-21.3],[396.9,-21.3],[399.06,-20.57],[401.21,-19.84],[403.37,-19.11],[405.53,-19.11],[407.68,-19.11],[409.84,-19.11],[412,-19.11],[414.16,-19.84],[416.31,-20.57],[418.47,-21.3],[420.63,-20.57],[422.78,-20.11],[424.94,-19.64],[427.1,-18.95],[429.25,-18.95],[431.41,-18.95],[433.57,-18.95],[435.73,-19.68],[437.88,-20.15],[440.04,-20.61],[442.2,-21.3],[444.35,-20.57],[446.51,-19.88],[448.67,-19.14],[450.83,-19.14],[452.98,-19.14],[455.14,-19.14],[457.3,-19.14],[459.45,-19.88],[461.61,-20.57],[463.77,-21.3],[465.92,-21.3],[468.08,-21.3],[470.24,-21.3],[472.4,-21.3],[474.55,-21.3],[476.71,-21.3],[478.87,-20.57],[481.02,-19.88],[483.18,-19.88],[485.34,-19.88],[487.5,-19.88],[489.65,-19.88],[491.81,-19.88],[493.97,-20.61],[496.12,-21.3],[498.28,-21.3],[500.44,-21.3],[502.59,-21.3],[504.75,-21.3],[506.91,-21.3],[509.07,-21.3],[511.22,-21.3],[513.38,-21.3],[515.54,-21.07],[517.69,-20.38],[519.85,-19.68],[522.01,-18.99],[524.17,-18.3],[526.32,-18.07],[528.48,-17.83],[530.64,-17.83],[532.79,-18.3],[534.95,-18.76],[537.11,-19.11],[539.26,-19.57],[541.42,-19.57],[543.58,-19.57],[545.74,-19.57],[547.89,-19.57],[550.05,-19.57],[552.21,-19.68],[554.36,-19.68],[556.52,-19.68],[558.68,-19.68],[560.84,-19.68],[562.99,-19.68],[565.15,-19.68],[567.31,-19.68],[569.46,-19.68],[571.62,-19.68],[573.78,-19.68],[575.94,-19.68],[578.09,-19.68],[580.25,-19.68],[582.41,-19.68],[584.56,-19.68],[586.72,-19.68],[588.88,-19.68],[591.03,-19.68],[593.19,-19.68],[595.35,-19.68],[597.51,-19.68],[599.66,-19.68],[601.82,-19.68],[603.98,-19.68],[606.13,-19.68],[608.29,-19.68],[610.45,-19.68],[612.61,-19.68],[614.76,-19.68],[616.92,-19.68],[619.08,-19.68],[621.23,-20.11],[623.39,-20.53],[625.55,-20.95],[627.7,-21.38],[629.86,-21.8],[632.02,-22.23],[634.18,-22.65],[636.33,-22.65],[638.49,-22.65],[640.65,-22.65],[642.8,-22.65],[644.96,-22.65],[647.12,-22.65],[649.28,-22.65],[651.43,-22.65],[653.59,-22.65],[655.75,-22.65],[657.9,-22.65],[660.06,-22.65],[662.22,-22.65],[664.37,-22.65],[666.53,-22.65],[668.69,-22.65],[670.85,-22.65],[673,-22.65],[675.16,-22.65],[677.32,-22.65],[679.47,-22.65],[681.63,-22.65],[683.79,-22.65],[685.95,-22.65],[688.1,-22.65],[690.26,-22.65],[692.42,-22.65],[694.57,-22.65],[696.73,-22.65],[698.89,-22.65],[701.04,-22.65],[703.2,-22.65],[705.36,-22.65],[707.52,-22.65],[709.67,-22.65],[711.83,-22.65],[713.99,-22.65],[716.14,-22.65],[718.3,-22.65],[720.46,-22.65],[722.62,-22.65],[724.77,-22.65],[726.93,-22.65],[729.09,-22.65],[731.24,-22.65]],derivation:"kerb edge offset +28pt; outer through lane between the median rows"}],Ng=[{id:"CHK-G1",type:"checkin",route:"green",position:[322.06,188.17],world:[-102.9,185],along_m:127.8,offset_m:-31.5,orient:0,source:"derived",derivation:"route_stationed",length:44,counters:8},{id:"CHK-G2",type:"checkin",route:"green",position:[343.06,188.17],world:[-81.9,185],along_m:127.8,offset_m:-10.5,orient:0,source:"derived",derivation:"route_stationed",length:44,counters:8},{id:"CHK-G3",type:"checkin",route:"green",position:[364.06,188.17],world:[-60.9,185],along_m:127.8,offset_m:10.5,orient:0,source:"derived",derivation:"route_stationed",length:44,counters:8},{id:"CHK-G4",type:"checkin",route:"green",position:[385.06,188.17],world:[-39.9,185],along_m:127.8,offset_m:31.5,orient:0,source:"derived",derivation:"route_stationed",length:44,counters:8},{id:"CHK-M1",type:"checkin",route:"magenta",position:[486.85,188.17],world:[61.9,185],along_m:127.8,offset_m:-21,orient:0,source:"derived",derivation:"route_stationed",length:44,counters:8},{id:"CHK-M2",type:"checkin",route:"magenta",position:[507.85,188.17],world:[82.9,185],along_m:127.8,offset_m:0,orient:0,source:"derived",derivation:"route_stationed",length:44,counters:8},{id:"CHK-M3",type:"checkin",route:"magenta",position:[528.85,188.17],world:[103.9,185],along_m:127.8,offset_m:21,orient:0,source:"derived",derivation:"route_stationed",length:44,counters:8},{id:"SEC-G1",type:"security",route:"green",position:[346.41,243.17],world:[-78.5,130],along_m:182.8,offset_m:-6,orient:0,source:"derived",derivation:"route_stationed"},{id:"SEC-G2",type:"security",route:"green",position:[350.41,243.17],world:[-74.5,130],along_m:182.8,offset_m:-2,orient:0,source:"derived",derivation:"route_stationed"},{id:"SEC-G3",type:"security",route:"green",position:[354.41,243.17],world:[-70.5,130],along_m:182.8,offset_m:2,orient:0,source:"derived",derivation:"route_stationed"},{id:"SEC-G4",type:"security",route:"green",position:[358.41,243.17],world:[-66.5,130],along_m:182.8,offset_m:6,orient:0,source:"derived",derivation:"route_stationed"},{id:"SEC-M1",type:"security",route:"magenta",position:[504.53,243.17],world:[79.6,130],along_m:182.8,offset_m:-4,orient:0,source:"derived",derivation:"route_stationed"},{id:"SEC-M2",type:"security",route:"magenta",position:[508.53,243.17],world:[83.6,130],along_m:182.8,offset_m:0,orient:0,source:"derived",derivation:"route_stationed"},{id:"SEC-M3",type:"security",route:"magenta",position:[512.53,243.17],world:[87.6,130],along_m:182.8,offset_m:4,orient:0,source:"derived",derivation:"route_stationed"},{id:"IMM-G1",type:"immigration",route:"green",position:[342.41,265.17],world:[-82.5,108],along_m:204.8,offset_m:-10,orient:0,source:"derived",derivation:"route_stationed"},{id:"IMM-G2",type:"immigration",route:"green",position:[347.41,265.17],world:[-77.5,108],along_m:204.8,offset_m:-5,orient:0,source:"derived",derivation:"route_stationed"},{id:"IMM-G3",type:"immigration",route:"green",position:[352.41,265.17],world:[-72.5,108],along_m:204.8,offset_m:0,orient:0,source:"derived",derivation:"route_stationed"},{id:"IMM-G4",type:"immigration",route:"green",position:[357.41,265.17],world:[-67.5,108],along_m:204.8,offset_m:5,orient:0,source:"derived",derivation:"route_stationed"},{id:"IMM-G5",type:"immigration",route:"green",position:[362.41,265.17],world:[-62.5,108],along_m:204.8,offset_m:10,orient:0,source:"derived",derivation:"route_stationed"},{id:"IMM-M1",type:"immigration",route:"magenta",position:[501.03,265.17],world:[76.1,108],along_m:204.8,offset_m:-7.5,orient:0,source:"derived",derivation:"route_stationed"},{id:"IMM-M2",type:"immigration",route:"magenta",position:[506.03,265.17],world:[81.1,108],along_m:204.8,offset_m:-2.5,orient:0,source:"derived",derivation:"route_stationed"},{id:"IMM-M3",type:"immigration",route:"magenta",position:[511.03,265.17],world:[86.1,108],along_m:204.8,offset_m:2.5,orient:0,source:"derived",derivation:"route_stationed"},{id:"IMM-M4",type:"immigration",route:"magenta",position:[516.03,265.17],world:[91.1,108],along_m:204.8,offset_m:7.5,orient:0,source:"derived",derivation:"route_stationed"}],$e={meta:bg,building_outline:Eg,zones:wg,gates:Tg,stands:Ag,fixtures:Cg,circulation:Rg,structural:Lg,flow_paths:Pg,entries:Dg,portals:Ig,landside:Ug,road_network:zg,processing:Ng},Md=$e.meta,qt=Md.bbox[2],Yt=Md.bbox[3];function ot(n,e,t=0){return new P(n-qt/2,t,-(e-Yt/2))}function rn(n,e){return[n-qt/2,-(e-Yt/2)]}const jn={ground:2764083,slab:4014408,wall:4869975,roof:7041664,green:2278750,magenta:15235577,accent:3718648},Wr={vacant:6583435,arriving:3718648,boarding:2278750,departing:16096779},Sd=1200,jl=Math.PI/2+.18,qo=42*Math.PI/180,Ba=new P(Math.cos(qo)*Math.cos(jl),Math.sin(qo),Math.cos(qo)*Math.sin(jl));function bd(){return N.viewSize?N.viewSize():{w:window.innerWidth,h:window.innerHeight}}function Og(){const{w:n,h:e}=bd(),t=Math.max(qt,Yt)*.62,i=n/e,s=new Ca(-t*i,t*i,t,-t,-4e3,14e3);s.userData.halfH=t;const r=new P(0,0,0);s.position.copy(r).addScaledVector(Ba,Sd),s.lookAt(r);const o=new Sg(s,N.renderer.domElement);return o.enableDamping=!0,o.dampingFactor=.08,o.target.copy(r),o.minPolarAngle=.1,o.maxPolarAngle=1.5,o.minZoom=.04,o.maxZoom=250,o.screenSpacePanning=!0,o.zoomToCursor=!0,o.mouseButtons={LEFT:Cn.ROTATE,MIDDLE:Cn.PAN,RIGHT:Cn.PAN},N.camera=s,N.controls=o,Ed(t),{camera:s,controls:o}}function Ed(n){const e=N.camera,{w:t,h:i}=bd(),s=t/i;e.userData.halfH=n,e.left=-n*s,e.right=n*s,e.top=n,e.bottom=-n,e.updateProjectionMatrix()}let Ot=null;function cs({target:n,dir:e=Ba,halfH:t,dur:i=1200}){const s=N.camera,r=N.controls,o=n instanceof P?n:new P(...n),a=o.clone().addScaledVector(e,Sd);Ot={t0:performance.now(),dur:i,p0:s.position.clone(),p1:a,q0:r.target.clone(),q1:o.clone(),h0:s.userData.halfH,h1:t??s.userData.halfH,z0:s.zoom,z1:1},r.enabled=!1}function Fg(){if(!Ot)return;const n=Math.min(1,(performance.now()-Ot.t0)/Ot.dur),e=n<.5?2*n*n:1-Math.pow(-2*n+2,2)/2;N.camera.position.lerpVectors(Ot.p0,Ot.p1,e),N.controls.target.lerpVectors(Ot.q0,Ot.q1,e),N.camera.zoom=Ot.z0+(Ot.z1-Ot.z0)*e,Ed(Ot.h0+(Ot.h1-Ot.h0)*e),n>=1&&(Ot=null,N.controls.enabled=!0)}function wd(){cs({target:[0,0,0],dir:Ba,halfH:Math.max(qt,Yt)*.62})}function kg(n){n.background=new Je(1447965),n.fog=new La(1447965,Math.max(qt,Yt)*2.2,Math.max(qt,Yt)*4.5),n.add(new ug(12375039,1711138,.75)),n.add(new pg(16777215,.15));const e=new fg(16773853,1.05);e.position.set(qt*.5,Math.max(qt,Yt)*.9,Yt*.35),e.castShadow=!0,e.shadow.mapSize.set(2048,2048);const t=Math.max(qt,Yt)*.62,i=e.shadow.camera;i.left=-t,i.right=t,i.top=t,i.bottom=-t,i.near=1,i.far=Math.max(qt,Yt)*3,e.shadow.bias=-5e-4,n.add(e)}function Kl(n){const e=new za;return n.forEach(([t,i],s)=>{const[r,o]=rn(t,i);s===0?e.moveTo(r,-o):e.lineTo(r,-o)}),e.closePath(),e}function Bg(){const n=$e.building_outline&&$e.building_outline.length>3?$e.building_outline:null,e=new tt;if(n){const a=new Fs(Kl(n),{depth:.4,bevelEnabled:!1});a.rotateX(-Math.PI/2);const c=new Fe(a,new Be({color:jn.slab,roughness:.9,metalness:.05}));c.receiveShadow=!0,e.add(c)}const t=new tt;if(n){const a=new Fs(Kl(n),{depth:.4,bevelEnabled:!1});a.rotateX(-Math.PI/2);const c=new Fe(a,new Be({color:jn.roof,transparent:!0,opacity:.32,roughness:.25,metalness:.2,side:Ht}));c.position.y=5.2,t.add(c)}const i=new tt,s=new Fe(new Gs(qt*3,Yt*3),new Be({color:jn.ground,roughness:1}));s.rotation.x=-Math.PI/2,s.position.y=-.06,s.receiveShadow=!0,i.add(s);const r=new tt,o=new _g(Math.max(qt,Yt)*1.6,48,2896187,2303791);return o.position.y=-.04,r.add(o),{floorPlan:e,roof:t,ground:i,grid:r}}const Zl=4.5;function Hg(){const n=new tt,e=$e.building_outline&&$e.building_outline.length>3?$e.building_outline:[];if(e.length){const s=[];for(let d=0;d<e.length;d++){const f=rn(e[d][0],e[d][1]),p=rn(e[(d+1)%e.length][0],e[(d+1)%e.length][1]),_=Math.hypot(p[0]-f[0],p[1]-f[1]);_>.3&&_<120&&s.push([f,p,_])}const r=new jt(new et(1,Zl,.6),new Be({color:jn.wall,roughness:.8,metalness:.08}),s.length);r.castShadow=!0,r.receiveShadow=!0;const o=new at,a=new Un,c=new P(0,1,0),l=new P,u=new P;s.forEach(([d,f,p],_)=>{l.set((d[0]+f[0])/2,Zl/2,(d[1]+f[1])/2),a.setFromAxisAngle(c,Math.atan2(-(f[1]-d[1]),f[0]-d[0])),u.set(p,1,1),o.compose(l,a,u),r.setMatrixAt(_,o)}),r.instanceMatrix.needsUpdate=!0,n.add(r)}const t=new Be({color:5659492,roughness:.6,metalness:.2}),i=new Be({color:3817287,roughness:.7});for(const s of $e.portals){const r=ot(s.position[0],s.position[1],0),o=new Fe(new Pt(20,20,1.2,3),t);o.position.set(r.x,7,r.z),o.rotation.y=Math.PI/6,o.castShadow=!0,n.add(o);for(const[a,c]of[[-12,0],[12,0],[0,10]]){const l=new Fe(new Pt(.8,.8,7,8),i);l.position.set(r.x+a,3.5,r.z+c),n.add(l)}}return n}function Gg(){const n=new tt,e=Object.fromEntries($e.stands.map(t=>[t.gate_id,t]));for(const t of $e.gates){const i=new tt;i.position.copy(ot(t.position[0],t.position[1],0));const s=new Be({color:Wr.vacant,emissive:Wr.vacant,emissiveIntensity:.5,roughness:.5}),r=new Fe(new Pt(.9,1.1,3,12),s);r.position.y=1.5,r.castShadow=!0;const o=new Fe(new Oa(2.2,3,28),new Qn({color:3718648,transparent:!0,opacity:.35,side:Ht}));o.rotation.x=-Math.PI/2,o.position.y=.05,i.add(r,o),i.userData={kind:"gate",id:t.id,pier:t.pier,gate:t,stand:e[t.id],mat:s,ring:o},i.userData.pickMesh=r,r.userData=i.userData,n.add(i),N.gateMeshes.push(i)}return n}function Vg(n,e){const t=Wr[e]??Wr.vacant;n.userData.mat.color.setHex(t),n.userData.mat.emissive.setHex(t),n.userData.occ=e}const Jl={"777-300ER":{L:73.9,W:64.8},narrowbody:{L:38,W:34}};function Wg(n){const{L:e,W:t}=Jl[n]||Jl.narrowbody,i=new tt,s=new Be({color:14146530,roughness:.4,metalness:.25}),r=new Be({color:2764856,roughness:.5,metalness:.5}),o=new Be({color:jn.accent,roughness:.4,metalness:.3,emissive:jn.accent,emissiveIntensity:.15}),a=t*.045,c=a+e*.03+1.2,l=new Fe(new Pt(a,a,e*.78,16),s);l.rotation.x=Math.PI/2,l.position.y=c,l.castShadow=!0,i.add(l);const u=new Fe(new Us(a,e*.14,16),s);u.rotation.x=-Math.PI/2,u.position.set(0,c,e*.46),i.add(u);const d=new Fe(new Us(a,e*.16,16),s);d.rotation.x=Math.PI/2,d.position.set(0,c,-e*.45),i.add(d);const f=e*.16;for(const g of[-1,1]){const m=new Fe(new et(t/2,.5,f),s);m.position.set(g*t/4,c-a*.4,e*.03),m.rotation.y=g*.18,m.castShadow=!0,i.add(m);const h=new Fe(new Pt(a*.55,a*.55,f*.9,12),r);h.rotation.x=Math.PI/2,h.position.set(g*t/3.4,c-a*.9,e*.06),i.add(h)}const p=new Fe(new et(t*.34,.4,f*.6),s);p.position.set(0,c,-e*.42),i.add(p);const _=new Fe(new et(.5,e*.14,f*.7),o);return _.position.set(0,c+e*.07,-e*.42),i.add(_),i}function $g(){const n=new tt;for(const e of $e.stands){const t=e.aircraft_footprint,i=t.reduce((c,l)=>c+l[0],0)/t.length,s=t.reduce((c,l)=>c+l[1],0)/t.length,r=t[0][0]-t[3][0],o=t[0][1]-t[3][1],a=Wg(e.type);a.position.copy(ot(i,s,0)),a.rotation.y=Math.atan2(r,-o),a.userData={kind:"aircraft",gate_id:e.gate_id,type:e.type},a.traverse(c=>{c.isMesh&&(c.userData=a.userData)}),n.add(a),N.aircraftMeshes.push(a)}return n}const En=3.2,Er=new Be({color:5791078,roughness:.6,metalness:.3}),Xg=new Be({color:7041664,transparent:!0,opacity:.35,roughness:.1,metalness:.3,side:2}),Ql=new Be({color:3356220,roughness:.8}),qg=new Be({color:4869975,roughness:.6,metalness:.3});function Yg(){const n=new tt,e=Object.fromEntries($e.stands.map(t=>[t.gate_id,t]));for(const t of $e.gates){const i=e[t.id];if(!i)continue;const s=i.aircraft_footprint,r=s.reduce((U,M)=>U+M[0],0)/s.length,o=s.reduce((U,M)=>U+M[1],0)/s.length;let a=s[0][0]-s[3][0],c=s[0][1]-s[3][1];const l=Math.hypot(a,c)||1;a/=l,c/=l;const u=(i.type==="777-300ER"?73.9:38)*.28,[d,f]=rn(t.position[0],t.position[1]),[p,_]=rn(r-a*u,o-c*u),g=Math.hypot(p-d,_-f);if(g<2)continue;const m=Math.atan2(-(_-f),p-d),h=new tt;h.position.set(d,0,f),h.rotation.y=m;const y=new Fe(new Pt(1.75,1.75,En+.6,12),Er);y.position.set(0,(En+.6)/2,0),y.castShadow=!0,h.add(y);const v=new Fe(new et(g*.55,2.6,2.9),Er);v.position.set(g*.3,En,0),v.castShadow=!0,h.add(v);const x=new Fe(new et(g*.5,2.3,2.55),Er);x.position.set(g*.72,En,0),h.add(x);for(const U of[-1,1]){const M=new Fe(new et(g*.95,.7,.06),Xg);M.position.set(g*.5,En+.2,U*1.35),h.add(M)}const C=new Fe(new Pt(.25,.25,En,6),qg);C.position.set(g*.72,En/2,0),h.add(C),h.add(new Fe(new et(1.4,.5,2.2),Ql).translateX(g*.72).translateY(.25));const w=new Fe(new et(2.2,2.8,3.4),Er);w.position.set(g-.4,En,0),w.rotation.y=.12,h.add(w);const S=new Fe(new Pt(1.5,1.5,.8,8),Ql);S.rotation.z=Math.PI/2,S.position.set(g+.6,En,0),h.add(S),h.userData={kind:"jetbridge",gateId:t.id,aircraft:i.type},n.add(h)}return n}function $r(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Dt;let l=0;for(let u=0;u<n.length;++u){const d=n[u];let f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0;const d=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let _=0;_<p.count;++_)d.push(p.getX(_)+u);u+=n[f].attributes.position.count}c.setIndex(d)}for(const u in r){const d=eu(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in o){const d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){const p=[];for(let g=0;g<o[u].length;++g)p.push(o[u][g][f]);const _=eu(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(_)}}return c}function eu(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.array.length}const o=new e(r);let a=0;for(let l=0;l<n.length;++l)o.set(n[l].array,a),a+=n[l].array.length;const c=new Kt(o,t,i);return s!==void 0&&(c.gpuType=s),c}function jg(){const n=new et(1,.3,1);n.translate(0,.15,0);const e=new Pt(.3,.34,3.9,10);e.translate(0,.3+1.95,0);const t=new Pt(.7,.32,.6,10);return t.translate(0,4.2+.3,0),$r([n,e,t],!1)}function Kg(){const n=new tt,e=($e.structural||[]).find(r=>r.type==="column_grid"),t=e?e.columns:[];if(!t.length)return n;const i=new jt(jg(),new Be({color:4738389,roughness:.75,metalness:.15}),t.length);i.castShadow=!0;const s=new ht;return t.forEach((r,o)=>{s.position.copy(ot(r[0],r[1],0)),s.updateMatrix(),i.setMatrixAt(o,s.matrix)}),i.instanceMatrix.needsUpdate=!0,n.add(i),n}const Zg={south_pier:1.2,east_concourse:2.8,north_concourse:2.8,main_terminal_core:1.3},Jg={south_pier:5527903,east_concourse:4869975,north_concourse:4869975,main_terminal_core:5988456};function Qg(){const n=$e.fixtures||[],e=new tt;if(!n.length)return e;const t=new et(1,1,1);t.translate(0,.5,0);const i=new jt(t,new Be({roughness:.7,metalness:.1}),n.length);i.castShadow=!0,i.receiveShadow=!0,i.instanceColor=new fa(new Float32Array(n.length*3),3);const s=new ht,r=new Je;return n.forEach((o,a)=>{const c=Zg[o.zone]??1.3,l=ot(o.position[0],o.position[1],0);s.position.set(l.x,0,l.z),s.scale.set(Math.max(1.5,o.size[0]),c,Math.max(1.5,o.size[1])),s.updateMatrix(),i.setMatrixAt(a,s.matrix),r.setHex(Jg[o.zone]??4869975),i.setColorAt(a,r)}),i.instanceMatrix.needsUpdate=!0,i.userData={kind:"fixtures",units:n},N.fixtureMesh=i,e.add(i),e}const Td=new Be({color:8226192,transparent:!0,opacity:.4,roughness:.1,metalness:.3,side:Ht}),Ad=new Be({color:3093306,roughness:.5,metalness:.4}),Cd=[];function e3(){const n=new tt,e=t3();for(const t of $e.circulation||[]){const i=t.polygon,s=(i[0][0]+i[2][0])/2,r=(i[0][1]+i[2][1])/2,o=Math.max(2.4,Math.abs(i[1][0]-i[0][0])),a=Math.max(6,Math.abs(i[2][1]-i[1][1])),c=1.2,l=new tt;l.position.copy(ot(s,r,0));const u=new Fe(new et(o,.5,Math.hypot(a,c)),new Be({color:5264733,roughness:.7,metalness:.2}));u.rotation.x=-Math.atan2(c,a),u.position.set(0,c/2+.3,0),u.castShadow=!0,l.add(u);const d=Math.max(12,Math.round(a/.8)),f=new jt(new et(o*.82,.18,a/d*.9),new Be({color:6975610,roughness:.6,metalness:.4,map:e}),d),p=new ht;for(let g=0;g<d;g++){const m=g/(d-1);p.position.set(0,.6+m*c,-a/2+m*a),p.updateMatrix(),f.setMatrixAt(g,p.matrix)}f.instanceMatrix.needsUpdate=!0,l.add(f),Cd.push(f.material);for(const g of[-1,1]){const m=new Fe(new et(.08,1,Math.hypot(a,c)),Td);m.rotation.x=-Math.atan2(c,a),m.position.set(g*o/2,c/2+1,0),l.add(m);const h=new Fe(new et(.16,.12,Math.hypot(a,c)),Ad);h.rotation.x=-Math.atan2(c,a),h.position.set(g*o/2,c/2+1.55,0),l.add(h)}for(const[g,m]of[[-a/2-.6,.55],[a/2+.6,c+.55]]){const h=new Fe(new et(o,.4,1.2),new Be({color:5659492,roughness:.6}));h.position.set(0,m,g),h.castShadow=!0,l.add(h)}const _=new Fe(new Us(.5,.9,3),new Be({color:2278750,emissive:2278750,emissiveIntensity:.8}));_.rotation.x=-Math.PI/2,_.position.set(0,c+.8,a/2+.6),l.add(_),l.userData={kind:"escalator",id:t.id},n.add(l)}return n}function t3(){const n=document.createElement("canvas");n.width=8,n.height=32;const e=n.getContext("2d");for(let i=0;i<32;i++)e.fillStyle=i%4<2?"#5a606a":"#4a4f57",e.fillRect(0,i,8,1);const t=new hd(n);return t.wrapT=Ls,t.repeat.set(1,6),t}function n3(){const n=new tt;for(const e of $e.structural||[]){if(e.type!=="atrium_void")continue;const t=e.polygon,i=(t[0][0]+t[2][0])/2,s=(t[0][1]+t[2][1])/2,r=Math.abs(t[1][0]-t[0][0]),o=Math.abs(t[2][1]-t[1][1]),a=ot(i,s,0),c=new Fe(new et(r,1.4,o),new Be({color:856085,roughness:1}));c.position.set(a.x,-.5,a.z),c.userData={kind:"atrium",id:e.id},n.add(c);for(const[u,d,f]of[[0,-o/2,r],[0,o/2,r],[-r/2,0,o],[r/2,0,o]]){const p=Math.abs(d)>0,_=new Fe(new et(p?f:.08,1.1,p?.08:f),Td);_.position.set(a.x+u,.55,a.z+d),n.add(_);const g=new Fe(new et(p?f:.14,.12,p?.14:f),Ad);g.position.set(a.x+u,1.15,a.z+d),n.add(g)}const l=new dd(new W2(new et(r,.06,o)),new Pa({color:3718648,transparent:!0,opacity:.8}));l.position.set(a.x,.05,a.z),n.add(l)}return n}const gt={plinth:new Be({color:5198940,roughness:.8}),counter:new Be({color:5988456,roughness:.6,metalness:.15}),fin:new Be({color:4014666,roughness:.7}),belt:new Be({color:2829876,roughness:.9}),spine:new Be({color:4606803,roughness:.6}),glass:new Be({color:8226192,transparent:!0,opacity:.4,roughness:.1,metalness:.3,side:2}),rail:new Be({color:3093306,roughness:.5,metalness:.4}),seat:new Be({color:5527903,roughness:.7}),shell:new Be({color:4869975,roughness:.7}),table:new Be({color:7035453,roughness:.6}),dark:new Be({color:2764083,roughness:.8}),frame:new Be({color:5922921,roughness:.5,metalness:.4})};function ls(n,e=.7){return new Be({color:n,emissive:n,emissiveIntensity:e})}function dt(n,e,t,i,s=0,r=0,o=0){const a=new Fe(new et(n,e,t),i);return a.position.set(s,r+e/2,o),a.castShadow=!0,a}function i3(n,e,t){const i=new tt,s=6;i.add(dt(s,.15,n,gt.plinth,0,0,0));for(const l of[-1,1])i.add(dt(.7,1.1,n,gt.counter,l*(s/2-.4),.15,0)),i.add(dt(.35,.15,n,gt.belt,l*(s/2+.1),.9,0));const r=dt(.35,2.4,n,gt.spine,0,.15,0);i.add(r);const o=dt(.4,.18,n,ls(3718648,.5),0,1.9,0);i.add(o);for(let l=0;l<e;l++){const u=-n/2+(l+.5)*(n/e);for(const d of[-1,1])i.add(dt(.08,1.4,.7,gt.fin,d*(s/2-.4),.15,u))}const a=new jt(new Pt(.05,.05,1,6),gt.frame,10),c=new ht;for(let l=0;l<10;l++)c.position.set(l%2?1.6:-1.6,.5,n/2+1.5+l*1.4),c.updateMatrix(),a.setMatrixAt(l,c.matrix);return a.instanceMatrix.needsUpdate=!0,i.add(a),i.userData={kind:"checkin",id:t,counters:e,queueMat:o.material,provenance:"reconstructed"},i}function s3(n){const e=new tt;e.add(dt(1.2,.9,3,gt.table,0,0,1.6)),e.add(dt(1.2,.9,3,gt.table,0,0,-1.6)),e.add(dt(1.6,.25,1.6,gt.frame,0,1.4,0));for(const i of[-1,1])e.add(dt(.15,1.4,1.6,gt.frame,i*.8,0,0));e.add(dt(1.5,1.3,1.5,gt.dark,0,.05,0)),e.add(dt(1.4,.05,.05,ls(2282478,.9),0,.9,0));for(const i of[-1,1])e.add(dt(.12,2.1,.12,gt.frame,i*.55,0,3.4));e.add(dt(1.1,.12,.12,gt.frame,0,2.1,3.4));for(const i of[-1,1])e.add(dt(.08,.9,6,gt.fin,i*.9,0,0));const t=dt(.35,.35,.35,ls(2278750,1),0,2,0);return e.add(t),e.userData={kind:"security",id:n,light:t,provenance:"reconstructed"},e}function r3(n){const e=new tt;e.add(dt(2.2,1.1,1.2,gt.counter,0,0,0));const t=dt(.8,.5,.06,gt.dark,0,1.1,.3);return t.rotation.x=-.3,e.add(t),e.add(dt(2.2,2.2,.15,gt.spine,0,0,-.9)),e.add(dt(2,.12,.05,ls(2278750,.6),0,1.9,-.83)),e.userData={kind:"immigration",id:n,provenance:"reconstructed"},e}function o3(n,e,t){const i=new tt,s=Math.max(2,Math.floor(e/3)),r=Math.max(3,Math.floor(n/1.2)),o=a3(),a=new jt(o,gt.seat,s*r),c=new ht;let l=0;for(let u=0;u<s;u++)for(let d=0;d<r;d++)c.position.set(-n/2+(d+.5)*(n/r),0,-e/2+(u+.6)*(e/s)),c.rotation.y=u%2?Math.PI:0,c.updateMatrix(),a.setMatrixAt(l++,c.matrix);return a.instanceMatrix.needsUpdate=!0,i.add(a),i.add(dt(2.4,1.1,.7,gt.counter,0,0,e/2-.4)),i.add(dt(2.4,1.4,.12,gt.spine,0,1.1,e/2-.1)),i.add(dt(2,.9,.06,ls(3718648,.5),0,1.3,e/2)),i.userData={kind:"holdroom",gateId:t,seats:s*r,seatMat:a.material,provenance:"reconstructed"},i}function a3(){const n=new et(.5,.12,.5);n.translate(0,.45,0);const e=new et(.5,.5,.1);e.translate(0,.7,-.2);const t=new et(.5,.4,.1);return t.translate(0,.2,.2),c3([n,e,t])}function c3(n){const e=n[0].clone(),t=[],i=[],s=[];let r=0;for(const a of n){const c=a.attributes.position,l=a.attributes.normal,u=a.index;for(let d=0;d<c.count;d++)t.push(c.getX(d),c.getY(d),c.getZ(d)),i.push(l.getX(d),l.getY(d),l.getZ(d));for(let d=0;d<u.count;d++)s.push(u.getX(d)+r);r+=c.count}e.dispose();const o=new Dt;return o.setAttribute("position",new lt(t,3)),o.setAttribute("normal",new lt(i,3)),o.setIndex(s),o}function l3(n,e,t,i){const s=new tt;s.add(dt(n,2.8,.15,gt.shell,0,0,-e/2));for(const o of[-1,1])s.add(dt(.15,2.8,e,gt.shell,o*n/2,0,0));const r=dt(n,.6,.2,ls(t==="fnb_unit"?5392447:3718648,.5),0,2.8,e/2-.1);if(s.add(r),t==="fnb_unit")s.add(dt(n*.8,1.1,.7,gt.counter,0,0,-e/4));else for(const o of[-1,1])s.add(dt(.4,1.8,e*.7,gt.counter,o*(n/2-.4),0,0));return s.userData={kind:"retail",id:i,type:t,area:+(n*e).toFixed(0),provenance:"reconstructed"},s}function u3(){const n=new tt,e=new tt,t=new tt,i=new tt,s=new tt,r=$e.gates.map(d=>({id:d.id,pier:d.pier,v:ot(d.position[0],d.position[1],0)})),o=r.reduce((d,f)=>d+f.v.x,0)/r.length,a=r.reduce((d,f)=>d+f.v.z,0)/r.length,c=$e.entries.map(d=>ot(d.position[0],d.position[1],0));c.length?c.reduce((d,f)=>d+f.z,0)/c.length:a+150;const l={checkin:n,security:e,immigration:t};for(const d of $e.processing||[]){let f;if(d.type==="checkin")f=i3(d.length||44,d.counters||8,d.id);else if(d.type==="security")f=s3(d.id);else if(d.type==="immigration")f=r3(d.id);else continue;const p=ot(d.position[0],d.position[1],0);f.position.set(p.x,0,p.z),f.rotation.y=d.orient||0,Object.assign(f.userData,{source:d.source,derivation:d.derivation,route:d.route,along_m:d.along_m,offset_m:d.offset_m}),l[d.type].add(f)}for(const d of r){const f=r.filter(v=>v.pier===d.pier&&v!==d),p=f.length?Math.min(...f.map(v=>Math.hypot(v.v.x-d.v.x,v.v.z-d.v.z))):30,_=Math.max(12,Math.min(20,p*.8));let g=o-d.v.x,m=a-d.v.z;const h=Math.hypot(g,m)||1;g/=h,m/=h;const y=o3(_,13,d.id);y.position.set(d.v.x+g*14,0,d.v.z+m*14),y.rotation.y=Math.atan2(g,m),i.add(y)}const u={east:[],north:[],south:[]};r.forEach(d=>u[d.pier].push(d));for(const d of["east","north"]){const f=u[d].sort((p,_)=>p.v.x-_.v.x);for(let p=0;p<f.length-1;p++){const _=(f[p].v.x+f[p+1].v.x)/2,g=(f[p].v.z+f[p+1].v.z)/2;let m=_-o,h=g-a;const y=Math.hypot(m,h)||1;m/=y,h/=y;const v=p%3===0?"fnb_unit":"retail_unit",x=l3(10,6,v,`${d[0].toUpperCase()}${p+1}`);x.position.set(_-m*10,0,g-h*10),x.rotation.y=Math.atan2(-m,-h),s.add(x)}}return N.interiorGroups={checkin:n,security:e,immigration:t,holdrooms:i,retail:s},{checkin:n,security:e,immigration:t,holdrooms:i,retail:s}}const tu=new Be({color:3356220,roughness:.9,metalness:.05}),d3=new Be({color:2895669,roughness:.9}),h3=new Be({color:2106153,roughness:1}),f3=new Be({color:4146251,roughness:.8}),p3=new Be({color:4869975,roughness:.8}),m3=new Be({color:4014408,roughness:.6,metalness:.2,side:Ht}),nu=new Be({color:4738389,roughness:.7}),g3=new Be({color:7041664,transparent:!0,opacity:.35,roughness:.1,metalness:.3,side:Ht}),_3=new Qn({color:9146777,transparent:!0,opacity:.55,toneMapped:!1}),v3=new Qn({color:5198940,transparent:!0,opacity:.7,toneMapped:!1}),Bn=0,wr=-1.2;function x3(n){const e=new za;return n.forEach(([t,i],s)=>{const[r,o]=rn(t,i);s===0?e.moveTo(r,-o):e.lineTo(r,-o)}),e.closePath(),e}function Yo(n,e,t,i){const s=new Fs(x3(n),{depth:e,bevelEnabled:!1});s.rotateX(-Math.PI/2);const r=new Fe(s,t);return r.position.y=i,r.receiveShadow=!0,r}function y3(n,e,t,i,s){const r=n.map(([l,u])=>ot(l,u,i)),o=new Dt,a=[],c=[];for(let l=0;l<r.length;l++){const u=r[Math.max(0,l-1)],d=r[Math.min(r.length-1,l+1)];let f=d.x-u.x,p=d.z-u.z;const _=Math.hypot(f,p)||1;f/=_,p/=_;const g=-p,m=f;a.push(r[l].x+g*e,i,r[l].z+m*e,r[l].x-g*e,i,r[l].z-m*e)}for(let l=0;l<r.length-1;l++){if(s&&l%3===0)continue;const u=l*2;c.push(u,u+1,u+2,u+1,u+3,u+2)}return o.setAttribute("position",new lt(a,3)),o.setIndex(c),o.computeVertexNormals(),new Fe(o,t)}function M3(n){let e=[1e9,-1e9,1e9,-1e9];for(const[t,i]of n){const[s,r]=rn(t,i);e[0]=Math.min(e[0],s),e[1]=Math.max(e[1],s),e[2]=Math.min(e[2],r),e[3]=Math.max(e[3],r)}return{minx:e[0],maxx:e[1],minz:e[2],maxz:e[3],cx:(e[0]+e[1])/2,cz:(e[2]+e[3])/2,w:e[1]-e[0],d:e[3]-e[2]}}function S3(){const n=$e.landside||[],e=n.find(x=>x.type==="roadway_slab"),t=new tt,i=new tt,s=new tt;if(!e)return{roadway:t,canopy:i,laneMarkings:s};const r=M3(e.polygon),o=new Fe(new Gs(r.w+80,r.d+80),h3);o.rotation.x=-Math.PI/2,o.position.set(r.cx,wr,r.cz+6),o.receiveShadow=!0,t.add(o);const a=Yo(e.polygon,.6,tu,Bn-.6);a.userData={kind:"roadway"},t.add(a);const c=e.polygon,l=Math.floor(c.length/2),d=c.slice(l).map(x=>rn(x[0],x[1]));d.unshift(rn(c[l-1][0],c[l-1][1])),d.push(rn(c[0][0],c[0][1]));for(let x=0;x<d.length-1;x++){const[C,w]=d[x],[S,U]=d[x+1],M=Math.hypot(S-C,U-w);if(M<.3||M>80)continue;const E=new Fe(new et(M,1.2,.35),d3);E.position.set((C+S)/2,Bn-.6,(w+U)/2),E.rotation.y=Math.atan2(-(U-w),S-C),t.add(E)}const f=(Bn-wr)/.05;for(const x of[-1,1]){const C=x<0?r.minx:r.maxx,w=new et(f,.4,r.d*.55),S=new Fe(w,tu);S.position.set(C+x*f/2,(Bn+wr)/2,r.maxz-r.d*.28),S.rotation.z=x*Math.atan2(Bn-wr,f),S.receiveShadow=!0,t.add(S)}for(const x of n.filter(C=>C.type==="median_island")){const C=Yo(x.polygon,.15,f3,Bn);C.userData={kind:"median"},t.add(C)}const p=n.filter(x=>x.type==="dropoff_bay");for(const x of p){const C=Yo(x.polygon,.02,v3,Bn+.02);C.userData={kind:"bay"},s.add(C)}const _=($e.road_network||[]).find(x=>x.lane==="kerb"),g=p.map(x=>{const C=x.polygon.reduce((w,S)=>[w[0]+S[0],w[1]+S[1]],[0,0]);return ot(C[0]/x.polygon.length,C[1]/x.polygon.length,0).x});if(_){const x=_.centreline.map(([U,M])=>ot(U,M,0)),C=new jt(new Pt(.12,.14,.9,6),p3,x.length),w=new ht;let S=0;for(let U=2;U<x.length-2;U+=4)g.some(M=>Math.abs(M-x[U].x)<13)||(w.position.set(x[U].x,.45,x[U].z-2.6),w.updateMatrix(),C.setMatrixAt(S++,w.matrix));C.count=S,C.userData={kind:"bollard"},t.add(C)}const m=n.find(x=>x.type==="face_wall");if(m){const[x,C]=rn(m.polyline[0][0],m.polyline[0][1]),[w,S]=rn(m.polyline[1][0],m.polyline[1][1]),U=($e.entries||[]).map(k=>ot(k.position[0],k.position[1],0).x).sort((k,W)=>k-W);let M=x;const E=[];for(const k of U)E.push([M,k-5]),M=k+5;E.push([M,w]);for(const[k,W]of E){const J=Math.abs(W-k);if(J<1)continue;const D=new Fe(new et(J,6,.5),g3);D.position.set((k+W)/2,3,(C+S)/2),t.add(D)}}const h=n.filter(x=>x.type==="canopy_column"),y=4.5,v=.5;if(h.length&&_){const x=h.map(B=>ot(B.polygon[0][0],B.polygon[0][1],0)),C=x.reduce((B,H)=>B+H.z,0)/x.length,w=_.centreline.map(([B,H])=>ot(B,H,0)),S=w.reduce((B,H)=>B+H.z,0)/w.length,U=Math.min(...w.map(B=>B.x)),M=Math.max(...w.map(B=>B.x)),E=16,k=Math.max(2,Math.round((M-U)/E));for(let B=0;B<=k;B++){const H=U+B/k*(M-U),Z=new Fe(new Pt(.25,.28,y,10),nu);Z.position.set(H,y/2,C),Z.castShadow=!0,i.add(Z);const Q=new Fe(new Pt(.75,.28,.6,10),nu);Q.position.set(H,y-.1,C),i.add(Q)}const W=Math.min(C,S)-4,J=Math.max(C,S)+5,D=new Fe(new et(M-U+8,v,J-W),m3);D.position.set((U+M)/2,y+v/2,(W+J)/2),D.castShadow=!0,i.add(D);const O=new Qn({color:14212840,transparent:!0,opacity:.85,toneMapped:!1});for(const B of[S-1.5,S+1.5]){const H=new Fe(new et(M-U,.06,.18),O);H.position.set((U+M)/2,y-.06,B),i.add(H)}}for(const x of $e.road_network||[])s.add(y3(x.centreline,.25,_3,Bn+.05,x.lane!=="kerb"));return t.userData={landside:!0},{roadway:t,canopy:i,laneMarkings:s}}const Gi=[{key:"sedan",label:"Sedan",L:4.5,W:1.8,H:1.45,cab:.5,color:5988456,cruise:12,cap:34,kerbW:5,thruW:5},{key:"suv",label:"SUV",L:4.8,W:1.9,H:1.75,cab:.62,color:4871520,cruise:11,cap:16,kerbW:3,thruW:4},{key:"taxi",label:"Taxi",L:4.8,W:1.9,H:1.72,cab:.6,color:9075261,cruise:11,cap:18,kerbW:5,thruW:2,taxi:!0},{key:"van",label:"Shuttle van",L:5.5,W:2,H:2.2,cab:.78,color:5918792,cruise:10,cap:12,kerbW:3,thruW:2},{key:"coach",label:"Coach",L:12,W:2.5,H:3.4,cab:.9,color:4807247,cruise:8,cap:8,kerbW:2,thruW:1}];new Be({color:1316378,roughness:.9});function b3(n){const e=n.index?n.toNonIndexed():n;return e.getAttribute("uv")&&e.deleteAttribute("uv"),e}function Rd(n,e){const t=b3(n),i=new Je(e),s=t.attributes.position.count,r=new Float32Array(s*3);for(let o=0;o<s;o++)r[o*3]=i.r,r[o*3+1]=i.g,r[o*3+2]=i.b;return t.setAttribute("color",new Kt(r,3)),t}function oi(n,e,t,i,s,r,o){const a=new et(n,e,t);return a.translate(s,r,o),Rd(a,i)}function E3(n){const e=Math.min(.55,Math.max(.3,n.H*.22)),t=n.H*.5,i=e+t*.4,s=n.H*.42,r=i+t*.4+s*.35,o=n.L*n.cab,a=[oi(n.L,t,n.W,n.color,0,i,0),oi(o,s,n.W*.88,w3(n.color,.86),-n.L*.04,r,0)];n.taxi&&a.push(oi(.6,.22,.9,14271594,0,r+s*.5+.12,0));const c=new Pt(e,e,.3,10);c.rotateX(Math.PI/2);const l=n.L>8?[n.L*.33,n.L*.05,-n.L*.28]:[n.L*.32,-n.L*.32],u=[];for(const g of l)for(const m of[n.W*.5-e*.3,-(n.W*.5-e*.3)]){const h=c.clone();h.translate(g,e,m),u.push(Rd(h,1316378))}const d=$r([...a,...u],!1),f=n.W*.32,p=i,_=$r([oi(.08,.18,.3,16773836,n.L*.5,p,f),oi(.08,.18,.3,16773836,n.L*.5,p,-f),oi(.08,.16,.28,16724770,-n.L*.5,p,f),oi(.08,.16,.28,16724770,-n.L*.5,p,-f)],!1);return{body:d,lights:_}}function w3(n,e){const t=new Je(n);return t.multiplyScalar(e),t.getHex()}function T3(){return($e.road_network||[]).map(n=>{let e=n.centreline.map(([i,s])=>ot(i,s,.02));n.direction==="westbound"&&(e=e.slice().reverse());const t=[0];for(let i=1;i<e.length;i++)t.push(t[i-1]+e[i].distanceTo(e[i-1]));return{def:n,pts:e,cum:t,len:t[t.length-1],isKerb:n.lane==="kerb"}})}function iu(n,e){e=Math.max(0,Math.min(n.len,e));let t=1;for(;t<n.cum.length-1&&n.cum[t]<e;)t++;const i=n.cum[t]-n.cum[t-1]||1,s=(e-n.cum[t-1])/i,r=n.pts[t-1],o=n.pts[t];return{x:r.x+(o.x-r.x)*s,z:r.z+(o.z-r.z)*s,hx:o.x-r.x,hz:o.z-r.z}}function A3(){const n=new tt;n.name="vehicles";const e=T3();if(!e.length)return N.traffic={group:n,update(){},lookup:()=>null,kerbStops:[],stats:{}},n;const t={};for(const g of Gi){const{body:m,lights:h}=E3(g),y=new Be({vertexColors:!0,roughness:.55,metalness:.25}),v=new Qn({vertexColors:!0,toneMapped:!1}),x=new jt(m,y,g.cap),C=new jt(h,v,g.cap);x.count=0,C.count=0,x.frustumCulled=!1,C.frustumCulled=!1,x.userData={kind:"vehicle",typeKey:g.key},C.userData={kind:"vehicle_lights"},x.castShadow=!0,n.add(x),n.add(C),t[g.key]={bm:x,lm:C,type:g,slots:[]}}const i=[],s=e.map(()=>.6+Math.random()*2),r=new ht,o=[],a={atKerb:0,arrivals:0,avgDwell:0,dwellSum:0,dwellN:0,startClock:null},c=Object.fromEntries(Gi.map(g=>[g.key,0]));function l(g){const m=Gi.map(v=>c[v.key]<v.cap?g?v.kerbW:v.thruW:0);let h=m.reduce((v,x)=>v+x,0);if(h<=0)return null;let y=Math.random()*h;for(let v=0;v<Gi.length;v++)if(y-=m[v],y<=0)return Gi[v];return Gi[0]}function u(g){const m=e[g];for(const v of i)if(v.lane===m&&v.s<14)return;const h=l(m.isKerb);if(!h)return;c[h.key]++;const y={type:h,lane:m,s:0,speed:h.cruise*(.6+Math.random()*.3),state:m.isKerb?"approaching":"cruise",dwell:0,paxSpawned:!1,door:new P,pos:new P,heading:0,bayS:m.isKerb?m.len*(.28+Math.random()*.5):0,dwellNominal:m.isKerb?Math.round(20+Math.random()*70):0,id:"V"+d++};i.push(y),m.isKerb&&a.arrivals++}let d=1;function f(g,m,h){const y=g.type;let v=y.cruise;if(g.state==="approaching"&&g.lane.isKerb){const x=g.bayS-g.s;if(x<22&&(v=Math.max(0,y.cruise*(x/22))),x<=.4){g.state="stopped_at_kerb",g.s=g.bayS,g.speed=0,g.dwell=g.dwellNominal*.16+3,a.dwellSum+=g.dwellNominal,a.dwellN++;const C=iu(g.lane,g.s);g.door.set(C.x,0,C.z-(y.W*.5+.7)),o.push(g)}}g.state==="stopped_at_kerb"&&(g.dwell-=h,g.dwell<=0&&(g.state="departing"),v=0),g.state==="departing"&&(v=y.cruise,g.s>g.bayS+30&&(g.state="cruise")),g.speed+=(v-g.speed)*Math.min(1,h*2.2),g.state!=="stopped_at_kerb"&&(g.s+=g.speed*m)}function p(g){const m=N.sim,h=!m||m.playing,y=m?m.speed:1,v=h?g:0,x=v*y;m&&a.startClock==null&&(a.startClock=m.clock);for(let w=0;w<e.length;w++)s[w]-=x,s[w]<=0&&(u(w),s[w]=1.6+Math.random()*4.2);for(const w of i)f(w,x,v);for(const w of e){const S=i.filter(U=>U.lane===w).sort((U,M)=>U.s-M.s);for(let U=S.length-2;U>=0;U--){const M=S[U],E=S[U+1];E.s-M.s-(M.type.L*.5+E.type.L*.5)<6&&(M.s=Math.min(M.s,E.s-(M.type.L*.5+E.type.L*.5)-6),M.speed=Math.min(M.speed,E.speed*.9))}}for(let w=i.length-1;w>=0;w--){const S=i[w];S.s>=S.lane.len-.5&&S.state!=="stopped_at_kerb"&&(c[S.type.key]--,i.splice(w,1))}for(let w=o.length-1;w>=0;w--)o[w].state!=="stopped_at_kerb"&&o.splice(w,1);for(const w in t)t[w].slots.length=0;let C=0;for(const w of i){const S=iu(w.lane,w.s);w.pos.set(S.x,0,S.z),w.heading=Math.atan2(-S.hz,S.hx);const U=t[w.type.key],M=U.slots.length;r.position.copy(w.pos),r.rotation.set(0,w.heading,0),r.updateMatrix(),U.bm.setMatrixAt(M,r.matrix),U.lm.setMatrixAt(M,r.matrix),U.slots.push(w),w.state==="stopped_at_kerb"&&C++}for(const w in t){const S=t[w];S.bm.count=S.slots.length,S.lm.count=S.slots.length,S.bm.instanceMatrix.needsUpdate=!0,S.lm.instanceMatrix.needsUpdate=!0,S.bm.boundingSphere=null}if(a.atKerb=C,a.avgDwell=a.dwellN?Math.round(a.dwellSum/a.dwellN):0,m&&a.startClock!=null){const w=Math.max(.016666666666666666,(m.clock-a.startClock)/3600);a.arrPerHr=Math.round(a.arrivals/w)}}function _(g,m){for(const h in t){const y=t[h];if(y.bm===g||y.lm===g){const v=y.slots[m];return v?{kind:"vehicle",id:v.id,type:v.type.label,lane:v.lane.def.lane,direction:v.lane.def.direction,state:v.state,dwellNominal:v.dwellNominal,pos:v.pos}:null}}return null}return N.traffic={group:n,update:p,lookup:_,kerbStops:o,stats:a,meshList:()=>Object.values(t).map(g=>g.bm)},n}const Vi=320,C3=130,R3=.75,su=8,L3={green:-73,magenta:84},jo={checkin:{servers:4,dwell:[8,16],avg:12},security:{servers:1,dwell:[5,10],avg:7},immigration:{servers:1,dwell:[4,9],avg:6}},P3=new Be({color:10133672,roughness:.8,emissive:2832959,emissiveIntensity:.35}),ru=new Be({color:8357261,roughness:.85}),D3=new Be({color:3817287,roughness:.7});function Ko(n){const e=n.index?n.toNonIndexed():n;return e.getAttribute("uv")&&e.deleteAttribute("uv"),e}function I3(){const n=new et(.36,.66,.24);n.translate(0,1.15,0);const e=new et(.44,.16,.26);e.translate(0,1.42,0);const t=new Na(.13,0);return t.translate(0,1.62,0),$r([Ko(n),Ko(e),Ko(t)],!1)}function ou(){const n=new et(.15,.8,.17);return n.translate(0,-.4,0),n}const au=(n,e)=>n+Math.random()*(e-n);function U3(){const n=new tt;n.name="passengers";const e=new jt(I3(),P3,Vi),t=new jt(ou(),ru,Vi),i=new jt(ou(),ru,Vi),s=new jt(new et(.32,.42,.24),D3,Vi);for(const I of[e,t,i,s])I.count=0,I.frustumCulled=!1;e.castShadow=!0,e.userData={kind:"passenger"},n.add(e,t,i,s);const r={checkin:[],security:[],immigration:[]},o={};for(const I of $e.processing||[]){if(!r[I.type])continue;const X={id:I.id,type:I.type,route:I.route,pos:ot(I.position[0],I.position[1],0),queue:[],serving:0,servers:jo[I.type].servers,served:0,committed:0,open:!0,waitSum:0,waitN:0,waitLog:[],maxQ:0,maxQAt:0,aboveThreshT:0,lastQ:0,qRate:0};r[I.type].push(X),o[I.id]=X}const a=($e.entries||[]).map((I,X)=>({id:I.id,p:ot(I.position[0],I.position[1],0),route:X===0?"green":"magenta"})),c={green:[],magenta:[]};for(const I of $e.gates||[]){const X=ot(I.position[0],I.position[1],0);(I.pier==="north"?c.magenta:c.green).push({id:I.id,p:X})}const l={green:ot(352,293,0),magenta:ot(509,293,0)},u=[],d=new ht,f=new at,p=new at,_=new at,g=new Un,m=new P(0,1,0),h=new P;let y=1;function v(I,X){const G=Math.floor(X/8),ie=X%8;return new P(I.pos.x+G*1.2,0,I.pos.z+3+ie*.8)}function x(I,X){const G=(X-(I.servers-1)/2)*1.4;return new P(I.pos.x+G,0,I.pos.z+1.6)}function C(I,X,G){let ie=r[I].filter(_e=>(_e.route===X||_e.route==="shared")&&_e.open);ie.length||(ie=r[I].filter(_e=>_e.open));let xe=null,Le=1/0;for(const _e of ie){const L=(_e.queue.length+_e.committed)/_e.servers*jo[I].avg+_e.pos.distanceTo(G)/1.3;L<Le&&(Le=L,xe=_e)}return xe&&xe.committed++,xe}function w(I,X){const G=I.route==="green"?-73:84;I.path=[I.pos.clone(),new P(G,0,X.z+4),X.clone()],I.seg=0,I.t=0}function S(I,X){if(I.stage=X,I.serving=!1,X==="to_checkin")I.station=C("checkin",I.route,I.pos),w(I,v(I.station,I.station.queue.length));else if(X==="to_security")I.station=C("security",I.route,I.pos),w(I,v(I.station,I.station.queue.length));else if(X==="to_immigration")I.station=C("immigration",I.route,I.pos),w(I,v(I.station,I.station.queue.length));else if(X==="to_gate"){I.station=null;let G=c[I.route];if(D.openGates!=null){const xe=new Set(($e.gates||[]).slice(0,D.openGates).map(_e=>_e.id)),Le=G.filter(_e=>xe.has(_e.id));Le.length&&(G=Le)}const ie=G[Math.floor(Math.random()*G.length)]||{id:"—",p:l[I.route]};I.gate=ie.id,I.path=[I.pos.clone(),l[I.route].clone(),ie.p.clone()],I.seg=0,I.t=0}}function U(I){I.station.committed>0&&I.station.committed--,I.station.queue.push(I),I.qi=I.station.queue.length-1,I.serving=!1,I.dwell=0,I.enterQ=O,I.stage=I.stage.replace("to_","queue_")}function M(I,X,G){if(u.length>=Vi)return;const ie={id:"P"+y++,route:G,pos:I.clone(),heading:0,phase:Math.random()*6.28,speed:au(1,1.6)*(Math.random()<.5?1:.85),hasBag:Math.random()<.5,group:Math.random()<.25,path:[],seg:0,t:0,station:null,qi:0,serving:!1,dwell:0,gate:"—",stage:null,age:0,enterQ:0,comp:{walk:0,cq:0,cs:0,sq:0,ss:0,iq:0,is:0}};if((ie.group||ie.hasBag)&&(ie.speed*=.82),u.push(ie),X){const xe=E(I);ie.route=xe.route,ie.path=[I.clone(),xe.p.clone()],ie.seg=0,ie.t=0,ie.stage="to_entry"}else S(ie,"to_checkin");return ie}function E(I){let X=a[0],G=1e9;for(const ie of a){const xe=ie.p.distanceToSquared(I);xe<G&&(G=xe,X=ie)}return X}function k(){const I=a[Math.floor(Math.random()*a.length)];I&&M(I.p,!1,I.route)}function W(I,X){const G=I.path[I.seg+1];if(!G)return!0;const ie=I.path[I.seg],xe=ie.distanceTo(G)||.001;for(I.t+=I.speed*X/xe;I.t>=1&&I.seg<I.path.length-2;)I.t-=1,I.seg++;if(I.seg>=I.path.length-1)return!0;const Le=I.path[I.seg],_e=I.path[I.seg+1];return I.pos.lerpVectors(Le,_e,Math.min(1,I.t)),I.heading=Math.atan2(-(_e.z-Le.z),_e.x-Le.x),I.phase+=I.speed*X/R3*Math.PI,I.t>=1&&I.seg>=I.path.length-2}const J={atCheckin:0,atSec:0,atImm:0,journeys:0,jsum:0},D={arrivalRate:null,walkSpeed:1,surgeUntil:0,surgeMult:3};let O=0,B=0;const H=[],Z={walk:0,cq:0,cs:0,sq:0,ss:0,iq:0,is:0,n:0},Q=4,re=-430,de=-380,fe=Math.ceil(860/Q),j=Math.ceil(800/Q),oe=new Float32Array(fe*j),be=new Float32Array(fe*j),Ue=.3;function Te(I,X){const G=Math.floor((I-re)/Q),ie=Math.floor((X-de)/Q);return G<0||ie<0||G>=fe||ie>=j?-1:ie*fe+G}function ke(I){const X=I.pos.x,G=I.pos.z;return G>300?"Entrance":G>160?"Check-in Hall":G>120?"Security":G>95?"Immigration":G>60?"Retail/Concourse":I.route==="magenta"?"North Concourse":X<-60?"East Concourse":"South Pier"}const He=["Entrance","Check-in Hall","Security","Immigration","Retail/Concourse","South Pier","East Concourse","North Concourse"],Ie={Entrance:40,"Check-in Hall":120,Security:60,Immigration:50,"Retail/Concourse":120,"South Pier":90,"East Concourse":90,"North Concourse":90};function Ge(I,X){const G=r[I];G.forEach((ie,xe)=>{ie.open=xe<X});for(const ie of G)if(!ie.open)for(let xe=ie.queue.length-1;xe>=0;xe--){const Le=ie.queue[xe];Le.serving||(ie.queue.splice(xe,1),S(Le,"to_"+I))}}function z(I){return r[I].filter(X=>X.open).length}function ge(I){const X=N.sim,ie=(!X||X.playing?I:0)*(X?X.speed:1),xe=X?X.clock:0;if(O+=ie,!Ee.headless)for(const R of N.traffic&&N.traffic.kerbStops||[]){if(R.paxSpawned)continue;if(R.paxSpawned=!0,u.length>300)break;const F=2+Math.floor(Math.random()*4);for(let se=0;se<F;se++)M(R.door,!0)}if(ie>0){let R=D.arrivalRate;if(O<D.surgeUntil&&(R=(R||30)*D.surgeMult),R!=null)for(B+=R/60*ie;B>=1&&u.length<Vi;)k(),B-=1;else{let F=3;for(;u.length<C3&&F-- >0;)k()}}const Le=ie*D.walkSpeed,_e={queue_checkin:["cq","cs"],queue_security:["sq","ss"],queue_immigration:["iq","is"]};for(let R=u.length-1;R>=0;R--){const F=u[R];if(F.age+=ie,F.stage&&F.stage.startsWith("to_")?F.comp.walk+=ie:F.stage&&_e[F.stage]&&(F.comp[_e[F.stage][F.serving?1:0]]+=ie),F.stage==="to_entry"){W(F,Le)&&S(F,"to_checkin");continue}if(F.stage&&F.stage.startsWith("to_")){const se=W(F,Le);if(F.stage!=="to_gate"){const we=L3[F.route],Re=F.path[F.path.length-1];if(Re&&Math.hypot(F.pos.x-Re.x,F.pos.z-Re.z)>12){const qe=F.pos.x-we;Math.abs(qe)>su&&(F.pos.x-=Math.sign(qe)*Math.min(Math.abs(qe)-su,F.speed*ie*.9))}}if(se)if(F.stage==="to_gate"){J.journeys++,J.jsum+=F.age,H.push({t:O,transit:F.age}),Z.n++;for(const we of["walk","cq","cs","sq","ss","iq","is"])Z[we]+=F.comp[we];H.length>400&&H.shift(),u.splice(R,1)}else U(F);continue}if(F.stage&&F.stage.startsWith("queue_")){const se=F.station;if(F.qi=se.queue.indexOf(F),F.serving){if(F.pos.lerp(F.svcTarget,Math.min(1,2*ie)),F.dwell-=ie,F.dwell<=0){const we=se.queue.indexOf(F);we>=0&&se.queue.splice(we,1),se.serving--,se.served++;const Re={queue_checkin:"to_security",queue_security:"to_immigration",queue_immigration:"to_gate"}[F.stage];S(F,Re)}}else{const we=v(se,F.qi);if(F.pos.lerp(we,Math.min(1,F.speed*Le/(F.pos.distanceTo(we)||1))),F.heading=Math.atan2(-(se.pos.z-F.pos.z),se.pos.x-F.pos.x),F.phase+=.3*ie,F.qi<se.servers&&se.serving<se.servers){F.svcTarget=x(se,se.serving),F.serving=!0,se.serving++,F.dwell=au(...jo[se.type].dwell);const Re=O-F.enterQ;se.waitSum+=Re,se.waitN++,se.waitLog.push(Re),se.waitLog.length>60&&se.waitLog.shift()}}continue}}if(!Ee.headless)for(let R=0;R<u.length;R++){const F=u[R];if(!F.serving)for(let se=R+1;se<u.length;se++){const we=u[se],Re=F.pos.x-we.pos.x,qe=F.pos.z-we.pos.z,Ke=Re*Re+qe*qe;if(Ke<.36&&Ke>1e-4){const ft=Math.sqrt(Ke),pt=(.6-ft)*.5,st=Re/ft,_t=qe/ft;F.pos.x+=st*pt,F.pos.z+=_t*pt,we.pos.x-=st*pt,we.pos.z-=_t*pt}}}if(J.atCheckin=r.checkin.reduce((R,F)=>R+F.queue.length,0),J.atSec=r.security.reduce((R,F)=>R+F.queue.length,0),J.atImm=r.immigration.reduce((R,F)=>R+F.queue.length,0),ie>0)for(const R of["checkin","security","immigration"])for(const F of r[R]){const se=F.queue.length;se>F.maxQ&&(F.maxQ=se,F.maxQAt=xe),F.qRate=(se-F.lastQ)/ie*60,F.lastQ=se,(F.waitN?F.waitSum/F.waitN:0)>15*60&&(F.aboveThreshT+=ie)}if(ie>0&&!Ee.headless){oe.fill(0);for(const R of u){const F=Te(R.pos.x,R.pos.z);F>=0&&(oe[F]+=1,be[F]+=ie)}}if(Ee.count=u.length,Ee.headless)return;const ye=N.camera,L=ye&&ye.isOrthographicCamera?(ye.userData.halfH||500)/(ye.zoom||1):40,he=Math.max(1,Math.min(3.5,1+(L-70)/90));h.set(he,he,he);const Ne=.5;for(let R=0;R<u.length;R++){const F=u[R],se=Math.abs(Math.sin(F.phase))*.04;g.setFromAxisAngle(m,F.heading),d.position.set(F.pos.x,se,F.pos.z),d.quaternion.copy(g),d.scale.set(he,he,he),d.updateMatrix(),e.setMatrixAt(R,d.matrix),f.makeRotationFromQuaternion(g),f.setPosition(F.pos.x,.78*he+se,F.pos.z);for(let we=0;we<2;we++)p.makeRotationZ(Math.sin(F.phase+(we?Math.PI:0))*Ne),p.setPosition(0,0,we?-.11:.11),_.multiplyMatrices(f,p),_.scale(h),(we?i:t).setMatrixAt(R,_)}let Ae=0;for(let R=0;R<u.length;R++){const F=u[R];F.hasBag&&(g.setFromAxisAngle(m,F.heading),f.makeRotationFromQuaternion(g),p.identity(),p.setPosition(-.15,.32,.34),_.multiplyMatrices(f,p),_.setPosition(F.pos.x+_.elements[12],.32,F.pos.z+_.elements[14]),s.setMatrixAt(Ae++,_))}const ue=u.length;e.count=ue,t.count=ue,i.count=ue,s.count=Ae;for(const R of[e,t,i,s])R.instanceMatrix.needsUpdate=!0;e.boundingSphere=null,Ee.count=ue}function ne(I,X){if(I!==e)return null;const G=u[X];if(!G)return null;const ie=(G.stage||"").replace(/_/g," ");return{kind:"passenger",id:G.id,stage:ie,gate:G.gate,flow:G.route,station:G.station?G.station.id:"—",pos:G.pos}}function pe(){const I={};for(const X of["checkin","security","immigration"]){const G=r[X].map(ie=>ie.queue.length);I[X]={queues:G,mean:G.reduce((ie,xe)=>ie+xe,0)/G.length,p90:G.slice().sort((ie,xe)=>ie-xe)[Math.floor(G.length*.9)]||0}}return I}const ee=()=>H.filter(I=>I.t>=O-60).length,ze=()=>{const I=H.slice(-60);return I.length?I.reduce((X,G)=>X+G.transit,0)/I.length:0};function Me(I){const X=[];for(const ie of r[I]){for(const xe of ie.waitLog)X.push(xe);for(const xe of ie.queue)xe.serving||X.push(O-xe.enterQ)}return X.length?(X.sort((ie,xe)=>ie-xe),{mean:X.reduce((ie,xe)=>ie+xe,0)/X.length,p90:X[Math.min(X.length-1,Math.floor(X.length*.9))]}):{mean:0,p90:0}}function T(){let I=0,X=0;const G=Q*Q;for(let ie=0;ie<oe.length;ie++)oe[ie]>0&&(X++,oe[ie]/G>=Ue&&I++);return X?I/X:0}function b(){const I={};for(const X of He)I[X]=0;for(const X of u){const G=ke(X);I[G]=(I[G]||0)+1}return I}function V(){if(!Z.n)return null;const I={};for(const X of["walk","cq","cs","sq","ss","iq","is"])I[X]=Z[X]/Z.n;return I}function ce(){let I=null;for(const X of["checkin","security","immigration"]){const G=r[X].reduce((_e,ye)=>_e+ye.queue.length,0),ie=r[X].reduce((_e,ye)=>_e+Math.max(0,ye.qRate),0),xe=z(X)*(r[X][0]?r[X][0].servers:1),Le=Me(X).mean;(!I||G+ie>I.q+I.rate)&&(I={type:X,q:G,rate:+ie.toFixed(1),cap:xe,wait:Le})}return I}const le=()=>{u.length=0;for(const I of["checkin","security","immigration"])for(const X of r[I])X.queue.length=0,X.serving=0,X.served=0,X.committed=0,X.waitSum=0,X.waitN=0,X.waitLog.length=0,X.maxQ=0,X.aboveThreshT=0,X.open=!0;H.length=0;for(const I in Z)Z[I]=0;J.journeys=0,J.jsum=0,O=0,B=0,oe.fill(0),be.fill(0)},ae=()=>{D.surgeUntil=O+15*60};function Pe(){const I=Me("checkin"),X=Me("security"),G=Me("immigration");return{load:u.length,thru:ee(),cong:T(),wChk:I.mean,wSec:X.mean,wImm:G.mean,pChk:I.p90,pSec:X.p90,pImm:G.p90,qChk:J.atCheckin,qSec:J.atSec,qImm:J.atImm,bottleneck:(ce()||{}).type||null}}const Ee={group:n,update:ge,lookup:ne,count:0,bodyMesh:e,stations:r,stationById:o,stationStats:pe,stats:J,agents:u,headless:!1,snapshot:Pe,stationSummary:()=>{const I=X=>({served:r[X].reduce((G,ie)=>G+ie.served,0),maxQ:Math.max(0,...r[X].map(G=>G.maxQ))});return{checkin:I("checkin"),security:I("security"),immigration:I("immigration")}},controls:D,setControls:I=>Object.assign(D,I),openStations:Ge,openCount:z,reset:le,surge:ae,throughputPerMin:ee,avgTransit:ze,waits:Me,congestionPct:T,zoneOccupancy:b,decomposition:V,bottleneck:ce,simTime:()=>O,ZONES:He,ZONE_CAP:Ie,density:{live:oe,cum:be,nx:fe,nz:j,cell:Q,x0:re,z0:de},gateIds:($e.gates||[]).map(I=>I.id),counts:{gates:($e.gates||[]).length,securityUnits:r.security.length,immigrationUnits:r.immigration.length,checkinIslands:r.checkin.length,checkinDesks:r.checkin.reduce((I,X)=>I+8,0)}};return N.pax=Ee,n}const z3=1.1;function N3(){const n=document.createElement("canvas");n.width=64,n.height=8;const e=n.getContext("2d"),t=e.createLinearGradient(0,0,64,0);t.addColorStop(0,"#6a6a6a"),t.addColorStop(.4,"#ffffff"),t.addColorStop(.6,"#ffffff"),t.addColorStop(1,"#6a6a6a"),e.fillStyle=t,e.fillRect(0,0,64,8);const i=new hd(n);return i.wrapS=i.wrapT=Ls,i}function O3(){const n=new tt,e=new tt,t=[];for(const s of $e.flow_paths){const r=s.polyline.filter(Boolean).map(([p,_])=>ot(p,_,z3));if(r.length<2)continue;const o=new io(r,!1,"catmullrom",.4),a=o.getLength(),c=new Fa(o,Math.max(8,Math.round(a/3)),1.9,8,!1),l=N3();l.repeat.set(Math.max(2,a/10),1);const u=s.color==="green"?jn.green:jn.magenta,d=new Qn({map:l,color:u,transparent:!0,opacity:.95,toneMapped:!1});d.userData.dir=(s.color==="green",-1),t.push(d);const f=new Fe(c,d);(s.color==="green"?n:e).add(f)}function i(s,r=1){for(const o of t)o.map.offset.x+=o.userData.dir*s*.45*r}return{green:n,magenta:e,update:i}}function Tr(n,e,t){const i=document.createElement("div");i.className="lbl "+e,i.textContent=n;const s=new vg(i);return s.position.copy(t),s.center.set(.5,.5),s}function F3(){const n=new tt;for(const e of $e.gates)n.add(Tr(e.id,"gate",ot(e.position[0],e.position[1],4)));for(const e of $e.zones){const t=e.polygon.reduce((s,r)=>s+r[0],0)/e.polygon.length,i=e.polygon.reduce((s,r)=>s+r[1],0)/e.polygon.length;n.add(Tr(e.name,"zone",ot(t,i,8)))}for(const e of $e.portals)n.add(Tr("MAIN PORTAL","portal",ot(e.position[0],e.position[1],3)));for(const e of $e.entries)n.add(Tr("▲ ENTRY","entry",ot(e.position[0],e.position[1],3)));return n}const k3=5*3600,B3=120,wn=75*60;function H3(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const cu=[["PK","PIA"],["EK","Emirates"],["QR","Qatar"],["TK","Turkish"],["EY","Etihad"],["SV","Saudia"],["FZ","flydubai"],["PF","AirSial"]],lu=["Dubai","Doha","Jeddah","Istanbul","London","Karachi","Lahore","Abu Dhabi","Riyadh","Manchester"];function Zo(n){const e=(n%86400+86400)%86400;return`${String(Math.floor(e/3600)).padStart(2,"0")}:${String(Math.floor(e%3600/60)).padStart(2,"0")}`}function G3(){const n=H3(20260723),e=$e.gates.map(r=>{const[o,a]=cu[Math.floor(n()*cu.length)];return{id:r.id,pier:r.pier,offset:Math.floor(n()*wn),airline:a,code:`${o}-${100+Math.floor(n()*800)}`,dest:lu[Math.floor(n()*lu.length)],pax:120+Math.floor(n()*230)}}),t=Object.fromEntries(e.map(r=>[r.id,r])),i=Object.fromEntries(N.gateMeshes.map(r=>[r.userData.id,r])),s={clock:k3,playing:!0,speed:1,agg:{total:0,east:0,north:0,south:0,util:0},clockStr(){return Zo(this.clock)},state(r){const o=t[r],a=((this.clock+o.offset)%wn+wn)%wn/wn;return a<.35?"vacant":a<.5?"arriving":a<.82?"boarding":"departing"},flight(r){const o=t[r],a=((this.clock+o.offset)%wn+wn)%wn,c=this.clock-a+wn*.9;return{airline:o.airline,code:o.code,dest:o.dest,arr:Zo(c-95*60),dep:Zo(c),pax:o.pax,status:this.state(r)}},update(r){this.playing&&(this.clock+=r*B3*this.speed);const o={total:0,east:0,north:0,south:0,occupied:0};for(const a of e){const c=this.state(a.id),l=i[a.id];l&&Vg(l,c);let u=c==="boarding"?a.pax:c==="arriving"?a.pax*.4:c==="departing"?a.pax*.15:0;u=Math.round(u),o.total+=u,o[a.pier]+=u,c!=="vacant"&&o.occupied++}o.util=Math.round(o.occupied/e.length*100),this.agg=o,this.driveFixtures()},lanePhase(r){return((this.clock+r*320)%1800+1800)%1800/1800},laneStatus(r){const o=this.lanePhase(r);return o<.6?"flowing":o<.85?"queued":"closed"},islandQueue(r){return Math.max(0,Math.round(14*(.5+.5*Math.sin((this.clock+r*400)/300))))},driveFixtures(){const r=N.layers;r&&(r.security&&r.security.children.forEach((o,a)=>{const c=this.laneStatus(a),l=c==="flowing"?2278750:c==="queued"?16755200:16729156,u=o.userData.light&&o.userData.light.material;u&&(u.color.setHex(l),u.emissive.setHex(l))}),r.checkin&&r.checkin.children.forEach((o,a)=>{o.userData.queueMat&&(o.userData.queueMat.emissiveIntensity=.35+.05*this.islandQueue(a))}),r.holdrooms&&r.holdrooms.children.forEach(o=>{const a=this.state(o.userData.gateId),c=a==="boarding"?.9:a==="arriving"?.5:a==="departing"?.2:.05,l=o.userData.seatMat;l&&l.color.setRGB(.33-.11*c,.35+.39*c,.37+.6*c)}))}};return N.sim=s,s}const Wi=new Hs(0,0,0,"YXZ"),$i=new P,V3={type:"change"},W3={type:"lock"},$3={type:"unlock"},uu=Math.PI/2;class X3 extends Jn{constructor(e,t){super(),this.camera=e,this.domElement=t,this.isLocked=!1,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.pointerSpeed=1,this._onMouseMove=q3.bind(this),this._onPointerlockChange=Y3.bind(this),this._onPointerlockError=j3.bind(this),this.connect()}connect(){this.domElement.ownerDocument.addEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.addEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.addEventListener("pointerlockerror",this._onPointerlockError)}disconnect(){this.domElement.ownerDocument.removeEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.removeEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.removeEventListener("pointerlockerror",this._onPointerlockError)}dispose(){this.disconnect()}getObject(){return this.camera}getDirection(e){return e.set(0,0,-1).applyQuaternion(this.camera.quaternion)}moveForward(e){const t=this.camera;$i.setFromMatrixColumn(t.matrix,0),$i.crossVectors(t.up,$i),t.position.addScaledVector($i,e)}moveRight(e){const t=this.camera;$i.setFromMatrixColumn(t.matrix,0),t.position.addScaledVector($i,e)}lock(){this.domElement.requestPointerLock()}unlock(){this.domElement.ownerDocument.exitPointerLock()}}function q3(n){if(this.isLocked===!1)return;const e=n.movementX||n.mozMovementX||n.webkitMovementX||0,t=n.movementY||n.mozMovementY||n.webkitMovementY||0,i=this.camera;Wi.setFromQuaternion(i.quaternion),Wi.y-=e*.002*this.pointerSpeed,Wi.x-=t*.002*this.pointerSpeed,Wi.x=Math.max(uu-this.maxPolarAngle,Math.min(uu-this.minPolarAngle,Wi.x)),i.quaternion.setFromEuler(Wi),this.dispatchEvent(V3)}function Y3(){this.domElement.ownerDocument.pointerLockElement===this.domElement?(this.dispatchEvent(W3),this.isLocked=!0):(this.dispatchEvent($3),this.isLocked=!1)}function j3(){console.error("THREE.PointerLockControls: Unable to use Pointer Lock API")}const Dn=1.7,De={active:!1,plc:null,ortho:null,fp:null,keys:{},mode:"manual",curve:null,t:0,btn:null};function du(n){var i;const e=$e.flow_paths.filter(s=>s.color===n);e.sort((s,r)=>r.polyline.length-s.polyline.length);const t=((i=e[0])==null?void 0:i.polyline)||[];return t.length<2?null:new io(t.map(([s,r])=>ot(s,r,Dn)),!1,"catmullrom",.3)}function K3(){const n=($e.road_network||[]).find(s=>s.lane==="kerb"),e=$e.entries[0];if(!n||!e)return null;let t=n.centreline[0],i=1/0;for(const s of n.centreline){const r=Math.abs(s[0]-e.position[0]);r<i&&(i=r,t=s)}return ot(t[0],t[1],Dn)}function Ld(){const n=[],e=N.traffic&&N.traffic.kerbStops[0]&&N.traffic.kerbStops[0].door;e&&n.push(new P(e.x,Dn,e.z));const t=K3();t&&n.push(t.clone());const i=$e.entries[0];i&&n.push(ot(i.position[0],i.position[1],Dn));const s=$e.flow_paths.find(r=>r.id==="green_6");if(s)for(const r of s.polyline.filter(Boolean))n.push(ot(r[0],r[1],Dn));else{const r=du("green");if(r)return r}return n.length<2?du("green"):new io(n,!1,"catmullrom",.3)}function Pd(n){De.btn=n,De.active?Q3():Z3(),n&&n.classList.toggle("on",De.active)}function Z3(){De.active=!0,N.walkthrough=!0,De.ortho=N.camera,N.controls.enabled=!1;const n=N.viewSize?N.viewSize():{w:window.innerWidth,h:window.innerHeight},e=n.w/n.h;De.fp=new nn(72,e,.1,8e3);const t=N.controls.target.clone();De.fp.position.set(t.x,Dn,t.z);const i=new P;De.ortho.getWorldDirection(i),i.y=0,i.lengthSq()<1e-6&&i.set(0,0,-1),i.normalize(),De.fp.lookAt(t.x+i.x,Dn,t.z+i.z),De.plc=new X3(De.fp,N.renderer.domElement),N.scene.add(De.plc.getObject()),De.curve=Ld(),De.t=0,De.mode="manual",N.camera=De.fp,document.getElementById("wkhint").classList.remove("hidden"),window.addEventListener("keydown",Id),window.addEventListener("keyup",Ud),N.renderer.domElement.addEventListener("click",Dd),De.plc.addEventListener("unlock",J3)}function Dd(){De.active&&!De.plc.isLocked&&De.mode==="manual"&&De.plc.lock()}function J3(){}function Q3(){var n,e;if(De.active=!1,N.walkthrough=!1,De.plc){try{De.plc.unlock()}catch{}N.scene.remove(De.plc.getObject()),(e=(n=De.plc).dispose)==null||e.call(n)}N.camera=De.ortho,N.controls.enabled=!0,document.getElementById("wkhint").classList.add("hidden"),window.removeEventListener("keydown",Id),window.removeEventListener("keyup",Ud),N.renderer.domElement.removeEventListener("click",Dd)}function Id(n){De.keys[n.code]=!0,n.code==="KeyF"&&(De.mode=De.mode==="auto"?"manual":"auto",De.t=0,De.mode==="auto"&&(De.curve=Ld(),De.plc.isLocked&&De.plc.unlock())),n.code==="Escape"&&De.active&&Pd(De.btn)}function Ud(n){De.keys[n.code]=!1}function e_(n){if(De.active){if(De.mode==="auto"&&De.curve){De.t+=n*.03,De.t>=1&&(De.t=0);const e=De.curve.getPointAt(De.t),t=De.curve.getPointAt(Math.min(1,De.t+.02));De.fp.position.copy(e),De.fp.lookAt(t.x,Dn,t.z)}else if(De.plc){const t=(De.keys.ShiftLeft||De.keys.ShiftRight?55:20)*n;De.keys.KeyW&&De.plc.moveForward(t),De.keys.KeyS&&De.plc.moveForward(-t),De.keys.KeyA&&De.plc.moveRight(-t),De.keys.KeyD&&De.plc.moveRight(t),De.fp.position.y=Dn}}}const hu=[["buildingShell","Shell"],["roof","Roof"],["floorPlan","Floor"],["columns","Columns"],["structure","Structure"],["checkin","Check-in"],["security","Security"],["immigration","Immigration"],["holdrooms","Holdrooms"],["retail","Retail"],["escalators","Escalators"],["interior","Raster cells"],["roadway","Roadway"],["canopy","Canopy"],["laneMarkings","Lane Markings"],["vehicles","Vehicles"],["passengers","Passengers"],["gates","Gates"],["jetBridges","Jet Bridges"],["aircraft","Aircraft"],["greenFlow","Green Flow"],["magentaFlow","Magenta Flow"],["labels","Labels"],["ground","Ground"],["grid","Grid"]];function Jo(n){const e=$e.gates.filter(s=>s.id[0]===n),t=e.reduce((s,r)=>s+r.position[0],0)/e.length,i=e.reduce((s,r)=>s+r.position[1],0)/e.length;return ot(t,i,0)}function t_(){const n=$e.entries,e=n.reduce((i,s)=>i+s.position[0],0)/n.length,t=n.reduce((i,s)=>i+s.position[1],0)/n.length;return ot(e,t,0)}function n_(){const n=($e.road_network||[]).find(t=>t.lane==="kerb")||($e.road_network||[])[0];if(!n||!n.centreline.length)return new P(0,0,200);const e=n.centreline[Math.floor(n.centreline.length/2)];return ot(e[0],e[1],0)}const Qo=n_(),fu=[{id:"overview",label:"Overview",target:new P(0,0,0),halfH:Math.max(qt,Yt)*.62},{id:"kerbside",label:"Kerbside",target:Qo.clone(),halfH:70},{id:"roadway",label:"Departures Roadway",target:Qo.clone(),halfH:120},{id:"dropoff",label:"Drop-off",target:Qo.clone().add(new P(-40,0,0)),halfH:40},{id:"core",label:"Main Terminal Core",target:new P(0,0,0),halfH:140},{id:"south",label:"South Pier (B)",target:Jo("B"),halfH:150},{id:"east",label:"East Concourse (A)",target:Jo("A"),halfH:150},{id:"north",label:"North Concourse (C)",target:Jo("C"),halfH:150},{id:"landside",label:"Landside Entry",target:t_(),halfH:120},{id:"escalator",label:"Escalator Bank",target:new P(0,0,20),halfH:90}],i_=new Set(["roof","interior"]);function s_(){for(const[n]of hu)N.layerUser[n]=!i_.has(n),N.applyLayer(n);N.layerList=hu.map(([n,e])=>({name:n,label:e})),N.setLayer=(n,e)=>{N.layerUser[n]=e,N.applyLayer(n)},N.getLayer=n=>N.layerUser[n]!==!1,N.viewpoints=fu.map(n=>({id:n.id,label:n.label})),N.gotoViewpoint=n=>{const e=fu.find(t=>t.id===n);e&&(N.deselect&&N.deselect(),cs({target:e.target,halfH:e.halfH}))},N.resetView=()=>{N.deselect&&N.deselect(),wd()},N.searchGate=n=>{const e=N.gateMeshes.find(t=>t.userData.id===String(n).trim().toUpperCase());if(e){const t=new P;return e.getWorldPosition(t),cs({target:t,halfH:70}),!0}return!1},N.toggleWalk=()=>Pd(null),N.setPlaying=n=>{N.sim.playing=n},N.setSpeed=n=>{N.sim.speed=n}}function r_(){const n=document.getElementById("agg");if(!n)return;const e=N.sim.agg,t=document.getElementById("clock");t&&(t.textContent=N.sim.clockStr()),n.innerHTML=`In terminal <b>${e.total}</b> · Util <b>${e.util}%</b>`}const Dr=()=>document.getElementById("panel"),rt=(n,e)=>`<div class="cell"><div class="k">${n}</div><div class="v">${e}</div></div>`,ai=n=>(n||"").replace(/^\w/,e=>e.toUpperCase());function o_(n){const e=n.userData,t=N.sim;let i="",s="",r="",o="",a="";if(e.kind==="gate"){const l=t?t.flight(e.id):null;i=`${e.pier} concourse · gate`,s=`Gate ${e.id}`,r=`Stand: ${e.stand?e.stand.type==="777-300ER"?"Widebody (777-300ER)":"Narrowbody":"—"}`,o=rt("Occupancy",ai(l?l.status:"—"))+rt("Aircraft",e.stand?e.stand.type:"—"),l&&(a=`<div class="flight">
      <div class="row"><span>Airline</span><b>${l.airline}</b></div>
      <div class="row"><span>Flight</span><b>${l.code}</b></div>
      <div class="row"><span>Destination</span><b>${l.dest}</b></div>
      <div class="row"><span>Arr / Dep</span><b>${l.arr} / ${l.dep}</b></div>
      <div class="row"><span>Passengers</span><b>${l.pax}</b></div></div>`)}else if(e.kind==="checkin"){const l=N.pax&&N.pax.stationById&&N.pax.stationById[e.id],u=l?l.queue.length:0;i="Departures · check-in",s=e.id,r=`Check-in island · ${e.route||""} route`,o=rt("Counters",e.counters)+rt("Serving",l?l.serving:0)+rt("Queue",u)+rt("Served",l?l.served:0)}else if(e.kind==="security"){const l=N.pax&&N.pax.stationById&&N.pax.stationById[e.id],u=l?l.queue.length:0;i="Screening · security",s=e.id,r="Security lane · shared core",o=rt("Status",u>6?"Queued":"Flowing")+rt("Queue",u)+rt("Serving",l?l.serving:0)+rt("Served",l?l.served:0)}else if(e.kind==="immigration"){const l=N.pax&&N.pax.stationById&&N.pax.stationById[e.id],u=l?l.queue.length:0;i="Border · immigration",s=e.id,r="Passport control · shared core",o=rt("Status","Open")+rt("Queue",u)+rt("Serving",l?l.serving:0)+rt("Served",l?l.served:0)}else if(e.kind==="holdroom"){const l=t?t.state(e.gateId):"vacant",u=l==="boarding"?"92%":l==="arriving"?"55%":l==="departing"?"20%":"8%";i=`gate ${e.gateId} · holdroom`,s=`Holdroom ${e.gateId}`,r="Departure lounge",o=rt("Seats",e.seats)+rt("Occupancy",u)+rt("Boarding",ai(l))+rt("Gate",e.gateId)}else if(e.kind==="retail")i=`${e.type==="fnb_unit"?"F&B":"retail"} · concession`,s=e.id,r=e.type==="fnb_unit"?"Food & beverage":"Retail unit",o=rt("Type",e.type==="fnb_unit"?"F&B":"Retail")+rt("Area",`${e.area} m²`);else if(e.kind==="escalator")i="Vertical circulation",s=e.id,r="Escalator / travelator",o=rt("Direction","Up")+rt("Status","Running");else if(e.kind==="jetbridge"){const l=t?t.state(e.gateId):"vacant";i=`gate ${e.gateId} · jet bridge`,s=`Bridge ${e.gateId}`,r="Passenger boarding bridge",o=rt("Docked",l==="vacant"?"No":"Yes")+rt("Aircraft",e.aircraft)}else if(e.kind==="aircraft")i=`stand ${e.gate_id}`,s="Aircraft",r=e.type,o=rt("Stand",e.gate_id)+rt("Type",e.type);else if(e.kind==="vehicle")i="Landside · kerbside traffic",s=e.type,r=`${ai(e.lane)} lane · ${e.direction}`,o=rt("State",ai((e.state||"").replace(/_/g," ")))+rt("Lane",ai(e.lane))+rt("Dwell",e.dwellNominal?`${e.dwellNominal}s`:"—")+rt("ID",e.id);else if(e.kind==="passenger")i="Landside · departing passenger",s="Passenger "+e.id,r="Kerb → concourse → gate",o=rt("Journey",ai(e.stage))+rt("Destination","Gate "+e.gate)+rt("Flow",ai(e.flow))+rt("ID",e.id);else return;let c="";if(e.source==="derived"){const l=e.derivation==="route_stationed"?"route-stationed from the extracted flow spine":e.derivation==="raster_recovered"?"recovered from the raster footprint":e.derivation,u=e.route?` · ${e.route} route`:"";c=`<div style="font-size:9px;color:#8a93a5;margin-top:8px">◆ source: <b style="color:#c7ced8">derived</b> — ${l}${u}${e.along_m!=null?` · ${e.along_m} m along path`:""}</div>`}else e.provenance==="reconstructed"?c='<div style="font-size:9px;color:#8a93a5;margin-top:8px">◆ source: <b style="color:#c7ced8">reconstructed</b> (not vector-surveyed)</div>':e.source&&(c=`<div style="font-size:9px;color:#8a93a5;margin-top:8px">◆ source: <b style="color:#c7ced8">${e.source}</b></div>`);Dr().innerHTML=`<span class="x" id="panelX">✕</span>
    <div class="pt">${i}</div><h2>${s}</h2><div class="sub">${r}</div>
    <div class="grid">${o}</div>${a}${c}`,Dr().classList.remove("hidden"),document.getElementById("panelX").onclick=()=>{Dr().classList.add("hidden"),N.deselect&&N.deselect()}}function a_(){Dr().classList.add("hidden")}const pu=new gg,ea=new me;let Hn=null;const mu=()=>document.getElementById("tooltip");let zd=[];function c_(){const n=N.layers,e=N.gateMeshes.map(t=>t.userData.pickMesh).concat(N.aircraftMeshes);for(const t of["checkin","security","immigration","holdrooms","retail","escalators","jetBridges"])n[t]&&n[t].visible&&e.push(n[t]);if(n.vehicles&&n.vehicles.visible&&N.traffic)for(const t of N.traffic.meshList())e.push(t);return n.passengers&&n.passengers.visible&&N.pax&&e.push(N.pax.bodyMesh),e}function gu(n){return{userData:n,isSynthetic:!0,getWorldPosition:e=>e.copy(n.pos)}}function Nd(n){if(!n)return null;const e=n.object;if(e.userData&&(e.userData.kind==="vehicle"||e.userData.kind==="vehicle_lights")&&N.traffic){const t=N.traffic.lookup(e,n.instanceId);return t?gu(t):null}if(e.userData&&e.userData.kind==="passenger"&&N.pax){const t=N.pax.lookup(e,n.instanceId);return t?gu(t):null}return d_(e)}function l_(){N.scene.traverse(e=>{e.isLight&&zd.push({l:e,i:e.intensity})});const n=N.renderer.domElement;n.addEventListener("pointermove",u_),n.addEventListener("pointerdown",p_),window.addEventListener("keydown",e=>{e.key==="Escape"&&_a()}),N.deselect=_a}function Od(n){const e=N.renderer.domElement.getBoundingClientRect();ea.x=(n.clientX-e.left)/e.width*2-1,ea.y=-((n.clientY-e.top)/e.height)*2+1,pu.setFromCamera(ea,N.camera);const t=pu.intersectObjects(c_(),!0);return t.length?t[0]:null}function u_(n){if(N.walkthrough)return;const e=Nd(Od(n));if(document.body.style.cursor=e?"pointer":"default",f_(e),e){const t=mu();t.style.display="block",t.style.left=n.clientX+14+"px",t.style.top=n.clientY+12+"px",t.innerHTML=h_(e.userData)}else mu().style.display="none"}function d_(n){let e=n;for(;e;){if(e.userData&&e.userData.kind)return e;e=e.parent}return null}function h_(n){const e=N.sim;switch(n.kind){case"gate":return`<b>Gate ${n.id}</b> · ${n.pier} · ${e?e.state(n.id):""}`;case"aircraft":return`<b>Aircraft</b> · ${n.gate_id} · ${n.type}`;case"checkin":return`<b>${n.id}</b> · check-in`;case"security":return`<b>${n.id}</b> · security`;case"immigration":return`<b>${n.id}</b> · immigration`;case"holdroom":return`<b>Holdroom ${n.gateId}</b>`;case"retail":return`<b>${n.id}</b> · ${n.type==="fnb_unit"?"F&B":"retail"}`;case"escalator":return`<b>${n.id}</b> · escalator`;case"jetbridge":return`<b>Bridge ${n.gateId}</b>`;case"vehicle":return`<b>${n.type}</b> · ${n.lane} lane · ${n.state.replace(/_/g," ")}`;case"passenger":return`<b>Passenger</b> · ${n.stage} → ${n.gate}`;default:return`<b>${n.kind}</b>`}}function f_(n){Hn!==n&&(Hn&&Hn.userData.kind==="gate"&&(Hn.userData.mat.emissiveIntensity=.5),Hn=n,Hn&&Hn.userData.kind==="gate"&&(Hn.userData.mat.emissiveIntensity=1.2))}function p_(n){if(N.walkthrough||n.button!==0)return;const e=Nd(Od(n));if(!e){_a();return}m_(e)}function m_(n){N.selection=n,Fd(.45);const e=new P;n.getWorldPosition(e);const t=n.userData.kind==="aircraft"||n.userData.kind==="holdroom"||n.userData.kind==="checkin";cs({target:e,halfH:t?40:24,dur:1e3}),o_(n)}function _a(){N.selection=null,a_(),Fd(1)}function Fd(n){for(const{l:e,i:t}of zd)e.intensity=t*n}const At={},_u=new P(0,1,0),ci=new P,vu=new P,xu=new P;function kd(){const n=document.activeElement;return n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"||n.isContentEditable)}function g_(){window.addEventListener("keydown",n=>{kd()||(At[n.code]=!0,n.code==="KeyR"&&wd(),["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Equal","Minus","NumpadAdd","NumpadSubtract"].includes(n.code)&&n.preventDefault())}),window.addEventListener("keyup",n=>{At[n.code]=!1}),window.addEventListener("blur",()=>{for(const n in At)At[n]=!1}),v_()}function __(n){if(N.walkthrough||kd())return;const e=N.camera,t=N.controls;if(!e||!t||!e.isOrthographicCamera)return;const s=(e.userData.halfH||500)/(e.zoom||1)*1.1*n;e.getWorldDirection(ci),ci.y=0,ci.lengthSq()<1e-6&&ci.set(0,0,-1),ci.normalize(),vu.crossVectors(ci,_u).normalize();let r=0,o=0;if((At.KeyW||At.ArrowUp)&&(o+=1),(At.KeyS||At.ArrowDown)&&(o-=1),(At.KeyD||At.ArrowRight)&&(r+=1),(At.KeyA||At.ArrowLeft)&&(r-=1),r||o){const l=new P().addScaledVector(vu,r*s).addScaledVector(ci,o*s);e.position.add(l),t.target.add(l)}let a=0;At.KeyQ&&(a+=1),At.KeyE&&(a-=1),a&&(xu.copy(e.position).sub(t.target).applyAxisAngle(_u,a*1.2*n),e.position.copy(t.target).add(xu));let c=0;(At.Equal||At.NumpadAdd)&&(c+=1),(At.Minus||At.NumpadSubtract)&&(c-=1),c&&(e.zoom=Xu.clamp(e.zoom*Math.pow(3.2,c*n),t.minZoom,t.maxZoom),e.updateProjectionMatrix())}function v_(){if(localStorage.getItem("iiap.navhint")==="off")return;const n=document.createElement("div");n.id="navhint",n.innerHTML=`
    <div class="nh-row"><b>Navigate</b><span class="nh-x" id="nhx">✕</span></div>
    <div class="nh-grid">
      <span>Orbit</span><b>left-drag</b>
      <span>Pan</span><b>middle / right-drag · WASD / arrows</b>
      <span>Zoom</span><b>scroll (to cursor) · + / −</b>
      <span>Rotate</span><b>Q / E</b>
      <span>Reset</span><b>R</b>
      <span>Walk</span><b>🚶 button, then WASD + mouse, Shift = sprint</b>
    </div>`,Object.assign(n.style,{position:"fixed",left:"50%",top:"64px",transform:"translateX(-50%)",zIndex:200,background:"rgba(17,20,26,0.94)",border:"1px solid #2c333d",borderRadius:"10px",padding:"10px 14px",font:"12px system-ui, sans-serif",color:"#c7ced8",boxShadow:"0 6px 24px rgba(0,0,0,0.45)",maxWidth:"360px",backdropFilter:"blur(6px)"}),document.body.appendChild(n);const e=n.querySelector(".nh-grid");Object.assign(e.style,{display:"grid",gridTemplateColumns:"auto 1fr",gap:"3px 12px",marginTop:"6px"}),n.querySelectorAll(".nh-grid span").forEach(r=>{r.style.color="#8a93a5"}),n.querySelectorAll(".nh-grid b").forEach(r=>{r.style.color="#e6ebf2",r.style.fontWeight="600"});const t=n.querySelector(".nh-row");Object.assign(t.style,{display:"flex",justifyContent:"space-between",alignItems:"center"});const i=n.querySelector("#nhx");Object.assign(i.style,{cursor:"pointer",color:"#8a93a5",padding:"0 2px"});const s=()=>{n.remove(),localStorage.setItem("iiap.navhint","off")};i.onclick=s,setTimeout(()=>{window.addEventListener("keydown",s,{once:!0})},400)}function x_(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const y_=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0},yu={gulf:[["Dubai","DXB"],["Abu Dhabi","AUH"],["Doha","DOH"],["Riyadh","RUH"],["Jeddah","JED"],["Sharjah","SHJ"],["Muscat","MCT"],["Kuwait","KWI"],["Dammam","DMM"]],domestic:[["Karachi","KHI"],["Lahore","LHE"],["Peshawar","PEW"],["Quetta","UET"],["Multan","MUX"],["Faisalabad","LYP"],["Skardu","KDU"]],longhaul:[["London","LHR"],["Manchester","MAN"],["Istanbul","IST"],["Toronto","YYZ"],["Kuala Lumpur","KUL"],["Beijing","PEK"],["Paris","CDG"]]},Mu={gulf:[["EK","Emirates"],["QR","Qatar"],["EY","Etihad"],["SV","Saudia"],["FZ","flydubai"],["G9","Air Arabia"],["PK","PIA"]],domestic:[["PK","PIA"],["PF","AirSial"],["ER","SereneAir"],["PA","AirBlue"]],longhaul:[["PK","PIA"],["TK","Turkish"],["BA","British A/W"],["MH","Malaysia"]]},M_=new Set(["2024-04-10","2024-04-11","2024-06-17","2024-06-18","2025-03-31","2025-04-01","2025-06-07","2025-06-08","2026-03-20","2026-03-21","2026-05-27","2026-05-28"]);function S_(n,e){const t=n.getMonth()+1,i=n.getDay(),s=i===6||i===0;let r=s?1.06:1;const o=t>=6&&t<=8?"summer peak":t===12||t<=2?"winter trough":"shoulder";r*=o==="summer peak"?1.25:o==="winter trough"?.85:1;let a=null;M_.has(e)?(a="Eid surge",r*=1.55):t===6||t===7?(a="Hajj / summer outbound",r*=1.32):(t===3||t===4)&&(a="Umrah (Ramadan) season",r*=1.18);const c=`${s?"weekend":"weekday"} · ${o}${a?" · "+a:""}`;return{weekend:s,season:o,peak:a,mult:r,pattern:c,hajjBias:a&&/Hajj|Umrah/.test(a)}}const b_=[2,2,3,5,7,8,9,9,8,6,5,4,4,4,5,6,6,6,7,8,8,7,5,3];function Bd(n){const e=new Date(n+"T00:00:00"),t=x_(y_(n)),i=S_(e,n),s=$e.gates.map(p=>p.id),o=Math.round(52*i.mult),a=i.hajjBias?{gulf:.55,domestic:.28}:{gulf:.44,domestic:.4},c=[],l={};for(let p=0;p<o;p++){let _=b_.map((O,B)=>i.weekend?O*(B>=9?1.25:.8):O);const g=_.reduce((O,B)=>O+B,0);let m=t()*g,h=0;for(;h<24&&(m-=_[h],!(m<=0));h++);const y=Math.floor(t()*60),v=h*60+y;let x=t(),C=x<a.gulf?"gulf":x<a.gulf+a.domestic?"domestic":"longhaul";i.hajjBias&&t()<.3&&(C="gulf");const w=yu[C][Math.floor(t()*yu[C].length)],S=Mu[C][Math.floor(t()*Mu[C].length)],U=C==="longhaul"?t()<.85:C==="gulf"?t()<(i.hajjBias?.55:.35):t()<.05,M=U?["B777-300ER","A330-300","B787-9"][Math.floor(t()*3)]:["A320","B737-800","A321"][Math.floor(t()*3)],E=U?240+Math.floor(t()*160):120+Math.floor(t()*70);let k=null;const W=s.slice().sort((O,B)=>(l[O]||0)-(l[B]||0));for(const O of W)if((l[O]||0)<=v){k=O;break}k||(k=W[0]),l[k]=v+75;const D=t()<(i.peak?.16:.09)?10+Math.floor(t()*50):0;c.push({id:`${S[0]}-${100+Math.floor(t()*800)}`,airline:S[1],dest:w[0],iata:w[1],cat:C,gate:k,etd:v,ac:M,wide:U,pax:E,delayMin:D})}c.sort((p,_)=>p.etd-_.etd);const u=new Array(24).fill(0);c.forEach(p=>u[Math.floor(p.etd/60)]++);const d=u.indexOf(Math.max(...u)),f=Math.round(100*c.filter(p=>p.wide).length/c.length);return{date:n,flights:c,profile:{totalDep:c.length,peakHour:d,wideShare:f,pattern:i.pattern,weekend:i.weekend,season:i.season,peak:i.peak,byHour:u}}}function Hd(n,e,t={}){const i=n.etd*60+n.delayMin*60,s=(e%86400+86400)%86400;return t.groundStop&&s<i?{state:"Delayed",label:`Delayed +${n.delayMin||30}m`,delayed:!0}:n.delayMin&&s<i?{state:"Delayed",label:`Delayed +${n.delayMin}m`,delayed:!0}:s>=i?{state:"Departed",label:"Departed",delayed:!1}:s>=i-40*60?{state:"Boarding",label:"Boarding",delayed:!1}:s>=i-120*60?{state:"On time",label:"On time",delayed:!1}:{state:"Scheduled",label:"Scheduled",delayed:!1}}const Xr=typeof MessageChannel<"u"?new MessageChannel:null,Gd=[];Xr&&(Xr.port1.onmessage=()=>{const n=Gd.shift();n&&n()});function E_(n){!(typeof document<"u"&&document.hidden)&&typeof requestAnimationFrame<"u"?requestAnimationFrame(n):Xr?(Gd.push(n),Xr.port2.postMessage(0)):setTimeout(n,0)}const Su=2,ks=300,Ar=48,ta=44,w_=15*60,T_=[{id:"Check-in Queue",area:90,key:"qChk"},{id:"Security Queue",area:42,key:"qSec"},{id:"Immigration Queue",area:45,key:"qImm"}],A_=n=>n>=1.5?"BLOCKED":n>=.8?"CONGESTED":null;function C_(n){const e=new Float64Array(1440);for(const t of n.flights){const i=t.etd-180,s=t.etd-45,r=t.pax/Math.max(1,s-i);for(let o=i;o<s;o++)e[(o%1440+1440)%1440]+=r}return e}let R_=1;function Ha(n){return{id:"R"+R_++,config:n,state:"configured",result:null,label:L_(n)}}function L_(n){const e=[];return n.disr.secClose&&e.push("sec−"),n.disr.chkRed&&e.push("chk−"),n.disr.gs&&e.push("stop"),n.disr.kerb&&e.push("kerb"),`${n.date} · ${n.securityLanes}L ${n.checkinDesks}D · ${e.join(" ")||"baseline"}`}function Ga(n,e={}){const t=n.config,i=t.sched||Bd(t.date),s=C_(i),r=N.pax;n.state="running";const o=t.disr;r.reset(),r.headless=!0,N.runActive=!0,N.groundStop=!!o.gs,r.openStations("security",o.secClose?2:t.securityLanes),r.openStations("checkin",Math.max(1,Math.ceil((o.chkRed?t.checkinDesks*.6:t.checkinDesks)/8)));const a=r.counts.immigrationUnits||(r.stations.immigration||[]).length;r.openStations("immigration",o.imm?Math.max(1,Math.ceil(a*.5)):a);const c=o.gate?Math.max(1,t.gates-4):t.gates;r.setControls({openGates:c,walkSpeed:o.esc?t.walkSpeed*.8:t.walkSpeed,arrivalRate:0}),t.demandMult=o.late?1.25:1,N.sim.playing=!0,N.sim.speed=1;const[l,u]=t.window,d=l*3600,f=u*3600;let p=d,_=d;const g=[],m=[],h=[],y={};let v=null;const x=r.density.x0,C=r.density.z0,w=r.density.nx*r.density.cell,S=r.density.nz*r.density.cell;function U(){const W=new Float32Array(Ar*ta);for(const J of r.agents){const D=Math.min(Ar-1,Math.max(0,(J.pos.x-x)/w*Ar|0)),O=Math.min(ta-1,Math.max(0,(J.pos.z-C)/S*ta|0));W[O*Ar+D]+=1}return W}function M(W,J){for(const D of T_){const O=A_((J[D.key]||0)/D.area);O&&!y[D.id]?(y[D.id]={from:W,state:O},m.push({t:W,msg:`${D.id} → ${O}`,sev:O})):O&&y[D.id]&&y[D.id].state!==O?(y[D.id].state=O,m.push({t:W,msg:`${D.id} → ${O}`,sev:O})):!O&&y[D.id]&&(h.push({seg:D.id,from:y[D.id].from,to:W,state:y[D.id].state}),delete y[D.id])}}function E(){for(const W in y)h.push({seg:W,from:y[W].from,to:f,state:y[W].state});N.runActive=!1,r.headless=!1,n.result=I_(t,i,g,m,h,r.stationSummary()),n.state="complete",e.onDone&&e.onDone(n)}function k(){if(n._cancelled){N.runActive=!1,r.headless=!1,n.state="configured";return}const W=performance.now()+10;for(;p<f&&performance.now()<W;){const J=Math.floor(p/60)%1440,D=s[J]*(t.disr.kerb?1.5:1)*(t.demandMult||1);if(r.setControls({arrivalRate:D}),N.sim.clock=p,r.update(Su),p>=_){const O=r.snapshot(),B=O.bottleneck;B!==v&&(B&&m.push({t:p,msg:`bottleneck → ${B}`,sev:"BLOCKED"}),v=B),M(p,O),g.push({t:p,min:J,rate:D,...O,dens:U()}),_+=ks}p+=Su}e.onProgress&&e.onProgress((p-d)/(f-d),p),p<f?E_(k):E()}return k(),n}const Pn=5*60,Kn=10*60,P_=2*ks,ys={checkin:"wChk",security:"wSec",immigration:"wImm"},D_={checkin:"pChk",security:"pSec",immigration:"pImm"},Vd={checkin:"qChk",security:"qSec",immigration:"qImm"},qr=["checkin","security","immigration"];function I_(n,e,t,i,s,r){const o=g=>t.reduce((m,h)=>Math.max(m,h[g]||0),0),a=(g,m)=>t.filter(h=>(h[g]||0)>m).length*ks,c=g=>({peakWait:o(ys[g]),p90Wait:o(D_[g]),maxQ:o(Vd[g]),strainT:a(ys[g],Pn),overT:a(ys[g],Kn),aboveThresh:a(ys[g],w_),processed:r[g].served}),l=t.map(g=>{let m=null,h=Pn;for(const y of qr){const v=g[ys[y]]||0;v>h&&(h=v,m=y)}return{t:g.t,type:m}}),u=[];for(const g of l){const m=u[u.length-1];m&&m.type===g.type?m.to=g.t:u.push({type:g.type,from:g.t,to:g.t})}const d=u.filter(g=>g.type&&g.to-g.from>=P_),f=t.filter(g=>Math.max(g.wChk||0,g.wSec||0,g.wImm||0)>Kn).length*ks,p=Math.max(o("wChk"),o("wSec"),o("wImm")),_={checkin:c("checkin"),security:c("security"),immigration:c("immigration"),peakLoad:o("load"),totalProcessed:r.security.served,comfortExceeded:f,bnSpans:d,peakWaitMin:p/60,status:p>Kn?"over":p>Pn?"strain":"ok"};return{config:n,sched:e,timeline:t,events:i,failures:s,summary:_,verdict:U_(_)}}const Wd={STRAIN:Pn,OVER:Kn},va=n=>{const e=(n%86400+86400)%86400;return`${String(Math.floor(e/3600)).padStart(2,"0")}:${String(Math.floor(e%3600/60)).padStart(2,"0")}`},Va=n=>{const e=Math.floor(n/3600),t=Math.round(n%3600/60);return e?`${e}h ${t}m`:`${t}m`},Yr={checkin:"Check-in",security:"Security",immigration:"Immigration"};function Rn(n){return(n/60).toFixed(n<60?1:0)}function U_(n){const e=qr.reduce((a,c)=>n[c].peakWait>n[a].peakWait?c:a),t=Rn(n[e].peakWait),i=Rn(n[e].p90Wait);if(n.status==="ok")return`Comfortable day — every checkpoint stayed under ${Rn(Pn)} min. Peak wait was ${t} min at ${Yr[e].toLowerCase()}.`;const s=n.bnSpans[0],r=s?` first from ${va(s.from)}`:"",o=n.comfortExceeded>0?` Terminal was over comfortable capacity (>${Rn(Kn)} min) for ${Va(n.comfortExceeded)}.`:"";return`${Yr[e]} is the binding constraint${r} — peak wait ${t} min (P90 ${i} min).${o}`}function $d(n){const{sched:e,timeline:t,summary:i}=n,s=e.flights.reduce((h,y)=>h+y.pax,0),r=new Array(24).fill(0);e.flights.forEach(h=>r[Math.floor(h.etd/60)%24]+=h.pax);const o=(h,y)=>{let v=t[0];for(const x of t)if(x.t<=h)v=x;else break;return v&&v[y]||0},a=[],c=[];for(const h of e.flights){const y=(h.etd-75)*60,v=o(y,"wSec");v>Pn&&a.push({f:h,w:v,risk:v>Kn?"high":"med",reason:`${Rn(v)} min security wait around ${va(y)}`}),h.delayMin&&c.push({f:h,delayMin:h.delayMin,reason:`airline delay +${h.delayMin} min`})}a.sort((h,y)=>y.w-h.w),c.sort((h,y)=>y.delayMin-h.delayMin);const l=qr.map(h=>({fixture:h,peakWait:i[h].peakWait,p90Wait:i[h].p90Wait,maxQ:i[h].maxQ,strainT:i[h].strainT,overT:i[h].overT,processed:i[h].processed,series:t.map(y=>y[Vd[h]]||0)})),u=48,d=44,f=new Float32Array(u*d);for(const h of t)if(h.dens)for(let y=0;y<f.length;y++)f[y]+=h.dens[y];const p=t.reduce((h,y)=>{const v=Math.max(y.wChk||0,y.wSec||0,y.wImm||0);return v>h.w?{w:v,t:y.t}:h},{w:0,t:t[0]?t[0].t:0}),_=qr.reduce((h,y)=>i[y].peakWait>i[h].peakWait?y:h),g=i.bnSpans[0],m=[];if(i[_].peakWait>Pn){const h=_==="security",y=_==="checkin";h?n.config.securityLanes:y&&n.config.checkinDesks,m.push({sev:i[_].peakWait>Kn?"crit":"warn",ref:"congestion",title:`Add ${Yr[_].toLowerCase()} capacity`,text:`${Yr[_]} peaked at ${Rn(i[_].peakWait)} min (comfort target ${Rn(Kn)} min)${g?`, binding from ${va(g.from)}`:""}. Open more ${h?"lanes":"desks"}, then re-run to measure the reduction.`,fix:h?{slider:"sec",value:7,label:"Re-run at 7 lanes"}:y?{slider:"chk",value:56,label:"Re-run at all desks"}:null})}return a.length&&m.push({sev:a.some(h=>h.risk==="high")?"crit":"warn",ref:"atrisk",title:`${a.length} departures at queueing risk`,text:`Passengers for ${a.length} flights face >${Rn(Pn)}-min queues near boarding. Add processing ahead of those banks or hold the worst-affected departures.`}),i.peakLoad>280&&m.push({sev:"warn",ref:"footfall",title:"Terminal near occupancy limit",text:`Peak concurrent occupancy reached ${i.peakLoad}. Stagger kerb arrivals or add processing to ease crowding.`}),i.comfortExceeded>30*60&&m.push({sev:"warn",ref:"timeline",title:"Sustained over-capacity",text:`A queue was over comfortable capacity for ${Va(i.comfortExceeded)} — a structural shortfall, not a single peak.`}),m.length||m.push({sev:"ok",ref:"headline",title:"No action needed",text:`Every queue stayed within comfortable limits (under ${Rn(Pn)} min) all day.`}),{footfall:s,byHourPax:r,queueRisk:a,schedDelayed:c,congestion:l,cum:f,cumMeta:{nx:u,nz:d},recs:m,worst:_,peakLoad:i.peakLoad,peakHour:e.profile.peakHour,peakWaitSec:p.w,peakWaitAt:p.t,status:i.status}}function z_(n,e){var a,c;const t=[],i=(l,u,d,f=_=>_.toFixed(1),p=!0)=>{const _=d-u;t.push({label:l,a:f(u),b:f(d),delta:(_>=0?"+":"")+f(_),worse:p?_>0:_<0,same:Math.abs(_)<1e-6})};for(const l of["checkin","security","immigration"])i(`${l} peak wait (min)`,n.summary[l].peakWait/60,e.summary[l].peakWait/60),i(`${l} max queue`,n.summary[l].maxQ,e.summary[l].maxQ,u=>u.toFixed(0));i("peak load",n.summary.peakLoad,e.summary.peakLoad,l=>l.toFixed(0)),i("comfort exceeded (min)",n.summary.comfortExceeded/60,e.summary.comfortExceeded/60,l=>l.toFixed(0)),i("total processed",n.summary.totalProcessed,e.summary.totalProcessed,l=>l.toFixed(0),!1);const s=(e.summary.peakWaitMin-n.summary.peakWaitMin).toFixed(0),r=(((a=e.summary.bnSpans[0])==null?void 0:a.from)??0)-(((c=n.summary.bnSpans[0])==null?void 0:c.from)??0),o=Math.abs(r)>ks?` and pushed the first bottleneck ${Va(Math.abs(r))} ${r<0?"earlier":"later"}`:"";return{rows:t,verdict:`Config B ${s>=0?"added":"cut"} ${Math.abs(s)} min ${s>=0?"to":"from"} peak wait${o}.`}}const fn=(n,e,t)=>{const i=document.createElement(n);return e&&(i.className=e),t!=null&&(i.innerHTML=t),i},Ir=n=>{const e=(n%86400+86400)%86400;return`${String(Math.floor(e/3600)).padStart(2,"0")}:${String(Math.floor(e%3600/60)).padStart(2,"0")}`},yi=n=>(n/60).toFixed(1),xa=n=>(n||"").replace(/^\w/,e=>e.toUpperCase()),te=n=>document.getElementById(n),mn={OK:"var(--signal-ok)",BUSY:"var(--signal-busy)",CONGESTED:"var(--signal-warn)",BLOCKED:"var(--signal-crit)",checkin:"#58a6ff",security:"#d29922",immigration:"#a371f7"},N_=n=>`color-mix(in srgb, ${mn[n]} 14%, transparent)`,O_=[{id:"Entrance Hall",area:900,get:n=>n.zoneOccupancy().Entrance},{id:"Check-in → Security",area:360,get:n=>n.agents.filter(e=>e.stage==="to_security").length},{id:"Security → Junction",area:260,get:n=>n.agents.filter(e=>e.stage==="to_immigration").length},{id:"South Pier",area:1400,get:n=>n.zoneOccupancy()["South Pier"]},{id:"East Concourse",area:1400,get:n=>n.zoneOccupancy()["East Concourse"]},{id:"North Concourse",area:1400,get:n=>n.zoneOccupancy()["North Concourse"]},{id:"Check-in Queue",area:90,get:n=>n.stats.atCheckin},{id:"Security Queue",area:42,get:n=>n.stats.atSec},{id:"Immigration Queue",area:45,get:n=>n.stats.atImm}],F_=n=>n<.3?"OK":n<.8?"BUSY":n<1.5?"CONGESTED":"BLOCKED",bu={Entrance:"landside","Check-in Hall":"core",Security:"core",Immigration:"core","Retail/Concourse":"core","South Pier":"south","East Concourse":"east","North Concourse":"north"},k_=[["overview","Overview"],["core","Departures"],["south","South Pier"],["east","East Concourse"],["north","North Concourse"],["security","Security"],["landside","Portal"]],jr={Passengers:["passengers"],Aircraft:["aircraft"],Routes:["greenFlow","magentaFlow","laneMarkings"],Buildings:["buildingShell","floorPlan","columns","structure","roof"]},gi=[{key:"secClose",id:"x-sec",label:"Security lane closure",desc:"2 lanes offline",param:'P.openStations("security", 2)',sum:"2 security lanes closed",live:(n,e)=>n.openStations("security",e?2:+te("s-sec").value||n.counts.securityUnits)},{key:"chkRed",id:"x-chk",label:"Check-in reduction",desc:"40% of counters closed",param:'P.openStations("checkin", 60%)',sum:"check-in reduced 40%",live:(n,e)=>n.openStations("checkin",e?Math.max(1,Math.ceil((+te("s-chk").value||n.counts.checkinDesks)*.6/8)):Math.max(1,Math.ceil((+te("s-chk").value||n.counts.checkinDesks)/8)))},{key:"gs",id:"x-gs",label:"Ground stop",desc:"Departures halted 2h",param:"app.groundStop = true",sum:"2h ground stop",live:(n,e)=>{N.groundStop=e}},{key:"kerb",id:"x-kerb",label:"Kerb congestion",desc:"Dwell doubled, kerb arrivals +50%",param:"arrivalRate ×1.5",sum:"kerb congestion",live:(n,e)=>{N.kerbCongestion=e,n.setControls({arrivalRate:e?(+te("s-arr").value||30)*1.5:+te("s-arr").value||30})}},{key:"imm",id:"x-imm",label:"Immigration understaffing",desc:"50% of desks closed",param:'P.openStations("immigration", 50%)',sum:"immigration 50% staffed",more:!0,live:(n,e)=>{const t=n.counts.immigrationUnits||n.stations.immigration.length;n.openStations("immigration",e?Math.max(1,Math.ceil(t*.5)):t)}},{key:"gate",id:"x-gate",label:"Gate closure",desc:"One pier offline, flights reassigned",param:"openGates − 4",sum:"one pier closed",more:!0,live:(n,e)=>n.setControls({openGates:e?Math.max(1,(+te("s-gat").value||n.counts.gates)-4):+te("s-gat").value||n.counts.gates})},{key:"late",id:"x-late",label:"Late arrival bank",desc:"Inbound delays compress departures",param:"demand ×1.25 / arrival ×1.4",sum:"late arrival bank",more:!0,live:(n,e)=>{N.lateBank=e,n.setControls({arrivalRate:e?(+te("s-arr").value||30)*1.4:+te("s-arr").value||30})}},{key:"esc",id:"x-esc",label:"Escalator outage",desc:"One circulation element offline",param:"walkSpeed ×0.8",sum:"escalator outage",more:!0,live:(n,e)=>n.setControls({walkSpeed:e?.8:1})}];let kt=null,ct=qd(),ns=[],Ur={},Eu=null,ya="live",Vn=!0,hi="Overview";const Cs=new Set,Xd="iiap.console.v2";function qd(){return{t:[],thru:[],secW:[],cong:[],qc:[],qs:[],qi:[],trans:[],load:[]}}function B_(n,e,t){cs({target:new P(n,0,e),halfH:t})}function H_(n){N.gotoViewpoint&&bu[n]&&N.gotoViewpoint(bu[n])}function Yd(n){const e=(N.pax.stations[n]||[])[0];e&&B_(e.pos.x,e.pos.z,45)}function G_(n,e){n==="walk"?(N.toggleWalk&&N.toggleWalk(),hi="Walkthrough"):n==="topdown"?(cs({target:new P(0,0,40),dir:new P(0,1,8e-4).normalize(),halfH:Math.max(850,750)*.6}),hi="Top-Down"):n==="security"?(Yd("security"),hi="Security"):N.gotoViewpoint&&(N.gotoViewpoint(n),hi=e||xa(n)),jd()}function jd(){te("vph-vname")&&(te("vph-vname").textContent=hi),document.querySelectorAll(".vp-card").forEach(n=>n.classList.toggle("on",n.dataset.label===hi)),document.querySelectorAll("#vph-seg .pill").forEach(n=>n.classList.toggle("on",n.dataset.label===hi))}function V_(){xv(),cv(),lv(),uv(),_v(),W_(),yv(),Jr("2025-06-17"),jd(),setInterval(Sv,500)}function W_(){const n=fn("div","runmodal","");n.id="runmodal",te("viewport").appendChild(n),te("d-runday").onclick=ro}function $_(){const n=t=>te("s-"+t)?+te("s-"+t).value:0,e={};return gi.forEach(t=>e[t.key]=!!(te(t.id)&&te(t.id).checked)),{date:te("d-date").value,window:[0,24],disr:e,securityLanes:n("sec"),checkinDesks:n("chk"),gates:n("gat"),walkSpeed:1}}function wu(){const n=te("d-runzone");n&&(n.innerHTML='<button id="d-runday" class="b run-primary">▶ Run full day → result</button>',te("d-runday").onclick=ro)}function ro(){const n=$_(),e=Ha(n),t=te("d-runzone");t.innerHTML=`<div class="runprog"><div class="rp-top"><span>Simulating full day…</span><b id="rp-t">00:00</b></div>
    <div class="rp-bar"><div id="rp-fill"></div></div><button class="b out" id="rp-cancel">Cancel</button></div>`,te("rp-cancel").onclick=()=>{e._cancelled=!0,wu()};const i=performance.now();Ga(e,{onProgress:(s,r)=>{const o=te("rp-fill");o&&(o.style.width=(s*100).toFixed(1)+"%",te("rp-t").textContent=Vs(r))},onDone:s=>{s._wall=((performance.now()-i)/1e3).toFixed(1),wu(),Y_(s),Kd()}})}function Kd(){N.runActive=!1,N.pax.headless=!1,N.pax.update&&N.pax.update(.001)}const Vs=n=>{const e=(n%86400+86400)%86400;return`${String(Math.floor(e/3600)).padStart(2,"0")}:${String(Math.floor(e%3600/60)).padStart(2,"0")}`},Zd=n=>{const e=Math.floor(n/3600),t=Math.round(n%3600/60);return e?`${e}h ${t}m`:`${t}m`};let Xi=!1;const Ma=n=>n>=1e3?(n/1e3).toFixed(1)+"k":String(Math.round(n)),Kr=Wd.OVER,X_=Wd.STRAIN,Jd={checkin:"Check-in",security:"Security",immigration:"Immigration"},Tu={ok:{label:"Comfortable",cls:"ok"},strain:{label:"Under strain",cls:"warn"},over:{label:"Over capacity",cls:"crit"}},is=n=>`${(n/60).toFixed(n<600?1:0)} min`,Qd=n=>n>Kr?"crit":n>X_?"warn":"ok",Au={ok:"var(--signal-ok)",warn:"var(--signal-warn)",crit:"var(--signal-crit)"};function q_(n,e=i=>i.toFixed(1),t=!0){return n==null?'<span class="dlt dim">— vs base</span>':Math.abs(n)<1e-6?'<span class="dlt dim">= base</span>':`<span class="dlt ${(t?n>0:n<0)?"bad":"good"}">${n>0?"+":""}${e(n)} vs base</span>`}function qi(n,e,t,i,s){return`<div class="rtile${s?" s-"+s:""}"><div class="rt-l">${n}</div><div class="rt-v">${e}<u>${t||""}</u></div>${i||""}</div>`}function Y_(n){const e=n.result,t=e.summary,i=$d(e),s=te("runmodal");s.classList.add("open");const r=Tu[i.status]||Tu.ok,o=t.peakWaitMin*60,a=e.verdict.split(". "),c=a.shift()+(a.length?".":""),l=a.join(". ");s.innerHTML=`<div class="rm-card report${Xi?" expanded":""}">
    <div class="rm-top"><div><div class="rm-h">Airport day report</div><div class="rm-sub2">${e.sched.date} · ${e.sched.profile.pattern}</div></div>
      <div class="rm-actions"><button id="rm-pdf" class="rm-x" title="Save as PDF">⭳</button><button id="rm-expand" class="rm-x" title="Expand">${Xi?"🗕":"🗖"}</button><button id="rm-x" class="rm-x">✕</button></div></div>
    <div class="rm-scroll" id="rm-scroll">
    <div class="verdict status-${r.cls}"><div class="v-topline"><span class="status-pill s-${r.cls}">${r.label}</span><span class="badge warn" title="Synthetic schedule derived from the date, not an actual ISB timetable.">MODELLED</span></div>
      <div class="v-lead">${c}</div>${l?`<div class="v-sub">${l}</div>`:""}
      <div class="v-meta">${n.label} · simulated in <b>${n._wall}s</b></div></div>

    <div class="cmp-band" id="rpt-cmp"><span class="cmp-load">Comparing against best-case baseline (all capacity open)…</span></div>

    <div class="rpt-tiles">
      ${qi("Departures",e.sched.flights.length,"","",null)}
      ${qi("Footfall",Ma(i.footfall),"pax","",null)}
      ${qi("Peak in terminal",t.peakLoad,"",'<span class="dlt dim" id="dl-load">—</span>',t.peakLoad>280?"warn":null)}
      ${qi("Peak wait",is(o).replace(" min",""),"min",'<span class="dlt dim" id="dl-wait">—</span>',Qd(o))}
      ${qi("Over capacity",Zd(t.comfortExceeded),"",'<span class="dlt dim" id="dl-over">—</span>',t.comfortExceeded>0?"crit":"ok")}
      ${qi("Queueing risk",i.queueRisk.length,"flt",'<span class="dlt dim" id="dl-risk">—</span>',i.queueRisk.length?"warn":"ok")}</div>

    <div class="rpt-sec" id="sec-timeline"><div class="rpt-h">📈 How the day unfolded</div>
      <div class="rpt-explain">Bold line = the <b>worst checkpoint wait</b> at each moment — <b>green</b> while comfortable, <b>amber/red</b> once queues build (the y-axis auto-scales to the day). Faint area = how <b>full the terminal</b> is. Dashed line = the ${Kr/60|0}-min comfort ceiling; shaded bands = sustained bottlenecks. Hover for exact values.</div>
      <div class="tl-wrap">${Q_(e)}<div class="tl-read" id="tl-read"></div></div></div>

    <div class="rpt-sec" id="sec-congestion"><div class="rpt-h">🚦 Congestion by checkpoint</div>${sv(i)}</div>

    <div class="rpt-sec" id="sec-atrisk"><div class="rpt-h">✈️ Departures at queueing risk <span class="rpt-count">${i.queueRisk.length}</span></div>
      <div class="rpt-explain">Flights whose passengers may not clear security in time — the only delay this model attributes to <b>terminal performance</b>.</div>
      ${i.queueRisk.length?tv(i.queueRisk):'<div class="muted">None — every departure cleared processing comfortably.</div>'}
      ${i.schedDelayed.length?`<details class="sched-det"><summary>${i.schedDelayed.length} flights delayed by schedule (exogenous — not terminal-caused)</summary>${nv(i.schedDelayed)}</details>`:""}</div>

    <div class="rpt-sec" id="sec-footfall"><div class="rpt-h">👥 Footfall through the day</div>
      <div class="rpt-explain">Scheduled departing passengers by hour · busiest hour <b>${String(i.peakHour).padStart(2,"0")}:00</b> · total ${Ma(i.footfall)} pax over ${e.sched.flights.length} flights.</div>
      ${iv(i)}</div>

    <div class="rpt-sec" id="sec-heat"><div class="rpt-h">🔥 Where crowds built up (whole day)</div>
      <div class="rpt-cols"><div><div class="heatframe planframe"><canvas id="rpt-heat" width="288" height="176"></canvas>
        <span class="pl pl-top">Entrance / kerb</span><span class="pl pl-bot">Concourse · piers</span><span class="pl pl-mid">Check-in → Security → Immigration</span></div>
        <div class="heat-legend"><span>quiet</span><div class="heat-ramp"></div><span>busy</span></div></div>
      <div class="hotspots" id="rpt-hot"></div></div></div>

    <div class="rpt-sec plan"><div class="rpt-h">✅ Recommended action plan</div>${rv(i)}</div>
    </div>
    <div class="btn-row"><button id="rm-again" class="b">↻ Run again</button><button id="rm-close" class="b">Close</button></div>
  </div>`,te("rm-x").onclick=te("rm-close").onclick=()=>s.classList.remove("open"),te("rm-expand").onclick=()=>{Xi=!Xi,s.querySelector(".rm-card").classList.toggle("expanded",Xi),te("rm-expand").textContent=Xi?"🗕":"🗖"},te("rm-pdf").onclick=()=>window.print(),te("rm-again").onclick=ro,av(i),ev(e),s.querySelectorAll(".rec-fix").forEach(u=>u.onclick=()=>ov(u.dataset.slider,+u.dataset.val)),s.querySelectorAll(".rec-link[data-ref]").forEach(u=>u.onclick=()=>{const d=te("sec-"+u.dataset.ref);d&&d.scrollIntoView({behavior:"smooth",block:"start"})}),s.querySelectorAll(".risk-row[data-g]").forEach(u=>u.onclick=()=>{s.classList.remove("open"),N.searchGate&&N.searchGate(u.dataset.g)}),Z_(e.sched.date,n,(u,d)=>J_(i,e,u,d))}let Cr={key:null,R:null};function j_(n){const e=N.pax.counts;return{date:n,window:[0,24],disr:{},securityLanes:e.securityUnits,checkinDesks:e.checkinDesks,gates:e.gates,walkSpeed:1}}function K_(n){const e=N.pax.counts;return n&&gi.every(t=>!n.disr[t.key])&&n.securityLanes===e.securityUnits&&n.checkinDesks===e.checkinDesks&&n.gates===e.gates}function Z_(n,e,t){if(K_(e.config)){t(e,!0);return}if(Cr.key===n&&Cr.R){t(Cr.R,!1);return}const i=Ha(j_(n));Ga(i,{onDone:s=>{Cr={key:n,R:s},Kd(),te("rpt-cmp")&&t(s,!1)}})}function J_(n,e,t,i){const s=te("rpt-cmp");if(!s)return;const r=t.result,o=$d(r),a=e.summary,c=r.summary,l=(p,_,g,m,h)=>{const y=te(p);y&&(y.outerHTML=q_(_-g,m,h).replace('class="dlt',`id="${p}" class="dlt`))};if(l("dl-load",a.peakLoad,c.peakLoad,p=>p.toFixed(0)),l("dl-wait",a.peakWaitMin,c.peakWaitMin,p=>p.toFixed(1)+"m"),l("dl-over",a.comfortExceeded/60,c.comfortExceeded/60,p=>p.toFixed(0)+"m"),l("dl-risk",n.queueRisk.length,o.queueRisk.length,p=>p.toFixed(0)),i){s.innerHTML='<span class="cmp-self">This run <b>is</b> the best-case baseline — all capacity open, no disruptions.</span>';return}const u=a.peakWaitMin-c.peakWaitMin,d=(a.comfortExceeded-c.comfortExceeded)/60,f=u<=.1?"matches the best case":`adds <b>${u.toFixed(1)} min</b> to peak wait${d>1?` and <b>${d.toFixed(0)} min</b> over capacity`:""} versus all capacity open`;s.innerHTML=`<span class="cmp-tag">VS BASELINE</span><span class="cmp-txt">This configuration ${f}. Baseline peak wait ${c.peakWaitMin.toFixed(1)} min.</span>`}function Q_(n){const e=n.timeline;if(!e.length)return"";const t=560,i=150,s=30,r=16,o=14,a=t-s-8,c=i-r-o,l=e[0].t,u=e[e.length-1].t||l+1,d=H=>s+(H-l)/(u-l)*a,f=H=>Math.max(H.wChk||0,H.wSec||0,H.wImm||0),p=Math.max(...e.map(f))/60,g=(H=>{for(const Z of[1,2,3,5,7,10,15,20,30,45,60])if(H<=Z)return Z;return Math.ceil(H/30)*30})(Math.max(p*1.3,1)),m=H=>o+c-Math.min(1,H/g)*c,h=n.summary.status,y=h==="over"?"var(--signal-crit)":h==="strain"?"var(--signal-warn)":"var(--signal-ok)",v=Math.max(1,...e.map(H=>H.load||0)),x=e.map(H=>`${d(H.t).toFixed(1)},${(o+c-H.load/v*c*.92).toFixed(1)}`).join(" "),C=`<polygon points="${s},${o+c} ${x} ${s+a},${o+c}" fill="var(--signal-busy)" opacity=".08"/><polyline points="${x}" fill="none" stroke="var(--signal-busy)" stroke-width=".8" opacity=".3"/>`,w=e.map(H=>`${d(H.t).toFixed(1)},${m(f(H)/60).toFixed(1)}`).join(" "),S=n.summary.bnSpans.map(H=>{const Z=d(H.from),Q=d(H.to)-d(H.from);return`<rect x="${Z.toFixed(1)}" y="${o}" width="${Q.toFixed(1)}" height="${c}" fill="${mn[H.type]||"#888"}" opacity=".14"/>${Q>26?`<text x="${(Z+Q/2).toFixed(1)}" y="${o+8}" text-anchor="middle" fill="${mn[H.type]}" font-size="7">${Jd[H.type]}</text>`:""}`}).join(""),U=[0,g/2,g].map(H=>`<line x1="${s}" y1="${m(H)}" x2="${s+a}" y2="${m(H)}" stroke="var(--border-subtle)" stroke-width=".5"/><text x="${s-3}" y="${m(H)+2}" text-anchor="end" fill="var(--text-dim)" font-size="7">${H%1?H.toFixed(1):H}</text>`).join("");let M;if(g>=8){const H=m(Kr/60);M=`<line x1="${s}" y1="${H}" x2="${s+a}" y2="${H}" stroke="var(--signal-crit)" stroke-dasharray="3 3" stroke-width="1" opacity=".7"/><text x="${s+a}" y="${H-2}" text-anchor="end" fill="var(--signal-crit)" font-size="7">${Kr/60|0}-min comfort line</text>`}else M=`<text x="${s+a}" y="${o+6}" text-anchor="end" fill="var(--signal-ok)" font-size="7">✓ all day under the 10-min comfort line</text>`;const E=[];for(let H=Math.ceil(l/3600);H<=u/3600;H+=3)E.push(`<text x="${d(H*3600).toFixed(1)}" y="${i-3}" text-anchor="middle" fill="var(--text-dim)" font-size="7">${String(H).padStart(2,"0")}</text>`);const k=e.reduce((H,Z)=>f(Z)>f(H)?Z:H),W=d(k.t),J=m(f(k)/60),D=Math.max(s+2,Math.min(W,s+a-78)),O=`<circle cx="${W.toFixed(1)}" cy="${J.toFixed(1)}" r="2.5" fill="${y}"/><text x="${D.toFixed(1)}" y="${Math.max(J-5,o+12).toFixed(1)}" fill="${y}" font-size="8">peak ${p<10?p.toFixed(1):p.toFixed(0)}m @ ${Vs(k.t)}</text>`,B="wg"+(h||"ok");return`<svg viewBox="0 0 ${t} ${i}" class="daychart" id="tl-svg" data-t0="${l}" data-t1="${u}" data-pl="${s}" data-pw="${a}">
    <defs><linearGradient id="${B}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${y}" stop-opacity=".28"/><stop offset="1" stop-color="${y}" stop-opacity="0"/></linearGradient></defs>
    ${C}${S}${U}${M}
    <polygon points="${s},${o+c} ${w} ${s+a},${o+c}" fill="url(#${B})"/><polyline points="${w}" fill="none" stroke="${y}" stroke-width="1.8"/>${O}${E.join("")}
    <line id="tl-mark" x1="0" y1="${o}" x2="0" y2="${o+c}" stroke="var(--text-secondary)" stroke-width=".6" opacity="0"/><text x="2" y="${o+5}" fill="var(--text-dim)" font-size="7">min</text></svg>`}function ev(n){const e=te("tl-svg"),t=te("tl-read"),i=te("tl-mark");if(!e||!t)return;const s=n.timeline,r=+e.dataset.t0,o=+e.dataset.t1,a=+e.dataset.pl,c=+e.dataset.pw;e.onmousemove=l=>{const u=e.getBoundingClientRect(),d=(l.clientX-u.left)/u.width*560,f=Math.max(0,Math.min(1,(d-a)/c)),p=r+f*(o-r);let _=s[0];for(const g of s)Math.abs(g.t-p)<Math.abs(_.t-p)&&(_=g);i.setAttribute("x1",a+f*c),i.setAttribute("x2",a+f*c),i.setAttribute("opacity",".5"),t.innerHTML=`<b>${Vs(_.t)}</b> · Chk ${is(_.wChk)} · Sec ${is(_.wSec)} · Imm ${is(_.wImm)} · in terminal ${_.load}`},e.onmouseleave=()=>{i.setAttribute("opacity","0"),t.innerHTML=""}}function tv(n){const e=i=>i==="high"?"var(--signal-crit)":"var(--signal-warn)";return`<div class="risk-head"><span></span><b>Flight</b><span>Dest</span><span>Gate</span><span>ETD</span><span>Pax</span><span>Queueing exposure</span></div>${n.slice(0,12).map(i=>`<div class="risk-row" data-g="${i.f.gate}"><span class="dot" style="background:${e(i.risk)}"></span><b>${i.f.id}</b><span>${i.f.dest}</span><span>${i.f.gate}</span><span>${Vs(i.f.etd*60)}</span><span>${i.f.pax}p</span><span class="risk-why">${i.reason}</span></div>`).join("")}<div class="rpt-explain" style="margin-top:5px">Click a flight to fly the camera to its gate.</div>`}function nv(n){return n.slice(0,20).map(e=>`<div class="sched-row"><b>${e.f.id}</b><span>${e.f.dest}</span><span>${e.f.gate}</span><span>${Vs(e.f.etd*60)}</span><span class="risk-why">${e.reason}</span></div>`).join("")}function iv(n){const e=Math.max(1,...n.byHourPax);return`<div class="ffbars">${n.byHourPax.map((t,i)=>`<div class="ffbar" title="${String(i).padStart(2,"0")}:00 — ${t} pax"><div class="ffb" style="height:${(t/e*100).toFixed(0)}%;background:${i===n.peakHour?"var(--signal-accent)":"var(--signal-busy)"}"></div><span>${i%6===0?String(i).padStart(2,"0"):""}</span></div>`).join("")}</div>`}function sv(n){return`<div class="cp-table">${n.congestion.map(t=>{const i=Qd(t.peakWait),s=t.strainT>0?`over strain <b>${Zd(t.strainT)}</b>`:"stayed comfortable";return`<div class="cp-row"><span class="dot" style="background:${Au[i]}"></span><b class="cp-n">${Jd[t.fixture]}</b>
      <span class="cp-spark">${qa(t.series,90,20,Au[i],"spk")}</span>
      <span class="cp-stat">peak <b>${is(t.peakWait)}</b> · P90 <b>${is(t.p90Wait)}</b> · max Q <b>${t.maxQ}</b> · ${s} · processed <b>${Ma(t.processed)}</b></span></div>`}).join("")}</div>`}function rv(n){return n.recs.map(e=>`<div class="rec rec-${e.sev}"><div class="rec-t">${e.title}${e.ref?`<button class="rec-link" data-ref="${e.ref}" title="Jump to the finding">finding ↴</button>`:""}</div><div class="rec-x">${e.text}</div>${e.fix?`<button class="b prime rec-fix" data-slider="${e.fix.slider}" data-val="${e.fix.value}">▶ ${e.fix.label}</button>`:""}</div>`).join("")}function ov(n,e){n==="sec"&&(te("x-sec").checked=!1),n==="chk"&&(te("x-chk").checked=!1);const t=te("s-"+n);t&&(t.value=e,t.dispatchEvent(new Event("input"))),ro()}function av(n){const e=te("rpt-heat");if(!e)return;const t=e.getContext("2d");t.clearRect(0,0,e.width,e.height);const{nx:i,nz:s}=n.cumMeta,r=n.cum;let o=0;for(const m of r)m>o&&(o=m);o=o||1;const a=e.width/i,c=e.height/s;for(let m=0;m<s;m++)for(let h=0;h<i;h++){const y=r[m*i+h]/o;y<=0||(t.fillStyle=`rgb(${Math.min(255,20+y*430)|0},${Math.min(200,34+y*180)|0},${Math.max(60,190-y*150)|0})`,t.fillRect(h*a,e.height-(m+1)*c,a+1,c+1))}const l=N.pax.density;l.x0;const u=l.z0;l.nx*l.cell;const d=l.nz*l.cell,f=m=>m>300?"Entrance":m>160?"Check-in Hall":m>120?"Security":m>95?"Immigration":m>60?"Retail/Concourse":"Concourse",p={};for(let m=0;m<s;m++)for(let h=0;h<i;h++){const y=r[m*i+h];if(!y)continue;const v=u+(m+.5)/s*d,x=f(v);p[x]=(p[x]||0)+y}const _=Object.entries(p).sort((m,h)=>h[1]-m[1]).slice(0,4),g=Object.values(p).reduce((m,h)=>m+h,0)||1;te("rpt-hot").innerHTML='<div class="hs-h">Persistent hotspots</div>'+_.map(([m,h])=>`<div class="hs-row"><span>${m}</span><div class="hs-bar"><div style="width:${(h/_[0][1]*100).toFixed(0)}%"></div></div><b>${(h/g*100).toFixed(0)}%</b></div>`).join("")+'<div class="hs-foot">Share of total <b>person-minutes</b> spent in each zone across the day (plan view above: entrance at top, gates at bottom).</div>'}function cv(){const n=te("rail-left");n.classList.add("rail");const e=fn("button","coll-btn","‹");e.onclick=()=>Zr("left"),n.appendChild(e);const t=fn("div","rail-fixed cmd");t.innerHTML=`<div class="cmd-top">
      <div class="cmd-clock" id="d-clock">00:00<span class="sub" id="d-date-lbl">— · L3</span></div>
      <div class="cmd-stat"><div class="v" id="d-ontime">—</div><div class="l">On-time</div></div>
      <div class="cmd-stat"><div class="v" id="d-load">0</div><div class="l">In terminal</div></div>
    </div><div class="bottleneck" id="d-bottleneck"></div>`,n.appendChild(t);const i=fn("div","rail-scroll");n.appendChild(i);const s=N.pax,r=s.counts;dv(r),i.appendChild(un("controls","Active controls",`
    <div class="firsthint" id="d-hint"><span>Pick a date, add disruptions, adjust capacity, then run.</span><button class="hint-x" id="d-hint-x" title="Dismiss">✕</button></div>

    <div class="ctl-group"><div class="ctl-gh"><span class="gn">1</span>Scenario<i class="gi" title="The day being simulated. The date drives a synthetic departure schedule.">i</i></div>
      <div class="d-row"><label>Date</label><input type="date" id="d-date" value="2025-06-17"></div>
      <div class="presets" id="d-presets"></div>
      <div id="d-profile" class="profile"></div></div>

    <div class="ctl-group"><div class="ctl-gh"><span class="gn">2</span>Disruptions<span class="gcount" id="d-disr-n"></span><i class="gi" title="Stress scenarios. Each toggle changes real simulation state — printed under the label.">i</i></div>
      <div id="d-disr" class="toglist"></div>
      <button class="more-disr" id="d-moredisr">+ More disruptions</button></div>

    <div class="ctl-group"><div class="ctl-gh"><span class="gn">3</span>Capacity<span class="gcount mod-n" id="d-cap-n"></span><button class="reset-all" id="d-cap-reset" hidden>reset all</button><i class="gi" title="How many processing resources are open. Defaults sit at full capacity.">i</i></div>
      ${Ms("sec")}${Ms("chk")}${Ms("gat")}</div>

    <div class="ctl-group"><div class="ctl-gh"><span class="gn">4</span>Simulation<span class="gcount mod-n" id="d-sim-n"></span><button class="reset-all" id="d-sim-reset" hidden>reset all</button><i class="gi" title="Passenger arrival demand and live playback speed.">i</i></div>
      ${Ms("arr")}${Ms("sim")}</div>`)),i.appendChild(un("zones","Zone occupancy",'<div class="ztiles" id="d-zones"></div>')),i.appendChild(un("lanes","Lane congestion",'<div id="d-segs" class="segs"></div>')),i.appendChild(un("board","Departures",'<div style="display:flex;justify-content:flex-end;margin-bottom:5px"><input id="d-search" class="dsearch" placeholder="flight / gate"></div><div id="d-board" class="board"></div>')),i.appendChild(un("charts","Analytics",'<div id="d-charts"></div>')),i.appendChild(un("log","Congestion event log",'<div id="d-log" class="log"></div>')),i.appendChild(un("decomp","Journey decomposition",'<div id="d-decomp"></div>')),i.appendChild(un("heat","Density heatmap",`
    <div style="display:flex;justify-content:flex-end;margin-bottom:5px"><span class="segctl">
      <button id="hm-live" class="on">Live</button><button id="hm-cum">Cumulative</button><button id="hm-off">Off</button></span></div>
    <div class="heatframe"><canvas id="d-heat" width="240" height="220"></canvas></div>
    <div class="heat-legend"><span>low</span><div class="heat-ramp"></div><span>high</span></div>`));const o=fn("div","rail-foot");o.innerHTML=`<div class="cfg-sum" id="d-cfgsum"></div>
    <div class="foot-sec"><button id="d-surge" class="b out">⚡ Peak surge</button><button id="d-reset" class="b out">⟲ Reset day</button></div>
    <div id="d-runzone"><button id="d-runday" class="b run-primary">▶ Run full day → result</button></div>`,n.appendChild(o)}function lv(){te("vp-header").innerHTML='<div class="vname" id="vph-vname">Overview</div><div class="qjump" id="vph-seg"></div><div class="clk" id="vph-clock">00:00</div>',te("vph-seg").innerHTML=k_.map(([e,t])=>`<button class="pill" data-vp="${e}" data-label="${t}">${t}</button>`).join(""),te("vph-seg").querySelectorAll(".pill").forEach(e=>e.onclick=()=>G_(e.dataset.vp,e.dataset.label));const n=Object.keys(jr).map(e=>`<button class="pill lchip" data-chip="${e}">${e}</button>`).join("")+'<button class="pill lchip" data-chip="Heatmap">Heatmap</button><button class="pill lbl-more" id="chip-more">More layers ▾</button><div class="morewrap" id="chip-morewrap"></div>';te("vp-footer").innerHTML=n,te("chip-morewrap").innerHTML=(N.layerList||[]).map(e=>`<button class="pill more-l" data-layer="${e.name}">${e.label}</button>`).join("")}function uv(){const n=te("rail-right");n.classList.add("rail");const e=fn("button","coll-btn","›");e.onclick=()=>Zr("right"),n.appendChild(e);const t=fn("div","rail-fixed");t.innerHTML=`<div class="app-hd"><div class="app-title"><span class="dot"></span>IIAP · PTB L3</div>
    <div class="app-meta"><div class="app-sub">Passenger Terminal · Level 3 (Departures) · digital twin</div></div></div>`,n.appendChild(t);const i=fn("div","rail-scroll");i.appendChild(un("kpi","Live KPIs",'<div class="kgrid" id="d-kpi"></div>')),i.appendChild(un("punct","Flight punctuality",'<div class="kgrid" id="rl-punct"></div>')),i.appendChild(un("waits","Wait times",'<div class="wcap">Mean minutes queued per stage · <b>P90</b> beneath is the tail the mean hides — the operational number.</div><div class="waits" id="d-waits"></div>')),n.appendChild(i)}function un(n,e,t){const i=fn("div","sec"+(Cs.has(n)?" closed":""));return i.dataset.id=n,i.innerHTML=`<div class="sec-h"><span class="tw">▾</span>${e}</div><div class="sec-body">${t}</div>`,i.querySelector(".sec-h").onclick=()=>{i.classList.toggle("closed"),i.classList.contains("closed")?Cs.add(n):Cs.delete(n),Xa()},i}let on={};function dv(n){on={arr:{label:"Arrival rate",group:"sim",min:0,max:100,def:30,help:"Passengers entering the terminal per minute. Raise it to stress-test crowding.",fmt:e=>`${e} <u>pax/min</u>`,flash:null},sec:{label:"Security lanes",group:"cap",min:0,max:n.securityUnits,def:n.securityUnits,help:"Open security screening lanes. Fewer lanes ⇒ longer security queues.",fmt:e=>`${e} <u>/ ${n.securityUnits}</u>`,flash:"w-sec"},chk:{label:"Check-in desks",group:"cap",min:0,max:n.checkinDesks,def:n.checkinDesks,help:"Open check-in counters. Fewer desks ⇒ longer check-in queues.",fmt:e=>`${e} <u>/ ${n.checkinDesks}</u>`,flash:"w-chk"},gat:{label:"Gates",group:"cap",min:0,max:n.gates,def:n.gates,help:"Open boarding gates. Closing gates concentrates flights on fewer piers.",fmt:e=>`${e} <u>/ ${n.gates}</u>`,flash:null},sim:{label:"Sim speed",group:"sim",min:5,max:50,def:10,div:10,help:"Live playback speed multiplier. Presentation only — does not affect run results.",fmt:e=>`${(e/10).toFixed(1)}<u>×</u>`,flash:null}}}const Ji=["arr","sec","chk","gat","sim"];function Ms(n){const e=on[n],t=[0,.5,1].map(i=>`<i class="s-tick" style="left:${(i*100).toFixed(0)}%"></i>`).join("");return`<div class="srow" data-s="${n}">
    <div class="s-hd"><label title="${e.help}">${e.label}<i class="s-info">i</i></label>
      <span class="s-valwrap"><button class="s-reset" id="r-${n}" title="Reset to default" hidden>↺</button><span class="sval" id="v-${n}" title="Click to type a value">${e.fmt(e.def)}</span></span></div>
    <div class="s-track">${t}<input type="range" class="srng" id="s-${n}" min="${e.min}" max="${e.max}" value="${e.def}" step="1"></div>
  </div>`}function hv(n){return`<label class="tog" data-more="${n.more?1:0}"${n.more?" hidden":""}><input type="checkbox" id="${n.id}"><span class="tog-box"></span>
    <span class="tog-txt"><span class="tog-l">${n.label}</span><span class="tog-d">${n.desc}</span></span></label>`}const Rs=n=>+te("s-"+n).value,Wa=n=>Rs(n)!==on[n].def;function fv(n){const e=document.querySelector(`.srow[data-s="${n}"]`);if(!e)return;const t=Wa(n);e.classList.toggle("mod",t),te("r-"+n).hidden=!t}function Rr(n){const e=te("s-"+n);e.value=on[n].def,e.dispatchEvent(new Event("input"))}function eh(n){if(document.querySelector(".sedit"))return;const e=te("v-"+n),t=on[n],i=te("s-"+n),s=()=>{const a=fn("span","sval");a.id="v-"+n,a.title="Click to type a value",a.innerHTML=t.fmt(Rs(n)),(document.querySelector(".sedit")||e).replaceWith(a),a.onclick=()=>eh(n)},r=fn("input","sedit");r.type="number",r.value=t.div?Rs(n)/t.div:Rs(n),r.min=t.div?t.min/t.div:t.min,r.max=t.div?t.max/t.div:t.max,r.step=t.div?.1:1,e.replaceWith(r),r.focus(),r.select();const o=()=>{const a=parseFloat(r.value);if(!isNaN(a)){let c=t.div?Math.round(a*t.div):Math.round(a);c=Math.max(t.min,Math.min(t.max,c)),i.value=c,i.dispatchEvent(new Event("input"))}s()};r.onblur=o,r.onkeydown=a=>{a.key==="Enter"?o():a.key==="Escape"&&s()}}function zr(){const n=gi.filter(i=>te(i.id)&&te(i.id).checked).length,e=te("d-disr-n");e&&(e.textContent=n?`${n} active`:"",e.classList.toggle("on",!!n));const t=(i,s,r)=>{const o=Ji.filter(l=>on[l].group===i&&Wa(l)).length,a=te(s);a&&(a.textContent=o?`${o} modified`:"",a.classList.toggle("on",!!o));const c=te(r);c&&(c.hidden=!o)};t("cap","d-cap-n","d-cap-reset"),t("sim","d-sim-n","d-sim-reset"),pv()}function pv(){const n=te("d-cfgsum");if(!n||!kt)return;const e=te("d-date").value;let t=e;try{t=new Date(e+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}catch{}const i=[];gi.forEach(r=>{te(r.id)&&te(r.id).checked&&i.push(r.sum)}),Ji.filter(r=>on[r].group==="cap"&&Wa(r)).forEach(r=>i.push(`${on[r].label.toLowerCase()} ${Rs(r)}/${on[r].max}`));const s=i.length?i.join(" · "):"all capacity at full";n.innerHTML=`<b>${t}</b> · ${kt.profile.pattern} · ${s}`}const mv=[["Today","__today"],["Peak day","2025-06-17"],["Quiet day","2025-01-14"],["Eid","2025-06-07"],["Hajj","2025-06-24"]];function gv(){const n=te("d-presets");n&&(n.innerHTML=mv.map(([e,t])=>`<button class="preset" data-v="${t}">${e}</button>`).join(""),n.querySelectorAll(".preset").forEach(e=>e.onclick=()=>{let t=e.dataset.v;if(t==="__today")try{t=new Date().toISOString().slice(0,10)}catch{t="2025-06-17"}te("d-date").value=t,Jr(t)}))}function _v(){const n=N.pax;te("d-disr").innerHTML=gi.map(hv).join(""),gi.forEach(i=>{te(i.id).onchange=s=>{i.live(n,s.target.checked),zr()}}),te("d-moredisr").onclick=()=>{const i=te("d-disr").classList.toggle("show-more");document.querySelectorAll('.tog[data-more="1"]').forEach(s=>{s.hidden=!i}),te("d-moredisr").textContent=i?"– Fewer disruptions":"+ More disruptions"},te("d-date").onchange=i=>Jr(i.target.value),gv(),localStorage.getItem("iiap.hint")==="0"&&(te("d-hint").hidden=!0),te("d-hint-x").onclick=()=>{te("d-hint").hidden=!0;try{localStorage.setItem("iiap.hint","0")}catch{}},te("d-surge").onclick=()=>n.surge(),te("d-reset").onclick=()=>{gi.forEach(i=>{te(i.id).checked=!1}),Ji.forEach(Rr),Jr(te("d-date").value),zr()};const e=i=>{const s=te(i);s&&(s.classList.remove("flash"),s.offsetWidth,s.classList.add("flash"))},t={arr:i=>n.setControls({arrivalRate:i}),sec:i=>n.openStations("security",i),chk:i=>n.openStations("checkin",Math.max(0,Math.ceil(i/8))),gat:i=>n.setControls({openGates:i}),sim:i=>{N.sim.speed=i/10}};Ji.forEach(i=>{const s=te("s-"+i),r=on[i];s.oninput=()=>{const o=+s.value;te("v-"+i).innerHTML=r.fmt(o),t[i](o),fv(i),r.flash&&e(r.flash),zr()},te("r-"+i).onclick=()=>Rr(i),te("v-"+i).onclick=()=>eh(i),s.addEventListener("keydown",o=>{o.shiftKey&&(o.key==="ArrowUp"||o.key==="ArrowRight")?(o.preventDefault(),s.value=Math.min(r.max,+s.value+10),s.dispatchEvent(new Event("input"))):o.shiftKey&&(o.key==="ArrowDown"||o.key==="ArrowLeft")&&(o.preventDefault(),s.value=Math.max(r.min,+s.value-10),s.dispatchEvent(new Event("input")))})}),te("d-cap-reset").onclick=()=>{Ji.filter(i=>on[i].group==="cap").forEach(Rr)},te("d-sim-reset").onclick=()=>{Ji.filter(i=>on[i].group==="sim").forEach(Rr)},te("hm-live").onclick=()=>{Vn=!0,ya="live",na("hm-live")},te("hm-cum").onclick=()=>{Vn=!0,ya="cum",na("hm-cum")},te("hm-off").onclick=()=>{Vn=!1,na("hm-off")},te("d-search").oninput=Ya,te("d-bottleneck").onclick=()=>{const i=n.bottleneck();i&&Yd(i.type)},document.querySelectorAll(".lchip").forEach(i=>i.onclick=()=>{const s=i.dataset.chip;if(s==="Heatmap"){Vn=!Vn,i.classList.toggle("on",Vn);return}const r=jr[s].some(o=>N.getLayer(o));jr[s].forEach(o=>N.setLayer(o,!r)),i.classList.toggle("on",!r)}),te("chip-more").onclick=()=>{te("chip-morewrap").classList.toggle("open"),Cu()},document.querySelectorAll(".more-l").forEach(i=>i.onclick=()=>{const s=i.dataset.layer;N.setLayer(s,!N.getLayer(s)),i.classList.toggle("on",N.getLayer(s))}),vv(),Cu(),Ru("drag-left","left"),Ru("drag-right","right"),window.addEventListener("resize",Pu),Pu()}function na(n){for(const e of["hm-live","hm-cum","hm-off"])te(e).classList.toggle("on",e===n)}function vv(){document.querySelectorAll(".lchip").forEach(n=>{const e=n.dataset.chip;e==="Heatmap"?n.classList.toggle("on",Vn):n.classList.toggle("on",jr[e].some(t=>N.getLayer(t)))})}function Cu(){document.querySelectorAll(".more-l").forEach(n=>n.classList.toggle("on",N.getLayer(n.dataset.layer)))}function Zr(n){const e=te("rail-"+n),t=te("console");e.classList.toggle("collapsed"),t.classList.toggle("coll-"+n[0],e.classList.contains("collapsed")),e.querySelector(".coll-btn").textContent=e.classList.contains("collapsed")?n==="left"?"›":"‹":n==="left"?"‹":"›",Xa(),$a()}function Ru(n,e){const t=te(n);let i=!1;t.addEventListener("pointerdown",s=>{i=!0,t.setPointerCapture(s.pointerId)}),t.addEventListener("pointermove",s=>{if(!i)return;const r=e==="left"?s.clientX:window.innerWidth-s.clientX;document.documentElement.style.setProperty("--rail-"+e[0],Math.max(200,Math.min(460,r))+"px"),$a()}),t.addEventListener("pointerup",()=>{i=!1,Xa()})}let Lu;function $a(){clearTimeout(Lu),Lu=setTimeout(()=>window.dispatchEvent(new Event("resize")),60)}function Pu(){te("console").classList.toggle("overlay-r",window.innerWidth<1180),$a()}function Xa(){const n={closed:[...Cs],cl:te("rail-left").classList.contains("collapsed"),cr:te("rail-right").classList.contains("collapsed"),wl:getComputedStyle(document.documentElement).getPropertyValue("--rail-l"),wr:getComputedStyle(document.documentElement).getPropertyValue("--rail-r")};try{localStorage.setItem(Xd,JSON.stringify(n))}catch{}}let Qt=null;function xv(){try{Qt=JSON.parse(localStorage.getItem(Xd)||"null")}catch{Qt=null}Qt&&Qt.closed&&Qt.closed.forEach(n=>Cs.add(n))}function yv(){Qt&&(Qt.wl&&document.documentElement.style.setProperty("--rail-l",Qt.wl.trim()),Qt.wr&&document.documentElement.style.setProperty("--rail-r",Qt.wr.trim()),Qt.cl&&Zr("left"),Qt.cr&&Zr("right"))}function Jr(n){kt=Bd(n),N.pax&&N.pax.reset(),ct=qd(),ns=[],Ur={},N.sim&&(N.sim.clock=0);const e=kt.profile;te("d-date-lbl").textContent=`${n} · L3`;const t=e.pattern.split(" · ").map(i=>`<span class="pchip">${i}</span>`).join("");te("d-profile").innerHTML=`<span class="badge warn" title="Synthetic schedule derived from the date — not an actual ISB timetable.">MODELLED</span>
    <div class="pchips">${t}</div>
    <div class="pstats"><b>${e.totalDep}</b> departures · peak <b>${String(e.peakHour).padStart(2,"0")}:00</b> · <b>${e.wideShare}%</b> widebody</div>`,Ya(),zr()}function qa(n,e=100,t=22,i="var(--text-secondary)",s="spark"){if(!n||n.length<2)return"";const r=Math.max(1e-6,...n),o=n.map((a,c)=>`${(c/(n.length-1)*e).toFixed(1)},${(t-a/r*t).toFixed(1)}`).join(" ");return`<svg ${s?`class="${s}"`:""} viewBox="0 0 ${e} ${t}" preserveAspectRatio="none"><polyline points="${o}" fill="none" stroke="${i}" stroke-width="1.5"/></svg>`}function Mv(n){if(!n||n.length<6)return"";const e=n[n.length-1],t=n[Math.max(0,n.length-6)];if(t===0&&e===0)return'<span class="kd" style="color:var(--text-dim)">—</span>';const i=t?(e-t)/t*100:100,s=i>=0;return`<span class="kd" style="color:${Math.abs(i)<3?"var(--text-dim)":s?"var(--signal-warn)":"var(--signal-ok)"}">${s?"▲":"▼"} ${Math.abs(i).toFixed(0)}%</span>`}const An={load:"Total agents inside the terminal, kerb to gate. Instantaneous load — a count, not a rate.",thru:"Passengers boarded per minute. Below the arrival rate means backlog is building.",trans:"Mean kerb→gate time for completed journeys. Rising transit with flat throughput indicates queueing.",cong:"Share of occupied floor area above the density threshold. How crowded, not how many — distinct from occupancy.",ontime:"Share of scheduled flights not delayed.",delay:"Mean minutes of delay across delayed flights only.",delayed:"Count of delayed flights over total scheduled departures.",dep:"Total scheduled departures for the day.",waits:"Mean minutes queued at this stage. P90 beneath is the tail the mean hides — the operational number."};function Lr(n,e,t,i,s,r,o){return`<div class="kcard s-${s}"${o?` title="${o}"`:""}>${qa(i,100,22,r)}<div class="kl">${n}</div><div class="kv">${e}<u>${t||""}</u></div>${Mv(i)}</div>`}function ia(n,e,t){return`<div class="wcell" id="${n}" title="${An.waits}"><div class="lbl">${e}</div><b>${yi(t.mean)}</b><span>P90 ${yi(t.p90)}</span></div>`}function Sv(){if(!N.pax||!kt)return;const n=N.pax,e=N.sim,t=e?e.clock:0;te("d-clock").firstChild.textContent=Ir(t),te("vph-clock")&&(te("vph-clock").textContent=Ir(t));const i=kt.flights.map(S=>Hd(S,t,{groundStop:N.groundStop})),s=i.filter(S=>S.state==="Departed").length,r=i.filter(S=>S.delayed).length,o=kt.flights.length-s,a=o?Math.round(100*(o-i.filter(S=>S.delayed&&S.state!=="Departed").length)/o):100,c=te("d-ontime");c.textContent=a+"%",c.className="v "+(a>85?"ok":a>70?"warn":"crit"),te("d-load").textContent=n.count;const l=n.bottleneck();if(l){const S=l.q>8||l.wait>300;te("d-bottleneck").className="bottleneck"+(S?"":" calm"),te("d-bottleneck").innerHTML=`<div class="bl"><div class="fx">${xa(l.type)}${S?"":" · nominal"}</div>
       <div class="run"><span>Queue<b>${l.q}</b></span><span>Growth<b>${Math.max(-99,Math.min(99,Math.round(l.rate)))}/m</b></span><span>Wait<b>${yi(l.wait)}m</b></span><span>Open<b>${l.cap}</b></span></div></div>
       ${qa(ct["q"+l.type[0]],54,26,S?"var(--signal-crit)":"var(--signal-ok)","")}`,Eu!==l.type&&l.q>6&&(sa(t,`bottleneck → ${xa(l.type)}`,"BLOCKED"),Eu=l.type)}const u={checkin:"Entrance Hall",security:"Check-in → Security",immigration:"Security → Junction"};for(const S of["checkin","security","immigration"])for(const U of n.stations[S]){const M=U.queue.length>16;M&&!U._spill&&sa(t,`${U.id} spillback into ${u[S]}`,"CONGESTED"),U._spill=M}const d=n.waits("checkin"),f=n.waits("security"),p=n.waits("immigration"),_=n.throughputPerMin(),g=+yi(n.avgTransit()),m=Math.round(n.congestionPct()*100);ct.t.push(t),ct.thru.push(_),ct.secW.push(f.mean/60),ct.cong.push(m),ct.qc.push(n.stats.atCheckin),ct.qs.push(n.stats.atSec),ct.qi.push(n.stats.atImm),ct.trans.push(g),ct.load.push(n.count);for(const S in ct)ct[S].length>60&&ct[S].shift();te("d-kpi").innerHTML=Lr("In terminal",n.count,"",ct.load,n.count>280?"warn":n.count>200?"busy":"ok","var(--signal-busy)",An.load)+Lr("Throughput",_,"/min",ct.thru,"busy","var(--signal-accent)",An.thru)+Lr("Avg transit",g,"min",ct.trans,g>12?"warn":"ok","var(--signal-ok)",An.trans)+Lr("Congestion",m,"%",ct.cong,m>60?"crit":m>30?"warn":"ok","var(--signal-warn)",An.cong);const h=r?Math.round(kt.flights.filter(S=>S.delayMin).reduce((S,U)=>S+U.delayMin,0)/kt.flights.filter(S=>S.delayMin).length):0,y=h>40?"crit":h>20?"warn":"ok",v=kt.flights.length?r/kt.flights.length:0,x=v>.2?"crit":v>.1?"warn":"busy";te("rl-punct").innerHTML=`<div class="kcard s-${a>85?"ok":a>70?"warn":"crit"}" title="${An.ontime}"><div class="kl">On-time</div><div class="kv">${a}<u>%</u></div></div><div class="kcard s-${y}" title="${An.delay}"><div class="kl">Avg delay</div><div class="kv">${h}<u>min</u></div></div><div class="kcard s-${x}" title="${An.delayed}"><div class="kl">Delayed</div><div class="kv">${r}</div></div><div class="kcard s-busy" title="${An.dep}"><div class="kl">Departures</div><div class="kv">${kt.flights.length}</div></div>`,te("d-waits").innerHTML=ia("w-chk","Check-in",d)+ia("w-sec","Security",f)+ia("w-imm","Immigration",p);const C=n.zoneOccupancy();te("d-zones").innerHTML=n.ZONES.map(S=>{const U=C[S]||0,M=n.ZONE_CAP[S]||60,E=Math.min(1,U/M),k=E>.85?"BLOCKED":E>.6?"CONGESTED":E>.3?"BUSY":"OK";return`<div class="ztile" data-z="${S}"><div class="ztint" style="background:${mn[k]};opacity:${(E*.12).toFixed(3)}"></div><div class="zn">${S}</div><div class="zc">${U}</div><div class="zfill" style="width:${(E*100).toFixed(0)}%;background:${mn[k]}"></div></div>`}).join(""),document.querySelectorAll(".ztile").forEach(S=>S.onclick=()=>H_(S.dataset.z)),te("d-segs").innerHTML=O_.map(S=>{const U=S.get(n)||0,M=U/S.area,E=F_(M);return Ur[S.id]&&Ur[S.id]!==E&&(E==="CONGESTED"||E==="BLOCKED")&&sa(t,`${S.id} → ${E}`,E),Ur[S.id]=E,`<div class="seg">${E==="CONGESTED"||E==="BLOCKED"?`<div class="pulse" style="background:${mn[E]}"></div>`:""}<div class="dbar" style="width:${Math.min(100,M/1.5*100).toFixed(0)}%;background:${mn[E]}"></div><span class="sn">${S.id}</span><span class="sc">${U}</span><span class="chip" style="color:${mn[E]};border-color:${mn[E]};background:${N_(E)}">${E}</span></div>`}).join("");const w=n.decomposition();te("d-decomp").innerHTML=w?bv(w):'<div class="muted">awaiting completed journeys…</div>',Ev(),wv(),te("d-log").innerHTML=ns.slice(-9).reverse().map((S,U)=>`<div class="lge ${U===0&&S.fresh?"new":""}" data-t="${S.clk}"><span class="dot" style="background:${mn[S.sev]||"var(--text-dim)"}"></span><time>${Ir(S.clk)}</time><b>${S.msg}</b></div>`).join("")||'<div class="muted">no events</div>',ns.forEach(S=>S.fresh=!1),document.querySelectorAll(".lge").forEach(S=>S.onclick=()=>{N.sim&&(N.sim.clock=+S.dataset.t)}),Ya()}function bv(n){const e=[["walk","Walk","#56626f"],["cq","Chk Q","#58a6ff"],["cs","Chk","#39d0d8"],["sq","Sec Q","#d29922"],["ss","Sec","#e3b341"],["iq","Imm Q","#a371f7"],["is","Imm","#bc8cff"]],t=e.reduce((r,[o])=>r+n[o],0)||1,i=e.map(([r,,o])=>`<div style="width:${(n[r]/t*100).toFixed(1)}%;background:${o}"></div>`).join(""),s=e.map(([r,o,a])=>`<span><i style="background:${a}"></i>${o} ${yi(n[r])}</span>`).join("");return`<div class="dbar-j">${i}</div><div class="dleg">TOTAL ${yi(t)} MIN${s}</div>`}function Ev(){const n=te("d-heat");if(!n)return;const e=n.getContext("2d");if(e.clearRect(0,0,n.width,n.height),!Vn)return;const t=N.pax.density,i=ya==="live"?t.live:t.cum;let s=0;for(let a=0;a<i.length;a++)i[a]>s&&(s=i[a]);s=s||1;const r=n.width/t.nx,o=n.height/t.nz;for(let a=0;a<t.nz;a++)for(let c=0;c<t.nx;c++){const l=i[a*t.nx+c]/s;if(l<=0)continue;const u=Math.min(255,20+l*420),d=Math.min(200,32+l*180),f=Math.max(58,180-l*150);e.fillStyle=`rgb(${u|0},${d|0},${f|0})`,e.fillRect(c*r,n.height-(a+1)*o,r+1,o+1)}}function wv(){const t=(u,d,f)=>{if(u.length<2)return"";const p=f||Math.max(1,...u),_=u.map((h,y)=>`${(y/(u.length-1)*240).toFixed(1)},${(44-h/p*44).toFixed(1)}`),g="g"+d.replace(/\W/g,""),m=u[u.length-1];return`<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${d}" stop-opacity=".35"/><stop offset="1" stop-color="${d}" stop-opacity="0"/></linearGradient></defs>
      <polygon points="0,44 ${_.join(" ")} 240,44" fill="url(#${g})"/><polyline points="${_.join(" ")}" fill="none" stroke="${d}" stroke-width="1.5"/><circle cx="240" cy="${(44-m/p*44).toFixed(1)}" r="2" fill="${d}"/>`},i=N.pax.gateIds,s={};kt.flights.forEach(u=>s[u.gate]=(s[u.gate]||0)+1);const r=Math.max(1,...i.map(u=>s[u]||0)),o=240/i.length-2,a=i.map((u,d)=>`<rect x="${(d/i.length*240+1).toFixed(1)}" y="${(44-(s[u]||0)/r*44).toFixed(1)}" width="${o.toFixed(1)}" height="${((s[u]||0)/r*44).toFixed(1)}" fill="var(--signal-ok)"/>`).join(""),c=`<div class="gaxis">${i.map(u=>`<span>${u}</span>`).join("")}</div>`,l=u=>u.length?u[u.length-1]:0;te("d-charts").innerHTML=Ss("Throughput",l(ct.thru)+"/min",t(ct.thru,"#39d0d8"))+Ss("Avg security wait",yi(N.pax.waits("security").mean)+"m",t(ct.secW,"#d29922"))+Ss("Gate utilisation",i.length+" gates",a)+c+Ss("Congestion index",l(ct.cong)+"%",t(ct.cong,"#f85149",100))+Ss("Queue by fixture",`${l(ct.qc)}·${l(ct.qs)}·${l(ct.qi)}`,t(ct.qc,"#58a6ff")+t(ct.qs,"#d29922")+t(ct.qi,"#a371f7"))}function Ss(n,e,t,i=240,s=44){return`<div class="cwrap"><div class="ct">${n}<b>${e}</b></div><svg viewBox="0 0 ${i} ${s}" preserveAspectRatio="none" class="csvg">${t}</svg></div>`}function sa(n,e,t){ns.push({clk:n,msg:e,sev:t,fresh:!0}),ns.length>60&&ns.shift()}function Ya(){var i;if(!kt)return;const n=(((i=te("d-search"))==null?void 0:i.value)||"").toUpperCase(),e=N.sim?N.sim.clock:0,t=kt.flights.filter(s=>!n||s.id.toUpperCase().includes(n)||s.gate.toUpperCase().includes(n)).map(s=>({f:s,s:Hd(s,e,{groundStop:N.groundStop})})).sort((s,r)=>s.f.etd-r.f.etd).slice(0,44);te("d-board").innerHTML='<div class="brow bh"><span>FLIGHT</span><span>DEST</span><span>GATE</span><span>ETD</span><span>STATUS</span></div>'+t.map(({f:s,s:r})=>`<div class="brow ${r.delayed?"dly":""}" data-g="${s.gate}"><span>${s.id}</span><span>${s.dest}</span><span>${s.gate}</span><span>${Ir(s.etd*60)}</span><span class="st ${r.state.toLowerCase().replace(" ","")}">${r.label}</span></div>`).join(""),document.querySelectorAll(".brow[data-g]").forEach(s=>s.onclick=()=>N.searchGate&&N.searchGate(s.dataset.g))}N.newRun=Ha;N.runHeadless=Ga;N.compareRuns=z_;const Bs=new L2;N.scene=Bs;yg();Og();kg(Bs);const ja=new tt;ja.name="PTB_L3";Bs.add(ja);const{floorPlan:th,roof:nh,ground:ih,grid:sh}=Bg(),Ka=O3(),We=N.layers;We.ground=ih;We.grid=sh;We.floorPlan=th;We.roof=nh;We.buildingShell=Hg();We.columns=Kg();We.interior=Qg();We.escalators=e3();We.structure=n3();const Ws=u3();We.checkin=Ws.checkin;We.security=Ws.security;We.immigration=Ws.immigration;We.holdrooms=Ws.holdrooms;We.retail=Ws.retail;const Za=S3();We.roadway=Za.roadway;We.canopy=Za.canopy;We.laneMarkings=Za.laneMarkings;We.vehicles=A3();We.passengers=U3();We.gates=Gg();We.aircraft=$g();We.jetBridges=Yg();We.greenFlow=Ka.green;We.magentaFlow=Ka.magenta;We.labels=F3();for(const n of[ih,sh,th,We.structure,We.buildingShell,We.columns,nh,We.interior,We.checkin,We.security,We.immigration,We.holdrooms,We.retail,We.escalators,We.roadway,We.canopy,We.laneMarkings,We.vehicles,We.passengers,We.jetBridges,We.aircraft,We.gates,We.greenFlow,We.magentaFlow,We.labels])ja.add(n);N.layerUser={};N.layerLod={};N.applyLayer=n=>{const e=N.layers[n];e&&(e.visible=N.layerUser[n]!==!1&&N.layerLod[n]!==!1)};Object.keys(We).forEach(n=>{N.layerUser[n]=!0,N.layerLod[n]=!0});G3();s_();l_();g_();V_();const Tv=new mg;function rh(){requestAnimationFrame(rh);const n=Math.min(.05,Tv.getDelta());if(Fg(),e_(n),__(n),N.walkthrough||N.controls.update(),N.runActive||(N.sim.update(n),N.traffic&&N.traffic.update(n),N.pax&&N.pax.update(n)),Ka.update(n,1+N.sim.agg.util/100),N.sim.playing)for(const e of Cd)e.map&&(e.map.offset.y-=n*.25);r_(),Av(),N.renderer.render(Bs,N.camera),N.labelRenderer.render(Bs,N.camera)}window.__app=N;function Av(){const n=N.camera,e=n.isOrthographicCamera?n.userData.halfH/(n.zoom||1):120;N.layerLod.jetBridges=e<=420,N.applyLayer("jetBridges")}rh();
