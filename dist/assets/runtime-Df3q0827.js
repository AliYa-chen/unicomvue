import{D as e,o as t,s as n,w as r}from"./engine-CKztJnuT.js";var i={light:{surface:`#dedfe2`,track:`#c6c5c9`,accent:`#3291FF`,accentDeep:`#02458f`,frostCenter:`#f9fafc`,frostEdge:`#e2e4e9`,text:`#1d1d1f`,textMuted:`#6e6e75`,well:`rgba(0, 0, 0, 0.055)`},dark:{surface:`#17181c`,track:`#34353b`,accent:`#3291FF`,accentDeep:`#02458f`,frostCenter:`#2a2c31`,frostEdge:`#1c1d21`,text:`#f5f5f7`,textMuted:`#8d8d95`,well:`rgba(255, 255, 255, 0.06)`}};function a(e){let t=e.replace(`#`,``),n=parseInt(t.length===3?t.replace(/./g,`$&$&`):t.slice(0,6),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}var o=2.27;function s(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var c=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),l=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,u=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;

layout( std140 ) uniform Lens {
  vec2 uSize;
  float uUnit;
  vec2 uCenter;
  vec2 uStretch;
  vec2 uHalf;
  float uRadius;
  float uBevel;
  float uRefract;
  vec2 uShift;
  float uMag;
  float uDisp;
  float uBlurC;
  float uBlurE;
  float uBlurShift;
  vec3 uSurface;
  float uTopRefl;
  vec3 uFrostCenter;
  vec3 uFrostEdge;
  float uFrost;
  float uInner;
  vec2 uLightDir;
  float uLightMix;
  float uDevicePx;
  float uRim;
  float uCaustic;
  vec4 uLight;
  float uLensOn;
  float uFgHide;
  float uShSoft;
  float uShOff;
  float uShOp;
};
uniform sampler2D uBack;
uniform sampler2D uFront;

in vec2 vUv;
out vec4 outColor;

vec2 px;
vec2 p;
vec2 st;
vec2 stBack;
vec4 baseTexel;
vec4 base;
vec2 local;
vec2 q;
float dist;
vec2 qH;
float h;
vec2 qHx;
vec2 qHy;
vec3 normal;
float depth;
float edge;
vec2 qDx;
vec2 qDy;
vec2 sdfSlope;
vec2 sdfDir;
vec2 refr;
vec2 origin;
vec2 magnified;
vec2 atG;
vec2 uvG;
float disp;
vec2 atR;
vec2 uvR;
vec2 stR;
float lod;
vec4 texelR;
vec2 uvGreen;
vec2 stG;
vec4 texelG;
vec2 atB;
vec2 uvB;
vec2 stB;
vec4 texelB;
vec3 glass;
float nx;
float up;
float left;
float right;
float down;
float lightCos;
float facing;
vec3 rimCol;
float away;
float lean;
float rimW;
float aa;
float mask;
vec2 stFg;
vec2 stFront;
vec4 fgTexel;
vec4 fg;
vec2 qNear;
vec2 qFar;
float keep;
vec4 col;

void main() {
  px = ( vec2( vUv.x, ( 1.0 - vUv.y ) ) * uSize );
  p = ( px / vec2( uUnit ) );
  st = vec2( vUv.x, vUv.y );
  stBack = st;
  baseTexel = texture( uBack, stBack );
  base = baseTexel;

  // The lens: this pixel from its centre, and how far outside its edge (negative inside)
  local = ( ( p - uCenter ) / uStretch );
  q = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  dist = ( ( length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) ) - uRadius );

  // Surface normal from the bevel height field (0 at the rim, 1 across the flat middle)
  qH = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  h = sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qH, 0.0 ) ) + min( max( qH.x, qH.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) );
  qHx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qHy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  normal = normalize( vec3( ( - ( ( vec2( ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHx, 0.0 ) ) + min( max( qHx.x, qHx.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ), ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHy, 0.0 ) ) + min( max( qHy.x, qHy.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ) ) / vec2( 1.25 ) ) * vec2( 42.0 ) ) ), 1.0 ) );
  depth = clamp( ( 1.0 - h ), 0.0, 1.0 );
  edge = smoothstep( ( uBevel * 0.35 ), 0.0, ( - dist ) );
  qDx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qDy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  // On the diagonal of a box's flat middle a step to either side leaves the distance as it was:
  // the slope is ( 0, 0 ), and normalize() of that is not a number, which some GPUs draw as a
  // stray pixel. There the glass is flat, so it faces nowhere. Every other pixel is as it was.
  sdfSlope = vec2( ( ( ( length( max( qDx, 0.0 ) ) + min( max( qDx.x, qDx.y ), 0.0 ) ) - uRadius ) - dist ), ( ( ( length( max( qDy, 0.0 ) ) + min( max( qDy.x, qDy.y ), 0.0 ) ) - uRadius ) - dist ) );
  sdfDir = ( dot( sdfSlope, sdfSlope ) > 0.0 ) ? normalize( sdfSlope ) : vec2( 0.0 );

  // Refraction with chromatic dispersion; the layers are read where nothing was drawn as the
  // surface the control sits on
  refr = ( - ( ( sdfDir * vec2( uRefract ) ) * vec2( pow( edge, 1.6 ) ) ) );
  origin = ( uCenter + uShift );
  magnified = ( local * vec2( ( 1.0 / ( ( uMag * h ) + 1.0 ) ) ) );
  atG = ( ( ( origin + magnified ) + refr ) * vec2( uUnit ) );
  uvG = clamp( vec2( ( atG.x / uSize.x ), ( 1.0 - ( atG.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  disp = ( uDisp * 0.35 );
  atR = ( ( ( origin + magnified ) + ( refr * vec2( ( disp + 1.0 ) ) ) ) * vec2( uUnit ) );
  uvR = clamp( vec2( ( atR.x / uSize.x ), ( 1.0 - ( atR.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stR = uvR;
  lod = max( ( mix( uBlurC, uBlurE, pow( edge, 1.3 ) ) + uBlurShift ), 0.0 );
  texelR = textureLod( uBack, stR, lod );
  uvGreen = uvG;
  stG = uvGreen;
  texelG = textureLod( uBack, stG, lod );
  atB = ( ( ( origin + magnified ) + ( refr * vec2( ( 1.0 - disp ) ) ) ) * vec2( uUnit ) );
  uvB = clamp( vec2( ( atB.x / uSize.x ), ( 1.0 - ( atB.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stB = uvB;
  texelB = textureLod( uBack, stB, lod );
  glass = vec3( ( texelR.xyz + ( vec3( ( 1.0 - texelR.w ) ) * uSurface ) ).x, ( texelG.xyz + ( vec3( ( 1.0 - texelG.w ) ) * uSurface ) ).y, ( texelB.xyz + ( vec3( ( 1.0 - texelB.w ) ) * uSurface ) ).z );

  // Top reflection
  nx = ( local.x / uHalf.x );
  glass = ( glass * pow( clamp( ( vec3( 1.0 ) - ( vec3( 1.0, 1.0, 0.72 ) * vec3( ( ( ( ( smoothstep( 0.75, -0.05, ( local.y / uHalf.y ) ) * ( ( nx * -0.12 ) + 1.0 ) ) * uTopRefl ) * 0.6 ) + 0.02 ) ) ) ), vec3( 0.0 ), vec3( 1.0 ) ), vec3( 0.45454545454545453 ) ) );

  // Frosted resting state
  glass = mix( glass, mix( uFrostCenter, uFrostEdge, pow( depth, 1.6 ) ), uFrost );

  // Inner shading
  up = clamp( ( - sdfDir.y ), 0.0, 1.0 );
  left = clamp( ( - sdfDir.x ), 0.0, 1.0 );
  right = clamp( sdfDir.x, 0.0, 1.0 );
  down = clamp( sdfDir.y, 0.0, 1.0 );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.19 ), ( uBevel * -0.024 ), dist ) * ( ( ( up + ( left * 0.6 ) ) + ( right * 0.3 ) ) + ( down * 0.15 ) ) ) * uInner ) * 2.2 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.73 ), ( uBevel * -0.13 ), dist ) * left ) * uInner ) * 2.0 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( exp( ( - pow( abs( ( ( dist + ( uBevel * 0.45 ) ) / ( uBevel * 0.26 ) ) ), 2.0 ) ) ) * ( ( ( ( right * 0.9 ) + ( up * 0.5 ) ) + ( left * 0.4 ) ) + ( down * 0.3 ) ) ) * uInner ) * 1.5 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );

  // Rim light + fresnel. With a pointer on the page the rim faces the cursor instead: a bright
  // lit side and a faint cool bounce on the far side, so the highlight drifts a little as the
  // cursor moves. Only lean the fixed studio lighting toward the cursor (0.4): a full swing
  // reads as fake.
  lightCos = dot( sdfDir, uLightDir );
  facing = clamp( lightCos, 0.0, 1.0 );
  rimCol = mix( vec3( 1.0, 1.0, 1.0 ), mix( vec3( 0.82, 0.9, 1.08 ), vec3( 1.2, 0.95, 0.78 ), smoothstep( 0.1, -0.5, nx ) ), ( down * 0.6 ) );
  away = clamp( ( - lightCos ), 0.0, 1.0 );
  lean = ( uLightMix * 0.4 );
  rimCol = mix( rimCol, vec3( 0.12, 0.6, 1.2 ), ( mix( left, away, lean ) * 0.85 ) );
  rimW = max( ( uDevicePx * 1.1 ), 1.0 );
  glass = ( glass + ( rimCol * vec3( ( ( ( smoothstep( ( rimW * 1.6 ), 0.0, abs( ( dist + ( rimW * 1.8 ) ) ) ) * mix( ( ( ( ( pow( right, 2.0 ) * exp( ( - pow( abs( ( local.y / 30.0 ) ), 2.0 ) ) ) ) * 0.9 ) + ( pow( down, 2.0 ) * 0.2 ) ) + ( pow( left, 2.0 ) * 0.55 ) ), ( ( pow( facing, 2.0 ) * 0.9 ) + ( pow( away, 2.0 ) * 0.55 ) ), lean ) ) * uRim ) + ( ( pow( clamp( ( 1.0 - normal.z ), 0.0, 1.0 ), 6.0 ) * mix( right, facing, lean ) ) * 0.02 ) ) ) ) );

  // Caustic
  glass = ( glass + ( vec3( 1.0, 0.92, 0.86 ) * vec3( ( ( smoothstep( 0.72, 0.98, depth ) * down ) * uCaustic ) ) ) );

  // Pointer light (LIGHT in engine.ts): white laid over the glass, strongest under the
  // pointer and falling off evenly to nothing at its radius.
  glass = mix( glass, vec3( 1.0, 1.0, 1.0 ), ( uLight.w * max( ( 1.0 - ( length( ( ( p - uCenter ) - uLight.xy ) ) / max( uLight.z, 0.001 ) ) ), 0.0 ) ) );

  // The edge of the lens, one pixel soft
  aa = max( fwidth( dist ), 0.0001 );
  mask = ( smoothstep( aa, ( - aa ), dist ) * uLensOn );

  // Foreground layer on top (optionally hidden inside the clear lens)
  stFg = vec2( vUv.x, vUv.y );
  stFront = stFg;
  fgTexel = texture( uFront, stFront );
  fg = ( fgTexel * vec4( ( 1.0 - ( ( mask * ( 1.0 - uFrost ) ) * uFgHide ) ) ) );

  // Glass drop shadow (tight + ambient), kept close to the glass and faded at the canvas border
  qNear = ( ( abs( ( local - vec2( 0.0, uShOff ) ) ) - uHalf ) + vec2( uRadius ) );
  qFar = ( ( abs( ( local - vec2( 0.0, ( uShOff * 1.6 ) ) ) ) - uHalf ) + vec2( uRadius ) );
  keep = pow( clamp( ( 1.0 - ( ( clamp( ( ( ( ( ( 1.0 - smoothstep( -6.0, uShSoft, ( ( length( max( qNear, 0.0 ) ) + min( max( qNear.x, qNear.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) + ( ( 1.0 - smoothstep( -10.0, ( uShSoft * 1.5 ), ( ( length( max( qFar, 0.0 ) ) + min( max( qFar.x, qFar.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) ) * ( ( smoothstep( -0.1, 0.9, ( local.y / uHalf.y ) ) * 0.92 ) + 0.08 ) ) * smoothstep( -4.0, 14.0, dist ) ), 0.0, 0.85 ) * smoothstep( 0.0, 14.0, min( min( px.x, px.y ), min( ( uSize.x - px.x ), ( uSize.y - px.y ) ) ) ) ) * uLensOn ) ), 0.0, 1.0 ), 0.45454545454545453 );

  // Outside the lens the backdrop under its shadow, inside it the glass, and the foreground over both
  col = ( fg + ( mix( vec4( ( base.xyz * vec3( keep ) ), ( base.w + ( ( 1.0 - base.w ) * ( 1.0 - keep ) ) ) ), vec4( clamp( glass, vec3( 0.0 ), vec3( 1.0 ) ), 1.0 ), mask ) * vec4( ( 1.0 - fg.w ) ) ) );
  outColor = max( vec4( col.xyz, col.w ), 0.0 );
}
`,d=`uSize.uUnit.uCenter.uStretch.uHalf.uRadius.uBevel.uRefract.uShift.uMag.uDisp.uBlurC.uBlurE.uBlurShift.uSurface.uTopRefl.uFrostCenter.uFrostEdge.uFrost.uInner.uLightDir.uLightMix.uDevicePx.uRim.uCaustic.uLight.uLensOn.uFgHide.uShSoft.uShOff.uShOp`.split(`.`);function f(){let e=document.createElement(`canvas`);return e.width=2,e.height=2,e}function p(e){let t=e.closest(`[data-theme]`)?.getAttribute(`data-theme`);return t?t===`dark`?`dark`:`light`:document.documentElement.classList.contains(`dark`)?`dark`:`light`}function m(e,t){let[n,r,i]=a(t);e[0]=n,e[1]=r,e[2]=i}async function h(){let a=document.createElement(`canvas`),h=a.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!h)throw Error(`WebGL2 is not available`);let g=h,_=0,v=0,y,b=new Float32Array,x=!1;function S(){let e=(e,t)=>{let n=g.createShader(e);return g.shaderSource(n,t),g.compileShader(n),n},t=e(g.VERTEX_SHADER,l),n=e(g.FRAGMENT_SHADER,u),r=g.createProgram();if(g.attachShader(r,t),g.attachShader(r,n),g.bindAttribLocation(r,0,`aPos`),g.bindAttribLocation(r,1,`aUv`),g.linkProgram(r),!g.getProgramParameter(r,g.LINK_STATUS)){if(g.isContextLost())return!1;for(let e of[t,n])g.getShaderParameter(e,g.COMPILE_STATUS)||console.warn(`[liquid-glass] control shader failed to compile`,g.getShaderInfoLog(e));throw Error(`The glass shader did not link`)}g.useProgram(r),g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer()),g.bufferData(g.ARRAY_BUFFER,c,g.STATIC_DRAW),g.enableVertexAttribArray(0),g.vertexAttribPointer(0,2,g.FLOAT,!1,16,0),g.enableVertexAttribArray(1),g.vertexAttribPointer(1,2,g.FLOAT,!1,16,8);let i=g.getUniformBlockIndex(r,`Lens`);g.uniformBlockBinding(r,i,0);let a=g.getActiveUniforms(r,g.getUniformIndices(r,[...d]),g.UNIFORM_OFFSET);return y=Object.fromEntries(d.map((e,t)=>[e,a[t]/4])),b=new Float32Array(g.getActiveUniformBlockParameter(r,i,g.UNIFORM_BLOCK_DATA_SIZE)/4),g.bindBufferBase(g.UNIFORM_BUFFER,0,g.createBuffer()),g.bufferData(g.UNIFORM_BUFFER,b.byteLength,g.DYNAMIC_DRAW),g.uniform1i(g.getUniformLocation(r,`uBack`),0),g.uniform1i(g.getUniformLocation(r,`uFront`),1),g.disable(g.BLEND),g.disable(g.DEPTH_TEST),g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,!0),g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE),!0}x=S();function C(e,t,n,r){return g.activeTexture(g.TEXTURE0+t),e?g.bindTexture(g.TEXTURE_2D,e):(e=g.createTexture(),g.bindTexture(g.TEXTURE_2D,e),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,r?g.LINEAR_MIPMAP_LINEAR:g.LINEAR)),g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,n),r&&g.generateMipmap(g.TEXTURE_2D),e}let w=new Set,T=e,E=0,D=()=>{E||=requestAnimationFrame(B)};a.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),x=!1}),a.addEventListener(`webglcontextrestored`,()=>{for(let e of w)e.bgTex=e.fgTex=null,e.dirty=!0;_=a.width,v=a.height,x=S(),D()});let O=new IntersectionObserver(e=>{for(let t of e)for(let e of w)e.canvas===t.target&&(e.visible=t.isIntersecting,e.visible&&(e.dirty=!0));D()}),k=()=>{w.forEach(e=>e.dirty=!0),D()};new MutationObserver(k).observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`],subtree:!0}),new MutationObserver(k).observe(document.documentElement,{attributes:!0,attributeFilter:[`class`]});function A(e,t){let n=Math.min(window.devicePixelRatio||1,2),r=Math.max(2,Math.round(t.width*n)),i=Math.max(2,Math.round(t.height*n));if(r!==e.devW||i!==e.devH||n!==e.dpr){e.devW=r,e.devH=i,e.dpr=n,e.canvas.width=r,e.canvas.height=i;for(let t of[e.bgCanvas,e.fgCanvas])t.width=r,t.height=i}}let j={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener(`pointermove`,e=>{j.x=e.clientX,j.y=e.clientY,j.active=!0,j.moved=!0,D()},{passive:!0}),window.addEventListener(`scroll`,()=>{j.moved=!0,D()},{passive:!0,capture:!0}),document.documentElement.addEventListener(`pointerleave`,()=>{j.active=!1,j.moved=!0,D()});for(let e of[`pointerdown`,`pointerup`,`pointercancel`,`pointerout`])window.addEventListener(e,D,{passive:!0,capture:!0});let M={x:0,y:0,over:null,id:-1};window.addEventListener(`pointermove`,e=>{n.on&&e.pointerId===M.id&&(M.x=e.clientX,M.y=e.clientY,M.over=e.target)},{passive:!0,capture:!0}),window.addEventListener(`pointerdown`,e=>{n.on&&e.button===0&&!t.has(e)&&(M.x=e.clientX,M.y=e.clientY,M.over=e.target,M.id=e.pointerId)},{passive:!0,capture:!0});let N=e=>{if(e.pointerId===M.id){M.id=-1;for(let e of w)e.light.press=!1}};window.addEventListener(`pointerup`,N,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,N,{passive:!0,capture:!0});let P=e=>{if(e.key!==` `&&e.key!==`Enter`)return;let t=e.type===`keydown`;if(t&&(!n.on||e.repeat))return;let r=document.activeElement;for(let e of w){let n=e.canvas.parentElement,i=t&&!!r&&!!n&&(n.contains(r)||r.contains(n));i&&!e.light.key&&!e.light.press&&(e.light.x=e.light.y=0),e.light.key=i}D()};window.addEventListener(`keydown`,P,!0),window.addEventListener(`keyup`,P,!0),window.addEventListener(`focusout`,()=>{for(let e of w)e.light.key=!1;D()},!0);function F(e,t,i,a){let o=e.light,s=e.u.light;if(!n.on&&o.glow.x===0&&s[3]===0)return{changed:!1,moving:!1};if(n.on&&e.lensHx>0&&M.id!==-1&&!o.press){let n=e.canvas.getBoundingClientRect(),r=n.left+e.lensX*t.unit,i=n.top+e.lensY*t.unit,a=e.canvas.parentElement;Math.abs(M.x-r)<=e.lensHx*t.unit&&Math.abs(M.y-i)<=e.lensHy*t.unit&&a&&M.over instanceof Node&&a.contains(M.over)&&!a.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)&&(o.press=!0,o.x=M.x-r,o.y=M.y-i)}let c=o.press||o.key,l=n.on&&c?n.press:0,u=!1;a?(o.glow.x=l,o.glow.v=0):u=r(o.glow,l,c?{omega:2*Math.PI/Math.max(n.rise,.01),zeta:Math.min(1,Math.max(.05,1-n.riseBounce))}:{omega:2*Math.PI/Math.max(n.fade,.01),zeta:1},i);let d=Math.min(1,Math.max(0,o.glow.x)),f=p(e.canvas)===`dark`?n.strengthDark:n.strength,m=Math.min(Math.max(n.sizeMin,n.sizeMax),Math.max(n.sizeMin,n.size*2*Math.max(e.lensHx,e.lensHy)*t.unit)),h=d>0?[o.x/t.unit,o.y/t.unit,m/t.unit,d*Math.min(1,Math.max(0,f))]:[0,0,1,0],g=h[0]!==s[0]||h[1]!==s[1]||h[2]!==s[2]||h[3]!==s[3];if(g)for(let e=0;e<4;e++)s[e]=h[e];return{changed:g,moving:u}}function I(e,t){let n=e.canvas.getBoundingClientRect(),r=j.x-(n.left+e.lensX*t.unit),i=j.y-(n.top+e.lensY*t.unit),a=Math.hypot(r,i)>.5?Math.round(360/Math.PI*Math.atan2(i,r)):e.aim,o=t.cursorLight?j.mix:0,s=o===e.u.lightMix&&(o===0||a===e.aim);return a!==e.aim&&(e.aim=a,e.u.lightDir[0]=Math.cos(a*Math.PI/360),e.u.lightDir[1]=Math.sin(a*Math.PI/360)),e.u.lightMix=o,!s}function L(e){if(!x||!e.bgTex||!e.fgTex)return;(_<e.devW||v<e.devH)&&(_=a.width=Math.max(_,e.devW),v=a.height=Math.max(v,e.devH)),g.viewport(0,v-e.devH,e.devW,e.devH),g.activeTexture(g.TEXTURE0),g.bindTexture(g.TEXTURE_2D,e.bgTex),g.activeTexture(g.TEXTURE1),g.bindTexture(g.TEXTURE_2D,e.fgTex);let t=e.u;b.set(t.size,y.uSize),b[y.uUnit]=t.unit,b[y.uDevicePx]=t.devicePx,b[y.uBlurShift]=t.blurShift,b.set(t.center,y.uCenter),b.set(t.half,y.uHalf),b[y.uRadius]=t.radius,b[y.uBevel]=t.bevel,b[y.uRefract]=t.refract,b[y.uMag]=t.mag,b[y.uDisp]=t.disp,b[y.uBlurC]=t.blurC,b[y.uBlurE]=t.blurE,b[y.uFrost]=t.frost,b[y.uRim]=t.rim,b[y.uCaustic]=t.caustic,b[y.uInner]=t.inner,b[y.uTopRefl]=t.topRefl,b[y.uShOp]=t.shOp,b[y.uShSoft]=t.shSoft,b[y.uShOff]=t.shOff,b.set(t.stretch,y.uStretch),b.set(t.shift,y.uShift),b.set(t.frostCenter,y.uFrostCenter),b.set(t.frostEdge,y.uFrostEdge),b.set(t.surface,y.uSurface),b[y.uLensOn]=t.lensOn,b.set(t.lightDir,y.uLightDir),b[y.uLightMix]=t.lightMix,b.set(t.light,y.uLight),b[y.uFgHide]=t.fgHide,g.bufferSubData(g.UNIFORM_BUFFER,0,b),g.drawArrays(g.TRIANGLES,0,6),e.ctx.clearRect(0,0,e.devW,e.devH),e.ctx.drawImage(a,0,0,e.devW,e.devH,0,0,e.devW,e.devH)}function R(e,t){let n=performance.now(),r=e.spec();A(e,r);let a=p(e.canvas),s=i[a],c=e.bgCanvas.getContext(`2d`),l=e.fgCanvas.getContext(`2d`);for(let t of[c,l])t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,e.devW,e.devH),t.setTransform(e.dpr,0,0,e.dpr,0,0);let u=r.draw(c,l,s,a);x&&(e.bgTex=C(e.bgTex,0,e.bgCanvas,!0),e.fgTex=C(e.fgTex,1,e.fgCanvas,!1));let d=e.u;d.size[0]=e.devW,d.size[1]=e.devH,d.unit=r.unit*e.dpr,d.devicePx=1/(r.unit*e.dpr),d.blurShift=Math.log2(Math.max(r.unit*e.dpr/o,.001)),d.center[0]=u.x,d.center[1]=u.y,d.half[0]=Math.max(u.hx,.5),d.half[1]=Math.max(u.hy,.5),d.radius=Math.max(0,Math.min(u.radius,Math.min(u.hx,u.hy)-.5)),d.bevel=Math.max(u.bevel,1),d.refract=u.refract,d.mag=u.mag,d.disp=u.disp,d.blurC=u.blurCenter,d.blurE=u.blurEdge,d.frost=u.frost,d.rim=u.rim,d.caustic=u.caustic,d.inner=u.inner,d.topRefl=u.topRefl,d.shOp=u.shadowOpacity,d.shSoft=u.shadowSoftness,d.shOff=u.shadowOffset,d.stretch[0]=u.stretchX,d.stretch[1]=u.stretchY,d.shift[0]=u.shiftX,d.shift[1]=0,m(d.frostCenter,u.frostCenter??s.frostCenter),m(d.frostEdge,u.frostEdge??s.frostEdge),(t||!e.surface)&&(e.surface=getComputedStyle(e.canvas).getPropertyValue(`--glass-surface`).trim()||s.surface),m(d.surface,e.surface.startsWith(`#`)?e.surface:s.surface),d.lensOn=u.visible===!1?0:1,d.fgHide=r.fgUnderLens??0,e.lensX=u.x,e.lensY=u.y,e.lensHx=u.visible===!1?0:u.hx*u.stretchX,e.lensHy=u.visible===!1?0:u.hy*u.stretchY,I(e,r),L(e),e.renders++,e.renderMs+=performance.now()-n}let z=0;function B(e){E=0;let t=z?Math.min((e-z)/1e3,1/30):1/60;z=e;let n=+!!j.active,r=j.mix;j.mix=T.matches?n:j.mix+(n-j.mix)*Math.min(1,t*6),Math.abs(j.mix-n)<.002&&(j.mix=n);let i=j.moved||j.mix!==r;j.moved=!1;let a=j.mix!==n;for(let e of w){let n=e.spec(),r=n.step?.(t,T.matches)??!1;if(r&&(a=!0),!e.visible)continue;let o=F(e,n,t,T.matches);if(o.moving&&(a=!0),r||e.dirty||n.alwaysRender){let t=e.dirty;e.dirty=!1,R(e,t),n.alwaysRender&&(a=!0)}else if(i&&e.devW>0){let t=e.spec();(t.cursorLight&&I(e,t)||o.changed)&&L(e)}else o.changed&&e.devW>0&&L(e)}a?E=requestAnimationFrame(B):z=0}return D(),{async createView(e,t){let n={canvas:e,ctx:e.getContext(`2d`,{willReadFrequently:!1}),spec:t,bgCanvas:f(),fgCanvas:f(),bgTex:null,fgTex:null,u:s(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:``,lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return w.add(n),O.observe(e),A(n,t()),D(),{invalidate:()=>{n.dirty=!0,D()},stats:()=>({renders:n.renders,ms:n.renderMs}),dispose:()=>{w.delete(n),O.unobserve(e),g.deleteTexture(n.bgTex),g.deleteTexture(n.fgTex)}}}}}var g=null;function _(){return g??=h(),g}export{_ as getGlassRuntime};