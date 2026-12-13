import{o as e,s as t,w as n}from"./engine-GezYXzwf.js";var r={light:{surface:`#dedfe2`,track:`#c6c5c9`,accent:`#3291FF`,accentDeep:`#02458f`,frostCenter:`#f9fafc`,frostEdge:`#e2e4e9`,text:`#1d1d1f`,textMuted:`#6e6e75`,well:`rgba(0, 0, 0, 0.055)`},dark:{surface:`#17181c`,track:`#34353b`,accent:`#3291FF`,accentDeep:`#02458f`,frostCenter:`#2a2c31`,frostEdge:`#1c1d21`,text:`#f5f5f7`,textMuted:`#8d8d95`,well:`rgba(255, 255, 255, 0.06)`}};function i(e){let t=e.replace(`#`,``),n=parseInt(t.length===3?t.replace(/./g,`$&$&`):t.slice(0,6),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}var a=2.27;function o(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var s=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),c=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,l=`#version 300 es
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
`,u=`uSize.uUnit.uCenter.uStretch.uHalf.uRadius.uBevel.uRefract.uShift.uMag.uDisp.uBlurC.uBlurE.uBlurShift.uSurface.uTopRefl.uFrostCenter.uFrostEdge.uFrost.uInner.uLightDir.uLightMix.uDevicePx.uRim.uCaustic.uLight.uLensOn.uFgHide.uShSoft.uShOff.uShOp`.split(`.`);function d(){let e=document.createElement(`canvas`);return e.width=2,e.height=2,e}function f(e){let t=e.closest(`[data-theme]`)?.getAttribute(`data-theme`);return t?t===`dark`?`dark`:`light`:document.documentElement.classList.contains(`dark`)?`dark`:`light`}function p(e,t){let[n,r,a]=i(t);e[0]=n,e[1]=r,e[2]=a}async function m(){let i=document.createElement(`canvas`),m=i.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!m)throw Error(`WebGL2 is not available`);let h=m,g=0,_=0,v,y=new Float32Array,b=!1;function x(){let e=(e,t)=>{let n=h.createShader(e);return h.shaderSource(n,t),h.compileShader(n),n},t=e(h.VERTEX_SHADER,c),n=e(h.FRAGMENT_SHADER,l),r=h.createProgram();if(h.attachShader(r,t),h.attachShader(r,n),h.bindAttribLocation(r,0,`aPos`),h.bindAttribLocation(r,1,`aUv`),h.linkProgram(r),!h.getProgramParameter(r,h.LINK_STATUS)){if(h.isContextLost())return!1;for(let e of[t,n])h.getShaderParameter(e,h.COMPILE_STATUS)||console.warn(`[liquid-glass] control shader failed to compile`,h.getShaderInfoLog(e));throw Error(`The glass shader did not link`)}h.useProgram(r),h.bindBuffer(h.ARRAY_BUFFER,h.createBuffer()),h.bufferData(h.ARRAY_BUFFER,s,h.STATIC_DRAW),h.enableVertexAttribArray(0),h.vertexAttribPointer(0,2,h.FLOAT,!1,16,0),h.enableVertexAttribArray(1),h.vertexAttribPointer(1,2,h.FLOAT,!1,16,8);let i=h.getUniformBlockIndex(r,`Lens`);h.uniformBlockBinding(r,i,0);let a=h.getActiveUniforms(r,h.getUniformIndices(r,[...u]),h.UNIFORM_OFFSET);return v=Object.fromEntries(u.map((e,t)=>[e,a[t]/4])),y=new Float32Array(h.getActiveUniformBlockParameter(r,i,h.UNIFORM_BLOCK_DATA_SIZE)/4),h.bindBufferBase(h.UNIFORM_BUFFER,0,h.createBuffer()),h.bufferData(h.UNIFORM_BUFFER,y.byteLength,h.DYNAMIC_DRAW),h.uniform1i(h.getUniformLocation(r,`uBack`),0),h.uniform1i(h.getUniformLocation(r,`uFront`),1),h.disable(h.BLEND),h.disable(h.DEPTH_TEST),h.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,!0),h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),h.pixelStorei(h.UNPACK_COLORSPACE_CONVERSION_WEBGL,h.NONE),!0}b=x();function S(e,t,n,r){return h.activeTexture(h.TEXTURE0+t),e?h.bindTexture(h.TEXTURE_2D,e):(e=h.createTexture(),h.bindTexture(h.TEXTURE_2D,e),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_S,h.CLAMP_TO_EDGE),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_T,h.CLAMP_TO_EDGE),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MAG_FILTER,h.LINEAR),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MIN_FILTER,r?h.LINEAR_MIPMAP_LINEAR:h.LINEAR)),h.texImage2D(h.TEXTURE_2D,0,h.RGBA8,h.RGBA,h.UNSIGNED_BYTE,n),r&&h.generateMipmap(h.TEXTURE_2D),e}let C=new Set,w=window.matchMedia(`(prefers-reduced-motion: reduce)`),T=0,E=()=>{T||=requestAnimationFrame(z)};i.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),b=!1}),i.addEventListener(`webglcontextrestored`,()=>{for(let e of C)e.bgTex=e.fgTex=null,e.dirty=!0;g=i.width,_=i.height,b=x(),E()});let D=new IntersectionObserver(e=>{for(let t of e)for(let e of C)e.canvas===t.target&&(e.visible=t.isIntersecting,e.visible&&(e.dirty=!0));E()}),O=()=>{C.forEach(e=>e.dirty=!0),E()};new MutationObserver(O).observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`],subtree:!0}),new MutationObserver(O).observe(document.documentElement,{attributes:!0,attributeFilter:[`class`]});function k(e,t){let n=Math.min(window.devicePixelRatio||1,2),r=Math.max(2,Math.round(t.width*n)),i=Math.max(2,Math.round(t.height*n));if(r!==e.devW||i!==e.devH||n!==e.dpr){e.devW=r,e.devH=i,e.dpr=n,e.canvas.width=r,e.canvas.height=i;for(let t of[e.bgCanvas,e.fgCanvas])t.width=r,t.height=i}}let A={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener(`pointermove`,e=>{A.x=e.clientX,A.y=e.clientY,A.active=!0,A.moved=!0,E()},{passive:!0}),window.addEventListener(`scroll`,()=>{A.moved=!0,E()},{passive:!0,capture:!0}),document.documentElement.addEventListener(`pointerleave`,()=>{A.active=!1,A.moved=!0,E()});for(let e of[`pointerdown`,`pointerup`,`pointercancel`,`pointerout`])window.addEventListener(e,E,{passive:!0,capture:!0});let j={x:0,y:0,over:null,id:-1};window.addEventListener(`pointermove`,e=>{t.on&&e.pointerId===j.id&&(j.x=e.clientX,j.y=e.clientY,j.over=e.target)},{passive:!0,capture:!0}),window.addEventListener(`pointerdown`,n=>{t.on&&n.button===0&&!e.has(n)&&(j.x=n.clientX,j.y=n.clientY,j.over=n.target,j.id=n.pointerId)},{passive:!0,capture:!0});let M=e=>{if(e.pointerId===j.id){j.id=-1;for(let e of C)e.light.press=!1}};window.addEventListener(`pointerup`,M,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,M,{passive:!0,capture:!0});let N=e=>{if(e.key!==` `&&e.key!==`Enter`)return;let n=e.type===`keydown`;if(n&&(!t.on||e.repeat))return;let r=document.activeElement;for(let e of C){let t=e.canvas.parentElement,i=n&&!!r&&!!t&&(t.contains(r)||r.contains(t));i&&!e.light.key&&!e.light.press&&(e.light.x=e.light.y=0),e.light.key=i}E()};window.addEventListener(`keydown`,N,!0),window.addEventListener(`keyup`,N,!0),window.addEventListener(`focusout`,()=>{for(let e of C)e.light.key=!1;E()},!0);function P(e,r,i,a){let o=e.light,s=e.u.light;if(!t.on&&o.glow.x===0&&s[3]===0)return{changed:!1,moving:!1};if(t.on&&e.lensHx>0&&j.id!==-1&&!o.press){let t=e.canvas.getBoundingClientRect(),n=t.left+e.lensX*r.unit,i=t.top+e.lensY*r.unit,a=e.canvas.parentElement;Math.abs(j.x-n)<=e.lensHx*r.unit&&Math.abs(j.y-i)<=e.lensHy*r.unit&&a&&j.over instanceof Node&&a.contains(j.over)&&!a.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)&&(o.press=!0,o.x=j.x-n,o.y=j.y-i)}let c=o.press||o.key,l=t.on&&c?t.press:0,u=!1;a?(o.glow.x=l,o.glow.v=0):u=n(o.glow,l,c?{omega:2*Math.PI/Math.max(t.rise,.01),zeta:Math.min(1,Math.max(.05,1-t.riseBounce))}:{omega:2*Math.PI/Math.max(t.fade,.01),zeta:1},i);let d=Math.min(1,Math.max(0,o.glow.x)),p=f(e.canvas)===`dark`?t.strengthDark:t.strength,m=Math.min(Math.max(t.sizeMin,t.sizeMax),Math.max(t.sizeMin,t.size*2*Math.max(e.lensHx,e.lensHy)*r.unit)),h=d>0?[o.x/r.unit,o.y/r.unit,m/r.unit,d*Math.min(1,Math.max(0,p))]:[0,0,1,0],g=h[0]!==s[0]||h[1]!==s[1]||h[2]!==s[2]||h[3]!==s[3];if(g)for(let e=0;e<4;e++)s[e]=h[e];return{changed:g,moving:u}}function F(e,t){let n=e.canvas.getBoundingClientRect(),r=A.x-(n.left+e.lensX*t.unit),i=A.y-(n.top+e.lensY*t.unit),a=Math.hypot(r,i)>.5?Math.round(360/Math.PI*Math.atan2(i,r)):e.aim,o=t.cursorLight?A.mix:0,s=o===e.u.lightMix&&(o===0||a===e.aim);return a!==e.aim&&(e.aim=a,e.u.lightDir[0]=Math.cos(a*Math.PI/360),e.u.lightDir[1]=Math.sin(a*Math.PI/360)),e.u.lightMix=o,!s}function I(e){if(!b||!e.bgTex||!e.fgTex)return;(g<e.devW||_<e.devH)&&(g=i.width=Math.max(g,e.devW),_=i.height=Math.max(_,e.devH)),h.viewport(0,_-e.devH,e.devW,e.devH),h.activeTexture(h.TEXTURE0),h.bindTexture(h.TEXTURE_2D,e.bgTex),h.activeTexture(h.TEXTURE1),h.bindTexture(h.TEXTURE_2D,e.fgTex);let t=e.u;y.set(t.size,v.uSize),y[v.uUnit]=t.unit,y[v.uDevicePx]=t.devicePx,y[v.uBlurShift]=t.blurShift,y.set(t.center,v.uCenter),y.set(t.half,v.uHalf),y[v.uRadius]=t.radius,y[v.uBevel]=t.bevel,y[v.uRefract]=t.refract,y[v.uMag]=t.mag,y[v.uDisp]=t.disp,y[v.uBlurC]=t.blurC,y[v.uBlurE]=t.blurE,y[v.uFrost]=t.frost,y[v.uRim]=t.rim,y[v.uCaustic]=t.caustic,y[v.uInner]=t.inner,y[v.uTopRefl]=t.topRefl,y[v.uShOp]=t.shOp,y[v.uShSoft]=t.shSoft,y[v.uShOff]=t.shOff,y.set(t.stretch,v.uStretch),y.set(t.shift,v.uShift),y.set(t.frostCenter,v.uFrostCenter),y.set(t.frostEdge,v.uFrostEdge),y.set(t.surface,v.uSurface),y[v.uLensOn]=t.lensOn,y.set(t.lightDir,v.uLightDir),y[v.uLightMix]=t.lightMix,y.set(t.light,v.uLight),y[v.uFgHide]=t.fgHide,h.bufferSubData(h.UNIFORM_BUFFER,0,y),h.drawArrays(h.TRIANGLES,0,6),e.ctx.clearRect(0,0,e.devW,e.devH),e.ctx.drawImage(i,0,0,e.devW,e.devH,0,0,e.devW,e.devH)}function L(e,t){let n=performance.now(),i=e.spec();k(e,i);let o=f(e.canvas),s=r[o],c=e.bgCanvas.getContext(`2d`),l=e.fgCanvas.getContext(`2d`);for(let t of[c,l])t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,e.devW,e.devH),t.setTransform(e.dpr,0,0,e.dpr,0,0);let u=i.draw(c,l,s,o);b&&(e.bgTex=S(e.bgTex,0,e.bgCanvas,!0),e.fgTex=S(e.fgTex,1,e.fgCanvas,!1));let d=e.u;d.size[0]=e.devW,d.size[1]=e.devH,d.unit=i.unit*e.dpr,d.devicePx=1/(i.unit*e.dpr),d.blurShift=Math.log2(Math.max(i.unit*e.dpr/a,.001)),d.center[0]=u.x,d.center[1]=u.y,d.half[0]=Math.max(u.hx,.5),d.half[1]=Math.max(u.hy,.5),d.radius=Math.max(0,Math.min(u.radius,Math.min(u.hx,u.hy)-.5)),d.bevel=Math.max(u.bevel,1),d.refract=u.refract,d.mag=u.mag,d.disp=u.disp,d.blurC=u.blurCenter,d.blurE=u.blurEdge,d.frost=u.frost,d.rim=u.rim,d.caustic=u.caustic,d.inner=u.inner,d.topRefl=u.topRefl,d.shOp=u.shadowOpacity,d.shSoft=u.shadowSoftness,d.shOff=u.shadowOffset,d.stretch[0]=u.stretchX,d.stretch[1]=u.stretchY,d.shift[0]=u.shiftX,d.shift[1]=0,p(d.frostCenter,u.frostCenter??s.frostCenter),p(d.frostEdge,u.frostEdge??s.frostEdge),(t||!e.surface)&&(e.surface=getComputedStyle(e.canvas).getPropertyValue(`--glass-surface`).trim()||s.surface),p(d.surface,e.surface.startsWith(`#`)?e.surface:s.surface),d.lensOn=u.visible===!1?0:1,d.fgHide=i.fgUnderLens??0,e.lensX=u.x,e.lensY=u.y,e.lensHx=u.visible===!1?0:u.hx*u.stretchX,e.lensHy=u.visible===!1?0:u.hy*u.stretchY,F(e,i),I(e),e.renders++,e.renderMs+=performance.now()-n}let R=0;function z(e){T=0;let t=R?Math.min((e-R)/1e3,1/30):1/60;R=e;let n=+!!A.active,r=A.mix;A.mix=w.matches?n:A.mix+(n-A.mix)*Math.min(1,t*6),Math.abs(A.mix-n)<.002&&(A.mix=n);let i=A.moved||A.mix!==r;A.moved=!1;let a=A.mix!==n;for(let e of C){let n=e.spec(),r=n.step?.(t,w.matches)??!1;if(r&&(a=!0),!e.visible)continue;let o=P(e,n,t,w.matches);if(o.moving&&(a=!0),r||e.dirty||n.alwaysRender){let t=e.dirty;e.dirty=!1,L(e,t),n.alwaysRender&&(a=!0)}else if(i&&e.devW>0){let t=e.spec();(t.cursorLight&&F(e,t)||o.changed)&&I(e)}else o.changed&&e.devW>0&&I(e)}a?T=requestAnimationFrame(z):R=0}return E(),{async createView(e,t){let n={canvas:e,ctx:e.getContext(`2d`,{willReadFrequently:!1}),spec:t,bgCanvas:d(),fgCanvas:d(),bgTex:null,fgTex:null,u:o(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:``,lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return C.add(n),D.observe(e),k(n,t()),E(),{invalidate:()=>{n.dirty=!0,E()},stats:()=>({renders:n.renders,ms:n.renderMs}),dispose:()=>{C.delete(n),D.unobserve(e),h.deleteTexture(n.bgTex),h.deleteTexture(n.fgTex)}}}}}var h=null;function g(){return h??=m(),h}export{g as getGlassRuntime};