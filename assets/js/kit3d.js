var bl=Object.defineProperty;var Tl=(e,t)=>{for(var n in t)bl(e,n,{get:t[n],enumerable:!0,configurable:!0})};var ga={};Tl(ga,{BackSide:()=>Fr,BoxGeometry:()=>Ot,BufferGeometry:()=>$e,CatmullRomCurve3:()=>bi,Color:()=>Pe,CylinderGeometry:()=>tn,DirectionalLight:()=>Ki,DoubleSide:()=>Br,ExtrudeGeometry:()=>Nn,Float32BufferAttribute:()=>Re,Group:()=>Vt,LineBasicMaterial:()=>Si,LineSegments:()=>qi,Mesh:()=>Ge,MeshBasicMaterial:()=>en,MeshPhysicalMaterial:()=>Zi,MeshStandardMaterial:()=>nn,MirroredRepeatWrapping:()=>kr,NeutralToneMapping:()=>zr,PCFSoftShadowMap:()=>Or,PMREMGenerator:()=>jn,Path:()=>Ln,PerspectiveCamera:()=>_t,PlaneGeometry:()=>xn,PointLight:()=>Ji,SRGBColorSpace:()=>Vr,Scene:()=>Zn,ShadowMaterial:()=>Yi,Shape:()=>Dn,ShapeGeometry:()=>Qn,TextureLoader:()=>Qi,TubeGeometry:()=>Jn,Vector2:()=>ae,Vector3:()=>b,WebGLRenderer:()=>ji});var Or=2;var Fr=1,Br=2;var zr=7;var kr=1002;var Vr="srgb";class Yn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,r=n.length;i<r;i++)n[i].call(this,e);e.target=null}}}var St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ir=Math.PI/180,Os=180/Math.PI;function yi(){let e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(St[255&e]+St[e>>8&255]+St[e>>16&255]+St[e>>24&255]+"-"+St[255&t]+St[t>>8&255]+"-"+St[t>>16&15|64]+St[t>>24&255]+"-"+St[63&n|128]+St[n>>8&255]+"-"+St[n>>16&255]+St[n>>24&255]+St[255&i]+St[i>>8&255]+St[i>>16&255]+St[i>>24&255]).toLowerCase()}function ft(e,t,n){return Math.max(t,Math.min(n,e))}function wl(e,t){return(e%t+t)%t}function ts(e,t,n){return(1-n)*e+n*t}function Ai(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function Pt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(4294967295*e);case Uint16Array:return Math.round(65535*e);case Uint8Array:return Math.round(255*e);case Int32Array:return Math.round(2147483647*e);case Int16Array:return Math.round(32767*e);case Int8Array:return Math.round(127*e);default:throw Error("Invalid component type.")}}class ae{constructor(e=0,t=0){ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*i+e.x,this.y=r*i+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class De{constructor(e,t,n,i,r,s,a,o,c){De.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,s,a,o,c)}set(e,t,n,i,r,s,a,o,c){let l=this.elements;return l[0]=e,l[1]=i,l[2]=a,l[3]=t,l[4]=r,l[5]=o,l[6]=n,l[7]=s,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,s=n[0],a=n[3],o=n[6],c=n[1],l=n[4],h=n[7],d=n[2],u=n[5],m=n[8],g=i[0],v=i[3],p=i[6],x=i[1],_=i[4],f=i[7],T=i[2],I=i[5],A=i[8];return r[0]=s*g+a*x+o*T,r[3]=s*v+a*_+o*I,r[6]=s*p+a*f+o*A,r[1]=c*g+l*x+h*T,r[4]=c*v+l*_+h*I,r[7]=c*p+l*f+h*A,r[2]=d*g+u*x+m*T,r[5]=d*v+u*_+m*I,r[8]=d*p+u*f+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],a=e[5],o=e[6],c=e[7],l=e[8];return t*s*l-t*a*c-n*r*l+n*a*o+i*r*c-i*s*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],a=e[5],o=e[6],c=e[7],l=e[8],h=l*s-a*c,d=a*o-l*r,u=c*r-s*o,m=t*h+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=h*g,e[1]=(i*c-l*n)*g,e[2]=(a*n-i*s)*g,e[3]=d*g,e[4]=(l*t-i*o)*g,e[5]=(i*r-a*t)*g,e[6]=u*g,e[7]=(n*o-c*t)*g,e[8]=(s*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,s,a){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*s+c*a)+s+e,-i*c,i*o,-i*(-c*s+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ns.makeScale(e,t)),this}rotate(e){return this.premultiply(ns.makeRotation(-e)),this}translate(e,t){return this.premultiply(ns.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var ns=new De;function Ao(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ki(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function El(){let e=ki("canvas");return e.style.display="block",e}var Sa={};function Oi(e){e in Sa||(Sa[e]=!0,console.warn(e))}var We={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(e,t,n){return this.enabled!==!1&&t!==n&&t&&n?(this.spaces[t].transfer==="srgb"&&(e.r=mn(e.r),e.g=mn(e.g),e.b=mn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer==="srgb"&&(e.r=_i(e.r),e.g=_i(e.g),e.b=_i(e.b)),e):e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===""?"linear":this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function mn(e){return e<.04045?.0773993808*e:Math.pow(.9478672986*e+.0521327014,2.4)}function _i(e){return e<.0031308?12.92*e:1.055*Math.pow(e,.41666)-.055}var ba=[.64,.33,.3,.6,.15,.06],Ta=[.2126,.7152,.0722],wa=[.3127,.329],Ea=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Aa=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ii;We.define({["srgb-linear"]:{primaries:ba,whitePoint:wa,transfer:"linear",toXYZ:Ea,fromXYZ:Aa,luminanceCoefficients:Ta,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:ba,whitePoint:wa,transfer:"srgb",toXYZ:Ea,fromXYZ:Aa,luminanceCoefficients:Ta,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});class Ro{static getDataURL(e){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ii===void 0&&(ii=ki("canvas")),ii.width=e.width,ii.height=e.height;let n=ii.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ii}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ki("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=255*mn(r[s]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*mn(t[n]/255)):t[n]=mn(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Al=0;class Vs{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Al++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,a=i.length;s<a;s++)i[s].isDataTexture?r.push(is(i[s].image)):r.push(is(i[s]))}else r=is(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function is(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Ro.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rl=0;class At extends Yn{constructor(e=At.DEFAULT_IMAGE,t=At.DEFAULT_MAPPING,n=1001,i=1001,r=1006,s=1008,a=1023,o=1009,c=At.DEFAULT_ANISOTROPY,l=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rl++}),this.uuid=yi(),this.name="",this.source=new Vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}At.DEFAULT_IMAGE=null,At.DEFAULT_MAPPING=300,At.DEFAULT_ANISOTROPY=1;class je{constructor(e=0,t=0,n=0,i=1){je.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*t+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*t+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*t+s[7]*n+s[11]*i+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,s=.01,a=.1,o=e.elements,c=o[0],l=o[4],h=o[8],d=o[1],u=o[5],m=o[9],g=o[2],v=o[6],p=o[10];if(Math.abs(l-d)<.01&&Math.abs(h-g)<.01&&Math.abs(m-v)<.01){if(Math.abs(l+d)<.1&&Math.abs(h+g)<.1&&Math.abs(m+v)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,f=(u+1)/2,T=(p+1)/2,I=(l+d)/4,A=(h+g)/4,U=(m+v)/4;return _>f&&_>T?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=I/n,r=A/n):f>T?f<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(f),n=I/i,r=U/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=A/r,i=U/r),this.set(n,i,r,t),this}let x=Math.sqrt((v-m)*(v-m)+(h-g)*(h-g)+(d-l)*(d-l));return Math.abs(x)<.001&&(x=1),this.x=(v-m)/x,this.y=(h-g)/x,this.z=(d-l)/x,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Co extends Yn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new At(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let s=n.count;for(let a=0;a<s;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Vs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class In extends Co{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Hs extends At{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Po extends At{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,s,a){let o=n[i+0],c=n[i+1],l=n[i+2],h=n[i+3],d=r[s+0],u=r[s+1],m=r[s+2],g=r[s+3];if(a===0)return e[t+0]=o,e[t+1]=c,e[t+2]=l,void(e[t+3]=h);if(a===1)return e[t+0]=d,e[t+1]=u,e[t+2]=m,void(e[t+3]=g);if(h!==g||o!==d||c!==u||l!==m){let v=1-a,p=o*d+c*u+l*m+h*g,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let T=Math.sqrt(_),I=Math.atan2(T,p*x);v=Math.sin(v*I)/T,a=Math.sin(a*I)/T}let f=a*x;if(o=o*v+d*f,c=c*v+u*f,l=l*v+m*f,h=h*v+g*f,v===1-a){let T=1/Math.sqrt(o*o+c*c+l*l+h*h);o*=T,c*=T,l*=T,h*=T}}e[t]=o,e[t+1]=c,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,s){let a=n[i],o=n[i+1],c=n[i+2],l=n[i+3],h=r[s],d=r[s+1],u=r[s+2],m=r[s+3];return e[t]=a*m+l*h+o*u-c*d,e[t+1]=o*m+l*d+c*h-a*u,e[t+2]=c*m+l*u+a*d-o*h,e[t+3]=l*m-a*h-o*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:r,_order:s}=e,{cos:a,sin:o}=Math,c=a(n/2),l=a(i/2),h=a(r/2),d=o(n/2),u=o(i/2),m=o(r/2);switch(s){case"XYZ":this._x=d*l*h+c*u*m,this._y=c*u*h-d*l*m,this._z=c*l*m+d*u*h,this._w=c*l*h-d*u*m;break;case"YXZ":this._x=d*l*h+c*u*m,this._y=c*u*h-d*l*m,this._z=c*l*m-d*u*h,this._w=c*l*h+d*u*m;break;case"ZXY":this._x=d*l*h-c*u*m,this._y=c*u*h+d*l*m,this._z=c*l*m+d*u*h,this._w=c*l*h-d*u*m;break;case"ZYX":this._x=d*l*h-c*u*m,this._y=c*u*h+d*l*m,this._z=c*l*m-d*u*h,this._w=c*l*h+d*u*m;break;case"YZX":this._x=d*l*h+c*u*m,this._y=c*u*h+d*l*m,this._z=c*l*m-d*u*h,this._w=c*l*h-d*u*m;break;case"XZY":this._x=d*l*h-c*u*m,this._y=c*u*h-d*l*m,this._z=c*l*m+d*u*h,this._w=c*l*h+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],s=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10],d=n+a+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(l-o)*u,this._y=(r-c)*u,this._z=(s-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(l-o)/u,this._x=.25*u,this._y=(i+s)/u,this._z=(r+c)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(r-c)/u,this._x=(i+s)/u,this._y=.25*u,this._z=(o+l)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(s-i)/u,this._x=(r+c)/u,this._y=(o+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:r,_w:s}=e,{_x:a,_y:o,_z:c,_w:l}=t;return this._x=n*l+s*a+i*c-r*o,this._y=i*l+s*o+r*a-n*c,this._z=r*l+s*c+n*o-i*a,this._w=s*l-n*a-i*o-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,s=this._w,a=s*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=n,this._y=i,this._z=r,this;let o=1-a*a;if(o<=Number.EPSILON){let u=1-t;return this._w=u*s+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let c=Math.sqrt(o),l=Math.atan2(c,a),h=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=s*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class b{constructor(e=0,t=0,n=0){b.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ra.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ra.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,s=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:r,y:s,z:a,w:o}=e,c=2*(s*i-a*n),l=2*(a*t-r*i),h=2*(r*n-s*t);return this.x=t+o*c+s*h-a*l,this.y=n+o*l+a*c-r*h,this.z=i+o*h+r*l-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:r}=e,{x:s,y:a,z:o}=t;return this.x=i*o-r*a,this.y=r*s-n*o,this.z=n*a-i*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rs.copy(this).projectOnVector(e),this.sub(rs)}reflect(e){return this.sub(rs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var rs=new b,Ra=new gn;class vn{constructor(e=new b(1/0,1/0,1/0),t=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=r.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,Xt):Xt.fromBufferAttribute(r,s),Xt.applyMatrix4(e.matrixWorld),this.expandByPoint(Xt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)),nr.applyMatrix4(e.matrixWorld),this.union(nr)}let i=e.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xt),Xt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ri),ir.subVectors(this.max,Ri),ri.subVectors(e.a,Ri),si.subVectors(e.b,Ri),ai.subVectors(e.c,Ri),bn.subVectors(si,ri),Tn.subVectors(ai,si),zn.subVectors(ri,ai);let t=[0,-bn.z,bn.y,0,-Tn.z,Tn.y,0,-zn.z,zn.y,bn.z,0,-bn.x,Tn.z,0,-Tn.x,zn.z,0,-zn.x,-bn.y,bn.x,0,-Tn.y,Tn.x,0,-zn.y,zn.x,0];return!!ss(t,ri,si,ai,ir)&&(t=[1,0,0,0,1,0,0,0,1],!!ss(t,ri,si,ai,ir)&&(rr.crossVectors(bn,Tn),t=[rr.x,rr.y,rr.z],ss(t,ri,si,ai,ir)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Xt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}var cn=[new b,new b,new b,new b,new b,new b,new b,new b],Xt=new b,nr=new vn,ri=new b,si=new b,ai=new b,bn=new b,Tn=new b,zn=new b,Ri=new b,ir=new b,rr=new b,kn=new b;function ss(e,t,n,i,r){for(let s=0,a=e.length-3;s<=a;s+=3){kn.fromArray(e,s);let o=r.x*Math.abs(kn.x)+r.y*Math.abs(kn.y)+r.z*Math.abs(kn.z),c=t.dot(kn),l=n.dot(kn),h=i.dot(kn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Cl=new vn,Ci=new b,as=new b;class _n{constructor(e=new b,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cl.setFromPoints(e).getCenter(n);let i=0;for(let r=0,s=e.length;r<s;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ci.subVectors(e,this.center);let t=Ci.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Ci,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(as.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ci.copy(e.center).add(as)),this.expandByPoint(Ci.copy(e.center).sub(as))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}var hn=new b,os=new b,sr=new b,wn=new b,ls=new b,ar=new b,cs=new b;class Wi{constructor(e=new b,t=new b(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hn.copy(this.origin).addScaledVector(this.direction,t),hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){os.copy(e).add(t).multiplyScalar(.5),sr.copy(t).sub(e).normalize(),wn.copy(this.origin).sub(os);let r=.5*e.distanceTo(t),s=-this.direction.dot(sr),a=wn.dot(this.direction),o=-wn.dot(sr),c=wn.lengthSq(),l=Math.abs(1-s*s),h,d,u,m;if(l>0)if(h=s*o-a,d=s*a-o,m=r*l,h>=0)if(d>=-m)if(d<=m){let g=1/l;h*=g,d*=g,u=h*(h+s*d+2*a)+d*(s*h+d+2*o)+c}else d=r,h=Math.max(0,-(s*d+a)),u=-h*h+d*(d+2*o)+c;else d=-r,h=Math.max(0,-(s*d+a)),u=-h*h+d*(d+2*o)+c;else d<=-m?(h=Math.max(0,-(-s*r+a)),d=h>0?-r:Math.min(Math.max(-r,-o),r),u=-h*h+d*(d+2*o)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-o),r),u=d*(d+2*o)+c):(h=Math.max(0,-(s*r+a)),d=h>0?r:Math.min(Math.max(-r,-o),r),u=-h*h+d*(d+2*o)+c);else d=s>0?-r:r,h=Math.max(0,-(s*d+a)),u=-h*h+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(os).addScaledVector(sr,d),u}intersectSphere(e,t){hn.subVectors(e.center,this.origin);let n=hn.dot(this.direction),i=hn.dot(hn)-n*n,r=e.radius*e.radius;if(i>r)return null;let s=Math.sqrt(r-i),a=n-s,o=n+s;return o<0?null:a<0?this.at(o,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;return e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,s,a,o,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),l>=0?(r=(e.min.y-d.y)*l,s=(e.max.y-d.y)*l):(r=(e.max.y-d.y)*l,s=(e.min.y-d.y)*l),n>s||r>i?null:((r>n||isNaN(n))&&(n=r),(s<i||isNaN(i))&&(i=s),h>=0?(a=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),n>o||a>i?null:((a>n||n!=n)&&(n=a),(o<i||i!=i)&&(i=o),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,hn)!==null}intersectTriangle(e,t,n,i,r){ls.subVectors(t,e),ar.subVectors(n,e),cs.crossVectors(ls,ar);let s,a=this.direction.dot(cs);if(a>0){if(i)return null;s=1}else{if(!(a<0))return null;s=-1,a=-a}wn.subVectors(this.origin,e);let o=s*this.direction.dot(ar.crossVectors(wn,ar));if(o<0)return null;let c=s*this.direction.dot(ls.cross(wn));if(c<0)return null;if(o+c>a)return null;let l=-s*wn.dot(cs);return l<0?null:this.at(l/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ne{constructor(e,t,n,i,r,s,a,o,c,l,h,d,u,m,g,v){Ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,s,a,o,c,l,h,d,u,m,g,v)}set(e,t,n,i,r,s,a,o,c,l,h,d,u,m,g,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=s,p[9]=a,p[13]=o,p[2]=c,p[6]=l,p[10]=h,p[14]=d,p[3]=u,p[7]=m,p[11]=g,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ne().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/oi.setFromMatrixColumn(e,0).length(),r=1/oi.setFromMatrixColumn(e,1).length(),s=1/oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:r}=e,s=Math.cos(n),a=Math.sin(n),o=Math.cos(i),c=Math.sin(i),l=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=s*l,u=s*h,m=a*l,g=a*h;t[0]=o*l,t[4]=-o*h,t[8]=c,t[1]=u+m*c,t[5]=d-g*c,t[9]=-a*o,t[2]=g-d*c,t[6]=m+u*c,t[10]=s*o}else if(e.order==="YXZ"){let d=o*l,u=o*h,m=c*l,g=c*h;t[0]=d+g*a,t[4]=m*a-u,t[8]=s*c,t[1]=s*h,t[5]=s*l,t[9]=-a,t[2]=u*a-m,t[6]=g+d*a,t[10]=s*o}else if(e.order==="ZXY"){let d=o*l,u=o*h,m=c*l,g=c*h;t[0]=d-g*a,t[4]=-s*h,t[8]=m+u*a,t[1]=u+m*a,t[5]=s*l,t[9]=g-d*a,t[2]=-s*c,t[6]=a,t[10]=s*o}else if(e.order==="ZYX"){let d=s*l,u=s*h,m=a*l,g=a*h;t[0]=o*l,t[4]=m*c-u,t[8]=d*c+g,t[1]=o*h,t[5]=g*c+d,t[9]=u*c-m,t[2]=-c,t[6]=a*o,t[10]=s*o}else if(e.order==="YZX"){let d=s*o,u=s*c,m=a*o,g=a*c;t[0]=o*l,t[4]=g-d*h,t[8]=m*h+u,t[1]=h,t[5]=s*l,t[9]=-a*l,t[2]=-c*l,t[6]=u*h+m,t[10]=d-g*h}else if(e.order==="XZY"){let d=s*o,u=s*c,m=a*o,g=a*c;t[0]=o*l,t[4]=-h,t[8]=c*l,t[1]=d*h+g,t[5]=s*l,t[9]=u*h-m,t[2]=m*h-u,t[6]=a*l,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pl,e,Il)}lookAt(e,t,n){let i=this.elements;return Dt.subVectors(e,t),Dt.lengthSq()===0&&(Dt.z=1),Dt.normalize(),En.crossVectors(n,Dt),En.lengthSq()===0&&(Math.abs(n.z)===1?Dt.x+=1e-4:Dt.z+=1e-4,Dt.normalize(),En.crossVectors(n,Dt)),En.normalize(),or.crossVectors(Dt,En),i[0]=En.x,i[4]=or.x,i[8]=Dt.x,i[1]=En.y,i[5]=or.y,i[9]=Dt.y,i[2]=En.z,i[6]=or.z,i[10]=Dt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,s=n[0],a=n[4],o=n[8],c=n[12],l=n[1],h=n[5],d=n[9],u=n[13],m=n[2],g=n[6],v=n[10],p=n[14],x=n[3],_=n[7],f=n[11],T=n[15],I=i[0],A=i[4],U=i[8],q=i[12],D=i[1],B=i[5],W=i[9],H=i[13],Z=i[2],G=i[6],K=i[10],Q=i[14],re=i[3],O=i[7],he=i[11],ie=i[15];return r[0]=s*I+a*D+o*Z+c*re,r[4]=s*A+a*B+o*G+c*O,r[8]=s*U+a*W+o*K+c*he,r[12]=s*q+a*H+o*Q+c*ie,r[1]=l*I+h*D+d*Z+u*re,r[5]=l*A+h*B+d*G+u*O,r[9]=l*U+h*W+d*K+u*he,r[13]=l*q+h*H+d*Q+u*ie,r[2]=m*I+g*D+v*Z+p*re,r[6]=m*A+g*B+v*G+p*O,r[10]=m*U+g*W+v*K+p*he,r[14]=m*q+g*H+v*Q+p*ie,r[3]=x*I+_*D+f*Z+T*re,r[7]=x*A+_*B+f*G+T*O,r[11]=x*U+_*W+f*K+T*he,r[15]=x*q+_*H+f*Q+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],s=e[1],a=e[5],o=e[9],c=e[13],l=e[2],h=e[6],d=e[10],u=e[14];return e[3]*(+r*o*h-i*c*h-r*a*d+n*c*d+i*a*u-n*o*u)+e[7]*(+t*o*u-t*c*d+r*s*d-i*s*u+i*c*l-r*o*l)+e[11]*(+t*c*h-t*a*u-r*s*h+n*s*u+r*a*l-n*c*l)+e[15]*(-i*a*l-t*o*h+t*a*d+i*s*h-n*s*d+n*o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],a=e[5],o=e[6],c=e[7],l=e[8],h=e[9],d=e[10],u=e[11],m=e[12],g=e[13],v=e[14],p=e[15],x=h*v*c-g*d*c+g*o*u-a*v*u-h*o*p+a*d*p,_=m*d*c-l*v*c-m*o*u+s*v*u+l*o*p-s*d*p,f=l*g*c-m*h*c+m*a*u-s*g*u-l*a*p+s*h*p,T=m*h*o-l*g*o-m*a*d+s*g*d+l*a*v-s*h*v,I=t*x+n*_+i*f+r*T;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/I;return e[0]=x*A,e[1]=(g*d*r-h*v*r-g*i*u+n*v*u+h*i*p-n*d*p)*A,e[2]=(a*v*r-g*o*r+g*i*c-n*v*c-a*i*p+n*o*p)*A,e[3]=(h*o*r-a*d*r-h*i*c+n*d*c+a*i*u-n*o*u)*A,e[4]=_*A,e[5]=(l*v*r-m*d*r+m*i*u-t*v*u-l*i*p+t*d*p)*A,e[6]=(m*o*r-s*v*r-m*i*c+t*v*c+s*i*p-t*o*p)*A,e[7]=(s*d*r-l*o*r+l*i*c-t*d*c-s*i*u+t*o*u)*A,e[8]=f*A,e[9]=(m*h*r-l*g*r-m*n*u+t*g*u+l*n*p-t*h*p)*A,e[10]=(s*g*r-m*a*r+m*n*c-t*g*c-s*n*p+t*a*p)*A,e[11]=(l*a*r-s*h*r-l*n*c+t*h*c+s*n*u-t*a*u)*A,e[12]=T*A,e[13]=(l*g*i-m*h*i+m*n*d-t*g*d-l*n*v+t*h*v)*A,e[14]=(m*a*i-s*g*i-m*n*o+t*g*o+s*n*v-t*a*v)*A,e[15]=(s*h*i-l*a*i+l*n*o-t*h*o-s*n*d+t*a*d)*A,this}scale(e){let t=this.elements,{x:n,y:i,z:r}=e;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,{x:s,y:a,z:o}=e,c=r*s,l=r*a;return this.set(c*s+n,c*a-i*o,c*o+i*a,0,c*a+i*o,l*a+n,l*o-i*s,0,c*o-i*a,l*o+i*s,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,s){return this.set(1,n,r,0,e,1,s,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:r,_y:s,_z:a,_w:o}=t,c=r+r,l=s+s,h=a+a,d=r*c,u=r*l,m=r*h,g=s*l,v=s*h,p=a*h,x=o*c,_=o*l,f=o*h,{x:T,y:I,z:A}=n;return i[0]=(1-(g+p))*T,i[1]=(u+f)*T,i[2]=(m-_)*T,i[3]=0,i[4]=(u-f)*I,i[5]=(1-(d+p))*I,i[6]=(v+x)*I,i[7]=0,i[8]=(m+_)*A,i[9]=(v-x)*A,i[10]=(1-(d+g))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=oi.set(i[0],i[1],i[2]).length(),s=oi.set(i[4],i[5],i[6]).length(),a=oi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],jt.copy(this);let o=1/r,c=1/s,l=1/a;return jt.elements[0]*=o,jt.elements[1]*=o,jt.elements[2]*=o,jt.elements[4]*=c,jt.elements[5]*=c,jt.elements[6]*=c,jt.elements[8]*=l,jt.elements[9]*=l,jt.elements[10]*=l,t.setFromRotationMatrix(jt),n.x=r,n.y=s,n.z=a,this}makePerspective(e,t,n,i,r,s,a=2e3){let o=this.elements,c=2*r/(t-e),l=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),u,m;if(a===2e3)u=-(s+r)/(s-r),m=-2*s*r/(s-r);else{if(a!==2001)throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);u=-s/(s-r),m=-s*r/(s-r)}return o[0]=c,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=l,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=m,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,i,r,s,a=2e3){let o=this.elements,c=1/(t-e),l=1/(n-i),h=1/(s-r),d=(t+e)*c,u=(n+i)*l,m,g;if(a===2e3)m=(s+r)*h,g=-2*h;else{if(a!==2001)throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);m=r*h,g=-1*h}return o[0]=2*c,o[4]=0,o[8]=0,o[12]=-d,o[1]=0,o[5]=2*l,o[9]=0,o[13]=-u,o[2]=0,o[6]=0,o[10]=g,o[14]=-m,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var oi=new b,jt=new Ne,Pl=new b(0,0,0),Il=new b(1,1,1),En=new b,or=new b,Dt=new b,Ca=new Ne,Pa=new gn;class Kt{constructor(e=0,t=0,n=0,i=Kt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],s=i[4],a=i[8],o=i[1],c=i[5],l=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ft(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ca.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ca,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pa.setFromEuler(this),this.setFromQuaternion(Pa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Kt.DEFAULT_ORDER="XYZ";class Gs{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}}var Ll=0,Ia=new b,li=new gn,un=new Ne,lr=new b,Pi=new b,Ul=new b,Dl=new gn,La=new b(1,0,0),Ua=new b(0,1,0),Da=new b(0,0,1),Na={type:"added"},Nl={type:"removed"},ci={type:"childadded",child:null},hs={type:"childremoved",child:null};class xt extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ll++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();let e=new b,t=new Kt,n=new gn,i=new b(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ne},normalMatrix:{value:new De}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return li.setFromAxisAngle(e,t),this.quaternion.multiply(li),this}rotateOnWorldAxis(e,t){return li.setFromAxisAngle(e,t),this.quaternion.premultiply(li),this}rotateX(e){return this.rotateOnAxis(La,e)}rotateY(e){return this.rotateOnAxis(Ua,e)}rotateZ(e){return this.rotateOnAxis(Da,e)}translateOnAxis(e,t){return Ia.copy(e).applyQuaternion(this.quaternion),this.position.add(Ia.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(La,e)}translateY(e){return this.translateOnAxis(Ua,e)}translateZ(e){return this.translateOnAxis(Da,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lr.copy(e):lr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Pi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(Pi,lr,this.up):un.lookAt(lr,Pi,this.up),this.quaternion.setFromRotationMatrix(un),i&&(un.extractRotation(i.matrixWorld),li.setFromRotationMatrix(un),this.quaternion.premultiply(li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Na),ci.child=e,this.dispatchEvent(ci),ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nl),hs.child=e,this.dispatchEvent(hs),hs.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),un.multiply(e.parent.matrixWorld)),e.applyMatrix4(un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Na),ci.child=e,this.dispatchEvent(ci),ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pi,e,Ul),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pi,Dl,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function r(a,o){return a[o.uuid]===void 0&&(a[o.uuid]=o.toJSON(e)),o.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((a)=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let c=0,l=o.length;c<l;c++){let h=o[c];r(e.shapes,h)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,c=this.material.length;o<c;o++)a.push(r(e.materials,this.material[o]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(r(e.animations,o))}}if(t){let a=s(e.geometries),o=s(e.materials),c=s(e.textures),l=s(e.images),h=s(e.shapes),d=s(e.skeletons),u=s(e.animations),m=s(e.nodes);a.length>0&&(n.geometries=a),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function s(a){let o=[];for(let c in a){let l=a[c];delete l.metadata,o.push(l)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}xt.DEFAULT_UP=new b(0,1,0),xt.DEFAULT_MATRIX_AUTO_UPDATE=!0,xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qt=new b,dn=new b,us=new b,pn=new b,hi=new b,ui=new b,Oa=new b,ds=new b,ps=new b,ms=new b,fs=new je,gs=new je,vs=new je;class kt{constructor(e=new b,t=new b,n=new b){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),qt.subVectors(e,t),i.cross(qt);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){qt.subVectors(i,t),dn.subVectors(n,t),us.subVectors(e,t);let s=qt.dot(qt),a=qt.dot(dn),o=qt.dot(us),c=dn.dot(dn),l=dn.dot(us),h=s*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(c*o-a*l)*d,m=(s*l-a*o)*d;return r.set(1-u-m,m,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,pn)!==null&&(pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1)}static getInterpolation(e,t,n,i,r,s,a,o){return this.getBarycoord(e,t,n,i,pn)===null?(o.x=0,o.y=0,("z"in o)&&(o.z=0),("w"in o)&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,pn.x),o.addScaledVector(s,pn.y),o.addScaledVector(a,pn.z),o)}static getInterpolatedAttribute(e,t,n,i,r,s){return fs.setScalar(0),gs.setScalar(0),vs.setScalar(0),fs.fromBufferAttribute(e,t),gs.fromBufferAttribute(e,n),vs.fromBufferAttribute(e,i),s.setScalar(0),s.addScaledVector(fs,r.x),s.addScaledVector(gs,r.y),s.addScaledVector(vs,r.z),s}static isFrontFacing(e,t,n,i){return qt.subVectors(n,t),dn.subVectors(e,t),qt.cross(dn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qt.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),.5*qt.cross(dn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return kt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return kt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return kt.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return kt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return kt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,s,a;hi.subVectors(i,n),ui.subVectors(r,n),ds.subVectors(e,n);let o=hi.dot(ds),c=ui.dot(ds);if(o<=0&&c<=0)return t.copy(n);ps.subVectors(e,i);let l=hi.dot(ps),h=ui.dot(ps);if(l>=0&&h<=l)return t.copy(i);let d=o*h-l*c;if(d<=0&&o>=0&&l<=0)return s=o/(o-l),t.copy(n).addScaledVector(hi,s);ms.subVectors(e,r);let u=hi.dot(ms),m=ui.dot(ms);if(m>=0&&u<=m)return t.copy(r);let g=u*c-o*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(ui,a);let v=l*m-u*h;if(v<=0&&h-l>=0&&u-m>=0)return Oa.subVectors(r,i),a=(h-l)/(h-l+(u-m)),t.copy(i).addScaledVector(Oa,a);let p=1/(v+g+d);return s=g*p,a=d*p,t.copy(n).addScaledVector(hi,s).addScaledVector(ui,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var Io={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},cr={h:0,s:0,l:0};function _s(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<.16666666666666666?e+6*(t-e)*n:n<.5?t:n<.6666666666666666?e+6*(t-e)*(.6666666666666666-n):e}class Pe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,We.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=We.workingColorSpace){if(e=wl(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=_s(s,r,e+.3333333333333333),this.g=_s(s,r,e),this.b=_s(s,r,e-.3333333333333333)}return We.toWorkingColorSpace(this,i),this}setStyle(e,t="srgb"){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=i[1],a=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Io[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mn(e.r),this.g=mn(e.g),this.b=mn(e.b),this}copyLinearToSRGB(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return We.fromWorkingColorSpace(bt.copy(this),e),65536*Math.round(ft(255*bt.r,0,255))+256*Math.round(ft(255*bt.g,0,255))+Math.round(ft(255*bt.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.fromWorkingColorSpace(bt.copy(this),t);let{r:n,g:i,b:r}=bt,s=Math.max(n,i,r),a=Math.min(n,i,r),o,c,l=(a+s)/2;if(a===s)o=0,c=0;else{let h=s-a;switch(c=l<=.5?h/(s+a):h/(2-s-a),s){case n:o=(i-r)/h+(i<r?6:0);break;case i:o=(r-n)/h+2;break;case r:o=(n-i)/h+4}o/=6}return e.h=o,e.s=c,e.l=l,e}getRGB(e,t=We.workingColorSpace){return We.fromWorkingColorSpace(bt.copy(this),t),e.r=bt.r,e.g=bt.g,e.b=bt.b,e}getStyle(e="srgb"){We.fromWorkingColorSpace(bt.copy(this),e);let{r:t,g:n,b:i}=bt;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(cr);let n=ts(An.h,cr.h,t),i=ts(An.s,cr.s,t),r=ts(An.l,cr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var bt=new Pe;Pe.NAMES=Io;var Ol=0;class Un extends Yn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ol++}),this.uuid=yi(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(r){let s=[];for(let a in r){let o=r[a];delete o.metadata,s.push(o)}return s}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=i(e.textures),s=i(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class en extends Un{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Fh=Fl();function Fl(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,r[c]=24,r[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,r[c]=13,r[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,r[c]=24,r[256|c]=24):(i[c]=31744,i[256|c]=64512,r[c]=13,r[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:n,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var ot=new b,hr=new ae;class Yt{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix3(e),this.setXY(t,hr.x,hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ot.fromBufferAttribute(this,t),ot.applyMatrix3(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ot.fromBufferAttribute(this,t),ot.applyMatrix4(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ot.fromBufferAttribute(this,t),ot.applyNormalMatrix(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ot.fromBufferAttribute(this,t),ot.transformDirection(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class Ws extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Xs extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Re extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Bl=0,zt=new Ne,xs=new xt,di=new b,Nt=new vn,Ii=new vn,mt=new b;class $e extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bl++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ao(e)?Xs:Ws)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new De().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zt.makeRotationFromQuaternion(e),this.applyMatrix4(zt),this}rotateX(e){return zt.makeRotationX(e),this.applyMatrix4(zt),this}rotateY(e){return zt.makeRotationY(e),this.applyMatrix4(zt),this}rotateZ(e){return zt.makeRotationZ(e),this.applyMatrix4(zt),this}translate(e,t,n){return zt.makeTranslation(e,t,n),this.applyMatrix4(zt),this}scale(e,t,n){return zt.makeScale(e,t,n),this.applyMatrix4(zt),this}lookAt(e){return xs.lookAt(e),xs.updateMatrix(),this.applyMatrix4(xs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Re(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Nt.setFromBufferAttribute(r),this.morphTargetsRelative?(mt.addVectors(this.boundingBox.min,Nt.min),this.boundingBox.expandByPoint(mt),mt.addVectors(this.boundingBox.max,Nt.max),this.boundingBox.expandByPoint(mt)):(this.boundingBox.expandByPoint(Nt.min),this.boundingBox.expandByPoint(Nt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new b,1/0);if(e){let n=this.boundingSphere.center;if(Nt.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let a=t[r];Ii.setFromBufferAttribute(a),this.morphTargetsRelative?(mt.addVectors(Nt.min,Ii.min),Nt.expandByPoint(mt),mt.addVectors(Nt.max,Ii.max),Nt.expandByPoint(mt)):(Nt.expandByPoint(Ii.min),Nt.expandByPoint(Ii.max))}Nt.getCenter(n);let i=0;for(let r=0,s=e.count;r<s;r++)mt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(mt));if(t)for(let r=0,s=t.length;r<s;r++){let a=t[r],o=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)mt.fromBufferAttribute(a,c),o&&(di.fromBufferAttribute(e,c),mt.add(di)),i=Math.max(i,n.distanceToSquared(mt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let{position:n,normal:i,uv:r}=t;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),a=[],o=[];for(let U=0;U<n.count;U++)a[U]=new b,o[U]=new b;let c=new b,l=new b,h=new b,d=new ae,u=new ae,m=new ae,g=new b,v=new b;function p(U,q,D){c.fromBufferAttribute(n,U),l.fromBufferAttribute(n,q),h.fromBufferAttribute(n,D),d.fromBufferAttribute(r,U),u.fromBufferAttribute(r,q),m.fromBufferAttribute(r,D),l.sub(c),h.sub(c),u.sub(d),m.sub(d);let B=1/(u.x*m.y-m.x*u.y);isFinite(B)&&(g.copy(l).multiplyScalar(m.y).addScaledVector(h,-u.y).multiplyScalar(B),v.copy(h).multiplyScalar(u.x).addScaledVector(l,-m.x).multiplyScalar(B),a[U].add(g),a[q].add(g),a[D].add(g),o[U].add(v),o[q].add(v),o[D].add(v))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let U=0,q=x.length;U<q;++U){let D=x[U],B=D.start;for(let W=B,H=B+D.count;W<H;W+=3)p(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let _=new b,f=new b,T=new b,I=new b;function A(U){T.fromBufferAttribute(i,U),I.copy(T);let q=a[U];_.copy(q),_.sub(T.multiplyScalar(T.dot(q))).normalize(),f.crossVectors(I,q);let D=f.dot(o[U])<0?-1:1;s.setXYZW(U,_.x,_.y,_.z,D)}for(let U=0,q=x.length;U<q;++U){let D=x[U],B=D.start;for(let W=B,H=B+D.count;W<H;W+=3)A(e.getX(W+0)),A(e.getX(W+1)),A(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new b,r=new b,s=new b,a=new b,o=new b,c=new b,l=new b,h=new b;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),g=e.getX(d+1),v=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),l.subVectors(s,r),h.subVectors(i,r),l.cross(h),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),a.add(l),o.add(l),c.add(l),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),l.subVectors(s,r),h.subVectors(i,r),l.cross(h),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mt.fromBufferAttribute(e,t),mt.normalize(),e.setXYZ(t,mt.x,mt.y,mt.z)}toNonIndexed(){function e(a,o){let{array:c,itemSize:l,normalized:h}=a,d=new c.constructor(o.length*l),u=0,m=0;for(let g=0,v=o.length;g<v;g++){u=a.isInterleavedBufferAttribute?o[g]*a.data.stride+a.offset:o[g]*l;for(let p=0;p<l;p++)d[m++]=c[u++]}return new Yt(d,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new $e,n=this.index.array,i=this.attributes;for(let a in i){let o=e(i[a],n);t.setAttribute(a,o)}let r=this.morphAttributes;for(let a in r){let o=[],c=r[a];for(let l=0,h=c.length;l<h;l++){let d=e(c[l],n);o.push(d)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,o=s.length;a<o;a++){let c=s[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let i={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],l=[];for(let h=0,d=c.length;h<d;h++){let u=c[h];l.push(u.toJSON(e.data))}l.length>0&&(i[o]=l,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(t))}let r=e.morphAttributes;for(let c in r){let l=[],h=r[c];for(let d=0,u=h.length;d<u;d++)l.push(h[d].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,l=s.length;c<l;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Fa=new Ne,Vn=new Wi,ur=new _n,Ba=new b,dr=new b,pr=new b,mr=new b,ys=new b,fr=new b,za=new b,gr=new b;class Ge extends xt{constructor(e=new $e,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){fr.set(0,0,0);for(let o=0,c=r.length;o<c;o++){let l=a[o],h=r[o];l!==0&&(ys.fromBufferAttribute(h,e),s?fr.addScaledVector(ys,l):fr.addScaledVector(ys.sub(t),l))}t.add(fr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(r),Vn.copy(e.ray).recast(e.near),ur.containsPoint(Vn.origin)===!1){if(Vn.intersectSphere(ur,Ba)===null)return;if(Vn.origin.distanceToSquared(Ba)>(e.far-e.near)**2)return}Fa.copy(r).invert(),Vn.copy(e.ray).applyMatrix4(Fa),n.boundingBox!==null&&Vn.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Vn)}}_computeIntersections(e,t,n){let i,r=this.geometry,s=this.material,a=r.index,o=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,{groups:d,drawRange:u}=r;if(a!==null)if(Array.isArray(s))for(let m=0,g=d.length;m<g;m++){let v=d[m],p=s[v.materialIndex];for(let x=Math.max(v.start,u.start),_=Math.min(a.count,Math.min(v.start+v.count,u.start+u.count));x<_;x+=3)i=vr(this,p,e,n,c,l,h,a.getX(x),a.getX(x+1),a.getX(x+2)),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=v.materialIndex,t.push(i))}else for(let m=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);m<g;m+=3)i=vr(this,s,e,n,c,l,h,a.getX(m),a.getX(m+1),a.getX(m+2)),i&&(i.faceIndex=Math.floor(m/3),t.push(i));else if(o!==void 0)if(Array.isArray(s))for(let m=0,g=d.length;m<g;m++){let v=d[m],p=s[v.materialIndex];for(let x=Math.max(v.start,u.start),_=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));x<_;x+=3)i=vr(this,p,e,n,c,l,h,x,x+1,x+2),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=v.materialIndex,t.push(i))}else for(let m=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);m<g;m+=3)i=vr(this,s,e,n,c,l,h,m,m+1,m+2),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}function vr(e,t,n,i,r,s,a,o,c,l){e.getVertexPosition(o,dr),e.getVertexPosition(c,pr),e.getVertexPosition(l,mr);let h=function(d,u,m,g,v,p,x,_){let f;if(f=u.side===1?g.intersectTriangle(x,p,v,!0,_):g.intersectTriangle(v,p,x,u.side===0,_),f===null)return null;gr.copy(_),gr.applyMatrix4(d.matrixWorld);let T=m.ray.origin.distanceTo(gr);return T<m.near||T>m.far?null:{distance:T,point:gr.clone(),object:d}}(e,t,n,i,dr,pr,mr,za);if(h){let d=new b;kt.getBarycoord(za,dr,pr,mr,d),r&&(h.uv=kt.getInterpolatedAttribute(r,o,c,l,d,new ae)),s&&(h.uv1=kt.getInterpolatedAttribute(s,o,c,l,d,new ae)),a&&(h.normal=kt.getInterpolatedAttribute(a,o,c,l,d,new b),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new b,materialIndex:0};kt.getNormal(dr,pr,mr,u.normal),h.face=u,h.barycoord=d}return h}class Ot extends $e{constructor(e=1,t=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};let a=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);let o=[],c=[],l=[],h=[],d=0,u=0;function m(g,v,p,x,_,f,T,I,A,U,q){let D=f/A,B=T/U,W=f/2,H=T/2,Z=I/2,G=A+1,K=U+1,Q=0,re=0,O=new b;for(let he=0;he<K;he++){let ie=he*B-H;for(let le=0;le<G;le++){let pe=le*D-W;O[g]=pe*x,O[v]=ie*_,O[p]=Z,c.push(O.x,O.y,O.z),O[g]=0,O[v]=0,O[p]=I>0?1:-1,l.push(O.x,O.y,O.z),h.push(le/A),h.push(1-he/U),Q+=1}}for(let he=0;he<U;he++)for(let ie=0;ie<A;ie++){let le=d+ie+G*he,pe=d+ie+G*(he+1),ge=d+(ie+1)+G*(he+1),Me=d+(ie+1)+G*he;o.push(le,pe,Me),o.push(pe,ge,Me),re+=6}a.addGroup(u,re,q),u+=re,d+=Q}m("z","y","x",-1,-1,n,t,e,s,r,0),m("z","y","x",1,-1,n,t,-e,s,r,1),m("x","z","y",1,1,e,n,t,i,s,2),m("x","z","y",1,-1,e,n,-t,i,s,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ot(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xi(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let r=e[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function Et(e){let t={};for(let n=0;n<e.length;n++){let i=xi(e[n]);for(let r in i)t[r]=i[r]}return t}function Lo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:We.workingColorSpace}var zl={clone:xi,merge:Et};class fn extends Un{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xi(e.uniforms),this.uniformsGroups=function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Hr extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=2e3}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Rn=new b,ka=new ae,Va=new ae;class _t extends Hr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Os*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ir*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Os*Math.atan(Math.tan(.5*Ir*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Rn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rn.x,Rn.y).multiplyScalar(-e/Rn.z),Rn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rn.x,Rn.y).multiplyScalar(-e/Rn.z)}getViewSize(e,t){return this.getViewBounds(e,ka,Va),t.subVectors(Va,ka)}setViewOffset(e,t,n,i,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ir*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:c}=s;r+=s.offsetX*i/o,t-=s.offsetY*n/c,i*=s.width/o,n*=s.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var pi=-90;class Uo extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _t(pi,1,e,t);i.layers=this.layers,this.add(i);let r=new _t(pi,1,e,t);r.layers=this.layers,this.add(r);let s=new _t(pi,1,e,t);s.layers=this.layers,this.add(s);let a=new _t(pi,1,e,t);a.layers=this.layers,this.add(a);let o=new _t(pi,1,e,t);o.layers=this.layers,this.add(o);let c=new _t(pi,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,s,a,o]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(e!==2001)throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,a,o,c,l]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,s),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,o),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,l),e.setRenderTarget(h,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class js extends At{constructor(e,t,n,i,r,s,a,o,c,l){super(e=e!==void 0?e:[],t=t!==void 0?t:301,n,i,r,s,a,o,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Do extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new js(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:1006}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ot(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;let s=new Ge(i,r),a=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Uo(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,i);e.setRenderTarget(r)}}var Ms=new b,kl=new b,Vl=new De;class Cn{constructor(e=new b(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ms.subVectors(n,t).cross(kl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ms),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vl.getNormalMatrix(e),i=this.coplanarPoint(Ms).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Hn=new _n,_r=new b;class Xi{constructor(e=new Cn,t=new Cn,n=new Cn,i=new Cn,r=new Cn,s=new Cn){this.planes=[e,t,n,i,r,s]}set(e,t,n,i,r,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,r=i[0],s=i[1],a=i[2],o=i[3],c=i[4],l=i[5],h=i[6],d=i[7],u=i[8],m=i[9],g=i[10],v=i[11],p=i[12],x=i[13],_=i[14],f=i[15];if(n[0].setComponents(o-r,d-c,v-u,f-p).normalize(),n[1].setComponents(o+r,d+c,v+u,f+p).normalize(),n[2].setComponents(o+s,d+l,v+m,f+x).normalize(),n[3].setComponents(o-s,d-l,v-m,f-x).normalize(),n[4].setComponents(o-a,d-h,v-g,f-_).normalize(),t===2e3)n[5].setComponents(o+a,d+h,v+g,f+_).normalize();else{if(t!==2001)throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(a,h,g,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(e){return Hn.center.set(0,0,0),Hn.radius=.7071067811865476,Hn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(_r.x=i.normal.x>0?e.max.x:e.min.x,_r.y=i.normal.y>0?e.max.y:e.min.y,_r.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(_r)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function No(){let e=null,t=!1,n=null,i=null;function r(s,a){n(s,a),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function Hl(e){let t=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),t.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let i=t.get(n);i&&(e.deleteBuffer(i.buffer),t.delete(n))},update:function(n,i){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let s=t.get(n);return void((!s||s.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}let r=t.get(n);if(r===void 0)t.set(n,function(s,a){let{array:o,usage:c}=s,l=o.byteLength,h=e.createBuffer(),d;if(e.bindBuffer(a,h),e.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)d=e.FLOAT;else if(o instanceof Uint16Array)d=s.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=e.SHORT;else if(o instanceof Uint32Array)d=e.UNSIGNED_INT;else if(o instanceof Int32Array)d=e.INT;else if(o instanceof Int8Array)d=e.BYTE;else if(o instanceof Uint8Array)d=e.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=e.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}}(n,i));else if(r.version<n.version){if(r.size!==n.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let{array:c,updateRanges:l}=a;if(e.bindBuffer(o,s),l.length===0)e.bufferSubData(o,0,c);else{l.sort((d,u)=>d.start-u.start);let h=0;for(let d=1;d<l.length;d++){let u=l[h],m=l[d];m.start<=u.start+u.count+1?u.count=Math.max(u.count,m.start+m.count-u.start):(++h,l[h]=m)}l.length=h+1;for(let d=0,u=l.length;d<u;d++){let m=l[d];e.bufferSubData(o,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,n,i),r.version=n.version}}}}class xn extends $e{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,s=t/2,a=Math.floor(n),o=Math.floor(i),c=a+1,l=o+1,h=e/a,d=t/o,u=[],m=[],g=[],v=[];for(let p=0;p<l;p++){let x=p*d-s;for(let _=0;_<c;_++){let f=_*h-r;m.push(f,-x,0),g.push(0,0,1),v.push(_/a),v.push(1-p/o)}}for(let p=0;p<o;p++)for(let x=0;x<a;x++){let _=x+c*p,f=x+c*(p+1),T=x+1+c*(p+1),I=x+1+c*p;u.push(_,f,I),u.push(f,T,I)}this.setIndex(u),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(g,3)),this.setAttribute("uv",new Re(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.width,e.height,e.widthSegments,e.heightSegments)}}var Oe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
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
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`},de={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},Qt={basic:{uniforms:Et([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Et([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Et([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Et([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Et([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Et([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Et([de.points,de.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Et([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Et([de.common,de.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Et([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Et([de.sprite,de.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Et([de.common,de.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Et([de.lights,de.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Qt.physical={uniforms:Et([Qt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var xr={r:0,b:0,g:0},Gn=new Kt,Gl=new Ne;function Wl(e,t,n,i,r,s,a){let o=new Pe(0),c,l,h=s===!0?0:1,d=null,u=0,m=null;function g(p){let x=p.isScene===!0?p.background:null;if(x&&x.isTexture)x=(p.backgroundBlurriness>0?n:t).get(x);return x}function v(p,x){p.getRGB(xr,Lo(e)),i.buffers.color.setClear(xr.r,xr.g,xr.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(p,x=1){o.set(p),h=x,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(p){h=p,v(o,h)},render:function(p){let x=!1,_=g(p);_===null?v(o,h):_&&_.isColor&&(v(_,1),x=!0);let f=e.xr.getEnvironmentBlendMode();f==="additive"?i.buffers.color.setClear(0,0,0,1,a):f==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(e.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(p,x){let _=g(x);_&&(_.isCubeTexture||_.mapping===306)?(l===void 0&&(l=new Ge(new Ot(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:xi(Qt.backgroundCube.uniforms),vertexShader:Qt.backgroundCube.vertexShader,fragmentShader:Qt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(f,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),Gn.copy(x.backgroundRotation),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Gl.makeRotationFromEuler(Gn)),l.material.toneMapped=We.getTransfer(_.colorSpace)!=="srgb",d===_&&u===_.version&&m===e.toneMapping||(l.material.needsUpdate=!0,d=_,u=_.version,m=e.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ge(new xn(2,2),new fn({name:"BackgroundMaterial",uniforms:xi(Qt.background.uniforms),vertexShader:Qt.background.vertexShader,fragmentShader:Qt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=We.getTransfer(_.colorSpace)!=="srgb",_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),d===_&&u===_.version&&m===e.toneMapping||(c.material.needsUpdate=!0,d=_,u=_.version,m=e.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}}}function Xl(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=l(null),s=r,a=!1;function o(x){return e.bindVertexArray(x)}function c(x){return e.deleteVertexArray(x)}function l(x){let _=[],f=[],T=[];for(let I=0;I<n;I++)_[I]=0,f[I]=0,T[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:f,attributeDivisors:T,object:x,attributes:{},index:null}}function h(){let x=s.newAttributes;for(let _=0,f=x.length;_<f;_++)x[_]=0}function d(x){u(x,0)}function u(x,_){let f=s.newAttributes,T=s.enabledAttributes,I=s.attributeDivisors;f[x]=1,T[x]===0&&(e.enableVertexAttribArray(x),T[x]=1),I[x]!==_&&(e.vertexAttribDivisor(x,_),I[x]=_)}function m(){let x=s.newAttributes,_=s.enabledAttributes;for(let f=0,T=_.length;f<T;f++)_[f]!==x[f]&&(e.disableVertexAttribArray(f),_[f]=0)}function g(x,_,f,T,I,A,U){U===!0?e.vertexAttribIPointer(x,_,f,I,A):e.vertexAttribPointer(x,_,f,T,I,A)}function v(){p(),a=!0,s!==r&&(s=r,o(s.object))}function p(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(x,_,f,T,I){let A=!1,U=function(q,D,B){let W=B.wireframe===!0,H=i[q.id];H===void 0&&(H={},i[q.id]=H);let Z=H[D.id];Z===void 0&&(Z={},H[D.id]=Z);let G=Z[W];return G===void 0&&(G=l(e.createVertexArray()),Z[W]=G),G}(T,f,_);s!==U&&(s=U,o(s.object)),A=function(q,D,B,W){let H=s.attributes,Z=D.attributes,G=0,K=B.getAttributes();for(let Q in K)if(K[Q].location>=0){let re=H[Q],O=Z[Q];if(O===void 0&&(Q==="instanceMatrix"&&q.instanceMatrix&&(O=q.instanceMatrix),Q==="instanceColor"&&q.instanceColor&&(O=q.instanceColor)),re===void 0)return!0;if(re.attribute!==O)return!0;if(O&&re.data!==O.data)return!0;G++}return s.attributesNum!==G||s.index!==W}(x,T,f,I),A&&function(q,D,B,W){let H={},Z=D.attributes,G=0,K=B.getAttributes();for(let Q in K)if(K[Q].location>=0){let re=Z[Q];re===void 0&&(Q==="instanceMatrix"&&q.instanceMatrix&&(re=q.instanceMatrix),Q==="instanceColor"&&q.instanceColor&&(re=q.instanceColor));let O={};O.attribute=re,re&&re.data&&(O.data=re.data),H[Q]=O,G++}s.attributes=H,s.attributesNum=G,s.index=W}(x,T,f,I),I!==null&&t.update(I,e.ELEMENT_ARRAY_BUFFER),(A||a)&&(a=!1,function(q,D,B,W){h();let H=W.attributes,Z=B.getAttributes(),G=D.defaultAttributeValues;for(let K in Z){let Q=Z[K];if(Q.location>=0){let re=H[K];if(re===void 0&&(K==="instanceMatrix"&&q.instanceMatrix&&(re=q.instanceMatrix),K==="instanceColor"&&q.instanceColor&&(re=q.instanceColor)),re!==void 0){let O=re.normalized,he=re.itemSize,ie=t.get(re);if(ie===void 0)continue;let{buffer:le,type:pe,bytesPerElement:ge}=ie,Me=pe===e.INT||pe===e.UNSIGNED_INT||re.gpuType===1013;if(re.isInterleavedBufferAttribute){let te=re.data,R=te.stride,S=re.offset;if(te.isInstancedInterleavedBuffer){for(let w=0;w<Q.locationSize;w++)u(Q.location+w,te.meshPerAttribute);q.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let w=0;w<Q.locationSize;w++)d(Q.location+w);e.bindBuffer(e.ARRAY_BUFFER,le);for(let w=0;w<Q.locationSize;w++)g(Q.location+w,he/Q.locationSize,pe,O,R*ge,(S+he/Q.locationSize*w)*ge,Me)}else{if(re.isInstancedBufferAttribute){for(let te=0;te<Q.locationSize;te++)u(Q.location+te,re.meshPerAttribute);q.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let te=0;te<Q.locationSize;te++)d(Q.location+te);e.bindBuffer(e.ARRAY_BUFFER,le);for(let te=0;te<Q.locationSize;te++)g(Q.location+te,he/Q.locationSize,pe,O,he*ge,he/Q.locationSize*te*ge,Me)}}else if(G!==void 0){let O=G[K];if(O!==void 0)switch(O.length){case 2:e.vertexAttrib2fv(Q.location,O);break;case 3:e.vertexAttrib3fv(Q.location,O);break;case 4:e.vertexAttrib4fv(Q.location,O);break;default:e.vertexAttrib1fv(Q.location,O)}}}}m()}(x,_,f,T),I!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))},reset:v,resetDefaultState:p,dispose:function(){v();for(let x in i){let _=i[x];for(let f in _){let T=_[f];for(let I in T)c(T[I].object),delete T[I];delete _[f]}delete i[x]}},releaseStatesOfGeometry:function(x){if(i[x.id]===void 0)return;let _=i[x.id];for(let f in _){let T=_[f];for(let I in T)c(T[I].object),delete T[I];delete _[f]}delete i[x.id]},releaseStatesOfProgram:function(x){for(let _ in i){let f=i[_];if(f[x.id]===void 0)continue;let T=f[x.id];for(let I in T)c(T[I].object),delete T[I];delete f[x.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:m}}function jl(e,t,n){let i;function r(s,a,o){o!==0&&(e.drawArraysInstanced(i,s,a,o),n.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){e.drawArrays(i,s,a),n.update(a,i,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];n.update(c,i,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=t.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<s.length;h++)r(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(i,s,0,a,0,c,0,o);let h=0;for(let d=0;d<o;d++)h+=a[d]*c[d];n.update(h,i,1)}}}function ql(e,t,n,i){let r;function s(u){if(u==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=n.precision!==void 0?n.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=n.logarithmicDepthBuffer===!0,l=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(u){return u===1023||i.convert(u)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let m=u===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==1009&&i.convert(u)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==1015&&!m)},precision:a,logarithmicDepthBuffer:c,reverseDepthBuffer:l,maxTextures:h,maxVertexTextures:d,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxCubemapSize:e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:e.getParameter(e.MAX_VERTEX_ATTRIBS),maxVertexUniforms:e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:e.getParameter(e.MAX_VARYING_VECTORS),maxFragmentUniforms:e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:e.getParameter(e.MAX_SAMPLES)}}function Yl(e){let t=this,n=null,i=0,r=!1,s=!1,a=new Cn,o=new De,c={value:null,needsUpdate:!1};function l(h,d,u,m){let g=h!==null?h.length:0,v=null;if(g!==0){if(v=c.value,m!==!0||v===null){let p=u+4*g,x=d.matrixWorldInverse;o.getNormalMatrix(x),(v===null||v.length<p)&&(v=new Float32Array(p));for(let _=0,f=u;_!==g;++_,f+=4)a.copy(h[_]).applyMatrix4(x,o),a.normal.toArray(v,f),v[f+3]=a.constant}c.value=v,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||r;return r=d,i=h.length,u},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){n=l(h,d,0)},this.setState=function(h,d,u){let{clippingPlanes:m,clipIntersection:g,clipShadows:v}=h,p=e.get(h);if(!r||m===null||m.length===0||s&&!v)s?l(null):function(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}();else{let x=s?0:i,_=4*x,f=p.clippingState||null;c.value=f,f=l(m,d,_,u);for(let T=0;T!==_;++T)f[T]=n[T];p.clippingState=f,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}}}function Zl(e){let t=new WeakMap;function n(r,s){return s===303?r.mapping=301:s===304&&(r.mapping=302),r}function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=t.get(s);a!==void 0&&(t.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===303||s===304){if(t.has(r))return n(t.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Do(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener("dispose",i),n(o.texture,r.mapping)}return null}}}return r},dispose:function(){t=new WeakMap}}}class qs extends Hr{constructor(e=-1,t=1,n=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,s=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,a-=l*this.view.offsetY,o=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}var Ha=[.125,.215,.35,.446,.526,.582],Li=20,Ss=new qs,Ga=new Pe,bs=null,Ts=0,ws=0,Es=!1,Xn=(1+Math.sqrt(5))/2,mi=1/Xn,Wa=[new b(-Xn,mi,0),new b(Xn,mi,0),new b(-mi,0,Xn),new b(mi,0,Xn),new b(0,Xn,-mi),new b(0,Xn,mi),new b(-1,1,-1),new b(1,1,-1),new b(-1,1,1),new b(1,1,1)];class jn{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){bs=this._renderer.getRenderTarget(),Ts=this._renderer.getActiveCubeFace(),ws=this._renderer.getActiveMipmapLevel(),Es=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ja(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bs,Ts,ws),this._renderer.xr.enabled=Es,e.scissorTest=!1,yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bs=this._renderer.getRenderTarget(),Ts=this._renderer.getActiveCubeFace(),ws=this._renderer.getActiveMipmapLevel(),Es=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},i=Xa(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xa(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(s){let a=[],o=[],c=[],l=s,h=s-4+1+Ha.length;for(let d=0;d<h;d++){let u=Math.pow(2,l);o.push(u);let m=1/u;d>s-4?m=Ha[d-s+4-1]:d===0&&(m=0),c.push(m);let g=1/(u-2),v=-g,p=1+g,x=[v,v,p,v,p,p,v,v,p,p,v,p],_=6,f=6,T=3,I=2,A=1,U=new Float32Array(T*f*_),q=new Float32Array(I*f*_),D=new Float32Array(A*f*_);for(let W=0;W<_;W++){let H=W%3*2/3-1,Z=W>2?0:-1,G=[H,Z,0,H+.6666666666666666,Z,0,H+.6666666666666666,Z+1,0,H,Z,0,H+.6666666666666666,Z+1,0,H,Z+1,0];U.set(G,T*f*W),q.set(x,I*f*W);let K=[W,W,W,W,W,W];D.set(K,A*f*W)}let B=new $e;B.setAttribute("position",new Yt(U,T)),B.setAttribute("uv",new Yt(q,I)),B.setAttribute("faceIndex",new Yt(D,A)),a.push(B),l>4&&l--}return{lodPlanes:a,sizeLods:o,sigmas:c}}(r)),this._blurMaterial=function(s,a,o){let c=new Float32Array(Li),l=new b(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/a,CUBEUV_TEXEL_HEIGHT:1/o,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Ys(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return i}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,Ss)}_sceneToCubeUV(e,t,n,i){let r=new _t(90,1,t,n),s=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],o=this._renderer,{autoClear:c,toneMapping:l}=o;o.getClearColor(Ga),o.toneMapping=0,o.autoClear=!1;let h=new en({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Ge(new Ot,h),u=!1,m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,u=!0):(h.color.copy(Ga),u=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(r.up.set(0,s[g],0),r.lookAt(a[g],0,0)):v===1?(r.up.set(0,0,s[g]),r.lookAt(0,a[g],0)):(r.up.set(0,s[g],0),r.lookAt(0,0,a[g]));let p=this._cubeSize;yr(i,v*p,g>2?p:0,p,p),o.setRenderTarget(i),u&&o.render(d,r),o.render(e,r)}d.geometry.dispose(),d.material.dispose(),o.toneMapping=l,o.autoClear=c,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===301||e.mapping===302;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=qa()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ja());let r=i?this._cubemapMaterial:this._equirectMaterial,s=new Ge(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let a=this._cubeSize;yr(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(s,Ss)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wa[(i-r-1)%Wa.length];this._blur(e,r-1,r,s,a)}t.autoClear=n}_blur(e,t,n,i,r){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,i,"latitudinal",r),this._halfBlur(s,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,s,a){let o=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=new Ge(this._lodPlanes[i],c),h=c.uniforms,d=this._sizeLods[n]-1,u=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,m=r/u,g=isFinite(r)?1+Math.floor(3*m):Li;g>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let v=[],p=0;for(let f=0;f<Li;++f){let T=f/m,I=Math.exp(-T*T/2);v.push(I),f===0?p+=I:f<g&&(p+=2*I)}for(let f=0;f<v.length;f++)v[f]=v[f]/p;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=v,h.latitudinal.value=s==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:x}=this;h.dTheta.value=u,h.mipInt.value=x-n;let _=this._sizeLods[i];yr(t,3*_*(i>x-4?i-x+4:0),4*(this._cubeSize-_),3*_,2*_),o.setRenderTarget(t),o.render(l,Ss)}}function Xa(e,t,n){let i=new In(e,t,n);return i.texture.mapping=306,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yr(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function ja(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ys(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function qa(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ys(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ys(){return`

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
	`}function $l(e){let t=new WeakMap,n=null;function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=t.get(s);a!==void 0&&(t.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===303||s===304,o=s===301||s===302;if(a||o){let c=t.get(r),l=c!==void 0?c.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new jn(e)),c=a?n.fromEquirectangular(r,c):n.fromCubemap(r,c),c.texture.pmremVersion=r.pmremVersion,t.set(r,c),c.texture;if(c!==void 0)return c.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&function(d){let u=0,m=6;for(let g=0;g<m;g++)d[g]!==void 0&&u++;return u===m}(h)?(n===null&&(n=new jn(e)),c=a?n.fromEquirectangular(r):n.fromCubemap(r),c.texture.pmremVersion=r.pmremVersion,t.set(r,c),r.addEventListener("dispose",i),c.texture):null}}}return r},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function Ql(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Oi("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Jl(e,t,n,i){let r={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&t.remove(l.index);for(let d in l.attributes)t.remove(l.attributes[d]);for(let d in l.morphAttributes){let u=l.morphAttributes[d];for(let m=0,g=u.length;m<g;m++)t.remove(u[m])}l.removeEventListener("dispose",a),delete r[l.id];let h=s.get(l);h&&(t.remove(h),s.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,n.memory.geometries--}function o(c){let l=[],h=c.index,d=c.attributes.position,u=0;if(h!==null){let v=h.array;u=h.version;for(let p=0,x=v.length;p<x;p+=3){let _=v[p+0],f=v[p+1],T=v[p+2];l.push(_,f,f,T,T,_)}}else{if(d===void 0)return;{let v=d.array;u=d.version;for(let p=0,x=v.length/3-1;p<x;p+=3){let _=p+0,f=p+1,T=p+2;l.push(_,f,f,T,T,_)}}}let m=new(Ao(l)?Xs:Ws)(l,1);m.version=u;let g=s.get(c);g&&t.remove(g),s.set(c,m)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener("dispose",a),r[l.id]=!0,n.memory.geometries++),l},update:function(c){let l=c.attributes;for(let d in l)t.update(l[d],e.ARRAY_BUFFER);let h=c.morphAttributes;for(let d in h){let u=h[d];for(let m=0,g=u.length;m<g;m++)t.update(u[m],e.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function Kl(e,t,n){let i,r,s;function a(o,c,l){l!==0&&(e.drawElementsInstanced(i,c,r,o*s,l),n.update(c,i,l))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,c){e.drawElements(i,c,r,o*s),n.update(c,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,o,0,l);let h=0;for(let d=0;d<l;d++)h+=c[d];n.update(h,i,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)a(o[u]/s,c[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(i,c,0,r,o,0,h,0,l);let u=0;for(let m=0;m<l;m++)u+=c[m]*h[m];n.update(u,i,1)}}}function ec(e){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(n,i,r){switch(t.calls++,i){case e.TRIANGLES:t.triangles+=r*(n/3);break;case e.LINES:t.lines+=r*(n/2);break;case e.LINE_STRIP:t.lines+=r*(n-1);break;case e.LINE_LOOP:t.lines+=r*n;break;case e.POINTS:t.points+=r*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function tc(e,t,n){let i=new WeakMap,r=new je;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,d=i.get(a);if(d===void 0||d.count!==h){let q=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",q)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;u===!0&&(_=1),m===!0&&(_=2),g===!0&&(_=3);let f=a.attributes.position.count*_,T=1;f>t.maxTextureSize&&(T=Math.ceil(f/t.maxTextureSize),f=t.maxTextureSize);let I=new Float32Array(f*T*4*h),A=new Hs(I,f,T,h);A.type=1015,A.needsUpdate=!0;let U=4*_;for(let D=0;D<h;D++){let B=v[D],W=p[D],H=x[D],Z=f*T*4*D;for(let G=0;G<B.count;G++){let K=G*U;u===!0&&(r.fromBufferAttribute(B,G),I[Z+K+0]=r.x,I[Z+K+1]=r.y,I[Z+K+2]=r.z,I[Z+K+3]=0),m===!0&&(r.fromBufferAttribute(W,G),I[Z+K+4]=r.x,I[Z+K+5]=r.y,I[Z+K+6]=r.z,I[Z+K+7]=0),g===!0&&(r.fromBufferAttribute(H,G),I[Z+K+8]=r.x,I[Z+K+9]=r.y,I[Z+K+10]=r.z,I[Z+K+11]=H.itemSize===4?r.w:1)}}d={count:h,texture:A,size:new ae(f,T)},i.set(a,d),a.addEventListener("dispose",q)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(e,"morphTexture",s.morphTexture,n);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let m=a.morphTargetsRelative?1:1-u;o.getUniforms().setValue(e,"morphTargetBaseInfluence",m),o.getUniforms().setValue(e,"morphTargetInfluences",c)}o.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),o.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}}}function nc(e,t,n,i){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),n.remove(o.instanceMatrix),o.instanceColor!==null&&n.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,c=a.geometry,l=t.get(a,c);if(r.get(l)!==o&&(t.update(l),r.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return l},dispose:function(){r=new WeakMap}}}class Zs extends At{constructor(e,t,n,i,r,s,a,o,c,l=1026){if(l!==1026&&l!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===1026&&(n=1014),n===void 0&&l===1027&&(n=1020),super(null,i,r,s,a,o,l,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:1003,this.minFilter=o!==void 0?o:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}var Oo=new At,Ya=new Zs(1,1),Fo=new Hs,Bo=new Po,zo=new js,Za=[],$a=[],Qa=new Float32Array(16),Ja=new Float32Array(9),Ka=new Float32Array(4);function Mi(e,t,n){let i=e[0];if(i<=0||i>0)return e;let r=t*n,s=Za[r];if(s===void 0&&(s=new Float32Array(r),Za[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(s,o)}return s}function ht(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function ut(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Gr(e,t){let n=$a[t];n===void 0&&(n=new Int32Array(t),$a[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function ic(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function rc(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ht(n,t))return;e.uniform2fv(this.addr,t),ut(n,t)}}function sc(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)n[0]===t.r&&n[1]===t.g&&n[2]===t.b||(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ht(n,t))return;e.uniform3fv(this.addr,t),ut(n,t)}}function ac(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ht(n,t))return;e.uniform4fv(this.addr,t),ut(n,t)}}function oc(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ht(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ut(n,t)}else{if(ht(n,i))return;Ka.set(i),e.uniformMatrix2fv(this.addr,!1,Ka),ut(n,i)}}function lc(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ht(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ut(n,t)}else{if(ht(n,i))return;Ja.set(i),e.uniformMatrix3fv(this.addr,!1,Ja),ut(n,i)}}function cc(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ht(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ut(n,t)}else{if(ht(n,i))return;Qa.set(i),e.uniformMatrix4fv(this.addr,!1,Qa),ut(n,i)}}function hc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function uc(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ht(n,t))return;e.uniform2iv(this.addr,t),ut(n,t)}}function dc(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ht(n,t))return;e.uniform3iv(this.addr,t),ut(n,t)}}function pc(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ht(n,t))return;e.uniform4iv(this.addr,t),ut(n,t)}}function mc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function fc(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ht(n,t))return;e.uniform2uiv(this.addr,t),ut(n,t)}}function gc(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ht(n,t))return;e.uniform3uiv(this.addr,t),ut(n,t)}}function vc(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ht(n,t))return;e.uniform4uiv(this.addr,t),ut(n,t)}}function _c(e,t,n){let i=this.cache,r=n.allocateTextureUnit(),s;i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),this.type===e.SAMPLER_2D_SHADOW?(Ya.compareFunction=515,s=Ya):s=Oo,n.setTexture2D(t||s,r)}function xc(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||Bo,r)}function yc(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||zo,r)}function Mc(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||Fo,r)}function Sc(e,t){e.uniform1fv(this.addr,t)}function bc(e,t){let n=Mi(t,this.size,2);e.uniform2fv(this.addr,n)}function Tc(e,t){let n=Mi(t,this.size,3);e.uniform3fv(this.addr,n)}function wc(e,t){let n=Mi(t,this.size,4);e.uniform4fv(this.addr,n)}function Ec(e,t){let n=Mi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ac(e,t){let n=Mi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Rc(e,t){let n=Mi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Cc(e,t){e.uniform1iv(this.addr,t)}function Pc(e,t){e.uniform2iv(this.addr,t)}function Ic(e,t){e.uniform3iv(this.addr,t)}function Lc(e,t){e.uniform4iv(this.addr,t)}function Uc(e,t){e.uniform1uiv(this.addr,t)}function Dc(e,t){e.uniform2uiv(this.addr,t)}function Nc(e,t){e.uniform3uiv(this.addr,t)}function Oc(e,t){e.uniform4uiv(this.addr,t)}function Fc(e,t,n){let i=this.cache,r=t.length,s=Gr(n,r);ht(i,s)||(e.uniform1iv(this.addr,s),ut(i,s));for(let a=0;a!==r;++a)n.setTexture2D(t[a]||Oo,s[a])}function Bc(e,t,n){let i=this.cache,r=t.length,s=Gr(n,r);ht(i,s)||(e.uniform1iv(this.addr,s),ut(i,s));for(let a=0;a!==r;++a)n.setTexture3D(t[a]||Bo,s[a])}function zc(e,t,n){let i=this.cache,r=t.length,s=Gr(n,r);ht(i,s)||(e.uniform1iv(this.addr,s),ut(i,s));for(let a=0;a!==r;++a)n.setTextureCube(t[a]||zo,s[a])}function kc(e,t,n){let i=this.cache,r=t.length,s=Gr(n,r);ht(i,s)||(e.uniform1iv(this.addr,s),ut(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(t[a]||Fo,s[a])}class ko{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(i){switch(i){case 5126:return ic;case 35664:return rc;case 35665:return sc;case 35666:return ac;case 35674:return oc;case 35675:return lc;case 35676:return cc;case 5124:case 35670:return hc;case 35667:case 35671:return uc;case 35668:case 35672:return dc;case 35669:case 35673:return pc;case 5125:return mc;case 36294:return fc;case 36295:return gc;case 36296:return vc;case 35678:case 36198:case 36298:case 36306:case 35682:return _c;case 35679:case 36299:case 36307:return xc;case 35680:case 36300:case 36308:case 36293:return yc;case 36289:case 36303:case 36311:case 36292:return Mc}}(t.type)}}class Vo{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(i){switch(i){case 5126:return Sc;case 35664:return bc;case 35665:return Tc;case 35666:return wc;case 35674:return Ec;case 35675:return Ac;case 35676:return Rc;case 5124:case 35670:return Cc;case 35667:case 35671:return Pc;case 35668:case 35672:return Ic;case 35669:case 35673:return Lc;case 5125:return Uc;case 36294:return Dc;case 36295:return Nc;case 36296:return Oc;case 35678:case 36198:case 36298:case 36306:case 35682:return Fc;case 35679:case 36299:case 36307:return Bc;case 35680:case 36300:case 36308:case 36293:return zc;case 36289:case 36303:case 36311:case 36292:return kc}}(t.type)}}class Ho{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,s=i.length;r!==s;++r){let a=i[r];a.setValue(e,t[a.id],n)}}}var As=/(\w+)(\])?(\[|\.)?/g;function eo(e,t){e.seq.push(t),e.map[t.id]=t}function Vc(e,t,n){let i=e.name,r=i.length;for(As.lastIndex=0;;){let s=As.exec(i),a=As.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===r){eo(n,l===void 0?new ko(o,e,t):new Vo(o,e,t));break}{let h=n.map[o];h===void 0&&(h=new Ho(o),eo(n,h)),n=h}}}class Fi{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i);Vc(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,s=t.length;r!==s;++r){let a=t[r],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let s=e[i];s.id in t&&n.push(s)}return n}}function to(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Hc=0,no=new De;function io(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=e.getShaderInfoLog(t).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+function(o,c){let l=o.split(`
`),h=[],d=Math.max(c-6,0),u=Math.min(c+6,l.length);for(let m=d;m<u;m++){let g=m+1;h.push(`${g===c?">":" "} ${g}: ${l[m]}`)}return h.join(`
`)}(e.getShaderSource(t),a)}return r}function Gc(e,t){let n=function(i){We._getMatrix(no,We.workingColorSpace,i);let r=`mat3( ${no.elements.map((s)=>s.toFixed(4))} )`;switch(We.getTransfer(i)){case"linear":return[r,"LinearTransferOETF"];case"srgb":return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Wc(e,t){let n;switch(t){case 1:n="Linear";break;case 2:n="Reinhard";break;case 3:n="Cineon";break;case 4:n="ACESFilmic";break;case 6:n="AgX";break;case 7:n="Neutral";break;case 5:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Mr=new b;function Xc(){return We.getLuminanceCoefficients(Mr),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Mr.x.toFixed(4)}, ${Mr.y.toFixed(4)}, ${Mr.z.toFixed(4)} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Ui(e){return e!==""}function ro(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function so(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fs(e){return e.replace(jc,Yc)}var qc=new Map;function Yc(e,t){let n=Oe[t];if(n===void 0){let i=qc.get(t);if(i===void 0)throw Error("Can not resolve #include <"+t+">");n=Oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i)}return Fs(n)}var Zc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ao(e){return e.replace(Zc,$c)}function $c(e,t,n,i){let r="";for(let s=parseInt(t);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function oo(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function Qc(e,t,n,i){let r=e.getContext(),{defines:s,vertexShader:a,fragmentShader:o}=n,c=function(W){let H="SHADOWMAP_TYPE_BASIC";return W.shadowMapType===1?H="SHADOWMAP_TYPE_PCF":W.shadowMapType===2?H="SHADOWMAP_TYPE_PCF_SOFT":W.shadowMapType===3&&(H="SHADOWMAP_TYPE_VSM"),H}(n),l=function(W){let H="ENVMAP_TYPE_CUBE";if(W.envMap)switch(W.envMapMode){case 301:case 302:H="ENVMAP_TYPE_CUBE";break;case 306:H="ENVMAP_TYPE_CUBE_UV"}return H}(n),h=function(W){let H="ENVMAP_MODE_REFLECTION";return W.envMap&&W.envMapMode===302&&(H="ENVMAP_MODE_REFRACTION"),H}(n),d=function(W){let H="ENVMAP_BLENDING_NONE";if(W.envMap)switch(W.combine){case 0:H="ENVMAP_BLENDING_MULTIPLY";break;case 1:H="ENVMAP_BLENDING_MIX";break;case 2:H="ENVMAP_BLENDING_ADD"}return H}(n),u=function(W){let H=W.envMapCubeUVHeight;if(H===null)return null;let Z=Math.log2(H)-2,G=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,Z),112)),texelHeight:G,maxMip:Z}}(n),m=function(W){return[W.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",W.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ui).join(`
`)}(n),g=function(W){let H=[];for(let Z in W){let G=W[Z];G!==!1&&H.push("#define "+Z+" "+G)}return H.join(`
`)}(s),v=r.createProgram(),p,x,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ui).join(`
`),p.length>0&&(p+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ui).join(`
`),x.length>0&&(x+=`
`)):(p=[oo(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ui).join(`
`),x=[oo(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==0?"#define TONE_MAPPING":"",n.toneMapping!==0?Oe.tonemapping_pars_fragment:"",n.toneMapping!==0?Wc("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Gc("linearToOutputTexel",n.outputColorSpace),Xc(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ui).join(`
`)),a=Fs(a),a=ro(a,n),a=so(a,n),o=Fs(o),o=ro(o,n),o=so(o,n),a=ao(a),o=ao(o),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,x=["#define varying in",n.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let f=_+p+a,T=_+x+o,I=to(r,r.VERTEX_SHADER,f),A=to(r,r.FRAGMENT_SHADER,T);function U(W){if(e.debug.checkShaderErrors){let H=r.getProgramInfoLog(v).trim(),Z=r.getShaderInfoLog(I).trim(),G=r.getShaderInfoLog(A).trim(),K=!0,Q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(K=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,v,I,A);else{let re=io(r,I,"vertex"),O=io(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+H+`
`+re+`
`+O)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):Z!==""&&G!==""||(Q=!1);Q&&(W.diagnostics={runnable:K,programLog:H,vertexShader:{log:Z,prefix:p},fragmentShader:{log:G,prefix:x}})}r.deleteShader(I),r.deleteShader(A),q=new Fi(r,v),D=function(H,Z){let G={},K=H.getProgramParameter(Z,H.ACTIVE_ATTRIBUTES);for(let Q=0;Q<K;Q++){let re=H.getActiveAttrib(Z,Q),O=re.name,he=1;re.type===H.FLOAT_MAT2&&(he=2),re.type===H.FLOAT_MAT3&&(he=3),re.type===H.FLOAT_MAT4&&(he=4),G[O]={type:re.type,location:H.getAttribLocation(Z,O),locationSize:he}}return G}(r,v)}let q,D;r.attachShader(v,I),r.attachShader(v,A),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return q===void 0&&U(this),q},this.getAttributes=function(){return D===void 0&&U(this),D};let B=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(v,37297)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Hc++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=A,this}var Jc=0;class Go{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wo(e),t.set(e,n)),n}}class Wo{constructor(e){this.id=Jc++,this.code=e,this.usedTimes=0}}function Kc(e,t,n,i,r,s,a){let o=new Gs,c=new Go,l=new Set,h=[],{logarithmicDepthBuffer:d,vertexTextures:u,precision:m}=r,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(p){return l.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,x,_,f,T){let I=f.fog,A=T.geometry,U=p.isMeshStandardMaterial?f.environment:null,q=(p.isMeshStandardMaterial?n:t).get(p.envMap||U),D=q&&q.mapping===306?q.image.height:null,B=g[p.type];p.precision!==null&&(m=r.getMaxPrecision(p.precision),m!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",m,"instead."));let W=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,H=W!==void 0?W.length:0,Z,G,K,Q,re=0;if(A.morphAttributes.position!==void 0&&(re=1),A.morphAttributes.normal!==void 0&&(re=2),A.morphAttributes.color!==void 0&&(re=3),B){let Ut=Qt[B];Z=Ut.vertexShader,G=Ut.fragmentShader}else Z=p.vertexShader,G=p.fragmentShader,c.update(p),K=c.getVertexShaderID(p),Q=c.getFragmentShaderID(p);let O=e.getRenderTarget(),he=e.state.buffers.depth.getReversed(),ie=T.isInstancedMesh===!0,le=T.isBatchedMesh===!0,pe=!!p.map,ge=!!p.matcap,Me=!!q,te=!!p.aoMap,R=!!p.lightMap,S=!!p.bumpMap,w=!!p.normalMap,C=!!p.displacementMap,E=!!p.emissiveMap,L=!!p.metalnessMap,y=!!p.roughnessMap,P=p.anisotropy>0,N=p.clearcoat>0,j=p.dispersion>0,V=p.iridescence>0,z=p.sheen>0,ee=p.transmission>0,oe=P&&!!p.anisotropyMap,ue=N&&!!p.clearcoatMap,fe=N&&!!p.clearcoatNormalMap,Se=N&&!!p.clearcoatRoughnessMap,be=V&&!!p.iridescenceMap,xe=V&&!!p.iridescenceThicknessMap,Ee=z&&!!p.sheenColorMap,me=z&&!!p.sheenRoughnessMap,ze=!!p.specularMap,Ce=!!p.specularColorMap,ke=!!p.specularIntensityMap,ve=ee&&!!p.transmissionMap,Ue=ee&&!!p.thicknessMap,Xe=!!p.gradientMap,Lt=!!p.alphaMap,Tt=p.alphaTest>0,Rt=!!p.alphaHash,sn=!!p.extensions,F=0;p.toneMapped&&(O!==null&&O.isXRRenderTarget!==!0||(F=e.toneMapping));let an={shaderID:B,shaderType:p.type,shaderName:p.name,vertexShader:Z,fragmentShader:G,defines:p.defines,customVertexShaderID:K,customFragmentShaderID:Q,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:m,batching:le,batchingColor:le&&T._colorsTexture!==null,instancing:ie,instancingColor:ie&&T.instanceColor!==null,instancingMorph:ie&&T.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:O===null?e.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:"srgb-linear",alphaToCoverage:!!p.alphaToCoverage,map:pe,matcap:ge,envMap:Me,envMapMode:Me&&q.mapping,envMapCubeUVHeight:D,aoMap:te,lightMap:R,bumpMap:S,normalMap:w,displacementMap:u&&C,emissiveMap:E,normalMapObjectSpace:w&&p.normalMapType===1,normalMapTangentSpace:w&&p.normalMapType===0,metalnessMap:L,roughnessMap:y,anisotropy:P,anisotropyMap:oe,clearcoat:N,clearcoatMap:ue,clearcoatNormalMap:fe,clearcoatRoughnessMap:Se,dispersion:j,iridescence:V,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:z,sheenColorMap:Ee,sheenRoughnessMap:me,specularMap:ze,specularColorMap:Ce,specularIntensityMap:ke,transmission:ee,transmissionMap:ve,thicknessMap:Ue,gradientMap:Xe,opaque:p.transparent===!1&&p.blending===1&&p.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Tt,alphaHash:Rt,combine:p.combine,mapUv:pe&&v(p.map.channel),aoMapUv:te&&v(p.aoMap.channel),lightMapUv:R&&v(p.lightMap.channel),bumpMapUv:S&&v(p.bumpMap.channel),normalMapUv:w&&v(p.normalMap.channel),displacementMapUv:C&&v(p.displacementMap.channel),emissiveMapUv:E&&v(p.emissiveMap.channel),metalnessMapUv:L&&v(p.metalnessMap.channel),roughnessMapUv:y&&v(p.roughnessMap.channel),anisotropyMapUv:oe&&v(p.anisotropyMap.channel),clearcoatMapUv:ue&&v(p.clearcoatMap.channel),clearcoatNormalMapUv:fe&&v(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&v(p.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&v(p.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&v(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&v(p.sheenColorMap.channel),sheenRoughnessMapUv:me&&v(p.sheenRoughnessMap.channel),specularMapUv:ze&&v(p.specularMap.channel),specularColorMapUv:Ce&&v(p.specularColorMap.channel),specularIntensityMapUv:ke&&v(p.specularIntensityMap.channel),transmissionMapUv:ve&&v(p.transmissionMap.channel),thicknessMapUv:Ue&&v(p.thicknessMap.channel),alphaMapUv:Lt&&v(p.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(w||P),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!A.attributes.uv&&(pe||Lt),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:he,skinning:T.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:re,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&_.length>0,shadowMapType:e.shadowMap.type,toneMapping:F,decodeVideoTexture:pe&&p.map.isVideoTexture===!0&&We.getTransfer(p.map.colorSpace)==="srgb",decodeVideoTextureEmissive:E&&p.emissiveMap.isVideoTexture===!0&&We.getTransfer(p.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===2,flipSided:p.side===1,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:sn&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(sn&&p.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return an.vertexUv1s=l.has(1),an.vertexUv2s=l.has(2),an.vertexUv3s=l.has(3),l.clear(),an},getProgramCacheKey:function(p){let x=[];if(p.shaderID?x.push(p.shaderID):(x.push(p.customVertexShaderID),x.push(p.customFragmentShaderID)),p.defines!==void 0)for(let _ in p.defines)x.push(_),x.push(p.defines[_]);return p.isRawShaderMaterial===!1&&(function(_,f){_.push(f.precision),_.push(f.outputColorSpace),_.push(f.envMapMode),_.push(f.envMapCubeUVHeight),_.push(f.mapUv),_.push(f.alphaMapUv),_.push(f.lightMapUv),_.push(f.aoMapUv),_.push(f.bumpMapUv),_.push(f.normalMapUv),_.push(f.displacementMapUv),_.push(f.emissiveMapUv),_.push(f.metalnessMapUv),_.push(f.roughnessMapUv),_.push(f.anisotropyMapUv),_.push(f.clearcoatMapUv),_.push(f.clearcoatNormalMapUv),_.push(f.clearcoatRoughnessMapUv),_.push(f.iridescenceMapUv),_.push(f.iridescenceThicknessMapUv),_.push(f.sheenColorMapUv),_.push(f.sheenRoughnessMapUv),_.push(f.specularMapUv),_.push(f.specularColorMapUv),_.push(f.specularIntensityMapUv),_.push(f.transmissionMapUv),_.push(f.thicknessMapUv),_.push(f.combine),_.push(f.fogExp2),_.push(f.sizeAttenuation),_.push(f.morphTargetsCount),_.push(f.morphAttributeCount),_.push(f.numDirLights),_.push(f.numPointLights),_.push(f.numSpotLights),_.push(f.numSpotLightMaps),_.push(f.numHemiLights),_.push(f.numRectAreaLights),_.push(f.numDirLightShadows),_.push(f.numPointLightShadows),_.push(f.numSpotLightShadows),_.push(f.numSpotLightShadowsWithMaps),_.push(f.numLightProbes),_.push(f.shadowMapType),_.push(f.toneMapping),_.push(f.numClippingPlanes),_.push(f.numClipIntersection),_.push(f.depthPacking)}(x,p),function(_,f){o.disableAll(),f.supportsVertexTextures&&o.enable(0),f.instancing&&o.enable(1),f.instancingColor&&o.enable(2),f.instancingMorph&&o.enable(3),f.matcap&&o.enable(4),f.envMap&&o.enable(5),f.normalMapObjectSpace&&o.enable(6),f.normalMapTangentSpace&&o.enable(7),f.clearcoat&&o.enable(8),f.iridescence&&o.enable(9),f.alphaTest&&o.enable(10),f.vertexColors&&o.enable(11),f.vertexAlphas&&o.enable(12),f.vertexUv1s&&o.enable(13),f.vertexUv2s&&o.enable(14),f.vertexUv3s&&o.enable(15),f.vertexTangents&&o.enable(16),f.anisotropy&&o.enable(17),f.alphaHash&&o.enable(18),f.batching&&o.enable(19),f.dispersion&&o.enable(20),f.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),f.fog&&o.enable(0),f.useFog&&o.enable(1),f.flatShading&&o.enable(2),f.logarithmicDepthBuffer&&o.enable(3),f.reverseDepthBuffer&&o.enable(4),f.skinning&&o.enable(5),f.morphTargets&&o.enable(6),f.morphNormals&&o.enable(7),f.morphColors&&o.enable(8),f.premultipliedAlpha&&o.enable(9),f.shadowMapEnabled&&o.enable(10),f.doubleSided&&o.enable(11),f.flipSided&&o.enable(12),f.useDepthPacking&&o.enable(13),f.dithering&&o.enable(14),f.transmission&&o.enable(15),f.sheen&&o.enable(16),f.opaque&&o.enable(17),f.pointsUvs&&o.enable(18),f.decodeVideoTexture&&o.enable(19),f.decodeVideoTextureEmissive&&o.enable(20),f.alphaToCoverage&&o.enable(21),_.push(o.mask)}(x,p),x.push(e.outputColorSpace)),x.push(p.customProgramCacheKey),x.join()},getUniforms:function(p){let x=g[p.type],_;if(x){let f=Qt[x];_=zl.clone(f.uniforms)}else _=p.uniforms;return _},acquireProgram:function(p,x){let _;for(let f=0,T=h.length;f<T;f++){let I=h[f];if(I.cacheKey===x){_=I,++_.usedTimes;break}}return _===void 0&&(_=new Qc(e,x,p,s),h.push(_)),_},releaseProgram:function(p){if(--p.usedTimes==0){let x=h.indexOf(p);h[x]=h[h.length-1],h.pop(),p.destroy()}},releaseShaderCache:function(p){c.remove(p)},programs:h,dispose:function(){c.dispose()}}}function eh(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,i){e.get(t)[n]=i},dispose:function(){e=new WeakMap}}}function th(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function lo(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function co(){let e=[],t=0,n=[],i=[],r=[];function s(a,o,c,l,h,d){let u=e[t];return u===void 0?(u={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:d},e[t]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=c,u.groupOrder=l,u.renderOrder=a.renderOrder,u.z=h,u.group=d),t++,u}return{opaque:n,transmissive:i,transparent:r,init:function(){t=0,n.length=0,i.length=0,r.length=0},push:function(a,o,c,l,h,d){let u=s(a,o,c,l,h,d);c.transmission>0?i.push(u):c.transparent===!0?r.push(u):n.push(u)},unshift:function(a,o,c,l,h,d){let u=s(a,o,c,l,h,d);c.transmission>0?i.unshift(u):c.transparent===!0?r.unshift(u):n.unshift(u)},finish:function(){for(let a=t,o=e.length;a<o;a++){let c=e[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){n.length>1&&n.sort(a||th),i.length>1&&i.sort(o||lo),r.length>1&&r.sort(o||lo)}}}function nh(){let e=new WeakMap;return{get:function(t,n){let i=e.get(t),r;return i===void 0?(r=new co,e.set(t,[r])):n>=i.length?(r=new co,i.push(r)):r=i[n],r},dispose:function(){e=new WeakMap}}}function ih(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new b,color:new Pe};break;case"SpotLight":n={position:new b,direction:new b,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new b,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new b,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":n={color:new Pe,position:new b,halfWidth:new b,halfHeight:new b}}return e[t.id]=n,n}}}var rh=0;function sh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function ah(e){let t=new ih,n=function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}}(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new b);let r=new b,s=new Ne,a=new Ne;return{setup:function(o){let c=0,l=0,h=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let d=0,u=0,m=0,g=0,v=0,p=0,x=0,_=0,f=0,T=0,I=0;o.sort(sh);for(let U=0,q=o.length;U<q;U++){let D=o[U],{color:B,intensity:W,distance:H}=D,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=B.r*W,l+=B.g*W,h+=B.b*W;else if(D.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(D.sh.coefficients[G],W);I++}else if(D.isDirectionalLight){let G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,Q=n.get(D);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,i.directionalShadow[d]=Q,i.directionalShadowMap[d]=Z,i.directionalShadowMatrix[d]=D.shadow.matrix,p++}i.directional[d]=G,d++}else if(D.isSpotLight){let G=t.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(B).multiplyScalar(W),G.distance=H,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,i.spot[m]=G;let K=D.shadow;if(D.map&&(i.spotLightMap[f]=D.map,f++,K.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[m]=K.matrix,D.castShadow){let Q=n.get(D);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,i.spotShadow[m]=Q,i.spotShadowMap[m]=Z,_++}m++}else if(D.isRectAreaLight){let G=t.get(D);G.color.copy(B).multiplyScalar(W),G.halfWidth.set(.5*D.width,0,0),G.halfHeight.set(0,.5*D.height,0),i.rectArea[g]=G,g++}else if(D.isPointLight){let G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){let K=D.shadow,Q=n.get(D);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,Q.shadowCameraNear=K.camera.near,Q.shadowCameraFar=K.camera.far,i.pointShadow[u]=Q,i.pointShadowMap[u]=Z,i.pointShadowMatrix[u]=D.shadow.matrix,x++}i.point[u]=G,u++}else if(D.isHemisphereLight){let G=t.get(D);G.skyColor.copy(D.color).multiplyScalar(W),G.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[v]=G,v++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=l,i.ambient[2]=h;let A=i.hash;A.directionalLength===d&&A.pointLength===u&&A.spotLength===m&&A.rectAreaLength===g&&A.hemiLength===v&&A.numDirectionalShadows===p&&A.numPointShadows===x&&A.numSpotShadows===_&&A.numSpotMaps===f&&A.numLightProbes===I||(i.directional.length=d,i.spot.length=m,i.rectArea.length=g,i.point.length=u,i.hemi.length=v,i.directionalShadow.length=p,i.directionalShadowMap.length=p,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=p,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=_+f-T,i.spotLightMap.length=f,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=I,A.directionalLength=d,A.pointLength=u,A.spotLength=m,A.rectAreaLength=g,A.hemiLength=v,A.numDirectionalShadows=p,A.numPointShadows=x,A.numSpotShadows=_,A.numSpotMaps=f,A.numLightProbes=I,i.version=rh++)},setupView:function(o,c){let l=0,h=0,d=0,u=0,m=0,g=c.matrixWorldInverse;for(let v=0,p=o.length;v<p;v++){let x=o[v];if(x.isDirectionalLight){let _=i.directional[l];_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),l++}else if(x.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let _=i.rectArea[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),a.identity(),s.copy(x.matrixWorld),s.premultiply(g),a.extractRotation(s),_.halfWidth.set(.5*x.width,0,0),_.halfHeight.set(0,.5*x.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),u++}else if(x.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),h++}else if(x.isHemisphereLight){let _=i.hemi[m];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),m++}}},state:i}}function ho(e){let t=new ah(e),n=[],i=[],r={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,n.length=0,i.length=0},state:r,setupLights:function(){t.setup(n)},setupLightsView:function(s){t.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function oh(e){let t=new WeakMap;return{get:function(n,i=0){let r=t.get(n),s;return r===void 0?(s=new ho(e),t.set(n,[s])):i>=r.length?(s=new ho(e),r.push(s)):s=r[i],s},dispose:function(){t=new WeakMap}}}class Xo extends Un{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jo extends Un{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function lh(e,t,n){let i=new Xi,r=new ae,s=new ae,a=new je,o=new Xo({depthPacking:3201}),c=new jo,l={},h=n.maxTextureSize,d={[0]:1,[1]:0,[2]:2},u=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ge(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;function _(A,U){let q=t.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new In(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(U,null,q,u,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(U,null,q,m,v,null)}function f(A,U,q,D){let B=null,W=q.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(W!==void 0)B=W;else if(B=q.isPointLight===!0?c:o,e.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let H=B.uuid,Z=U.uuid,G=l[H];G===void 0&&(G={},l[H]=G);let K=G[Z];K===void 0&&(K=B.clone(),G[Z]=K,U.addEventListener("dispose",I)),B=K}if(B.visible=U.visible,B.wireframe=U.wireframe,B.side=D===3?U.shadowSide!==null?U.shadowSide:U.side:U.shadowSide!==null?U.shadowSide:d[U.side],B.alphaMap=U.alphaMap,B.alphaTest=U.alphaTest,B.map=U.map,B.clipShadows=U.clipShadows,B.clippingPlanes=U.clippingPlanes,B.clipIntersection=U.clipIntersection,B.displacementMap=U.displacementMap,B.displacementScale=U.displacementScale,B.displacementBias=U.displacementBias,B.wireframeLinewidth=U.wireframeLinewidth,B.linewidth=U.linewidth,q.isPointLight===!0&&B.isMeshDistanceMaterial===!0)e.properties.get(B).light=q;return B}function T(A,U,q,D,B){if(A.visible===!1)return;if(A.layers.test(U.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&B===3)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld);let H=t.update(A),Z=A.material;if(Array.isArray(Z)){let G=H.groups;for(let K=0,Q=G.length;K<Q;K++){let re=G[K],O=Z[re.materialIndex];if(O&&O.visible){let he=f(A,O,D,B);A.onBeforeShadow(e,A,U,q,H,he,re),e.renderBufferDirect(q,null,H,he,A,re),A.onAfterShadow(e,A,U,q,H,he,re)}}}else if(Z.visible){let G=f(A,Z,D,B);A.onBeforeShadow(e,A,U,q,H,G,null),e.renderBufferDirect(q,null,H,G,A,null),A.onAfterShadow(e,A,U,q,H,G,null)}}let W=A.children;for(let H=0,Z=W.length;H<Z;H++)T(W[H],U,q,D,B)}function I(A){A.target.removeEventListener("dispose",I);for(let U in l){let q=l[U],D=A.target.uuid;if(D in q)q[D].dispose(),delete q[D]}}this.render=function(A,U,q){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(A.length===0)return;let D=e.getRenderTarget(),B=e.getActiveCubeFace(),W=e.getActiveMipmapLevel(),H=e.state;H.setBlending(0),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let Z=x!==3&&this.type===3,G=x===3&&this.type!==3;for(let K=0,Q=A.length;K<Q;K++){let re=A[K],O=re.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let he=O.getFrameExtents();if(r.multiply(he),s.copy(O.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/he.x),r.x=s.x*he.x,O.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/he.y),r.y=s.y*he.y,O.mapSize.y=s.y)),O.map===null||Z===!0||G===!0){let le=this.type!==3?{minFilter:1003,magFilter:1003}:{};O.map!==null&&O.map.dispose(),O.map=new In(r.x,r.y,le),O.map.texture.name=re.name+".shadowMap",O.camera.updateProjectionMatrix()}e.setRenderTarget(O.map),e.clear();let ie=O.getViewportCount();for(let le=0;le<ie;le++){let pe=O.getViewport(le);a.set(s.x*pe.x,s.y*pe.y,s.x*pe.z,s.y*pe.w),H.viewport(a),O.updateMatrices(re,le),i=O.getFrustum(),T(U,q,O.camera,re,this.type)}O.isPointLightShadow!==!0&&this.type===3&&_(O,q),O.needsUpdate=!1}x=this.type,p.needsUpdate=!1,e.setRenderTarget(D,B,W)}}var ch={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function hh(e,t){let n=new function(){let y=!1,P=new je,N=null,j=new je(0,0,0,0);return{setMask:function(V){N===V||y||(e.colorMask(V,V,V,V),N=V)},setLocked:function(V){y=V},setClear:function(V,z,ee,oe,ue){ue===!0&&(V*=oe,z*=oe,ee*=oe),P.set(V,z,ee,oe),j.equals(P)===!1&&(e.clearColor(V,z,ee,oe),j.copy(P))},reset:function(){y=!1,N=null,j.set(-1,0,0,0)}}},i=new function(){let y=!1,P=!1,N=null,j=null,V=null;return{setReversed:function(z){if(P!==z){let ee=t.get("EXT_clip_control");P?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);let oe=V;V=null,this.setClear(oe)}P=z},getReversed:function(){return P},setTest:function(z){z?Me(e.DEPTH_TEST):te(e.DEPTH_TEST)},setMask:function(z){N===z||y||(e.depthMask(z),N=z)},setFunc:function(z){if(P&&(z=ch[z]),j!==z){switch(z){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:default:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL)}j=z}},setLocked:function(z){y=z},setClear:function(z){V!==z&&(P&&(z=1-z),e.clearDepth(z),V=z)},reset:function(){y=!1,N=null,j=null,V=null,P=!1}}},r=new function(){let y=!1,P=null,N=null,j=null,V=null,z=null,ee=null,oe=null,ue=null;return{setTest:function(fe){y||(fe?Me(e.STENCIL_TEST):te(e.STENCIL_TEST))},setMask:function(fe){P===fe||y||(e.stencilMask(fe),P=fe)},setFunc:function(fe,Se,be){N===fe&&j===Se&&V===be||(e.stencilFunc(fe,Se,be),N=fe,j=Se,V=be)},setOp:function(fe,Se,be){z===fe&&ee===Se&&oe===be||(e.stencilOp(fe,Se,be),z=fe,ee=Se,oe=be)},setLocked:function(fe){y=fe},setClear:function(fe){ue!==fe&&(e.clearStencil(fe),ue=fe)},reset:function(){y=!1,P=null,N=null,j=null,V=null,z=null,ee=null,oe=null,ue=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],d=null,u=!1,m=null,g=null,v=null,p=null,x=null,_=null,f=null,T=new Pe(0,0,0),I=0,A=!1,U=null,q=null,D=null,B=null,W=null,H=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,G=0,K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(K)[1]),Z=G>=1):K.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Z=G>=2);let Q=null,re={},O=e.getParameter(e.SCISSOR_BOX),he=e.getParameter(e.VIEWPORT),ie=new je().fromArray(O),le=new je().fromArray(he);function pe(y,P,N,j){let V=new Uint8Array(4),z=e.createTexture();e.bindTexture(y,z),e.texParameteri(y,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(y,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ee=0;ee<N;ee++)y===e.TEXTURE_3D||y===e.TEXTURE_2D_ARRAY?e.texImage3D(P,0,e.RGBA,1,1,j,0,e.RGBA,e.UNSIGNED_BYTE,V):e.texImage2D(P+ee,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,V);return z}let ge={};function Me(y){o[y]!==!0&&(e.enable(y),o[y]=!0)}function te(y){o[y]!==!1&&(e.disable(y),o[y]=!1)}ge[e.TEXTURE_2D]=pe(e.TEXTURE_2D,e.TEXTURE_2D,1),ge[e.TEXTURE_CUBE_MAP]=pe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[e.TEXTURE_2D_ARRAY]=pe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ge[e.TEXTURE_3D]=pe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),i.setClear(1),r.setClear(0),Me(e.DEPTH_TEST),i.setFunc(3),C(!1),E(1),Me(e.CULL_FACE),w(0);let R={[100]:e.FUNC_ADD,[101]:e.FUNC_SUBTRACT,[102]:e.FUNC_REVERSE_SUBTRACT};R[103]=e.MIN,R[104]=e.MAX;let S={[200]:e.ZERO,[201]:e.ONE,[202]:e.SRC_COLOR,[204]:e.SRC_ALPHA,[210]:e.SRC_ALPHA_SATURATE,[208]:e.DST_COLOR,[206]:e.DST_ALPHA,[203]:e.ONE_MINUS_SRC_COLOR,[205]:e.ONE_MINUS_SRC_ALPHA,[209]:e.ONE_MINUS_DST_COLOR,[207]:e.ONE_MINUS_DST_ALPHA,[211]:e.CONSTANT_COLOR,[212]:e.ONE_MINUS_CONSTANT_COLOR,[213]:e.CONSTANT_ALPHA,[214]:e.ONE_MINUS_CONSTANT_ALPHA};function w(y,P,N,j,V,z,ee,oe,ue,fe){if(y!==0){if(u===!1&&(Me(e.BLEND),u=!0),y===5)V=V||P,z=z||N,ee=ee||j,P===g&&V===x||(e.blendEquationSeparate(R[P],R[V]),g=P,x=V),N===v&&j===p&&z===_&&ee===f||(e.blendFuncSeparate(S[N],S[j],S[z],S[ee]),v=N,p=j,_=z,f=ee),oe.equals(T)!==!1&&ue===I||(e.blendColor(oe.r,oe.g,oe.b,ue),T.copy(oe),I=ue),m=y,A=!1;else if(y!==m||fe!==A){if(g===100&&x===100||(e.blendEquation(e.FUNC_ADD),g=100,x=100),fe)switch(y){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",y)}else switch(y){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",y)}v=null,p=null,_=null,f=null,T.set(0,0,0),I=0,m=y,A=fe}}else u===!0&&(te(e.BLEND),u=!1)}function C(y){U!==y&&(y?e.frontFace(e.CW):e.frontFace(e.CCW),U=y)}function E(y){y!==0?(Me(e.CULL_FACE),y!==q&&(y===1?e.cullFace(e.BACK):y===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):te(e.CULL_FACE),q=y}function L(y,P,N){y?(Me(e.POLYGON_OFFSET_FILL),B===P&&W===N||(e.polygonOffset(P,N),B=P,W=N)):te(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:i,stencil:r},enable:Me,disable:te,bindFramebuffer:function(y,P){return c[y]!==P&&(e.bindFramebuffer(y,P),c[y]=P,y===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=P),y===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=P),!0)},drawBuffers:function(y,P){let N=h,j=!1;if(y){N=l.get(P),N===void 0&&(N=[],l.set(P,N));let V=y.textures;if(N.length!==V.length||N[0]!==e.COLOR_ATTACHMENT0){for(let z=0,ee=V.length;z<ee;z++)N[z]=e.COLOR_ATTACHMENT0+z;N.length=V.length,j=!0}}else N[0]!==e.BACK&&(N[0]=e.BACK,j=!0);j&&e.drawBuffers(N)},useProgram:function(y){return d!==y&&(e.useProgram(y),d=y,!0)},setBlending:w,setMaterial:function(y,P){y.side===2?te(e.CULL_FACE):Me(e.CULL_FACE);let N=y.side===1;P&&(N=!N),C(N),y.blending===1&&y.transparent===!1?w(0):w(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),i.setFunc(y.depthFunc),i.setTest(y.depthTest),i.setMask(y.depthWrite),n.setMask(y.colorWrite);let j=y.stencilWrite;r.setTest(j),j&&(r.setMask(y.stencilWriteMask),r.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),r.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),L(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?Me(e.SAMPLE_ALPHA_TO_COVERAGE):te(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:C,setCullFace:E,setLineWidth:function(y){y!==D&&(Z&&e.lineWidth(y),D=y)},setPolygonOffset:L,setScissorTest:function(y){y?Me(e.SCISSOR_TEST):te(e.SCISSOR_TEST)},activeTexture:function(y){y===void 0&&(y=e.TEXTURE0+H-1),Q!==y&&(e.activeTexture(y),Q=y)},bindTexture:function(y,P,N){N===void 0&&(N=Q===null?e.TEXTURE0+H-1:Q);let j=re[N];j===void 0&&(j={type:void 0,texture:void 0},re[N]=j),j.type===y&&j.texture===P||(Q!==N&&(e.activeTexture(N),Q=N),e.bindTexture(y,P||ge[y]),j.type=y,j.texture=P)},unbindTexture:function(){let y=re[Q];y!==void 0&&y.type!==void 0&&(e.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexImage3D:function(){try{e.compressedTexImage3D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texImage2D:function(){try{e.texImage2D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texImage3D:function(){try{e.texImage3D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},updateUBOMapping:function(y,P){let N=a.get(P);N===void 0&&(N=new WeakMap,a.set(P,N));let j=N.get(y);j===void 0&&(j=e.getUniformBlockIndex(P,y.name),N.set(y,j))},uniformBlockBinding:function(y,P){let N=a.get(P).get(y);s.get(P)!==N&&(e.uniformBlockBinding(P,N,y.__bindingPointIndex),s.set(P,N))},texStorage2D:function(){try{e.texStorage2D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texStorage3D:function(){try{e.texStorage3D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texSubImage2D:function(){try{e.texSubImage2D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texSubImage3D:function(){try{e.texSubImage3D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(y){console.error("THREE.WebGLState:",y)}},scissor:function(y){ie.equals(y)===!1&&(e.scissor(y.x,y.y,y.z,y.w),ie.copy(y))},viewport:function(y){le.equals(y)===!1&&(e.viewport(y.x,y.y,y.z,y.w),le.copy(y))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),i.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),o={},Q=null,re={},c={},l=new WeakMap,h=[],d=null,u=!1,m=null,g=null,v=null,p=null,x=null,_=null,f=null,T=new Pe(0,0,0),I=0,A=!1,U=null,q=null,D=null,B=null,W=null,ie.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),n.reset(),i.reset(),r.reset()}}}function uo(e,t,n,i){let r=function(s){switch(s){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${s}.`)}(i);switch(n){case 1021:case 1024:return e*t;case 1025:return e*t*2;case 1028:case 1029:return e*t/r.components*r.byteLength;case 1030:case 1031:return e*t*2/r.components*r.byteLength;case 1022:return e*t*3/r.components*r.byteLength;case 1023:case 1033:return e*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function uh(e,t,n,i,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new ae,h=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function g(R,S){return m?new OffscreenCanvas(R,S):ki("canvas")}function v(R,S,w){let C=1,E=te(R);if((E.width>w||E.height>w)&&(C=w/Math.max(E.width,E.height)),C<1){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let L=Math.floor(C*E.width),y=Math.floor(C*E.height);d===void 0&&(d=g(L,y));let P=S?g(L,y):d;return P.width=L,P.height=y,P.getContext("2d").drawImage(R,0,0,L,y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+L+"x"+y+")."),P}return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),R}return R}function p(R){return R.generateMipmaps}function x(R){e.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function f(R,S,w,C,E=!1){if(R!==null){if(e[R]!==void 0)return e[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let L=S;if(S===e.RED&&(w===e.FLOAT&&(L=e.R32F),w===e.HALF_FLOAT&&(L=e.R16F),w===e.UNSIGNED_BYTE&&(L=e.R8)),S===e.RED_INTEGER&&(w===e.UNSIGNED_BYTE&&(L=e.R8UI),w===e.UNSIGNED_SHORT&&(L=e.R16UI),w===e.UNSIGNED_INT&&(L=e.R32UI),w===e.BYTE&&(L=e.R8I),w===e.SHORT&&(L=e.R16I),w===e.INT&&(L=e.R32I)),S===e.RG&&(w===e.FLOAT&&(L=e.RG32F),w===e.HALF_FLOAT&&(L=e.RG16F),w===e.UNSIGNED_BYTE&&(L=e.RG8)),S===e.RG_INTEGER&&(w===e.UNSIGNED_BYTE&&(L=e.RG8UI),w===e.UNSIGNED_SHORT&&(L=e.RG16UI),w===e.UNSIGNED_INT&&(L=e.RG32UI),w===e.BYTE&&(L=e.RG8I),w===e.SHORT&&(L=e.RG16I),w===e.INT&&(L=e.RG32I)),S===e.RGB_INTEGER&&(w===e.UNSIGNED_BYTE&&(L=e.RGB8UI),w===e.UNSIGNED_SHORT&&(L=e.RGB16UI),w===e.UNSIGNED_INT&&(L=e.RGB32UI),w===e.BYTE&&(L=e.RGB8I),w===e.SHORT&&(L=e.RGB16I),w===e.INT&&(L=e.RGB32I)),S===e.RGBA_INTEGER&&(w===e.UNSIGNED_BYTE&&(L=e.RGBA8UI),w===e.UNSIGNED_SHORT&&(L=e.RGBA16UI),w===e.UNSIGNED_INT&&(L=e.RGBA32UI),w===e.BYTE&&(L=e.RGBA8I),w===e.SHORT&&(L=e.RGBA16I),w===e.INT&&(L=e.RGBA32I)),S===e.RGB&&w===e.UNSIGNED_INT_5_9_9_9_REV&&(L=e.RGB9_E5),S===e.RGBA){let y=E?"linear":We.getTransfer(C);w===e.FLOAT&&(L=e.RGBA32F),w===e.HALF_FLOAT&&(L=e.RGBA16F),w===e.UNSIGNED_BYTE&&(L=y==="srgb"?e.SRGB8_ALPHA8:e.RGBA8),w===e.UNSIGNED_SHORT_4_4_4_4&&(L=e.RGBA4),w===e.UNSIGNED_SHORT_5_5_5_1&&(L=e.RGB5_A1)}return L!==e.R16F&&L!==e.R32F&&L!==e.RG16F&&L!==e.RG32F&&L!==e.RGBA16F&&L!==e.RGBA32F||t.get("EXT_color_buffer_float"),L}function T(R,S){let w;return R?S===null||S===1014||S===1020?w=e.DEPTH24_STENCIL8:S===1015?w=e.DEPTH32F_STENCIL8:S===1012&&(w=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===1014||S===1020?w=e.DEPTH_COMPONENT24:S===1015?w=e.DEPTH_COMPONENT32F:S===1012&&(w=e.DEPTH_COMPONENT16),w}function I(R,S){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==1003&&R.minFilter!==1006?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function A(R){let S=R.target;S.removeEventListener("dispose",A),function(w){let C=i.get(w);if(C.__webglInit===void 0)return;let E=w.source,L=u.get(E);if(L){let y=L[C.__cacheKey];y.usedTimes--,y.usedTimes===0&&q(w),Object.keys(L).length===0&&u.delete(E)}i.remove(w)}(S),S.isVideoTexture&&h.delete(S)}function U(R){let S=R.target;S.removeEventListener("dispose",U),function(w){let C=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(C.__webglFramebuffer[L]))for(let y=0;y<C.__webglFramebuffer[L].length;y++)e.deleteFramebuffer(C.__webglFramebuffer[L][y]);else e.deleteFramebuffer(C.__webglFramebuffer[L]);C.__webglDepthbuffer&&e.deleteRenderbuffer(C.__webglDepthbuffer[L])}else{if(Array.isArray(C.__webglFramebuffer))for(let L=0;L<C.__webglFramebuffer.length;L++)e.deleteFramebuffer(C.__webglFramebuffer[L]);else e.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&e.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&e.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let L=0;L<C.__webglColorRenderbuffer.length;L++)C.__webglColorRenderbuffer[L]&&e.deleteRenderbuffer(C.__webglColorRenderbuffer[L]);C.__webglDepthRenderbuffer&&e.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let E=w.textures;for(let L=0,y=E.length;L<y;L++){let P=i.get(E[L]);P.__webglTexture&&(e.deleteTexture(P.__webglTexture),a.memory.textures--),i.remove(E[L])}i.remove(w)}(S)}function q(R){let S=i.get(R);e.deleteTexture(S.__webglTexture);let w=R.source;delete u.get(w)[S.__cacheKey],a.memory.textures--}let D=0;function B(R,S){let w=i.get(R);if(R.isVideoTexture&&function(C){let E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}(R),R.isRenderTargetTexture===!1&&R.version>0&&w.__version!==R.version){let C=R.image;if(C===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(C.complete!==!1)return void Q(w,R,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}n.bindTexture(e.TEXTURE_2D,w.__webglTexture,e.TEXTURE0+S)}let W={[1e3]:e.REPEAT,[1001]:e.CLAMP_TO_EDGE,[1002]:e.MIRRORED_REPEAT},H={[1003]:e.NEAREST,[1004]:e.NEAREST_MIPMAP_NEAREST,[1005]:e.NEAREST_MIPMAP_LINEAR,[1006]:e.LINEAR,[1007]:e.LINEAR_MIPMAP_NEAREST,[1008]:e.LINEAR_MIPMAP_LINEAR},Z={[512]:e.NEVER,[519]:e.ALWAYS,[513]:e.LESS,[515]:e.LEQUAL,[514]:e.EQUAL,[518]:e.GEQUAL,[516]:e.GREATER,[517]:e.NOTEQUAL};function G(R,S){if(S.type!==1015||t.has("OES_texture_float_linear")!==!1||S.magFilter!==1006&&S.magFilter!==1007&&S.magFilter!==1005&&S.magFilter!==1008&&S.minFilter!==1006&&S.minFilter!==1007&&S.minFilter!==1005&&S.minFilter!==1008||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,W[S.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,W[S.wrapT]),R!==e.TEXTURE_3D&&R!==e.TEXTURE_2D_ARRAY||e.texParameteri(R,e.TEXTURE_WRAP_R,W[S.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,H[S.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,H[S.minFilter]),S.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,Z[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===1003)return;if(S.minFilter!==1005&&S.minFilter!==1008)return;if(S.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let w=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,w.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function K(R,S){let w=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",A));let C=S.source,E=u.get(C);E===void 0&&(E={},u.set(C,E));let L=function(y){let P=[];return P.push(y.wrapS),P.push(y.wrapT),P.push(y.wrapR||0),P.push(y.magFilter),P.push(y.minFilter),P.push(y.anisotropy),P.push(y.internalFormat),P.push(y.format),P.push(y.type),P.push(y.generateMipmaps),P.push(y.premultiplyAlpha),P.push(y.flipY),P.push(y.unpackAlignment),P.push(y.colorSpace),P.join()}(S);if(L!==R.__cacheKey){E[L]===void 0&&(E[L]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,w=!0),E[L].usedTimes++;let y=E[R.__cacheKey];y!==void 0&&(E[R.__cacheKey].usedTimes--,y.usedTimes===0&&q(S)),R.__cacheKey=L,R.__webglTexture=E[L].texture}return w}function Q(R,S,w){let C=e.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(C=e.TEXTURE_2D_ARRAY),S.isData3DTexture&&(C=e.TEXTURE_3D);let E=K(R,S),L=S.source;n.bindTexture(C,R.__webglTexture,e.TEXTURE0+w);let y=i.get(L);if(L.version!==y.__version||E===!0){n.activeTexture(e.TEXTURE0+w);let P=We.getPrimaries(We.workingColorSpace),N=S.colorSpace===""?null:We.getPrimaries(S.colorSpace),j=S.colorSpace===""||P===N?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let V=v(S.image,!1,r.maxTextureSize);V=Me(S,V);let z=s.convert(S.format,S.colorSpace),ee=s.convert(S.type),oe,ue=f(S.internalFormat,z,ee,S.colorSpace,S.isVideoTexture);G(C,S);let fe=S.mipmaps,Se=S.isVideoTexture!==!0,be=y.__version===void 0||E===!0,xe=L.dataReady,Ee=I(S,V);if(S.isDepthTexture)ue=T(S.format===1027,S.type),be&&(Se?n.texStorage2D(e.TEXTURE_2D,1,ue,V.width,V.height):n.texImage2D(e.TEXTURE_2D,0,ue,V.width,V.height,0,z,ee,null));else if(S.isDataTexture)if(fe.length>0){Se&&be&&n.texStorage2D(e.TEXTURE_2D,Ee,ue,fe[0].width,fe[0].height);for(let me=0,ze=fe.length;me<ze;me++)oe=fe[me],Se?xe&&n.texSubImage2D(e.TEXTURE_2D,me,0,0,oe.width,oe.height,z,ee,oe.data):n.texImage2D(e.TEXTURE_2D,me,ue,oe.width,oe.height,0,z,ee,oe.data);S.generateMipmaps=!1}else Se?(be&&n.texStorage2D(e.TEXTURE_2D,Ee,ue,V.width,V.height),xe&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,V.width,V.height,z,ee,V.data)):n.texImage2D(e.TEXTURE_2D,0,ue,V.width,V.height,0,z,ee,V.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Se&&be&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ee,ue,fe[0].width,fe[0].height,V.depth);for(let me=0,ze=fe.length;me<ze;me++)if(oe=fe[me],S.format!==1023)if(z!==null)if(Se){if(xe)if(S.layerUpdates.size>0){let Ce=uo(oe.width,oe.height,S.format,S.type);for(let ke of S.layerUpdates){let ve=oe.data.subarray(ke*Ce/oe.data.BYTES_PER_ELEMENT,(ke+1)*Ce/oe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,ke,oe.width,oe.height,1,z,ve)}S.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,0,oe.width,oe.height,V.depth,z,oe.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,me,ue,oe.width,oe.height,V.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?xe&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,0,oe.width,oe.height,V.depth,z,ee,oe.data):n.texImage3D(e.TEXTURE_2D_ARRAY,me,ue,oe.width,oe.height,V.depth,0,z,ee,oe.data)}else{Se&&be&&n.texStorage2D(e.TEXTURE_2D,Ee,ue,fe[0].width,fe[0].height);for(let me=0,ze=fe.length;me<ze;me++)oe=fe[me],S.format!==1023?z!==null?Se?xe&&n.compressedTexSubImage2D(e.TEXTURE_2D,me,0,0,oe.width,oe.height,z,oe.data):n.compressedTexImage2D(e.TEXTURE_2D,me,ue,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?xe&&n.texSubImage2D(e.TEXTURE_2D,me,0,0,oe.width,oe.height,z,ee,oe.data):n.texImage2D(e.TEXTURE_2D,me,ue,oe.width,oe.height,0,z,ee,oe.data)}else if(S.isDataArrayTexture)if(Se){if(be&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ee,ue,V.width,V.height,V.depth),xe)if(S.layerUpdates.size>0){let me=uo(V.width,V.height,S.format,S.type);for(let ze of S.layerUpdates){let Ce=V.data.subarray(ze*me/V.data.BYTES_PER_ELEMENT,(ze+1)*me/V.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ze,V.width,V.height,1,z,ee,Ce)}S.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,z,ee,V.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,ue,V.width,V.height,V.depth,0,z,ee,V.data);else if(S.isData3DTexture)Se?(be&&n.texStorage3D(e.TEXTURE_3D,Ee,ue,V.width,V.height,V.depth),xe&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,z,ee,V.data)):n.texImage3D(e.TEXTURE_3D,0,ue,V.width,V.height,V.depth,0,z,ee,V.data);else if(S.isFramebufferTexture){if(be)if(Se)n.texStorage2D(e.TEXTURE_2D,Ee,ue,V.width,V.height);else{let me=V.width,ze=V.height;for(let Ce=0;Ce<Ee;Ce++)n.texImage2D(e.TEXTURE_2D,Ce,ue,me,ze,0,z,ee,null),me>>=1,ze>>=1}}else if(fe.length>0){if(Se&&be){let me=te(fe[0]);n.texStorage2D(e.TEXTURE_2D,Ee,ue,me.width,me.height)}for(let me=0,ze=fe.length;me<ze;me++)oe=fe[me],Se?xe&&n.texSubImage2D(e.TEXTURE_2D,me,0,0,z,ee,oe):n.texImage2D(e.TEXTURE_2D,me,ue,z,ee,oe);S.generateMipmaps=!1}else if(Se){if(be){let me=te(V);n.texStorage2D(e.TEXTURE_2D,Ee,ue,me.width,me.height)}xe&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,z,ee,V)}else n.texImage2D(e.TEXTURE_2D,0,ue,z,ee,V);p(S)&&x(C),y.__version=L.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function re(R,S,w,C,E,L){let y=s.convert(w.format,w.colorSpace),P=s.convert(w.type),N=f(w.internalFormat,y,P,w.colorSpace),j=i.get(S),V=i.get(w);if(V.__renderTarget=S,!j.__hasExternalTextures){let z=Math.max(1,S.width>>L),ee=Math.max(1,S.height>>L);E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY?n.texImage3D(E,L,N,z,ee,S.depth,0,y,P,null):n.texImage2D(E,L,N,z,ee,0,y,P,null)}n.bindFramebuffer(e.FRAMEBUFFER,R),ge(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,C,E,V.__webglTexture,0,pe(S)):(E===e.TEXTURE_2D||E>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&E<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,C,E,V.__webglTexture,L),n.bindFramebuffer(e.FRAMEBUFFER,null)}function O(R,S,w){if(e.bindRenderbuffer(e.RENDERBUFFER,R),S.depthBuffer){let C=S.depthTexture,E=C&&C.isDepthTexture?C.type:null,L=T(S.stencilBuffer,E),y=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,P=pe(S);ge(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,P,L,S.width,S.height):w?e.renderbufferStorageMultisample(e.RENDERBUFFER,P,L,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,L,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,y,e.RENDERBUFFER,R)}else{let C=S.textures;for(let E=0;E<C.length;E++){let L=C[E],y=s.convert(L.format,L.colorSpace),P=s.convert(L.type),N=f(L.internalFormat,y,P,L.colorSpace),j=pe(S);w&&ge(S)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,j,N,S.width,S.height):ge(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,j,N,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,N,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(R){let S=i.get(R),w=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let C=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),C){let E=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,C.removeEventListener("dispose",E)};C.addEventListener("dispose",E),S.__depthDisposeCallback=E}S.__boundDepthTexture=C}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(w)throw Error("target.depthTexture not supported in Cube render targets");(function(C,E){if(E&&E.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,C),!E.depthTexture||!E.depthTexture.isDepthTexture)throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let L=i.get(E.depthTexture);L.__renderTarget=E,L.__webglTexture&&E.depthTexture.image.width===E.width&&E.depthTexture.image.height===E.height||(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);let y=L.__webglTexture,P=pe(E);if(E.depthTexture.format===1026)ge(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,y,0,P):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,y,0);else{if(E.depthTexture.format!==1027)throw Error("Unknown depthTexture format");ge(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,y,0,P):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,y,0)}})(S.__webglFramebuffer,R)}else if(w){S.__webglDepthbuffer=[];for(let C=0;C<6;C++)if(n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[C]),S.__webglDepthbuffer[C]===void 0)S.__webglDepthbuffer[C]=e.createRenderbuffer(),O(S.__webglDepthbuffer[C],R,!1);else{let E=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,L=S.__webglDepthbuffer[C];e.bindRenderbuffer(e.RENDERBUFFER,L),e.framebufferRenderbuffer(e.FRAMEBUFFER,E,e.RENDERBUFFER,L)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),O(S.__webglDepthbuffer,R,!1);else{let C=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,E=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,E),e.framebufferRenderbuffer(e.FRAMEBUFFER,C,e.RENDERBUFFER,E)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ie=[],le=[];function pe(R){return Math.min(r.maxSamples,R.samples)}function ge(R){let S=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Me(R,S){let{colorSpace:w,format:C,type:E}=R;return R.isCompressedTexture===!0||R.isVideoTexture===!0||w!=="srgb-linear"&&w!==""&&(We.getTransfer(w)==="srgb"?C===1023&&E===1009||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",w)),S}function te(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=function(){let R=D;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),D+=1,R},this.resetTextureUnits=function(){D=0},this.setTexture2D=B,this.setTexture2DArray=function(R,S){let w=i.get(R);R.version>0&&w.__version!==R.version?Q(w,R,S):n.bindTexture(e.TEXTURE_2D_ARRAY,w.__webglTexture,e.TEXTURE0+S)},this.setTexture3D=function(R,S){let w=i.get(R);R.version>0&&w.__version!==R.version?Q(w,R,S):n.bindTexture(e.TEXTURE_3D,w.__webglTexture,e.TEXTURE0+S)},this.setTextureCube=function(R,S){let w=i.get(R);R.version>0&&w.__version!==R.version?function(C,E,L){if(E.image.length!==6)return;let y=K(C,E),P=E.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+L);let N=i.get(P);if(P.version!==N.__version||y===!0){n.activeTexture(e.TEXTURE0+L);let j=We.getPrimaries(We.workingColorSpace),V=E.colorSpace===""?null:We.getPrimaries(E.colorSpace),z=E.colorSpace===""||j===V?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let ee=E.isCompressedTexture||E.image[0].isCompressedTexture,oe=E.image[0]&&E.image[0].isDataTexture,ue=[];for(let ve=0;ve<6;ve++)ue[ve]=ee||oe?oe?E.image[ve].image:E.image[ve]:v(E.image[ve],!0,r.maxCubemapSize),ue[ve]=Me(E,ue[ve]);let fe=ue[0],Se=s.convert(E.format,E.colorSpace),be=s.convert(E.type),xe=f(E.internalFormat,Se,be,E.colorSpace),Ee=E.isVideoTexture!==!0,me=N.__version===void 0||y===!0,ze=P.dataReady,Ce,ke=I(E,fe);if(G(e.TEXTURE_CUBE_MAP,E),ee){Ee&&me&&n.texStorage2D(e.TEXTURE_CUBE_MAP,ke,xe,fe.width,fe.height);for(let ve=0;ve<6;ve++){Ce=ue[ve].mipmaps;for(let Ue=0;Ue<Ce.length;Ue++){let Xe=Ce[Ue];E.format!==1023?Se!==null?Ee?ze&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,0,0,Xe.width,Xe.height,Se,Xe.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,xe,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ze&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,0,0,Xe.width,Xe.height,Se,be,Xe.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,xe,Xe.width,Xe.height,0,Se,be,Xe.data)}}}else{if(Ce=E.mipmaps,Ee&&me){Ce.length>0&&ke++;let ve=te(ue[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,ke,xe,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(oe){Ee?ze&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ue[ve].width,ue[ve].height,Se,be,ue[ve].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,xe,ue[ve].width,ue[ve].height,0,Se,be,ue[ve].data);for(let Ue=0;Ue<Ce.length;Ue++){let Xe=Ce[Ue].image[ve].image;Ee?ze&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,0,0,Xe.width,Xe.height,Se,be,Xe.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,xe,Xe.width,Xe.height,0,Se,be,Xe.data)}}else{Ee?ze&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Se,be,ue[ve]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,xe,Se,be,ue[ve]);for(let Ue=0;Ue<Ce.length;Ue++){let Xe=Ce[Ue];Ee?ze&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,0,0,Se,be,Xe.image[ve]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,xe,Se,be,Xe.image[ve])}}}p(E)&&x(e.TEXTURE_CUBE_MAP),N.__version=P.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}(w,R,S):n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+S)},this.rebindTextures=function(R,S,w){let C=i.get(R);S!==void 0&&re(C.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),w!==void 0&&he(R)},this.setupRenderTarget=function(R){let S=R.texture,w=i.get(R),C=i.get(S);R.addEventListener("dispose",U);let E=R.textures,L=R.isWebGLCubeRenderTarget===!0,y=E.length>1;if(y||(C.__webglTexture===void 0&&(C.__webglTexture=e.createTexture()),C.__version=S.version,a.memory.textures++),L){w.__webglFramebuffer=[];for(let P=0;P<6;P++)if(S.mipmaps&&S.mipmaps.length>0){w.__webglFramebuffer[P]=[];for(let N=0;N<S.mipmaps.length;N++)w.__webglFramebuffer[P][N]=e.createFramebuffer()}else w.__webglFramebuffer[P]=e.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){w.__webglFramebuffer=[];for(let P=0;P<S.mipmaps.length;P++)w.__webglFramebuffer[P]=e.createFramebuffer()}else w.__webglFramebuffer=e.createFramebuffer();if(y)for(let P=0,N=E.length;P<N;P++){let j=i.get(E[P]);j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture(),a.memory.textures++)}if(R.samples>0&&ge(R)===!1){w.__webglMultisampledFramebuffer=e.createFramebuffer(),w.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,w.__webglMultisampledFramebuffer);for(let P=0;P<E.length;P++){let N=E[P];w.__webglColorRenderbuffer[P]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,w.__webglColorRenderbuffer[P]);let j=s.convert(N.format,N.colorSpace),V=s.convert(N.type),z=f(N.internalFormat,j,V,N.colorSpace,R.isXRRenderTarget===!0),ee=pe(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,ee,z,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+P,e.RENDERBUFFER,w.__webglColorRenderbuffer[P])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(w.__webglDepthRenderbuffer=e.createRenderbuffer(),O(w.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(L){n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture),G(e.TEXTURE_CUBE_MAP,S);for(let P=0;P<6;P++)if(S.mipmaps&&S.mipmaps.length>0)for(let N=0;N<S.mipmaps.length;N++)re(w.__webglFramebuffer[P][N],R,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+P,N);else re(w.__webglFramebuffer[P],R,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);p(S)&&x(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(y){for(let P=0,N=E.length;P<N;P++){let j=E[P],V=i.get(j);n.bindTexture(e.TEXTURE_2D,V.__webglTexture),G(e.TEXTURE_2D,j),re(w.__webglFramebuffer,R,j,e.COLOR_ATTACHMENT0+P,e.TEXTURE_2D,0),p(j)&&x(e.TEXTURE_2D)}n.unbindTexture()}else{let P=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(P,C.__webglTexture),G(P,S),S.mipmaps&&S.mipmaps.length>0)for(let N=0;N<S.mipmaps.length;N++)re(w.__webglFramebuffer[N],R,S,e.COLOR_ATTACHMENT0,P,N);else re(w.__webglFramebuffer,R,S,e.COLOR_ATTACHMENT0,P,0);p(S)&&x(P),n.unbindTexture()}R.depthBuffer&&he(R)},this.updateRenderTargetMipmap=function(R){let S=R.textures;for(let w=0,C=S.length;w<C;w++){let E=S[w];if(p(E)){let L=_(R),y=i.get(E).__webglTexture;n.bindTexture(L,y),x(L),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(R.samples>0){if(ge(R)===!1){let{textures:S,width:w,height:C}=R,E=e.COLOR_BUFFER_BIT,L=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,y=i.get(R),P=S.length>1;if(P)for(let N=0;N<S.length;N++)n.bindFramebuffer(e.FRAMEBUFFER,y.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+N,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+N,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,y.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,y.__webglFramebuffer);for(let N=0;N<S.length;N++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(E|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(E|=e.STENCIL_BUFFER_BIT)),P){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,y.__webglColorRenderbuffer[N]);let j=i.get(S[N]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,j,0)}e.blitFramebuffer(0,0,w,C,0,0,w,C,E,e.NEAREST),c===!0&&(ie.length=0,le.length=0,ie.push(e.COLOR_ATTACHMENT0+N),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ie.push(L),le.push(L),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,le)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ie))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),P)for(let N=0;N<S.length;N++){n.bindFramebuffer(e.FRAMEBUFFER,y.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+N,e.RENDERBUFFER,y.__webglColorRenderbuffer[N]);let j=i.get(S[N]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+N,e.TEXTURE_2D,j,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,y.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let S=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ge}function dh(e,t){return{convert:function(n,i=""){let r,s=We.getTransfer(i);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(s==="srgb"){if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=t.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===35840||n===35841||n===35842||n===35843){if(r=t.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===36196||n===37492||n===37496){if(r=t.get("WEBGL_compressed_texture_etc"),r===null)return null;if(n===36196||n===37492)return s==="srgb"?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return s==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(r=t.get("WEBGL_compressed_texture_astc"),r===null)return null;if(n===37808)return s==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return s==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return s==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return s==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return s==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return s==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return s==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return s==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return s==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return s==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return s==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return s==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return s==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return s==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===36492||n===36494||n===36495){if(r=t.get("EXT_texture_compression_bptc"),r===null)return null;if(n===36492)return s==="srgb"?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===36284||n===36285||n===36286){if(r=t.get("EXT_texture_compression_rgtc"),r===null)return null;if(n===36492)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===1020?e.UNSIGNED_INT_24_8:e[n]!==void 0?e[n]:null}}}class qo extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Vt extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}var ph={type:"move"};class Lr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,s=null,a=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let g of e.hand.values()){let v=t.getJointPose(g,n),p=this._getHandJoint(c,g);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=l.position.distanceTo(h.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ph)))}return a!==null&&(a.visible=i!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Yo{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new At;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zo extends Yn{constructor(e,t){super();let n=this,i=null,r=1,s=null,a="local-floor",o=1,c=null,l=null,h=null,d=null,u=null,m=null,g=new Yo,v=t.getContextAttributes(),p=null,x=null,_=[],f=[],T=new ae,I=null,A=new _t;A.viewport=new je;let U=new _t;U.viewport=new je;let q=[A,U],D=new qo,B=null,W=null;function H(ie){let le=f.indexOf(ie.inputSource);if(le===-1)return;let pe=_[le];pe!==void 0&&(pe.update(ie.inputSource,ie.frame,c||s),pe.dispatchEvent({type:ie.type,data:ie.inputSource}))}function Z(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",G);for(let ie=0;ie<_.length;ie++){let le=f[ie];le!==null&&(f[ie]=null,_[ie].disconnect(le))}B=null,W=null,g.reset(),e.setRenderTarget(p),u=null,d=null,h=null,i=null,x=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}function G(ie){for(let le=0;le<ie.removed.length;le++){let pe=ie.removed[le],ge=f.indexOf(pe);ge>=0&&(f[ge]=null,_[ge].disconnect(pe))}for(let le=0;le<ie.added.length;le++){let pe=ie.added[le],ge=f.indexOf(pe);if(ge===-1){for(let te=0;te<_.length;te++){if(te>=f.length){f.push(pe),ge=te;break}if(f[te]===null){f[te]=pe,ge=te;break}}if(ge===-1)break}let Me=_[ge];Me&&Me.connect(pe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let le=_[ie];return le===void 0&&(le=new Lr,_[ie]=le),le.getTargetRaySpace()},this.getControllerGrip=function(ie){let le=_[ie];return le===void 0&&(le=new Lr,_[ie]=le),le.getGripSpace()},this.getHand=function(ie){let le=_[ie];return le===void 0&&(le=new Lr,_[ie]=le),le.getHandSpace()},this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(ie){if(i=ie,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0){let le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new In(u.framebufferWidth,u.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let le=null,pe=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=v.stencil?1027:1026,pe=v.stencil?1020:1014);let Me={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(Me),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new In(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new Zs(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),c=null,s=await i.requestReferenceSpace(a),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};let K=new b,Q=new b;function re(ie,le){le===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(le.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(i===null)return;let{near:le,far:pe}=ie;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),D.near=U.near=A.near=le,D.far=U.far=A.far=pe,B===D.near&&W===D.far||(i.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,W=D.far),A.layers.mask=2|ie.layers.mask,U.layers.mask=4|ie.layers.mask,D.layers.mask=A.layers.mask|U.layers.mask;let ge=ie.parent,Me=D.cameras;re(D,ge);for(let te=0;te<Me.length;te++)re(Me[te],ge);Me.length===2?function(te,R,S){K.setFromMatrixPosition(R.matrixWorld),Q.setFromMatrixPosition(S.matrixWorld);let w=K.distanceTo(Q),C=R.projectionMatrix.elements,E=S.projectionMatrix.elements,L=C[14]/(C[10]-1),y=C[14]/(C[10]+1),P=(C[9]+1)/C[5],N=(C[9]-1)/C[5],j=(C[8]-1)/C[0],V=(E[8]+1)/E[0],z=L*j,ee=L*V,oe=w/(-j+V),ue=oe*-j;if(R.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(ue),te.translateZ(oe),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),C[10]===-1)te.projectionMatrix.copy(R.projectionMatrix),te.projectionMatrixInverse.copy(R.projectionMatrixInverse);else{let fe=L+oe,Se=y+oe,be=z-ue,xe=ee+(w-ue),Ee=P*y/Se*fe,me=N*y/Se*fe;te.projectionMatrix.makePerspective(be,xe,Ee,me,fe,Se),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}(D,A,U):D.projectionMatrix.copy(A.projectionMatrix),function(te,R,S){S===null?te.matrix.copy(R.matrixWorld):(te.matrix.copy(S.matrixWorld),te.matrix.invert(),te.matrix.multiply(R.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(R.projectionMatrix),te.projectionMatrixInverse.copy(R.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=2*Os*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}(ie,D,ge)},this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||u!==null)return o},this.setFoveation=function(ie){o=ie,d!==null&&(d.fixedFoveation=ie),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ie)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)};let O=null,he=new No;he.setAnimationLoop(function(ie,le){if(l=le.getViewerPose(c||s),m=le,l!==null){let pe=l.views;u!==null&&(e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x));let ge=!1;pe.length!==D.cameras.length&&(D.cameras.length=0,ge=!0);for(let te=0;te<pe.length;te++){let R=pe[te],S=null;if(u!==null)S=u.getViewport(R);else{let C=h.getViewSubImage(d,R);S=C.viewport,te===0&&(e.setRenderTargetTextures(x,C.colorTexture,d.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(x))}let w=q[te];w===void 0&&(w=new _t,w.layers.enable(te),w.viewport=new je,q[te]=w),w.matrix.fromArray(R.transform.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale),w.projectionMatrix.fromArray(R.projectionMatrix),w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),w.viewport.set(S.x,S.y,S.width,S.height),te===0&&(D.matrix.copy(w.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ge===!0&&D.cameras.push(w)}let Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")){let te=h.getDepthInformation(pe[0]);te&&te.isValid&&te.texture&&g.init(e,te,i.renderState)}}for(let pe=0;pe<_.length;pe++){let ge=f[pe],Me=_[pe];ge!==null&&Me!==void 0&&Me.update(ge,le,c||s)}O&&O(ie,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),m=null}),this.setAnimationLoop=function(ie){O=ie},this.dispose=function(){}}}var Wn=new Kt,mh=new Ne;function fh(e,t){function n(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function i(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,n(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,n(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,n(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===1&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,n(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===1&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,n(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,n(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,n(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=t.get(s),{envMap:o,envMapRotation:c}=a;o&&(r.envMap.value=o,Wn.copy(c),Wn.x*=-1,Wn.y*=-1,Wn.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Wn.y*=-1,Wn.z*=-1),r.envMapRotation.value.setFromMatrix4(mh.makeRotationFromEuler(Wn)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,n(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,n(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,Lo(e)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(r,s):s.isMeshToonMaterial?(i(r,s),function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)}(r,s)):s.isMeshPhongMaterial?(i(r,s),function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)}(r,s)):s.isMeshStandardMaterial?(i(r,s),function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)}(r,s),s.isMeshPhysicalMaterial&&function(l,h,d){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=d.texture,l.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,l.specularIntensityMapTransform))}(r,s,c)):s.isMeshMatcapMaterial?(i(r,s),function(l,h){h.matcap&&(l.matcap.value=h.matcap)}(r,s)):s.isMeshDepthMaterial?i(r,s):s.isMeshDistanceMaterial?(i(r,s),function(l,h){let d=t.get(h).light;l.referencePosition.value.setFromMatrixPosition(d.matrixWorld),l.nearDistance.value=d.shadow.camera.near,l.farDistance.value=d.shadow.camera.far}(r,s)):s.isMeshNormalMaterial?i(r,s):s.isLineBasicMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,n(h.map,l.mapTransform))}(r,s),s.isLineDashedMaterial&&function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale}(r,s)):s.isPointsMaterial?function(l,h,d,u){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*d,l.scale.value=.5*u,h.map&&(l.map.value=h.map,n(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,n(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)}(r,s,a,o):s.isSpriteMaterial?function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,n(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,n(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)}(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function gh(e,t,n,i){let r={},s={},a=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(d,u,m,g){let v=d.value,p=u+"_"+m;if(g[p]===void 0)return g[p]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let x=g[p];if(typeof v=="number"||typeof v=="boolean"){if(x!==v)return g[p]=v,!0}else if(x.equals(v)===!1)return x.copy(v),!0}return!1}function l(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let m=a.indexOf(u.__bindingPointIndex);a.splice(m,1),e.deleteBuffer(r[u.id]),delete r[u.id],delete s[u.id]}return{bind:function(d,u){let m=u.program;i.uniformBlockBinding(d,m)},update:function(d,u){let m=r[d.id];m===void 0&&(function(p){let x=p.uniforms,_=0,f=16;for(let I=0,A=x.length;I<A;I++){let U=Array.isArray(x[I])?x[I]:[x[I]];for(let q=0,D=U.length;q<D;q++){let B=U[q],W=Array.isArray(B.value)?B.value:[B.value];for(let H=0,Z=W.length;H<Z;H++){let G=l(W[H]),K=_%f,Q=K%G.boundary,re=K+Q;_+=Q,re!==0&&f-re<G.storage&&(_+=f-re),B.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=G.storage}}}let T=_%f;T>0&&(_+=f-T),p.__size=_,p.__cache={}}(d),m=function(p){let x=function(){for(let I=0;I<o;I++)if(a.indexOf(I)===-1)return a.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();p.__bindingPointIndex=x;let _=e.createBuffer(),{__size:f,usage:T}=p;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,f,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,_),_}(d),r[d.id]=m,d.addEventListener("dispose",h));let g=u.program;i.updateUBOMapping(d,g);let v=t.render.frame;s[d.id]!==v&&(function(p){let x=r[p.id],{uniforms:_,__cache:f}=p;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let T=0,I=_.length;T<I;T++){let A=Array.isArray(_[T])?_[T]:[_[T]];for(let U=0,q=A.length;U<q;U++){let D=A[U];if(c(D,T,U,f)===!0){let B=D.__offset,W=Array.isArray(D.value)?D.value:[D.value],H=0;for(let Z=0;Z<W.length;Z++){let G=W[Z],K=l(G);typeof G=="number"||typeof G=="boolean"?(D.__data[0]=G,e.bufferSubData(e.UNIFORM_BUFFER,B+H,D.__data)):G.isMatrix3?(D.__data[0]=G.elements[0],D.__data[1]=G.elements[1],D.__data[2]=G.elements[2],D.__data[3]=0,D.__data[4]=G.elements[3],D.__data[5]=G.elements[4],D.__data[6]=G.elements[5],D.__data[7]=0,D.__data[8]=G.elements[6],D.__data[9]=G.elements[7],D.__data[10]=G.elements[8],D.__data[11]=0):(G.toArray(D.__data,H),H+=K.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,B,D.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}(d),s[d.id]=v)},dispose:function(){for(let d in r)e.deleteBuffer(r[d]);a=[],r={},s={}}}}class ji{constructor(e={}){let{canvas:t=El(),context:n=null,depth:i=!0,stencil:r=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e,u;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=s;let m=new Uint32Array(4),g=new Int32Array(4),v=null,p=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let f=this,T=!1,I=0,A=0,U=null,q=-1,D=null,B=new je,W=new je,H=null,Z=new Pe(0),G=0,{width:K,height:Q}=t,re=1,O=null,he=null,ie=new je(0,0,K,Q),le=new je(0,0,K,Q),pe=!1,ge=new Xi,Me=!1,te=!1,R=new Ne,S=new Ne,w=new b,C=new je,E={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function y(){return U===null?re:1}let P,N,j,V,z,ee,oe,ue,fe,Se,be,xe,Ee,me,ze,Ce,ke,ve,Ue,Xe,Lt,Tt,Rt,sn,F=n;function an(M,k){return t.getContext(M,k)}try{let M={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",Mt,!1),F===null){if(F=an("webgl2",M),F===null)throw an("webgl2")?Error("Error creating WebGL context with your selected attributes."):Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}function Ut(){P=new Ql(F),P.init(),Tt=new dh(F,P),N=new ql(F,P,e,Tt),j=new hh(F,P),N.reverseDepthBuffer&&d&&j.buffers.depth.setReversed(!0),V=new ec(F),z=new eh,ee=new uh(F,P,j,z,N,Tt,V),oe=new Zl(f),ue=new $l(f),fe=new Hl(F),Rt=new Xl(F,fe),Se=new Jl(F,fe,V,Rt),be=new nc(F,Se,fe,V),Ue=new tc(F,N,ee),Ce=new Yl(z),xe=new Kc(f,oe,ue,P,N,Rt,Ce),Ee=new fh(f,z),me=new nh,ze=new oh(P),ve=new Wl(f,oe,ue,j,be,u,o),ke=new lh(f,be,N),sn=new gh(F,V,N,j),Xe=new jl(F,P,V),Lt=new Kl(F,P,V),V.programs=xe.programs,f.capabilities=N,f.extensions=P,f.properties=z,f.renderLists=me,f.shadowMap=ke,f.state=j,f.info=V}Ut();let rt=new Zo(f,F);function ye(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let M=V.autoReset,k=ke.enabled,Y=ke.autoUpdate,J=ke.needsUpdate,X=ke.type;Ut(),V.autoReset=M,ke.enabled=k,ke.autoUpdate=Y,ke.needsUpdate=J,ke.type=X}function Mt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function st(M){let k=M.target;k.removeEventListener("dispose",st),function(Y){(function(J){let X=z.get(J).programs;X!==void 0&&(X.forEach(function(se){xe.releaseProgram(se)}),J.isShaderMaterial&&xe.releaseShaderCache(J))})(Y),z.remove(Y)}(k)}function dt(M,k,Y){M.transparent===!0&&M.side===2&&M.forceSinglePass===!1?(M.side=1,M.needsUpdate=!0,ln(M,k,Y),M.side=0,M.needsUpdate=!0,ln(M,k,Y),M.side=2):ln(M,k,Y)}this.xr=rt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=P.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=P.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(M){M!==void 0&&(re=M,this.setSize(K,Q,!1))},this.getSize=function(M){return M.set(K,Q)},this.setSize=function(M,k,Y=!0){rt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(K=M,Q=k,t.width=Math.floor(M*re),t.height=Math.floor(k*re),Y===!0&&(t.style.width=M+"px",t.style.height=k+"px"),this.setViewport(0,0,M,k))},this.getDrawingBufferSize=function(M){return M.set(K*re,Q*re).floor()},this.setDrawingBufferSize=function(M,k,Y){K=M,Q=k,re=Y,t.width=Math.floor(M*Y),t.height=Math.floor(k*Y),this.setViewport(0,0,M,k)},this.getCurrentViewport=function(M){return M.copy(B)},this.getViewport=function(M){return M.copy(ie)},this.setViewport=function(M,k,Y,J){M.isVector4?ie.set(M.x,M.y,M.z,M.w):ie.set(M,k,Y,J),j.viewport(B.copy(ie).multiplyScalar(re).round())},this.getScissor=function(M){return M.copy(le)},this.setScissor=function(M,k,Y,J){M.isVector4?le.set(M.x,M.y,M.z,M.w):le.set(M,k,Y,J),j.scissor(W.copy(le).multiplyScalar(re).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(M){j.setScissorTest(pe=M)},this.setOpaqueSort=function(M){O=M},this.setTransparentSort=function(M){he=M},this.getClearColor=function(M){return M.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor.apply(ve,arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha.apply(ve,arguments)},this.clear=function(M=!0,k=!0,Y=!0){let J=0;if(M){let X=!1;if(U!==null){let se=U.texture.format;X=se===1033||se===1031||se===1029}if(X){let se=U.texture.type,ne=se===1009||se===1014||se===1012||se===1020||se===1017||se===1018,_e=ve.getClearColor(),Te=ve.getClearAlpha(),{r:Ae,g:Ie,b:we}=_e;ne?(m[0]=Ae,m[1]=Ie,m[2]=we,m[3]=Te,F.clearBufferuiv(F.COLOR,0,m)):(g[0]=Ae,g[1]=Ie,g[2]=we,g[3]=Te,F.clearBufferiv(F.COLOR,0,g))}else J|=F.COLOR_BUFFER_BIT}k&&(J|=F.DEPTH_BUFFER_BIT),Y&&(J|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",Mt,!1),me.dispose(),ze.dispose(),z.dispose(),oe.dispose(),ue.dispose(),be.dispose(),Rt.dispose(),sn.dispose(),xe.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",at),rt.removeEventListener("sessionend",pt),Ct.stop()},this.renderBufferDirect=function(M,k,Y,J,X,se){k===null&&(k=E);let ne=X.isMesh&&X.matrixWorld.determinant()<0,_e=function(He,wt,vt,Be,Le){wt.isScene!==!0&&(wt=E),ee.resetTextureUnits();let Ht=wt.fog,Zr=Be.isMeshStandardMaterial?wt.environment:null,wi=U===null?f.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:"srgb-linear",ni=(Be.isMeshStandardMaterial?ue:oe).get(Be.envMap||Zr),$r=Be.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,Qr=!!vt.attributes.tangent&&(!!Be.normalMap||Be.anisotropy>0),Jr=!!vt.morphAttributes.position,Mn=!!vt.morphAttributes.normal,yl=!!vt.morphAttributes.color,_a=0;Be.toneMapped&&(U!==null&&U.isXRRenderTarget!==!0||(_a=f.toneMapping));let xa=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,Ml=xa!==void 0?xa.length:0,Ve=z.get(Be),Sl=p.state.lights;if(Me===!0&&(te===!0||He!==D)){let Bt=He===D&&Be.id===q;Ce.setState(Be,He,Bt)}let Gt=!1;Be.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==Sl.state.version||Ve.outputColorSpace!==wi||Le.isBatchedMesh&&Ve.batching===!1?Gt=!0:Le.isBatchedMesh||Ve.batching!==!0?Le.isBatchedMesh&&Ve.batchingColor===!0&&Le.colorTexture===null||Le.isBatchedMesh&&Ve.batchingColor===!1&&Le.colorTexture!==null||Le.isInstancedMesh&&Ve.instancing===!1?Gt=!0:Le.isInstancedMesh||Ve.instancing!==!0?Le.isSkinnedMesh&&Ve.skinning===!1?Gt=!0:Le.isSkinnedMesh||Ve.skinning!==!0?Le.isInstancedMesh&&Ve.instancingColor===!0&&Le.instanceColor===null||Le.isInstancedMesh&&Ve.instancingColor===!1&&Le.instanceColor!==null||Le.isInstancedMesh&&Ve.instancingMorph===!0&&Le.morphTexture===null||Le.isInstancedMesh&&Ve.instancingMorph===!1&&Le.morphTexture!==null||Ve.envMap!==ni||Be.fog===!0&&Ve.fog!==Ht?Gt=!0:Ve.numClippingPlanes===void 0||Ve.numClippingPlanes===Ce.numPlanes&&Ve.numIntersection===Ce.numIntersection?(Ve.vertexAlphas!==$r||Ve.vertexTangents!==Qr||Ve.morphTargets!==Jr||Ve.morphNormals!==Mn||Ve.morphColors!==yl||Ve.toneMapping!==_a||Ve.morphTargetsCount!==Ml)&&(Gt=!0):Gt=!0:Gt=!0:Gt=!0:Gt=!0:(Gt=!0,Ve.__version=Be.version);let Fn=Ve.currentProgram;Gt===!0&&(Fn=ln(Be,wt,Le));let ya=!1,Ei=!1,Kr=!1,it=Fn.getUniforms(),Sn=Ve.uniforms;if(j.useProgram(Fn.program)&&(ya=!0,Ei=!0,Kr=!0),Be.id!==q&&(q=Be.id,Ei=!0),ya||D!==He){j.buffers.depth.getReversed()?(R.copy(He.projectionMatrix),function(Bn){let Je=Bn.elements;Je[2]=.5*Je[2]+.5*Je[3],Je[6]=.5*Je[6]+.5*Je[7],Je[10]=.5*Je[10]+.5*Je[11],Je[14]=.5*Je[14]+.5*Je[15]}(R),function(Bn){let Je=Bn.elements;Je[11]===-1?(Je[10]=-Je[10]-1,Je[14]=-Je[14]):(Je[10]=-Je[10],Je[14]=1-Je[14])}(R),it.setValue(F,"projectionMatrix",R)):it.setValue(F,"projectionMatrix",He.projectionMatrix),it.setValue(F,"viewMatrix",He.matrixWorldInverse);let Bt=it.map.cameraPosition;Bt!==void 0&&Bt.setValue(F,w.setFromMatrixPosition(He.matrixWorld)),N.logarithmicDepthBuffer&&it.setValue(F,"logDepthBufFC",2/(Math.log(He.far+1)/Math.LN2)),(Be.isMeshPhongMaterial||Be.isMeshToonMaterial||Be.isMeshLambertMaterial||Be.isMeshBasicMaterial||Be.isMeshStandardMaterial||Be.isShaderMaterial)&&it.setValue(F,"isOrthographic",He.isOrthographicCamera===!0),D!==He&&(D=He,Ei=!0,Kr=!0)}if(Le.isSkinnedMesh){it.setOptional(F,Le,"bindMatrix"),it.setOptional(F,Le,"bindMatrixInverse");let Bt=Le.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),it.setValue(F,"boneTexture",Bt.boneTexture,ee))}Le.isBatchedMesh&&(it.setOptional(F,Le,"batchingTexture"),it.setValue(F,"batchingTexture",Le._matricesTexture,ee),it.setOptional(F,Le,"batchingIdTexture"),it.setValue(F,"batchingIdTexture",Le._indirectTexture,ee),it.setOptional(F,Le,"batchingColorTexture"),Le._colorsTexture!==null&&it.setValue(F,"batchingColorTexture",Le._colorsTexture,ee));let es=vt.morphAttributes;es.position===void 0&&es.normal===void 0&&es.color===void 0||Ue.update(Le,vt,Fn),(Ei||Ve.receiveShadow!==Le.receiveShadow)&&(Ve.receiveShadow=Le.receiveShadow,it.setValue(F,"receiveShadow",Le.receiveShadow)),Be.isMeshGouraudMaterial&&Be.envMap!==null&&(Sn.envMap.value=ni,Sn.flipEnvMap.value=ni.isCubeTexture&&ni.isRenderTargetTexture===!1?-1:1),Be.isMeshStandardMaterial&&Be.envMap===null&&wt.environment!==null&&(Sn.envMapIntensity.value=wt.environmentIntensity),Ei&&(it.setValue(F,"toneMappingExposure",f.toneMappingExposure),Ve.needsLights&&(Wt=Kr,($t=Sn).ambientLightColor.needsUpdate=Wt,$t.lightProbe.needsUpdate=Wt,$t.directionalLights.needsUpdate=Wt,$t.directionalLightShadows.needsUpdate=Wt,$t.pointLights.needsUpdate=Wt,$t.pointLightShadows.needsUpdate=Wt,$t.spotLights.needsUpdate=Wt,$t.spotLightShadows.needsUpdate=Wt,$t.rectAreaLights.needsUpdate=Wt,$t.hemisphereLights.needsUpdate=Wt),Ht&&Be.fog===!0&&Ee.refreshFogUniforms(Sn,Ht),Ee.refreshMaterialUniforms(Sn,Be,re,Q,p.state.transmissionRenderTarget[He.id]),Fi.upload(F,tr(Ve),Sn,ee));var $t,Wt;if(Be.isShaderMaterial&&Be.uniformsNeedUpdate===!0&&(Fi.upload(F,tr(Ve),Sn,ee),Be.uniformsNeedUpdate=!1),Be.isSpriteMaterial&&it.setValue(F,"center",Le.center),it.setValue(F,"modelViewMatrix",Le.modelViewMatrix),it.setValue(F,"normalMatrix",Le.normalMatrix),it.setValue(F,"modelMatrix",Le.matrixWorld),Be.isShaderMaterial||Be.isRawShaderMaterial){let Bt=Be.uniformsGroups;for(let Bn=0,Je=Bt.length;Bn<Je;Bn++){let Ma=Bt[Bn];sn.update(Ma,Fn),sn.bind(Ma,Fn)}}return Fn}(M,k,Y,J,X);j.setMaterial(J,ne);let Te=Y.index,Ae=1;if(J.wireframe===!0){if(Te=Se.getWireframeAttribute(Y),Te===void 0)return;Ae=2}let Ie=Y.drawRange,we=Y.attributes.position,Fe=Ie.start*Ae,tt=(Ie.start+Ie.count)*Ae;se!==null&&(Fe=Math.max(Fe,se.start*Ae),tt=Math.min(tt,(se.start+se.count)*Ae)),Te!==null?(Fe=Math.max(Fe,0),tt=Math.min(tt,Te.count)):we!=null&&(Fe=Math.max(Fe,0),tt=Math.min(tt,we.count));let Ye=tt-Fe;if(Ye<0||Ye===1/0)return;let ct;Rt.setup(X,J,_e,Y,Te);let Ze=Xe;if(Te!==null&&(ct=fe.get(Te),Ze=Lt,Ze.setIndex(ct)),X.isMesh)J.wireframe===!0?(j.setLineWidth(J.wireframeLinewidth*y()),Ze.setMode(F.LINES)):Ze.setMode(F.TRIANGLES);else if(X.isLine){let He=J.linewidth;He===void 0&&(He=1),j.setLineWidth(He*y()),X.isLineSegments?Ze.setMode(F.LINES):X.isLineLoop?Ze.setMode(F.LINE_LOOP):Ze.setMode(F.LINE_STRIP)}else X.isPoints?Ze.setMode(F.POINTS):X.isSprite&&Ze.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Ze.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(P.get("WEBGL_multi_draw"))Ze.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let{_multiDrawStarts:He,_multiDrawCounts:wt,_multiDrawCount:vt}=X,Be=Te?fe.get(Te).bytesPerElement:1,Le=z.get(J).currentProgram.getUniforms();for(let Ht=0;Ht<vt;Ht++)Le.setValue(F,"_gl_DrawID",Ht),Ze.render(He[Ht]/Be,wt[Ht])}else if(X.isInstancedMesh)Ze.renderInstances(Fe,Ye,X.count);else if(Y.isInstancedBufferGeometry){let He=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,wt=Math.min(Y.instanceCount,He);Ze.renderInstances(Fe,Ye,wt)}else Ze.render(Fe,Ye)},this.compile=function(M,k,Y=null){Y===null&&(Y=M),p=ze.get(Y),p.init(k),_.push(p),Y.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),M!==Y&&M.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let J=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let se=X.material;if(se)if(Array.isArray(se))for(let ne=0;ne<se.length;ne++){let _e=se[ne];dt(_e,Y,X),J.add(_e)}else dt(se,Y,X),J.add(se)}),_.pop(),p=null,J},this.compileAsync=function(M,k,Y=null){let J=this.compile(M,k,Y);return new Promise((X)=>{function se(){J.forEach(function(ne){z.get(ne).currentProgram.isReady()&&J.delete(ne)}),J.size!==0?setTimeout(se,10):X(M)}P.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let et=null;function at(){Ct.stop()}function pt(){Ct.start()}let Ct=new No;function on(M,k,Y,J){if(M.visible===!1)return;if(M.layers.test(k.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(k);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ge.intersectsSprite(M)){J&&C.setFromMatrixPosition(M.matrixWorld).applyMatrix4(S);let se=be.update(M),ne=M.material;ne.visible&&v.push(M,se,ne,Y,C.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ge.intersectsObject(M))){let se=be.update(M),ne=M.material;if(J&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),C.copy(M.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),C.copy(se.boundingSphere.center)),C.applyMatrix4(M.matrixWorld).applyMatrix4(S)),Array.isArray(ne)){let _e=se.groups;for(let Te=0,Ae=_e.length;Te<Ae;Te++){let Ie=_e[Te],we=ne[Ie.materialIndex];we&&we.visible&&v.push(M,se,we,Y,C.z,Ie)}}else ne.visible&&v.push(M,se,ne,Y,C.z,null)}}let X=M.children;for(let se=0,ne=X.length;se<ne;se++)on(X[se],k,Y,J)}function ti(M,k,Y,J){let{opaque:X,transmissive:se,transparent:ne}=M;p.setupLightsView(Y),Me===!0&&Ce.setGlobalState(f.clippingPlanes,Y),J&&j.viewport(B.copy(J)),X.length>0&&On(X,k,Y),se.length>0&&On(se,k,Y),ne.length>0&&On(ne,k,Y),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function yn(M,k,Y,J){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new In(1,1,{generateMipmaps:!0,type:P.has("EXT_color_buffer_half_float")||P.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));let X=p.state.transmissionRenderTarget[J.id],se=J.viewport||B;X.setSize(se.z,se.w);let ne=f.getRenderTarget();f.setRenderTarget(X),f.getClearColor(Z),G=f.getClearAlpha(),G<1&&f.setClearColor(16777215,.5),f.clear(),L&&ve.render(Y);let _e=f.toneMapping;f.toneMapping=0;let Te=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),Me===!0&&Ce.setGlobalState(f.clippingPlanes,J),On(M,Y,J),ee.updateMultisampleRenderTarget(X),ee.updateRenderTargetMipmap(X),P.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Ie=0,we=k.length;Ie<we;Ie++){let Fe=k[Ie],{object:tt,geometry:Ye,material:ct,group:Ze}=Fe;if(ct.side===2&&tt.layers.test(J.layers)){let He=ct.side;ct.side=1,ct.needsUpdate=!0,er(tt,Y,J,Ye,ct,Ze),ct.side=He,ct.needsUpdate=!0,Ae=!0}}Ae===!0&&(ee.updateMultisampleRenderTarget(X),ee.updateRenderTargetMipmap(X))}f.setRenderTarget(ne),f.setClearColor(Z,G),Te!==void 0&&(J.viewport=Te),f.toneMapping=_e}function On(M,k,Y){let J=k.isScene===!0?k.overrideMaterial:null;for(let X=0,se=M.length;X<se;X++){let ne=M[X],{object:_e,geometry:Te}=ne,Ae=J===null?ne.material:J,Ie=ne.group;_e.layers.test(Y.layers)&&er(_e,k,Y,Te,Ae,Ie)}}function er(M,k,Y,J,X,se){M.onBeforeRender(f,k,Y,J,X,se),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(f,k,Y,J,M,se),X.transparent===!0&&X.side===2&&X.forceSinglePass===!1?(X.side=1,X.needsUpdate=!0,f.renderBufferDirect(Y,k,J,X,M,se),X.side=0,X.needsUpdate=!0,f.renderBufferDirect(Y,k,J,X,M,se),X.side=2):f.renderBufferDirect(Y,k,J,X,M,se),M.onAfterRender(f,k,Y,J,X,se)}function ln(M,k,Y){k.isScene!==!0&&(k=E);let J=z.get(M),X=p.state.lights,se=p.state.shadowsArray,ne=X.state.version,_e=xe.getParameters(M,X.state,se,k,Y),Te=xe.getProgramCacheKey(_e),Ae=J.programs;J.environment=M.isMeshStandardMaterial?k.environment:null,J.fog=k.fog,J.envMap=(M.isMeshStandardMaterial?ue:oe).get(M.envMap||J.environment),J.envMapRotation=J.environment!==null&&M.envMap===null?k.environmentRotation:M.envMapRotation,Ae===void 0&&(M.addEventListener("dispose",st),Ae=new Map,J.programs=Ae);let Ie=Ae.get(Te);if(Ie!==void 0){if(J.currentProgram===Ie&&J.lightsStateVersion===ne)return nt(M,_e),Ie}else _e.uniforms=xe.getUniforms(M),M.onBeforeCompile(_e,f),Ie=xe.acquireProgram(_e,Te),Ae.set(Te,Ie),J.uniforms=_e.uniforms;let we=J.uniforms;return(M.isShaderMaterial||M.isRawShaderMaterial)&&M.clipping!==!0||(we.clippingPlanes=Ce.uniform),nt(M,_e),J.needsLights=function(Fe){return Fe.isMeshLambertMaterial||Fe.isMeshToonMaterial||Fe.isMeshPhongMaterial||Fe.isMeshStandardMaterial||Fe.isShadowMaterial||Fe.isShaderMaterial&&Fe.lights===!0}(M),J.lightsStateVersion=ne,J.needsLights&&(we.ambientLightColor.value=X.state.ambient,we.lightProbe.value=X.state.probe,we.directionalLights.value=X.state.directional,we.directionalLightShadows.value=X.state.directionalShadow,we.spotLights.value=X.state.spot,we.spotLightShadows.value=X.state.spotShadow,we.rectAreaLights.value=X.state.rectArea,we.ltc_1.value=X.state.rectAreaLTC1,we.ltc_2.value=X.state.rectAreaLTC2,we.pointLights.value=X.state.point,we.pointLightShadows.value=X.state.pointShadow,we.hemisphereLights.value=X.state.hemi,we.directionalShadowMap.value=X.state.directionalShadowMap,we.directionalShadowMatrix.value=X.state.directionalShadowMatrix,we.spotShadowMap.value=X.state.spotShadowMap,we.spotLightMatrix.value=X.state.spotLightMatrix,we.spotLightMap.value=X.state.spotLightMap,we.pointShadowMap.value=X.state.pointShadowMap,we.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=Ie,J.uniformsList=null,Ie}function tr(M){if(M.uniformsList===null){let k=M.currentProgram.getUniforms();M.uniformsList=Fi.seqWithValue(k.seq,M.uniforms)}return M.uniformsList}function nt(M,k){let Y=z.get(M);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}Ct.setAnimationLoop(function(M){et&&et(M)}),typeof self<"u"&&Ct.setContext(self),this.setAnimationLoop=function(M){et=M,rt.setAnimationLoop(M),M===null?Ct.stop():Ct.start()},rt.addEventListener("sessionstart",at),rt.addEventListener("sessionend",pt),this.render=function(M,k){if(k!==void 0&&k.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(k),k=rt.getCamera()),M.isScene===!0&&M.onBeforeRender(f,M,k,U),p=ze.get(M,_.length),p.init(k),_.push(p),S.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),ge.setFromProjectionMatrix(S),te=this.localClippingEnabled,Me=Ce.init(this.clippingPlanes,te),v=me.get(M,x.length),v.init(),x.push(v),rt.enabled===!0&&rt.isPresenting===!0){let se=f.xr.getDepthSensingMesh();se!==null&&on(se,k,-1/0,f.sortObjects)}on(M,k,0,f.sortObjects),v.finish(),f.sortObjects===!0&&v.sort(O,he),L=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,L&&ve.addToRenderList(v,M),this.info.render.frame++,Me===!0&&Ce.beginShadows();let Y=p.state.shadowsArray;ke.render(Y,M,k),Me===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=v.opaque,X=v.transmissive;if(p.setupLights(),k.isArrayCamera){let se=k.cameras;if(X.length>0)for(let ne=0,_e=se.length;ne<_e;ne++)yn(J,X,M,se[ne]);L&&ve.render(M);for(let ne=0,_e=se.length;ne<_e;ne++){let Te=se[ne];ti(v,M,Te,Te.viewport)}}else X.length>0&&yn(J,X,M,k),L&&ve.render(M),ti(v,M,k);U!==null&&(ee.updateMultisampleRenderTarget(U),ee.updateRenderTargetMipmap(U)),M.isScene===!0&&M.onAfterRender(f,M,k),Rt.resetDefaultState(),q=-1,D=null,_.pop(),_.length>0?(p=_[_.length-1],Me===!0&&Ce.setGlobalState(f.clippingPlanes,p.state.camera)):p=null,x.pop(),v=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(M,k,Y){z.get(M.texture).__webglTexture=k,z.get(M.depthTexture).__webglTexture=Y;let J=z.get(M);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Y===void 0,J.__autoAllocateDepthBuffer||P.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,k){let Y=z.get(M);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(M,k=0,Y=0){U=M,I=k,A=Y;let J=!0,X=null,se=!1,ne=!1;if(M){let _e=z.get(M);if(_e.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(F.FRAMEBUFFER,null),J=!1;else if(_e.__webglFramebuffer===void 0)ee.setupRenderTarget(M);else if(_e.__hasExternalTextures)ee.rebindTextures(M,z.get(M.texture).__webglTexture,z.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ie=M.depthTexture;if(_e.__boundDepthTexture!==Ie){if(Ie!==null&&z.has(Ie)&&(M.width!==Ie.image.width||M.height!==Ie.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(M)}}let Te=M.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ne=!0);let Ae=z.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(X=Array.isArray(Ae[k])?Ae[k][Y]:Ae[k],se=!0):X=M.samples>0&&ee.useMultisampledRTT(M)===!1?z.get(M).__webglMultisampledFramebuffer:Array.isArray(Ae)?Ae[Y]:Ae,B.copy(M.viewport),W.copy(M.scissor),H=M.scissorTest}else B.copy(ie).multiplyScalar(re).floor(),W.copy(le).multiplyScalar(re).floor(),H=pe;if(j.bindFramebuffer(F.FRAMEBUFFER,X)&&J&&j.drawBuffers(M,X),j.viewport(B),j.scissor(W),j.setScissorTest(H),se){let _e=z.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,_e.__webglTexture,Y)}else if(ne){let _e=z.get(M.texture),Te=k||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,_e.__webglTexture,Y||0,Te)}q=-1},this.readRenderTargetPixels=function(M,k,Y,J,X,se,ne){if(!M||!M.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=z.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ne!==void 0&&(_e=_e[ne]),_e){j.bindFramebuffer(F.FRAMEBUFFER,_e);try{let Te=M.texture,{format:Ae,type:Ie}=Te;if(!N.textureFormatReadable(Ae))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!N.textureTypeReadable(Ie))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");k>=0&&k<=M.width-J&&Y>=0&&Y<=M.height-X&&F.readPixels(k,Y,J,X,Tt.convert(Ae),Tt.convert(Ie),se)}finally{let Te=U!==null?z.get(U).__webglFramebuffer:null;j.bindFramebuffer(F.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(M,k,Y,J,X,se,ne){if(!M||!M.isWebGLRenderTarget)throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=z.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ne!==void 0&&(_e=_e[ne]),_e){let Te=M.texture,{format:Ae,type:Ie}=Te;if(!N.textureFormatReadable(Ae))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!N.textureTypeReadable(Ie))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=M.width-J&&Y>=0&&Y<=M.height-X){j.bindFramebuffer(F.FRAMEBUFFER,_e);let we=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,we),F.bufferData(F.PIXEL_PACK_BUFFER,se.byteLength,F.STREAM_READ),F.readPixels(k,Y,J,X,Tt.convert(Ae),Tt.convert(Ie),0);let Fe=U!==null?z.get(U).__webglFramebuffer:null;j.bindFramebuffer(F.FRAMEBUFFER,Fe);let tt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(Ye,ct,Ze){return new Promise(function(He,wt){setTimeout(function vt(){switch(Ye.clientWaitSync(ct,Ye.SYNC_FLUSH_COMMANDS_BIT,0)){case Ye.WAIT_FAILED:wt();break;case Ye.TIMEOUT_EXPIRED:setTimeout(vt,Ze);break;default:He()}},Ze)})}(F,tt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,we),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,se),F.deleteBuffer(we),F.deleteSync(tt),se}throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,k=null,Y=0){M.isTexture!==!0&&(Oi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,M=arguments[1]);let J=Math.pow(2,-Y),X=Math.floor(M.image.width*J),se=Math.floor(M.image.height*J),ne=k!==null?k.x:0,_e=k!==null?k.y:0;ee.setTexture2D(M,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,ne,_e,X,se),j.unbindTexture()},this.copyTextureToTexture=function(M,k,Y=null,J=null,X=0){let se,ne,_e,Te,Ae,Ie,we,Fe,tt;M.isTexture!==!0&&(Oi("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,M=arguments[1],k=arguments[2],X=arguments[3]||0,Y=null);let Ye=M.isCompressedTexture?M.mipmaps[X]:M.image;Y!==null?(se=Y.max.x-Y.min.x,ne=Y.max.y-Y.min.y,_e=Y.isBox3?Y.max.z-Y.min.z:1,Te=Y.min.x,Ae=Y.min.y,Ie=Y.isBox3?Y.min.z:0):(se=Ye.width,ne=Ye.height,_e=Ye.depth||1,Te=0,Ae=0,Ie=0),J!==null?(we=J.x,Fe=J.y,tt=J.z):(we=0,Fe=0,tt=0);let ct=Tt.convert(k.format),Ze=Tt.convert(k.type),He;k.isData3DTexture?(ee.setTexture3D(k,0),He=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ee.setTexture2DArray(k,0),He=F.TEXTURE_2D_ARRAY):(ee.setTexture2D(k,0),He=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let wt=F.getParameter(F.UNPACK_ROW_LENGTH),vt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Be=F.getParameter(F.UNPACK_SKIP_PIXELS),Le=F.getParameter(F.UNPACK_SKIP_ROWS),Ht=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ye.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ye.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Te),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ae),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ie);let Zr=M.isDataArrayTexture||M.isData3DTexture,wi=k.isDataArrayTexture||k.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let ni=z.get(M),$r=z.get(k),Qr=z.get(ni.__renderTarget),Jr=z.get($r.__renderTarget);j.bindFramebuffer(F.READ_FRAMEBUFFER,Qr.__webglFramebuffer),j.bindFramebuffer(F.DRAW_FRAMEBUFFER,Jr.__webglFramebuffer);for(let Mn=0;Mn<_e;Mn++)Zr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,z.get(M).__webglTexture,X,Ie+Mn),M.isDepthTexture?(wi&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,z.get(k).__webglTexture,X,tt+Mn),F.blitFramebuffer(Te,Ae,se,ne,we,Fe,se,ne,F.DEPTH_BUFFER_BIT,F.NEAREST)):wi?F.copyTexSubImage3D(He,X,we,Fe,tt+Mn,Te,Ae,se,ne):F.copyTexSubImage2D(He,X,we,Fe,tt+Mn,Te,Ae,se,ne);j.bindFramebuffer(F.READ_FRAMEBUFFER,null),j.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else wi?M.isDataTexture||M.isData3DTexture?F.texSubImage3D(He,X,we,Fe,tt,se,ne,_e,ct,Ze,Ye.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(He,X,we,Fe,tt,se,ne,_e,ct,Ye.data):F.texSubImage3D(He,X,we,Fe,tt,se,ne,_e,ct,Ze,Ye):M.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,X,we,Fe,se,ne,ct,Ze,Ye.data):M.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,X,we,Fe,Ye.width,Ye.height,ct,Ye.data):F.texSubImage2D(F.TEXTURE_2D,X,we,Fe,se,ne,ct,Ze,Ye);F.pixelStorei(F.UNPACK_ROW_LENGTH,wt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Be),F.pixelStorei(F.UNPACK_SKIP_ROWS,Le),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ht),X===0&&k.generateMipmaps&&F.generateMipmap(He),j.unbindTexture()},this.copyTextureToTexture3D=function(M,k,Y=null,J=null,X=0){return M.isTexture!==!0&&(Oi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,J=arguments[1]||null,M=arguments[2],k=arguments[3],X=arguments[4]||0),Oi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,k,Y,J,X)},this.initRenderTarget=function(M){z.get(M).__webglFramebuffer===void 0&&ee.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ee.setTextureCube(M,0):M.isData3DTexture?ee.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ee.setTexture2DArray(M,0):ee.setTexture2D(M,0),j.unbindTexture()},this.resetState=function(){I=0,A=0,U=null,j.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}}class Zn extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kt,this.environmentIntensity=1,this.environmentRotation=new Kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Bh=new b;var zh=new b,kh=new b,Vh=new b,Hh=new ae,Gh=new ae,Wh=new Ne,Xh=new b,jh=new b,qh=new b,Yh=new ae,Zh=new ae,$h=new ae;var Qh=new b,Jh=new b;var Kh=new b,eu=new je,tu=new je,nu=new b,iu=new Ne,ru=new b,su=new _n,au=new Ne,ou=new Wi;var lu=new Ne,cu=new Ne;var hu=new Ne,uu=new Ne;var du=new vn,pu=new Ne,mu=new Ge,fu=new _n;class $o{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,s=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];s.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}}var gu=new Ne,vu=new Pe(1,1,1),_u=new Xi,xu=new vn,yu=new _n,Mu=new b,Su=new b,bu=new b,Tu=new $o,wu=new Ge;class Si extends Un{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var Ur=new b,Dr=new b,po=new Ne,Di=new Wi,Sr=new _n,Rs=new b,mo=new b;class Qo extends xt{constructor(e=new $e,t=new Si){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ur.fromBufferAttribute(t,i-1),Dr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ur.distanceTo(Dr);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(i),Sr.radius+=r,e.ray.intersectsSphere(Sr)===!1)return;po.copy(i).invert(),Di.copy(e.ray).applyMatrix4(po);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,c=this.isLineSegments?2:1,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,s.start),u=Math.min(l.count,s.start+s.count);for(let m=d,g=u-1;m<g;m+=c){let v=l.getX(m),p=l.getX(m+1),x=br(this,e,Di,o,v,p);x&&t.push(x)}if(this.isLineLoop){let m=l.getX(u-1),g=l.getX(d),v=br(this,e,Di,o,m,g);v&&t.push(v)}}else{let d=Math.max(0,s.start),u=Math.min(h.count,s.start+s.count);for(let m=d,g=u-1;m<g;m+=c){let v=br(this,e,Di,o,m,m+1);v&&t.push(v)}if(this.isLineLoop){let m=br(this,e,Di,o,u-1,d);m&&t.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}}function br(e,t,n,i,r,s){let a=e.geometry.attributes.position;if(Ur.fromBufferAttribute(a,r),Dr.fromBufferAttribute(a,s),n.distanceSqToSegment(Ur,Dr,Rs,mo)>i)return;Rs.applyMatrix4(e.matrixWorld);let o=t.ray.origin.distanceTo(Rs);return o<t.near||o>t.far?void 0:{distance:o,point:mo.clone().applyMatrix4(e.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:e}}var fo=new b,go=new b;class qi extends Qo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)fo.fromBufferAttribute(t,i),go.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+fo.distanceTo(go);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}var Eu=new Ne,Au=new Wi,Ru=new _n,Cu=new b;class Zt{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,s;s=t||e*n[r-1];let a,o=0,c=r-1;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),a=n[i]-s,a<0)o=i+1;else{if(!(a>0)){c=i;break}c=i-1}if(i=c,n[i]===s)return i/(r-1);let l=n[i];return(i+(s-l)/(n[i+1]-l))/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let s=this.getPoint(i),a=this.getPoint(r),o=t||(s.isVector2?new ae:new b);return o.copy(a).sub(s).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new b,i=[],r=[],s=[],a=new b,o=new Ne;for(let u=0;u<=e;u++){let m=u/e;i[u]=this.getTangentAt(m,new b)}r[0]=new b,s[0]=new b;let c=Number.MAX_VALUE,l=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);l<=c&&(c=l,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),s[0].crossVectors(i[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),s[u]=s[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ft(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(o.makeRotationAxis(a,m))}s[u].crossVectors(i[u],r[u])}if(t===!0){let u=Math.acos(ft(r[0].dot(r[e]),-1,1));u/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let m=1;m<=e;m++)r[m].applyMatrix4(o.makeRotationAxis(i[m],u*m)),s[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Wr extends Zt{constructor(e=0,t=0,n=1,i=1,r=0,s=2*Math.PI,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new ae){let n=t,i=2*Math.PI,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=s?0:i),this.aClockwise!==!0||s||(r===i?r=-i:r-=i);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=c-this.aY;o=d*l-u*h+this.aX,c=d*h+u*l+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Jo extends Wr{constructor(e,t,n,i,r,s){super(e,t,n,n,i,r,s),this.isArcCurve=!0,this.type="ArcCurve"}}function $s(){let e=0,t=0,n=0,i=0;function r(s,a,o,c){e=s,t=o,n=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,d){let u=(a-s)/l-(o-s)/(l+h)+(o-a)/h,m=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,m*=h,r(a,o,u,m)},calc:function(s){let a=s*s;return e+t*s+n*a+i*(a*s)}}}var Tr=new b,Cs=new $s,Ps=new $s,Is=new $s;class bi extends Zt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new b){let n=t,i=this.points,r=i.length,s=(r-(this.closed?0:1))*e,a,o,c=Math.floor(s),l=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:l===0&&c===r-1&&(c=r-2,l=1),this.closed||c>0?a=i[(c-1)%r]:(Tr.subVectors(i[0],i[1]).add(i[0]),a=Tr);let h=i[c%r],d=i[(c+1)%r];if(this.closed||c+2<r?o=i[(c+2)%r]:(Tr.subVectors(i[r-1],i[r-2]).add(i[r-1]),o=Tr),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(a.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(o),u);g<1e-4&&(g=1),m<1e-4&&(m=g),v<1e-4&&(v=g),Cs.initNonuniformCatmullRom(a.x,h.x,d.x,o.x,m,g,v),Ps.initNonuniformCatmullRom(a.y,h.y,d.y,o.y,m,g,v),Is.initNonuniformCatmullRom(a.z,h.z,d.z,o.z,m,g,v)}else this.curveType==="catmullrom"&&(Cs.initCatmullRom(a.x,h.x,d.x,o.x,this.tension),Ps.initCatmullRom(a.y,h.y,d.y,o.y,this.tension),Is.initCatmullRom(a.z,h.z,d.z,o.z,this.tension));return n.set(Cs.calc(l),Ps.calc(l),Is.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new b().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function vo(e,t,n,i,r){let s=.5*(i-t),a=.5*(r-n),o=e*e;return(2*n-2*i+s+a)*(e*o)+(-3*n+3*i-2*s-a)*o+s*e+n}function Bi(e,t,n,i){return function(r,s){let a=1-r;return a*a*s}(e,t)+function(r,s){return 2*(1-r)*r*s}(e,n)+function(r,s){return r*r*s}(e,i)}function zi(e,t,n,i,r){return function(s,a){let o=1-s;return o*o*o*a}(e,t)+function(s,a){let o=1-s;return 3*o*o*s*a}(e,n)+function(s,a){return 3*(1-s)*s*s*a}(e,i)+function(s,a){return s*s*s*a}(e,r)}class Qs extends Zt{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(zi(e,i.x,r.x,s.x,a.x),zi(e,i.y,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ko extends Zt{constructor(e=new b,t=new b,n=new b,i=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new b){let n=t,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(zi(e,i.x,r.x,s.x,a.x),zi(e,i.y,r.y,s.y,a.y),zi(e,i.z,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Js extends Zt{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class el extends Zt{constructor(e=new b,t=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new b){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new b){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ks extends Zt{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,s=this.v2;return n.set(Bi(e,i.x,r.x,s.x),Bi(e,i.y,r.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ea extends Zt{constructor(e=new b,t=new b,n=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new b){let n=t,i=this.v0,r=this.v1,s=this.v2;return n.set(Bi(e,i.x,r.x,s.x),Bi(e,i.y,r.y,s.y),Bi(e,i.z,r.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ta extends Zt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,i=this.points,r=(i.length-1)*e,s=Math.floor(r),a=r-s,o=i[s===0?s:s-1],c=i[s],l=i[s>i.length-2?i.length-1:s+1],h=i[s>i.length-3?i.length-1:s+2];return n.set(vo(a,o.x,c.x,l.x,h.x),vo(a,o.y,c.y,l.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var Nr=Object.freeze({__proto__:null,ArcCurve:Jo,CatmullRomCurve3:bi,CubicBezierCurve:Qs,CubicBezierCurve3:Ko,EllipseCurve:Wr,LineCurve:Js,LineCurve3:el,QuadraticBezierCurve:Ks,QuadraticBezierCurve3:ea,SplineCurve:ta});class tl extends Zt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nr[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let s=i[r]-n,a=this.curves[r],o=a.getLength(),c=o===0?0:1-s/o;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let s=r[i],a=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(a);for(let c=0;c<o.length;c++){let l=o[c];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Nr[i.type]().fromJSON(i))}return this}}class Ln extends tl{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Js(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ks(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,s){let a=new Qs(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(r,s));return this.curves.push(a),this.currentPoint.set(r,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ta(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,s){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,r,s),this}absarc(e,t,n,i,r,s){return this.absellipse(e,t,n,n,i,r,s),this}ellipse(e,t,n,i,r,s,a,o){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,i,r,s,a,o),this}absellipse(e,t,n,i,r,s,a,o){let c=new Wr(e,t,n,i,r,s,a,o);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Xr extends $e{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ft(i,0,2*Math.PI);let r=[],s=[],a=[],o=[],c=[],l=1/t,h=new b,d=new ae,u=new b,m=new b,g=new b,v=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:v=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,u.x=1*p,u.y=-v,u.z=0*p,g.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case e.length-1:o.push(g.x,g.y,g.z);break;default:v=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,u.x=1*p,u.y=-v,u.z=0*p,m.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),o.push(u.x,u.y,u.z),g.copy(m)}for(let x=0;x<=t;x++){let _=n+x*l*i,f=Math.sin(_),T=Math.cos(_);for(let I=0;I<=e.length-1;I++){h.x=e[I].x*f,h.y=e[I].y,h.z=e[I].x*T,s.push(h.x,h.y,h.z),d.x=x/t,d.y=I/(e.length-1),a.push(d.x,d.y);let A=o[3*I+0]*f,U=o[3*I+1],q=o[3*I+0]*T;c.push(A,U,q)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let f=_+x*e.length,T=f,I=f+e.length,A=f+e.length+1,U=f+1;r.push(T,I,U),r.push(A,U,I)}this.setIndex(r),this.setAttribute("position",new Re(s,3)),this.setAttribute("uv",new Re(a,2)),this.setAttribute("normal",new Re(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xr(e.points,e.segments,e.phiStart,e.phiLength)}}class na extends Xr{constructor(e=1,t=1,n=4,i=8){let r=new Ln;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new na(e.radius,e.length,e.capSegments,e.radialSegments)}}class ia extends $e{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],s=[],a=[],o=[],c=new b,l=new ae;s.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let u=n+h/t*i;c.x=e*Math.cos(u),c.y=e*Math.sin(u),s.push(c.x,c.y,c.z),a.push(0,0,1),l.x=(s[d]/e+1)/2,l.y=(s[d+1]/e+1)/2,o.push(l.x,l.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(a,3)),this.setAttribute("uv",new Re(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ia(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class tn extends $e{constructor(e=1,t=1,n=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o};let c=this;i=Math.floor(i),r=Math.floor(r);let l=[],h=[],d=[],u=[],m=0,g=[],v=n/2,p=0;function x(_){let f=m,T=new ae,I=new b,A=0,U=_===!0?e:t,q=_===!0?1:-1;for(let B=1;B<=i;B++)h.push(0,v*q,0),d.push(0,q,0),u.push(.5,.5),m++;let D=m;for(let B=0;B<=i;B++){let W=B/i*o+a,H=Math.cos(W),Z=Math.sin(W);I.x=U*Z,I.y=v*q,I.z=U*H,h.push(I.x,I.y,I.z),d.push(0,q,0),T.x=.5*H+.5,T.y=.5*Z*q+.5,u.push(T.x,T.y),m++}for(let B=0;B<i;B++){let W=f+B,H=D+B;_===!0?l.push(H,H+1,W):l.push(H+1,H,W),A+=3}c.addGroup(p,A,_===!0?1:2),p+=A}(function(){let _=new b,f=new b,T=0,I=(t-e)/n;for(let A=0;A<=r;A++){let U=[],q=A/r,D=q*(t-e)+e;for(let B=0;B<=i;B++){let W=B/i,H=W*o+a,Z=Math.sin(H),G=Math.cos(H);f.x=D*Z,f.y=-q*n+v,f.z=D*G,h.push(f.x,f.y,f.z),_.set(Z,I,G).normalize(),d.push(_.x,_.y,_.z),u.push(W,1-q),U.push(m++)}g.push(U)}for(let A=0;A<i;A++)for(let U=0;U<r;U++){let q=g[U][A],D=g[U+1][A],B=g[U+1][A+1],W=g[U][A+1];(e>0||U!==0)&&(l.push(q,D,W),T+=3),(t>0||U!==r-1)&&(l.push(D,B,W),T+=3)}c.addGroup(p,T,0),p+=T})(),s===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(l),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ra extends tn{constructor(e=1,t=1,n=32,i=1,r=!1,s=0,a=2*Math.PI){super(0,e,t,n,i,r,s,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:s,thetaLength:a}}static fromJSON(e){return new ra(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $n extends $e{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],s=[];function a(d,u,m,g){let v=g+1,p=[];for(let x=0;x<=v;x++){p[x]=[];let _=d.clone().lerp(m,x/v),f=u.clone().lerp(m,x/v),T=v-x;for(let I=0;I<=T;I++)p[x][I]=I===0&&x===v?_:_.clone().lerp(f,I/T)}for(let x=0;x<v;x++)for(let _=0;_<2*(v-x)-1;_++){let f=Math.floor(_/2);_%2==0?(o(p[x][f+1]),o(p[x+1][f]),o(p[x][f])):(o(p[x][f+1]),o(p[x+1][f+1]),o(p[x+1][f]))}}function o(d){r.push(d.x,d.y,d.z)}function c(d,u){let m=3*d;u.x=e[m+0],u.y=e[m+1],u.z=e[m+2]}function l(d,u,m,g){g<0&&d.x===1&&(s[u]=d.x-1),m.x===0&&m.z===0&&(s[u]=g/2/Math.PI+.5)}function h(d){return Math.atan2(d.z,-d.x)}(function(d){let u=new b,m=new b,g=new b;for(let v=0;v<t.length;v+=3)c(t[v+0],u),c(t[v+1],m),c(t[v+2],g),a(u,m,g,d)})(i),function(d){let u=new b;for(let m=0;m<r.length;m+=3)u.x=r[m+0],u.y=r[m+1],u.z=r[m+2],u.normalize().multiplyScalar(d),r[m+0]=u.x,r[m+1]=u.y,r[m+2]=u.z}(n),function(){let d=new b;for(let m=0;m<r.length;m+=3){d.x=r[m+0],d.y=r[m+1],d.z=r[m+2];let g=h(d)/2/Math.PI+.5,v=(u=d,Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))/Math.PI+.5);s.push(g,1-v)}var u;(function(){let m=new b,g=new b,v=new b,p=new b,x=new ae,_=new ae,f=new ae;for(let T=0,I=0;T<r.length;T+=9,I+=6){m.set(r[T+0],r[T+1],r[T+2]),g.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),x.set(s[I+0],s[I+1]),_.set(s[I+2],s[I+3]),f.set(s[I+4],s[I+5]),p.copy(m).add(g).add(v).divideScalar(3);let A=h(p);l(x,I+0,m,A),l(_,I+2,g,A),l(f,I+4,v,A)}})(),function(){for(let m=0;m<s.length;m+=6){let g=s[m+0],v=s[m+2],p=s[m+4],x=Math.max(g,v,p),_=Math.min(g,v,p);x>.9&&_<.1&&(g<.2&&(s[m+0]+=1),v<.2&&(s[m+2]+=1),p<.2&&(s[m+4]+=1))}}()}(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(s,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.vertices,e.indices,e.radius,e.details)}}class sa extends $n{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new sa(e.radius,e.detail)}}var wr=new b,Er=new b,Ls=new b,Ar=new kt;class nl extends $e{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Ir*t),s=e.getIndex(),a=e.getAttribute("position"),o=s?s.count:a.count,c=[0,0,0],l=["a","b","c"],h=[,,,],d={},u=[];for(let m=0;m<o;m+=3){s?(c[0]=s.getX(m),c[1]=s.getX(m+1),c[2]=s.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:g,b:v,c:p}=Ar;if(g.fromBufferAttribute(a,c[0]),v.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Ar.getNormal(Ls),h[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[1]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,h[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let x=0;x<3;x++){let _=(x+1)%3,f=h[x],T=h[_],I=Ar[l[x]],A=Ar[l[_]],U=`${f}_${T}`,q=`${T}_${f}`;q in d&&d[q]?(Ls.dot(d[q].normal)<=r&&(u.push(I.x,I.y,I.z),u.push(A.x,A.y,A.z)),d[q]=null):U in d||(d[U]={index0:c[x],index1:c[_],normal:Ls.clone()})}}for(let m in d)if(d[m]){let{index0:g,index1:v}=d[m];wr.fromBufferAttribute(a,g),Er.fromBufferAttribute(a,v),u.push(wr.x,wr.y,wr.z),u.push(Er.x,Er.y,Er.z)}this.setAttribute("position",new Re(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Dn extends Ln{constructor(e){super(e),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ln().fromJSON(i))}return this}}var vh=function(e,t,n=2){let i=t&&t.length,r=i?t[0]*n:e.length,s=_o(e,0,r,n,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l,h,d,u,m;if(i&&(s=function(g,v,p,x){let _=[],f,T,I,A,U;for(f=0,T=v.length;f<T;f++)I=v[f]*x,A=f<T-1?v[f+1]*x:g.length,U=_o(g,I,A,x,!1),U===U.next&&(U.steiner=!0),_.push(wh(U));for(_.sort(Sh),f=0;f<_.length;f++)p=bh(_[f],p);return p}(e,t,s,n)),e.length>80*n){o=l=e[0],c=h=e[1];for(let g=n;g<r;g+=n)d=e[g],u=e[g+1],d<o&&(o=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);m=Math.max(l-o,h-c),m=m!==0?32767/m:0}return Vi(s,a,n,o,c,m,0),a};function _o(e,t,n,i,r){let s,a;if(r===function(o,c,l,h){let d=0;for(let u=c,m=l-h;u<l;u+=h)d+=(o[m]-o[u])*(o[u+1]+o[m+1]),m=u;return d}(e,t,n,i)>0)for(s=t;s<n;s+=i)a=xo(s,e[s],e[s+1],a);else for(s=n-i;s>=t;s-=i)a=xo(s,e[s],e[s+1],a);return a&&jr(a,a.next)&&(Gi(a),a=a.next),a}function qn(e,t){if(!e)return e;t||(t=e);let n,i=e;do if(n=!1,i.steiner||!jr(i,i.next)&&Ke(i.prev,i,i.next)!==0)i=i.next;else{if(Gi(i),i=t=i.prev,i===i.next)break;n=!0}while(n||i!==t);return t}function Vi(e,t,n,i,r,s,a){if(!e)return;!a&&s&&function(h,d,u,m){let g=h;do g.z===0&&(g.z=Bs(g.x,g.y,d,u,m)),g.prevZ=g.prev,g.nextZ=g.next,g=g.next;while(g!==h);g.prevZ.nextZ=null,g.prevZ=null,function(v){let p,x,_,f,T,I,A,U,q=1;do{for(x=v,v=null,T=null,I=0;x;){for(I++,_=x,A=0,p=0;p<q&&(A++,_=_.nextZ,_);p++);for(U=q;A>0||U>0&&_;)A!==0&&(U===0||!_||x.z<=_.z)?(f=x,x=x.nextZ,A--):(f=_,_=_.nextZ,U--),T?T.nextZ=f:v=f,f.prevZ=T,T=f;x=_}T.nextZ=null,q*=2}while(I>1)}(g)}(e,i,r,s);let o,c,l=e;for(;e.prev!==e.next;)if(o=e.prev,c=e.next,s?xh(e,i,r,s):_h(e))t.push(o.i/n|0),t.push(e.i/n|0),t.push(c.i/n|0),Gi(e),e=c.next,l=c.next;else if((e=c)===l){a?a===1?Vi(e=yh(qn(e),t,n),t,n,i,r,s,2):a===2&&Mh(e,t,n,i,r,s):Vi(qn(e),t,n,i,r,s,1);break}}function _h(e){let t=e.prev,n=e,i=e.next;if(Ke(t,n,i)>=0)return!1;let r=t.x,s=n.x,a=i.x,o=t.y,c=n.y,l=i.y,h=r<s?r<a?r:a:s<a?s:a,d=o<c?o<l?o:l:c<l?c:l,u=r>s?r>a?r:a:s>a?s:a,m=o>c?o>l?o:l:c>l?c:l,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=m&&vi(r,o,s,c,a,l,g.x,g.y)&&Ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function xh(e,t,n,i){let r=e.prev,s=e,a=e.next;if(Ke(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,h=r.y,d=s.y,u=a.y,m=o<c?o<l?o:l:c<l?c:l,g=h<d?h<u?h:u:d<u?d:u,v=o>c?o>l?o:l:c>l?c:l,p=h>d?h>u?h:u:d>u?d:u,x=Bs(m,g,t,n,i),_=Bs(v,p,t,n,i),{prevZ:f,nextZ:T}=e;for(;f&&f.z>=x&&T&&T.z<=_;){if(f.x>=m&&f.x<=v&&f.y>=g&&f.y<=p&&f!==r&&f!==a&&vi(o,h,c,d,l,u,f.x,f.y)&&Ke(f.prev,f,f.next)>=0)return!1;if(f=f.prevZ,T.x>=m&&T.x<=v&&T.y>=g&&T.y<=p&&T!==r&&T!==a&&vi(o,h,c,d,l,u,T.x,T.y)&&Ke(T.prev,T,T.next)>=0)return!1;T=T.nextZ}for(;f&&f.z>=x;){if(f.x>=m&&f.x<=v&&f.y>=g&&f.y<=p&&f!==r&&f!==a&&vi(o,h,c,d,l,u,f.x,f.y)&&Ke(f.prev,f,f.next)>=0)return!1;f=f.prevZ}for(;T&&T.z<=_;){if(T.x>=m&&T.x<=v&&T.y>=g&&T.y<=p&&T!==r&&T!==a&&vi(o,h,c,d,l,u,T.x,T.y)&&Ke(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function yh(e,t,n){let i=e;do{let r=i.prev,s=i.next.next;!jr(r,s)&&il(r,i,i.next,s)&&Hi(r,s)&&Hi(s,r)&&(t.push(r.i/n|0),t.push(i.i/n|0),t.push(s.i/n|0),Gi(i),Gi(i.next),i=e=s),i=i.next}while(i!==e);return qn(i)}function Mh(e,t,n,i,r,s){let a=e;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Eh(a,o)){let c=rl(a,o);return a=qn(a,a.next),c=qn(c,c.next),Vi(a,t,n,i,r,s,0),void Vi(c,t,n,i,r,s,0)}o=o.next}a=a.next}while(a!==e)}function Sh(e,t){return e.x-t.x}function bh(e,t){let n=function(r,s){let a,o=s,c=-1/0,{x:l,y:h}=r;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let p=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(p<=l&&p>c&&(c=p,a=o.x<o.next.x?o:o.next,p===l))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,u=a.x,m=a.y,g,v=1/0;o=a;do l>=o.x&&o.x>=u&&l!==o.x&&vi(h<m?l:c,h,u,m,h<m?c:l,h,o.x,o.y)&&(g=Math.abs(h-o.y)/(l-o.x),Hi(o,r)&&(g<v||g===v&&(o.x>a.x||o.x===a.x&&Th(a,o)))&&(a=o,v=g)),o=o.next;while(o!==d);return a}(e,t);if(!n)return t;let i=rl(n,e);return qn(i,i.next),qn(n,n.next)}function Th(e,t){return Ke(e.prev,e,t.prev)<0&&Ke(t.next,e,e.next)<0}function Bs(e,t,n,i,r){return(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-i)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function wh(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function vi(e,t,n,i,r,s,a,o){return(r-a)*(t-o)>=(e-a)*(s-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function Eh(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(n,i){let r=n;do{if(r.i!==n.i&&r.next.i!==n.i&&r.i!==i.i&&r.next.i!==i.i&&il(r,r.next,n,i))return!0;r=r.next}while(r!==n);return!1}(e,t)&&(Hi(e,t)&&Hi(t,e)&&function(n,i){let r=n,s=!1,a=(n.x+i.x)/2,o=(n.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==n);return s}(e,t)&&(Ke(e.prev,e,t.prev)||Ke(e,t.prev,t))||jr(e,t)&&Ke(e.prev,e,e.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function jr(e,t){return e.x===t.x&&e.y===t.y}function il(e,t,n,i){let r=Cr(Ke(e,t,n)),s=Cr(Ke(e,t,i)),a=Cr(Ke(n,i,e)),o=Cr(Ke(n,i,t));return r!==s&&a!==o||(!(r!==0||!Rr(e,n,t))||(!(s!==0||!Rr(e,i,t))||(!(a!==0||!Rr(n,e,i))||!(o!==0||!Rr(n,t,i)))))}function Rr(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Cr(e){return e>0?1:e<0?-1:0}function Hi(e,t){return Ke(e.prev,e,e.next)<0?Ke(e,t,e.next)>=0&&Ke(e,e.prev,t)>=0:Ke(e,t,e.prev)<0||Ke(e,e.next,t)<0}function rl(e,t){let n=new zs(e.i,e.x,e.y),i=new zs(t.i,t.x,t.y),r=e.next,s=t.prev;return e.next=t,t.prev=e,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function xo(e,t,n,i){let r=new zs(e,t,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Gi(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function zs(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}class Pn{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return .5*n}static isClockWise(e){return Pn.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];yo(e),Mo(n,e);let s=e.length;t.forEach(yo);for(let o=0;o<t.length;o++)i.push(s),s+=t[o].length,Mo(n,t[o]);let a=vh(n,i);for(let o=0;o<a.length;o+=3)r.push(a.slice(o,o+3));return r}}function yo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Mo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class Nn extends $e{constructor(e=new Dn([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,o=e.length;a<o;a++)s(e[a]);function s(a){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:u-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Ah,_,f,T,I,A,U=!1;p&&(_=p.getSpacedPoints(l),U=!0,d=!1,f=p.computeFrenetFrames(l,!1),T=new b,I=new b,A=new b),d||(v=0,u=0,m=0,g=0);let q=a.extractPoints(c),{shape:D,holes:B}=q;if(!Pn.isClockWise(D)){D=D.reverse();for(let w=0,C=B.length;w<C;w++){let E=B[w];Pn.isClockWise(E)&&(B[w]=E.reverse())}}let W=Pn.triangulateShape(D,B),H=D;for(let w=0,C=B.length;w<C;w++){let E=B[w];D=D.concat(E)}function Z(w,C,E){return C||console.error("THREE.ExtrudeGeometry: vec does not exist"),w.clone().addScaledVector(C,E)}let G=D.length,K=W.length;function Q(w,C,E){let L,y,P,N=w.x-C.x,j=w.y-C.y,V=E.x-w.x,z=E.y-w.y,ee=N*N+j*j,oe=N*z-j*V;if(Math.abs(oe)>Number.EPSILON){let ue=Math.sqrt(ee),fe=Math.sqrt(V*V+z*z),Se=C.x-j/ue,be=C.y+N/ue,xe=((E.x-z/fe-Se)*z-(E.y+V/fe-be)*V)/(N*z-j*V);L=Se+N*xe-w.x,y=be+j*xe-w.y;let Ee=L*L+y*y;if(Ee<=2)return new ae(L,y);P=Math.sqrt(Ee/2)}else{let ue=!1;N>Number.EPSILON?V>Number.EPSILON&&(ue=!0):N<-Number.EPSILON?V<-Number.EPSILON&&(ue=!0):Math.sign(j)===Math.sign(z)&&(ue=!0),ue?(L=-j,y=N,P=Math.sqrt(ee)):(L=N,y=j,P=Math.sqrt(ee/2))}return new ae(L/P,y/P)}let re=[];for(let w=0,C=H.length,E=C-1,L=w+1;w<C;w++,E++,L++)E===C&&(E=0),L===C&&(L=0),re[w]=Q(H[w],H[E],H[L]);let O=[],he,ie=re.concat();for(let w=0,C=B.length;w<C;w++){let E=B[w];he=[];for(let L=0,y=E.length,P=y-1,N=L+1;L<y;L++,P++,N++)P===y&&(P=0),N===y&&(N=0),he[L]=Q(E[L],E[P],E[N]);O.push(he),ie=ie.concat(he)}for(let w=0;w<v;w++){let C=w/v,E=u*Math.cos(C*Math.PI/2),L=m*Math.sin(C*Math.PI/2)+g;for(let y=0,P=H.length;y<P;y++){let N=Z(H[y],re[y],L);ge(N.x,N.y,-E)}for(let y=0,P=B.length;y<P;y++){let N=B[y];he=O[y];for(let j=0,V=N.length;j<V;j++){let z=Z(N[j],he[j],L);ge(z.x,z.y,-E)}}}let le=m+g;for(let w=0;w<G;w++){let C=d?Z(D[w],ie[w],le):D[w];U?(I.copy(f.normals[0]).multiplyScalar(C.x),T.copy(f.binormals[0]).multiplyScalar(C.y),A.copy(_[0]).add(I).add(T),ge(A.x,A.y,A.z)):ge(C.x,C.y,0)}for(let w=1;w<=l;w++)for(let C=0;C<G;C++){let E=d?Z(D[C],ie[C],le):D[C];U?(I.copy(f.normals[w]).multiplyScalar(E.x),T.copy(f.binormals[w]).multiplyScalar(E.y),A.copy(_[w]).add(I).add(T),ge(A.x,A.y,A.z)):ge(E.x,E.y,h/l*w)}for(let w=v-1;w>=0;w--){let C=w/v,E=u*Math.cos(C*Math.PI/2),L=m*Math.sin(C*Math.PI/2)+g;for(let y=0,P=H.length;y<P;y++){let N=Z(H[y],re[y],L);ge(N.x,N.y,h+E)}for(let y=0,P=B.length;y<P;y++){let N=B[y];he=O[y];for(let j=0,V=N.length;j<V;j++){let z=Z(N[j],he[j],L);U?ge(z.x,z.y+_[l-1].y,_[l-1].x+E):ge(z.x,z.y,h+E)}}}function pe(w,C){let E=w.length;for(;--E>=0;){let L=E,y=E-1;y<0&&(y=w.length-1);for(let P=0,N=l+2*v;P<N;P++){let j=G*P,V=G*(P+1);te(C+L+j,C+y+j,C+y+V,C+L+V)}}}function ge(w,C,E){o.push(w),o.push(C),o.push(E)}function Me(w,C,E){R(w),R(C),R(E);let L=i.length/3,y=x.generateTopUV(n,i,L-3,L-2,L-1);S(y[0]),S(y[1]),S(y[2])}function te(w,C,E,L){R(w),R(C),R(L),R(C),R(E),R(L);let y=i.length/3,P=x.generateSideWallUV(n,i,y-6,y-3,y-2,y-1);S(P[0]),S(P[1]),S(P[3]),S(P[1]),S(P[2]),S(P[3])}function R(w){i.push(o[3*w+0]),i.push(o[3*w+1]),i.push(o[3*w+2])}function S(w){r.push(w.x),r.push(w.y)}(function(){let w=i.length/3;if(d){let C=0,E=G*C;for(let L=0;L<K;L++){let y=W[L];Me(y[2]+E,y[1]+E,y[0]+E)}C=l+2*v,E=G*C;for(let L=0;L<K;L++){let y=W[L];Me(y[0]+E,y[1]+E,y[2]+E)}}else{for(let C=0;C<K;C++){let E=W[C];Me(E[2],E[1],E[0])}for(let C=0;C<K;C++){let E=W[C];Me(E[0]+G*l,E[1]+G*l,E[2]+G*l)}}n.addGroup(w,i.length/3-w,0)})(),function(){let w=i.length/3,C=0;pe(H,C),C+=H.length;for(let E=0,L=B.length;E<L;E++){let y=B[E];pe(y,C),C+=y.length}n.addGroup(w,i.length/3-w,1)}()}this.setAttribute("position",new Re(i,3)),this.setAttribute("uv",new Re(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Nr[i.type]().fromJSON(i)),new Nn(n,e.options)}}var Ah={generateTopUV:function(e,t,n,i,r){let s=t[3*n],a=t[3*n+1],o=t[3*i],c=t[3*i+1],l=t[3*r],h=t[3*r+1];return[new ae(s,a),new ae(o,c),new ae(l,h)]},generateSideWallUV:function(e,t,n,i,r,s){let a=t[3*n],o=t[3*n+1],c=t[3*n+2],l=t[3*i],h=t[3*i+1],d=t[3*i+2],u=t[3*r],m=t[3*r+1],g=t[3*r+2],v=t[3*s],p=t[3*s+1],x=t[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new ae(a,1-c),new ae(l,1-d),new ae(u,1-g),new ae(v,1-x)]:[new ae(o,1-c),new ae(h,1-d),new ae(m,1-g),new ae(p,1-x)]}};class aa extends $n{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new aa(e.radius,e.detail)}}class oa extends $n{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new oa(e.radius,e.detail)}}class la extends $e{constructor(e=.5,t=1,n=32,i=1,r=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:s},n=Math.max(3,n);let a=[],o=[],c=[],l=[],h=e,d=(t-e)/(i=Math.max(1,i)),u=new b,m=new ae;for(let g=0;g<=i;g++){for(let v=0;v<=n;v++){let p=r+v/n*s;u.x=h*Math.cos(p),u.y=h*Math.sin(p),o.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/t+1)/2,m.y=(u.y/t+1)/2,l.push(m.x,m.y)}h+=d}for(let g=0;g<i;g++){let v=g*(n+1);for(let p=0;p<n;p++){let x=p+v,_=x,f=x+n+1,T=x+n+2,I=x+1;a.push(_,f,I),a.push(f,T,I)}}this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new la(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Qn extends $e{constructor(e=new Dn([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],s=[],a=0,o=0;if(Array.isArray(e)===!1)c(e);else for(let l=0;l<e.length;l++)c(e[l]),this.addGroup(a,o,l),a+=o,o=0;function c(l){let h=i.length/3,d=l.extractPoints(t),{shape:u,holes:m}=d;Pn.isClockWise(u)===!1&&(u=u.reverse());for(let v=0,p=m.length;v<p;v++){let x=m[v];Pn.isClockWise(x)===!0&&(m[v]=x.reverse())}let g=Pn.triangulateShape(u,m);for(let v=0,p=m.length;v<p;v++){let x=m[v];u=u.concat(x)}for(let v=0,p=u.length;v<p;v++){let x=u[v];i.push(x.x,x.y,0),r.push(0,0,1),s.push(x.x,x.y)}for(let v=0,p=g.length;v<p;v++){let x=g[v],_=x[0]+h,f=x[1]+h,T=x[2]+h;n.push(_,f,T),o+=3}}this.setIndex(n),this.setAttribute("position",new Re(i,3)),this.setAttribute("normal",new Re(r,3)),this.setAttribute("uv",new Re(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n}(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let s=t[e.shapes[i]];n.push(s)}return new Qn(n,e.curveSegments)}}class ca extends $e{constructor(e=1,t=32,n=16,i=0,r=2*Math.PI,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(s+a,Math.PI),c=0,l=[],h=new b,d=new b,u=[],m=[],g=[],v=[];for(let p=0;p<=n;p++){let x=[],_=p/n,f=0;p===0&&s===0?f=.5/t:p===n&&o===Math.PI&&(f=-.5/t);for(let T=0;T<=t;T++){let I=T/t;h.x=-e*Math.cos(i+I*r)*Math.sin(s+_*a),h.y=e*Math.cos(s+_*a),h.z=e*Math.sin(i+I*r)*Math.sin(s+_*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),v.push(I+f,1-_),x.push(c++)}l.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let _=l[p][x+1],f=l[p][x],T=l[p+1][x],I=l[p+1][x+1];(p!==0||s>0)&&u.push(_,f,I),(p!==n-1||o<Math.PI)&&u.push(f,T,I)}this.setIndex(u),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(g,3)),this.setAttribute("uv",new Re(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ca(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ha extends $n{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ha(e.radius,e.detail)}}class ua extends $e{constructor(e=1,t=.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let s=[],a=[],o=[],c=[],l=new b,h=new b,d=new b;for(let u=0;u<=n;u++)for(let m=0;m<=i;m++){let g=m/i*r,v=u/n*Math.PI*2;h.x=(e+t*Math.cos(v))*Math.cos(g),h.y=(e+t*Math.cos(v))*Math.sin(g),h.z=t*Math.sin(v),a.push(h.x,h.y,h.z),l.x=e*Math.cos(g),l.y=e*Math.sin(g),d.subVectors(h,l).normalize(),o.push(d.x,d.y,d.z),c.push(m/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=i;m++){let g=(i+1)*u+m-1,v=(i+1)*(u-1)+m-1,p=(i+1)*(u-1)+m,x=(i+1)*u+m;s.push(g,v,x),s.push(v,p,x)}this.setIndex(s),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ua(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class da extends $e{constructor(e=1,t=.4,n=64,i=8,r=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new b,d=new b,u=new b,m=new b,g=new b,v=new b,p=new b;for(let _=0;_<=n;++_){let f=_/n*r*Math.PI*2;x(f,r,s,e,u),x(f+.01,r,s,e,m),v.subVectors(m,u),p.addVectors(m,u),g.crossVectors(v,p),p.crossVectors(g,v),g.normalize(),p.normalize();for(let T=0;T<=i;++T){let I=T/i*Math.PI*2,A=-t*Math.cos(I),U=t*Math.sin(I);h.x=u.x+(A*p.x+U*g.x),h.y=u.y+(A*p.y+U*g.y),h.z=u.z+(A*p.z+U*g.z),o.push(h.x,h.y,h.z),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(_/n),l.push(T/i)}}for(let _=1;_<=n;_++)for(let f=1;f<=i;f++){let T=(i+1)*(_-1)+(f-1),I=(i+1)*_+(f-1),A=(i+1)*_+f,U=(i+1)*(_-1)+f;a.push(T,I,U),a.push(I,A,U)}function x(_,f,T,I,A){let U=Math.cos(_),q=Math.sin(_),D=T/f*_,B=Math.cos(D);A.x=I*(2+B)*.5*U,A.y=I*(2+B)*q*.5,A.z=I*Math.sin(D)*.5}this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class Jn extends $e{constructor(e=new ea(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let s=e.computeFrenetFrames(t,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let a=new b,o=new b,c=new ae,l=new b,h=[],d=[],u=[],m=[];function g(v){l=e.getPointAt(v/t,l);let p=s.normals[v],x=s.binormals[v];for(let _=0;_<=i;_++){let f=_/i*Math.PI*2,T=Math.sin(f),I=-Math.cos(f);o.x=I*p.x+T*x.x,o.y=I*p.y+T*x.y,o.z=I*p.z+T*x.z,o.normalize(),d.push(o.x,o.y,o.z),a.x=l.x+n*o.x,a.y=l.y+n*o.y,a.z=l.z+n*o.z,h.push(a.x,a.y,a.z)}}(function(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),function(){for(let v=0;v<=t;v++)for(let p=0;p<=i;p++)c.x=v/t,c.y=p/i,u.push(c.x,c.y)}(),function(){for(let v=1;v<=t;v++)for(let p=1;p<=i;p++){let x=(i+1)*(v-1)+(p-1),_=(i+1)*v+(p-1),f=(i+1)*v+p,T=(i+1)*(v-1)+p;m.push(x,_,T),m.push(_,f,T)}}()})(),this.setIndex(m),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Jn(new Nr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class sl extends $e{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new b,r=new b;if(e.index!==null){let s=e.attributes.position,{index:a,groups:o}=e;o.length===0&&(o=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,l=o.length;c<l;++c){let h=o[c],d=h.start;for(let u=d,m=d+h.count;u<m;u+=3)for(let g=0;g<3;g++){let v=a.getX(u+g),p=a.getX(u+(g+1)%3);i.fromBufferAttribute(s,v),r.fromBufferAttribute(s,p),So(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let s=e.attributes.position;for(let a=0,o=s.count/3;a<o;a++)for(let c=0;c<3;c++){let l=3*a+c,h=3*a+(c+1)%3;i.fromBufferAttribute(s,l),r.fromBufferAttribute(s,h),So(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Re(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function So(e,t,n){let i=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,r=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return n.has(i)!==!0&&n.has(r)!==!0&&(n.add(i),n.add(r),!0)}var Pu=Object.freeze({__proto__:null,BoxGeometry:Ot,CapsuleGeometry:na,CircleGeometry:ia,ConeGeometry:ra,CylinderGeometry:tn,DodecahedronGeometry:sa,EdgesGeometry:nl,ExtrudeGeometry:Nn,IcosahedronGeometry:aa,LatheGeometry:Xr,OctahedronGeometry:oa,PlaneGeometry:xn,PolyhedronGeometry:$n,RingGeometry:la,ShapeGeometry:Qn,SphereGeometry:ca,TetrahedronGeometry:ha,TorusGeometry:ua,TorusKnotGeometry:da,TubeGeometry:Jn,WireframeGeometry:sl});class Yi extends Un{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new Pe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class nn extends Un{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zi extends nn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function Pr(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Rh(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class $i{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];t:{e:{let s;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}s=t.length;break n}if(e>=r)break t;{let a=t[1];e<a&&(n=2,r=a);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=r,r=t[--n-1],e>=r)break e}s=n,n=0}}for(;n<s;){let a=n+s>>>1;e<t[a]?s=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let s=0;s!==i;++s)t[s]=n[r+s];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class al extends $i{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,s=e+1,a=i[r],o=i[s];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,a=2*t-n;break;case 2402:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,o=2*n-t;break;case 2402:s=1,o=n+i[1]-i[0];break;default:s=e-1,o=t}let c=.5*(n-t),l=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(o-n),this._offsetPrev=r*l,this._offsetNext=s*l}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),g=m*m,v=g*m,p=-d*v+2*d*g-d*m,x=(1+d)*v+(-1.5-2*d)*g+(-.5+d)*m+1,_=(-1-u)*v+(1.5+u)*g+.5*m,f=u*v-u*g;for(let T=0;T!==a;++T)r[T]=p*s[l+T]+x*s[c+T]+_*s[o+T]+f*s[h+T];return r}}class ol extends $i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=(n-t)/(i-t),h=1-l;for(let d=0;d!==a;++d)r[d]=s[c+d]*h+s[o+d]*l;return r}}class ll extends $i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Jt{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pr(t,this.TimeBufferType),this.values=Pr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pr(e.times,Array),values:Pr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,s=i-1;for(;r!==i&&n[r]<e;)++r;for(;s!==-1&&n[s]>t;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let a=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*a,s*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let a=0;a!==r;a++){let o=n[a];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(s!==null&&s>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,s),e=!1;break}s=o}if(i!==void 0&&Rh(i))for(let a=0,o=i.length;a!==o;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,r=e.length-1,s=1;for(let a=1;a<r;++a){let o=!1,c=e[a];if(c!==e[a+1]&&(a!==1||c!==e[0]))if(i)o=!0;else{let l=a*n,h=l-n,d=l+n;for(let u=0;u!==n;++u){let m=t[l+u];if(m!==t[h+u]||m!==t[d+u]){o=!0;break}}}if(o){if(a!==s){e[s]=e[a];let l=a*n,h=s*n;for(let d=0;d!==n;++d)t[h+d]=t[l+d]}++s}}if(r>0){e[s]=e[r];for(let a=r*n,o=s*n,c=0;c!==n;++c)t[o+c]=t[a+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}}Jt.prototype.TimeBufferType=Float32Array,Jt.prototype.ValueBufferType=Float32Array,Jt.prototype.DefaultInterpolation=2301;class fi extends Jt{constructor(e,t,n){super(e,t,n)}}fi.prototype.ValueTypeName="bool",fi.prototype.ValueBufferType=Array,fi.prototype.DefaultInterpolation=2300,fi.prototype.InterpolantFactoryMethodLinear=void 0,fi.prototype.InterpolantFactoryMethodSmooth=void 0;class cl extends Jt{}cl.prototype.ValueTypeName="color";class hl extends Jt{}hl.prototype.ValueTypeName="number";class ul extends $i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),c=e*a;for(let l=c+a;c!==l;c+=4)gn.slerpFlat(r,0,s,c-a,s,c,o);return r}}class ks extends Jt{InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}}ks.prototype.ValueTypeName="quaternion",ks.prototype.InterpolantFactoryMethodSmooth=void 0;class gi extends Jt{constructor(e,t,n){super(e,t,n)}}gi.prototype.ValueTypeName="string",gi.prototype.ValueBufferType=Array,gi.prototype.DefaultInterpolation=2300,gi.prototype.InterpolantFactoryMethodLinear=void 0,gi.prototype.InterpolantFactoryMethodSmooth=void 0;class dl extends Jt{}dl.prototype.ValueTypeName="vector";var bo={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};class pl{constructor(e,t,n){let i=this,r,s=!1,a=0,o=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(l){o++,s===!1&&i.onStart!==void 0&&i.onStart(l,a,o),s=!0},this.itemEnd=function(l){a++,i.onProgress!==void 0&&i.onProgress(l,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return r?r(l):l},this.setURLModifier=function(l){return r=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,d=c.length;h<d;h+=2){let u=c[h],m=c[h+1];if(u.global&&(u.lastIndex=0),u.test(l))return m}return null}}}var Ch=new pl;class qr{constructor(e){this.manager=e!==void 0?e:Ch,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}qr.DEFAULT_MATERIAL_NAME="__DEFAULT";class ml extends qr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,s=bo.get(e);if(s!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0),s;let a=ki("img");function o(){l(),bo.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){l(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function l(){a.removeEventListener("load",o,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",o,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Qi extends qr{constructor(e){super(e)}load(e,t,n,i){let r=new At,s=new ml(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class pa extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}var Us=new Ne,To=new b,wo=new b;class ma{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;To.setFromMatrixPosition(e.matrixWorld),t.position.copy(To),wo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wo),t.updateMatrixWorld(),Us.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Us),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Us)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Eo=new Ne,Ni=new b,Ds=new b;class fl extends ma{constructor(){super(new _t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new b(1,0,0),new b(-1,0,0),new b(0,0,1),new b(0,0,-1),new b(0,1,0),new b(0,-1,0)],this._cubeUps=[new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,0,1),new b(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ni.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ni),Ds.copy(n.position),Ds.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ds),n.updateMatrixWorld(),i.makeTranslation(-Ni.x,-Ni.y,-Ni.z),Eo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eo)}}class Ji extends pa{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fl}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class gl extends ma{constructor(){super(new qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ki extends pa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new gl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}var Iu=new Ne,Lu=new Ne,Uu=new Ne;var Du=new b,Nu=new gn,Ou=new b,Fu=new b;var Bu=new b,zu=new gn,ku=new b,Vu=new b;var fa="\\[\\]\\.:\\/",Ph=new RegExp("["+fa+"]","g"),Ns="[^"+fa+"]",Ih="[^"+fa.replace("\\.","")+"]",Lh=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Ns)+/(WCOD+)?/.source.replace("WCOD",Ih)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ns)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ns)+"$"),Uh=["material","materials","bones","map"];class qe{constructor(e,t,n){this.path=t,this.parsedPath=n||qe.parseTrackName(t),this.node=qe.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new qe.Composite(e,t,n):new qe(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ph,"")}static parseTrackName(e){let t=Lh.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Uh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let s=0;s<r.length;s++){let a=r[s];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:r}=t;if(e||(e=qe.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[i];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}qe.Composite=class{constructor(e,t,n){let i=n||qe.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray],qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hu=new Float32Array(1);var Gu=new Ne;var Wu=new ae;var Xu=new b,ju=new b;var qu=new b;var Yu=new b,Zu=new Ne,$u=new Ne;var Qu=new b,Ju=new Pe,Ku=new Pe;var ed=new b,td=new b,nd=new b;var id=new b,rd=new Hr;var sd=new vn;var ad=new b;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");class va extends Zn{constructor(){super();let e=new Ot;e.deleteAttribute("uv");let t=new nn({side:Fr}),n=new nn,i=new Ji(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Ge(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let s=new Ge(e,n);s.position.set(-10.906,2.009,1.846),s.rotation.set(0,-.195,0),s.scale.set(2.328,7.905,4.651),this.add(s);let a=new Ge(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let o=new Ge(e,n);o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),this.add(o);let c=new Ge(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let l=new Ge(e,n);l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),this.add(l);let h=new Ge(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let d=new Ge(e,Ti(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let u=new Ge(e,Ti(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let m=new Ge(e,Ti(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let g=new Ge(e,Ti(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let v=new Ge(e,Ti(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let p=new Ge(e,Ti(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse((t)=>{if(t.isMesh)e.add(t.geometry),e.add(t.material)});for(let t of e)t.dispose()}}function Ti(e){let t=new en;return t.color.setScalar(e),t}var gt={frame:[[[[11.1,72.3],[13.1,72.4],[13.5,72.2],[13.6,71.7],[13.5,71.3],[13.6,69.9],[13.5,69.1],[13,68.7],[12.3,68.7],[11.7,69.4],[11.4,69.4],[10.3,69.3],[9.3,68.9],[8.7,68.1],[8.3,66],[8.6,64.7],[9.5,63.9],[10.3,63.7],[10.7,63.8],[11.2,63.7],[11.7,63.9],[12,64.7],[12.5,65],[13.2,64.8],[13.6,63.9],[13.7,58.4],[13.2,56.7],[12.5,52.5],[12.4,51.4],[12,49.5],[11.9,48.5],[11.7,47.9],[11.7,47],[11.9,46.3],[12.6,45.6],[13.3,45.4],[14.3,45.6],[16.8,46.7],[17.4,46.9],[17.8,47.2],[18.4,47.3],[20.2,48.2],[21.2,48.5],[28,48.3],[29.1,48],[30.6,48.1],[31.1,48.3],[31.5,48.2],[31.9,48.5],[32.4,48.2],[33,48.2],[33.3,47.7],[33.2,46.7],[32.9,46.5],[32.3,46.5],[32.1,46.1],[32,44],[32.4,43.2],[40.3,43.1],[40.8,43.6],[40.8,46],[40.5,46.5],[39.9,46.5],[39.5,46.7],[39.5,47.9],[39.7,48.1],[41.8,48.1],[42.5,48.2],[43,48.5],[44.7,48.3],[53.2,48.3],[53.9,48.5],[54.6,48.3],[55.4,48.5],[57.2,48.3],[58.3,48.5],[59.2,49.3],[59.3,49.7],[59.2,50.4],[58.3,50.5],[57.9,51],[57.9,51.9],[58.1,52.7],[58.5,53.3],[58.8,53.5],[69,53.6],[69.7,53.2],[70.2,52.1],[70.4,47.6],[70.2,43.7],[70.2,.6],[70.4,.1],[70.1,-.2],[69.4,0],[67.1,0],[66.7,.3],[66.7,2.9],[67.1,3.6],[67.1,4.8],[67.1,6.9],[67,7.2],[66.2,7.5],[62.5,7.4],[62,7],[61.8,6.2],[60.7,1.9],[60.2,.2],[59.8,0],[58.4,0],[58,.2],[57.9,.7],[59.1,4.7],[59.1,5.4],[59,5.8],[58.3,6],[56.2,6],[55.4,5.8],[54.7,6],[53.9,5.8],[53.2,6],[47.3,6],[46.5,5.8],[45.7,5.8],[44.7,6],[27.5,6],[25.7,5.8],[24.7,6],[19.6,6],[18.1,5.8],[17.3,6],[16.6,5.9],[16,6],[13.1,6],[11.8,5.7],[11,3.4],[10.4,.8],[10.1,.1],[9.8,0],[6.3,0],[6.1,.1],[5.9,.3],[6,2.1],[6.3,2.4],[7.1,2.2],[7.9,2.3],[8.4,2.7],[9.1,4.7],[9.5,7.1],[9.4,7.3],[8.3,7.5],[3.9,7.5],[3,7.3],[2.9,7],[2.9,3.7],[3.2,3],[3.1,.1],[2.7,0],[-.3,-.1],[-.2,64.7],[.4,65.8],[.8,66.2],[1.9,66.8],[2.8,67.7],[3.3,67.8],[4.4,68.6],[7.5,70.9],[8.8,71.6],[9.7,71.7],[10.7,72]],[[21.2,45.4],[18.7,44.3],[18.2,43.9],[18.1,43.5],[18.1,36.4],[18.5,35.5],[18.5,35.2],[18.1,34.5],[18.1,17.7],[18.5,16.8],[18.5,16.5],[18.1,16.3],[18.1,16],[18.1,9.1],[18.9,8.9],[24.7,8.9],[25.2,9],[26,9.4],[27.1,8.9],[45.1,8.9],[45.4,9],[46.1,9.4],[46.7,9],[47.1,8.9],[53.2,8.9],[53.9,9.1],[54.1,10.3],[54.1,15.7],[53.9,16.4],[53.5,16.9],[53.9,17.4],[54.1,18.1],[54.1,34.3],[53.9,35],[53.5,35.5],[53.9,36],[54.1,36.7],[54.1,44.5],[53.9,45.3],[44,45.3],[43.7,45],[43.6,42.5],[42.9,41.2],[41.8,40.5],[41,40.2],[31.7,40.2],[30.8,40.6],[30.2,41],[29.4,42],[29.1,42.9],[29.1,44.9],[28.9,45.3]],[[16.1,43.1],[14.7,42.6],[14.2,42],[13.9,40.3],[13.4,38.9],[10.5,26.1],[10.4,11],[10.6,10.3],[11.7,9.6],[12.3,9],[12.7,8.9],[15.8,8.9],[16.4,9],[16.6,9.2],[16.6,42.8],[16.5,43.1]],[[3.4,51.9],[3.2,51.5],[3.2,27.1],[3.4,26.9],[3.8,26.8],[8.9,26.8],[9.5,27.4],[9.6,28.3],[10,29.5],[12.7,41.1],[12.7,42.3],[12.1,42.6],[11.5,42.8],[10.4,43.5],[9.2,44.9],[8.6,46.6],[8.6,47.6],[8.8,48.4],[8.6,49],[4.4,51.6],[3.8,51.9]],[[61.2,25.5],[60.6,25.3],[60.4,24.7],[60.4,10.8],[60.5,10.2],[60.7,10.1],[61.9,10.4],[65.9,10.4],[66.6,10.5],[66.9,11.2],[66.8,25.2],[66.2,25.5]],[[60.7,42.4],[60.5,42.2],[60.4,40.4],[60.4,27.7],[60.6,26.9],[61.2,26.8],[66.6,26.9],[66.9,27.3],[66.9,30.7],[66.8,42.3],[66.7,42.4],[66.4,42.2],[66.4,40.9],[66.1,40.5],[65.1,40.6],[64.9,42.2],[64.5,42.4],[63.3,42.3],[63.1,40.8],[62.8,40.5],[62.4,40.6],[62.1,40.5],[61.7,40.9],[61.7,42.1],[61.4,42.4]],[[3.9,25.5],[3.3,25.3],[3.2,25],[3.2,10.7],[3.7,10.4],[8.5,10.4],[8.9,10.6],[9.1,11],[9,25.2],[8.2,25.6]],[[5.5,65.3],[3.5,64.1],[3.2,63.6],[3.2,54],[4,53.2],[8.5,50.7],[9,50.7],[9.2,50.9],[9.6,52.1],[9.6,53.1],[10,54.9],[10.1,55.8],[10.8,59.3],[10.8,60.7],[10.4,61.2],[8.7,61.5],[7.5,62.3],[6.7,63.2],[6.4,63.8],[6.2,64.5],[6.1,65.2]],[[55.6,45.4],[55.5,45.2],[55.4,44.9],[55.4,27.3],[55.6,26.9],[56,26.8],[58.5,26.8],[58.8,26.9],[59.1,27.3],[59.1,28.1],[59,43.4],[57.9,45.3]],[[56.2,25.5],[55.5,25.3],[55.4,24.9],[55.4,9.3],[55.6,9],[55.9,8.9],[58.4,8.9],[58.9,9.1],[59.1,9.6],[59.1,25.1],[59,25.3],[58.4,25.5]],[[63.9,51.9],[63.5,51.6],[63.2,50.5],[63.2,49.7],[62.7,48.1],[62.7,47.3],[62.5,46.9],[62.6,46.2],[62.3,45.9],[61.8,45.9],[61.1,47],[61,46.7],[61,46],[61.5,45.5],[62,45.3],[65.5,45.3],[66.4,45.6],[66.7,45.9],[67.1,46.7],[67.1,49],[66.7,49.5],[66.4,49.4],[66.4,48.2],[66.8,47.4],[66.8,46.8],[66.3,45.9],[66,45.9],[65.6,46],[65.5,46.3],[65.6,46.9],[64.7,51.5],[64.3,51.9]]]],sash:[[[[29.2,130.5],[30.3,130.4],[30.7,129.7],[30.6,126.7],[30.3,126.5],[29.2,126.5],[28.7,127.5],[28.5,127.6],[27.9,127.5],[26.4,127],[25.8,126.4],[25.5,125.7],[25.4,124],[25.7,122.7],[26.6,121.9],[28.6,121.9],[28.8,122],[29,122.8],[29.3,123],[30.1,123],[30.5,122.6],[30.4,122],[30.8,121.5],[30.6,120.5],[30.7,120.1],[30.7,116.8],[29.6,110.9],[29.5,109.8],[29.3,109.3],[29.3,108.9],[29.7,108.7],[29.8,108.4],[29.6,108.1],[29.1,107.9],[28.7,105.4],[28.9,104.3],[29.6,103.7],[30.4,103.5],[30.9,103.8],[31.3,103.7],[31.9,103.9],[33.2,104.7],[34.2,104.9],[34.8,105.3],[38.1,106.5],[44.4,106.5],[45,106.7],[45.5,106.5],[47,106.7],[47.4,106.5],[48.5,106.5],[58.6,106.5],[59,106.7],[59.4,106.5],[59.8,106.7],[60.4,106.5],[61,106.7],[61.5,106.5],[65.1,106.5],[72.4,106.5],[73.2,106.8],[73.8,106.5],[75.6,106.7],[76.4,107.7],[76.3,108.5],[76,108.5],[75.4,108.3],[74.8,109.1],[74.9,110.2],[75.3,110.6],[74.7,111.1],[73.7,111.5],[72.5,112.3],[71.8,113],[71.2,114.2],[71.5,114.9],[71.5,118.7],[71.3,119.6],[71.4,121.2],[71.3,121.7],[71.4,122.3],[71.3,122.7],[71.7,123.1],[72.7,123.3],[73.2,122.9],[73.3,122],[73.7,121.8],[74.3,121.7],[75.5,122],[76.2,122.4],[78,124.1],[78.1,124.6],[77.2,126.3],[76.6,126.9],[76.2,127.3],[74,128],[73.6,128],[73.3,127.8],[73.2,126.5],[73,126.1],[72.4,126.1],[71.5,126.4],[71.3,126.8],[71.4,127.3],[71.3,128],[71.4,128.5],[71.3,130],[71.7,130.4],[74,130.4],[74.4,130],[76.8,129.4],[78.2,128.4],[78.6,127.8],[81.3,123.2],[84,119.5],[86.2,117],[87,116.4],[87.3,115.4],[87.4,114.3],[87.3,113.8],[87.3,110.8],[87.5,110.3],[87.3,109.8],[87.3,61],[87.3,44.1],[86.9,43.9],[86,44],[83.8,43.9],[81.9,44.1],[81,43.9],[77.9,44],[74.9,43.9],[73.7,44.1],[73.4,44.4],[73.4,48],[73.6,48.3],[74.8,48.5],[75.4,47.9],[75.4,47],[75.6,46.8],[77.8,46.8],[78.3,46.9],[78.6,47.4],[78.5,51.4],[78.2,52],[77.3,52.7],[75.5,52.6],[75.3,51.6],[74.9,51.1],[73.7,51.4],[73.4,51.7],[73.4,63.6],[73.2,64],[72.9,64.2],[66,64.2],[65.4,64],[65.1,64.5],[65.1,65.8],[64.9,66.5],[63.4,66.6],[63.1,66.8],[63.2,69.8],[63.7,73.4],[63.7,74.8],[63.3,75.6],[62.7,76],[57.7,76.1],[57.1,76.3],[56.5,76.1],[51.8,76.1],[51,75.7],[50.5,75],[50.5,74.3],[51.2,66.9],[50.9,66.6],[49.4,66.5],[49.3,64.7],[48.7,64],[48,64.2],[39.7,64.1],[39.3,63.8],[39.2,62.5],[38.7,62],[38.3,62],[37.9,62.3],[38,62.9],[37.7,63.7],[36.9,64.1],[36.1,65],[36.1,68.3],[36,68.5],[35.7,68.6],[35.1,68.5],[34.4,68.7],[33.6,68.5],[32.8,68.7],[28.6,68.7],[27.6,68.5],[26,68.5],[25.3,68.7],[21.5,68.7],[19.8,68.6],[19.6,68.5],[19.4,68],[18.6,66.2],[18.3,66.1],[17,66.2],[16.8,66.5],[16.8,68.2],[16.9,69.6],[16.9,123.1],[18.2,124.5],[21.7,126.8],[22.3,127.4],[24.8,129.2],[25.9,129.6],[27.6,130],[28,130.4]],[[39.2,103.5],[38,103.4],[35.6,102.3],[35.1,101.9],[35.1,96.9],[35.4,95.9],[35.1,95.2],[35.1,76.9],[35.4,76.3],[35.4,75.7],[35.1,74.9],[35.1,72],[35.3,71.7],[36.5,71.6],[37.3,71.3],[38.6,70.2],[39.3,68.6],[39.4,67.1],[45.8,67],[46.3,67.2],[46.9,68.5],[48,69.6],[47.9,70.7],[47.9,72.4],[47.6,73.6],[47.6,75.5],[47.9,76.4],[48.5,77.5],[49.2,78.2],[50.7,78.9],[53.5,79.1],[54.1,79.8],[54.8,81.1],[55.2,81.5],[55.9,81.6],[56.3,81.3],[56.4,79.7],[56.5,79.5],[57.8,79.5],[58,81.2],[58.3,81.5],[58.8,81.6],[59.5,81.1],[60.3,79.5],[60.8,79],[63.4,78.9],[65.2,78.1],[66.3,76.8],[66.6,75.8],[66.6,72.5],[66.3,71.4],[66.4,69.3],[67.5,68.1],[67.9,67.3],[68.2,67],[70.6,67],[70.9,67.1],[71,67.3],[71.1,72.9],[70.9,73.2],[70.5,73.6],[70.4,74],[70.6,74.4],[71,74.7],[71.1,75.5],[71.1,94.7],[71,95.2],[70.3,96],[71,96.8],[71.1,97.4],[71.1,102.7],[71,103.3],[70.2,103.5],[68,103.4],[67.6,103.1],[67.5,102.4],[67.1,102.2],[66.7,102.3],[66.3,103.3],[65.5,103.5],[53.5,103.5],[52.7,103.3],[52.4,102.4],[52,102.2],[51.6,102.5],[51.3,103.3],[50.4,103.5]],[[20.4,110],[20.3,109.8],[20.2,109.3],[20.3,85.3],[20.9,84.8],[25.4,84.9],[26.5,85.1],[26.9,85.8],[27.1,87.5],[29.6,98.3],[29.8,99.8],[29.8,100.3],[29.3,100.7],[28.8,100.8],[27.9,101.3],[26.8,102.2],[26.3,103],[25.7,104.8],[25.7,105.8],[25.9,106.7],[25.8,107],[21.4,109.7],[20.9,110]],[[33.1,101.2],[31.6,100.6],[31.3,100.3],[27.6,83.4],[27.4,81.9],[27.4,72.4],[27.6,71.7],[28.1,71.7],[33.3,71.7],[33.5,71.7],[33.7,71.9],[33.7,100.8],[33.6,101.2]],[[77.9,83.6],[77.6,83.4],[77.4,82.6],[77.5,67.6],[77.7,67.1],[78,67],[83.3,67],[83.8,67.2],[84,67.6],[83.9,83.3],[83.6,83.6],[83.2,83.7]],[[77.8,100.5],[77.6,100.4],[77.4,99.8],[77.5,85.4],[77.8,85],[78.1,84.9],[83.1,84.9],[83.5,85],[83.9,85.2],[84,85.4],[83.9,100.3],[83.4,100.5]],[[76.5,65.1],[76.3,64.7],[76.4,61.1],[76.8,60.9],[78.8,60.9],[79.2,60.5],[79.3,59.7],[78.9,59.1],[76.8,59],[76.4,58.8],[76.4,55.3],[76.6,55.1],[77.6,55],[78.5,54.7],[79.7,54],[80.3,53.2],[81,51.5],[81,47.9],[81.1,47.5],[81.5,47.3],[83.4,47.3],[83.9,47.7],[84,48.8],[83.9,54.2],[83.4,54.5],[82.2,54.7],[82,55.2],[82,55.9],[82.2,56.3],[83.3,56.3],[83.9,56.6],[83.9,58.5],[83.5,59],[81.8,59.1],[81.4,59.6],[81.3,59.9],[81.4,60.5],[81.8,60.8],[83.4,60.9],[83.9,61.3],[83.9,64.8],[83.3,65.1]],[[22.8,123.4],[22.4,123.4],[21.7,123],[20.7,122.2],[20.3,121.7],[20.3,112],[21,111.3],[25.3,108.9],[25.6,108.7],[26,108.8],[26.4,109.2],[27.2,114.3],[27.6,116],[27.7,118.8],[27.4,119.5],[26.3,119.5],[24.9,120.1],[24,121.1],[23.3,122.4],[23.1,123.1]],[[79.2,122.3],[77.4,120.6],[76.6,120.1],[75.9,119.8],[74,119.5],[73.6,119.3],[73.5,114.8],[74.2,113.7],[76,112.9],[79.5,112.9],[80.4,112.6],[81.1,112],[81.3,111.9],[83,112.8],[83.8,112.9],[84.8,112.7],[85.2,113.2],[85.2,114.9],[84.8,115.5],[83.4,117],[80.6,120.5],[80,121.6]],[[20.5,83.6],[20.3,83.4],[20.1,82.8],[20.1,72.5],[20.3,71.8],[20.6,71.7],[25.7,71.7],[26,71.8],[26.2,72.4],[26.1,83.3],[25.8,83.6],[25.5,83.7]],[[73.1,103.5],[72.6,103.3],[72.4,103],[72.5,85.3],[72.7,85],[73.1,84.9],[75.6,84.9],[76,85.2],[76.2,85.6],[76.1,101.4],[75.6,102.2],[75,103.3],[74.3,103.5]],[[73,83.6],[72.6,83.5],[72.4,83],[72.5,67.3],[72.9,67],[75.6,67],[76,67.2],[76.2,67.6],[76.1,83.2],[75.7,83.6]],[[82.9,107.8],[82.6,107.5],[82.3,106.5],[82.2,105.2],[81.6,104.5],[81,104],[80.3,103.7],[78.9,103.5],[79.3,103.3],[80.1,103.4],[82.8,103.5],[83.4,103.7],[83.9,104.2],[84.2,105.1],[84.2,106.9],[83.8,107.5],[83.3,107.8]],[[77,110.7],[76.9,110.6],[77.1,110.4],[78.8,110.4],[79.2,110.2],[79.3,106.3],[79.4,106.1],[79.7,106.1],[79.9,106.6],[80.5,108.8],[80.5,109.4],[80.2,110],[79.3,110.7]]]],steelF:[[[[20.5,44.5],[27.6,44.6],[28,44.4],[28.1,44.2],[28,43],[27.7,42.7],[21.3,42.7],[20.7,42.6],[20.5,42.4],[20.5,12.1],[20.6,11.7],[21.3,11.5],[49.1,11.4],[50.6,11.5],[51.2,11.8],[51.2,42.1],[50.9,42.6],[50.5,42.7],[44.5,42.8],[44.3,43],[44.3,43.8],[44.3,44.4],[44.8,44.6],[50.8,44.6],[51.8,44.3],[52.2,44.1],[52.9,43],[53,13.7],[52.9,11.3],[52.8,10.9],[52.3,10.3],[51.7,9.9],[50.7,9.7],[20.8,9.7],[20.2,9.8],[19.5,10.1],[18.7,11.5],[18.6,17.2],[18.7,18.7],[18.6,42.6],[19.3,44]]]],steelS:[[[[67.9,102],[68.8,101.9],[69.2,101.7],[70,100.9],[70.2,100.3],[70.2,67.9],[70.2,67.7],[69.9,67.6],[68.6,67.6],[68.3,67.9],[68.3,99.6],[68.3,99.9],[67.4,100.1],[65.9,99.9],[65.4,100.1],[63.6,100.1],[63.1,100],[62.6,100.1],[62.1,100],[61.6,100.1],[38.7,100.1],[37.9,99.9],[37.7,98.5],[37.7,75.7],[37.9,74.2],[38.1,74],[38.6,73.8],[46,73.8],[46.3,73.6],[46.3,72.3],[45.9,72],[37.8,72],[37,72.3],[36.3,72.8],[35.8,73.9],[35.7,99.9],[36.1,101.1],[36.7,101.6],[37.2,101.8],[38,102]]]],rubF:[[[[16.6,72.8],[16.9,72.6],[16.8,66.6],[16.4,66.6],[15.6,67.3],[15.1,67.1],[14.9,64.3],[14.7,63.9],[13.8,63.9],[13.2,64.8],[12.5,65],[12,64.7],[11.6,64],[10.9,63.9],[10.5,64],[10.4,64.6],[10.1,65.1],[10.1,69.2],[11.5,69.4],[12.2,68.7],[13.2,68.7],[13.5,69.1],[13.6,69.9],[13.5,72.5]]],[[[35.9,65.6],[36.1,65.5],[36.2,64.8],[36.9,64.1],[37.7,63.7],[38,62.8],[37.9,62.4],[38,62],[37.6,61.8],[37.4,62],[37.5,62.4],[37.2,62.8],[36.3,63.3],[36.1,62.2],[35.5,61.6],[35.5,54],[35.8,53],[36.5,52.1],[37.1,51.8],[40.1,50.9],[41.4,50.3],[42.8,48.6],[42.4,48.1],[39.6,48.1],[39.4,46.8],[39.7,46.6],[40.7,46.3],[40.8,45.4],[40.6,45],[39.9,45.2],[39.3,44.6],[38.8,44.4],[34,44.4],[32.9,45.1],[32.2,44.9],[32.2,46.3],[32.4,46.5],[33,46.5],[33.3,46.8],[33.3,47.8],[33,48.2],[32.4,48.2],[31.9,48.5],[31.4,48.2],[31.1,48.3],[30.6,48.1],[29,48],[28.2,48.5],[29.2,49.9],[30.9,51.1],[34.1,64.7],[34.8,65.3]],[[35.5,48.6],[35,48.2],[35.1,46.1],[35.7,45.7],[37.3,45.8],[37.6,46],[37.8,46.4],[37.7,48.4],[37.1,48.7]]]],rubS:[[[[33.7,130.9],[34.7,130.8],[34.8,129.9],[35.2,129.6],[36,129.8],[36.1,129.1],[36,128],[35.1,127.5],[35.1,126.4],[34.7,125.6],[34.7,124.3],[34.5,124.2],[34.2,124.9],[33.7,125],[33,124.7],[32.8,124.2],[34,122.9],[34.8,123.1],[35.8,123],[35.9,122.3],[35.2,121.9],[34.5,120.6],[33.6,120.7],[32.7,121.6],[32.1,121.8],[31.6,121.6],[31.3,120.9],[30.9,120.8],[30.6,121.7],[30.4,122],[30.5,122.7],[29.9,123],[29.1,122.9],[28.5,121.9],[27.6,122],[27.6,122.7],[27.1,123.5],[26.3,124.4],[25.5,124.4],[25.5,125.4],[25.7,125.5],[26.2,125.2],[26.6,125.4],[27.3,126.3],[26.8,127.1],[27.9,127.5],[28.7,127.5],[29.2,126.5],[30.5,126.6],[30.7,126.9],[30.6,127.3],[30.8,127.7],[30.8,129.6],[30.3,130.7],[31.1,130.6]],[[28.6,125.2],[28.2,124.9],[28.3,124.4],[29.6,124.2],[30.1,124.6],[30,125.1]],[[32.8,127.7],[32.1,127.2],[32,126.7],[32.4,126.3],[32.8,126.2],[33.5,126.5],[33.6,127],[33.4,127.4]]],[[[66.9,130.8],[71.4,130.5],[71.3,126.8],[71.6,126.4],[72.9,126.1],[73.2,126.5],[73.3,127.9],[74,128],[74.6,127.7],[74.3,126.9],[75.1,125.5],[75.1,124.2],[74.2,122.6],[74.5,121.8],[73.9,121.7],[73.3,122],[73.2,122.9],[72.8,123.3],[71.7,123.1],[71.3,122.8],[71.4,122.2],[71.3,121.7],[71.4,121.2],[71.3,120.2],[71,120],[69,120.2],[68.8,120.9],[67.4,121.5],[66.8,122.2],[66.9,123.2],[67.1,123.5],[68.1,122.8],[68.5,122.2],[69.6,122],[69.9,122.6],[69.9,127.5],[69.4,128.4],[68.7,128.9],[67.1,129.2],[66,129.7],[66,130.6]],[[72.2,125.2],[71.7,124.9],[71.8,124.4],[73.2,124.2],[73.6,124.6],[73.5,125.1]]],[[[22.2,130.6],[27.6,130.6],[27.8,130.4],[27.7,130],[26.9,129.9],[24.5,129.1],[24.1,129.9],[22.2,130.1],[22.1,130.3]]],[[[73,52.8],[73.3,52.6],[73.5,51.5],[74.8,51.1],[75.3,51.4],[75.6,52.6],[77.3,52.7],[77.6,52.4],[77.1,51.5],[77.8,50.2],[77.7,49.2],[76.8,47.6],[76.9,46.9],[75.5,46.9],[75.4,47.9],[74.9,48.5],[73.7,48.3],[73.3,47.8],[73.3,44],[70.8,43.9],[70.3,44.2],[70.3,49.9],[70.7,50],[71.5,49.1],[72,49.3],[72.1,49.8],[72.2,52.4],[72.3,52.7]]]]};var Kn=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),It=(e,t,n)=>e+(t-e)*n,Yr=(e)=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,_l=(e,t,n)=>Kn((e-t)/(n-t)),md=(e,t,n)=>Yr(_l(e,t,n)),fd=(e,t,n)=>1-Math.pow(1-_l(e,t,n),4),Qe=1300,lt=1400,Ft=260,vl=340,ei=31,yt=Qe/2+ei,xl=-Qe/2,rn=xl+ei,Dh=["white","goldoak","darknut","mahogany","anthracite"];function Nh(e,{mobile:t=!1,onLoad:n=()=>{}}={}){let i=new ji({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"});i.setPixelRatio(Math.min(window.devicePixelRatio,t?1.75:2)),i.toneMapping=zr,i.shadowMap.enabled=!0,i.shadowMap.type=Or;let r=new Zn;r.environment=new jn(i).fromScene(new va,.03).texture,r.environmentIntensity=.46;let s=new _t(28,1,.5,200),a=new Ki(16775924,2);a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.normalBias=.02,a.shadow.radius=5,r.add(a,a.target);let o=.01,c=new Vt;c.scale.setScalar(o),r.add(c);let l=new Qi,h={},d,u=new Promise((C)=>{d=C});Dh.forEach((C)=>{let E=()=>{if(C==="white")d();n()},L=l.load("/okna-almaty/assets/img/film-"+C+".webp",E,void 0,E);L.wrapS=L.wrapT=kr,L.colorSpace=Vr,L.anisotropy=8,h[C]=L});let m={mapB:{value:h.white},wipe:{value:0},gain:{value:1},gainB:{value:1}},g=new nn({map:h.white,roughness:.48});g.onBeforeCompile=(C)=>{Object.assign(C.uniforms,m),C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform sampler2D mapB; uniform float wipe, gain, gainB; float edgeW;`).replace("#include <map_fragment>",`
        float along = (vW.x + ${Qe.toFixed(1)} + vW.y) - wipe;
        float k = smoothstep(2.0, -2.0, along);
        diffuseColor.rgb *= mix(texture2D(map, vMapUv).rgb * gain, texture2D(mapB, vMapUv).rgb * gainB, k);
        edgeW = exp(-along * along / 90.0);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1.0, .93, .8) * edgeW * .55;`)};let v={white:.98,anthracite:1},p=(C,E,L=0,y={})=>new nn({color:C,roughness:E,metalness:L,...y}),x=p(1513754,.75),_=p(12831181,.28,.95),f=p(13775405,.5),T=p(14277596,.22,.9),I=p(3883332,.4,.5),A=p(14721068,.8),U=p(15132645,.5),q=p(14927992,.95),D=p(12170669,.95),B=p(2831158,.7),W=p(12109001,.35,.6),H=p(11186872,.35,.85),Z=()=>[new Zi({color:13888746,roughness:.02,transparent:!0,opacity:.16,envMapIntensity:1.6,depthWrite:!1}),p(7322030,.15,0,{transparent:!0,opacity:.9,emissive:2914928,emissiveIntensity:.25})],G=Z(),K=Z();K[0].emissive=new Pe(16754762),K[0].emissiveIntensity=0;let Q=(C)=>{let E=new Dn(C[0].map(([L,y])=>new ae(L,y)));return C.slice(1).forEach((L)=>E.holes.push(new Ln(L.map(([y,P])=>new ae(y,P))))),E},re=(C,E,L,y)=>[[[C,L],[E,L],[E,y],[C,y]]],O=110;function he(C,E,L,y,P=-Qe,N=0){let j={bottom:(xe,Ee,me)=>[me,Ee,xe],right:(xe,Ee,me)=>[N-Ee,me,xe],left:(xe,Ee,me)=>[P+Ee,me,xe],top:(xe,Ee,me)=>[me,lt-Ee,xe]}[E],V=E==="bottom"||E==="right",z=new Nn(C.map(Q),{depth:1,bevelEnabled:!1,curveSegments:1}),ee=z.attributes.position.array.slice(),oe=ee.length/3,ue=z.attributes.uv.array,fe=z.attributes.position.array;if(V)for(let xe=0;xe<oe;xe+=3)for(let Ee=0;Ee<3;Ee++){let me=(xe+1)*3+Ee,ze=(xe+2)*3+Ee,Ce=ee[me];ee[me]=ee[ze],ee[ze]=Ce}let Se="",be=new Ge(z,L);if(be.castShadow=be.receiveShadow=!0,be.frustumCulled=!1,be.set=(xe,Ee,me,ze)=>{let Ce=xe+"|"+Ee+"|"+me+"|"+ze;if(Ce===Se)return;Se=Ce;for(let ke=0;ke<oe;ke++){let ve=ee[ke*3],Ue=ee[ke*3+1],Xe=ee[ke*3+2]>.5?me+ze*Ue:xe+Ee*Ue,Lt=j(ve,Ue,Xe);fe[ke*3]=Lt[0],fe[ke*3+1]=Lt[1],fe[ke*3+2]=Lt[2],ue[ke*2]=Xe/O,ue[ke*2+1]=(Ue+ve)/O}z.attributes.position.needsUpdate=z.attributes.uv.needsUpdate=!0},E==="bottom"||E==="top")be.set(-Qe,0,0,0);else be.set(0,0,lt,0);return z.computeVertexNormals(),y.add(be),be}let ie=["bottom","right","left","top"],le=(C,E,L,y,P)=>Object.fromEntries(ie.map((N)=>[N,he(C,N,E,L,y,P)])),pe=(C,E,L,y)=>{let P=new Ge(new Ot(1,1,L-E),[y[1],y[1],y[1],y[1],y[0],y[0]]);return P.renderOrder=3,P.frustumCulled=!1,C.add(P),P.set=(N,j,V,z)=>{if(P.visible=j-N>1&&z-V>1,P.visible)P.scale.set(j-N,z-V,1),P.position.set((N+j)/2,(V+z)/2,(E+L)/2)},P},ge=(C,E,L=c)=>{let y=[];C.forEach((j)=>j.forEach((V)=>V.forEach((z,ee)=>{let oe=V[(ee+1)%V.length];y.push(-Ft-1,z[1],z[0],-Ft-1,oe[1],oe[0])})));let P=new $e;P.setAttribute("position",new Re(y,3));let N=new qi(P,new Si({color:E,transparent:!0}));return N.frustumCulled=!1,N.renderOrder=5,N.n=y.length/3,L.add(N),N},Me=(C,E,L)=>{g.map=h[C],m.gain.value=v[C]||1.12,m.mapB.value=h[E],m.gainB.value=v[E]||1.12,m.wipe.value=L},te=1;return{warm:()=>Promise.race([Promise.all([u,i.compileAsync(r,s)]),new Promise((C)=>setTimeout(C,3e3))]).catch(()=>{}),THREE:ga,renderer:i,scene:r,camera:s,sun:a,K:o,world:c,setFilm:Me,film:g,rubber:x,steel:_,steelCut:f,chrome:T,spacerM:I,spacerCut:A,white:U,foamM:q,wallM:D,tapeO:B,tapeI:W,zinc:H,glassN:G,glassLow:K,shapeOf:Q,box:re,bar:he,SIDES:ie,ring:le,rect:pe,lines:ge,look:(C,E,L,y)=>{let P=E*Math.PI/180,N=Kn(L,-4,60)*Math.PI/180,j=y*te*o,V=C[0]*o,z=C[1]*o,ee=C[2]*o;s.position.set(V+Math.sin(P)*Math.cos(N)*j,z+Math.sin(N)*j,ee+Math.cos(P)*Math.cos(N)*j),s.lookAt(V,z,ee),s.updateMatrixWorld()},size:(C,E,L)=>{let{clientWidth:y,clientHeight:P}=e;if(!y||!P)return!1;return i.setSize(y,P,!1),s.aspect=y/P,te=L(y/P),s.setViewOffset(y,P,C*y,E*P,y,P),s.updateProjectionMatrix(),!0}}}function gd(e,t){let{warm:n,renderer:i,scene:r,camera:s,sun:a,K:o,world:c,setFilm:l,film:h,rubber:d,steel:u,steelCut:m,chrome:g,spacerM:v,spacerCut:p,white:x,foamM:_,wallM:f,tapeO:T,tapeI:I,zinc:A,glassN:U,glassLow:q,shapeOf:D,box:B,bar:W,SIDES:H,ring:Z,rect:G,lines:K,look:Q,size:re}=Nh(e,t),O={},he=(ye,ce=c)=>(O[ye]=new Vt,ce.add(O[ye]),O[ye]);he("frame"),he("mull"),he("glassF"),he("beadF"),he("steelF"),he("mount"),he("swing").position.set(-46,0,87),he("tilt",O.swing).position.set(0,46,0),he("sash",O.tilt).position.set(46,-46,-87),he("glassS",O.sash),he("steelS",O.sash),he("hw",O.sash),he("handle",O.sash),he("hinge",O.sash);let ie=[Z(gt.frame,h,O.frame),Z(gt.rubF,d,O.frame)],le=[Z(gt.sash,h,O.sash,-yt),Z(gt.rubS,d,O.sash,-yt)],pe={bottom:W(gt.steelF,"bottom",[m,u],O.steelF),right:W(gt.steelF,"right",[m,u],O.steelF)},ge={bottom:W(gt.steelS,"bottom",[m,u],O.steelS),right:W(gt.steelS,"right",[m,u],O.steelS)},Me=[[34.6,38.6],[50.7,54.7],[64.5,68.5]],te=[[38.6,50.7],[54.7,64.5]],R=114,S=53,w=-17,C=S-R,E=[Z(te.map(([ye,ce])=>B(ye,ce,117,124)),[p,v],O.glassS,-yt),Z([B(35,68,110,114),...te.map(([ye,ce])=>B(ye,ce,114,117))],d,O.glassS,-yt)],L=[Z(te.map(([ye,ce])=>B(ye+w,ce+w,117+C,124+C)),[p,v],O.glassF,-Qe,rn),Z(te.map(([ye,ce])=>B(ye+w,ce+w,114+C,117+C)),d,O.glassF,-Qe,rn)],y=[Z([[[[57.4,53.9],[69.9,53.9],[69.9,59],[62.5,72],[59,72.6],[57.4,71]]]],h,O.beadF,-Qe,rn),Z([B(51.6,57.6,62,71)],d,O.beadF,-Qe,rn)];Z([B(13.4,17.4,62,71)],d,O.frame,-Qe,rn);let P=O.frame.children.slice(-4),N=gt.frame[0][0],j=N.findIndex((ye,ce)=>ye[1]>=ei&&N[(ce-1+N.length)%N.length][1]<ei),V=[];for(let ye=0;ye<N.length;ye++){let ce=N[(j+ye)%N.length];if(ce[1]<ei)break;V.push(ce)}let z=(ye)=>35+(ye-35)*.984,ee=V[0][0]<35?0:70,oe=[[...V.map(([ye,ce])=>[z(ye),ce]),[z(70-ee),ei],[z(ee),ei]]],ue=[W([oe],"left",h,O.mull,-yt),W([oe],"right",h,O.mull,-Qe,rn)],fe=Me.map(([ye,ce],Mt)=>G(O.glassS,ye,ce,Mt===2?q:U)),Se=Me.map(([ye,ce])=>G(O.glassF,ye+w,ce+w,U)),be=Z([B(53,65,62.5,65.5)],g,O.hw,-yt);H.forEach((ye)=>ye==="bottom"||ye==="top"?be[ye].set(-yt+95,0,-95,0):be[ye].set(95,0,lt-95,0));let xe=(ye,ce,Mt,st,dt,et)=>{let at=new Ge(ye,ce);return at.position.set(Mt,st,dt),at.castShadow=at.receiveShadow=!0,et.add(at),at},Ee=new tn(6,6,9,24);[[-yt/2,58],[-yt/2,lt-58]].forEach(([ye,ce])=>xe(Ee,g,ye,ce,59,O.hw)),[[-yt+58,330],[-yt+58,lt-330],[-58,lt/2]].forEach(([ye,ce])=>{xe(Ee,g,ye,ce,59,O.hw).rotation.z=Math.PI/2}),[120,lt-120].forEach((ye)=>{xe(new tn(7.5,7.5,74,28),g,-38,ye,93,O.hinge),xe(new Ot(26,58,4),g,-54,ye,89.5,O.hinge)});let me=(ye,ce,Mt,st)=>{let dt=ye/2,et=new Dn;return et.absarc(0,st+ce-dt,dt,0,Math.PI),et.absarc(0,st+dt,dt,Math.PI,Math.PI*2),et.closePath(),new Nn(et,{depth:Mt,bevelEnabled:!0,bevelSize:2,bevelThickness:2,bevelSegments:4,curveSegments:20})},ze=-yt+80,Ce=new Vt,ke=new Vt;Ce.position.set(ze,lt/2,87),O.handle.add(Ce),xe(me(27,68,7,-34),g,0,0,0,Ce),Ce.add(ke),xe(new tn(8,9,34,28),g,0,0,24,ke).rotation.x=Math.PI/2,xe(me(18,128,8,-118),g,0,0,38,ke);let ve=(ye,ce,Mt,st,dt)=>Array.from({length:Mt},(et,at)=>{let pt=(ce-ye)/Mt,Ct=ye+pt*at+1,on=Ct+pt-2;return[[Ct,st],[Ct,dt],[on,dt],[on,st]]}),Ue={base:W([[...B(6,64,-30,-.6),...ve(8,62,3,-28,-3)]],"bottom",x,O.mount),sill:W([[...B(65,262,-30,-10),...ve(67,260,9,-27.5,-12.5)]],"bottom",x,O.mount),drip:W([[[[4,-5],[4,-7],[-92,-24],[-92,-34],[-94,-34],[-94,-22.4]]]],"bottom",A,O.mount),foam:W([B(4,64,-56,-30)],"bottom",_,O.mount),tO:W([B(1,4,-60,-8)],"bottom",T,O.mount),tI:W([B(64,67,-60,-30)],"bottom",I,O.mount),wall:W([B(-78,236,-190,-56)],"bottom",f,O.mount)},Lt=((ye,ce,Mt,st)=>{let dt=new Qn(ye.map((pt)=>D([pt]))),et=dt.attributes.position;for(let pt=0;pt<et.count;pt++)et.setXYZ(pt,Mt,et.getY(pt),et.getX(pt));let at=new Ge(dt,new en({color:ce,transparent:!0,opacity:0,side:Br,depthWrite:!1,toneMapped:!1}));return at.renderOrder=st,c.add(at),at})([...gt.frame[0].slice(1),...gt.sash[0].slice(1)],3843468,-Ft-.6,4),Tt=new Ge(new Jn(new bi([[-Ft-5,60,18],[-Ft-5,50,17],[-Ft-5,40,8],[-Ft-5,26,4],[-Ft-5,20,-8],[-Ft-5,2,-20]].map((ye)=>new b(...ye))),60,2.2,12),new en({color:3114710,transparent:!0,opacity:0,toneMapped:!1}));c.add(Tt);let Rt=new Ge(new xn(9e3,9e3),new Yi({opacity:.2}));Rt.rotation.x=-Math.PI/2,Rt.receiveShadow=!0,c.add(Rt);let sn=[K([...gt.frame,...gt.rubF,...gt.sash,...gt.rubS],2109483),K([...gt.steelF,...gt.steelS],13775405),K([...Me.map(([ye,ce])=>B(ye,ce,R,168)),...te.map(([ye,ce])=>B(ye,ce,117,124))],4167563)],F={draw:0,ink:0,ex:1,up:1,g:0,steel:0,e:0,op:0,ti:0,lever:0,fit:0,sill:0,mount:0,air:0,water:0,low:0};function an(ye){let ce={...F,...ye};sn.forEach((ne)=>{ne.visible=ce.ink>0,ne.material.opacity=ce.ink,ne.geometry.setDrawRange(0,Math.floor(ne.n*ce.draw/2)*2)});let Mt=Yr(Kn(ce.g/.45)),st=Yr(Kn((ce.g-.32)/.5)),dt=Yr(Kn((ce.g-.76)/.24)),et=Math.min(It(vl,lt,st),120+6e3*st),at=It(-Ft,-Qe,Mt),pt=It(vl,lt,st),Ct=It(-Ft+.5,0,ce.ex),on=-ce.ex,ti=ce.ex>0,yn=(ne,_e)=>Kn(1-Math.abs(ne-_e)/90),On=It(135,pt,ce.up),er=ce.g>0?-yn(pt,lt):1-ce.up,ln=(ne,_e,Te,Ae)=>{let Ie=Math.max(at,_e),we=Math.max(It(Te-250,-Qe,dt),_e),Fe=at<Te-250||Ae;ne.bottom.visible=ti&&Fe,ne.bottom.set(Ie,yn(Ie,_e),Ae?Ct:Te,Ae?on:-1),ne.right.visible=Ae?ce.up>0:st>0,ne.right.set(0,1,Ae?On:et,Ae?er:-yn(et,lt)),ne.top.visible=dt>0,ne.left.visible=st>0,ne.top.set(we,yn(we,_e),Te,-1),ne.left.set(0,1,et,-yn(et,lt))};if(ie.forEach((ne)=>ln(ne,-Qe,0,!0)),le.forEach((ne)=>ln(ne,-yt,0,!0)),E.forEach((ne)=>ln(ne,-yt,0,!0)),[...L,...y].forEach((ne)=>ln(ne,-Qe,rn,!1)),P.forEach((ne)=>{ne.visible=ce.g>=1}),ce.g>=1)P[0].set(-Qe,1,rn,-1),P[1].set(0,1,lt,-1),P[2].set(0,1,lt,-1),P[3].set(-Qe,1,rn,-1);ue.forEach((ne)=>{ne.visible=st>0,ne.set(49,0,Math.min(et,lt-49),0)}),O.steelF.visible=O.steelS.visible=ti&&ce.g<.6,[pe,ge].forEach((ne,_e)=>{ne.bottom.set(at+.8,0,ce.ex<1?Ct:-4,on),ne.right.visible=ce.up>0,ne.right.set(4,1,On-1,0)}),O.steelF.position.x=-185*ce.steel,O.steelS.position.x=-120*ce.steel,[pe.right,ge.right].forEach((ne)=>{ne.position.x=ce.steel?(ne===pe.right?185:120)*ce.steel:0});let tr=Math.min(It(168,pt,ce.up),lt-R);fe.forEach((ne)=>ne.set(Math.max(at,-yt+R),ti?It(-Ft+1,-R,ce.ex):-Qe,R,tr)),Se.forEach((ne)=>ne.set(Math.max(at,-Qe+S),rn-S,S,Math.min(pt,lt-S)));let nt=ce.e;O.mull.position.set(0,0,150*nt),O.glassF.position.set(-250*nt,0,330*nt),O.beadF.position.set(-380*nt,0,560*nt),O.sash.position.set(46+120*nt,-46,-87+330*nt),O.glassS.position.set(210*nt,0,330*nt),O.handle.position.set(0,0,130*nt),O.hw.position.set(-20*nt,0,-130*nt),O.hinge.position.set(70*nt,0,40*nt),O.hw.visible=ce.g>.98,O.handle.visible=O.hinge.visible=ce.fit>0,Ce.scale.setScalar(Math.max(.001,ce.fit)),O.hinge.children.forEach((ne)=>ne.scale.setScalar(Math.max(.001,ce.fit))),O.swing.rotation.y=.95*ce.op,O.tilt.rotation.x=.13*ce.ti,ke.rotation.z=ce.lever*Math.PI/2;let M=ce.g>.5,k=M?ce.sill:ce.mount;O.mount.visible=k>0;let Y=M?-Qe:-Ft,J=1-k;Ue.base.set(Y,0,0,0),Ue.sill.set(M?-Qe-70:Y,0,M?70:0,0),Ue.drip.set(Y,0,0,0),["foam","tO","tI","wall"].forEach((ne)=>{Ue[ne].visible=!M,Ue[ne].set(Y,0,0,0),Ue[ne].position.y=-160*J}),Ue.drip.visible=!M,Ue.sill.position.set(0,-120*nt,380*J+260*nt),Ue.base.position.y=-90*J-60*nt,Ue.drip.position.z=-200*J,Rt.position.y=M?It(-1,-31,k)-125*nt:It(-1,-190,k),Lt.visible=ce.air>0,Lt.material.opacity=.85*ce.air,Tt.visible=ce.water>0,Tt.material.opacity=ce.water,q[0].emissiveIntensity=.9*ce.low,q[0].opacity=It(.16,.5,ce.low);let X=It(4.6,17,Kn(ce.g*1.4)),se=a.shadow.camera;if(a.target.position.set(It(-1.4,-6.5,Mt),It(1.5,6,st),.8),a.position.copy(a.target.position).add(new b(-9,14,14)),Math.abs(se.right-X)>.01)se.left=se.bottom=-X,se.right=se.top=X,se.near=1,se.far=60,se.updateProjectionMatrix();c.updateMatrixWorld(!0)}let Ut=new b,rt={frame:["frame",-Qe+30,1130,70],mull:["mull",xl,930,70],glassF:["glassF",-Qe+330,800,52],beadF:["beadF",-Qe+66,420,72],sash:["sash",-300,lt-80,87],glassS:["glassS",-290,760,69],handle:["handle",ze,lt/2+10,110],hinge:["hinge",-38,120,98],hw:["hw",-yt+64,950,60],cams:["hw",-yt+58,330,60],sill:["mount",-Qe*.42,-10,240]};return{renderer:i,camera:s,set:an,warm:n,film:l,look:Q,size:re,at(ye){if(typeof ye==="string"){let ce=rt[ye];if(Ut.set(ce[1],ce[2],ce[3]),ce[0]==="mount")Ut.add(Ue.sill.position);O[ce[0]].localToWorld(Ut)}else c.localToWorld(Ut.set(...ye));return Ut.project(s),[(Ut.x+1)/2*e.clientWidth,(1-Ut.y)/2*e.clientHeight]},render(){i.render(r,s)}}}export{Ft as CX,vl as CY,Dh as FILMS,lt as H,Qe as W,Kn as clamp,Nh as createKit,gd as createWindow,Yr as inOut,fd as land,It as lerp,_l as lin,md as seg};
