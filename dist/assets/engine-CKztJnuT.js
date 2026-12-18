var e={get matches(){return globalThis.document?.documentElement.hasAttribute(`data-reduced-motion`)??!1}};function t(e,t,{omega:n,zeta:r},i){let a=e.x-t;if(r>.9995){let r=e.v+n*a,o=Math.exp(-n*i);e.x=t+(a+r*i)*o,e.v=(e.v-n*r*i)*o}else{let o=n*Math.sqrt(1-r*r),s=(e.v+r*n*a)/o,c=Math.exp(-r*n*i),l=Math.cos(o*i),u=Math.sin(o*i),d=(a*l+s*u)*c;e.x=t+d,e.v=c*o*(s*l-a*u)-r*n*d}let o=Math.max(1,Math.abs(t)),s=Math.abs(e.x-t)<5e-4*o&&Math.abs(e.v)<.005*o;return s&&(e.x=t,e.v=0),!s}var n={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},r={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},i={...n,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},a={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},o={...n,stack:3.5,hold:.5},s={...i,stack:o.stack,hold:o.hold},c={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},l={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},u={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},d={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function f(e){return d.on?Math.min(Math.max(d.reach*e,d.reachMin),Math.max(d.reachMin,d.reachMax)):0}var p={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},m=new WeakSet,h={stretch:{open:2.12,close:1.12},morph:{open:3.4,close:2.08},menu:{open:.4,close:.27}},g=`default`,_=new Set;function v(e){return _.add(e),()=>void _.delete(e)}var y=e=>e??g,b=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function ee(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var x={weight:6,openSpeed:11,openDamping:1,closeSpeed:26,detachAt:.1,snapSpeed:5.6,neckSoftness:50,neckPull:11,kick:6,recoilSpeed:4,recoilDamping:1,triggerJolt:0,panelJolt:0,triggerSag:6,itemsAt:.85,itemsGap:.06,itemsFade:.22,smallNeckSoftness:14,smallEdgeFade:1,smallEdgeReach:.5,smallNeck:.6,smallNeckWide:1.2},S={openSpeed:30,openDamping:1,crossSpeed:16,crossDamping:.58,pinch:0,calmSpeed:12,closePace:1.7,labelOut:.02,contentFade:.75,labelBlur:0,contentBlur:5.5,zoom:1,gooey:0,softness:40,seed:1,cornersFrom:.3,weight:8,kick:8,swingSpeed:17.5,swingDamping:.6,throw:80,openDelay:.1,drop:60,dropDelay:.2,dropSpeed:9,dropDamping:1,closeDelay:0,closeSoft:1,closeSpeed:14,closeFade:.12,closeGlowReach:1,closeKick:1,frostFrom:0,frostTo:.05},te={open:.94,openBounce:.18,close:.56,closeBounce:.1,reach:.43,reachBounce:.47,size:.33,sizeBounce:0,reachAcross:.54,reachAcrossBounce:.28,sizeAcross:.58,sizeAcrossBounce:.2,round:.5,roundFrom:.55,roundUntil:.85,labelFrom:.01,labelTo:.12,labelBlur:3,contentFrom:.3,contentTo:.7,closeFade:.12,contentBlur:8,contentZoom:.22,contentZoomFrom:.45,frostFrom:0,frostTo:.3},C=(e,t,n)=>e+(t-e)*n,w=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),ne=(e,t,n)=>{let r=w((n-e)/(t-e));return r*r*(3-2*r)},re=(e,t,n)=>[C(e[0],t[0],n),C(e[1],t[1],n),C(e[2],t[2],n)],ie=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,T=e=>!!e&&e!==`transparent`&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function E(e){for(let t=e;t;t=t.parentElement){let e=getComputedStyle(t).backgroundColor;if(T(e))return e}return getComputedStyle(document.documentElement).colorScheme.includes(`dark`)?`black`:`white`}var ae=[`uDrops[0]`,`uDrops[1]`,`uDrops[2]`,`uDrops[3]`],oe=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,se=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,ce=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function le(){let o=document.createElement(`canvas`),s=o.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!s)return null;let l=(e,t)=>{let n=s.createShader(e);return n?(s.shaderSource(n,t),s.compileShader(n),n):null},p=l(s.VERTEX_SHADER,oe),h=l(s.FRAGMENT_SHADER,ce),g=s.createProgram();if(!p||!h||!g)return null;if(s.attachShader(g,p),s.attachShader(g,h),s.linkProgram(g),!s.getProgramParameter(g,s.LINK_STATUS)){for(let e of[p,h])s.getShaderParameter(e,s.COMPILE_STATUS)||console.warn(`[liquid-glass] shader failed to compile`,s.getShaderInfoLog(e));return null}s.useProgram(g),s.bindBuffer(s.ARRAY_BUFFER,s.createBuffer()),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);let _=s.getAttribLocation(g,`a`);s.enableVertexAttribArray(_),s.vertexAttribPointer(_,2,s.FLOAT,!1,0,0);let v=()=>{let e=document.createElement(`canvas`);return{canvas:e,ctx:e.getContext(`2d`)}},y=e=>{s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,e?s.LINEAR_MIPMAP_LINEAR:s.LINEAR)},b=e=>{let t=s.createTexture();return s.bindTexture(s.TEXTURE_2D,t),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,new Uint8Array(4)),y(e),e&&s.generateMipmap(s.TEXTURE_2D),t},x=v(),S=(e,t,n,r)=>e.tex&&e.w===t&&e.h===n?(s.bindTexture(s.TEXTURE_2D,e.tex),!1):(e.tex&&s.deleteTexture(e.tex),e.tex=s.createTexture(),s.bindTexture(s.TEXTURE_2D,e.tex),y(r),s.texStorage2D(s.TEXTURE_2D,r?Math.floor(Math.log2(Math.max(t,n)))+1:1,s.RGBA8,t,n),e.w=t,e.h=n,!0),te=(e,t,n,r)=>{let i=t.width,a=t.height;if(S(e,i,a,n)&&(r=null),r&&x.ctx){let e=Math.min(i,Math.max(x.canvas.width,r.w)),n=Math.min(a,Math.max(x.canvas.height,r.h));(x.canvas.width!==e||x.canvas.height!==n)&&(x.canvas.width=e,x.canvas.height=n),r={x:Math.min(r.x,i-e),y:Math.min(r.y,a-n),w:e,h:n};let o=x.ctx;o.globalCompositeOperation=`copy`,o.imageSmoothingEnabled=!1,o.drawImage(t,r.x,r.y,r.w,r.h,0,0,r.w,r.h),s.texSubImage2D(s.TEXTURE_2D,0,r.x,a-r.y-r.h,s.RGBA,s.UNSIGNED_BYTE,x.canvas)}else r=null,s.texSubImage2D(s.TEXTURE_2D,0,0,0,s.RGBA,s.UNSIGNED_BYTE,t);return n&&s.generateMipmap(s.TEXTURE_2D),r??null},re=v(),ie=v();if(!re.ctx||!ie.ctx)return null;let T=new Map,E=0,le=(e,t)=>{let n=v();return n.canvas.width=e,n.canvas.height=t,n},ue=(e,t,n,r)=>{let i=`${e}x${t}|${n}x${r}`,a=T.get(i);if(!a){if(T.size>=12){let e=``,t=1/0;for(let[n,r]of T)r.used<t&&([e,t]=[n,r.used]);let n=T.get(e);for(let e of n?[n.back,n.front]:[])e&&(e.canvas.width=e.canvas.height=0);T.delete(e)}T.set(i,a={back:le(e,t),front:null,used:0})}return n&&!a.front&&(a.front=le(n,r)),a.used=++E,a},de={most:2},fe=(e,t)=>{let n=e.refraction;if(!n||e.blob?.material||w(n.blurMix??1)<1)return 0;let r=Math.max(0,n.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*t;return r>0?w(Math.floor(Math.log2(r*.8)-.5),0,de.most):0},pe=new Map,O=v();if(!O.ctx)return null;let me=[],k=new Map,A=.5,he=new Set,ge=.25,j=document.createElement(`canvas`),M=j.getContext(`2d`,{willReadFrequently:!0}),_e=e=>{if(!M)return null;let t=Math.max(1,Math.round(e.width*ge)),n=Math.max(1,Math.round(e.height*ge));return(j.width<t||j.height<n)&&(j.width=Math.max(j.width,t),j.height=Math.max(j.height,n)),M.globalCompositeOperation=`copy`,M.imageSmoothingQuality=`high`,M.drawImage(e,0,0,e.width,e.height,0,0,t,n),M.getImageData(0,0,t,n).data},ve=(e,t)=>{if(e.length!==t.length)return!0;for(let n=0;n<e.length;n++)if(Math.abs(e[n]-t[n])>2)return!0;return!1},ye,be=()=>{if(ye!==void 0)return ye;ye=null;let e=l(s.FRAGMENT_SHADER,se),t=s.createProgram(),n=s.createFramebuffer();return!e||!t||!n||(s.attachShader(t,p),s.attachShader(t,e),s.bindAttribLocation(t,_,`a`),s.linkProgram(t),!s.getProgramParameter(t,s.LINK_STATUS))?null:(s.useProgram(t),s.uniform1i(s.getUniformLocation(t,`uWas`),4),s.uniform1i(s.getUniformLocation(t,`uNext`),5),s.useProgram(g),ye={program:t,at:s.getUniformLocation(t,`uMix`),fbo:n,sure:!1})},xe=e=>{[e.pic,e.next]=[e.next,e.pic],e.since=0},Se=(e,t,n,r)=>{let i=be();if(!i)return xe(e);if(s.activeTexture(s.TEXTURE4),s.bindTexture(s.TEXTURE_2D,e.was.tex),s.activeTexture(s.TEXTURE5),s.bindTexture(s.TEXTURE_2D,e.next.tex),s.activeTexture(s.TEXTURE2),S(e.pic,e.w,e.h,!0),s.bindFramebuffer(s.FRAMEBUFFER,i.fbo),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,e.pic.tex,0),!i.sure&&(i.sure=!0,s.checkFramebufferStatus(s.FRAMEBUFFER)!==s.FRAMEBUFFER_COMPLETE))return s.bindFramebuffer(s.FRAMEBUFFER,null),ye=null,xe(e);s.viewport(0,0,e.w,e.h),s.useProgram(i.program),s.uniform4f(i.at,e.dx,e.dy,t,0),s.drawArrays(s.TRIANGLES,0,3),s.bindFramebuffer(s.FRAMEBUFFER,null),s.useProgram(g),s.viewport(0,0,n,r),s.generateMipmap(s.TEXTURE_2D)},Ce=!1,we=!1,Te={back:b(!0),front:b(!1)};s.activeTexture(s.TEXTURE3),s.bindTexture(s.TEXTURE_2D,Te.front),s.activeTexture(s.TEXTURE0);let Ee={reach:48,after:600};s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!0),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.uniform1i(s.getUniformLocation(g,`uBack`),0),s.uniform1i(s.getUniformLocation(g,`uFront`),1),s.uniform1i(s.getUniformLocation(g,`uAround`),2);let De={area:15e4,sigma:5,texel:2.5,most:3};s.uniform1i(s.getUniformLocation(g,`uFrostPic`),3);let Oe=s.getUniformLocation(g,`uFrostPass`),ke=0,N={tex:null,fbo:null,w:0,h:0,broken:!1},Ae=(e,t)=>{if(N.broken)return!1;if(N.tex&&N.w>=e&&N.h>=t)return!0;let n=Math.max(N.w,e),r=Math.max(N.h,t);return N.tex&&s.deleteTexture(N.tex),N.tex=s.createTexture(),s.activeTexture(s.TEXTURE3),s.bindTexture(s.TEXTURE_2D,N.tex),y(!1),s.texStorage2D(s.TEXTURE_2D,1,s.RGBA8,n,r),N.fbo??=s.createFramebuffer(),s.bindFramebuffer(s.FRAMEBUFFER,N.fbo),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N.tex,0),N.broken=s.checkFramebufferStatus(s.FRAMEBUFFER)!==s.FRAMEBUFFER_COMPLETE,s.bindFramebuffer(s.FRAMEBUFFER,null),N.w=n,N.h=r,!N.broken},je=new Map,P=e=>(je.has(e)||je.set(e,s.getUniformLocation(g,e)),je.get(e)??null),F=[],Me=[],Ne=[],I=(e,t,n,r,i)=>{Me.push(e),Ne.push(n===void 0?1:r===void 0?2:i===void 0?3:4),F.push(t,n??0,r??0,i??0)},Pe=new Map,Fe=()=>{for(let e=0;e<Me.length;e++){let t=e*4,n=F[t],r=F[t+1],i=F[t+2],a=F[t+3],o=Pe.get(Me[e]);if(o&&o[0]===n&&o[1]===r&&o[2]===i&&o[3]===a)continue;o?[o[0],o[1],o[2],o[3]]=[n,r,i,a]:Pe.set(Me[e],o=[n,r,i,a]);let c=P(Me[e]);Ne[e]===1?s.uniform1f(c,n):Ne[e]===2?s.uniform2f(c,n,r):Ne[e]===3?s.uniform3f(c,n,r,i):s.uniform4f(c,n,r,i,a)}},Ie=new WeakMap,L=new Set,R=e,z=!1,B=document.createElement(`canvas`);B.width=B.height=1;let Le=B.getContext(`2d`,{willReadFrequently:!0}),Re=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ze=new Map,Be=e=>{if(!Le)return[1,1,1,1];let t=Re.test(e)&&!/currentcolor/i.test(e),n=t?ze.get(e):void 0;if(n)return[n[0],n[1],n[2],n[3]];let r=document.createElement(`span`);r.style.color=e,document.body.appendChild(r);let i=getComputedStyle(r).color;r.remove(),Le.clearRect(0,0,1,1),Le.fillStyle=i,Le.fillRect(0,0,1,1);let[a,o,s,c]=Le.getImageData(0,0,1,1).data;return t&&(ze.size>400&&ze.clear(),ze.set(e,[a/255,o/255,s/255,c/255])),[a/255,o/255,s/255,c/255]},V={x:0,y:0,active:!1,moved:!1,mix:0},H={x:0,y:0,over:null,id:-1},U=new Map,Ve=!1,W=e=>e.canvas.parentElement,He=e=>!!e.blob&&Math.abs(H.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(H.y-(e.sy+e.blob.y))<=e.blob.hy,Ue=(e,t)=>{if((Math.abs(H.x-t.sx)>t.hx||Math.abs(H.y-t.sy)>t.hy)&&!He(t))return!1;if(t.free)return!0;let n=W(e);return!!n&&H.over instanceof Node&&n.contains(H.over)&&!n.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)},We=e=>{let t=W(e);for(let[n,r]of U){let i=W(n);if(n!==e&&!r.free&&n.visible&&t&&i&&i!==t&&t.contains(i)&&Ue(n,r))return!1}return!0},Ge=(e,n,r)=>{let i=U.get(e);if(!i)return!1;let a=i.press||i.key,o=c.on&&a?c.press:0;if(r){let e=i.glow.x!==o;return i.glow.x=o,i.glow.v=0,e}return t(i.glow,o,a?{omega:2*Math.PI/Math.max(c.rise,.01),zeta:w(1-c.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(c.fade,.01),zeta:1},n)},Ke=`:is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])`,G=new Map,K=(e,t=!1)=>{if(t)return{...K(e),...a};if(e<=0)return n;if(e>=1)return i;let r={...n};for(let t of Object.keys(r))r[t]=C(n[t],i[t],e);return r},q=(e,t,n,r,i,a=!1,o=!1)=>{let s=W(e);if(!s)return null;let c=G.get(e);c||G.set(e,c={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let l=s.getBoundingClientRect();c.glow.x<.08&&(c.spread.x=c.spread.v=0),c.x=t===void 0?0:w(t-(l.left+l.width/2),-l.width/2,l.width/2),c.y=n===void 0?0:w(n-(l.top+l.height/2),-l.height/2,l.height/2),c.choice=!!r,c.halo=a,c.brief=o,c.height=(r??i??s).offsetHeight,c.small=r?0:1-ne(2,2.4,(i??s).offsetWidth/Math.max(c.height,1));let u=K(c.small,c.brief);return c.level=Math.min(Math.max(c.glow.x,0)+(r?u.select:1),u.stack),c.hold=u.hold,Q(),c},qe=(e,n,r)=>{let i=G.get(e);if(!i)return!1;if(r){let e=i.glow.x!==0;return i.glow.x=i.glow.v=i.spread.x=i.spread.v=i.hold=0,e}let a=i.by!==-1||i.key||i.hold>0,o=i.hold>0;i.hold=Math.max(0,i.hold-n);let s=K(i.small,i.brief),c=t(i.glow,a?i.level:0,{omega:a?s.riseSpeed:s.fadeSpeed,zeta:1},n),l=t(i.spread,a||i.glow.x>.004?1:0,{omega:s.spreadSpeed,zeta:1},n);return o||c||l&&i.glow.x>.004},Je=e=>{let t=G.get(e);if(!t||t.glow.x<=.004)return;let n=K(t.small,t.brief),r=Math.max(.5,e.grow??1),i=w(t.spread.x),a=t.choice?n.selectReach+n.selectSpread*i:n.reach+n.spread*i;return{x:t.x/r,y:t.y/r,r:t.height*a,amount:Math.max(0,t.glow.x)*n.amount,blob:1,halo:t.halo?{around:`body`,amount:n.halo}:void 0}},J=new Map,Ye=e=>{let t=J.get(e);return t||J.set(e,t={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:``,scaled:``}),t},Xe=(e,t)=>{let n=e.getBoundingClientRect();return{x:n.left+n.width/2-t.x.x,y:n.top+n.height/2-t.y.x}},Y=(e,t)=>{t.by=null,e.held=!1},Ze=(e,n,r)=>{let i=J.get(e);if(!i&&e.grow===void 0)return!1;let a=W(e);if(!a)return!1;let o=i??Ye(e);o.by&&(e.pull!==!0||!u.on)&&Y(e,o);let s=1,c=1,l=!1;if(r)o.x.x=o.x.v=o.y.x=o.y.v=o.driftX=o.driftY=0;else if(o.by||o.x.x!==0||o.y.x!==0||o.x.v!==0||o.y.v!==0||o.driftX!==0||o.driftY!==0){let e=Math.max(a.offsetWidth,1),r=Math.max(a.offsetHeight,1),i=Math.max(e,r),d=i<=u.smallUntil,f=0,p=0,m=o.by;if(m){let t=Xe(a,o),s=d?m.nowX-m.x-(t.x-m.cx):m.nowX-w(m.nowX,t.x-e/2,t.x+e/2),c=d?m.nowY-m.y-(t.y-m.cy):m.nowY-w(m.nowY,t.y-r/2,t.y+r/2),l=d?u.smallReach+u.smallReachPerPx*i:Math.min(u.reachMax,u.reach+u.reachPerPx*i);f=ee(s,l,u.resistance),p=ee(c,l,u.resistance),n>0&&(o.driftX+=((t.x-m.lastX)/n-o.driftX)*Math.min(1,n*u.driftIn),o.driftY+=((t.y-m.lastY)/n-o.driftY)*Math.min(1,n*u.driftIn)),m.lastX=t.x,m.lastY=t.y}else o.driftX=Math.abs(o.driftX)<1?0:o.driftX*Math.exp(-n*u.driftOut),o.driftY=Math.abs(o.driftY)<1?0:o.driftY*Math.exp(-n*u.driftOut);let h=m?{omega:2*Math.PI/(u.follow+u.followPerPx*m.size),zeta:1}:{omega:2*Math.PI/u.release,zeta:1-u.releaseBounce},g=t(o.x,f,h,n),_=t(o.y,p,h,n),v=d?u.smallStretchMax:u.stretchMax,y=(e,t,n)=>Math.min(v,u.stretch*Math.abs(e.x)/t+u.stretchPerSpeed*Math.abs(e.v)+u.stretchPerDrift*Math.abs(n)),b=y(o.x,e,o.driftX),x=y(o.y,r,o.driftY);s=(1+b)/Math.sqrt(1+x),c=(1+x)/Math.sqrt(1+b),l=!!m||g||_||o.driftX!==0||o.driftY!==0}let d=Math.abs(o.x.x)>.01||Math.abs(o.y.x)>.01,f=`${o.x.x.toFixed(3)}px`,p=`${o.y.x.toFixed(3)}px`,m=d?o.own?`calc(${o.own[0]} + ${f}) calc(${o.own[1]??`0px`} + ${p})`:`${f} ${p}`:``,h=e.grow??1,g=Math.abs(s-1)<1e-4&&Math.abs(c-1)<1e-4,_=g?h===1?``:h.toFixed(4):`${(h*s).toFixed(5)} ${(h*c).toFixed(5)}`;(m!==o.moved||_!==o.scaled)&&(l=!0),m!==o.moved&&(a.style.translate=o.moved=m),_!==o.scaled&&(a.style.scale=o.scaled=_);let v=e.pulled??={x:0,y:0,sx:1,sy:1};return v.x=d?o.x.x:0,v.y=d?o.y.x:0,v.sx=g?1:s,v.sy=g?1:c,l},Qe=e=>{let t=V.x-e.screenX,n=V.y-e.screenY,r=Math.hypot(t,n),i=e.cursorLight?V.mix:0;return{aim:i>0&&r>.5?Math.round(360/Math.PI*Math.atan2(n,t))*Math.PI/360:-Math.PI/2,mix:i}},$e=(e,t)=>{let n=c.on&&t.pointerLight!==!1?w(e.glow.x):0;if(n<=0)return null;let r=.2126*t.surface[0]+.7152*t.surface[1]+.0722*t.surface[2],i=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(t.hx,t.hy),a=w(c.size*2*i,c.sizeMin,Math.max(c.sizeMin,c.sizeMax));return[e.x,e.y,a,n*w(C(c.strengthDark,c.strength,ne(.25,.6,r)))]},et=Array.from({length:4},(e,t)=>[`uNear`,`uNearShape`,`uNearTint`,`uNearLine`,`uNearLook`,`uNearShade`,`uNearMirror`,`uNearGlow`,`uNearLight`].map(e=>`${e}[${t}]`)),tt=Array.from({length:4},(e,t)=>`uNearPair[${t}]`),nt=et[0].length*4+2,rt=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*w((1-e.refraction.frost)/.4):0,X=e=>{let t=e.reflection?w(e.reflection.height*r.reach,r.reachMin,Math.max(r.reachMin,r.reachMax)):0;return{deep:Math.max(.01,r.depth)*Math.max(1,Math.min(e.hx,e.hy,t||1/0)),reach:rt(e)>0&&e.reflection?t:0,soft:Math.max(0,r.soft)*t}},Z=new Map,it=new Set,at=!1,ot=(e,t)=>{let n=W(e);if(!n||!t||t.width<2||t.height<2)return null;let r=t.scale&&t.scale>0?t.scale:1,i=Math.max(0,Math.min(t.radius,t.hx-.5,t.hy-.5)),a=t.refraction?(t.band??0)*t.unit:0;return{v:e,m:t,host:n,g:r,sx:t.screenX,sy:t.screenY,x:t.screenX+t.bodyX*r,y:t.screenY,hx:Math.max(t.hx,.5*t.unit)*r,hy:Math.max(t.hy,.5*t.unit)*r,r:i*r,fr:Math.min(Math.max(i,a),Math.max(0,Math.min(t.hx,t.hy)-.5))*r,rest:120*t.unit*r,du:t.unit*r}},st=e=>Number.parseInt(getComputedStyle(e).zIndex)||0,ct=(e,t,n,r,i)=>{let a=1/e.du,o=t.m,s=o.refraction,c=o.border?Math.max(0,o.borderWidth??1):0,l=o.border??o.color;i.push((t.x-e.sx)*a,(t.y-e.sy)*a,t.hx*a,t.hy*a),i.push(t.r*a,t.fr*a,Math.max(n*a,.001),Math.max(o.bevel,2)*t.du*a),i.push(o.color[0],o.color[1],o.color[2],s?w(s.frost):0),i.push(l[0],l[1],l[2],c>0?w(o.borderAlpha??1):0),i.push((s?.refract??0)*t.du*a,+!!s,c*t.g*a,Qe(o).aim),i.push(o.shadow*o.strength,o.shadowSoftness*t.du*a,o.shadowOffset*t.du*a,t.du*a);let u=X(o),d=rt(e.m);i.push(u.deep*t.g*a,u.reach*t.g*a,u.soft*t.g*a,d>0?rt(o)/d:0);let f=o.glow??Je(t.v);f?i.push((t.sx+f.x*t.g-e.sx)*a,(t.sy+f.y*t.g-e.sy)*a,f.r*t.g*a,Math.max(0,f.amount)):i.push(0,0,1,0);let p=U.get(t.v),m=p?$e(p,o):null;m?i.push((t.sx+m[0]*t.g-e.sx)*a,(t.sy+m[1]*t.g-e.sy)*a,m[2]*t.g*a,m[3]):i.push(0,0,1,0);let[h,g]=[st(e.host),st(t.host)];i.push((h===g?e.host.compareDocumentPosition(t.host)&Node.DOCUMENT_POSITION_FOLLOWING:g>h)?1:0,r)},lt=e=>{let t=[],n=new Set;for(let r of L){if(r.button!==!0||!r.visible)continue;n.add(r);let i=e.get(r);i===void 0&&e.set(r,i=r.lens(!1));let a=ot(r,i);a&&t.push(a)}it=n;let r=new Set,i=new Set,a=new Set;for(let e of t){let n=[];for(let r of t){if(r===e||e.host.contains(r.host)||r.host.contains(e.host))continue;let t=f(Math.min(e.rest,r.rest));if(t<=0)continue;let i=Math.max(Math.abs(r.x-e.x)-e.hx-r.hx,Math.abs(r.y-e.y)-e.hy-r.hy),a=t*(1-ne(.5,1,i/t));a>.05&&n.push({b:r,gap:i,k:a,join:(1-ne(t/4,t/2,i))*w(d.light)})}n.sort((e,t)=>e.gap-t.gap);let o=[],s=[];for(let{b:t,k:r,join:i}of n.slice(0,4))ct(e,t,r,i,o),s.push(t.host);let c=Z.get(e.v);((c?.length??0)!==o.length||o.some((e,t)=>e!==c[t]))&&r.add(e.v),o.length?(Z.set(e.v,o),a.add(e.v)):Z.delete(e.v);let l=e.v.near??[];(l.length!==s.length||s.some(e=>!l.includes(e)))&&(e.v.near=s.length?s:void 0,i.add(e.v))}for(let e of[...Z.keys()])a.has(e)||(Z.delete(e),r.add(e));return{changed:r,regrouped:i}},ut={grain:32,most:.85},dt=(e,t,n,r,i,a)=>{let o=t.refraction;if(!o?.part||a||(o.blur??0)>0||(o.radial??0)>0||o.bezel&&o.bezel.depth>0||o.magnify<=-1||t.blob||t.droplet&&t.droplet.r>0||t.droplets?.length||e.button===!0&&d.on&&Z.get(e)?.length)return null;let s=t.unit,c=o.magnify>=0?1:1/(1+o.magnify),l=Math.max(t.hx,s/2)+2,u=Math.max(t.hy,s/2)+2,f=Math.abs(o.refract)*(1+.35*Math.abs(o.dispersion))*s,p=Math.max(o.blurCenter,o.blurEdge)+Math.log2(Math.max(s*n/2.27,.001)),m=2**(Math.ceil(Math.max(p,0))+2)+4,h=(e,t,r)=>{let i=Math.max(0,Math.floor(w(e*n,0,r)-m)),a=Math.min(r,Math.ceil(w(t*n,0,r)+m)),o=Math.min(r,Math.ceil((a-i)/ut.grain)*ut.grain);return[Math.max(0,Math.min(i,r-o)),o]},[g,_]=h(t.cx+Math.min(0,c*(t.bodyX-l))-f,t.cx+Math.max(0,c*(t.bodyX+l))+f,r),[v,y]=h(t.cy-c*u-f,t.cy+c*u+f,i);return _*y<ut.most*r*i?{x:g,y:v,w:_,h:y}:null},ft=(e,t)=>!e||!!t&&e.x<=t.x&&e.y<=t.y&&e.x+e.w>=t.x+t.w&&e.y+e.h>=t.y+t.h,pt={pad:3,most:.85},mt=(e,t,n,r,i,a)=>{if(i||a||e.blob||e.droplet&&e.droplet.r>0||e.droplets?.length)return null;let o=e.unit,s=Math.max(e.hx/o,.5),c=Math.max(e.hy/o,.5),l=s,u=c,d=c;if(e.shadow*e.strength>0){let t=e.shadowSoftness,n=e.shadowOffset;if(!(t>0)||!Number.isFinite(n))return null;l=s+1.5*t,u=c+Math.max(0,t-n,1.5*t-1.6*n),d=c+Math.max(0,t+n,1.5*t+1.6*n)}let f=o*t,p=(e.cx+e.bodyX)/o,m=e.cy/o,h=Math.max(0,Math.floor((p-l)*f)-pt.pad),g=Math.min(n,Math.ceil((p+l)*f)+pt.pad),_=Math.max(0,Math.floor((m-u)*f)-pt.pad),v=Math.min(r,Math.ceil((m+d)*f)+pt.pad);return g>h&&v>_&&(g-h)*(v-_)<pt.most*n*r?{x:h,y:_,w:g-h,h:v-_}:null},ht=(e,t,n,i,a=!1,l=!1)=>{let u=i===void 0?e.lens(t):i,f=Ie.get(e);if(f||Ie.set(e,f={sent:[],box:``}),!u||u.width<2||u.height<2){e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height),f.sent.length=0;return}let p=`${u.left}|${u.top}|${u.width}|${u.height}`;if(p!==f.box){f.box=p;let t=e.canvas.style;t.left=`${u.left}px`,t.top=`${u.top}px`,t.width=`${u.width}px`,t.height=`${u.height}px`}let m=Math.min(window.devicePixelRatio||1,2),h=Math.max(2,Math.round(u.width*m)),g=Math.max(2,Math.round(u.height*m));(e.canvas.width!==h||e.canvas.height!==g)&&(e.canvas.width=h,e.canvas.height=g,f.sent.length=0);let _=u.unit,v=u.refraction,y=!0,b,ee,x=!!v&&v.paint.length>1,S=fe(u,m),C=v?.part?dt(e,u,m,h,g,S):null;if(v){b=pe.get(e),b||pe.set(e,b={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let t=performance.now(),r=b.w===h&&b.h===g&&b.skip===S,i=ft(b.held,C);V.active&&Math.abs(V.x-u.screenX)<=u.width/2+Ee.reach&&Math.abs(V.y-u.screenY)<=u.height/2+Ee.reach&&(b.near=t);let o=l&&t-b.near>Ee.after;if(y=!n&&r&&i&&(a||o||t-b.at<120),!y){let e=S?Math.max(2,Math.ceil(h/2**S)):h,n=S?Math.max(2,Math.ceil(g/2**S)):g,a=ue(e,n,x?h:0,x?g:0);a.back.ctx.setTransform(1,0,0,1,0,0),a.back.ctx.clearRect(0,0,e,n),S?a.back.ctx.setTransform(e/u.width,0,0,n/u.height,0,0):a.back.ctx.setTransform(m,0,0,m,0,0),x&&a.front&&(a.front.ctx.setTransform(1,0,0,1,0,0),a.front.ctx.clearRect(0,0,h,g),a.front.ctx.setTransform(m,0,0,m,0,0)),y=v.paint(a.back.ctx,(a.front??ie).ctx)===!1&&r&&i,y||(ee=a,b.w=h,b.h=g,b.skip=S,b.at=t)}}F.length=Me.length=Ne.length=0;let ne=v?w((1-v.frost)/.4):0,re=u.strength*Math.max(0,u.tune?.mirror??1)*ne,T=re>.001?u.reflection:void 0;if(t&&u.reflection&&!T){let t=k.get(e);t&&(t.due=!0)}let E,oe=!1,se,ce=-1;if(T){let i=k.get(e);i||(r.fade>0&&be(),k.set(e,i={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),se=i;let a=i,o=w(T.height*r.reach,r.reachMin,Math.max(r.reachMin,r.reachMax)),s=Math.max(2,Math.ceil((u.width+2*o)*A)),c=Math.max(2,Math.ceil((u.height+2*o)*A)),l=performance.now();if((t||T.live&&n||i.w!==s||i.h!==c||i.reach!==o)&&(i.due=!0),!(i.due&&i.w&&e.around===`moving`&&!T.live)){if(i.due&&i.w&&Ce&&!T.live&&l-i.at<2e3)i.busy=!0;else if(i.due&&i.w&&l-i.at<400)i.timer||(i.timer=window.setTimeout(()=>{a.timer=0,k.get(e)===a&&(e.repaint=!0,Q())},400-(l-i.at)));else if(i.due){i.due=!1,(O.canvas.width!==s||O.canvas.height!==c)&&(O.canvas.width=s,O.canvas.height=c);let e=O.ctx;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,s,c),e.setTransform(A,0,0,A,o*A,o*A),T.paint(e,o),E=i,i.since&&l-i.since>=i.over&&xe(i);let t=Math.max(0,T.live?Math.min(r.fade,400):r.fade),n=i.pic.tex!==null&&i.w===s&&i.h===c&&i.reach===o,a=t>0?_e(O.canvas):null;n&&a&&i.glance&&ve(a,i.glance)&&be()?(oe=!0,i.since=l,i.over=t,i.even=!!T.live,i.dx=(u.left-i.left)*A/s,i.dy=-(u.top-i.top)*A/c):n||(i.since=0),i.glance=a,i.w=s,i.h=c,i.at=l,i.left=u.left,i.top=u.top,i.reach=o,me.push(i),y=!1}}if(i.since){y=!1;let t=(l-i.since)/i.over;ce=t>=1?1:i.even?t:.5-.5*Math.cos(Math.PI*t),t<1&&he.add(e)}I(`uAroundBox`,(i.left-u.left-i.reach)/_,(i.top-u.top-i.reach)/_,i.w/A/_,i.h/A/_),I(`uAroundScale`,A*_),I(`uReach`,o/_)}else I(`uAroundBox`,0,0,1,1),I(`uAroundScale`,1),I(`uReach`,0);I(`uTextured`,+!!v),I(`uRefract`,v?.refract??0),I(`uMag`,v?.magnify??0),I(`uDisp`,v?.dispersion??0),I(`uBlurCenter`,v?.blurCenter??0),I(`uBlurEdge`,v?.blurEdge??0),I(`uBlurShift`,Math.log2(Math.max(_*m/2.27,.001))),I(`uFrost`,v?.frost??0),I(`uBackSkip`,S),I(`uFrostBlur`,Math.max(0,v?.blur??0)/_),I(`uFrostMix`,w(v?.blurMix??1));let le=Math.max(0,v?.radial??0);I(`uRadial`,le*window.innerWidth/_,le*window.innerHeight/_);let D=v?.bezel&&v.bezel.depth>0?v.bezel:void 0;I(`uBezel`,D?D.depth/_:0,D?D.bend/_:0,D?w(D.zoom??1,.25,8):1,D?Math.max(0,D.split??0):0),I(`uBezelShine`,D?w(D.shine??0):0),I(`uCssPx`,1/_),I(`uSize`,h,g),I(`uRoom`,Math.max(0,u.room?.x??0)*m,Math.max(0,u.room?.top??0)*m),I(`uUnit`,_*m),I(`uDevicePx`,1/(_*m)),I(`uCenter`,u.cx/_,u.cy/_),I(`uHalf`,Math.max(u.hx/_,.5),Math.max(u.hy/_,.5));let de=Math.max(0,Math.min(u.radius,u.hx-.5,u.hy-.5)/_);I(`uRadius`,de);let ge=v?D?D.depth/_:u.band??0:0;I(`uBand`,ge);let j=e=>Math.min(Math.max(e,ge),Math.max(0,(Math.min(u.hx,u.hy)-.5)/_));I(`uFieldRadius`,j(de));let[M,ye,we,je]=u.corners?u.corners.map(e=>Math.max(0,Math.min(e,u.hx-.5,u.hy-.5)/_)):[de,de,de,de];I(`uCorners`,M,ye,we,je),I(`uFieldCorners`,j(M),j(ye),j(we),j(je)),I(`uBodyX`,u.bodyX/_),I(`uDrop`,(u.droplet?.x??0)/_,(u.droplet?.r??0)/_,(u.droplet?.k??0)/_);let P=u.droplets,Pe=P?Math.min(ae.length,P.length):0;I(`uDropCount`,Pe);for(let e=0;e<Pe;e++)I(ae[e],P[e].x/_,P[e].y/_,P[e].r/_,P[e].k/_);let L=u.blob;I(`uBlob`,(L?.x??0)/_,(L?.y??0)/_,(L?.hx??0)/_,(L?.hy??0)/_),I(`uBlobShape`,(L?.r??0)/_,(L?.k??0)/_),I(`uBlobNeck`,(L?.neck?.x??0)/_,(L?.neck?.w??0)/_),I(`uBlobFade`,L?.fade?.amount??0,L?.fade?.reach??.5);let R=L?.material;I(`uBlobMat`,w(R?.frost??0),Math.max(0,R?.blur??0)/_,Math.max(.05,R?.bendCurve??1.6),.35*Math.max(.05,R?.bendDepth??1)),I(`uBlobLine`,Math.max(0,R?.borderWidth??0)/_,w(R?.borderAlpha??0),+!!R,w(R?.borderShade??1));let z=R?.color??u.color;I(`uBlobLook`,z[0],z[1],z[2],Math.max(0,R?.saturation??u.tune?.saturation??1)),I(`uBevel`,Math.max(u.bevel,2));let B=u.tune??{};I(`uRim`,.55*u.strength*(B.rim??1)),I(`uCaustic`,.08*u.strength*(B.caustic??1)),I(`uInner`,.1*u.strength*(B.inner??1)),I(`uTopRefl`,.3*u.strength*(B.reflection??1)),I(`uTopBase`,.02*u.strength*(B.reflection??1)),I(`uRimWidth`,Math.max(.05,B.rimWidth??1)),I(`uFresnel`,.02*(B.fresnel??1));let Le=u.reflection?w(u.reflection.height*r.reach,r.reachMin,Math.max(r.reachMin,r.reachMax)):0,Re=Math.max(.01,r.depth)*Math.max(1,Math.min(u.hx,u.hy,Le||1/0))/_;I(`uMirror`,w(r.line)*re,r.band*re,Re,w(r.dim)),I(`uSoft`,Math.max(0,r.soft)*Le/_);let ze=Math.max(r.near+r.mid+r.far,.001);I(`uSeen`,r.near/ze,r.mid/ze,r.far/ze,Math.max(0,r.gain)),I(`uBounce`,Math.max(0,r.bounce),w(r.tint)*ne),I(`uFall`,Math.max(.05,r.fall)),I(`uUnder`,Math.max(0,r.under),Math.max(r.under+.001,r.underFull)),I(`uBendCurve`,Math.max(.05,B.bendCurve??1.6)),I(`uEdgeBand`,.35*Math.max(.05,B.bendDepth??1)),I(`uSaturation`,Math.max(0,B.saturation??1)),I(`uFrostEdge`,Math.max(.05,B.frostEdge??1)),I(`uShadow`,u.shadow*u.strength),I(`uShadowSoft`,u.shadowSoftness),I(`uShadowOffset`,u.shadowOffset),I(`uShadowFlush`,+!!u.shadowFlush),I(`uSurface`,...u.surface),I(`uColor`,...u.color),I(`uEdgeClear`,u.edgeClear),I(`uBorder`,...u.border??u.color);let Be=u.outline&&u.outline.alpha>0?Math.max(0,u.outline.width):0;I(`uBorderWidth`,u.border?(Math.max(0,u.borderWidth??1)+Be)/_:0),I(`uOutline`,...u.outline?.color??u.color,Be?w(u.outline.alpha):0),I(`uOutlineWidth`,Be/_),I(`uBorderAlpha`,w(u.borderAlpha??1));let{aim:Ge,mix:Ke}=Qe(u);I(`uLightDir`,Math.cos(Ge),Math.sin(Ge)),I(`uLightMix`,Ke);let G=u.glow??Je(e);I(`uGlow`,(G?.x??0)/_,(G?.y??0)/_,(G?.r??0)/_,Math.max(0,G?.amount??0)),I(`uGlowHalo`,G?.halo?G.halo.around===`blob`&&L?2:1:0,w(G?.halo?.amount??0)),I(`uGlowBlob`,w(G?.blob??1));let K=U.get(e),q=u.lightOf&&u.lightOf!==e?U.get(u.lightOf):void 0;if(q)K={...q,x:q.x+q.sx-q.bodyX-u.screenX,y:q.y+q.sy-u.screenY};else if(c.on&&u.pointerLight!==!1){if(!K){let t=W(e);K={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!t&&getComputedStyle(t).pointerEvents===`none`,sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},U.set(e,K)}K.sx=u.screenX+u.bodyX,K.sy=u.screenY,K.hx=u.hx,K.hy=u.hy,K.bodyX=u.bodyX,K.blob=L?{x:L.x,y:L.y,hx:L.hx,hy:L.hy}:null;let t=K.press||H.id!==-1&&Ue(e,K)&&We(e);t!==K.press&&(Ve=!0,t&&(K.x=H.x-u.screenX,K.y=H.y-u.screenY,K.onBlob=He(K)&&(Math.abs(H.x-K.sx)>K.hx||Math.abs(H.y-K.sy)>K.hy))),K.press=t}let qe=K?$e(K,u):null;qe?I(`uLight`,qe[0]/_,qe[1]/_,qe[2]/_,qe[3]):I(`uLight`,0,0,1,0);let J=e.button===!0&&d.on?Z.get(e):void 0,Ye=J?Math.min(4,J.length/nt):0;I(`uNearCount`,Ye),Ye&&I(`uNearFade`,Math.max(.01,d.lightFade));for(let e=0;e<Ye;e++){let t=et[e];for(let n=0;n<t.length;n++){let r=e*nt+n*4;I(t[n],J[r],J[r+1],J[r+2],J[r+3])}I(tt[e],J[e*nt+nt-2],J[e*nt+nt-1])}if(y&&f.sent.length===F.length&&F.every((e,t)=>e===f.sent[t]))return;f.sent=F.slice(),(o.width<h||o.height<g)&&(o.width=Math.max(o.width,h),o.height=Math.max(o.height,g)),s.viewport(0,0,h,g),s.activeTexture(s.TEXTURE0),b&&ee?b.held=te(b.back,ee.back.canvas,!0,C):s.bindTexture(s.TEXTURE_2D,b?.back.tex??Te.back),s.activeTexture(s.TEXTURE1),b&&ee?.front&&x?te(b.front,ee.front.canvas,!1):s.bindTexture(s.TEXTURE_2D,x&&b?.front.tex||Te.front),E&&oe?([E.pic,E.was]=[E.was,E.pic],s.activeTexture(s.TEXTURE5),te(E.next,O.canvas,!0)):E&&(s.activeTexture(E.since?s.TEXTURE5:s.TEXTURE2),te(E.since?E.next:E.pic,O.canvas,!0)),se?.since&&(ce>=1?xe(se):Se(se,ce,h,g)),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,se?.pic.tex||Te.back),Fe();let Xe=v&&!L?.material?Math.max(0,v.blur??0)*Math.min(1,Math.max(.05,B.frostEdge??1))*m:0,Y=Xe>=De.sigma&&4*u.hx*u.hy*m*m>=De.area?Math.min(De.most,Math.floor(Xe/De.texel)):0,Ze=Y>=2?Math.ceil(h/Y)+1:0,rt=Y>=2?Math.ceil(g/Y)+1:0;if(Y>=2&&Ae(Ze,rt)){let e=1/(Y*N.w),t=1/(Y*N.h);s.activeTexture(s.TEXTURE3),s.bindTexture(s.TEXTURE_2D,Te.front),s.bindFramebuffer(s.FRAMEBUFFER,N.fbo),s.invalidateFramebuffer(s.FRAMEBUFFER,[s.COLOR_ATTACHMENT0]),s.viewport(0,0,Ze,rt),s.uniform4f(Oe,1,Y,e,t),s.drawArrays(s.TRIANGLES,0,3),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,h,g),s.bindTexture(s.TEXTURE_2D,N.tex),s.uniform4f(Oe,2,Y,e,t),ke=2}else ke&&=(s.uniform4f(Oe,0,1,0,0),0);let X=mt(u,m,h,g,Ye,!!G?.halo);X&&(s.enable(s.SCISSOR_TEST),s.scissor(X.x,g-X.y-X.h,X.w,X.h)),s.drawArrays(s.TRIANGLES,0,3),e.ctx.clearRect(0,0,h,g),X?(s.disable(s.SCISSOR_TEST),e.ctx.drawImage(o,X.x,o.height-g+X.y,X.w,X.h,X.x,X.y,X.w,X.h)):e.ctx.drawImage(o,0,o.height-g,h,g,0,0,h,g),e.drawn?.()},gt=new Set,_t=e=>{let t=!1;for(let n of[...gt])n(e)?t=!0:gt.delete(n);return t},vt=!1,yt=0,bt=e=>{let t=yt?Math.min((e-yt)/1e3,1/30):1/60;yt=e,vt=_t(t),vt?requestAnimationFrame(bt):yt=0},xt=()=>{!vt&&gt.size&&(vt=!0,requestAnimationFrame(bt))},St=0,Ct=0,wt=e=>{if(St=0,z)return;let t=Ct?Math.min((e-Ct)/1e3,1/30):1/60;Ct=e;let n=R.matches,r=V.active&&!n?1:0,i=V.mix;V.mix+=(r-V.mix)*Math.min(1,t*6),Math.abs(V.mix-r)<.002&&(V.mix=r);let a=V.moved||V.mix!==i;V.moved=!1;let o=V.mix!==r;Ce=we||o,_t(t)&&(o=Ce=!0);let s=d.on;if(!s&&Z.size){for(let e of Z.keys())e.near=void 0,e.dirty=!0;Z.clear()}let c=[],l=!1,u=!1,f=at;at=!1;for(let e of L){let r=e.step(t,n),i=Ze(e,t,n),d=r||i,p=Ge(e,t,n),m=qe(e,t,n),h=p||m;(d||h)&&(o=Ce=!0);let g=s&&e.button===!0;g&&e.visible!==it.has(e)&&(f=!0);let _=he.delete(e);if(!e.visible)continue;let v=e.repaint===!0;if(e.around===`changed`){let t=k.get(e);t&&l?u=!0:(e.around=void 0,t&&(l=_=t.due=!0))}if(d||h||e.dirty||v||a||_){let t=!(d||h||e.dirty||v||a),n=e.dirty;e.dirty=!1,e.repaint=!1;let r=!(d||h||n||v);g?c.push({v:e,refresh:n,repaint:d||n||v,kept:t,lightOnly:r}):ht(e,n,d||n||v,void 0,t,r)}}if(s&&(c.length||f)){let e=new Map;for(let t of c)e.set(t.v,t.v.lens(t.refresh));let{changed:t,regrouped:n}=lt(e);for(let r of c)ht(r.v,r.refresh,r.repaint||n.has(r.v),e.get(r.v),r.kept,r.lightOnly&&!t.has(r.v)&&!n.has(r.v));for(let r of t)r.visible&&!c.some(e=>e.v===r)&&ht(r,!1,n.has(r),e.get(r))}if(Ve&&(o=!0),Ve=!1,o)for(let e of me)e.busy=!0;if(me.length=0,we=o,o)Q();else{St||(Ct=0);let e=!1;for(let[t,n]of k)n.busy&&(n.busy=!1,n.due=!0,n.at=0,t.repaint=!0,e=!0);e&&Q()}(he.size||u)&&Q()},Q=()=>{!St&&!z&&(St=requestAnimationFrame(wt))},Tt=()=>{for(let e of L)e.dirty=!0;Q()},$={at:0,timer:0,boxes:new Set,beside:new Set},Et=()=>{let e=120-(performance.now()-$.at);if(e>1){$.timer=window.setTimeout(Et,e);return}$.timer=0,$.boxes.clear();let t=!1;for(let e of $.beside)L.has(e)&&(e.around=`changed`,t=!0);$.beside.clear(),t&&Q()};window.addEventListener(`scroll`,e=>{let t=e.target instanceof Element?e.target:null;if(t&&k.size){if(!$.boxes.has(t)){$.boxes.add(t);let e;for(let[n,r]of k){if(!n.visible||!r.w||$.beside.has(n)||t.contains(n.canvas))continue;e??=t.getBoundingClientRect();let i=n.canvas.getBoundingClientRect();e.right>i.left-r.reach&&e.left<i.right+r.reach&&e.bottom>i.top-r.reach&&e.top<i.bottom+r.reach&&($.beside.add(n),n.around=`moving`)}}$.at=e.timeStamp,$.timer||=window.setTimeout(Et,120)}},{passive:!0,capture:!0}),window.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(V.x=e.clientX,V.y=e.clientY,V.active=!0,V.moved=!0,Q())},{passive:!0}),document.documentElement.addEventListener(`pointerleave`,()=>{V.active=!1,V.moved=!0,Q()}),window.addEventListener(`pointerdown`,e=>{if(!u.on||e.button!==0||R.matches||!(e.target instanceof Node)||m.has(e))return;let t=null,n=null;for(let r of L){let i=W(r);if(r.pull===!0&&i&&i.contains(e.target)&&!i.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)){if(J.get(r)?.by)return;(!n||n.contains(i))&&(t=r,n=i)}}if(!t||!n)return;let r=Ye(t);if(!r.moved){let e=getComputedStyle(n).translate;r.own=!e||e===`none`?null:e.split(` `)}let i=Xe(n,r);r.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:i.x,cy:i.y,lastX:i.x,lastY:i.y,size:Math.max(n.offsetWidth,n.offsetHeight)},r.driftX=r.driftY=0,t.held=!0,Q()},{passive:!0,capture:!0}),window.addEventListener(`pointermove`,e=>{for(let t of J.values())t.by?.id===e.pointerId&&(t.by.nowX=e.clientX,t.by.nowY=e.clientY,Q())},{passive:!0,capture:!0});let Dt=e=>{for(let[t,n]of J)n.by?.id===e.pointerId&&(Y(t,n),Q())};window.addEventListener(`pointerup`,Dt,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,Dt,{passive:!0,capture:!0});let Ot=()=>{V.moved=!0,Q()};window.addEventListener(`pointermove`,e=>{c.on&&e.pointerId===H.id&&(H.x=e.clientX,H.y=e.clientY,H.over=e.target,Ot())},{passive:!0,capture:!0}),window.addEventListener(`pointerdown`,e=>{c.on&&e.button===0&&!m.has(e)&&(H.x=e.clientX,H.y=e.clientY,H.over=e.target,H.id=e.pointerId,Ot())},{passive:!0,capture:!0});let kt=e=>{if(e.pointerId===H.id){H.id=-1;for(let e of U.values())e.press=!1;Ot()}};window.addEventListener(`pointerup`,kt,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,kt,{passive:!0,capture:!0}),window.addEventListener(`pointerdown`,e=>{if(e.button!==0||m.has(e)||!(e.target instanceof Node))return;let t=e.target instanceof Element?e.target.closest(Ke):null,n=t&&!t.matches(`[data-disabled], [aria-disabled="true"]`)?t:null,r=null,i=null;for(let t of L){let a=W(t);a&&!a.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)&&((t.button===!0?!(t.pressArea??a).contains(e.target):!n||t.choices===!1||!t.visible||!a.contains(n))||(!i||i.contains(a))&&(r=t,i=a))}let a=r&&q(r,e.clientX,e.clientY,r.button===!0?void 0:n??void 0);a&&(a.by=e.pointerId)},{passive:!0,capture:!0});let At=e=>{for(let t of G.values())t.by===e.pointerId&&(t.by=-1,Q())};window.addEventListener(`pointerup`,At,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,At,{passive:!0,capture:!0});let jt=e=>{if(e.key!==` `&&e.key!==`Enter`)return;let t=e.type===`keydown`;if(t&&e.repeat)return;if(!t){for(let e of G.values())e.key=!1;return Q()}let n=document.activeElement;if(!n)return;let r=n.closest(Ke),i=r&&!r.matches(`[data-disabled], [aria-disabled="true"]`)?r:null,a=null,o=null;for(let e of L){let t=W(e);if(t&&!t.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)){if(e.button===!0){if(!n.contains(e.canvas))continue;let t=q(e);t&&(t.key=!0)}else i&&e.choices!==!1&&e.visible&&t.contains(i)&&(!o||o.contains(t))&&(a=e,o=t)}}if(a&&i){let e=i.getBoundingClientRect(),t=q(a,e.left+e.width/2,e.top+e.height/2,i);t&&(t.key=!0)}Q()};window.addEventListener(`keydown`,jt,!0),window.addEventListener(`keyup`,jt,!0),window.addEventListener(`focusout`,()=>{for(let e of G.values())e.key=!1;Q()},!0);let Mt=e=>{if(e.key!==` `&&e.key!==`Enter`)return;let t=e.type===`keydown`;if(t&&(!c.on||e.repeat))return;let n=document.activeElement;for(let[e,r]of U){let i=t&&!r.free&&!!n&&n.contains(e.canvas);i&&!r.key&&!r.press&&(r.x=r.bodyX,r.y=0),r.key=i}Q()};return window.addEventListener(`keydown`,Mt,!0),window.addEventListener(`keyup`,Mt,!0),window.addEventListener(`focusout`,()=>{for(let e of U.values())e.key=!1;Q()},!0),new MutationObserver(Tt).observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`data-theme`,`style`]}),new MutationObserver(Tt).observe(document.body,{attributes:!0,attributeFilter:[`data-theme`],subtree:!0}),window.matchMedia(`(prefers-color-scheme: dark)`).addEventListener(`change`,Tt),window.addEventListener(`resize`,Tt,{passive:!0}),o.addEventListener(`webglcontextlost`,()=>{z=!0;for(let e of L)e.lost(),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height);for(let[e,t]of J){let n=W(e);e.held=!1,n&&t.moved&&(n.style.translate=``),n&&t.scaled&&(n.style.scale=``)}J.clear(),xt(),D=void 0}),{add:e=>{L.add(e),at=!0,Q()},remove:e=>{L.delete(e),U.delete(e),G.delete(e),e.button===!0&&(at=!0,Q()),Z.delete(e),it.delete(e),e.near=void 0;let t=J.get(e);if(t){J.delete(e),e.held=!1;let n=W(e);n&&t.moved&&(n.style.translate=``),n&&t.scaled&&(n.style.scale=``)}let n=k.get(e);n&&(k.delete(e),he.delete(e),clearTimeout(n.timer),s.deleteTexture(n.pic.tex),s.deleteTexture(n.was.tex),s.deleteTexture(n.next.tex));let r=pe.get(e);r&&(pe.delete(e),s.deleteTexture(r.back.tex),s.deleteTexture(r.front.tex))},wake:Q,light:(e,t)=>{e.button===!0||t?.press?q(e,void 0,void 0,void 0,t?.on,t?.press===!0&&e.button!==!0,t?.brief):q(e,void 0,void 0,t?.on??W(e)??void 0,void 0,!1,t?.brief)},lit:e=>(G.get(e)?.glow.x??0)>.004||(U.get(e)?.glow.x??0)>.004,drive:e=>(gt.add(e),z?xt():Q(),()=>void gt.delete(e)),resolveColor:Be}}var D;function ue(){return typeof window>`u`?null:(D===void 0&&(D=le()),D)}export{ne as C,e as D,y as E,ie as S,E as T,f as _,x as a,re as b,te as c,s as d,u as f,w as g,b as h,i,S as l,l as m,d as n,m as o,h as p,n as r,c as s,p as t,o as u,ue as v,t as w,v as x,C as y};