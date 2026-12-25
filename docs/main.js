import{Ot,Xe,Ye,Kn,an,Zn,re,on,J,K,g,_,I,G,fe,pe,me,ge,B,ln,un,cn,dn,ie,hn,fn,pn,Ke,Ze,mn,gn,xn,_n,yn,Sn,vn,Tn,bn,Mn,An,wn,kt,En,Cn,Rn,Nn,Jn,Qn,es,R,Pn,Dn,Ln,Fn,Ts,In,Bn,Z,W,Me,Ae,je,ae,Je,p,we,xe,x,Gt,V,v,Ee,oe,q,E,m,h,S,Vt,zt,L,Ht,Wt,Qe,Ce,A,C,M,Re,_e,N,ye,et,Ne,Pe,De,Le,qt,$t,Xt,Yt,tt,nt,st,rt,it,Se,at,ot,lt,ut,ct,dt,ht,ft,pt,mt,gt,xt,_t,yt,St,vt,Tt,bt,Mt,At,ve,wt,Et,ns,X,Un,Kt,Zt,r,On,Ct,kn,Te,Ve,Gn,le,jt,Ms,Fe,ss,rs,Nt,s,t,c,ir,zn,z,Ie,Be,Hn,n,j,e,o,a,w,u,ue,Qt,Wn,l,ps,U,Q,Pt,i,is,Dt,F,Lt,Ft,f,T,H,$n,k,d,ce,as,Oe,en,We,ms,ee,P,tn,gs,y,te,de,he,qe,ls,ke,nn,us,se,sn,Y,Rs,ar,$e,Ns,b,Is,Bs,It,D,rn,Bt,Ge,Yn,cs,vs,Ut}from"./chunk-main.js";var Il,ws,bi,Nl=(O,be)=>{for(var[ne,Ue,ze]of Il||[])for(var He=[O],Rt=globalThis,tr=Rt.document,cr,dr,lr,sr,rr;dr=He.pop();)if(!ws[dr]&&(lr=Ue[dr])){ws[dr]=1;for(sr=1;sr<lr.length;sr++)He.push(ze[lr[sr]]);if(!be&&dr!==O&&(cr=tr&&tr.head)){if(bi===void 0)bi=(sr=tr.querySelector("meta[property=csp-nonce]"))&&(sr.nonce||sr.getAttribute("nonce"))||"";if(rr=tr.createElement("link"),rr.rel="modulepreload",rr.crossOrigin="",bi)rr.nonce=bi;rr.href=new Rt.URL(lr[0],ne),cr.appendChild(rr)}}},Du=(O,be,ne,Ue)=>{for(var ze={},He=0;He<be.length;He++)ze[be[He]]=ne[He];(Il||=[]).push([O,ze,be]),ws||={},Nl(be[Ue],1)};Du(import.meta.url,["0epxgkbp","6px78fqw","mnywatmv"],[["./main.js",2],["./chunk-webgpu.js",2],["./chunk-main.js"]],0);
function rf(){let O=null,be=!1,ne=null,Ue=null;function ze(He,Rt){Ue=O.requestAnimationFrame(ze),ne(He,Rt)}return{start:function(){if(be===!0)return;if(ne===null)return;if(O===null)return;Ue=O.requestAnimationFrame(ze),be=!0},stop:function(){if(O!==null)O.cancelAnimationFrame(Ue);be=!1},setAnimationLoop:function(He){ne=He},setContext:function(He){O=He}}}function Hu(O){let be=new WeakMap;function ne(cr,dr){let{array:lr,usage:sr}=cr,rr=lr.byteLength,fr=O.createBuffer();O.bindBuffer(dr,fr),O.bufferData(dr,lr,sr),cr.onUploadCallback();let or;if(lr instanceof Float32Array)or=O.FLOAT;else if(typeof Float16Array<"u"&&lr instanceof Float16Array)or=O.HALF_FLOAT;else if(lr instanceof Uint16Array)or=O.UNSIGNED_SHORT;else if(lr instanceof Int16Array)or=O.SHORT;else if(lr instanceof Uint32Array)or=O.UNSIGNED_INT;else if(lr instanceof Int32Array)or=O.INT;else if(lr instanceof Int8Array)or=O.BYTE;else if(lr instanceof Uint8Array)or=O.UNSIGNED_BYTE;else if(lr instanceof Uint8ClampedArray)or=O.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+lr);return{buffer:fr,type:or,bytesPerElement:lr.BYTES_PER_ELEMENT,version:cr.version,size:rr}}function Ue(cr,dr,lr){let{array:sr,updateRanges:rr}=dr;if(O.bindBuffer(lr,cr),rr.length===0)O.bufferSubData(lr,0,sr);else{rr.sort(ze);let fr=0;for(let or=1;or<rr.length;or++){let xr=rr[fr],Vn=rr[or];if(Vn.start<=xr.start+xr.count+1)xr.count=Math.max(xr.count,Vn.start+Vn.count-xr.start);else++fr,rr[fr]=Vn}rr.length=fr+1;for(let or=0,xr=rr.length;or<xr;or++){let Vn=rr[or];O.bufferSubData(lr,Vn.start*sr.BYTES_PER_ELEMENT,sr,Vn.start,Vn.count)}dr.clearUpdateRanges()}dr.onUploadCallback()}function ze(cr,dr){return cr.start-dr.start}function He(cr){if(cr.isInterleavedBufferAttribute)cr=cr.data;return be.get(cr)}function Rt(cr){if(cr.isInterleavedBufferAttribute)cr=cr.data;let dr=be.get(cr);if(dr)O.deleteBuffer(dr.buffer),be.delete(cr)}function tr(cr,dr){if(cr.isInterleavedBufferAttribute)cr=cr.data;if(cr.isGLBufferAttribute){let sr=be.get(cr);if(!sr||sr.version<cr.version)be.set(cr,{buffer:cr.buffer,type:cr.type,bytesPerElement:cr.elementSize,version:cr.version});return}let lr=be.get(cr);if(lr===void 0)be.set(cr,ne(cr,dr));else if(lr.version<cr.version){if(lr.size!==cr.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Ue(lr.buffer,cr,dr),lr.version=cr.version}}return{get:He,remove:Rt,update:tr}}var Gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ku=`#ifdef USE_ALPHAHASH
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
#endif`,Vu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qu=`#ifdef USE_AOMAP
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
#endif`,Ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yu=`#ifdef USE_BATCHING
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
#endif`,Zu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$u=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ju=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ju=`#ifdef USE_IRIDESCENCE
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
#endif`,ed=`#ifdef USE_BUMPMAP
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
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,id=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fd=`#define PI 3.141592653589793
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
} // validated`,ud=`vec3 transformedNormal = objectNormal;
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
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,md=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",xd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gd=`#ifdef USE_ENVMAP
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
#endif`,_d=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sd=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Td=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ad=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rd=`#ifdef USE_GRADIENTMAP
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
}`,bd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ld=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yd=`#ifdef USE_ANISOTROPY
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
#endif`,Dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Id=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fd=`PhysicalMaterial material;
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
#endif`,Od=`uniform sampler2D dfgLUT;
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
}`,Bd=`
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
#endif`,Hd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zd=`#if defined( USE_POINTS_UV )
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
#endif`,$d=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jd=`#if defined( USE_MORPHCOLORS )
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
#endif`,ec=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tc=`#ifdef USE_MORPHTARGETS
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
#endif`,nc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ac=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,oc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ic=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lc=`#ifdef USE_NORMALMAP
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
#endif`,fc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_c=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ec=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ac=`float getShadowMask() {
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
}`,Cc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rc=`#ifdef USE_SKINNING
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
#endif`,bc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wc=`#ifdef USE_SKINNING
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
#endif`,Pc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uc=`#ifdef USE_TRANSMISSION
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
#endif`,Ic=`#ifdef USE_TRANSMISSION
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
#endif`,Nc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Oc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gc=`uniform sampler2D t2D;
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
}`,kc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vc=`uniform float backgroundBlurriness;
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
}`,zc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xc=`#include <common>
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
}`,qc=`#if DEPTH_PACKING == 3200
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
}`,Kc=`#define DISTANCE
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
}`,Yc=`#define DISTANCE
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
}`,Zc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$c=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jc=`uniform float scale;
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
}`,Qc=`uniform vec3 diffuse;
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
}`,Jc=`#include <common>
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
}`,ep=`uniform vec3 diffuse;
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
}`,tp=`#define LAMBERT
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
}`,np=`#define LAMBERT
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
}`,rp=`#define MATCAP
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
}`,ap=`#define MATCAP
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
}`,op=`#define NORMAL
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
}`,ip=`#define NORMAL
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
}`,sp=`#define PHONG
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
}`,lp=`#define PHONG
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
}`,fp=`#define STANDARD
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
}`,up=`#define STANDARD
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
}`,dp=`#define TOON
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
}`,cp=`#define TOON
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
}`,pp=`uniform float size;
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
}`,mp=`uniform vec3 diffuse;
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
}`,hp=`#include <common>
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
}`,xp=`uniform vec3 color;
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
}`,gp=`uniform float rotation;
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
}`,_p=`uniform vec3 diffuse;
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
}`,wa={alphahash_fragment:Gu,alphahash_pars_fragment:ku,alphamap_fragment:Vu,alphamap_pars_fragment:zu,alphatest_fragment:Wu,alphatest_pars_fragment:Xu,aomap_fragment:qu,aomap_pars_fragment:Ku,batching_pars_vertex:Yu,batching_vertex:Zu,begin_vertex:$u,beginnormal_vertex:ju,bsdfs:Qu,iridescence_fragment:Ju,bumpmap_pars_fragment:ed,clipping_planes_fragment:td,clipping_planes_pars_fragment:nd,clipping_planes_pars_vertex:rd,clipping_planes_vertex:ad,color_fragment:od,color_pars_fragment:id,color_pars_vertex:sd,color_vertex:ld,common:fd,defaultnormal_vertex:ud,displacementmap_pars_vertex:dd,displacementmap_vertex:cd,emissivemap_fragment:pd,emissivemap_pars_fragment:md,colorspace_fragment:hd,colorspace_pars_fragment:xd,envmap_fragment:gd,envmap_common_pars_fragment:_d,envmap_pars_fragment:Sd,envmap_pars_vertex:vd,envmap_physical_pars_fragment:yd,envmap_vertex:Ed,fog_vertex:Md,fog_pars_vertex:Td,fog_fragment:Ad,fog_pars_fragment:Cd,gradientmap_pars_fragment:Rd,lightmap_pars_fragment:bd,lights_lambert_fragment:wd,lights_lambert_pars_fragment:Pd,lights_pars_begin:Ld,lights_toon_fragment:Dd,lights_toon_pars_fragment:Ud,lights_phong_fragment:Id,lights_phong_pars_fragment:Nd,lights_physical_fragment:Fd,lights_physical_pars_fragment:Od,lights_fragment_begin:Bd,lights_fragment_maps:Hd,lights_fragment_end:Gd,lightprobes_pars_fragment:kd,logdepthbuf_fragment:Vd,logdepthbuf_pars_fragment:zd,logdepthbuf_pars_vertex:Wd,logdepthbuf_vertex:Xd,map_fragment:qd,map_pars_fragment:Kd,map_particle_fragment:Yd,map_particle_pars_fragment:Zd,metalnessmap_fragment:$d,metalnessmap_pars_fragment:jd,morphinstance_vertex:Qd,morphcolor_vertex:Jd,morphnormal_vertex:ec,morphtarget_pars_vertex:tc,morphtarget_vertex:nc,normal_fragment_begin:rc,normal_fragment_maps:ac,normal_pars_fragment:oc,normal_pars_vertex:ic,normal_vertex:sc,normalmap_pars_fragment:lc,clearcoat_normal_fragment_begin:fc,clearcoat_normal_fragment_maps:uc,clearcoat_pars_fragment:dc,iridescence_pars_fragment:cc,opaque_fragment:pc,packing:mc,premultiplied_alpha_fragment:hc,project_vertex:xc,dithering_fragment:gc,dithering_pars_fragment:_c,roughnessmap_fragment:Sc,roughnessmap_pars_fragment:vc,shadowmap_pars_fragment:Ec,shadowmap_pars_vertex:Mc,shadowmap_vertex:Tc,shadowmask_pars_fragment:Ac,skinbase_vertex:Cc,skinning_pars_vertex:Rc,skinning_vertex:bc,skinnormal_vertex:wc,specularmap_fragment:Pc,specularmap_pars_fragment:Lc,tonemapping_fragment:yc,tonemapping_pars_fragment:Dc,transmission_fragment:Uc,transmission_pars_fragment:Ic,uv_pars_fragment:Nc,uv_pars_vertex:Fc,uv_vertex:Oc,worldpos_vertex:Bc,background_vert:Hc,background_frag:Gc,backgroundCube_vert:kc,backgroundCube_frag:Vc,cube_vert:zc,cube_frag:Wc,depth_vert:Xc,depth_frag:qc,distance_vert:Kc,distance_frag:Yc,equirect_vert:Zc,equirect_frag:$c,linedashed_vert:jc,linedashed_frag:Qc,meshbasic_vert:Jc,meshbasic_frag:ep,meshlambert_vert:tp,meshlambert_frag:np,meshmatcap_vert:rp,meshmatcap_frag:ap,meshnormal_vert:op,meshnormal_frag:ip,meshphong_vert:sp,meshphong_frag:lp,meshphysical_vert:fp,meshphysical_frag:up,meshtoon_vert:dp,meshtoon_frag:cp,points_vert:pp,points_frag:mp,shadow_vert:hp,shadow_frag:xp,sprite_vert:gp,sprite_frag:_p};class Di extends ue{constructor(O=1,be={}){super(O,O,be);this.isWebGLCubeRenderTarget=!0;let ne={width:O,height:O,depth:1},Ue=[ne,ne,ne,ne,ne,ne];this.texture=new ee(Ue),this._setTextureOptions(be),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(O,be){this.texture.type=be.type,this.texture.colorSpace=be.colorSpace,this.texture.generateMipmaps=be.generateMipmaps,this.texture.minFilter=be.minFilter,this.texture.magFilter=be.magFilter;let ne={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Ue=new y(5,5,5),ze=new $e({name:"CubemapFromEquirect",uniforms:sn(ne.uniforms),vertexShader:ne.vertexShader,fragmentShader:ne.fragmentShader,side:g,blending:I});ze.uniforms.tEquirect.value=be;let He=new d(Ue,ze),Rt=be.minFilter;if(be.minFilter===V)be.minFilter=x;return new Ge(1,10,this).update(O,He),be.minFilter=Rt,He.geometry.dispose(),He.material.dispose(),this}clear(O,be=!0,ne=!0,Ue=!0){let ze=O.getRenderTarget();for(let He=0;He<6;He++)O.setRenderTarget(this,He),O.clear(be,ne,Ue);O.setRenderTarget(ze)}}class Ds{constructor(O,be){this._renderer=O,this._name=be,this._cubeCamera=new Ge(1,10,null),this._boxMesh=new d(new y(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(O,be){let ne;if(O.mapping===Z||O.mapping===W){if(this._cubemapMaterial===null)this._cubemapMaterial=Ol(this._name);ne=this._cubemapMaterial,ne.uniforms.flipEnvMap.value=O.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Fl(this._name);ne=this._equirectMaterial}return ne.uniforms.envMap.value=O,this.render(be,0,ne),be}render(O,be,ne){let Ue=this._boxMesh,ze=this._cubeCamera;Ue.material=ne,ze.renderTarget=O,ze.activeMipmapLevel=be;let He=O.width>>be;O.viewport.set(0,0,He,He),ze.update(this._renderer,Ue),O.viewport.set(0,0,O.width,O.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Ol(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Fl(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(O){this._boxMesh.material=O,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Li(O,be,ne){return new Di(O,{minFilter:V,generateMipmaps:be,type:S,colorSpace:Kt,depthBuffer:ne})}function Xo(O,be,ne){return new $e({name:O,uniforms:be,vertexShader:wa.cube_vert,fragmentShader:ne,side:g,blending:I,depthTest:!1,depthWrite:!1})}function Fl(O){return Xo(O+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ol(O){return Xo(O+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Sp=256,Bl=256,vp=512;class af{constructor(O){this._cubeMapGenerator=new Ds(O,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(O,be,ne=null){let Ue=be*9-1,ze=(Ue<0?Math.max(Ue+1,0):Math.pow(2,Ue))/64,He=Math.min(Math.max(Be(6/ze),16),Sp),Rt=Math.min(2*He,Bl),tr=2/Rt,cr=2/He,dr=Math.max(Math.sqrt(Math.max(ze*ze-cr*cr/3-tr*tr/6,0)),0.25*cr);if(ne!==null&&ne.width!==He)ne.dispose(),ne=null;if(ne===null)ne=Li(He,!1,!1),ne.texture.minFilter=x;let lr=this._getSourceTarget(O);if(this._blurMaterial===null)this._blurMaterial=Ep();let sr=this._blurMaterial.uniforms;return sr.envMap.value=lr.texture,sr.falloff.value=-0.5/(dr*dr),sr.level.value=Math.log2(lr.width/Rt),sr.sourceSize.value=Rt,sr.radius.value=He>16?Math.ceil(4*dr/tr):0,this._cubeMapGenerator.render(ne,0,this._blurMaterial),ne}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(O){let be=O.image,Ue=O.mapping===Z||O.mapping===W?be[0].width||be[0].image.width:be.width/8,ze=Math.min(Math.max(Be(Ue),Bl),vp);if(this._sourceTarget!==null&&this._sourceTarget.width!==ze)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Li(ze,!0,!1);return this._cubeMapGenerator.fromTexture(O,this._sourceTarget),this._sourceTarget}}function Ep(){return Xo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var la={common:{diffuse:{value:new i(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new o},alphaMap:{value:null},alphaMapTransform:{value:new o},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new o}},envmap:{envMap:{value:null},envMapRotation:{value:new o},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new o}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new o}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new o},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new o},normalScale:{value:new n(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new o},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new o}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new o}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new o}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new i(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new i(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new o},alphaTest:{value:0},uvTransform:{value:new o}},sprite:{diffuse:{value:new i(16777215)},opacity:{value:1},center:{value:new n(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new o},alphaMap:{value:null},alphaMapTransform:{value:new o},alphaTest:{value:0}}},wo={basic:{uniforms:Y([la.common,la.specularmap,la.envmap,la.aomap,la.lightmap,la.fog]),vertexShader:wa.meshbasic_vert,fragmentShader:wa.meshbasic_frag},lambert:{uniforms:Y([la.common,la.specularmap,la.envmap,la.aomap,la.lightmap,la.emissivemap,la.bumpmap,la.normalmap,la.displacementmap,la.fog,la.lights,{emissive:{value:new i(0)},envMapIntensity:{value:1}}]),vertexShader:wa.meshlambert_vert,fragmentShader:wa.meshlambert_frag},phong:{uniforms:Y([la.common,la.specularmap,la.envmap,la.aomap,la.lightmap,la.emissivemap,la.bumpmap,la.normalmap,la.displacementmap,la.fog,la.lights,{emissive:{value:new i(0)},specular:{value:new i(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wa.meshphong_vert,fragmentShader:wa.meshphong_frag},standard:{uniforms:Y([la.common,la.envmap,la.aomap,la.lightmap,la.emissivemap,la.bumpmap,la.normalmap,la.displacementmap,la.roughnessmap,la.metalnessmap,la.fog,la.lights,{emissive:{value:new i(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wa.meshphysical_vert,fragmentShader:wa.meshphysical_frag},toon:{uniforms:Y([la.common,la.aomap,la.lightmap,la.emissivemap,la.bumpmap,la.normalmap,la.displacementmap,la.gradientmap,la.fog,la.lights,{emissive:{value:new i(0)}}]),vertexShader:wa.meshtoon_vert,fragmentShader:wa.meshtoon_frag},matcap:{uniforms:Y([la.common,la.bumpmap,la.normalmap,la.displacementmap,la.fog,{matcap:{value:null}}]),vertexShader:wa.meshmatcap_vert,fragmentShader:wa.meshmatcap_frag},points:{uniforms:Y([la.points,la.fog]),vertexShader:wa.points_vert,fragmentShader:wa.points_frag},dashed:{uniforms:Y([la.common,la.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wa.linedashed_vert,fragmentShader:wa.linedashed_frag},depth:{uniforms:Y([la.common,la.displacementmap]),vertexShader:wa.depth_vert,fragmentShader:wa.depth_frag},normal:{uniforms:Y([la.common,la.bumpmap,la.normalmap,la.displacementmap,{opacity:{value:1}}]),vertexShader:wa.meshnormal_vert,fragmentShader:wa.meshnormal_frag},sprite:{uniforms:Y([la.sprite,la.fog]),vertexShader:wa.sprite_vert,fragmentShader:wa.sprite_frag},background:{uniforms:{uvTransform:{value:new o},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wa.background_vert,fragmentShader:wa.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new o}},vertexShader:wa.backgroundCube_vert,fragmentShader:wa.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wa.cube_vert,fragmentShader:wa.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wa.equirect_vert,fragmentShader:wa.equirect_frag},distance:{uniforms:Y([la.common,la.displacementmap,{referencePosition:{value:new e},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:wa.distance_vert,fragmentShader:wa.distance_frag},shadow:{uniforms:Y([la.lights,la.fog,{color:{value:new i(0)},opacity:{value:1}}]),vertexShader:wa.shadow_vert,fragmentShader:wa.shadow_frag}};wo.physical={uniforms:Y([wo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new o},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new o},clearcoatNormalScale:{value:new n(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new o},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new o},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new o},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new o},sheen:{value:0},sheenColor:{value:new i(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new o},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new o},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new o},transmissionSamplerSize:{value:new n},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new o},attenuationDistance:{value:0},attenuationColor:{value:new i(0)},specularColor:{value:new i(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new o},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new o},anisotropyVector:{value:new n},anisotropyMap:{value:null},anisotropyMapTransform:{value:new o}}]),vertexShader:wa.meshphysical_vert,fragmentShader:wa.meshphysical_frag};var wi={r:0,b:0,g:0},Mp=new l,of=new o;of.set(-1,0,0,0,1,0,0,0,1);function Tp(O,be,ne,Ue,ze,He){let Rt=new i(0),tr=ze===!0?0:1,cr,dr,lr=null,sr=0,rr=null,fr=new WeakMap,or=null;function xr(gr){let hr=gr.isScene===!0?gr.background:null;if(hr&&hr.isTexture){let Jt=hr.mapping;if((Jt===Z||Jt===W||Jt===Me||Jt===Ae)&&gr.backgroundBlurriness>0&&hr.isPMREMTexture===!1)hr=Vn(gr);else hr=be.get(hr)}return hr}function Vn(gr){let hr=gr.background,Jt=fr.get(gr);if(Jt===void 0)Jt={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){Jt.texture.removeEventListener("dispose",Jt.onTextureDispose),Jt.texture=null,Jt.renderTarget.dispose(),Jt.renderTarget=null}},fr.set(gr,Jt);let er=gr.backgroundBlurriness;if(Jt.texture!==hr||Jt.version!==hr.pmremVersion||Jt.blurriness!==er){let Cr=hr.image;if(!(Cr&&(hr.isCubeTexture===!0?Cr.length===6&&Cr.includes(void 0)===!1:Cr.height>0)))return null;if(or===null)or=new af(O);if(Jt.renderTarget=or.fromTexture(hr,er,Jt.renderTarget),Jt.texture!==hr){if(Jt.texture!==null)Jt.texture.removeEventListener("dispose",Jt.onTextureDispose);hr.addEventListener("dispose",Jt.onTextureDispose),Jt.texture=hr}Jt.version=hr.pmremVersion,Jt.blurriness=er}return Jt.renderTarget.texture}function qn(gr){let hr=!1,Jt=xr(gr);if(Jt===null)Sr(Rt,tr);else if(Jt&&Jt.isColor)Sr(Jt,1),hr=!0;let er=O.xr.getEnvironmentBlendMode();if(er==="additive")ne.buffers.color.setClear(0,0,0,1,He);else if(er==="alpha-blend")ne.buffers.color.setClear(0,0,0,0,He);if(O.autoClear||hr)ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),O.clear(O.autoClearColor,O.autoClearDepth,O.autoClearStencil)}function mr(gr,hr){let Jt=xr(hr);if(Jt&&Jt.isCubeTexture){if(dr===void 0)dr=new d(new y(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:sn(wo.backgroundCube.uniforms),vertexShader:wo.backgroundCube.vertexShader,fragmentShader:wo.backgroundCube.fragmentShader,side:g,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),dr.geometry.deleteAttribute("normal"),dr.geometry.deleteAttribute("uv"),dr.onBeforeRender=function(er,Cr,Ir){this.matrixWorld.copyPosition(Ir.matrixWorld)},Object.defineProperty(dr.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Ue.update(dr);if(dr.material.uniforms.envMap.value=Jt,dr.material.uniforms.backgroundBlurriness.value=hr.backgroundBlurriness,dr.material.uniforms.backgroundIntensity.value=hr.backgroundIntensity,dr.material.uniforms.backgroundRotation.value.setFromMatrix4(Mp.makeRotationFromEuler(hr.backgroundRotation)).transpose(),Jt.isRenderTargetTexture===!1)dr.material.uniforms.backgroundRotation.value.premultiply(of);if(dr.material.toneMapped=a.getTransfer(Jt.colorSpace)!==r,lr!==Jt||sr!==Jt.version||rr!==O.toneMapping)dr.material.needsUpdate=!0,lr=Jt,sr=Jt.version,rr=O.toneMapping;dr.layers.enableAll(),gr.unshift(dr,dr.geometry,dr.material,0,0,null)}else if(Jt&&Jt.isTexture){if(cr===void 0)cr=new d(new ke(2,2),new $e({name:"BackgroundMaterial",uniforms:sn(wo.background.uniforms),vertexShader:wo.background.vertexShader,fragmentShader:wo.background.fragmentShader,side:K,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),cr.geometry.deleteAttribute("normal"),Object.defineProperty(cr.material,"map",{get:function(){return this.uniforms.t2D.value}}),Ue.update(cr);if(cr.material.uniforms.t2D.value=Jt,cr.material.uniforms.backgroundIntensity.value=hr.backgroundIntensity,cr.material.toneMapped=a.getTransfer(Jt.colorSpace)!==r,Jt.matrixAutoUpdate===!0)Jt.updateMatrix();if(cr.material.uniforms.uvTransform.value.copy(Jt.matrix),lr!==Jt||sr!==Jt.version||rr!==O.toneMapping)cr.material.needsUpdate=!0,lr=Jt,sr=Jt.version,rr=O.toneMapping;cr.layers.enableAll(),gr.unshift(cr,cr.geometry,cr.material,0,0,null)}}function Sr(gr,hr){gr.getRGB(wi,Rs(O)),ne.buffers.color.setClear(wi.r,wi.g,wi.b,hr,He)}function pr(){if(dr!==void 0)dr.geometry.dispose(),dr.material.dispose(),dr=void 0;if(cr!==void 0)cr.geometry.dispose(),cr.material.dispose(),cr=void 0;if(fr=new WeakMap,or!==null)or.dispose(),or=null}return{getClearColor:function(){return Rt},setClearColor:function(gr,hr=1){Rt.set(gr),tr=hr,Sr(Rt,tr)},getClearAlpha:function(){return tr},setClearAlpha:function(gr){tr=gr,Sr(Rt,tr)},render:qn,addToRenderList:mr,dispose:pr}}function Ap(O,be){let ne=O.getParameter(O.MAX_VERTEX_ATTRIBS),Ue={},ze=rr(null),He=ze,Rt=!1;function tr(Er,Tr,Rr,yr,Or){let Vr=!1,wr=sr(Er,yr,Rr,Tr);if(He!==wr)He=wr,dr(He.object);if(Vr=fr(Er,yr,Rr,Or),Vr)or(Er,yr,Rr,Or);if(Or!==null)be.update(Or,O.ELEMENT_ARRAY_BUFFER);if(Vr||Rt){if(Rt=!1,pr(Er,Tr,Rr,yr),Or!==null)O.bindBuffer(O.ELEMENT_ARRAY_BUFFER,be.get(Or).buffer)}}function cr(){return O.createVertexArray()}function dr(Er){return O.bindVertexArray(Er)}function lr(Er){return O.deleteVertexArray(Er)}function sr(Er,Tr,Rr,yr){let Or=yr.wireframe===!0,Vr=Ue[Tr.id];if(Vr===void 0)Vr={},Ue[Tr.id]=Vr;let wr=Er.isInstancedMesh===!0?Er.id:0,Hr=Vr[wr];if(Hr===void 0)Hr={},Vr[wr]=Hr;let Dr=Hr[Rr.id];if(Dr===void 0)Dr={},Hr[Rr.id]=Dr;let zr=Dr[Or];if(zr===void 0)zr=rr(cr()),Dr[Or]=zr;return zr}function rr(Er){let Tr=[],Rr=[],yr=[];for(let Or=0;Or<ne;Or++)Tr[Or]=0,Rr[Or]=0,yr[Or]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Tr,enabledAttributes:Rr,attributeDivisors:yr,object:Er,attributes:{},index:null}}function fr(Er,Tr,Rr,yr){let Or=He.attributes,Vr=Tr.attributes,wr=0,Hr=Rr.getAttributes();for(let Dr in Hr)if(Hr[Dr].location>=0){let ca=Or[Dr],sa=Vr[Dr];if(sa===void 0){if(Dr==="instanceMatrix"&&Er.instanceMatrix)sa=Er.instanceMatrix;if(Dr==="instanceColor"&&Er.instanceColor)sa=Er.instanceColor}if(ca===void 0)return!0;if(ca.attribute!==sa)return!0;if(sa&&ca.data!==sa.data)return!0;wr++}if(He.attributesNum!==wr)return!0;if(He.index!==yr)return!0;return!1}function or(Er,Tr,Rr,yr){let Or={},Vr=Tr.attributes,wr=0,Hr=Rr.getAttributes();for(let Dr in Hr)if(Hr[Dr].location>=0){let ca=Vr[Dr];if(ca===void 0){if(Dr==="instanceMatrix"&&Er.instanceMatrix)ca=Er.instanceMatrix;if(Dr==="instanceColor"&&Er.instanceColor)ca=Er.instanceColor}let sa={};if(sa.attribute=ca,ca&&ca.data)sa.data=ca.data;Or[Dr]=sa,wr++}He.attributes=Or,He.attributesNum=wr,He.index=yr}function xr(){let Er=He.newAttributes;for(let Tr=0,Rr=Er.length;Tr<Rr;Tr++)Er[Tr]=0}function Vn(Er){qn(Er,0)}function qn(Er,Tr){let Rr=He.newAttributes,yr=He.enabledAttributes,Or=He.attributeDivisors;if(Rr[Er]=1,yr[Er]===0)O.enableVertexAttribArray(Er),yr[Er]=1;if(Or[Er]!==Tr)O.vertexAttribDivisor(Er,Tr),Or[Er]=Tr}function mr(){let Er=He.newAttributes,Tr=He.enabledAttributes;for(let Rr=0,yr=Tr.length;Rr<yr;Rr++)if(Tr[Rr]!==Er[Rr])O.disableVertexAttribArray(Rr),Tr[Rr]=0}function Sr(Er,Tr,Rr,yr,Or,Vr,wr){if(wr===!0)O.vertexAttribIPointer(Er,Tr,Rr,Or,Vr);else O.vertexAttribPointer(Er,Tr,Rr,yr,Or,Vr)}function pr(Er,Tr,Rr,yr){xr();let Or=yr.attributes,Vr=Rr.getAttributes(),wr=Tr.defaultAttributeValues;for(let Hr in Vr){let Dr=Vr[Hr];if(Dr.location>=0){let zr=Or[Hr];if(zr===void 0){if(Hr==="instanceMatrix"&&Er.instanceMatrix)zr=Er.instanceMatrix;if(Hr==="instanceColor"&&Er.instanceColor)zr=Er.instanceColor}if(zr!==void 0){let ca=zr.normalized,sa=zr.itemSize,Gr=be.get(zr);if(Gr===void 0)continue;let{buffer:Kr,type:$r,bytesPerElement:kr}=Gr,Qr=$r===O.INT||$r===O.UNSIGNED_INT||zr.gpuType===E;if(zr.isInterleavedBufferAttribute){let fa=zr.data,La=fa.isInterleavedBuffer===!0?fa.stride:fa.itemSize,Ta=zr.offset;if(fa.isInstancedInterleavedBuffer||fa.isInstancedBufferAttribute){for(let Ea=0;Ea<Dr.locationSize;Ea++)qn(Dr.location+Ea,fa.meshPerAttribute);if(Er.isInstancedMesh!==!0&&yr._maxInstanceCount===void 0)yr._maxInstanceCount=fa.meshPerAttribute*fa.count}else for(let Ea=0;Ea<Dr.locationSize;Ea++)Vn(Dr.location+Ea);O.bindBuffer(O.ARRAY_BUFFER,Kr);for(let Ea=0;Ea<Dr.locationSize;Ea++)Sr(Dr.location+Ea,sa/Dr.locationSize,$r,ca,La*kr,(Ta+sa/Dr.locationSize*Ea)*kr,Qr)}else{if(zr.isInstancedBufferAttribute){for(let fa=0;fa<Dr.locationSize;fa++)qn(Dr.location+fa,zr.meshPerAttribute);if(Er.isInstancedMesh!==!0&&yr._maxInstanceCount===void 0)yr._maxInstanceCount=zr.meshPerAttribute*zr.count}else for(let fa=0;fa<Dr.locationSize;fa++)Vn(Dr.location+fa);O.bindBuffer(O.ARRAY_BUFFER,Kr);for(let fa=0;fa<Dr.locationSize;fa++)Sr(Dr.location+fa,sa/Dr.locationSize,$r,ca,sa*kr,sa/Dr.locationSize*fa*kr,Qr)}}else if(wr!==void 0){let ca=wr[Hr];if(ca!==void 0)switch(ca.length){case 2:O.vertexAttrib2fv(Dr.location,ca);break;case 3:O.vertexAttrib3fv(Dr.location,ca);break;case 4:O.vertexAttrib4fv(Dr.location,ca);break;default:O.vertexAttrib1fv(Dr.location,ca)}}}}mr()}function gr(){Cr();for(let Er in Ue){let Tr=Ue[Er];for(let Rr in Tr){let yr=Tr[Rr];for(let Or in yr){let Vr=yr[Or];for(let wr in Vr)lr(Vr[wr].object),delete Vr[wr];delete yr[Or]}}delete Ue[Er]}}function hr(Er){if(Ue[Er.id]===void 0)return;let Tr=Ue[Er.id];for(let Rr in Tr){let yr=Tr[Rr];for(let Or in yr){let Vr=yr[Or];for(let wr in Vr)lr(Vr[wr].object),delete Vr[wr];delete yr[Or]}}delete Ue[Er.id]}function Jt(Er){for(let Tr in Ue){let Rr=Ue[Tr];for(let yr in Rr){let Or=Rr[yr];if(Or[Er.id]===void 0)continue;let Vr=Or[Er.id];for(let wr in Vr)lr(Vr[wr].object),delete Vr[wr];delete Or[Er.id]}}}function er(Er){for(let Tr in Ue){let Rr=Ue[Tr],yr=Er.isInstancedMesh===!0?Er.id:0,Or=Rr[yr];if(Or===void 0)continue;for(let Vr in Or){let wr=Or[Vr];for(let Hr in wr)lr(wr[Hr].object),delete wr[Hr];delete Or[Vr]}if(delete Rr[yr],Object.keys(Rr).length===0)delete Ue[Tr]}}function Cr(){if(Ir(),Rt=!0,He===ze)return;He=ze,dr(He.object)}function Ir(){ze.geometry=null,ze.program=null,ze.wireframe=!1}return{setup:tr,reset:Cr,resetDefaultState:Ir,dispose:gr,releaseStatesOfGeometry:hr,releaseStatesOfObject:er,releaseStatesOfProgram:Jt,initAttributes:xr,enableAttribute:Vn,disableUnusedAttributes:mr}}function Cp(O,be,ne){let Ue;function ze(cr){Ue=cr}function He(cr,dr){O.drawArrays(Ue,cr,dr),ne.update(dr,Ue,1)}function Rt(cr,dr,lr){if(lr===0)return;O.drawArraysInstanced(Ue,cr,dr,lr),ne.update(dr,Ue,lr)}function tr(cr,dr,lr){if(lr===0)return;be.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Ue,cr,0,dr,0,lr);let rr=0;for(let fr=0;fr<lr;fr++)rr+=dr[fr];ne.update(rr,Ue,1)}this.setMode=ze,this.render=He,this.renderInstances=Rt,this.renderMultiDraw=tr}function Rp(O,be,ne,Ue){let ze;function He(){if(ze!==void 0)return ze;if(be.has("EXT_texture_filter_anisotropic")===!0){let Jt=be.get("EXT_texture_filter_anisotropic");ze=O.getParameter(Jt.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else ze=0;return ze}function Rt(Jt){if(Jt!==A&&Ue.convert(Jt)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function tr(Jt){let er=Jt===S&&(be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float"));if(Jt!==v&&Jt!==h&&!er&&Ue.convert(Jt)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function cr(Jt){if(Jt==="highp"){if(O.getShaderPrecisionFormat(O.VERTEX_SHADER,O.HIGH_FLOAT).precision>0&&O.getShaderPrecisionFormat(O.FRAGMENT_SHADER,O.HIGH_FLOAT).precision>0)return"highp";Jt="mediump"}if(Jt==="mediump"){if(O.getShaderPrecisionFormat(O.VERTEX_SHADER,O.MEDIUM_FLOAT).precision>0&&O.getShaderPrecisionFormat(O.FRAGMENT_SHADER,O.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let dr=ne.precision!==void 0?ne.precision:"highp",lr=cr(dr);if(lr!==dr)s("WebGLRenderer:",dr,"not supported, using",lr,"instead."),dr=lr;let sr=ne.reversedDepthBuffer===!0&&be.has("EXT_clip_control"),rr=ne.logarithmicDepthBuffer===!0&&sr===!1;if(ne.reversedDepthBuffer===!0&&sr===!1)s("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(ne.logarithmicDepthBuffer===!0&&sr===!0)s("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let fr=O.getParameter(O.MAX_TEXTURE_IMAGE_UNITS),or=O.getParameter(O.MAX_VERTEX_TEXTURE_IMAGE_UNITS),xr=O.getParameter(O.MAX_TEXTURE_SIZE),Vn=O.getParameter(O.MAX_CUBE_MAP_TEXTURE_SIZE),qn=O.getParameter(O.MAX_VERTEX_ATTRIBS),mr=O.getParameter(O.MAX_VERTEX_UNIFORM_VECTORS),Sr=O.getParameter(O.MAX_VARYING_VECTORS),pr=O.getParameter(O.MAX_FRAGMENT_UNIFORM_VECTORS),gr=O.getParameter(O.MAX_SAMPLES),hr=O.getParameter(O.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:He,getMaxPrecision:cr,textureFormatReadable:Rt,textureTypeReadable:tr,precision:dr,logarithmicDepthBuffer:rr,reversedDepthBuffer:sr,maxTextures:fr,maxVertexTextures:or,maxTextureSize:xr,maxCubemapSize:Vn,maxAttributes:qn,maxVertexUniforms:mr,maxVaryings:Sr,maxFragmentUniforms:pr,maxSamples:gr,samples:hr}}function bp(O){let be=this,ne=null,Ue=0,ze=!1,He=!1,Rt=new H,tr=new o,cr={value:null,needsUpdate:!1};this.uniform=cr,this.numPlanes=0,this.numIntersection=0,this.init=function(sr,rr){let fr=sr.length!==0||rr||Ue!==0||ze;return ze=rr,Ue=sr.length,fr},this.beginShadows=function(){He=!0,lr(null)},this.endShadows=function(){He=!1},this.setGlobalState=function(sr,rr){ne=lr(sr,rr,0)},this.setState=function(sr,rr,fr){let{clippingPlanes:or,clipIntersection:xr,clipShadows:Vn}=sr,qn=O.get(sr);if(!ze||or===null||or.length===0||He&&!Vn)if(He)lr(null);else dr();else{let mr=He?0:Ue,Sr=mr*4,pr=qn.clippingState||null;cr.value=pr,pr=lr(or,rr,Sr,fr);for(let gr=0;gr!==Sr;++gr)pr[gr]=ne[gr];qn.clippingState=pr,this.numIntersection=xr?this.numPlanes:0,this.numPlanes+=mr}};function dr(){if(cr.value!==ne)cr.value=ne,cr.needsUpdate=Ue>0;be.numPlanes=Ue,be.numIntersection=0}function lr(sr,rr,fr,or){let xr=sr!==null?sr.length:0,Vn=null;if(xr!==0){if(Vn=cr.value,or!==!0||Vn===null){let qn=fr+xr*4,mr=rr.matrixWorldInverse;if(tr.getNormalMatrix(mr),Vn===null||Vn.length<qn)Vn=new Float32Array(qn);for(let Sr=0,pr=fr;Sr!==xr;++Sr,pr+=4)Rt.copy(sr[Sr]).applyMatrix4(mr,tr),Rt.normal.toArray(Vn,pr),Vn[pr+3]=Rt.constant}cr.value=Vn,cr.needsUpdate=!0}return be.numPlanes=xr,be.numIntersection=0,Vn}}var Hl=256,wp=3,Pp=20,sf=256,lf=16,Lp=3,yp=new e,Dp=new i;class yi{constructor(O){this._renderer=O,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ds(O,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(O,be=0,ne=0.1,Ue=100,ze={}){let{size:He=256,position:Rt=yp}=ze,tr=this._renderer;this._setSize(He);let cr=this._allocateTarget(),dr=this._getSourceTarget(!0);if(be>0)dr.texture.mipmapsAutoUpdate=!1;let{autoClear:lr,autoClearColor:sr,autoClearDepth:rr,autoClearStencil:fr}=tr,or=O.background;if(tr.autoClear=!0,tr.autoClearColor=!0,tr.autoClearDepth=!0,tr.autoClearStencil=!0,or===null)O.background=tr.getClearColor(Dp);let xr=new Ge(ne,Ue,dr);if(xr.position.copy(Rt),xr.update(tr,O),tr.autoClear=lr,tr.autoClearColor=sr,tr.autoClearDepth=rr,tr.autoClearStencil=fr,O.background=or,be>0)dr.texture.mipmapsAutoUpdate=!0,this._blur(cr,be);return this._applyPMREM(cr),cr}fromEquirectangular(O,be=null){return this._fromTexture(O,be)}fromCubemap(O,be=null){return this._fromTexture(O,be)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(O,be){return be>0?1-Math.sqrt(1-O/be):0}_setSize(O){this._cubeSize=Math.max(Hl,Be(O))}_fromTexture(O,be){if(O.mapping===Z||O.mapping===W)this._setSize(O.image.length===0?Hl:O.image[0].width||O.image[0].image.width);else this._setSize(O.image.width/4);let ne=be||this._allocateTarget();return this._cubeMapGenerator.fromTexture(O,this._getSourceTarget()),this._applyPMREM(ne),ne}_allocateTarget(){let O=this._cubeSize,be=Li(O,!1,!1),ne=Math.log2(O)-wp;for(let Ue=0;Ue<=ne;Ue++)be.texture.mipmaps.push({width:O>>Ue,height:O>>Ue});return be.texture.name="PMREM",be.texture.isPMREMTexture=!0,be}_getSourceTarget(O=!1){let be=this._cubeSize,ne=this._sourceTarget;if(ne===null||ne.width!==be||O&&ne.depthBuffer===!1){if(ne!==null)ne.dispose();this._sourceTarget=Li(be,!0,O)}return this._sourceTarget}_applyPMREM(O){if(this._ggxMaterial===null)this._ggxMaterial=Up(),this._integrationMaterial=Ip();let be=this._cubeSize,ne=O.texture.mipmaps.length-1,Ue=this._ggxMaterial.uniforms;Ue.envMap.value=this._sourceTarget.texture;let ze=this._integrationMaterial.uniforms;ze.envMap.value=this._sourceTarget.texture,ze.sourceLod.value=Math.log2(be/lf);for(let He=0;He<=ne;He++){let Rt=yi.lodToRoughness(He,ne);if(He>ne-Lp)ze.roughness.value=Rt,this._cubeMapGenerator.render(O,He,this._integrationMaterial);else{let tr=Rt>0?Math.log2(be)+0.5*Math.log2(6/(sf*Math.pow(Rt,4)))+0.5:0;Ue.roughness.value=Rt,Ue.lodBias.value=tr,this._cubeMapGenerator.render(O,He,this._ggxMaterial)}}}_blur(O,be){if(this._blurMaterial===null)this._blurMaterial=Np();let ne=this._blurMaterial,Ue=ne.uniforms,ze=this._sourceTarget;Ue.sigma.value=Math.min(be,Math.PI)/Math.SQRT2,Ue.envMap.value=ze.texture,this._cubeMapGenerator.render(O,0,ne),Ue.envMap.value=O.texture,this._cubeMapGenerator.render(ze,0,ne)}}function Up(){return Xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sf}u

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
	`)}function Ip(){return Xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lf}},`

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
	`)}function Np(){return Xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pp}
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
	`)}function Fp(O){let be=new WeakMap,ne=new WeakMap,Ue=null;function ze(rr,fr=!1){if(rr===null||rr===void 0)return null;if(fr)return Rt(rr);return He(rr)}function He(rr){if(rr&&rr.isTexture){let fr=rr.mapping;if(fr===Me||fr===Ae)if(be.has(rr)){let or=be.get(rr).texture;return tr(or,rr.mapping)}else{let or=rr.image;if(or&&or.height>0){let xr=new Di(or.height);return xr.fromEquirectangularTexture(O,rr),be.set(rr,xr),rr.addEventListener("dispose",dr),tr(xr.texture,rr.mapping)}else return null}}return rr}function Rt(rr){if(rr&&rr.isTexture&&rr.isPMREMTexture!==!0){let fr=rr.mapping,or=fr===Me||fr===Ae,xr=fr===Z||fr===W;if(or||xr){let Vn=ne.get(rr),qn=Vn!==void 0?Vn.texture.pmremVersion:0;if(rr.isRenderTargetTexture&&rr.pmremVersion!==qn){if(Ue===null)Ue=new yi(O);return Vn=or?Ue.fromEquirectangular(rr,Vn):Ue.fromCubemap(rr,Vn),Vn.texture.pmremVersion=rr.pmremVersion,ne.set(rr,Vn),Vn.texture}else if(Vn!==void 0)return Vn.texture;else{let mr=rr.image;if(or&&mr&&mr.height>0||xr&&mr&&cr(mr)){if(Ue===null)Ue=new yi(O);return Vn=or?Ue.fromEquirectangular(rr):Ue.fromCubemap(rr),Vn.texture.pmremVersion=rr.pmremVersion,ne.set(rr,Vn),rr.addEventListener("dispose",lr),Vn.texture}else return null}}}return rr}function tr(rr,fr){if(fr===Me)rr.mapping=Z;else if(fr===Ae)rr.mapping=W;return rr}function cr(rr){let fr=0,or=6;for(let xr=0;xr<or;xr++)if(rr[xr]!==void 0)fr++;return fr===or}function dr(rr){let fr=rr.target;fr.removeEventListener("dispose",dr);let or=be.get(fr);if(or!==void 0)be.delete(fr),or.dispose()}function lr(rr){let fr=rr.target;fr.removeEventListener("dispose",lr);let or=ne.get(fr);if(or!==void 0)ne.delete(fr),or.dispose()}function sr(){if(be=new WeakMap,ne=new WeakMap,Ue!==null)Ue.dispose(),Ue=null}return{get:ze,dispose:sr}}function Op(O){let be={};function ne(Ue){if(be[Ue]!==void 0)return be[Ue];let ze=O.getExtension(Ue);return be[Ue]=ze,ze}return{has:function(Ue){return ne(Ue)!==null},init:function(){ne("EXT_color_buffer_float"),ne("WEBGL_clip_cull_distance"),ne("OES_texture_float_linear"),ne("EXT_color_buffer_half_float"),ne("WEBGL_multisampled_render_to_texture"),ne("WEBGL_render_shared_exponent")},get:function(Ue){let ze=ne(Ue);if(ze===null)c("WebGLRenderer: "+Ue+" extension not supported.");return ze}}}function Bp(O,be,ne,Ue){let ze={},He=new WeakMap,Rt=new FinalizationRegistry((or)=>delete ze[or]);function tr(or){cr(or.target)}function cr(or){if(or.index!==null)be.remove(or.index);for(let Vn in or.attributes)be.remove(or.attributes[Vn]);or.removeEventListener("dispose",tr),delete ze[or.id],Rt.unregister(or);let xr=He.get(or);if(xr)be.remove(xr),He.delete(or);if(Ue.releaseStatesOfGeometry(or),or.isInstancedBufferGeometry===!0)delete or._maxInstanceCount;ne.memory.geometries--}function dr(or,xr){if(ze[xr.id]!==void 0)return xr;return xr.addEventListener("dispose",tr),ze[xr.id]=new WeakRef(xr),Rt.register(xr,xr.id,xr),ne.memory.geometries++,xr}function lr(or){let xr=or.attributes;for(let Vn in xr)be.update(xr[Vn],O.ARRAY_BUFFER)}function sr(or){let xr=or.index,Vn=or.attributes.position,qn=0;if(Vn===void 0)return;let mr=xr!==null?xr.count:Vn.count-1,pr=new(Vn.count>=65535?Ft:Lt)(Math.ceil(mr/3)*6,1),gr=pr.array;if(xr!==null){let Jt=xr.array;qn=xr.version;for(let er=0,Cr=0;er<mr;er+=3){let Ir=Jt[er+0],Er=Jt[er+1],Tr=Jt[er+2];gr[Cr++]=Ir,gr[Cr++]=Er,gr[Cr++]=Er,gr[Cr++]=Tr,gr[Cr++]=Tr,gr[Cr++]=Ir}}else{qn=Vn.version;for(let Jt=0,er=0;Jt<mr;Jt+=3){let Cr=Jt+0,Ir=Jt+1,Er=Jt+2;gr[er++]=Cr,gr[er++]=Ir,gr[er++]=Ir,gr[er++]=Er,gr[er++]=Er,gr[er++]=Cr}}pr.version=qn;let hr=He.get(or);if(hr)be.remove(hr);He.set(or,pr)}function rr(or){let xr=He.get(or);if(xr){let Vn=or.index;if(Vn!==null){if(xr.version<Vn.version)sr(or)}}else sr(or);return He.get(or)}function fr(){for(let or in ze){let xr=ze[or].deref();if(xr!==void 0)cr(xr)}}return{get:dr,update:lr,getWireframeAttribute:rr,dispose:fr}}function Hp(O,be,ne){let Ue;function ze(sr){Ue=sr}let He,Rt;function tr(sr){He=sr.type,Rt=sr.bytesPerElement}function cr(sr,rr){O.drawElements(Ue,rr,He,sr*Rt),ne.update(rr,Ue,1)}function dr(sr,rr,fr){if(fr===0)return;O.drawElementsInstanced(Ue,rr,He,sr*Rt,fr),ne.update(rr,Ue,fr)}function lr(sr,rr,fr){if(fr===0)return;be.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Ue,rr,0,He,sr,0,fr);let xr=0;for(let Vn=0;Vn<fr;Vn++)xr+=rr[Vn];ne.update(xr,Ue,1)}this.setMode=ze,this.setIndex=tr,this.render=cr,this.renderInstances=dr,this.renderMultiDraw=lr}function Gp(O){let be={geometries:0,textures:0},ne={frame:0,calls:0,triangles:0,points:0,lines:0};function Ue(He,Rt,tr){switch(ne.calls++,Rt){case O.TRIANGLES:ne.triangles+=tr*(He/3);break;case O.LINES:ne.lines+=tr*(He/2);break;case O.LINE_STRIP:ne.lines+=tr*(He-1);break;case O.LINE_LOOP:ne.lines+=tr*He;break;case O.POINTS:ne.points+=tr*He;break;default:t("WebGLInfo: Unknown draw mode:",Rt);break}}function ze(){ne.calls=0,ne.triangles=0,ne.points=0,ne.lines=0}return{memory:be,render:ne,programs:null,autoReset:!0,reset:ze,update:Ue}}function kp(O,be,ne){let Ue=new WeakMap,ze=new u;function He(Rt,tr,cr){let dr=Rt.morphTargetInfluences,lr=tr.morphAttributes.position||tr.morphAttributes.normal||tr.morphAttributes.color,sr=lr!==void 0?lr.length:0,rr=Ue.get(tr);if(rr===void 0||rr.count!==sr){let Cr=function(){Jt.dispose(),Ue.delete(tr),tr.removeEventListener("dispose",Cr)};if(rr!==void 0)rr.texture.dispose();let fr=tr.morphAttributes.position!==void 0,or=tr.morphAttributes.normal!==void 0,xr=tr.morphAttributes.color!==void 0,Vn=tr.morphAttributes.position||[],qn=tr.morphAttributes.normal||[],mr=tr.morphAttributes.color||[],Sr=0;if(fr===!0)Sr=1;if(or===!0)Sr=2;if(xr===!0)Sr=3;let pr=tr.attributes.position.count*Sr,gr=1;if(pr>be.maxTextureSize)gr=Math.ceil(pr/be.maxTextureSize),pr=be.maxTextureSize;let hr=new Float32Array(pr*gr*4*sr),Jt=new Qt(hr,pr,gr,sr);Jt.type=h,Jt.needsUpdate=!0;let er=Sr*4;for(let Ir=0;Ir<sr;Ir++){let Er=Vn[Ir],Tr=qn[Ir],Rr=mr[Ir],yr=pr*gr*4*Ir;for(let Or=0;Or<Er.count;Or++){let Vr=Or*er;if(fr===!0)ze.fromBufferAttribute(Er,Or),hr[yr+Vr+0]=ze.x,hr[yr+Vr+1]=ze.y,hr[yr+Vr+2]=ze.z,hr[yr+Vr+3]=0;if(or===!0)ze.fromBufferAttribute(Tr,Or),hr[yr+Vr+4]=ze.x,hr[yr+Vr+5]=ze.y,hr[yr+Vr+6]=ze.z,hr[yr+Vr+7]=0;if(xr===!0)ze.fromBufferAttribute(Rr,Or),hr[yr+Vr+8]=ze.x,hr[yr+Vr+9]=ze.y,hr[yr+Vr+10]=ze.z,hr[yr+Vr+11]=Rr.itemSize===4?ze.w:1}}rr={count:sr,texture:Jt,size:new n(pr,gr)},Ue.set(tr,rr),tr.addEventListener("dispose",Cr)}if(Rt.isInstancedMesh===!0&&Rt.morphTexture!==null)cr.getUniforms().setValue(O,"morphTexture",Rt.morphTexture,ne);else{let fr=0;for(let xr=0;xr<dr.length;xr++)fr+=dr[xr];let or=tr.morphTargetsRelative?1:1-fr;cr.getUniforms().setValue(O,"morphTargetBaseInfluence",or),cr.getUniforms().setValue(O,"morphTargetInfluences",dr)}cr.getUniforms().setValue(O,"morphTargetsTexture",rr.texture,ne),cr.getUniforms().setValue(O,"morphTargetsTextureSize",rr.size)}return{update:He}}function Vp(O,be,ne,Ue,ze){let He=new WeakMap;function Rt(dr){let lr=ze.render.frame,sr=dr.geometry,rr=be.get(dr,sr);if(He.get(rr)!==lr)be.update(rr),He.set(rr,lr);if(dr.isInstancedMesh){if(dr.hasEventListener("dispose",cr)===!1)dr.addEventListener("dispose",cr);if(He.get(dr)!==lr){if(ne.update(dr.instanceMatrix,O.ARRAY_BUFFER),dr.instanceColor!==null)ne.update(dr.instanceColor,O.ARRAY_BUFFER);He.set(dr,lr)}}if(dr.isSkinnedMesh){let fr=dr.skeleton;if(He.get(fr)!==lr)fr.update(),He.set(fr,lr)}return rr}function tr(){He=new WeakMap}function cr(dr){let lr=dr.target;if(lr.removeEventListener("dispose",cr),Ue.releaseStatesOfObject(lr),ne.remove(lr.instanceMatrix),lr.instanceColor!==null)ne.remove(lr.instanceColor)}return{update:Rt,dispose:tr}}var zp={[Pn]:"LINEAR_TONE_MAPPING",[Dn]:"REINHARD_TONE_MAPPING",[Ln]:"CINEON_TONE_MAPPING",[Fn]:"ACES_FILMIC_TONE_MAPPING",[In]:"AGX_TONE_MAPPING",[Bn]:"NEUTRAL_TONE_MAPPING",[Ts]:"CUSTOM_TONE_MAPPING"};function Wp(O,be,ne,Ue,ze,He){let Rt=new ue(be,ne,{type:O,depthBuffer:ze,stencilBuffer:He,samples:Ue?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),tr=null,cr=null,dr=null,lr=new T;lr.setAttribute("position",new f([-1,3,0,-1,-1,0,3,-1,0],3)),lr.setAttribute("uv",new f([0,2,0,0,2,0],2));let sr=new Ns({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),rr=new d(lr,sr),fr=new rn(-1,1,1,-1,0,1),or=null,xr=null,Vn=!1,qn,mr=null,Sr=[],pr=!1,gr=performance.now();this.setSize=function(hr,Jt){if(Rt.setSize(hr,Jt),tr!==null)tr.setSize(hr,Jt);if(cr!==null)cr.setSize(hr,Jt);for(let er=0;er<Sr.length;er++){let Cr=Sr[er];if(Cr.setSize)Cr.setSize(hr,Jt)}},this.setEffects=function(hr){Sr=hr,pr=Sr.length>0&&Sr[0].isRenderPass===!0;let{width:Jt,height:er}=Rt;if(Sr.length>0&&tr===null)tr=new ue(Jt,er,{type:S,depthBuffer:!1,stencilBuffer:!1}),cr=new ue(Jt,er,{type:S,depthBuffer:!1,stencilBuffer:!1});let Cr=ze===!0&&Sr.some((Ir)=>Ir.needsDepthTexture===!0);if(Cr!==(Rt.depthTexture!==null)){if(Cr===!0&&dr===null){if(dr=new P(Jt,er),He===!0)dr.format=M,dr.type=L}Rt.dispose(),Rt.depthTexture=Cr?dr:null,Rt.resolveDepthBuffer=Cr,Rt.storeMultisampledDepthBuffer=Cr}for(let Ir=0;Ir<Sr.length;Ir++){let Er=Sr[Ir];if(Er.setSize)Er.setSize(Jt,er);if(Cr&&Er.needsDepthTexture===!0&&Er.setDepthTexture)Er.setDepthTexture(dr)}},this.begin=function(hr,Jt){if(Vn)return!1;if(hr.toneMapping===R&&Sr.length===0)return!1;if(mr=Jt,Jt!==null){let{width:er,height:Cr}=Jt;if(Rt.width!==er||Rt.height!==Cr)this.setSize(er,Cr)}if(pr===!1)hr.setRenderTarget(Rt);return qn=hr.toneMapping,hr.toneMapping=R,!0},this.hasRenderPass=function(){return pr},this.end=function(hr){hr.toneMapping=qn,Vn=!0;let Jt=performance.now(),er=(Jt-gr)/1000;gr=Jt;let Cr=Rt,Ir=tr;for(let Er=0;Er<Sr.length;Er++){let Tr=Sr[Er];if(Tr.enabled===!1)continue;if(Tr.render(hr,Ir,Cr,er),Tr.needsSwap!==!1)Cr=Ir,Ir=Ir===tr?cr:tr}if(or!==hr.outputColorSpace||xr!==hr.toneMapping){if(or=hr.outputColorSpace,xr=hr.toneMapping,sr.defines={},a.getTransfer(or)===r)sr.defines.SRGB_TRANSFER="";let Er=zp[xr];if(Er)sr.defines[Er]="";sr.needsUpdate=!0}sr.uniforms.tDiffuse.value=Cr.texture,hr.setRenderTarget(mr),hr.render(rr,fr),mr=null,Vn=!1},this.isCompositing=function(){return Vn},this.dispose=function(){if(Rt.dispose(),tr!==null)tr.dispose();if(cr!==null)cr.dispose();if(dr!==null)dr.dispose();lr.dispose(),sr.dispose()}}var ff=new w,uf=new P(1,1),df=new tn(1),cf=new Qt,pf=new Wn,mf=new ee,Gl=[],kl=[],Vl=new Float32Array(16),zl=new Float32Array(9),Wl=new Float32Array(4);function qo(O,be,ne){let Ue=O[0];if(Ue<=0||Ue>0)return O;let ze=be*ne,He=Gl[ze];if(He===void 0)He=new Float32Array(ze),Gl[ze]=He;if(be!==0){Ue.toArray(He,0);for(let Rt=1,tr=0;Rt!==be;++Rt)tr+=ne,O[Rt].toArray(He,tr)}return He}function ao(O,be){if(O.length!==be.length)return!1;for(let ne=0,Ue=O.length;ne<Ue;ne++)if(O[ne]!==be[ne])return!1;return!0}function oo(O,be){for(let ne=0,Ue=be.length;ne<Ue;ne++)O[ne]=be[ne]}function Ui(O,be){let ne=kl[be];if(ne===void 0)ne=new Int32Array(be),kl[be]=ne;for(let Ue=0;Ue!==be;++Ue)ne[Ue]=O.allocateTextureUnit();return ne}function Xp(O,be){let ne=this.cache;if(ne[0]===be)return;O.uniform1f(this.addr,be),ne[0]=be}function qp(O,be){let ne=this.cache;if(be.x!==void 0){if(ne[0]!==be.x||ne[1]!==be.y)O.uniform2f(this.addr,be.x,be.y),ne[0]=be.x,ne[1]=be.y}else{if(ao(ne,be))return;O.uniform2fv(this.addr,be),oo(ne,be)}}function Kp(O,be){let ne=this.cache;if(be.x!==void 0){if(ne[0]!==be.x||ne[1]!==be.y||ne[2]!==be.z)O.uniform3f(this.addr,be.x,be.y,be.z),ne[0]=be.x,ne[1]=be.y,ne[2]=be.z}else if(be.r!==void 0){if(ne[0]!==be.r||ne[1]!==be.g||ne[2]!==be.b)O.uniform3f(this.addr,be.r,be.g,be.b),ne[0]=be.r,ne[1]=be.g,ne[2]=be.b}else{if(ao(ne,be))return;O.uniform3fv(this.addr,be),oo(ne,be)}}function Yp(O,be){let ne=this.cache;if(be.x!==void 0){if(ne[0]!==be.x||ne[1]!==be.y||ne[2]!==be.z||ne[3]!==be.w)O.uniform4f(this.addr,be.x,be.y,be.z,be.w),ne[0]=be.x,ne[1]=be.y,ne[2]=be.z,ne[3]=be.w}else{if(ao(ne,be))return;O.uniform4fv(this.addr,be),oo(ne,be)}}function Zp(O,be){let ne=this.cache,Ue=be.elements;if(Ue===void 0){if(ao(ne,be))return;O.uniformMatrix2fv(this.addr,!1,be),oo(ne,be)}else{if(ao(ne,Ue))return;Wl.set(Ue),O.uniformMatrix2fv(this.addr,!1,Wl),oo(ne,Ue)}}function $p(O,be){let ne=this.cache,Ue=be.elements;if(Ue===void 0){if(ao(ne,be))return;O.uniformMatrix3fv(this.addr,!1,be),oo(ne,be)}else{if(ao(ne,Ue))return;zl.set(Ue),O.uniformMatrix3fv(this.addr,!1,zl),oo(ne,Ue)}}function jp(O,be){let ne=this.cache,Ue=be.elements;if(Ue===void 0){if(ao(ne,be))return;O.uniformMatrix4fv(this.addr,!1,be),oo(ne,be)}else{if(ao(ne,Ue))return;Vl.set(Ue),O.uniformMatrix4fv(this.addr,!1,Vl),oo(ne,Ue)}}function Qp(O,be){let ne=this.cache;if(be=Number(be),ne[0]===be)return;O.uniform1i(this.addr,be),ne[0]=be}function Jp(O,be){let ne=this.cache;if(be.x!==void 0){if(ne[0]!==be.x||ne[1]!==be.y)O.uniform2i(this.addr,be.x,be.y),ne[0]=be.x,ne[1]=be.y}else{if(ao(ne,be))return;O.uniform2iv(this.addr,be),oo(ne,be)}}function em(O,be){let ne=this.cache;if(be.x!==void 0){if(ne[0]!==be.x||ne[1]!==be.y||ne[2]!==be.z)O.uniform3i(this.addr,be.x,be.y,be.z),ne[0]=be.x,ne[1]=be.y,ne[2]=be.z}else{if(ao(ne,be))return;O.uniform3iv(this.addr,be),oo(ne,be)}}function tm(O,be){let ne=this.cache;if(be.x!==void 0){if(ne[0]!==be.x||ne[1]!==be.y||ne[2]!==be.z||ne[3]!==be.w)O.uniform4i(this.addr,be.x,be.y,be.z,be.w),ne[0]=be.x,ne[1]=be.y,ne[2]=be.z,ne[3]=be.w}else{if(ao(ne,be))return;O.uniform4iv(this.addr,be),oo(ne,be)}}function nm(O,be){let ne=this.cache;if(ne[0]===be)return;O.uniform1ui(this.addr,be),ne[0]=be}function rm(O,be){let ne=this.cache;if(be.x!==void 0){if(ne[0]!==be.x||ne[1]!==be.y)O.uniform2ui(this.addr,be.x,be.y),ne[0]=be.x,ne[1]=be.y}else{if(ao(ne,be))return;O.uniform2uiv(this.addr,be),oo(ne,be)}}function am(O,be){let ne=this.cache;if(be.x!==void 0){if(ne[0]!==be.x||ne[1]!==be.y||ne[2]!==be.z)O.uniform3ui(this.addr,be.x,be.y,be.z),ne[0]=be.x,ne[1]=be.y,ne[2]=be.z}else{if(ao(ne,be))return;O.uniform3uiv(this.addr,be),oo(ne,be)}}function om(O,be){let ne=this.cache;if(be.x!==void 0){if(ne[0]!==be.x||ne[1]!==be.y||ne[2]!==be.z||ne[3]!==be.w)O.uniform4ui(this.addr,be.x,be.y,be.z,be.w),ne[0]=be.x,ne[1]=be.y,ne[2]=be.z,ne[3]=be.w}else{if(ao(ne,be))return;O.uniform4uiv(this.addr,be),oo(ne,be)}}function Ii(O){if(O.version===0)O.compareFunction=jt,O.needsUpdate=!0;return O}function im(O,be,ne){let Ue=this.cache,ze=ne.allocateTextureUnit();if(Ue[0]!==ze)O.uniform1i(this.addr,ze),Ue[0]=ze;let He;if(this.type===O.SAMPLER_2D_SHADOW)He=Ii(uf);else He=ff;ne.setTexture2D(be||He,ze)}function sm(O,be,ne){let Ue=this.cache,ze=ne.allocateTextureUnit();if(Ue[0]!==ze)O.uniform1i(this.addr,ze),Ue[0]=ze;ne.setTexture3D(be||pf,ze)}function lm(O,be,ne){let Ue=this.cache,ze=ne.allocateTextureUnit();if(Ue[0]!==ze)O.uniform1i(this.addr,ze),Ue[0]=ze;let He;if(this.type===O.SAMPLER_CUBE_SHADOW)He=Ii(df);else He=mf;ne.setTextureCube(be||He,ze)}function fm(O,be,ne){let Ue=this.cache,ze=ne.allocateTextureUnit();if(Ue[0]!==ze)O.uniform1i(this.addr,ze),Ue[0]=ze;ne.setTexture2DArray(be||cf,ze)}function um(O){switch(O){case 5126:return Xp;case 35664:return qp;case 35665:return Kp;case 35666:return Yp;case 35674:return Zp;case 35675:return $p;case 35676:return jp;case 5124:case 35670:return Qp;case 35667:case 35671:return Jp;case 35668:case 35672:return em;case 35669:case 35673:return tm;case 5125:return nm;case 36294:return rm;case 36295:return am;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return lm;case 36289:case 36303:case 36311:case 36292:return fm}}function dm(O,be){O.uniform1fv(this.addr,be)}function cm(O,be){let ne=qo(be,this.size,2);O.uniform2fv(this.addr,ne)}function pm(O,be){let ne=qo(be,this.size,3);O.uniform3fv(this.addr,ne)}function mm(O,be){let ne=qo(be,this.size,4);O.uniform4fv(this.addr,ne)}function hm(O,be){let ne=qo(be,this.size,4);O.uniformMatrix2fv(this.addr,!1,ne)}function xm(O,be){let ne=qo(be,this.size,9);O.uniformMatrix3fv(this.addr,!1,ne)}function gm(O,be){let ne=qo(be,this.size,16);O.uniformMatrix4fv(this.addr,!1,ne)}function _m(O,be){O.uniform1iv(this.addr,be)}function Sm(O,be){O.uniform2iv(this.addr,be)}function vm(O,be){O.uniform3iv(this.addr,be)}function Em(O,be){O.uniform4iv(this.addr,be)}function Mm(O,be){O.uniform1uiv(this.addr,be)}function Tm(O,be){O.uniform2uiv(this.addr,be)}function Am(O,be){O.uniform3uiv(this.addr,be)}function Cm(O,be){O.uniform4uiv(this.addr,be)}function Rm(O,be,ne){let Ue=this.cache,ze=be.length,He=Ui(ne,ze);if(!ao(Ue,He))O.uniform1iv(this.addr,He),oo(Ue,He);let Rt;if(this.type===O.SAMPLER_2D_SHADOW)Rt=Ii(uf);else Rt=ff;for(let tr=0;tr!==ze;++tr)ne.setTexture2D(be[tr]||Rt,He[tr])}function bm(O,be,ne){let Ue=this.cache,ze=be.length,He=Ui(ne,ze);if(!ao(Ue,He))O.uniform1iv(this.addr,He),oo(Ue,He);for(let Rt=0;Rt!==ze;++Rt)ne.setTexture3D(be[Rt]||pf,He[Rt])}function wm(O,be,ne){let Ue=this.cache,ze=be.length,He=Ui(ne,ze);if(!ao(Ue,He))O.uniform1iv(this.addr,He),oo(Ue,He);let Rt;if(this.type===O.SAMPLER_CUBE_SHADOW)Rt=Ii(df);else Rt=mf;for(let tr=0;tr!==ze;++tr)ne.setTextureCube(be[tr]||Rt,He[tr])}function Pm(O,be,ne){let Ue=this.cache,ze=be.length,He=Ui(ne,ze);if(!ao(Ue,He))O.uniform1iv(this.addr,He),oo(Ue,He);for(let Rt=0;Rt!==ze;++Rt)ne.setTexture2DArray(be[Rt]||cf,He[Rt])}function Lm(O){switch(O){case 5126:return dm;case 35664:return cm;case 35665:return pm;case 35666:return mm;case 35674:return hm;case 35675:return xm;case 35676:return gm;case 5124:case 35670:return _m;case 35667:case 35671:return Sm;case 35668:case 35672:return vm;case 35669:case 35673:return Em;case 5125:return Mm;case 36294:return Tm;case 36295:return Am;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Rm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Pm}}class hf{constructor(O,be,ne){this.id=O,this.addr=ne,this.cache=[],this.type=be.type,this.setValue=um(be.type)}}class xf{constructor(O,be,ne){this.id=O,this.addr=ne,this.cache=[],this.type=be.type,this.size=be.size,this.setValue=Lm(be.type)}}class gf{constructor(O){this.id=O,this.seq=[],this.map={}}setValue(O,be,ne){let Ue=this.seq;for(let ze=0,He=Ue.length;ze!==He;++ze){let Rt=Ue[ze];Rt.setValue(O,be[Rt.id],ne)}}}var Ps=/(\w+)(\])?(\[|\.)?/g;function Xl(O,be){O.seq.push(be),O.map[be.id]=be}function ym(O,be,ne){let Ue=O.name,ze=Ue.length;Ps.lastIndex=0;while(!0){let He=Ps.exec(Ue),Rt=Ps.lastIndex,tr=He[1],cr=He[2]==="]",dr=He[3];if(cr)tr=tr|0;if(dr===void 0||dr==="["&&Rt+2===ze){Xl(ne,dr===void 0?new hf(tr,O,be):new xf(tr,O,be));break}else{let sr=ne.map[tr];if(sr===void 0)sr=new gf(tr),Xl(ne,sr);ne=sr}}}class fi{constructor(O,be){this.seq=[],this.map={};let ne=O.getProgramParameter(be,O.ACTIVE_UNIFORMS);for(let He=0;He<ne;++He){let Rt=O.getActiveUniform(be,He),tr=O.getUniformLocation(be,Rt.name);ym(Rt,tr,this)}let Ue=[],ze=[];for(let He of this.seq)if(He.type===O.SAMPLER_2D_SHADOW||He.type===O.SAMPLER_CUBE_SHADOW||He.type===O.SAMPLER_2D_ARRAY_SHADOW)Ue.push(He);else ze.push(He);if(Ue.length>0)this.seq=Ue.concat(ze)}setValue(O,be,ne,Ue){let ze=this.map[be];if(ze!==void 0)ze.setValue(O,ne,Ue)}setOptional(O,be,ne){let Ue=be[ne];if(Ue!==void 0)this.setValue(O,ne,Ue)}static upload(O,be,ne,Ue){for(let ze=0,He=be.length;ze!==He;++ze){let Rt=be[ze],tr=ne[Rt.id];if(tr.needsUpdate!==!1)Rt.setValue(O,tr.value,Ue)}}static seqWithValue(O,be){let ne=[];for(let Ue=0,ze=O.length;Ue!==ze;++Ue){let He=O[Ue];if(He.id in be)ne.push(He)}return ne}}function ql(O,be,ne){let Ue=O.createShader(be);return O.shaderSource(Ue,ne),O.compileShader(Ue),Ue}var Dm=37297,Um=0;function Im(O,be){let ne=O.split(`
`),Ue=[],ze=Math.max(be-6,0),He=Math.min(be+6,ne.length);for(let Rt=ze;Rt<He;Rt++){let tr=Rt+1;Ue.push(`${tr===be?">":" "} ${tr}: ${ne[Rt]}`)}return Ue.join(`
`)}var Kl=new o;function Nm(O){a._getMatrix(Kl,a.workingColorSpace,O);let be=`mat3( ${Kl.elements.map((ne)=>ne.toFixed(4))} )`;switch(a.getTransfer(O)){case Zt:return[be,"LinearTransferOETF"];case r:return[be,"sRGBTransferOETF"];default:return s("WebGLProgram: Unsupported color space: ",O),[be,"LinearTransferOETF"]}}function Yl(O,be,ne){let Ue=O.getShaderParameter(be,O.COMPILE_STATUS),He=(O.getShaderInfoLog(be)||"").trim();if(Ue&&He==="")return"";let Rt=/ERROR: 0:(\d+)/.exec(He);if(Rt){let tr=parseInt(Rt[1]);return ne.toUpperCase()+`

`+He+`

`+Im(O.getShaderSource(be),tr)}else return He}function Fm(O,be){let ne=Nm(be);return[`vec4 ${O}( vec4 value ) {`,`	return ${ne[1]}( vec4( ${ne[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Om={[Pn]:"Linear",[Dn]:"Reinhard",[Ln]:"Cineon",[Fn]:"ACESFilmic",[In]:"AgX",[Bn]:"Neutral",[Ts]:"Custom"};function Bm(O,be){let ne=Om[be];if(ne===void 0)return s("WebGLProgram: Unsupported toneMapping:",be),"vec3 "+O+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+O+"( vec3 color ) { return "+ne+"ToneMapping( color ); }"}var Pi=new e;function Hm(){a.getLuminanceCoefficients(Pi);let O=Pi.x.toFixed(4),be=Pi.y.toFixed(4),ne=Pi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${O}, ${be}, ${ne} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Gm(O){return[O.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",O.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(li).join(`
`)}function km(O){let be=[];for(let ne in O){let Ue=O[ne];if(Ue===!1)continue;be.push("#define "+ne+" "+Ue)}return be.join(`
`)}function Vm(O,be){let ne={},Ue=O.getProgramParameter(be,O.ACTIVE_ATTRIBUTES);for(let ze=0;ze<Ue;ze++){let He=O.getActiveAttrib(be,ze),Rt=He.name,tr=1;if(He.type===O.FLOAT_MAT2)tr=2;if(He.type===O.FLOAT_MAT3)tr=3;if(He.type===O.FLOAT_MAT4)tr=4;ne[Rt]={type:He.type,location:O.getAttribLocation(be,Rt),locationSize:tr}}return ne}function li(O){return O!==""}function Zl(O,be){let ne=be.numSpotLightShadows+be.numSpotLightMaps-be.numSpotLightShadowsWithMaps;return O.replace(/NUM_SUN_LIGHTS/g,be.numSunLights).replace(/NUM_DIR_LIGHTS/g,be.numDirLights).replace(/NUM_SPOT_LIGHTS/g,be.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,be.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,ne).replace(/NUM_RECT_AREA_LIGHTS/g,be.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,be.numPointLights).replace(/NUM_HEMI_LIGHTS/g,be.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,be.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,be.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,be.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,be.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,be.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,be.numLightProbeGrids)}function $l(O,be){return O.replace(/NUM_CLIPPING_PLANES/g,be.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,be.numClippingPlanes-be.numClipIntersection)}var zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ys(O){return O.replace(zm,Wm)}function Wm(O,be){let ne=wa[be];if(ne===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+be+">");return ys(ne)}var Xm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jl(O){return O.replace(Xm,qm)}function qm(O,be,ne,Ue){let ze="";for(let He=parseInt(be);He<parseInt(ne);He++)ze+=Ue.replace(/\[\s*i\s*\]/g,"[ "+He+" ]").replace(/UNROLLED_LOOP_INDEX/g,He);return ze}function Ql(O){let be=`precision ${O.precision} float;
	precision ${O.precision} int;
	precision ${O.precision} sampler2D;
	precision ${O.precision} samplerCube;
	precision ${O.precision} sampler3D;
	precision ${O.precision} sampler2DArray;
	precision ${O.precision} sampler2DShadow;
	precision ${O.precision} samplerCubeShadow;
	precision ${O.precision} sampler2DArrayShadow;
	precision ${O.precision} isampler2D;
	precision ${O.precision} isampler3D;
	precision ${O.precision} isamplerCube;
	precision ${O.precision} isampler2DArray;
	precision ${O.precision} usampler2D;
	precision ${O.precision} usampler3D;
	precision ${O.precision} usamplerCube;
	precision ${O.precision} usampler2DArray;
	`;if(O.precision==="highp")be+=`
#define HIGH_PRECISION`;else if(O.precision==="mediump")be+=`
#define MEDIUM_PRECISION`;else if(O.precision==="lowp")be+=`
#define LOW_PRECISION`;return be}var Km={[re]:"SHADOWMAP_TYPE_PCF",[J]:"SHADOWMAP_TYPE_VSM"};function Ym(O){return Km[O.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zm={[W]:"ENVMAP_MODE_REFRACTION"};function $m(O){if(O.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Zm[O.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jm={[Jn]:"ENVMAP_BLENDING_MULTIPLY",[Qn]:"ENVMAP_BLENDING_MIX",[es]:"ENVMAP_BLENDING_ADD"};function Qm(O){if(O.envMap===!1)return"ENVMAP_BLENDING_NONE";return jm[O.combine]||"ENVMAP_BLENDING_NONE"}function Jm(O,be,ne,Ue){let ze=O.getContext(),{defines:He,vertexShader:Rt,fragmentShader:tr}=ne,cr=Ym(ne),dr=ne.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",lr=$m(ne),sr=Qm(ne),rr=Gm(ne),fr=km(He),or=ze.createProgram(),xr,Vn,qn=ne.glslVersion?"#version "+ne.glslVersion+`
`:"";if(ne.isRawShaderMaterial){if(xr=["#define SHADER_TYPE "+ne.shaderType,"#define SHADER_NAME "+ne.shaderName,fr].filter(li).join(`
`),xr.length>0)xr+=`
`;if(Vn=["#define SHADER_TYPE "+ne.shaderType,"#define SHADER_NAME "+ne.shaderName,fr].filter(li).join(`
`),Vn.length>0)Vn+=`
`}else xr=[Ql(ne),"#define SHADER_TYPE "+ne.shaderType,"#define SHADER_NAME "+ne.shaderName,fr,ne.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",ne.batching?"#define USE_BATCHING":"",ne.batchingColor?"#define USE_BATCHING_COLOR":"",ne.instancing?"#define USE_INSTANCING":"",ne.instancingColor?"#define USE_INSTANCING_COLOR":"",ne.instancingMorph?"#define USE_INSTANCING_MORPH":"",ne.useFog&&ne.fog?"#define USE_FOG":"",ne.useFog&&ne.fogExp2?"#define FOG_EXP2":"",ne.map?"#define USE_MAP":"",ne.envMap?"#define USE_ENVMAP":"",ne.envMap?"#define "+lr:"",ne.lightMap?"#define USE_LIGHTMAP":"",ne.aoMap?"#define USE_AOMAP":"",ne.bumpMap?"#define USE_BUMPMAP":"",ne.normalMap?"#define USE_NORMALMAP":"",ne.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",ne.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",ne.displacementMap?"#define USE_DISPLACEMENTMAP":"",ne.emissiveMap?"#define USE_EMISSIVEMAP":"",ne.anisotropy?"#define USE_ANISOTROPY":"",ne.anisotropyMap?"#define USE_ANISOTROPYMAP":"",ne.clearcoatMap?"#define USE_CLEARCOATMAP":"",ne.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",ne.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",ne.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",ne.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",ne.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",ne.specularMap?"#define USE_SPECULARMAP":"",ne.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",ne.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",ne.roughnessMap?"#define USE_ROUGHNESSMAP":"",ne.metalnessMap?"#define USE_METALNESSMAP":"",ne.alphaMap?"#define USE_ALPHAMAP":"",ne.alphaHash?"#define USE_ALPHAHASH":"",ne.transmission?"#define USE_TRANSMISSION":"",ne.transmissionMap?"#define USE_TRANSMISSIONMAP":"",ne.thicknessMap?"#define USE_THICKNESSMAP":"",ne.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",ne.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",ne.mapUv?"#define MAP_UV "+ne.mapUv:"",ne.alphaMapUv?"#define ALPHAMAP_UV "+ne.alphaMapUv:"",ne.lightMapUv?"#define LIGHTMAP_UV "+ne.lightMapUv:"",ne.aoMapUv?"#define AOMAP_UV "+ne.aoMapUv:"",ne.emissiveMapUv?"#define EMISSIVEMAP_UV "+ne.emissiveMapUv:"",ne.bumpMapUv?"#define BUMPMAP_UV "+ne.bumpMapUv:"",ne.normalMapUv?"#define NORMALMAP_UV "+ne.normalMapUv:"",ne.displacementMapUv?"#define DISPLACEMENTMAP_UV "+ne.displacementMapUv:"",ne.metalnessMapUv?"#define METALNESSMAP_UV "+ne.metalnessMapUv:"",ne.roughnessMapUv?"#define ROUGHNESSMAP_UV "+ne.roughnessMapUv:"",ne.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+ne.anisotropyMapUv:"",ne.clearcoatMapUv?"#define CLEARCOATMAP_UV "+ne.clearcoatMapUv:"",ne.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+ne.clearcoatNormalMapUv:"",ne.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+ne.clearcoatRoughnessMapUv:"",ne.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+ne.diffuseRoughnessMapUv:"",ne.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+ne.iridescenceMapUv:"",ne.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+ne.iridescenceThicknessMapUv:"",ne.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+ne.sheenColorMapUv:"",ne.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+ne.sheenRoughnessMapUv:"",ne.specularMapUv?"#define SPECULARMAP_UV "+ne.specularMapUv:"",ne.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+ne.specularColorMapUv:"",ne.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+ne.specularIntensityMapUv:"",ne.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+ne.transmissionMapUv:"",ne.thicknessMapUv?"#define THICKNESSMAP_UV "+ne.thicknessMapUv:"",ne.vertexTangents&&ne.flatShading===!1?"#define USE_TANGENT":"",ne.vertexNormals?"#define HAS_NORMAL":"",ne.vertexColors?"#define USE_COLOR":"",ne.vertexAlphas?"#define USE_COLOR_ALPHA":"",ne.vertexUv1s?"#define USE_UV1":"",ne.vertexUv2s?"#define USE_UV2":"",ne.vertexUv3s?"#define USE_UV3":"",ne.pointsUvs?"#define USE_POINTS_UV":"",ne.flatShading?"#define FLAT_SHADED":"",ne.skinning?"#define USE_SKINNING":"",ne.morphTargets?"#define USE_MORPHTARGETS":"",ne.morphNormals&&ne.flatShading===!1?"#define USE_MORPHNORMALS":"",ne.morphColors?"#define USE_MORPHCOLORS":"",ne.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+ne.morphTextureStride:"",ne.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+ne.morphTargetsCount:"",ne.doubleSided?"#define DOUBLE_SIDED":"",ne.flipSided?"#define FLIP_SIDED":"",ne.shadowMapEnabled?"#define USE_SHADOWMAP":"",ne.shadowMapEnabled?"#define "+cr:"",ne.sizeAttenuation?"#define USE_SIZEATTENUATION":"",ne.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",ne.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(li).join(`
`),Vn=[Ql(ne),"#define SHADER_TYPE "+ne.shaderType,"#define SHADER_NAME "+ne.shaderName,fr,ne.useFog&&ne.fog?"#define USE_FOG":"",ne.useFog&&ne.fogExp2?"#define FOG_EXP2":"",ne.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",ne.map?"#define USE_MAP":"",ne.matcap?"#define USE_MATCAP":"",ne.envMap?"#define USE_ENVMAP":"",ne.envMap?"#define "+dr:"",ne.envMap?"#define "+lr:"",ne.envMap?"#define "+sr:"",ne.envMapPMREM?"#define ENVMAP_MAX_LOD "+ne.envMapMaxLod+".0":"",ne.envMapPMREM?"#define ENVMAP_SIZE "+ne.envMapSize+".0":"",ne.lightMap?"#define USE_LIGHTMAP":"",ne.aoMap?"#define USE_AOMAP":"",ne.bumpMap?"#define USE_BUMPMAP":"",ne.normalMap?"#define USE_NORMALMAP":"",ne.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",ne.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",ne.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",ne.emissiveMap?"#define USE_EMISSIVEMAP":"",ne.anisotropy?"#define USE_ANISOTROPY":"",ne.anisotropyMap?"#define USE_ANISOTROPYMAP":"",ne.clearcoat?"#define USE_CLEARCOAT":"",ne.clearcoatMap?"#define USE_CLEARCOATMAP":"",ne.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",ne.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",ne.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",ne.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",ne.dispersion?"#define USE_DISPERSION":"",ne.retroreflection?"#define USE_RETROREFLECTION":"",ne.iridescence?"#define USE_IRIDESCENCE":"",ne.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",ne.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",ne.specularMap?"#define USE_SPECULARMAP":"",ne.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",ne.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",ne.roughnessMap?"#define USE_ROUGHNESSMAP":"",ne.metalnessMap?"#define USE_METALNESSMAP":"",ne.alphaMap?"#define USE_ALPHAMAP":"",ne.alphaTest?"#define USE_ALPHATEST":"",ne.alphaHash?"#define USE_ALPHAHASH":"",ne.sheen?"#define USE_SHEEN":"",ne.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",ne.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",ne.transmission?"#define USE_TRANSMISSION":"",ne.transmissionMap?"#define USE_TRANSMISSIONMAP":"",ne.thicknessMap?"#define USE_THICKNESSMAP":"",ne.vertexTangents&&ne.flatShading===!1?"#define USE_TANGENT":"",ne.vertexColors||ne.instancingColor?"#define USE_COLOR":"",ne.vertexAlphas||ne.batchingColor?"#define USE_COLOR_ALPHA":"",ne.vertexUv1s?"#define USE_UV1":"",ne.vertexUv2s?"#define USE_UV2":"",ne.vertexUv3s?"#define USE_UV3":"",ne.pointsUvs?"#define USE_POINTS_UV":"",ne.gradientMap?"#define USE_GRADIENTMAP":"",ne.flatShading?"#define FLAT_SHADED":"",ne.doubleSided?"#define DOUBLE_SIDED":"",ne.flipSided?"#define FLIP_SIDED":"",ne.shadowMapEnabled?"#define USE_SHADOWMAP":"",ne.shadowMapEnabled?"#define "+cr:"",ne.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",ne.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",ne.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",ne.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",ne.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",ne.toneMapping!==R?"#define TONE_MAPPING":"",ne.toneMapping!==R?wa.tonemapping_pars_fragment:"",ne.toneMapping!==R?Bm("toneMapping",ne.toneMapping):"",ne.dithering?"#define DITHERING":"",ne.opaque?"#define OPAQUE":"",wa.colorspace_pars_fragment,Fm("linearToOutputTexel",ne.outputColorSpace),Hm(),ne.useDepthPacking?"#define DEPTH_PACKING "+ne.depthPacking:"",`
`].filter(li).join(`
`);if(Rt=ys(Rt),Rt=Zl(Rt,ne),Rt=$l(Rt,ne),tr=ys(tr),tr=Zl(tr,ne),tr=$l(tr,ne),Rt=jl(Rt),tr=jl(tr),ne.isRawShaderMaterial!==!0)qn=`#version 300 es
`,xr=[rr,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+xr,Vn=["#define varying in",ne.glslVersion===Ms?"":"layout(location = 0) out highp vec4 pc_fragColor;",ne.glslVersion===Ms?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+Vn;let mr=qn+xr+Rt,Sr=qn+Vn+tr,pr=ql(ze,ze.VERTEX_SHADER,mr),gr=ql(ze,ze.FRAGMENT_SHADER,Sr);if(ze.attachShader(or,pr),ze.attachShader(or,gr),ne.index0AttributeName!==void 0)ze.bindAttribLocation(or,0,ne.index0AttributeName);else if(ne.hasPositionAttribute===!0)ze.bindAttribLocation(or,0,"position");ze.linkProgram(or);function hr(Ir){if(O.debug.checkShaderErrors){let Er=ze.getProgramInfoLog(or)||"",Tr=ze.getShaderInfoLog(pr)||"",Rr=ze.getShaderInfoLog(gr)||"",yr=Er.trim(),Or=Tr.trim(),Vr=Rr.trim(),wr=!0,Hr=!0;if(ze.getProgramParameter(or,ze.LINK_STATUS)===!1)if(wr=!1,typeof O.debug.onShaderError==="function")O.debug.onShaderError(ze,or,pr,gr);else{let Dr=Yl(ze,pr,"vertex"),zr=Yl(ze,gr,"fragment");t("WebGLProgram: Shader Error "+ze.getError()+" - VALIDATE_STATUS "+ze.getProgramParameter(or,ze.VALIDATE_STATUS)+`

Material Name: `+Ir.name+`
Material Type: `+Ir.type+`

Program Info Log: `+yr+`
`+Dr+`
`+zr)}else if(yr!=="")s("WebGLProgram: Program Info Log:",yr);else if(Or===""||Vr==="")Hr=!1;if(Hr)Ir.diagnostics={runnable:wr,programLog:yr,vertexShader:{log:Or,prefix:xr},fragmentShader:{log:Vr,prefix:Vn}}}ze.deleteShader(pr),ze.deleteShader(gr),Jt=new fi(ze,or),er=Vm(ze,or)}let Jt;this.getUniforms=function(){if(Jt===void 0)hr(this);return Jt};let er;this.getAttributes=function(){if(er===void 0)hr(this);return er};let Cr=ne.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(Cr===!1)Cr=ze.getProgramParameter(or,Dm);return Cr},this.destroy=function(){Ue.releaseStatesOfProgram(this),ze.deleteProgram(or),this.program=void 0},this.type=ne.shaderType,this.name=ne.shaderName,this.id=Um++,this.cacheKey=be,this.usedTimes=1,this.program=or,this.vertexShader=pr,this.fragmentShader=gr,this}var eh=0;class _f{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(O,be,ne){let Ue=this._getShaderCacheForMaterial(O);if(Ue.has(be)===!1)Ue.add(be),be.usedTimes++;if(Ue.has(ne)===!1)Ue.add(ne),ne.usedTimes++;return this}remove(O){let be=this.materialCache.get(O);for(let ne of be)if(ne.usedTimes--,ne.usedTimes===0)this.shaderCache.delete(ne.code);return this.materialCache.delete(O),this}getVertexShaderStage(O){return this._getShaderStage(O.vertexShader)}getFragmentShaderStage(O){return this._getShaderStage(O.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(O){let be=this.materialCache,ne=be.get(O);if(ne===void 0)ne=new Set,be.set(O,ne);return ne}_getShaderStage(O){let be=this.shaderCache,ne=be.get(O);if(ne===void 0)ne=new Sf(O),be.set(O,ne);return ne}}class Sf{constructor(O){this.id=eh++,this.code=O,this.usedTimes=0}}function th(O){return O===N||O===Se||O===ve}function nh(O,be,ne,Ue,ze,He){let Rt=new ps,tr=new _f,cr=new Set,dr=[],lr=new Map,sr=Ue.logarithmicDepthBuffer,rr={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function fr(Jt){if(cr.add(Jt),Jt===0)return"uv";return`uv${Jt}`}function or(Jt,er,Cr,Ir,Er,Tr){let Rr=Ir.fog,yr=Er.geometry,Or=Jt.isMeshStandardMaterial||Jt.isMeshLambertMaterial||Jt.isMeshPhongMaterial?Ir.environment:null,Vr=Jt.isMeshStandardMaterial||Jt.isMeshLambertMaterial&&!Jt.envMap||Jt.isMeshPhongMaterial&&!Jt.envMap,wr=be.get(Jt.envMap||Or,Vr),Hr=rr[Jt.type],Dr=Ue.precision;if(Jt.precision!==null){if(Dr=Ue.getMaxPrecision(Jt.precision),Dr!==Jt.precision)s("WebGLProgram.getParameters:",Jt.precision,"not supported, using",Dr,"instead.")}let zr=yr.morphAttributes.position||yr.morphAttributes.normal||yr.morphAttributes.color,ca=zr!==void 0?zr.length:0,sa=0;if(yr.morphAttributes.position!==void 0)sa=1;if(yr.morphAttributes.normal!==void 0)sa=2;if(yr.morphAttributes.color!==void 0)sa=3;let Gr,Kr,$r,kr;if(Hr){let ia=wo[Hr];Gr=ia.vertexShader,Kr=ia.fragmentShader}else{Gr=Jt.vertexShader,Kr=Jt.fragmentShader;let ia=tr.getVertexShaderStage(Jt),Sa=tr.getFragmentShaderStage(Jt);tr.update(Jt,ia,Sa),$r=ia.id,kr=Sa.id}let Qr=O.getRenderTarget(),fa=O.state.buffers.depth.getReversed(),La=Er.isInstancedMesh===!0,Ta=Er.isBatchedMesh===!0,Ea=!!Jt.map,_a=!!Jt.matcap,Ra=!!wr,Ga=Ra&&wr.isPMREMTexture===!0,ka=!!Jt.aoMap,Xa=!!Jt.lightMap,xo=!!Jt.bumpMap&&Jt.wireframe===!1,Va=!!Jt.normalMap,$a=!!Jt.displacementMap,uo=!!Jt.emissiveMap,no=!!Jt.metalnessMap,Za=!!Jt.roughnessMap,vr=Jt.anisotropy>0,So=Jt.clearcoat>0,Fa=Jt.diffuseRoughness>0,Qa=Jt.dispersion>0,aa=Jt.retroreflectivity>0,Ha=Jt.iridescence>0,va=Jt.sheen>0,Aa=Jt.transmission>0,ta=vr&&!!Jt.anisotropyMap,nr=So&&!!Jt.clearcoatMap,Xn=So&&!!Jt.clearcoatNormalMap,Ar=So&&!!Jt.clearcoatRoughnessMap,Br=Fa&&!!Jt.diffuseRoughnessMap,Nr=Ha&&!!Jt.iridescenceMap,qr=Ha&&!!Jt.iridescenceThicknessMap,Xr=va&&!!Jt.sheenColorMap,Mr=va&&!!Jt.sheenRoughnessMap,Pr=!!Jt.specularMap,Yr=!!Jt.specularColorMap,oa=!!Jt.specularIntensityMap,ur=Aa&&!!Jt.transmissionMap,Fr=Aa&&!!Jt.thicknessMap,Wr=!!Jt.gradientMap,Zr=!!Jt.alphaMap,Jr=Jt.alphaTest>0,ea=!!Jt.alphaHash,ua=!!Jt.extensions,jr=R;if(Jt.toneMapped){if(Qr===null||Qr.isXRRenderTarget===!0)jr=O.toneMapping}let Ca=Ga?wr.isCompressedCubeTexture?wr.image[0].mipmaps:wr.mipmaps:null,ha={shaderID:Hr,shaderType:Jt.type,shaderName:Jt.name,vertexShader:Gr,fragmentShader:Kr,defines:Jt.defines,customVertexShaderID:$r,customFragmentShaderID:kr,isRawShaderMaterial:Jt.isRawShaderMaterial===!0,glslVersion:Jt.glslVersion,precision:Dr,batching:Ta,batchingColor:Ta&&Er._colorsTexture!==null,instancing:La,instancingColor:La&&Er.instanceColor!==null,instancingMorph:La&&Er.morphTexture!==null,outputColorSpace:Qr===null?O.outputColorSpace:Qr.isXRRenderTarget===!0?Qr.texture.colorSpace:a.workingColorSpace,alphaToCoverage:!!Jt.alphaToCoverage,map:Ea,matcap:_a,envMap:Ra,envMapMode:Ra&&wr.mapping,envMapPMREM:Ga,envMapMaxLod:Ga?Ca.length-1:null,envMapSize:Ga?Ca[0].width:null,aoMap:ka,lightMap:Xa,bumpMap:xo,normalMap:Va,displacementMap:$a,emissiveMap:uo,normalMapObjectSpace:Va&&Jt.normalMapType===ns,normalMapTangentSpace:Va&&Jt.normalMapType===Et,packedNormalMap:Va&&Jt.normalMapType===Et&&th(Jt.normalMap.format),metalnessMap:no,roughnessMap:Za,anisotropy:vr,anisotropyMap:ta,clearcoat:So,clearcoatMap:nr,clearcoatNormalMap:Xn,clearcoatRoughnessMap:Ar,diffuseRoughness:Fa,diffuseRoughnessMap:Br,dispersion:Qa,retroreflection:aa,iridescence:Ha,iridescenceMap:Nr,iridescenceThicknessMap:qr,sheen:va,sheenColorMap:Xr,sheenRoughnessMap:Mr,specularMap:Pr,specularColorMap:Yr,specularIntensityMap:oa,transmission:Aa,transmissionMap:ur,thicknessMap:Fr,gradientMap:Wr,opaque:Jt.transparent===!1&&Jt.blending===G&&Jt.alphaToCoverage===!1,alphaMap:Zr,alphaTest:Jr,alphaHash:ea,combine:Jt.combine,mapUv:Ea&&fr(Jt.map.channel),aoMapUv:ka&&fr(Jt.aoMap.channel),lightMapUv:Xa&&fr(Jt.lightMap.channel),bumpMapUv:xo&&fr(Jt.bumpMap.channel),normalMapUv:Va&&fr(Jt.normalMap.channel),displacementMapUv:$a&&fr(Jt.displacementMap.channel),emissiveMapUv:uo&&fr(Jt.emissiveMap.channel),metalnessMapUv:no&&fr(Jt.metalnessMap.channel),roughnessMapUv:Za&&fr(Jt.roughnessMap.channel),anisotropyMapUv:ta&&fr(Jt.anisotropyMap.channel),clearcoatMapUv:nr&&fr(Jt.clearcoatMap.channel),clearcoatNormalMapUv:Xn&&fr(Jt.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ar&&fr(Jt.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Br&&fr(Jt.diffuseRoughnessMap.channel),iridescenceMapUv:Nr&&fr(Jt.iridescenceMap.channel),iridescenceThicknessMapUv:qr&&fr(Jt.iridescenceThicknessMap.channel),sheenColorMapUv:Xr&&fr(Jt.sheenColorMap.channel),sheenRoughnessMapUv:Mr&&fr(Jt.sheenRoughnessMap.channel),specularMapUv:Pr&&fr(Jt.specularMap.channel),specularColorMapUv:Yr&&fr(Jt.specularColorMap.channel),specularIntensityMapUv:oa&&fr(Jt.specularIntensityMap.channel),transmissionMapUv:ur&&fr(Jt.transmissionMap.channel),thicknessMapUv:Fr&&fr(Jt.thicknessMap.channel),alphaMapUv:Zr&&fr(Jt.alphaMap.channel),vertexTangents:!!yr.attributes.tangent&&(Va||vr),vertexNormals:!!yr.attributes.normal,vertexColors:Jt.vertexColors,vertexAlphas:Jt.vertexColors===!0&&!!yr.attributes.color&&yr.attributes.color.itemSize===4,pointsUvs:Er.isPoints===!0&&!!yr.attributes.uv&&(Ea||Zr),fog:!!Rr,useFog:Jt.fog===!0,fogExp2:!!Rr&&Rr.isFogExp2,flatShading:Jt.wireframe===!1&&(Jt.flatShading===!0||yr.attributes.normal===void 0&&Va===!1&&(Jt.isMeshLambertMaterial||Jt.isMeshPhongMaterial||Jt.isMeshStandardMaterial||Jt.isMeshPhysicalMaterial)),sizeAttenuation:Jt.sizeAttenuation===!0,logarithmicDepthBuffer:sr,reversedDepthBuffer:fa,skinning:Er.isSkinnedMesh===!0,hasPositionAttribute:yr.attributes.position!==void 0,morphTargets:yr.morphAttributes.position!==void 0,morphNormals:yr.morphAttributes.normal!==void 0,morphColors:yr.morphAttributes.color!==void 0,morphTargetsCount:ca,morphTextureStride:sa,numSunLights:er.sun.length,numDirLights:er.directional.length,numPointLights:er.point.length,numSpotLights:er.spot.length,numSpotLightMaps:er.spotLightMap.length,numRectAreaLights:er.rectArea.length,numHemiLights:er.hemi.length,numSunLightShadows:er.sunShadowMap.length,numDirLightShadows:er.directionalShadowMap.length,numPointLightShadows:er.pointShadowMap.length,numSpotLightShadows:er.spotShadowMap.length,numSpotLightShadowsWithMaps:er.numSpotLightShadowsWithMaps,numLightProbeGrids:Tr.filter((ia)=>ia.texture!==null).length,numClippingPlanes:He.numPlanes,numClipIntersection:He.numIntersection,dithering:Jt.dithering,shadowMapEnabled:O.shadowMap.enabled&&Cr.length>0,shadowMapType:O.shadowMap.type,toneMapping:jr,decodeVideoTexture:Ea&&Jt.map.isVideoTexture===!0&&a.getTransfer(Jt.map.colorSpace)===r,decodeVideoTextureEmissive:uo&&Jt.emissiveMap.isVideoTexture===!0&&a.getTransfer(Jt.emissiveMap.colorSpace)===r,premultipliedAlpha:Jt.premultipliedAlpha,doubleSided:Jt.side===_,flipSided:Jt.side===g,useDepthPacking:Jt.depthPacking>=0,depthPacking:Jt.depthPacking||0,index0AttributeName:Jt.index0AttributeName,extensionClipCullDistance:ua&&Jt.extensions.clipCullDistance===!0&&ne.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ua&&Jt.extensions.multiDraw===!0||Ta)&&ne.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:ne.has("KHR_parallel_shader_compile"),customProgramCacheKey:Jt.customProgramCacheKey()};return ha.vertexUv1s=cr.has(1),ha.vertexUv2s=cr.has(2),ha.vertexUv3s=cr.has(3),cr.clear(),ha}function xr(Jt){let er=[];if(Jt.shaderID)er.push(Jt.shaderID);else er.push(Jt.customVertexShaderID),er.push(Jt.customFragmentShaderID);if(Jt.defines!==void 0)for(let Cr in Jt.defines)er.push(Cr),er.push(Jt.defines[Cr]);if(Jt.isRawShaderMaterial===!1)Vn(er,Jt),qn(er,Jt);return er.push(Jt.customProgramCacheKey),er.join()}function Vn(Jt,er){Jt.push(er.precision),Jt.push(er.outputColorSpace),Jt.push(er.envMapMode),Jt.push(er.envMapPMREM),Jt.push(er.envMapMaxLod),Jt.push(er.envMapSize),Jt.push(er.mapUv),Jt.push(er.alphaMapUv),Jt.push(er.lightMapUv),Jt.push(er.aoMapUv),Jt.push(er.bumpMapUv),Jt.push(er.normalMapUv),Jt.push(er.displacementMapUv),Jt.push(er.emissiveMapUv),Jt.push(er.metalnessMapUv),Jt.push(er.roughnessMapUv),Jt.push(er.anisotropyMapUv),Jt.push(er.clearcoatMapUv),Jt.push(er.clearcoatNormalMapUv),Jt.push(er.clearcoatRoughnessMapUv),Jt.push(er.diffuseRoughnessMapUv),Jt.push(er.iridescenceMapUv),Jt.push(er.iridescenceThicknessMapUv),Jt.push(er.sheenColorMapUv),Jt.push(er.sheenRoughnessMapUv),Jt.push(er.specularMapUv),Jt.push(er.specularColorMapUv),Jt.push(er.specularIntensityMapUv),Jt.push(er.transmissionMapUv),Jt.push(er.thicknessMapUv),Jt.push(er.combine),Jt.push(er.fogExp2),Jt.push(er.sizeAttenuation),Jt.push(er.morphTargetsCount),Jt.push(er.numSunLights),Jt.push(er.numDirLights),Jt.push(er.numPointLights),Jt.push(er.numSpotLights),Jt.push(er.numSpotLightMaps),Jt.push(er.numHemiLights),Jt.push(er.numRectAreaLights),Jt.push(er.numSunLightShadows),Jt.push(er.numDirLightShadows),Jt.push(er.numPointLightShadows),Jt.push(er.numSpotLightShadows),Jt.push(er.numSpotLightShadowsWithMaps),Jt.push(er.numLightProbeGrids),Jt.push(er.shadowMapType),Jt.push(er.toneMapping),Jt.push(er.numClippingPlanes),Jt.push(er.numClipIntersection),Jt.push(er.depthPacking)}function qn(Jt,er){if(Rt.disableAll(),er.instancing)Rt.enable(0);if(er.instancingColor)Rt.enable(1);if(er.instancingMorph)Rt.enable(2);if(er.matcap)Rt.enable(3);if(er.envMap)Rt.enable(4);if(er.normalMapObjectSpace)Rt.enable(5);if(er.normalMapTangentSpace)Rt.enable(6);if(er.clearcoat)Rt.enable(7);if(er.iridescence)Rt.enable(8);if(er.alphaTest)Rt.enable(9);if(er.vertexColors)Rt.enable(10);if(er.vertexAlphas)Rt.enable(11);if(er.vertexUv1s)Rt.enable(12);if(er.vertexUv2s)Rt.enable(13);if(er.vertexUv3s)Rt.enable(14);if(er.vertexTangents)Rt.enable(15);if(er.anisotropy)Rt.enable(16);if(er.alphaHash)Rt.enable(17);if(er.batching)Rt.enable(18);if(er.dispersion)Rt.enable(19);if(er.retroreflection)Rt.enable(24);if(er.diffuseRoughness)Rt.enable(25);if(er.batchingColor)Rt.enable(20);if(er.gradientMap)Rt.enable(21);if(er.packedNormalMap)Rt.enable(22);if(er.vertexNormals)Rt.enable(23);if(Jt.push(Rt.mask),Rt.disableAll(),er.fog)Rt.enable(0);if(er.useFog)Rt.enable(1);if(er.flatShading)Rt.enable(2);if(er.logarithmicDepthBuffer)Rt.enable(3);if(er.reversedDepthBuffer)Rt.enable(4);if(er.skinning)Rt.enable(5);if(er.morphTargets)Rt.enable(6);if(er.morphNormals)Rt.enable(7);if(er.morphColors)Rt.enable(8);if(er.premultipliedAlpha)Rt.enable(9);if(er.shadowMapEnabled)Rt.enable(10);if(er.doubleSided)Rt.enable(11);if(er.flipSided)Rt.enable(12);if(er.useDepthPacking)Rt.enable(13);if(er.dithering)Rt.enable(14);if(er.transmission)Rt.enable(15);if(er.sheen)Rt.enable(16);if(er.opaque)Rt.enable(17);if(er.pointsUvs)Rt.enable(18);if(er.decodeVideoTexture)Rt.enable(19);if(er.decodeVideoTextureEmissive)Rt.enable(20);if(er.alphaToCoverage)Rt.enable(21);if(er.numLightProbeGrids>0)Rt.enable(22);if(er.hasPositionAttribute)Rt.enable(23);Jt.push(Rt.mask)}function mr(Jt){let er=rr[Jt.type],Cr;if(er){let Ir=wo[er];Cr=ar.clone(Ir.uniforms)}else Cr=Jt.uniforms;return Cr}function Sr(Jt,er){let Cr=lr.get(er);if(Cr!==void 0)++Cr.usedTimes;else Cr=new Jm(O,er,Jt,ze),dr.push(Cr),lr.set(er,Cr);return Cr}function pr(Jt){if(--Jt.usedTimes===0){let er=dr.indexOf(Jt);dr[er]=dr[dr.length-1],dr.pop(),lr.delete(Jt.cacheKey),Jt.destroy()}}function gr(Jt){tr.remove(Jt)}function hr(){tr.dispose()}return{getParameters:or,getProgramCacheKey:xr,getUniforms:mr,acquireProgram:Sr,releaseProgram:pr,releaseShaderCache:gr,programs:dr,dispose:hr}}function rh(){let O=new WeakMap;function be(Rt){return O.has(Rt)}function ne(Rt){let tr=O.get(Rt);if(tr===void 0)tr={},O.set(Rt,tr);return tr}function Ue(Rt){O.delete(Rt)}function ze(Rt,tr,cr){O.get(Rt)[tr]=cr}function He(){O=new WeakMap}return{has:be,get:ne,remove:Ue,update:ze,dispose:He}}function ah(O,be){if(O.groupOrder!==be.groupOrder)return O.groupOrder-be.groupOrder;else if(O.renderOrder!==be.renderOrder)return O.renderOrder-be.renderOrder;else if(O.material.id!==be.material.id)return O.material.id-be.material.id;else if(O.materialVariant!==be.materialVariant)return O.materialVariant-be.materialVariant;else if(O.z!==be.z)return O.z-be.z;else return O.id-be.id}function Jl(O,be){if(O.groupOrder!==be.groupOrder)return O.groupOrder-be.groupOrder;else if(O.renderOrder!==be.renderOrder)return O.renderOrder-be.renderOrder;else if(O.z!==be.z)return be.z-O.z;else return O.id-be.id}function ef(){let O=[],be=0,ne=[],Ue=[],ze=[];function He(){be=0,ne.length=0,Ue.length=0,ze.length=0}function Rt(rr){let fr=0;if(rr.isInstancedMesh)fr+=2;if(rr.isSkinnedMesh)fr+=1;return fr}function tr(rr,fr,or,xr,Vn,qn){let mr=O[be];if(mr===void 0)mr={id:rr.id,object:rr,geometry:fr,material:or,materialVariant:Rt(rr),groupOrder:xr,renderOrder:rr.renderOrder,z:Vn,group:qn},O[be]=mr;else mr.id=rr.id,mr.object=rr,mr.geometry=fr,mr.material=or,mr.materialVariant=Rt(rr),mr.groupOrder=xr,mr.renderOrder=rr.renderOrder,mr.z=Vn,mr.group=qn;return be++,mr}function cr(rr,fr,or,xr,Vn,qn,mr){if(mr.reversedDepth===!0)Vn=-Vn;let Sr=tr(rr,fr,or,xr,Vn,qn);if(or.transmission>0)Ue.push(Sr);else if(or.transparent===!0)ze.push(Sr);else ne.push(Sr)}function dr(rr,fr,or,xr,Vn,qn){let mr=tr(rr,fr,or,xr,Vn,qn);if(or.transmission>0)Ue.unshift(mr);else if(or.transparent===!0)ze.unshift(mr);else ne.unshift(mr)}function lr(rr,fr){if(ne.length>1)ne.sort(rr||ah);if(Ue.length>1)Ue.sort(fr||Jl);if(ze.length>1)ze.sort(fr||Jl)}function sr(){for(let rr=be,fr=O.length;rr<fr;rr++){let or=O[rr];if(or.id===null)break;or.id=null,or.object=null,or.geometry=null,or.material=null,or.group=null}}return{opaque:ne,transmissive:Ue,transparent:ze,init:He,push:cr,unshift:dr,finish:sr,sort:lr}}function oh(){let O=new WeakMap;function be(Ue,ze){let He=O.get(Ue),Rt;if(He===void 0)Rt=new ef,O.set(Ue,[Rt]);else if(ze>=He.length)Rt=new ef,He.push(Rt);else Rt=He[ze];return Rt}function ne(){O=new WeakMap}return{get:be,dispose:ne}}function ih(){let O={};return{get:function(be){if(O[be.id]!==void 0)return O[be.id];let ne;switch(be.type){case"SunLight":case"DirectionalLight":ne={direction:new e,color:new i};break;case"SpotLight":ne={position:new e,direction:new e,color:new i,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":ne={position:new e,color:new i,distance:0,decay:0};break;case"HemisphereLight":ne={direction:new e,skyColor:new i,groundColor:new i};break;case"RectAreaLight":ne={color:new i,position:new e,halfWidth:new e,halfHeight:new e};break}return O[be.id]=ne,ne}}}function sh(){let O={};return{get:function(be){if(O[be.id]!==void 0)return O[be.id];let ne;switch(be.type){case"SunLight":case"DirectionalLight":ne={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n};break;case"SpotLight":ne={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n};break;case"PointLight":ne={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n,shadowCameraNear:1,shadowCameraFar:1000};break}return O[be.id]=ne,ne}}}var lh=0;function fh(O,be){return(be.castShadow?2:0)-(O.castShadow?2:0)+(be.map?1:0)-(O.map?1:0)}function uh(O){let be=new ih,ne=sh(),Ue={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},ze=new e,He=new l,Rt=new l;function tr(dr){let lr=0,sr=0,rr=0,fr=0,or=0,xr=0,Vn=0,qn=0,mr=0,Sr=0,pr=0,gr=0,hr=0,Jt=0,er=0,Cr=0;dr.sort(fh);for(let Er=0,Tr=dr.length;Er<Tr;Er++){let Rr=dr[Er],{color:yr,intensity:Or,distance:Vr}=Rr,wr=null;if(Rr.shadow&&Rr.shadow.map)if(Rr.shadow.map.texture.format===N)wr=Rr.shadow.map.texture;else wr=Rr.shadow.map.depthTexture||Rr.shadow.map.texture;if(Rr.isAmbientLight)lr+=yr.r*Or,sr+=yr.g*Or,rr+=yr.b*Or;else if(Rr.isSunLight){let Hr=be.get(Rr);if(Hr.color.copy(Rr.color).multiplyScalar(Rr.intensity),Rr.castShadow){let Dr=Rr.shadow,zr=ne.get(Rr);zr.shadowIntensity=Dr.intensity,zr.shadowBias=Dr.bias,zr.shadowNormalBias=Dr.normalBias,zr.shadowRadius=Dr.radius,zr.shadowMapSize.copy(Dr.mapSize).multiply(Dr.getFrameExtents()),Ue.sunShadow[or]=zr,Ue.sunShadowMap[or]=wr;let ca=Dr.getViewportCount();for(let sa=0;sa<ca;sa++)Ue.sunShadowMatrix[xr+sa]=Dr.getMatrix(sa),Ue.sunShadowCascade[xr+sa]=Dr._cascadeData[sa];xr+=ca,or++}Ue.sun[fr]=Hr,fr++}else if(Rr.isDirectionalLight){let Hr=be.get(Rr);if(Hr.color.copy(Rr.color).multiplyScalar(Rr.intensity),Rr.castShadow){let Dr=Rr.shadow,zr=ne.get(Rr);zr.shadowIntensity=Dr.intensity,zr.shadowBias=Dr.bias,zr.shadowNormalBias=Dr.normalBias,zr.shadowRadius=Dr.radius,zr.shadowMapSize=Dr.mapSize,Ue.directionalShadow[Vn]=zr,Ue.directionalShadowMap[Vn]=wr,Ue.directionalShadowMatrix[Vn]=Rr.shadow.matrix,gr++}Ue.directional[Vn]=Hr,Vn++}else if(Rr.isSpotLight){let Hr=be.get(Rr);Hr.position.setFromMatrixPosition(Rr.matrixWorld),Hr.color.copy(yr).multiplyScalar(Or),Hr.distance=Vr,Hr.coneCos=Math.cos(Rr.angle),Hr.penumbraCos=Math.cos(Rr.angle*(1-Rr.penumbra)),Hr.decay=Rr.decay,Ue.spot[mr]=Hr;let Dr=Rr.shadow;if(Rr.map){if(Ue.spotLightMap[er]=Rr.map,er++,Dr.updateMatrices(Rr),Rr.castShadow)Cr++}if(Ue.spotLightMatrix[mr]=Dr.matrix,Rr.castShadow){let zr=ne.get(Rr);zr.shadowIntensity=Dr.intensity,zr.shadowBias=Dr.bias,zr.shadowNormalBias=Dr.normalBias,zr.shadowRadius=Dr.radius,zr.shadowMapSize=Dr.mapSize,Ue.spotShadow[mr]=zr,Ue.spotShadowMap[mr]=wr,Jt++}mr++}else if(Rr.isRectAreaLight){let Hr=be.get(Rr);Hr.color.copy(yr).multiplyScalar(Or),Hr.halfWidth.set(Rr.width*0.5,0,0),Hr.halfHeight.set(0,Rr.height*0.5,0),Ue.rectArea[Sr]=Hr,Sr++}else if(Rr.isPointLight){let Hr=be.get(Rr);if(Hr.color.copy(Rr.color).multiplyScalar(Rr.intensity),Hr.distance=Rr.distance,Hr.decay=Rr.decay,Rr.castShadow){let Dr=Rr.shadow,zr=ne.get(Rr);zr.shadowIntensity=Dr.intensity,zr.shadowBias=Dr.bias,zr.shadowNormalBias=Dr.normalBias,zr.shadowRadius=Dr.radius,zr.shadowMapSize=Dr.mapSize,zr.shadowCameraNear=Dr.camera.near,zr.shadowCameraFar=Dr.camera.far,Ue.pointShadow[qn]=zr,Ue.pointShadowMap[qn]=wr,Ue.pointShadowMatrix[qn]=Rr.shadow.matrix,hr++}Ue.point[qn]=Hr,qn++}else if(Rr.isHemisphereLight){let Hr=be.get(Rr);Hr.skyColor.copy(Rr.color).multiplyScalar(Or),Hr.groundColor.copy(Rr.groundColor).multiplyScalar(Or),Ue.hemi[pr]=Hr,pr++}}if(Sr>0)if(O.has("OES_texture_float_linear")===!0)Ue.rectAreaLTC1=la.LTC_FLOAT_1,Ue.rectAreaLTC2=la.LTC_FLOAT_2;else Ue.rectAreaLTC1=la.LTC_HALF_1,Ue.rectAreaLTC2=la.LTC_HALF_2;Ue.ambient[0]=lr,Ue.ambient[1]=sr,Ue.ambient[2]=rr;let Ir=Ue.hash;if(Ir.sunLength!==fr||Ir.directionalLength!==Vn||Ir.pointLength!==qn||Ir.spotLength!==mr||Ir.rectAreaLength!==Sr||Ir.hemiLength!==pr||Ir.numSunShadows!==or||Ir.numDirectionalShadows!==gr||Ir.numPointShadows!==hr||Ir.numSpotShadows!==Jt||Ir.numSpotMaps!==er)Ue.sun.length=fr,Ue.directional.length=Vn,Ue.spot.length=mr,Ue.rectArea.length=Sr,Ue.point.length=qn,Ue.hemi.length=pr,Ue.sunShadow.length=or,Ue.sunShadowMap.length=or,Ue.sunShadowMatrix.length=xr,Ue.sunShadowCascade.length=xr,Ue.directionalShadow.length=gr,Ue.directionalShadowMap.length=gr,Ue.directionalShadowMatrix.length=gr,Ue.pointShadow.length=hr,Ue.pointShadowMap.length=hr,Ue.pointShadowMatrix.length=hr,Ue.spotShadow.length=Jt,Ue.spotShadowMap.length=Jt,Ue.spotLightMatrix.length=Jt+er-Cr,Ue.spotLightMap.length=er,Ue.numSpotLightShadowsWithMaps=Cr,Ir.sunLength=fr,Ir.directionalLength=Vn,Ir.pointLength=qn,Ir.spotLength=mr,Ir.rectAreaLength=Sr,Ir.hemiLength=pr,Ir.numSunShadows=or,Ir.numDirectionalShadows=gr,Ir.numPointShadows=hr,Ir.numSpotShadows=Jt,Ir.numSpotMaps=er,Ue.version=lh++}function cr(dr,lr){let sr=0,rr=0,fr=0,or=0,xr=0,Vn=0,qn=lr.matrixWorldInverse;for(let mr=0,Sr=dr.length;mr<Sr;mr++){let pr=dr[mr];if(pr.isSunLight){let gr=Ue.sun[sr];gr.direction.setFromMatrixPosition(pr.matrixWorld),gr.direction.transformDirection(qn),sr++}else if(pr.isDirectionalLight){let gr=Ue.directional[rr];gr.direction.setFromMatrixPosition(pr.matrixWorld),ze.setFromMatrixPosition(pr.target.matrixWorld),gr.direction.sub(ze),gr.direction.transformDirection(qn),rr++}else if(pr.isSpotLight){let gr=Ue.spot[or];gr.position.setFromMatrixPosition(pr.matrixWorld),gr.position.applyMatrix4(qn),gr.direction.setFromMatrixPosition(pr.matrixWorld),ze.setFromMatrixPosition(pr.target.matrixWorld),gr.direction.sub(ze),gr.direction.transformDirection(qn),or++}else if(pr.isRectAreaLight){let gr=Ue.rectArea[xr];gr.position.setFromMatrixPosition(pr.matrixWorld),gr.position.applyMatrix4(qn),Rt.identity(),He.copy(pr.matrixWorld),He.premultiply(qn),Rt.extractRotation(He),gr.halfWidth.set(pr.width*0.5,0,0),gr.halfHeight.set(0,pr.height*0.5,0),gr.halfWidth.applyMatrix4(Rt),gr.halfHeight.applyMatrix4(Rt),xr++}else if(pr.isPointLight){let gr=Ue.point[fr];gr.position.setFromMatrixPosition(pr.matrixWorld),gr.position.applyMatrix4(qn),fr++}else if(pr.isHemisphereLight){let gr=Ue.hemi[Vn];gr.direction.setFromMatrixPosition(pr.matrixWorld),gr.direction.transformDirection(qn),Vn++}}}return{setup:tr,setupView:cr,state:Ue}}function tf(O){let be=new uh(O),ne=[],Ue=[],ze=[];function He(sr){lr.camera=sr,ne.length=0,Ue.length=0,ze.length=0}function Rt(sr){if(sr.isLightProbeGrid)ze.push(sr);else ne.push(sr)}function tr(sr){Ue.push(sr)}function cr(){be.setup(ne),ze.sort((sr,rr)=>sr.priority-rr.priority||sr.id-rr.id)}function dr(sr){be.setupView(ne,sr)}let lr={lightsArray:ne,shadowsArray:Ue,lightProbeGridArray:ze,camera:null,lights:be,transmissionRenderTarget:{},textureUnits:0};return{init:He,state:lr,setupLights:cr,setupLightsView:dr,pushLight:Rt,pushShadow:tr}}function dh(O){let be=new WeakMap;function ne(ze,He=0){let Rt=be.get(ze),tr;if(Rt===void 0)tr=new tf(O),be.set(ze,[tr]);else if(He>=Rt.length)tr=new tf(O),Rt.push(tr);else tr=Rt[He];return tr}function Ue(){be=new WeakMap}return{get:ne,dispose:Ue}}var ch=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ph=`uniform sampler2D shadow_pass;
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
}`,mh=[new e(1,0,0),new e(-1,0,0),new e(0,1,0),new e(0,-1,0),new e(0,0,1),new e(0,0,-1)],hh=[new e(0,-1,0),new e(0,-1,0),new e(0,0,1),new e(0,0,-1),new e(0,-1,0),new e(0,-1,0)],nf=new l,si=new e,Ls=new e;function xh(O,be,ne){let Ue=new Oe,ze=new n,He=new n,Rt=new u,tr=new Is,cr=new Bs,dr={},lr=ne.maxTextureSize,sr={[K]:g,[g]:K,[_]:_},rr=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new n},radius:{value:4}},vertexShader:ch,fragmentShader:ph}),fr=rr.clone();fr.defines.HORIZONTAL_PASS=1;let or=new T;or.setAttribute("position",new F(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let xr=new d(or,rr),Vn=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=re;let qn=this.type;this.render=function(hr,Jt,er){if(Vn.enabled===!1)return;if(Vn.autoUpdate===!1&&Vn.needsUpdate===!1)return;if(hr.length===0)return;if(this.type===on)s("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=re;let Cr=O.getRenderTarget(),Ir=O.getActiveCubeFace(),Er=O.getActiveMipmapLevel(),Tr=O.state;if(Tr.setBlending(I),Tr.buffers.depth.getReversed()===!0)Tr.buffers.color.setClear(0,0,0,0);else Tr.buffers.color.setClear(1,1,1,1);Tr.buffers.depth.setTest(!0),Tr.setScissorTest(!1);let Rr=qn!==this.type;if(Rr)Jt.traverse(function(yr){if(yr.material)if(Array.isArray(yr.material))yr.material.forEach((Or)=>Or.needsUpdate=!0);else yr.material.needsUpdate=!0});for(let yr=0,Or=hr.length;yr<Or;yr++){let Vr=hr[yr],wr=Vr.shadow;if(wr===void 0){s("WebGLShadowMap:",Vr,"has no shadow.");continue}if(wr.autoUpdate===!1&&wr.needsUpdate===!1)continue;ze.copy(wr.mapSize);let Hr=wr.getFrameExtents();if(ze.multiply(Hr),He.copy(wr.mapSize),ze.x>lr||ze.y>lr){if(ze.x>lr)He.x=Math.floor(lr/Hr.x),ze.x=He.x*Hr.x,wr.mapSize.x=He.x;if(ze.y>lr)He.y=Math.floor(lr/Hr.y),ze.y=He.y*Hr.y,wr.mapSize.y=He.y}let Dr=O.state.buffers.depth.getReversed();if(wr.camera._reversedDepth=Dr,wr.map===null||Rr===!0){if(wr.map!==null){if(wr.map.depthTexture!==null)wr.map.depthTexture.dispose(),wr.map.depthTexture=null;wr.map.dispose()}if(this.type===J){if(Vr.isPointLight){s("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}wr.map=new ue(ze.x,ze.y,{format:N,type:S,minFilter:x,magFilter:x,generateMipmaps:!1}),wr.map.texture.name=Vr.name+".shadowMap",wr.map.depthTexture=new P(ze.x,ze.y,h),wr.map.depthTexture.name=Vr.name+".shadowMapDepth",wr.map.depthTexture.format=C,wr.map.depthTexture.compareFunction=null,wr.map.depthTexture.minFilter=p,wr.map.depthTexture.magFilter=p}else{if(Vr.isPointLight)wr.map=new Di(ze.x),wr.map.depthTexture=new tn(ze.x,m);else wr.map=new ue(ze.x,ze.y),wr.map.depthTexture=new P(ze.x,ze.y,m);if(wr.map.depthTexture.name=Vr.name+".shadowMap",wr.map.depthTexture.format=C,this.type===re)wr.map.depthTexture.compareFunction=Dr?le:Te,wr.map.depthTexture.minFilter=x,wr.map.depthTexture.magFilter=x;else wr.map.depthTexture.compareFunction=null,wr.map.depthTexture.minFilter=p,wr.map.depthTexture.magFilter=p}wr.camera.updateProjectionMatrix()}if(wr.map.isWebGLCubeRenderTarget!==!0&&(wr.map.width!==ze.x||wr.map.height!==ze.y))wr.map.setSize(ze.x,ze.y);let zr=wr.map.isWebGLCubeRenderTarget?6:wr.getViewportCount();if(Vr.isPointLight!==!0)wr.updateMatrices(Vr,er);let ca=(wr.camera.layers.mask&4294967294)!==0?wr.camera.layers:er.layers;for(let sa=0;sa<zr;sa++){let Gr=wr.getCamera(sa);if(Vr.isPointLight){let{camera:Kr,matrix:$r}=wr,kr=Vr.distance||Kr.far;if(kr!==Kr.far)Kr.far=kr,Kr.updateProjectionMatrix();si.setFromMatrixPosition(Vr.matrixWorld),Kr.position.copy(si),Ls.copy(Kr.position),Ls.add(mh[sa]),Kr.up.copy(hh[sa]),Kr.lookAt(Ls),Kr.updateMatrixWorld(),$r.makeTranslation(-si.x,-si.y,-si.z),nf.multiplyMatrices(Kr.projectionMatrix,Kr.matrixWorldInverse),wr._frustum.setFromProjectionMatrix(nf,Kr.coordinateSystem,Kr.reversedDepth)}if(wr.map.isWebGLCubeRenderTarget)O.setRenderTarget(wr.map,sa),O.clear();else{if(sa===0)O.setRenderTarget(wr.map),O.clear();let Kr=wr.getViewport(sa);Rt.set(He.x*Kr.x,He.y*Kr.y,He.x*Kr.z,He.y*Kr.w),Tr.viewport(Rt)}Ue=wr.getFrustum(sa),pr(Jt,er,Gr,Vr,ca,this.type)}if(wr.isPointLightShadow!==!0&&this.type===J)mr(wr,er);wr.needsUpdate=!1}qn=this.type,Vn.needsUpdate=!1,O.setRenderTarget(Cr,Ir,Er)};function mr(hr,Jt){let er=be.update(xr);if(rr.defines.VSM_SAMPLES!==hr.blurSamples)rr.defines.VSM_SAMPLES=hr.blurSamples,fr.defines.VSM_SAMPLES=hr.blurSamples,rr.needsUpdate=!0,fr.needsUpdate=!0;if(hr.mapPass===null)hr.mapPass=new ue(ze.x,ze.y,{format:N,type:S});else if(hr.mapPass.width!==hr.map.width||hr.mapPass.height!==hr.map.height)hr.mapPass.setSize(hr.map.width,hr.map.height);rr.uniforms.shadow_pass.value=hr.map.depthTexture,rr.uniforms.resolution.value.set(hr.map.width,hr.map.height),rr.uniforms.radius.value=hr.radius,O.setRenderTarget(hr.mapPass),O.clear(),O.renderBufferDirect(Jt,null,er,rr,xr,null),fr.uniforms.shadow_pass.value=hr.mapPass.texture,fr.uniforms.resolution.value.set(hr.map.width,hr.map.height),fr.uniforms.radius.value=hr.radius,O.setRenderTarget(hr.map),O.clear(),O.renderBufferDirect(Jt,null,er,fr,xr,null)}function Sr(hr,Jt,er,Cr){let Ir=null,Er=er.isPointLight===!0?hr.customDistanceMaterial:hr.customDepthMaterial;if(Er!==void 0)Ir=Er;else if(Ir=er.isPointLight===!0?cr:tr,O.localClippingEnabled&&Jt.clipShadows===!0&&Array.isArray(Jt.clippingPlanes)&&Jt.clippingPlanes.length!==0||Jt.displacementMap&&Jt.displacementScale!==0||Jt.alphaMap&&Jt.alphaTest>0||Jt.map&&Jt.alphaTest>0||Jt.alphaToCoverage===!0){let Tr=Ir.uuid,Rr=Jt.uuid,yr=dr[Tr];if(yr===void 0)yr={},dr[Tr]=yr;let Or=yr[Rr];if(Or===void 0)Or=Ir.clone(),yr[Rr]=Or,Jt.addEventListener("dispose",gr);Ir=Or}if(Ir.visible=Jt.visible,Ir.wireframe=Jt.wireframe,Cr===J)Ir.side=Jt.shadowSide!==null?Jt.shadowSide:Jt.side;else Ir.side=Jt.shadowSide!==null?Jt.shadowSide:sr[Jt.side];if(Ir.alphaMap=Jt.alphaMap,Ir.alphaTest=Jt.alphaToCoverage===!0?0.5:Jt.alphaTest,Ir.map=Jt.map,Ir.clipShadows=Jt.clipShadows,Ir.clippingPlanes=Jt.clippingPlanes,Ir.clipIntersection=Jt.clipIntersection,Ir.displacementMap=Jt.displacementMap,Ir.displacementScale=Jt.displacementScale,Ir.displacementBias=Jt.displacementBias,Ir.wireframeLinewidth=Jt.wireframeLinewidth,Ir.linewidth=Jt.linewidth,er.isPointLight===!0&&Ir.isMeshDistanceMaterial===!0){let Tr=O.properties.get(Ir);Tr.light=er}return Ir}function pr(hr,Jt,er,Cr,Ir,Er){if(hr.visible===!1)return;if(hr.layers.test(Ir)&&(hr.isMesh||hr.isLine||hr.isPoints)){if((hr.castShadow||hr.receiveShadow&&Er===J)&&(!hr.frustumCulled||hr.intersectsFrustum(Ue))){hr.modelViewMatrix.multiplyMatrices(er.matrixWorldInverse,hr.matrixWorld);let yr=be.update(hr),Or=hr.material;if(Array.isArray(Or)){let Vr=yr.groups;for(let wr=0,Hr=Vr.length;wr<Hr;wr++){let Dr=Vr[wr],zr=Or[Dr.materialIndex];if(zr&&zr.visible){let ca=Sr(hr,zr,Cr,Er);hr.onBeforeShadow(O,hr,Jt,er,yr,ca,Dr),O.renderBufferDirect(er,null,yr,ca,hr,Dr),hr.onAfterShadow(O,hr,Jt,er,yr,ca,Dr)}}}else if(Or.visible){let Vr=Sr(hr,Or,Cr,Er);hr.onBeforeShadow(O,hr,Jt,er,yr,Vr,null),O.renderBufferDirect(er,null,yr,Vr,hr,null),hr.onAfterShadow(O,hr,Jt,er,yr,Vr,null)}}}let Rr=hr.children;for(let yr=0,Or=Rr.length;yr<Or;yr++)pr(Rr[yr],Jt,er,Cr,Ir,Er)}function gr(hr){hr.target.removeEventListener("dispose",gr);for(let er in dr){let Cr=dr[er],Ir=hr.target.uuid;if(Ir in Cr)Cr[Ir].dispose(),delete Cr[Ir]}}}function gh(O,be){function ne(){let ur=!1,Fr=new u,Wr=null,Zr=new u(0,0,0,0);return{setMask:function(Jr){if(Wr!==Jr&&!ur)O.colorMask(Jr,Jr,Jr,Jr),Wr=Jr},setLocked:function(Jr){ur=Jr},setClear:function(Jr,ea,ua,jr,Ca){if(Ca===!0)Jr*=jr,ea*=jr,ua*=jr;if(Fr.set(Jr,ea,ua,jr),Zr.equals(Fr)===!1)O.clearColor(Jr,ea,ua,jr),Zr.copy(Fr)},reset:function(){ur=!1,Wr=null,Zr.set(-1,0,0,0)}}}function Ue(){let ur=!1,Fr=!1,Wr=null,Zr=null,Jr=null;return{setReversed:function(ea){if(Fr!==ea){let ua=be.get("EXT_clip_control");if(ea)ua.clipControlEXT(ua.LOWER_LEFT_EXT,ua.ZERO_TO_ONE_EXT);else ua.clipControlEXT(ua.LOWER_LEFT_EXT,ua.NEGATIVE_ONE_TO_ONE_EXT);Fr=ea;let jr=Jr;Jr=null,this.setClear(jr)}},getReversed:function(){return Fr},setTest:function(ea){if(ea)fa(O.DEPTH_TEST);else La(O.DEPTH_TEST)},setMask:function(ea){if(Wr!==ea&&!ur)O.depthMask(ea),Wr=ea},setFunc:function(ea){if(Fr)ea=zn[ea];if(Zr!==ea){switch(ea){case Mn:O.depthFunc(O.NEVER);break;case An:O.depthFunc(O.ALWAYS);break;case wn:O.depthFunc(O.LESS);break;case kt:O.depthFunc(O.LEQUAL);break;case En:O.depthFunc(O.EQUAL);break;case Cn:O.depthFunc(O.GEQUAL);break;case Rn:O.depthFunc(O.GREATER);break;case Nn:O.depthFunc(O.NOTEQUAL);break;default:O.depthFunc(O.LEQUAL)}Zr=ea}},setLocked:function(ea){ur=ea},setClear:function(ea){if(Jr!==ea){if(Jr=ea,Fr)ea=1-ea;O.clearDepth(ea)}},reset:function(){ur=!1,Wr=null,Zr=null,Jr=null,Fr=!1}}}function ze(){let ur=!1,Fr=null,Wr=null,Zr=null,Jr=null,ea=null,ua=null,jr=null,Ca=null;return{setTest:function(ha){if(!ur)if(ha)fa(O.STENCIL_TEST);else La(O.STENCIL_TEST)},setMask:function(ha){if(Fr!==ha&&!ur)O.stencilMask(ha),Fr=ha},setFunc:function(ha,ia,Sa){if(Wr!==ha||Zr!==ia||Jr!==Sa)O.stencilFunc(ha,ia,Sa),Wr=ha,Zr=ia,Jr=Sa},setOp:function(ha,ia,Sa){if(ea!==ha||ua!==ia||jr!==Sa)O.stencilOp(ha,ia,Sa),ea=ha,ua=ia,jr=Sa},setLocked:function(ha){ur=ha},setClear:function(ha){if(Ca!==ha)O.clearStencil(ha),Ca=ha},reset:function(){ur=!1,Fr=null,Wr=null,Zr=null,Jr=null,ea=null,ua=null,jr=null,Ca=null}}}let He=new ne,Rt=new Ue,tr=new ze,cr={},dr=new WeakMap,lr={},sr={},rr={},fr=new WeakMap,or=[],xr=null,Vn=!1,qn=null,mr=null,Sr=null,pr=null,gr=null,hr=null,Jt=null,er=new i(0,0,0),Cr=0,Ir=!1,Er=null,Tr=null,Rr=null,yr=null,Or=null,Vr=O.getParameter(O.MAX_COMBINED_TEXTURE_IMAGE_UNITS),wr=!1,Hr=0,Dr=O.getParameter(O.VERSION);if(Dr.indexOf("WebGL")!==-1)Hr=parseFloat(/^WebGL (\d)/.exec(Dr)[1]),wr=Hr>=1;else if(Dr.indexOf("OpenGL ES")!==-1)Hr=parseFloat(/^OpenGL ES (\d)/.exec(Dr)[1]),wr=Hr>=2;let zr=null,ca={},sa=O.getParameter(O.SCISSOR_BOX),Gr=O.getParameter(O.VIEWPORT),Kr=new u().fromArray(sa),$r=new u().fromArray(Gr);function kr(ur,Fr,Wr,Zr){let Jr=new Uint8Array(4),ea=O.createTexture();O.bindTexture(ur,ea),O.texParameteri(ur,O.TEXTURE_MIN_FILTER,O.NEAREST),O.texParameteri(ur,O.TEXTURE_MAG_FILTER,O.NEAREST);for(let ua=0;ua<Wr;ua++)if(ur===O.TEXTURE_3D||ur===O.TEXTURE_2D_ARRAY)O.texImage3D(Fr,0,O.RGBA,1,1,Zr,0,O.RGBA,O.UNSIGNED_BYTE,Jr);else O.texImage2D(Fr+ua,0,O.RGBA,1,1,0,O.RGBA,O.UNSIGNED_BYTE,Jr);return ea}let Qr={};Qr[O.TEXTURE_2D]=kr(O.TEXTURE_2D,O.TEXTURE_2D,1),Qr[O.TEXTURE_CUBE_MAP]=kr(O.TEXTURE_CUBE_MAP,O.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qr[O.TEXTURE_2D_ARRAY]=kr(O.TEXTURE_2D_ARRAY,O.TEXTURE_2D_ARRAY,1,1),Qr[O.TEXTURE_3D]=kr(O.TEXTURE_3D,O.TEXTURE_3D,1,1),He.setClear(0,0,0,1),Rt.setClear(1),tr.setClear(0),fa(O.DEPTH_TEST),Rt.setFunc(kt),Va(!1),$a(an),fa(O.CULL_FACE),Xa(I);function fa(ur){if(lr[ur]!==!0)O.enable(ur),lr[ur]=!0}function La(ur){if(lr[ur]!==!1)O.disable(ur),lr[ur]=!1}function Ta(ur,Fr){if(ur===O.FRAMEBUFFER){if(rr[O.DRAW_FRAMEBUFFER]===Fr&&rr[O.READ_FRAMEBUFFER]===Fr)return!1;return O.bindFramebuffer(O.FRAMEBUFFER,Fr),rr[O.DRAW_FRAMEBUFFER]=Fr,rr[O.READ_FRAMEBUFFER]=Fr,!0}if(rr[ur]===Fr)return!1;return O.bindFramebuffer(ur,Fr),rr[ur]=Fr,!0}function Ea(ur){if(ur===O.FRAMEBUFFER)ur=O.DRAW_FRAMEBUFFER;return rr[ur]||null}function _a(ur,Fr){let Wr=or,Zr=!1;if(ur){if(Wr=fr.get(Fr),Wr===void 0)Wr=[],fr.set(Fr,Wr);let Jr=ur.textures;if(Wr.length!==Jr.length||Wr[0]!==O.COLOR_ATTACHMENT0){for(let ea=0,ua=Jr.length;ea<ua;ea++)Wr[ea]=O.COLOR_ATTACHMENT0+ea;Wr.length=Jr.length,Zr=!0}}else if(Wr[0]!==O.BACK)Wr[0]=O.BACK,Zr=!0;if(Zr)O.drawBuffers(Wr)}function Ra(ur){if(xr!==ur)return O.useProgram(ur),xr=ur,!0;return!1}let Ga={[B]:O.FUNC_ADD,[ln]:O.FUNC_SUBTRACT,[un]:O.FUNC_REVERSE_SUBTRACT};Ga[cn]=O.MIN,Ga[dn]=O.MAX;let ka={[ie]:O.ZERO,[hn]:O.ONE,[fn]:O.SRC_COLOR,[Ke]:O.SRC_ALPHA,[yn]:O.SRC_ALPHA_SATURATE,[xn]:O.DST_COLOR,[mn]:O.DST_ALPHA,[pn]:O.ONE_MINUS_SRC_COLOR,[Ze]:O.ONE_MINUS_SRC_ALPHA,[_n]:O.ONE_MINUS_DST_COLOR,[gn]:O.ONE_MINUS_DST_ALPHA,[Sn]:O.CONSTANT_COLOR,[vn]:O.ONE_MINUS_CONSTANT_COLOR,[Tn]:O.CONSTANT_ALPHA,[bn]:O.ONE_MINUS_CONSTANT_ALPHA};function Xa(ur,Fr,Wr,Zr,Jr,ea,ua,jr,Ca,ha){if(ur===I){if(Vn===!0)La(O.BLEND),Vn=!1;return}if(Vn===!1)fa(O.BLEND),Vn=!0;if(ur!==ge){if(ur!==qn||ha!==Ir){if(mr!==B||gr!==B)O.blendEquation(O.FUNC_ADD),mr=B,gr=B;if(ha)switch(ur){case G:O.blendFuncSeparate(O.ONE,O.ONE_MINUS_SRC_ALPHA,O.ONE,O.ONE_MINUS_SRC_ALPHA);break;case fe:O.blendFunc(O.ONE,O.ONE);break;case pe:O.blendFuncSeparate(O.ZERO,O.ONE_MINUS_SRC_COLOR,O.ZERO,O.ONE);break;case me:O.blendFuncSeparate(O.DST_COLOR,O.ONE_MINUS_SRC_ALPHA,O.ZERO,O.ONE);break;default:t("WebGLState: Invalid blending: ",ur);break}else switch(ur){case G:O.blendFuncSeparate(O.SRC_ALPHA,O.ONE_MINUS_SRC_ALPHA,O.ONE,O.ONE_MINUS_SRC_ALPHA);break;case fe:O.blendFuncSeparate(O.SRC_ALPHA,O.ONE,O.ONE,O.ONE);break;case pe:t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case me:t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:t("WebGLState: Invalid blending: ",ur);break}Sr=null,pr=null,hr=null,Jt=null,er.set(0,0,0),Cr=0,qn=ur,Ir=ha}return}if(Jr=Jr||Fr,ea=ea||Wr,ua=ua||Zr,Fr!==mr||Jr!==gr)O.blendEquationSeparate(Ga[Fr],Ga[Jr]),mr=Fr,gr=Jr;if(Wr!==Sr||Zr!==pr||ea!==hr||ua!==Jt)O.blendFuncSeparate(ka[Wr],ka[Zr],ka[ea],ka[ua]),Sr=Wr,pr=Zr,hr=ea,Jt=ua;if(jr.equals(er)===!1||Ca!==Cr)O.blendColor(jr.r,jr.g,jr.b,Ca),er.copy(jr),Cr=Ca;qn=ur,Ir=!1}function xo(ur,Fr){ur.side===_?La(O.CULL_FACE):fa(O.CULL_FACE);let Wr=ur.side===g;if(Fr)Wr=!Wr;Va(Wr),ur.blending===G&&ur.transparent===!1?Xa(I):Xa(ur.blending,ur.blendEquation,ur.blendSrc,ur.blendDst,ur.blendEquationAlpha,ur.blendSrcAlpha,ur.blendDstAlpha,ur.blendColor,ur.blendAlpha,ur.premultipliedAlpha),Rt.setFunc(ur.depthFunc),Rt.setTest(ur.depthTest),Rt.setMask(ur.depthWrite),He.setMask(ur.colorWrite);let Zr=ur.stencilWrite;if(tr.setTest(Zr),Zr)tr.setMask(ur.stencilWriteMask),tr.setFunc(ur.stencilFunc,ur.stencilRef,ur.stencilFuncMask),tr.setOp(ur.stencilFail,ur.stencilZFail,ur.stencilZPass);no(ur.polygonOffset,ur.polygonOffsetFactor,ur.polygonOffsetUnits),ur.alphaToCoverage===!0?fa(O.SAMPLE_ALPHA_TO_COVERAGE):La(O.SAMPLE_ALPHA_TO_COVERAGE)}function Va(ur){if(Er!==ur){if(ur)O.frontFace(O.CW);else O.frontFace(O.CCW);Er=ur}}function $a(ur){if(ur!==Kn){if(fa(O.CULL_FACE),ur!==Tr)if(ur===an)O.cullFace(O.BACK);else if(ur===Zn)O.cullFace(O.FRONT);else O.cullFace(O.FRONT_AND_BACK)}else La(O.CULL_FACE);Tr=ur}function uo(ur){if(ur!==Rr){if(wr)O.lineWidth(ur);Rr=ur}}function no(ur,Fr,Wr){if(ur){if(fa(O.POLYGON_OFFSET_FILL),yr!==Fr||Or!==Wr){if(yr=Fr,Or=Wr,Rt.getReversed())Fr=-Fr,Wr=-Wr;O.polygonOffset(Fr,Wr)}}else La(O.POLYGON_OFFSET_FILL)}function Za(ur){if(ur)fa(O.SCISSOR_TEST);else La(O.SCISSOR_TEST)}function vr(ur){if(ur===void 0)ur=O.TEXTURE0+Vr-1;if(zr!==ur)O.activeTexture(ur),zr=ur}function So(ur,Fr,Wr){if(Wr===void 0)if(zr===null)Wr=O.TEXTURE0+Vr-1;else Wr=zr;let Zr=ca[Wr];if(Zr===void 0)Zr={type:void 0,texture:void 0},ca[Wr]=Zr;if(Zr.type!==ur||Zr.texture!==Fr){if(zr!==Wr)O.activeTexture(Wr),zr=Wr;O.bindTexture(ur,Fr||Qr[ur]),Zr.type=ur,Zr.texture=Fr}}function Fa(){let ur=ca[zr];if(ur!==void 0&&ur.type!==void 0)O.bindTexture(ur.type,null),ur.type=void 0,ur.texture=void 0}function Qa(){try{O.compressedTexImage2D(...arguments)}catch(ur){t("WebGLState:",ur)}}function aa(){try{O.compressedTexImage3D(...arguments)}catch(ur){t("WebGLState:",ur)}}function Ha(){try{O.texSubImage2D(...arguments)}catch(ur){t("WebGLState:",ur)}}function va(){try{O.texSubImage3D(...arguments)}catch(ur){t("WebGLState:",ur)}}function Aa(){try{O.compressedTexSubImage2D(...arguments)}catch(ur){t("WebGLState:",ur)}}function ta(){try{O.compressedTexSubImage3D(...arguments)}catch(ur){t("WebGLState:",ur)}}function nr(){try{O.texStorage2D(...arguments)}catch(ur){t("WebGLState:",ur)}}function Xn(){try{O.texStorage3D(...arguments)}catch(ur){t("WebGLState:",ur)}}function Ar(){try{O.texImage2D(...arguments)}catch(ur){t("WebGLState:",ur)}}function Br(){try{O.texImage3D(...arguments)}catch(ur){t("WebGLState:",ur)}}function Nr(ur){if(sr[ur]!==void 0)return sr[ur];else return O.getParameter(ur)}function qr(ur,Fr){if(sr[ur]!==Fr)O.pixelStorei(ur,Fr),sr[ur]=Fr}function Xr(ur){if(Kr.equals(ur)===!1)O.scissor(ur.x,ur.y,ur.z,ur.w),Kr.copy(ur)}function Mr(ur){if($r.equals(ur)===!1)O.viewport(ur.x,ur.y,ur.z,ur.w),$r.copy(ur)}function Pr(ur,Fr){let Wr=dr.get(Fr);if(Wr===void 0)Wr=new WeakMap,dr.set(Fr,Wr);let Zr=Wr.get(ur);if(Zr===void 0)Zr=O.getUniformBlockIndex(Fr,ur.name),O.uniformBlockBinding(Fr,Zr,Zr),Wr.set(ur,Zr)}function Yr(ur,Fr,Wr){let Jr=dr.get(Fr).get(ur);if(cr[Jr]!==Wr)O.bindBufferBase(O.UNIFORM_BUFFER,Jr,Wr),cr[Jr]=Wr}function oa(){O.disable(O.BLEND),O.disable(O.CULL_FACE),O.disable(O.DEPTH_TEST),O.disable(O.POLYGON_OFFSET_FILL),O.disable(O.SCISSOR_TEST),O.disable(O.STENCIL_TEST),O.disable(O.SAMPLE_ALPHA_TO_COVERAGE),O.blendEquation(O.FUNC_ADD),O.blendFunc(O.ONE,O.ZERO),O.blendFuncSeparate(O.ONE,O.ZERO,O.ONE,O.ZERO),O.blendColor(0,0,0,0),O.colorMask(!0,!0,!0,!0),O.clearColor(0,0,0,0),O.depthMask(!0),O.depthFunc(O.LESS),Rt.setReversed(!1),O.clearDepth(1),O.stencilMask(4294967295),O.stencilFunc(O.ALWAYS,0,4294967295),O.stencilOp(O.KEEP,O.KEEP,O.KEEP),O.clearStencil(0),O.cullFace(O.BACK),O.frontFace(O.CCW),O.polygonOffset(0,0),O.activeTexture(O.TEXTURE0),O.bindFramebuffer(O.FRAMEBUFFER,null),O.bindFramebuffer(O.DRAW_FRAMEBUFFER,null),O.bindFramebuffer(O.READ_FRAMEBUFFER,null),O.useProgram(null),O.lineWidth(1),O.scissor(0,0,O.canvas.width,O.canvas.height),O.viewport(0,0,O.canvas.width,O.canvas.height),O.pixelStorei(O.PACK_ALIGNMENT,4),O.pixelStorei(O.UNPACK_ALIGNMENT,4),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,!1),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),O.pixelStorei(O.UNPACK_COLORSPACE_CONVERSION_WEBGL,O.BROWSER_DEFAULT_WEBGL),O.pixelStorei(O.PACK_ROW_LENGTH,0),O.pixelStorei(O.PACK_SKIP_PIXELS,0),O.pixelStorei(O.PACK_SKIP_ROWS,0),O.pixelStorei(O.UNPACK_ROW_LENGTH,0),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,0),O.pixelStorei(O.UNPACK_SKIP_PIXELS,0),O.pixelStorei(O.UNPACK_SKIP_ROWS,0),O.pixelStorei(O.UNPACK_SKIP_IMAGES,0),lr={},sr={},zr=null,ca={},rr={},cr={},fr=new WeakMap,or=[],xr=null,Vn=!1,qn=null,mr=null,Sr=null,pr=null,gr=null,hr=null,Jt=null,er=new i(0,0,0),Cr=0,Ir=!1,Er=null,Tr=null,Rr=null,yr=null,Or=null,Kr.set(0,0,O.canvas.width,O.canvas.height),$r.set(0,0,O.canvas.width,O.canvas.height),He.reset(),Rt.reset(),tr.reset()}return{buffers:{color:He,depth:Rt,stencil:tr},enable:fa,disable:La,bindFramebuffer:Ta,getBoundFramebuffer:Ea,drawBuffers:_a,useProgram:Ra,setBlending:Xa,setMaterial:xo,setFlipSided:Va,setCullFace:$a,setLineWidth:uo,setPolygonOffset:no,setScissorTest:Za,activeTexture:vr,bindTexture:So,unbindTexture:Fa,compressedTexImage2D:Qa,compressedTexImage3D:aa,texImage2D:Ar,texImage3D:Br,pixelStorei:qr,getParameter:Nr,updateUBOMapping:Pr,uniformBlockBinding:Yr,texStorage2D:nr,texStorage3D:Xn,texSubImage2D:Ha,texSubImage3D:va,compressedTexSubImage2D:Aa,compressedTexSubImage3D:ta,scissor:Xr,viewport:Mr,reset:oa}}function _h(O,be,ne,Ue,ze,He,Rt){let tr=be.has("WEBGL_multisampled_render_to_texture")?be.get("WEBGL_multisampled_render_to_texture"):null,cr=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),dr=new n,lr=new WeakMap,sr=new Set,rr,fr=new WeakMap,or=new Set,xr=new FinalizationRegistry((nr)=>or.delete(nr)),Vn=!1;try{Vn=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(nr){}function qn(nr,Xn){return Vn?new OffscreenCanvas(nr,Xn):ss("canvas")}function mr(nr,Xn,Ar){let Br=1,Nr=ta(nr);if(Nr.width>Ar||Nr.height>Ar)Br=Ar/Math.max(Nr.width,Nr.height);if(Br<1)if(typeof HTMLImageElement<"u"&&nr instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&nr instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&nr instanceof ImageBitmap||typeof VideoFrame<"u"&&nr instanceof VideoFrame){let qr=Math.floor(Br*Nr.width),Xr=Math.floor(Br*Nr.height);if(rr===void 0)rr=qn(qr,Xr);let Mr=Xn?qn(qr,Xr):rr;return Mr.width=qr,Mr.height=Xr,Mr.getContext("2d").drawImage(nr,0,0,qr,Xr),s("WebGLRenderer: Texture has been resized from ("+Nr.width+"x"+Nr.height+") to ("+qr+"x"+Xr+")."),Mr}else{if("data"in nr)s("WebGLRenderer: Image in DataTexture is too big ("+Nr.width+"x"+Nr.height+").");return nr}return nr}function Sr(nr){if(nr.type===h&&(be.has("OES_texture_float_linear")===!1||be.has("EXT_color_buffer_float")===!1))return!1;return nr.generateMipmaps}function pr(nr){O.generateMipmap(nr)}function gr(nr){if(nr.isWebGLCubeRenderTarget)return O.TEXTURE_CUBE_MAP;if(nr.isWebGL3DRenderTarget)return O.TEXTURE_3D;if(nr.isWebGLArrayRenderTarget||nr.isCompressedArrayTexture)return O.TEXTURE_2D_ARRAY;return O.TEXTURE_2D}function hr(nr,Xn,Ar,Br,Nr,qr=!1){if(nr!==null){if(O[nr]!==void 0)return O[nr];s("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+nr+"'")}let Xr;if(Br){if(Xr=be.get("EXT_texture_norm16"),!Xr)s("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Mr=Xn;if(Xn===O.RED){if(Ar===O.FLOAT)Mr=O.R32F;if(Ar===O.HALF_FLOAT)Mr=O.R16F;if(Ar===O.UNSIGNED_BYTE)Mr=O.R8;if(Ar===O.UNSIGNED_SHORT&&Xr)Mr=Xr.R16_EXT;if(Ar===O.SHORT&&Xr)Mr=Xr.R16_SNORM_EXT}if(Xn===O.RED_INTEGER){if(Ar===O.UNSIGNED_BYTE)Mr=O.R8UI;if(Ar===O.UNSIGNED_SHORT)Mr=O.R16UI;if(Ar===O.UNSIGNED_INT)Mr=O.R32UI;if(Ar===O.BYTE)Mr=O.R8I;if(Ar===O.SHORT)Mr=O.R16I;if(Ar===O.INT)Mr=O.R32I}if(Xn===O.RG){if(Ar===O.FLOAT)Mr=O.RG32F;if(Ar===O.HALF_FLOAT)Mr=O.RG16F;if(Ar===O.UNSIGNED_BYTE)Mr=O.RG8;if(Ar===O.UNSIGNED_SHORT&&Xr)Mr=Xr.RG16_EXT;if(Ar===O.SHORT&&Xr)Mr=Xr.RG16_SNORM_EXT}if(Xn===O.RG_INTEGER){if(Ar===O.UNSIGNED_BYTE)Mr=O.RG8UI;if(Ar===O.UNSIGNED_SHORT)Mr=O.RG16UI;if(Ar===O.UNSIGNED_INT)Mr=O.RG32UI;if(Ar===O.BYTE)Mr=O.RG8I;if(Ar===O.SHORT)Mr=O.RG16I;if(Ar===O.INT)Mr=O.RG32I}if(Xn===O.RGB_INTEGER){if(Ar===O.UNSIGNED_BYTE)Mr=O.RGB8UI;if(Ar===O.UNSIGNED_SHORT)Mr=O.RGB16UI;if(Ar===O.UNSIGNED_INT)Mr=O.RGB32UI;if(Ar===O.BYTE)Mr=O.RGB8I;if(Ar===O.SHORT)Mr=O.RGB16I;if(Ar===O.INT)Mr=O.RGB32I}if(Xn===O.RGBA_INTEGER){if(Ar===O.UNSIGNED_BYTE)Mr=O.RGBA8UI;if(Ar===O.UNSIGNED_SHORT)Mr=O.RGBA16UI;if(Ar===O.UNSIGNED_INT)Mr=O.RGBA32UI;if(Ar===O.BYTE)Mr=O.RGBA8I;if(Ar===O.SHORT)Mr=O.RGBA16I;if(Ar===O.INT)Mr=O.RGBA32I}if(Xn===O.RGB){if(Ar===O.UNSIGNED_SHORT&&Xr)Mr=Xr.RGB16_EXT;if(Ar===O.SHORT&&Xr)Mr=Xr.RGB16_SNORM_EXT;if(Ar===O.UNSIGNED_INT_5_9_9_9_REV)Mr=O.RGB9_E5;if(Ar===O.UNSIGNED_INT_10F_11F_11F_REV)Mr=O.R11F_G11F_B10F}if(Xn===O.RGBA){let Pr=qr?Zt:a.getTransfer(Nr);if(Ar===O.FLOAT)Mr=O.RGBA32F;if(Ar===O.HALF_FLOAT)Mr=O.RGBA16F;if(Ar===O.UNSIGNED_BYTE)Mr=Pr===r?O.SRGB8_ALPHA8:O.RGBA8;if(Ar===O.UNSIGNED_SHORT&&Xr)Mr=Xr.RGBA16_EXT;if(Ar===O.SHORT&&Xr)Mr=Xr.RGBA16_SNORM_EXT;if(Ar===O.UNSIGNED_SHORT_4_4_4_4)Mr=O.RGBA4;if(Ar===O.UNSIGNED_SHORT_5_5_5_1)Mr=O.RGB5_A1}if(Mr===O.R16F||Mr===O.R32F||Mr===O.RG16F||Mr===O.RG32F||Mr===O.RGBA16F||Mr===O.RGBA32F)be.get("EXT_color_buffer_float");return Mr}function Jt(nr,Xn){let Ar;if(nr){if(Xn===null||Xn===m||Xn===L)Ar=O.DEPTH24_STENCIL8;else if(Xn===h)Ar=O.DEPTH32F_STENCIL8;else if(Xn===q)Ar=O.DEPTH24_STENCIL8,s("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(Xn===null||Xn===m||Xn===L)Ar=O.DEPTH_COMPONENT24;else if(Xn===h)Ar=O.DEPTH_COMPONENT32F;else if(Xn===q)Ar=O.DEPTH_COMPONENT16;return Ar}function er(nr,Xn){if(Sr(nr)===!0||nr.isFramebufferTexture&&nr.minFilter!==p&&nr.minFilter!==x)return Math.log2(Math.max(Xn.width,Xn.height))+1;else if(nr.mipmaps.length>0)return nr.mipmaps.length;else if(nr.isCompressedTexture&&Array.isArray(nr.image))return Xn.mipmaps.length;else return 1}function Cr(nr){let Xn=new WeakRef(nr);Ue.get(nr).__ref=Xn,or.add(Xn),xr.register(nr,Xn,Xn)}function Ir(nr){let Xn=Ue.get(nr).__ref;if(Xn===void 0)return;or.delete(Xn),xr.unregister(Xn)}function Er(nr){Rr(nr.target)}function Tr(nr){yr(nr.target)}function Rr(nr){if(nr.removeEventListener("dispose",Er),Ir(nr),Vr(nr),nr.isVideoTexture)lr.delete(nr);if(nr.isHTMLTexture)sr.delete(nr)}function yr(nr){nr.removeEventListener("dispose",Tr),Ir(nr),Hr(nr)}function Or(){for(let nr of or){let Xn=nr.deref();if(Xn===void 0)continue;if(Xn.isRenderTarget===!0)yr(Xn);else Rr(Xn)}or.clear(),sr.clear()}function Vr(nr){let Xn=Ue.get(nr);if(Xn.__webglInit===void 0)return;let Ar=nr.source,Br=fr.get(Ar);if(Br){let Nr=Br[Xn.__cacheKey];if(Nr.usedTimes--,Nr.usedTimes===0)wr(nr);if(Object.keys(Br).length===0)fr.delete(Ar)}Ue.remove(nr)}function wr(nr){let Xn=Ue.get(nr);O.deleteTexture(Xn.__webglTexture);let Ar=nr.source,Br=fr.get(Ar);delete Br[Xn.__cacheKey],Rt.memory.textures--}function Hr(nr){let Xn=Ue.get(nr);if(Xn.__depthDisposeCallback)Xn.__depthDisposeCallback();let Ar=nr.depthTexture;if(Ar&&Ar.renderTarget===nr)Rr(Ar);if(nr.isWebGLCubeRenderTarget)for(let Nr=0;Nr<6;Nr++){if(Array.isArray(Xn.__webglFramebuffer[Nr]))for(let qr=0;qr<Xn.__webglFramebuffer[Nr].length;qr++)O.deleteFramebuffer(Xn.__webglFramebuffer[Nr][qr]);else O.deleteFramebuffer(Xn.__webglFramebuffer[Nr]);if(Xn.__webglDepthbuffer)O.deleteRenderbuffer(Xn.__webglDepthbuffer[Nr])}else{if(Array.isArray(Xn.__webglFramebuffer))for(let Nr=0;Nr<Xn.__webglFramebuffer.length;Nr++)O.deleteFramebuffer(Xn.__webglFramebuffer[Nr]);else O.deleteFramebuffer(Xn.__webglFramebuffer);if(Xn.__webglDepthbuffer)O.deleteRenderbuffer(Xn.__webglDepthbuffer);if(Xn.__webglMultisampledFramebuffer)O.deleteFramebuffer(Xn.__webglMultisampledFramebuffer);if(Xn.__webglColorRenderbuffer){for(let Nr=0;Nr<Xn.__webglColorRenderbuffer.length;Nr++)if(Xn.__webglColorRenderbuffer[Nr])O.deleteRenderbuffer(Xn.__webglColorRenderbuffer[Nr])}if(Xn.__webglDepthRenderbuffer)O.deleteRenderbuffer(Xn.__webglDepthRenderbuffer)}let Br=nr.textures;for(let Nr=0,qr=Br.length;Nr<qr;Nr++){let Xr=Ue.get(Br[Nr]);if(Xr.__webglTexture)O.deleteTexture(Xr.__webglTexture),Rt.memory.textures--;Ue.remove(Br[Nr])}Ue.remove(nr)}let Dr=0;function zr(){Dr=0}function ca(){return Dr}function sa(nr){Dr=nr}function Gr(){let nr=Dr;if(nr>=ze.maxTextures)s("WebGLTextures: Trying to use "+(nr+1)+" texture units while this GPU supports only "+ze.maxTextures);return Dr+=1,nr}function Kr(nr){let Xn=[];return Xn.push(nr.wrapS),Xn.push(nr.wrapT),Xn.push(nr.wrapR||0),Xn.push(nr.magFilter),Xn.push(nr.minFilter),Xn.push(nr.anisotropy),Xn.push(nr.internalFormat),Xn.push(nr.format),Xn.push(nr.type),Xn.push(nr.generateMipmaps),Xn.push(nr.mipmapsAutoUpdate),Xn.push(nr.premultiplyAlpha),Xn.push(nr.flipY),Xn.push(nr.unpackAlignment),Xn.push(nr.colorSpace),Xn.join()}function $r(nr,Xn){let Ar=Ue.get(nr);if(nr.isVideoTexture)va(nr);if(nr.isRenderTargetTexture===!1&&nr.isExternalTexture!==!0&&nr.version>0&&Ar.__version!==nr.version){let Br=nr.image;if(Br===null)s("WebGLRenderer: Texture marked for update but no image data found.");else if(Br.complete===!1)s("WebGLRenderer: Texture marked for update but image is incomplete");else{Xa(Ar,nr,Xn);return}}else if(nr.isExternalTexture)Ar.__webglTexture=nr.sourceTexture?nr.sourceTexture:null;ne.bindTexture(O.TEXTURE_2D,Ar.__webglTexture,O.TEXTURE0+Xn)}function kr(nr,Xn){let Ar=Ue.get(nr);if(nr.isRenderTargetTexture===!1&&nr.version>0&&Ar.__version!==nr.version){Xa(Ar,nr,Xn);return}else if(nr.isExternalTexture)Ar.__webglTexture=nr.sourceTexture?nr.sourceTexture:null;ne.bindTexture(O.TEXTURE_2D_ARRAY,Ar.__webglTexture,O.TEXTURE0+Xn)}function Qr(nr,Xn){let Ar=Ue.get(nr);if(nr.isRenderTargetTexture===!1&&nr.version>0&&Ar.__version!==nr.version){Xa(Ar,nr,Xn);return}ne.bindTexture(O.TEXTURE_3D,Ar.__webglTexture,O.TEXTURE0+Xn)}function fa(nr,Xn){let Ar=Ue.get(nr);if(nr.version>0&&Ar.__version!==nr.version){xo(Ar,nr,Xn);return}ne.bindTexture(O.TEXTURE_CUBE_MAP,Ar.__webglTexture,O.TEXTURE0+Xn)}let La={[je]:O.REPEAT,[ae]:O.CLAMP_TO_EDGE,[Je]:O.MIRRORED_REPEAT},Ta={[p]:O.NEAREST,[we]:O.NEAREST_MIPMAP_NEAREST,[xe]:O.NEAREST_MIPMAP_LINEAR,[x]:O.LINEAR,[Gt]:O.LINEAR_MIPMAP_NEAREST,[V]:O.LINEAR_MIPMAP_LINEAR},Ea={[On]:O.NEVER,[jt]:O.ALWAYS,[Ct]:O.LESS,[Te]:O.LEQUAL,[kn]:O.EQUAL,[le]:O.GEQUAL,[Ve]:O.GREATER,[Gn]:O.NOTEQUAL};function _a(nr,Xn){let{magFilter:Ar,minFilter:Br}=Xn;if(Xn.type===h&&Xn.format!==C&&Xn.format!==M&&be.has("OES_texture_float_linear")===!1){if(Ar!==p||Br!==p&&Br!==we)c("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");Ar=p,Br=Br!==p&&Br!==x&&Xn.mipmaps.length>0?we:p}if(O.texParameteri(nr,O.TEXTURE_WRAP_S,La[Xn.wrapS]),O.texParameteri(nr,O.TEXTURE_WRAP_T,La[Xn.wrapT]),nr===O.TEXTURE_3D||nr===O.TEXTURE_2D_ARRAY)O.texParameteri(nr,O.TEXTURE_WRAP_R,La[Xn.wrapR]);if(O.texParameteri(nr,O.TEXTURE_MAG_FILTER,Ta[Ar]),O.texParameteri(nr,O.TEXTURE_MIN_FILTER,Ta[Br]),Xn.compareFunction)O.texParameteri(nr,O.TEXTURE_COMPARE_MODE,O.COMPARE_REF_TO_TEXTURE),O.texParameteri(nr,O.TEXTURE_COMPARE_FUNC,Ea[Xn.compareFunction]);if(be.has("EXT_texture_filter_anisotropic")===!0){if(Xn.magFilter===p)return;if(Xn.minFilter!==xe&&Xn.minFilter!==V)return;if(Xn.type===h&&be.has("OES_texture_float_linear")===!1)return;if(Xn.anisotropy>1||Ue.get(Xn).__currentAnisotropy){let Nr=be.get("EXT_texture_filter_anisotropic");O.texParameterf(nr,Nr.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(Xn.anisotropy,ze.getMaxAnisotropy())),Ue.get(Xn).__currentAnisotropy=Xn.anisotropy}}}function Ra(nr,Xn){let Ar=!1;if(nr.__webglInit===void 0)nr.__webglInit=!0,Xn.addEventListener("dispose",Er),Cr(Xn);let Br=Xn.source,Nr=fr.get(Br);if(Nr===void 0)Nr={},fr.set(Br,Nr);let qr=Kr(Xn);if(qr!==nr.__cacheKey){if(Nr[qr]===void 0)Nr[qr]={texture:O.createTexture(),usedTimes:0},Rt.memory.textures++,Ar=!0;Nr[qr].usedTimes++;let Xr=Nr[nr.__cacheKey];if(Xr!==void 0){if(Nr[nr.__cacheKey].usedTimes--,Xr.usedTimes===0)wr(Xn)}nr.__cacheKey=qr,nr.__webglTexture=Nr[qr].texture}return Ar}function Ga(nr,Xn,Ar){return Math.floor(Math.floor(nr/Ar)/Xn)}function ka(nr,Xn,Ar,Br){let qr=nr.updateRanges;if(qr.length===0)ne.texSubImage2D(O.TEXTURE_2D,0,0,0,Xn.width,Xn.height,Ar,Br,Xn.data);else{qr.sort((oa,ur)=>oa.start-ur.start);let Xr=0;for(let oa=1;oa<qr.length;oa++){let ur=qr[Xr],Fr=qr[oa],Wr=ur.start+ur.count,Zr=Ga(Fr.start,Xn.width,4),Jr=Ga(ur.start,Xn.width,4);if(Fr.start<=Wr+1&&Zr===Jr&&Ga(Fr.start+Fr.count-1,Xn.width,4)===Zr)ur.count=Math.max(ur.count,Fr.start+Fr.count-ur.start);else++Xr,qr[Xr]=Fr}qr.length=Xr+1;let Mr=ne.getParameter(O.UNPACK_ROW_LENGTH),Pr=ne.getParameter(O.UNPACK_SKIP_PIXELS),Yr=ne.getParameter(O.UNPACK_SKIP_ROWS);ne.pixelStorei(O.UNPACK_ROW_LENGTH,Xn.width);for(let oa=0,ur=qr.length;oa<ur;oa++){let Fr=qr[oa],Wr=Math.floor(Fr.start/4),Zr=Math.ceil(Fr.count/4),Jr=Wr%Xn.width,ea=Math.floor(Wr/Xn.width),ua=Zr,jr=1;ne.pixelStorei(O.UNPACK_SKIP_PIXELS,Jr),ne.pixelStorei(O.UNPACK_SKIP_ROWS,ea),ne.texSubImage2D(O.TEXTURE_2D,0,Jr,ea,ua,1,Ar,Br,Xn.data)}nr.clearUpdateRanges(),ne.pixelStorei(O.UNPACK_ROW_LENGTH,Mr),ne.pixelStorei(O.UNPACK_SKIP_PIXELS,Pr),ne.pixelStorei(O.UNPACK_SKIP_ROWS,Yr)}}function Xa(nr,Xn,Ar){let Br=O.TEXTURE_2D;if(Xn.isDataArrayTexture||Xn.isCompressedArrayTexture)Br=O.TEXTURE_2D_ARRAY;if(Xn.isData3DTexture)Br=O.TEXTURE_3D;let Nr=Ra(nr,Xn),qr=Xn.source;ne.bindTexture(Br,nr.__webglTexture,O.TEXTURE0+Ar);let Xr=Ue.get(qr);if(qr.version!==Xr.__version||Nr===!0){if(ne.activeTexture(O.TEXTURE0+Ar),(typeof ImageBitmap<"u"&&Xn.image instanceof ImageBitmap)===!1){let jr=a.getPrimaries(a.workingColorSpace),Ca=Xn.colorSpace===X?null:a.getPrimaries(Xn.colorSpace),ha=Xn.colorSpace===X||jr===Ca?O.NONE:O.BROWSER_DEFAULT_WEBGL;ne.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Xn.flipY),ne.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Xn.premultiplyAlpha),ne.pixelStorei(O.UNPACK_COLORSPACE_CONVERSION_WEBGL,ha)}ne.pixelStorei(O.UNPACK_ALIGNMENT,Xn.unpackAlignment);let Pr=mr(Xn.image,!1,ze.maxTextureSize);Pr=Aa(Xn,Pr);let Yr=He.convert(Xn.format,Xn.colorSpace),oa=He.convert(Xn.type),ur=hr(Xn.internalFormat,Yr,oa,Xn.normalized,Xn.colorSpace,Xn.isVideoTexture);_a(Br,Xn);let Fr,Wr=Xn.mipmaps,Zr=Xn.isVideoTexture!==!0,Jr=Xr.__version===void 0||Nr===!0,ea=qr.dataReady,ua=er(Xn,Pr);if(Xn.isDepthTexture){if(ur=Jt(Xn.format===M,Xn.type),Jr)if(Zr)ne.texStorage2D(O.TEXTURE_2D,1,ur,Pr.width,Pr.height);else ne.texImage2D(O.TEXTURE_2D,0,ur,Pr.width,Pr.height,0,Yr,oa,null)}else if(Xn.isDataTexture)if(Wr.length>0){if(Zr&&Jr)ne.texStorage2D(O.TEXTURE_2D,ua,ur,Wr[0].width,Wr[0].height);for(let jr=0,Ca=Wr.length;jr<Ca;jr++)if(Fr=Wr[jr],Zr){if(ea)ne.texSubImage2D(O.TEXTURE_2D,jr,0,0,Fr.width,Fr.height,Yr,oa,Fr.data)}else ne.texImage2D(O.TEXTURE_2D,jr,ur,Fr.width,Fr.height,0,Yr,oa,Fr.data);Xn.generateMipmaps=!1}else if(Zr){if(Jr)ne.texStorage2D(O.TEXTURE_2D,ua,ur,Pr.width,Pr.height);if(ea)ka(Xn,Pr,Yr,oa)}else ne.texImage2D(O.TEXTURE_2D,0,ur,Pr.width,Pr.height,0,Yr,oa,Pr.data);else if(Xn.isCompressedTexture)if(Xn.isCompressedArrayTexture){if(Zr&&Jr)ne.texStorage3D(O.TEXTURE_2D_ARRAY,ua,ur,Wr[0].width,Wr[0].height,Pr.depth);for(let jr=0,Ca=Wr.length;jr<Ca;jr++)if(Fr=Wr[jr],Xn.format!==A)if(Yr!==null)if(Zr){if(ea)if(Xn.layerUpdates.size>0){let ha=Ut(Fr.width,Fr.height,Xn.format,Xn.type);for(let ia of Xn.layerUpdates){let Sa=Fr.data.subarray(ia*ha/Fr.data.BYTES_PER_ELEMENT,(ia+1)*ha/Fr.data.BYTES_PER_ELEMENT);ne.compressedTexSubImage3D(O.TEXTURE_2D_ARRAY,jr,0,0,ia,Fr.width,Fr.height,1,Yr,Sa)}}else ne.compressedTexSubImage3D(O.TEXTURE_2D_ARRAY,jr,0,0,0,Fr.width,Fr.height,Pr.depth,Yr,Fr.data)}else ne.compressedTexImage3D(O.TEXTURE_2D_ARRAY,jr,ur,Fr.width,Fr.height,Pr.depth,0,Fr.data,0,0);else s("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Zr){if(ea)ne.texSubImage3D(O.TEXTURE_2D_ARRAY,jr,0,0,0,Fr.width,Fr.height,Pr.depth,Yr,oa,Fr.data)}else ne.texImage3D(O.TEXTURE_2D_ARRAY,jr,ur,Fr.width,Fr.height,Pr.depth,0,Yr,oa,Fr.data);if(Xn.layerUpdates.size>0)Xn.clearLayerUpdates()}else{if(Zr&&Jr)ne.texStorage2D(O.TEXTURE_2D,ua,ur,Wr[0].width,Wr[0].height);for(let jr=0,Ca=Wr.length;jr<Ca;jr++)if(Fr=Wr[jr],Xn.format!==A)if(Yr!==null)if(Zr){if(ea)ne.compressedTexSubImage2D(O.TEXTURE_2D,jr,0,0,Fr.width,Fr.height,Yr,Fr.data)}else ne.compressedTexImage2D(O.TEXTURE_2D,jr,ur,Fr.width,Fr.height,0,Fr.data);else s("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Zr){if(ea)ne.texSubImage2D(O.TEXTURE_2D,jr,0,0,Fr.width,Fr.height,Yr,oa,Fr.data)}else ne.texImage2D(O.TEXTURE_2D,jr,ur,Fr.width,Fr.height,0,Yr,oa,Fr.data)}else if(Xn.isDataArrayTexture)if(Zr){if(Jr)ne.texStorage3D(O.TEXTURE_2D_ARRAY,ua,ur,Pr.width,Pr.height,Pr.depth);if(ea)if(Xn.layerUpdates.size>0){let jr=Ut(Pr.width,Pr.height,Xn.format,Xn.type);for(let Ca of Xn.layerUpdates){let ha=Pr.data.subarray(Ca*jr/Pr.data.BYTES_PER_ELEMENT,(Ca+1)*jr/Pr.data.BYTES_PER_ELEMENT);ne.texSubImage3D(O.TEXTURE_2D_ARRAY,0,0,0,Ca,Pr.width,Pr.height,1,Yr,oa,ha)}Xn.clearLayerUpdates()}else ne.texSubImage3D(O.TEXTURE_2D_ARRAY,0,0,0,0,Pr.width,Pr.height,Pr.depth,Yr,oa,Pr.data)}else ne.texImage3D(O.TEXTURE_2D_ARRAY,0,ur,Pr.width,Pr.height,Pr.depth,0,Yr,oa,Pr.data);else if(Xn.isData3DTexture)if(Zr){if(Jr)ne.texStorage3D(O.TEXTURE_3D,ua,ur,Pr.width,Pr.height,Pr.depth);if(ea)ne.texSubImage3D(O.TEXTURE_3D,0,0,0,0,Pr.width,Pr.height,Pr.depth,Yr,oa,Pr.data)}else ne.texImage3D(O.TEXTURE_3D,0,ur,Pr.width,Pr.height,Pr.depth,0,Yr,oa,Pr.data);else if(Xn.isFramebufferTexture){if(Jr)if(Zr)ne.texStorage2D(O.TEXTURE_2D,ua,ur,Pr.width,Pr.height);else{let jr=Pr.width,Ca=Pr.height;for(let ha=0;ha<ua;ha++)ne.texImage2D(O.TEXTURE_2D,ha,ur,jr,Ca,0,Yr,oa,null),jr>>=1,Ca>>=1}}else if(Xn.isHTMLTexture){if(typeof O.texElementSubImage2D==="function"){let jr=O.canvas;if(jr.getAttribute("content")!=="drawable")jr.setAttribute("content","drawable");if(!Pr.hasAttribute("drawable"))Pr.setAttribute("drawable","");if(Pr.parentNode!==jr){jr.appendChild(Pr),sr.add(Xn),jr.onpaint=(Sa)=>{let Ia=Sa.changedElements;for(let so of sr)if(Ia.includes(so.image))so.needsUpdate=!0},jr.requestPaint();return}let Ca;try{Ca=jr.getElementImageDefaultSize(Pr)}catch(Sa){if(Sa.name!=="InvalidStateError")throw Sa;jr.requestPaint();return}let ha=Math.ceil(Ca.width),ia=Math.ceil(Ca.height);if(ha===0||ia===0)return;if(Jr||nr.__width!==ha||nr.__height!==ia)ne.texImage2D(O.TEXTURE_2D,0,O.RGBA8,ha,ia,0,O.RGBA,O.UNSIGNED_BYTE,null),nr.__width=ha,nr.__height=ia;O.texElementSubImage2D(O.TEXTURE_2D,0,0,0,Pr,{width:ha,height:ia}),O.texParameteri(O.TEXTURE_2D,O.TEXTURE_MIN_FILTER,O.LINEAR),O.texParameteri(O.TEXTURE_2D,O.TEXTURE_WRAP_S,O.CLAMP_TO_EDGE),O.texParameteri(O.TEXTURE_2D,O.TEXTURE_WRAP_T,O.CLAMP_TO_EDGE)}}else if(Wr.length>0){if(Zr&&Jr){let jr=ta(Wr[0]);ne.texStorage2D(O.TEXTURE_2D,ua,ur,jr.width,jr.height)}for(let jr=0,Ca=Wr.length;jr<Ca;jr++)if(Fr=Wr[jr],Zr){if(ea)ne.texSubImage2D(O.TEXTURE_2D,jr,0,0,Yr,oa,Fr)}else ne.texImage2D(O.TEXTURE_2D,jr,ur,Yr,oa,Fr);Xn.generateMipmaps=!1}else if(Zr){if(Jr){let jr=ta(Pr);ne.texStorage2D(O.TEXTURE_2D,ua,ur,jr.width,jr.height)}if(ea)ne.texSubImage2D(O.TEXTURE_2D,0,0,0,Yr,oa,Pr)}else ne.texImage2D(O.TEXTURE_2D,0,ur,Yr,oa,Pr);if(Sr(Xn)&&Xn.mipmapsAutoUpdate===!0)pr(Br);if(Xr.__version=qr.version,Xn.onUpdate)Xn.onUpdate(Xn)}nr.__version=Xn.version}function xo(nr,Xn,Ar){if(Xn.image.length!==6)return;let Br=Ra(nr,Xn),Nr=Xn.source;ne.bindTexture(O.TEXTURE_CUBE_MAP,nr.__webglTexture,O.TEXTURE0+Ar);let qr=Ue.get(Nr);if(Nr.version!==qr.__version||Br===!0){ne.activeTexture(O.TEXTURE0+Ar);let Xr=a.getPrimaries(a.workingColorSpace),Mr=Xn.colorSpace===X?null:a.getPrimaries(Xn.colorSpace),Pr=Xn.colorSpace===X||Xr===Mr?O.NONE:O.BROWSER_DEFAULT_WEBGL;ne.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Xn.flipY),ne.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Xn.premultiplyAlpha),ne.pixelStorei(O.UNPACK_ALIGNMENT,Xn.unpackAlignment),ne.pixelStorei(O.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pr);let Yr=Xn.isCompressedTexture||Xn.image[0].isCompressedTexture,oa=Xn.image[0]&&Xn.image[0].isDataTexture,ur=[];for(let ia=0;ia<6;ia++){if(!Yr&&!oa)ur[ia]=mr(Xn.image[ia],!0,ze.maxCubemapSize);else ur[ia]=oa?Xn.image[ia].image:Xn.image[ia];ur[ia]=Aa(Xn,ur[ia])}let Fr=ur[0],Wr=He.convert(Xn.format,Xn.colorSpace),Zr=He.convert(Xn.type),Jr=hr(Xn.internalFormat,Wr,Zr,Xn.normalized,Xn.colorSpace),ea=Xn.isVideoTexture!==!0,ua=qr.__version===void 0||Br===!0,jr=Nr.dataReady,Ca=er(Xn,Fr);_a(O.TEXTURE_CUBE_MAP,Xn);let ha;if(Xn.isDepthTexture){if(Jr=Jt(Xn.format===M,Xn.type),ua)if(ea)ne.texStorage2D(O.TEXTURE_CUBE_MAP,1,Jr,Fr.width,Fr.height);else for(let ia=0;ia<6;ia++)ne.texImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+ia,0,Jr,Fr.width,Fr.height,0,Wr,Zr,null)}else if(Yr){if(ea&&ua)ne.texStorage2D(O.TEXTURE_CUBE_MAP,Ca,Jr,Fr.width,Fr.height);for(let ia=0;ia<6;ia++){ha=ur[ia].mipmaps;for(let Sa=0;Sa<ha.length;Sa++){let Ia=ha[Sa];if(Xn.format!==A)if(Wr!==null)if(ea){if(jr)ne.compressedTexSubImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+ia,Sa,0,0,Ia.width,Ia.height,Wr,Ia.data)}else ne.compressedTexImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+ia,Sa,Jr,Ia.width,Ia.height,0,Ia.data);else s("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(ea){if(jr)ne.texSubImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+ia,Sa,0,0,Ia.width,Ia.height,Wr,Zr,Ia.data)}else ne.texImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+ia,Sa,Jr,Ia.width,Ia.height,0,Wr,Zr,Ia.data)}}}else{if(ha=Xn.mipmaps,ea&&ua){if(ha.length>0)Ca++;let ia=ta(ur[0]);ne.texStorage2D(O.TEXTURE_CUBE_MAP,Ca,Jr,ia.width,ia.height)}for(let ia=0;ia<6;ia++)if(oa){if(ea){if(jr)ne.texSubImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+ia,0,0,0,ur[ia].width,ur[ia].height,Wr,Zr,ur[ia].data)}else ne.texImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+ia,0,Jr,ur[ia].width,ur[ia].height,0,Wr,Zr,ur[ia].data);for(let Sa=0;Sa<ha.length;Sa++){let so=ha[Sa].image[ia].image;if(ea){if(jr)ne.texSubImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+ia,Sa+1,0,0,so.width,so.height,Wr,Zr,so.data)}else ne.texImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+ia,Sa+1,Jr,so.width,so.height,0,Wr,Zr,so.data)}}else{if(ea){if(jr)ne.texSubImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+ia,0,0,0,Wr,Zr,ur[ia])}else ne.texImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+ia,0,Jr,Wr,Zr,ur[ia]);for(let Sa=0;Sa<ha.length;Sa++){let Ia=ha[Sa];if(ea){if(jr)ne.texSubImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+ia,Sa+1,0,0,Wr,Zr,Ia.image[ia])}else ne.texImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+ia,Sa+1,Jr,Wr,Zr,Ia.image[ia])}}}if(Sr(Xn)&&Xn.mipmapsAutoUpdate===!0)pr(O.TEXTURE_CUBE_MAP);if(qr.__version=Nr.version,Xn.onUpdate)Xn.onUpdate(Xn)}nr.__version=Xn.version}function Va(nr,Xn,Ar,Br,Nr,qr){let Xr=He.convert(Ar.format,Ar.colorSpace),Mr=He.convert(Ar.type),Pr=hr(Ar.internalFormat,Xr,Mr,Ar.normalized,Ar.colorSpace),Yr=Ue.get(Xn),oa=Ue.get(Ar);if(oa.__renderTarget=Xn,!Yr.__hasExternalTextures){let ur=Math.max(1,Xn.width>>qr),Fr=Math.max(1,Xn.height>>qr);if(Nr===O.TEXTURE_3D||Nr===O.TEXTURE_2D_ARRAY)ne.texImage3D(Nr,qr,Pr,ur,Fr,Xn.depth,0,Xr,Mr,null);else ne.texImage2D(Nr,qr,Pr,ur,Fr,0,Xr,Mr,null)}if(ne.bindFramebuffer(O.FRAMEBUFFER,nr),Ha(Xn))tr.framebufferTexture2DMultisampleEXT(O.FRAMEBUFFER,Br,Nr,oa.__webglTexture,0,aa(Xn));else if(Nr===O.TEXTURE_2D||Nr>=O.TEXTURE_CUBE_MAP_POSITIVE_X&&Nr<=O.TEXTURE_CUBE_MAP_NEGATIVE_Z)O.framebufferTexture2D(O.FRAMEBUFFER,Br,Nr,oa.__webglTexture,qr);ne.bindFramebuffer(O.FRAMEBUFFER,null)}function $a(nr,Xn,Ar){if(O.bindRenderbuffer(O.RENDERBUFFER,nr),Xn.depthBuffer){let Br=Xn.depthTexture,Nr=Br&&Br.isDepthTexture?Br.type:null,qr=Jt(Xn.stencilBuffer,Nr),Xr=Xn.stencilBuffer?O.DEPTH_STENCIL_ATTACHMENT:O.DEPTH_ATTACHMENT;if(Ha(Xn))tr.renderbufferStorageMultisampleEXT(O.RENDERBUFFER,aa(Xn),qr,Xn.width,Xn.height);else if(Ar)O.renderbufferStorageMultisample(O.RENDERBUFFER,aa(Xn),qr,Xn.width,Xn.height);else O.renderbufferStorage(O.RENDERBUFFER,qr,Xn.width,Xn.height);O.framebufferRenderbuffer(O.FRAMEBUFFER,Xr,O.RENDERBUFFER,nr)}else{let Br=Xn.textures;for(let Nr=0;Nr<Br.length;Nr++){let qr=Br[Nr],Xr=He.convert(qr.format,qr.colorSpace),Mr=He.convert(qr.type),Pr=hr(qr.internalFormat,Xr,Mr,qr.normalized,qr.colorSpace);if(Ha(Xn))tr.renderbufferStorageMultisampleEXT(O.RENDERBUFFER,aa(Xn),Pr,Xn.width,Xn.height);else if(Ar)O.renderbufferStorageMultisample(O.RENDERBUFFER,aa(Xn),Pr,Xn.width,Xn.height);else O.renderbufferStorage(O.RENDERBUFFER,Pr,Xn.width,Xn.height)}}O.bindRenderbuffer(O.RENDERBUFFER,null)}function uo(nr,Xn,Ar){let Br=Xn.isWebGLCubeRenderTarget===!0;if(ne.bindFramebuffer(O.FRAMEBUFFER,nr),!(Xn.depthTexture&&Xn.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Nr=Ue.get(Xn.depthTexture);Nr.__renderTarget=Xn;let qr=Br?Xn.depthTexture.image[0]:Xn.depthTexture.image;if(!Nr.__webglTexture||qr.width!==Xn.width||qr.height!==Xn.height)qr.width=Xn.width,qr.height=Xn.height,Xn.depthTexture.needsUpdate=!0;if(Br)fa(Xn.depthTexture,0);else $r(Xn.depthTexture,0);let Xr=Nr.__webglTexture,Mr=aa(Xn),Pr=Br?O.TEXTURE_CUBE_MAP_POSITIVE_X+Ar:O.TEXTURE_2D,Yr=Xn.depthTexture.format===M?O.DEPTH_STENCIL_ATTACHMENT:O.DEPTH_ATTACHMENT;if(Xn.depthTexture.format===C)if(Ha(Xn))tr.framebufferTexture2DMultisampleEXT(O.FRAMEBUFFER,Yr,Pr,Xr,0,Mr);else O.framebufferTexture2D(O.FRAMEBUFFER,Yr,Pr,Xr,0);else if(Xn.depthTexture.format===M)if(Ha(Xn))tr.framebufferTexture2DMultisampleEXT(O.FRAMEBUFFER,Yr,Pr,Xr,0,Mr);else O.framebufferTexture2D(O.FRAMEBUFFER,Yr,Pr,Xr,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function no(nr){let Xn=Ue.get(nr),Ar=nr.isWebGLCubeRenderTarget===!0;if(Xn.__boundDepthTexture!==nr.depthTexture){let Br=nr.depthTexture;if(Xn.__depthDisposeCallback)Xn.__depthDisposeCallback();if(Br){let Nr=()=>{delete Xn.__boundDepthTexture,delete Xn.__depthDisposeCallback,Br.removeEventListener("dispose",Nr)};Br.addEventListener("dispose",Nr),Xn.__depthDisposeCallback=Nr}Xn.__boundDepthTexture=Br}if(nr.depthTexture&&!Xn.__autoAllocateDepthBuffer)if(Ar)for(let Br=0;Br<6;Br++)uo(Xn.__webglFramebuffer[Br],nr,Br);else if(nr.texture.mipmaps.length>0)uo(Xn.__webglFramebuffer[0],nr,0);else uo(Xn.__webglFramebuffer,nr,0);else if(Ar){Xn.__webglDepthbuffer=[];for(let Br=0;Br<6;Br++)if(ne.bindFramebuffer(O.FRAMEBUFFER,Xn.__webglFramebuffer[Br]),Xn.__webglDepthbuffer[Br]===void 0)Xn.__webglDepthbuffer[Br]=O.createRenderbuffer(),$a(Xn.__webglDepthbuffer[Br],nr,!1);else{let Nr=nr.stencilBuffer?O.DEPTH_STENCIL_ATTACHMENT:O.DEPTH_ATTACHMENT,qr=Xn.__webglDepthbuffer[Br];O.bindRenderbuffer(O.RENDERBUFFER,qr),O.framebufferRenderbuffer(O.FRAMEBUFFER,Nr,O.RENDERBUFFER,qr)}}else{if(nr.texture.mipmaps.length>0)ne.bindFramebuffer(O.FRAMEBUFFER,Xn.__webglFramebuffer[0]);else ne.bindFramebuffer(O.FRAMEBUFFER,Xn.__webglFramebuffer);if(Xn.__webglDepthbuffer===void 0)Xn.__webglDepthbuffer=O.createRenderbuffer(),$a(Xn.__webglDepthbuffer,nr,!1);else{let Nr=nr.stencilBuffer?O.DEPTH_STENCIL_ATTACHMENT:O.DEPTH_ATTACHMENT,qr=Xn.__webglDepthbuffer;O.bindRenderbuffer(O.RENDERBUFFER,qr),O.framebufferRenderbuffer(O.FRAMEBUFFER,Nr,O.RENDERBUFFER,qr)}}ne.bindFramebuffer(O.FRAMEBUFFER,null)}function Za(nr,Xn,Ar){let Br=Ue.get(nr);if(Xn!==void 0)Va(Br.__webglFramebuffer,nr,nr.texture,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,0);if(Ar!==void 0)no(nr)}function vr(nr){let Xn=nr.texture,Ar=Ue.get(nr),Br=Ue.get(Xn);nr.addEventListener("dispose",Tr),Cr(nr);let Nr=nr.textures,qr=nr.isWebGLCubeRenderTarget===!0,Xr=Nr.length>1;if(!Xr){if(Br.__webglTexture===void 0)Br.__webglTexture=O.createTexture();Br.__version=Xn.version,Rt.memory.textures++}if(qr){Ar.__webglFramebuffer=[];for(let Mr=0;Mr<6;Mr++)if(Xn.mipmaps.length>0){Ar.__webglFramebuffer[Mr]=[];for(let Pr=0;Pr<Xn.mipmaps.length;Pr++)Ar.__webglFramebuffer[Mr][Pr]=O.createFramebuffer()}else Ar.__webglFramebuffer[Mr]=O.createFramebuffer()}else{if(Xn.mipmaps.length>0){Ar.__webglFramebuffer=[];for(let Mr=0;Mr<Xn.mipmaps.length;Mr++)Ar.__webglFramebuffer[Mr]=O.createFramebuffer()}else Ar.__webglFramebuffer=O.createFramebuffer();if(Xr)for(let Mr=0,Pr=Nr.length;Mr<Pr;Mr++){let Yr=Ue.get(Nr[Mr]);if(Yr.__webglTexture===void 0)Yr.__webglTexture=O.createTexture(),Rt.memory.textures++}if(nr.samples>0&&Ha(nr)===!1){Ar.__webglMultisampledFramebuffer=O.createFramebuffer(),Ar.__webglColorRenderbuffer=[],ne.bindFramebuffer(O.FRAMEBUFFER,Ar.__webglMultisampledFramebuffer);for(let Mr=0;Mr<Nr.length;Mr++){let Pr=Nr[Mr];Ar.__webglColorRenderbuffer[Mr]=O.createRenderbuffer(),O.bindRenderbuffer(O.RENDERBUFFER,Ar.__webglColorRenderbuffer[Mr]);let Yr=He.convert(Pr.format,Pr.colorSpace),oa=He.convert(Pr.type),ur=hr(Pr.internalFormat,Yr,oa,Pr.normalized,Pr.colorSpace,nr.isXRRenderTarget===!0),Fr=aa(nr);O.renderbufferStorageMultisample(O.RENDERBUFFER,Fr,ur,nr.width,nr.height),O.framebufferRenderbuffer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Mr,O.RENDERBUFFER,Ar.__webglColorRenderbuffer[Mr])}if(O.bindRenderbuffer(O.RENDERBUFFER,null),nr.depthBuffer)Ar.__webglDepthRenderbuffer=O.createRenderbuffer(),$a(Ar.__webglDepthRenderbuffer,nr,!0);ne.bindFramebuffer(O.FRAMEBUFFER,null)}}if(qr){ne.bindTexture(O.TEXTURE_CUBE_MAP,Br.__webglTexture),_a(O.TEXTURE_CUBE_MAP,Xn);for(let Mr=0;Mr<6;Mr++)if(Xn.mipmaps.length>0)for(let Pr=0;Pr<Xn.mipmaps.length;Pr++)Va(Ar.__webglFramebuffer[Mr][Pr],nr,Xn,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Mr,Pr);else Va(Ar.__webglFramebuffer[Mr],nr,Xn,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Mr,0);if(Sr(Xn))pr(O.TEXTURE_CUBE_MAP);else if(Xn.mipmaps.length>0)O.texParameteri(O.TEXTURE_CUBE_MAP,O.TEXTURE_MAX_LEVEL,Xn.mipmaps.length-1);ne.unbindTexture()}else if(Xr){for(let Mr=0,Pr=Nr.length;Mr<Pr;Mr++){let Yr=Nr[Mr],oa=Ue.get(Yr),ur=O.TEXTURE_2D;if(nr.isWebGL3DRenderTarget||nr.isWebGLArrayRenderTarget)ur=nr.isWebGL3DRenderTarget?O.TEXTURE_3D:O.TEXTURE_2D_ARRAY;if(ne.bindTexture(ur,oa.__webglTexture),_a(ur,Yr),Va(Ar.__webglFramebuffer,nr,Yr,O.COLOR_ATTACHMENT0+Mr,ur,0),Sr(Yr))pr(ur)}ne.unbindTexture()}else{let Mr=O.TEXTURE_2D;if(nr.isWebGL3DRenderTarget||nr.isWebGLArrayRenderTarget)Mr=nr.isWebGL3DRenderTarget?O.TEXTURE_3D:O.TEXTURE_2D_ARRAY;if(ne.bindTexture(Mr,Br.__webglTexture),_a(Mr,Xn),Xn.mipmaps.length>0)for(let Pr=0;Pr<Xn.mipmaps.length;Pr++)Va(Ar.__webglFramebuffer[Pr],nr,Xn,O.COLOR_ATTACHMENT0,Mr,Pr);else Va(Ar.__webglFramebuffer,nr,Xn,O.COLOR_ATTACHMENT0,Mr,0);if(Sr(Xn))pr(Mr);else if(Xn.mipmaps.length>0)O.texParameteri(Mr,O.TEXTURE_MAX_LEVEL,Xn.mipmaps.length-1);ne.unbindTexture()}if(nr.depthBuffer)no(nr)}function So(nr){let Xn=nr.textures;for(let Ar=0,Br=Xn.length;Ar<Br;Ar++){let Nr=Xn[Ar];if(Sr(Nr)&&Nr.mipmapsAutoUpdate===!0){let qr=gr(nr),Xr=Ue.get(Nr).__webglTexture;ne.bindTexture(qr,Xr),pr(qr),ne.unbindTexture()}}}let Fa=[];function Qa(nr){if(nr.samples>0){if(Ha(nr)===!1){let{textures:Xn,width:Ar,height:Br}=nr,Nr=O.COLOR_BUFFER_BIT,qr=nr.stencilBuffer?O.DEPTH_STENCIL_ATTACHMENT:O.DEPTH_ATTACHMENT,Xr=Ue.get(nr),Mr=Xn.length>1;if(Mr)for(let Yr=0;Yr<Xn.length;Yr++)ne.bindFramebuffer(O.FRAMEBUFFER,Xr.__webglMultisampledFramebuffer),O.framebufferRenderbuffer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Yr,O.RENDERBUFFER,null),ne.bindFramebuffer(O.FRAMEBUFFER,Xr.__webglFramebuffer),O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0+Yr,O.TEXTURE_2D,null,0);if(ne.bindFramebuffer(O.READ_FRAMEBUFFER,Xr.__webglMultisampledFramebuffer),nr.texture.mipmaps.length>0)ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,Xr.__webglFramebuffer[0]);else ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,Xr.__webglFramebuffer);for(let Yr=0;Yr<Xn.length;Yr++){if(nr.resolveDepthBuffer){if(nr.depthBuffer)Nr|=O.DEPTH_BUFFER_BIT;if(nr.stencilBuffer&&nr.resolveStencilBuffer)Nr|=O.STENCIL_BUFFER_BIT}if(Mr){O.framebufferRenderbuffer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.RENDERBUFFER,Xr.__webglColorRenderbuffer[Yr]);let oa=Ue.get(Xn[Yr]).__webglTexture;O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,oa,0)}if(O.blitFramebuffer(0,0,Ar,Br,0,0,Ar,Br,Nr,O.NEAREST),cr===!0){if(Fa.length=0,Fa.push(O.COLOR_ATTACHMENT0+Yr),nr.depthBuffer&&nr.storeMultisampledDepthBuffer===!1)Fa.push(qr);O.invalidateFramebuffer(O.READ_FRAMEBUFFER,Fa)}}if(ne.bindFramebuffer(O.READ_FRAMEBUFFER,null),ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,null),Mr)for(let Yr=0;Yr<Xn.length;Yr++){ne.bindFramebuffer(O.FRAMEBUFFER,Xr.__webglMultisampledFramebuffer),O.framebufferRenderbuffer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Yr,O.RENDERBUFFER,Xr.__webglColorRenderbuffer[Yr]);let oa=Ue.get(Xn[Yr]).__webglTexture;ne.bindFramebuffer(O.FRAMEBUFFER,Xr.__webglFramebuffer),O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0+Yr,O.TEXTURE_2D,oa,0)}ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,Xr.__webglMultisampledFramebuffer)}else if(nr.depthBuffer&&nr.storeMultisampledDepthBuffer===!1&&cr){let Xn=nr.stencilBuffer?O.DEPTH_STENCIL_ATTACHMENT:O.DEPTH_ATTACHMENT;O.invalidateFramebuffer(O.DRAW_FRAMEBUFFER,[Xn])}}}function aa(nr){return Math.min(ze.maxSamples,nr.samples)}function Ha(nr){let Xn=Ue.get(nr);return nr.samples>0&&be.has("WEBGL_multisampled_render_to_texture")===!0&&Xn.__useRenderToTexture!==!1}function va(nr){let Xn=Rt.render.frame;if(lr.get(nr)!==Xn)lr.set(nr,Xn),nr.update()}function Aa(nr,Xn){let{colorSpace:Ar,format:Br,type:Nr}=nr;if(nr.isCompressedTexture===!0||nr.isVideoTexture===!0)return Xn;if(Ar!==Kt&&Ar!==X)if(a.getTransfer(Ar)===r){if(Br!==A||Nr!==v)s("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else t("WebGLTextures: Unsupported texture color space:",Ar);return Xn}function ta(nr){if(typeof HTMLImageElement<"u"&&nr instanceof HTMLImageElement)dr.width=nr.naturalWidth||nr.width,dr.height=nr.naturalHeight||nr.height;else if(typeof VideoFrame<"u"&&nr instanceof VideoFrame)dr.width=nr.displayWidth,dr.height=nr.displayHeight;else dr.width=nr.width,dr.height=nr.height;return dr}this.allocateTextureUnit=Gr,this.resetTextureUnits=zr,this.getTextureUnits=ca,this.setTextureUnits=sa,this.setTexture2D=$r,this.setTexture2DArray=kr,this.setTexture3D=Qr,this.setTextureCube=fa,this.rebindTextures=Za,this.setupRenderTarget=vr,this.updateRenderTargetMipmap=So,this.updateMultisampleRenderTarget=Qa,this.setupDepthRenderbuffer=no,this.setupFrameBufferTexture=Va,this.useMultisampledRTT=Ha,this.dispose=Or}function Sh(O,be){function ne(Ue,ze=X){let He,Rt=a.getTransfer(ze);if(Ue===v)return O.UNSIGNED_BYTE;if(Ue===Vt)return O.UNSIGNED_SHORT_4_4_4_4;if(Ue===zt)return O.UNSIGNED_SHORT_5_5_5_1;if(Ue===Ht)return O.UNSIGNED_INT_5_9_9_9_REV;if(Ue===Wt)return O.UNSIGNED_INT_10F_11F_11F_REV;if(Ue===Ee)return O.BYTE;if(Ue===oe)return O.SHORT;if(Ue===q)return O.UNSIGNED_SHORT;if(Ue===E)return O.INT;if(Ue===m)return O.UNSIGNED_INT;if(Ue===h)return O.FLOAT;if(Ue===S)return O.HALF_FLOAT;if(Ue===Qe)return O.ALPHA;if(Ue===Ce)return O.RGB;if(Ue===A)return O.RGBA;if(Ue===C)return O.DEPTH_COMPONENT;if(Ue===M)return O.DEPTH_STENCIL;if(Ue===Re)return O.RED;if(Ue===_e)return O.RED_INTEGER;if(Ue===N)return O.RG;if(Ue===ye)return O.RG_INTEGER;if(Ue===et)return O.RGBA_INTEGER;if(Ue===Ne||Ue===Pe||Ue===De||Ue===Le)if(Rt===r)if(He=be.get("WEBGL_compressed_texture_s3tc_srgb"),He!==null){if(Ue===Ne)return He.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Ue===Pe)return He.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Ue===De)return He.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Ue===Le)return He.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(He=be.get("WEBGL_compressed_texture_s3tc"),He!==null){if(Ue===Ne)return He.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Ue===Pe)return He.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Ue===De)return He.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Ue===Le)return He.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Ue===qt||Ue===$t||Ue===Xt||Ue===Yt)if(He=be.get("WEBGL_compressed_texture_pvrtc"),He!==null){if(Ue===qt)return He.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Ue===$t)return He.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Ue===Xt)return He.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Ue===Yt)return He.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Ue===tt||Ue===nt||Ue===st||Ue===rt||Ue===it||Ue===Se||Ue===at)if(He=be.get("WEBGL_compressed_texture_etc"),He!==null){if(Ue===tt||Ue===nt)return Rt===r?He.COMPRESSED_SRGB8_ETC2:He.COMPRESSED_RGB8_ETC2;if(Ue===st)return Rt===r?He.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:He.COMPRESSED_RGBA8_ETC2_EAC;if(Ue===rt)return He.COMPRESSED_R11_EAC;if(Ue===it)return He.COMPRESSED_SIGNED_R11_EAC;if(Ue===Se)return He.COMPRESSED_RG11_EAC;if(Ue===at)return He.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Ue===ot||Ue===lt||Ue===ut||Ue===ct||Ue===dt||Ue===ht||Ue===ft||Ue===pt||Ue===mt||Ue===gt||Ue===xt||Ue===_t||Ue===yt||Ue===St)if(He=be.get("WEBGL_compressed_texture_astc"),He!==null){if(Ue===ot)return Rt===r?He.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:He.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Ue===lt)return Rt===r?He.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:He.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Ue===ut)return Rt===r?He.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:He.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Ue===ct)return Rt===r?He.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:He.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Ue===dt)return Rt===r?He.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:He.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Ue===ht)return Rt===r?He.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:He.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Ue===ft)return Rt===r?He.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:He.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Ue===pt)return Rt===r?He.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:He.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Ue===mt)return Rt===r?He.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:He.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Ue===gt)return Rt===r?He.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:He.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Ue===xt)return Rt===r?He.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:He.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Ue===_t)return Rt===r?He.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:He.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Ue===yt)return Rt===r?He.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:He.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Ue===St)return Rt===r?He.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:He.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Ue===vt||Ue===Tt||Ue===bt)if(He=be.get("EXT_texture_compression_bptc"),He!==null){if(Ue===vt)return Rt===r?He.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:He.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Ue===Tt)return He.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Ue===bt)return He.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Ue===Mt||Ue===At||Ue===ve||Ue===wt)if(He=be.get("EXT_texture_compression_rgtc"),He!==null){if(Ue===Mt)return He.COMPRESSED_RED_RGTC1_EXT;if(Ue===At)return He.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Ue===ve)return He.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Ue===wt)return He.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Ue===L)return O.UNSIGNED_INT_24_8;return O[Ue]!==void 0?O[Ue]:null}return{convert:ne}}var vh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Eh=`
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

}`;class vf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(O,be){if(this.texture===null){let ne=new gs(O.texture);if(O.depthNear!==be.depthNear||O.depthFar!==be.depthFar)this.depthNear=O.depthNear,this.depthFar=O.depthFar;this.texture=ne}}getMesh(O){if(this.texture!==null){if(this.mesh===null){let be=O.cameras[0].viewport,ne=new $e({vertexShader:vh,fragmentShader:Eh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:be.z},depthHeight:{value:be.w}}});this.mesh=new d(new ke(20,20),ne)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ef extends z{constructor(O,be){super();let ne=this,Ue=null,ze=1,He=null,Rt="local-floor",tr=1,cr=null,dr=null,lr=null,sr=null,rr=null,fr=null,or=typeof XRWebGLBinding<"u",xr=new vf,Vn={},qn=be.getContextAttributes(),mr=null,Sr=null,pr=[],gr=[],hr=new n,Jt=null,er=null,Cr=new D;Cr.viewport=new u;let Ir=new D;Ir.viewport=new u;let Er=[Cr,Ir],Tr=new Yn,Rr=null,yr=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Gr){let Kr=pr[Gr];if(Kr===void 0)Kr=new Pt,pr[Gr]=Kr;return Kr.getTargetRaySpace()},this.getControllerGrip=function(Gr){let Kr=pr[Gr];if(Kr===void 0)Kr=new Pt,pr[Gr]=Kr;return Kr.getGripSpace()},this.getHand=function(Gr){let Kr=pr[Gr];if(Kr===void 0)Kr=new Pt,pr[Gr]=Kr;return Kr.getHandSpace()};function Or(Gr){let Kr=gr.indexOf(Gr.inputSource);if(Kr===-1)return;let $r=pr[Kr];if($r!==void 0)$r.update(Gr.inputSource,Gr.frame,cr||He),$r.dispatchEvent({type:Gr.type,data:Gr.inputSource})}function Vr(){Ue.removeEventListener("select",Or),Ue.removeEventListener("selectstart",Or),Ue.removeEventListener("selectend",Or),Ue.removeEventListener("squeeze",Or),Ue.removeEventListener("squeezestart",Or),Ue.removeEventListener("squeezeend",Or),Ue.removeEventListener("end",Vr),Ue.removeEventListener("inputsourceschange",wr);for(let Gr=0;Gr<pr.length;Gr++){let Kr=gr[Gr];if(Kr===null)continue;gr[Gr]=null,pr[Gr].disconnect(Kr)}Rr=null,yr=null,xr.reset();for(let Gr in Vn)delete Vn[Gr];if(O.setRenderTarget(mr),rr=null,sr=null,lr=null,Ue=null,Sr=null,sa.stop(),ne.isPresenting=!1,O.setPixelRatio(Jt),O.setSize(hr.width,hr.height,!1),er!==null){let Gr=er.camera;Gr.fov=er.fov,Gr.zoom=er.zoom,Gr.updateProjectionMatrix(),er=null}ne.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Gr){if(ze=Gr,ne.isPresenting===!0)s("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Gr){if(Rt=Gr,ne.isPresenting===!0)s("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return cr||He},this.setReferenceSpace=function(Gr){cr=Gr},this.getBaseLayer=function(){return sr!==null?sr:rr},this.getBinding=function(){if(lr===null&&or)lr=new XRWebGLBinding(Ue,be);return lr},this.getFrame=function(){return fr},this.getSession=function(){return Ue},this.setSession=async function(Gr){if(Ue=Gr,Ue!==null){if(mr=O.getRenderTarget(),Ue.addEventListener("select",Or),Ue.addEventListener("selectstart",Or),Ue.addEventListener("selectend",Or),Ue.addEventListener("squeeze",Or),Ue.addEventListener("squeezestart",Or),Ue.addEventListener("squeezeend",Or),Ue.addEventListener("end",Vr),Ue.addEventListener("inputsourceschange",wr),qn.xrCompatible!==!0)await be.makeXRCompatible();if(Jt=O.getPixelRatio(),O.getSize(hr),!(or&&("createProjectionLayer"in XRWebGLBinding.prototype))){let $r={antialias:qn.antialias,alpha:!0,depth:qn.depth,stencil:qn.stencil,framebufferScaleFactor:ze};rr=new XRWebGLLayer(Ue,be,$r),Ue.updateRenderState({baseLayer:rr}),O.setPixelRatio(1),O.setSize(rr.framebufferWidth,rr.framebufferHeight,!1),Sr=new ue(rr.framebufferWidth,rr.framebufferHeight,{format:A,type:v,colorSpace:O.outputColorSpace,stencilBuffer:qn.stencil,resolveDepthBuffer:rr.ignoreDepthValues===!1,resolveStencilBuffer:rr.ignoreDepthValues===!1,storeMultisampledDepthBuffer:rr.ignoreDepthValues===!1,storeMultisampledStencilBuffer:rr.ignoreDepthValues===!1})}else{let $r=null,kr=null,Qr=null;if(qn.depth)Qr=qn.stencil?be.DEPTH24_STENCIL8:be.DEPTH_COMPONENT24,$r=qn.stencil?M:C,kr=qn.stencil?L:m;let fa={colorFormat:be.RGBA8,depthFormat:Qr,scaleFactor:ze};lr=this.getBinding(),sr=lr.createProjectionLayer(fa),Ue.updateRenderState({layers:[sr]}),O.setPixelRatio(1),O.setSize(sr.textureWidth,sr.textureHeight,!1),Sr=new ue(sr.textureWidth,sr.textureHeight,{format:A,type:v,depthTexture:new P(sr.textureWidth,sr.textureHeight,kr,void 0,void 0,void 0,void 0,void 0,void 0,$r),stencilBuffer:qn.stencil,colorSpace:O.outputColorSpace,samples:qn.antialias?4:0,resolveDepthBuffer:sr.ignoreDepthValues===!1,resolveStencilBuffer:sr.ignoreDepthValues===!1,storeMultisampledDepthBuffer:sr.ignoreDepthValues===!1,storeMultisampledStencilBuffer:sr.ignoreDepthValues===!1})}Sr.isXRRenderTarget=!0,this.setFoveation(tr),cr=null,He=await Ue.requestReferenceSpace(Rt),sa.setContext(Ue),sa.start(),ne.isPresenting=!0,ne.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Ue!==null)return Ue.environmentBlendMode},this.getDepthTexture=function(){return xr.getDepthTexture()};function wr(Gr){for(let Kr=0;Kr<Gr.removed.length;Kr++){let $r=Gr.removed[Kr],kr=gr.indexOf($r);if(kr>=0)gr[kr]=null,pr[kr].disconnect($r)}for(let Kr=0;Kr<Gr.added.length;Kr++){let $r=Gr.added[Kr],kr=gr.indexOf($r);if(kr===-1){for(let fa=0;fa<pr.length;fa++)if(fa>=gr.length){gr.push($r),kr=fa;break}else if(gr[fa]===null){gr[fa]=$r,kr=fa;break}if(kr===-1)break}let Qr=pr[kr];if(Qr)Qr.connect($r)}}function Hr(Gr,Kr){if(Kr===null)Gr.matrixWorld.copy(Gr.matrix);else Gr.matrixWorld.multiplyMatrices(Kr.matrixWorld,Gr.matrix);Gr.matrixWorldInverse.copy(Gr.matrixWorld).invert()}this.updateCamera=function(Gr){if(Ue===null)return;let{near:Kr,far:$r}=Gr;if(xr.texture!==null){if(xr.depthNear>0)Kr=xr.depthNear;if(xr.depthFar>0)$r=xr.depthFar}if(Tr.near=Ir.near=Cr.near=Kr,Tr.far=Ir.far=Cr.far=$r,Rr!==Tr.near||yr!==Tr.far)Ue.updateRenderState({depthNear:Tr.near,depthFar:Tr.far}),Rr=Tr.near,yr=Tr.far;Tr.layers.mask=Gr.layers.mask|6,Cr.layers.mask=Tr.layers.mask&-5,Ir.layers.mask=Tr.layers.mask&-3;let kr=Gr.parent,Qr=Tr.cameras;Hr(Tr,kr);for(let fa=0;fa<Qr.length;fa++)Hr(Qr[fa],kr);if(Tr.projectionMatrix.copy(Cr.projectionMatrix),Tr.projectionMatrixInverse.copy(Cr.projectionMatrixInverse),er===null&&Gr.isPerspectiveCamera)er={camera:Gr,fov:Gr.fov,zoom:Gr.zoom};Dr(Gr,Tr,kr)};function Dr(Gr,Kr,$r){if($r===null)Gr.matrix.copy(Kr.matrixWorld);else Gr.matrix.copy($r.matrixWorld),Gr.matrix.invert(),Gr.matrix.multiply(Kr.matrixWorld);if(Gr.matrix.decompose(Gr.position,Gr.quaternion,Gr.scale),Gr.updateMatrixWorld(!0),Gr.projectionMatrix.copy(Kr.projectionMatrix),Gr.projectionMatrixInverse.copy(Kr.projectionMatrixInverse),Gr.isPerspectiveCamera)Gr.fov=Ie*2*Math.atan(1/Gr.projectionMatrix.elements[5]),Gr.zoom=1}this.getCamera=function(){return Tr},this.getFoveation=function(){if(sr===null&&rr===null)return;return tr},this.setFoveation=function(Gr){if(tr=Gr,sr!==null)sr.fixedFoveation=Gr;if(rr!==null&&rr.fixedFoveation!==void 0)rr.fixedFoveation=Gr},this.hasDepthSensing=function(){return xr.texture!==null},this.getDepthSensingMesh=function(){return xr.getMesh(Tr)},this.getCameraTexture=function(Gr){return Vn[Gr]};let zr=null;function ca(Gr,Kr){if(dr=Kr.getViewerPose(cr||He),fr=Kr,dr!==null){let $r=dr.views;if(rr!==null)O.setRenderTargetFramebuffer(Sr,rr.framebuffer),O.setRenderTarget(Sr);let kr=!1;if($r.length!==Tr.cameras.length)Tr.cameras.length=0,kr=!0;for(let Ta=0;Ta<$r.length;Ta++){let Ea=$r[Ta],_a=null;if(rr!==null)_a=rr.getViewport(Ea);else{let Ga=lr.getViewSubImage(sr,Ea);if(_a=Ga.viewport,Ta===0)O.setRenderTargetTextures(Sr,Ga.colorTexture,Ga.depthStencilTexture),O.setRenderTarget(Sr)}let Ra=Er[Ta];if(Ra===void 0)Ra=new D,Ra.layers.enable(Ta),Ra.viewport=new u,Er[Ta]=Ra;if(Ra.matrix.fromArray(Ea.transform.matrix),Ra.matrix.decompose(Ra.position,Ra.quaternion,Ra.scale),Ra.projectionMatrix.fromArray(Ea.projectionMatrix),Ra.projectionMatrixInverse.copy(Ra.projectionMatrix).invert(),Ra.viewport.set(_a.x,_a.y,_a.width,_a.height),Ta===0)Tr.matrix.copy(Ra.matrix),Tr.matrix.decompose(Tr.position,Tr.quaternion,Tr.scale);if(kr===!0)Tr.cameras.push(Ra)}let Qr=Ue.enabledFeatures;if(Qr&&Qr.includes("depth-sensing")&&Ue.depthUsage=="gpu-optimized"&&or){lr=ne.getBinding();let Ta=lr.getDepthInformation($r[0]);if(Ta&&Ta.isValid&&Ta.texture)xr.init(Ta,Ue.renderState)}if(Qr&&Qr.includes("camera-access")&&or){O.state.unbindTexture(),lr=ne.getBinding();for(let Ta=0;Ta<$r.length;Ta++){let Ea=$r[Ta].camera;if(Ea){let _a=Vn[Ea];if(!_a)_a=new gs,Vn[Ea]=_a;let Ra=lr.getCameraImage(Ea);_a.sourceTexture=Ra}}}}for(let $r=0;$r<pr.length;$r++){let kr=gr[$r],Qr=pr[$r];if(kr!==null&&Qr!==void 0)Qr.update(kr,Kr,cr||He)}if(zr)zr(Gr,Kr);if(Kr.detectedPlanes)ne.dispatchEvent({type:"planesdetected",data:Kr});fr=null}let sa=new rf;sa.setAnimationLoop(ca),this.setAnimationLoop=function(Gr){zr=Gr},this.dispose=function(){}}}var Mh=new l,Mf=new o;Mf.set(-1,0,0,0,1,0,0,0,1);function Th(O,be){function ne(Vn,qn){if(Vn.matrixAutoUpdate===!0)Vn.updateMatrix();qn.value.copy(Vn.matrix)}function Ue(Vn,qn){if(qn.color.getRGB(Vn.fogColor.value,Rs(O)),qn.isFog)Vn.fogNear.value=qn.near,Vn.fogFar.value=qn.far;else if(qn.isFogExp2)Vn.fogDensity.value=qn.density}function ze(Vn,qn,mr,Sr,pr){if(qn.isNodeMaterial)qn.uniformsNeedUpdate=!1;else if(qn.isMeshBasicMaterial)He(Vn,qn);else if(qn.isMeshLambertMaterial){if(He(Vn,qn),qn.envMap)Vn.envMapIntensity.value=qn.envMapIntensity}else if(qn.isMeshToonMaterial)He(Vn,qn),sr(Vn,qn);else if(qn.isMeshPhongMaterial){if(He(Vn,qn),lr(Vn,qn),qn.envMap)Vn.envMapIntensity.value=qn.envMapIntensity}else if(qn.isMeshStandardMaterial){if(He(Vn,qn),rr(Vn,qn),qn.isMeshPhysicalMaterial)fr(Vn,qn,pr)}else if(qn.isMeshMatcapMaterial)He(Vn,qn),or(Vn,qn);else if(qn.isMeshDepthMaterial)He(Vn,qn);else if(qn.isMeshDistanceMaterial)He(Vn,qn),xr(Vn,qn);else if(qn.isMeshNormalMaterial)He(Vn,qn);else if(qn.isLineBasicMaterial){if(Rt(Vn,qn),qn.isLineDashedMaterial)tr(Vn,qn)}else if(qn.isPointsMaterial)cr(Vn,qn,mr,Sr);else if(qn.isSpriteMaterial)dr(Vn,qn);else if(qn.isShadowMaterial)Vn.color.value.copy(qn.color),Vn.opacity.value=qn.opacity;else if(qn.isShaderMaterial)qn.uniformsNeedUpdate=!1}function He(Vn,qn){if(Vn.opacity.value=qn.opacity,qn.color)Vn.diffuse.value.copy(qn.color);if(qn.emissive)Vn.emissive.value.copy(qn.emissive).multiplyScalar(qn.emissiveIntensity);if(qn.map)Vn.map.value=qn.map,ne(qn.map,Vn.mapTransform);if(qn.alphaMap)Vn.alphaMap.value=qn.alphaMap,ne(qn.alphaMap,Vn.alphaMapTransform);if(qn.bumpMap){if(Vn.bumpMap.value=qn.bumpMap,ne(qn.bumpMap,Vn.bumpMapTransform),Vn.bumpScale.value=qn.bumpScale,qn.side===g)Vn.bumpScale.value*=-1}if(qn.normalMap){if(Vn.normalMap.value=qn.normalMap,ne(qn.normalMap,Vn.normalMapTransform),Vn.normalScale.value.copy(qn.normalScale),qn.side===g)Vn.normalScale.value.negate()}if(qn.displacementMap)Vn.displacementMap.value=qn.displacementMap,ne(qn.displacementMap,Vn.displacementMapTransform),Vn.displacementScale.value=qn.displacementScale,Vn.displacementBias.value=qn.displacementBias;if(qn.emissiveMap)Vn.emissiveMap.value=qn.emissiveMap,ne(qn.emissiveMap,Vn.emissiveMapTransform);if(qn.specularMap)Vn.specularMap.value=qn.specularMap,ne(qn.specularMap,Vn.specularMapTransform);if(qn.alphaTest>0)Vn.alphaTest.value=qn.alphaTest;let mr=be.get(qn),{envMap:Sr,envMapRotation:pr}=mr;if(Sr){if(Vn.envMap.value=Sr,Vn.envMapRotation.value.setFromMatrix4(Mh.makeRotationFromEuler(pr)).transpose(),Sr.isCubeTexture&&Sr.isRenderTargetTexture===!1)Vn.envMapRotation.value.premultiply(Mf);Vn.reflectivity.value=qn.reflectivity,Vn.ior.value=qn.ior,Vn.refractionRatio.value=qn.refractionRatio}if(qn.lightMap)Vn.lightMap.value=qn.lightMap,Vn.lightMapIntensity.value=qn.lightMapIntensity,ne(qn.lightMap,Vn.lightMapTransform);if(qn.aoMap)Vn.aoMap.value=qn.aoMap,Vn.aoMapIntensity.value=qn.aoMapIntensity,ne(qn.aoMap,Vn.aoMapTransform)}function Rt(Vn,qn){if(Vn.diffuse.value.copy(qn.color),Vn.opacity.value=qn.opacity,qn.map)Vn.map.value=qn.map,ne(qn.map,Vn.mapTransform)}function tr(Vn,qn){Vn.dashSize.value=qn.dashSize,Vn.totalSize.value=qn.dashSize+qn.gapSize,Vn.scale.value=qn.scale}function cr(Vn,qn,mr,Sr){if(Vn.diffuse.value.copy(qn.color),Vn.opacity.value=qn.opacity,Vn.size.value=qn.size*mr,Vn.scale.value=Sr*0.5,qn.map)Vn.map.value=qn.map,ne(qn.map,Vn.uvTransform);if(qn.alphaMap)Vn.alphaMap.value=qn.alphaMap,ne(qn.alphaMap,Vn.alphaMapTransform);if(qn.alphaTest>0)Vn.alphaTest.value=qn.alphaTest}function dr(Vn,qn){if(Vn.diffuse.value.copy(qn.color),Vn.opacity.value=qn.opacity,Vn.rotation.value=qn.rotation,qn.map)Vn.map.value=qn.map,ne(qn.map,Vn.mapTransform);if(qn.alphaMap)Vn.alphaMap.value=qn.alphaMap,ne(qn.alphaMap,Vn.alphaMapTransform);if(qn.alphaTest>0)Vn.alphaTest.value=qn.alphaTest}function lr(Vn,qn){Vn.specular.value.copy(qn.specular),Vn.shininess.value=Math.max(qn.shininess,0.0001)}function sr(Vn,qn){if(qn.gradientMap)Vn.gradientMap.value=qn.gradientMap}function rr(Vn,qn){if(Vn.metalness.value=qn.metalness,qn.metalnessMap)Vn.metalnessMap.value=qn.metalnessMap,ne(qn.metalnessMap,Vn.metalnessMapTransform);if(Vn.roughness.value=qn.roughness,qn.roughnessMap)Vn.roughnessMap.value=qn.roughnessMap,ne(qn.roughnessMap,Vn.roughnessMapTransform);if(qn.envMap)Vn.envMapIntensity.value=qn.envMapIntensity}function fr(Vn,qn,mr){if(Vn.ior.value=qn.ior,qn.diffuseRoughness>0){if(Vn.diffuseRoughness.value=qn.diffuseRoughness,qn.diffuseRoughnessMap)Vn.diffuseRoughnessMap.value=qn.diffuseRoughnessMap,ne(qn.diffuseRoughnessMap,Vn.diffuseRoughnessMapTransform)}if(qn.sheen>0){if(Vn.sheenColor.value.copy(qn.sheenColor).multiplyScalar(qn.sheen),Vn.sheenRoughness.value=qn.sheenRoughness,qn.sheenColorMap)Vn.sheenColorMap.value=qn.sheenColorMap,ne(qn.sheenColorMap,Vn.sheenColorMapTransform);if(qn.sheenRoughnessMap)Vn.sheenRoughnessMap.value=qn.sheenRoughnessMap,ne(qn.sheenRoughnessMap,Vn.sheenRoughnessMapTransform)}if(qn.clearcoat>0){if(Vn.clearcoat.value=qn.clearcoat,Vn.clearcoatRoughness.value=qn.clearcoatRoughness,qn.clearcoatMap)Vn.clearcoatMap.value=qn.clearcoatMap,ne(qn.clearcoatMap,Vn.clearcoatMapTransform);if(qn.clearcoatRoughnessMap)Vn.clearcoatRoughnessMap.value=qn.clearcoatRoughnessMap,ne(qn.clearcoatRoughnessMap,Vn.clearcoatRoughnessMapTransform);if(qn.clearcoatNormalMap){if(Vn.clearcoatNormalMap.value=qn.clearcoatNormalMap,ne(qn.clearcoatNormalMap,Vn.clearcoatNormalMapTransform),Vn.clearcoatNormalScale.value.copy(qn.clearcoatNormalScale),qn.side===g)Vn.clearcoatNormalScale.value.negate()}}if(qn.dispersion>0)Vn.dispersion.value=qn.dispersion;if(qn.retroreflectivity>0)Vn.retroreflectivity.value=qn.retroreflectivity;if(qn.iridescence>0){if(Vn.iridescence.value=qn.iridescence,Vn.iridescenceIOR.value=qn.iridescenceIOR,Vn.iridescenceThicknessMinimum.value=qn.iridescenceThicknessMinimum,Vn.iridescenceThicknessMaximum.value=qn.iridescenceThicknessMaximum,qn.iridescenceMap)Vn.iridescenceMap.value=qn.iridescenceMap,ne(qn.iridescenceMap,Vn.iridescenceMapTransform);if(qn.iridescenceThicknessMap)Vn.iridescenceThicknessMap.value=qn.iridescenceThicknessMap,ne(qn.iridescenceThicknessMap,Vn.iridescenceThicknessMapTransform)}if(qn.transmission>0){if(Vn.transmission.value=qn.transmission,Vn.transmissionSamplerMap.value=mr.texture,Vn.transmissionSamplerSize.value.set(mr.width,mr.height),qn.transmissionMap)Vn.transmissionMap.value=qn.transmissionMap,ne(qn.transmissionMap,Vn.transmissionMapTransform);if(Vn.thickness.value=qn.thickness,qn.thicknessMap)Vn.thicknessMap.value=qn.thicknessMap,ne(qn.thicknessMap,Vn.thicknessMapTransform);Vn.attenuationDistance.value=qn.attenuationDistance,Vn.attenuationColor.value.copy(qn.attenuationColor)}if(qn.anisotropy>0){if(Vn.anisotropyVector.value.set(qn.anisotropy*Math.cos(qn.anisotropyRotation),qn.anisotropy*Math.sin(qn.anisotropyRotation)),qn.anisotropyMap)Vn.anisotropyMap.value=qn.anisotropyMap,ne(qn.anisotropyMap,Vn.anisotropyMapTransform)}if(Vn.specularIntensity.value=qn.specularIntensity,Vn.specularColor.value.copy(qn.specularColor),qn.specularColorMap)Vn.specularColorMap.value=qn.specularColorMap,ne(qn.specularColorMap,Vn.specularColorMapTransform);if(qn.specularIntensityMap)Vn.specularIntensityMap.value=qn.specularIntensityMap,ne(qn.specularIntensityMap,Vn.specularIntensityMapTransform)}function or(Vn,qn){if(qn.matcap)Vn.matcap.value=qn.matcap}function xr(Vn,qn){let mr=be.get(qn).light;Vn.referencePosition.value.setFromMatrixPosition(mr.matrixWorld),Vn.nearDistance.value=mr.shadow.camera.near,Vn.farDistance.value=mr.shadow.camera.far}return{refreshFogUniforms:Ue,refreshMaterialUniforms:ze}}function Ah(O,be,ne,Ue){let ze={},He={};function Rt(mr,Sr){let pr=Sr.program;Ue.uniformBlockBinding(mr,pr,ze[mr.id])}function tr(mr,Sr){let pr=ze[mr.id];if(pr===void 0)or(mr),pr=cr(mr),ze[mr.id]=pr,mr.addEventListener("dispose",Vn);let gr=Sr.program;Ue.updateUBOMapping(mr,gr);let hr=be.render.frame;if(He[mr.id]!==hr)dr(mr),He[mr.id]=hr}function cr(mr){let Sr=O.createBuffer(),{__size:pr,usage:gr}=mr;return O.bindBuffer(O.UNIFORM_BUFFER,Sr),O.bufferData(O.UNIFORM_BUFFER,pr,gr),O.bindBuffer(O.UNIFORM_BUFFER,null),Sr}function dr(mr){let Sr=ze[mr.id],{uniforms:pr,__cache:gr}=mr;O.bindBuffer(O.UNIFORM_BUFFER,Sr);for(let hr=0,Jt=pr.length;hr<Jt;hr++){let er=pr[hr];if(Array.isArray(er))for(let Cr=0,Ir=er.length;Cr<Ir;Cr++)lr(er[Cr],hr,Cr,gr);else lr(er,hr,0,gr)}O.bindBuffer(O.UNIFORM_BUFFER,null)}function lr(mr,Sr,pr,gr){if(rr(mr,Sr,pr,gr)===!0){let{__offset:hr,value:Jt}=mr;if(Array.isArray(Jt)){let er=0;for(let Cr=0;Cr<Jt.length;Cr++){let Ir=Jt[Cr],Er=xr(Ir,!0);sr(Ir,mr.__data,er),er+=Er.storage/Float32Array.BYTES_PER_ELEMENT}}else sr(Jt,mr.__data,0);O.bufferSubData(O.UNIFORM_BUFFER,hr,mr.__data)}}function sr(mr,Sr,pr){if(typeof mr==="number"||typeof mr==="boolean")Sr[pr]=mr;else if(mr.isMatrix3)Sr[pr]=mr.elements[0],Sr[pr+1]=mr.elements[1],Sr[pr+2]=mr.elements[2],Sr[pr+3]=0,Sr[pr+4]=mr.elements[3],Sr[pr+5]=mr.elements[4],Sr[pr+6]=mr.elements[5],Sr[pr+7]=0,Sr[pr+8]=mr.elements[6],Sr[pr+9]=mr.elements[7],Sr[pr+10]=mr.elements[8],Sr[pr+11]=0;else if(ArrayBuffer.isView(mr))Sr.set(mr.subarray(0,Sr.length-pr),pr);else mr.toArray(Sr,pr)}function rr(mr,Sr,pr,gr){let hr=mr.value,Jt=Sr+"_"+pr;if(Array.isArray(hr)){if(gr[Jt]===void 0)gr[Jt]=[];let er=gr[Jt],Cr=!1;for(let Ir=0;Ir<hr.length;Ir++)if(fr(hr[Ir],er,Ir)===!0)Cr=!0;return Cr}return fr(hr,gr,Jt)}function fr(mr,Sr,pr){if(Sr[pr]===void 0){if(typeof mr==="number"||typeof mr==="boolean")Sr[pr]=mr;else if(ArrayBuffer.isView(mr))Sr[pr]=mr.slice();else Sr[pr]=mr.clone();return!0}else{let gr=Sr[pr];if(typeof mr==="number"||typeof mr==="boolean"){if(gr!==mr)return Sr[pr]=mr,!0}else if(ArrayBuffer.isView(mr))return!0;else if(gr.equals(mr)===!1)return gr.copy(mr),!0}return!1}function or(mr){let Sr=mr.uniforms,pr=0,gr=16;for(let Jt=0,er=Sr.length;Jt<er;Jt++){let Cr=Array.isArray(Sr[Jt])?Sr[Jt]:[Sr[Jt]];for(let Ir=0,Er=Cr.length;Ir<Er;Ir++){let Tr=Cr[Ir],Rr=Array.isArray(Tr.value)?Tr.value:[Tr.value],yr=Array.isArray(Sr[Jt])||Array.isArray(Tr.value),Or=pr;for(let wr=0,Hr=Rr.length;wr<Hr;wr++){let Dr=Rr[wr],zr=xr(Dr,yr),ca=pr%gr,sa=ca%zr.boundary,Gr=ca+sa;if(pr+=sa,Gr!==0&&gr-Gr<zr.storage)pr+=gr-Gr;if(wr===0)Or=pr;pr+=zr.storage}let Vr=Tr.type==="int"?Int32Array:Tr.type==="uint"?Uint32Array:Float32Array;Tr.__data=new Vr((pr-Or)/Float32Array.BYTES_PER_ELEMENT),Tr.__offset=Or}}let hr=pr%gr;if(hr>0)pr+=gr-hr;return mr.__size=pr,mr.__cache={},this}function xr(mr,Sr){let pr={boundary:0,storage:0};if(typeof mr==="number"||typeof mr==="boolean")pr.boundary=4,pr.storage=4;else if(mr.isVector2)pr.boundary=8,pr.storage=8;else if(mr.isVector3||mr.isColor)pr.boundary=16,pr.storage=12;else if(mr.isVector4)pr.boundary=16,pr.storage=16;else if(mr.isMatrix3)pr.boundary=16,pr.storage=48;else if(mr.isMatrix4)pr.boundary=16,pr.storage=64;else if(mr.isTexture)s("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(mr))pr.boundary=16,pr.storage=mr.byteLength;else s("WebGLRenderer: Unsupported uniform value type.",mr);if(Sr===!0)pr.boundary=16,pr.storage=Math.ceil(pr.storage/16)*16;return pr}function Vn(mr){let Sr=mr.target;Sr.removeEventListener("dispose",Vn),O.deleteBuffer(ze[Sr.id]),delete ze[Sr.id],delete He[Sr.id]}function qn(){for(let mr in ze)O.deleteBuffer(ze[mr]);ze={},He={}}return{bind:Rt,update:tr,dispose:qn}}var Ch=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bo=null;function Rh(){if(bo===null)bo=new ce(Ch,16,16,N,S),bo.name="DFG_LUT",bo.minFilter=x,bo.magFilter=x,bo.wrapS=ae,bo.wrapT=ae,bo.generateMipmaps=!1,bo.needsUpdate=!0;return bo}class Us{constructor(O={}){let{canvas:be=rs(),context:ne=null,depth:Ue=!0,stencil:ze=!1,alpha:He=!1,antialias:Rt=!1,premultipliedAlpha:tr=!0,preserveDrawingBuffer:cr=!1,powerPreference:dr="default",failIfMajorPerformanceCaveat:lr=!1,reversedDepthBuffer:sr=!1,outputBufferType:rr=v}=O;this.isWebGLRenderer=!0;let fr;if(ne!==null){if(typeof WebGLRenderingContext<"u"&&ne instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");fr=ne.getContextAttributes().alpha}else fr=He;let or=rr,xr=new Set([et,ye,_e]),Vn=new Set([v,m,q,L,Vt,zt]),qn=new Uint32Array(4),mr=new Int32Array(4),Sr={textures:[],min:[],max:[],resolution:[],intensity:[]},pr=null,gr=null,hr=[],Jt=[],er=null;this.domElement=be,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=R,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let Cr=this,Ir=!1,Er=null,Tr=null,Rr=null,yr=null;this._outputColorSpace=Un;let Or=0,Vr=0,wr=null,Hr=-1,Dr=null,zr=new u,ca=new u,sa=null,Gr=new i(0),Kr=0,{width:$r,height:kr}=be,Qr=1,fa=null,La=null,Ta=new u(0,0,$r,kr),Ea=new u(0,0,$r,kr),_a=!1,Ra=new Oe,Ga=new en,ka=!1,Xa=!1,xo=new l,Va=new e,$a=new u,uo={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},no=!1;function Za(){return wr===null?Qr:1}let vr=ne;function So(jn,_r){return be.getContext(jn,_r)}let Fa,Qa,aa,Ha,va,Aa,ta,nr,Xn,Ar,Br,Nr,qr,Xr,Mr,Pr,Yr,oa,ur,Fr,Wr,Zr,Jr;try{let jn={alpha:!0,depth:Ue,stencil:ze,antialias:Rt,premultipliedAlpha:tr,preserveDrawingBuffer:cr,powerPreference:dr,failIfMajorPerformanceCaveat:lr};if("setAttribute"in be)be.setAttribute("data-engine",`three.js r${Ot}`);if(be.addEventListener("webglcontextlost",jr,!1),be.addEventListener("webglcontextrestored",Ca,!1),be.addEventListener("webglcontextcreationerror",ha,!1),vr===null){if(vr=So("webgl2",jn),vr===null)if(So("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}ea()}catch(jn){throw be.removeEventListener("webglcontextlost",jr,!1),be.removeEventListener("webglcontextrestored",Ca,!1),be.removeEventListener("webglcontextcreationerror",ha,!1),t("WebGLRenderer: "+jn.message),jn}function ea(){if(Fa=new Op(vr),Fa.init(),Wr=new Sh(vr,Fa),Qa=new Rp(vr,Fa,O,Wr),aa=new gh(vr,Fa),Qa.reversedDepthBuffer&&sr)aa.buffers.depth.setReversed(!0);Tr=vr.createFramebuffer(),Rr=vr.createFramebuffer(),yr=vr.createFramebuffer(),Ha=new Gp(vr),va=new rh,Aa=new _h(vr,Fa,aa,va,Qa,Wr,Ha),ta=new Fp(Cr),nr=new Hu(vr),Zr=new Ap(vr,nr),Xn=new Bp(vr,nr,Ha,Zr),Ar=new Vp(vr,Xn,nr,Zr,Ha),oa=new kp(vr,Qa,Aa),Mr=new bp(va),Br=new nh(Cr,ta,Fa,Qa,Zr,Mr),Nr=new Th(Cr,va),qr=new oh,Xr=new dh(Fa),Yr=new Tp(Cr,ta,aa,Ar,fr,tr),Pr=new xh(Cr,Ar,Qa),Jr=new Ah(vr,Ha,Qa,aa),ur=new Cp(vr,Fa,Ha),Fr=new Hp(vr,Fa,Ha),Ha.programs=Br.programs,Cr.capabilities=Qa,Cr.extensions=Fa,Cr.properties=va,Cr.renderLists=qr,Cr.shadowMap=Pr,Cr.state=aa,Cr.info=Ha}if(or!==v)er=new Wp(or,be.width,be.height,Rt,Ue,ze);let ua=new Ef(Cr,vr);this.xr=ua,this.getContext=function(){return vr},this.getContextAttributes=function(){return vr.getContextAttributes()},this.forceContextLoss=function(){let jn=Fa.get("WEBGL_lose_context");if(jn)jn.loseContext()},this.forceContextRestore=function(){let jn=Fa.get("WEBGL_lose_context");if(jn)jn.restoreContext()},this.getPixelRatio=function(){return Qr},this.setPixelRatio=function(jn){if(jn===void 0||jn===Qr)return;Qr=jn,this.setSize($r,kr,!1)},this.getSize=function(jn){return jn.set($r,kr)},this.setSize=function(jn,_r,Ur=!0){if(ua.isPresenting){s("WebGLRenderer: Can't change size while VR device is presenting.");return}if($r=jn,kr=_r,be.width=Math.floor(jn*Qr),be.height=Math.floor(_r*Qr),Ur===!0)be.style.width=jn+"px",be.style.height=_r+"px";if(er!==null)er.setSize(be.width,be.height);this.setViewport(0,0,jn,_r)},this.getDrawingBufferSize=function(jn){return jn.set($r*Qr,kr*Qr).floor()},this.setDrawingBufferSize=function(jn,_r,Ur){if($r=jn,kr=_r,Qr=Ur,be.width=Math.floor(jn*Ur),be.height=Math.floor(_r*Ur),er!==null)er.setSize(be.width,be.height);this.setViewport(0,0,jn,_r)},this.setEffects=function(jn){if(or===v){t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(jn){for(let _r=0;_r<jn.length;_r++)if(jn[_r].isOutputPass===!0){s("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}er.setEffects(jn||[])},this.getCurrentViewport=function(jn){return jn.copy(zr)},this.getViewport=function(jn){return jn.copy(Ta)},this.setViewport=function(jn,_r,Ur,br){if(jn.isVector4)Ta.set(jn.x,jn.y,jn.z,jn.w);else Ta.set(jn,_r,Ur,br);aa.viewport(zr.copy(Ta).multiplyScalar(Za()).round())},this.getScissor=function(jn){return jn.copy(Ea)},this.setScissor=function(jn,_r,Ur,br){if(jn.isVector4)Ea.set(jn.x,jn.y,jn.z,jn.w);else Ea.set(jn,_r,Ur,br);aa.scissor(ca.copy(Ea).multiplyScalar(Za()).round())},this.getScissorTest=function(){return _a},this.setScissorTest=function(jn){aa.setScissorTest(_a=jn)},this.setOpaqueSort=function(jn){fa=jn},this.setTransparentSort=function(jn){La=jn},this.getClearColor=function(jn){return jn.copy(Yr.getClearColor())},this.setClearColor=function(){Yr.setClearColor(...arguments)},this.getClearAlpha=function(){return Yr.getClearAlpha()},this.setClearAlpha=function(){Yr.setClearAlpha(...arguments)},this.clear=function(jn=!0,_r=!0,Ur=!0){let br=0;if(jn){let Lr=!1;if(wr!==null){let na=wr.texture.format;Lr=xr.has(na)}if(Lr){let na=wr.texture.type,pa=Vn.has(na),ra=Yr.getClearColor(),da=Yr.getClearAlpha(),{r:ga,g:Ma,b:Da}=ra;if(pa)qn[0]=ga,qn[1]=Ma,qn[2]=Da,qn[3]=da,vr.clearBufferuiv(vr.COLOR,0,qn);else mr[0]=ga,mr[1]=Ma,mr[2]=Da,mr[3]=da,vr.clearBufferiv(vr.COLOR,0,mr)}else br|=vr.COLOR_BUFFER_BIT}if(_r)br|=vr.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Ur)br|=vr.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(br!==0)vr.clear(br)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(jn){jn.setRenderer(this),Er=jn},this.dispose=function(){if(be.removeEventListener("webglcontextlost",jr,!1),be.removeEventListener("webglcontextrestored",Ca,!1),be.removeEventListener("webglcontextcreationerror",ha,!1),er!==null)er.dispose();Yr.dispose(),qr.dispose(),Xr.dispose(),Aa.dispose(),va.dispose(),ta.dispose(),Ar.dispose(),Xn.dispose(),Zr.dispose(),Jr.dispose(),Br.dispose(),ua.dispose(),ua.removeEventListener("sessionstart",oi),ua.removeEventListener("sessionend",Cl),Go.stop()};function jr(jn){jn.preventDefault(),Nt("WebGLRenderer: Context Lost."),Ir=!0}function Ca(){Nt("WebGLRenderer: Context Restored."),Ir=!1;let jn=Ha.autoReset,_r=Pr.enabled,Ur=Pr.autoUpdate,br=Pr.needsUpdate,Lr=Pr.type;ea(),Ha.autoReset=jn,Pr.enabled=_r,Pr.autoUpdate=Ur,Pr.needsUpdate=br,Pr.type=Lr}function ha(jn){t("WebGLRenderer: A WebGL context could not be created. Reason: ",jn.statusMessage)}function ia(jn){let _r=jn.target;_r.removeEventListener("dispose",ia),Sa(_r)}function Sa(jn){Ia(jn),va.remove(jn)}function Ia(jn){let _r=va.get(jn).programs;if(_r!==void 0){if(_r.forEach(function(Ur){Br.releaseProgram(Ur)}),jn.isShaderMaterial||jn.isNodeMaterial)Br.releaseShaderCache(jn)}}this.renderBufferDirect=function(jn,_r,Ur,br,Lr,na){if(_r===null)_r=uo;let pa=Lr.isMesh&&Lr.matrixWorld.determinantAffine()<0,ra=Pu(jn,_r,Ur,br,Lr);aa.setMaterial(br,pa);let da=Ur.index,ga=1;if(br.wireframe===!0){if(da=Xn.getWireframeAttribute(Ur),da===void 0)return;ga=2}let Ma=Ur.drawRange,Da=Ur.attributes.position,xa=Ma.start*ga,ya=(Ma.start+Ma.count)*ga;if(na!==null)xa=Math.max(xa,na.start*ga),ya=Math.min(ya,(na.start+na.count)*ga);if(da!==null)xa=Math.max(xa,0),ya=Math.min(ya,da.count);else if(Da!==void 0&&Da!==null)xa=Math.max(xa,0),ya=Math.min(ya,Da.count);let ja=ya-xa;if(ja<0||ja===1/0)return;Zr.setup(Lr,br,ra,Ur,da);let Wa,za=ur;if(da!==null)Wa=nr.get(da),za=Fr,za.setIndex(Wa);if(Lr.isMesh)if(br.wireframe===!0)aa.setLineWidth(br.wireframeLinewidth*Za()),za.setMode(vr.LINES);else za.setMode(vr.TRIANGLES);else if(Lr.isLine){let co=br.linewidth;if(co===void 0)co=1;if(aa.setLineWidth(co*Za()),Lr.isLineSegments)za.setMode(vr.LINES);else if(Lr.isLineLoop)za.setMode(vr.LINE_LOOP);else za.setMode(vr.LINE_STRIP)}else if(Lr.isPoints)za.setMode(vr.POINTS);else if(Lr.isSprite)za.setMode(vr.TRIANGLES);if(Lr.isBatchedMesh)if(!Fa.get("WEBGL_multi_draw")){let{_multiDrawStarts:co,_multiDrawCounts:ma,_multiDrawCount:ho}=Lr,Oa=da?nr.get(da).bytesPerElement:1,ko=va.get(br).currentProgram.getUniforms();for(let po=0;po<ho;po++)ko.setValue(vr,"_gl_DrawID",po),za.render(co[po]/Oa,ma[po])}else za.renderMultiDraw(Lr._multiDrawStarts,Lr._multiDrawCounts,Lr._multiDrawCount);else if(Lr.isInstancedMesh)za.renderInstances(xa,ja,Lr.count);else if(Ur.isInstancedBufferGeometry){let co=Ur._maxInstanceCount!==void 0?Ur._maxInstanceCount:1/0,ma=Math.min(Ur.instanceCount,co);za.renderInstances(xa,ja,ma)}else za.render(xa,ja)};function so(jn,_r,Ur,br){if(Er!==null&&jn.isNodeMaterial)Er.setObject(br,jn);if(ka===!0)Mr.setState(jn,Ur,!1);if(jn.transparent===!0&&jn.side===_&&jn.forceSinglePass===!1)jn.side=g,jn.needsUpdate=!0,ii(jn,_r,br),jn.side=K,jn.needsUpdate=!0,ii(jn,_r,br),jn.side=_;else ii(jn,_r,br)}this.compile=function(jn,_r,Ur=null){if(Ur===null)Ur=jn;if(Er!==null)Er.renderStart(jn,_r,Ur);if(gr=Xr.get(Ur),gr.init(_r),Jt.push(gr),Ur.traverseVisible(function(Lr){if(Lr.isLight&&Lr.layers.test(_r.layers)){if(gr.pushLight(Lr),Lr.castShadow)gr.pushShadow(Lr)}}),jn!==Ur)jn.traverseVisible(function(Lr){if(Lr.isLight&&Lr.layers.test(_r.layers)){if(gr.pushLight(Lr),Lr.castShadow)gr.pushShadow(Lr)}});if(gr.setupLights(),Er!==null)Er.updateLights(gr.state.lightsArray);if(Xa=this.localClippingEnabled,ka=Mr.init(this.clippingPlanes,Xa),ka===!0)Mr.setGlobalState(this.clippingPlanes,_r);if(Er!==null)Pr.render(gr.state.shadowsArray,Ur,_r);let br=new Set;if(jn.traverse(function(Lr){if(!(Lr.isMesh||Lr.isPoints||Lr.isLine||Lr.isSprite))return;let na=Lr.material;if(na)if(Array.isArray(na))for(let pa=0;pa<na.length;pa++){let ra=na[pa];so(ra,Ur,_r,Lr),br.add(ra)}else so(na,Ur,_r,Lr),br.add(na)}),gr=Jt.pop(),Er!==null)Er.renderEnd();return br},this.compileAsync=function(jn,_r,Ur=null){let br=this.compile(jn,_r,Ur);return new Promise((Lr)=>{function na(){if(br.forEach(function(pa){let da=va.get(pa).currentProgram;if(da===void 0||da.isReady())br.delete(pa)}),br.size===0){Lr(jn);return}setTimeout(na,10)}if(Fa.get("KHR_parallel_shader_compile")!==null)na();else setTimeout(na,10)})};let Wo=null;function Ai(jn){if(Wo)Wo(jn)}function oi(){Go.stop()}function Cl(){Go.start()}let Go=new rf;if(Go.setAnimationLoop(Ai),typeof self<"u")Go.setContext(self);this.setAnimationLoop=function(jn){Wo=jn,ua.setAnimationLoop(jn),jn===null?Go.stop():Go.start()},ua.addEventListener("sessionstart",oi),ua.addEventListener("sessionend",Cl),this.render=function(jn,_r){if(_r!==void 0&&_r.isCamera!==!0){t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Ir===!0)return;if(Er!==null)Er.renderStart(jn,_r);let Ur=ua.enabled===!0&&ua.isPresenting===!0,br=er!==null&&(wr===null||Ur)&&er.begin(Cr,wr);if(jn.matrixWorldAutoUpdate===!0)jn.updateMatrixWorld();if(_r.parent===null&&_r.matrixWorldAutoUpdate===!0)_r.updateMatrixWorld();if(ua.enabled===!0&&ua.isPresenting===!0&&(er===null||er.isCompositing()===!1)){if(ua.cameraAutoUpdate===!0)ua.updateCamera(_r);_r=ua.getCamera()}if(jn.isScene===!0)jn.onBeforeRender(Cr,jn,_r,wr);if(gr=Xr.get(jn,Jt.length),gr.init(_r),gr.state.textureUnits=Aa.getTextureUnits(),Jt.push(gr),xo.multiplyMatrices(_r.projectionMatrix,_r.matrixWorldInverse),_r.isArrayCamera)Ga.setFromArrayCamera(_r);else Ra.setFromProjectionMatrix(xo,Fe,_r.reversedDepth);if(Xa=this.localClippingEnabled,ka=Mr.init(this.clippingPlanes,Xa),pr=qr.get(jn,hr.length),pr.init(),hr.push(pr),this.info.render.frame++,ua.enabled===!0&&ua.isPresenting===!0){let pa=Cr.xr.getDepthSensingMesh();if(pa!==null)bs(pa,_r,-1/0,Cr.sortObjects)}if(bs(jn,_r,0,Cr.sortObjects),pr.finish(),Er!==null)Er.updateLights(gr.state.lightsArray);if(Cr.sortObjects===!0)pr.sort(fa,La);if(no=ua.enabled===!1||ua.isPresenting===!1||ua.hasDepthSensing()===!1,no)Yr.addToRenderList(pr,jn);if(this.info.autoReset===!0)this.info.reset();if(ka===!0)Mr.beginShadows();let Lr=gr.state.shadowsArray;if(Pr.render(Lr,jn,_r),ka===!0)Mr.endShadows();if((br&&er.hasRenderPass())===!1){let pa=pr.opaque,ra=pr.transmissive;if(gr.setupLights(),_r.isArrayCamera){let da=_r.cameras;if(ra.length>0)for(let ga=0,Ma=da.length;ga<Ma;ga++){let Da=da[ga];bl(pa,ra,jn,Da)}if(no)Yr.render(jn);for(let ga=0,Ma=da.length;ga<Ma;ga++){let Da=da[ga];Rl(pr,jn,Da,Da.viewport)}}else{if(ra.length>0)bl(pa,ra,jn,_r);if(no)Yr.render(jn);Rl(pr,jn,_r)}}if(wr!==null&&Vr===0)Aa.updateMultisampleRenderTarget(wr),Aa.updateRenderTargetMipmap(wr);if(br)er.end(Cr);if(jn.isScene===!0)jn.onAfterRender(Cr,jn,_r);if(Zr.resetDefaultState(),Hr=-1,Dr=null,Jt.pop(),Jt.length>0){if(gr=Jt[Jt.length-1],Aa.setTextureUnits(gr.state.textureUnits),ka===!0)Mr.setGlobalState(Cr.clippingPlanes,gr.state.camera)}else gr=null;if(hr.pop(),hr.length>0)pr=hr[hr.length-1];else pr=null;if(Er!==null)Er.renderEnd()};function bs(jn,_r,Ur,br){if(jn.visible===!1)return;if(jn.layers.test(_r.layers)){if(jn.isGroup)Ur=jn.renderOrder;else if(jn.isLOD){if(jn.autoUpdate===!0)jn.update(_r)}else if(jn.isLight){if(gr.pushLight(jn),jn.castShadow)gr.pushShadow(jn)}else if(jn.isSprite){let pa=_r.isArrayCamera?Ga:Ra;if(!jn.frustumCulled||jn.intersectsFrustum(pa)){if(br)$a.setFromMatrixPosition(jn.matrixWorld).applyMatrix4(xo);let ra=Ar.update(jn),da=jn.material;if(da.visible)pr.push(jn,ra,da,Ur,$a.z,null,_r)}}else if(jn.isMesh||jn.isLine||jn.isPoints){let pa=_r.isArrayCamera?Ga:Ra;if(!jn.frustumCulled||jn.intersectsFrustum(pa)){let ra=Ar.update(jn),da=jn.material;if(br){if(jn.boundingSphere!==void 0){if(jn.boundingSphere===null)jn.computeBoundingSphere();$a.copy(jn.boundingSphere.center)}else{if(ra.boundingSphere===null)ra.computeBoundingSphere();$a.copy(ra.boundingSphere.center)}$a.applyMatrix4(jn.matrixWorld).applyMatrix4(xo)}if(Array.isArray(da)){let ga=ra.groups;for(let Ma=0,Da=ga.length;Ma<Da;Ma++){let xa=ga[Ma],ya=da[xa.materialIndex];if(ya&&ya.visible)pr.push(jn,ra,ya,Ur,$a.z,xa,_r)}}else if(da.visible)pr.push(jn,ra,da,Ur,$a.z,null,_r)}}}let na=jn.children;for(let pa=0,ra=na.length;pa<ra;pa++)bs(na[pa],_r,Ur,br)}function Rl(jn,_r,Ur,br){let{opaque:Lr,transmissive:na,transparent:pa}=jn;if(gr.setupLightsView(Ur),ka===!0)Mr.setGlobalState(Cr.clippingPlanes,Ur);if(br)aa.viewport(zr.copy(br));if(Lr.length>0)Ci(Lr,_r,Ur);if(na.length>0)Ci(na,_r,Ur);if(pa.length>0)Ci(pa,_r,Ur);aa.buffers.depth.setTest(!0),aa.buffers.depth.setMask(!0),aa.buffers.color.setMask(!0),aa.setPolygonOffset(!1)}function bl(jn,_r,Ur,br){if((Ur.isScene===!0?Ur.overrideMaterial:null)!==null)return;if(gr.state.transmissionRenderTarget[br.id]===void 0){let xa=Fa.has("EXT_color_buffer_half_float")||Fa.has("EXT_color_buffer_float");gr.state.transmissionRenderTarget[br.id]=new ue(1,1,{generateMipmaps:!0,type:xa?S:v,minFilter:V,samples:Math.max(4,Qa.samples),stencilBuffer:ze,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:a.workingColorSpace})}let na=gr.state.transmissionRenderTarget[br.id],pa=br.viewport||zr;na.setSize(pa.z*Cr.transmissionResolutionScale,pa.w*Cr.transmissionResolutionScale);let ra=Cr.getRenderTarget(),da=Cr.getActiveCubeFace(),ga=Cr.getActiveMipmapLevel();if(Cr.setRenderTarget(na),Cr.getClearColor(Gr),Kr=Cr.getClearAlpha(),Kr<1)Cr.setClearColor(16777215,0.5);if(Cr.clear(),no)Yr.render(Ur);let Ma=Cr.toneMapping;Cr.toneMapping=R;let Da=br.viewport;if(br.viewport!==void 0)br.viewport=void 0;if(gr.setupLightsView(br),ka===!0)Mr.setGlobalState(Cr.clippingPlanes,br);if(Ci(jn,Ur,br),Aa.updateMultisampleRenderTarget(na),Aa.updateRenderTargetMipmap(na),Fa.has("WEBGL_multisampled_render_to_texture")===!1){let xa=!1;for(let ya=0,ja=_r.length;ya<ja;ya++){let Wa=_r[ya],{object:za,geometry:co,material:ma,group:ho}=Wa;if(ma.side===_&&za.layers.test(br.layers)){let Oa=ma.side;ma.side=g,ma.needsUpdate=!0,wl(za,Ur,br,co,ma,ho),ma.side=Oa,ma.needsUpdate=!0,xa=!0}}if(xa===!0)Aa.updateMultisampleRenderTarget(na),Aa.updateRenderTargetMipmap(na)}if(Cr.setRenderTarget(ra,da,ga),Cr.setClearColor(Gr,Kr),Da!==void 0)br.viewport=Da;Cr.toneMapping=Ma}function Ci(jn,_r,Ur){let br=_r.isScene===!0?_r.overrideMaterial:null;for(let Lr=0,na=jn.length;Lr<na;Lr++){let pa=jn[Lr],{object:ra,geometry:da,group:ga}=pa,Ma=pa.material;if(Ma.allowOverride===!0&&br!==null)Ma=br;if(ra.layers.test(Ur.layers))wl(ra,_r,Ur,da,Ma,ga)}}function wl(jn,_r,Ur,br,Lr,na){if(Er!==null&&Lr.isNodeMaterial)Er.setObject(jn,Lr);if(jn.onBeforeRender(Cr,_r,Ur,br,Lr,na),jn.modelViewMatrix.multiplyMatrices(Ur.matrixWorldInverse,jn.matrixWorld),jn.normalMatrix.getNormalMatrix(jn.modelViewMatrix),Lr.onBeforeRender(Cr,_r,Ur,br,jn,na),Lr.transparent===!0&&Lr.side===_&&Lr.forceSinglePass===!1)Lr.side=g,Lr.needsUpdate=!0,Cr.renderBufferDirect(Ur,_r,br,Lr,jn,na),Lr.side=K,Lr.needsUpdate=!0,Cr.renderBufferDirect(Ur,_r,br,Lr,jn,na),Lr.side=_;else Cr.renderBufferDirect(Ur,_r,br,Lr,jn,na);jn.onAfterRender(Cr,_r,Ur,br,Lr,na)}function Pl(jn){let _r=0;for(let Ur of jn)if(Ur.texture!==null)_r++;return _r}function ii(jn,_r,Ur){if(_r.isScene!==!0)_r=uo;let br=va.get(jn),Lr=gr.state.lights,na=gr.state.shadowsArray,pa=Lr.state.version,ra=Br.getParameters(jn,Lr.state,na,_r,Ur,gr.state.lightProbeGridArray),da=Br.getProgramCacheKey(ra),ga=br.programs;br.environment=jn.isMeshStandardMaterial||jn.isMeshLambertMaterial||jn.isMeshPhongMaterial?_r.environment:null,br.fog=_r.fog;let Ma=jn.isMeshStandardMaterial||jn.isMeshLambertMaterial&&!jn.envMap||jn.isMeshPhongMaterial&&!jn.envMap;if(br.envMap=ta.get(jn.envMap||br.environment,Ma),br.envMapRotation=br.environment!==null&&jn.envMap===null?_r.environmentRotation:jn.envMapRotation,ga===void 0)jn.addEventListener("dispose",ia),ga=new Map,br.programs=ga,br.programVariants=new Map;let Da=ga.get(da);if(Da!==void 0){if(br.currentProgram===Da&&br.lightsStateVersion===pa)return yl(jn,ra),Da}else{if(ra.uniforms=Br.getUniforms(jn),Er!==null&&jn.isNodeMaterial)Er.build(jn,Ur,ra);jn.onBeforeCompile(ra,Cr),Da=Br.acquireProgram(ra,da),ga.set(da,Da),br.uniforms=ra.uniforms}let xa=br.uniforms;if(!jn.isShaderMaterial&&!jn.isRawShaderMaterial||jn.clipping===!0)xa.clippingPlanes=Mr.uniform;if(yl(jn,ra),br.needsLights=yu(jn),br.lightsStateVersion=pa,br.needsLights)xa.ambientLightColor.value=Lr.state.ambient,xa.sunLights.value=Lr.state.sun,xa.sunLightShadows.value=Lr.state.sunShadow,xa.directionalLights.value=Lr.state.directional,xa.directionalLightShadows.value=Lr.state.directionalShadow,xa.spotLights.value=Lr.state.spot,xa.spotLightShadows.value=Lr.state.spotShadow,xa.rectAreaLights.value=Lr.state.rectArea,xa.ltc_1.value=Lr.state.rectAreaLTC1,xa.ltc_2.value=Lr.state.rectAreaLTC2,xa.pointLights.value=Lr.state.point,xa.pointLightShadows.value=Lr.state.pointShadow,xa.hemisphereLights.value=Lr.state.hemi,xa.sunShadowMatrix.value=Lr.state.sunShadowMatrix,xa.sunShadowCascade.value=Lr.state.sunShadowCascade,xa.directionalShadowMatrix.value=Lr.state.directionalShadowMatrix,xa.spotLightMatrix.value=Lr.state.spotLightMatrix,xa.spotLightMap.value=Lr.state.spotLightMap,xa.pointShadowMatrix.value=Lr.state.pointShadowMatrix;return br.numLightProbeGrids=Pl(gr.state.lightProbeGridArray),br.currentProgram=Da,br.uniformsList=null,Da}function wu(jn,_r,Ur,br,Lr){let na=va.get(jn),pa=na.currentProgram.id+","+br+","+Lr,ra=na.programVariants.get(pa);if(ra===void 0)ra=ii(jn,_r,Ur),na.programVariants.set(pa,ra);else na.currentProgram=ra,na.uniformsList=null,na.outputColorSpace=br,na.toneMapping=Lr;return ra}function Ll(jn){if(jn.uniformsList===null){let _r=jn.currentProgram.getUniforms();jn.uniformsList=fi.seqWithValue(_r.seq,jn.uniforms)}return jn.uniformsList}function yl(jn,_r){let Ur=va.get(jn);Ur.outputColorSpace=_r.outputColorSpace,Ur.batching=_r.batching,Ur.batchingColor=_r.batchingColor,Ur.instancing=_r.instancing,Ur.instancingColor=_r.instancingColor,Ur.instancingMorph=_r.instancingMorph,Ur.skinning=_r.skinning,Ur.morphTargets=_r.morphTargets,Ur.morphNormals=_r.morphNormals,Ur.morphColors=_r.morphColors,Ur.morphTargetsCount=_r.morphTargetsCount,Ur.numClippingPlanes=_r.numClippingPlanes,Ur.numIntersection=_r.numClipIntersection,Ur.vertexAlphas=_r.vertexAlphas,Ur.vertexTangents=_r.vertexTangents,Ur.toneMapping=_r.toneMapping}function Pu(jn,_r,Ur,br,Lr){if(_r.isScene!==!0)_r=uo;Aa.resetTextureUnits();let na=_r.fog,pa=br.isMeshStandardMaterial||br.isMeshLambertMaterial||br.isMeshPhongMaterial?_r.environment:null,ra=wr===null?Cr.outputColorSpace:wr.isXRRenderTarget===!0?wr.texture.colorSpace:a.workingColorSpace,da=br.isMeshStandardMaterial||br.isMeshLambertMaterial&&!br.envMap||br.isMeshPhongMaterial&&!br.envMap,ga=ta.get(br.envMap||pa,da),Ma=br.vertexColors===!0&&!!Ur.attributes.color&&Ur.attributes.color.itemSize===4,Da=!!Ur.attributes.tangent&&(!!br.normalMap||br.anisotropy>0),xa=!!Ur.morphAttributes.position,ya=!!Ur.morphAttributes.normal,ja=!!Ur.morphAttributes.color,Wa=R;if(br.toneMapped){if(wr===null||wr.isXRRenderTarget===!0)Wa=Cr.toneMapping}let za=Ur.morphAttributes.position||Ur.morphAttributes.normal||Ur.morphAttributes.color,co=za!==void 0?za.length:0,ma=va.get(br),ho=gr.state.lights;if(ka===!0){if(Xa===!0||jn!==Dr){let qa=jn===Dr&&br.id===Hr;Mr.setState(br,jn,qa)}}let Oa=!1,ko=!1;if(br.version===ma.__version){if(ma.needsLights&&ma.lightsStateVersion!==ho.state.version)Oa=!0;else if(Lr.isBatchedMesh&&ma.batching===!1)Oa=!0;else if(!Lr.isBatchedMesh&&ma.batching===!0)Oa=!0;else if(Lr.isBatchedMesh&&ma.batchingColor===!0&&Lr._colorsTexture===null)Oa=!0;else if(Lr.isBatchedMesh&&ma.batchingColor===!1&&Lr._colorsTexture!==null)Oa=!0;else if(Lr.isInstancedMesh&&ma.instancing===!1)Oa=!0;else if(!Lr.isInstancedMesh&&ma.instancing===!0)Oa=!0;else if(Lr.isSkinnedMesh&&ma.skinning===!1)Oa=!0;else if(!Lr.isSkinnedMesh&&ma.skinning===!0)Oa=!0;else if(Lr.isInstancedMesh&&ma.instancingColor===!0&&Lr.instanceColor===null)Oa=!0;else if(Lr.isInstancedMesh&&ma.instancingColor===!1&&Lr.instanceColor!==null)Oa=!0;else if(Lr.isInstancedMesh&&ma.instancingMorph===!0&&Lr.morphTexture===null)Oa=!0;else if(Lr.isInstancedMesh&&ma.instancingMorph===!1&&Lr.morphTexture!==null)Oa=!0;else if(ma.envMap!==ga)Oa=!0;else if(br.fog===!0&&ma.fog!==na)Oa=!0;else if(ma.numClippingPlanes!==void 0&&(ma.numClippingPlanes!==Mr.numPlanes||ma.numIntersection!==Mr.numIntersection))Oa=!0;else if(ma.vertexAlphas!==Ma)Oa=!0;else if(ma.vertexTangents!==Da)Oa=!0;else if(ma.morphTargets!==xa)Oa=!0;else if(ma.morphNormals!==ya)Oa=!0;else if(ma.morphColors!==ja)Oa=!0;else if(ma.morphTargetsCount!==co)Oa=!0;else if(ma.numLightProbeGrids!==Pl(gr.state.lightProbeGridArray))Oa=!0;else if(ma.outputColorSpace!==ra||ma.toneMapping!==Wa)ko=!0}else Oa=!0,ma.__version=br.version;let po=ma.currentProgram;if(Oa===!0||ko===!0){if(po=ko===!0?wu(br,_r,Lr,ra,Wa):ii(br,_r,Lr),Er&&br.isNodeMaterial)Er.onUpdateProgram(br,po,ma)}let Ri=!1,Uo=!1,Vo=!1,Na=po.getUniforms(),lo=ma.uniforms;if(aa.useProgram(po.program))Ri=!0,Uo=!0,Vo=!0;if(br.id!==Hr)Hr=br.id,Uo=!0;if(Ri||Dr!==jn){if(aa.buffers.depth.getReversed()&&jn.reversedDepth!==!0)jn._reversedDepth=!0,jn.updateProjectionMatrix();Na.setValue(vr,"projectionMatrix",jn.projectionMatrix),Na.setValue(vr,"viewMatrix",jn.matrixWorldInverse);let ro=Na.map.cameraPosition;if(ro!==void 0)ro.setValue(vr,Va.setFromMatrixPosition(jn.matrixWorld));if(Qa.logarithmicDepthBuffer)Na.setValue(vr,"logDepthBufFC",2/(Math.log(jn.far+1)/Math.LN2));if(br.isMeshPhongMaterial||br.isMeshToonMaterial||br.isMeshLambertMaterial||br.isMeshBasicMaterial||br.isMeshStandardMaterial||br.isShaderMaterial)Na.setValue(vr,"isOrthographic",jn.isOrthographicCamera===!0);if(Dr!==jn)Dr=jn,Uo=!0,Vo=!0}if(ma.needsLights){if(ho.state.sunShadowMap.length>0)Na.setValue(vr,"sunShadowMap",ho.state.sunShadowMap,Aa);if(ho.state.directionalShadowMap.length>0)Na.setValue(vr,"directionalShadowMap",ho.state.directionalShadowMap,Aa);if(ho.state.spotShadowMap.length>0)Na.setValue(vr,"spotShadowMap",ho.state.spotShadowMap,Aa);if(ho.state.pointShadowMap.length>0)Na.setValue(vr,"pointShadowMap",ho.state.pointShadowMap,Aa)}if(Lr.isSkinnedMesh){Na.setOptional(vr,Lr,"bindMatrix"),Na.setOptional(vr,Lr,"bindMatrixInverse");let qa=Lr.skeleton;if(qa){if(qa.boneTexture===null)qa.computeBoneTexture();Na.setValue(vr,"boneTexture",qa.boneTexture,Aa)}}if(Lr.isBatchedMesh){if(Na.setOptional(vr,Lr,"batchingTexture"),Na.setValue(vr,"batchingTexture",Lr._matricesTexture,Aa),Na.setOptional(vr,Lr,"batchingIdTexture"),Na.setValue(vr,"batchingIdTexture",Lr._indirectTexture,Aa),Na.setOptional(vr,Lr,"batchingColorTexture"),Lr._colorsTexture!==null)Na.setValue(vr,"batchingColorTexture",Lr._colorsTexture,Aa)}let Mo=Ur.morphAttributes;if(Mo.position!==void 0||Mo.normal!==void 0||Mo.color!==void 0)oa.update(Lr,Ur,po);if(Uo||ma.receiveShadow!==Lr.receiveShadow)ma.receiveShadow=Lr.receiveShadow,Na.setValue(vr,"receiveShadow",Lr.receiveShadow);if((br.isMeshStandardMaterial||br.isMeshLambertMaterial||br.isMeshPhongMaterial)&&br.envMap===null&&_r.environment!==null)lo.envMapIntensity.value=_r.environmentIntensity;if(lo.dfgLUT!==void 0)lo.dfgLUT.value=Rh();if(Uo){if(Na.setValue(vr,"toneMappingExposure",Cr.toneMappingExposure),ma.needsLights)Lu(lo,Vo);if(na&&br.fog===!0)Nr.refreshFogUniforms(lo,na);if(Nr.refreshMaterialUniforms(lo,br,Qr,kr,gr.state.transmissionRenderTarget[jn.id]),ma.needsLights&&ma.numLightProbeGrids>0){let qa=Sr,ro=0;for(let Ro of gr.state.lightProbeGridArray){if(Ro.texture===null)continue;qa.textures[ro]=Ro.texture,qa.min[ro]=Ro.boundingBox.min,qa.max[ro]=Ro.boundingBox.max,qa.resolution[ro]=Ro.resolution,qa.intensity[ro]=Ro.intensity,ro++}for(let Ro in qa)qa[Ro].length=ro;lo.probesSH.value=qa.textures,lo.probesMin.value=qa.min,lo.probesMax.value=qa.max,lo.probesResolution.value=qa.resolution,lo.probesIntensity.value=qa.intensity}fi.upload(vr,Ll(ma),lo,Aa)}if(br.isShaderMaterial&&br.uniformsNeedUpdate===!0)fi.upload(vr,Ll(ma),lo,Aa),br.uniformsNeedUpdate=!1;if(br.isSpriteMaterial)Na.setValue(vr,"center",Lr.center);if(Na.setValue(vr,"modelViewMatrix",Lr.modelViewMatrix),Na.setValue(vr,"normalMatrix",Lr.normalMatrix),Na.setValue(vr,"modelMatrix",Lr.matrixWorld),br.uniformsGroups!==void 0){let qa=br.uniformsGroups;for(let ro=0,Ro=qa.length;ro<Ro;ro++){let Ul=qa[ro];Jr.update(Ul,po),Jr.bind(Ul,po)}}return po}function Lu(jn,_r){jn.ambientLightColor.needsUpdate=_r,jn.sunLights.needsUpdate=_r,jn.sunLightShadows.needsUpdate=_r,jn.directionalLights.needsUpdate=_r,jn.directionalLightShadows.needsUpdate=_r,jn.pointLights.needsUpdate=_r,jn.pointLightShadows.needsUpdate=_r,jn.spotLights.needsUpdate=_r,jn.spotLightShadows.needsUpdate=_r,jn.rectAreaLights.needsUpdate=_r,jn.hemisphereLights.needsUpdate=_r}function yu(jn){return jn.isMeshLambertMaterial||jn.isMeshToonMaterial||jn.isMeshPhongMaterial||jn.isMeshStandardMaterial||jn.isShadowMaterial||jn.isShaderMaterial&&jn.lights===!0}this.getActiveCubeFace=function(){return Or},this.getActiveMipmapLevel=function(){return Vr},this.getRenderTarget=function(){return wr},this.setRenderTargetTextures=function(jn,_r,Ur){let br=va.get(jn);if(br.__autoAllocateDepthBuffer=jn.resolveDepthBuffer===!1,br.__autoAllocateDepthBuffer===!1)br.__useRenderToTexture=!1;va.get(jn.texture).__webglTexture=_r,va.get(jn.depthTexture).__webglTexture=br.__autoAllocateDepthBuffer?void 0:Ur,br.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(jn,_r){let Ur=va.get(jn);Ur.__webglFramebuffer=_r,Ur.__useDefaultFramebuffer=_r===void 0},this.setRenderTarget=function(jn,_r=0,Ur=0){wr=jn,Or=_r,Vr=Ur;let br=null,Lr=!1,na=!1;if(jn){let ra=va.get(jn);if(ra.__useDefaultFramebuffer!==void 0){aa.bindFramebuffer(vr.FRAMEBUFFER,ra.__webglFramebuffer),zr.copy(jn.viewport),ca.copy(jn.scissor),sa=jn.scissorTest,aa.viewport(zr),aa.scissor(ca),aa.setScissorTest(sa),Hr=-1;return}else if(ra.__webglFramebuffer===void 0)Aa.setupRenderTarget(jn);else if(ra.__hasExternalTextures)Aa.rebindTextures(jn,va.get(jn.texture).__webglTexture,va.get(jn.depthTexture).__webglTexture);else if(jn.depthBuffer){let Ma=jn.depthTexture;if(ra.__boundDepthTexture!==Ma){if(Ma!==null&&va.has(Ma)&&(jn.width!==Ma.image.width||jn.height!==Ma.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Aa.setupDepthRenderbuffer(jn)}}let da=jn.texture;if(da.isData3DTexture||da.isDataArrayTexture||da.isCompressedArrayTexture)na=!0;let ga=va.get(jn).__webglFramebuffer;if(jn.isWebGLCubeRenderTarget){if(Array.isArray(ga[_r]))br=ga[_r][Ur];else br=ga[_r];Lr=!0}else if(jn.samples>0&&Aa.useMultisampledRTT(jn)===!1)br=va.get(jn).__webglMultisampledFramebuffer;else if(Array.isArray(ga))br=ga[Ur];else br=ga;zr.copy(jn.viewport),ca.copy(jn.scissor),sa=jn.scissorTest}else zr.copy(Ta).multiplyScalar(Qr).round(),ca.copy(Ea).multiplyScalar(Qr).round(),sa=_a;if(Ur!==0)br=Tr;if(aa.bindFramebuffer(vr.FRAMEBUFFER,br))aa.drawBuffers(jn,br);if(aa.viewport(zr),aa.scissor(ca),aa.setScissorTest(sa),Lr){let ra=va.get(jn.texture);vr.framebufferTexture2D(vr.FRAMEBUFFER,vr.COLOR_ATTACHMENT0,vr.TEXTURE_CUBE_MAP_POSITIVE_X+_r,ra.__webglTexture,Ur)}else if(na){let ra=_r;for(let da=0;da<jn.textures.length;da++){let ga=va.get(jn.textures[da]);vr.framebufferTextureLayer(vr.FRAMEBUFFER,vr.COLOR_ATTACHMENT0+da,ga.__webglTexture,Ur,ra)}}else if(jn!==null&&Ur!==0){let ra=va.get(jn.texture);vr.framebufferTexture2D(vr.FRAMEBUFFER,vr.COLOR_ATTACHMENT0,vr.TEXTURE_2D,ra.__webglTexture,Ur)}Hr=-1};function Dl(jn){let _r=va.get(jn);if(_r.__readFormat!==jn.format||_r.__readType!==jn.type)_r.__readFormat=jn.format,_r.__readType=jn.type,_r.__formatReadable=Qa.textureFormatReadable(jn.format),_r.__typeReadable=Qa.textureTypeReadable(jn.type);return _r}if(this.readRenderTargetPixels=function(jn,_r,Ur,br,Lr,na,pa,ra=0){if(!(jn&&jn.isWebGLRenderTarget)){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let da=va.get(jn).__webglFramebuffer;if(jn.isWebGLCubeRenderTarget&&pa!==void 0)da=da[pa];if(Array.isArray(da))da=da[0];if(da){let ga=aa.getBoundFramebuffer(vr.READ_FRAMEBUFFER);aa.bindFramebuffer(vr.READ_FRAMEBUFFER,da);try{let Ma=jn.textures[ra],{format:Da,type:xa}=Ma;if(jn.textures.length>1)vr.readBuffer(vr.COLOR_ATTACHMENT0+ra);let ya=Dl(Ma);if(ya.__formatReadable===!1){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ya.__typeReadable===!1){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(_r>=0&&_r<=jn.width-br&&(Ur>=0&&Ur<=jn.height-Lr))vr.readPixels(_r,Ur,br,Lr,Wr.convert(Da),Wr.convert(xa),na)}finally{aa.bindFramebuffer(vr.READ_FRAMEBUFFER,ga)}}},this.readRenderTargetPixelsAsync=async function(jn,_r,Ur,br,Lr,na,pa,ra=0){if(!(jn&&jn.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let da=va.get(jn).__webglFramebuffer;if(jn.isWebGLCubeRenderTarget&&pa!==void 0)da=da[pa];if(Array.isArray(da))da=da[0];if(da)if(_r>=0&&_r<=jn.width-br&&(Ur>=0&&Ur<=jn.height-Lr)){let ga=aa.getBoundFramebuffer(vr.READ_FRAMEBUFFER);aa.bindFramebuffer(vr.READ_FRAMEBUFFER,da);let Ma=jn.textures[ra],{format:Da,type:xa}=Ma;if(jn.textures.length>1)vr.readBuffer(vr.COLOR_ATTACHMENT0+ra);let ya=Dl(Ma);if(ya.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ya.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ja=vr.createBuffer();vr.bindBuffer(vr.PIXEL_PACK_BUFFER,ja),vr.bufferData(vr.PIXEL_PACK_BUFFER,na.byteLength,vr.STREAM_READ),vr.readPixels(_r,Ur,br,Lr,Wr.convert(Da),Wr.convert(xa),0),vr.bindBuffer(vr.PIXEL_PACK_BUFFER,null),aa.bindFramebuffer(vr.READ_FRAMEBUFFER,ga);let Wa=vr.fenceSync(vr.SYNC_GPU_COMMANDS_COMPLETE,0);return vr.flush(),await ir(vr,Wa,4),vr.bindBuffer(vr.PIXEL_PACK_BUFFER,ja),vr.getBufferSubData(vr.PIXEL_PACK_BUFFER,0,na),vr.bindBuffer(vr.PIXEL_PACK_BUFFER,null),vr.deleteBuffer(ja),vr.deleteSync(Wa),na}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(jn,_r=null,Ur=0){let br=Math.pow(2,-Ur),Lr=Math.floor(jn.image.width*br),na=Math.floor(jn.image.height*br),pa=_r!==null?_r.x:0,ra=_r!==null?_r.y:0;Aa.setTexture2D(jn,0),aa.activeTexture(vr.TEXTURE0),vr.copyTexSubImage2D(vr.TEXTURE_2D,Ur,0,0,pa,ra,Lr,na),aa.unbindTexture()},this.copyTextureToTexture=function(jn,_r,Ur=null,br=null,Lr=0,na=0){let pa,ra,da,ga,Ma,Da,xa,ya,ja,Wa=jn.isCompressedTexture?jn.mipmaps[na]:jn.image;if(Ur!==null)pa=Ur.max.x-Ur.min.x,ra=Ur.max.y-Ur.min.y,da=Ur.isBox3?Ur.max.z-Ur.min.z:1,ga=Ur.min.x,Ma=Ur.min.y,Da=Ur.isBox3?Ur.min.z:0;else{let Na=Math.pow(2,-Lr);if(pa=Math.floor(jn.width*Na),ra=Math.floor(jn.height*Na),jn.isDataArrayTexture)da=Wa.depth;else if(jn.isData3DTexture)da=Math.floor(Wa.depth*Na);else da=1;ga=0,Ma=0,Da=0}if(br!==null)xa=br.x,ya=br.y,ja=br.z;else xa=0,ya=0,ja=0;let za=Wr.convert(_r.format),co=Wr.convert(_r.type),ma;if(_r.isData3DTexture)Aa.setTexture3D(_r,0),ma=vr.TEXTURE_3D;else if(_r.isDataArrayTexture||_r.isCompressedArrayTexture)Aa.setTexture2DArray(_r,0),ma=vr.TEXTURE_2D_ARRAY;else Aa.setTexture2D(_r,0),ma=vr.TEXTURE_2D;aa.activeTexture(vr.TEXTURE0),aa.pixelStorei(vr.UNPACK_FLIP_Y_WEBGL,_r.flipY),aa.pixelStorei(vr.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_r.premultiplyAlpha),aa.pixelStorei(vr.UNPACK_ALIGNMENT,_r.unpackAlignment);let ho=aa.getParameter(vr.UNPACK_ROW_LENGTH),Oa=aa.getParameter(vr.UNPACK_IMAGE_HEIGHT),ko=aa.getParameter(vr.UNPACK_SKIP_PIXELS),po=aa.getParameter(vr.UNPACK_SKIP_ROWS),Ri=aa.getParameter(vr.UNPACK_SKIP_IMAGES);aa.pixelStorei(vr.UNPACK_ROW_LENGTH,Wa.width),aa.pixelStorei(vr.UNPACK_IMAGE_HEIGHT,Wa.height),aa.pixelStorei(vr.UNPACK_SKIP_PIXELS,ga),aa.pixelStorei(vr.UNPACK_SKIP_ROWS,Ma),aa.pixelStorei(vr.UNPACK_SKIP_IMAGES,Da);let Uo=jn.isDataArrayTexture||jn.isData3DTexture,Vo=_r.isDataArrayTexture||_r.isData3DTexture;if(jn.isDepthTexture){let Na=va.get(jn),lo=va.get(_r),Mo=va.get(Na.__renderTarget),qa=va.get(lo.__renderTarget);aa.bindFramebuffer(vr.READ_FRAMEBUFFER,Mo.__webglFramebuffer),aa.bindFramebuffer(vr.DRAW_FRAMEBUFFER,qa.__webglFramebuffer);for(let ro=0;ro<da;ro++){if(Uo)vr.framebufferTextureLayer(vr.READ_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,va.get(jn).__webglTexture,Lr,Da+ro),vr.framebufferTextureLayer(vr.DRAW_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,va.get(_r).__webglTexture,na,ja+ro);vr.blitFramebuffer(ga,Ma,ga+pa,Ma+ra,xa,ya,xa+pa,ya+ra,vr.DEPTH_BUFFER_BIT,vr.NEAREST)}aa.bindFramebuffer(vr.READ_FRAMEBUFFER,null),aa.bindFramebuffer(vr.DRAW_FRAMEBUFFER,null)}else if(Lr!==0||jn.isRenderTargetTexture||va.has(jn)){let Na=va.get(jn),lo=va.get(_r);aa.bindFramebuffer(vr.READ_FRAMEBUFFER,Rr),aa.bindFramebuffer(vr.DRAW_FRAMEBUFFER,yr);for(let Mo=0;Mo<da;Mo++){if(Uo)vr.framebufferTextureLayer(vr.READ_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,Na.__webglTexture,Lr,Da+Mo);else vr.framebufferTexture2D(vr.READ_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,vr.TEXTURE_2D,Na.__webglTexture,Lr);if(Vo)vr.framebufferTextureLayer(vr.DRAW_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,lo.__webglTexture,na,ja+Mo);else vr.framebufferTexture2D(vr.DRAW_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,vr.TEXTURE_2D,lo.__webglTexture,na);if(Lr!==0)vr.blitFramebuffer(ga,Ma,ga+pa,Ma+ra,xa,ya,xa+pa,ya+ra,vr.COLOR_BUFFER_BIT,vr.NEAREST);else if(Vo)vr.copyTexSubImage3D(ma,na,xa,ya,ja+Mo,ga,Ma,pa,ra);else vr.copyTexSubImage2D(ma,na,xa,ya,ga,Ma,pa,ra)}aa.bindFramebuffer(vr.READ_FRAMEBUFFER,null),aa.bindFramebuffer(vr.DRAW_FRAMEBUFFER,null)}else if(Vo)if(jn.isDataTexture||jn.isData3DTexture)vr.texSubImage3D(ma,na,xa,ya,ja,pa,ra,da,za,co,Wa.data);else if(_r.isCompressedArrayTexture)vr.compressedTexSubImage3D(ma,na,xa,ya,ja,Wa.width,Wa.height,da,za,Wa.data);else vr.texSubImage3D(ma,na,xa,ya,ja,pa,ra,da,za,co,Wa);else if(jn.isDataTexture)vr.texSubImage2D(vr.TEXTURE_2D,na,xa,ya,pa,ra,za,co,Wa.data);else if(jn.isCompressedTexture)vr.compressedTexSubImage2D(vr.TEXTURE_2D,na,xa,ya,Wa.width,Wa.height,za,Wa.data);else vr.texSubImage2D(vr.TEXTURE_2D,na,xa,ya,pa,ra,za,co,Wa);if(aa.pixelStorei(vr.UNPACK_ROW_LENGTH,ho),aa.pixelStorei(vr.UNPACK_IMAGE_HEIGHT,Oa),aa.pixelStorei(vr.UNPACK_SKIP_PIXELS,ko),aa.pixelStorei(vr.UNPACK_SKIP_ROWS,po),aa.pixelStorei(vr.UNPACK_SKIP_IMAGES,Ri),na===0&&_r.generateMipmaps===!0&&_r.mipmapsAutoUpdate===!0)vr.generateMipmap(ma);aa.unbindTexture()},this.initRenderTarget=function(jn){if(va.get(jn).__webglFramebuffer===void 0)Aa.setupRenderTarget(jn)},this.initTexture=function(jn){if(jn.isCubeTexture)Aa.setTextureCube(jn,0);else if(jn.isData3DTexture)Aa.setTexture3D(jn,0);else if(jn.isDataArrayTexture||jn.isCompressedArrayTexture)Aa.setTexture2DArray(jn,0);else Aa.setTexture2D(jn,0);aa.unbindTexture()},this.resetState=function(){Or=0,Vr=0,wr=null,aa.reset(),Zr.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(O){this._outputColorSpace=O;let be=this.getContext();be.drawingBufferColorSpace=a._getDrawingBufferColorSpace(O),be.unpackColorSpace=a._getUnpackColorSpace()}}var Af={type:"change"},Os={type:"start"},Rf={type:"end"},Ni=new $n,Cf=new H,bh=Math.cos(70*Hn.DEG2RAD),io=new e,go=2*Math.PI,Ba={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fs=0.000001;class Hs extends vs{constructor(O,be=null){super(O,be);if(this.state=Ba.NONE,this.target=new e,this.cursor=new e,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xe.ROTATE,MIDDLE:Xe.DOLLY,RIGHT:Xe.PAN},this.touches={ONE:Ye.ROTATE,TWO:Ye.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new e,this._lastQuaternion=new j,this._lastTargetPosition=new e,this._quat=new j().setFromUnitVectors(O.up,new e(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cs,this._sphericalDelta=new cs,this._scale=1,this._panOffset=new e,this._rotateStart=new n,this._rotateEnd=new n,this._rotateDelta=new n,this._panStart=new n,this._panEnd=new n,this._panDelta=new n,this._dollyStart=new n,this._dollyEnd=new n,this._dollyDelta=new n,this._dollyDirection=new e,this._mouse=new n,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ph.bind(this),this._onPointerDown=wh.bind(this),this._onPointerUp=Lh.bind(this),this._onContextMenu=Oh.bind(this),this._onMouseWheel=Uh.bind(this),this._onKeyDown=Ih.bind(this),this._onTouchStart=Nh.bind(this),this._onTouchMove=Fh.bind(this),this._onMouseDown=yh.bind(this),this._onMouseMove=Dh.bind(this),this._interceptControlDown=Bh.bind(this),this._interceptControlUp=Hh.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(O){if(this._cursorStyle=O,O==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(O){super.connect(O),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=Ba.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(O){O.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=O}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Af),this.update(),this.state=Ba.NONE}pan(O,be){this._pan(O,be),this.update()}dollyIn(O){this._dollyIn(O),this.update()}dollyOut(O){this._dollyOut(O),this.update()}rotateLeft(O){this._rotateLeft(O),this.update()}rotateUp(O){this._rotateUp(O),this.update()}update(O=null){let be=this.object.position;if(io.copy(be).sub(this.target),io.applyQuaternion(this._quat),this._spherical.setFromVector3(io),this.autoRotate&&this.state===Ba.NONE)this._rotateLeft(this._getAutoRotationAngle(O));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let ne=this.minAzimuthAngle,Ue=this.maxAzimuthAngle;if(isFinite(ne)&&isFinite(Ue)){if(ne<-Math.PI)ne+=go;else if(ne>Math.PI)ne-=go;if(Ue<-Math.PI)Ue+=go;else if(Ue>Math.PI)Ue-=go;if(ne<=Ue)this._spherical.theta=Math.max(ne,Math.min(Ue,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(ne+Ue)/2?Math.max(ne,this._spherical.theta):Math.min(Ue,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let ze=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let He=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),ze=He!=this._spherical.radius}if(io.setFromSpherical(this._spherical),io.applyQuaternion(this._quatInverse),be.copy(this.target).add(io),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let He=null;if(this.object.isPerspectiveCamera){let Rt=io.length();He=this._clampDistance(Rt*this._scale);let tr=Rt-He;this.object.position.addScaledVector(this._dollyDirection,tr),this.object.updateMatrixWorld(),ze=!!tr}else if(this.object.isOrthographicCamera){let Rt=new e(this._mouse.x,this._mouse.y,0);Rt.unproject(this.object);let tr=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),ze=tr!==this.object.zoom;let cr=new e(this._mouse.x,this._mouse.y,0);cr.unproject(this.object),this.object.position.sub(cr).add(Rt),this.object.updateMatrixWorld(),He=io.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(He!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(He).add(this.object.position);else if(Ni.origin.copy(this.object.position),Ni.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ni.direction))<bh)this.object.lookAt(this.target);else Cf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ni.intersectPlane(Cf,this.target)}else if(this.object.isOrthographicCamera){let He=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),He!==this.object.zoom)this.object.updateProjectionMatrix(),ze=!0}if(this._scale=1,this._performCursorZoom=!1,ze||this._lastPosition.distanceToSquared(this.object.position)>Fs||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fs||this._lastTargetPosition.distanceToSquared(this.target)>Fs)return this.dispatchEvent(Af),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(O){if(O!==null)return go/60*this.autoRotateSpeed*O;else return go/60/60*this.autoRotateSpeed}_getZoomScale(O){let be=Math.abs(O*0.01);return Math.pow(0.95,this.zoomSpeed*be)}_rotateLeft(O){this._sphericalDelta.theta-=O}_rotateUp(O){this._sphericalDelta.phi-=O}_panLeft(O,be){io.setFromMatrixColumn(be,0),io.multiplyScalar(-O),this._panOffset.add(io)}_panUp(O,be){if(this.screenSpacePanning===!0)io.setFromMatrixColumn(be,1);else io.setFromMatrixColumn(be,0),io.crossVectors(this.object.up,io);io.multiplyScalar(O),this._panOffset.add(io)}_pan(O,be){let ne=this.domElement;if(this.object.isPerspectiveCamera){let Ue=this.object.position;io.copy(Ue).sub(this.target);let ze=io.length();ze*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*O*ze/ne.clientHeight,this.object.matrix),this._panUp(2*be*ze/ne.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(O*(this.object.right-this.object.left)/this.object.zoom/ne.clientWidth,this.object.matrix),this._panUp(be*(this.object.top-this.object.bottom)/this.object.zoom/ne.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(O){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=O;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(O){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=O;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(O,be){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let ne=this.domElement.getBoundingClientRect(),Ue=O-ne.left,ze=be-ne.top,{width:He,height:Rt}=ne;this._mouse.x=Ue/He*2-1,this._mouse.y=-(ze/Rt)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(O){return Math.max(this.minDistance,Math.min(this.maxDistance,O))}_handleMouseDownRotate(O){this._rotateStart.set(O.clientX,O.clientY)}_handleMouseDownDolly(O){this._updateZoomParameters(O.clientX,O.clientY),this._dollyStart.set(O.clientX,O.clientY)}_handleMouseDownPan(O){this._panStart.set(O.clientX,O.clientY)}_handleMouseMoveRotate(O){this._rotateEnd.set(O.clientX,O.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let be=this.domElement;this._rotateLeft(go*this._rotateDelta.x/be.clientHeight),this._rotateUp(go*this._rotateDelta.y/be.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(O){if(this._dollyEnd.set(O.clientX,O.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(O){this._panEnd.set(O.clientX,O.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(O){if(this._updateZoomParameters(O.clientX,O.clientY),O.deltaY<0)this._dollyIn(this._getZoomScale(O.deltaY));else if(O.deltaY>0)this._dollyOut(this._getZoomScale(O.deltaY));this.update()}_handleKeyDown(O){let be=!1;switch(O.code){case this.keys.UP:if(O.ctrlKey||O.metaKey||O.shiftKey){if(this.enableRotate)this._rotateUp(go*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);be=!0;break;case this.keys.BOTTOM:if(O.ctrlKey||O.metaKey||O.shiftKey){if(this.enableRotate)this._rotateUp(-go*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);be=!0;break;case this.keys.LEFT:if(O.ctrlKey||O.metaKey||O.shiftKey){if(this.enableRotate)this._rotateLeft(go*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);be=!0;break;case this.keys.RIGHT:if(O.ctrlKey||O.metaKey||O.shiftKey){if(this.enableRotate)this._rotateLeft(-go*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);be=!0;break}if(be)O.preventDefault(),this.update()}_handleTouchStartRotate(O){if(this._pointers.length===1)this._rotateStart.set(O.pageX,O.pageY);else{let be=this._getSecondPointerPosition(O),ne=0.5*(O.pageX+be.x),Ue=0.5*(O.pageY+be.y);this._rotateStart.set(ne,Ue)}}_handleTouchStartPan(O){if(this._pointers.length===1)this._panStart.set(O.pageX,O.pageY);else{let be=this._getSecondPointerPosition(O),ne=0.5*(O.pageX+be.x),Ue=0.5*(O.pageY+be.y);this._panStart.set(ne,Ue)}}_handleTouchStartDolly(O){let be=this._getSecondPointerPosition(O),ne=O.pageX-be.x,Ue=O.pageY-be.y,ze=Math.sqrt(ne*ne+Ue*Ue);this._dollyStart.set(0,ze)}_handleTouchStartDollyPan(O){if(this.enableZoom)this._handleTouchStartDolly(O);if(this.enablePan)this._handleTouchStartPan(O)}_handleTouchStartDollyRotate(O){if(this.enableZoom)this._handleTouchStartDolly(O);if(this.enableRotate)this._handleTouchStartRotate(O)}_handleTouchMoveRotate(O){if(this._pointers.length==1)this._rotateEnd.set(O.pageX,O.pageY);else{let ne=this._getSecondPointerPosition(O),Ue=0.5*(O.pageX+ne.x),ze=0.5*(O.pageY+ne.y);this._rotateEnd.set(Ue,ze)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let be=this.domElement;this._rotateLeft(go*this._rotateDelta.x/be.clientHeight),this._rotateUp(go*this._rotateDelta.y/be.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(O){if(this._pointers.length===1)this._panEnd.set(O.pageX,O.pageY);else{let be=this._getSecondPointerPosition(O),ne=0.5*(O.pageX+be.x),Ue=0.5*(O.pageY+be.y);this._panEnd.set(ne,Ue)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(O){let be=this._getSecondPointerPosition(O),ne=O.pageX-be.x,Ue=O.pageY-be.y,ze=Math.sqrt(ne*ne+Ue*Ue);this._dollyEnd.set(0,ze),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let He=(O.pageX+be.x)*0.5,Rt=(O.pageY+be.y)*0.5;this._updateZoomParameters(He,Rt)}_handleTouchMoveDollyPan(O){if(this.enableZoom)this._handleTouchMoveDolly(O);if(this.enablePan)this._handleTouchMovePan(O)}_handleTouchMoveDollyRotate(O){if(this.enableZoom)this._handleTouchMoveDolly(O);if(this.enableRotate)this._handleTouchMoveRotate(O)}_addPointer(O){this._pointers.push(O.pointerId)}_removePointer(O){delete this._pointerPositions[O.pointerId];for(let be=0;be<this._pointers.length;be++)if(this._pointers[be]==O.pointerId){this._pointers.splice(be,1);return}}_isTrackingPointer(O){for(let be=0;be<this._pointers.length;be++)if(this._pointers[be]==O.pointerId)return!0;return!1}_trackPointer(O){let be=this._pointerPositions[O.pointerId];if(be===void 0)be=new n,this._pointerPositions[O.pointerId]=be;be.set(O.pageX,O.pageY)}_getSecondPointerPosition(O){let be=O.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[be]}_customWheelEvent(O){let be=O.deltaMode,ne={clientX:O.clientX,clientY:O.clientY,deltaY:O.deltaY};switch(be){case 1:ne.deltaY*=16;break;case 2:ne.deltaY*=100;break}if(O.ctrlKey&&!this._controlActive)ne.deltaY*=10;return ne}}function wh(O){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(O.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(O))return;if(this._addPointer(O),O.pointerType==="touch")this._onTouchStart(O);else this._onMouseDown(O);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function Ph(O){if(this.enabled===!1)return;if(O.pointerType==="touch")this._onTouchMove(O);else this._onMouseMove(O)}function Lh(O){switch(this._removePointer(O),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(O.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Rf),this.state=Ba.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let be=this._pointers[0],ne=this._pointerPositions[be];this._onTouchStart({pointerId:be,pageX:ne.x,pageY:ne.y});break}}function yh(O){let be;switch(O.button){case 0:be=this.mouseButtons.LEFT;break;case 1:be=this.mouseButtons.MIDDLE;break;case 2:be=this.mouseButtons.RIGHT;break;default:be=-1}switch(be){case Xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(O),this.state=Ba.DOLLY;break;case Xe.ROTATE:if(O.ctrlKey||O.metaKey||O.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(O),this.state=Ba.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(O),this.state=Ba.ROTATE}break;case Xe.PAN:if(O.ctrlKey||O.metaKey||O.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(O),this.state=Ba.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(O),this.state=Ba.PAN}break;default:this.state=Ba.NONE}if(this.state!==Ba.NONE)this.dispatchEvent(Os)}function Dh(O){switch(this.state){case Ba.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(O);break;case Ba.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(O);break;case Ba.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(O);break}}function Uh(O){if(this.enabled===!1||this.enableZoom===!1||this.state!==Ba.NONE)return;O.preventDefault(),this.dispatchEvent(Os),this._handleMouseWheel(this._customWheelEvent(O)),this.dispatchEvent(Rf)}function Ih(O){if(this.enabled===!1)return;this._handleKeyDown(O)}function Nh(O){switch(this._trackPointer(O),this._pointers.length){case 1:switch(this.touches.ONE){case Ye.ROTATE:if(this.enableRotate===!1){this.state=Ba.NONE;break}this._handleTouchStartRotate(O),this.state=Ba.TOUCH_ROTATE;break;case Ye.PAN:if(this.enablePan===!1){this.state=Ba.NONE;break}this._handleTouchStartPan(O),this.state=Ba.TOUCH_PAN;break;default:this.state=Ba.NONE}break;case 2:switch(this.touches.TWO){case Ye.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(O),this.state=Ba.TOUCH_DOLLY_PAN;break;case Ye.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(O),this.state=Ba.TOUCH_DOLLY_ROTATE;break;default:this.state=Ba.NONE}break;default:this.state=Ba.NONE}if(this.state!==Ba.NONE)this.dispatchEvent(Os)}function Fh(O){switch(this._trackPointer(O),this.state){case Ba.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(O),this.update();break;case Ba.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(O),this.update();break;case Ba.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(O),this.update();break;case Ba.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(O),this.update();break;default:this.state=Ba.NONE}}function Oh(O){if(this.enabled===!1)return;O.preventDefault()}function Bh(O){if(O.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Hh(O){if(O.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class Gs extends U{constructor(O=document.createElement("div")){super();this.isCSS2DObject=!0,this.element=O,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new n(0.5,0.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(be){if(be.element&&be.element instanceof be.element.ownerDocument.defaultView.Element&&be.element.parentNode!==null)be.element.remove()})})}copy(O,be){return super.copy(O,be),this.element=O.element.cloneNode(!0),this.center=O.center,this.rotation2D=O.rotation2D,this}}var Ko=new e,bf=new l,wf=new l,Pf=new e,Lf=new e;class ks{constructor(O={}){let be=this,ne,Ue,ze,He,Rt={objects:new WeakMap},tr=O.element!==void 0?O.element:document.createElement("div");tr.style.overflow="hidden",this.domElement=tr,this.sortObjects=!0,this.getSize=function(){return{width:ne,height:Ue}},this.render=function(fr,or){if(fr.matrixWorldAutoUpdate===!0)fr.updateMatrixWorld();if(or.parent===null&&or.matrixWorldAutoUpdate===!0)or.updateMatrixWorld();if(bf.copy(or.matrixWorldInverse),wf.multiplyMatrices(or.projectionMatrix,bf),dr(fr,fr,or),this.sortObjects)rr(fr)},this.setSize=function(fr,or){ne=fr,Ue=or,ze=ne/2,He=Ue/2,tr.style.width=fr+"px",tr.style.height=or+"px"};function cr(fr){if(fr.isCSS2DObject)fr.element.style.display="none";for(let or=0,xr=fr.children.length;or<xr;or++)cr(fr.children[or])}function dr(fr,or,xr){if(fr.visible===!1){cr(fr);return}if(fr.isCSS2DObject){Ko.setFromMatrixPosition(fr.matrixWorld),Ko.applyMatrix4(wf);let Vn=Ko.z>=-1&&Ko.z<=1&&fr.layers.test(xr.layers)===!0,qn=fr.element;if(qn.style.display=Vn===!0?"":"none",Vn===!0){fr.onBeforeRender(be,or,xr);let Sr=100*fr.center.x,pr=100*fr.center.y;qn.style.transformOrigin=`${Sr}% ${pr}%`;let gr=-fr.rotation2D,hr=Ko.x*ze+ze,Jt=-Ko.y*He+He;if(qn.style.transform=`translate(${-Sr}%, ${-pr}%) translate(${hr}px, ${Jt}px) rotate(${gr}rad)`,qn.parentNode!==tr)tr.appendChild(qn);fr.onAfterRender(be,or,xr)}let mr={distanceToCameraSquared:lr(xr,fr)};Rt.objects.set(fr,mr)}for(let Vn=0,qn=fr.children.length;Vn<qn;Vn++)dr(fr.children[Vn],or,xr)}function lr(fr,or){return Pf.setFromMatrixPosition(fr.matrixWorld),Lf.setFromMatrixPosition(or.matrixWorld),Pf.distanceToSquared(Lf)}function sr(fr){let or=[];return fr.traverseVisible(function(xr){if(xr.isCSS2DObject)or.push(xr)}),or}function rr(fr){let or=sr(fr).sort(function(Vn,qn){if(Vn.renderOrder!==qn.renderOrder)return qn.renderOrder-Vn.renderOrder;let mr=Rt.objects.get(Vn).distanceToCameraSquared,Sr=Rt.objects.get(qn).distanceToCameraSquared;return mr-Sr}),xr=or.length;for(let Vn=0,qn=or.length;Vn<qn;Vn++)or[Vn].element.style.zIndex=xr-Vn}}}function Fi(O,be=!1){let ne=O[0].index!==null,Ue=new Set(Object.keys(O[0].attributes)),ze=new Set(Object.keys(O[0].morphAttributes)),He={},Rt={},tr=O[0].morphTargetsRelative,cr=new T;cr.morphTargetsRelative=tr;let dr=0;for(let lr=0;lr<O.length;++lr){let sr=O[lr],rr=0,fr=0;if(ne!==(sr.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+lr+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let or in sr.attributes){if(!Ue.has(or))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+lr+'. All geometries must have compatible attributes; make sure "'+or+'" attribute exists among all geometries, or in none of them.'),null;if(He[or]===void 0)He[or]=[];He[or].push(sr.attributes[or]),rr++}if(rr!==Ue.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+lr+". Make sure all geometries have the same number of attributes."),null;if(tr!==sr.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+lr+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let or in sr.morphAttributes){if(!ze.has(or))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+lr+".  .morphAttributes must be consistent throughout all geometries."),null;if(sr.morphAttributes[or].length!==O[0].morphAttributes[or].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+lr+'. All geometries must have the same number of morph targets for the "'+or+'" morph attribute.'),null;if(Rt[or]===void 0)Rt[or]=[];Rt[or].push(sr.morphAttributes[or]),fr++}if(fr!==ze.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+lr+". Make sure all geometries have the same number of morph attributes."),null;if(be){let or;if(ne)or=sr.index.count;else if(sr.attributes.position!==void 0)or=sr.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+lr+". The geometry must have either an index or a position attribute"),null;cr.addGroup(dr,or,lr),dr+=or}}if(ne){let lr=0,sr=[];for(let rr=0;rr<O.length;++rr){let fr=O[rr].index;for(let or=0;or<fr.count;++or)sr.push(fr.getX(or)+lr);lr+=O[rr].attributes.position.count}cr.setIndex(sr)}for(let lr in He){let sr=yf(He[lr]);if(!sr)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+lr+" attribute."),null;cr.setAttribute(lr,sr)}for(let lr in Rt){let sr=Rt[lr][0].length;if(sr===0)continue;cr.morphAttributes=cr.morphAttributes||{},cr.morphAttributes[lr]=[];for(let rr=0;rr<sr;++rr){let fr=[];for(let xr=0;xr<Rt[lr].length;++xr)fr.push(Rt[lr][xr][rr]);let or=yf(fr);if(!or)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+lr+" morphAttribute."),null;cr.morphAttributes[lr].push(or)}}return cr}function yf(O){let be,ne,Ue,ze=-1,He=0;for(let dr=0;dr<O.length;++dr){let lr=O[dr];if(be===void 0)be=lr.array.constructor;if(be!==lr.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(ne===void 0)ne=lr.itemSize;if(ne!==lr.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(Ue===void 0)Ue=lr.normalized;if(Ue!==lr.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let sr=lr.isInterleavedBufferAttribute?h:lr.gpuType;if(ze===-1)ze=sr;if(ze!==sr)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;He+=lr.count*ne}let Rt=new be(He),tr=new F(Rt,ne,Ue),cr=0;for(let dr=0;dr<O.length;++dr){let lr=O[dr];if(lr.isInterleavedBufferAttribute){let sr=cr/ne;for(let rr=0,fr=lr.count;rr<fr;rr++)for(let or=0;or<ne;or++){let xr=lr.getComponent(rr,or);tr.setComponent(rr+sr,or,xr)}}else Rt.set(lr.array,cr);cr+=lr.count*ne}if(ze!==void 0)tr.gpuType=ze;return tr}var Gh=new Float64Array(1),D0=new Int32Array(Gh.buffer);var Oi={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Df=([O,be,ne])=>{let Ue=document.createElementNS("http://www.w3.org/2000/svg",O);if(Object.keys(be).forEach((ze)=>{if(be[ze]!=null)Ue.setAttribute(ze,String(be[ze]))}),ne?.length)ne.forEach((ze)=>{let He=Df(ze);Ue.appendChild(He)});return Ue},Uf=(O,be={})=>{let Ue={...Oi,...be};return Df(["svg",Ue,O])};var If=(...O)=>{let be=new Set;for(let ne of O){if(typeof ne!=="string")continue;for(let Ue of ne.split(/\s+/))if(Ue)be.add(Ue)}return[...be].join(" ")};var Vs=(O)=>{if(O==null||typeof O!=="object")return!1;for(let be in O)if(Object.prototype.hasOwnProperty.call(O,be)&&(be.startsWith("aria-")||be==="role"||be==="title")&&O[be]!=null)return!0;return!1};var Nf=(O)=>{let be="",ne=!1;for(let Ue of O){if(Ue==="-"||Ue==="_"||Ue<=" "){ne=be.length>0;continue}if(be.length===0)be+=Ue.toLowerCase();else be+=ne?Ue.toUpperCase():Ue;ne=!1}return be};var Ff=(O)=>{let be=Nf(O);return be.charAt(0).toUpperCase()+be.slice(1)};var kh=(O)=>Array.from(O.attributes).reduce((be,ne)=>(be[ne.name]=ne.value,be),{}),Of=(O)=>{if(typeof O==="string")return O.split(" ").filter(Boolean);if(!O||!O.class)return[];if(O.class&&typeof O.class==="string")return O.class.split(" ").filter(Boolean);if(O.class&&Array.isArray(O.class))return O.class.filter(Boolean);return[]},zs=(O,{nameAttr:be,icons:ne,attrs:Ue})=>{let ze=O.getAttribute(be);if(ze==null)return;let He=Ff(ze),Rt=ne[He];if(!Rt)return console.warn(`${O.outerHTML} icon name was not found in the provided icons object.`);let tr=kh(O),cr=Vs(tr)||Vs(Ue)?{}:{"aria-hidden":"true"},dr={...Oi,"data-lucide":ze,...cr,...Ue,...tr},lr=Of(tr),sr=Of(Ue),rr=If("lucide",`lucide-${ze}`,...lr,...sr);if(rr)Object.assign(dr,{class:rr});let fr=Uf(Rt,dr);return O.parentNode?.replaceChild(fr,O)};var Ws=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];var Xs=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];var qs=[["path",{d:"M10 5V3"}],["path",{d:"M14 5V3"}],["path",{d:"M15 21v-3a3 3 0 0 0-6 0v3"}],["path",{d:"M18 3v8"}],["path",{d:"M18 5H6"}],["path",{d:"M22 11H2"}],["path",{d:"M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9"}],["path",{d:"M6 3v8"}]];var Bi=[["path",{d:"m18 16 4-4-4-4"}],["path",{d:"m6 8-4 4 4 4"}],["path",{d:"m14.5 4-5 16"}]];var Ks=[["path",{d:"M10 10 7 7"}],["path",{d:"m10 14-3 3"}],["path",{d:"m14 10 3-3"}],["path",{d:"m14 14 3 3"}],["path",{d:"M14.205 4.139a4 4 0 1 1 5.439 5.863"}],["path",{d:"M19.637 14a4 4 0 1 1-5.432 5.868"}],["path",{d:"M4.367 10a4 4 0 1 1 5.438-5.862"}],["path",{d:"M9.795 19.862a4 4 0 1 1-5.429-5.873"}],["rect",{x:"10",y:"8",width:"4",height:"8",rx:"1"}]];var Ys=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];var Zs=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var $s=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"}]];var js=[["path",{d:"m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5"}],["path",{d:"M16.5 7.5 19 5"}],["path",{d:"m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5"}],["path",{d:"M9 21a6 6 0 0 0-6-6"}],["path",{d:"M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z"}]];var Qs=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];var Js=({icons:O={},nameAttr:be="data-lucide",attrs:ne={},root:Ue=document,inTemplates:ze}={})=>{if(!Object.values(O).length)throw Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof Ue>"u")throw Error("`createIcons()` only works in a browser environment.");if(Array.from(Ue.querySelectorAll(`[${be}]`)).forEach((Rt)=>zs(Rt,{nameAttr:be,icons:O,attrs:ne})),ze)Array.from(Ue.querySelectorAll("template")).forEach((tr)=>Js({icons:O,nameAttr:be,attrs:ne,root:tr.content,inTemplates:ze}));if(be==="data-lucide"){let Rt=Ue.querySelectorAll("[icon-name]");if(Rt.length>0)console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(Rt).forEach((tr)=>zs(tr,{nameAttr:"icon-name",icons:O,attrs:ne}))}};var el=(O)=>/_link$/.test(O)?9:/^(motorway|trunk|primary|secondary)/.test(O)?13:/^tertiary/.test(O)?11:7.5;var Vh={k:"turn",one:!0,n:""},Bf={car:0.6,truck:0.14,bus:0.1,songthaew:0.16};function Hf(O,be){let ne=(Vn)=>Vn[Math.floor(be()*Vn.length)],Ue=new Map,ze=[],He=(Vn)=>{let qn=Vn[0]+","+Vn[1],mr=Ue.get(qn);if(!mr)mr={id:ze.length,x:Vn[0],z:Vn[1],out:[]},Ue.set(qn,mr),ze.push(mr);return mr};for(let Vn of O.roads)for(let qn=0;qn<Vn.p.length-1;qn++){let mr=He(Vn.p[qn]),Sr=He(Vn.p[qn+1]);if(mr===Sr)continue;if(Vn.k!=="residential")mr.big=Sr.big=!0;let pr=Math.hypot(Sr.x-mr.x,Sr.z-mr.z),gr=el(Vn.k);if(mr.out.push({a:mr,b:Sr,len:pr,v:gr,road:Vn,cost:pr/gr}),!Vn.one)Sr.out.push({a:Sr,b:mr,len:pr,v:gr,road:Vn,cost:pr/gr})}let Rt=[];{let Vn=ze.length,qn=(pr)=>{let gr=Array.from({length:Vn},()=>[]);for(let Jt of ze)for(let er of Jt.out)gr[er.b.id].push(Jt.id);let hr=(Jt)=>{let er=new Uint8Array(Vn),Cr=[pr];er[pr]=1;while(Cr.length){let Ir=Cr.pop();if(Jt){for(let Er of ze[Ir].out)if(!er[Er.b.id])er[Er.b.id]=1,Cr.push(Er.b.id)}else for(let Er of gr[Ir])if(!er[Er])er[Er]=1,Cr.push(Er)}return er};return[hr(!0),hr(!1),gr]},mr=ze.filter((pr)=>pr.out.length),Sr=[...mr].sort((pr,gr)=>Math.hypot(pr.x,pr.z)-Math.hypot(gr.x,gr.z)).slice(0,12);for(let pr of Sr){let[gr,hr,Jt]=qn(pr.id),er=0;for(let Tr=0;Tr<Vn;Tr++)if(gr[Tr]&&hr[Tr])er++;if(er<=mr.length/2)continue;let Cr=ze.filter((Tr)=>Tr.big&&!Tr.out.length&&gr[Tr.id]),Ir=ze.filter((Tr)=>Tr.big&&Tr.out.length&&!Jt[Tr.id].length&&hr[Tr.id]),Er=[];for(let Tr of Cr)for(let Rr of Ir){let yr=Math.hypot(Rr.x-Tr.x,Rr.z-Tr.z);if(yr<150)Er.push({a:Tr,z:Rr,len:yr})}Er.sort((Tr,Rr)=>Tr.len-Rr.len);for(let{a:Tr,z:Rr,len:yr}of Er){if(Tr.out.length||Rt.some((Vr)=>Vr.b===Rr))continue;let Or={a:Tr,b:Rr,len:yr,v:el("_link"),road:Vh,cost:yr/el("_link")};Tr.out.push(Or),Rt.push(Or)}if(Rt.length)[gr,hr]=qn(pr.id);for(let Tr of ze)Tr.ok=Boolean(gr[Tr.id]&&hr[Tr.id]);break}if(!ze.some((pr)=>pr.ok))for(let pr of ze)pr.ok=pr.out.length>0}let tr=[];for(let Vn of ze)for(let qn of Vn.out)qn.id=tr.length,tr.push(qn);let[cr,dr,lr,sr]=O.box,rr=ze.filter((Vn)=>Vn.out.length&&Vn.ok);for(let Vn of rr)Vn.area=Vn.x>cr+250&&Vn.x<lr-250&&Vn.z>dr+250&&Vn.z<sr-250,Vn.down=Vn.area&&Math.hypot(Vn.x,Vn.z)<2600;let fr=rr.filter((Vn)=>Vn.area),or=fr.filter((Vn)=>Vn.big),xr=or.filter((Vn)=>Vn.down);return{nodeList:ze,edges:tr,turns:Rt,usable:rr,areaNodes:fr,areaBig:or,downBig:xr,pick:ne}}function Gf(O,be,ne){let Ue=Object.keys(Bf),ze=Ue.flatMap((tr)=>Array(Math.round(Bf[tr]*50)).fill(tr)),He=Object.fromEntries(Ue.map((tr)=>[tr,0])),Rt=[];for(let tr=0;tr<be;tr++){let cr=ze[tr*17%ze.length],dr={id:tr,kind:cr,slot:He[cr]++,down:tr%2===0,k:0.85+ne()*0.3};dr.node=O.pick(dr.down?O.downBig:ne()<0.7?O.areaBig:O.areaNodes)||O.pick(O.usable),Rt.push(dr)}return{fleet:Rt,used:He,names:Ue}}var ba={PARAM:0,NODE_X:1,NODE_Z:2,NODE_FLAG:3,OUT_START:4,E_FROM:5,E_TO:6,E_LEN:7,E_V:8,E_COST:9,E_FLAG:10,CELL_START:11,CELL_NODE:12,L_AREA:13,L_DOWNBIG:14,V_FLAG:15,V_K:16,V_NODE:17,V_MAT:18};var zh={f64:8,u32:4,u8:1},Wh={f64:Float64Array,u32:Uint32Array,u8:Uint8Array};function kf(O,be,ne){let Ue=O.nodeList.length,ze=O.edges.length,He=be.length,Rt=1/0,tr=-1/0,cr=1/0,dr=-1/0;for(let er of O.usable){let Cr=Math.floor(er.x/250),Ir=Math.floor(er.z/250);Rt=Math.min(Rt,Cr),tr=Math.max(tr,Cr),cr=Math.min(cr,Ir),dr=Math.max(dr,Ir)}let lr=tr-Rt+1,sr=dr-cr+1,rr=(er)=>(Math.floor(er.x/250)-Rt)*sr+Math.floor(er.z/250)-cr,fr=new Uint32Array(lr*sr+1);for(let er of O.usable)fr[rr(er)+1]++;for(let er=0;er<lr*sr;er++)fr[er+1]+=fr[er];let or=fr.slice(0,lr*sr),xr=new Uint32Array(O.usable.length);for(let er of O.usable)xr[or[rr(er)]++]=er.id;let Vn=new Uint32Array(Ue+1);for(let er of O.nodeList)Vn[er.id+1]=Vn[er.id]+er.out.length;let qn=(er)=>er.map((Cr)=>Cr.id),mr=[],Sr=(er,Cr,Ir)=>{mr[er]={type:Cr,data:Wh[Cr].from(Ir)}};Sr(ba.PARAM,"f64",[Ue,ze,He,Rt,cr,lr,sr,0]),Sr(ba.NODE_X,"f64",O.nodeList.map((er)=>er.x)),Sr(ba.NODE_Z,"f64",O.nodeList.map((er)=>er.z)),Sr(ba.NODE_FLAG,"u8",O.nodeList.map((er)=>(er.big?1:0)|(er.area?2:0)|(er.down?4:0))),Sr(ba.OUT_START,"u32",Vn),Sr(ba.E_FROM,"u32",O.edges.map((er)=>er.a.id)),Sr(ba.E_TO,"u32",O.edges.map((er)=>er.b.id)),Sr(ba.E_LEN,"f64",O.edges.map((er)=>er.len)),Sr(ba.E_V,"f64",O.edges.map((er)=>er.v)),Sr(ba.E_COST,"f64",O.edges.map((er)=>er.cost)),Sr(ba.E_FLAG,"u8",O.edges.map((er)=>er.road.one?0:1)),Sr(ba.CELL_START,"u32",fr),Sr(ba.CELL_NODE,"u32",xr),Sr(ba.L_AREA,"u32",qn(O.areaNodes)),Sr(ba.L_DOWNBIG,"u32",qn(O.downBig)),Sr(ba.V_FLAG,"u8",be.map((er)=>er.down?1:0)),Sr(ba.V_K,"f64",be.map((er)=>er.k)),Sr(ba.V_NODE,"u32",be.map((er)=>er.node.id)),Sr(ba.V_MAT,"u32",be.map(ne));let pr=236;pr+=(8-pr%8)%8;for(let er of mr)er.at=pr,pr+=er.data.byteLength,pr+=(8-pr%8)%8;let gr=new ArrayBuffer(pr),hr=new Uint32Array(gr,0,59),Jt=new Uint8Array(gr);return hr[0]=827608387,hr[1]=19,mr.forEach((er,Cr)=>{hr[2+Cr*3]=er.at,hr[3+Cr*3]=er.data.length,hr[4+Cr*3]=zh[er.type],Jt.set(new Uint8Array(er.data.buffer),er.at)}),gr}function Hi(O,be=0){let ne=new Uint32Array(O,be,2);if(ne[0]!==827608387)throw Error("not a packed world");let Ue=new Uint32Array(O,be+8,ne[1]*3),ze=[];for(let He=0;He<ne[1];He++){let Rt=be+Ue[He*3],tr=Ue[He*3+1],cr=Ue[He*3+2];ze.push(cr===8?new Float64Array(O,Rt,tr):cr===4?new Uint32Array(O,Rt,tr):new Uint8Array(O,Rt,tr))}return ze}var Xh=13,Vf=250,qh=2.4,Kh=600,Yh=2200,Zh=30,$h=4,zf=9,ui=4294967295;function Wf(O,be){let ne=Hi(O),Ue=ne[ba.PARAM],ze=Ue[0],He=Ue[1],Rt=Ue[2],tr=Ue[3],cr=Ue[4],dr=Ue[5],lr=Ue[6],sr=ne[ba.NODE_X],rr=ne[ba.NODE_Z],fr=ne[ba.NODE_FLAG],or=ne[ba.OUT_START],xr=ne[ba.E_FROM],Vn=ne[ba.E_TO],qn=ne[ba.E_LEN],mr=ne[ba.E_V],Sr=ne[ba.E_COST],pr=ne[ba.E_FLAG],gr=ne[ba.CELL_START],hr=ne[ba.CELL_NODE],Jt=ne[ba.L_AREA],er=ne[ba.L_DOWNBIG],Cr=ne[ba.V_FLAG],Ir=ne[ba.V_K],Er=ne[ba.V_NODE],Tr=ne[ba.V_MAT],Rr=new Float64Array(Rt),yr=new Float64Array(Rt),Or=new Float64Array(Rt),Vr=new Float64Array(Rt),wr=new Float64Array(Rt),Hr=new Uint32Array(Rt),Dr=new Uint32Array(Rt),zr=new Uint32Array(Rt),ca=new Uint32Array(Rt),sa=new Uint8Array(Rt),Gr=new Uint32Array(Rt),Kr=new Uint8Array(Rt),$r=new Float64Array(Rt),kr=new Float64Array(Rt),Qr=new Float64Array(Rt),fa=new Float64Array(Rt),La=new Float64Array(Rt),Ta=new Float64Array(Rt),Ea=(ta,nr)=>{let Xn=xr[nr],Ar=Vn[nr];Gr[ta]=nr,Kr[ta]=pr[nr],$r[ta]=sr[Xn],kr[ta]=rr[Xn],Qr[ta]=sr[Ar]-sr[Xn],fa[ta]=rr[Ar]-rr[Xn],La[ta]=qn[nr],Ta[ta]=mr[nr]*Ir[ta]},_a=new Float32Array(Rt*16),Ra=new Uint32Array(ze),Ga=Array(Rt).fill(null);for(let ta=0;ta<Rt;ta++)Hr[ta]=Er[ta],Vr[ta]=1,_a[ta*16+15]=1;let ka=be|0,Xa=()=>{ka=ka+1831565813|0;let ta=Math.imul(ka^ka>>>15,1|ka);return ta=ta+Math.imul(ta^ta>>>7,61|ta)^ta,((ta^ta>>>14)>>>0)/4294967296},xo=(ta)=>ta.length?ta[Math.floor(Xa()*ta.length)]:ui,Va=new Float64Array(ze),$a=new Int32Array(ze),uo=new Uint32Array(ze),no=new Uint32Array(ze),Za=new Float64Array(He+1),vr=new Uint32Array(He+1),So=0,Fa=-1;function Qa(ta,nr){if(Fa=-1,ta>=ze||nr>=ze||ta===nr)return 0;let Xn=++So,Ar=sr[nr],Br=rr[nr],Nr=0;uo[ta]=Xn,Va[ta]=0,$a[ta]=-1,Za[0]=0,vr[0]=ta,Nr=1;while(Nr>0){let Xr=vr[0];if(Nr--,Nr>0){let Pr=Za[Nr],Yr=vr[Nr],oa=0;for(;;){let ur=2*oa+1;if(ur>=Nr)break;if(ur+1<Nr&&Za[ur+1]<Za[ur])ur++;if(Za[ur]>=Pr)break;Za[oa]=Za[ur],vr[oa]=vr[ur],oa=ur}Za[oa]=Pr,vr[oa]=Yr}if(no[Xr]===Xn)continue;if(no[Xr]=Xn,Xr===nr)break;let Mr=Va[Xr];for(let Pr=or[Xr],Yr=or[Xr+1];Pr<Yr;Pr++){let oa=Vn[Pr],ur=Mr+Sr[Pr];if(uo[oa]!==Xn||ur<Va[oa]){uo[oa]=Xn,Va[oa]=ur,$a[oa]=Pr;let Fr=sr[oa]-Ar,Wr=rr[oa]-Br,Zr=ur+Math.sqrt(Fr*Fr+Wr*Wr)/Xh,Jr=Nr++;while(Jr>0){let ea=Jr-1>>1;if(Za[ea]<=Zr)break;Za[Jr]=Za[ea],vr[Jr]=vr[ea],Jr=ea}Za[Jr]=Zr,vr[Jr]=oa}}}if(no[nr]!==Xn)return 0;let qr=0;for(let Xr=$a[nr];Xr>=0;Xr=$a[xr[Xr]])Ra[qr++]=Xr;for(let Xr=0,Mr=qr-1;Xr<Mr;Xr++,Mr--){let Pr=Ra[Xr];Ra[Xr]=Ra[Mr],Ra[Mr]=Pr}return Fa=Va[nr],qr}function aa(ta,nr,Xn,Ar){let Br,Nr,qr;do Br=2*Xa()-1,Nr=2*Xa()-1,qr=Br*Br+Nr*Nr;while(qr>=1||qr<0.000000000001);qr=Math.sqrt(qr);let Xr=Xn+(Ar-Xn)*Math.sqrt(Xa()),Mr=Math.floor((ta+Br/qr*Xr)/Vf)-tr,Pr=Math.floor((nr+Nr/qr*Xr)/Vf)-cr;if(Mr<0||Pr<0||Mr>=dr||Pr>=lr)return ui;let Yr=Mr*lr+Pr,oa=gr[Yr],ur=gr[Yr+1]-oa;if(ur===0)return ui;return hr[oa+Math.floor(Xa()*ur)]}function Ha(ta){let nr=Cr[ta]&1,Xn=Xa()<0.4,Ar=nr?4:2,Br=Hr[ta],Nr=sr[Br],qr=rr[Br];for(let Xr=0;Xr<Zh;Xr++){let Mr=aa(Nr,qr,Kh,Yh);if(Mr!==ui&&(Xn||fr[Mr]&1)&&fr[Mr]&Ar)return Mr}return xo(nr?er:Jt)}function va(ta){for(let Xn=0;Xn<$h;Xn++){let Ar=Qa(Hr[ta],Ha(ta));if(Ar>1){let Br=Ga[ta];if(!Br||Br.length<Ar)Br=Ga[ta]=new Uint32Array(Math.max(64,Ar*2));for(let Nr=0;Nr<Ar;Nr++)Br[Nr]=Ra[Nr];zr[ta]=Ar,Dr[ta]=0,wr[ta]=0,sa[ta]=1,ca[ta]++,Ea(ta,Br[0]);return}}let nr=xo(Cr[ta]&1?er:Jt);if(nr!==ui)Hr[ta]=nr;sa[ta]=0,zr[ta]=0}function Aa(ta,nr,Xn,Ar,Br){if(ta>Rt)ta=Rt;let Nr=0,qr=0,Xr=Xn*zf<1?Xn*zf:1;for(let Mr=0;Mr<ta;Mr++){let Pr=Tr[Mr]*16,Yr=!1;if(!sa[Mr]){if(Nr<Br){if(Nr++,va(Mr),sa[Mr])wr[Mr]=Xa()*La[Mr],Yr=!0}if(!sa[Mr]){_a[Pr]=0,_a[Pr+2]=0,_a[Pr+5]=0,_a[Pr+8]=0,_a[Pr+10]=0,_a[Pr+12]=0,_a[Pr+14]=0;continue}}let oa=Ta[Mr]*nr;while(oa>0&&sa[Mr]){let so=La[Mr]-wr[Mr];if(oa<so)wr[Mr]+=oa,oa=0;else if(oa-=so,wr[Mr]=0,Hr[Mr]=Vn[Gr[Mr]],++Dr[Mr]>=zr[Mr])va(Mr);else Ea(Mr,Ga[Mr][Dr[Mr]])}if(!sa[Mr]){_a[Pr]=0,_a[Pr+2]=0,_a[Pr+5]=0,_a[Pr+8]=0,_a[Pr+10]=0,_a[Pr+12]=0,_a[Pr+14]=0;continue}qr++;let ur=La[Mr],Fr=wr[Mr]/ur,Wr=$r[Mr],Zr=kr[Mr],Jr=Qr[Mr],ea=fa[Mr],ua=Jr/ur,jr=ea/ur,Ca=Kr[Mr]&1?qh:0,ha=Wr+Jr*Fr+jr*Ca,ia=Zr+ea*Fr-ua*Ca,Sa=Or[Mr],Ia=Vr[Mr];if(Yr)Sa=ua,Ia=jr;else{let so=ua,Wo=jr;if(Sa*ua+Ia*jr<-0.95)so=-Ia,Wo=Sa;Sa+=(so-Sa)*Xr,Ia+=(Wo-Ia)*Xr;let Ai=Sa*Sa+Ia*Ia;if(Ai<0.000000000001)Sa=ua,Ia=jr;else{let oi=Math.sqrt(Ai);Sa/=oi,Ia/=oi}}Rr[Mr]=ha,yr[Mr]=ia,Or[Mr]=Sa,Vr[Mr]=Ia,_a[Pr]=Ar*Ia,_a[Pr+2]=-(Ar*Sa),_a[Pr+5]=Ar,_a[Pr+8]=Ar*Sa,_a[Pr+10]=Ar*Ia,_a[Pr+12]=ha,_a[Pr+14]=ia}return qr}return{kind:"js",nv:Rt,X:Rr,Z:yr,HX:Or,HZ:Vr,D:wr,NODE:Hr,PI:Dr,PLEN:zr,TRIP:ca,ON:sa,MAT:_a,ROUTE:Ra,step:Aa,route:Qa,routeCost:()=>Fa,rng:()=>ka>>>0,path:(ta)=>Ga[ta]?Ga[ta].subarray(0,zr[ta]):Ra.subarray(0,0),sync(){}}}var di={X:0,Z:1,HX:2,HZ:3,D:4,NODE:5,PI:6,PLEN:7,TRIP:8,ON:9,MAT:10,ROUTE:11},jh=["X","Z","HX","HZ","D"],Qh=["NODE","PI","PLEN","TRIP"],Xf=(O)=>Math.max(-1,Math.min(Math.ceil(O),2147483647));async function qf(O,be,ne){let{instance:Ue}=await WebAssembly.instantiate(O,{}),ze=Ue.exports,He=ze.memory,Rt=Hi(be)[ba.PARAM],tr=Rt[0],cr=Rt[2],dr=ze.alloc(be.byteLength);if(!dr)throw Error("engine.wasm has no room for the world");new Uint8Array(He.buffer,dr,be.byteLength).set(new Uint8Array(be));let lr=ze.init(dr,be.byteLength,ne|0);if(lr!==0)throw Error("engine.wasm init gave "+lr);let sr={kind:"wasm",nv:cr,bytes:O.byteLength,route:ze.route,routeCost:ze.route_cost,rng:()=>ze.rng()>>>0,step:(rr,fr,or,xr,Vn)=>ze.step(Xf(rr),fr,or,xr,Xf(Vn)),path:(rr)=>(sr.sync(),new Uint32Array(He.buffer,ze.path_ptr(rr),sr.PLEN[rr])),memory:()=>He.buffer.byteLength,sync(){let rr=He.buffer;if(sr.X&&sr.X.buffer===rr)return;for(let fr of jh)sr[fr]=new Float64Array(rr,ze.ptr(di[fr]),cr);for(let fr of Qh)sr[fr]=new Uint32Array(rr,ze.ptr(di[fr]),cr);sr.ON=new Uint8Array(rr,ze.ptr(di.ON),cr),sr.MAT=new Float32Array(rr,ze.ptr(di.MAT),cr*16),sr.ROUTE=new Uint32Array(rr,ze.ptr(di.ROUTE),tr)}};return sr.sync(),sr}var Kf=(O,be,ne)=>Promise.race([O,new Promise((Ue,ze)=>setTimeout(()=>ze(Error(ne+" did not answer in "+be/1000+" s")),be))]);async function Yf(O,be,ne=()=>{}){let Ue="";if(be==="webgpu")try{if(!navigator.gpu)throw Error("this browser has no WebGPU");if(!await Kf(navigator.gpu.requestAdapter(),8000,"WebGPU adapter"))throw Error("WebGPU gave no adapter");let{startWebGPU:He}=await (Nl("6px78fqw"),import("./chunk-webgpu.js"));return{...await He(O,!0,ne,(tr)=>Kf(tr,8000,"WebGPU device")),gpu:"webgpu",gpuWhy:""}}catch(He){Ue=String(He&&He.message||He);let Rt=O.cloneNode(!1);O.replaceWith(Rt),O=Rt}let ze=new Us({canvas:O,antialias:!0});return{renderer:ze,draw:(He,Rt)=>ze.render(He,Rt),gpu:"webgl",gpuWhy:Ue}}var Yo=2850281,tl=new e(0,1,0),Gi=(O,be)=>{let ne=new de;return[...O,...O.slice(1,-1).reverse().map(([ze,He])=>[-ze,He])].forEach(([ze,He],Rt)=>Rt?ne.lineTo(ze,He):ne.moveTo(ze,He)),new qe(ne,{depth:be,bevelEnabled:!1}).rotateX(Math.PI/2)},Io=(O,be,ne,Ue=16)=>new te(O,be,ne,Ue).rotateX(Math.PI/2),Po=(O,be)=>new d(new se(be,10,8),new k({color:O}));function Jh(){let O=new Q,be=new b({color:16251384}),ne=new b({color:10727082}),Ue=new b({color:1779232}),ze=new b({color:744763}),He=(dr,lr,sr=0,rr=0,fr=0)=>{let or=new d(dr,lr);return or.position.set(sr,rr,fr),O.add(or),or};He(Io(1.25,1.25,13.4),be,0,0,0.5),He(new se(1.25,16,12).scale(1,1,2.2),be,0,0,7.1),He(Io(1.25,0.32,5.4).translate(0,0,-2.7),be,0,0,-6).rotation.x=0.17,He(Gi([[0,3.2],[1.2,2.7],[9.6,-1.7],[9.6,-2.9],[1.2,-1.5],[0,-1.8]],0.3),be,0,-0.45,0),He(Gi([[0,-7.6],[0.5,-7.9],[3.8,-10.2],[3.8,-11],[0.5,-10.3],[0,-10.4]],0.2),be,0,0.75,0);let Rt=new de;[[-6.6,0.9],[-10.3,5.3],[-11.4,5.3],[-10.7,1.2]].forEach(([dr,lr],sr)=>sr?Rt.lineTo(dr,lr):Rt.moveTo(dr,lr)),He(new qe(Rt,{depth:0.26,bevelEnabled:!1}).rotateY(-Math.PI/2).translate(0.13,0,0),ze),He(new y(1.5,0.34,0.9),Ue,0,0.72,8.25).rotation.x=0.5;for(let dr of[1,-1])He(Io(0.68,0.56,2.8,14),ne,dr*3.6,-1.3,1.5),He(Io(0.52,0.52,0.1,14),Ue,dr*3.6,-1.3,2.92),He(new y(0.22,0.6,1.7),ne,dr*3.6,-0.85,1.2),He(new y(0.14,1.3,1.1),ze,dr*9.6,-0.05,-2.35).rotation.z=-dr*0.22,He(new y(0.06,0.2,10.6),Ue,dr*1.235,0.32,0.9);He(new se(0.75,12,8),Ue,0,-1.25,5);let tr=Po(15021355,0.3),cr=Po(1553002,0.3);return tr.position.set(9.6,-0.45,-2.3),cr.position.set(-9.6,-0.45,-2.3),O.strobe=Po(16777215,0.38),O.strobe.position.set(0,-1.42,-1),O.eye=Po(Yo,0.42),O.eye.position.set(0,-1.95,5),O.add(tr,cr,O.strobe,O.eye),O}function ex(){let O=new Q,be=new b({color:9082267}),ne=new b({color:11845058}),Ue=new b({color:1779232}),ze=new b({color:2373706}),He=(lr,sr,rr=0,fr=0,or=0)=>{let xr=new d(lr,sr);return xr.position.set(rr,fr,or),O.add(xr),xr};He(Io(0.78,0.95,8.6,14).scale(1.25,0.8,1),be,0,0,-0.6),He(Io(0.04,0.78,4.6,14).scale(1.25,0.8,1),ne,0,0,6),He(new se(0.62,14,10).scale(0.8,0.75,2.6),ze,0,0.5,3.1),He(Gi([[0,2.6],[1.1,2.2],[5,-3.5],[5,-4.3],[1.1,-4],[0,-4]],0.2),be,0,0,0),He(Gi([[0,-4.3],[1,-4.5],[2.7,-6.3],[2.7,-6.9],[1,-6.6],[0,-6.6]],0.14),ne,0,0.05,0);let Rt=new de;[[-2.6,0],[-5.2,2.5],[-6,2.5],[-5.6,0]].forEach(([lr,sr],rr)=>rr?Rt.lineTo(lr,sr):Rt.moveTo(lr,sr));let tr=new qe(Rt,{depth:0.14,bevelEnabled:!1}).rotateY(-Math.PI/2).translate(0.07,0,0);for(let lr of[1,-1])He(tr,be,lr*0.85,0.5,0).rotation.z=-lr*0.32,He(new y(0.75,0.85,3.4),be,lr*1.25,-0.2,0.6),He(new y(0.6,0.7,0.1),Ue,lr*1.25,-0.2,2.32),He(Io(0.5,0.42,1.1,12),Ue,lr*0.55,0,-5.3);O.fire=[1,-1].map((lr)=>{let sr=Po(16753210,0.36);return sr.position.set(lr*0.55,0,-5.9),sr.scale.z=2.2,O.add(sr),sr});let cr=Po(15021355,0.2),dr=Po(1553002,0.2);return cr.position.set(5,-0.1,-3.9),dr.position.set(-5,-0.1,-3.9),He(new se(0.45,12,8),Ue,0,-0.7,3.6),O.eye=Po(Yo,0.3),O.eye.position.set(0,-1.1,3.6),O.add(cr,dr,O.eye),O}function tx(){let O=new Q,be=new b({color:14198336}),ne=new b({color:1851270}),Ue=new b({color:10467037}),ze=new b({color:16054004,side:_}),He=new b({color:9279636}),Rt=(tr,cr,dr=0,lr=0,sr=0)=>{let rr=new d(tr,cr);return rr.position.set(dr,lr,sr),O.add(rr),rr};Rt(new y(3,3,4.2),be);for(let tr of[1,-1]){let cr=new Q;cr.position.x=tr*6.6,cr.rotation.x=0.45,cr.add(new d(new y(8.6,0.14,3.4),ne),new d(new y(8.6,0.18,0.08),Ue));for(let dr of[-2.15,0,2.15]){let lr=new d(new y(0.1,0.18,3.4),Ue);lr.position.x=dr,cr.add(lr)}O.add(cr),Rt(new y(0.9,0.22,0.22),He,tr*1.9,0,0)}return Rt(new te(1.8,0.3,1,20,1,!0).rotateX(Math.PI/2),ze,0,0,2.6),Rt(Io(0.09,0.09,1.3,8),He,0,0,3.2),Rt(new te(0.06,0.06,2.4,6),He,0.9,2.6,-1.2),O.eye=Po(Yo,0.36),O.eye.position.set(0,0,3.9),O.add(O.eye),O}function nx(){let O=new Q,be=new b({color:1779232}),ne=new b({color:16054004});O.add(new d(new y(5,1.8,7),ne));let Ue=new d(new se(1.5,12,8),be);Ue.position.set(0,-1.3,2.2),O.add(Ue),O.rotors=[];for(let[ze,He]of[[6,6],[-6,6],[6,-6],[-6,-6]]){let Rt=new d(new y(0.9,0.6,8.6),be);Rt.position.set(ze/2,0.2,He/2),Rt.rotation.y=Math.atan2(ze,He),O.add(Rt);let tr=new Q;tr.position.set(ze,1.2,He),tr.add(new d(new y(7,0.15,0.7),be),new d(new te(3.5,3.5,0.1,20),new k({color:1779232,transparent:!0,opacity:0.14,depthWrite:!1}))),O.add(tr),O.rotors.push(tr)}return O.lamp=Po(Yo,0.9),O.lamp.position.set(0,1.3,-3.2),O.add(O.lamp),O}var Zf=["sat","plane","jet","drone"];function $f(O,{CX:be,CZ:ne,K:Ue}){let ze=Jh(),He=ex(),Rt=tx(),tr=nx(),cr=(Er)=>new k({color:Yo,transparent:!0,opacity:Er,depthWrite:!1,side:_,fog:!1}),dr=new ms(new T().setFromPoints([new e,new e]),new We({color:Yo,transparent:!0,opacity:0.55,fog:!1})),lr=new d(new te(1,1,1,12,1,!0).translate(0,0.5,0),cr(0.16)),sr=new d(lr.geometry,cr(0.85)),rr=[0,1,2].map(()=>new d(lr.geometry,new k({color:1198008,transparent:!0,opacity:0,depthWrite:!1,side:_,fog:!1}))),fr=new Q,or=cr(0.9);for(let Er=0;Er<4;Er++)fr.add(new d(new nn(11.2,12.8,14,1,Er*Math.PI/2+0.3,Math.PI/2-0.6).rotateX(-Math.PI/2),or));dr.frustumCulled=!1;for(let Er of[ze,He,Rt,tr,dr,lr,sr,fr,...rr])Er.visible=!1,O.add(Er);let xr=new e,Vn=new e,qn=new e,mr=new e,Sr=new e,pr=null,gr=null,hr=0,Jt=0,er=0,Cr=(Er,Tr)=>{let Rr=dr.geometry.attributes.position;Rr.setXYZ(0,Er.x,Er.y,Er.z),Rr.setXYZ(1,Tr.x,Tr.y,Tr.z),Rr.needsUpdate=!0};function Ir(Er,Tr,Rr,yr,Or,Vr,wr){let Hr=Math.max(1,wr/650);ze.visible=Er==="plane",He.visible=Er==="jet",tr.visible=Er==="drone",Rt.visible=lr.visible=fr.visible=Er==="sat",sr.visible=ze.visible||He.visible||Rt.visible,dr.visible=sr.visible||tr.visible;for(let Dr of rr)Dr.visible=Rt.visible;if(!dr.visible){pr=gr=null;return}if(Er==="plane"||Er==="jet"){if(pr!==Tr||gr!==Er)mr.set(Tr.x,0,Tr.z);let Dr=1-Math.exp(-Rr/1.2);mr.x+=(Tr.x-mr.x)*Dr,mr.z+=(Tr.z-mr.z)*Dr}if(Er==="jet"){Jt+=Rr*0.62;let Dr=66*Hr,zr=Math.cos(Jt),ca=Math.cos(2*Jt),sa=-Math.sin(Jt),Gr=-2*Math.sin(2*Jt),Kr=(sa*ca-zr*Gr)/(zr*zr+ca*ca);He.position.set(mr.x+Dr*Math.sin(Jt),(56+Math.sin(yr*0.9)*2)*Hr,mr.z+Dr/2*Math.sin(2*Jt)),He.rotation.set(0,Math.atan2(zr,ca),Math.max(-1.05,Math.min(1.05,-Kr*0.42)),"YXZ"),He.scale.setScalar(2*Hr);for(let kr of He.fire)kr.scale.set(1,1,2.2+Math.sin(yr*31+kr.position.x)*0.5);He.updateMatrixWorld(),Cr(He.localToWorld(xr.set(0,-1.1,3.6)),Vn.set(Tr.x,5*Or,Tr.z)),dr.material.opacity=0.55;let $r=qn.subVectors(xr,Vn).length();qn.divideScalar($r),sr.position.copy(Vn),sr.quaternion.setFromUnitVectors(tl,qn),sr.scale.set(0.2*Hr,$r,0.2*Hr),sr.material.opacity=0.5}else if(Er==="plane"){hr+=Rr*0.4,ze.position.set(mr.x+Math.sin(hr)*62*Hr,(88+Math.sin(yr*0.8)*2)*Hr,mr.z+Math.cos(hr)*62*Hr),ze.rotation.set(0.02,hr+Math.PI/2,-0.42,"YXZ"),ze.scale.setScalar(1.6*Hr),ze.strobe.visible=yr*1.25%1<0.12,ze.updateMatrixWorld(),Cr(ze.localToWorld(xr.set(0,-2,5)),Vn.set(Tr.x,5*Or,Tr.z)),dr.material.opacity=0.55;let Dr=qn.subVectors(xr,Vn).length();qn.divideScalar(Dr),sr.position.copy(Vn),sr.quaternion.setFromUnitVectors(tl,qn),sr.scale.set(0.2*Hr,Dr,0.2*Hr),sr.material.opacity=0.5}else if(Er==="drone"){if(xr.set(Tr.x-Math.sin(Tr.ang)*16*Or,(26+Math.sin(yr*1.7)*1.2)*Or,Tr.z-Math.cos(Tr.ang)*16*Or),pr!==Tr||gr!==Er)tr.position.copy(xr),er=Tr.ang;tr.position.lerp(xr,1-Math.exp(-Rr/0.45));let Dr=Math.atan2(Math.sin(Tr.ang-er),Math.cos(Tr.ang-er));er+=Dr*(1-Math.exp(-Rr/0.6)),tr.rotation.set(0.12,er,0,"YXZ"),tr.scale.setScalar(Or);for(let zr of tr.rotors)zr.rotation.y+=Rr*38;tr.lamp.visible=Math.floor(yr*2.5)%2===0,Cr(xr.copy(tr.position).setY(tr.position.y-1.5*Or),Vn.set(Tr.x,5*Or,Tr.z)),dr.material.opacity=0.55}else{let Dr=be-250*Ue+Math.sin(yr*0.05)*20*Ue-Tr.x,zr=ne-520*Ue+Math.cos(yr*0.05)*20*Ue-Tr.z,ca=Math.min(1,300*Ue/(Math.hypot(Dr,zr)||1));if(gr!==Er)Sr.set(Tr.x+Dr*ca,470*Ue,Tr.z+zr*ca);else{let $r=1-Math.exp(-Rr/0.9);Sr.x+=(Tr.x+Dr*ca-Sr.x)*$r,Sr.z+=(Tr.z+zr*ca-Sr.z)*$r}Rt.position.copy(Sr),Rt.lookAt(Tr.x,0,Tr.z),Rt.scale.setScalar(Math.max(Ue,Vr.position.distanceTo(Sr)/420)),Rt.updateMatrixWorld(),Rt.localToWorld(xr.set(0,0,3.9)),Vn.set(Tr.x,1.5,Tr.z),Cr(xr,Vn),dr.material.opacity=0.9;let sa=qn.subVectors(xr,Vn).length(),Gr=0.55*Hr;qn.divideScalar(sa),sr.position.copy(Vn),sr.quaternion.setFromUnitVectors(tl,qn),sr.scale.set(Gr,sa,Gr),sr.material.opacity=0.85,lr.position.copy(Vn),lr.quaternion.copy(sr.quaternion),lr.scale.set(Gr*4.5,sa,Gr*4.5);let Kr=Math.min(sa,470*Gr);rr.forEach(($r,kr)=>{let Qr=(yr*0.4+kr/3)%1;$r.position.copy(Vn).addScaledVector(qn,(1-Qr)*Kr),$r.quaternion.copy(sr.quaternion),$r.scale.set(Gr*2.4,36*Gr,Gr*2.4),$r.material.opacity=0.9*Math.sin(Math.PI*Qr)}),fr.position.set(Tr.x,1.7,Tr.z),fr.rotation.y=yr*0.8,fr.scale.setScalar(Or)}pr=Tr,gr=Er}return{plane:ze,jet:He,sat:Rt,drone:tr,link:dr,core:sr,update:Ir}}function jf(O){let be=new Uint8Array(O),ne=new DataView(O),Ue=ne.getUint32(4,!0),ze=ne.getUint32(8,!0);if(String.fromCharCode(...be.subarray(0,4))!=="CMB1")throw Error("not a building file");let He=12,Rt=()=>{let xr=0,Vn=0,qn;do qn=be[He++],xr|=(qn&127)<<Vn,Vn+=7;while(qn>127);return xr},tr=()=>{let xr=Rt();return xr&1?-(xr+1)/2:xr/2},cr=new Uint32Array(Ue+1),dr=new Float32Array(ze*2),lr=new Float32Array(Ue),sr=new Uint8Array(Ue),rr=0,fr=0,or=0;for(let xr=0;xr<Ue;xr++){let Vn=rr+=tr(),qn=fr+=tr(),mr=Rt(),Sr=Rt();lr[xr]=(Sr>>2)/10,sr[xr]=Sr&3;for(let pr=0;pr<mr;pr++){if(pr)Vn+=tr(),qn+=tr();dr[or*2]=Vn/10,dr[or*2+1]=qn/10,or++}cr[xr+1]=or}if(or!==ze||He!==be.length)throw Error("the building file is broken");return{n:Ue,start:cr,xz:dr,height:lr,flag:sr}}var ki=1000,rx=new i(14857564),Vi=[[3,16184300],[7,15460316],[14,13884128],[30,11452367],[60,9414589]].map(([O,be])=>[O,new i(be)]);function ax(O,be){let ne=1;while(ne<Vi.length-1&&O>Vi[ne][0])ne++;let[Ue,ze]=Vi[ne-1],[He,Rt]=Vi[ne];return be.copy(ze).lerp(Rt,Math.min(1,Math.max(0,(O-Ue)/(He-Ue))))}function Qf(O,be,{cx:ne=0,cz:Ue=0,split:ze=!1}={}){let{n:He,start:Rt,xz:tr,height:cr,flag:dr}=O,lr=new Map,sr=new i;for(let xr=0;xr<He;xr++){let Vn=Math.floor(tr[Rt[xr]*2]/ki),qn=Math.floor(tr[Rt[xr]*2+1]/ki),mr=Vn*4096+qn,Sr=lr.get(mr);if(!Sr)lr.set(mr,Sr={d:Math.hypot((Vn+0.5)*ki-ne,(qn+0.5)*ki-Ue),list:[]});Sr.list.push(xr)}let rr=[...lr.values()].sort((xr,Vn)=>Vn.d-xr.d),fr=new b({vertexColors:!0,flatShading:!ze});function or(xr){let Vn=0;for(let yr of xr)Vn+=Rt[yr+1]-Rt[yr];let qn=Vn*(ze?5:2),mr=new Float32Array(qn*3),Sr=new Uint8Array(qn*4),pr=ze?new Int8Array(qn*4):null,gr=new(qn>65535?Uint32Array:Uint16Array)(Vn*9),hr=0,Jt=0,er=0,Cr=0,Ir=0,Er=(yr,Or,Vr,wr,Hr,Dr)=>{if(mr[hr*3]=yr,mr[hr*3+1]=Or,mr[hr*3+2]=Vr,Sr[hr*4]=er,Sr[hr*4+1]=Cr,Sr[hr*4+2]=Ir,Sr[hr*4+3]=255,pr)pr[hr*4]=wr*127,pr[hr*4+1]=Hr*127,pr[hr*4+2]=Dr*127;return hr++},Tr=(yr,Or,Vr)=>{gr[Jt++]=yr,gr[Jt++]=Or,gr[Jt++]=Vr};for(let yr of xr){let Or=Rt[yr],Vr=Rt[yr+1]-Or,wr=cr[yr],Hr=(kr)=>tr[(Or+kr%Vr)*2],Dr=(kr)=>tr[(Or+kr%Vr)*2+1];if(dr[yr]&1)sr.copy(rx);else ax(wr,sr);sr.multiplyScalar(0.94+(yr*2654435761>>>0)%1000/1e4),er=Math.min(255,sr.r*255),Cr=Math.min(255,sr.g*255),Ir=Math.min(255,sr.b*255);let zr=0,ca=0,sa=0;for(let kr=0;kr<Vr;kr++){zr+=Hr(kr)*Dr(kr+1)-Hr(kr+1)*Dr(kr);let Qr=(Hr(kr+1)-Hr(kr))*(Dr(kr+2)-Dr(kr+1))-(Dr(kr+1)-Dr(kr))*(Hr(kr+2)-Hr(kr+1));if(Qr>0)ca++;else if(Qr<0)sa++}let Gr=zr<0?1:-1,Kr=(kr,Qr,fa,La)=>{if(zr<0)Tr(kr,Qr,fa),Tr(kr,fa,La);else Tr(kr,fa,Qr),Tr(kr,La,fa)},$r=hr;if(ze){for(let kr=0;kr<Vr;kr++){let Qr=Hr(kr+1)-Hr(kr),fa=Dr(kr+1)-Dr(kr),La=Math.hypot(Qr,fa)||1,Ta=-fa/La*Gr,Ea=Qr/La*Gr;Kr(Er(Hr(kr),0,Dr(kr),Ta,0,Ea),Er(Hr(kr+1),0,Dr(kr+1),Ta,0,Ea),Er(Hr(kr+1),wr,Dr(kr+1),Ta,0,Ea),Er(Hr(kr),wr,Dr(kr),Ta,0,Ea))}$r=hr;for(let kr=0;kr<Vr;kr++)Er(Hr(kr),wr,Dr(kr),0,1,0)}else{let kr=hr;for(let Qr=0;Qr<Vr;Qr++)Er(Hr(Qr),0,Dr(Qr));$r=hr;for(let Qr=0;Qr<Vr;Qr++)Er(Hr(Qr),wr,Dr(Qr));for(let Qr=0;Qr<Vr;Qr++){let fa=(Qr+1)%Vr;Kr(kr+Qr,kr+fa,$r+fa,$r+Qr)}}if(!ca||!sa)for(let kr=1;kr<Vr-1;kr++)zr<0?Tr($r,$r+kr,$r+kr+1):Tr($r,$r+kr+1,$r+kr);else{let kr=[];for(let Qr=0;Qr<Vr;Qr++)kr.push(new n(Hr(Qr),Dr(Qr)));for(let[Qr,fa,La]of he.triangulateShape(kr,[])){let Ta=kr[Qr],Ea=kr[fa],_a=kr[La];(Ea.y-Ta.y)*(_a.x-Ta.x)-(Ea.x-Ta.x)*(_a.y-Ta.y)>0?Tr($r+Qr,$r+fa,$r+La):Tr($r+Qr,$r+La,$r+fa)}}}let Rr=new T;if(Rr.setAttribute("position",new F(mr,3)),Rr.setAttribute("color",new F(Sr,4,!0)),pr)Rr.setAttribute("normal",new F(pr,4,!0));Rr.setIndex(new F(gr.subarray(0,Jt),1)),be.add(new d(Rr,fr))}return{squares:rr.length,n:He,more(xr){let Vn=performance.now();while(rr.length&&performance.now()-Vn<xr)or(rr.pop().list);return rr.length}}}var _o=[1,1,1],vo=[0.1,0.14,0.13],ox=[0.07,0.07,0.07],Jf=[0.8,0.82,0.8],zi=[1,1,0.8],Wi=[0.9,0.1,0.1],ix=[0.85,0.8,0.7],ci=(O,[be,ne,Ue])=>{O=O.index?O.toNonIndexed():O,O.deleteAttribute("uv");let ze=O.attributes.position.count,He=new Float32Array(ze*3);for(let Rt=0;Rt<ze;Rt++)He[Rt*3]=be,He[Rt*3+1]=ne,He[Rt*3+2]=Ue;return O.setAttribute("color",new F(He,3)),O},Ua=(O,be,ne,Ue,ze,He,Rt)=>ci(new y(O,be,ne).translate(Ue,ze,He),Rt),Xi=(O,be,ne)=>O.flatMap((Ue)=>[ne,-ne].map((ze)=>ci(new te(be,be,0.35,12).rotateX(Math.PI/2).translate(Ue,be,ze),ox))),No=(O,be)=>Fi(O).rotateY(-Math.PI/2).scale(be,be,be),sx=()=>{let O=new de;return[[-2.25,0.3],[2.25,0.3],[2.3,0.8],[1.45,0.98],[0.65,1.5],[-1.15,1.5],[-1.95,1.02],[-2.3,0.92]].forEach((be,ne)=>ne?O.lineTo(be[0],be[1]):O.moveTo(be[0],be[1])),No([ci(new qe(O,{depth:1.8,bevelEnabled:!1}).translate(0,0,-0.9),_o),Ua(1.7,0.4,1.86,-0.25,1.2,0,vo),ci(new y(0.75,0.05,1.6).rotateZ(-0.58).translate(1.06,1.25,0),vo),ci(new y(0.85,0.05,1.6).rotateZ(0.54).translate(-1.56,1.27,0),vo),Ua(0.08,0.2,1.5,2.29,0.66,0,zi),Ua(0.08,0.18,1.5,-2.29,0.8,0,Wi),...Xi([1.4,-1.4],0.37,0.9)],1.9)},lx=()=>No([Ua(1.7,2,2.2,2.7,1.6,0,_o),Ua(0.1,0.8,1.9,3.56,2.1,0,vo),Ua(1,0.7,2.24,2.9,2.1,0,vo),Ua(5,2.3,2.3,-0.8,2.15,0,Jf),Ua(6.8,0.3,1.8,0,0.75,0,vo),Ua(0.08,0.25,1.9,3.57,0.95,0,zi),Ua(0.08,0.25,1.9,-3.32,0.95,0,Wi),...Xi([2.5,-1.4,-2.4],0.5,1)],1.7),fx=()=>No([Ua(9,2.5,2.4,0,1.75,0,_o),Ua(8.3,0.85,2.44,-0.1,2.25,0,vo),Ua(0.1,1.3,2.1,4.48,2.05,0,vo),Ua(0.08,0.25,2,4.52,0.85,0,zi),Ua(0.08,0.3,2,-4.52,0.95,0,Wi),...Xi([3,-2.8],0.5,1.05)],1.6),ux=()=>No([Ua(4.8,0.65,1.8,0,0.75,0,_o),Ua(1.3,0.75,1.65,0.85,1.4,0,_o),Ua(0.08,0.55,1.5,1.5,1.45,0,vo),Ua(1,0.45,1.68,0.85,1.5,0,vo),Ua(2.7,0.14,1.85,-1.1,2.2,0,_o),Ua(2.5,0.5,1.7,-1.1,1.35,0,ix),...[[0.15,0.85],[0.15,-0.85],[-2.35,0.85],[-2.35,-0.85]].map(([O,be])=>Ua(0.09,1.1,0.09,O,1.65,be,_o)),Ua(0.08,0.2,1.5,2.42,0.8,0,zi),Ua(0.08,0.2,1.5,-2.42,0.8,0,Wi),...Xi([1.5,-1.5],0.4,0.85)],1.9),pi={car:{n:"รถเก๋ง",full:sx,simple:()=>No([Ua(4.6,0.75,1.8,0,0.62,0,_o),Ua(2.2,0.5,1.7,-0.25,1.22,0,vo),Ua(1.7,0.1,1.6,-0.25,1.5,0,_o)],1.9),paint:[16777215,14673121,4872786,13191754,4161464,15722450,10725798,14725692]},truck:{n:"รถบรรทุก",full:lx,simple:()=>No([Ua(1.7,2,2.2,2.7,1.5,0,_o),Ua(5,2.9,2.3,-0.8,1.85,0,Jf)],1.7),paint:[16777215,4161464,14725692,5934938]},bus:{n:"รถบัส",full:fx,simple:()=>No([Ua(9,2.6,2.4,0,1.6,0,_o),Ua(8.3,0.85,2.44,-0.1,2.25,0,vo)],1.6),paint:[15722450,8369109,16777215]},songthaew:{n:"รถแดง",full:ux,simple:()=>No([Ua(4.8,1,1.8,0,0.7,0,_o),Ua(1.3,0.75,1.65,0.85,1.5,0,_o),Ua(2.7,1,1.85,-1.1,1.75,0,_o)],1.9),paint:[13120043]}};Js({icons:{Map:Zs,Castle:qs,Car:Xs,Shuffle:Qs,Gauge:Ys,Satellite:js,Plane:$s,Drone:Ks,CodeXml:Bi,ArrowUpRight:Ws}});var eo=(O)=>document.querySelector(O),Lo=Hn.clamp,Bo=(O)=>O.toLocaleString("en-US"),Oo=(O,be)=>{O.classList.toggle("on",be),O.setAttribute("aria-pressed",String(be))},xs=[];addEventListener("error",(O)=>xs.push(O.message));addEventListener("unhandledrejection",(O)=>xs.push(String(O.reason)));var Ho=new URLSearchParams(location.search),sl=async(O,be)=>{let ne=await fetch(O);if(!ne.ok)throw Error(O+" "+ne.status);return ne[be]()},ml=Ho.get("engine")!=="js",dx=ml&&typeof WebAssembly==="object"?sl("engine.wasm","arrayBuffer").catch(()=>null):null,Co,_s;try{[Co,_s]=await Promise.all([sl("city.json","json"),sl("buildings.bin","arrayBuffer").then(jf)])}catch(O){throw eo("#loading").classList.add("err"),eo("#loading").textContent="โหลดแผนที่ไม่ได้: "+O.message,O}var mi=373,hl=()=>{mi=mi+1831565813|0;let O=Math.imul(mi^mi>>>15,1|mi);return O=O+Math.imul(O^O>>>7,61|O)^O,((O^O>>>14)>>>0)/4294967296},Ei=Hf(Co,hl),[$i,ji,Qi,Ji]=Co.box,ll=($i+Qi)/2,fl=(ji+Ji)/2,Eo=Math.max(Qi-$i,Ji-ji)/1650,ni=eo("#stage"),ru=14478322,{renderer:Mi,draw:cx,gpu:gi,gpuWhy:au}=await Yf(eo("#c"),Ho.get("gpu"),(O)=>xs.push(O)),yo=Mi.domElement;Mi.setPixelRatio(Math.min(devicePixelRatio,2));var ri=new ks;ri.domElement.className="labels";ni.appendChild(ri.domElement);var mo=new Dt;mo.background=new i(ru);mo.fog=new is(ru,3200*Eo,9000*Eo);var Ka=new D(40,1,10,14000*Eo),to=new Hs(Ka,yo);to.enableDamping=!0;to.maxPolarAngle=Math.PI*0.47;to.minDistance=40;to.maxDistance=4000*Eo;mo.add(new It(16777215,12175034,1.25));var ou=new Bt(16774108,1.7);ou.position.set(-900,1500,800);mo.add(ou);var Ss=(O,be,ne)=>{let Ue=new d(O,new k({color:be,side:_,depthWrite:!1,depthTest:!1}));return Ue.renderOrder=ne-10,mo.add(Ue),Ue},px=(O)=>{let be=new de;return O.forEach((ne,Ue)=>Ue?be.lineTo(ne[0],-ne[1]):be.moveTo(ne[0],-ne[1])),be};function xl(O,be,ne){let Ue=[];for(let ze of O)if(ze.length>2)try{Ue.push(new us(px(ze)))}catch{}if(Ue.length)Ss(Fi(Ue).rotateX(-Math.PI/2),be,ne)}function iu(O,be,ne,Ue,ze,He,Rt){let tr=Math.hypot(Ue-be,ze-ne);if(!tr)return;let cr=(Ue-be)/tr,dr=(ze-ne)/tr,lr=-dr*He,sr=cr*He;be-=cr*Rt,ne-=dr*Rt,Ue+=cr*Rt,ze+=dr*Rt,O.push(be+lr,0,ne+sr,Ue+lr,0,ze+sr,Ue-lr,0,ze-sr,be+lr,0,ne+sr,Ue-lr,0,ze-sr,be-lr,0,ne-sr)}var su=(O)=>{let be=new T;return be.setAttribute("position",new f(O,3)),be},lu=/^(motorway|trunk|primary|secondary|tertiary)/,mx=(O)=>/^(motorway|trunk|primary|secondary)/.test(O)?12:/^tertiary/.test(O)?10:6.5;function fu(O,be,ne){let Ue=[];for(let ze of O){let He=mx(ze.k)/2;for(let Rt=0;Rt<ze.p.length-1;Rt++)iu(Ue,...ze.p[Rt],...ze.p[Rt+1],He,He*0.45)}Ss(su(Ue),be,ne)}Ss(new ke(16000*Eo,16000*Eo).rotateX(-Math.PI/2),13886182,0);xl([[[$i,ji],[Qi,ji],[Qi,Ji],[$i,Ji]]],15659498,1);xl(Co.parks,12377262,2);xl(Co.water,8238792,3);fu(Co.roads.filter((O)=>!lu.test(O.k)),11845303,4);fu(Co.roads.filter((O)=>lu.test(O.k)),7306356,5);if(Co.trees.length){let O=new as(new ls(5,0),new b({color:7644780}),Co.trees.length),be=new l;Co.trees.forEach((ne,Ue)=>O.setMatrixAt(Ue,be.makeTranslation(ne[0],6,ne[1]))),mo.add(O)}var uu=Qf(_s,mo,{split:gi==="webgpu"});function du(O,be,ne,Ue){let ze=document.createElement("div");ze.className=O;let He=new Gs(ze);return He.position.set(be,ne,Ue),He}var cu=(O,be,ne,Ue,ze)=>{let He=du(O,ne,Ue,ze);return He.element.textContent=be,mo.add(He),He},hx=cu("l-old","เมืองเก่า",0,60,0),xx=Co.gates.map((O)=>cu("l-gate",O.n,O.at[0]*0.92,20,O.at[1]*0.92)),nl=new e,rl=-1e9;function gx(O,be){if(O-rl<200&&O>=rl)return;rl=O,hx.visible=be>7000;let ne=[],Ue=[ri.domElement.clientWidth/2,ri.domElement.clientHeight/2];for(let ze of[Ao,...xx]){if(ze!==Ao)ze.visible=be<=7000;if(!ze.visible)continue;nl.copy(ze.position).project(Ka);let He=ze.element.offsetWidth||90,Rt=ze.element.offsetHeight||24,tr=nl.x*Ue[0],cr=-nl.y*Ue[1]+(ze===Ao?Rt/2+18:0),dr=ne.some((lr)=>Math.abs(lr.x-tr)<(lr.w+He)/2+4&&Math.abs(lr.y-cr)<(lr.h+Rt)/2+4);if(ze!==Ao)ze.element.classList.toggle("hid",dr);if(!dr)ne.push({x:tr,y:cr,w:He,h:Rt})}}var gl=Math.min(innerWidth,innerHeight)<700,zo=30000,_i=[2000,1e4,zo],fo=Lo(Math.round(+Ho.get("cars"))||_i[gl?0:1],1,zo),{fleet:Es,used:al,names:pu}=Gf(Ei,zo,hl),ts=Es.map((O)=>pi[O.kind]),_l=new Uint32Array(zo),ul=new Float32Array(zo*3),mu=new Float32Array(zo*3);{let O=0,be=new b({vertexColors:!0}),ne=new i,Ue=new i(15133415),ze=(He,Rt)=>{let tr=new as(He,be,Rt);tr.frustumCulled=!1,tr.setColorAt(0,Ue),tr.instanceMatrix.array.fill(0);for(let cr=0;cr<Rt;cr++)tr.instanceMatrix.array[cr*16+15]=1;return mo.add(tr),{mesh:tr,mat:tr.instanceMatrix,col:tr.instanceColor,n:0}};for(let He of pu){let Rt=pi[He];Rt.base=O,O+=al[He],Rt.near=ze(Rt.full(),al[He]),Rt.far=ze(Rt.simple(),al[He])}for(let He of Es){let Rt=ts[He.id];_l[He.id]=Rt.base+He.slot,ne.set(Rt.paint[Math.floor(hl()*Rt.paint.length)]).toArray(ul,He.id*3),ne.lerp(Ue,0.74).toArray(mu,He.id*3)}}var dl=pu.flatMap((O)=>[pi[O].near,pi[O].far]),cl=new l,_x=gl?600:1200;function Sx(){Ka.updateMatrixWorld(),cl.multiplyMatrices(Ka.projectionMatrix,Ka.matrixWorldInverse);let O=cl.elements,{X:be,Z:ne,ON:Ue,MAT:ze}=Ya,He=Pa?mu:ul,Rt=Pa?Pa.id:-1;for(let tr of dl)tr.n=0;for(let tr=0;tr<fo;tr++){if(!Ue[tr])continue;let cr=be[tr],dr=ne[tr],lr=O[3]*cr+O[11]*dr+O[15];if(lr<1||Math.abs(O[0]*cr+O[8]*dr+O[12])>lr*1.12||Math.abs(O[1]*cr+O[9]*dr+O[13])>lr*1.2)continue;let sr=lr<_x?ts[tr].near:ts[tr].far,rr=sr.mat.array,fr=sr.col.array,or=_l[tr]*16,xr=sr.n*16,Vn=sr.n++*3,qn=tr===Rt?ul:He;rr[xr]=ze[or],rr[xr+2]=ze[or+2],rr[xr+5]=ze[or+5],rr[xr+8]=ze[or+8],rr[xr+10]=ze[or+10],rr[xr+12]=ze[or+12],rr[xr+14]=ze[or+14],fr[Vn]=qn[tr*3],fr[Vn+1]=qn[tr*3+1],fr[Vn+2]=qn[tr*3+2]}for(let tr of dl)if(tr.mesh.count=tr.n,tr.mesh.visible=tr.n>0,tr.n)for(let[cr,dr]of[[tr.mat,16],[tr.col,3]])cr.clearUpdateRanges(),cr.addUpdateRange(0,tr.n*dr),cr.needsUpdate=!0}var eu=kf(Ei,Es,(O)=>_l[O.id]),Ya=null,Sl="";{let O=await dx;if(O)try{Ya=await qf(O,eu,20261224)}catch(be){Sl=String(be.message||be)}if(!Ya)Ya=Wf(eu,20261224)}var To=0;for(let O=performance.now();performance.now()-O<200&&To<fo;)To=Ya.step(fo,0,0,1,32);Ya.sync();var Pa=null,Ja={view:"city",speed:3,eye:Zf.includes(Ho.get("eye"))?Ho.get("eye"):"sat",fly:null},hu=$f(mo,{CX:ll,CZ:fl,K:Eo}),$o=new d(new nn(6.2,8.6,44).rotateX(-Math.PI/2),new k({color:2850281,transparent:!0,depthWrite:!1,side:_}));$o.visible=!1;mo.add($o);var Ao=du("l-me",0,0,0);Ao.center.set(0.5,0);Ao.element.innerHTML="<b></b><span></span>";Ao.visible=!1;mo.add(Ao);var[vx,Ex]=Ao.element.children,Fo=null,pl=-1,Ki=-1e9;function vl(){if(Fo)mo.remove(Fo),Fo.geometry.dispose(),Fo=null;if(pl=Pa&&Pa.on?Ya.TRIP[Pa.id]:-1,pl<0)return;let O=[],be=Ya.path(Pa.id);for(let ne=Ya.PI[Pa.id];ne<be.length;ne++){let Ue=Ei.edges[be[ne]],ze=Ue.road.one?0:2.4,He=(Ue.b.z-Ue.a.z)/Ue.len*ze,Rt=-(Ue.b.x-Ue.a.x)/Ue.len*ze;iu(O,Ue.a.x+He,Ue.a.z+Rt,Ue.b.x+He,Ue.b.z+Rt,2.1,1.2)}Fo=Ss(su(O),2850281,7),Fo.frustumCulled=!1}function Mx(O){if(O-Ki<250&&O>=Ki)return;Ki=O;let be=Ei.edges[Ya.path(Pa.id)[Ya.PI[Pa.id]]];if(!be)return;Ex.textContent=`${be.road.n||(be.road.k==="residential"?"ซอยไม่มีชื่อในแผนที่":"ถนนไม่มีชื่อในแผนที่")} · ${Math.round(be.v*Es[Pa.id].k*3.6)} กม./ชม.`}var xu=()=>{let O=Pa.id;Pa.x=Ya.X[O],Pa.z=Ya.Z[O],Pa.ang=Math.atan2(Ya.HX[O],Ya.HZ[O]),Pa.on=Ya.ON[O]===1},Zo=()=>Math.max(1,1.3/Ka.aspect),gu={city:()=>({pos:new e(ll+420*Zo()*Eo,1450*Zo()*Eo,fl+1550*Zo()*Eo),target:new e(ll,0,fl+40*Eo)}),old:()=>({pos:new e(620*Zo(),1350*Zo(),2050*Zo()),target:new e(0,0,60)})},Do={lead:null,settle:0,off:new e},jo=1,Qo=null,Ti=!1;function El(O){Ja.view=O,Ja.fly=gu[O](),Pa=null,vl(),ai()}function As(O){Pa={id:O,x:0,z:0,ang:0,on:!1},xu(),Ja.view="car",Ja.fly=null,Ki=-1e9,vx.textContent=`${ts[O].n} คันที่ ${Bo(O+1)}`,vl(),ai()}function _u(){let O=yo.getBoundingClientRect(),be=Cs(O.left+O.width/2,O.top+O.height/2,Math.min(O.width,O.height)/3);if(be>=0&&!Pa)return be;for(let ne=0;ne<200;ne++){let Ue=Math.floor(Math.random()*fo);if(Ya.ON[Ue]&&Ue!==Pa?.id)return Ue}return 0}function Cs(O,be,ne=Lo(0.3*Math.sqrt(ni.clientWidth*ni.clientHeight/fo),gl?18:10,26)){let Ue=yo.getBoundingClientRect(),ze=cl.elements,{X:He,Z:Rt,ON:tr}=Ya,cr=1.6*jo,dr=(O-Ue.left)/Ue.width*2-1,lr=1-(be-Ue.top)/Ue.height*2,sr=-1,rr=ne*ne;for(let fr=0;fr<fo;fr++){if(!tr[fr])continue;let or=He[fr],xr=Rt[fr],Vn=ze[3]*or+ze[7]*cr+ze[11]*xr+ze[15];if(Vn<1)continue;let qn=((ze[0]*or+ze[4]*cr+ze[8]*xr+ze[12])/Vn-dr)*Ue.width*0.5,mr=((ze[1]*or+ze[5]*cr+ze[9]*xr+ze[13])/Vn-lr)*Ue.height*0.5,Sr=qn*qn+mr*mr;if(Sr<rr)rr=Sr,sr=fr}return sr}for(let O of document.querySelectorAll("#views button"))O.onclick=()=>O.dataset.view==="car"?Pa||As(_u()):El(O.dataset.view);eo("#other").onclick=()=>As(_u());var qi=null,Su=(O)=>{if(O.pointerType==="touch")return;if(!qi)requestAnimationFrame(()=>{let[be,ne]=qi;if(qi=null,!Ti)yo.style.cursor=Cs(be,ne)>=0?"pointer":"grab"});qi=[O.clientX,O.clientY]};yo.addEventListener("pointerdown",(O)=>{Ja.fly=null,Do.settle=0,Qo=[O.clientX,O.clientY],Ti=!0});yo.addEventListener("pointerup",(O)=>{if(Ti=!1,!Qo)return;let be=Math.hypot(O.clientX-Qo[0],O.clientY-Qo[1])<7;Qo=null;let ne=be?Cs(O.clientX,O.clientY):-1;if(ne>=0)As(ne);Su(O)});yo.addEventListener("pointercancel",()=>{Ti=!1,Qo=null});yo.addEventListener("pointermove",(O)=>{if(Ti)yo.style.cursor="grabbing";else Su(O)});yo.addEventListener("wheel",()=>{Ja.fly=null,Do.settle=0},{passive:!0});var Ml=(O,be)=>{let ne=new URLSearchParams(location.search);if(be!=="")ne.set(O,be);else ne.delete(O);let Ue=ne.toString();history.replaceState(null,"",location.pathname+(Ue?"?"+Ue:"")+location.hash)},vu=(O,be)=>{let ne=new URLSearchParams(location.search);if(be)ne.set(O,be);else ne.delete(O);location.search=ne.toString()},os=-1,Eu=()=>{os=To,eo("#fleet-note").textContent=To<fo?`กำลังปล่อยรถ ${Bo(To)} จาก ${Bo(fo)} คัน`:`อยู่บนถนน ${Bo(fo)} คัน`};function Mu(O){if(fo=Lo(Math.round(O),1,zo),Pa&&Pa.id>=fo)El("city");os=-1,Ml("cars",fo),ai()}function ai(){for(let O of document.querySelectorAll("#speed button"))Oo(O,+O.dataset.speed===Ja.speed);for(let O of document.querySelectorAll("#fleet button"))Oo(O,_i[+O.dataset.level]===fo);for(let O of document.querySelectorAll("#views button"))Oo(O,O.dataset.view===Ja.view);for(let O of document.querySelectorAll("#eyes [data-eye]"))Oo(O,O.dataset.eye===Ja.eye);eo("#eyes").hidden=!Pa,eo("#hint").hidden=Boolean(Pa),Eu()}for(let O of document.querySelectorAll("#speed button"))O.onclick=()=>{Ja.speed=+O.dataset.speed,ai()};for(let O of document.querySelectorAll("#fleet button"))O.querySelector("b").textContent=Bo(_i[+O.dataset.level]),O.onclick=()=>Mu(_i[+O.dataset.level]);for(let O of document.querySelectorAll("#eyes [data-eye]"))O.onclick=()=>{Ja.eye=O.dataset.eye,Ml("eye",Ja.eye),ai()};eo("#n-houses").textContent=Bo(_s.n);var tu=eo("#fps"),Yi=eo("#perf"),hi=0,ol=0,fs=0,nu=performance.now(),ds=0,Si=0,xi=16,il=0,Zi=-1e9,vi=16.666666666666668,ei=Lo(Math.round(+Ho.get("fps"))||60,10,240),ti=Ho.has("fps"),Tu=()=>{let O=1000/vi;return[30,48,50,60,72,75,90,100,120,144,165,240].find((ne)=>Math.abs(O/ne-1)<0.04)||Math.round(O)},Jo=[...document.querySelectorAll("#p-cap button")],Au=()=>{let O=Tu();eo("#p-cap-row").hidden=!(ti||O>ei*1.1),Jo[0].textContent=ei,Jo[1].textContent=O>ei*1.1?O:"ตามจอ",Oo(Jo[0],ti),Oo(Jo[1],!ti)},Tl=(O)=>{ti=O,Zi=-1e9,Ml("fps",O?ei:""),Au()};Jo[0].onclick=()=>Tl(!0);Jo[1].onclick=()=>Tl(!1);var Cu=()=>{eo("#p-fps").textContent=Math.round(fs),eo("#p-ms").textContent=ds.toFixed(1),eo("#p-eng").textContent=Si<0.005?"< 0.01":Si.toFixed(2),eo("#p-cars").textContent=Bo(To),eo("#p-tri").textContent=Bo(Mi.info.render.triangles),Au()};tu.onclick=()=>{Yi.hidden=!Yi.hidden,tu.setAttribute("aria-expanded",String(!Yi.hidden)),Cu()};for(let O of document.querySelectorAll("#p-engine button")){if(Oo(O,O.dataset.v===Ya.kind),O.disabled=O.dataset.v==="wasm"&&ml&&Ya.kind!=="wasm",O.disabled)O.title=Sl;O.onclick=()=>vu("engine",O.dataset.v==="js"?"js":"")}var Al=Ho.get("gpu")==="webgpu";eo("#p-gpu-row").hidden=!(navigator.gpu||Al);for(let O of document.querySelectorAll("#p-gpu button")){if(Oo(O,O.dataset.v===gi),O.disabled=O.dataset.v==="webgpu"&&Al&&gi!=="webgpu",O.disabled)O.title=au;O.onclick=()=>vu("gpu",O.dataset.v==="webgpu"?"webgpu":"")}eo("#p-note").textContent=(ml&&Ya.kind!=="wasm"?"เบราว์เซอร์นี้โหลด engine.wasm ไม่ได้ จึงใช้ JS · ":"")+(Al&&gi!=="webgpu"?"WebGPU เปิดไม่ได้ในเบราว์เซอร์นี้ จึงวาดด้วย WebGL · ":"")+"WASM กับ JS ให้รถวิ่งเหมือนกันทุกบิต ต่างกันแค่เวลา · ตัวเลข ms คือเวลาของสคริปต์ในหนึ่งเฟรม ไม่รวมการ์ดจอ";function Ru(){let{clientWidth:O,clientHeight:be}=ni;if(!O||!be)return;Mi.setSize(O,be,!1),ri.setSize(O,be),Ka.aspect=O/be,Ka.updateProjectionMatrix()}new ResizeObserver(Ru).observe(ni);Ru();{let O=gu.city();Ka.position.copy(O.pos),to.target.copy(O.target)}var Tx=new e;function hs(O){let be=performance.now(),ne=Math.min((O-nu)/1000,0.05),Ue=O/1000;nu=O;let ze=Ka.position.distanceTo(to.target),He=Lo(Math.sqrt(fo/2000),1,2.4);jo=Lo(ze/(650*He),1,9/He);let Rt=performance.now();To=Ya.step(fo,ne*Ja.speed,ne,jo,xi);let tr=performance.now()-Rt;Si+=(tr-Si)*0.05,Ya.sync();let cr=Lo((ti?Math.max(vi,1000/ei):vi)/2,3,8);if(xi=To<fo?Lo(Math.round(Lo(xi*cr/Math.max(tr,0.25),xi/2,xi*2)),8,4096):16,To!==os&&(To===fo||os<0||Math.floor(O/100)!==Math.floor((O-ne*1000)/100)))Eu();if(Pa){if(xu(),Ya.TRIP[Pa.id]!==pl||!Pa.on)vl()}let dr=Boolean(Pa&&Pa.on);if(Ja.view==="car"&&dr){if(Do.lead!==Pa){Do.lead=Pa,Do.settle=2.2;let fr=Ka.position.x-to.target.x,or=Ka.position.z-to.target.z,xr=Math.hypot(fr,or)||1;Do.off.set(fr/xr*190,150,or/xr*190)}let lr=1-Math.exp(-ne/0.4),sr=(Pa.x-to.target.x)*lr,rr=(Pa.z-to.target.z)*lr;if(to.target.x+=sr,to.target.z+=rr,Ka.position.x+=sr,Ka.position.z+=rr,Do.settle>0)Do.settle-=ne,to.target.y+=(4-to.target.y)*(1-Math.exp(-ne/0.16)),Ka.position.lerp(Tx.copy(to.target).add(Do.off),1-Math.exp(-ne/0.5))}else if(Ja.fly){let lr=1-Math.exp(-ne/0.23);if(Ka.position.lerp(Ja.fly.pos,lr),to.target.lerp(Ja.fly.target,lr),Ka.position.distanceTo(Ja.fly.pos)<2)Ja.fly=null}to.dampingFactor=1-Math.pow(0.95,ne*60),to.update(),ze=Ka.position.distanceTo(to.target);{let lr=Lo(ze/60,5,150);if(Math.abs(lr/Ka.near-1)>0.1)Ka.near=lr,Ka.updateProjectionMatrix()}if($o.visible=Ao.visible=dr,Fo)Fo.visible=dr;if(dr)$o.position.set(Pa.x,1.3,Pa.z),$o.scale.setScalar(jo*(1+0.12*Math.sin(Ue*4))),$o.material.opacity=0.75+0.2*Math.sin(Ue*4),Ao.position.set(Pa.x,0,Pa.z),Mx(O);if(hu.update(dr?Ja.eye:null,Pa,ne,Ue,jo,Ka,ze),Sx(),uu.more(O<1?0:5)===0&&!hs.done)hs.done=O;if(cx(mo,Ka),ri.render(mo,Ka),gx(O,ze),ds+=(performance.now()-be-ds)*0.05,!hi)hi=O;else if(++ol&&O-hi>=500){if(fs=ol*1000/(O-hi),ol=0,hi=O,eo("#fps-n").textContent=Math.round(fs),!Yi.hidden)Cu()}}function bu(O){if(il)vi=Math.min(vi*1.002,Math.max(O-il,4));if(il=O,!ti||O-Zi>=750/ei||O<Zi)Zi=O,hs(O);requestAnimationFrame(bu)}ai();eo("#loading").remove();requestAnimationFrame(bu);window.demo={W:Ei,engine:Ya,engineWhy:Sl,gpu:gi,gpuWhy:au,renderer:Mi,scene:mo,camera:Ka,controls:to,state:Ja,eyes:hu,houses:_s,town:uu,errors:xs,lists:dl,K:Eo,LEVELS:_i,rideWith:As,look:El,setCars:Mu,pickAt:Cs,setCap:Tl,frame:hs,get lead(){return Pa},get count(){return fo},get onRoad(){return To},get fps(){return fs},get cost(){return ds},get engineMs(){return Si},get hz(){return Tu()},get carScale(){return jo}};
