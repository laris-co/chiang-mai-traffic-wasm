import{Vt,Je,Qe,jn,un,Jn,ie,cn,Q,j,g,v,U,z,ge,xe,_e,ye,O,dn,hn,fn,pn,ae,mn,gn,xn,et,tt,_n,yn,Sn,vn,Tn,bn,Mn,An,wn,En,Cn,Rn,zt,Nn,Pn,Dn,Ln,es,ts,ns,P,Fn,In,Bn,Un,ws,On,kn,J,X,Ee,Ce,nt,oe,st,p,Re,Se,x,Ht,H,b,Ne,le,Y,R,m,f,T,Wt,qt,I,$t,Xt,rt,Pe,w,N,M,De,ve,D,Te,it,Le,Fe,Ie,Be,Yt,Kt,Zt,jt,at,ot,lt,ut,ct,be,dt,ht,ft,pt,mt,gt,xt,_t,yt,St,vt,Tt,bt,Mt,At,wt,Et,Ct,Rt,Nt,Me,Pt,Dt,rs,K,Lt,Jt,Qt,r,Gn,Ft,Vn,Ae,$e,zn,ue,en,Cs,Ue,is,as,Bt,s,t,c,ur,Wn,W,Oe,ke,qn,n,k,e,o,a,A,u,ce,nn,$n,l,se,_s,G,B,Ut,i,os,Ve,E,Ot,kt,h,_,q,Yn,L,d,de,sn,ze,rn,he,ls,us,ee,ys,F,an,Ss,y,ds,te,fe,pe,Ke,hs,me,Ze,fs,re,on,Z,Ls,cr,je,Fs,S,ks,Gs,He,C,ln,We,qe,Zn,ps,As,Gt}from"./chunk-main.js";var pf,Js,Hi,mf=(V,we)=>{for(var[ne,Ge,Ye]of pf||[])for(var Xe=[V],It=globalThis,er=It.document,pr,dr,ar,nr,rr;dr=Xe.pop();)if(!Js[dr]&&(ar=Ge[dr])){Js[dr]=1;for(nr=1;nr<ar.length;nr++)Xe.push(Ye[ar[nr]]);if(!we&&dr!==V&&(pr=er&&er.head)){if(Hi===void 0)Hi=(nr=er.querySelector("meta[property=csp-nonce]"))&&(nr.nonce||nr.getAttribute("nonce"))||"";if(rr=er.createElement("link"),rr.rel="modulepreload",rr.crossOrigin="",Hi)rr.nonce=Hi;rr.href=new It.URL(ar[0],ne),pr.appendChild(rr)}}},Td=(V,we,ne,Ge)=>{for(var Ye={},Xe=0;Xe<we.length;Xe++)Ye[we[Xe]]=ne[Xe];(pf||=[]).push([V,Ye,we]),Js||={},mf(we[Ge],1)};Td(import.meta.url,["44404x6f","6be64t4y","htfm8h3m"],[["./main.js",2],["./chunk-webgpu.js",2],["./chunk-main.js"]],0);
function Of(){let V=null,we=!1,ne=null,Ge=null;function Ye(Xe,It){Ge=V.requestAnimationFrame(Ye),ne(Xe,It)}return{start:function(){if(we===!0)return;if(ne===null)return;if(V===null)return;Ge=V.requestAnimationFrame(Ye),we=!0},stop:function(){if(V!==null)V.cancelAnimationFrame(Ge);we=!1},setAnimationLoop:function(Xe){ne=Xe},setContext:function(Xe){V=Xe}}}function Ld(V){let we=new WeakMap;function ne(pr,dr){let{array:ar,usage:nr}=pr,rr=ar.byteLength,sr=V.createBuffer();V.bindBuffer(dr,sr),V.bufferData(dr,ar,nr),pr.onUploadCallback();let ir;if(ar instanceof Float32Array)ir=V.FLOAT;else if(typeof Float16Array<"u"&&ar instanceof Float16Array)ir=V.HALF_FLOAT;else if(ar instanceof Uint16Array)ir=V.UNSIGNED_SHORT;else if(ar instanceof Int16Array)ir=V.SHORT;else if(ar instanceof Uint32Array)ir=V.UNSIGNED_INT;else if(ar instanceof Int32Array)ir=V.INT;else if(ar instanceof Int8Array)ir=V.BYTE;else if(ar instanceof Uint8Array)ir=V.UNSIGNED_BYTE;else if(ar instanceof Uint8ClampedArray)ir=V.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+ar);return{buffer:sr,type:ir,bytesPerElement:ar.BYTES_PER_ELEMENT,version:pr.version,size:rr}}function Ge(pr,dr,ar){let{array:nr,updateRanges:rr}=dr;if(V.bindBuffer(ar,pr),rr.length===0)V.bufferSubData(ar,0,nr);else{rr.sort(Ye);let sr=0;for(let ir=1;ir<rr.length;ir++){let gr=rr[sr],Hn=rr[ir];if(Hn.start<=gr.start+gr.count+1)gr.count=Math.max(gr.count,Hn.start+Hn.count-gr.start);else++sr,rr[sr]=Hn}rr.length=sr+1;for(let ir=0,gr=rr.length;ir<gr;ir++){let Hn=rr[ir];V.bufferSubData(ar,Hn.start*nr.BYTES_PER_ELEMENT,nr,Hn.start,Hn.count)}dr.clearUpdateRanges()}dr.onUploadCallback()}function Ye(pr,dr){return pr.start-dr.start}function Xe(pr){if(pr.isInterleavedBufferAttribute)pr=pr.data;return we.get(pr)}function It(pr){if(pr.isInterleavedBufferAttribute)pr=pr.data;let dr=we.get(pr);if(dr)V.deleteBuffer(dr.buffer),we.delete(pr)}function er(pr,dr){if(pr.isInterleavedBufferAttribute)pr=pr.data;if(pr.isGLBufferAttribute){let nr=we.get(pr);if(!nr||nr.version<pr.version)we.set(pr,{buffer:pr.buffer,type:pr.type,bytesPerElement:pr.elementSize,version:pr.version});return}let ar=we.get(pr);if(ar===void 0)we.set(pr,ne(pr,dr));else if(ar.version<pr.version){if(ar.size!==pr.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Ge(ar.buffer,pr,dr),ar.version=pr.version}}return{get:Xe,remove:It,update:er}}var yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dd=`#ifdef USE_ALPHAHASH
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
#endif`,Ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Id=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Od=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fd=`#ifdef USE_AOMAP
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
#endif`,Bd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hd=`#ifdef USE_BATCHING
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
#endif`,Gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Xd=`#ifdef USE_BUMPMAP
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ec=`#define PI 3.141592653589793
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
} // validated`,tc=`vec3 transformedNormal = objectNormal;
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
#endif`,nc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ac=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ic="gl_FragColor = linearToOutputTexel( gl_FragColor );",sc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lc=`#ifdef USE_ENVMAP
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
#endif`,fc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,uc=`#ifdef USE_ENVMAP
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
#endif`,dc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cc=`#ifdef USE_ENVMAP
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
#endif`,pc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gc=`#ifdef USE_GRADIENTMAP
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
}`,_c=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ec=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mc=`#ifdef USE_ANISOTROPY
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
#endif`,Tc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ac=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bc=`PhysicalMaterial material;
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
#endif`,wc=`uniform sampler2D dfgLUT;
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
}`,Pc=`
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
#endif`,Lc=`#if defined( RE_IndirectDiffuse )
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
#endif`,yc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dc=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Uc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ic=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gc=`#if defined( USE_POINTS_UV )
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
#endif`,kc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wc=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qc=`#ifdef USE_MORPHTARGETS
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
#endif`,Yc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$c=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jc=`#ifdef USE_NORMALMAP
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
#endif`,ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,op=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hp=`float getShadowMask() {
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
}`,xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,_p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ap=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yp=`uniform sampler2D t2D;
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`uniform float backgroundBlurriness;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`#include <common>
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
}`,Fp=`#if DEPTH_PACKING == 3200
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
}`,Bp=`#define DISTANCE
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
}`,Hp=`#define DISTANCE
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`uniform float scale;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Wp=`#include <common>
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
}`,Xp=`uniform vec3 diffuse;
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
}`,qp=`#define LAMBERT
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
}`,Yp=`#define LAMBERT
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
}`,Kp=`#define MATCAP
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
}`,Zp=`#define MATCAP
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
}`,$p=`#define NORMAL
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
}`,jp=`#define NORMAL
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
}`,Qp=`#define PHONG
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
}`,Jp=`#define PHONG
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
}`,em=`#define STANDARD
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
}`,tm=`#define STANDARD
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
}`,nm=`#define TOON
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
}`,rm=`#define TOON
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
}`,am=`uniform float size;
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
}`,om=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,sm=`uniform vec3 color;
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
}`,lm=`uniform float rotation;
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
}`,fm=`uniform vec3 diffuse;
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
}`,Fa={alphahash_fragment:yd,alphahash_pars_fragment:Dd,alphamap_fragment:Ud,alphamap_pars_fragment:Id,alphatest_fragment:Nd,alphatest_pars_fragment:Od,aomap_fragment:Fd,aomap_pars_fragment:Bd,batching_pars_vertex:Hd,batching_vertex:Gd,begin_vertex:kd,beginnormal_vertex:Vd,bsdfs:zd,iridescence_fragment:Wd,bumpmap_pars_fragment:Xd,clipping_planes_fragment:qd,clipping_planes_pars_fragment:Yd,clipping_planes_pars_vertex:Kd,clipping_planes_vertex:Zd,color_fragment:$d,color_pars_fragment:jd,color_pars_vertex:Qd,color_vertex:Jd,common:ec,defaultnormal_vertex:tc,displacementmap_pars_vertex:nc,displacementmap_vertex:rc,emissivemap_fragment:ac,emissivemap_pars_fragment:oc,colorspace_fragment:ic,colorspace_pars_fragment:sc,envmap_fragment:lc,envmap_common_pars_fragment:fc,envmap_pars_fragment:uc,envmap_pars_vertex:dc,envmap_physical_pars_fragment:Mc,envmap_vertex:cc,fog_vertex:pc,fog_pars_vertex:mc,fog_fragment:hc,fog_pars_fragment:xc,gradientmap_pars_fragment:gc,lightmap_pars_fragment:_c,lights_lambert_fragment:Sc,lights_lambert_pars_fragment:vc,lights_pars_begin:Ec,lights_toon_fragment:Tc,lights_toon_pars_fragment:Ac,lights_phong_fragment:Rc,lights_phong_pars_fragment:Cc,lights_physical_fragment:bc,lights_physical_pars_fragment:wc,lights_fragment_begin:Pc,lights_fragment_maps:Lc,lights_fragment_end:yc,lightprobes_pars_fragment:Dc,logdepthbuf_fragment:Uc,logdepthbuf_pars_fragment:Ic,logdepthbuf_pars_vertex:Nc,logdepthbuf_vertex:Oc,map_fragment:Fc,map_pars_fragment:Bc,map_particle_fragment:Hc,map_particle_pars_fragment:Gc,metalnessmap_fragment:kc,metalnessmap_pars_fragment:Vc,morphinstance_vertex:zc,morphcolor_vertex:Wc,morphnormal_vertex:Xc,morphtarget_pars_vertex:qc,morphtarget_vertex:Yc,normal_fragment_begin:Kc,normal_fragment_maps:Zc,normal_pars_fragment:$c,normal_pars_vertex:jc,normal_vertex:Qc,normalmap_pars_fragment:Jc,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:tp,clearcoat_pars_fragment:np,iridescence_pars_fragment:rp,opaque_fragment:ap,packing:op,premultiplied_alpha_fragment:ip,project_vertex:sp,dithering_fragment:lp,dithering_pars_fragment:fp,roughnessmap_fragment:up,roughnessmap_pars_fragment:dp,shadowmap_pars_fragment:cp,shadowmap_pars_vertex:pp,shadowmap_vertex:mp,shadowmask_pars_fragment:hp,skinbase_vertex:xp,skinning_pars_vertex:gp,skinning_vertex:_p,skinnormal_vertex:Sp,specularmap_fragment:vp,specularmap_pars_fragment:Ep,tonemapping_fragment:Mp,tonemapping_pars_fragment:Tp,transmission_fragment:Ap,transmission_pars_fragment:Rp,uv_pars_fragment:Cp,uv_pars_vertex:bp,uv_vertex:wp,worldpos_vertex:Pp,background_vert:Lp,background_frag:yp,backgroundCube_vert:Dp,backgroundCube_frag:Up,cube_vert:Ip,cube_frag:Np,depth_vert:Op,depth_frag:Fp,distance_vert:Bp,distance_frag:Hp,equirect_vert:Gp,equirect_frag:kp,linedashed_vert:Vp,linedashed_frag:zp,meshbasic_vert:Wp,meshbasic_frag:Xp,meshlambert_vert:qp,meshlambert_frag:Yp,meshmatcap_vert:Kp,meshmatcap_frag:Zp,meshnormal_vert:$p,meshnormal_frag:jp,meshphong_vert:Qp,meshphong_frag:Jp,meshphysical_vert:em,meshphysical_frag:tm,meshtoon_vert:nm,meshtoon_frag:rm,points_vert:am,points_frag:om,shadow_vert:im,shadow_frag:sm,sprite_vert:lm,sprite_frag:fm};class Wi extends ce{constructor(V=1,we={}){super(V,V,we);this.isWebGLCubeRenderTarget=!0;let ne={width:V,height:V,depth:1},Ge=[ne,ne,ne,ne,ne,ne];this.texture=new ee(Ge),this._setTextureOptions(we),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(V,we){this.texture.type=we.type,this.texture.colorSpace=we.colorSpace,this.texture.generateMipmaps=we.generateMipmaps,this.texture.minFilter=we.minFilter,this.texture.magFilter=we.magFilter;let ne={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Ge=new y(5,5,5),Ye=new je({name:"CubemapFromEquirect",uniforms:on(ne.uniforms),vertexShader:ne.vertexShader,fragmentShader:ne.fragmentShader,side:g,blending:U});Ye.uniforms.tEquirect.value=we;let Xe=new d(Ge,Ye),It=we.minFilter;if(we.minFilter===H)we.minFilter=x;return new qe(1,10,this).update(V,Xe),we.minFilter=It,Xe.geometry.dispose(),Xe.material.dispose(),this}clear(V,we=!0,ne=!0,Ge=!0){let Ye=V.getRenderTarget();for(let Xe=0;Xe<6;Xe++)V.setRenderTarget(this,Xe),V.clear(we,ne,Ge);V.setRenderTarget(Ye)}}class rl{constructor(V,we){this._renderer=V,this._name=we,this._cubeCamera=new qe(1,10,null),this._boxMesh=new d(new y(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(V,we){let ne;if(V.mapping===J||V.mapping===X){if(this._cubemapMaterial===null)this._cubemapMaterial=xf(this._name);ne=this._cubemapMaterial,ne.uniforms.flipEnvMap.value=V.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=hf(this._name);ne=this._equirectMaterial}return ne.uniforms.envMap.value=V,this.render(we,0,ne),we}render(V,we,ne){let Ge=this._boxMesh,Ye=this._cubeCamera;Ge.material=ne,Ye.renderTarget=V,Ye.activeMipmapLevel=we;let Xe=V.width>>we;V.viewport.set(0,0,Xe,Xe),Ye.update(this._renderer,Ge),V.viewport.set(0,0,V.width,V.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=xf(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=hf(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(V){this._boxMesh.material=V,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Vi(V,we,ne){return new Wi(V,{minFilter:H,generateMipmaps:we,type:T,colorSpace:Jt,depthBuffer:ne})}function ei(V,we,ne){return new je({name:V,uniforms:we,vertexShader:Fa.cube_vert,fragmentShader:ne,side:g,blending:U,depthTest:!1,depthWrite:!1})}function hf(V){return ei(V+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xf(V){return ei(V+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var um=256,gf=256,dm=512;class Ff{constructor(V){this._cubeMapGenerator=new rl(V,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(V,we,ne=null){let Ge=we*9-1,Ye=(Ge<0?Math.max(Ge+1,0):Math.pow(2,Ge))/64,Xe=Math.min(Math.max(ke(6/Ye),16),um),It=Math.min(2*Xe,gf),er=2/It,pr=2/Xe,dr=Math.max(Math.sqrt(Math.max(Ye*Ye-pr*pr/3-er*er/6,0)),0.25*pr);if(ne!==null&&ne.width!==Xe)ne.dispose(),ne=null;if(ne===null)ne=Vi(Xe,!1,!1),ne.texture.minFilter=x;let ar=this._getSourceTarget(V);if(this._blurMaterial===null)this._blurMaterial=cm();let nr=this._blurMaterial.uniforms;return nr.envMap.value=ar.texture,nr.falloff.value=-0.5/(dr*dr),nr.level.value=Math.log2(ar.width/It),nr.sourceSize.value=It,nr.radius.value=Xe>16?Math.ceil(4*dr/er):0,this._cubeMapGenerator.render(ne,0,this._blurMaterial),ne}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(V){let we=V.image,Ge=V.mapping===J||V.mapping===X?we[0].width||we[0].image.width:we.width/8,Ye=Math.min(Math.max(ke(Ge),gf),dm);if(this._sourceTarget!==null&&this._sourceTarget.width!==Ye)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Vi(Ye,!0,!1);return this._cubeMapGenerator.fromTexture(V,this._sourceTarget),this._sourceTarget}}function cm(){return ei("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ca={common:{diffuse:{value:new i(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new o},alphaMap:{value:null},alphaMapTransform:{value:new o},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new o}},envmap:{envMap:{value:null},envMapRotation:{value:new o},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new o}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new o}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new o},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new o},normalScale:{value:new n(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new o},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new o}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new o}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new o}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new i(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new i(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new o},alphaTest:{value:0},uvTransform:{value:new o}},sprite:{diffuse:{value:new i(16777215)},opacity:{value:1},center:{value:new n(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new o},alphaMap:{value:null},alphaMapTransform:{value:new o},alphaTest:{value:0}}},Uo={basic:{uniforms:Z([ca.common,ca.specularmap,ca.envmap,ca.aomap,ca.lightmap,ca.fog]),vertexShader:Fa.meshbasic_vert,fragmentShader:Fa.meshbasic_frag},lambert:{uniforms:Z([ca.common,ca.specularmap,ca.envmap,ca.aomap,ca.lightmap,ca.emissivemap,ca.bumpmap,ca.normalmap,ca.displacementmap,ca.fog,ca.lights,{emissive:{value:new i(0)},envMapIntensity:{value:1}}]),vertexShader:Fa.meshlambert_vert,fragmentShader:Fa.meshlambert_frag},phong:{uniforms:Z([ca.common,ca.specularmap,ca.envmap,ca.aomap,ca.lightmap,ca.emissivemap,ca.bumpmap,ca.normalmap,ca.displacementmap,ca.fog,ca.lights,{emissive:{value:new i(0)},specular:{value:new i(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fa.meshphong_vert,fragmentShader:Fa.meshphong_frag},standard:{uniforms:Z([ca.common,ca.envmap,ca.aomap,ca.lightmap,ca.emissivemap,ca.bumpmap,ca.normalmap,ca.displacementmap,ca.roughnessmap,ca.metalnessmap,ca.fog,ca.lights,{emissive:{value:new i(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fa.meshphysical_vert,fragmentShader:Fa.meshphysical_frag},toon:{uniforms:Z([ca.common,ca.aomap,ca.lightmap,ca.emissivemap,ca.bumpmap,ca.normalmap,ca.displacementmap,ca.gradientmap,ca.fog,ca.lights,{emissive:{value:new i(0)}}]),vertexShader:Fa.meshtoon_vert,fragmentShader:Fa.meshtoon_frag},matcap:{uniforms:Z([ca.common,ca.bumpmap,ca.normalmap,ca.displacementmap,ca.fog,{matcap:{value:null}}]),vertexShader:Fa.meshmatcap_vert,fragmentShader:Fa.meshmatcap_frag},points:{uniforms:Z([ca.points,ca.fog]),vertexShader:Fa.points_vert,fragmentShader:Fa.points_frag},dashed:{uniforms:Z([ca.common,ca.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fa.linedashed_vert,fragmentShader:Fa.linedashed_frag},depth:{uniforms:Z([ca.common,ca.displacementmap]),vertexShader:Fa.depth_vert,fragmentShader:Fa.depth_frag},normal:{uniforms:Z([ca.common,ca.bumpmap,ca.normalmap,ca.displacementmap,{opacity:{value:1}}]),vertexShader:Fa.meshnormal_vert,fragmentShader:Fa.meshnormal_frag},sprite:{uniforms:Z([ca.sprite,ca.fog]),vertexShader:Fa.sprite_vert,fragmentShader:Fa.sprite_frag},background:{uniforms:{uvTransform:{value:new o},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fa.background_vert,fragmentShader:Fa.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new o}},vertexShader:Fa.backgroundCube_vert,fragmentShader:Fa.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fa.cube_vert,fragmentShader:Fa.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fa.equirect_vert,fragmentShader:Fa.equirect_frag},distance:{uniforms:Z([ca.common,ca.displacementmap,{referencePosition:{value:new e},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Fa.distance_vert,fragmentShader:Fa.distance_frag},shadow:{uniforms:Z([ca.lights,ca.fog,{color:{value:new i(0)},opacity:{value:1}}]),vertexShader:Fa.shadow_vert,fragmentShader:Fa.shadow_frag}};Uo.physical={uniforms:Z([Uo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new o},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new o},clearcoatNormalScale:{value:new n(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new o},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new o},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new o},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new o},sheen:{value:0},sheenColor:{value:new i(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new o},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new o},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new o},transmissionSamplerSize:{value:new n},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new o},attenuationDistance:{value:0},attenuationColor:{value:new i(0)},specularColor:{value:new i(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new o},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new o},anisotropyVector:{value:new n},anisotropyMap:{value:null},anisotropyMapTransform:{value:new o}}]),vertexShader:Fa.meshphysical_vert,fragmentShader:Fa.meshphysical_frag};var Gi={r:0,b:0,g:0},pm=new l,Bf=new o;Bf.set(-1,0,0,0,1,0,0,0,1);function mm(V,we,ne,Ge,Ye,Xe){let It=new i(0),er=Ye===!0?0:1,pr,dr,ar=null,nr=0,rr=null,sr=new WeakMap,ir=null;function gr(xr){let hr=xr.isScene===!0?xr.background:null;if(hr&&hr.isTexture){let tn=hr.mapping;if((tn===J||tn===X||tn===Ee||tn===Ce)&&xr.backgroundBlurriness>0&&hr.isPMREMTexture===!1)hr=Hn(xr);else hr=we.get(hr)}return hr}function Hn(xr){let hr=xr.background,tn=sr.get(xr);if(tn===void 0)tn={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){tn.texture.removeEventListener("dispose",tn.onTextureDispose),tn.texture=null,tn.renderTarget.dispose(),tn.renderTarget=null}},sr.set(xr,tn);let Qn=xr.backgroundBlurriness;if(tn.texture!==hr||tn.version!==hr.pmremVersion||tn.blurriness!==Qn){let Tr=hr.image;if(!(Tr&&(hr.isCubeTexture===!0?Tr.length===6&&Tr.includes(void 0)===!1:Tr.height>0)))return null;if(ir===null)ir=new Ff(V);if(tn.renderTarget=ir.fromTexture(hr,Qn,tn.renderTarget),tn.texture!==hr){if(tn.texture!==null)tn.texture.removeEventListener("dispose",tn.onTextureDispose);hr.addEventListener("dispose",tn.onTextureDispose),tn.texture=hr}tn.version=hr.pmremVersion,tn.blurriness=Qn}return tn.renderTarget.texture}function Xn(xr){let hr=!1,tn=gr(xr);if(tn===null)mr(It,er);else if(tn&&tn.isColor)mr(tn,1),hr=!0;let Qn=V.xr.getEnvironmentBlendMode();if(Qn==="additive")ne.buffers.color.setClear(0,0,0,1,Xe);else if(Qn==="alpha-blend")ne.buffers.color.setClear(0,0,0,0,Xe);if(V.autoClear||hr)ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),V.clear(V.autoClearColor,V.autoClearDepth,V.autoClearStencil)}function fr(xr,hr){let tn=gr(hr);if(tn&&tn.isCubeTexture){if(dr===void 0)dr=new d(new y(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:on(Uo.backgroundCube.uniforms),vertexShader:Uo.backgroundCube.vertexShader,fragmentShader:Uo.backgroundCube.fragmentShader,side:g,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),dr.geometry.deleteAttribute("normal"),dr.geometry.deleteAttribute("uv"),dr.onBeforeRender=function(Qn,Tr,Pr){this.matrixWorld.copyPosition(Pr.matrixWorld)},Object.defineProperty(dr.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Ge.update(dr);if(dr.material.uniforms.envMap.value=tn,dr.material.uniforms.backgroundBlurriness.value=hr.backgroundBlurriness,dr.material.uniforms.backgroundIntensity.value=hr.backgroundIntensity,dr.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(hr.backgroundRotation)).transpose(),tn.isRenderTargetTexture===!1)dr.material.uniforms.backgroundRotation.value.premultiply(Bf);if(dr.material.toneMapped=a.getTransfer(tn.colorSpace)!==r,ar!==tn||nr!==tn.version||rr!==V.toneMapping)dr.material.needsUpdate=!0,ar=tn,nr=tn.version,rr=V.toneMapping;dr.layers.enableAll(),xr.unshift(dr,dr.geometry,dr.material,0,0,null)}else if(tn&&tn.isTexture){if(pr===void 0)pr=new d(new me(2,2),new je({name:"BackgroundMaterial",uniforms:on(Uo.background.uniforms),vertexShader:Uo.background.vertexShader,fragmentShader:Uo.background.fragmentShader,side:j,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),pr.geometry.deleteAttribute("normal"),Object.defineProperty(pr.material,"map",{get:function(){return this.uniforms.t2D.value}}),Ge.update(pr);if(pr.material.uniforms.t2D.value=tn,pr.material.uniforms.backgroundIntensity.value=hr.backgroundIntensity,pr.material.toneMapped=a.getTransfer(tn.colorSpace)!==r,tn.matrixAutoUpdate===!0)tn.updateMatrix();if(pr.material.uniforms.uvTransform.value.copy(tn.matrix),ar!==tn||nr!==tn.version||rr!==V.toneMapping)pr.material.needsUpdate=!0,ar=tn,nr=tn.version,rr=V.toneMapping;pr.layers.enableAll(),xr.unshift(pr,pr.geometry,pr.material,0,0,null)}}function mr(xr,hr){xr.getRGB(Gi,Ls(V)),ne.buffers.color.setClear(Gi.r,Gi.g,Gi.b,hr,Xe)}function lr(){if(dr!==void 0)dr.geometry.dispose(),dr.material.dispose(),dr=void 0;if(pr!==void 0)pr.geometry.dispose(),pr.material.dispose(),pr=void 0;if(sr=new WeakMap,ir!==null)ir.dispose(),ir=null}return{getClearColor:function(){return It},setClearColor:function(xr,hr=1){It.set(xr),er=hr,mr(It,er)},getClearAlpha:function(){return er},setClearAlpha:function(xr){er=xr,mr(It,er)},render:Xn,addToRenderList:fr,dispose:lr}}function hm(V,we){let ne=V.getParameter(V.MAX_VERTEX_ATTRIBS),Ge={},Ye=rr(null),Xe=Ye,It=!1;function er(Er,vr,br,wr,Or){let zr=!1,Mr=nr(Er,wr,br,vr);if(Xe!==Mr)Xe=Mr,dr(Xe.object);if(zr=sr(Er,wr,br,Or),zr)ir(Er,wr,br,Or);if(Or!==null)we.update(Or,V.ELEMENT_ARRAY_BUFFER);if(zr||It){if(It=!1,lr(Er,vr,br,wr),Or!==null)V.bindBuffer(V.ELEMENT_ARRAY_BUFFER,we.get(Or).buffer)}}function pr(){return V.createVertexArray()}function dr(Er){return V.bindVertexArray(Er)}function ar(Er){return V.deleteVertexArray(Er)}function nr(Er,vr,br,wr){let Or=wr.wireframe===!0,zr=Ge[vr.id];if(zr===void 0)zr={},Ge[vr.id]=zr;let Mr=Er.isInstancedMesh===!0?Er.id:0,Ir=zr[Mr];if(Ir===void 0)Ir={},zr[Mr]=Ir;let Lr=Ir[br.id];if(Lr===void 0)Lr={},Ir[br.id]=Lr;let Wr=Lr[Or];if(Wr===void 0)Wr=rr(pr()),Lr[Or]=Wr;return Wr}function rr(Er){let vr=[],br=[],wr=[];for(let Or=0;Or<ne;Or++)vr[Or]=0,br[Or]=0,wr[Or]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:vr,enabledAttributes:br,attributeDivisors:wr,object:Er,attributes:{},index:null}}function sr(Er,vr,br,wr){let Or=Xe.attributes,zr=vr.attributes,Mr=0,Ir=br.getAttributes();for(let Lr in Ir)if(Ir[Lr].location>=0){let oa=Or[Lr],na=zr[Lr];if(na===void 0){if(Lr==="instanceMatrix"&&Er.instanceMatrix)na=Er.instanceMatrix;if(Lr==="instanceColor"&&Er.instanceColor)na=Er.instanceColor}if(oa===void 0)return!0;if(oa.attribute!==na)return!0;if(na&&oa.data!==na.data)return!0;Mr++}if(Xe.attributesNum!==Mr)return!0;if(Xe.index!==wr)return!0;return!1}function ir(Er,vr,br,wr){let Or={},zr=vr.attributes,Mr=0,Ir=br.getAttributes();for(let Lr in Ir)if(Ir[Lr].location>=0){let oa=zr[Lr];if(oa===void 0){if(Lr==="instanceMatrix"&&Er.instanceMatrix)oa=Er.instanceMatrix;if(Lr==="instanceColor"&&Er.instanceColor)oa=Er.instanceColor}let na={};if(na.attribute=oa,oa&&oa.data)na.data=oa.data;Or[Lr]=na,Mr++}Xe.attributes=Or,Xe.attributesNum=Mr,Xe.index=wr}function gr(){let Er=Xe.newAttributes;for(let vr=0,br=Er.length;vr<br;vr++)Er[vr]=0}function Hn(Er){Xn(Er,0)}function Xn(Er,vr){let br=Xe.newAttributes,wr=Xe.enabledAttributes,Or=Xe.attributeDivisors;if(br[Er]=1,wr[Er]===0)V.enableVertexAttribArray(Er),wr[Er]=1;if(Or[Er]!==vr)V.vertexAttribDivisor(Er,vr),Or[Er]=vr}function fr(){let Er=Xe.newAttributes,vr=Xe.enabledAttributes;for(let br=0,wr=vr.length;br<wr;br++)if(vr[br]!==Er[br])V.disableVertexAttribArray(br),vr[br]=0}function mr(Er,vr,br,wr,Or,zr,Mr){if(Mr===!0)V.vertexAttribIPointer(Er,vr,br,Or,zr);else V.vertexAttribPointer(Er,vr,br,wr,Or,zr)}function lr(Er,vr,br,wr){gr();let Or=wr.attributes,zr=br.getAttributes(),Mr=vr.defaultAttributeValues;for(let Ir in zr){let Lr=zr[Ir];if(Lr.location>=0){let Wr=Or[Ir];if(Wr===void 0){if(Ir==="instanceMatrix"&&Er.instanceMatrix)Wr=Er.instanceMatrix;if(Ir==="instanceColor"&&Er.instanceColor)Wr=Er.instanceColor}if(Wr!==void 0){let oa=Wr.normalized,na=Wr.itemSize,Br=we.get(Wr);if(Br===void 0)continue;let{buffer:Gr,type:Xr,bytesPerElement:Nr}=Br,qr=Xr===V.INT||Xr===V.UNSIGNED_INT||Wr.gpuType===R;if(Wr.isInterleavedBufferAttribute){let aa=Wr.data,Pa=aa.isInterleavedBuffer===!0?aa.stride:aa.itemSize,Ma=Wr.offset;if(aa.isInstancedInterleavedBuffer||aa.isInstancedBufferAttribute){for(let Ta=0;Ta<Lr.locationSize;Ta++)Xn(Lr.location+Ta,aa.meshPerAttribute);if(Er.isInstancedMesh!==!0&&wr._maxInstanceCount===void 0)wr._maxInstanceCount=aa.meshPerAttribute*aa.count}else for(let Ta=0;Ta<Lr.locationSize;Ta++)Hn(Lr.location+Ta);V.bindBuffer(V.ARRAY_BUFFER,Gr);for(let Ta=0;Ta<Lr.locationSize;Ta++)mr(Lr.location+Ta,na/Lr.locationSize,Xr,oa,Pa*Nr,(Ma+na/Lr.locationSize*Ta)*Nr,qr)}else{if(Wr.isInstancedBufferAttribute){for(let aa=0;aa<Lr.locationSize;aa++)Xn(Lr.location+aa,Wr.meshPerAttribute);if(Er.isInstancedMesh!==!0&&wr._maxInstanceCount===void 0)wr._maxInstanceCount=Wr.meshPerAttribute*Wr.count}else for(let aa=0;aa<Lr.locationSize;aa++)Hn(Lr.location+aa);V.bindBuffer(V.ARRAY_BUFFER,Gr);for(let aa=0;aa<Lr.locationSize;aa++)mr(Lr.location+aa,na/Lr.locationSize,Xr,oa,na*Nr,na/Lr.locationSize*aa*Nr,qr)}}else if(Mr!==void 0){let oa=Mr[Ir];if(oa!==void 0)switch(oa.length){case 2:V.vertexAttrib2fv(Lr.location,oa);break;case 3:V.vertexAttrib3fv(Lr.location,oa);break;case 4:V.vertexAttrib4fv(Lr.location,oa);break;default:V.vertexAttrib1fv(Lr.location,oa)}}}}fr()}function xr(){Tr();for(let Er in Ge){let vr=Ge[Er];for(let br in vr){let wr=vr[br];for(let Or in wr){let zr=wr[Or];for(let Mr in zr)ar(zr[Mr].object),delete zr[Mr];delete wr[Or]}}delete Ge[Er]}}function hr(Er){if(Ge[Er.id]===void 0)return;let vr=Ge[Er.id];for(let br in vr){let wr=vr[br];for(let Or in wr){let zr=wr[Or];for(let Mr in zr)ar(zr[Mr].object),delete zr[Mr];delete wr[Or]}}delete Ge[Er.id]}function tn(Er){for(let vr in Ge){let br=Ge[vr];for(let wr in br){let Or=br[wr];if(Or[Er.id]===void 0)continue;let zr=Or[Er.id];for(let Mr in zr)ar(zr[Mr].object),delete zr[Mr];delete Or[Er.id]}}}function Qn(Er){for(let vr in Ge){let br=Ge[vr],wr=Er.isInstancedMesh===!0?Er.id:0,Or=br[wr];if(Or===void 0)continue;for(let zr in Or){let Mr=Or[zr];for(let Ir in Mr)ar(Mr[Ir].object),delete Mr[Ir];delete Or[zr]}if(delete br[wr],Object.keys(br).length===0)delete Ge[vr]}}function Tr(){if(Pr(),It=!0,Xe===Ye)return;Xe=Ye,dr(Xe.object)}function Pr(){Ye.geometry=null,Ye.program=null,Ye.wireframe=!1}return{setup:er,reset:Tr,resetDefaultState:Pr,dispose:xr,releaseStatesOfGeometry:hr,releaseStatesOfObject:Qn,releaseStatesOfProgram:tn,initAttributes:gr,enableAttribute:Hn,disableUnusedAttributes:fr}}function xm(V,we,ne){let Ge;function Ye(pr){Ge=pr}function Xe(pr,dr){V.drawArrays(Ge,pr,dr),ne.update(dr,Ge,1)}function It(pr,dr,ar){if(ar===0)return;V.drawArraysInstanced(Ge,pr,dr,ar),ne.update(dr,Ge,ar)}function er(pr,dr,ar){if(ar===0)return;we.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Ge,pr,0,dr,0,ar);let rr=0;for(let sr=0;sr<ar;sr++)rr+=dr[sr];ne.update(rr,Ge,1)}this.setMode=Ye,this.render=Xe,this.renderInstances=It,this.renderMultiDraw=er}function gm(V,we,ne,Ge){let Ye;function Xe(){if(Ye!==void 0)return Ye;if(we.has("EXT_texture_filter_anisotropic")===!0){let tn=we.get("EXT_texture_filter_anisotropic");Ye=V.getParameter(tn.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Ye=0;return Ye}function It(tn){if(tn!==w&&Ge.convert(tn)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function er(tn){let Qn=tn===T&&(we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float"));if(tn!==b&&tn!==f&&!Qn&&Ge.convert(tn)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function pr(tn){if(tn==="highp"){if(V.getShaderPrecisionFormat(V.VERTEX_SHADER,V.HIGH_FLOAT).precision>0&&V.getShaderPrecisionFormat(V.FRAGMENT_SHADER,V.HIGH_FLOAT).precision>0)return"highp";tn="mediump"}if(tn==="mediump"){if(V.getShaderPrecisionFormat(V.VERTEX_SHADER,V.MEDIUM_FLOAT).precision>0&&V.getShaderPrecisionFormat(V.FRAGMENT_SHADER,V.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let dr=ne.precision!==void 0?ne.precision:"highp",ar=pr(dr);if(ar!==dr)s("WebGLRenderer:",dr,"not supported, using",ar,"instead."),dr=ar;let nr=ne.reversedDepthBuffer===!0&&we.has("EXT_clip_control"),rr=ne.logarithmicDepthBuffer===!0&&nr===!1;if(ne.reversedDepthBuffer===!0&&nr===!1)s("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(ne.logarithmicDepthBuffer===!0&&nr===!0)s("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let sr=V.getParameter(V.MAX_TEXTURE_IMAGE_UNITS),ir=V.getParameter(V.MAX_VERTEX_TEXTURE_IMAGE_UNITS),gr=V.getParameter(V.MAX_TEXTURE_SIZE),Hn=V.getParameter(V.MAX_CUBE_MAP_TEXTURE_SIZE),Xn=V.getParameter(V.MAX_VERTEX_ATTRIBS),fr=V.getParameter(V.MAX_VERTEX_UNIFORM_VECTORS),mr=V.getParameter(V.MAX_VARYING_VECTORS),lr=V.getParameter(V.MAX_FRAGMENT_UNIFORM_VECTORS),xr=V.getParameter(V.MAX_SAMPLES),hr=V.getParameter(V.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Xe,getMaxPrecision:pr,textureFormatReadable:It,textureTypeReadable:er,precision:dr,logarithmicDepthBuffer:rr,reversedDepthBuffer:nr,maxTextures:sr,maxVertexTextures:ir,maxTextureSize:gr,maxCubemapSize:Hn,maxAttributes:Xn,maxVertexUniforms:fr,maxVaryings:mr,maxFragmentUniforms:lr,maxSamples:xr,samples:hr}}function _m(V){let we=this,ne=null,Ge=0,Ye=!1,Xe=!1,It=new q,er=new o,pr={value:null,needsUpdate:!1};this.uniform=pr,this.numPlanes=0,this.numIntersection=0,this.init=function(nr,rr){let sr=nr.length!==0||rr||Ge!==0||Ye;return Ye=rr,Ge=nr.length,sr},this.beginShadows=function(){Xe=!0,ar(null)},this.endShadows=function(){Xe=!1},this.setGlobalState=function(nr,rr){ne=ar(nr,rr,0)},this.setState=function(nr,rr,sr){let{clippingPlanes:ir,clipIntersection:gr,clipShadows:Hn}=nr,Xn=V.get(nr);if(!Ye||ir===null||ir.length===0||Xe&&!Hn)if(Xe)ar(null);else dr();else{let fr=Xe?0:Ge,mr=fr*4,lr=Xn.clippingState||null;pr.value=lr,lr=ar(ir,rr,mr,sr);for(let xr=0;xr!==mr;++xr)lr[xr]=ne[xr];Xn.clippingState=lr,this.numIntersection=gr?this.numPlanes:0,this.numPlanes+=fr}};function dr(){if(pr.value!==ne)pr.value=ne,pr.needsUpdate=Ge>0;we.numPlanes=Ge,we.numIntersection=0}function ar(nr,rr,sr,ir){let gr=nr!==null?nr.length:0,Hn=null;if(gr!==0){if(Hn=pr.value,ir!==!0||Hn===null){let Xn=sr+gr*4,fr=rr.matrixWorldInverse;if(er.getNormalMatrix(fr),Hn===null||Hn.length<Xn)Hn=new Float32Array(Xn);for(let mr=0,lr=sr;mr!==gr;++mr,lr+=4)It.copy(nr[mr]).applyMatrix4(fr,er),It.normal.toArray(Hn,lr),Hn[lr+3]=It.constant}pr.value=Hn,pr.needsUpdate=!0}return we.numPlanes=gr,we.numIntersection=0,Hn}}var _f=256,Sm=3,vm=20,Hf=256,Gf=16,Em=3,Mm=new e,Tm=new i;class zi{constructor(V){this._renderer=V,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rl(V,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(V,we=0,ne=0.1,Ge=100,Ye={}){let{size:Xe=256,position:It=Mm}=Ye,er=this._renderer;this._setSize(Xe);let pr=this._allocateTarget(),dr=this._getSourceTarget(!0);if(we>0)dr.texture.mipmapsAutoUpdate=!1;let{autoClear:ar,autoClearColor:nr,autoClearDepth:rr,autoClearStencil:sr}=er,ir=V.background;if(er.autoClear=!0,er.autoClearColor=!0,er.autoClearDepth=!0,er.autoClearStencil=!0,ir===null)V.background=er.getClearColor(Tm);let gr=new qe(ne,Ge,dr);if(gr.position.copy(It),gr.update(er,V),er.autoClear=ar,er.autoClearColor=nr,er.autoClearDepth=rr,er.autoClearStencil=sr,V.background=ir,we>0)dr.texture.mipmapsAutoUpdate=!0,this._blur(pr,we);return this._applyPMREM(pr),pr}fromEquirectangular(V,we=null){return this._fromTexture(V,we)}fromCubemap(V,we=null){return this._fromTexture(V,we)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(V,we){return we>0?1-Math.sqrt(1-V/we):0}_setSize(V){this._cubeSize=Math.max(_f,ke(V))}_fromTexture(V,we){if(V.mapping===J||V.mapping===X)this._setSize(V.image.length===0?_f:V.image[0].width||V.image[0].image.width);else this._setSize(V.image.width/4);let ne=we||this._allocateTarget();return this._cubeMapGenerator.fromTexture(V,this._getSourceTarget()),this._applyPMREM(ne),ne}_allocateTarget(){let V=this._cubeSize,we=Vi(V,!1,!1),ne=Math.log2(V)-Sm;for(let Ge=0;Ge<=ne;Ge++)we.texture.mipmaps.push({width:V>>Ge,height:V>>Ge});return we.texture.name="PMREM",we.texture.isPMREMTexture=!0,we}_getSourceTarget(V=!1){let we=this._cubeSize,ne=this._sourceTarget;if(ne===null||ne.width!==we||V&&ne.depthBuffer===!1){if(ne!==null)ne.dispose();this._sourceTarget=Vi(we,!0,V)}return this._sourceTarget}_applyPMREM(V){if(this._ggxMaterial===null)this._ggxMaterial=Am(),this._integrationMaterial=Rm();let we=this._cubeSize,ne=V.texture.mipmaps.length-1,Ge=this._ggxMaterial.uniforms;Ge.envMap.value=this._sourceTarget.texture;let Ye=this._integrationMaterial.uniforms;Ye.envMap.value=this._sourceTarget.texture,Ye.sourceLod.value=Math.log2(we/Gf);for(let Xe=0;Xe<=ne;Xe++){let It=zi.lodToRoughness(Xe,ne);if(Xe>ne-Em)Ye.roughness.value=It,this._cubeMapGenerator.render(V,Xe,this._integrationMaterial);else{let er=It>0?Math.log2(we)+0.5*Math.log2(6/(Hf*Math.pow(It,4)))+0.5:0;Ge.roughness.value=It,Ge.lodBias.value=er,this._cubeMapGenerator.render(V,Xe,this._ggxMaterial)}}}_blur(V,we){if(this._blurMaterial===null)this._blurMaterial=Cm();let ne=this._blurMaterial,Ge=ne.uniforms,Ye=this._sourceTarget;Ge.sigma.value=Math.min(we,Math.PI)/Math.SQRT2,Ge.envMap.value=Ye.texture,this._cubeMapGenerator.render(V,0,ne),Ge.envMap.value=V.texture,this._cubeMapGenerator.render(Ye,0,ne)}}function Am(){return ei("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hf}u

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
	`)}function Rm(){return ei("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gf}},`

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
	`)}function Cm(){return ei("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vm}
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
	`)}function bm(V){let we=new WeakMap,ne=new WeakMap,Ge=null;function Ye(rr,sr=!1){if(rr===null||rr===void 0)return null;if(sr)return It(rr);return Xe(rr)}function Xe(rr){if(rr&&rr.isTexture){let sr=rr.mapping;if(sr===Ee||sr===Ce)if(we.has(rr)){let ir=we.get(rr).texture;return er(ir,rr.mapping)}else{let ir=rr.image;if(ir&&ir.height>0){let gr=new Wi(ir.height);return gr.fromEquirectangularTexture(V,rr),we.set(rr,gr),rr.addEventListener("dispose",dr),er(gr.texture,rr.mapping)}else return null}}return rr}function It(rr){if(rr&&rr.isTexture&&rr.isPMREMTexture!==!0){let sr=rr.mapping,ir=sr===Ee||sr===Ce,gr=sr===J||sr===X;if(ir||gr){let Hn=ne.get(rr),Xn=Hn!==void 0?Hn.texture.pmremVersion:0;if(rr.isRenderTargetTexture&&rr.pmremVersion!==Xn){if(Ge===null)Ge=new zi(V);return Hn=ir?Ge.fromEquirectangular(rr,Hn):Ge.fromCubemap(rr,Hn),Hn.texture.pmremVersion=rr.pmremVersion,ne.set(rr,Hn),Hn.texture}else if(Hn!==void 0)return Hn.texture;else{let fr=rr.image;if(ir&&fr&&fr.height>0||gr&&fr&&pr(fr)){if(Ge===null)Ge=new zi(V);return Hn=ir?Ge.fromEquirectangular(rr):Ge.fromCubemap(rr),Hn.texture.pmremVersion=rr.pmremVersion,ne.set(rr,Hn),rr.addEventListener("dispose",ar),Hn.texture}else return null}}}return rr}function er(rr,sr){if(sr===Ee)rr.mapping=J;else if(sr===Ce)rr.mapping=X;return rr}function pr(rr){let sr=0,ir=6;for(let gr=0;gr<ir;gr++)if(rr[gr]!==void 0)sr++;return sr===ir}function dr(rr){let sr=rr.target;sr.removeEventListener("dispose",dr);let ir=we.get(sr);if(ir!==void 0)we.delete(sr),ir.dispose()}function ar(rr){let sr=rr.target;sr.removeEventListener("dispose",ar);let ir=ne.get(sr);if(ir!==void 0)ne.delete(sr),ir.dispose()}function nr(){if(we=new WeakMap,ne=new WeakMap,Ge!==null)Ge.dispose(),Ge=null}return{get:Ye,dispose:nr}}function wm(V){let we={};function ne(Ge){if(we[Ge]!==void 0)return we[Ge];let Ye=V.getExtension(Ge);return we[Ge]=Ye,Ye}return{has:function(Ge){return ne(Ge)!==null},init:function(){ne("EXT_color_buffer_float"),ne("WEBGL_clip_cull_distance"),ne("OES_texture_float_linear"),ne("EXT_color_buffer_half_float"),ne("WEBGL_multisampled_render_to_texture"),ne("WEBGL_render_shared_exponent")},get:function(Ge){let Ye=ne(Ge);if(Ye===null)c("WebGLRenderer: "+Ge+" extension not supported.");return Ye}}}function Pm(V,we,ne,Ge){let Ye={},Xe=new WeakMap,It=new FinalizationRegistry((ir)=>delete Ye[ir]);function er(ir){pr(ir.target)}function pr(ir){if(ir.index!==null)we.remove(ir.index);for(let Hn in ir.attributes)we.remove(ir.attributes[Hn]);ir.removeEventListener("dispose",er),delete Ye[ir.id],It.unregister(ir);let gr=Xe.get(ir);if(gr)we.remove(gr),Xe.delete(ir);if(Ge.releaseStatesOfGeometry(ir),ir.isInstancedBufferGeometry===!0)delete ir._maxInstanceCount;ne.memory.geometries--}function dr(ir,gr){if(Ye[gr.id]!==void 0)return gr;return gr.addEventListener("dispose",er),Ye[gr.id]=new WeakRef(gr),It.register(gr,gr.id,gr),ne.memory.geometries++,gr}function ar(ir){let gr=ir.attributes;for(let Hn in gr)we.update(gr[Hn],V.ARRAY_BUFFER)}function nr(ir){let gr=ir.index,Hn=ir.attributes.position,Xn=0;if(Hn===void 0)return;let fr=gr!==null?gr.count:Hn.count-1,lr=new(Hn.count>=65535?kt:Ot)(Math.ceil(fr/3)*6,1),xr=lr.array;if(gr!==null){let tn=gr.array;Xn=gr.version;for(let Qn=0,Tr=0;Qn<fr;Qn+=3){let Pr=tn[Qn+0],Er=tn[Qn+1],vr=tn[Qn+2];xr[Tr++]=Pr,xr[Tr++]=Er,xr[Tr++]=Er,xr[Tr++]=vr,xr[Tr++]=vr,xr[Tr++]=Pr}}else{Xn=Hn.version;for(let tn=0,Qn=0;tn<fr;tn+=3){let Tr=tn+0,Pr=tn+1,Er=tn+2;xr[Qn++]=Tr,xr[Qn++]=Pr,xr[Qn++]=Pr,xr[Qn++]=Er,xr[Qn++]=Er,xr[Qn++]=Tr}}lr.version=Xn;let hr=Xe.get(ir);if(hr)we.remove(hr);Xe.set(ir,lr)}function rr(ir){let gr=Xe.get(ir);if(gr){let Hn=ir.index;if(Hn!==null){if(gr.version<Hn.version)nr(ir)}}else nr(ir);return Xe.get(ir)}function sr(){for(let ir in Ye){let gr=Ye[ir].deref();if(gr!==void 0)pr(gr)}}return{get:dr,update:ar,getWireframeAttribute:rr,dispose:sr}}function Lm(V,we,ne){let Ge;function Ye(nr){Ge=nr}let Xe,It;function er(nr){Xe=nr.type,It=nr.bytesPerElement}function pr(nr,rr){V.drawElements(Ge,rr,Xe,nr*It),ne.update(rr,Ge,1)}function dr(nr,rr,sr){if(sr===0)return;V.drawElementsInstanced(Ge,rr,Xe,nr*It,sr),ne.update(rr,Ge,sr)}function ar(nr,rr,sr){if(sr===0)return;we.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Ge,rr,0,Xe,nr,0,sr);let gr=0;for(let Hn=0;Hn<sr;Hn++)gr+=rr[Hn];ne.update(gr,Ge,1)}this.setMode=Ye,this.setIndex=er,this.render=pr,this.renderInstances=dr,this.renderMultiDraw=ar}function ym(V){let we={geometries:0,textures:0},ne={frame:0,calls:0,triangles:0,points:0,lines:0};function Ge(Xe,It,er){switch(ne.calls++,It){case V.TRIANGLES:ne.triangles+=er*(Xe/3);break;case V.LINES:ne.lines+=er*(Xe/2);break;case V.LINE_STRIP:ne.lines+=er*(Xe-1);break;case V.LINE_LOOP:ne.lines+=er*Xe;break;case V.POINTS:ne.points+=er*Xe;break;default:t("WebGLInfo: Unknown draw mode:",It);break}}function Ye(){ne.calls=0,ne.triangles=0,ne.points=0,ne.lines=0}return{memory:we,render:ne,programs:null,autoReset:!0,reset:Ye,update:Ge}}function Dm(V,we,ne){let Ge=new WeakMap,Ye=new u;function Xe(It,er,pr){let dr=It.morphTargetInfluences,ar=er.morphAttributes.position||er.morphAttributes.normal||er.morphAttributes.color,nr=ar!==void 0?ar.length:0,rr=Ge.get(er);if(rr===void 0||rr.count!==nr){let Tr=function(){tn.dispose(),Ge.delete(er),er.removeEventListener("dispose",Tr)};if(rr!==void 0)rr.texture.dispose();let sr=er.morphAttributes.position!==void 0,ir=er.morphAttributes.normal!==void 0,gr=er.morphAttributes.color!==void 0,Hn=er.morphAttributes.position||[],Xn=er.morphAttributes.normal||[],fr=er.morphAttributes.color||[],mr=0;if(sr===!0)mr=1;if(ir===!0)mr=2;if(gr===!0)mr=3;let lr=er.attributes.position.count*mr,xr=1;if(lr>we.maxTextureSize)xr=Math.ceil(lr/we.maxTextureSize),lr=we.maxTextureSize;let hr=new Float32Array(lr*xr*4*nr),tn=new nn(hr,lr,xr,nr);tn.type=f,tn.needsUpdate=!0;let Qn=mr*4;for(let Pr=0;Pr<nr;Pr++){let Er=Hn[Pr],vr=Xn[Pr],br=fr[Pr],wr=lr*xr*4*Pr;for(let Or=0;Or<Er.count;Or++){let zr=Or*Qn;if(sr===!0)Ye.fromBufferAttribute(Er,Or),hr[wr+zr+0]=Ye.x,hr[wr+zr+1]=Ye.y,hr[wr+zr+2]=Ye.z,hr[wr+zr+3]=0;if(ir===!0)Ye.fromBufferAttribute(vr,Or),hr[wr+zr+4]=Ye.x,hr[wr+zr+5]=Ye.y,hr[wr+zr+6]=Ye.z,hr[wr+zr+7]=0;if(gr===!0)Ye.fromBufferAttribute(br,Or),hr[wr+zr+8]=Ye.x,hr[wr+zr+9]=Ye.y,hr[wr+zr+10]=Ye.z,hr[wr+zr+11]=br.itemSize===4?Ye.w:1}}rr={count:nr,texture:tn,size:new n(lr,xr)},Ge.set(er,rr),er.addEventListener("dispose",Tr)}if(It.isInstancedMesh===!0&&It.morphTexture!==null)pr.getUniforms().setValue(V,"morphTexture",It.morphTexture,ne);else{let sr=0;for(let gr=0;gr<dr.length;gr++)sr+=dr[gr];let ir=er.morphTargetsRelative?1:1-sr;pr.getUniforms().setValue(V,"morphTargetBaseInfluence",ir),pr.getUniforms().setValue(V,"morphTargetInfluences",dr)}pr.getUniforms().setValue(V,"morphTargetsTexture",rr.texture,ne),pr.getUniforms().setValue(V,"morphTargetsTextureSize",rr.size)}return{update:Xe}}function Um(V,we,ne,Ge,Ye){let Xe=new WeakMap;function It(dr){let ar=Ye.render.frame,nr=dr.geometry,rr=we.get(dr,nr);if(Xe.get(rr)!==ar)we.update(rr),Xe.set(rr,ar);if(dr.isInstancedMesh){if(dr.hasEventListener("dispose",pr)===!1)dr.addEventListener("dispose",pr);if(Xe.get(dr)!==ar){if(ne.update(dr.instanceMatrix,V.ARRAY_BUFFER),dr.instanceColor!==null)ne.update(dr.instanceColor,V.ARRAY_BUFFER);Xe.set(dr,ar)}}if(dr.isSkinnedMesh){let sr=dr.skeleton;if(Xe.get(sr)!==ar)sr.update(),Xe.set(sr,ar)}return rr}function er(){Xe=new WeakMap}function pr(dr){let ar=dr.target;if(ar.removeEventListener("dispose",pr),Ge.releaseStatesOfObject(ar),ne.remove(ar.instanceMatrix),ar.instanceColor!==null)ne.remove(ar.instanceColor)}return{update:It,dispose:er}}var Im={[Fn]:"LINEAR_TONE_MAPPING",[In]:"REINHARD_TONE_MAPPING",[Bn]:"CINEON_TONE_MAPPING",[Un]:"ACES_FILMIC_TONE_MAPPING",[On]:"AGX_TONE_MAPPING",[kn]:"NEUTRAL_TONE_MAPPING",[ws]:"CUSTOM_TONE_MAPPING"};function Nm(V,we,ne,Ge,Ye,Xe){let It=new ce(we,ne,{type:V,depthBuffer:Ye,stencilBuffer:Xe,samples:Ge?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),er=null,pr=null,dr=null,ar=new _;ar.setAttribute("position",new h([-1,3,0,-1,-1,0,3,-1,0],3)),ar.setAttribute("uv",new h([0,2,0,0,2,0],2));let nr=new Fs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),rr=new d(ar,nr),sr=new ln(-1,1,1,-1,0,1),ir=null,gr=null,Hn=!1,Xn,fr=null,mr=[],lr=!1,xr=performance.now();this.setSize=function(hr,tn){if(It.setSize(hr,tn),er!==null)er.setSize(hr,tn);if(pr!==null)pr.setSize(hr,tn);for(let Qn=0;Qn<mr.length;Qn++){let Tr=mr[Qn];if(Tr.setSize)Tr.setSize(hr,tn)}},this.setEffects=function(hr){mr=hr,lr=mr.length>0&&mr[0].isRenderPass===!0;let{width:tn,height:Qn}=It;if(mr.length>0&&er===null)er=new ce(tn,Qn,{type:T,depthBuffer:!1,stencilBuffer:!1}),pr=new ce(tn,Qn,{type:T,depthBuffer:!1,stencilBuffer:!1});let Tr=Ye===!0&&mr.some((Pr)=>Pr.needsDepthTexture===!0);if(Tr!==(It.depthTexture!==null)){if(Tr===!0&&dr===null){if(dr=new F(tn,Qn),Xe===!0)dr.format=M,dr.type=I}It.dispose(),It.depthTexture=Tr?dr:null,It.resolveDepthBuffer=Tr,It.storeMultisampledDepthBuffer=Tr}for(let Pr=0;Pr<mr.length;Pr++){let Er=mr[Pr];if(Er.setSize)Er.setSize(tn,Qn);if(Tr&&Er.needsDepthTexture===!0&&Er.setDepthTexture)Er.setDepthTexture(dr)}},this.begin=function(hr,tn){if(Hn)return!1;if(hr.toneMapping===P&&mr.length===0)return!1;if(fr=tn,tn!==null){let{width:Qn,height:Tr}=tn;if(It.width!==Qn||It.height!==Tr)this.setSize(Qn,Tr)}if(lr===!1)hr.setRenderTarget(It);return Xn=hr.toneMapping,hr.toneMapping=P,!0},this.hasRenderPass=function(){return lr},this.end=function(hr){hr.toneMapping=Xn,Hn=!0;let tn=performance.now(),Qn=(tn-xr)/1000;xr=tn;let Tr=It,Pr=er;for(let Er=0;Er<mr.length;Er++){let vr=mr[Er];if(vr.enabled===!1)continue;if(vr.render(hr,Pr,Tr,Qn),vr.needsSwap!==!1)Tr=Pr,Pr=Pr===er?pr:er}if(ir!==hr.outputColorSpace||gr!==hr.toneMapping){if(ir=hr.outputColorSpace,gr=hr.toneMapping,nr.defines={},a.getTransfer(ir)===r)nr.defines.SRGB_TRANSFER="";let Er=Im[gr];if(Er)nr.defines[Er]="";nr.needsUpdate=!0}nr.uniforms.tDiffuse.value=Tr.texture,hr.setRenderTarget(fr),hr.render(rr,sr),fr=null,Hn=!1},this.isCompositing=function(){return Hn},this.dispose=function(){if(It.dispose(),er!==null)er.dispose();if(pr!==null)pr.dispose();if(dr!==null)dr.dispose();ar.dispose(),nr.dispose()}}var kf=new A,Vf=new F(1,1),zf=new an(1),Wf=new nn,Xf=new $n,qf=new ee,Sf=[],vf=[],Ef=new Float32Array(16),Mf=new Float32Array(9),Tf=new Float32Array(4);function ti(V,we,ne){let Ge=V[0];if(Ge<=0||Ge>0)return V;let Ye=we*ne,Xe=Sf[Ye];if(Xe===void 0)Xe=new Float32Array(Ye),Sf[Ye]=Xe;if(we!==0){Ge.toArray(Xe,0);for(let It=1,er=0;It!==we;++It)er+=ne,V[It].toArray(Xe,er)}return Xe}function lo(V,we){if(V.length!==we.length)return!1;for(let ne=0,Ge=V.length;ne<Ge;ne++)if(V[ne]!==we[ne])return!1;return!0}function fo(V,we){for(let ne=0,Ge=we.length;ne<Ge;ne++)V[ne]=we[ne]}function Xi(V,we){let ne=vf[we];if(ne===void 0)ne=new Int32Array(we),vf[we]=ne;for(let Ge=0;Ge!==we;++Ge)ne[Ge]=V.allocateTextureUnit();return ne}function Om(V,we){let ne=this.cache;if(ne[0]===we)return;V.uniform1f(this.addr,we),ne[0]=we}function Fm(V,we){let ne=this.cache;if(we.x!==void 0){if(ne[0]!==we.x||ne[1]!==we.y)V.uniform2f(this.addr,we.x,we.y),ne[0]=we.x,ne[1]=we.y}else{if(lo(ne,we))return;V.uniform2fv(this.addr,we),fo(ne,we)}}function Bm(V,we){let ne=this.cache;if(we.x!==void 0){if(ne[0]!==we.x||ne[1]!==we.y||ne[2]!==we.z)V.uniform3f(this.addr,we.x,we.y,we.z),ne[0]=we.x,ne[1]=we.y,ne[2]=we.z}else if(we.r!==void 0){if(ne[0]!==we.r||ne[1]!==we.g||ne[2]!==we.b)V.uniform3f(this.addr,we.r,we.g,we.b),ne[0]=we.r,ne[1]=we.g,ne[2]=we.b}else{if(lo(ne,we))return;V.uniform3fv(this.addr,we),fo(ne,we)}}function Hm(V,we){let ne=this.cache;if(we.x!==void 0){if(ne[0]!==we.x||ne[1]!==we.y||ne[2]!==we.z||ne[3]!==we.w)V.uniform4f(this.addr,we.x,we.y,we.z,we.w),ne[0]=we.x,ne[1]=we.y,ne[2]=we.z,ne[3]=we.w}else{if(lo(ne,we))return;V.uniform4fv(this.addr,we),fo(ne,we)}}function Gm(V,we){let ne=this.cache,Ge=we.elements;if(Ge===void 0){if(lo(ne,we))return;V.uniformMatrix2fv(this.addr,!1,we),fo(ne,we)}else{if(lo(ne,Ge))return;Tf.set(Ge),V.uniformMatrix2fv(this.addr,!1,Tf),fo(ne,Ge)}}function km(V,we){let ne=this.cache,Ge=we.elements;if(Ge===void 0){if(lo(ne,we))return;V.uniformMatrix3fv(this.addr,!1,we),fo(ne,we)}else{if(lo(ne,Ge))return;Mf.set(Ge),V.uniformMatrix3fv(this.addr,!1,Mf),fo(ne,Ge)}}function Vm(V,we){let ne=this.cache,Ge=we.elements;if(Ge===void 0){if(lo(ne,we))return;V.uniformMatrix4fv(this.addr,!1,we),fo(ne,we)}else{if(lo(ne,Ge))return;Ef.set(Ge),V.uniformMatrix4fv(this.addr,!1,Ef),fo(ne,Ge)}}function zm(V,we){let ne=this.cache;if(we=Number(we),ne[0]===we)return;V.uniform1i(this.addr,we),ne[0]=we}function Wm(V,we){let ne=this.cache;if(we.x!==void 0){if(ne[0]!==we.x||ne[1]!==we.y)V.uniform2i(this.addr,we.x,we.y),ne[0]=we.x,ne[1]=we.y}else{if(lo(ne,we))return;V.uniform2iv(this.addr,we),fo(ne,we)}}function Xm(V,we){let ne=this.cache;if(we.x!==void 0){if(ne[0]!==we.x||ne[1]!==we.y||ne[2]!==we.z)V.uniform3i(this.addr,we.x,we.y,we.z),ne[0]=we.x,ne[1]=we.y,ne[2]=we.z}else{if(lo(ne,we))return;V.uniform3iv(this.addr,we),fo(ne,we)}}function qm(V,we){let ne=this.cache;if(we.x!==void 0){if(ne[0]!==we.x||ne[1]!==we.y||ne[2]!==we.z||ne[3]!==we.w)V.uniform4i(this.addr,we.x,we.y,we.z,we.w),ne[0]=we.x,ne[1]=we.y,ne[2]=we.z,ne[3]=we.w}else{if(lo(ne,we))return;V.uniform4iv(this.addr,we),fo(ne,we)}}function Ym(V,we){let ne=this.cache;if(ne[0]===we)return;V.uniform1ui(this.addr,we),ne[0]=we}function Km(V,we){let ne=this.cache;if(we.x!==void 0){if(ne[0]!==we.x||ne[1]!==we.y)V.uniform2ui(this.addr,we.x,we.y),ne[0]=we.x,ne[1]=we.y}else{if(lo(ne,we))return;V.uniform2uiv(this.addr,we),fo(ne,we)}}function Zm(V,we){let ne=this.cache;if(we.x!==void 0){if(ne[0]!==we.x||ne[1]!==we.y||ne[2]!==we.z)V.uniform3ui(this.addr,we.x,we.y,we.z),ne[0]=we.x,ne[1]=we.y,ne[2]=we.z}else{if(lo(ne,we))return;V.uniform3uiv(this.addr,we),fo(ne,we)}}function $m(V,we){let ne=this.cache;if(we.x!==void 0){if(ne[0]!==we.x||ne[1]!==we.y||ne[2]!==we.z||ne[3]!==we.w)V.uniform4ui(this.addr,we.x,we.y,we.z,we.w),ne[0]=we.x,ne[1]=we.y,ne[2]=we.z,ne[3]=we.w}else{if(lo(ne,we))return;V.uniform4uiv(this.addr,we),fo(ne,we)}}function qi(V){if(V.version===0)V.compareFunction=en,V.needsUpdate=!0;return V}function jm(V,we,ne){let Ge=this.cache,Ye=ne.allocateTextureUnit();if(Ge[0]!==Ye)V.uniform1i(this.addr,Ye),Ge[0]=Ye;let Xe;if(this.type===V.SAMPLER_2D_SHADOW)Xe=qi(Vf);else Xe=kf;ne.setTexture2D(we||Xe,Ye)}function Qm(V,we,ne){let Ge=this.cache,Ye=ne.allocateTextureUnit();if(Ge[0]!==Ye)V.uniform1i(this.addr,Ye),Ge[0]=Ye;ne.setTexture3D(we||Xf,Ye)}function Jm(V,we,ne){let Ge=this.cache,Ye=ne.allocateTextureUnit();if(Ge[0]!==Ye)V.uniform1i(this.addr,Ye),Ge[0]=Ye;let Xe;if(this.type===V.SAMPLER_CUBE_SHADOW)Xe=qi(zf);else Xe=qf;ne.setTextureCube(we||Xe,Ye)}function eh(V,we,ne){let Ge=this.cache,Ye=ne.allocateTextureUnit();if(Ge[0]!==Ye)V.uniform1i(this.addr,Ye),Ge[0]=Ye;ne.setTexture2DArray(we||Wf,Ye)}function th(V){switch(V){case 5126:return Om;case 35664:return Fm;case 35665:return Bm;case 35666:return Hm;case 35674:return Gm;case 35675:return km;case 35676:return Vm;case 5124:case 35670:return zm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return Ym;case 36294:return Km;case 36295:return Zm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return eh}}function nh(V,we){V.uniform1fv(this.addr,we)}function rh(V,we){let ne=ti(we,this.size,2);V.uniform2fv(this.addr,ne)}function ah(V,we){let ne=ti(we,this.size,3);V.uniform3fv(this.addr,ne)}function oh(V,we){let ne=ti(we,this.size,4);V.uniform4fv(this.addr,ne)}function ih(V,we){let ne=ti(we,this.size,4);V.uniformMatrix2fv(this.addr,!1,ne)}function sh(V,we){let ne=ti(we,this.size,9);V.uniformMatrix3fv(this.addr,!1,ne)}function lh(V,we){let ne=ti(we,this.size,16);V.uniformMatrix4fv(this.addr,!1,ne)}function fh(V,we){V.uniform1iv(this.addr,we)}function uh(V,we){V.uniform2iv(this.addr,we)}function dh(V,we){V.uniform3iv(this.addr,we)}function ch(V,we){V.uniform4iv(this.addr,we)}function ph(V,we){V.uniform1uiv(this.addr,we)}function mh(V,we){V.uniform2uiv(this.addr,we)}function hh(V,we){V.uniform3uiv(this.addr,we)}function xh(V,we){V.uniform4uiv(this.addr,we)}function gh(V,we,ne){let Ge=this.cache,Ye=we.length,Xe=Xi(ne,Ye);if(!lo(Ge,Xe))V.uniform1iv(this.addr,Xe),fo(Ge,Xe);let It;if(this.type===V.SAMPLER_2D_SHADOW)It=qi(Vf);else It=kf;for(let er=0;er!==Ye;++er)ne.setTexture2D(we[er]||It,Xe[er])}function _h(V,we,ne){let Ge=this.cache,Ye=we.length,Xe=Xi(ne,Ye);if(!lo(Ge,Xe))V.uniform1iv(this.addr,Xe),fo(Ge,Xe);for(let It=0;It!==Ye;++It)ne.setTexture3D(we[It]||Xf,Xe[It])}function Sh(V,we,ne){let Ge=this.cache,Ye=we.length,Xe=Xi(ne,Ye);if(!lo(Ge,Xe))V.uniform1iv(this.addr,Xe),fo(Ge,Xe);let It;if(this.type===V.SAMPLER_CUBE_SHADOW)It=qi(zf);else It=qf;for(let er=0;er!==Ye;++er)ne.setTextureCube(we[er]||It,Xe[er])}function vh(V,we,ne){let Ge=this.cache,Ye=we.length,Xe=Xi(ne,Ye);if(!lo(Ge,Xe))V.uniform1iv(this.addr,Xe),fo(Ge,Xe);for(let It=0;It!==Ye;++It)ne.setTexture2DArray(we[It]||Wf,Xe[It])}function Eh(V){switch(V){case 5126:return nh;case 35664:return rh;case 35665:return ah;case 35666:return oh;case 35674:return ih;case 35675:return sh;case 35676:return lh;case 5124:case 35670:return fh;case 35667:case 35671:return uh;case 35668:case 35672:return dh;case 35669:case 35673:return ch;case 5125:return ph;case 36294:return mh;case 36295:return hh;case 36296:return xh;case 35678:case 36198:case 36298:case 36306:case 35682:return gh;case 35679:case 36299:case 36307:return _h;case 35680:case 36300:case 36308:case 36293:return Sh;case 36289:case 36303:case 36311:case 36292:return vh}}class Yf{constructor(V,we,ne){this.id=V,this.addr=ne,this.cache=[],this.type=we.type,this.setValue=th(we.type)}}class Kf{constructor(V,we,ne){this.id=V,this.addr=ne,this.cache=[],this.type=we.type,this.size=we.size,this.setValue=Eh(we.type)}}class Zf{constructor(V){this.id=V,this.seq=[],this.map={}}setValue(V,we,ne){let Ge=this.seq;for(let Ye=0,Xe=Ge.length;Ye!==Xe;++Ye){let It=Ge[Ye];It.setValue(V,we[It.id],ne)}}}var el=/(\w+)(\])?(\[|\.)?/g;function Af(V,we){V.seq.push(we),V.map[we.id]=we}function Mh(V,we,ne){let Ge=V.name,Ye=Ge.length;el.lastIndex=0;while(!0){let Xe=el.exec(Ge),It=el.lastIndex,er=Xe[1],pr=Xe[2]==="]",dr=Xe[3];if(pr)er=er|0;if(dr===void 0||dr==="["&&It+2===Ye){Af(ne,dr===void 0?new Yf(er,V,we):new Kf(er,V,we));break}else{let nr=ne.map[er];if(nr===void 0)nr=new Zf(er),Af(ne,nr);ne=nr}}}class _i{constructor(V,we){this.seq=[],this.map={};let ne=V.getProgramParameter(we,V.ACTIVE_UNIFORMS);for(let Xe=0;Xe<ne;++Xe){let It=V.getActiveUniform(we,Xe),er=V.getUniformLocation(we,It.name);Mh(It,er,this)}let Ge=[],Ye=[];for(let Xe of this.seq)if(Xe.type===V.SAMPLER_2D_SHADOW||Xe.type===V.SAMPLER_CUBE_SHADOW||Xe.type===V.SAMPLER_2D_ARRAY_SHADOW)Ge.push(Xe);else Ye.push(Xe);if(Ge.length>0)this.seq=Ge.concat(Ye)}setValue(V,we,ne,Ge){let Ye=this.map[we];if(Ye!==void 0)Ye.setValue(V,ne,Ge)}setOptional(V,we,ne){let Ge=we[ne];if(Ge!==void 0)this.setValue(V,ne,Ge)}static upload(V,we,ne,Ge){for(let Ye=0,Xe=we.length;Ye!==Xe;++Ye){let It=we[Ye],er=ne[It.id];if(er.needsUpdate!==!1)It.setValue(V,er.value,Ge)}}static seqWithValue(V,we){let ne=[];for(let Ge=0,Ye=V.length;Ge!==Ye;++Ge){let Xe=V[Ge];if(Xe.id in we)ne.push(Xe)}return ne}}function Rf(V,we,ne){let Ge=V.createShader(we);return V.shaderSource(Ge,ne),V.compileShader(Ge),Ge}var Th=37297,Ah=0;function Rh(V,we){let ne=V.split(`
`),Ge=[],Ye=Math.max(we-6,0),Xe=Math.min(we+6,ne.length);for(let It=Ye;It<Xe;It++){let er=It+1;Ge.push(`${er===we?">":" "} ${er}: ${ne[It]}`)}return Ge.join(`
`)}var Cf=new o;function Ch(V){a._getMatrix(Cf,a.workingColorSpace,V);let we=`mat3( ${Cf.elements.map((ne)=>ne.toFixed(4))} )`;switch(a.getTransfer(V)){case Qt:return[we,"LinearTransferOETF"];case r:return[we,"sRGBTransferOETF"];default:return s("WebGLProgram: Unsupported color space: ",V),[we,"LinearTransferOETF"]}}function bf(V,we,ne){let Ge=V.getShaderParameter(we,V.COMPILE_STATUS),Xe=(V.getShaderInfoLog(we)||"").trim();if(Ge&&Xe==="")return"";let It=/ERROR: 0:(\d+)/.exec(Xe);if(It){let er=parseInt(It[1]);return ne.toUpperCase()+`

`+Xe+`

`+Rh(V.getShaderSource(we),er)}else return Xe}function bh(V,we){let ne=Ch(we);return[`vec4 ${V}( vec4 value ) {`,`	return ${ne[1]}( vec4( ${ne[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wh={[Fn]:"Linear",[In]:"Reinhard",[Bn]:"Cineon",[Un]:"ACESFilmic",[On]:"AgX",[kn]:"Neutral",[ws]:"Custom"};function Ph(V,we){let ne=wh[we];if(ne===void 0)return s("WebGLProgram: Unsupported toneMapping:",we),"vec3 "+V+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+V+"( vec3 color ) { return "+ne+"ToneMapping( color ); }"}var ki=new e;function Lh(){a.getLuminanceCoefficients(ki);let V=ki.x.toFixed(4),we=ki.y.toFixed(4),ne=ki.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${V}, ${we}, ${ne} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function yh(V){return[V.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",V.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gi).join(`
`)}function Dh(V){let we=[];for(let ne in V){let Ge=V[ne];if(Ge===!1)continue;we.push("#define "+ne+" "+Ge)}return we.join(`
`)}function Uh(V,we){let ne={},Ge=V.getProgramParameter(we,V.ACTIVE_ATTRIBUTES);for(let Ye=0;Ye<Ge;Ye++){let Xe=V.getActiveAttrib(we,Ye),It=Xe.name,er=1;if(Xe.type===V.FLOAT_MAT2)er=2;if(Xe.type===V.FLOAT_MAT3)er=3;if(Xe.type===V.FLOAT_MAT4)er=4;ne[It]={type:Xe.type,location:V.getAttribLocation(we,It),locationSize:er}}return ne}function gi(V){return V!==""}function wf(V,we){let ne=we.numSpotLightShadows+we.numSpotLightMaps-we.numSpotLightShadowsWithMaps;return V.replace(/NUM_SUN_LIGHTS/g,we.numSunLights).replace(/NUM_DIR_LIGHTS/g,we.numDirLights).replace(/NUM_SPOT_LIGHTS/g,we.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,we.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,ne).replace(/NUM_RECT_AREA_LIGHTS/g,we.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,we.numPointLights).replace(/NUM_HEMI_LIGHTS/g,we.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,we.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,we.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,we.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,we.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,we.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,we.numLightProbeGrids)}function Pf(V,we){return V.replace(/NUM_CLIPPING_PLANES/g,we.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,we.numClippingPlanes-we.numClipIntersection)}var Ih=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(V){return V.replace(Ih,Nh)}function Nh(V,we){let ne=Fa[we];if(ne===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+we+">");return nl(ne)}var Oh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lf(V){return V.replace(Oh,Fh)}function Fh(V,we,ne,Ge){let Ye="";for(let Xe=parseInt(we);Xe<parseInt(ne);Xe++)Ye+=Ge.replace(/\[\s*i\s*\]/g,"[ "+Xe+" ]").replace(/UNROLLED_LOOP_INDEX/g,Xe);return Ye}function yf(V){let we=`precision ${V.precision} float;
	precision ${V.precision} int;
	precision ${V.precision} sampler2D;
	precision ${V.precision} samplerCube;
	precision ${V.precision} sampler3D;
	precision ${V.precision} sampler2DArray;
	precision ${V.precision} sampler2DShadow;
	precision ${V.precision} samplerCubeShadow;
	precision ${V.precision} sampler2DArrayShadow;
	precision ${V.precision} isampler2D;
	precision ${V.precision} isampler3D;
	precision ${V.precision} isamplerCube;
	precision ${V.precision} isampler2DArray;
	precision ${V.precision} usampler2D;
	precision ${V.precision} usampler3D;
	precision ${V.precision} usamplerCube;
	precision ${V.precision} usampler2DArray;
	`;if(V.precision==="highp")we+=`
#define HIGH_PRECISION`;else if(V.precision==="mediump")we+=`
#define MEDIUM_PRECISION`;else if(V.precision==="lowp")we+=`
#define LOW_PRECISION`;return we}var Bh={[ie]:"SHADOWMAP_TYPE_PCF",[Q]:"SHADOWMAP_TYPE_VSM"};function Hh(V){return Bh[V.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gh={[X]:"ENVMAP_MODE_REFRACTION"};function kh(V){if(V.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Gh[V.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vh={[es]:"ENVMAP_BLENDING_MULTIPLY",[ts]:"ENVMAP_BLENDING_MIX",[ns]:"ENVMAP_BLENDING_ADD"};function zh(V){if(V.envMap===!1)return"ENVMAP_BLENDING_NONE";return Vh[V.combine]||"ENVMAP_BLENDING_NONE"}function Wh(V,we,ne,Ge){let Ye=V.getContext(),{defines:Xe,vertexShader:It,fragmentShader:er}=ne,pr=Hh(ne),dr=ne.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",ar=kh(ne),nr=zh(ne),rr=yh(ne),sr=Dh(Xe),ir=Ye.createProgram(),gr,Hn,Xn=ne.glslVersion?"#version "+ne.glslVersion+`
`:"";if(ne.isRawShaderMaterial){if(gr=["#define SHADER_TYPE "+ne.shaderType,"#define SHADER_NAME "+ne.shaderName,sr].filter(gi).join(`
`),gr.length>0)gr+=`
`;if(Hn=["#define SHADER_TYPE "+ne.shaderType,"#define SHADER_NAME "+ne.shaderName,sr].filter(gi).join(`
`),Hn.length>0)Hn+=`
`}else gr=[yf(ne),"#define SHADER_TYPE "+ne.shaderType,"#define SHADER_NAME "+ne.shaderName,sr,ne.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",ne.batching?"#define USE_BATCHING":"",ne.batchingColor?"#define USE_BATCHING_COLOR":"",ne.instancing?"#define USE_INSTANCING":"",ne.instancingColor?"#define USE_INSTANCING_COLOR":"",ne.instancingMorph?"#define USE_INSTANCING_MORPH":"",ne.useFog&&ne.fog?"#define USE_FOG":"",ne.useFog&&ne.fogExp2?"#define FOG_EXP2":"",ne.map?"#define USE_MAP":"",ne.envMap?"#define USE_ENVMAP":"",ne.envMap?"#define "+ar:"",ne.lightMap?"#define USE_LIGHTMAP":"",ne.aoMap?"#define USE_AOMAP":"",ne.bumpMap?"#define USE_BUMPMAP":"",ne.normalMap?"#define USE_NORMALMAP":"",ne.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",ne.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",ne.displacementMap?"#define USE_DISPLACEMENTMAP":"",ne.emissiveMap?"#define USE_EMISSIVEMAP":"",ne.anisotropy?"#define USE_ANISOTROPY":"",ne.anisotropyMap?"#define USE_ANISOTROPYMAP":"",ne.clearcoatMap?"#define USE_CLEARCOATMAP":"",ne.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",ne.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",ne.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",ne.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",ne.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",ne.specularMap?"#define USE_SPECULARMAP":"",ne.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",ne.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",ne.roughnessMap?"#define USE_ROUGHNESSMAP":"",ne.metalnessMap?"#define USE_METALNESSMAP":"",ne.alphaMap?"#define USE_ALPHAMAP":"",ne.alphaHash?"#define USE_ALPHAHASH":"",ne.transmission?"#define USE_TRANSMISSION":"",ne.transmissionMap?"#define USE_TRANSMISSIONMAP":"",ne.thicknessMap?"#define USE_THICKNESSMAP":"",ne.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",ne.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",ne.mapUv?"#define MAP_UV "+ne.mapUv:"",ne.alphaMapUv?"#define ALPHAMAP_UV "+ne.alphaMapUv:"",ne.lightMapUv?"#define LIGHTMAP_UV "+ne.lightMapUv:"",ne.aoMapUv?"#define AOMAP_UV "+ne.aoMapUv:"",ne.emissiveMapUv?"#define EMISSIVEMAP_UV "+ne.emissiveMapUv:"",ne.bumpMapUv?"#define BUMPMAP_UV "+ne.bumpMapUv:"",ne.normalMapUv?"#define NORMALMAP_UV "+ne.normalMapUv:"",ne.displacementMapUv?"#define DISPLACEMENTMAP_UV "+ne.displacementMapUv:"",ne.metalnessMapUv?"#define METALNESSMAP_UV "+ne.metalnessMapUv:"",ne.roughnessMapUv?"#define ROUGHNESSMAP_UV "+ne.roughnessMapUv:"",ne.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+ne.anisotropyMapUv:"",ne.clearcoatMapUv?"#define CLEARCOATMAP_UV "+ne.clearcoatMapUv:"",ne.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+ne.clearcoatNormalMapUv:"",ne.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+ne.clearcoatRoughnessMapUv:"",ne.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+ne.diffuseRoughnessMapUv:"",ne.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+ne.iridescenceMapUv:"",ne.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+ne.iridescenceThicknessMapUv:"",ne.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+ne.sheenColorMapUv:"",ne.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+ne.sheenRoughnessMapUv:"",ne.specularMapUv?"#define SPECULARMAP_UV "+ne.specularMapUv:"",ne.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+ne.specularColorMapUv:"",ne.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+ne.specularIntensityMapUv:"",ne.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+ne.transmissionMapUv:"",ne.thicknessMapUv?"#define THICKNESSMAP_UV "+ne.thicknessMapUv:"",ne.vertexTangents&&ne.flatShading===!1?"#define USE_TANGENT":"",ne.vertexNormals?"#define HAS_NORMAL":"",ne.vertexColors?"#define USE_COLOR":"",ne.vertexAlphas?"#define USE_COLOR_ALPHA":"",ne.vertexUv1s?"#define USE_UV1":"",ne.vertexUv2s?"#define USE_UV2":"",ne.vertexUv3s?"#define USE_UV3":"",ne.pointsUvs?"#define USE_POINTS_UV":"",ne.flatShading?"#define FLAT_SHADED":"",ne.skinning?"#define USE_SKINNING":"",ne.morphTargets?"#define USE_MORPHTARGETS":"",ne.morphNormals&&ne.flatShading===!1?"#define USE_MORPHNORMALS":"",ne.morphColors?"#define USE_MORPHCOLORS":"",ne.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+ne.morphTextureStride:"",ne.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+ne.morphTargetsCount:"",ne.doubleSided?"#define DOUBLE_SIDED":"",ne.flipSided?"#define FLIP_SIDED":"",ne.shadowMapEnabled?"#define USE_SHADOWMAP":"",ne.shadowMapEnabled?"#define "+pr:"",ne.sizeAttenuation?"#define USE_SIZEATTENUATION":"",ne.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",ne.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(gi).join(`
`),Hn=[yf(ne),"#define SHADER_TYPE "+ne.shaderType,"#define SHADER_NAME "+ne.shaderName,sr,ne.useFog&&ne.fog?"#define USE_FOG":"",ne.useFog&&ne.fogExp2?"#define FOG_EXP2":"",ne.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",ne.map?"#define USE_MAP":"",ne.matcap?"#define USE_MATCAP":"",ne.envMap?"#define USE_ENVMAP":"",ne.envMap?"#define "+dr:"",ne.envMap?"#define "+ar:"",ne.envMap?"#define "+nr:"",ne.envMapPMREM?"#define ENVMAP_MAX_LOD "+ne.envMapMaxLod+".0":"",ne.envMapPMREM?"#define ENVMAP_SIZE "+ne.envMapSize+".0":"",ne.lightMap?"#define USE_LIGHTMAP":"",ne.aoMap?"#define USE_AOMAP":"",ne.bumpMap?"#define USE_BUMPMAP":"",ne.normalMap?"#define USE_NORMALMAP":"",ne.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",ne.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",ne.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",ne.emissiveMap?"#define USE_EMISSIVEMAP":"",ne.anisotropy?"#define USE_ANISOTROPY":"",ne.anisotropyMap?"#define USE_ANISOTROPYMAP":"",ne.clearcoat?"#define USE_CLEARCOAT":"",ne.clearcoatMap?"#define USE_CLEARCOATMAP":"",ne.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",ne.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",ne.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",ne.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",ne.dispersion?"#define USE_DISPERSION":"",ne.retroreflection?"#define USE_RETROREFLECTION":"",ne.iridescence?"#define USE_IRIDESCENCE":"",ne.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",ne.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",ne.specularMap?"#define USE_SPECULARMAP":"",ne.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",ne.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",ne.roughnessMap?"#define USE_ROUGHNESSMAP":"",ne.metalnessMap?"#define USE_METALNESSMAP":"",ne.alphaMap?"#define USE_ALPHAMAP":"",ne.alphaTest?"#define USE_ALPHATEST":"",ne.alphaHash?"#define USE_ALPHAHASH":"",ne.sheen?"#define USE_SHEEN":"",ne.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",ne.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",ne.transmission?"#define USE_TRANSMISSION":"",ne.transmissionMap?"#define USE_TRANSMISSIONMAP":"",ne.thicknessMap?"#define USE_THICKNESSMAP":"",ne.vertexTangents&&ne.flatShading===!1?"#define USE_TANGENT":"",ne.vertexColors||ne.instancingColor?"#define USE_COLOR":"",ne.vertexAlphas||ne.batchingColor?"#define USE_COLOR_ALPHA":"",ne.vertexUv1s?"#define USE_UV1":"",ne.vertexUv2s?"#define USE_UV2":"",ne.vertexUv3s?"#define USE_UV3":"",ne.pointsUvs?"#define USE_POINTS_UV":"",ne.gradientMap?"#define USE_GRADIENTMAP":"",ne.flatShading?"#define FLAT_SHADED":"",ne.doubleSided?"#define DOUBLE_SIDED":"",ne.flipSided?"#define FLIP_SIDED":"",ne.shadowMapEnabled?"#define USE_SHADOWMAP":"",ne.shadowMapEnabled?"#define "+pr:"",ne.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",ne.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",ne.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",ne.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",ne.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",ne.toneMapping!==P?"#define TONE_MAPPING":"",ne.toneMapping!==P?Fa.tonemapping_pars_fragment:"",ne.toneMapping!==P?Ph("toneMapping",ne.toneMapping):"",ne.dithering?"#define DITHERING":"",ne.opaque?"#define OPAQUE":"",Fa.colorspace_pars_fragment,bh("linearToOutputTexel",ne.outputColorSpace),Lh(),ne.useDepthPacking?"#define DEPTH_PACKING "+ne.depthPacking:"",`
`].filter(gi).join(`
`);if(It=nl(It),It=wf(It,ne),It=Pf(It,ne),er=nl(er),er=wf(er,ne),er=Pf(er,ne),It=Lf(It),er=Lf(er),ne.isRawShaderMaterial!==!0)Xn=`#version 300 es
`,gr=[rr,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+gr,Hn=["#define varying in",ne.glslVersion===Cs?"":"layout(location = 0) out highp vec4 pc_fragColor;",ne.glslVersion===Cs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+Hn;let fr=Xn+gr+It,mr=Xn+Hn+er,lr=Rf(Ye,Ye.VERTEX_SHADER,fr),xr=Rf(Ye,Ye.FRAGMENT_SHADER,mr);if(Ye.attachShader(ir,lr),Ye.attachShader(ir,xr),ne.index0AttributeName!==void 0)Ye.bindAttribLocation(ir,0,ne.index0AttributeName);else if(ne.hasPositionAttribute===!0)Ye.bindAttribLocation(ir,0,"position");Ye.linkProgram(ir);function hr(Pr){if(V.debug.checkShaderErrors){let Er=Ye.getProgramInfoLog(ir)||"",vr=Ye.getShaderInfoLog(lr)||"",br=Ye.getShaderInfoLog(xr)||"",wr=Er.trim(),Or=vr.trim(),zr=br.trim(),Mr=!0,Ir=!0;if(Ye.getProgramParameter(ir,Ye.LINK_STATUS)===!1)if(Mr=!1,typeof V.debug.onShaderError==="function")V.debug.onShaderError(Ye,ir,lr,xr);else{let Lr=bf(Ye,lr,"vertex"),Wr=bf(Ye,xr,"fragment");t("WebGLProgram: Shader Error "+Ye.getError()+" - VALIDATE_STATUS "+Ye.getProgramParameter(ir,Ye.VALIDATE_STATUS)+`

Material Name: `+Pr.name+`
Material Type: `+Pr.type+`

Program Info Log: `+wr+`
`+Lr+`
`+Wr)}else if(wr!=="")s("WebGLProgram: Program Info Log:",wr);else if(Or===""||zr==="")Ir=!1;if(Ir)Pr.diagnostics={runnable:Mr,programLog:wr,vertexShader:{log:Or,prefix:gr},fragmentShader:{log:zr,prefix:Hn}}}Ye.deleteShader(lr),Ye.deleteShader(xr),tn=new _i(Ye,ir),Qn=Uh(Ye,ir)}let tn;this.getUniforms=function(){if(tn===void 0)hr(this);return tn};let Qn;this.getAttributes=function(){if(Qn===void 0)hr(this);return Qn};let Tr=ne.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(Tr===!1)Tr=Ye.getProgramParameter(ir,Th);return Tr},this.destroy=function(){Ge.releaseStatesOfProgram(this),Ye.deleteProgram(ir),this.program=void 0},this.type=ne.shaderType,this.name=ne.shaderName,this.id=Ah++,this.cacheKey=we,this.usedTimes=1,this.program=ir,this.vertexShader=lr,this.fragmentShader=xr,this}var Xh=0;class $f{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(V,we,ne){let Ge=this._getShaderCacheForMaterial(V);if(Ge.has(we)===!1)Ge.add(we),we.usedTimes++;if(Ge.has(ne)===!1)Ge.add(ne),ne.usedTimes++;return this}remove(V){let we=this.materialCache.get(V);for(let ne of we)if(ne.usedTimes--,ne.usedTimes===0)this.shaderCache.delete(ne.code);return this.materialCache.delete(V),this}getVertexShaderStage(V){return this._getShaderStage(V.vertexShader)}getFragmentShaderStage(V){return this._getShaderStage(V.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(V){let we=this.materialCache,ne=we.get(V);if(ne===void 0)ne=new Set,we.set(V,ne);return ne}_getShaderStage(V){let we=this.shaderCache,ne=we.get(V);if(ne===void 0)ne=new jf(V),we.set(V,ne);return ne}}class jf{constructor(V){this.id=Xh++,this.code=V,this.usedTimes=0}}function qh(V){return V===D||V===be||V===Me}function Yh(V,we,ne,Ge,Ye,Xe){let It=new _s,er=new $f,pr=new Set,dr=[],ar=new Map,nr=Ge.logarithmicDepthBuffer,rr={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function sr(tn){if(pr.add(tn),tn===0)return"uv";return`uv${tn}`}function ir(tn,Qn,Tr,Pr,Er,vr){let br=Pr.fog,wr=Er.geometry,Or=tn.isMeshStandardMaterial||tn.isMeshLambertMaterial||tn.isMeshPhongMaterial?Pr.environment:null,zr=tn.isMeshStandardMaterial||tn.isMeshLambertMaterial&&!tn.envMap||tn.isMeshPhongMaterial&&!tn.envMap,Mr=we.get(tn.envMap||Or,zr),Ir=rr[tn.type],Lr=Ge.precision;if(tn.precision!==null){if(Lr=Ge.getMaxPrecision(tn.precision),Lr!==tn.precision)s("WebGLProgram.getParameters:",tn.precision,"not supported, using",Lr,"instead.")}let Wr=wr.morphAttributes.position||wr.morphAttributes.normal||wr.morphAttributes.color,oa=Wr!==void 0?Wr.length:0,na=0;if(wr.morphAttributes.position!==void 0)na=1;if(wr.morphAttributes.normal!==void 0)na=2;if(wr.morphAttributes.color!==void 0)na=3;let Br,Gr,Xr,Nr;if(Ir){let da=Uo[Ir];Br=da.vertexShader,Gr=da.fragmentShader}else{Br=tn.vertexShader,Gr=tn.fragmentShader;let da=er.getVertexShaderStage(tn),wa=er.getFragmentShaderStage(tn);er.update(tn,da,wa),Xr=da.id,Nr=wa.id}let qr=V.getRenderTarget(),aa=V.state.buffers.depth.getReversed(),Pa=Er.isInstancedMesh===!0,Ma=Er.isBatchedMesh===!0,Ta=!!tn.map,Ra=!!tn.matcap,ya=!!Mr,qa=ya&&Mr.isPMREMTexture===!0,Ya=!!tn.aoMap,Ba=!!tn.lightMap,oo=!!tn.bumpMap&&tn.wireframe===!1,Va=!!tn.normalMap,Ka=!!tn.displacementMap,ro=!!tn.emissiveMap,no=!!tn.metalnessMap,Kr=!!tn.roughnessMap,Sr=tn.anisotropy>0,xa=tn.clearcoat>0,ha=tn.diffuseRoughness>0,Ca=tn.dispersion>0,jr=tn.retroreflectivity>0,Aa=tn.iridescence>0,fa=tn.sheen>0,va=tn.transmission>0,ea=Sr&&!!tn.anisotropyMap,or=xa&&!!tn.clearcoatMap,Kn=xa&&!!tn.clearcoatNormalMap,Rr=xa&&!!tn.clearcoatRoughnessMap,kr=ha&&!!tn.diffuseRoughnessMap,Hr=Aa&&!!tn.iridescenceMap,$r=Aa&&!!tn.iridescenceThicknessMap,Zr=fa&&!!tn.sheenColorMap,Cr=fa&&!!tn.sheenRoughnessMap,Dr=!!tn.specularMap,Qr=!!tn.specularColorMap,ua=!!tn.specularIntensityMap,_r=va&&!!tn.transmissionMap,Vr=va&&!!tn.thicknessMap,Yr=!!tn.gradientMap,Jr=!!tn.alphaMap,ra=tn.alphaTest>0,ia=!!tn.alphaHash,pa=!!tn.extensions,ta=P;if(tn.toneMapped){if(qr===null||qr.isXRRenderTarget===!0)ta=V.toneMapping}let Da=qa?Mr.isCompressedCubeTexture?Mr.image[0].mipmaps:Mr.mipmaps:null,Sa={shaderID:Ir,shaderType:tn.type,shaderName:tn.name,vertexShader:Br,fragmentShader:Gr,defines:tn.defines,customVertexShaderID:Xr,customFragmentShaderID:Nr,isRawShaderMaterial:tn.isRawShaderMaterial===!0,glslVersion:tn.glslVersion,precision:Lr,batching:Ma,batchingColor:Ma&&Er._colorsTexture!==null,instancing:Pa,instancingColor:Pa&&Er.instanceColor!==null,instancingMorph:Pa&&Er.morphTexture!==null,outputColorSpace:qr===null?V.outputColorSpace:qr.isXRRenderTarget===!0?qr.texture.colorSpace:a.workingColorSpace,alphaToCoverage:!!tn.alphaToCoverage,map:Ta,matcap:Ra,envMap:ya,envMapMode:ya&&Mr.mapping,envMapPMREM:qa,envMapMaxLod:qa?Da.length-1:null,envMapSize:qa?Da[0].width:null,aoMap:Ya,lightMap:Ba,bumpMap:oo,normalMap:Va,displacementMap:Ka,emissiveMap:ro,normalMapObjectSpace:Va&&tn.normalMapType===rs,normalMapTangentSpace:Va&&tn.normalMapType===Dt,packedNormalMap:Va&&tn.normalMapType===Dt&&qh(tn.normalMap.format),metalnessMap:no,roughnessMap:Kr,anisotropy:Sr,anisotropyMap:ea,clearcoat:xa,clearcoatMap:or,clearcoatNormalMap:Kn,clearcoatRoughnessMap:Rr,diffuseRoughness:ha,diffuseRoughnessMap:kr,dispersion:Ca,retroreflection:jr,iridescence:Aa,iridescenceMap:Hr,iridescenceThicknessMap:$r,sheen:fa,sheenColorMap:Zr,sheenRoughnessMap:Cr,specularMap:Dr,specularColorMap:Qr,specularIntensityMap:ua,transmission:va,transmissionMap:_r,thicknessMap:Vr,gradientMap:Yr,opaque:tn.transparent===!1&&tn.blending===z&&tn.alphaToCoverage===!1,alphaMap:Jr,alphaTest:ra,alphaHash:ia,combine:tn.combine,mapUv:Ta&&sr(tn.map.channel),aoMapUv:Ya&&sr(tn.aoMap.channel),lightMapUv:Ba&&sr(tn.lightMap.channel),bumpMapUv:oo&&sr(tn.bumpMap.channel),normalMapUv:Va&&sr(tn.normalMap.channel),displacementMapUv:Ka&&sr(tn.displacementMap.channel),emissiveMapUv:ro&&sr(tn.emissiveMap.channel),metalnessMapUv:no&&sr(tn.metalnessMap.channel),roughnessMapUv:Kr&&sr(tn.roughnessMap.channel),anisotropyMapUv:ea&&sr(tn.anisotropyMap.channel),clearcoatMapUv:or&&sr(tn.clearcoatMap.channel),clearcoatNormalMapUv:Kn&&sr(tn.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rr&&sr(tn.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:kr&&sr(tn.diffuseRoughnessMap.channel),iridescenceMapUv:Hr&&sr(tn.iridescenceMap.channel),iridescenceThicknessMapUv:$r&&sr(tn.iridescenceThicknessMap.channel),sheenColorMapUv:Zr&&sr(tn.sheenColorMap.channel),sheenRoughnessMapUv:Cr&&sr(tn.sheenRoughnessMap.channel),specularMapUv:Dr&&sr(tn.specularMap.channel),specularColorMapUv:Qr&&sr(tn.specularColorMap.channel),specularIntensityMapUv:ua&&sr(tn.specularIntensityMap.channel),transmissionMapUv:_r&&sr(tn.transmissionMap.channel),thicknessMapUv:Vr&&sr(tn.thicknessMap.channel),alphaMapUv:Jr&&sr(tn.alphaMap.channel),vertexTangents:!!wr.attributes.tangent&&(Va||Sr),vertexNormals:!!wr.attributes.normal,vertexColors:tn.vertexColors,vertexAlphas:tn.vertexColors===!0&&!!wr.attributes.color&&wr.attributes.color.itemSize===4,pointsUvs:Er.isPoints===!0&&!!wr.attributes.uv&&(Ta||Jr),fog:!!br,useFog:tn.fog===!0,fogExp2:!!br&&br.isFogExp2,flatShading:tn.wireframe===!1&&(tn.flatShading===!0||wr.attributes.normal===void 0&&Va===!1&&(tn.isMeshLambertMaterial||tn.isMeshPhongMaterial||tn.isMeshStandardMaterial||tn.isMeshPhysicalMaterial)),sizeAttenuation:tn.sizeAttenuation===!0,logarithmicDepthBuffer:nr,reversedDepthBuffer:aa,skinning:Er.isSkinnedMesh===!0,hasPositionAttribute:wr.attributes.position!==void 0,morphTargets:wr.morphAttributes.position!==void 0,morphNormals:wr.morphAttributes.normal!==void 0,morphColors:wr.morphAttributes.color!==void 0,morphTargetsCount:oa,morphTextureStride:na,numSunLights:Qn.sun.length,numDirLights:Qn.directional.length,numPointLights:Qn.point.length,numSpotLights:Qn.spot.length,numSpotLightMaps:Qn.spotLightMap.length,numRectAreaLights:Qn.rectArea.length,numHemiLights:Qn.hemi.length,numSunLightShadows:Qn.sunShadowMap.length,numDirLightShadows:Qn.directionalShadowMap.length,numPointLightShadows:Qn.pointShadowMap.length,numSpotLightShadows:Qn.spotShadowMap.length,numSpotLightShadowsWithMaps:Qn.numSpotLightShadowsWithMaps,numLightProbeGrids:vr.filter((da)=>da.texture!==null).length,numClippingPlanes:Xe.numPlanes,numClipIntersection:Xe.numIntersection,dithering:tn.dithering,shadowMapEnabled:V.shadowMap.enabled&&Tr.length>0,shadowMapType:V.shadowMap.type,toneMapping:ta,decodeVideoTexture:Ta&&tn.map.isVideoTexture===!0&&a.getTransfer(tn.map.colorSpace)===r,decodeVideoTextureEmissive:ro&&tn.emissiveMap.isVideoTexture===!0&&a.getTransfer(tn.emissiveMap.colorSpace)===r,premultipliedAlpha:tn.premultipliedAlpha,doubleSided:tn.side===v,flipSided:tn.side===g,useDepthPacking:tn.depthPacking>=0,depthPacking:tn.depthPacking||0,index0AttributeName:tn.index0AttributeName,extensionClipCullDistance:pa&&tn.extensions.clipCullDistance===!0&&ne.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pa&&tn.extensions.multiDraw===!0||Ma)&&ne.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:ne.has("KHR_parallel_shader_compile"),customProgramCacheKey:tn.customProgramCacheKey()};return Sa.vertexUv1s=pr.has(1),Sa.vertexUv2s=pr.has(2),Sa.vertexUv3s=pr.has(3),pr.clear(),Sa}function gr(tn){let Qn=[];if(tn.shaderID)Qn.push(tn.shaderID);else Qn.push(tn.customVertexShaderID),Qn.push(tn.customFragmentShaderID);if(tn.defines!==void 0)for(let Tr in tn.defines)Qn.push(Tr),Qn.push(tn.defines[Tr]);if(tn.isRawShaderMaterial===!1)Hn(Qn,tn),Xn(Qn,tn);return Qn.push(tn.customProgramCacheKey),Qn.join()}function Hn(tn,Qn){tn.push(Qn.precision),tn.push(Qn.outputColorSpace),tn.push(Qn.envMapMode),tn.push(Qn.envMapPMREM),tn.push(Qn.envMapMaxLod),tn.push(Qn.envMapSize),tn.push(Qn.mapUv),tn.push(Qn.alphaMapUv),tn.push(Qn.lightMapUv),tn.push(Qn.aoMapUv),tn.push(Qn.bumpMapUv),tn.push(Qn.normalMapUv),tn.push(Qn.displacementMapUv),tn.push(Qn.emissiveMapUv),tn.push(Qn.metalnessMapUv),tn.push(Qn.roughnessMapUv),tn.push(Qn.anisotropyMapUv),tn.push(Qn.clearcoatMapUv),tn.push(Qn.clearcoatNormalMapUv),tn.push(Qn.clearcoatRoughnessMapUv),tn.push(Qn.diffuseRoughnessMapUv),tn.push(Qn.iridescenceMapUv),tn.push(Qn.iridescenceThicknessMapUv),tn.push(Qn.sheenColorMapUv),tn.push(Qn.sheenRoughnessMapUv),tn.push(Qn.specularMapUv),tn.push(Qn.specularColorMapUv),tn.push(Qn.specularIntensityMapUv),tn.push(Qn.transmissionMapUv),tn.push(Qn.thicknessMapUv),tn.push(Qn.combine),tn.push(Qn.fogExp2),tn.push(Qn.sizeAttenuation),tn.push(Qn.morphTargetsCount),tn.push(Qn.numSunLights),tn.push(Qn.numDirLights),tn.push(Qn.numPointLights),tn.push(Qn.numSpotLights),tn.push(Qn.numSpotLightMaps),tn.push(Qn.numHemiLights),tn.push(Qn.numRectAreaLights),tn.push(Qn.numSunLightShadows),tn.push(Qn.numDirLightShadows),tn.push(Qn.numPointLightShadows),tn.push(Qn.numSpotLightShadows),tn.push(Qn.numSpotLightShadowsWithMaps),tn.push(Qn.numLightProbeGrids),tn.push(Qn.shadowMapType),tn.push(Qn.toneMapping),tn.push(Qn.numClippingPlanes),tn.push(Qn.numClipIntersection),tn.push(Qn.depthPacking)}function Xn(tn,Qn){if(It.disableAll(),Qn.instancing)It.enable(0);if(Qn.instancingColor)It.enable(1);if(Qn.instancingMorph)It.enable(2);if(Qn.matcap)It.enable(3);if(Qn.envMap)It.enable(4);if(Qn.normalMapObjectSpace)It.enable(5);if(Qn.normalMapTangentSpace)It.enable(6);if(Qn.clearcoat)It.enable(7);if(Qn.iridescence)It.enable(8);if(Qn.alphaTest)It.enable(9);if(Qn.vertexColors)It.enable(10);if(Qn.vertexAlphas)It.enable(11);if(Qn.vertexUv1s)It.enable(12);if(Qn.vertexUv2s)It.enable(13);if(Qn.vertexUv3s)It.enable(14);if(Qn.vertexTangents)It.enable(15);if(Qn.anisotropy)It.enable(16);if(Qn.alphaHash)It.enable(17);if(Qn.batching)It.enable(18);if(Qn.dispersion)It.enable(19);if(Qn.retroreflection)It.enable(24);if(Qn.diffuseRoughness)It.enable(25);if(Qn.batchingColor)It.enable(20);if(Qn.gradientMap)It.enable(21);if(Qn.packedNormalMap)It.enable(22);if(Qn.vertexNormals)It.enable(23);if(tn.push(It.mask),It.disableAll(),Qn.fog)It.enable(0);if(Qn.useFog)It.enable(1);if(Qn.flatShading)It.enable(2);if(Qn.logarithmicDepthBuffer)It.enable(3);if(Qn.reversedDepthBuffer)It.enable(4);if(Qn.skinning)It.enable(5);if(Qn.morphTargets)It.enable(6);if(Qn.morphNormals)It.enable(7);if(Qn.morphColors)It.enable(8);if(Qn.premultipliedAlpha)It.enable(9);if(Qn.shadowMapEnabled)It.enable(10);if(Qn.doubleSided)It.enable(11);if(Qn.flipSided)It.enable(12);if(Qn.useDepthPacking)It.enable(13);if(Qn.dithering)It.enable(14);if(Qn.transmission)It.enable(15);if(Qn.sheen)It.enable(16);if(Qn.opaque)It.enable(17);if(Qn.pointsUvs)It.enable(18);if(Qn.decodeVideoTexture)It.enable(19);if(Qn.decodeVideoTextureEmissive)It.enable(20);if(Qn.alphaToCoverage)It.enable(21);if(Qn.numLightProbeGrids>0)It.enable(22);if(Qn.hasPositionAttribute)It.enable(23);tn.push(It.mask)}function fr(tn){let Qn=rr[tn.type],Tr;if(Qn){let Pr=Uo[Qn];Tr=cr.clone(Pr.uniforms)}else Tr=tn.uniforms;return Tr}function mr(tn,Qn){let Tr=ar.get(Qn);if(Tr!==void 0)++Tr.usedTimes;else Tr=new Wh(V,Qn,tn,Ye),dr.push(Tr),ar.set(Qn,Tr);return Tr}function lr(tn){if(--tn.usedTimes===0){let Qn=dr.indexOf(tn);dr[Qn]=dr[dr.length-1],dr.pop(),ar.delete(tn.cacheKey),tn.destroy()}}function xr(tn){er.remove(tn)}function hr(){er.dispose()}return{getParameters:ir,getProgramCacheKey:gr,getUniforms:fr,acquireProgram:mr,releaseProgram:lr,releaseShaderCache:xr,programs:dr,dispose:hr}}function Kh(){let V=new WeakMap;function we(It){return V.has(It)}function ne(It){let er=V.get(It);if(er===void 0)er={},V.set(It,er);return er}function Ge(It){V.delete(It)}function Ye(It,er,pr){V.get(It)[er]=pr}function Xe(){V=new WeakMap}return{has:we,get:ne,remove:Ge,update:Ye,dispose:Xe}}function Zh(V,we){if(V.groupOrder!==we.groupOrder)return V.groupOrder-we.groupOrder;else if(V.renderOrder!==we.renderOrder)return V.renderOrder-we.renderOrder;else if(V.material.id!==we.material.id)return V.material.id-we.material.id;else if(V.materialVariant!==we.materialVariant)return V.materialVariant-we.materialVariant;else if(V.z!==we.z)return V.z-we.z;else return V.id-we.id}function Df(V,we){if(V.groupOrder!==we.groupOrder)return V.groupOrder-we.groupOrder;else if(V.renderOrder!==we.renderOrder)return V.renderOrder-we.renderOrder;else if(V.z!==we.z)return we.z-V.z;else return V.id-we.id}function Uf(){let V=[],we=0,ne=[],Ge=[],Ye=[];function Xe(){we=0,ne.length=0,Ge.length=0,Ye.length=0}function It(rr){let sr=0;if(rr.isInstancedMesh)sr+=2;if(rr.isSkinnedMesh)sr+=1;return sr}function er(rr,sr,ir,gr,Hn,Xn){let fr=V[we];if(fr===void 0)fr={id:rr.id,object:rr,geometry:sr,material:ir,materialVariant:It(rr),groupOrder:gr,renderOrder:rr.renderOrder,z:Hn,group:Xn},V[we]=fr;else fr.id=rr.id,fr.object=rr,fr.geometry=sr,fr.material=ir,fr.materialVariant=It(rr),fr.groupOrder=gr,fr.renderOrder=rr.renderOrder,fr.z=Hn,fr.group=Xn;return we++,fr}function pr(rr,sr,ir,gr,Hn,Xn,fr){if(fr.reversedDepth===!0)Hn=-Hn;let mr=er(rr,sr,ir,gr,Hn,Xn);if(ir.transmission>0)Ge.push(mr);else if(ir.transparent===!0)Ye.push(mr);else ne.push(mr)}function dr(rr,sr,ir,gr,Hn,Xn){let fr=er(rr,sr,ir,gr,Hn,Xn);if(ir.transmission>0)Ge.unshift(fr);else if(ir.transparent===!0)Ye.unshift(fr);else ne.unshift(fr)}function ar(rr,sr){if(ne.length>1)ne.sort(rr||Zh);if(Ge.length>1)Ge.sort(sr||Df);if(Ye.length>1)Ye.sort(sr||Df)}function nr(){for(let rr=we,sr=V.length;rr<sr;rr++){let ir=V[rr];if(ir.id===null)break;ir.id=null,ir.object=null,ir.geometry=null,ir.material=null,ir.group=null}}return{opaque:ne,transmissive:Ge,transparent:Ye,init:Xe,push:pr,unshift:dr,finish:nr,sort:ar}}function $h(){let V=new WeakMap;function we(Ge,Ye){let Xe=V.get(Ge),It;if(Xe===void 0)It=new Uf,V.set(Ge,[It]);else if(Ye>=Xe.length)It=new Uf,Xe.push(It);else It=Xe[Ye];return It}function ne(){V=new WeakMap}return{get:we,dispose:ne}}function jh(){let V={};return{get:function(we){if(V[we.id]!==void 0)return V[we.id];let ne;switch(we.type){case"SunLight":case"DirectionalLight":ne={direction:new e,color:new i};break;case"SpotLight":ne={position:new e,direction:new e,color:new i,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":ne={position:new e,color:new i,distance:0,decay:0};break;case"HemisphereLight":ne={direction:new e,skyColor:new i,groundColor:new i};break;case"RectAreaLight":ne={color:new i,position:new e,halfWidth:new e,halfHeight:new e};break}return V[we.id]=ne,ne}}}function Qh(){let V={};return{get:function(we){if(V[we.id]!==void 0)return V[we.id];let ne;switch(we.type){case"SunLight":case"DirectionalLight":ne={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n};break;case"SpotLight":ne={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n};break;case"PointLight":ne={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n,shadowCameraNear:1,shadowCameraFar:1000};break}return V[we.id]=ne,ne}}}var Jh=0;function ex(V,we){return(we.castShadow?2:0)-(V.castShadow?2:0)+(we.map?1:0)-(V.map?1:0)}function tx(V){let we=new jh,ne=Qh(),Ge={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},Ye=new e,Xe=new l,It=new l;function er(dr){let ar=0,nr=0,rr=0,sr=0,ir=0,gr=0,Hn=0,Xn=0,fr=0,mr=0,lr=0,xr=0,hr=0,tn=0,Qn=0,Tr=0;dr.sort(ex);for(let Er=0,vr=dr.length;Er<vr;Er++){let br=dr[Er],{color:wr,intensity:Or,distance:zr}=br,Mr=null;if(br.shadow&&br.shadow.map)if(br.shadow.map.texture.format===D)Mr=br.shadow.map.texture;else Mr=br.shadow.map.depthTexture||br.shadow.map.texture;if(br.isAmbientLight)ar+=wr.r*Or,nr+=wr.g*Or,rr+=wr.b*Or;else if(br.isSunLight){let Ir=we.get(br);if(Ir.color.copy(br.color).multiplyScalar(br.intensity),br.castShadow){let Lr=br.shadow,Wr=ne.get(br);Wr.shadowIntensity=Lr.intensity,Wr.shadowBias=Lr.bias,Wr.shadowNormalBias=Lr.normalBias,Wr.shadowRadius=Lr.radius,Wr.shadowMapSize.copy(Lr.mapSize).multiply(Lr.getFrameExtents()),Ge.sunShadow[ir]=Wr,Ge.sunShadowMap[ir]=Mr;let oa=Lr.getViewportCount();for(let na=0;na<oa;na++)Ge.sunShadowMatrix[gr+na]=Lr.getMatrix(na),Ge.sunShadowCascade[gr+na]=Lr._cascadeData[na];gr+=oa,ir++}Ge.sun[sr]=Ir,sr++}else if(br.isDirectionalLight){let Ir=we.get(br);if(Ir.color.copy(br.color).multiplyScalar(br.intensity),br.castShadow){let Lr=br.shadow,Wr=ne.get(br);Wr.shadowIntensity=Lr.intensity,Wr.shadowBias=Lr.bias,Wr.shadowNormalBias=Lr.normalBias,Wr.shadowRadius=Lr.radius,Wr.shadowMapSize=Lr.mapSize,Ge.directionalShadow[Hn]=Wr,Ge.directionalShadowMap[Hn]=Mr,Ge.directionalShadowMatrix[Hn]=br.shadow.matrix,xr++}Ge.directional[Hn]=Ir,Hn++}else if(br.isSpotLight){let Ir=we.get(br);Ir.position.setFromMatrixPosition(br.matrixWorld),Ir.color.copy(wr).multiplyScalar(Or),Ir.distance=zr,Ir.coneCos=Math.cos(br.angle),Ir.penumbraCos=Math.cos(br.angle*(1-br.penumbra)),Ir.decay=br.decay,Ge.spot[fr]=Ir;let Lr=br.shadow;if(br.map){if(Ge.spotLightMap[Qn]=br.map,Qn++,Lr.updateMatrices(br),br.castShadow)Tr++}if(Ge.spotLightMatrix[fr]=Lr.matrix,br.castShadow){let Wr=ne.get(br);Wr.shadowIntensity=Lr.intensity,Wr.shadowBias=Lr.bias,Wr.shadowNormalBias=Lr.normalBias,Wr.shadowRadius=Lr.radius,Wr.shadowMapSize=Lr.mapSize,Ge.spotShadow[fr]=Wr,Ge.spotShadowMap[fr]=Mr,tn++}fr++}else if(br.isRectAreaLight){let Ir=we.get(br);Ir.color.copy(wr).multiplyScalar(Or),Ir.halfWidth.set(br.width*0.5,0,0),Ir.halfHeight.set(0,br.height*0.5,0),Ge.rectArea[mr]=Ir,mr++}else if(br.isPointLight){let Ir=we.get(br);if(Ir.color.copy(br.color).multiplyScalar(br.intensity),Ir.distance=br.distance,Ir.decay=br.decay,br.castShadow){let Lr=br.shadow,Wr=ne.get(br);Wr.shadowIntensity=Lr.intensity,Wr.shadowBias=Lr.bias,Wr.shadowNormalBias=Lr.normalBias,Wr.shadowRadius=Lr.radius,Wr.shadowMapSize=Lr.mapSize,Wr.shadowCameraNear=Lr.camera.near,Wr.shadowCameraFar=Lr.camera.far,Ge.pointShadow[Xn]=Wr,Ge.pointShadowMap[Xn]=Mr,Ge.pointShadowMatrix[Xn]=br.shadow.matrix,hr++}Ge.point[Xn]=Ir,Xn++}else if(br.isHemisphereLight){let Ir=we.get(br);Ir.skyColor.copy(br.color).multiplyScalar(Or),Ir.groundColor.copy(br.groundColor).multiplyScalar(Or),Ge.hemi[lr]=Ir,lr++}}if(mr>0)if(V.has("OES_texture_float_linear")===!0)Ge.rectAreaLTC1=ca.LTC_FLOAT_1,Ge.rectAreaLTC2=ca.LTC_FLOAT_2;else Ge.rectAreaLTC1=ca.LTC_HALF_1,Ge.rectAreaLTC2=ca.LTC_HALF_2;Ge.ambient[0]=ar,Ge.ambient[1]=nr,Ge.ambient[2]=rr;let Pr=Ge.hash;if(Pr.sunLength!==sr||Pr.directionalLength!==Hn||Pr.pointLength!==Xn||Pr.spotLength!==fr||Pr.rectAreaLength!==mr||Pr.hemiLength!==lr||Pr.numSunShadows!==ir||Pr.numDirectionalShadows!==xr||Pr.numPointShadows!==hr||Pr.numSpotShadows!==tn||Pr.numSpotMaps!==Qn)Ge.sun.length=sr,Ge.directional.length=Hn,Ge.spot.length=fr,Ge.rectArea.length=mr,Ge.point.length=Xn,Ge.hemi.length=lr,Ge.sunShadow.length=ir,Ge.sunShadowMap.length=ir,Ge.sunShadowMatrix.length=gr,Ge.sunShadowCascade.length=gr,Ge.directionalShadow.length=xr,Ge.directionalShadowMap.length=xr,Ge.directionalShadowMatrix.length=xr,Ge.pointShadow.length=hr,Ge.pointShadowMap.length=hr,Ge.pointShadowMatrix.length=hr,Ge.spotShadow.length=tn,Ge.spotShadowMap.length=tn,Ge.spotLightMatrix.length=tn+Qn-Tr,Ge.spotLightMap.length=Qn,Ge.numSpotLightShadowsWithMaps=Tr,Pr.sunLength=sr,Pr.directionalLength=Hn,Pr.pointLength=Xn,Pr.spotLength=fr,Pr.rectAreaLength=mr,Pr.hemiLength=lr,Pr.numSunShadows=ir,Pr.numDirectionalShadows=xr,Pr.numPointShadows=hr,Pr.numSpotShadows=tn,Pr.numSpotMaps=Qn,Ge.version=Jh++}function pr(dr,ar){let nr=0,rr=0,sr=0,ir=0,gr=0,Hn=0,Xn=ar.matrixWorldInverse;for(let fr=0,mr=dr.length;fr<mr;fr++){let lr=dr[fr];if(lr.isSunLight){let xr=Ge.sun[nr];xr.direction.setFromMatrixPosition(lr.matrixWorld),xr.direction.transformDirection(Xn),nr++}else if(lr.isDirectionalLight){let xr=Ge.directional[rr];xr.direction.setFromMatrixPosition(lr.matrixWorld),Ye.setFromMatrixPosition(lr.target.matrixWorld),xr.direction.sub(Ye),xr.direction.transformDirection(Xn),rr++}else if(lr.isSpotLight){let xr=Ge.spot[ir];xr.position.setFromMatrixPosition(lr.matrixWorld),xr.position.applyMatrix4(Xn),xr.direction.setFromMatrixPosition(lr.matrixWorld),Ye.setFromMatrixPosition(lr.target.matrixWorld),xr.direction.sub(Ye),xr.direction.transformDirection(Xn),ir++}else if(lr.isRectAreaLight){let xr=Ge.rectArea[gr];xr.position.setFromMatrixPosition(lr.matrixWorld),xr.position.applyMatrix4(Xn),It.identity(),Xe.copy(lr.matrixWorld),Xe.premultiply(Xn),It.extractRotation(Xe),xr.halfWidth.set(lr.width*0.5,0,0),xr.halfHeight.set(0,lr.height*0.5,0),xr.halfWidth.applyMatrix4(It),xr.halfHeight.applyMatrix4(It),gr++}else if(lr.isPointLight){let xr=Ge.point[sr];xr.position.setFromMatrixPosition(lr.matrixWorld),xr.position.applyMatrix4(Xn),sr++}else if(lr.isHemisphereLight){let xr=Ge.hemi[Hn];xr.direction.setFromMatrixPosition(lr.matrixWorld),xr.direction.transformDirection(Xn),Hn++}}}return{setup:er,setupView:pr,state:Ge}}function If(V){let we=new tx(V),ne=[],Ge=[],Ye=[];function Xe(nr){ar.camera=nr,ne.length=0,Ge.length=0,Ye.length=0}function It(nr){if(nr.isLightProbeGrid)Ye.push(nr);else ne.push(nr)}function er(nr){Ge.push(nr)}function pr(){we.setup(ne),Ye.sort((nr,rr)=>nr.priority-rr.priority||nr.id-rr.id)}function dr(nr){we.setupView(ne,nr)}let ar={lightsArray:ne,shadowsArray:Ge,lightProbeGridArray:Ye,camera:null,lights:we,transmissionRenderTarget:{},textureUnits:0};return{init:Xe,state:ar,setupLights:pr,setupLightsView:dr,pushLight:It,pushShadow:er}}function nx(V){let we=new WeakMap;function ne(Ye,Xe=0){let It=we.get(Ye),er;if(It===void 0)er=new If(V),we.set(Ye,[er]);else if(Xe>=It.length)er=new If(V),It.push(er);else er=It[Xe];return er}function Ge(){we=new WeakMap}return{get:ne,dispose:Ge}}var rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ax=`uniform sampler2D shadow_pass;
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
}`,ox=[new e(1,0,0),new e(-1,0,0),new e(0,1,0),new e(0,-1,0),new e(0,0,1),new e(0,0,-1)],ix=[new e(0,-1,0),new e(0,-1,0),new e(0,0,1),new e(0,0,-1),new e(0,-1,0),new e(0,-1,0)],Nf=new l,xi=new e,tl=new e;function sx(V,we,ne){let Ge=new ze,Ye=new n,Xe=new n,It=new u,er=new ks,pr=new Gs,dr={},ar=ne.maxTextureSize,nr={[j]:g,[g]:j,[v]:v},rr=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new n},radius:{value:4}},vertexShader:rx,fragmentShader:ax}),sr=rr.clone();sr.defines.HORIZONTAL_PASS=1;let ir=new _;ir.setAttribute("position",new E(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let gr=new d(ir,rr),Hn=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ie;let Xn=this.type;this.render=function(hr,tn,Qn){if(Hn.enabled===!1)return;if(Hn.autoUpdate===!1&&Hn.needsUpdate===!1)return;if(hr.length===0)return;if(this.type===cn)s("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ie;let Tr=V.getRenderTarget(),Pr=V.getActiveCubeFace(),Er=V.getActiveMipmapLevel(),vr=V.state;if(vr.setBlending(U),vr.buffers.depth.getReversed()===!0)vr.buffers.color.setClear(0,0,0,0);else vr.buffers.color.setClear(1,1,1,1);vr.buffers.depth.setTest(!0),vr.setScissorTest(!1);let br=Xn!==this.type;if(br)tn.traverse(function(wr){if(wr.material)if(Array.isArray(wr.material))wr.material.forEach((Or)=>Or.needsUpdate=!0);else wr.material.needsUpdate=!0});for(let wr=0,Or=hr.length;wr<Or;wr++){let zr=hr[wr],Mr=zr.shadow;if(Mr===void 0){s("WebGLShadowMap:",zr,"has no shadow.");continue}if(Mr.autoUpdate===!1&&Mr.needsUpdate===!1)continue;Ye.copy(Mr.mapSize);let Ir=Mr.getFrameExtents();if(Ye.multiply(Ir),Xe.copy(Mr.mapSize),Ye.x>ar||Ye.y>ar){if(Ye.x>ar)Xe.x=Math.floor(ar/Ir.x),Ye.x=Xe.x*Ir.x,Mr.mapSize.x=Xe.x;if(Ye.y>ar)Xe.y=Math.floor(ar/Ir.y),Ye.y=Xe.y*Ir.y,Mr.mapSize.y=Xe.y}let Lr=V.state.buffers.depth.getReversed();if(Mr.camera._reversedDepth=Lr,Mr.map===null||br===!0){if(Mr.map!==null){if(Mr.map.depthTexture!==null)Mr.map.depthTexture.dispose(),Mr.map.depthTexture=null;Mr.map.dispose()}if(this.type===Q){if(zr.isPointLight){s("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Mr.map=new ce(Ye.x,Ye.y,{format:D,type:T,minFilter:x,magFilter:x,generateMipmaps:!1}),Mr.map.texture.name=zr.name+".shadowMap",Mr.map.depthTexture=new F(Ye.x,Ye.y,f),Mr.map.depthTexture.name=zr.name+".shadowMapDepth",Mr.map.depthTexture.format=N,Mr.map.depthTexture.compareFunction=null,Mr.map.depthTexture.minFilter=p,Mr.map.depthTexture.magFilter=p}else{if(zr.isPointLight)Mr.map=new Wi(Ye.x),Mr.map.depthTexture=new an(Ye.x,m);else Mr.map=new ce(Ye.x,Ye.y),Mr.map.depthTexture=new F(Ye.x,Ye.y,m);if(Mr.map.depthTexture.name=zr.name+".shadowMap",Mr.map.depthTexture.format=N,this.type===ie)Mr.map.depthTexture.compareFunction=Lr?ue:Ae,Mr.map.depthTexture.minFilter=x,Mr.map.depthTexture.magFilter=x;else Mr.map.depthTexture.compareFunction=null,Mr.map.depthTexture.minFilter=p,Mr.map.depthTexture.magFilter=p}Mr.camera.updateProjectionMatrix()}if(Mr.map.isWebGLCubeRenderTarget!==!0&&(Mr.map.width!==Ye.x||Mr.map.height!==Ye.y))Mr.map.setSize(Ye.x,Ye.y);let Wr=Mr.map.isWebGLCubeRenderTarget?6:Mr.getViewportCount();if(zr.isPointLight!==!0)Mr.updateMatrices(zr,Qn);let oa=(Mr.camera.layers.mask&4294967294)!==0?Mr.camera.layers:Qn.layers;for(let na=0;na<Wr;na++){let Br=Mr.getCamera(na);if(zr.isPointLight){let{camera:Gr,matrix:Xr}=Mr,Nr=zr.distance||Gr.far;if(Nr!==Gr.far)Gr.far=Nr,Gr.updateProjectionMatrix();xi.setFromMatrixPosition(zr.matrixWorld),Gr.position.copy(xi),tl.copy(Gr.position),tl.add(ox[na]),Gr.up.copy(ix[na]),Gr.lookAt(tl),Gr.updateMatrixWorld(),Xr.makeTranslation(-xi.x,-xi.y,-xi.z),Nf.multiplyMatrices(Gr.projectionMatrix,Gr.matrixWorldInverse),Mr._frustum.setFromProjectionMatrix(Nf,Gr.coordinateSystem,Gr.reversedDepth)}if(Mr.map.isWebGLCubeRenderTarget)V.setRenderTarget(Mr.map,na),V.clear();else{if(na===0)V.setRenderTarget(Mr.map),V.clear();let Gr=Mr.getViewport(na);It.set(Xe.x*Gr.x,Xe.y*Gr.y,Xe.x*Gr.z,Xe.y*Gr.w),vr.viewport(It)}Ge=Mr.getFrustum(na),lr(tn,Qn,Br,zr,oa,this.type)}if(Mr.isPointLightShadow!==!0&&this.type===Q)fr(Mr,Qn);Mr.needsUpdate=!1}Xn=this.type,Hn.needsUpdate=!1,V.setRenderTarget(Tr,Pr,Er)};function fr(hr,tn){let Qn=we.update(gr);if(rr.defines.VSM_SAMPLES!==hr.blurSamples)rr.defines.VSM_SAMPLES=hr.blurSamples,sr.defines.VSM_SAMPLES=hr.blurSamples,rr.needsUpdate=!0,sr.needsUpdate=!0;if(hr.mapPass===null)hr.mapPass=new ce(Ye.x,Ye.y,{format:D,type:T});else if(hr.mapPass.width!==hr.map.width||hr.mapPass.height!==hr.map.height)hr.mapPass.setSize(hr.map.width,hr.map.height);rr.uniforms.shadow_pass.value=hr.map.depthTexture,rr.uniforms.resolution.value.set(hr.map.width,hr.map.height),rr.uniforms.radius.value=hr.radius,V.setRenderTarget(hr.mapPass),V.clear(),V.renderBufferDirect(tn,null,Qn,rr,gr,null),sr.uniforms.shadow_pass.value=hr.mapPass.texture,sr.uniforms.resolution.value.set(hr.map.width,hr.map.height),sr.uniforms.radius.value=hr.radius,V.setRenderTarget(hr.map),V.clear(),V.renderBufferDirect(tn,null,Qn,sr,gr,null)}function mr(hr,tn,Qn,Tr){let Pr=null,Er=Qn.isPointLight===!0?hr.customDistanceMaterial:hr.customDepthMaterial;if(Er!==void 0)Pr=Er;else if(Pr=Qn.isPointLight===!0?pr:er,V.localClippingEnabled&&tn.clipShadows===!0&&Array.isArray(tn.clippingPlanes)&&tn.clippingPlanes.length!==0||tn.displacementMap&&tn.displacementScale!==0||tn.alphaMap&&tn.alphaTest>0||tn.map&&tn.alphaTest>0||tn.alphaToCoverage===!0){let vr=Pr.uuid,br=tn.uuid,wr=dr[vr];if(wr===void 0)wr={},dr[vr]=wr;let Or=wr[br];if(Or===void 0)Or=Pr.clone(),wr[br]=Or,tn.addEventListener("dispose",xr);Pr=Or}if(Pr.visible=tn.visible,Pr.wireframe=tn.wireframe,Tr===Q)Pr.side=tn.shadowSide!==null?tn.shadowSide:tn.side;else Pr.side=tn.shadowSide!==null?tn.shadowSide:nr[tn.side];if(Pr.alphaMap=tn.alphaMap,Pr.alphaTest=tn.alphaToCoverage===!0?0.5:tn.alphaTest,Pr.map=tn.map,Pr.clipShadows=tn.clipShadows,Pr.clippingPlanes=tn.clippingPlanes,Pr.clipIntersection=tn.clipIntersection,Pr.displacementMap=tn.displacementMap,Pr.displacementScale=tn.displacementScale,Pr.displacementBias=tn.displacementBias,Pr.wireframeLinewidth=tn.wireframeLinewidth,Pr.linewidth=tn.linewidth,Qn.isPointLight===!0&&Pr.isMeshDistanceMaterial===!0){let vr=V.properties.get(Pr);vr.light=Qn}return Pr}function lr(hr,tn,Qn,Tr,Pr,Er){if(hr.visible===!1)return;if(hr.layers.test(Pr)&&(hr.isMesh||hr.isLine||hr.isPoints)){if((hr.castShadow||hr.receiveShadow&&Er===Q)&&(!hr.frustumCulled||hr.intersectsFrustum(Ge))){hr.modelViewMatrix.multiplyMatrices(Qn.matrixWorldInverse,hr.matrixWorld);let wr=we.update(hr),Or=hr.material;if(Array.isArray(Or)){let zr=wr.groups;for(let Mr=0,Ir=zr.length;Mr<Ir;Mr++){let Lr=zr[Mr],Wr=Or[Lr.materialIndex];if(Wr&&Wr.visible){let oa=mr(hr,Wr,Tr,Er);hr.onBeforeShadow(V,hr,tn,Qn,wr,oa,Lr),V.renderBufferDirect(Qn,null,wr,oa,hr,Lr),hr.onAfterShadow(V,hr,tn,Qn,wr,oa,Lr)}}}else if(Or.visible){let zr=mr(hr,Or,Tr,Er);hr.onBeforeShadow(V,hr,tn,Qn,wr,zr,null),V.renderBufferDirect(Qn,null,wr,zr,hr,null),hr.onAfterShadow(V,hr,tn,Qn,wr,zr,null)}}}let br=hr.children;for(let wr=0,Or=br.length;wr<Or;wr++)lr(br[wr],tn,Qn,Tr,Pr,Er)}function xr(hr){hr.target.removeEventListener("dispose",xr);for(let Qn in dr){let Tr=dr[Qn],Pr=hr.target.uuid;if(Pr in Tr)Tr[Pr].dispose(),delete Tr[Pr]}}}function lx(V,we){function ne(){let _r=!1,Vr=new u,Yr=null,Jr=new u(0,0,0,0);return{setMask:function(ra){if(Yr!==ra&&!_r)V.colorMask(ra,ra,ra,ra),Yr=ra},setLocked:function(ra){_r=ra},setClear:function(ra,ia,pa,ta,Da){if(Da===!0)ra*=ta,ia*=ta,pa*=ta;if(Vr.set(ra,ia,pa,ta),Jr.equals(Vr)===!1)V.clearColor(ra,ia,pa,ta),Jr.copy(Vr)},reset:function(){_r=!1,Yr=null,Jr.set(-1,0,0,0)}}}function Ge(){let _r=!1,Vr=!1,Yr=null,Jr=null,ra=null;return{setReversed:function(ia){if(Vr!==ia){let pa=we.get("EXT_clip_control");if(ia)pa.clipControlEXT(pa.LOWER_LEFT_EXT,pa.ZERO_TO_ONE_EXT);else pa.clipControlEXT(pa.LOWER_LEFT_EXT,pa.NEGATIVE_ONE_TO_ONE_EXT);Vr=ia;let ta=ra;ra=null,this.setClear(ta)}},getReversed:function(){return Vr},setTest:function(ia){if(ia)aa(V.DEPTH_TEST);else Pa(V.DEPTH_TEST)},setMask:function(ia){if(Yr!==ia&&!_r)V.depthMask(ia),Yr=ia},setFunc:function(ia){if(Vr)ia=Wn[ia];if(Jr!==ia){switch(ia){case En:V.depthFunc(V.NEVER);break;case Cn:V.depthFunc(V.ALWAYS);break;case Rn:V.depthFunc(V.LESS);break;case zt:V.depthFunc(V.LEQUAL);break;case Nn:V.depthFunc(V.EQUAL);break;case Pn:V.depthFunc(V.GEQUAL);break;case Dn:V.depthFunc(V.GREATER);break;case Ln:V.depthFunc(V.NOTEQUAL);break;default:V.depthFunc(V.LEQUAL)}Jr=ia}},setLocked:function(ia){_r=ia},setClear:function(ia){if(ra!==ia){if(ra=ia,Vr)ia=1-ia;V.clearDepth(ia)}},reset:function(){_r=!1,Yr=null,Jr=null,ra=null,Vr=!1}}}function Ye(){let _r=!1,Vr=null,Yr=null,Jr=null,ra=null,ia=null,pa=null,ta=null,Da=null;return{setTest:function(Sa){if(!_r)if(Sa)aa(V.STENCIL_TEST);else Pa(V.STENCIL_TEST)},setMask:function(Sa){if(Vr!==Sa&&!_r)V.stencilMask(Sa),Vr=Sa},setFunc:function(Sa,da,wa){if(Yr!==Sa||Jr!==da||ra!==wa)V.stencilFunc(Sa,da,wa),Yr=Sa,Jr=da,ra=wa},setOp:function(Sa,da,wa){if(ia!==Sa||pa!==da||ta!==wa)V.stencilOp(Sa,da,wa),ia=Sa,pa=da,ta=wa},setLocked:function(Sa){_r=Sa},setClear:function(Sa){if(Da!==Sa)V.clearStencil(Sa),Da=Sa},reset:function(){_r=!1,Vr=null,Yr=null,Jr=null,ra=null,ia=null,pa=null,ta=null,Da=null}}}let Xe=new ne,It=new Ge,er=new Ye,pr={},dr=new WeakMap,ar={},nr={},rr={},sr=new WeakMap,ir=[],gr=null,Hn=!1,Xn=null,fr=null,mr=null,lr=null,xr=null,hr=null,tn=null,Qn=new i(0,0,0),Tr=0,Pr=!1,Er=null,vr=null,br=null,wr=null,Or=null,zr=V.getParameter(V.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Mr=!1,Ir=0,Lr=V.getParameter(V.VERSION);if(Lr.indexOf("WebGL")!==-1)Ir=parseFloat(/^WebGL (\d)/.exec(Lr)[1]),Mr=Ir>=1;else if(Lr.indexOf("OpenGL ES")!==-1)Ir=parseFloat(/^OpenGL ES (\d)/.exec(Lr)[1]),Mr=Ir>=2;let Wr=null,oa={},na=V.getParameter(V.SCISSOR_BOX),Br=V.getParameter(V.VIEWPORT),Gr=new u().fromArray(na),Xr=new u().fromArray(Br);function Nr(_r,Vr,Yr,Jr){let ra=new Uint8Array(4),ia=V.createTexture();V.bindTexture(_r,ia),V.texParameteri(_r,V.TEXTURE_MIN_FILTER,V.NEAREST),V.texParameteri(_r,V.TEXTURE_MAG_FILTER,V.NEAREST);for(let pa=0;pa<Yr;pa++)if(_r===V.TEXTURE_3D||_r===V.TEXTURE_2D_ARRAY)V.texImage3D(Vr,0,V.RGBA,1,1,Jr,0,V.RGBA,V.UNSIGNED_BYTE,ra);else V.texImage2D(Vr+pa,0,V.RGBA,1,1,0,V.RGBA,V.UNSIGNED_BYTE,ra);return ia}let qr={};qr[V.TEXTURE_2D]=Nr(V.TEXTURE_2D,V.TEXTURE_2D,1),qr[V.TEXTURE_CUBE_MAP]=Nr(V.TEXTURE_CUBE_MAP,V.TEXTURE_CUBE_MAP_POSITIVE_X,6),qr[V.TEXTURE_2D_ARRAY]=Nr(V.TEXTURE_2D_ARRAY,V.TEXTURE_2D_ARRAY,1,1),qr[V.TEXTURE_3D]=Nr(V.TEXTURE_3D,V.TEXTURE_3D,1,1),Xe.setClear(0,0,0,1),It.setClear(1),er.setClear(0),aa(V.DEPTH_TEST),It.setFunc(zt),Va(!1),Ka(un),aa(V.CULL_FACE),Ba(U);function aa(_r){if(ar[_r]!==!0)V.enable(_r),ar[_r]=!0}function Pa(_r){if(ar[_r]!==!1)V.disable(_r),ar[_r]=!1}function Ma(_r,Vr){if(_r===V.FRAMEBUFFER){if(rr[V.DRAW_FRAMEBUFFER]===Vr&&rr[V.READ_FRAMEBUFFER]===Vr)return!1;return V.bindFramebuffer(V.FRAMEBUFFER,Vr),rr[V.DRAW_FRAMEBUFFER]=Vr,rr[V.READ_FRAMEBUFFER]=Vr,!0}if(rr[_r]===Vr)return!1;return V.bindFramebuffer(_r,Vr),rr[_r]=Vr,!0}function Ta(_r){if(_r===V.FRAMEBUFFER)_r=V.DRAW_FRAMEBUFFER;return rr[_r]||null}function Ra(_r,Vr){let Yr=ir,Jr=!1;if(_r){if(Yr=sr.get(Vr),Yr===void 0)Yr=[],sr.set(Vr,Yr);let ra=_r.textures;if(Yr.length!==ra.length||Yr[0]!==V.COLOR_ATTACHMENT0){for(let ia=0,pa=ra.length;ia<pa;ia++)Yr[ia]=V.COLOR_ATTACHMENT0+ia;Yr.length=ra.length,Jr=!0}}else if(Yr[0]!==V.BACK)Yr[0]=V.BACK,Jr=!0;if(Jr)V.drawBuffers(Yr)}function ya(_r){if(gr!==_r)return V.useProgram(_r),gr=_r,!0;return!1}let qa={[O]:V.FUNC_ADD,[dn]:V.FUNC_SUBTRACT,[hn]:V.FUNC_REVERSE_SUBTRACT};qa[fn]=V.MIN,qa[pn]=V.MAX;let Ya={[ae]:V.ZERO,[mn]:V.ONE,[gn]:V.SRC_COLOR,[et]:V.SRC_ALPHA,[Tn]:V.SRC_ALPHA_SATURATE,[Sn]:V.DST_COLOR,[_n]:V.DST_ALPHA,[xn]:V.ONE_MINUS_SRC_COLOR,[tt]:V.ONE_MINUS_SRC_ALPHA,[vn]:V.ONE_MINUS_DST_COLOR,[yn]:V.ONE_MINUS_DST_ALPHA,[bn]:V.CONSTANT_COLOR,[Mn]:V.ONE_MINUS_CONSTANT_COLOR,[An]:V.CONSTANT_ALPHA,[wn]:V.ONE_MINUS_CONSTANT_ALPHA};function Ba(_r,Vr,Yr,Jr,ra,ia,pa,ta,Da,Sa){if(_r===U){if(Hn===!0)Pa(V.BLEND),Hn=!1;return}if(Hn===!1)aa(V.BLEND),Hn=!0;if(_r!==ye){if(_r!==Xn||Sa!==Pr){if(fr!==O||xr!==O)V.blendEquation(V.FUNC_ADD),fr=O,xr=O;if(Sa)switch(_r){case z:V.blendFuncSeparate(V.ONE,V.ONE_MINUS_SRC_ALPHA,V.ONE,V.ONE_MINUS_SRC_ALPHA);break;case ge:V.blendFunc(V.ONE,V.ONE);break;case xe:V.blendFuncSeparate(V.ZERO,V.ONE_MINUS_SRC_COLOR,V.ZERO,V.ONE);break;case _e:V.blendFuncSeparate(V.DST_COLOR,V.ONE_MINUS_SRC_ALPHA,V.ZERO,V.ONE);break;default:t("WebGLState: Invalid blending: ",_r);break}else switch(_r){case z:V.blendFuncSeparate(V.SRC_ALPHA,V.ONE_MINUS_SRC_ALPHA,V.ONE,V.ONE_MINUS_SRC_ALPHA);break;case ge:V.blendFuncSeparate(V.SRC_ALPHA,V.ONE,V.ONE,V.ONE);break;case xe:t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _e:t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:t("WebGLState: Invalid blending: ",_r);break}mr=null,lr=null,hr=null,tn=null,Qn.set(0,0,0),Tr=0,Xn=_r,Pr=Sa}return}if(ra=ra||Vr,ia=ia||Yr,pa=pa||Jr,Vr!==fr||ra!==xr)V.blendEquationSeparate(qa[Vr],qa[ra]),fr=Vr,xr=ra;if(Yr!==mr||Jr!==lr||ia!==hr||pa!==tn)V.blendFuncSeparate(Ya[Yr],Ya[Jr],Ya[ia],Ya[pa]),mr=Yr,lr=Jr,hr=ia,tn=pa;if(ta.equals(Qn)===!1||Da!==Tr)V.blendColor(ta.r,ta.g,ta.b,Da),Qn.copy(ta),Tr=Da;Xn=_r,Pr=!1}function oo(_r,Vr){_r.side===v?Pa(V.CULL_FACE):aa(V.CULL_FACE);let Yr=_r.side===g;if(Vr)Yr=!Yr;Va(Yr),_r.blending===z&&_r.transparent===!1?Ba(U):Ba(_r.blending,_r.blendEquation,_r.blendSrc,_r.blendDst,_r.blendEquationAlpha,_r.blendSrcAlpha,_r.blendDstAlpha,_r.blendColor,_r.blendAlpha,_r.premultipliedAlpha),It.setFunc(_r.depthFunc),It.setTest(_r.depthTest),It.setMask(_r.depthWrite),Xe.setMask(_r.colorWrite);let Jr=_r.stencilWrite;if(er.setTest(Jr),Jr)er.setMask(_r.stencilWriteMask),er.setFunc(_r.stencilFunc,_r.stencilRef,_r.stencilFuncMask),er.setOp(_r.stencilFail,_r.stencilZFail,_r.stencilZPass);no(_r.polygonOffset,_r.polygonOffsetFactor,_r.polygonOffsetUnits),_r.alphaToCoverage===!0?aa(V.SAMPLE_ALPHA_TO_COVERAGE):Pa(V.SAMPLE_ALPHA_TO_COVERAGE)}function Va(_r){if(Er!==_r){if(_r)V.frontFace(V.CW);else V.frontFace(V.CCW);Er=_r}}function Ka(_r){if(_r!==jn){if(aa(V.CULL_FACE),_r!==vr)if(_r===un)V.cullFace(V.BACK);else if(_r===Jn)V.cullFace(V.FRONT);else V.cullFace(V.FRONT_AND_BACK)}else Pa(V.CULL_FACE);vr=_r}function ro(_r){if(_r!==br){if(Mr)V.lineWidth(_r);br=_r}}function no(_r,Vr,Yr){if(_r){if(aa(V.POLYGON_OFFSET_FILL),wr!==Vr||Or!==Yr){if(wr=Vr,Or=Yr,It.getReversed())Vr=-Vr,Yr=-Yr;V.polygonOffset(Vr,Yr)}}else Pa(V.POLYGON_OFFSET_FILL)}function Kr(_r){if(_r)aa(V.SCISSOR_TEST);else Pa(V.SCISSOR_TEST)}function Sr(_r){if(_r===void 0)_r=V.TEXTURE0+zr-1;if(Wr!==_r)V.activeTexture(_r),Wr=_r}function xa(_r,Vr,Yr){if(Yr===void 0)if(Wr===null)Yr=V.TEXTURE0+zr-1;else Yr=Wr;let Jr=oa[Yr];if(Jr===void 0)Jr={type:void 0,texture:void 0},oa[Yr]=Jr;if(Jr.type!==_r||Jr.texture!==Vr){if(Wr!==Yr)V.activeTexture(Yr),Wr=Yr;V.bindTexture(_r,Vr||qr[_r]),Jr.type=_r,Jr.texture=Vr}}function ha(){let _r=oa[Wr];if(_r!==void 0&&_r.type!==void 0)V.bindTexture(_r.type,null),_r.type=void 0,_r.texture=void 0}function Ca(){try{V.compressedTexImage2D(...arguments)}catch(_r){t("WebGLState:",_r)}}function jr(){try{V.compressedTexImage3D(...arguments)}catch(_r){t("WebGLState:",_r)}}function Aa(){try{V.texSubImage2D(...arguments)}catch(_r){t("WebGLState:",_r)}}function fa(){try{V.texSubImage3D(...arguments)}catch(_r){t("WebGLState:",_r)}}function va(){try{V.compressedTexSubImage2D(...arguments)}catch(_r){t("WebGLState:",_r)}}function ea(){try{V.compressedTexSubImage3D(...arguments)}catch(_r){t("WebGLState:",_r)}}function or(){try{V.texStorage2D(...arguments)}catch(_r){t("WebGLState:",_r)}}function Kn(){try{V.texStorage3D(...arguments)}catch(_r){t("WebGLState:",_r)}}function Rr(){try{V.texImage2D(...arguments)}catch(_r){t("WebGLState:",_r)}}function kr(){try{V.texImage3D(...arguments)}catch(_r){t("WebGLState:",_r)}}function Hr(_r){if(nr[_r]!==void 0)return nr[_r];else return V.getParameter(_r)}function $r(_r,Vr){if(nr[_r]!==Vr)V.pixelStorei(_r,Vr),nr[_r]=Vr}function Zr(_r){if(Gr.equals(_r)===!1)V.scissor(_r.x,_r.y,_r.z,_r.w),Gr.copy(_r)}function Cr(_r){if(Xr.equals(_r)===!1)V.viewport(_r.x,_r.y,_r.z,_r.w),Xr.copy(_r)}function Dr(_r,Vr){let Yr=dr.get(Vr);if(Yr===void 0)Yr=new WeakMap,dr.set(Vr,Yr);let Jr=Yr.get(_r);if(Jr===void 0)Jr=V.getUniformBlockIndex(Vr,_r.name),V.uniformBlockBinding(Vr,Jr,Jr),Yr.set(_r,Jr)}function Qr(_r,Vr,Yr){let ra=dr.get(Vr).get(_r);if(pr[ra]!==Yr)V.bindBufferBase(V.UNIFORM_BUFFER,ra,Yr),pr[ra]=Yr}function ua(){V.disable(V.BLEND),V.disable(V.CULL_FACE),V.disable(V.DEPTH_TEST),V.disable(V.POLYGON_OFFSET_FILL),V.disable(V.SCISSOR_TEST),V.disable(V.STENCIL_TEST),V.disable(V.SAMPLE_ALPHA_TO_COVERAGE),V.blendEquation(V.FUNC_ADD),V.blendFunc(V.ONE,V.ZERO),V.blendFuncSeparate(V.ONE,V.ZERO,V.ONE,V.ZERO),V.blendColor(0,0,0,0),V.colorMask(!0,!0,!0,!0),V.clearColor(0,0,0,0),V.depthMask(!0),V.depthFunc(V.LESS),It.setReversed(!1),V.clearDepth(1),V.stencilMask(4294967295),V.stencilFunc(V.ALWAYS,0,4294967295),V.stencilOp(V.KEEP,V.KEEP,V.KEEP),V.clearStencil(0),V.cullFace(V.BACK),V.frontFace(V.CCW),V.polygonOffset(0,0),V.activeTexture(V.TEXTURE0),V.bindFramebuffer(V.FRAMEBUFFER,null),V.bindFramebuffer(V.DRAW_FRAMEBUFFER,null),V.bindFramebuffer(V.READ_FRAMEBUFFER,null),V.useProgram(null),V.lineWidth(1),V.scissor(0,0,V.canvas.width,V.canvas.height),V.viewport(0,0,V.canvas.width,V.canvas.height),V.pixelStorei(V.PACK_ALIGNMENT,4),V.pixelStorei(V.UNPACK_ALIGNMENT,4),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,!1),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),V.pixelStorei(V.UNPACK_COLORSPACE_CONVERSION_WEBGL,V.BROWSER_DEFAULT_WEBGL),V.pixelStorei(V.PACK_ROW_LENGTH,0),V.pixelStorei(V.PACK_SKIP_PIXELS,0),V.pixelStorei(V.PACK_SKIP_ROWS,0),V.pixelStorei(V.UNPACK_ROW_LENGTH,0),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,0),V.pixelStorei(V.UNPACK_SKIP_PIXELS,0),V.pixelStorei(V.UNPACK_SKIP_ROWS,0),V.pixelStorei(V.UNPACK_SKIP_IMAGES,0),ar={},nr={},Wr=null,oa={},rr={},pr={},sr=new WeakMap,ir=[],gr=null,Hn=!1,Xn=null,fr=null,mr=null,lr=null,xr=null,hr=null,tn=null,Qn=new i(0,0,0),Tr=0,Pr=!1,Er=null,vr=null,br=null,wr=null,Or=null,Gr.set(0,0,V.canvas.width,V.canvas.height),Xr.set(0,0,V.canvas.width,V.canvas.height),Xe.reset(),It.reset(),er.reset()}return{buffers:{color:Xe,depth:It,stencil:er},enable:aa,disable:Pa,bindFramebuffer:Ma,getBoundFramebuffer:Ta,drawBuffers:Ra,useProgram:ya,setBlending:Ba,setMaterial:oo,setFlipSided:Va,setCullFace:Ka,setLineWidth:ro,setPolygonOffset:no,setScissorTest:Kr,activeTexture:Sr,bindTexture:xa,unbindTexture:ha,compressedTexImage2D:Ca,compressedTexImage3D:jr,texImage2D:Rr,texImage3D:kr,pixelStorei:$r,getParameter:Hr,updateUBOMapping:Dr,uniformBlockBinding:Qr,texStorage2D:or,texStorage3D:Kn,texSubImage2D:Aa,texSubImage3D:fa,compressedTexSubImage2D:va,compressedTexSubImage3D:ea,scissor:Zr,viewport:Cr,reset:ua}}function fx(V,we,ne,Ge,Ye,Xe,It){let er=we.has("WEBGL_multisampled_render_to_texture")?we.get("WEBGL_multisampled_render_to_texture"):null,pr=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),dr=new n,ar=new WeakMap,nr=new Set,rr,sr=new WeakMap,ir=new Set,gr=new FinalizationRegistry((or)=>ir.delete(or)),Hn=!1;try{Hn=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(or){}function Xn(or,Kn){return Hn?new OffscreenCanvas(or,Kn):is("canvas")}function fr(or,Kn,Rr){let kr=1,Hr=ea(or);if(Hr.width>Rr||Hr.height>Rr)kr=Rr/Math.max(Hr.width,Hr.height);if(kr<1)if(typeof HTMLImageElement<"u"&&or instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&or instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&or instanceof ImageBitmap||typeof VideoFrame<"u"&&or instanceof VideoFrame){let $r=Math.floor(kr*Hr.width),Zr=Math.floor(kr*Hr.height);if(rr===void 0)rr=Xn($r,Zr);let Cr=Kn?Xn($r,Zr):rr;return Cr.width=$r,Cr.height=Zr,Cr.getContext("2d").drawImage(or,0,0,$r,Zr),s("WebGLRenderer: Texture has been resized from ("+Hr.width+"x"+Hr.height+") to ("+$r+"x"+Zr+")."),Cr}else{if("data"in or)s("WebGLRenderer: Image in DataTexture is too big ("+Hr.width+"x"+Hr.height+").");return or}return or}function mr(or){if(or.type===f&&(we.has("OES_texture_float_linear")===!1||we.has("EXT_color_buffer_float")===!1))return!1;return or.generateMipmaps}function lr(or){V.generateMipmap(or)}function xr(or){if(or.isWebGLCubeRenderTarget)return V.TEXTURE_CUBE_MAP;if(or.isWebGL3DRenderTarget)return V.TEXTURE_3D;if(or.isWebGLArrayRenderTarget||or.isCompressedArrayTexture)return V.TEXTURE_2D_ARRAY;return V.TEXTURE_2D}function hr(or,Kn,Rr,kr,Hr,$r=!1){if(or!==null){if(V[or]!==void 0)return V[or];s("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+or+"'")}let Zr;if(kr){if(Zr=we.get("EXT_texture_norm16"),!Zr)s("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Cr=Kn;if(Kn===V.RED){if(Rr===V.FLOAT)Cr=V.R32F;if(Rr===V.HALF_FLOAT)Cr=V.R16F;if(Rr===V.UNSIGNED_BYTE)Cr=V.R8;if(Rr===V.UNSIGNED_SHORT&&Zr)Cr=Zr.R16_EXT;if(Rr===V.SHORT&&Zr)Cr=Zr.R16_SNORM_EXT}if(Kn===V.RED_INTEGER){if(Rr===V.UNSIGNED_BYTE)Cr=V.R8UI;if(Rr===V.UNSIGNED_SHORT)Cr=V.R16UI;if(Rr===V.UNSIGNED_INT)Cr=V.R32UI;if(Rr===V.BYTE)Cr=V.R8I;if(Rr===V.SHORT)Cr=V.R16I;if(Rr===V.INT)Cr=V.R32I}if(Kn===V.RG){if(Rr===V.FLOAT)Cr=V.RG32F;if(Rr===V.HALF_FLOAT)Cr=V.RG16F;if(Rr===V.UNSIGNED_BYTE)Cr=V.RG8;if(Rr===V.UNSIGNED_SHORT&&Zr)Cr=Zr.RG16_EXT;if(Rr===V.SHORT&&Zr)Cr=Zr.RG16_SNORM_EXT}if(Kn===V.RG_INTEGER){if(Rr===V.UNSIGNED_BYTE)Cr=V.RG8UI;if(Rr===V.UNSIGNED_SHORT)Cr=V.RG16UI;if(Rr===V.UNSIGNED_INT)Cr=V.RG32UI;if(Rr===V.BYTE)Cr=V.RG8I;if(Rr===V.SHORT)Cr=V.RG16I;if(Rr===V.INT)Cr=V.RG32I}if(Kn===V.RGB_INTEGER){if(Rr===V.UNSIGNED_BYTE)Cr=V.RGB8UI;if(Rr===V.UNSIGNED_SHORT)Cr=V.RGB16UI;if(Rr===V.UNSIGNED_INT)Cr=V.RGB32UI;if(Rr===V.BYTE)Cr=V.RGB8I;if(Rr===V.SHORT)Cr=V.RGB16I;if(Rr===V.INT)Cr=V.RGB32I}if(Kn===V.RGBA_INTEGER){if(Rr===V.UNSIGNED_BYTE)Cr=V.RGBA8UI;if(Rr===V.UNSIGNED_SHORT)Cr=V.RGBA16UI;if(Rr===V.UNSIGNED_INT)Cr=V.RGBA32UI;if(Rr===V.BYTE)Cr=V.RGBA8I;if(Rr===V.SHORT)Cr=V.RGBA16I;if(Rr===V.INT)Cr=V.RGBA32I}if(Kn===V.RGB){if(Rr===V.UNSIGNED_SHORT&&Zr)Cr=Zr.RGB16_EXT;if(Rr===V.SHORT&&Zr)Cr=Zr.RGB16_SNORM_EXT;if(Rr===V.UNSIGNED_INT_5_9_9_9_REV)Cr=V.RGB9_E5;if(Rr===V.UNSIGNED_INT_10F_11F_11F_REV)Cr=V.R11F_G11F_B10F}if(Kn===V.RGBA){let Dr=$r?Qt:a.getTransfer(Hr);if(Rr===V.FLOAT)Cr=V.RGBA32F;if(Rr===V.HALF_FLOAT)Cr=V.RGBA16F;if(Rr===V.UNSIGNED_BYTE)Cr=Dr===r?V.SRGB8_ALPHA8:V.RGBA8;if(Rr===V.UNSIGNED_SHORT&&Zr)Cr=Zr.RGBA16_EXT;if(Rr===V.SHORT&&Zr)Cr=Zr.RGBA16_SNORM_EXT;if(Rr===V.UNSIGNED_SHORT_4_4_4_4)Cr=V.RGBA4;if(Rr===V.UNSIGNED_SHORT_5_5_5_1)Cr=V.RGB5_A1}if(Cr===V.R16F||Cr===V.R32F||Cr===V.RG16F||Cr===V.RG32F||Cr===V.RGBA16F||Cr===V.RGBA32F)we.get("EXT_color_buffer_float");return Cr}function tn(or,Kn){let Rr;if(or){if(Kn===null||Kn===m||Kn===I)Rr=V.DEPTH24_STENCIL8;else if(Kn===f)Rr=V.DEPTH32F_STENCIL8;else if(Kn===Y)Rr=V.DEPTH24_STENCIL8,s("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(Kn===null||Kn===m||Kn===I)Rr=V.DEPTH_COMPONENT24;else if(Kn===f)Rr=V.DEPTH_COMPONENT32F;else if(Kn===Y)Rr=V.DEPTH_COMPONENT16;return Rr}function Qn(or,Kn){if(mr(or)===!0||or.isFramebufferTexture&&or.minFilter!==p&&or.minFilter!==x)return Math.log2(Math.max(Kn.width,Kn.height))+1;else if(or.mipmaps.length>0)return or.mipmaps.length;else if(or.isCompressedTexture&&Array.isArray(or.image))return Kn.mipmaps.length;else return 1}function Tr(or){let Kn=new WeakRef(or);Ge.get(or).__ref=Kn,ir.add(Kn),gr.register(or,Kn,Kn)}function Pr(or){let Kn=Ge.get(or).__ref;if(Kn===void 0)return;ir.delete(Kn),gr.unregister(Kn)}function Er(or){br(or.target)}function vr(or){wr(or.target)}function br(or){if(or.removeEventListener("dispose",Er),Pr(or),zr(or),or.isVideoTexture)ar.delete(or);if(or.isHTMLTexture)nr.delete(or)}function wr(or){or.removeEventListener("dispose",vr),Pr(or),Ir(or)}function Or(){for(let or of ir){let Kn=or.deref();if(Kn===void 0)continue;if(Kn.isRenderTarget===!0)wr(Kn);else br(Kn)}ir.clear(),nr.clear()}function zr(or){let Kn=Ge.get(or);if(Kn.__webglInit===void 0)return;let Rr=or.source,kr=sr.get(Rr);if(kr){let Hr=kr[Kn.__cacheKey];if(Hr.usedTimes--,Hr.usedTimes===0)Mr(or);if(Object.keys(kr).length===0)sr.delete(Rr)}Ge.remove(or)}function Mr(or){let Kn=Ge.get(or);V.deleteTexture(Kn.__webglTexture);let Rr=or.source,kr=sr.get(Rr);delete kr[Kn.__cacheKey],It.memory.textures--}function Ir(or){let Kn=Ge.get(or);if(Kn.__depthDisposeCallback)Kn.__depthDisposeCallback();let Rr=or.depthTexture;if(Rr&&Rr.renderTarget===or)br(Rr);if(or.isWebGLCubeRenderTarget)for(let Hr=0;Hr<6;Hr++){if(Array.isArray(Kn.__webglFramebuffer[Hr]))for(let $r=0;$r<Kn.__webglFramebuffer[Hr].length;$r++)V.deleteFramebuffer(Kn.__webglFramebuffer[Hr][$r]);else V.deleteFramebuffer(Kn.__webglFramebuffer[Hr]);if(Kn.__webglDepthbuffer)V.deleteRenderbuffer(Kn.__webglDepthbuffer[Hr])}else{if(Array.isArray(Kn.__webglFramebuffer))for(let Hr=0;Hr<Kn.__webglFramebuffer.length;Hr++)V.deleteFramebuffer(Kn.__webglFramebuffer[Hr]);else V.deleteFramebuffer(Kn.__webglFramebuffer);if(Kn.__webglDepthbuffer)V.deleteRenderbuffer(Kn.__webglDepthbuffer);if(Kn.__webglMultisampledFramebuffer)V.deleteFramebuffer(Kn.__webglMultisampledFramebuffer);if(Kn.__webglColorRenderbuffer){for(let Hr=0;Hr<Kn.__webglColorRenderbuffer.length;Hr++)if(Kn.__webglColorRenderbuffer[Hr])V.deleteRenderbuffer(Kn.__webglColorRenderbuffer[Hr])}if(Kn.__webglDepthRenderbuffer)V.deleteRenderbuffer(Kn.__webglDepthRenderbuffer)}let kr=or.textures;for(let Hr=0,$r=kr.length;Hr<$r;Hr++){let Zr=Ge.get(kr[Hr]);if(Zr.__webglTexture)V.deleteTexture(Zr.__webglTexture),It.memory.textures--;Ge.remove(kr[Hr])}Ge.remove(or)}let Lr=0;function Wr(){Lr=0}function oa(){return Lr}function na(or){Lr=or}function Br(){let or=Lr;if(or>=Ye.maxTextures)s("WebGLTextures: Trying to use "+(or+1)+" texture units while this GPU supports only "+Ye.maxTextures);return Lr+=1,or}function Gr(or){let Kn=[];return Kn.push(or.wrapS),Kn.push(or.wrapT),Kn.push(or.wrapR||0),Kn.push(or.magFilter),Kn.push(or.minFilter),Kn.push(or.anisotropy),Kn.push(or.internalFormat),Kn.push(or.format),Kn.push(or.type),Kn.push(or.generateMipmaps),Kn.push(or.mipmapsAutoUpdate),Kn.push(or.premultiplyAlpha),Kn.push(or.flipY),Kn.push(or.unpackAlignment),Kn.push(or.colorSpace),Kn.join()}function Xr(or,Kn){let Rr=Ge.get(or);if(or.isVideoTexture)fa(or);if(or.isRenderTargetTexture===!1&&or.isExternalTexture!==!0&&or.version>0&&Rr.__version!==or.version){let kr=or.image;if(kr===null)s("WebGLRenderer: Texture marked for update but no image data found.");else if(kr.complete===!1)s("WebGLRenderer: Texture marked for update but image is incomplete");else{Ba(Rr,or,Kn);return}}else if(or.isExternalTexture)Rr.__webglTexture=or.sourceTexture?or.sourceTexture:null;ne.bindTexture(V.TEXTURE_2D,Rr.__webglTexture,V.TEXTURE0+Kn)}function Nr(or,Kn){let Rr=Ge.get(or);if(or.isRenderTargetTexture===!1&&or.version>0&&Rr.__version!==or.version){Ba(Rr,or,Kn);return}else if(or.isExternalTexture)Rr.__webglTexture=or.sourceTexture?or.sourceTexture:null;ne.bindTexture(V.TEXTURE_2D_ARRAY,Rr.__webglTexture,V.TEXTURE0+Kn)}function qr(or,Kn){let Rr=Ge.get(or);if(or.isRenderTargetTexture===!1&&or.version>0&&Rr.__version!==or.version){Ba(Rr,or,Kn);return}ne.bindTexture(V.TEXTURE_3D,Rr.__webglTexture,V.TEXTURE0+Kn)}function aa(or,Kn){let Rr=Ge.get(or);if(or.version>0&&Rr.__version!==or.version){oo(Rr,or,Kn);return}ne.bindTexture(V.TEXTURE_CUBE_MAP,Rr.__webglTexture,V.TEXTURE0+Kn)}let Pa={[nt]:V.REPEAT,[oe]:V.CLAMP_TO_EDGE,[st]:V.MIRRORED_REPEAT},Ma={[p]:V.NEAREST,[Re]:V.NEAREST_MIPMAP_NEAREST,[Se]:V.NEAREST_MIPMAP_LINEAR,[x]:V.LINEAR,[Ht]:V.LINEAR_MIPMAP_NEAREST,[H]:V.LINEAR_MIPMAP_LINEAR},Ta={[Gn]:V.NEVER,[en]:V.ALWAYS,[Ft]:V.LESS,[Ae]:V.LEQUAL,[Vn]:V.EQUAL,[ue]:V.GEQUAL,[$e]:V.GREATER,[zn]:V.NOTEQUAL};function Ra(or,Kn){let{magFilter:Rr,minFilter:kr}=Kn;if(Kn.type===f&&Kn.format!==N&&Kn.format!==M&&we.has("OES_texture_float_linear")===!1){if(Rr!==p||kr!==p&&kr!==Re)c("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");Rr=p,kr=kr!==p&&kr!==x&&Kn.mipmaps.length>0?Re:p}if(V.texParameteri(or,V.TEXTURE_WRAP_S,Pa[Kn.wrapS]),V.texParameteri(or,V.TEXTURE_WRAP_T,Pa[Kn.wrapT]),or===V.TEXTURE_3D||or===V.TEXTURE_2D_ARRAY)V.texParameteri(or,V.TEXTURE_WRAP_R,Pa[Kn.wrapR]);if(V.texParameteri(or,V.TEXTURE_MAG_FILTER,Ma[Rr]),V.texParameteri(or,V.TEXTURE_MIN_FILTER,Ma[kr]),Kn.compareFunction)V.texParameteri(or,V.TEXTURE_COMPARE_MODE,V.COMPARE_REF_TO_TEXTURE),V.texParameteri(or,V.TEXTURE_COMPARE_FUNC,Ta[Kn.compareFunction]);if(we.has("EXT_texture_filter_anisotropic")===!0){if(Kn.magFilter===p)return;if(Kn.minFilter!==Se&&Kn.minFilter!==H)return;if(Kn.type===f&&we.has("OES_texture_float_linear")===!1)return;if(Kn.anisotropy>1||Ge.get(Kn).__currentAnisotropy){let Hr=we.get("EXT_texture_filter_anisotropic");V.texParameterf(or,Hr.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(Kn.anisotropy,Ye.getMaxAnisotropy())),Ge.get(Kn).__currentAnisotropy=Kn.anisotropy}}}function ya(or,Kn){let Rr=!1;if(or.__webglInit===void 0)or.__webglInit=!0,Kn.addEventListener("dispose",Er),Tr(Kn);let kr=Kn.source,Hr=sr.get(kr);if(Hr===void 0)Hr={},sr.set(kr,Hr);let $r=Gr(Kn);if($r!==or.__cacheKey){if(Hr[$r]===void 0)Hr[$r]={texture:V.createTexture(),usedTimes:0},It.memory.textures++,Rr=!0;Hr[$r].usedTimes++;let Zr=Hr[or.__cacheKey];if(Zr!==void 0){if(Hr[or.__cacheKey].usedTimes--,Zr.usedTimes===0)Mr(Kn)}or.__cacheKey=$r,or.__webglTexture=Hr[$r].texture}return Rr}function qa(or,Kn,Rr){return Math.floor(Math.floor(or/Rr)/Kn)}function Ya(or,Kn,Rr,kr){let $r=or.updateRanges;if($r.length===0)ne.texSubImage2D(V.TEXTURE_2D,0,0,0,Kn.width,Kn.height,Rr,kr,Kn.data);else{$r.sort((ua,_r)=>ua.start-_r.start);let Zr=0;for(let ua=1;ua<$r.length;ua++){let _r=$r[Zr],Vr=$r[ua],Yr=_r.start+_r.count,Jr=qa(Vr.start,Kn.width,4),ra=qa(_r.start,Kn.width,4);if(Vr.start<=Yr+1&&Jr===ra&&qa(Vr.start+Vr.count-1,Kn.width,4)===Jr)_r.count=Math.max(_r.count,Vr.start+Vr.count-_r.start);else++Zr,$r[Zr]=Vr}$r.length=Zr+1;let Cr=ne.getParameter(V.UNPACK_ROW_LENGTH),Dr=ne.getParameter(V.UNPACK_SKIP_PIXELS),Qr=ne.getParameter(V.UNPACK_SKIP_ROWS);ne.pixelStorei(V.UNPACK_ROW_LENGTH,Kn.width);for(let ua=0,_r=$r.length;ua<_r;ua++){let Vr=$r[ua],Yr=Math.floor(Vr.start/4),Jr=Math.ceil(Vr.count/4),ra=Yr%Kn.width,ia=Math.floor(Yr/Kn.width),pa=Jr,ta=1;ne.pixelStorei(V.UNPACK_SKIP_PIXELS,ra),ne.pixelStorei(V.UNPACK_SKIP_ROWS,ia),ne.texSubImage2D(V.TEXTURE_2D,0,ra,ia,pa,1,Rr,kr,Kn.data)}or.clearUpdateRanges(),ne.pixelStorei(V.UNPACK_ROW_LENGTH,Cr),ne.pixelStorei(V.UNPACK_SKIP_PIXELS,Dr),ne.pixelStorei(V.UNPACK_SKIP_ROWS,Qr)}}function Ba(or,Kn,Rr){let kr=V.TEXTURE_2D;if(Kn.isDataArrayTexture||Kn.isCompressedArrayTexture)kr=V.TEXTURE_2D_ARRAY;if(Kn.isData3DTexture)kr=V.TEXTURE_3D;let Hr=ya(or,Kn),$r=Kn.source;ne.bindTexture(kr,or.__webglTexture,V.TEXTURE0+Rr);let Zr=Ge.get($r);if($r.version!==Zr.__version||Hr===!0){if(ne.activeTexture(V.TEXTURE0+Rr),(typeof ImageBitmap<"u"&&Kn.image instanceof ImageBitmap)===!1){let ta=a.getPrimaries(a.workingColorSpace),Da=Kn.colorSpace===K?null:a.getPrimaries(Kn.colorSpace),Sa=Kn.colorSpace===K||ta===Da?V.NONE:V.BROWSER_DEFAULT_WEBGL;ne.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Kn.flipY),ne.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Kn.premultiplyAlpha),ne.pixelStorei(V.UNPACK_COLORSPACE_CONVERSION_WEBGL,Sa)}ne.pixelStorei(V.UNPACK_ALIGNMENT,Kn.unpackAlignment);let Dr=fr(Kn.image,!1,Ye.maxTextureSize);Dr=va(Kn,Dr);let Qr=Xe.convert(Kn.format,Kn.colorSpace),ua=Xe.convert(Kn.type),_r=hr(Kn.internalFormat,Qr,ua,Kn.normalized,Kn.colorSpace,Kn.isVideoTexture);Ra(kr,Kn);let Vr,Yr=Kn.mipmaps,Jr=Kn.isVideoTexture!==!0,ra=Zr.__version===void 0||Hr===!0,ia=$r.dataReady,pa=Qn(Kn,Dr);if(Kn.isDepthTexture){if(_r=tn(Kn.format===M,Kn.type),ra)if(Jr)ne.texStorage2D(V.TEXTURE_2D,1,_r,Dr.width,Dr.height);else ne.texImage2D(V.TEXTURE_2D,0,_r,Dr.width,Dr.height,0,Qr,ua,null)}else if(Kn.isDataTexture)if(Yr.length>0){if(Jr&&ra)ne.texStorage2D(V.TEXTURE_2D,pa,_r,Yr[0].width,Yr[0].height);for(let ta=0,Da=Yr.length;ta<Da;ta++)if(Vr=Yr[ta],Jr){if(ia)ne.texSubImage2D(V.TEXTURE_2D,ta,0,0,Vr.width,Vr.height,Qr,ua,Vr.data)}else ne.texImage2D(V.TEXTURE_2D,ta,_r,Vr.width,Vr.height,0,Qr,ua,Vr.data);Kn.generateMipmaps=!1}else if(Jr){if(ra)ne.texStorage2D(V.TEXTURE_2D,pa,_r,Dr.width,Dr.height);if(ia)Ya(Kn,Dr,Qr,ua)}else ne.texImage2D(V.TEXTURE_2D,0,_r,Dr.width,Dr.height,0,Qr,ua,Dr.data);else if(Kn.isCompressedTexture)if(Kn.isCompressedArrayTexture){if(Jr&&ra)ne.texStorage3D(V.TEXTURE_2D_ARRAY,pa,_r,Yr[0].width,Yr[0].height,Dr.depth);for(let ta=0,Da=Yr.length;ta<Da;ta++)if(Vr=Yr[ta],Kn.format!==w)if(Qr!==null)if(Jr){if(ia)if(Kn.layerUpdates.size>0){let Sa=Gt(Vr.width,Vr.height,Kn.format,Kn.type);for(let da of Kn.layerUpdates){let wa=Vr.data.subarray(da*Sa/Vr.data.BYTES_PER_ELEMENT,(da+1)*Sa/Vr.data.BYTES_PER_ELEMENT);ne.compressedTexSubImage3D(V.TEXTURE_2D_ARRAY,ta,0,0,da,Vr.width,Vr.height,1,Qr,wa)}}else ne.compressedTexSubImage3D(V.TEXTURE_2D_ARRAY,ta,0,0,0,Vr.width,Vr.height,Dr.depth,Qr,Vr.data)}else ne.compressedTexImage3D(V.TEXTURE_2D_ARRAY,ta,_r,Vr.width,Vr.height,Dr.depth,0,Vr.data,0,0);else s("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Jr){if(ia)ne.texSubImage3D(V.TEXTURE_2D_ARRAY,ta,0,0,0,Vr.width,Vr.height,Dr.depth,Qr,ua,Vr.data)}else ne.texImage3D(V.TEXTURE_2D_ARRAY,ta,_r,Vr.width,Vr.height,Dr.depth,0,Qr,ua,Vr.data);if(Kn.layerUpdates.size>0)Kn.clearLayerUpdates()}else{if(Jr&&ra)ne.texStorage2D(V.TEXTURE_2D,pa,_r,Yr[0].width,Yr[0].height);for(let ta=0,Da=Yr.length;ta<Da;ta++)if(Vr=Yr[ta],Kn.format!==w)if(Qr!==null)if(Jr){if(ia)ne.compressedTexSubImage2D(V.TEXTURE_2D,ta,0,0,Vr.width,Vr.height,Qr,Vr.data)}else ne.compressedTexImage2D(V.TEXTURE_2D,ta,_r,Vr.width,Vr.height,0,Vr.data);else s("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Jr){if(ia)ne.texSubImage2D(V.TEXTURE_2D,ta,0,0,Vr.width,Vr.height,Qr,ua,Vr.data)}else ne.texImage2D(V.TEXTURE_2D,ta,_r,Vr.width,Vr.height,0,Qr,ua,Vr.data)}else if(Kn.isDataArrayTexture)if(Jr){if(ra)ne.texStorage3D(V.TEXTURE_2D_ARRAY,pa,_r,Dr.width,Dr.height,Dr.depth);if(ia)if(Kn.layerUpdates.size>0){let ta=Gt(Dr.width,Dr.height,Kn.format,Kn.type);for(let Da of Kn.layerUpdates){let Sa=Dr.data.subarray(Da*ta/Dr.data.BYTES_PER_ELEMENT,(Da+1)*ta/Dr.data.BYTES_PER_ELEMENT);ne.texSubImage3D(V.TEXTURE_2D_ARRAY,0,0,0,Da,Dr.width,Dr.height,1,Qr,ua,Sa)}Kn.clearLayerUpdates()}else ne.texSubImage3D(V.TEXTURE_2D_ARRAY,0,0,0,0,Dr.width,Dr.height,Dr.depth,Qr,ua,Dr.data)}else ne.texImage3D(V.TEXTURE_2D_ARRAY,0,_r,Dr.width,Dr.height,Dr.depth,0,Qr,ua,Dr.data);else if(Kn.isData3DTexture)if(Jr){if(ra)ne.texStorage3D(V.TEXTURE_3D,pa,_r,Dr.width,Dr.height,Dr.depth);if(ia)ne.texSubImage3D(V.TEXTURE_3D,0,0,0,0,Dr.width,Dr.height,Dr.depth,Qr,ua,Dr.data)}else ne.texImage3D(V.TEXTURE_3D,0,_r,Dr.width,Dr.height,Dr.depth,0,Qr,ua,Dr.data);else if(Kn.isFramebufferTexture){if(ra)if(Jr)ne.texStorage2D(V.TEXTURE_2D,pa,_r,Dr.width,Dr.height);else{let ta=Dr.width,Da=Dr.height;for(let Sa=0;Sa<pa;Sa++)ne.texImage2D(V.TEXTURE_2D,Sa,_r,ta,Da,0,Qr,ua,null),ta>>=1,Da>>=1}}else if(Kn.isHTMLTexture){if(typeof V.texElementSubImage2D==="function"){let ta=V.canvas;if(ta.getAttribute("content")!=="drawable")ta.setAttribute("content","drawable");if(!Dr.hasAttribute("drawable"))Dr.setAttribute("drawable","");if(Dr.parentNode!==ta){ta.appendChild(Dr),nr.add(Kn),ta.onpaint=(wa)=>{let Wa=wa.changedElements;for(let mo of nr)if(Wa.includes(mo.image))mo.needsUpdate=!0},ta.requestPaint();return}let Da;try{Da=ta.getElementImageDefaultSize(Dr)}catch(wa){if(wa.name!=="InvalidStateError")throw wa;ta.requestPaint();return}let Sa=Math.ceil(Da.width),da=Math.ceil(Da.height);if(Sa===0||da===0)return;if(ra||or.__width!==Sa||or.__height!==da)ne.texImage2D(V.TEXTURE_2D,0,V.RGBA8,Sa,da,0,V.RGBA,V.UNSIGNED_BYTE,null),or.__width=Sa,or.__height=da;V.texElementSubImage2D(V.TEXTURE_2D,0,0,0,Dr,{width:Sa,height:da}),V.texParameteri(V.TEXTURE_2D,V.TEXTURE_MIN_FILTER,V.LINEAR),V.texParameteri(V.TEXTURE_2D,V.TEXTURE_WRAP_S,V.CLAMP_TO_EDGE),V.texParameteri(V.TEXTURE_2D,V.TEXTURE_WRAP_T,V.CLAMP_TO_EDGE)}}else if(Yr.length>0){if(Jr&&ra){let ta=ea(Yr[0]);ne.texStorage2D(V.TEXTURE_2D,pa,_r,ta.width,ta.height)}for(let ta=0,Da=Yr.length;ta<Da;ta++)if(Vr=Yr[ta],Jr){if(ia)ne.texSubImage2D(V.TEXTURE_2D,ta,0,0,Qr,ua,Vr)}else ne.texImage2D(V.TEXTURE_2D,ta,_r,Qr,ua,Vr);Kn.generateMipmaps=!1}else if(Jr){if(ra){let ta=ea(Dr);ne.texStorage2D(V.TEXTURE_2D,pa,_r,ta.width,ta.height)}if(ia)ne.texSubImage2D(V.TEXTURE_2D,0,0,0,Qr,ua,Dr)}else ne.texImage2D(V.TEXTURE_2D,0,_r,Qr,ua,Dr);if(mr(Kn)&&Kn.mipmapsAutoUpdate===!0)lr(kr);if(Zr.__version=$r.version,Kn.onUpdate)Kn.onUpdate(Kn)}or.__version=Kn.version}function oo(or,Kn,Rr){if(Kn.image.length!==6)return;let kr=ya(or,Kn),Hr=Kn.source;ne.bindTexture(V.TEXTURE_CUBE_MAP,or.__webglTexture,V.TEXTURE0+Rr);let $r=Ge.get(Hr);if(Hr.version!==$r.__version||kr===!0){ne.activeTexture(V.TEXTURE0+Rr);let Zr=a.getPrimaries(a.workingColorSpace),Cr=Kn.colorSpace===K?null:a.getPrimaries(Kn.colorSpace),Dr=Kn.colorSpace===K||Zr===Cr?V.NONE:V.BROWSER_DEFAULT_WEBGL;ne.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Kn.flipY),ne.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Kn.premultiplyAlpha),ne.pixelStorei(V.UNPACK_ALIGNMENT,Kn.unpackAlignment),ne.pixelStorei(V.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dr);let Qr=Kn.isCompressedTexture||Kn.image[0].isCompressedTexture,ua=Kn.image[0]&&Kn.image[0].isDataTexture,_r=[];for(let da=0;da<6;da++){if(!Qr&&!ua)_r[da]=fr(Kn.image[da],!0,Ye.maxCubemapSize);else _r[da]=ua?Kn.image[da].image:Kn.image[da];_r[da]=va(Kn,_r[da])}let Vr=_r[0],Yr=Xe.convert(Kn.format,Kn.colorSpace),Jr=Xe.convert(Kn.type),ra=hr(Kn.internalFormat,Yr,Jr,Kn.normalized,Kn.colorSpace),ia=Kn.isVideoTexture!==!0,pa=$r.__version===void 0||kr===!0,ta=Hr.dataReady,Da=Qn(Kn,Vr);Ra(V.TEXTURE_CUBE_MAP,Kn);let Sa;if(Kn.isDepthTexture){if(ra=tn(Kn.format===M,Kn.type),pa)if(ia)ne.texStorage2D(V.TEXTURE_CUBE_MAP,1,ra,Vr.width,Vr.height);else for(let da=0;da<6;da++)ne.texImage2D(V.TEXTURE_CUBE_MAP_POSITIVE_X+da,0,ra,Vr.width,Vr.height,0,Yr,Jr,null)}else if(Qr){if(ia&&pa)ne.texStorage2D(V.TEXTURE_CUBE_MAP,Da,ra,Vr.width,Vr.height);for(let da=0;da<6;da++){Sa=_r[da].mipmaps;for(let wa=0;wa<Sa.length;wa++){let Wa=Sa[wa];if(Kn.format!==w)if(Yr!==null)if(ia){if(ta)ne.compressedTexSubImage2D(V.TEXTURE_CUBE_MAP_POSITIVE_X+da,wa,0,0,Wa.width,Wa.height,Yr,Wa.data)}else ne.compressedTexImage2D(V.TEXTURE_CUBE_MAP_POSITIVE_X+da,wa,ra,Wa.width,Wa.height,0,Wa.data);else s("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(ia){if(ta)ne.texSubImage2D(V.TEXTURE_CUBE_MAP_POSITIVE_X+da,wa,0,0,Wa.width,Wa.height,Yr,Jr,Wa.data)}else ne.texImage2D(V.TEXTURE_CUBE_MAP_POSITIVE_X+da,wa,ra,Wa.width,Wa.height,0,Yr,Jr,Wa.data)}}}else{if(Sa=Kn.mipmaps,ia&&pa){if(Sa.length>0)Da++;let da=ea(_r[0]);ne.texStorage2D(V.TEXTURE_CUBE_MAP,Da,ra,da.width,da.height)}for(let da=0;da<6;da++)if(ua){if(ia){if(ta)ne.texSubImage2D(V.TEXTURE_CUBE_MAP_POSITIVE_X+da,0,0,0,_r[da].width,_r[da].height,Yr,Jr,_r[da].data)}else ne.texImage2D(V.TEXTURE_CUBE_MAP_POSITIVE_X+da,0,ra,_r[da].width,_r[da].height,0,Yr,Jr,_r[da].data);for(let wa=0;wa<Sa.length;wa++){let mo=Sa[wa].image[da].image;if(ia){if(ta)ne.texSubImage2D(V.TEXTURE_CUBE_MAP_POSITIVE_X+da,wa+1,0,0,mo.width,mo.height,Yr,Jr,mo.data)}else ne.texImage2D(V.TEXTURE_CUBE_MAP_POSITIVE_X+da,wa+1,ra,mo.width,mo.height,0,Yr,Jr,mo.data)}}else{if(ia){if(ta)ne.texSubImage2D(V.TEXTURE_CUBE_MAP_POSITIVE_X+da,0,0,0,Yr,Jr,_r[da])}else ne.texImage2D(V.TEXTURE_CUBE_MAP_POSITIVE_X+da,0,ra,Yr,Jr,_r[da]);for(let wa=0;wa<Sa.length;wa++){let Wa=Sa[wa];if(ia){if(ta)ne.texSubImage2D(V.TEXTURE_CUBE_MAP_POSITIVE_X+da,wa+1,0,0,Yr,Jr,Wa.image[da])}else ne.texImage2D(V.TEXTURE_CUBE_MAP_POSITIVE_X+da,wa+1,ra,Yr,Jr,Wa.image[da])}}}if(mr(Kn)&&Kn.mipmapsAutoUpdate===!0)lr(V.TEXTURE_CUBE_MAP);if($r.__version=Hr.version,Kn.onUpdate)Kn.onUpdate(Kn)}or.__version=Kn.version}function Va(or,Kn,Rr,kr,Hr,$r){let Zr=Xe.convert(Rr.format,Rr.colorSpace),Cr=Xe.convert(Rr.type),Dr=hr(Rr.internalFormat,Zr,Cr,Rr.normalized,Rr.colorSpace),Qr=Ge.get(Kn),ua=Ge.get(Rr);if(ua.__renderTarget=Kn,!Qr.__hasExternalTextures){let _r=Math.max(1,Kn.width>>$r),Vr=Math.max(1,Kn.height>>$r);if(Hr===V.TEXTURE_3D||Hr===V.TEXTURE_2D_ARRAY)ne.texImage3D(Hr,$r,Dr,_r,Vr,Kn.depth,0,Zr,Cr,null);else ne.texImage2D(Hr,$r,Dr,_r,Vr,0,Zr,Cr,null)}if(ne.bindFramebuffer(V.FRAMEBUFFER,or),Aa(Kn))er.framebufferTexture2DMultisampleEXT(V.FRAMEBUFFER,kr,Hr,ua.__webglTexture,0,jr(Kn));else if(Hr===V.TEXTURE_2D||Hr>=V.TEXTURE_CUBE_MAP_POSITIVE_X&&Hr<=V.TEXTURE_CUBE_MAP_NEGATIVE_Z)V.framebufferTexture2D(V.FRAMEBUFFER,kr,Hr,ua.__webglTexture,$r);ne.bindFramebuffer(V.FRAMEBUFFER,null)}function Ka(or,Kn,Rr){if(V.bindRenderbuffer(V.RENDERBUFFER,or),Kn.depthBuffer){let kr=Kn.depthTexture,Hr=kr&&kr.isDepthTexture?kr.type:null,$r=tn(Kn.stencilBuffer,Hr),Zr=Kn.stencilBuffer?V.DEPTH_STENCIL_ATTACHMENT:V.DEPTH_ATTACHMENT;if(Aa(Kn))er.renderbufferStorageMultisampleEXT(V.RENDERBUFFER,jr(Kn),$r,Kn.width,Kn.height);else if(Rr)V.renderbufferStorageMultisample(V.RENDERBUFFER,jr(Kn),$r,Kn.width,Kn.height);else V.renderbufferStorage(V.RENDERBUFFER,$r,Kn.width,Kn.height);V.framebufferRenderbuffer(V.FRAMEBUFFER,Zr,V.RENDERBUFFER,or)}else{let kr=Kn.textures;for(let Hr=0;Hr<kr.length;Hr++){let $r=kr[Hr],Zr=Xe.convert($r.format,$r.colorSpace),Cr=Xe.convert($r.type),Dr=hr($r.internalFormat,Zr,Cr,$r.normalized,$r.colorSpace);if(Aa(Kn))er.renderbufferStorageMultisampleEXT(V.RENDERBUFFER,jr(Kn),Dr,Kn.width,Kn.height);else if(Rr)V.renderbufferStorageMultisample(V.RENDERBUFFER,jr(Kn),Dr,Kn.width,Kn.height);else V.renderbufferStorage(V.RENDERBUFFER,Dr,Kn.width,Kn.height)}}V.bindRenderbuffer(V.RENDERBUFFER,null)}function ro(or,Kn,Rr){let kr=Kn.isWebGLCubeRenderTarget===!0;if(ne.bindFramebuffer(V.FRAMEBUFFER,or),!(Kn.depthTexture&&Kn.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Hr=Ge.get(Kn.depthTexture);Hr.__renderTarget=Kn;let $r=kr?Kn.depthTexture.image[0]:Kn.depthTexture.image;if(!Hr.__webglTexture||$r.width!==Kn.width||$r.height!==Kn.height)$r.width=Kn.width,$r.height=Kn.height,Kn.depthTexture.needsUpdate=!0;if(kr)aa(Kn.depthTexture,0);else Xr(Kn.depthTexture,0);let Zr=Hr.__webglTexture,Cr=jr(Kn),Dr=kr?V.TEXTURE_CUBE_MAP_POSITIVE_X+Rr:V.TEXTURE_2D,Qr=Kn.depthTexture.format===M?V.DEPTH_STENCIL_ATTACHMENT:V.DEPTH_ATTACHMENT;if(Kn.depthTexture.format===N)if(Aa(Kn))er.framebufferTexture2DMultisampleEXT(V.FRAMEBUFFER,Qr,Dr,Zr,0,Cr);else V.framebufferTexture2D(V.FRAMEBUFFER,Qr,Dr,Zr,0);else if(Kn.depthTexture.format===M)if(Aa(Kn))er.framebufferTexture2DMultisampleEXT(V.FRAMEBUFFER,Qr,Dr,Zr,0,Cr);else V.framebufferTexture2D(V.FRAMEBUFFER,Qr,Dr,Zr,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function no(or){let Kn=Ge.get(or),Rr=or.isWebGLCubeRenderTarget===!0;if(Kn.__boundDepthTexture!==or.depthTexture){let kr=or.depthTexture;if(Kn.__depthDisposeCallback)Kn.__depthDisposeCallback();if(kr){let Hr=()=>{delete Kn.__boundDepthTexture,delete Kn.__depthDisposeCallback,kr.removeEventListener("dispose",Hr)};kr.addEventListener("dispose",Hr),Kn.__depthDisposeCallback=Hr}Kn.__boundDepthTexture=kr}if(or.depthTexture&&!Kn.__autoAllocateDepthBuffer)if(Rr)for(let kr=0;kr<6;kr++)ro(Kn.__webglFramebuffer[kr],or,kr);else if(or.texture.mipmaps.length>0)ro(Kn.__webglFramebuffer[0],or,0);else ro(Kn.__webglFramebuffer,or,0);else if(Rr){Kn.__webglDepthbuffer=[];for(let kr=0;kr<6;kr++)if(ne.bindFramebuffer(V.FRAMEBUFFER,Kn.__webglFramebuffer[kr]),Kn.__webglDepthbuffer[kr]===void 0)Kn.__webglDepthbuffer[kr]=V.createRenderbuffer(),Ka(Kn.__webglDepthbuffer[kr],or,!1);else{let Hr=or.stencilBuffer?V.DEPTH_STENCIL_ATTACHMENT:V.DEPTH_ATTACHMENT,$r=Kn.__webglDepthbuffer[kr];V.bindRenderbuffer(V.RENDERBUFFER,$r),V.framebufferRenderbuffer(V.FRAMEBUFFER,Hr,V.RENDERBUFFER,$r)}}else{if(or.texture.mipmaps.length>0)ne.bindFramebuffer(V.FRAMEBUFFER,Kn.__webglFramebuffer[0]);else ne.bindFramebuffer(V.FRAMEBUFFER,Kn.__webglFramebuffer);if(Kn.__webglDepthbuffer===void 0)Kn.__webglDepthbuffer=V.createRenderbuffer(),Ka(Kn.__webglDepthbuffer,or,!1);else{let Hr=or.stencilBuffer?V.DEPTH_STENCIL_ATTACHMENT:V.DEPTH_ATTACHMENT,$r=Kn.__webglDepthbuffer;V.bindRenderbuffer(V.RENDERBUFFER,$r),V.framebufferRenderbuffer(V.FRAMEBUFFER,Hr,V.RENDERBUFFER,$r)}}ne.bindFramebuffer(V.FRAMEBUFFER,null)}function Kr(or,Kn,Rr){let kr=Ge.get(or);if(Kn!==void 0)Va(kr.__webglFramebuffer,or,or.texture,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,0);if(Rr!==void 0)no(or)}function Sr(or){let Kn=or.texture,Rr=Ge.get(or),kr=Ge.get(Kn);or.addEventListener("dispose",vr),Tr(or);let Hr=or.textures,$r=or.isWebGLCubeRenderTarget===!0,Zr=Hr.length>1;if(!Zr){if(kr.__webglTexture===void 0)kr.__webglTexture=V.createTexture();kr.__version=Kn.version,It.memory.textures++}if($r){Rr.__webglFramebuffer=[];for(let Cr=0;Cr<6;Cr++)if(Kn.mipmaps.length>0){Rr.__webglFramebuffer[Cr]=[];for(let Dr=0;Dr<Kn.mipmaps.length;Dr++)Rr.__webglFramebuffer[Cr][Dr]=V.createFramebuffer()}else Rr.__webglFramebuffer[Cr]=V.createFramebuffer()}else{if(Kn.mipmaps.length>0){Rr.__webglFramebuffer=[];for(let Cr=0;Cr<Kn.mipmaps.length;Cr++)Rr.__webglFramebuffer[Cr]=V.createFramebuffer()}else Rr.__webglFramebuffer=V.createFramebuffer();if(Zr)for(let Cr=0,Dr=Hr.length;Cr<Dr;Cr++){let Qr=Ge.get(Hr[Cr]);if(Qr.__webglTexture===void 0)Qr.__webglTexture=V.createTexture(),It.memory.textures++}if(or.samples>0&&Aa(or)===!1){Rr.__webglMultisampledFramebuffer=V.createFramebuffer(),Rr.__webglColorRenderbuffer=[],ne.bindFramebuffer(V.FRAMEBUFFER,Rr.__webglMultisampledFramebuffer);for(let Cr=0;Cr<Hr.length;Cr++){let Dr=Hr[Cr];Rr.__webglColorRenderbuffer[Cr]=V.createRenderbuffer(),V.bindRenderbuffer(V.RENDERBUFFER,Rr.__webglColorRenderbuffer[Cr]);let Qr=Xe.convert(Dr.format,Dr.colorSpace),ua=Xe.convert(Dr.type),_r=hr(Dr.internalFormat,Qr,ua,Dr.normalized,Dr.colorSpace,or.isXRRenderTarget===!0),Vr=jr(or);V.renderbufferStorageMultisample(V.RENDERBUFFER,Vr,_r,or.width,or.height),V.framebufferRenderbuffer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Cr,V.RENDERBUFFER,Rr.__webglColorRenderbuffer[Cr])}if(V.bindRenderbuffer(V.RENDERBUFFER,null),or.depthBuffer)Rr.__webglDepthRenderbuffer=V.createRenderbuffer(),Ka(Rr.__webglDepthRenderbuffer,or,!0);ne.bindFramebuffer(V.FRAMEBUFFER,null)}}if($r){ne.bindTexture(V.TEXTURE_CUBE_MAP,kr.__webglTexture),Ra(V.TEXTURE_CUBE_MAP,Kn);for(let Cr=0;Cr<6;Cr++)if(Kn.mipmaps.length>0)for(let Dr=0;Dr<Kn.mipmaps.length;Dr++)Va(Rr.__webglFramebuffer[Cr][Dr],or,Kn,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Cr,Dr);else Va(Rr.__webglFramebuffer[Cr],or,Kn,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Cr,0);if(mr(Kn))lr(V.TEXTURE_CUBE_MAP);else if(Kn.mipmaps.length>0)V.texParameteri(V.TEXTURE_CUBE_MAP,V.TEXTURE_MAX_LEVEL,Kn.mipmaps.length-1);ne.unbindTexture()}else if(Zr){for(let Cr=0,Dr=Hr.length;Cr<Dr;Cr++){let Qr=Hr[Cr],ua=Ge.get(Qr),_r=V.TEXTURE_2D;if(or.isWebGL3DRenderTarget||or.isWebGLArrayRenderTarget)_r=or.isWebGL3DRenderTarget?V.TEXTURE_3D:V.TEXTURE_2D_ARRAY;if(ne.bindTexture(_r,ua.__webglTexture),Ra(_r,Qr),Va(Rr.__webglFramebuffer,or,Qr,V.COLOR_ATTACHMENT0+Cr,_r,0),mr(Qr))lr(_r)}ne.unbindTexture()}else{let Cr=V.TEXTURE_2D;if(or.isWebGL3DRenderTarget||or.isWebGLArrayRenderTarget)Cr=or.isWebGL3DRenderTarget?V.TEXTURE_3D:V.TEXTURE_2D_ARRAY;if(ne.bindTexture(Cr,kr.__webglTexture),Ra(Cr,Kn),Kn.mipmaps.length>0)for(let Dr=0;Dr<Kn.mipmaps.length;Dr++)Va(Rr.__webglFramebuffer[Dr],or,Kn,V.COLOR_ATTACHMENT0,Cr,Dr);else Va(Rr.__webglFramebuffer,or,Kn,V.COLOR_ATTACHMENT0,Cr,0);if(mr(Kn))lr(Cr);else if(Kn.mipmaps.length>0)V.texParameteri(Cr,V.TEXTURE_MAX_LEVEL,Kn.mipmaps.length-1);ne.unbindTexture()}if(or.depthBuffer)no(or)}function xa(or){let Kn=or.textures;for(let Rr=0,kr=Kn.length;Rr<kr;Rr++){let Hr=Kn[Rr];if(mr(Hr)&&Hr.mipmapsAutoUpdate===!0){let $r=xr(or),Zr=Ge.get(Hr).__webglTexture;ne.bindTexture($r,Zr),lr($r),ne.unbindTexture()}}}let ha=[];function Ca(or){if(or.samples>0){if(Aa(or)===!1){let{textures:Kn,width:Rr,height:kr}=or,Hr=V.COLOR_BUFFER_BIT,$r=or.stencilBuffer?V.DEPTH_STENCIL_ATTACHMENT:V.DEPTH_ATTACHMENT,Zr=Ge.get(or),Cr=Kn.length>1;if(Cr)for(let Qr=0;Qr<Kn.length;Qr++)ne.bindFramebuffer(V.FRAMEBUFFER,Zr.__webglMultisampledFramebuffer),V.framebufferRenderbuffer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Qr,V.RENDERBUFFER,null),ne.bindFramebuffer(V.FRAMEBUFFER,Zr.__webglFramebuffer),V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0+Qr,V.TEXTURE_2D,null,0);if(ne.bindFramebuffer(V.READ_FRAMEBUFFER,Zr.__webglMultisampledFramebuffer),or.texture.mipmaps.length>0)ne.bindFramebuffer(V.DRAW_FRAMEBUFFER,Zr.__webglFramebuffer[0]);else ne.bindFramebuffer(V.DRAW_FRAMEBUFFER,Zr.__webglFramebuffer);for(let Qr=0;Qr<Kn.length;Qr++){if(or.resolveDepthBuffer){if(or.depthBuffer)Hr|=V.DEPTH_BUFFER_BIT;if(or.stencilBuffer&&or.resolveStencilBuffer)Hr|=V.STENCIL_BUFFER_BIT}if(Cr){V.framebufferRenderbuffer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.RENDERBUFFER,Zr.__webglColorRenderbuffer[Qr]);let ua=Ge.get(Kn[Qr]).__webglTexture;V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ua,0)}if(V.blitFramebuffer(0,0,Rr,kr,0,0,Rr,kr,Hr,V.NEAREST),pr===!0){if(ha.length=0,ha.push(V.COLOR_ATTACHMENT0+Qr),or.depthBuffer&&or.storeMultisampledDepthBuffer===!1)ha.push($r);V.invalidateFramebuffer(V.READ_FRAMEBUFFER,ha)}}if(ne.bindFramebuffer(V.READ_FRAMEBUFFER,null),ne.bindFramebuffer(V.DRAW_FRAMEBUFFER,null),Cr)for(let Qr=0;Qr<Kn.length;Qr++){ne.bindFramebuffer(V.FRAMEBUFFER,Zr.__webglMultisampledFramebuffer),V.framebufferRenderbuffer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Qr,V.RENDERBUFFER,Zr.__webglColorRenderbuffer[Qr]);let ua=Ge.get(Kn[Qr]).__webglTexture;ne.bindFramebuffer(V.FRAMEBUFFER,Zr.__webglFramebuffer),V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0+Qr,V.TEXTURE_2D,ua,0)}ne.bindFramebuffer(V.DRAW_FRAMEBUFFER,Zr.__webglMultisampledFramebuffer)}else if(or.depthBuffer&&or.storeMultisampledDepthBuffer===!1&&pr){let Kn=or.stencilBuffer?V.DEPTH_STENCIL_ATTACHMENT:V.DEPTH_ATTACHMENT;V.invalidateFramebuffer(V.DRAW_FRAMEBUFFER,[Kn])}}}function jr(or){return Math.min(Ye.maxSamples,or.samples)}function Aa(or){let Kn=Ge.get(or);return or.samples>0&&we.has("WEBGL_multisampled_render_to_texture")===!0&&Kn.__useRenderToTexture!==!1}function fa(or){let Kn=It.render.frame;if(ar.get(or)!==Kn)ar.set(or,Kn),or.update()}function va(or,Kn){let{colorSpace:Rr,format:kr,type:Hr}=or;if(or.isCompressedTexture===!0||or.isVideoTexture===!0)return Kn;if(Rr!==Jt&&Rr!==K)if(a.getTransfer(Rr)===r){if(kr!==w||Hr!==b)s("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else t("WebGLTextures: Unsupported texture color space:",Rr);return Kn}function ea(or){if(typeof HTMLImageElement<"u"&&or instanceof HTMLImageElement)dr.width=or.naturalWidth||or.width,dr.height=or.naturalHeight||or.height;else if(typeof VideoFrame<"u"&&or instanceof VideoFrame)dr.width=or.displayWidth,dr.height=or.displayHeight;else dr.width=or.width,dr.height=or.height;return dr}this.allocateTextureUnit=Br,this.resetTextureUnits=Wr,this.getTextureUnits=oa,this.setTextureUnits=na,this.setTexture2D=Xr,this.setTexture2DArray=Nr,this.setTexture3D=qr,this.setTextureCube=aa,this.rebindTextures=Kr,this.setupRenderTarget=Sr,this.updateRenderTargetMipmap=xa,this.updateMultisampleRenderTarget=Ca,this.setupDepthRenderbuffer=no,this.setupFrameBufferTexture=Va,this.useMultisampledRTT=Aa,this.dispose=Or}function ux(V,we){function ne(Ge,Ye=K){let Xe,It=a.getTransfer(Ye);if(Ge===b)return V.UNSIGNED_BYTE;if(Ge===Wt)return V.UNSIGNED_SHORT_4_4_4_4;if(Ge===qt)return V.UNSIGNED_SHORT_5_5_5_1;if(Ge===$t)return V.UNSIGNED_INT_5_9_9_9_REV;if(Ge===Xt)return V.UNSIGNED_INT_10F_11F_11F_REV;if(Ge===Ne)return V.BYTE;if(Ge===le)return V.SHORT;if(Ge===Y)return V.UNSIGNED_SHORT;if(Ge===R)return V.INT;if(Ge===m)return V.UNSIGNED_INT;if(Ge===f)return V.FLOAT;if(Ge===T)return V.HALF_FLOAT;if(Ge===rt)return V.ALPHA;if(Ge===Pe)return V.RGB;if(Ge===w)return V.RGBA;if(Ge===N)return V.DEPTH_COMPONENT;if(Ge===M)return V.DEPTH_STENCIL;if(Ge===De)return V.RED;if(Ge===ve)return V.RED_INTEGER;if(Ge===D)return V.RG;if(Ge===Te)return V.RG_INTEGER;if(Ge===it)return V.RGBA_INTEGER;if(Ge===Le||Ge===Fe||Ge===Ie||Ge===Be)if(It===r)if(Xe=we.get("WEBGL_compressed_texture_s3tc_srgb"),Xe!==null){if(Ge===Le)return Xe.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Ge===Fe)return Xe.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Ge===Ie)return Xe.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Ge===Be)return Xe.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Xe=we.get("WEBGL_compressed_texture_s3tc"),Xe!==null){if(Ge===Le)return Xe.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Ge===Fe)return Xe.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Ge===Ie)return Xe.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Ge===Be)return Xe.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Ge===Yt||Ge===Kt||Ge===Zt||Ge===jt)if(Xe=we.get("WEBGL_compressed_texture_pvrtc"),Xe!==null){if(Ge===Yt)return Xe.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Ge===Kt)return Xe.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Ge===Zt)return Xe.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Ge===jt)return Xe.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Ge===at||Ge===ot||Ge===lt||Ge===ut||Ge===ct||Ge===be||Ge===dt)if(Xe=we.get("WEBGL_compressed_texture_etc"),Xe!==null){if(Ge===at||Ge===ot)return It===r?Xe.COMPRESSED_SRGB8_ETC2:Xe.COMPRESSED_RGB8_ETC2;if(Ge===lt)return It===r?Xe.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Xe.COMPRESSED_RGBA8_ETC2_EAC;if(Ge===ut)return Xe.COMPRESSED_R11_EAC;if(Ge===ct)return Xe.COMPRESSED_SIGNED_R11_EAC;if(Ge===be)return Xe.COMPRESSED_RG11_EAC;if(Ge===dt)return Xe.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Ge===ht||Ge===ft||Ge===pt||Ge===mt||Ge===gt||Ge===xt||Ge===_t||Ge===yt||Ge===St||Ge===vt||Ge===Tt||Ge===bt||Ge===Mt||Ge===At)if(Xe=we.get("WEBGL_compressed_texture_astc"),Xe!==null){if(Ge===ht)return It===r?Xe.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Xe.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Ge===ft)return It===r?Xe.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Xe.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Ge===pt)return It===r?Xe.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Xe.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Ge===mt)return It===r?Xe.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Xe.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Ge===gt)return It===r?Xe.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Xe.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Ge===xt)return It===r?Xe.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Xe.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Ge===_t)return It===r?Xe.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Xe.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Ge===yt)return It===r?Xe.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Xe.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Ge===St)return It===r?Xe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Xe.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Ge===vt)return It===r?Xe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Xe.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Ge===Tt)return It===r?Xe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Xe.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Ge===bt)return It===r?Xe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Xe.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Ge===Mt)return It===r?Xe.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Xe.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Ge===At)return It===r?Xe.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Xe.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Ge===wt||Ge===Et||Ge===Ct)if(Xe=we.get("EXT_texture_compression_bptc"),Xe!==null){if(Ge===wt)return It===r?Xe.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Xe.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Ge===Et)return Xe.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Ge===Ct)return Xe.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Ge===Rt||Ge===Nt||Ge===Me||Ge===Pt)if(Xe=we.get("EXT_texture_compression_rgtc"),Xe!==null){if(Ge===Rt)return Xe.COMPRESSED_RED_RGTC1_EXT;if(Ge===Nt)return Xe.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Ge===Me)return Xe.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Ge===Pt)return Xe.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Ge===I)return V.UNSIGNED_INT_24_8;return V[Ge]!==void 0?V[Ge]:null}return{convert:ne}}var dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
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

}`;class Qf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(V,we){if(this.texture===null){let ne=new Ss(V.texture);if(V.depthNear!==we.depthNear||V.depthFar!==we.depthFar)this.depthNear=V.depthNear,this.depthFar=V.depthFar;this.texture=ne}}getMesh(V){if(this.texture!==null){if(this.mesh===null){let we=V.cameras[0].viewport,ne=new je({vertexShader:dx,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:we.z},depthHeight:{value:we.w}}});this.mesh=new d(new me(20,20),ne)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jf extends W{constructor(V,we){super();let ne=this,Ge=null,Ye=1,Xe=null,It="local-floor",er=1,pr=null,dr=null,ar=null,nr=null,rr=null,sr=null,ir=typeof XRWebGLBinding<"u",gr=new Qf,Hn={},Xn=we.getContextAttributes(),fr=null,mr=null,lr=[],xr=[],hr=new n,tn=null,Qn=null,Tr=new C;Tr.viewport=new u;let Pr=new C;Pr.viewport=new u;let Er=[Tr,Pr],vr=new Zn,br=null,wr=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Br){let Gr=lr[Br];if(Gr===void 0)Gr=new Ut,lr[Br]=Gr;return Gr.getTargetRaySpace()},this.getControllerGrip=function(Br){let Gr=lr[Br];if(Gr===void 0)Gr=new Ut,lr[Br]=Gr;return Gr.getGripSpace()},this.getHand=function(Br){let Gr=lr[Br];if(Gr===void 0)Gr=new Ut,lr[Br]=Gr;return Gr.getHandSpace()};function Or(Br){let Gr=xr.indexOf(Br.inputSource);if(Gr===-1)return;let Xr=lr[Gr];if(Xr!==void 0)Xr.update(Br.inputSource,Br.frame,pr||Xe),Xr.dispatchEvent({type:Br.type,data:Br.inputSource})}function zr(){Ge.removeEventListener("select",Or),Ge.removeEventListener("selectstart",Or),Ge.removeEventListener("selectend",Or),Ge.removeEventListener("squeeze",Or),Ge.removeEventListener("squeezestart",Or),Ge.removeEventListener("squeezeend",Or),Ge.removeEventListener("end",zr),Ge.removeEventListener("inputsourceschange",Mr);for(let Br=0;Br<lr.length;Br++){let Gr=xr[Br];if(Gr===null)continue;xr[Br]=null,lr[Br].disconnect(Gr)}br=null,wr=null,gr.reset();for(let Br in Hn)delete Hn[Br];if(V.setRenderTarget(fr),rr=null,nr=null,ar=null,Ge=null,mr=null,na.stop(),ne.isPresenting=!1,V.setPixelRatio(tn),V.setSize(hr.width,hr.height,!1),Qn!==null){let Br=Qn.camera;Br.fov=Qn.fov,Br.zoom=Qn.zoom,Br.updateProjectionMatrix(),Qn=null}ne.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Br){if(Ye=Br,ne.isPresenting===!0)s("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Br){if(It=Br,ne.isPresenting===!0)s("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return pr||Xe},this.setReferenceSpace=function(Br){pr=Br},this.getBaseLayer=function(){return nr!==null?nr:rr},this.getBinding=function(){if(ar===null&&ir)ar=new XRWebGLBinding(Ge,we);return ar},this.getFrame=function(){return sr},this.getSession=function(){return Ge},this.setSession=async function(Br){if(Ge=Br,Ge!==null){if(fr=V.getRenderTarget(),Ge.addEventListener("select",Or),Ge.addEventListener("selectstart",Or),Ge.addEventListener("selectend",Or),Ge.addEventListener("squeeze",Or),Ge.addEventListener("squeezestart",Or),Ge.addEventListener("squeezeend",Or),Ge.addEventListener("end",zr),Ge.addEventListener("inputsourceschange",Mr),Xn.xrCompatible!==!0)await we.makeXRCompatible();if(tn=V.getPixelRatio(),V.getSize(hr),!(ir&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Xr={antialias:Xn.antialias,alpha:!0,depth:Xn.depth,stencil:Xn.stencil,framebufferScaleFactor:Ye};rr=new XRWebGLLayer(Ge,we,Xr),Ge.updateRenderState({baseLayer:rr}),V.setPixelRatio(1),V.setSize(rr.framebufferWidth,rr.framebufferHeight,!1),mr=new ce(rr.framebufferWidth,rr.framebufferHeight,{format:w,type:b,colorSpace:V.outputColorSpace,stencilBuffer:Xn.stencil,resolveDepthBuffer:rr.ignoreDepthValues===!1,resolveStencilBuffer:rr.ignoreDepthValues===!1,storeMultisampledDepthBuffer:rr.ignoreDepthValues===!1,storeMultisampledStencilBuffer:rr.ignoreDepthValues===!1})}else{let Xr=null,Nr=null,qr=null;if(Xn.depth)qr=Xn.stencil?we.DEPTH24_STENCIL8:we.DEPTH_COMPONENT24,Xr=Xn.stencil?M:N,Nr=Xn.stencil?I:m;let aa={colorFormat:we.RGBA8,depthFormat:qr,scaleFactor:Ye};ar=this.getBinding(),nr=ar.createProjectionLayer(aa),Ge.updateRenderState({layers:[nr]}),V.setPixelRatio(1),V.setSize(nr.textureWidth,nr.textureHeight,!1),mr=new ce(nr.textureWidth,nr.textureHeight,{format:w,type:b,depthTexture:new F(nr.textureWidth,nr.textureHeight,Nr,void 0,void 0,void 0,void 0,void 0,void 0,Xr),stencilBuffer:Xn.stencil,colorSpace:V.outputColorSpace,samples:Xn.antialias?4:0,resolveDepthBuffer:nr.ignoreDepthValues===!1,resolveStencilBuffer:nr.ignoreDepthValues===!1,storeMultisampledDepthBuffer:nr.ignoreDepthValues===!1,storeMultisampledStencilBuffer:nr.ignoreDepthValues===!1})}mr.isXRRenderTarget=!0,this.setFoveation(er),pr=null,Xe=await Ge.requestReferenceSpace(It),na.setContext(Ge),na.start(),ne.isPresenting=!0,ne.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Ge!==null)return Ge.environmentBlendMode},this.getDepthTexture=function(){return gr.getDepthTexture()};function Mr(Br){for(let Gr=0;Gr<Br.removed.length;Gr++){let Xr=Br.removed[Gr],Nr=xr.indexOf(Xr);if(Nr>=0)xr[Nr]=null,lr[Nr].disconnect(Xr)}for(let Gr=0;Gr<Br.added.length;Gr++){let Xr=Br.added[Gr],Nr=xr.indexOf(Xr);if(Nr===-1){for(let aa=0;aa<lr.length;aa++)if(aa>=xr.length){xr.push(Xr),Nr=aa;break}else if(xr[aa]===null){xr[aa]=Xr,Nr=aa;break}if(Nr===-1)break}let qr=lr[Nr];if(qr)qr.connect(Xr)}}function Ir(Br,Gr){if(Gr===null)Br.matrixWorld.copy(Br.matrix);else Br.matrixWorld.multiplyMatrices(Gr.matrixWorld,Br.matrix);Br.matrixWorldInverse.copy(Br.matrixWorld).invert()}this.updateCamera=function(Br){if(Ge===null)return;let{near:Gr,far:Xr}=Br;if(gr.texture!==null){if(gr.depthNear>0)Gr=gr.depthNear;if(gr.depthFar>0)Xr=gr.depthFar}if(vr.near=Pr.near=Tr.near=Gr,vr.far=Pr.far=Tr.far=Xr,br!==vr.near||wr!==vr.far)Ge.updateRenderState({depthNear:vr.near,depthFar:vr.far}),br=vr.near,wr=vr.far;vr.layers.mask=Br.layers.mask|6,Tr.layers.mask=vr.layers.mask&-5,Pr.layers.mask=vr.layers.mask&-3;let Nr=Br.parent,qr=vr.cameras;Ir(vr,Nr);for(let aa=0;aa<qr.length;aa++)Ir(qr[aa],Nr);if(vr.projectionMatrix.copy(Tr.projectionMatrix),vr.projectionMatrixInverse.copy(Tr.projectionMatrixInverse),Qn===null&&Br.isPerspectiveCamera)Qn={camera:Br,fov:Br.fov,zoom:Br.zoom};Lr(Br,vr,Nr)};function Lr(Br,Gr,Xr){if(Xr===null)Br.matrix.copy(Gr.matrixWorld);else Br.matrix.copy(Xr.matrixWorld),Br.matrix.invert(),Br.matrix.multiply(Gr.matrixWorld);if(Br.matrix.decompose(Br.position,Br.quaternion,Br.scale),Br.updateMatrixWorld(!0),Br.projectionMatrix.copy(Gr.projectionMatrix),Br.projectionMatrixInverse.copy(Gr.projectionMatrixInverse),Br.isPerspectiveCamera)Br.fov=Oe*2*Math.atan(1/Br.projectionMatrix.elements[5]),Br.zoom=1}this.getCamera=function(){return vr},this.getFoveation=function(){if(nr===null&&rr===null)return;return er},this.setFoveation=function(Br){if(er=Br,nr!==null)nr.fixedFoveation=Br;if(rr!==null&&rr.fixedFoveation!==void 0)rr.fixedFoveation=Br},this.hasDepthSensing=function(){return gr.texture!==null},this.getDepthSensingMesh=function(){return gr.getMesh(vr)},this.getCameraTexture=function(Br){return Hn[Br]};let Wr=null;function oa(Br,Gr){if(dr=Gr.getViewerPose(pr||Xe),sr=Gr,dr!==null){let Xr=dr.views;if(rr!==null)V.setRenderTargetFramebuffer(mr,rr.framebuffer),V.setRenderTarget(mr);let Nr=!1;if(Xr.length!==vr.cameras.length)vr.cameras.length=0,Nr=!0;for(let Ma=0;Ma<Xr.length;Ma++){let Ta=Xr[Ma],Ra=null;if(rr!==null)Ra=rr.getViewport(Ta);else{let qa=ar.getViewSubImage(nr,Ta);if(Ra=qa.viewport,Ma===0)V.setRenderTargetTextures(mr,qa.colorTexture,qa.depthStencilTexture),V.setRenderTarget(mr)}let ya=Er[Ma];if(ya===void 0)ya=new C,ya.layers.enable(Ma),ya.viewport=new u,Er[Ma]=ya;if(ya.matrix.fromArray(Ta.transform.matrix),ya.matrix.decompose(ya.position,ya.quaternion,ya.scale),ya.projectionMatrix.fromArray(Ta.projectionMatrix),ya.projectionMatrixInverse.copy(ya.projectionMatrix).invert(),ya.viewport.set(Ra.x,Ra.y,Ra.width,Ra.height),Ma===0)vr.matrix.copy(ya.matrix),vr.matrix.decompose(vr.position,vr.quaternion,vr.scale);if(Nr===!0)vr.cameras.push(ya)}let qr=Ge.enabledFeatures;if(qr&&qr.includes("depth-sensing")&&Ge.depthUsage=="gpu-optimized"&&ir){ar=ne.getBinding();let Ma=ar.getDepthInformation(Xr[0]);if(Ma&&Ma.isValid&&Ma.texture)gr.init(Ma,Ge.renderState)}if(qr&&qr.includes("camera-access")&&ir){V.state.unbindTexture(),ar=ne.getBinding();for(let Ma=0;Ma<Xr.length;Ma++){let Ta=Xr[Ma].camera;if(Ta){let Ra=Hn[Ta];if(!Ra)Ra=new Ss,Hn[Ta]=Ra;let ya=ar.getCameraImage(Ta);Ra.sourceTexture=ya}}}}for(let Xr=0;Xr<lr.length;Xr++){let Nr=xr[Xr],qr=lr[Xr];if(Nr!==null&&qr!==void 0)qr.update(Nr,Gr,pr||Xe)}if(Wr)Wr(Br,Gr);if(Gr.detectedPlanes)ne.dispatchEvent({type:"planesdetected",data:Gr});sr=null}let na=new Of;na.setAnimationLoop(oa),this.setAnimationLoop=function(Br){Wr=Br},this.dispose=function(){}}}var px=new l,eu=new o;eu.set(-1,0,0,0,1,0,0,0,1);function mx(V,we){function ne(Hn,Xn){if(Hn.matrixAutoUpdate===!0)Hn.updateMatrix();Xn.value.copy(Hn.matrix)}function Ge(Hn,Xn){if(Xn.color.getRGB(Hn.fogColor.value,Ls(V)),Xn.isFog)Hn.fogNear.value=Xn.near,Hn.fogFar.value=Xn.far;else if(Xn.isFogExp2)Hn.fogDensity.value=Xn.density}function Ye(Hn,Xn,fr,mr,lr){if(Xn.isNodeMaterial)Xn.uniformsNeedUpdate=!1;else if(Xn.isMeshBasicMaterial)Xe(Hn,Xn);else if(Xn.isMeshLambertMaterial){if(Xe(Hn,Xn),Xn.envMap)Hn.envMapIntensity.value=Xn.envMapIntensity}else if(Xn.isMeshToonMaterial)Xe(Hn,Xn),nr(Hn,Xn);else if(Xn.isMeshPhongMaterial){if(Xe(Hn,Xn),ar(Hn,Xn),Xn.envMap)Hn.envMapIntensity.value=Xn.envMapIntensity}else if(Xn.isMeshStandardMaterial){if(Xe(Hn,Xn),rr(Hn,Xn),Xn.isMeshPhysicalMaterial)sr(Hn,Xn,lr)}else if(Xn.isMeshMatcapMaterial)Xe(Hn,Xn),ir(Hn,Xn);else if(Xn.isMeshDepthMaterial)Xe(Hn,Xn);else if(Xn.isMeshDistanceMaterial)Xe(Hn,Xn),gr(Hn,Xn);else if(Xn.isMeshNormalMaterial)Xe(Hn,Xn);else if(Xn.isLineBasicMaterial){if(It(Hn,Xn),Xn.isLineDashedMaterial)er(Hn,Xn)}else if(Xn.isPointsMaterial)pr(Hn,Xn,fr,mr);else if(Xn.isSpriteMaterial)dr(Hn,Xn);else if(Xn.isShadowMaterial)Hn.color.value.copy(Xn.color),Hn.opacity.value=Xn.opacity;else if(Xn.isShaderMaterial)Xn.uniformsNeedUpdate=!1}function Xe(Hn,Xn){if(Hn.opacity.value=Xn.opacity,Xn.color)Hn.diffuse.value.copy(Xn.color);if(Xn.emissive)Hn.emissive.value.copy(Xn.emissive).multiplyScalar(Xn.emissiveIntensity);if(Xn.map)Hn.map.value=Xn.map,ne(Xn.map,Hn.mapTransform);if(Xn.alphaMap)Hn.alphaMap.value=Xn.alphaMap,ne(Xn.alphaMap,Hn.alphaMapTransform);if(Xn.bumpMap){if(Hn.bumpMap.value=Xn.bumpMap,ne(Xn.bumpMap,Hn.bumpMapTransform),Hn.bumpScale.value=Xn.bumpScale,Xn.side===g)Hn.bumpScale.value*=-1}if(Xn.normalMap){if(Hn.normalMap.value=Xn.normalMap,ne(Xn.normalMap,Hn.normalMapTransform),Hn.normalScale.value.copy(Xn.normalScale),Xn.side===g)Hn.normalScale.value.negate()}if(Xn.displacementMap)Hn.displacementMap.value=Xn.displacementMap,ne(Xn.displacementMap,Hn.displacementMapTransform),Hn.displacementScale.value=Xn.displacementScale,Hn.displacementBias.value=Xn.displacementBias;if(Xn.emissiveMap)Hn.emissiveMap.value=Xn.emissiveMap,ne(Xn.emissiveMap,Hn.emissiveMapTransform);if(Xn.specularMap)Hn.specularMap.value=Xn.specularMap,ne(Xn.specularMap,Hn.specularMapTransform);if(Xn.alphaTest>0)Hn.alphaTest.value=Xn.alphaTest;let fr=we.get(Xn),{envMap:mr,envMapRotation:lr}=fr;if(mr){if(Hn.envMap.value=mr,Hn.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(lr)).transpose(),mr.isCubeTexture&&mr.isRenderTargetTexture===!1)Hn.envMapRotation.value.premultiply(eu);Hn.reflectivity.value=Xn.reflectivity,Hn.ior.value=Xn.ior,Hn.refractionRatio.value=Xn.refractionRatio}if(Xn.lightMap)Hn.lightMap.value=Xn.lightMap,Hn.lightMapIntensity.value=Xn.lightMapIntensity,ne(Xn.lightMap,Hn.lightMapTransform);if(Xn.aoMap)Hn.aoMap.value=Xn.aoMap,Hn.aoMapIntensity.value=Xn.aoMapIntensity,ne(Xn.aoMap,Hn.aoMapTransform)}function It(Hn,Xn){if(Hn.diffuse.value.copy(Xn.color),Hn.opacity.value=Xn.opacity,Xn.map)Hn.map.value=Xn.map,ne(Xn.map,Hn.mapTransform)}function er(Hn,Xn){Hn.dashSize.value=Xn.dashSize,Hn.totalSize.value=Xn.dashSize+Xn.gapSize,Hn.scale.value=Xn.scale}function pr(Hn,Xn,fr,mr){if(Hn.diffuse.value.copy(Xn.color),Hn.opacity.value=Xn.opacity,Hn.size.value=Xn.size*fr,Hn.scale.value=mr*0.5,Xn.map)Hn.map.value=Xn.map,ne(Xn.map,Hn.uvTransform);if(Xn.alphaMap)Hn.alphaMap.value=Xn.alphaMap,ne(Xn.alphaMap,Hn.alphaMapTransform);if(Xn.alphaTest>0)Hn.alphaTest.value=Xn.alphaTest}function dr(Hn,Xn){if(Hn.diffuse.value.copy(Xn.color),Hn.opacity.value=Xn.opacity,Hn.rotation.value=Xn.rotation,Xn.map)Hn.map.value=Xn.map,ne(Xn.map,Hn.mapTransform);if(Xn.alphaMap)Hn.alphaMap.value=Xn.alphaMap,ne(Xn.alphaMap,Hn.alphaMapTransform);if(Xn.alphaTest>0)Hn.alphaTest.value=Xn.alphaTest}function ar(Hn,Xn){Hn.specular.value.copy(Xn.specular),Hn.shininess.value=Math.max(Xn.shininess,0.0001)}function nr(Hn,Xn){if(Xn.gradientMap)Hn.gradientMap.value=Xn.gradientMap}function rr(Hn,Xn){if(Hn.metalness.value=Xn.metalness,Xn.metalnessMap)Hn.metalnessMap.value=Xn.metalnessMap,ne(Xn.metalnessMap,Hn.metalnessMapTransform);if(Hn.roughness.value=Xn.roughness,Xn.roughnessMap)Hn.roughnessMap.value=Xn.roughnessMap,ne(Xn.roughnessMap,Hn.roughnessMapTransform);if(Xn.envMap)Hn.envMapIntensity.value=Xn.envMapIntensity}function sr(Hn,Xn,fr){if(Hn.ior.value=Xn.ior,Xn.diffuseRoughness>0){if(Hn.diffuseRoughness.value=Xn.diffuseRoughness,Xn.diffuseRoughnessMap)Hn.diffuseRoughnessMap.value=Xn.diffuseRoughnessMap,ne(Xn.diffuseRoughnessMap,Hn.diffuseRoughnessMapTransform)}if(Xn.sheen>0){if(Hn.sheenColor.value.copy(Xn.sheenColor).multiplyScalar(Xn.sheen),Hn.sheenRoughness.value=Xn.sheenRoughness,Xn.sheenColorMap)Hn.sheenColorMap.value=Xn.sheenColorMap,ne(Xn.sheenColorMap,Hn.sheenColorMapTransform);if(Xn.sheenRoughnessMap)Hn.sheenRoughnessMap.value=Xn.sheenRoughnessMap,ne(Xn.sheenRoughnessMap,Hn.sheenRoughnessMapTransform)}if(Xn.clearcoat>0){if(Hn.clearcoat.value=Xn.clearcoat,Hn.clearcoatRoughness.value=Xn.clearcoatRoughness,Xn.clearcoatMap)Hn.clearcoatMap.value=Xn.clearcoatMap,ne(Xn.clearcoatMap,Hn.clearcoatMapTransform);if(Xn.clearcoatRoughnessMap)Hn.clearcoatRoughnessMap.value=Xn.clearcoatRoughnessMap,ne(Xn.clearcoatRoughnessMap,Hn.clearcoatRoughnessMapTransform);if(Xn.clearcoatNormalMap){if(Hn.clearcoatNormalMap.value=Xn.clearcoatNormalMap,ne(Xn.clearcoatNormalMap,Hn.clearcoatNormalMapTransform),Hn.clearcoatNormalScale.value.copy(Xn.clearcoatNormalScale),Xn.side===g)Hn.clearcoatNormalScale.value.negate()}}if(Xn.dispersion>0)Hn.dispersion.value=Xn.dispersion;if(Xn.retroreflectivity>0)Hn.retroreflectivity.value=Xn.retroreflectivity;if(Xn.iridescence>0){if(Hn.iridescence.value=Xn.iridescence,Hn.iridescenceIOR.value=Xn.iridescenceIOR,Hn.iridescenceThicknessMinimum.value=Xn.iridescenceThicknessMinimum,Hn.iridescenceThicknessMaximum.value=Xn.iridescenceThicknessMaximum,Xn.iridescenceMap)Hn.iridescenceMap.value=Xn.iridescenceMap,ne(Xn.iridescenceMap,Hn.iridescenceMapTransform);if(Xn.iridescenceThicknessMap)Hn.iridescenceThicknessMap.value=Xn.iridescenceThicknessMap,ne(Xn.iridescenceThicknessMap,Hn.iridescenceThicknessMapTransform)}if(Xn.transmission>0){if(Hn.transmission.value=Xn.transmission,Hn.transmissionSamplerMap.value=fr.texture,Hn.transmissionSamplerSize.value.set(fr.width,fr.height),Xn.transmissionMap)Hn.transmissionMap.value=Xn.transmissionMap,ne(Xn.transmissionMap,Hn.transmissionMapTransform);if(Hn.thickness.value=Xn.thickness,Xn.thicknessMap)Hn.thicknessMap.value=Xn.thicknessMap,ne(Xn.thicknessMap,Hn.thicknessMapTransform);Hn.attenuationDistance.value=Xn.attenuationDistance,Hn.attenuationColor.value.copy(Xn.attenuationColor)}if(Xn.anisotropy>0){if(Hn.anisotropyVector.value.set(Xn.anisotropy*Math.cos(Xn.anisotropyRotation),Xn.anisotropy*Math.sin(Xn.anisotropyRotation)),Xn.anisotropyMap)Hn.anisotropyMap.value=Xn.anisotropyMap,ne(Xn.anisotropyMap,Hn.anisotropyMapTransform)}if(Hn.specularIntensity.value=Xn.specularIntensity,Hn.specularColor.value.copy(Xn.specularColor),Xn.specularColorMap)Hn.specularColorMap.value=Xn.specularColorMap,ne(Xn.specularColorMap,Hn.specularColorMapTransform);if(Xn.specularIntensityMap)Hn.specularIntensityMap.value=Xn.specularIntensityMap,ne(Xn.specularIntensityMap,Hn.specularIntensityMapTransform)}function ir(Hn,Xn){if(Xn.matcap)Hn.matcap.value=Xn.matcap}function gr(Hn,Xn){let fr=we.get(Xn).light;Hn.referencePosition.value.setFromMatrixPosition(fr.matrixWorld),Hn.nearDistance.value=fr.shadow.camera.near,Hn.farDistance.value=fr.shadow.camera.far}return{refreshFogUniforms:Ge,refreshMaterialUniforms:Ye}}function hx(V,we,ne,Ge){let Ye={},Xe={};function It(fr,mr){let lr=mr.program;Ge.uniformBlockBinding(fr,lr,Ye[fr.id])}function er(fr,mr){let lr=Ye[fr.id];if(lr===void 0)ir(fr),lr=pr(fr),Ye[fr.id]=lr,fr.addEventListener("dispose",Hn);let xr=mr.program;Ge.updateUBOMapping(fr,xr);let hr=we.render.frame;if(Xe[fr.id]!==hr)dr(fr),Xe[fr.id]=hr}function pr(fr){let mr=V.createBuffer(),{__size:lr,usage:xr}=fr;return V.bindBuffer(V.UNIFORM_BUFFER,mr),V.bufferData(V.UNIFORM_BUFFER,lr,xr),V.bindBuffer(V.UNIFORM_BUFFER,null),mr}function dr(fr){let mr=Ye[fr.id],{uniforms:lr,__cache:xr}=fr;V.bindBuffer(V.UNIFORM_BUFFER,mr);for(let hr=0,tn=lr.length;hr<tn;hr++){let Qn=lr[hr];if(Array.isArray(Qn))for(let Tr=0,Pr=Qn.length;Tr<Pr;Tr++)ar(Qn[Tr],hr,Tr,xr);else ar(Qn,hr,0,xr)}V.bindBuffer(V.UNIFORM_BUFFER,null)}function ar(fr,mr,lr,xr){if(rr(fr,mr,lr,xr)===!0){let{__offset:hr,value:tn}=fr;if(Array.isArray(tn)){let Qn=0;for(let Tr=0;Tr<tn.length;Tr++){let Pr=tn[Tr],Er=gr(Pr,!0);nr(Pr,fr.__data,Qn),Qn+=Er.storage/Float32Array.BYTES_PER_ELEMENT}}else nr(tn,fr.__data,0);V.bufferSubData(V.UNIFORM_BUFFER,hr,fr.__data)}}function nr(fr,mr,lr){if(typeof fr==="number"||typeof fr==="boolean")mr[lr]=fr;else if(fr.isMatrix3)mr[lr]=fr.elements[0],mr[lr+1]=fr.elements[1],mr[lr+2]=fr.elements[2],mr[lr+3]=0,mr[lr+4]=fr.elements[3],mr[lr+5]=fr.elements[4],mr[lr+6]=fr.elements[5],mr[lr+7]=0,mr[lr+8]=fr.elements[6],mr[lr+9]=fr.elements[7],mr[lr+10]=fr.elements[8],mr[lr+11]=0;else if(ArrayBuffer.isView(fr))mr.set(fr.subarray(0,mr.length-lr),lr);else fr.toArray(mr,lr)}function rr(fr,mr,lr,xr){let hr=fr.value,tn=mr+"_"+lr;if(Array.isArray(hr)){if(xr[tn]===void 0)xr[tn]=[];let Qn=xr[tn],Tr=!1;for(let Pr=0;Pr<hr.length;Pr++)if(sr(hr[Pr],Qn,Pr)===!0)Tr=!0;return Tr}return sr(hr,xr,tn)}function sr(fr,mr,lr){if(mr[lr]===void 0){if(typeof fr==="number"||typeof fr==="boolean")mr[lr]=fr;else if(ArrayBuffer.isView(fr))mr[lr]=fr.slice();else mr[lr]=fr.clone();return!0}else{let xr=mr[lr];if(typeof fr==="number"||typeof fr==="boolean"){if(xr!==fr)return mr[lr]=fr,!0}else if(ArrayBuffer.isView(fr))return!0;else if(xr.equals(fr)===!1)return xr.copy(fr),!0}return!1}function ir(fr){let mr=fr.uniforms,lr=0,xr=16;for(let tn=0,Qn=mr.length;tn<Qn;tn++){let Tr=Array.isArray(mr[tn])?mr[tn]:[mr[tn]];for(let Pr=0,Er=Tr.length;Pr<Er;Pr++){let vr=Tr[Pr],br=Array.isArray(vr.value)?vr.value:[vr.value],wr=Array.isArray(mr[tn])||Array.isArray(vr.value),Or=lr;for(let Mr=0,Ir=br.length;Mr<Ir;Mr++){let Lr=br[Mr],Wr=gr(Lr,wr),oa=lr%xr,na=oa%Wr.boundary,Br=oa+na;if(lr+=na,Br!==0&&xr-Br<Wr.storage)lr+=xr-Br;if(Mr===0)Or=lr;lr+=Wr.storage}let zr=vr.type==="int"?Int32Array:vr.type==="uint"?Uint32Array:Float32Array;vr.__data=new zr((lr-Or)/Float32Array.BYTES_PER_ELEMENT),vr.__offset=Or}}let hr=lr%xr;if(hr>0)lr+=xr-hr;return fr.__size=lr,fr.__cache={},this}function gr(fr,mr){let lr={boundary:0,storage:0};if(typeof fr==="number"||typeof fr==="boolean")lr.boundary=4,lr.storage=4;else if(fr.isVector2)lr.boundary=8,lr.storage=8;else if(fr.isVector3||fr.isColor)lr.boundary=16,lr.storage=12;else if(fr.isVector4)lr.boundary=16,lr.storage=16;else if(fr.isMatrix3)lr.boundary=16,lr.storage=48;else if(fr.isMatrix4)lr.boundary=16,lr.storage=64;else if(fr.isTexture)s("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(fr))lr.boundary=16,lr.storage=fr.byteLength;else s("WebGLRenderer: Unsupported uniform value type.",fr);if(mr===!0)lr.boundary=16,lr.storage=Math.ceil(lr.storage/16)*16;return lr}function Hn(fr){let mr=fr.target;mr.removeEventListener("dispose",Hn),V.deleteBuffer(Ye[mr.id]),delete Ye[mr.id],delete Xe[mr.id]}function Xn(){for(let fr in Ye)V.deleteBuffer(Ye[fr]);Ye={},Xe={}}return{bind:It,update:er,dispose:Xn}}var xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Do=null;function gx(){if(Do===null)Do=new de(xx,16,16,D,T),Do.name="DFG_LUT",Do.minFilter=x,Do.magFilter=x,Do.wrapS=oe,Do.wrapT=oe,Do.generateMipmaps=!1,Do.needsUpdate=!0;return Do}class al{constructor(V={}){let{canvas:we=as(),context:ne=null,depth:Ge=!0,stencil:Ye=!1,alpha:Xe=!1,antialias:It=!1,premultipliedAlpha:er=!0,preserveDrawingBuffer:pr=!1,powerPreference:dr="default",failIfMajorPerformanceCaveat:ar=!1,reversedDepthBuffer:nr=!1,outputBufferType:rr=b}=V;this.isWebGLRenderer=!0;let sr;if(ne!==null){if(typeof WebGLRenderingContext<"u"&&ne instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");sr=ne.getContextAttributes().alpha}else sr=Xe;let ir=rr,gr=new Set([it,Te,ve]),Hn=new Set([b,m,Y,I,Wt,qt]),Xn=new Uint32Array(4),fr=new Int32Array(4),mr={textures:[],min:[],max:[],resolution:[],intensity:[]},lr=null,xr=null,hr=[],tn=[],Qn=null;this.domElement=we,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=P,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let Tr=this,Pr=!1,Er=null,vr=null,br=null,wr=null;this._outputColorSpace=Lt;let Or=0,zr=0,Mr=null,Ir=-1,Lr=null,Wr=new u,oa=new u,na=null,Br=new i(0),Gr=0,{width:Xr,height:Nr}=we,qr=1,aa=null,Pa=null,Ma=new u(0,0,Xr,Nr),Ta=new u(0,0,Xr,Nr),Ra=!1,ya=new ze,qa=new rn,Ya=!1,Ba=!1,oo=new l,Va=new e,Ka=new u,ro={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},no=!1;function Kr(){return Mr===null?qr:1}let Sr=ne;function xa(tr,Ar){return we.getContext(tr,Ar)}let ha,Ca,jr,Aa,fa,va,ea,or,Kn,Rr,kr,Hr,$r,Zr,Cr,Dr,Qr,ua,_r,Vr,Yr,Jr,ra;try{let tr={alpha:!0,depth:Ge,stencil:Ye,antialias:It,premultipliedAlpha:er,preserveDrawingBuffer:pr,powerPreference:dr,failIfMajorPerformanceCaveat:ar};if("setAttribute"in we)we.setAttribute("data-engine",`three.js r${Vt}`);if(we.addEventListener("webglcontextlost",ta,!1),we.addEventListener("webglcontextrestored",Da,!1),we.addEventListener("webglcontextcreationerror",Sa,!1),Sr===null){if(Sr=xa("webgl2",tr),Sr===null)if(xa("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}ia()}catch(tr){throw we.removeEventListener("webglcontextlost",ta,!1),we.removeEventListener("webglcontextrestored",Da,!1),we.removeEventListener("webglcontextcreationerror",Sa,!1),t("WebGLRenderer: "+tr.message),tr}function ia(){if(ha=new wm(Sr),ha.init(),Yr=new ux(Sr,ha),Ca=new gm(Sr,ha,V,Yr),jr=new lx(Sr,ha),Ca.reversedDepthBuffer&&nr)jr.buffers.depth.setReversed(!0);vr=Sr.createFramebuffer(),br=Sr.createFramebuffer(),wr=Sr.createFramebuffer(),Aa=new ym(Sr),fa=new Kh,va=new fx(Sr,ha,jr,fa,Ca,Yr,Aa),ea=new bm(Tr),or=new Ld(Sr),Jr=new hm(Sr,or),Kn=new Pm(Sr,or,Aa,Jr),Rr=new Um(Sr,Kn,or,Jr,Aa),ua=new Dm(Sr,Ca,va),Cr=new _m(fa),kr=new Yh(Tr,ea,ha,Ca,Jr,Cr),Hr=new mx(Tr,fa),$r=new $h,Zr=new nx(ha),Qr=new mm(Tr,ea,jr,Rr,sr,er),Dr=new sx(Tr,Rr,Ca),ra=new hx(Sr,Aa,Ca,jr),_r=new xm(Sr,ha,Aa),Vr=new Lm(Sr,ha,Aa),Aa.programs=kr.programs,Tr.capabilities=Ca,Tr.extensions=ha,Tr.properties=fa,Tr.renderLists=$r,Tr.shadowMap=Dr,Tr.state=jr,Tr.info=Aa}if(ir!==b)Qn=new Nm(ir,we.width,we.height,It,Ge,Ye);let pa=new Jf(Tr,Sr);this.xr=pa,this.getContext=function(){return Sr},this.getContextAttributes=function(){return Sr.getContextAttributes()},this.forceContextLoss=function(){let tr=ha.get("WEBGL_lose_context");if(tr)tr.loseContext()},this.forceContextRestore=function(){let tr=ha.get("WEBGL_lose_context");if(tr)tr.restoreContext()},this.getPixelRatio=function(){return qr},this.setPixelRatio=function(tr){if(tr===void 0||tr===qr)return;qr=tr,this.setSize(Xr,Nr,!1)},this.getSize=function(tr){return tr.set(Xr,Nr)},this.setSize=function(tr,Ar,Fr=!0){if(pa.isPresenting){s("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Xr=tr,Nr=Ar,we.width=Math.floor(tr*qr),we.height=Math.floor(Ar*qr),Fr===!0)we.style.width=tr+"px",we.style.height=Ar+"px";if(Qn!==null)Qn.setSize(we.width,we.height);this.setViewport(0,0,tr,Ar)},this.getDrawingBufferSize=function(tr){return tr.set(Xr*qr,Nr*qr).floor()},this.setDrawingBufferSize=function(tr,Ar,Fr){if(Xr=tr,Nr=Ar,qr=Fr,we.width=Math.floor(tr*Fr),we.height=Math.floor(Ar*Fr),Qn!==null)Qn.setSize(we.width,we.height);this.setViewport(0,0,tr,Ar)},this.setEffects=function(tr){if(ir===b){t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(tr){for(let Ar=0;Ar<tr.length;Ar++)if(tr[Ar].isOutputPass===!0){s("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Qn.setEffects(tr||[])},this.getCurrentViewport=function(tr){return tr.copy(Wr)},this.getViewport=function(tr){return tr.copy(Ma)},this.setViewport=function(tr,Ar,Fr,yr){if(tr.isVector4)Ma.set(tr.x,tr.y,tr.z,tr.w);else Ma.set(tr,Ar,Fr,yr);jr.viewport(Wr.copy(Ma).multiplyScalar(Kr()).round())},this.getScissor=function(tr){return tr.copy(Ta)},this.setScissor=function(tr,Ar,Fr,yr){if(tr.isVector4)Ta.set(tr.x,tr.y,tr.z,tr.w);else Ta.set(tr,Ar,Fr,yr);jr.scissor(oa.copy(Ta).multiplyScalar(Kr()).round())},this.getScissorTest=function(){return Ra},this.setScissorTest=function(tr){jr.setScissorTest(Ra=tr)},this.setOpaqueSort=function(tr){aa=tr},this.setTransparentSort=function(tr){Pa=tr},this.getClearColor=function(tr){return tr.copy(Qr.getClearColor())},this.setClearColor=function(){Qr.setClearColor(...arguments)},this.getClearAlpha=function(){return Qr.getClearAlpha()},this.setClearAlpha=function(){Qr.setClearAlpha(...arguments)},this.clear=function(tr=!0,Ar=!0,Fr=!0){let yr=0;if(tr){let Ur=!1;if(Mr!==null){let sa=Mr.texture.format;Ur=gr.has(sa)}if(Ur){let sa=Mr.texture.type,ga=Hn.has(sa),la=Qr.getClearColor(),ma=Qr.getClearAlpha(),{r:ba,g:La,b:ka}=la;if(ga)Xn[0]=ba,Xn[1]=La,Xn[2]=ka,Xn[3]=ma,Sr.clearBufferuiv(Sr.COLOR,0,Xn);else fr[0]=ba,fr[1]=La,fr[2]=ka,fr[3]=ma,Sr.clearBufferiv(Sr.COLOR,0,fr)}else yr|=Sr.COLOR_BUFFER_BIT}if(Ar)yr|=Sr.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Fr)yr|=Sr.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(yr!==0)Sr.clear(yr)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(tr){tr.setRenderer(this),Er=tr},this.dispose=function(){if(we.removeEventListener("webglcontextlost",ta,!1),we.removeEventListener("webglcontextrestored",Da,!1),we.removeEventListener("webglcontextcreationerror",Sa,!1),Qn!==null)Qn.dispose();Qr.dispose(),$r.dispose(),Zr.dispose(),va.dispose(),fa.dispose(),ea.dispose(),Rr.dispose(),Kn.dispose(),Jr.dispose(),ra.dispose(),kr.dispose(),pa.dispose(),pa.removeEventListener("sessionstart",mi),pa.removeEventListener("sessionend",rf),Ko.stop()};function ta(tr){tr.preventDefault(),Bt("WebGLRenderer: Context Lost."),Pr=!0}function Da(){Bt("WebGLRenderer: Context Restored."),Pr=!1;let tr=Aa.autoReset,Ar=Dr.enabled,Fr=Dr.autoUpdate,yr=Dr.needsUpdate,Ur=Dr.type;ia(),Aa.autoReset=tr,Dr.enabled=Ar,Dr.autoUpdate=Fr,Dr.needsUpdate=yr,Dr.type=Ur}function Sa(tr){t("WebGLRenderer: A WebGL context could not be created. Reason: ",tr.statusMessage)}function da(tr){let Ar=tr.target;Ar.removeEventListener("dispose",da),wa(Ar)}function wa(tr){Wa(tr),fa.remove(tr)}function Wa(tr){let Ar=fa.get(tr).programs;if(Ar!==void 0){if(Ar.forEach(function(Fr){kr.releaseProgram(Fr)}),tr.isShaderMaterial||tr.isNodeMaterial)kr.releaseShaderCache(tr)}}this.renderBufferDirect=function(tr,Ar,Fr,yr,Ur,sa){if(Ar===null)Ar=ro;let ga=Ur.isMesh&&Ur.matrixWorld.determinantAffine()<0,la=vd(tr,Ar,Fr,yr,Ur);jr.setMaterial(yr,ga);let ma=Fr.index,ba=1;if(yr.wireframe===!0){if(ma=Kn.getWireframeAttribute(Fr),ma===void 0)return;ba=2}let La=Fr.drawRange,ka=Fr.attributes.position,Ea=La.start*ba,Ha=(La.start+La.count)*ba;if(sa!==null)Ea=Math.max(Ea,sa.start*ba),Ha=Math.min(Ha,(sa.start+sa.count)*ba);if(ma!==null)Ea=Math.max(Ea,0),Ha=Math.min(Ha,ma.count);else if(ka!==void 0&&ka!==null)Ea=Math.max(Ea,0),Ha=Math.min(Ha,ka.count);let ao=Ha-Ea;if(ao<0||ao===1/0)return;Jr.setup(Ur,yr,la,Fr,ma);let eo,Ja=_r;if(ma!==null)eo=or.get(ma),Ja=Vr,Ja.setIndex(eo);if(Ur.isMesh)if(yr.wireframe===!0)jr.setLineWidth(yr.wireframeLinewidth*Kr()),Ja.setMode(Sr.LINES);else Ja.setMode(Sr.TRIANGLES);else if(Ur.isLine){let So=yr.linewidth;if(So===void 0)So=1;if(jr.setLineWidth(So*Kr()),Ur.isLineSegments)Ja.setMode(Sr.LINES);else if(Ur.isLineLoop)Ja.setMode(Sr.LINE_LOOP);else Ja.setMode(Sr.LINE_STRIP)}else if(Ur.isPoints)Ja.setMode(Sr.POINTS);else if(Ur.isSprite)Ja.setMode(Sr.TRIANGLES);if(Ur.isBatchedMesh)if(!ha.get("WEBGL_multi_draw")){let{_multiDrawStarts:So,_multiDrawCounts:_a,_multiDrawCount:Eo}=Ur,Za=ma?or.get(ma).bytesPerElement:1,Zo=fa.get(yr).currentProgram.getUniforms();for(let vo=0;vo<Eo;vo++)Zo.setValue(Sr,"_gl_DrawID",vo),Ja.render(So[vo]/Za,_a[vo])}else Ja.renderMultiDraw(Ur._multiDrawStarts,Ur._multiDrawCounts,Ur._multiDrawCount);else if(Ur.isInstancedMesh)Ja.renderInstances(Ea,ao,Ur.count);else if(Fr.isInstancedBufferGeometry){let So=Fr._maxInstanceCount!==void 0?Fr._maxInstanceCount:1/0,_a=Math.min(Fr.instanceCount,So);Ja.renderInstances(Ea,ao,_a)}else Ja.render(Ea,ao)};function mo(tr,Ar,Fr,yr){if(Er!==null&&tr.isNodeMaterial)Er.setObject(yr,tr);if(Ya===!0)Cr.setState(tr,Fr,!1);if(tr.transparent===!0&&tr.side===v&&tr.forceSinglePass===!1)tr.side=g,tr.needsUpdate=!0,hi(tr,Ar,yr),tr.side=j,tr.needsUpdate=!0,hi(tr,Ar,yr),tr.side=v;else hi(tr,Ar,yr)}this.compile=function(tr,Ar,Fr=null){if(Fr===null)Fr=tr;if(Er!==null)Er.renderStart(tr,Ar,Fr);if(xr=Zr.get(Fr),xr.init(Ar),tn.push(xr),Fr.traverseVisible(function(Ur){if(Ur.isLight&&Ur.layers.test(Ar.layers)){if(xr.pushLight(Ur),Ur.castShadow)xr.pushShadow(Ur)}}),tr!==Fr)tr.traverseVisible(function(Ur){if(Ur.isLight&&Ur.layers.test(Ar.layers)){if(xr.pushLight(Ur),Ur.castShadow)xr.pushShadow(Ur)}});if(xr.setupLights(),Er!==null)Er.updateLights(xr.state.lightsArray);if(Ba=this.localClippingEnabled,Ya=Cr.init(this.clippingPlanes,Ba),Ya===!0)Cr.setGlobalState(this.clippingPlanes,Ar);if(Er!==null)Dr.render(xr.state.shadowsArray,Fr,Ar);let yr=new Set;if(tr.traverse(function(Ur){if(!(Ur.isMesh||Ur.isPoints||Ur.isLine||Ur.isSprite))return;let sa=Ur.material;if(sa)if(Array.isArray(sa))for(let ga=0;ga<sa.length;ga++){let la=sa[ga];mo(la,Fr,Ar,Ur),yr.add(la)}else mo(sa,Fr,Ar,Ur),yr.add(sa)}),xr=tn.pop(),Er!==null)Er.renderEnd();return yr},this.compileAsync=function(tr,Ar,Fr=null){let yr=this.compile(tr,Ar,Fr);return new Promise((Ur)=>{function sa(){if(yr.forEach(function(ga){let ma=fa.get(ga).currentProgram;if(ma===void 0||ma.isReady())yr.delete(ga)}),yr.size===0){Ur(tr);return}setTimeout(sa,10)}if(ha.get("KHR_parallel_shader_compile")!==null)sa();else setTimeout(sa,10)})};let Jo=null;function Oi(tr){if(Jo)Jo(tr)}function mi(){Ko.stop()}function rf(){Ko.start()}let Ko=new Of;if(Ko.setAnimationLoop(Oi),typeof self<"u")Ko.setContext(self);this.setAnimationLoop=function(tr){Jo=tr,pa.setAnimationLoop(tr),tr===null?Ko.stop():Ko.start()},pa.addEventListener("sessionstart",mi),pa.addEventListener("sessionend",rf),this.render=function(tr,Ar){if(Ar!==void 0&&Ar.isCamera!==!0){t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Pr===!0)return;if(Er!==null)Er.renderStart(tr,Ar);let Fr=pa.enabled===!0&&pa.isPresenting===!0,yr=Qn!==null&&(Mr===null||Fr)&&Qn.begin(Tr,Mr);if(tr.matrixWorldAutoUpdate===!0)tr.updateMatrixWorld();if(Ar.parent===null&&Ar.matrixWorldAutoUpdate===!0)Ar.updateMatrixWorld();if(pa.enabled===!0&&pa.isPresenting===!0&&(Qn===null||Qn.isCompositing()===!1)){if(pa.cameraAutoUpdate===!0)pa.updateCamera(Ar);Ar=pa.getCamera()}if(tr.isScene===!0)tr.onBeforeRender(Tr,tr,Ar,Mr);if(xr=Zr.get(tr,tn.length),xr.init(Ar),xr.state.textureUnits=va.getTextureUnits(),tn.push(xr),oo.multiplyMatrices(Ar.projectionMatrix,Ar.matrixWorldInverse),Ar.isArrayCamera)qa.setFromArrayCamera(Ar);else ya.setFromProjectionMatrix(oo,Ue,Ar.reversedDepth);if(Ba=this.localClippingEnabled,Ya=Cr.init(this.clippingPlanes,Ba),lr=$r.get(tr,hr.length),lr.init(),hr.push(lr),this.info.render.frame++,pa.enabled===!0&&pa.isPresenting===!0){let ga=Tr.xr.getDepthSensingMesh();if(ga!==null)Qs(ga,Ar,-1/0,Tr.sortObjects)}if(Qs(tr,Ar,0,Tr.sortObjects),lr.finish(),Er!==null)Er.updateLights(xr.state.lightsArray);if(Tr.sortObjects===!0)lr.sort(aa,Pa);if(no=pa.enabled===!1||pa.isPresenting===!1||pa.hasDepthSensing()===!1,no)Qr.addToRenderList(lr,tr);if(this.info.autoReset===!0)this.info.reset();if(Ya===!0)Cr.beginShadows();let Ur=xr.state.shadowsArray;if(Dr.render(Ur,tr,Ar),Ya===!0)Cr.endShadows();if((yr&&Qn.hasRenderPass())===!1){let ga=lr.opaque,la=lr.transmissive;if(xr.setupLights(),Ar.isArrayCamera){let ma=Ar.cameras;if(la.length>0)for(let ba=0,La=ma.length;ba<La;ba++){let ka=ma[ba];of(ga,la,tr,ka)}if(no)Qr.render(tr);for(let ba=0,La=ma.length;ba<La;ba++){let ka=ma[ba];af(lr,tr,ka,ka.viewport)}}else{if(la.length>0)of(ga,la,tr,Ar);if(no)Qr.render(tr);af(lr,tr,Ar)}}if(Mr!==null&&zr===0)va.updateMultisampleRenderTarget(Mr),va.updateRenderTargetMipmap(Mr);if(yr)Qn.end(Tr);if(tr.isScene===!0)tr.onAfterRender(Tr,tr,Ar);if(Jr.resetDefaultState(),Ir=-1,Lr=null,tn.pop(),tn.length>0){if(xr=tn[tn.length-1],va.setTextureUnits(xr.state.textureUnits),Ya===!0)Cr.setGlobalState(Tr.clippingPlanes,xr.state.camera)}else xr=null;if(hr.pop(),hr.length>0)lr=hr[hr.length-1];else lr=null;if(Er!==null)Er.renderEnd()};function Qs(tr,Ar,Fr,yr){if(tr.visible===!1)return;if(tr.layers.test(Ar.layers)){if(tr.isGroup)Fr=tr.renderOrder;else if(tr.isLOD){if(tr.autoUpdate===!0)tr.update(Ar)}else if(tr.isLight){if(xr.pushLight(tr),tr.castShadow)xr.pushShadow(tr)}else if(tr.isSprite){let ga=Ar.isArrayCamera?qa:ya;if(!tr.frustumCulled||tr.intersectsFrustum(ga)){if(yr)Ka.setFromMatrixPosition(tr.matrixWorld).applyMatrix4(oo);let la=Rr.update(tr),ma=tr.material;if(ma.visible)lr.push(tr,la,ma,Fr,Ka.z,null,Ar)}}else if(tr.isMesh||tr.isLine||tr.isPoints){let ga=Ar.isArrayCamera?qa:ya;if(!tr.frustumCulled||tr.intersectsFrustum(ga)){let la=Rr.update(tr),ma=tr.material;if(yr){if(tr.boundingSphere!==void 0){if(tr.boundingSphere===null)tr.computeBoundingSphere();Ka.copy(tr.boundingSphere.center)}else{if(la.boundingSphere===null)la.computeBoundingSphere();Ka.copy(la.boundingSphere.center)}Ka.applyMatrix4(tr.matrixWorld).applyMatrix4(oo)}if(Array.isArray(ma)){let ba=la.groups;for(let La=0,ka=ba.length;La<ka;La++){let Ea=ba[La],Ha=ma[Ea.materialIndex];if(Ha&&Ha.visible)lr.push(tr,la,Ha,Fr,Ka.z,Ea,Ar)}}else if(ma.visible)lr.push(tr,la,ma,Fr,Ka.z,null,Ar)}}}let sa=tr.children;for(let ga=0,la=sa.length;ga<la;ga++)Qs(sa[ga],Ar,Fr,yr)}function af(tr,Ar,Fr,yr){let{opaque:Ur,transmissive:sa,transparent:ga}=tr;if(xr.setupLightsView(Fr),Ya===!0)Cr.setGlobalState(Tr.clippingPlanes,Fr);if(yr)jr.viewport(Wr.copy(yr));if(Ur.length>0)Fi(Ur,Ar,Fr);if(sa.length>0)Fi(sa,Ar,Fr);if(ga.length>0)Fi(ga,Ar,Fr);jr.buffers.depth.setTest(!0),jr.buffers.depth.setMask(!0),jr.buffers.color.setMask(!0),jr.setPolygonOffset(!1)}function of(tr,Ar,Fr,yr){if((Fr.isScene===!0?Fr.overrideMaterial:null)!==null)return;if(xr.state.transmissionRenderTarget[yr.id]===void 0){let Ea=ha.has("EXT_color_buffer_half_float")||ha.has("EXT_color_buffer_float");xr.state.transmissionRenderTarget[yr.id]=new ce(1,1,{generateMipmaps:!0,type:Ea?T:b,minFilter:H,samples:Math.max(4,Ca.samples),stencilBuffer:Ye,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:a.workingColorSpace})}let sa=xr.state.transmissionRenderTarget[yr.id],ga=yr.viewport||Wr;sa.setSize(ga.z*Tr.transmissionResolutionScale,ga.w*Tr.transmissionResolutionScale);let la=Tr.getRenderTarget(),ma=Tr.getActiveCubeFace(),ba=Tr.getActiveMipmapLevel();if(Tr.setRenderTarget(sa),Tr.getClearColor(Br),Gr=Tr.getClearAlpha(),Gr<1)Tr.setClearColor(16777215,0.5);if(Tr.clear(),no)Qr.render(Fr);let La=Tr.toneMapping;Tr.toneMapping=P;let ka=yr.viewport;if(yr.viewport!==void 0)yr.viewport=void 0;if(xr.setupLightsView(yr),Ya===!0)Cr.setGlobalState(Tr.clippingPlanes,yr);if(Fi(tr,Fr,yr),va.updateMultisampleRenderTarget(sa),va.updateRenderTargetMipmap(sa),ha.has("WEBGL_multisampled_render_to_texture")===!1){let Ea=!1;for(let Ha=0,ao=Ar.length;Ha<ao;Ha++){let eo=Ar[Ha],{object:Ja,geometry:So,material:_a,group:Eo}=eo;if(_a.side===v&&Ja.layers.test(yr.layers)){let Za=_a.side;_a.side=g,_a.needsUpdate=!0,sf(Ja,Fr,yr,So,_a,Eo),_a.side=Za,_a.needsUpdate=!0,Ea=!0}}if(Ea===!0)va.updateMultisampleRenderTarget(sa),va.updateRenderTargetMipmap(sa)}if(Tr.setRenderTarget(la,ma,ba),Tr.setClearColor(Br,Gr),ka!==void 0)yr.viewport=ka;Tr.toneMapping=La}function Fi(tr,Ar,Fr){let yr=Ar.isScene===!0?Ar.overrideMaterial:null;for(let Ur=0,sa=tr.length;Ur<sa;Ur++){let ga=tr[Ur],{object:la,geometry:ma,group:ba}=ga,La=ga.material;if(La.allowOverride===!0&&yr!==null)La=yr;if(la.layers.test(Fr.layers))sf(la,Ar,Fr,ma,La,ba)}}function sf(tr,Ar,Fr,yr,Ur,sa){if(Er!==null&&Ur.isNodeMaterial)Er.setObject(tr,Ur);if(tr.onBeforeRender(Tr,Ar,Fr,yr,Ur,sa),tr.modelViewMatrix.multiplyMatrices(Fr.matrixWorldInverse,tr.matrixWorld),tr.normalMatrix.getNormalMatrix(tr.modelViewMatrix),Ur.onBeforeRender(Tr,Ar,Fr,yr,tr,sa),Ur.transparent===!0&&Ur.side===v&&Ur.forceSinglePass===!1)Ur.side=g,Ur.needsUpdate=!0,Tr.renderBufferDirect(Fr,Ar,yr,Ur,tr,sa),Ur.side=j,Ur.needsUpdate=!0,Tr.renderBufferDirect(Fr,Ar,yr,Ur,tr,sa),Ur.side=v;else Tr.renderBufferDirect(Fr,Ar,yr,Ur,tr,sa);tr.onAfterRender(Tr,Ar,Fr,yr,Ur,sa)}function lf(tr){let Ar=0;for(let Fr of tr)if(Fr.texture!==null)Ar++;return Ar}function hi(tr,Ar,Fr){if(Ar.isScene!==!0)Ar=ro;let yr=fa.get(tr),Ur=xr.state.lights,sa=xr.state.shadowsArray,ga=Ur.state.version,la=kr.getParameters(tr,Ur.state,sa,Ar,Fr,xr.state.lightProbeGridArray),ma=kr.getProgramCacheKey(la),ba=yr.programs;yr.environment=tr.isMeshStandardMaterial||tr.isMeshLambertMaterial||tr.isMeshPhongMaterial?Ar.environment:null,yr.fog=Ar.fog;let La=tr.isMeshStandardMaterial||tr.isMeshLambertMaterial&&!tr.envMap||tr.isMeshPhongMaterial&&!tr.envMap;if(yr.envMap=ea.get(tr.envMap||yr.environment,La),yr.envMapRotation=yr.environment!==null&&tr.envMap===null?Ar.environmentRotation:tr.envMapRotation,ba===void 0)tr.addEventListener("dispose",da),ba=new Map,yr.programs=ba,yr.programVariants=new Map;let ka=ba.get(ma);if(ka!==void 0){if(yr.currentProgram===ka&&yr.lightsStateVersion===ga)return uf(tr,la),ka}else{if(la.uniforms=kr.getUniforms(tr),Er!==null&&tr.isNodeMaterial)Er.build(tr,Fr,la);tr.onBeforeCompile(la,Tr),ka=kr.acquireProgram(la,ma),ba.set(ma,ka),yr.uniforms=la.uniforms}let Ea=yr.uniforms;if(!tr.isShaderMaterial&&!tr.isRawShaderMaterial||tr.clipping===!0)Ea.clippingPlanes=Cr.uniform;if(uf(tr,la),yr.needsLights=Md(tr),yr.lightsStateVersion=ga,yr.needsLights)Ea.ambientLightColor.value=Ur.state.ambient,Ea.sunLights.value=Ur.state.sun,Ea.sunLightShadows.value=Ur.state.sunShadow,Ea.directionalLights.value=Ur.state.directional,Ea.directionalLightShadows.value=Ur.state.directionalShadow,Ea.spotLights.value=Ur.state.spot,Ea.spotLightShadows.value=Ur.state.spotShadow,Ea.rectAreaLights.value=Ur.state.rectArea,Ea.ltc_1.value=Ur.state.rectAreaLTC1,Ea.ltc_2.value=Ur.state.rectAreaLTC2,Ea.pointLights.value=Ur.state.point,Ea.pointLightShadows.value=Ur.state.pointShadow,Ea.hemisphereLights.value=Ur.state.hemi,Ea.sunShadowMatrix.value=Ur.state.sunShadowMatrix,Ea.sunShadowCascade.value=Ur.state.sunShadowCascade,Ea.directionalShadowMatrix.value=Ur.state.directionalShadowMatrix,Ea.spotLightMatrix.value=Ur.state.spotLightMatrix,Ea.spotLightMap.value=Ur.state.spotLightMap,Ea.pointShadowMatrix.value=Ur.state.pointShadowMatrix;return yr.numLightProbeGrids=lf(xr.state.lightProbeGridArray),yr.currentProgram=ka,yr.uniformsList=null,ka}function Sd(tr,Ar,Fr,yr,Ur){let sa=fa.get(tr),ga=sa.currentProgram.id+","+yr+","+Ur,la=sa.programVariants.get(ga);if(la===void 0)la=hi(tr,Ar,Fr),sa.programVariants.set(ga,la);else sa.currentProgram=la,sa.uniformsList=null,sa.outputColorSpace=yr,sa.toneMapping=Ur;return la}function ff(tr){if(tr.uniformsList===null){let Ar=tr.currentProgram.getUniforms();tr.uniformsList=_i.seqWithValue(Ar.seq,tr.uniforms)}return tr.uniformsList}function uf(tr,Ar){let Fr=fa.get(tr);Fr.outputColorSpace=Ar.outputColorSpace,Fr.batching=Ar.batching,Fr.batchingColor=Ar.batchingColor,Fr.instancing=Ar.instancing,Fr.instancingColor=Ar.instancingColor,Fr.instancingMorph=Ar.instancingMorph,Fr.skinning=Ar.skinning,Fr.morphTargets=Ar.morphTargets,Fr.morphNormals=Ar.morphNormals,Fr.morphColors=Ar.morphColors,Fr.morphTargetsCount=Ar.morphTargetsCount,Fr.numClippingPlanes=Ar.numClippingPlanes,Fr.numIntersection=Ar.numClipIntersection,Fr.vertexAlphas=Ar.vertexAlphas,Fr.vertexTangents=Ar.vertexTangents,Fr.toneMapping=Ar.toneMapping}function vd(tr,Ar,Fr,yr,Ur){if(Ar.isScene!==!0)Ar=ro;va.resetTextureUnits();let sa=Ar.fog,ga=yr.isMeshStandardMaterial||yr.isMeshLambertMaterial||yr.isMeshPhongMaterial?Ar.environment:null,la=Mr===null?Tr.outputColorSpace:Mr.isXRRenderTarget===!0?Mr.texture.colorSpace:a.workingColorSpace,ma=yr.isMeshStandardMaterial||yr.isMeshLambertMaterial&&!yr.envMap||yr.isMeshPhongMaterial&&!yr.envMap,ba=ea.get(yr.envMap||ga,ma),La=yr.vertexColors===!0&&!!Fr.attributes.color&&Fr.attributes.color.itemSize===4,ka=!!Fr.attributes.tangent&&(!!yr.normalMap||yr.anisotropy>0),Ea=!!Fr.morphAttributes.position,Ha=!!Fr.morphAttributes.normal,ao=!!Fr.morphAttributes.color,eo=P;if(yr.toneMapped){if(Mr===null||Mr.isXRRenderTarget===!0)eo=Tr.toneMapping}let Ja=Fr.morphAttributes.position||Fr.morphAttributes.normal||Fr.morphAttributes.color,So=Ja!==void 0?Ja.length:0,_a=fa.get(yr),Eo=xr.state.lights;if(Ya===!0){if(Ba===!0||tr!==Lr){let to=tr===Lr&&yr.id===Ir;Cr.setState(yr,tr,to)}}let Za=!1,Zo=!1;if(yr.version===_a.__version){if(_a.needsLights&&_a.lightsStateVersion!==Eo.state.version)Za=!0;else if(Ur.isBatchedMesh&&_a.batching===!1)Za=!0;else if(!Ur.isBatchedMesh&&_a.batching===!0)Za=!0;else if(Ur.isBatchedMesh&&_a.batchingColor===!0&&Ur._colorsTexture===null)Za=!0;else if(Ur.isBatchedMesh&&_a.batchingColor===!1&&Ur._colorsTexture!==null)Za=!0;else if(Ur.isInstancedMesh&&_a.instancing===!1)Za=!0;else if(!Ur.isInstancedMesh&&_a.instancing===!0)Za=!0;else if(Ur.isSkinnedMesh&&_a.skinning===!1)Za=!0;else if(!Ur.isSkinnedMesh&&_a.skinning===!0)Za=!0;else if(Ur.isInstancedMesh&&_a.instancingColor===!0&&Ur.instanceColor===null)Za=!0;else if(Ur.isInstancedMesh&&_a.instancingColor===!1&&Ur.instanceColor!==null)Za=!0;else if(Ur.isInstancedMesh&&_a.instancingMorph===!0&&Ur.morphTexture===null)Za=!0;else if(Ur.isInstancedMesh&&_a.instancingMorph===!1&&Ur.morphTexture!==null)Za=!0;else if(_a.envMap!==ba)Za=!0;else if(yr.fog===!0&&_a.fog!==sa)Za=!0;else if(_a.numClippingPlanes!==void 0&&(_a.numClippingPlanes!==Cr.numPlanes||_a.numIntersection!==Cr.numIntersection))Za=!0;else if(_a.vertexAlphas!==La)Za=!0;else if(_a.vertexTangents!==ka)Za=!0;else if(_a.morphTargets!==Ea)Za=!0;else if(_a.morphNormals!==Ha)Za=!0;else if(_a.morphColors!==ao)Za=!0;else if(_a.morphTargetsCount!==So)Za=!0;else if(_a.numLightProbeGrids!==lf(xr.state.lightProbeGridArray))Za=!0;else if(_a.outputColorSpace!==la||_a.toneMapping!==eo)Zo=!0}else Za=!0,_a.__version=yr.version;let vo=_a.currentProgram;if(Za===!0||Zo===!0){if(vo=Zo===!0?Sd(yr,Ar,Ur,la,eo):hi(yr,Ar,Ur),Er&&yr.isNodeMaterial)Er.onUpdateProgram(yr,vo,_a)}let Bi=!1,Ho=!1,$o=!1,Xa=vo.getUniforms(),ho=_a.uniforms;if(jr.useProgram(vo.program))Bi=!0,Ho=!0,$o=!0;if(yr.id!==Ir)Ir=yr.id,Ho=!0;if(Bi||Lr!==tr){if(jr.buffers.depth.getReversed()&&tr.reversedDepth!==!0)tr._reversedDepth=!0,tr.updateProjectionMatrix();Xa.setValue(Sr,"projectionMatrix",tr.projectionMatrix),Xa.setValue(Sr,"viewMatrix",tr.matrixWorldInverse);let so=Xa.map.cameraPosition;if(so!==void 0)so.setValue(Sr,Va.setFromMatrixPosition(tr.matrixWorld));if(Ca.logarithmicDepthBuffer)Xa.setValue(Sr,"logDepthBufFC",2/(Math.log(tr.far+1)/Math.LN2));if(yr.isMeshPhongMaterial||yr.isMeshToonMaterial||yr.isMeshLambertMaterial||yr.isMeshBasicMaterial||yr.isMeshStandardMaterial||yr.isShaderMaterial)Xa.setValue(Sr,"isOrthographic",tr.isOrthographicCamera===!0);if(Lr!==tr)Lr=tr,Ho=!0,$o=!0}if(_a.needsLights){if(Eo.state.sunShadowMap.length>0)Xa.setValue(Sr,"sunShadowMap",Eo.state.sunShadowMap,va);if(Eo.state.directionalShadowMap.length>0)Xa.setValue(Sr,"directionalShadowMap",Eo.state.directionalShadowMap,va);if(Eo.state.spotShadowMap.length>0)Xa.setValue(Sr,"spotShadowMap",Eo.state.spotShadowMap,va);if(Eo.state.pointShadowMap.length>0)Xa.setValue(Sr,"pointShadowMap",Eo.state.pointShadowMap,va)}if(Ur.isSkinnedMesh){Xa.setOptional(Sr,Ur,"bindMatrix"),Xa.setOptional(Sr,Ur,"bindMatrixInverse");let to=Ur.skeleton;if(to){if(to.boneTexture===null)to.computeBoneTexture();Xa.setValue(Sr,"boneTexture",to.boneTexture,va)}}if(Ur.isBatchedMesh){if(Xa.setOptional(Sr,Ur,"batchingTexture"),Xa.setValue(Sr,"batchingTexture",Ur._matricesTexture,va),Xa.setOptional(Sr,Ur,"batchingIdTexture"),Xa.setValue(Sr,"batchingIdTexture",Ur._indirectTexture,va),Xa.setOptional(Sr,Ur,"batchingColorTexture"),Ur._colorsTexture!==null)Xa.setValue(Sr,"batchingColorTexture",Ur._colorsTexture,va)}let bo=Fr.morphAttributes;if(bo.position!==void 0||bo.normal!==void 0||bo.color!==void 0)ua.update(Ur,Fr,vo);if(Ho||_a.receiveShadow!==Ur.receiveShadow)_a.receiveShadow=Ur.receiveShadow,Xa.setValue(Sr,"receiveShadow",Ur.receiveShadow);if((yr.isMeshStandardMaterial||yr.isMeshLambertMaterial||yr.isMeshPhongMaterial)&&yr.envMap===null&&Ar.environment!==null)ho.envMapIntensity.value=Ar.environmentIntensity;if(ho.dfgLUT!==void 0)ho.dfgLUT.value=gx();if(Ho){if(Xa.setValue(Sr,"toneMappingExposure",Tr.toneMappingExposure),_a.needsLights)Ed(ho,$o);if(sa&&yr.fog===!0)Hr.refreshFogUniforms(ho,sa);if(Hr.refreshMaterialUniforms(ho,yr,qr,Nr,xr.state.transmissionRenderTarget[tr.id]),_a.needsLights&&_a.numLightProbeGrids>0){let to=mr,so=0;for(let yo of xr.state.lightProbeGridArray){if(yo.texture===null)continue;to.textures[so]=yo.texture,to.min[so]=yo.boundingBox.min,to.max[so]=yo.boundingBox.max,to.resolution[so]=yo.resolution,to.intensity[so]=yo.intensity,so++}for(let yo in to)to[yo].length=so;ho.probesSH.value=to.textures,ho.probesMin.value=to.min,ho.probesMax.value=to.max,ho.probesResolution.value=to.resolution,ho.probesIntensity.value=to.intensity}_i.upload(Sr,ff(_a),ho,va)}if(yr.isShaderMaterial&&yr.uniformsNeedUpdate===!0)_i.upload(Sr,ff(_a),ho,va),yr.uniformsNeedUpdate=!1;if(yr.isSpriteMaterial)Xa.setValue(Sr,"center",Ur.center);if(Xa.setValue(Sr,"modelViewMatrix",Ur.modelViewMatrix),Xa.setValue(Sr,"normalMatrix",Ur.normalMatrix),Xa.setValue(Sr,"modelMatrix",Ur.matrixWorld),yr.uniformsGroups!==void 0){let to=yr.uniformsGroups;for(let so=0,yo=to.length;so<yo;so++){let cf=to[so];ra.update(cf,vo),ra.bind(cf,vo)}}return vo}function Ed(tr,Ar){tr.ambientLightColor.needsUpdate=Ar,tr.sunLights.needsUpdate=Ar,tr.sunLightShadows.needsUpdate=Ar,tr.directionalLights.needsUpdate=Ar,tr.directionalLightShadows.needsUpdate=Ar,tr.pointLights.needsUpdate=Ar,tr.pointLightShadows.needsUpdate=Ar,tr.spotLights.needsUpdate=Ar,tr.spotLightShadows.needsUpdate=Ar,tr.rectAreaLights.needsUpdate=Ar,tr.hemisphereLights.needsUpdate=Ar}function Md(tr){return tr.isMeshLambertMaterial||tr.isMeshToonMaterial||tr.isMeshPhongMaterial||tr.isMeshStandardMaterial||tr.isShadowMaterial||tr.isShaderMaterial&&tr.lights===!0}this.getActiveCubeFace=function(){return Or},this.getActiveMipmapLevel=function(){return zr},this.getRenderTarget=function(){return Mr},this.setRenderTargetTextures=function(tr,Ar,Fr){let yr=fa.get(tr);if(yr.__autoAllocateDepthBuffer=tr.resolveDepthBuffer===!1,yr.__autoAllocateDepthBuffer===!1)yr.__useRenderToTexture=!1;fa.get(tr.texture).__webglTexture=Ar,fa.get(tr.depthTexture).__webglTexture=yr.__autoAllocateDepthBuffer?void 0:Fr,yr.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(tr,Ar){let Fr=fa.get(tr);Fr.__webglFramebuffer=Ar,Fr.__useDefaultFramebuffer=Ar===void 0},this.setRenderTarget=function(tr,Ar=0,Fr=0){Mr=tr,Or=Ar,zr=Fr;let yr=null,Ur=!1,sa=!1;if(tr){let la=fa.get(tr);if(la.__useDefaultFramebuffer!==void 0){jr.bindFramebuffer(Sr.FRAMEBUFFER,la.__webglFramebuffer),Wr.copy(tr.viewport),oa.copy(tr.scissor),na=tr.scissorTest,jr.viewport(Wr),jr.scissor(oa),jr.setScissorTest(na),Ir=-1;return}else if(la.__webglFramebuffer===void 0)va.setupRenderTarget(tr);else if(la.__hasExternalTextures)va.rebindTextures(tr,fa.get(tr.texture).__webglTexture,fa.get(tr.depthTexture).__webglTexture);else if(tr.depthBuffer){let La=tr.depthTexture;if(la.__boundDepthTexture!==La){if(La!==null&&fa.has(La)&&(tr.width!==La.image.width||tr.height!==La.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");va.setupDepthRenderbuffer(tr)}}let ma=tr.texture;if(ma.isData3DTexture||ma.isDataArrayTexture||ma.isCompressedArrayTexture)sa=!0;let ba=fa.get(tr).__webglFramebuffer;if(tr.isWebGLCubeRenderTarget){if(Array.isArray(ba[Ar]))yr=ba[Ar][Fr];else yr=ba[Ar];Ur=!0}else if(tr.samples>0&&va.useMultisampledRTT(tr)===!1)yr=fa.get(tr).__webglMultisampledFramebuffer;else if(Array.isArray(ba))yr=ba[Fr];else yr=ba;Wr.copy(tr.viewport),oa.copy(tr.scissor),na=tr.scissorTest}else Wr.copy(Ma).multiplyScalar(qr).round(),oa.copy(Ta).multiplyScalar(qr).round(),na=Ra;if(Fr!==0)yr=vr;if(jr.bindFramebuffer(Sr.FRAMEBUFFER,yr))jr.drawBuffers(tr,yr);if(jr.viewport(Wr),jr.scissor(oa),jr.setScissorTest(na),Ur){let la=fa.get(tr.texture);Sr.framebufferTexture2D(Sr.FRAMEBUFFER,Sr.COLOR_ATTACHMENT0,Sr.TEXTURE_CUBE_MAP_POSITIVE_X+Ar,la.__webglTexture,Fr)}else if(sa){let la=Ar;for(let ma=0;ma<tr.textures.length;ma++){let ba=fa.get(tr.textures[ma]);Sr.framebufferTextureLayer(Sr.FRAMEBUFFER,Sr.COLOR_ATTACHMENT0+ma,ba.__webglTexture,Fr,la)}}else if(tr!==null&&Fr!==0){let la=fa.get(tr.texture);Sr.framebufferTexture2D(Sr.FRAMEBUFFER,Sr.COLOR_ATTACHMENT0,Sr.TEXTURE_2D,la.__webglTexture,Fr)}Ir=-1};function df(tr){let Ar=fa.get(tr);if(Ar.__readFormat!==tr.format||Ar.__readType!==tr.type)Ar.__readFormat=tr.format,Ar.__readType=tr.type,Ar.__formatReadable=Ca.textureFormatReadable(tr.format),Ar.__typeReadable=Ca.textureTypeReadable(tr.type);return Ar}if(this.readRenderTargetPixels=function(tr,Ar,Fr,yr,Ur,sa,ga,la=0){if(!(tr&&tr.isWebGLRenderTarget)){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ma=fa.get(tr).__webglFramebuffer;if(tr.isWebGLCubeRenderTarget&&ga!==void 0)ma=ma[ga];if(Array.isArray(ma))ma=ma[0];if(ma){let ba=jr.getBoundFramebuffer(Sr.READ_FRAMEBUFFER);jr.bindFramebuffer(Sr.READ_FRAMEBUFFER,ma);try{let La=tr.textures[la],{format:ka,type:Ea}=La;if(tr.textures.length>1)Sr.readBuffer(Sr.COLOR_ATTACHMENT0+la);let Ha=df(La);if(Ha.__formatReadable===!1){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ha.__typeReadable===!1){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(Ar>=0&&Ar<=tr.width-yr&&(Fr>=0&&Fr<=tr.height-Ur))Sr.readPixels(Ar,Fr,yr,Ur,Yr.convert(ka),Yr.convert(Ea),sa)}finally{jr.bindFramebuffer(Sr.READ_FRAMEBUFFER,ba)}}},this.readRenderTargetPixelsAsync=async function(tr,Ar,Fr,yr,Ur,sa,ga,la=0){if(!(tr&&tr.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ma=fa.get(tr).__webglFramebuffer;if(tr.isWebGLCubeRenderTarget&&ga!==void 0)ma=ma[ga];if(Array.isArray(ma))ma=ma[0];if(ma)if(Ar>=0&&Ar<=tr.width-yr&&(Fr>=0&&Fr<=tr.height-Ur)){let ba=jr.getBoundFramebuffer(Sr.READ_FRAMEBUFFER);jr.bindFramebuffer(Sr.READ_FRAMEBUFFER,ma);let La=tr.textures[la],{format:ka,type:Ea}=La;if(tr.textures.length>1)Sr.readBuffer(Sr.COLOR_ATTACHMENT0+la);let Ha=df(La);if(Ha.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ha.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ao=Sr.createBuffer();Sr.bindBuffer(Sr.PIXEL_PACK_BUFFER,ao),Sr.bufferData(Sr.PIXEL_PACK_BUFFER,sa.byteLength,Sr.STREAM_READ),Sr.readPixels(Ar,Fr,yr,Ur,Yr.convert(ka),Yr.convert(Ea),0),Sr.bindBuffer(Sr.PIXEL_PACK_BUFFER,null),jr.bindFramebuffer(Sr.READ_FRAMEBUFFER,ba);let eo=Sr.fenceSync(Sr.SYNC_GPU_COMMANDS_COMPLETE,0);return Sr.flush(),await ur(Sr,eo,4),Sr.bindBuffer(Sr.PIXEL_PACK_BUFFER,ao),Sr.getBufferSubData(Sr.PIXEL_PACK_BUFFER,0,sa),Sr.bindBuffer(Sr.PIXEL_PACK_BUFFER,null),Sr.deleteBuffer(ao),Sr.deleteSync(eo),sa}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(tr,Ar=null,Fr=0){let yr=Math.pow(2,-Fr),Ur=Math.floor(tr.image.width*yr),sa=Math.floor(tr.image.height*yr),ga=Ar!==null?Ar.x:0,la=Ar!==null?Ar.y:0;va.setTexture2D(tr,0),jr.activeTexture(Sr.TEXTURE0),Sr.copyTexSubImage2D(Sr.TEXTURE_2D,Fr,0,0,ga,la,Ur,sa),jr.unbindTexture()},this.copyTextureToTexture=function(tr,Ar,Fr=null,yr=null,Ur=0,sa=0){let ga,la,ma,ba,La,ka,Ea,Ha,ao,eo=tr.isCompressedTexture?tr.mipmaps[sa]:tr.image;if(Fr!==null)ga=Fr.max.x-Fr.min.x,la=Fr.max.y-Fr.min.y,ma=Fr.isBox3?Fr.max.z-Fr.min.z:1,ba=Fr.min.x,La=Fr.min.y,ka=Fr.isBox3?Fr.min.z:0;else{let Xa=Math.pow(2,-Ur);if(ga=Math.floor(tr.width*Xa),la=Math.floor(tr.height*Xa),tr.isDataArrayTexture)ma=eo.depth;else if(tr.isData3DTexture)ma=Math.floor(eo.depth*Xa);else ma=1;ba=0,La=0,ka=0}if(yr!==null)Ea=yr.x,Ha=yr.y,ao=yr.z;else Ea=0,Ha=0,ao=0;let Ja=Yr.convert(Ar.format),So=Yr.convert(Ar.type),_a;if(Ar.isData3DTexture)va.setTexture3D(Ar,0),_a=Sr.TEXTURE_3D;else if(Ar.isDataArrayTexture||Ar.isCompressedArrayTexture)va.setTexture2DArray(Ar,0),_a=Sr.TEXTURE_2D_ARRAY;else va.setTexture2D(Ar,0),_a=Sr.TEXTURE_2D;jr.activeTexture(Sr.TEXTURE0),jr.pixelStorei(Sr.UNPACK_FLIP_Y_WEBGL,Ar.flipY),jr.pixelStorei(Sr.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Ar.premultiplyAlpha),jr.pixelStorei(Sr.UNPACK_ALIGNMENT,Ar.unpackAlignment);let Eo=jr.getParameter(Sr.UNPACK_ROW_LENGTH),Za=jr.getParameter(Sr.UNPACK_IMAGE_HEIGHT),Zo=jr.getParameter(Sr.UNPACK_SKIP_PIXELS),vo=jr.getParameter(Sr.UNPACK_SKIP_ROWS),Bi=jr.getParameter(Sr.UNPACK_SKIP_IMAGES);jr.pixelStorei(Sr.UNPACK_ROW_LENGTH,eo.width),jr.pixelStorei(Sr.UNPACK_IMAGE_HEIGHT,eo.height),jr.pixelStorei(Sr.UNPACK_SKIP_PIXELS,ba),jr.pixelStorei(Sr.UNPACK_SKIP_ROWS,La),jr.pixelStorei(Sr.UNPACK_SKIP_IMAGES,ka);let Ho=tr.isDataArrayTexture||tr.isData3DTexture,$o=Ar.isDataArrayTexture||Ar.isData3DTexture;if(tr.isDepthTexture){let Xa=fa.get(tr),ho=fa.get(Ar),bo=fa.get(Xa.__renderTarget),to=fa.get(ho.__renderTarget);jr.bindFramebuffer(Sr.READ_FRAMEBUFFER,bo.__webglFramebuffer),jr.bindFramebuffer(Sr.DRAW_FRAMEBUFFER,to.__webglFramebuffer);for(let so=0;so<ma;so++){if(Ho)Sr.framebufferTextureLayer(Sr.READ_FRAMEBUFFER,Sr.COLOR_ATTACHMENT0,fa.get(tr).__webglTexture,Ur,ka+so),Sr.framebufferTextureLayer(Sr.DRAW_FRAMEBUFFER,Sr.COLOR_ATTACHMENT0,fa.get(Ar).__webglTexture,sa,ao+so);Sr.blitFramebuffer(ba,La,ba+ga,La+la,Ea,Ha,Ea+ga,Ha+la,Sr.DEPTH_BUFFER_BIT,Sr.NEAREST)}jr.bindFramebuffer(Sr.READ_FRAMEBUFFER,null),jr.bindFramebuffer(Sr.DRAW_FRAMEBUFFER,null)}else if(Ur!==0||tr.isRenderTargetTexture||fa.has(tr)){let Xa=fa.get(tr),ho=fa.get(Ar);jr.bindFramebuffer(Sr.READ_FRAMEBUFFER,br),jr.bindFramebuffer(Sr.DRAW_FRAMEBUFFER,wr);for(let bo=0;bo<ma;bo++){if(Ho)Sr.framebufferTextureLayer(Sr.READ_FRAMEBUFFER,Sr.COLOR_ATTACHMENT0,Xa.__webglTexture,Ur,ka+bo);else Sr.framebufferTexture2D(Sr.READ_FRAMEBUFFER,Sr.COLOR_ATTACHMENT0,Sr.TEXTURE_2D,Xa.__webglTexture,Ur);if($o)Sr.framebufferTextureLayer(Sr.DRAW_FRAMEBUFFER,Sr.COLOR_ATTACHMENT0,ho.__webglTexture,sa,ao+bo);else Sr.framebufferTexture2D(Sr.DRAW_FRAMEBUFFER,Sr.COLOR_ATTACHMENT0,Sr.TEXTURE_2D,ho.__webglTexture,sa);if(Ur!==0)Sr.blitFramebuffer(ba,La,ba+ga,La+la,Ea,Ha,Ea+ga,Ha+la,Sr.COLOR_BUFFER_BIT,Sr.NEAREST);else if($o)Sr.copyTexSubImage3D(_a,sa,Ea,Ha,ao+bo,ba,La,ga,la);else Sr.copyTexSubImage2D(_a,sa,Ea,Ha,ba,La,ga,la)}jr.bindFramebuffer(Sr.READ_FRAMEBUFFER,null),jr.bindFramebuffer(Sr.DRAW_FRAMEBUFFER,null)}else if($o)if(tr.isDataTexture||tr.isData3DTexture)Sr.texSubImage3D(_a,sa,Ea,Ha,ao,ga,la,ma,Ja,So,eo.data);else if(Ar.isCompressedArrayTexture)Sr.compressedTexSubImage3D(_a,sa,Ea,Ha,ao,eo.width,eo.height,ma,Ja,eo.data);else Sr.texSubImage3D(_a,sa,Ea,Ha,ao,ga,la,ma,Ja,So,eo);else if(tr.isDataTexture)Sr.texSubImage2D(Sr.TEXTURE_2D,sa,Ea,Ha,ga,la,Ja,So,eo.data);else if(tr.isCompressedTexture)Sr.compressedTexSubImage2D(Sr.TEXTURE_2D,sa,Ea,Ha,eo.width,eo.height,Ja,eo.data);else Sr.texSubImage2D(Sr.TEXTURE_2D,sa,Ea,Ha,ga,la,Ja,So,eo);if(jr.pixelStorei(Sr.UNPACK_ROW_LENGTH,Eo),jr.pixelStorei(Sr.UNPACK_IMAGE_HEIGHT,Za),jr.pixelStorei(Sr.UNPACK_SKIP_PIXELS,Zo),jr.pixelStorei(Sr.UNPACK_SKIP_ROWS,vo),jr.pixelStorei(Sr.UNPACK_SKIP_IMAGES,Bi),sa===0&&Ar.generateMipmaps===!0&&Ar.mipmapsAutoUpdate===!0)Sr.generateMipmap(_a);jr.unbindTexture()},this.initRenderTarget=function(tr){if(fa.get(tr).__webglFramebuffer===void 0)va.setupRenderTarget(tr)},this.initTexture=function(tr){if(tr.isCubeTexture)va.setTextureCube(tr,0);else if(tr.isData3DTexture)va.setTexture3D(tr,0);else if(tr.isDataArrayTexture||tr.isCompressedArrayTexture)va.setTexture2DArray(tr,0);else va.setTexture2D(tr,0);jr.unbindTexture()},this.resetState=function(){Or=0,zr=0,Mr=null,jr.reset(),Jr.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ue}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(V){this._outputColorSpace=V;let we=this.getContext();we.drawingBufferColorSpace=a._getDrawingBufferColorSpace(V),we.unpackColorSpace=a._getUnpackColorSpace()}}var tu={type:"change"},il={type:"start"},ru={type:"end"},Ki=new Yn,nu=new q,_x=Math.cos(70*qn.DEG2RAD),uo=new e,Mo=2*Math.PI,$a={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ol=0.000001;class sl extends As{constructor(V,we=null){super(V,we);if(this.state=$a.NONE,this.target=new e,this.cursor=new e,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Je.ROTATE,MIDDLE:Je.DOLLY,RIGHT:Je.PAN},this.touches={ONE:Qe.ROTATE,TWO:Qe.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new e,this._lastQuaternion=new k,this._lastTargetPosition=new e,this._quat=new k().setFromUnitVectors(V.up,new e(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ps,this._sphericalDelta=new ps,this._scale=1,this._panOffset=new e,this._rotateStart=new n,this._rotateEnd=new n,this._rotateDelta=new n,this._panStart=new n,this._panEnd=new n,this._panDelta=new n,this._dollyStart=new n,this._dollyEnd=new n,this._dollyDelta=new n,this._dollyDirection=new e,this._mouse=new n,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=vx.bind(this),this._onPointerDown=Sx.bind(this),this._onPointerUp=Ex.bind(this),this._onContextMenu=wx.bind(this),this._onMouseWheel=Ax.bind(this),this._onKeyDown=Rx.bind(this),this._onTouchStart=Cx.bind(this),this._onTouchMove=bx.bind(this),this._onMouseDown=Mx.bind(this),this._onMouseMove=Tx.bind(this),this._interceptControlDown=Px.bind(this),this._interceptControlUp=Lx.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(V){if(this._cursorStyle=V,V==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(V){super.connect(V),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=$a.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(V){V.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=V}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(tu),this.update(),this.state=$a.NONE}pan(V,we){this._pan(V,we),this.update()}dollyIn(V){this._dollyIn(V),this.update()}dollyOut(V){this._dollyOut(V),this.update()}rotateLeft(V){this._rotateLeft(V),this.update()}rotateUp(V){this._rotateUp(V),this.update()}update(V=null){let we=this.object.position;if(uo.copy(we).sub(this.target),uo.applyQuaternion(this._quat),this._spherical.setFromVector3(uo),this.autoRotate&&this.state===$a.NONE)this._rotateLeft(this._getAutoRotationAngle(V));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let ne=this.minAzimuthAngle,Ge=this.maxAzimuthAngle;if(isFinite(ne)&&isFinite(Ge)){if(ne<-Math.PI)ne+=Mo;else if(ne>Math.PI)ne-=Mo;if(Ge<-Math.PI)Ge+=Mo;else if(Ge>Math.PI)Ge-=Mo;if(ne<=Ge)this._spherical.theta=Math.max(ne,Math.min(Ge,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(ne+Ge)/2?Math.max(ne,this._spherical.theta):Math.min(Ge,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let Ye=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Xe=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),Ye=Xe!=this._spherical.radius}if(uo.setFromSpherical(this._spherical),uo.applyQuaternion(this._quatInverse),we.copy(this.target).add(uo),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Xe=null;if(this.object.isPerspectiveCamera){let It=uo.length();Xe=this._clampDistance(It*this._scale);let er=It-Xe;this.object.position.addScaledVector(this._dollyDirection,er),this.object.updateMatrixWorld(),Ye=!!er}else if(this.object.isOrthographicCamera){let It=new e(this._mouse.x,this._mouse.y,0);It.unproject(this.object);let er=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),Ye=er!==this.object.zoom;let pr=new e(this._mouse.x,this._mouse.y,0);pr.unproject(this.object),this.object.position.sub(pr).add(It),this.object.updateMatrixWorld(),Xe=uo.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Xe!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Xe).add(this.object.position);else if(Ki.origin.copy(this.object.position),Ki.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ki.direction))<_x)this.object.lookAt(this.target);else nu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ki.intersectPlane(nu,this.target)}else if(this.object.isOrthographicCamera){let Xe=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Xe!==this.object.zoom)this.object.updateProjectionMatrix(),Ye=!0}if(this._scale=1,this._performCursorZoom=!1,Ye||this._lastPosition.distanceToSquared(this.object.position)>ol||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ol||this._lastTargetPosition.distanceToSquared(this.target)>ol)return this.dispatchEvent(tu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(V){if(V!==null)return Mo/60*this.autoRotateSpeed*V;else return Mo/60/60*this.autoRotateSpeed}_getZoomScale(V){let we=Math.abs(V*0.01);return Math.pow(0.95,this.zoomSpeed*we)}_rotateLeft(V){this._sphericalDelta.theta-=V}_rotateUp(V){this._sphericalDelta.phi-=V}_panLeft(V,we){uo.setFromMatrixColumn(we,0),uo.multiplyScalar(-V),this._panOffset.add(uo)}_panUp(V,we){if(this.screenSpacePanning===!0)uo.setFromMatrixColumn(we,1);else uo.setFromMatrixColumn(we,0),uo.crossVectors(this.object.up,uo);uo.multiplyScalar(V),this._panOffset.add(uo)}_pan(V,we){let ne=this.domElement;if(this.object.isPerspectiveCamera){let Ge=this.object.position;uo.copy(Ge).sub(this.target);let Ye=uo.length();Ye*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*V*Ye/ne.clientHeight,this.object.matrix),this._panUp(2*we*Ye/ne.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(V*(this.object.right-this.object.left)/this.object.zoom/ne.clientWidth,this.object.matrix),this._panUp(we*(this.object.top-this.object.bottom)/this.object.zoom/ne.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(V){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=V;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(V){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=V;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(V,we){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let ne=this.domElement.getBoundingClientRect(),Ge=V-ne.left,Ye=we-ne.top,{width:Xe,height:It}=ne;this._mouse.x=Ge/Xe*2-1,this._mouse.y=-(Ye/It)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(V){return Math.max(this.minDistance,Math.min(this.maxDistance,V))}_handleMouseDownRotate(V){this._rotateStart.set(V.clientX,V.clientY)}_handleMouseDownDolly(V){this._updateZoomParameters(V.clientX,V.clientY),this._dollyStart.set(V.clientX,V.clientY)}_handleMouseDownPan(V){this._panStart.set(V.clientX,V.clientY)}_handleMouseMoveRotate(V){this._rotateEnd.set(V.clientX,V.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let we=this.domElement;this._rotateLeft(Mo*this._rotateDelta.x/we.clientHeight),this._rotateUp(Mo*this._rotateDelta.y/we.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(V){if(this._dollyEnd.set(V.clientX,V.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(V){this._panEnd.set(V.clientX,V.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(V){if(this._updateZoomParameters(V.clientX,V.clientY),V.deltaY<0)this._dollyIn(this._getZoomScale(V.deltaY));else if(V.deltaY>0)this._dollyOut(this._getZoomScale(V.deltaY));this.update()}_handleKeyDown(V){let we=!1;switch(V.code){case this.keys.UP:if(V.ctrlKey||V.metaKey||V.shiftKey){if(this.enableRotate)this._rotateUp(Mo*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);we=!0;break;case this.keys.BOTTOM:if(V.ctrlKey||V.metaKey||V.shiftKey){if(this.enableRotate)this._rotateUp(-Mo*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);we=!0;break;case this.keys.LEFT:if(V.ctrlKey||V.metaKey||V.shiftKey){if(this.enableRotate)this._rotateLeft(Mo*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);we=!0;break;case this.keys.RIGHT:if(V.ctrlKey||V.metaKey||V.shiftKey){if(this.enableRotate)this._rotateLeft(-Mo*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);we=!0;break}if(we)V.preventDefault(),this.update()}_handleTouchStartRotate(V){if(this._pointers.length===1)this._rotateStart.set(V.pageX,V.pageY);else{let we=this._getSecondPointerPosition(V),ne=0.5*(V.pageX+we.x),Ge=0.5*(V.pageY+we.y);this._rotateStart.set(ne,Ge)}}_handleTouchStartPan(V){if(this._pointers.length===1)this._panStart.set(V.pageX,V.pageY);else{let we=this._getSecondPointerPosition(V),ne=0.5*(V.pageX+we.x),Ge=0.5*(V.pageY+we.y);this._panStart.set(ne,Ge)}}_handleTouchStartDolly(V){let we=this._getSecondPointerPosition(V),ne=V.pageX-we.x,Ge=V.pageY-we.y,Ye=Math.sqrt(ne*ne+Ge*Ge);this._dollyStart.set(0,Ye)}_handleTouchStartDollyPan(V){if(this.enableZoom)this._handleTouchStartDolly(V);if(this.enablePan)this._handleTouchStartPan(V)}_handleTouchStartDollyRotate(V){if(this.enableZoom)this._handleTouchStartDolly(V);if(this.enableRotate)this._handleTouchStartRotate(V)}_handleTouchMoveRotate(V){if(this._pointers.length==1)this._rotateEnd.set(V.pageX,V.pageY);else{let ne=this._getSecondPointerPosition(V),Ge=0.5*(V.pageX+ne.x),Ye=0.5*(V.pageY+ne.y);this._rotateEnd.set(Ge,Ye)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let we=this.domElement;this._rotateLeft(Mo*this._rotateDelta.x/we.clientHeight),this._rotateUp(Mo*this._rotateDelta.y/we.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(V){if(this._pointers.length===1)this._panEnd.set(V.pageX,V.pageY);else{let we=this._getSecondPointerPosition(V),ne=0.5*(V.pageX+we.x),Ge=0.5*(V.pageY+we.y);this._panEnd.set(ne,Ge)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(V){let we=this._getSecondPointerPosition(V),ne=V.pageX-we.x,Ge=V.pageY-we.y,Ye=Math.sqrt(ne*ne+Ge*Ge);this._dollyEnd.set(0,Ye),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Xe=(V.pageX+we.x)*0.5,It=(V.pageY+we.y)*0.5;this._updateZoomParameters(Xe,It)}_handleTouchMoveDollyPan(V){if(this.enableZoom)this._handleTouchMoveDolly(V);if(this.enablePan)this._handleTouchMovePan(V)}_handleTouchMoveDollyRotate(V){if(this.enableZoom)this._handleTouchMoveDolly(V);if(this.enableRotate)this._handleTouchMoveRotate(V)}_addPointer(V){this._pointers.push(V.pointerId)}_removePointer(V){delete this._pointerPositions[V.pointerId];for(let we=0;we<this._pointers.length;we++)if(this._pointers[we]==V.pointerId){this._pointers.splice(we,1);return}}_isTrackingPointer(V){for(let we=0;we<this._pointers.length;we++)if(this._pointers[we]==V.pointerId)return!0;return!1}_trackPointer(V){let we=this._pointerPositions[V.pointerId];if(we===void 0)we=new n,this._pointerPositions[V.pointerId]=we;we.set(V.pageX,V.pageY)}_getSecondPointerPosition(V){let we=V.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[we]}_customWheelEvent(V){let we=V.deltaMode,ne={clientX:V.clientX,clientY:V.clientY,deltaY:V.deltaY};switch(we){case 1:ne.deltaY*=16;break;case 2:ne.deltaY*=100;break}if(V.ctrlKey&&!this._controlActive)ne.deltaY*=10;return ne}}function Sx(V){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(V.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(V))return;if(this._addPointer(V),V.pointerType==="touch")this._onTouchStart(V);else this._onMouseDown(V);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function vx(V){if(this.enabled===!1)return;if(V.pointerType==="touch")this._onTouchMove(V);else this._onMouseMove(V)}function Ex(V){switch(this._removePointer(V),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(V.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ru),this.state=$a.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let we=this._pointers[0],ne=this._pointerPositions[we];this._onTouchStart({pointerId:we,pageX:ne.x,pageY:ne.y});break}}function Mx(V){let we;switch(V.button){case 0:we=this.mouseButtons.LEFT;break;case 1:we=this.mouseButtons.MIDDLE;break;case 2:we=this.mouseButtons.RIGHT;break;default:we=-1}switch(we){case Je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(V),this.state=$a.DOLLY;break;case Je.ROTATE:if(V.ctrlKey||V.metaKey||V.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(V),this.state=$a.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(V),this.state=$a.ROTATE}break;case Je.PAN:if(V.ctrlKey||V.metaKey||V.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(V),this.state=$a.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(V),this.state=$a.PAN}break;default:this.state=$a.NONE}if(this.state!==$a.NONE)this.dispatchEvent(il)}function Tx(V){switch(this.state){case $a.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(V);break;case $a.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(V);break;case $a.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(V);break}}function Ax(V){if(this.enabled===!1||this.enableZoom===!1||this.state!==$a.NONE)return;V.preventDefault(),this.dispatchEvent(il),this._handleMouseWheel(this._customWheelEvent(V)),this.dispatchEvent(ru)}function Rx(V){if(this.enabled===!1)return;this._handleKeyDown(V)}function Cx(V){switch(this._trackPointer(V),this._pointers.length){case 1:switch(this.touches.ONE){case Qe.ROTATE:if(this.enableRotate===!1){this.state=$a.NONE;break}this._handleTouchStartRotate(V),this.state=$a.TOUCH_ROTATE;break;case Qe.PAN:if(this.enablePan===!1){this.state=$a.NONE;break}this._handleTouchStartPan(V),this.state=$a.TOUCH_PAN;break;default:this.state=$a.NONE}break;case 2:switch(this.touches.TWO){case Qe.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(V),this.state=$a.TOUCH_DOLLY_PAN;break;case Qe.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(V),this.state=$a.TOUCH_DOLLY_ROTATE;break;default:this.state=$a.NONE}break;default:this.state=$a.NONE}if(this.state!==$a.NONE)this.dispatchEvent(il)}function bx(V){switch(this._trackPointer(V),this.state){case $a.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(V),this.update();break;case $a.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(V),this.update();break;case $a.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(V),this.update();break;case $a.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(V),this.update();break;default:this.state=$a.NONE}}function wx(V){if(this.enabled===!1)return;V.preventDefault()}function Px(V){if(V.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Lx(V){if(V.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class ll extends G{constructor(V=document.createElement("div")){super();this.isCSS2DObject=!0,this.element=V,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new n(0.5,0.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(we){if(we.element&&we.element instanceof we.element.ownerDocument.defaultView.Element&&we.element.parentNode!==null)we.element.remove()})})}copy(V,we){return super.copy(V,we),this.element=V.element.cloneNode(!0),this.center=V.center,this.rotation2D=V.rotation2D,this}}var ni=new e,au=new l,ou=new l,iu=new e,su=new e;class fl{constructor(V={}){let we=this,ne,Ge,Ye,Xe,It={objects:new WeakMap},er=V.element!==void 0?V.element:document.createElement("div");er.style.overflow="hidden",this.domElement=er,this.sortObjects=!0,this.getSize=function(){return{width:ne,height:Ge}},this.render=function(sr,ir){if(sr.matrixWorldAutoUpdate===!0)sr.updateMatrixWorld();if(ir.parent===null&&ir.matrixWorldAutoUpdate===!0)ir.updateMatrixWorld();if(au.copy(ir.matrixWorldInverse),ou.multiplyMatrices(ir.projectionMatrix,au),dr(sr,sr,ir),this.sortObjects)rr(sr)},this.setSize=function(sr,ir){ne=sr,Ge=ir,Ye=ne/2,Xe=Ge/2,er.style.width=sr+"px",er.style.height=ir+"px"};function pr(sr){if(sr.isCSS2DObject)sr.element.style.display="none";for(let ir=0,gr=sr.children.length;ir<gr;ir++)pr(sr.children[ir])}function dr(sr,ir,gr){if(sr.visible===!1){pr(sr);return}if(sr.isCSS2DObject){ni.setFromMatrixPosition(sr.matrixWorld),ni.applyMatrix4(ou);let Hn=ni.z>=-1&&ni.z<=1&&sr.layers.test(gr.layers)===!0,Xn=sr.element;if(Xn.style.display=Hn===!0?"":"none",Hn===!0){sr.onBeforeRender(we,ir,gr);let mr=100*sr.center.x,lr=100*sr.center.y;Xn.style.transformOrigin=`${mr}% ${lr}%`;let xr=-sr.rotation2D,hr=ni.x*Ye+Ye,tn=-ni.y*Xe+Xe;if(Xn.style.transform=`translate(${-mr}%, ${-lr}%) translate(${hr}px, ${tn}px) rotate(${xr}rad)`,Xn.parentNode!==er)er.appendChild(Xn);sr.onAfterRender(we,ir,gr)}let fr={distanceToCameraSquared:ar(gr,sr)};It.objects.set(sr,fr)}for(let Hn=0,Xn=sr.children.length;Hn<Xn;Hn++)dr(sr.children[Hn],ir,gr)}function ar(sr,ir){return iu.setFromMatrixPosition(sr.matrixWorld),su.setFromMatrixPosition(ir.matrixWorld),iu.distanceToSquared(su)}function nr(sr){let ir=[];return sr.traverseVisible(function(gr){if(gr.isCSS2DObject)ir.push(gr)}),ir}function rr(sr){let ir=nr(sr).sort(function(Hn,Xn){if(Hn.renderOrder!==Xn.renderOrder)return Xn.renderOrder-Hn.renderOrder;let fr=It.objects.get(Hn).distanceToCameraSquared,mr=It.objects.get(Xn).distanceToCameraSquared;return fr-mr}),gr=ir.length;for(let Hn=0,Xn=ir.length;Hn<Xn;Hn++)ir[Hn].element.style.zIndex=gr-Hn}}}function ri(V,we=!1){let ne=V[0].index!==null,Ge=new Set(Object.keys(V[0].attributes)),Ye=new Set(Object.keys(V[0].morphAttributes)),Xe={},It={},er=V[0].morphTargetsRelative,pr=new _;pr.morphTargetsRelative=er;let dr=0;for(let ar=0;ar<V.length;++ar){let nr=V[ar],rr=0,sr=0;if(ne!==(nr.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ar+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let ir in nr.attributes){if(!Ge.has(ir))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ar+'. All geometries must have compatible attributes; make sure "'+ir+'" attribute exists among all geometries, or in none of them.'),null;if(Xe[ir]===void 0)Xe[ir]=[];Xe[ir].push(nr.attributes[ir]),rr++}if(rr!==Ge.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ar+". Make sure all geometries have the same number of attributes."),null;if(er!==nr.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ar+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let ir in nr.morphAttributes){if(!Ye.has(ir))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ar+".  .morphAttributes must be consistent throughout all geometries."),null;if(nr.morphAttributes[ir].length!==V[0].morphAttributes[ir].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ar+'. All geometries must have the same number of morph targets for the "'+ir+'" morph attribute.'),null;if(It[ir]===void 0)It[ir]=[];It[ir].push(nr.morphAttributes[ir]),sr++}if(sr!==Ye.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ar+". Make sure all geometries have the same number of morph attributes."),null;if(we){let ir;if(ne)ir=nr.index.count;else if(nr.attributes.position!==void 0)ir=nr.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ar+". The geometry must have either an index or a position attribute"),null;pr.addGroup(dr,ir,ar),dr+=ir}}if(ne){let ar=0,nr=[];for(let rr=0;rr<V.length;++rr){let sr=V[rr].index;for(let ir=0;ir<sr.count;++ir)nr.push(sr.getX(ir)+ar);ar+=V[rr].attributes.position.count}pr.setIndex(nr)}for(let ar in Xe){let nr=lu(Xe[ar]);if(!nr)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+ar+" attribute."),null;pr.setAttribute(ar,nr)}for(let ar in It){let nr=It[ar][0].length;if(nr===0)continue;pr.morphAttributes=pr.morphAttributes||{},pr.morphAttributes[ar]=[];for(let rr=0;rr<nr;++rr){let sr=[];for(let gr=0;gr<It[ar].length;++gr)sr.push(It[ar][gr][rr]);let ir=lu(sr);if(!ir)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+ar+" morphAttribute."),null;pr.morphAttributes[ar].push(ir)}}return pr}function lu(V){let we,ne,Ge,Ye=-1,Xe=0;for(let dr=0;dr<V.length;++dr){let ar=V[dr];if(we===void 0)we=ar.array.constructor;if(we!==ar.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(ne===void 0)ne=ar.itemSize;if(ne!==ar.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(Ge===void 0)Ge=ar.normalized;if(Ge!==ar.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let nr=ar.isInterleavedBufferAttribute?f:ar.gpuType;if(Ye===-1)Ye=nr;if(Ye!==nr)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;Xe+=ar.count*ne}let It=new we(Xe),er=new E(It,ne,Ge),pr=0;for(let dr=0;dr<V.length;++dr){let ar=V[dr];if(ar.isInterleavedBufferAttribute){let nr=pr/ne;for(let rr=0,sr=ar.count;rr<sr;rr++)for(let ir=0;ir<ne;ir++){let gr=ar.getComponent(rr,ir);er.setComponent(rr+nr,ir,gr)}}else It.set(ar.array,pr);pr+=ar.count*ne}if(Ye!==void 0)er.gpuType=Ye;return er}var yx=new Float64Array(1),bv=new Int32Array(yx.buffer);var Zi={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var fu=([V,we,ne])=>{let Ge=document.createElementNS("http://www.w3.org/2000/svg",V);if(Object.keys(we).forEach((Ye)=>{if(we[Ye]!=null)Ge.setAttribute(Ye,String(we[Ye]))}),ne?.length)ne.forEach((Ye)=>{let Xe=fu(Ye);Ge.appendChild(Xe)});return Ge},uu=(V,we={})=>{let Ge={...Zi,...we};return fu(["svg",Ge,V])};var du=(...V)=>{let we=new Set;for(let ne of V){if(typeof ne!=="string")continue;for(let Ge of ne.split(/\s+/))if(Ge)we.add(Ge)}return[...we].join(" ")};var ul=(V)=>{if(V==null||typeof V!=="object")return!1;for(let we in V)if(Object.prototype.hasOwnProperty.call(V,we)&&(we.startsWith("aria-")||we==="role"||we==="title")&&V[we]!=null)return!0;return!1};var cu=(V)=>{let we="",ne=!1;for(let Ge of V){if(Ge==="-"||Ge==="_"||Ge<=" "){ne=we.length>0;continue}if(we.length===0)we+=Ge.toLowerCase();else we+=ne?Ge.toUpperCase():Ge;ne=!1}return we};var pu=(V)=>{let we=cu(V);return we.charAt(0).toUpperCase()+we.slice(1)};var Dx=(V)=>Array.from(V.attributes).reduce((we,ne)=>(we[ne.name]=ne.value,we),{}),mu=(V)=>{if(typeof V==="string")return V.split(" ").filter(Boolean);if(!V||!V.class)return[];if(V.class&&typeof V.class==="string")return V.class.split(" ").filter(Boolean);if(V.class&&Array.isArray(V.class))return V.class.filter(Boolean);return[]},dl=(V,{nameAttr:we,icons:ne,attrs:Ge})=>{let Ye=V.getAttribute(we);if(Ye==null)return;let Xe=pu(Ye),It=ne[Xe];if(!It)return console.warn(`${V.outerHTML} icon name was not found in the provided icons object.`);let er=Dx(V),pr=ul(er)||ul(Ge)?{}:{"aria-hidden":"true"},dr={...Zi,"data-lucide":Ye,...pr,...Ge,...er},ar=mu(er),nr=mu(Ge),rr=du("lucide",`lucide-${Ye}`,...ar,...nr);if(rr)Object.assign(dr,{class:rr});let sr=uu(It,dr);return V.parentNode?.replaceChild(sr,V)};var cl=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];var pl=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];var ml=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];var hl=[["path",{d:"M10 5V3"}],["path",{d:"M14 5V3"}],["path",{d:"M15 21v-3a3 3 0 0 0-6 0v3"}],["path",{d:"M18 3v8"}],["path",{d:"M18 5H6"}],["path",{d:"M22 11H2"}],["path",{d:"M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9"}],["path",{d:"M6 3v8"}]];var $i=[["path",{d:"m18 16 4-4-4-4"}],["path",{d:"m6 8-4 4 4 4"}],["path",{d:"m14.5 4-5 16"}]];var xl=[["path",{d:"M10 10 7 7"}],["path",{d:"m10 14-3 3"}],["path",{d:"m14 10 3-3"}],["path",{d:"m14 14 3 3"}],["path",{d:"M14.205 4.139a4 4 0 1 1 5.439 5.863"}],["path",{d:"M19.637 14a4 4 0 1 1-5.432 5.868"}],["path",{d:"M4.367 10a4 4 0 1 1 5.438-5.862"}],["path",{d:"M9.795 19.862a4 4 0 1 1-5.429-5.873"}],["rect",{x:"10",y:"8",width:"4",height:"8",rx:"1"}]];var gl=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];var _l=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var Sl=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"}]];var vl=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62a10 10 0 1 0 19.02-1.27"}],["path",{d:"M16.24 7.76a6 6 0 1 0-8.01 8.91"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66a6 6 0 0 1-2.22 5.01"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];var El=[["path",{d:"m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5"}],["path",{d:"M16.5 7.5 19 5"}],["path",{d:"m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5"}],["path",{d:"M9 21a6 6 0 0 0-6-6"}],["path",{d:"M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z"}]];var Ml=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];var Tl=({icons:V={},nameAttr:we="data-lucide",attrs:ne={},root:Ge=document,inTemplates:Ye}={})=>{if(!Object.values(V).length)throw Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof Ge>"u")throw Error("`createIcons()` only works in a browser environment.");if(Array.from(Ge.querySelectorAll(`[${we}]`)).forEach((It)=>dl(It,{nameAttr:we,icons:V,attrs:ne})),Ye)Array.from(Ge.querySelectorAll("template")).forEach((er)=>Tl({icons:V,nameAttr:we,attrs:ne,root:er.content,inTemplates:Ye}));if(we==="data-lucide"){let It=Ge.querySelectorAll("[icon-name]");if(It.length>0)console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(It).forEach((er)=>dl(er,{nameAttr:"icon-name",icons:V,attrs:ne}))}};var Al=(V)=>/_link$/.test(V)?9:/^(motorway|trunk|primary|secondary)/.test(V)?13:/^tertiary/.test(V)?11:7.5;var Ux={k:"turn",one:!0,n:""},hu={car:0.6,truck:0.14,bus:0.1,songthaew:0.16};function xu(V,we){let ne=(Hn)=>Hn[Math.floor(we()*Hn.length)],Ge=new Map,Ye=[],Xe=(Hn)=>{let Xn=Hn[0]+","+Hn[1],fr=Ge.get(Xn);if(!fr)fr={id:Ye.length,x:Hn[0],z:Hn[1],out:[]},Ge.set(Xn,fr),Ye.push(fr);return fr};for(let Hn of V.roads)for(let Xn=0;Xn<Hn.p.length-1;Xn++){let fr=Xe(Hn.p[Xn]),mr=Xe(Hn.p[Xn+1]);if(fr===mr)continue;if(Hn.k!=="residential")fr.big=mr.big=!0;let lr=Math.hypot(mr.x-fr.x,mr.z-fr.z),xr=Al(Hn.k);if(fr.out.push({a:fr,b:mr,len:lr,v:xr,road:Hn,cost:lr/xr}),!Hn.one)mr.out.push({a:mr,b:fr,len:lr,v:xr,road:Hn,cost:lr/xr})}let It=[];{let Hn=Ye.length,Xn=(lr)=>{let xr=Array.from({length:Hn},()=>[]);for(let tn of Ye)for(let Qn of tn.out)xr[Qn.b.id].push(tn.id);let hr=(tn)=>{let Qn=new Uint8Array(Hn),Tr=[lr];Qn[lr]=1;while(Tr.length){let Pr=Tr.pop();if(tn){for(let Er of Ye[Pr].out)if(!Qn[Er.b.id])Qn[Er.b.id]=1,Tr.push(Er.b.id)}else for(let Er of xr[Pr])if(!Qn[Er])Qn[Er]=1,Tr.push(Er)}return Qn};return[hr(!0),hr(!1),xr]},fr=Ye.filter((lr)=>lr.out.length),mr=[...fr].sort((lr,xr)=>Math.hypot(lr.x,lr.z)-Math.hypot(xr.x,xr.z)).slice(0,12);for(let lr of mr){let[xr,hr,tn]=Xn(lr.id),Qn=0;for(let vr=0;vr<Hn;vr++)if(xr[vr]&&hr[vr])Qn++;if(Qn<=fr.length/2)continue;let Tr=Ye.filter((vr)=>vr.big&&!vr.out.length&&xr[vr.id]),Pr=Ye.filter((vr)=>vr.big&&vr.out.length&&!tn[vr.id].length&&hr[vr.id]),Er=[];for(let vr of Tr)for(let br of Pr){let wr=Math.hypot(br.x-vr.x,br.z-vr.z);if(wr<150)Er.push({a:vr,z:br,len:wr})}Er.sort((vr,br)=>vr.len-br.len);for(let{a:vr,z:br,len:wr}of Er){if(vr.out.length||It.some((zr)=>zr.b===br))continue;let Or={a:vr,b:br,len:wr,v:Al("_link"),road:Ux,cost:wr/Al("_link")};vr.out.push(Or),It.push(Or)}if(It.length)[xr,hr]=Xn(lr.id);for(let vr of Ye)vr.ok=Boolean(xr[vr.id]&&hr[vr.id]);break}if(!Ye.some((lr)=>lr.ok))for(let lr of Ye)lr.ok=lr.out.length>0}let er=[];for(let Hn of Ye)for(let Xn of Hn.out)Xn.id=er.length,er.push(Xn);let[pr,dr,ar,nr]=V.box,rr=Ye.filter((Hn)=>Hn.out.length&&Hn.ok);for(let Hn of rr)Hn.area=Hn.x>pr+250&&Hn.x<ar-250&&Hn.z>dr+250&&Hn.z<nr-250,Hn.down=Hn.area&&Math.hypot(Hn.x,Hn.z)<2600;let sr=rr.filter((Hn)=>Hn.area),ir=sr.filter((Hn)=>Hn.big),gr=ir.filter((Hn)=>Hn.down);return{nodeList:Ye,edges:er,turns:It,usable:rr,areaNodes:sr,areaBig:ir,downBig:gr,pick:ne}}function gu(V,we,ne){let Ge=Object.keys(hu),Ye=Ge.flatMap((er)=>Array(Math.round(hu[er]*50)).fill(er)),Xe=Object.fromEntries(Ge.map((er)=>[er,0])),It=[];for(let er=0;er<we;er++){let pr=Ye[er*17%Ye.length],dr={id:er,kind:pr,slot:Xe[pr]++,down:er%2===0,k:0.85+ne()*0.3};dr.node=V.pick(dr.down?V.downBig:ne()<0.7?V.areaBig:V.areaNodes)||V.pick(V.usable),It.push(dr)}return{fleet:It,used:Xe,names:Ge}}var Na={PARAM:0,NODE_X:1,NODE_Z:2,NODE_FLAG:3,OUT_START:4,E_FROM:5,E_TO:6,E_LEN:7,E_V:8,E_COST:9,E_FLAG:10,CELL_START:11,CELL_NODE:12,L_AREA:13,L_DOWNBIG:14,V_FLAG:15,V_K:16,V_NODE:17,V_MAT:18};var Ix={f64:8,u32:4,u8:1},Nx={f64:Float64Array,u32:Uint32Array,u8:Uint8Array};function _u(V,we,ne){let Ge=V.nodeList.length,Ye=V.edges.length,Xe=we.length,It=1/0,er=-1/0,pr=1/0,dr=-1/0;for(let Qn of V.usable){let Tr=Math.floor(Qn.x/250),Pr=Math.floor(Qn.z/250);It=Math.min(It,Tr),er=Math.max(er,Tr),pr=Math.min(pr,Pr),dr=Math.max(dr,Pr)}let ar=er-It+1,nr=dr-pr+1,rr=(Qn)=>(Math.floor(Qn.x/250)-It)*nr+Math.floor(Qn.z/250)-pr,sr=new Uint32Array(ar*nr+1);for(let Qn of V.usable)sr[rr(Qn)+1]++;for(let Qn=0;Qn<ar*nr;Qn++)sr[Qn+1]+=sr[Qn];let ir=sr.slice(0,ar*nr),gr=new Uint32Array(V.usable.length);for(let Qn of V.usable)gr[ir[rr(Qn)]++]=Qn.id;let Hn=new Uint32Array(Ge+1);for(let Qn of V.nodeList)Hn[Qn.id+1]=Hn[Qn.id]+Qn.out.length;let Xn=(Qn)=>Qn.map((Tr)=>Tr.id),fr=[],mr=(Qn,Tr,Pr)=>{fr[Qn]={type:Tr,data:Nx[Tr].from(Pr)}};mr(Na.PARAM,"f64",[Ge,Ye,Xe,It,pr,ar,nr,0]),mr(Na.NODE_X,"f64",V.nodeList.map((Qn)=>Qn.x)),mr(Na.NODE_Z,"f64",V.nodeList.map((Qn)=>Qn.z)),mr(Na.NODE_FLAG,"u8",V.nodeList.map((Qn)=>(Qn.big?1:0)|(Qn.area?2:0)|(Qn.down?4:0))),mr(Na.OUT_START,"u32",Hn),mr(Na.E_FROM,"u32",V.edges.map((Qn)=>Qn.a.id)),mr(Na.E_TO,"u32",V.edges.map((Qn)=>Qn.b.id)),mr(Na.E_LEN,"f64",V.edges.map((Qn)=>Qn.len)),mr(Na.E_V,"f64",V.edges.map((Qn)=>Qn.v)),mr(Na.E_COST,"f64",V.edges.map((Qn)=>Qn.cost)),mr(Na.E_FLAG,"u8",V.edges.map((Qn)=>Qn.road.one?0:1)),mr(Na.CELL_START,"u32",sr),mr(Na.CELL_NODE,"u32",gr),mr(Na.L_AREA,"u32",Xn(V.areaNodes)),mr(Na.L_DOWNBIG,"u32",Xn(V.downBig)),mr(Na.V_FLAG,"u8",we.map((Qn)=>Qn.down?1:0)),mr(Na.V_K,"f64",we.map((Qn)=>Qn.k)),mr(Na.V_NODE,"u32",we.map((Qn)=>Qn.node.id)),mr(Na.V_MAT,"u32",we.map(ne));let lr=236;lr+=(8-lr%8)%8;for(let Qn of fr)Qn.at=lr,lr+=Qn.data.byteLength,lr+=(8-lr%8)%8;let xr=new ArrayBuffer(lr),hr=new Uint32Array(xr,0,59),tn=new Uint8Array(xr);return hr[0]=827608387,hr[1]=19,fr.forEach((Qn,Tr)=>{hr[2+Tr*3]=Qn.at,hr[3+Tr*3]=Qn.data.length,hr[4+Tr*3]=Ix[Qn.type],tn.set(new Uint8Array(Qn.data.buffer),Qn.at)}),xr}function ji(V,we=0){let ne=new Uint32Array(V,we,2);if(ne[0]!==827608387)throw Error("not a packed world");let Ge=new Uint32Array(V,we+8,ne[1]*3),Ye=[];for(let Xe=0;Xe<ne[1];Xe++){let It=we+Ge[Xe*3],er=Ge[Xe*3+1],pr=Ge[Xe*3+2];Ye.push(pr===8?new Float64Array(V,It,er):pr===4?new Uint32Array(V,It,er):new Uint8Array(V,It,er))}return Ye}var wo=256,Qi=9,Su=14;function vu(){let V=new Float64Array(2304),we=new Float64Array(3584),ne=new Float64Array(768),Ge=new Float32Array(4096),Ye=new Uint8Array(256);function Xe(pr,dr){if(pr<0||pr>=256)return;let ar=pr*9,nr=pr*14,rr=pr*3,sr=V[ar+3],ir=V[ar+4],gr=V[ar+5],Hn=V[ar+6],Xn=V[ar+8],fr=V[ar]+sr*gr*Xn,mr=V[ar+2]+ir*gr*Xn,lr=V[ar+1]+Hn*Xn;if(lr<0)lr=0;let xr=0,hr=0,tn=0;if(dr)we[nr+11]=0,we[nr+12]=sr,we[nr+13]=ir;else if(xr=ne[rr]-fr,hr=ne[rr+1]-lr,tn=ne[rr+2]-mr,xr*xr+hr*hr+tn*tn>9000000)xr=0,hr=0,tn=0;we[nr]=fr,we[nr+1]=lr,we[nr+2]=mr,we[nr+3]=sr,we[nr+4]=ir,we[nr+5]=gr,we[nr+6]=Hn,we[nr+7]=V[ar+7],we[nr+8]=xr,we[nr+9]=hr,we[nr+10]=tn,ne[rr]=fr+xr,ne[rr+1]=lr+hr,ne[rr+2]=mr+tn,Ye[pr]=1}function It(pr){if(pr>=0&&pr<256)Ye[pr]=0}function er(pr,dr,ar,nr,rr,sr,ir){if(pr>256)pr=256;let gr=0,Hn=1/(1+dr/3),Xn=dr*0.8<1?dr*0.8:1;for(let fr=0;fr<pr;fr++){let mr=fr*16,lr=fr*14,xr=fr*3;if(!Ye[fr]){for(let ha=0;ha<16;ha++)Ge[mr+ha]=0;continue}gr++;let hr=we[lr+5],tn=we[lr+6],Qn=we[lr+7],Tr=Qn*dr,Pr=we[lr+3],Er=we[lr+4],vr=Pr-Er*Tr,br=Er+Pr*Tr,wr=Math.sqrt(vr*vr+br*br);Pr=vr/wr,Er=br/wr,we[lr+3]=Pr,we[lr+4]=Er;let Or=we[lr]+Pr*hr*dr,zr=we[lr+2]+Er*hr*dr,Mr=we[lr+1]+tn*dr;if(Mr<0)Mr=0;we[lr]=Or,we[lr+1]=Mr,we[lr+2]=zr;let Ir=we[lr+8]*Hn,Lr=we[lr+9]*Hn,Wr=we[lr+10]*Hn;we[lr+8]=Ir,we[lr+9]=Lr,we[lr+10]=Wr;let oa=Or+Ir,na=Mr+Lr,Br=zr+Wr;ne[xr]=oa,ne[xr+1]=na,ne[xr+2]=Br;let Gr=we[lr+12],Xr=we[lr+13],Nr=Pr,qr=Er;if(Gr*Pr+Xr*Er<-0.95)Nr=-Xr,qr=Gr;Gr+=(Nr-Gr)*Xn,Xr+=(qr-Xr)*Xn;let aa=Math.sqrt(Gr*Gr+Xr*Xr);Gr/=aa,Xr/=aa,we[lr+12]=Gr,we[lr+13]=Xr;let Pa=hr*Qn/9.81;if(Pa>0.7)Pa=0.7;if(Pa<-0.7)Pa=-0.7;let Ma=we[lr+11]+(Pa-we[lr+11])*Xn;we[lr+11]=Ma;let Ta=tn/(hr>40?hr:40);if(Ta>0.25)Ta=0.25;if(Ta<-0.25)Ta=-0.25;let Ra=ar-oa,ya=nr-na,qa=rr-Br,Ya=Math.sqrt(Ra*Ra+ya*ya+qa*qa)*ir,Ba=Ya>sr?Ya:sr,oo=Math.sqrt(1+Ta*Ta),Va=Gr/oo,Ka=Ta/oo,ro=Xr/oo,no=-Ka*Gr,Kr=ro*Xr+Va*Gr,Sr=-Ka*Xr,xa=Math.sqrt(1+Ma*Ma);Ge[mr]=Ba*(Xr+no*Ma)/xa,Ge[mr+1]=Ba*(Kr*Ma)/xa,Ge[mr+2]=Ba*(Sr*Ma-Gr)/xa,Ge[mr+3]=0,Ge[mr+4]=Ba*(no-Xr*Ma)/xa,Ge[mr+5]=Ba*Kr/xa,Ge[mr+6]=Ba*(Sr+Gr*Ma)/xa,Ge[mr+7]=0,Ge[mr+8]=Ba*Va,Ge[mr+9]=Ba*Ka,Ge[mr+10]=Ba*ro,Ge[mr+11]=0,Ge[mr+12]=oa,Ge[mr+13]=na,Ge[mr+14]=Br,Ge[mr+15]=1}return gr}return{IN:V,ST:we,POS:ne,MAT:Ge,ON:Ye,put:Xe,drop:It,step:er}}var Ox=13,Eu=250,Fx=2.4,Bx=600,Hx=2200,Gx=30,kx=4,Mu=9,Si=4294967295;function Tu(V,we){let ne=ji(V),Ge=ne[Na.PARAM],Ye=Ge[0],Xe=Ge[1],It=Ge[2],er=Ge[3],pr=Ge[4],dr=Ge[5],ar=Ge[6],nr=ne[Na.NODE_X],rr=ne[Na.NODE_Z],sr=ne[Na.NODE_FLAG],ir=ne[Na.OUT_START],gr=ne[Na.E_FROM],Hn=ne[Na.E_TO],Xn=ne[Na.E_LEN],fr=ne[Na.E_V],mr=ne[Na.E_COST],lr=ne[Na.E_FLAG],xr=ne[Na.CELL_START],hr=ne[Na.CELL_NODE],tn=ne[Na.L_AREA],Qn=ne[Na.L_DOWNBIG],Tr=ne[Na.V_FLAG],Pr=ne[Na.V_K],Er=ne[Na.V_NODE],vr=ne[Na.V_MAT],br=new Float64Array(It),wr=new Float64Array(It),Or=new Float64Array(It),zr=new Float64Array(It),Mr=new Float64Array(It),Ir=new Uint32Array(It),Lr=new Uint32Array(It),Wr=new Uint32Array(It),oa=new Uint32Array(It),na=new Uint8Array(It),Br=new Uint32Array(It),Gr=new Uint8Array(It),Xr=new Float64Array(It),Nr=new Float64Array(It),qr=new Float64Array(It),aa=new Float64Array(It),Pa=new Float64Array(It),Ma=new Float64Array(It),Ta=(ea,or)=>{let Kn=gr[or],Rr=Hn[or];Br[ea]=or,Gr[ea]=lr[or],Xr[ea]=nr[Kn],Nr[ea]=rr[Kn],qr[ea]=nr[Rr]-nr[Kn],aa[ea]=rr[Rr]-rr[Kn],Pa[ea]=Xn[or],Ma[ea]=fr[or]*Pr[ea]},Ra=new Float32Array(It*16),ya=new Uint32Array(Ye),qa=Array(It).fill(null);for(let ea=0;ea<It;ea++)Ir[ea]=Er[ea],zr[ea]=1,Ra[ea*16+15]=1;let Ya=we|0,Ba=()=>{Ya=Ya+1831565813|0;let ea=Math.imul(Ya^Ya>>>15,1|Ya);return ea=ea+Math.imul(ea^ea>>>7,61|ea)^ea,((ea^ea>>>14)>>>0)/4294967296},oo=(ea)=>ea.length?ea[Math.floor(Ba()*ea.length)]:Si,Va=new Float64Array(Ye),Ka=new Int32Array(Ye),ro=new Uint32Array(Ye),no=new Uint32Array(Ye),Kr=new Float64Array(Xe+1),Sr=new Uint32Array(Xe+1),xa=0,ha=-1;function Ca(ea,or){if(ha=-1,ea>=Ye||or>=Ye||ea===or)return 0;let Kn=++xa,Rr=nr[or],kr=rr[or],Hr=0;ro[ea]=Kn,Va[ea]=0,Ka[ea]=-1,Kr[0]=0,Sr[0]=ea,Hr=1;while(Hr>0){let Zr=Sr[0];if(Hr--,Hr>0){let Dr=Kr[Hr],Qr=Sr[Hr],ua=0;for(;;){let _r=2*ua+1;if(_r>=Hr)break;if(_r+1<Hr&&Kr[_r+1]<Kr[_r])_r++;if(Kr[_r]>=Dr)break;Kr[ua]=Kr[_r],Sr[ua]=Sr[_r],ua=_r}Kr[ua]=Dr,Sr[ua]=Qr}if(no[Zr]===Kn)continue;if(no[Zr]=Kn,Zr===or)break;let Cr=Va[Zr];for(let Dr=ir[Zr],Qr=ir[Zr+1];Dr<Qr;Dr++){let ua=Hn[Dr],_r=Cr+mr[Dr];if(ro[ua]!==Kn||_r<Va[ua]){ro[ua]=Kn,Va[ua]=_r,Ka[ua]=Dr;let Vr=nr[ua]-Rr,Yr=rr[ua]-kr,Jr=_r+Math.sqrt(Vr*Vr+Yr*Yr)/Ox,ra=Hr++;while(ra>0){let ia=ra-1>>1;if(Kr[ia]<=Jr)break;Kr[ra]=Kr[ia],Sr[ra]=Sr[ia],ra=ia}Kr[ra]=Jr,Sr[ra]=ua}}}if(no[or]!==Kn)return 0;let $r=0;for(let Zr=Ka[or];Zr>=0;Zr=Ka[gr[Zr]])ya[$r++]=Zr;for(let Zr=0,Cr=$r-1;Zr<Cr;Zr++,Cr--){let Dr=ya[Zr];ya[Zr]=ya[Cr],ya[Cr]=Dr}return ha=Va[or],$r}function jr(ea,or,Kn,Rr){let kr,Hr,$r;do kr=2*Ba()-1,Hr=2*Ba()-1,$r=kr*kr+Hr*Hr;while($r>=1||$r<0.000000000001);$r=Math.sqrt($r);let Zr=Kn+(Rr-Kn)*Math.sqrt(Ba()),Cr=Math.floor((ea+kr/$r*Zr)/Eu)-er,Dr=Math.floor((or+Hr/$r*Zr)/Eu)-pr;if(Cr<0||Dr<0||Cr>=dr||Dr>=ar)return Si;let Qr=Cr*ar+Dr,ua=xr[Qr],_r=xr[Qr+1]-ua;if(_r===0)return Si;return hr[ua+Math.floor(Ba()*_r)]}function Aa(ea){let or=Tr[ea]&1,Kn=Ba()<0.4,Rr=or?4:2,kr=Ir[ea],Hr=nr[kr],$r=rr[kr];for(let Zr=0;Zr<Gx;Zr++){let Cr=jr(Hr,$r,Bx,Hx);if(Cr!==Si&&(Kn||sr[Cr]&1)&&sr[Cr]&Rr)return Cr}return oo(or?Qn:tn)}function fa(ea){for(let Kn=0;Kn<kx;Kn++){let Rr=Ca(Ir[ea],Aa(ea));if(Rr>1){let kr=qa[ea];if(!kr||kr.length<Rr)kr=qa[ea]=new Uint32Array(Math.max(64,Rr*2));for(let Hr=0;Hr<Rr;Hr++)kr[Hr]=ya[Hr];Wr[ea]=Rr,Lr[ea]=0,Mr[ea]=0,na[ea]=1,oa[ea]++,Ta(ea,kr[0]);return}}let or=oo(Tr[ea]&1?Qn:tn);if(or!==Si)Ir[ea]=or;na[ea]=0,Wr[ea]=0}function va(ea,or,Kn,Rr,kr){if(ea>It)ea=It;let Hr=0,$r=0,Zr=Kn*Mu<1?Kn*Mu:1;for(let Cr=0;Cr<ea;Cr++){let Dr=vr[Cr]*16,Qr=!1;if(!na[Cr]){if(Hr<kr){if(Hr++,fa(Cr),na[Cr])Mr[Cr]=Ba()*Pa[Cr],Qr=!0}if(!na[Cr]){Ra[Dr]=0,Ra[Dr+2]=0,Ra[Dr+5]=0,Ra[Dr+8]=0,Ra[Dr+10]=0,Ra[Dr+12]=0,Ra[Dr+14]=0;continue}}let ua=Ma[Cr]*or;while(ua>0&&na[Cr]){let mo=Pa[Cr]-Mr[Cr];if(ua<mo)Mr[Cr]+=ua,ua=0;else if(ua-=mo,Mr[Cr]=0,Ir[Cr]=Hn[Br[Cr]],++Lr[Cr]>=Wr[Cr])fa(Cr);else Ta(Cr,qa[Cr][Lr[Cr]])}if(!na[Cr]){Ra[Dr]=0,Ra[Dr+2]=0,Ra[Dr+5]=0,Ra[Dr+8]=0,Ra[Dr+10]=0,Ra[Dr+12]=0,Ra[Dr+14]=0;continue}$r++;let _r=Pa[Cr],Vr=Mr[Cr]/_r,Yr=Xr[Cr],Jr=Nr[Cr],ra=qr[Cr],ia=aa[Cr],pa=ra/_r,ta=ia/_r,Da=Gr[Cr]&1?Fx:0,Sa=Yr+ra*Vr+ta*Da,da=Jr+ia*Vr-pa*Da,wa=Or[Cr],Wa=zr[Cr];if(Qr)wa=pa,Wa=ta;else{let mo=pa,Jo=ta;if(wa*pa+Wa*ta<-0.95)mo=-Wa,Jo=wa;wa+=(mo-wa)*Zr,Wa+=(Jo-Wa)*Zr;let Oi=wa*wa+Wa*Wa;if(Oi<0.000000000001)wa=pa,Wa=ta;else{let mi=Math.sqrt(Oi);wa/=mi,Wa/=mi}}br[Cr]=Sa,wr[Cr]=da,Or[Cr]=wa,zr[Cr]=Wa,Ra[Dr]=Rr*Wa,Ra[Dr+2]=-(Rr*wa),Ra[Dr+5]=Rr,Ra[Dr+8]=Rr*wa,Ra[Dr+10]=Rr*Wa,Ra[Dr+12]=Sa,Ra[Dr+14]=da}return $r}return{kind:"js",sky:vu(),nv:It,X:br,Z:wr,HX:Or,HZ:zr,D:Mr,NODE:Ir,PI:Lr,PLEN:Wr,TRIP:oa,ON:na,MAT:Ra,ROUTE:ya,step:va,route:Ca,routeCost:()=>ha,rng:()=>Ya>>>0,path:(ea)=>qa[ea]?qa[ea].subarray(0,Wr[ea]):ya.subarray(0,0),sync(){}}}var vi={X:0,Z:1,HX:2,HZ:3,D:4,NODE:5,PI:6,PLEN:7,TRIP:8,ON:9,MAT:10,ROUTE:11},Vx=["X","Z","HX","HZ","D"],zx=["NODE","PI","PLEN","TRIP"],Au=(V)=>Math.max(-1,Math.min(Math.ceil(V),2147483647));async function Ru(V,we,ne){let{instance:Ge}=await WebAssembly.instantiate(V,{}),Ye=Ge.exports,Xe=Ye.memory,It=ji(we)[Na.PARAM],er=It[0],pr=It[2],dr=Ye.alloc(we.byteLength);if(!dr)throw Error("engine.wasm has no room for the world");new Uint8Array(Xe.buffer,dr,we.byteLength).set(new Uint8Array(we));let ar=Ye.init(dr,we.byteLength,ne|0);if(ar!==0)throw Error("engine.wasm init gave "+ar);let nr={kind:"wasm",nv:pr,bytes:V.byteLength,route:Ye.route,routeCost:Ye.route_cost,rng:()=>Ye.rng()>>>0,step:(rr,sr,ir,gr,Hn)=>Ye.step(Au(rr),sr,ir,gr,Au(Hn)),sky:{put:Ye.sky_put,drop:Ye.sky_drop,step:Ye.sky_step},path:(rr)=>(nr.sync(),new Uint32Array(Xe.buffer,Ye.path_ptr(rr),nr.PLEN[rr])),memory:()=>Xe.buffer.byteLength,sync(){let rr=Xe.buffer;if(nr.X&&nr.X.buffer===rr)return;for(let sr of Vx)nr[sr]=new Float64Array(rr,Ye.ptr(vi[sr]),pr);for(let sr of zx)nr[sr]=new Uint32Array(rr,Ye.ptr(vi[sr]),pr);nr.ON=new Uint8Array(rr,Ye.ptr(vi.ON),pr),Object.assign(nr.sky,{IN:new Float64Array(rr,Ye.sky_ptr(0),wo*Qi),ST:new Float64Array(rr,Ye.sky_ptr(1),wo*Su),POS:new Float64Array(rr,Ye.sky_ptr(2),wo*3),MAT:new Float32Array(rr,Ye.sky_ptr(3),wo*16),ON:new Uint8Array(rr,Ye.sky_ptr(4),wo)}),nr.MAT=new Float32Array(rr,Ye.ptr(vi.MAT),pr*16),nr.ROUTE=new Uint32Array(rr,Ye.ptr(vi.ROUTE),er)}};return nr.sync(),nr}var Cu=(V,we,ne)=>Promise.race([V,new Promise((Ge,Ye)=>setTimeout(()=>Ye(Error(ne+" did not answer in "+we/1000+" s")),we))]),bu=(V,we)=>(ne,Ge)=>{V.autoClearColor=!1,we(ne,Ge),V.autoClearColor=!0};async function wu(V,we,ne=()=>{}){let Ge="";if(we==="webgpu")try{if(!navigator.gpu)throw Error("this browser has no WebGPU");if(!await Cu(navigator.gpu.requestAdapter(),8000,"WebGPU adapter"))throw Error("WebGPU gave no adapter");let{startWebGPU:It}=await (mf("6be64t4y"),import("./chunk-webgpu.js")),er=await It(V,!0,ne,(pr)=>Cu(pr,8000,"WebGPU device"));return{...er,over:bu(er.renderer,er.draw),gpu:"webgpu",gpuWhy:""}}catch(It){Ge=String(It&&It.message||It);let er=V.cloneNode(!1);V.replaceWith(er),V=er}let Ye=new al({canvas:V,antialias:!0}),Xe=(It,er)=>Ye.render(It,er);return{renderer:Ye,draw:Xe,over:bu(Ye,Xe),gpu:"webgl",gpuWhy:Ge}}var ai=2850281,Rl=new e(0,1,0),Ji=(V,we)=>{let ne=new fe;return[...V,...V.slice(1,-1).reverse().map(([Ye,Xe])=>[-Ye,Xe])].forEach(([Ye,Xe],It)=>It?ne.lineTo(Ye,Xe):ne.moveTo(Ye,Xe)),new Ke(ne,{depth:we,bevelEnabled:!1}).rotateX(Math.PI/2)},Go=(V,we,ne,Ge=16)=>new te(V,we,ne,Ge).rotateX(Math.PI/2),Io=(V,we)=>new d(new re(we,10,8),new L({color:V}));function Cl(){let V=new B,we=new S({color:16251384}),ne=new S({color:10727082}),Ge=new S({color:1779232}),Ye=new S({color:744763}),Xe=(dr,ar,nr=0,rr=0,sr=0)=>{let ir=new d(dr,ar);return ir.position.set(nr,rr,sr),V.add(ir),ir};Xe(Go(1.25,1.25,13.4),we,0,0,0.5),Xe(new re(1.25,16,12).scale(1,1,2.2),we,0,0,7.1),Xe(Go(1.25,0.32,5.4).translate(0,0,-2.7),we,0,0,-6).rotation.x=0.17,Xe(Ji([[0,3.2],[1.2,2.7],[9.6,-1.7],[9.6,-2.9],[1.2,-1.5],[0,-1.8]],0.3),we,0,-0.45,0),Xe(Ji([[0,-7.6],[0.5,-7.9],[3.8,-10.2],[3.8,-11],[0.5,-10.3],[0,-10.4]],0.2),we,0,0.75,0);let It=new fe;[[-6.6,0.9],[-10.3,5.3],[-11.4,5.3],[-10.7,1.2]].forEach(([dr,ar],nr)=>nr?It.lineTo(dr,ar):It.moveTo(dr,ar)),Xe(new Ke(It,{depth:0.26,bevelEnabled:!1}).rotateY(-Math.PI/2).translate(0.13,0,0),Ye),Xe(new y(1.5,0.34,0.9),Ge,0,0.72,8.25).rotation.x=0.5;for(let dr of[1,-1])Xe(Go(0.68,0.56,2.8,14),ne,dr*3.6,-1.3,1.5),Xe(Go(0.52,0.52,0.1,14),Ge,dr*3.6,-1.3,2.92),Xe(new y(0.22,0.6,1.7),ne,dr*3.6,-0.85,1.2),Xe(new y(0.14,1.3,1.1),Ye,dr*9.6,-0.05,-2.35).rotation.z=-dr*0.22,Xe(new y(0.06,0.2,10.6),Ge,dr*1.235,0.32,0.9);Xe(new re(0.75,12,8),Ge,0,-1.25,5);let er=Io(15021355,0.3),pr=Io(1553002,0.3);return er.position.set(9.6,-0.45,-2.3),pr.position.set(-9.6,-0.45,-2.3),V.strobe=Io(16777215,0.38),V.strobe.position.set(0,-1.42,-1),V.eye=Io(ai,0.42),V.eye.position.set(0,-1.95,5),V.add(er,pr,V.strobe,V.eye),V}function Wx(){let V=new B,we=new S({color:9082267}),ne=new S({color:11845058}),Ge=new S({color:1779232}),Ye=new S({color:2373706}),Xe=(ar,nr,rr=0,sr=0,ir=0)=>{let gr=new d(ar,nr);return gr.position.set(rr,sr,ir),V.add(gr),gr};Xe(Go(0.78,0.95,8.6,14).scale(1.25,0.8,1),we,0,0,-0.6),Xe(Go(0.04,0.78,4.6,14).scale(1.25,0.8,1),ne,0,0,6),Xe(new re(0.62,14,10).scale(0.8,0.75,2.6),Ye,0,0.5,3.1),Xe(Ji([[0,2.6],[1.1,2.2],[5,-3.5],[5,-4.3],[1.1,-4],[0,-4]],0.2),we,0,0,0),Xe(Ji([[0,-4.3],[1,-4.5],[2.7,-6.3],[2.7,-6.9],[1,-6.6],[0,-6.6]],0.14),ne,0,0.05,0);let It=new fe;[[-2.6,0],[-5.2,2.5],[-6,2.5],[-5.6,0]].forEach(([ar,nr],rr)=>rr?It.lineTo(ar,nr):It.moveTo(ar,nr));let er=new Ke(It,{depth:0.14,bevelEnabled:!1}).rotateY(-Math.PI/2).translate(0.07,0,0);for(let ar of[1,-1])Xe(er,we,ar*0.85,0.5,0).rotation.z=-ar*0.32,Xe(new y(0.75,0.85,3.4),we,ar*1.25,-0.2,0.6),Xe(new y(0.6,0.7,0.1),Ge,ar*1.25,-0.2,2.32),Xe(Go(0.5,0.42,1.1,12),Ge,ar*0.55,0,-5.3);V.fire=[1,-1].map((ar)=>{let nr=Io(16753210,0.36);return nr.position.set(ar*0.55,0,-5.9),nr.scale.z=2.2,V.add(nr),nr});let pr=Io(15021355,0.2),dr=Io(1553002,0.2);return pr.position.set(5,-0.1,-3.9),dr.position.set(-5,-0.1,-3.9),Xe(new re(0.45,12,8),Ge,0,-0.7,3.6),V.eye=Io(ai,0.3),V.eye.position.set(0,-1.1,3.6),V.add(pr,dr,V.eye),V}function Xx(){let V=new B,we=new S({color:14198336}),ne=new S({color:1851270}),Ge=new S({color:10467037}),Ye=new S({color:16054004,side:v}),Xe=new S({color:9279636}),It=(er,pr,dr=0,ar=0,nr=0)=>{let rr=new d(er,pr);return rr.position.set(dr,ar,nr),V.add(rr),rr};It(new y(3,3,4.2),we);for(let er of[1,-1]){let pr=new B;pr.position.x=er*6.6,pr.rotation.x=0.45,pr.add(new d(new y(8.6,0.14,3.4),ne),new d(new y(8.6,0.18,0.08),Ge));for(let dr of[-2.15,0,2.15]){let ar=new d(new y(0.1,0.18,3.4),Ge);ar.position.x=dr,pr.add(ar)}V.add(pr),It(new y(0.9,0.22,0.22),Xe,er*1.9,0,0)}return It(new te(1.8,0.3,1,20,1,!0).rotateX(Math.PI/2),Ye,0,0,2.6),It(Go(0.09,0.09,1.3,8),Xe,0,0,3.2),It(new te(0.06,0.06,2.4,6),Xe,0.9,2.6,-1.2),V.eye=Io(ai,0.36),V.eye.position.set(0,0,3.9),V.add(V.eye),V}function qx(){let V=new B,we=new S({color:1779232}),ne=new S({color:16054004});V.add(new d(new y(5,1.8,7),ne));let Ge=new d(new re(1.5,12,8),we);Ge.position.set(0,-1.3,2.2),V.add(Ge),V.rotors=[];for(let[Ye,Xe]of[[6,6],[-6,6],[6,-6],[-6,-6]]){let It=new d(new y(0.9,0.6,8.6),we);It.position.set(Ye/2,0.2,Xe/2),It.rotation.y=Math.atan2(Ye,Xe),V.add(It);let er=new B;er.position.set(Ye,1.2,Xe),er.add(new d(new y(7,0.15,0.7),we),new d(new te(3.5,3.5,0.1,20),new L({color:1779232,transparent:!0,opacity:0.14,depthWrite:!1}))),V.add(er),V.rotors.push(er)}return V.lamp=Io(ai,0.9),V.lamp.position.set(0,1.3,-3.2),V.add(V.lamp),V}var Pu=["sat","plane","jet","drone"];function Lu(V,{CX:we,CZ:ne,K:Ge}){let Ye=Cl(),Xe=Wx(),It=Xx(),er=qx(),pr=(Er)=>new L({color:ai,transparent:!0,opacity:Er,depthWrite:!1,side:v,fog:!1}),dr=new ls(new _().setFromPoints([new e,new e]),new he({color:ai,transparent:!0,opacity:0.55,fog:!1})),ar=new d(new te(1,1,1,12,1,!0).translate(0,0.5,0),pr(0.16)),nr=new d(ar.geometry,pr(0.85)),rr=[0,1,2].map(()=>new d(ar.geometry,new L({color:1198008,transparent:!0,opacity:0,depthWrite:!1,side:v,fog:!1}))),sr=new B,ir=pr(0.9);for(let Er=0;Er<4;Er++)sr.add(new d(new Ze(11.2,12.8,14,1,Er*Math.PI/2+0.3,Math.PI/2-0.6).rotateX(-Math.PI/2),ir));dr.frustumCulled=!1;for(let Er of[Ye,Xe,It,er,dr,ar,nr,sr,...rr])Er.visible=!1,V.add(Er);let gr=new e,Hn=new e,Xn=new e,fr=new e,mr=new e,lr=null,xr=null,hr=0,tn=0,Qn=0,Tr=(Er,vr)=>{let br=dr.geometry.attributes.position;br.setXYZ(0,Er.x,Er.y,Er.z),br.setXYZ(1,vr.x,vr.y,vr.z),br.needsUpdate=!0};function Pr(Er,vr,br,wr,Or,zr,Mr){let Ir=Math.max(1,Mr/650);Ye.visible=Er==="plane",Xe.visible=Er==="jet",er.visible=Er==="drone",It.visible=ar.visible=sr.visible=Er==="sat",nr.visible=Ye.visible||Xe.visible||It.visible,dr.visible=nr.visible||er.visible;for(let Lr of rr)Lr.visible=It.visible;if(!dr.visible){lr=xr=null;return}if(Er==="plane"||Er==="jet"){if(lr!==vr||xr!==Er)fr.set(vr.x,0,vr.z);let Lr=1-Math.exp(-br/1.2);fr.x+=(vr.x-fr.x)*Lr,fr.z+=(vr.z-fr.z)*Lr}if(Er==="jet"){tn+=br*0.62;let Lr=66*Ir,Wr=Math.cos(tn),oa=Math.cos(2*tn),na=-Math.sin(tn),Br=-2*Math.sin(2*tn),Gr=(na*oa-Wr*Br)/(Wr*Wr+oa*oa);Xe.position.set(fr.x+Lr*Math.sin(tn),(56+Math.sin(wr*0.9)*2)*Ir,fr.z+Lr/2*Math.sin(2*tn)),Xe.rotation.set(0,Math.atan2(Wr,oa),Math.max(-1.05,Math.min(1.05,-Gr*0.42)),"YXZ"),Xe.scale.setScalar(2*Ir);for(let Nr of Xe.fire)Nr.scale.set(1,1,2.2+Math.sin(wr*31+Nr.position.x)*0.5);Xe.updateMatrixWorld(),Tr(Xe.localToWorld(gr.set(0,-1.1,3.6)),Hn.set(vr.x,5*Or,vr.z)),dr.material.opacity=0.55;let Xr=Xn.subVectors(gr,Hn).length();Xn.divideScalar(Xr),nr.position.copy(Hn),nr.quaternion.setFromUnitVectors(Rl,Xn),nr.scale.set(0.2*Ir,Xr,0.2*Ir),nr.material.opacity=0.5}else if(Er==="plane"){hr+=br*0.4,Ye.position.set(fr.x+Math.sin(hr)*62*Ir,(88+Math.sin(wr*0.8)*2)*Ir,fr.z+Math.cos(hr)*62*Ir),Ye.rotation.set(0.02,hr+Math.PI/2,-0.42,"YXZ"),Ye.scale.setScalar(1.6*Ir),Ye.strobe.visible=wr*1.25%1<0.12,Ye.updateMatrixWorld(),Tr(Ye.localToWorld(gr.set(0,-2,5)),Hn.set(vr.x,5*Or,vr.z)),dr.material.opacity=0.55;let Lr=Xn.subVectors(gr,Hn).length();Xn.divideScalar(Lr),nr.position.copy(Hn),nr.quaternion.setFromUnitVectors(Rl,Xn),nr.scale.set(0.2*Ir,Lr,0.2*Ir),nr.material.opacity=0.5}else if(Er==="drone"){if(gr.set(vr.x-Math.sin(vr.ang)*16*Or,(26+Math.sin(wr*1.7)*1.2)*Or,vr.z-Math.cos(vr.ang)*16*Or),lr!==vr||xr!==Er)er.position.copy(gr),Qn=vr.ang;er.position.lerp(gr,1-Math.exp(-br/0.45));let Lr=Math.atan2(Math.sin(vr.ang-Qn),Math.cos(vr.ang-Qn));Qn+=Lr*(1-Math.exp(-br/0.6)),er.rotation.set(0.12,Qn,0,"YXZ"),er.scale.setScalar(Or);for(let Wr of er.rotors)Wr.rotation.y+=br*38;er.lamp.visible=Math.floor(wr*2.5)%2===0,Tr(gr.copy(er.position).setY(er.position.y-1.5*Or),Hn.set(vr.x,5*Or,vr.z)),dr.material.opacity=0.55}else{let Lr=we-250*Ge+Math.sin(wr*0.05)*20*Ge-vr.x,Wr=ne-520*Ge+Math.cos(wr*0.05)*20*Ge-vr.z,oa=Math.min(1,300*Ge/(Math.hypot(Lr,Wr)||1));if(xr!==Er)mr.set(vr.x+Lr*oa,470*Ge,vr.z+Wr*oa);else{let Xr=1-Math.exp(-br/0.9);mr.x+=(vr.x+Lr*oa-mr.x)*Xr,mr.z+=(vr.z+Wr*oa-mr.z)*Xr}It.position.copy(mr),It.lookAt(vr.x,0,vr.z),It.scale.setScalar(Math.max(Ge,zr.position.distanceTo(mr)/420)),It.updateMatrixWorld(),It.localToWorld(gr.set(0,0,3.9)),Hn.set(vr.x,1.5,vr.z),Tr(gr,Hn),dr.material.opacity=0.9;let na=Xn.subVectors(gr,Hn).length(),Br=0.55*Ir;Xn.divideScalar(na),nr.position.copy(Hn),nr.quaternion.setFromUnitVectors(Rl,Xn),nr.scale.set(Br,na,Br),nr.material.opacity=0.85,ar.position.copy(Hn),ar.quaternion.copy(nr.quaternion),ar.scale.set(Br*4.5,na,Br*4.5);let Gr=Math.min(na,470*Br);rr.forEach((Xr,Nr)=>{let qr=(wr*0.4+Nr/3)%1;Xr.position.copy(Hn).addScaledVector(Xn,(1-qr)*Gr),Xr.quaternion.copy(nr.quaternion),Xr.scale.set(Br*2.4,36*Br,Br*2.4),Xr.material.opacity=0.9*Math.sin(Math.PI*qr)}),sr.position.set(vr.x,1.7,vr.z),sr.rotation.y=wr*0.8,sr.scale.setScalar(Or)}lr=vr,xr=Er}return{plane:Ye,jet:Xe,sat:It,drone:er,link:dr,core:nr,update:Pr}}function yu(V){let we=new Uint8Array(V),ne=new DataView(V),Ge=ne.getUint32(4,!0),Ye=ne.getUint32(8,!0);if(String.fromCharCode(...we.subarray(0,4))!=="CMB1")throw Error("not a building file");let Xe=12,It=()=>{let gr=0,Hn=0,Xn;do Xn=we[Xe++],gr|=(Xn&127)<<Hn,Hn+=7;while(Xn>127);return gr},er=()=>{let gr=It();return gr&1?-(gr+1)/2:gr/2},pr=new Uint32Array(Ge+1),dr=new Float32Array(Ye*2),ar=new Float32Array(Ge),nr=new Uint8Array(Ge),rr=0,sr=0,ir=0;for(let gr=0;gr<Ge;gr++){let Hn=rr+=er(),Xn=sr+=er(),fr=It(),mr=It();ar[gr]=(mr>>2)/10,nr[gr]=mr&3;for(let lr=0;lr<fr;lr++){if(lr)Hn+=er(),Xn+=er();dr[ir*2]=Hn/10,dr[ir*2+1]=Xn/10,ir++}pr[gr+1]=ir}if(ir!==Ye||Xe!==we.length)throw Error("the building file is broken");return{n:Ge,start:pr,xz:dr,height:ar,flag:nr}}var ss=1000,Yx=new i(14857564),cs=[[3,16184300],[7,15460316],[14,13884128],[30,11452367],[60,9414589]].map(([V,we])=>[V,new i(we)]);function Kx(V,we){let ne=1;while(ne<cs.length-1&&V>cs[ne][0])ne++;let[Ge,Ye]=cs[ne-1],[Xe,It]=cs[ne];return we.copy(Ye).lerp(It,Math.min(1,Math.max(0,(V-Ge)/(Xe-Ge))))}function Du(V,we,{cx:ne=0,cz:Ge=0,split:Ye=!1}={}){let{n:Xe,start:It,xz:er,height:pr,flag:dr}=V,ar=new Map,nr=new i;for(let gr=0;gr<Xe;gr++){let Hn=Math.floor(er[It[gr]*2]/ss),Xn=Math.floor(er[It[gr]*2+1]/ss),fr=Hn*4096+Xn,mr=ar.get(fr);if(!mr)ar.set(fr,mr={d:Math.hypot((Hn+0.5)*ss-ne,(Xn+0.5)*ss-Ge),list:[]});mr.list.push(gr)}let rr=[...ar.values()].sort((gr,Hn)=>Hn.d-gr.d),sr=new S({vertexColors:!0,flatShading:!Ye});function ir(gr){let Hn=0;for(let wr of gr)Hn+=It[wr+1]-It[wr];let Xn=Hn*(Ye?5:2),fr=new Float32Array(Xn*3),mr=new Uint8Array(Xn*4),lr=Ye?new Int8Array(Xn*4):null,xr=new(Xn>65535?Uint32Array:Uint16Array)(Hn*9),hr=0,tn=0,Qn=0,Tr=0,Pr=0,Er=(wr,Or,zr,Mr,Ir,Lr)=>{if(fr[hr*3]=wr,fr[hr*3+1]=Or,fr[hr*3+2]=zr,mr[hr*4]=Qn,mr[hr*4+1]=Tr,mr[hr*4+2]=Pr,mr[hr*4+3]=255,lr)lr[hr*4]=Mr*127,lr[hr*4+1]=Ir*127,lr[hr*4+2]=Lr*127;return hr++},vr=(wr,Or,zr)=>{xr[tn++]=wr,xr[tn++]=Or,xr[tn++]=zr};for(let wr of gr){let Or=It[wr],zr=It[wr+1]-Or,Mr=pr[wr],Ir=(Nr)=>er[(Or+Nr%zr)*2],Lr=(Nr)=>er[(Or+Nr%zr)*2+1];if(dr[wr]&1)nr.copy(Yx);else Kx(Mr,nr);nr.multiplyScalar(0.94+(wr*2654435761>>>0)%1000/1e4),Qn=Math.min(255,nr.r*255),Tr=Math.min(255,nr.g*255),Pr=Math.min(255,nr.b*255);let Wr=0,oa=0,na=0;for(let Nr=0;Nr<zr;Nr++){Wr+=Ir(Nr)*Lr(Nr+1)-Ir(Nr+1)*Lr(Nr);let qr=(Ir(Nr+1)-Ir(Nr))*(Lr(Nr+2)-Lr(Nr+1))-(Lr(Nr+1)-Lr(Nr))*(Ir(Nr+2)-Ir(Nr+1));if(qr>0)oa++;else if(qr<0)na++}let Br=Wr<0?1:-1,Gr=(Nr,qr,aa,Pa)=>{if(Wr<0)vr(Nr,qr,aa),vr(Nr,aa,Pa);else vr(Nr,aa,qr),vr(Nr,Pa,aa)},Xr=hr;if(Ye){for(let Nr=0;Nr<zr;Nr++){let qr=Ir(Nr+1)-Ir(Nr),aa=Lr(Nr+1)-Lr(Nr),Pa=Math.hypot(qr,aa)||1,Ma=-aa/Pa*Br,Ta=qr/Pa*Br;Gr(Er(Ir(Nr),0,Lr(Nr),Ma,0,Ta),Er(Ir(Nr+1),0,Lr(Nr+1),Ma,0,Ta),Er(Ir(Nr+1),Mr,Lr(Nr+1),Ma,0,Ta),Er(Ir(Nr),Mr,Lr(Nr),Ma,0,Ta))}Xr=hr;for(let Nr=0;Nr<zr;Nr++)Er(Ir(Nr),Mr,Lr(Nr),0,1,0)}else{let Nr=hr;for(let qr=0;qr<zr;qr++)Er(Ir(qr),0,Lr(qr));Xr=hr;for(let qr=0;qr<zr;qr++)Er(Ir(qr),Mr,Lr(qr));for(let qr=0;qr<zr;qr++){let aa=(qr+1)%zr;Gr(Nr+qr,Nr+aa,Xr+aa,Xr+qr)}}if(!oa||!na)for(let Nr=1;Nr<zr-1;Nr++)Wr<0?vr(Xr,Xr+Nr,Xr+Nr+1):vr(Xr,Xr+Nr+1,Xr+Nr);else{let Nr=[];for(let qr=0;qr<zr;qr++)Nr.push(new n(Ir(qr),Lr(qr)));for(let[qr,aa,Pa]of pe.triangulateShape(Nr,[])){let Ma=Nr[qr],Ta=Nr[aa],Ra=Nr[Pa];(Ta.y-Ma.y)*(Ra.x-Ma.x)-(Ta.x-Ma.x)*(Ra.y-Ma.y)>0?vr(Xr+qr,Xr+aa,Xr+Pa):vr(Xr+qr,Xr+Pa,Xr+aa)}}}let br=new _;if(br.setAttribute("position",new E(fr,3)),br.setAttribute("color",new E(mr,4,!0)),lr)br.setAttribute("normal",new E(lr,4,!0));br.setIndex(new E(xr.subarray(0,tn),1)),we.add(new d(br,sr))}return{squares:rr.length,n:Xe,more(gr){let Hn=performance.now();while(rr.length&&performance.now()-Hn<gr)ir(rr.pop().list);return rr.length}}}var To=[1,1,1],Ao=[0.1,0.14,0.13],Zx=[0.07,0.07,0.07],Uu=[0.8,0.82,0.8],ms=[1,1,0.8],xs=[0.9,0.1,0.1],$x=[0.85,0.8,0.7],Ei=(V,[we,ne,Ge])=>{V=V.index?V.toNonIndexed():V,V.deleteAttribute("uv");let Ye=V.attributes.position.count,Xe=new Float32Array(Ye*3);for(let It=0;It<Ye;It++)Xe[It*3]=we,Xe[It*3+1]=ne,Xe[It*3+2]=Ge;return V.setAttribute("color",new E(Xe,3)),V},za=(V,we,ne,Ge,Ye,Xe,It)=>Ei(new y(V,we,ne).translate(Ge,Ye,Xe),It),gs=(V,we,ne)=>V.flatMap((Ge)=>[ne,-ne].map((Ye)=>Ei(new te(we,we,0.35,12).rotateX(Math.PI/2).translate(Ge,we,Ye),Zx))),ko=(V,we)=>ri(V).rotateY(-Math.PI/2).scale(we,we,we),jx=()=>{let V=new fe;return[[-2.25,0.3],[2.25,0.3],[2.3,0.8],[1.45,0.98],[0.65,1.5],[-1.15,1.5],[-1.95,1.02],[-2.3,0.92]].forEach((we,ne)=>ne?V.lineTo(we[0],we[1]):V.moveTo(we[0],we[1])),ko([Ei(new Ke(V,{depth:1.8,bevelEnabled:!1}).translate(0,0,-0.9),To),za(1.7,0.4,1.86,-0.25,1.2,0,Ao),Ei(new y(0.75,0.05,1.6).rotateZ(-0.58).translate(1.06,1.25,0),Ao),Ei(new y(0.85,0.05,1.6).rotateZ(0.54).translate(-1.56,1.27,0),Ao),za(0.08,0.2,1.5,2.29,0.66,0,ms),za(0.08,0.18,1.5,-2.29,0.8,0,xs),...gs([1.4,-1.4],0.37,0.9)],1.9)},Qx=()=>ko([za(1.7,2,2.2,2.7,1.6,0,To),za(0.1,0.8,1.9,3.56,2.1,0,Ao),za(1,0.7,2.24,2.9,2.1,0,Ao),za(5,2.3,2.3,-0.8,2.15,0,Uu),za(6.8,0.3,1.8,0,0.75,0,Ao),za(0.08,0.25,1.9,3.57,0.95,0,ms),za(0.08,0.25,1.9,-3.32,0.95,0,xs),...gs([2.5,-1.4,-2.4],0.5,1)],1.7),Jx=()=>ko([za(9,2.5,2.4,0,1.75,0,To),za(8.3,0.85,2.44,-0.1,2.25,0,Ao),za(0.1,1.3,2.1,4.48,2.05,0,Ao),za(0.08,0.25,2,4.52,0.85,0,ms),za(0.08,0.3,2,-4.52,0.95,0,xs),...gs([3,-2.8],0.5,1.05)],1.6),eg=()=>ko([za(4.8,0.65,1.8,0,0.75,0,To),za(1.3,0.75,1.65,0.85,1.4,0,To),za(0.08,0.55,1.5,1.5,1.45,0,Ao),za(1,0.45,1.68,0.85,1.5,0,Ao),za(2.7,0.14,1.85,-1.1,2.2,0,To),za(2.5,0.5,1.7,-1.1,1.35,0,$x),...[[0.15,0.85],[0.15,-0.85],[-2.35,0.85],[-2.35,-0.85]].map(([V,we])=>za(0.09,1.1,0.09,V,1.65,we,To)),za(0.08,0.2,1.5,2.42,0.8,0,ms),za(0.08,0.2,1.5,-2.42,0.8,0,xs),...gs([1.5,-1.5],0.4,0.85)],1.9),Mi={car:{n:"รถเก๋ง",full:jx,simple:()=>ko([za(4.6,0.75,1.8,0,0.62,0,To),za(2.2,0.5,1.7,-0.25,1.22,0,Ao),za(1.7,0.1,1.6,-0.25,1.5,0,To)],1.9),paint:[16777215,14673121,4872786,13191754,4161464,15722450,10725798,14725692]},truck:{n:"รถบรรทุก",full:Qx,simple:()=>ko([za(1.7,2,2.2,2.7,1.5,0,To),za(5,2.9,2.3,-0.8,1.85,0,Uu)],1.7),paint:[16777215,4161464,14725692,5934938]},bus:{n:"รถบัส",full:Jx,simple:()=>ko([za(9,2.6,2.4,0,1.6,0,To),za(8.3,0.85,2.44,-0.1,2.25,0,Ao)],1.6),paint:[15722450,8369109,16777215]},songthaew:{n:"รถแดง",full:eg,simple:()=>ko([za(4.8,1,1.8,0,0.7,0,To),za(1.3,0.75,1.65,0.85,1.5,0,To),za(2.7,1,1.85,-1.1,1.75,0,To)],1.9),paint:[13120043]}};function Iu(V){let we=[],ne=new Map,Ge=(Xe,It)=>Math.floor(Xe/45)+","+Math.floor(It/45),Ye=(Xe,It,er,pr)=>{for(let dr=-1;dr<2;dr++)for(let ar=-1;ar<2;ar++)for(let nr of ne.get(Ge(Xe+dr*45,It+ar*45))||[])if(Math.hypot(nr[0]-Xe,nr[1]-It)<45&&nr[2]*er+nr[3]*pr>0.5)return!1;return!0};for(let Xe of V){if(!Xe.one)continue;let It=[0];for(let ar=1;ar<Xe.p.length;ar++)It.push(It[ar-1]+Math.hypot(Xe.p[ar][0]-Xe.p[ar-1][0],Xe.p[ar][1]-Xe.p[ar-1][1]));let er=It[It.length-1],pr=Math.max(1,Math.round(er/70));if(er<28)continue;let dr=(ar)=>{let nr=1;while(nr<It.length-1&&It[nr]<ar)nr++;let[rr,sr]=Xe.p[nr-1],[ir,gr]=Xe.p[nr],Hn=(ar-It[nr-1])/(It[nr]-It[nr-1]||1);return[rr+(ir-rr)*Hn,sr+(gr-sr)*Hn]};for(let ar=0;ar<pr;ar++){let nr=(ar+0.5)*er/pr,[rr,sr]=dr(nr),ir=dr(nr-7),gr=dr(nr+7),Hn=Math.hypot(gr[0]-ir[0],gr[1]-ir[1]);if(Hn<12.6)continue;let Xn=[rr,sr,(gr[0]-ir[0])/Hn,(gr[1]-ir[1])/Hn,Xe];if(!Ye(...Xn))continue;let fr=Ge(rr,sr);if(!ne.has(fr))ne.set(fr,[]);ne.get(fr).push(Xn),we.push(Xn)}}return we}function Nu(V,[we,ne,Ge,Ye],Xe){let It=(er,pr)=>V.push(we+(Ge*er-Ye*pr)*Xe,0,ne+(Ye*er+Ge*pr)*Xe);It(-0.5,-0.07),It(0.1,-0.07),It(0.1,0.07),It(-0.5,-0.07),It(0.1,0.07),It(-0.5,0.07),It(0.1,-0.22),It(0.5,0),It(0.1,0.22)}var tg=111320*Math.cos(18.7883*Math.PI/180),ng=110640,Ou=2850281,Fu=11781796,rg=1324095,Bu=[50,100,200,400],ag=[["ลำปาง",18.2888,99.4908],["เชียงราย",19.9105,99.8406],["แม่ฮ่องสอน",19.302,97.9654],["พะเยา",19.1665,99.9019],["แพร่",18.1446,100.1403],["น่าน",18.7756,100.773]],Hu=(V)=>(V-98.9859)*tg,Gu=(V)=>(18.7883-V)*ng,bl=(V)=>Math.round(V).toLocaleString("en-US");function og(){let V=Cl(),we=[];return V.updateMatrixWorld(!0),V.traverse((ne)=>{if(!ne.isMesh)return;let Ge=ne.geometry.index?ne.geometry.toNonIndexed():ne.geometry.clone();Ge.applyMatrix4(ne.matrixWorld);let Ye=Ge.attributes.position.count,Xe=new Float32Array(Ye*3);for(let er=0;er<Ye;er++)ne.material.color.toArray(Xe,er*3);let It=new _;It.setAttribute("position",Ge.attributes.position),It.setAttribute("normal",Ge.attributes.normal),It.setAttribute("color",new E(Xe,3)),we.push(It)}),ri(we)}function ku({scene:V,camera:we,engine:ne,label:Ge,painted:Ye,ground:Xe,onPick:It,onReady:er,$:pr}){let dr=new sn(og(),new S({vertexColors:!0,fog:!1}),wo);dr.frustumCulled=!1,dr.count=0,V.add(dr);let ar=(Kr,Sr)=>{let xa=new _;xa.setAttribute("position",new E(new Float32Array(Kr*6),3));let ha=new us(xa,new he({color:Ou,transparent:!0,opacity:Sr,fog:!1}));return ha.frustumCulled=!1,xa.setDrawRange(0,0),V.add(ha),ha},nr=40,rr=ar(wo,0.45),sr=ar(wo*nr,0.8),ir=new B;ir.visible=!1,V.add(ir);let gr=(Kr,Sr,xa)=>{let ha=Ye(Kr.rotateX(-Math.PI/2),Sr,xa);return ha.material.fog=xa===-2,ir.add(ha),ha},Hn=gr(new ds(700000,96),Fu,-2),Xn=new _,fr=[];for(let Kr=-90;Kr<=90;Kr++)fr.push(Kr*5000,0,-450000,Kr*5000,0,450000,-450000,0,Kr*5000,450000,0,Kr*5000);Xn.setAttribute("position",new h(fr,3));let mr=new us(Xn,new he({color:9874312,depthTest:!1,depthWrite:!1}));mr.renderOrder=-11.5,ir.add(mr);for(let Kr of Bu)gr(new Ze(Kr*1000-Kr*6,Kr*1000+Kr*6,128),4158338,-1);let lr=[],xr=(Kr,Sr,xa,ha)=>{let Ca=Ge(Kr,xa,0,ha);Ca.element.textContent=Sr,Ca.visible=!1,ir.add(Ca),lr.push(Ca)};for(let Kr of Bu)xr("l-ring",Kr+" กม.",0,Kr*1000);for(let[Kr,Sr,xa]of ag)xr("l-town",Kr,Hu(xa),Gu(Sr));xr("l-ring","เหนือ",0,-112000),xr("l-ring","ตะวันออก",118000,0),xr("l-ring","ตะวันตก",-118000,0),xr("l-home","เชียงใหม่",0,9000);let hr=new Map,tn=Array(wo).fill(null),Qn=V.background.getHex(),Tr=!1,Pr=0,Er=-1e9,vr="",br=!1,wr=0,Or=0,zr=0,Mr=0,Ir=null,Lr=0,Wr=()=>ne.sky,oa=()=>performance.now();function na(Kr){let Sr=hr.get(Kr.id),xa=!Sr;if(xa){let Aa=tn.indexOf(null);if(Aa<0)return;let fa=Ge("l-plane",0,0,0);fa.center.set(0.5,1.5),fa.element.innerHTML="<b></b><span></span>",fa.visible=!1,V.add(fa),Sr={id:Kr.id,slot:Aa,tag:fa,tail:[]},tn[Aa]=Sr,hr.set(Kr.id,Sr),Pr=Math.max(Pr,Aa+1)}let ha=oa()-Kr.age*1000;if(!xa&&ha<=Sr.made+200)return;if(Kr.ft==null)Kr.ft=Sr.ft??0;Object.assign(Sr,Kr,{made:ha});let Ca=Kr.track*Math.PI/180,jr=Wr();jr.IN.set([Hu(Kr.lon),Kr.m,Gu(Kr.lat),Math.sin(Ca),-Math.cos(Ca),Kr.kt*0.514444,Kr.ground?0:Kr.fpm*0.00508,Kr.turn*Math.PI/180,Kr.age],Sr.slot*Qi),jr.put(Sr.slot,xa?1:0)}function Br(Kr){if(Wr().drop(Kr.slot),tn[Kr.slot]=null,hr.delete(Kr.id),V.remove(Kr.tag),Kr.tag.element.remove(),Ir===Kr)Ir=null,It(null)}let Gr=!1,Xr=0;async function Nr(){if(document.hidden)return addEventListener("visibilitychange",Nr,{once:!0});let Kr=15;try{let Sr=await fetch(Gr?"sky.json?fast":"sky.json",{cache:"no-store"});if(!br&&!Sr.ok)return;let xa=await Sr.json();if(!Array.isArray(xa.planes)){if(!br)return;throw Error("no list")}if(ne.sync(),xa.planes.forEach(na),xa.old!=null)Er=oa()-xa.old*1000;if(vr=xa.source,Kr=xa.next+0.3,!br)br=!0,er(vr)}catch{if(!br)return}clearTimeout(Xr),Xr=setTimeout(Nr,Math.max(2,Math.min(Kr,300))*1000)}Nr();let qr=new e,aa=(Kr,Sr)=>Sr.fromArray(Wr().POS,Kr.slot*3),Pa=(Kr)=>Math.hypot(Wr().POS[Kr.slot*3],Wr().POS[Kr.slot*3+2])/1000,Ma=(Kr)=>`${Kr.type||"ไม่ทราบรุ่น"} · ${Kr.ground?"บนพื้น":"สูง "+bl(Kr.ft*0.3048)+" ม."+(Kr.fpm>300?" ↑":Kr.fpm<-300?" ↓":"")} · ${bl(Kr.kt*1.852)} กม./ชม.`,Ta=[...pr("#sky-list").querySelectorAll("button")];for(let Kr of Ta)Kr.onclick=()=>{let Sr=hr.get(Kr.dataset.id);if(Sr)Ra(Sr)};function Ra(Kr){Ir=Kr,Lr=1,It(Kr)}function ya(){let Kr=[...hr.values()].sort((xa,ha)=>Pa(xa)-Pa(ha)),Sr=(oa()-Er)/1000;pr("#sky-note").textContent=Er<0?"ยังไม่ได้ข้อมูลเครื่องบิน":`${Kr.length} ลำในรัศมี 460 กม. · ${Sr<60?`ข้อมูลเมื่อ ${Math.round(Sr)} วินาทีก่อน`:`ข้อมูลขาดไป ${Math.round(Sr/60)} นาที`}`,Ta.forEach((xa,ha)=>{let Ca=Kr[ha];if(xa.parentNode.hidden=!Ca,!Ca)return;xa.dataset.id=Ca.id,xa.classList.toggle("on",Ca===Ir),xa.children[0].textContent=Ca.call||Ca.id.toUpperCase(),xa.children[1].textContent=`${bl(Pa(Ca))} กม.`,xa.children[2].textContent=Ma(Ca)})}function qa(Kr,Sr,xa,ha){let Ca=[],jr=[...hr.values()].map((Aa)=>[Aa,aa(Aa,qr).distanceTo(we.position)]).sort((Aa,fa)=>(fa[0]===Ir)-(Aa[0]===Ir)||Aa[1]-fa[1]);for(let[Aa]of jr){let fa=Aa.tag.element;if(Aa.tag.visible=Aa===Ir?!ha:xa,!Aa.tag.visible)continue;fa.children[0].textContent=Aa.call||Aa.id.toUpperCase(),fa.children[1].textContent=Ma(Aa),fa.classList.toggle("on",Aa===Ir),Aa.tag.center.y=Aa===Ir?3.2:1.7,aa(Aa,qr).project(we);let va=qr.x*Kr/2,ea=-qr.y*Sr/2,or=(fa.offsetWidth||150)+6,Kn=(fa.offsetHeight||40)+6,Rr=qr.z>1||Ca.some((kr)=>Math.abs(kr[0]-va)<(kr[2]+or)/2&&Math.abs(kr[1]-ea)<(kr[3]+Kn)/2);if(fa.classList.toggle("hid",Rr),!Rr)Ca.push([va,ea,or,Kn])}}function Ya(Kr,Sr,xa,ha,Ca){let jr=oa(),Aa=wr?Math.min((jr-wr)/1000,5):0;if(wr=jr,!br)return;for(let Kn of hr.values())if(jr-Kn.made>1e5)Br(Kn);while(Pr&&!tn[Pr-1])Pr--;let fa=Wr();if(fa.step(Pr,Aa,we.position.x,we.position.y,we.position.z,1.8,0.0015),dr.count=Pr,dr.visible=Pr>0,Pr){if(dr.instanceMatrix.array.set(fa.MAT.subarray(0,Pr*16)),Ca&&Ir)dr.instanceMatrix.array.fill(0,Ir.slot*16,Ir.slot*16+16);dr.instanceMatrix.needsUpdate=!0}let va=Kr>26000;if(ir.visible=va||Boolean(Ir),Xe.visible=!ir.visible,va!==Tr){Tr=va,Hn.material.color.set(va?rg:Fu),V.background.set(va?861485:Qn),mr.visible=!va;for(let Kn of lr)Kn.visible=va;for(let Kn of[rr,sr])Kn.material.color.set(va?8176895:Ou)}rr.visible=sr.visible=(Sr||Boolean(Ir))&&!Ca;let ea=rr.geometry.attributes.position,or=0;for(let Kn of hr.values()){let Rr=Kn.slot*3;Kn.tag.position.fromArray(fa.POS,Rr),ea.setXYZ(or++,fa.POS[Rr],fa.POS[Rr+1],fa.POS[Rr+2]),ea.setXYZ(or++,fa.POS[Rr],0,fa.POS[Rr+2])}if(rr.geometry.setDrawRange(0,or),ea.needsUpdate=!0,jr-Or>1500){Or=jr;let Kn=sr.geometry.attributes.position,Rr=0;for(let kr of hr.values()){if(kr.tail.push([...fa.POS.subarray(kr.slot*3,kr.slot*3+3)]),kr.tail.length>nr)kr.tail.shift();for(let Hr=1;Hr<kr.tail.length;Hr++)Kn.setXYZ(Rr++,...kr.tail[Hr-1]),Kn.setXYZ(Rr++,...kr.tail[Hr])}sr.geometry.setDrawRange(0,Rr),Kn.needsUpdate=!0}if(jr-zr>200)zr=jr,qa(xa,ha,Sr||Ca,Ca);if(jr-Mr>1000)Mr=jr,ya()}let Ba=new e,oo=new e,Va=new e,Ka=null;function ro(Kr,Sr){aa(Ir,qr);let xa=we.position,ha=Ir.slot*16,Ca=Wr().MAT,jr=Math.hypot(Ca[ha+8],Ca[ha+10])||1;if(Ka===Ir)xa.add(Va.subVectors(qr,Ba)),Kr.target.add(Va);if(Ka=Ir,Ba.copy(qr),Lr){oo.set(-Ca[ha+8]/jr*170,55,-Ca[ha+10]/jr*170);let Aa=1-Math.exp(-Sr/0.45);if(Kr.target.lerp(qr,Aa),xa.lerp(Va.copy(qr).add(oo),Aa),xa.distanceTo(Va)<3)Lr=0}}function no(Kr,Sr,xa,ha){let Ca=null,jr=ha*ha;for(let Aa of hr.values()){if(aa(Aa,qr).project(we),qr.z>1)continue;let fa=(qr.x+1)/2*xa.width+xa.left-Kr,va=(1-qr.y)/2*xa.height+xa.top-Sr,ea=fa*fa+va*va;if(ea<jr)jr=ea,Ca=Aa}return Ca}return{planes:hr,update:Ya,hurry(Kr){if(Gr===Kr)return;if(Gr=Kr,Kr&&br)clearTimeout(Xr),Nr()},follow:ro,pick:no,ride:Ra,stop(){Ir=null,Ka=null},stay(){Lr=0},again(){Ka=null,Lr=1},flight:()=>({a:Ir,planes:hr,kmHome:Pa(Ir),old:(oa()-Ir.made)/1000}),get lead(){return Ir},get live(){return br},get source(){return vr}}}var wl=512,Pl=400,Vu=180/Math.PI,ig=["screen_pfd","screen_nav","screen_engine","screen_info"];function sg(){let V=new B,we=(ar)=>new S({color:ar}),ne=we(5858154),Ge=we(2304301),Ye=we(9147803),Xe=we(1316890),It=we(11745583),er=(ar,nr,rr,sr,ir,gr,Hn,Xn=0,fr=0,mr=0,lr=V)=>{let xr=new d(new y(ar,nr,rr),sr);return xr.position.set(ir,gr,Hn),xr.rotation.set(Xn,fr,mr),lr.add(xr),xr},pr=-0.53;er(2.3,0.05,0.42,Ge,-0.53,-0.33,1.02,0.1),er(2.3,0.62,0.05,ne,-0.53,-0.66,0.98,0.18);let dr=(ar,nr)=>{let rr=new d(new me(0.29,0.29*(Pl/wl)));rr.name=ar,rr.rotation.set(-0.18,Math.PI,0,"YXZ"),rr.position.set(nr,-0.52,0.915),er(0.32,0.26,0.02,Xe,nr,-0.52,0.94,0.18),V.add(rr)};dr("screen_pfd",0.17),dr("screen_nav",-0.17),dr("screen_engine",-0.53),dr("screen_info",-0.89);for(let ar of[0.62,0.02,-1.08,-1.68])er(0.055,1.05,0.07,ne,ar,0.12,Math.abs(ar- -0.53)>0.9?0.86:1.16,0.5,0,0);er(0.06,1,0.07,ne,-0.53,0.12,1.2,0.5),er(2.4,0.12,0.5,ne,-0.53,0.58,0.8,0.35),er(2.4,0.06,1.7,Ye,-0.53,0.66,-0.2),er(1,0.07,0.75,Ge,-0.53,0.6,0.25,-0.2);for(let ar=0;ar<4;ar++)for(let nr=0;nr<9;nr++)er(0.035,0.03,0.05,(ar*5+nr)%7?Ye:It,-0.93+nr*0.1,0.55+ar*0.035,-0.02+ar*0.17,-0.2);for(let ar of[1,-1]){let nr=-0.53+ar*1.16;er(0.05,0.55,2.2,Ye,nr,-0.65,0),er(0.05,0.12,2.2,ne,nr,0.5,0),er(0.05,0.9,0.09,ne,nr,0.1,0.35,0.2),er(0.05,0.9,0.12,ne,nr,0.1,-0.55)}er(0.42,0.5,0.95,ne,-0.53,-0.92,0.45),er(0.38,0.02,0.9,Ge,-0.53,-0.665,0.45);for(let[ar,nr]of[["throttle_left",-0.48000000000000004],["throttle_right",-0.5800000000000001]]){let rr=new B;rr.name=ar,rr.position.set(nr,-0.72,0.5),er(0.02,0.2,0.02,Ye,0,0.1,0,0,0,0,rr),er(0.075,0.035,0.04,Xe,0,0.21,0,0,0,0,rr),V.add(rr)}for(let[ar,nr]of[["yoke_left",0],["yoke_right",-1.06]]){let rr=new B;rr.name=ar,rr.position.set(nr,-0.6,0.6),er(0.03,0.03,0.34,Ge,0,-0.02,0.17,0,0,0,rr),er(0.26,0.045,0.045,Xe,0,0,0,0,0,0,rr);for(let sr of[1,-1])er(0.035,0.15,0.04,Xe,sr*0.135,0.05,0,0,0,-sr*0.2,rr);V.add(rr)}return er(2.4,0.04,2.4,Ge,-0.53,-1.2,0),V}function zu({engine:V,hud:we}){let ne=new Ve,Ge=sg(),Ye=new C(62,1,0.05,30);ne.add(Ge),ne.add(new He(16777215,9213596,1.9));let Xe=new We(16774108,1.2);Xe.position.set(-1,3,2.5),ne.add(Xe);let It=(Qn)=>Ge.getObjectByName(Qn),er=new Map(["yoke_left","yoke_right","throttle_left","throttle_right"].map((Qn)=>[Qn,It(Qn)?.rotation.clone()])),pr=Object.fromEntries(ig.map((Qn)=>{let Tr=document.createElement("canvas");Tr.width=wl,Tr.height=Pl;let Pr=new ys(Tr);Pr.colorSpace=Lt,Pr.anisotropy=4;let Er=It(Qn);if(Er)Er.material=new L({map:Pr});return[Qn,{x:Tr.getContext("2d"),t:Pr}]})),dr=new l,ar=new k,nr=new e,rr=new e,sr=new k,ir=new se(0,0,0,"YXZ"),gr=new k().setFromAxisAngle(new e(0,1,0),Math.PI),Hn=0,Xn=0,fr=-1e9,mr=(Qn,Tr,Pr,Er,vr,br="#e8f1f3",wr="left")=>{Qn.font=`600 ${vr}px "IBM Plex Sans Thai", sans-serif`,Qn.fillStyle=br,Qn.textAlign=wr,Qn.fillText(Tr,Pr,Er)},lr=(Qn)=>{let Tr=pr[Qn].x;return Tr.setTransform(1,0,0,1,0,0),Tr.fillStyle="#071014",Tr.fillRect(0,0,wl,Pl),Tr},xr=(Qn)=>{pr[Qn].t.needsUpdate=!0};function hr(Qn,Tr,Pr,Er){let{a:vr,planes:br}=Qn,wr=V.sky.POS,Or=vr.slot*3,zr=(Math.round(Er*Vu)+360)%360||360,Mr=lr("screen_pfd");Mr.save(),Mr.beginPath(),Mr.rect(116,24,280,300),Mr.clip(),Mr.translate(256,174),Mr.rotate(-Tr),Mr.translate(0,Pr*Vu*7),Mr.fillStyle="#2b7de9",Mr.fillRect(-400,-800,800,800),Mr.fillStyle="#7a5a34",Mr.fillRect(-400,0,800,800),Mr.fillStyle="#fff",Mr.fillRect(-400,-1.5,800,3);for(let Gr of[-20,-10,10,20])Mr.fillRect(-45,-Gr*7-1,90,2),mr(Mr,String(Math.abs(Gr)),52,-Gr*7+6,18,"#fff");Mr.restore(),Mr.fillStyle="#ffd23f",Mr.fillRect(176,171,52,6),Mr.fillRect(284,171,52,6),Mr.fillRect(252,170,8,8),mr(Mr,String(Math.round(vr.kt)),100,184,36,"#fff","right"),mr(Mr,"นอต",100,212,18,"#8fc3d2","right"),mr(Mr,vr.ground?"พื้น":Math.round(vr.ft).toLocaleString("en-US"),506,184,32,"#fff","right"),mr(Mr,vr.ground?"":"ฟุต",506,212,18,"#8fc3d2","right"),mr(Mr,`${vr.fpm>0?"+":""}${Math.round(vr.ground?0:vr.fpm)}`,506,316,22,"#7be0a3","right"),mr(Mr,String(zr).padStart(3,"0")+"°",256,372,34,"#fff","center"),xr("screen_pfd"),Mr=lr("screen_nav");let Ir=0.001875,Lr=Math.cos(Er),Wr=Math.sin(Er),oa=(Gr,Xr)=>{let Nr=Gr-wr[Or],qr=-(Xr-wr[Or+2]);return[256+(Nr*Lr-qr*Wr)*Ir,250-(Nr*Wr+qr*Lr)*Ir]};Mr.strokeStyle="#2f6272",Mr.lineWidth=2;for(let Gr of[75,150,225])Mr.beginPath(),Mr.arc(256,250,Gr,0,7),Mr.stroke();mr(Mr,"40 กม.",262,172,16,"#8fc3d2"),mr(Mr,"80 กม.",262,97,16,"#8fc3d2");let[na,Br]=oa(-2427,2350);Mr.fillStyle="#ffd23f",Mr.fillRect(na-5,Br-5,10,10),mr(Mr,"CNX",na+10,Br+6,18,"#ffd23f");for(let Gr of br.values()){let[Xr,Nr]=Gr===vr?[256,250]:oa(wr[Gr.slot*3],wr[Gr.slot*3+2]);if(Mr.fillStyle=Gr===vr?"#fff":"#7cc4ff",Mr.beginPath(),Mr.arc(Xr,Nr,6,0,7),Mr.fill(),Gr!==vr)mr(Mr,Gr.call||Gr.id,Xr+10,Nr+6,17,"#7cc4ff")}mr(Mr,String(zr).padStart(3,"0")+"°",256,26,22,"#fff","center"),xr("screen_nav"),Mr=lr("screen_engine"),mr(Mr,"engine ของเรา",24,48,26,"#8fc3d2"),[["ชนิด",V.kind.toUpperCase()],["เวลาต่อเฟรม",Qn.engineMs.toFixed(2)+" ms"],["เครื่องบินจริง",br.size+" ลำ"],["รถสมมติ",Qn.onRoad.toLocaleString("en-US")+" คัน"]].forEach(([Gr,Xr],Nr)=>{mr(Mr,Gr,24,118+Nr*72,26),mr(Mr,Xr,488,118+Nr*72,34,"#7be0a3","right")}),xr("screen_engine"),Mr=lr("screen_info"),mr(Mr,vr.call||vr.id.toUpperCase(),24,66,52,"#fff"),mr(Mr,vr.type||"ไม่ทราบรุ่น",488,62,34,"#8fc3d2","right"),[["ถึงเชียงใหม่",Math.round(Qn.kmHome).toLocaleString("en-US")+" กม."],["ความเร็ว",Math.round(vr.kt*1.852)+" กม./ชม."],["ความสูง",vr.ground?"บนพื้น":Math.round(vr.ft*0.3048).toLocaleString("en-US")+" ม."],["ข้อมูลจริงเมื่อ",Math.round(Qn.old)+" วินาทีก่อน"]].forEach(([Gr,Xr],Nr)=>{mr(Mr,Gr,24,142+Nr*68,26),mr(Mr,Xr,488,142+Nr*68,32,"#fff","right")}),xr("screen_info")}function tn(Qn,Tr,Pr){dr.fromArray(V.sky.MAT,Tr.a.slot*16).decompose(nr,ar,rr);let Er=new e(0,0,1).applyQuaternion(ar),vr=Math.atan(V.sky.ST[Tr.a.slot*14+11]);sr.setFromEuler(ir.set(Xn,Hn,0)),Ye.quaternion.copy(gr).multiply(sr),Ye.aspect=Qn.aspect,Ye.fov=Qn.fov,Ye.updateProjectionMatrix(),Qn.position.copy(nr),Qn.position.y+=4,Qn.quaternion.copy(ar).multiply(Ye.quaternion);for(let zr of["yoke_left","yoke_right"])if(It(zr))It(zr).rotation.z=er.get(zr).z+vr*1.2;let br=Tr.a.ground?-0.35:Tr.a.fpm>300?0.5:Tr.a.fpm<-300?-0.15:0.2;for(let zr of["throttle_left","throttle_right"])if(It(zr))It(zr).rotation.x=er.get(zr).x+br;let wr=Math.asin(Er.y),Or=Math.atan2(Er.x,-Er.z);if(Qn.updateMatrixWorld(),we.draw(Qn,Tr,Or,wr,V.sky.ST[Tr.a.slot*14+11]),Pr-fr>200)fr=Pr,hr(Tr,vr,wr,Or)}return{scene:ne,eye:Ye,update:tn,look(Qn,Tr){Hn=Math.max(-2.4,Math.min(2.4,Hn+Qn)),Xn=Math.max(-1,Math.min(0.9,Xn+Tr))},ahead(){Hn=0,Xn=-0.1,fr=-1e9},get yaw(){return Hn}}}var oi=180/Math.PI,vs="#7dffb0",Ll="rgba(0,28,16,.72)",Oo=(V)=>typeof V==="number"&&Number.isFinite(V),Es=(V)=>String((Math.round(V)%360+360)%360||360).padStart(3,"0");function Wu(V,we){let ne=V.getContext("2d"),Ge=new e,Ye=0,Xe=0,It=(nr,rr,sr,ir=14,gr="left")=>{ne.font=`600 ${ir}px ui-monospace, Menlo, Consolas, monospace`,ne.textAlign=gr,ne.lineWidth=4,ne.strokeStyle=Ll,ne.strokeText(nr,rr,sr),ne.fillStyle=vs,ne.fillText(nr,rr,sr)},er=(...nr)=>{ne.beginPath();for(let rr=0;rr<nr.length;rr+=4)ne.moveTo(nr[rr],nr[rr+1]),ne.lineTo(nr[rr+2],nr[rr+3]);ne.lineWidth=4,ne.strokeStyle=Ll,ne.stroke(),ne.lineWidth=1.8,ne.strokeStyle=vs,ne.stroke()},pr=(nr,rr,sr)=>(Ge.set(Math.sin(rr)*Math.cos(sr),Math.sin(sr),-Math.cos(rr)*Math.cos(sr)).multiplyScalar(1000).add(nr.position).project(nr),Ge.z>1?null:[(Ge.x+1)*Ye/2,(1-Ge.y)*Xe/2]);function dr(nr,rr,sr,ir,gr,Hn,Xn,fr,mr){ne.save(),ne.beginPath(),ne.rect(nr-80,rr-Hn,160,Hn*2),ne.clip(),er(nr,rr-Hn,nr,rr+Hn);for(let xr=Math.ceil((sr-Hn/gr*ir)/ir)*ir;xr<=sr+Hn/gr*ir;xr+=ir){let hr=rr-(xr-sr)/ir*gr;if(xr<0)continue;if(er(nr,hr,nr+Xn*8,hr),Math.abs(hr-rr)>20)It(String(xr),nr+Xn*13,hr+4,12,Xn<0?"right":"left")}ne.restore();let lr=mr?52:66;ne.fillStyle="rgba(0,28,16,.8)",ne.strokeStyle=vs,ne.lineWidth=1.8,ne.beginPath(),ne.rect(Xn<0?nr-lr-6:nr+6,rr-14,lr,28),ne.fill(),ne.stroke(),It(fr,Xn<0?nr-12:nr+lr,rr+6,mr?14:17,"right")}function ar(nr,rr,sr,ir,gr){let Hn=V.getBoundingClientRect(),Xn=Math.min(devicePixelRatio,2);if(V.width!==Math.round(Hn.width*Xn)||V.height!==Math.round(Hn.height*Xn))V.width=Math.round(Hn.width*Xn),V.height=Math.round(Hn.height*Xn);Ye=Hn.width,Xe=Hn.height,ne.setTransform(Xn,0,0,Xn,0,0),ne.clearRect(0,0,Ye,Xe),ne.lineJoin="round";let{a:fr}=rr,mr=Ye<620,lr=Ye/2,xr=Xe*(mr?0.49:0.4),hr=Math.min(330,Ye*(mr?0.3:0.36)),tn=Math.min(110,Xe*0.17);for(let Br of[-15,-10,-5,0,5,10,15]){let Gr=(Br?4:14)/oi,Xr=1.6/oi,Nr=[-Gr,-Xr,Xr,Gr].map((qr)=>pr(nr,sr+qr,Br/oi));if(Nr.some((qr)=>!qr))continue;if(Math.abs(Nr[1][0]-lr)>hr||Math.abs(Nr[1][1]-xr)>tn*1.5)continue;if(er(...Nr[0],...Nr[1],...Nr[2],...Nr[3]),Br)It(String(Math.abs(Br)),Nr[3][0]+6,Nr[3][1]+4,12)}let Qn=pr(nr,sr,ir);if(Qn)ne.beginPath(),ne.arc(Qn[0],Qn[1],7,0,7),ne.lineWidth=4,ne.strokeStyle=Ll,ne.stroke(),ne.lineWidth=1.8,ne.strokeStyle=vs,ne.stroke(),er(Qn[0]-22,Qn[1],Qn[0]-7,Qn[1],Qn[0]+7,Qn[1],Qn[0]+22,Qn[1],Qn[0],Qn[1]-16,Qn[0],Qn[1]-7);let Tr=rr.old/60,Pr=fr.ground?0:Math.max(0,fr.ft+fr.fpm*Math.min(Tr,1)),Er=Oo(fr.ias)?fr.ias:fr.kt;dr(lr-hr,xr,Er,10,22,tn,-1,String(Math.round(Er)),mr),dr(lr+hr,xr,Pr,100,22,tn,1,fr.ground?"GND":String(Math.round(Pr/10)*10),mr),It(Oo(fr.ias)?"IAS":"GS",lr-hr-8,xr-tn-8,12,"right"),It("ALT ft",lr+hr+8,xr-tn-8,12);let vr=xr-tn-(mr?24:30),br=sr*oi,wr=mr?70:130,Or=6;if(!mr){ne.save(),ne.beginPath(),ne.rect(lr-wr,vr-26,wr*2,34),ne.clip();for(let Br=Math.ceil((br-wr/Or)/5)*5;Br<=br+wr/Or;Br+=5){let Gr=lr+(Br-br)*Or;if(er(Gr,vr,Gr,vr-(Br%10?5:9)),Br%10===0)It(Es(Br),Gr,vr-13,11,"center")}ne.restore(),er(lr-6,vr+7,lr,vr+1,lr,vr+1,lr+6,vr+7)}It(Es(br)+"°",lr,vr+22,16,"center");let zr=(Br,Gr,Xr,Nr)=>Br.filter((qr)=>qr).forEach((qr,aa)=>It(qr,Gr,Nr+aa*17,mr?11:13,Xr));zr([Oo(fr.mach)&&"M "+fr.mach.toFixed(3).replace(/^0/,""),`GS ${Math.round(fr.kt)} kt`,Oo(fr.tas)&&`TAS ${Math.round(fr.tas)} kt`,`BANK ${Math.abs(Math.atan(gr)*oi).toFixed(0)}°${gr>0.02?" R":gr<-0.02?" L":""}`],lr-hr+(mr?-44:0),mr?"left":"right",xr+tn+20),zr([fr.ground?"ON GROUND":`VS ${fr.fpm>0?"+":""}${Math.round(fr.fpm)}`,Oo(fr.sel)&&`SEL ${Math.round(fr.sel)}`,Oo(fr.qnh)&&`QNH ${fr.qnh.toFixed(0)}`],lr+hr+(mr?44:0),mr?"right":"left",xr+tn+20);let Mr=we.sky.POS,Ir=fr.slot*3,Lr=-2427-Mr[Ir],Wr=3902-Mr[Ir+2],oa=(Math.atan2(Lr,-Wr)*oi+360)%360,na=Math.hypot(Lr,Wr)/1852;zr([[fr.call,fr.reg,fr.type].filter(Boolean).join("  "),`CNX ${Es(oa)}° ${na.toFixed(1)} NM`,Oo(fr.wd)&&Oo(fr.ws)&&`WIND ${Es(fr.wd)}°/${Math.round(fr.ws)} kt${Oo(fr.oat)?`  OAT ${Math.round(fr.oat)}°C`:""}`,`${fr.squawk?"SQK "+fr.squawk+"  ":""}DATA ${rr.old.toFixed(1)} s`],lr,"center",xr+tn+20)}return{draw:ar,clear(){ne.setTransform(1,0,0,1,0,0),ne.clearRect(0,0,V.width,V.height)}}}Tl({icons:{Map:_l,Castle:hl,Car:ml,Shuffle:Ml,Gauge:gl,Satellite:El,Plane:Sl,Drone:xl,Radar:vl,Armchair:cl,CodeXml:$i,ArrowUpRight:pl}});var Oa=(V)=>document.querySelector(V),No=qn.clamp,Wo=(V)=>V.toLocaleString("en-US"),Fo=(V,we)=>{V.classList.toggle("on",we),V.setAttribute("aria-pressed",String(we))},yi=[];addEventListener("error",(V)=>yi.push(V.message));addEventListener("unhandledrejection",(V)=>yi.push(String(V.reason)));var qo=new URLSearchParams(location.search),lg=async(V,we)=>{let ne=await fetch(V);if(!ne.ok)throw Error(V+" "+ne.status);return ne[we]()},$u=(V)=>{Oa("#loading").classList.add("err"),Oa("#loading").textContent=V};async function ju(V,we){let ne=await fetch(V);if(!ne.ok)throw Error(V+" "+ne.status);let Ge=[],Ye=ne.body.getReader(),Xe=0;for(;;){let{done:It,value:er}=await Ye.read();if(It)break;Ge.push(er),Xe+=er.length,we(Math.floor(Math.min(Xe/{"city.json":1828366,"buildings.bin":1885700}[V],1)*100))}return new Blob(Ge)}var Wl=qo.get("engine")!=="js",fg=Wl&&typeof WebAssembly==="object"?lg("engine.wasm","arrayBuffer").catch(()=>null):null,Co;try{Co=JSON.parse(await(await ju("city.json",(V)=>{Oa("#load-n").textContent=V+"%",Oa("#load-bar").value=V})).text())}catch(V){throw $u("โหลดแผนที่ไม่ได้: "+V.message),V}var Ci=null,Rs=null;ju("buildings.bin",(V)=>{Oa("#houses-n").textContent=V+"%"}).then((V)=>V.arrayBuffer()).then(yu).then((V)=>{Ci=V},(V)=>{yi.push(V.message),Oa("#houses-load").classList.add("err"),Oa("#houses-load").textContent="โหลดอาคารไม่ได้ แต่ถนนและรถยังใช้ได้"});Oa("#load-text").textContent="กำลังสร้างเมือง…";Oa("#load-n").textContent="";await new Promise((V)=>setTimeout(V,30));var Ti=373,Xl=()=>{Ti=Ti+1831565813|0;let V=Math.imul(Ti^Ti>>>15,1|Ti);return V=V+Math.imul(V^V>>>7,61|V)^V,((V^V>>>14)>>>0)/4294967296},Di=xu(Co,Xl),[Is,Ns,Os,Bs]=Co.box,Fl=(Is+Os)/2,Bl=(Ns+Bs)/2,_o=Math.max(Os-Is,Bs-Ns)/1650,pi=Oa("#stage"),Qu=14478322,{renderer:Ui,draw:ug,over:dg,gpu:bi,gpuWhy:Ju}=await wu(Oa("#c"),qo.get("gpu"),(V)=>yi.push(V)).catch((V)=>{throw $u("เบราว์เซอร์นี้วาดภาพ 3D ไม่ได้: "+(V.message||V)),V}),Lo=Ui.domElement;Ui.setPixelRatio(Math.min(devicePixelRatio,2));var Xo=new fl;Xo.domElement.className="labels";pi.appendChild(Xo.domElement);var po=new Ve;po.background=new i(Qu);po.fog=new os(Qu,3200*_o,9000*_o);var Ga=new C(40,1,10,14000*_o),ja=new sl(Ga,Lo);ja.enableDamping=!0;ja.maxPolarAngle=Math.PI*0.47;ja.minDistance=40;ja.maxDistance=4000*_o;po.add(new He(16777215,12175034,1.25));var ed=new We(16774108,1.7);ed.position.set(-900,1500,800);po.add(ed);var Yo=(V,we,ne)=>{let Ge=new d(V,new L({color:we,side:v,depthWrite:!1,depthTest:!1}));return Ge.renderOrder=ne-10,po.add(Ge),Ge},cg=(V)=>{let we=new fe;return V.forEach((ne,Ge)=>Ge?we.lineTo(ne[0],-ne[1]):we.moveTo(ne[0],-ne[1])),we};function ql(V,we,ne){let Ge=[];for(let Ye of V)if(Ye.length>2)try{Ge.push(new fs(cg(Ye)))}catch{}if(Ge.length)Yo(ri(Ge).rotateX(-Math.PI/2),we,ne)}function Yl(V,we,ne,Ge,Ye,Xe,It){let er=Math.hypot(Ge-we,Ye-ne);if(!er)return;let pr=(Ge-we)/er,dr=(Ye-ne)/er,ar=-dr*Xe,nr=pr*Xe;we-=pr*It,ne-=dr*It,Ge+=pr*It,Ye+=dr*It,V.push(we+ar,0,ne+nr,Ge+ar,0,Ye+nr,Ge-ar,0,Ye-nr,we+ar,0,ne+nr,Ge-ar,0,Ye-nr,we-ar,0,ne-nr)}var wi=(V)=>{let we=new _;return we.setAttribute("position",new h(V,3)),we},Kl=/^(motorway|trunk|primary|secondary|tertiary)/,pg=(V)=>/^(motorway|trunk|primary|secondary)/.test(V)?12:/^tertiary/.test(V)?10:6.5;function td(V,we,ne){let Ge=[];for(let Ye of V){let Xe=pg(Ye.k)/2;for(let It=0;It<Ye.p.length-1;It++)Yl(Ge,...Ye.p[It],...Ye.p[It+1],Xe,Xe*0.45)}Yo(wi(Ge),we,ne)}var mg=Yo(new me(16000*_o,16000*_o).rotateX(-Math.PI/2),13886182,0);ql([[[Is,Ns],[Os,Ns],[Os,Bs],[Is,Bs]]],15659498,1);ql(Co.parks,12377262,2);ql(Co.water,8238792,3);td(Co.roads.filter((V)=>!Kl.test(V.k)),11845303,4);td(Co.roads.filter((V)=>Kl.test(V.k)),7306356,5);{let V=[[],[]];for(let we of Iu(Co.roads)){let ne=!Kl.test(we[4].k);Nu(V[+ne],we,ne?9:16)}Yo(wi(V[0]),16054258,6).name="one-way",Yo(wi(V[1]),6714219,6).name="one-way"}{let V=[];Yl(V,-2430,3902,-2424,802,22.5,0),Yo(wi(V),5858655,5)}if(Co.trees.length){let V=new sn(new hs(5,0),new S({color:7644780}),Co.trees.length),we=new l;Co.trees.forEach((ne,Ge)=>V.setMatrixAt(Ge,we.makeTranslation(ne[0],6,ne[1]))),po.add(V)}function Zl(V,we,ne,Ge){let Ye=document.createElement("div");Ye.className=V;let Xe=new ll(Ye);return Xe.position.set(we,ne,Ge),Xe}var nd=(V,we,ne,Ge,Ye)=>{let Xe=Zl(V,ne,Ge,Ye);return Xe.element.textContent=we,po.add(Xe),Xe},hg=nd("l-old","เมืองเก่า",0,60,0),xg=Co.gates.map((V)=>nd("l-gate",V.n,V.at[0]*0.92,20,V.at[1]*0.92)),yl=new e,Dl=-1e9;function gg(V,we){if(V-Dl<200&&V>=Dl)return;Dl=V,hg.visible=we>7000&&we<60000;let ne=[],Ge=[Xo.domElement.clientWidth/2,Xo.domElement.clientHeight/2];for(let Ye of[Po,...xg]){if(Ye!==Po)Ye.visible=we<=7000;if(!Ye.visible)continue;yl.copy(Ye.position).project(Ga);let Xe=Ye.element.offsetWidth||90,It=Ye.element.offsetHeight||24,er=yl.x*Ge[0],pr=-yl.y*Ge[1]+(Ye===Po?It/2+18:0),dr=ne.some((ar)=>Math.abs(ar.x-er)<(ar.w+Xe)/2+4&&Math.abs(ar.y-pr)<(ar.h+It)/2+4);if(Ye!==Po)Ye.element.classList.toggle("hid",dr);if(!dr)ne.push({x:er,y:pr,w:Xe,h:It})}}var $l=Math.min(innerWidth,innerHeight)<700,Qo=30000,Pi=[2000,1e4,Qo],xo=No(Math.round(+qo.get("cars"))||Pi[$l?0:1],1,Qo),{fleet:qs,used:Ul,names:rd}=gu(Di,Qo,Xl),Hs=qs.map((V)=>Mi[V.kind]),jl=new Uint32Array(Qo),Hl=new Float32Array(Qo*3),ad=new Float32Array(Qo*3);{let V=0,we=new S({vertexColors:!0}),ne=new i,Ge=new i(15133415),Ye=(Xe,It)=>{let er=new sn(Xe,we,It);er.frustumCulled=!1,er.setColorAt(0,Ge),er.instanceMatrix.array.fill(0);for(let pr=0;pr<It;pr++)er.instanceMatrix.array[pr*16+15]=1;return po.add(er),{mesh:er,mat:er.instanceMatrix,col:er.instanceColor,n:0}};for(let Xe of rd){let It=Mi[Xe];It.base=V,V+=Ul[Xe],It.near=Ye(It.full(),Ul[Xe]),It.far=Ye(It.simple(),Ul[Xe])}for(let Xe of qs){let It=Hs[Xe.id];jl[Xe.id]=It.base+Xe.slot,ne.set(It.paint[Math.floor(Xl()*It.paint.length)]).toArray(Hl,Xe.id*3),ne.lerp(Ge,0.74).toArray(ad,Xe.id*3)}}var Gl=rd.flatMap((V)=>[Mi[V].near,Mi[V].far]),kl=new l,_g=$l?600:1200;function Sg(){Ga.updateMatrixWorld(),kl.multiplyMatrices(Ga.projectionMatrix,Ga.matrixWorldInverse);let V=kl.elements,{X:we,Z:ne,ON:Ge,MAT:Ye}=Qa,Xe=Ua?ad:Hl,It=Ua?Ua.id:-1;for(let er of Gl)er.n=0;for(let er=0;er<xo;er++){if(!Ge[er])continue;let pr=we[er],dr=ne[er],ar=V[3]*pr+V[11]*dr+V[15];if(ar<1||Math.abs(V[0]*pr+V[8]*dr+V[12])>ar*1.12||Math.abs(V[1]*pr+V[9]*dr+V[13])>ar*1.2)continue;let nr=ar<_g?Hs[er].near:Hs[er].far,rr=nr.mat.array,sr=nr.col.array,ir=jl[er]*16,gr=nr.n*16,Hn=nr.n++*3,Xn=er===It?Hl:Xe;rr[gr]=Ye[ir],rr[gr+2]=Ye[ir+2],rr[gr+5]=Ye[ir+5],rr[gr+8]=Ye[ir+8],rr[gr+10]=Ye[ir+10],rr[gr+12]=Ye[ir+12],rr[gr+14]=Ye[ir+14],sr[Hn]=Xn[er*3],sr[Hn+1]=Xn[er*3+1],sr[Hn+2]=Xn[er*3+2]}for(let er of Gl)if(er.mesh.count=er.n,er.mesh.visible=er.n>0,er.n)for(let[pr,dr]of[[er.mat,16],[er.col,3]])pr.clearUpdateRanges(),pr.addUpdateRange(0,er.n*dr),pr.needsUpdate=!0}var Xu=_u(Di,qs,(V)=>jl[V.id]),Qa=null,Ql="";{let V=await fg;if(V)try{Qa=await Ru(V,Xu,20261224)}catch(we){Ql=String(we.message||we)}if(!Qa)Qa=Tu(Xu,20261224)}var Ro=0;for(let V=performance.now();performance.now()-V<200&&Ro<xo;)Ro=Qa.step(xo,0,0,1,32);Qa.sync();var Ua=null,Ia={view:"city",speed:3,eye:Pu.includes(qo.get("eye"))?qo.get("eye"):"sat",fly:null},od=Lu(po,{CX:Fl,CZ:Bl,K:_o}),ii=new d(new Ze(6.2,8.6,44).rotateX(-Math.PI/2),new L({color:2850281,transparent:!0,depthWrite:!1,side:v}));ii.visible=!1;po.add(ii);var Po=Zl("l-me",0,0,0);Po.center.set(0.5,0);Po.element.innerHTML="<b></b><span></span>";Po.visible=!1;po.add(Po);var[vg,Eg]=Po.element.children,Vo=null,Vl=-1,bs=-1e9;function Ys(){if(Vo)po.remove(Vo),Vo.geometry.dispose(),Vo=null;if(Vl=Ua&&Ua.on?Qa.TRIP[Ua.id]:-1,Vl<0)return;let V=[],we=Qa.path(Ua.id);for(let ne=Qa.PI[Ua.id];ne<we.length;ne++){let Ge=Di.edges[we[ne]],Ye=Ge.road.one?0:2.4,Xe=(Ge.b.z-Ge.a.z)/Ge.len*Ye,It=-(Ge.b.x-Ge.a.x)/Ge.len*Ye;Yl(V,Ge.a.x+Xe,Ge.a.z+It,Ge.b.x+Xe,Ge.b.z+It,2.1,1.2)}Vo=Yo(wi(V),2850281,7),Vo.frustumCulled=!1}function Mg(V){if(V-bs<250&&V>=bs)return;bs=V;let we=Di.edges[Qa.path(Ua.id)[Qa.PI[Ua.id]]];if(!we)return;Eg.textContent=`${we.road.n||(we.road.k==="residential"?"ซอยไม่มีชื่อในแผนที่":"ถนนไม่มีชื่อในแผนที่")} · ${Math.round(we.v*qs[Ua.id].k*3.6)} กม./ชม.`}var id=()=>{let V=Ua.id;Ua.x=Qa.X[V],Ua.z=Qa.Z[V],Ua.ang=Math.atan2(Qa.HX[V],Qa.HZ[V]),Ua.on=Qa.ON[V]===1},zo=()=>Math.max(1,1.3/Ga.aspect),Jl={city:()=>({pos:new e(Fl+420*zo()*_o,1450*zo()*_o,Bl+1550*zo()*_o),target:new e(Fl,0,Bl+40*_o)}),old:()=>({pos:new e(620*zo(),1350*zo(),2050*zo()),target:new e(0,0,60)})};Jl.sky=()=>({pos:new e(0,370000*zo(),300000*zo()),target:new e(0,0,15000)});var go=!1,jo=null,Il=null;function Ii(V){if(V===go)return;if(go=V,ja.enabled=!V,V)Il||=Wu(Oa("#hud-glass"),Qa),jo||=zu({engine:Qa,hud:Il}),jo.ahead();else if(Ia.view==="plane")co.again();if(Oa("#app").classList.toggle("aboard-plane",V),V)setTimeout(()=>{if(go)Oa("#hint").hidden=!0},6000);if(co.hurry(V),!V)Il?.clear();Ga.fov=V?62:40,Ga.updateProjectionMatrix(),ld(0)}var Ks=()=>Ia.view==="sky"||Ia.view==="plane",sd=!1,qu="falsefalse";function ld(V){let we=Ks()||V>4100*_o,ne=we+""+go;if(ne===qu)return;qu=ne,sd=we,Ga.far=we?3000000:14000*_o,Ga.updateProjectionMatrix(),po.fog.near=go?12000:we?2900000:3200*_o,po.fog.far=go?160000:we?3000000:9000*_o,ja.maxDistance=we?1200000:4000*_o}var io={lead:null,view:"",settle:0,off:new e,yaw:0},Ms={back:85,up:22,aim:12},si=1,li=null,Ps=null,Ni=!1;function Zs(V){co.stop(),Ia.view=V,Ii(!1),Ia.fly=Jl[V](),Ua=null,Ys(),Bo()}function $s(V){if(co.stop(),Ii(!1),Ua={id:V,x:0,z:0,ang:0,on:!1},id(),Ia.view!=="drone")Ia.view="car";Ia.fly=null,bs=-1e9,vg.textContent=`${Hs[V].n} คันที่ ${Wo(V+1)}`,Ys(),Bo()}function fd(){let V=Lo.getBoundingClientRect(),we=js(V.left+V.width/2,V.top+V.height/2,Math.min(V.width,V.height)/3);if(we>=0&&!Ua)return we;for(let ne=0;ne<200;ne++){let Ge=Math.floor(Math.random()*xo);if(Qa.ON[Ge]&&Ge!==Ua?.id)return Ge}return 0}function js(V,we,ne=No(0.3*Math.sqrt(pi.clientWidth*pi.clientHeight/xo),$l?18:10,26)){let Ge=Lo.getBoundingClientRect(),Ye=kl.elements,{X:Xe,Z:It,ON:er}=Qa,pr=1.6*si,dr=(V-Ge.left)/Ge.width*2-1,ar=1-(we-Ge.top)/Ge.height*2,nr=-1,rr=ne*ne;for(let sr=0;sr<xo;sr++){if(!er[sr])continue;let ir=Xe[sr],gr=It[sr],Hn=Ye[3]*ir+Ye[7]*pr+Ye[11]*gr+Ye[15];if(Hn<1)continue;let Xn=((Ye[0]*ir+Ye[4]*pr+Ye[8]*gr+Ye[12])/Hn-dr)*Ge.width*0.5,fr=((Ye[1]*ir+Ye[5]*pr+Ye[9]*gr+Ye[13])/Hn-ar)*Ge.height*0.5,mr=Xn*Xn+fr*fr;if(mr<rr)rr=mr,nr=sr}return nr}for(let V of document.querySelectorAll("#views button"))V.onclick=()=>{let we=V.dataset.view;if(we!=="car"&&we!=="drone")return Zs(we);if(co.stop(),Ia.view=we,Ii(!1),Ua)Ia.fly=null,Bo();else $s(fd())};Oa("#other").onclick=()=>$s(fd());var co=ku({scene:po,camera:Ga,engine:Qa,label:Zl,painted:Yo,ground:mg,$:Oa,onReady(V){for(let we of document.querySelectorAll("[data-sky]"))we.hidden=!1;if(Oa("#app").classList.add("with-sky"),V==="own")Oa("#sky-from").textContent="เสารับสัญญาณของเราเอง"},onPick(V){if(V)Ua=null,Ys(),Ia.view="plane",Ia.fly=null,Bo();else if(Ia.view==="plane")Zs("sky")}});for(let V of document.querySelectorAll("#seat button"))V.onclick=()=>{Ii(V.dataset.seat==="in"),Bo()};var Ts=null,zl=(V)=>{if(V.pointerType==="touch")return;if(!Ts)requestAnimationFrame(()=>{let[we,ne]=Ts;if(Ts=null,!Ni)Lo.style.cursor=ud(we,ne)||js(we,ne)>=0?"pointer":"grab"});Ts=[V.clientX,V.clientY]},ud=(V,we)=>co.live?co.pick(V,we,Lo.getBoundingClientRect(),Ks()?26:14):null;Lo.addEventListener("pointerdown",(V)=>{Ia.fly=null,co.stay(),io.settle=0,li=Ps=[V.clientX,V.clientY],Ni=!0});Lo.addEventListener("pointerup",(V)=>{if(Ni=!1,!li)return;let we=Math.hypot(V.clientX-li[0],V.clientY-li[1])<7;li=null;let ne=we?ud(V.clientX,V.clientY):null;if(ne)return co.ride(ne),zl(V);let Ge=we&&!Ks()?js(V.clientX,V.clientY):-1;if(Ge>=0)$s(Ge);zl(V)});Lo.addEventListener("pointercancel",()=>{Ni=!1,li=null});Lo.addEventListener("pointermove",(V)=>{if(Ni){if(Lo.style.cursor="grabbing",go)jo.look((V.clientX-Ps[0])*0.003,(V.clientY-Ps[1])*0.003),Ps=[V.clientX,V.clientY]}else zl(V)});Lo.addEventListener("wheel",()=>{Ia.fly=null,co.stay(),io.settle=0},{passive:!0});var ef=(V,we)=>{let ne=new URLSearchParams(location.search);if(we!=="")ne.set(V,we);else ne.delete(V);let Ge=ne.toString();history.replaceState(null,"",location.pathname+(Ge?"?"+Ge:"")+location.hash)},dd=(V,we)=>{let ne=new URLSearchParams(location.search);if(we)ne.set(V,we);else ne.delete(V);location.search=ne.toString()},Vs=-1,cd=()=>{Vs=Ro,Oa("#fleet-note").textContent=Ro<xo?`กำลังปล่อยรถ ${Wo(Ro)} จาก ${Wo(xo)} คัน`:`อยู่บนถนน ${Wo(xo)} คัน`};function pd(V){if(xo=No(Math.round(V),1,Qo),Ua&&Ua.id>=xo)Zs("city");Vs=-1,ef("cars",xo),Bo()}function Bo(){for(let V of document.querySelectorAll("#speed button"))Fo(V,+V.dataset.speed===Ia.speed);for(let V of document.querySelectorAll("#fleet button"))Fo(V,Pi[+V.dataset.level]===xo);for(let V of document.querySelectorAll("#views button"))Fo(V,V.dataset.view===(Ia.view==="plane"?"sky":Ia.view));for(let V of document.querySelectorAll("#eyes [data-eye]"))Fo(V,V.dataset.eye===Ia.eye);if(Oa("#eyes").hidden=!Ua,Oa("#seat").hidden=Ia.view!=="plane",co.lead){let V=co.lead.call;Oa("#fr24").href=V?"https://www.flightradar24.com/"+encodeURIComponent(V):"https://adsb.lol/?icao="+encodeURIComponent(co.lead.id),Oa("#fr24").firstChild.textContent=V?"Flightradar24":"adsb.lol",Oa("#fr24").title=`เปิดเที่ยวบินนี้ใน ${V?"Flightradar24":"adsb.lol"}`}for(let V of document.querySelectorAll("#seat button"))Fo(V,V.dataset.seat==="in"===go);Oa("#eyes").classList.toggle("aboard",Ia.view==="drone"),Oa("#hint").hidden=Boolean(Ua)||Ia.view==="plane"&&!go,Oa("#hint").textContent=go?"ลากเพื่อหันมองรอบห้องนักบิน":Ia.view==="sky"?"แตะเครื่องบินลำไหนก็ได้เพื่อบินไปด้วย":"แตะรถคันไหนก็ได้เพื่อตาม",cd()}for(let V of document.querySelectorAll("#speed button"))V.onclick=()=>{Ia.speed=+V.dataset.speed,Bo()};for(let V of document.querySelectorAll("#fleet button"))V.querySelector("b").textContent=Wo(Pi[+V.dataset.level]),V.onclick=()=>pd(Pi[+V.dataset.level]);for(let V of document.querySelectorAll("#eyes [data-eye]"))V.onclick=()=>{Ia.eye=V.dataset.eye,ef("eye",Ia.eye),Bo()};var Yu=Oa("#fps"),Ds=Oa("#perf"),Ai=0,Nl=0,zs=0,Ku=performance.now(),Ws=0,ui=0,Ri=16,Ol=0,Us=-1e9,Li=16.666666666666668,di=No(Math.round(+qo.get("fps"))||60,10,240),ci=qo.has("fps"),md=()=>{let V=1000/Li;return[30,48,50,60,72,75,90,100,120,144,165,240].find((ne)=>Math.abs(V/ne-1)<0.04)||Math.round(V)},fi=[...document.querySelectorAll("#p-cap button")],hd=()=>{let V=md();Oa("#p-cap-row").hidden=!(ci||V>di*1.1),fi[0].textContent=di,fi[1].textContent=V>di*1.1?V:"ตามจอ",Fo(fi[0],ci),Fo(fi[1],!ci)},tf=(V)=>{ci=V,Us=-1e9,ef("fps",V?di:""),hd()};fi[0].onclick=()=>tf(!0);fi[1].onclick=()=>tf(!1);var xd=()=>{Oa("#p-fps").textContent=Math.round(zs),Oa("#p-ms").textContent=Ws.toFixed(1),Oa("#p-eng").textContent=ui<0.005?"< 0.01":ui.toFixed(2),Oa("#p-cars").textContent=Wo(Ro),Oa("#p-tri").textContent=Wo(Ui.info.render.triangles),hd()};Yu.onclick=()=>{Ds.hidden=!Ds.hidden,Yu.setAttribute("aria-expanded",String(!Ds.hidden)),xd()};for(let V of document.querySelectorAll("#p-engine button")){if(Fo(V,V.dataset.v===Qa.kind),V.disabled=V.dataset.v==="wasm"&&Wl&&Qa.kind!=="wasm",V.disabled)V.title=Ql;V.onclick=()=>dd("engine",V.dataset.v==="js"?"js":"")}var nf=qo.get("gpu")==="webgpu";Oa("#p-gpu-row").hidden=!(navigator.gpu||nf);for(let V of document.querySelectorAll("#p-gpu button")){if(Fo(V,V.dataset.v===bi),V.disabled=V.dataset.v==="webgpu"&&nf&&bi!=="webgpu",V.disabled)V.title=Ju;V.onclick=()=>dd("gpu",V.dataset.v==="webgpu"?"webgpu":"")}Oa("#p-note").textContent=(Wl&&Qa.kind!=="wasm"?"เบราว์เซอร์นี้โหลด engine.wasm ไม่ได้ จึงใช้ JS · ":"")+(nf&&bi!=="webgpu"?"WebGPU เปิดไม่ได้ในเบราว์เซอร์นี้ จึงวาดด้วย WebGL · ":"")+"WASM กับ JS ให้รถวิ่งเหมือนกันทุกบิต ต่างกันแค่เวลา · ตัวเลข ms คือเวลาของสคริปต์ในหนึ่งเฟรม ไม่รวมการ์ดจอ";function gd(){let{clientWidth:V,clientHeight:we}=pi;if(!V||!we)return;Ui.setSize(V,we,!1),Xo.setSize(V,we),Ga.aspect=V/we,Ga.updateProjectionMatrix()}new ResizeObserver(gd).observe(pi);gd();{let V=Jl.city();Ga.position.copy(V.pos),ja.target.copy(V.target)}var Zu=new e;function Xs(V){let we=performance.now(),ne=Math.min((V-Ku)/1000,0.05),Ge=V/1000;Ku=V;let Ye=Ga.position.distanceTo(ja.target),Xe=No(Math.sqrt(xo/2000),1,2.4);si=No(Ye/(650*Xe),1,9/Xe);let It=performance.now();Ro=Qa.step(xo,ne*Ia.speed,ne,si,Ri);let er=performance.now()-It;ui+=(er-ui)*0.05,Qa.sync();let pr=No((ci?Math.max(Li,1000/di):Li)/2,3,8);if(Ri=Ro<xo?No(Math.round(No(Ri*pr/Math.max(er,0.25),Ri/2,Ri*2)),8,4096):16,Ro!==Vs&&(Ro===xo||Vs<0||Math.floor(V/100)!==Math.floor((V-ne*1000)/100)))cd();if(Ua){if(id(),Qa.TRIP[Ua.id]!==Vl||!Ua.on)Ys()}let dr=Boolean(Ua&&Ua.on);if((Ia.view==="car"||Ia.view==="drone")&&dr){let ar=Ia.view==="drone",nr=ar?Ms.aim:4;if(io.lead!==Ua||io.view!==Ia.view){io.lead=Ua,io.view=Ia.view,io.settle=2.2,io.yaw=Ua.ang;let gr=Ga.position.x-ja.target.x,Hn=Ga.position.z-ja.target.z,Xn=Math.hypot(gr,Hn)||1;io.off.set(gr/Xn*190,150,Hn/Xn*190)}let rr=1-Math.exp(-ne/0.4),sr=(Ua.x-ja.target.x)*rr,ir=(Ua.z-ja.target.z)*rr;if(ja.target.x+=sr,ja.target.z+=ir,Ga.position.x+=sr,Ga.position.z+=ir,ar){let gr=Math.atan2(Math.sin(Ua.ang-io.yaw),Math.cos(Ua.ang-io.yaw))*(1-Math.exp(-ne/0.9)),Hn=Math.sin(gr),Xn=Math.cos(gr);if(io.yaw+=gr,io.off.set(-Math.sin(io.yaw)*Ms.back,Ms.up,-Math.cos(io.yaw)*Ms.back),io.settle>0)io.settle=Zu.copy(ja.target).add(io.off).distanceTo(Ga.position)<4?0:2.2;else{let fr=Ga.position.x-ja.target.x,mr=Ga.position.z-ja.target.z;Ga.position.x=ja.target.x+fr*Xn+mr*Hn,Ga.position.z=ja.target.z+mr*Xn-fr*Hn}}if(io.settle>0)io.settle-=ne,ja.target.y+=(nr-ja.target.y)*(1-Math.exp(-ne/0.16)),Ga.position.lerp(Zu.copy(ja.target).add(io.off),1-Math.exp(-ne/0.5))}else if(Ia.view==="plane"&&co.lead)go||co.follow(ja,ne);else if(Ia.fly){let ar=1-Math.exp(-ne/0.23);if(Ga.position.lerp(Ia.fly.pos,ar),ja.target.lerp(Ia.fly.target,ar),Ga.position.distanceTo(Ia.fly.pos)<2)Ia.fly=null}if(ld(Ga.position.distanceTo(ja.target)),ja.dampingFactor=1-Math.pow(0.95,ne*60),!go)ja.update();Ye=go?300:Ga.position.distanceTo(ja.target);{let ar=No(Ye/60,5,sd?4000:150);if(Math.abs(ar/Ga.near-1)>0.1)Ga.near=ar,Ga.updateProjectionMatrix()}if(ii.visible=Po.visible=dr,Vo)Vo.visible=dr;if(dr)ii.position.set(Ua.x,1.3,Ua.z),ii.scale.setScalar(si*(1+0.12*Math.sin(Ge*4))),ii.material.opacity=0.75+0.2*Math.sin(Ge*4),Po.position.set(Ua.x,0,Ua.z),Mg(V);if(od.update(dr&&Ia.view!=="drone"?Ia.eye:null,Ua,ne,Ge,si,Ga,Ye),co.update(Ye,Ia.view==="sky",Xo.domElement.clientWidth,Xo.domElement.clientHeight,go),go&&co.lead)jo.update(Ga,{...co.flight(),engineMs:ui,onRoad:Ro},V);if(Sg(),Rs){if(Rs.more(5)===0&&!Xs.done)Xs.done=V}else if(Ci)Rs=Du(Ci,po,{split:bi==="webgpu"}),Oa("#n-houses").textContent=Wo(Ci.n),Oa("#houses-load").remove();if(ug(po,Ga),go)dg(jo.scene,jo.eye);if(Xo.render(po,Ga),gg(V,Ks()?Ga.position.length():Ye),Ws+=(performance.now()-we-Ws)*0.05,!Ai)Ai=V;else if(++Nl&&V-Ai>=500){if(zs=Nl*1000/(V-Ai),Nl=0,Ai=V,Oa("#fps-n").textContent=Math.round(zs),!Ds.hidden)xd()}}function _d(V){if(Ol)Li=Math.min(Li*1.002,Math.max(V-Ol,4));if(Ol=V,!ci||V-Us>=750/di||V<Us)Us=V,Xs(V);requestAnimationFrame(_d)}Bo();Oa("#loading").remove();requestAnimationFrame(_d);window.demo={W:Di,engine:Qa,engineWhy:Ql,gpu:bi,gpuWhy:Ju,renderer:Ui,scene:po,camera:Ga,controls:ja,state:Ia,eyes:od,errors:yi,lists:Gl,K:_o,LEVELS:Pi,rideWith:$s,look:Zs,setCars:pd,pickAt:js,setCap:tf,frame:Xs,get houses(){return Ci},sky:co,sit:Ii,get pilot(){return go},get cockpit(){return jo},get town(){return Rs},get lead(){return Ua},get count(){return xo},get onRoad(){return Ro},get fps(){return zs},get cost(){return Ws},get engineMs(){return ui},get hz(){return md()},get carScale(){return si}};
