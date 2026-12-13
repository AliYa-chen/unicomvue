function e(e,t,{omega:n,zeta:r},i){let a=e.x-t;if(r>.9995){let r=e.v+n*a,o=Math.exp(-n*i);e.x=t+(a+r*i)*o,e.v=(e.v-n*r*i)*o}else{let o=n*Math.sqrt(1-r*r),s=(e.v+r*n*a)/o,c=Math.exp(-r*n*i),l=Math.cos(o*i),u=Math.sin(o*i),d=(a*l+s*u)*c;e.x=t+d,e.v=c*o*(s*l-a*u)-r*n*d}let o=Math.max(1,Math.abs(t)),s=Math.abs(e.x-t)<5e-4*o&&Math.abs(e.v)<.005*o;return s&&(e.x=t,e.v=0),!s}var t={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},n={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},r={...t,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},i={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},a={...t,stack:3.5,hold:.5},o={...r,stack:a.stack,hold:a.hold},s={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},c={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},l={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},u={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function d(e){return u.on?Math.min(Math.max(u.reach*e,u.reachMin),Math.max(u.reachMin,u.reachMax)):0}var f={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},p=new WeakSet,m={stretch:{open:2.12,close:1.12},morph:{open:3.4,close:2.08},menu:{open:.4,close:.27}},h=`default`,g=new Set;function _(e){return g.add(e),()=>void g.delete(e)}var v=e=>e??h,y=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function b(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var x={weight:6,openSpeed:11,openDamping:1,closeSpeed:26,detachAt:.1,snapSpeed:5.6,neckSoftness:50,neckPull:11,kick:6,recoilSpeed:4,recoilDamping:1,triggerJolt:0,panelJolt:0,triggerSag:6,itemsAt:.85,itemsGap:.06,itemsFade:.22,smallNeckSoftness:14,smallEdgeFade:1,smallEdgeReach:.5,smallNeck:.6,smallNeckWide:1.2},S={openSpeed:30,openDamping:1,crossSpeed:16,crossDamping:.58,pinch:0,calmSpeed:12,closePace:1.7,labelOut:.02,contentFade:.75,labelBlur:0,contentBlur:5.5,zoom:1,gooey:0,softness:40,seed:1,cornersFrom:.3,weight:8,kick:8,swingSpeed:17.5,swingDamping:.6,throw:80,openDelay:.1,drop:60,dropDelay:.2,dropSpeed:9,dropDamping:1,closeDelay:0,closeSoft:1,closeSpeed:14,closeFade:.12,closeGlowReach:1,closeKick:1,frostFrom:0,frostTo:.05},ee={open:.94,openBounce:.18,close:.56,closeBounce:.1,reach:.43,reachBounce:.47,size:.33,sizeBounce:0,reachAcross:.54,reachAcrossBounce:.28,sizeAcross:.58,sizeAcrossBounce:.2,round:.5,roundFrom:.55,roundUntil:.85,labelFrom:.01,labelTo:.12,labelBlur:3,contentFrom:.3,contentTo:.7,closeFade:.12,contentBlur:8,contentZoom:.22,contentZoomFrom:.45,frostFrom:0,frostTo:.3},C=(e,t,n)=>e+(t-e)*n,w=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),te=(e,t,n)=>{let r=w((n-e)/(t-e));return r*r*(3-2*r)},ne=(e,t,n)=>[C(e[0],t[0],n),C(e[1],t[1],n),C(e[2],t[2],n)],re=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,T=e=>!!e&&e!==`transparent`&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function E(e){for(let t=e;t;t=t.parentElement){let e=getComputedStyle(t).backgroundColor;if(T(e))return e}return getComputedStyle(document.documentElement).colorScheme.includes(`dark`)?`black`:`white`}var ie=[`uDrops[0]`,`uDrops[1]`,`uDrops[2]`,`uDrops[3]`],D=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,ae=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,oe=`#version 300 es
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
`;function se(){let a=document.createElement(`canvas`),o=a.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!o)return null;let c=(e,t)=>{let n=o.createShader(e);return n?(o.shaderSource(n,t),o.compileShader(n),n):null},f=c(o.VERTEX_SHADER,D),m=c(o.FRAGMENT_SHADER,oe),h=o.createProgram();if(!f||!m||!h)return null;if(o.attachShader(h,f),o.attachShader(h,m),o.linkProgram(h),!o.getProgramParameter(h,o.LINK_STATUS)){for(let e of[f,m])o.getShaderParameter(e,o.COMPILE_STATUS)||console.warn(`[liquid-glass] shader failed to compile`,o.getShaderInfoLog(e));return null}o.useProgram(h),o.bindBuffer(o.ARRAY_BUFFER,o.createBuffer()),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW);let g=o.getAttribLocation(h,`a`);o.enableVertexAttribArray(g),o.vertexAttribPointer(g,2,o.FLOAT,!1,0,0);let _=()=>{let e=document.createElement(`canvas`);return{canvas:e,ctx:e.getContext(`2d`)}},v=e=>{o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,e?o.LINEAR_MIPMAP_LINEAR:o.LINEAR)},y=e=>{let t=o.createTexture();return o.bindTexture(o.TEXTURE_2D,t),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,new Uint8Array(4)),v(e),e&&o.generateMipmap(o.TEXTURE_2D),t},x=_(),S=(e,t,n,r)=>e.tex&&e.w===t&&e.h===n?(o.bindTexture(o.TEXTURE_2D,e.tex),!1):(e.tex&&o.deleteTexture(e.tex),e.tex=o.createTexture(),o.bindTexture(o.TEXTURE_2D,e.tex),v(r),o.texStorage2D(o.TEXTURE_2D,r?Math.floor(Math.log2(Math.max(t,n)))+1:1,o.RGBA8,t,n),e.w=t,e.h=n,!0),ee=(e,t,n,r)=>{let i=t.width,a=t.height;if(S(e,i,a,n)&&(r=null),r&&x.ctx){let e=Math.min(i,Math.max(x.canvas.width,r.w)),n=Math.min(a,Math.max(x.canvas.height,r.h));(x.canvas.width!==e||x.canvas.height!==n)&&(x.canvas.width=e,x.canvas.height=n),r={x:Math.min(r.x,i-e),y:Math.min(r.y,a-n),w:e,h:n};let s=x.ctx;s.globalCompositeOperation=`copy`,s.imageSmoothingEnabled=!1,s.drawImage(t,r.x,r.y,r.w,r.h,0,0,r.w,r.h),o.texSubImage2D(o.TEXTURE_2D,0,r.x,a-r.y-r.h,o.RGBA,o.UNSIGNED_BYTE,x.canvas)}else r=null,o.texSubImage2D(o.TEXTURE_2D,0,0,0,o.RGBA,o.UNSIGNED_BYTE,t);return n&&o.generateMipmap(o.TEXTURE_2D),r??null},ne=_(),re=_();if(!ne.ctx||!re.ctx)return null;let T=new Map,E=0,se=(e,t)=>{let n=_();return n.canvas.width=e,n.canvas.height=t,n},le=(e,t,n,r)=>{let i=`${e}x${t}|${n}x${r}`,a=T.get(i);if(!a){if(T.size>=12){let e=``,t=1/0;for(let[n,r]of T)r.used<t&&([e,t]=[n,r.used]);let n=T.get(e);for(let e of n?[n.back,n.front]:[])e&&(e.canvas.width=e.canvas.height=0);T.delete(e)}T.set(i,a={back:se(e,t),front:null,used:0})}return n&&!a.front&&(a.front=se(n,r)),a.used=++E,a},O={most:2},ue=(e,t)=>{let n=e.refraction;if(!n||e.blob?.material||w(n.blurMix??1)<1)return 0;let r=Math.max(0,n.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*t;return r>0?w(Math.floor(Math.log2(r*.8)-.5),0,O.most):0},de=new Map,k=_();if(!k.ctx)return null;let fe=[],A=new Map,j=.5,pe=new Set,me=.25,he=document.createElement(`canvas`),M=he.getContext(`2d`,{willReadFrequently:!0}),ge=e=>{if(!M)return null;let t=Math.max(1,Math.round(e.width*me)),n=Math.max(1,Math.round(e.height*me));return(he.width<t||he.height<n)&&(he.width=Math.max(he.width,t),he.height=Math.max(he.height,n)),M.globalCompositeOperation=`copy`,M.imageSmoothingQuality=`high`,M.drawImage(e,0,0,e.width,e.height,0,0,t,n),M.getImageData(0,0,t,n).data},_e=(e,t)=>{if(e.length!==t.length)return!0;for(let n=0;n<e.length;n++)if(Math.abs(e[n]-t[n])>2)return!0;return!1},ve,ye=()=>{if(ve!==void 0)return ve;ve=null;let e=c(o.FRAGMENT_SHADER,ae),t=o.createProgram(),n=o.createFramebuffer();return!e||!t||!n||(o.attachShader(t,f),o.attachShader(t,e),o.bindAttribLocation(t,g,`a`),o.linkProgram(t),!o.getProgramParameter(t,o.LINK_STATUS))?null:(o.useProgram(t),o.uniform1i(o.getUniformLocation(t,`uWas`),4),o.uniform1i(o.getUniformLocation(t,`uNext`),5),o.useProgram(h),ve={program:t,at:o.getUniformLocation(t,`uMix`),fbo:n,sure:!1})},be=e=>{[e.pic,e.next]=[e.next,e.pic],e.since=0},xe=(e,t,n,r)=>{let i=ye();if(!i)return be(e);if(o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,e.was.tex),o.activeTexture(o.TEXTURE5),o.bindTexture(o.TEXTURE_2D,e.next.tex),o.activeTexture(o.TEXTURE2),S(e.pic,e.w,e.h,!0),o.bindFramebuffer(o.FRAMEBUFFER,i.fbo),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,e.pic.tex,0),!i.sure&&(i.sure=!0,o.checkFramebufferStatus(o.FRAMEBUFFER)!==o.FRAMEBUFFER_COMPLETE))return o.bindFramebuffer(o.FRAMEBUFFER,null),ve=null,be(e);o.viewport(0,0,e.w,e.h),o.useProgram(i.program),o.uniform4f(i.at,e.dx,e.dy,t,0),o.drawArrays(o.TRIANGLES,0,3),o.bindFramebuffer(o.FRAMEBUFFER,null),o.useProgram(h),o.viewport(0,0,n,r),o.generateMipmap(o.TEXTURE_2D)},Se=!1,Ce=!1,we={back:y(!0),front:y(!1)};o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,we.front),o.activeTexture(o.TEXTURE0);let Te={reach:48,after:600};o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!0),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),o.uniform1i(o.getUniformLocation(h,`uBack`),0),o.uniform1i(o.getUniformLocation(h,`uFront`),1),o.uniform1i(o.getUniformLocation(h,`uAround`),2);let Ee={area:15e4,sigma:5,texel:2.5,most:3};o.uniform1i(o.getUniformLocation(h,`uFrostPic`),3);let De=o.getUniformLocation(h,`uFrostPass`),Oe=0,N={tex:null,fbo:null,w:0,h:0,broken:!1},ke=(e,t)=>{if(N.broken)return!1;if(N.tex&&N.w>=e&&N.h>=t)return!0;let n=Math.max(N.w,e),r=Math.max(N.h,t);return N.tex&&o.deleteTexture(N.tex),N.tex=o.createTexture(),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,N.tex),v(!1),o.texStorage2D(o.TEXTURE_2D,1,o.RGBA8,n,r),N.fbo??=o.createFramebuffer(),o.bindFramebuffer(o.FRAMEBUFFER,N.fbo),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,N.tex,0),N.broken=o.checkFramebufferStatus(o.FRAMEBUFFER)!==o.FRAMEBUFFER_COMPLETE,o.bindFramebuffer(o.FRAMEBUFFER,null),N.w=n,N.h=r,!N.broken},Ae=new Map,je=e=>(Ae.has(e)||Ae.set(e,o.getUniformLocation(h,e)),Ae.get(e)??null),P=[],Me=[],Ne=[],F=(e,t,n,r,i)=>{Me.push(e),Ne.push(n===void 0?1:r===void 0?2:i===void 0?3:4),P.push(t,n??0,r??0,i??0)},Pe=new Map,Fe=()=>{for(let e=0;e<Me.length;e++){let t=e*4,n=P[t],r=P[t+1],i=P[t+2],a=P[t+3],s=Pe.get(Me[e]);if(s&&s[0]===n&&s[1]===r&&s[2]===i&&s[3]===a)continue;s?[s[0],s[1],s[2],s[3]]=[n,r,i,a]:Pe.set(Me[e],s=[n,r,i,a]);let c=je(Me[e]);Ne[e]===1?o.uniform1f(c,n):Ne[e]===2?o.uniform2f(c,n,r):Ne[e]===3?o.uniform3f(c,n,r,i):o.uniform4f(c,n,r,i,a)}},Ie=new WeakMap,I=new Set,L=window.matchMedia(`(prefers-reduced-motion: reduce)`),R=!1,Le=document.createElement(`canvas`);Le.width=Le.height=1;let z=Le.getContext(`2d`,{willReadFrequently:!0}),Re=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ze=new Map,Be=e=>{if(!z)return[1,1,1,1];let t=Re.test(e)&&!/currentcolor/i.test(e),n=t?ze.get(e):void 0;if(n)return[n[0],n[1],n[2],n[3]];let r=document.createElement(`span`);r.style.color=e,document.body.appendChild(r);let i=getComputedStyle(r).color;r.remove(),z.clearRect(0,0,1,1),z.fillStyle=i,z.fillRect(0,0,1,1);let[a,o,s,c]=z.getImageData(0,0,1,1).data;return t&&(ze.size>400&&ze.clear(),ze.set(e,[a/255,o/255,s/255,c/255])),[a/255,o/255,s/255,c/255]},B={x:0,y:0,active:!1,moved:!1,mix:0},V={x:0,y:0,over:null,id:-1},H=new Map,Ve=!1,U=e=>e.canvas.parentElement,He=e=>!!e.blob&&Math.abs(V.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(V.y-(e.sy+e.blob.y))<=e.blob.hy,Ue=(e,t)=>{if((Math.abs(V.x-t.sx)>t.hx||Math.abs(V.y-t.sy)>t.hy)&&!He(t))return!1;if(t.free)return!0;let n=U(e);return!!n&&V.over instanceof Node&&n.contains(V.over)&&!n.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)},We=e=>{let t=U(e);for(let[n,r]of H){let i=U(n);if(n!==e&&!r.free&&n.visible&&t&&i&&i!==t&&t.contains(i)&&Ue(n,r))return!1}return!0},Ge=(t,n,r)=>{let i=H.get(t);if(!i)return!1;let a=i.press||i.key,o=s.on&&a?s.press:0;if(r){let e=i.glow.x!==o;return i.glow.x=o,i.glow.v=0,e}return e(i.glow,o,a?{omega:2*Math.PI/Math.max(s.rise,.01),zeta:w(1-s.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(s.fade,.01),zeta:1},n)},Ke=`:is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])`,W=new Map,G=(e,n=!1)=>{if(n)return{...G(e),...i};if(e<=0)return t;if(e>=1)return r;let a={...t};for(let n of Object.keys(a))a[n]=C(t[n],r[n],e);return a},K=(e,t,n,r,i,a=!1,o=!1)=>{let s=U(e);if(!s)return null;let c=W.get(e);c||W.set(e,c={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let l=s.getBoundingClientRect();c.glow.x<.08&&(c.spread.x=c.spread.v=0),c.x=t===void 0?0:w(t-(l.left+l.width/2),-l.width/2,l.width/2),c.y=n===void 0?0:w(n-(l.top+l.height/2),-l.height/2,l.height/2),c.choice=!!r,c.halo=a,c.brief=o,c.height=(r??i??s).offsetHeight,c.small=r?0:1-te(2,2.4,(i??s).offsetWidth/Math.max(c.height,1));let u=G(c.small,c.brief);return c.level=Math.min(Math.max(c.glow.x,0)+(r?u.select:1),u.stack),c.hold=u.hold,Q(),c},qe=(t,n,r)=>{let i=W.get(t);if(!i)return!1;if(r){let e=i.glow.x!==0;return i.glow.x=i.glow.v=i.spread.x=i.spread.v=i.hold=0,e}let a=i.by!==-1||i.key||i.hold>0,o=i.hold>0;i.hold=Math.max(0,i.hold-n);let s=G(i.small,i.brief),c=e(i.glow,a?i.level:0,{omega:a?s.riseSpeed:s.fadeSpeed,zeta:1},n),l=e(i.spread,a||i.glow.x>.004?1:0,{omega:s.spreadSpeed,zeta:1},n);return o||c||l&&i.glow.x>.004},Je=e=>{let t=W.get(e);if(!t||t.glow.x<=.004)return;let n=G(t.small,t.brief),r=Math.max(.5,e.grow??1),i=w(t.spread.x),a=t.choice?n.selectReach+n.selectSpread*i:n.reach+n.spread*i;return{x:t.x/r,y:t.y/r,r:t.height*a,amount:Math.max(0,t.glow.x)*n.amount,blob:1,halo:t.halo?{around:`body`,amount:n.halo}:void 0}},q=new Map,J=e=>{let t=q.get(e);return t||q.set(e,t={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:``,scaled:``}),t},Ye=(e,t)=>{let n=e.getBoundingClientRect();return{x:n.left+n.width/2-t.x.x,y:n.top+n.height/2-t.y.x}},Xe=(e,t)=>{t.by=null,e.held=!1},Y=(t,n,r)=>{let i=q.get(t);if(!i&&t.grow===void 0)return!1;let a=U(t);if(!a)return!1;let o=i??J(t);o.by&&(t.pull!==!0||!l.on)&&Xe(t,o);let s=1,c=1,u=!1;if(r)o.x.x=o.x.v=o.y.x=o.y.v=o.driftX=o.driftY=0;else if(o.by||o.x.x!==0||o.y.x!==0||o.x.v!==0||o.y.v!==0||o.driftX!==0||o.driftY!==0){let t=Math.max(a.offsetWidth,1),r=Math.max(a.offsetHeight,1),i=Math.max(t,r),d=i<=l.smallUntil,f=0,p=0,m=o.by;if(m){let e=Ye(a,o),s=d?m.nowX-m.x-(e.x-m.cx):m.nowX-w(m.nowX,e.x-t/2,e.x+t/2),c=d?m.nowY-m.y-(e.y-m.cy):m.nowY-w(m.nowY,e.y-r/2,e.y+r/2),u=d?l.smallReach+l.smallReachPerPx*i:Math.min(l.reachMax,l.reach+l.reachPerPx*i);f=b(s,u,l.resistance),p=b(c,u,l.resistance),n>0&&(o.driftX+=((e.x-m.lastX)/n-o.driftX)*Math.min(1,n*l.driftIn),o.driftY+=((e.y-m.lastY)/n-o.driftY)*Math.min(1,n*l.driftIn)),m.lastX=e.x,m.lastY=e.y}else o.driftX=Math.abs(o.driftX)<1?0:o.driftX*Math.exp(-n*l.driftOut),o.driftY=Math.abs(o.driftY)<1?0:o.driftY*Math.exp(-n*l.driftOut);let h=m?{omega:2*Math.PI/(l.follow+l.followPerPx*m.size),zeta:1}:{omega:2*Math.PI/l.release,zeta:1-l.releaseBounce},g=e(o.x,f,h,n),_=e(o.y,p,h,n),v=d?l.smallStretchMax:l.stretchMax,y=(e,t,n)=>Math.min(v,l.stretch*Math.abs(e.x)/t+l.stretchPerSpeed*Math.abs(e.v)+l.stretchPerDrift*Math.abs(n)),x=y(o.x,t,o.driftX),S=y(o.y,r,o.driftY);s=(1+x)/Math.sqrt(1+S),c=(1+S)/Math.sqrt(1+x),u=!!m||g||_||o.driftX!==0||o.driftY!==0}let d=Math.abs(o.x.x)>.01||Math.abs(o.y.x)>.01,f=`${o.x.x.toFixed(3)}px`,p=`${o.y.x.toFixed(3)}px`,m=d?o.own?`calc(${o.own[0]} + ${f}) calc(${o.own[1]??`0px`} + ${p})`:`${f} ${p}`:``,h=t.grow??1,g=Math.abs(s-1)<1e-4&&Math.abs(c-1)<1e-4,_=g?h===1?``:h.toFixed(4):`${(h*s).toFixed(5)} ${(h*c).toFixed(5)}`;(m!==o.moved||_!==o.scaled)&&(u=!0),m!==o.moved&&(a.style.translate=o.moved=m),_!==o.scaled&&(a.style.scale=o.scaled=_);let v=t.pulled??={x:0,y:0,sx:1,sy:1};return v.x=d?o.x.x:0,v.y=d?o.y.x:0,v.sx=g?1:s,v.sy=g?1:c,u},Ze=e=>{let t=B.x-e.screenX,n=B.y-e.screenY,r=Math.hypot(t,n),i=e.cursorLight?B.mix:0;return{aim:i>0&&r>.5?Math.round(360/Math.PI*Math.atan2(n,t))*Math.PI/360:-Math.PI/2,mix:i}},Qe=(e,t)=>{let n=s.on&&t.pointerLight!==!1?w(e.glow.x):0;if(n<=0)return null;let r=.2126*t.surface[0]+.7152*t.surface[1]+.0722*t.surface[2],i=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(t.hx,t.hy),a=w(s.size*2*i,s.sizeMin,Math.max(s.sizeMin,s.sizeMax));return[e.x,e.y,a,n*w(C(s.strengthDark,s.strength,te(.25,.6,r)))]},$e=Array.from({length:4},(e,t)=>[`uNear`,`uNearShape`,`uNearTint`,`uNearLine`,`uNearLook`,`uNearShade`,`uNearMirror`,`uNearGlow`,`uNearLight`].map(e=>`${e}[${t}]`)),et=Array.from({length:4},(e,t)=>`uNearPair[${t}]`),tt=$e[0].length*4+2,nt=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*w((1-e.refraction.frost)/.4):0,rt=e=>{let t=e.reflection?w(e.reflection.height*n.reach,n.reachMin,Math.max(n.reachMin,n.reachMax)):0;return{deep:Math.max(.01,n.depth)*Math.max(1,Math.min(e.hx,e.hy,t||1/0)),reach:nt(e)>0&&e.reflection?t:0,soft:Math.max(0,n.soft)*t}},X=new Map,Z=new Set,it=!1,at=(e,t)=>{let n=U(e);if(!n||!t||t.width<2||t.height<2)return null;let r=t.scale&&t.scale>0?t.scale:1,i=Math.max(0,Math.min(t.radius,t.hx-.5,t.hy-.5)),a=t.refraction?(t.band??0)*t.unit:0;return{v:e,m:t,host:n,g:r,sx:t.screenX,sy:t.screenY,x:t.screenX+t.bodyX*r,y:t.screenY,hx:Math.max(t.hx,.5*t.unit)*r,hy:Math.max(t.hy,.5*t.unit)*r,r:i*r,fr:Math.min(Math.max(i,a),Math.max(0,Math.min(t.hx,t.hy)-.5))*r,rest:120*t.unit*r,du:t.unit*r}},ot=e=>Number.parseInt(getComputedStyle(e).zIndex)||0,st=(e,t,n,r,i)=>{let a=1/e.du,o=t.m,s=o.refraction,c=o.border?Math.max(0,o.borderWidth??1):0,l=o.border??o.color;i.push((t.x-e.sx)*a,(t.y-e.sy)*a,t.hx*a,t.hy*a),i.push(t.r*a,t.fr*a,Math.max(n*a,.001),Math.max(o.bevel,2)*t.du*a),i.push(o.color[0],o.color[1],o.color[2],s?w(s.frost):0),i.push(l[0],l[1],l[2],c>0?w(o.borderAlpha??1):0),i.push((s?.refract??0)*t.du*a,+!!s,c*t.g*a,Ze(o).aim),i.push(o.shadow*o.strength,o.shadowSoftness*t.du*a,o.shadowOffset*t.du*a,t.du*a);let u=rt(o),d=nt(e.m);i.push(u.deep*t.g*a,u.reach*t.g*a,u.soft*t.g*a,d>0?nt(o)/d:0);let f=o.glow??Je(t.v);f?i.push((t.sx+f.x*t.g-e.sx)*a,(t.sy+f.y*t.g-e.sy)*a,f.r*t.g*a,Math.max(0,f.amount)):i.push(0,0,1,0);let p=H.get(t.v),m=p?Qe(p,o):null;m?i.push((t.sx+m[0]*t.g-e.sx)*a,(t.sy+m[1]*t.g-e.sy)*a,m[2]*t.g*a,m[3]):i.push(0,0,1,0);let[h,g]=[ot(e.host),ot(t.host)];i.push((h===g?e.host.compareDocumentPosition(t.host)&Node.DOCUMENT_POSITION_FOLLOWING:g>h)?1:0,r)},ct=e=>{let t=[],n=new Set;for(let r of I){if(r.button!==!0||!r.visible)continue;n.add(r);let i=e.get(r);i===void 0&&e.set(r,i=r.lens(!1));let a=at(r,i);a&&t.push(a)}Z=n;let r=new Set,i=new Set,a=new Set;for(let e of t){let n=[];for(let r of t){if(r===e||e.host.contains(r.host)||r.host.contains(e.host))continue;let t=d(Math.min(e.rest,r.rest));if(t<=0)continue;let i=Math.max(Math.abs(r.x-e.x)-e.hx-r.hx,Math.abs(r.y-e.y)-e.hy-r.hy),a=t*(1-te(.5,1,i/t));a>.05&&n.push({b:r,gap:i,k:a,join:(1-te(t/4,t/2,i))*w(u.light)})}n.sort((e,t)=>e.gap-t.gap);let o=[],s=[];for(let{b:t,k:r,join:i}of n.slice(0,4))st(e,t,r,i,o),s.push(t.host);let c=X.get(e.v);((c?.length??0)!==o.length||o.some((e,t)=>e!==c[t]))&&r.add(e.v),o.length?(X.set(e.v,o),a.add(e.v)):X.delete(e.v);let l=e.v.near??[];(l.length!==s.length||s.some(e=>!l.includes(e)))&&(e.v.near=s.length?s:void 0,i.add(e.v))}for(let e of[...X.keys()])a.has(e)||(X.delete(e),r.add(e));return{changed:r,regrouped:i}},lt={grain:32,most:.85},ut=(e,t,n,r,i,a)=>{let o=t.refraction;if(!o?.part||a||(o.blur??0)>0||(o.radial??0)>0||o.bezel&&o.bezel.depth>0||o.magnify<=-1||t.blob||t.droplet&&t.droplet.r>0||t.droplets?.length||e.button===!0&&u.on&&X.get(e)?.length)return null;let s=t.unit,c=o.magnify>=0?1:1/(1+o.magnify),l=Math.max(t.hx,s/2)+2,d=Math.max(t.hy,s/2)+2,f=Math.abs(o.refract)*(1+.35*Math.abs(o.dispersion))*s,p=Math.max(o.blurCenter,o.blurEdge)+Math.log2(Math.max(s*n/2.27,.001)),m=2**(Math.ceil(Math.max(p,0))+2)+4,h=(e,t,r)=>{let i=Math.max(0,Math.floor(w(e*n,0,r)-m)),a=Math.min(r,Math.ceil(w(t*n,0,r)+m)),o=Math.min(r,Math.ceil((a-i)/lt.grain)*lt.grain);return[Math.max(0,Math.min(i,r-o)),o]},[g,_]=h(t.cx+Math.min(0,c*(t.bodyX-l))-f,t.cx+Math.max(0,c*(t.bodyX+l))+f,r),[v,y]=h(t.cy-c*d-f,t.cy+c*d+f,i);return _*y<lt.most*r*i?{x:g,y:v,w:_,h:y}:null},dt=(e,t)=>!e||!!t&&e.x<=t.x&&e.y<=t.y&&e.x+e.w>=t.x+t.w&&e.y+e.h>=t.y+t.h,ft={pad:3,most:.85},pt=(e,t,n,r,i,a)=>{if(i||a||e.blob||e.droplet&&e.droplet.r>0||e.droplets?.length)return null;let o=e.unit,s=Math.max(e.hx/o,.5),c=Math.max(e.hy/o,.5),l=s,u=c,d=c;if(e.shadow*e.strength>0){let t=e.shadowSoftness,n=e.shadowOffset;if(!(t>0)||!Number.isFinite(n))return null;l=s+1.5*t,u=c+Math.max(0,t-n,1.5*t-1.6*n),d=c+Math.max(0,t+n,1.5*t+1.6*n)}let f=o*t,p=(e.cx+e.bodyX)/o,m=e.cy/o,h=Math.max(0,Math.floor((p-l)*f)-ft.pad),g=Math.min(n,Math.ceil((p+l)*f)+ft.pad),_=Math.max(0,Math.floor((m-u)*f)-ft.pad),v=Math.min(r,Math.ceil((m+d)*f)+ft.pad);return g>h&&v>_&&(g-h)*(v-_)<ft.most*n*r?{x:h,y:_,w:g-h,h:v-_}:null},mt=(e,t,r,i,c=!1,l=!1)=>{let d=i===void 0?e.lens(t):i,f=Ie.get(e);if(f||Ie.set(e,f={sent:[],box:``}),!d||d.width<2||d.height<2){e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height),f.sent.length=0;return}let p=`${d.left}|${d.top}|${d.width}|${d.height}`;if(p!==f.box){f.box=p;let t=e.canvas.style;t.left=`${d.left}px`,t.top=`${d.top}px`,t.width=`${d.width}px`,t.height=`${d.height}px`}let m=Math.min(window.devicePixelRatio||1,2),h=Math.max(2,Math.round(d.width*m)),g=Math.max(2,Math.round(d.height*m));(e.canvas.width!==h||e.canvas.height!==g)&&(e.canvas.width=h,e.canvas.height=g,f.sent.length=0);let _=d.unit,v=d.refraction,y=!0,b,x,S=!!v&&v.paint.length>1,C=ue(d,m),te=v?.part?ut(e,d,m,h,g,C):null;if(v){b=de.get(e),b||de.set(e,b={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let t=performance.now(),n=b.w===h&&b.h===g&&b.skip===C,i=dt(b.held,te);B.active&&Math.abs(B.x-d.screenX)<=d.width/2+Te.reach&&Math.abs(B.y-d.screenY)<=d.height/2+Te.reach&&(b.near=t);let a=l&&t-b.near>Te.after;if(y=!r&&n&&i&&(c||a||t-b.at<120),!y){let e=C?Math.max(2,Math.ceil(h/2**C)):h,r=C?Math.max(2,Math.ceil(g/2**C)):g,a=le(e,r,S?h:0,S?g:0);a.back.ctx.setTransform(1,0,0,1,0,0),a.back.ctx.clearRect(0,0,e,r),C?a.back.ctx.setTransform(e/d.width,0,0,r/d.height,0,0):a.back.ctx.setTransform(m,0,0,m,0,0),S&&a.front&&(a.front.ctx.setTransform(1,0,0,1,0,0),a.front.ctx.clearRect(0,0,h,g),a.front.ctx.setTransform(m,0,0,m,0,0)),y=v.paint(a.back.ctx,(a.front??re).ctx)===!1&&n&&i,y||(x=a,b.w=h,b.h=g,b.skip=C,b.at=t)}}P.length=Me.length=Ne.length=0;let ne=v?w((1-v.frost)/.4):0,T=d.strength*Math.max(0,d.tune?.mirror??1)*ne,E=T>.001?d.reflection:void 0;if(t&&d.reflection&&!E){let t=A.get(e);t&&(t.due=!0)}let D,ae=!1,oe,se=-1;if(E){let i=A.get(e);i||(n.fade>0&&ye(),A.set(e,i={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),oe=i;let a=i,o=w(E.height*n.reach,n.reachMin,Math.max(n.reachMin,n.reachMax)),s=Math.max(2,Math.ceil((d.width+2*o)*j)),c=Math.max(2,Math.ceil((d.height+2*o)*j)),l=performance.now();if((t||E.live&&r||i.w!==s||i.h!==c||i.reach!==o)&&(i.due=!0),!(i.due&&i.w&&e.around===`moving`&&!E.live)){if(i.due&&i.w&&Se&&!E.live&&l-i.at<2e3)i.busy=!0;else if(i.due&&i.w&&l-i.at<400)i.timer||(i.timer=window.setTimeout(()=>{a.timer=0,A.get(e)===a&&(e.repaint=!0,Q())},400-(l-i.at)));else if(i.due){i.due=!1,(k.canvas.width!==s||k.canvas.height!==c)&&(k.canvas.width=s,k.canvas.height=c);let e=k.ctx;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,s,c),e.setTransform(j,0,0,j,o*j,o*j),E.paint(e,o),D=i,i.since&&l-i.since>=i.over&&be(i);let t=Math.max(0,E.live?Math.min(n.fade,400):n.fade),r=i.pic.tex!==null&&i.w===s&&i.h===c&&i.reach===o,a=t>0?ge(k.canvas):null;r&&a&&i.glance&&_e(a,i.glance)&&ye()?(ae=!0,i.since=l,i.over=t,i.even=!!E.live,i.dx=(d.left-i.left)*j/s,i.dy=-(d.top-i.top)*j/c):r||(i.since=0),i.glance=a,i.w=s,i.h=c,i.at=l,i.left=d.left,i.top=d.top,i.reach=o,fe.push(i),y=!1}}if(i.since){y=!1;let t=(l-i.since)/i.over;se=t>=1?1:i.even?t:.5-.5*Math.cos(Math.PI*t),t<1&&pe.add(e)}F(`uAroundBox`,(i.left-d.left-i.reach)/_,(i.top-d.top-i.reach)/_,i.w/j/_,i.h/j/_),F(`uAroundScale`,j*_),F(`uReach`,o/_)}else F(`uAroundBox`,0,0,1,1),F(`uAroundScale`,1),F(`uReach`,0);F(`uTextured`,+!!v),F(`uRefract`,v?.refract??0),F(`uMag`,v?.magnify??0),F(`uDisp`,v?.dispersion??0),F(`uBlurCenter`,v?.blurCenter??0),F(`uBlurEdge`,v?.blurEdge??0),F(`uBlurShift`,Math.log2(Math.max(_*m/2.27,.001))),F(`uFrost`,v?.frost??0),F(`uBackSkip`,C),F(`uFrostBlur`,Math.max(0,v?.blur??0)/_),F(`uFrostMix`,w(v?.blurMix??1));let ce=Math.max(0,v?.radial??0);F(`uRadial`,ce*window.innerWidth/_,ce*window.innerHeight/_);let O=v?.bezel&&v.bezel.depth>0?v.bezel:void 0;F(`uBezel`,O?O.depth/_:0,O?O.bend/_:0,O?w(O.zoom??1,.25,8):1,O?Math.max(0,O.split??0):0),F(`uBezelShine`,O?w(O.shine??0):0),F(`uCssPx`,1/_),F(`uSize`,h,g),F(`uRoom`,Math.max(0,d.room?.x??0)*m,Math.max(0,d.room?.top??0)*m),F(`uUnit`,_*m),F(`uDevicePx`,1/(_*m)),F(`uCenter`,d.cx/_,d.cy/_),F(`uHalf`,Math.max(d.hx/_,.5),Math.max(d.hy/_,.5));let me=Math.max(0,Math.min(d.radius,d.hx-.5,d.hy-.5)/_);F(`uRadius`,me);let he=v?O?O.depth/_:d.band??0:0;F(`uBand`,he);let M=e=>Math.min(Math.max(e,he),Math.max(0,(Math.min(d.hx,d.hy)-.5)/_));F(`uFieldRadius`,M(me));let[ve,Ce,Ae,je]=d.corners?d.corners.map(e=>Math.max(0,Math.min(e,d.hx-.5,d.hy-.5)/_)):[me,me,me,me];F(`uCorners`,ve,Ce,Ae,je),F(`uFieldCorners`,M(ve),M(Ce),M(Ae),M(je)),F(`uBodyX`,d.bodyX/_),F(`uDrop`,(d.droplet?.x??0)/_,(d.droplet?.r??0)/_,(d.droplet?.k??0)/_);let Pe=d.droplets,I=Pe?Math.min(ie.length,Pe.length):0;F(`uDropCount`,I);for(let e=0;e<I;e++)F(ie[e],Pe[e].x/_,Pe[e].y/_,Pe[e].r/_,Pe[e].k/_);let L=d.blob;F(`uBlob`,(L?.x??0)/_,(L?.y??0)/_,(L?.hx??0)/_,(L?.hy??0)/_),F(`uBlobShape`,(L?.r??0)/_,(L?.k??0)/_),F(`uBlobNeck`,(L?.neck?.x??0)/_,(L?.neck?.w??0)/_),F(`uBlobFade`,L?.fade?.amount??0,L?.fade?.reach??.5);let R=L?.material;F(`uBlobMat`,w(R?.frost??0),Math.max(0,R?.blur??0)/_,Math.max(.05,R?.bendCurve??1.6),.35*Math.max(.05,R?.bendDepth??1)),F(`uBlobLine`,Math.max(0,R?.borderWidth??0)/_,w(R?.borderAlpha??0),+!!R,w(R?.borderShade??1));let Le=R?.color??d.color;F(`uBlobLook`,Le[0],Le[1],Le[2],Math.max(0,R?.saturation??d.tune?.saturation??1)),F(`uBevel`,Math.max(d.bevel,2));let z=d.tune??{};F(`uRim`,.55*d.strength*(z.rim??1)),F(`uCaustic`,.08*d.strength*(z.caustic??1)),F(`uInner`,.1*d.strength*(z.inner??1)),F(`uTopRefl`,.3*d.strength*(z.reflection??1)),F(`uTopBase`,.02*d.strength*(z.reflection??1)),F(`uRimWidth`,Math.max(.05,z.rimWidth??1)),F(`uFresnel`,.02*(z.fresnel??1));let Re=d.reflection?w(d.reflection.height*n.reach,n.reachMin,Math.max(n.reachMin,n.reachMax)):0,ze=Math.max(.01,n.depth)*Math.max(1,Math.min(d.hx,d.hy,Re||1/0))/_;F(`uMirror`,w(n.line)*T,n.band*T,ze,w(n.dim)),F(`uSoft`,Math.max(0,n.soft)*Re/_);let Be=Math.max(n.near+n.mid+n.far,.001);F(`uSeen`,n.near/Be,n.mid/Be,n.far/Be,Math.max(0,n.gain)),F(`uBounce`,Math.max(0,n.bounce),w(n.tint)*ne),F(`uFall`,Math.max(.05,n.fall)),F(`uUnder`,Math.max(0,n.under),Math.max(n.under+.001,n.underFull)),F(`uBendCurve`,Math.max(.05,z.bendCurve??1.6)),F(`uEdgeBand`,.35*Math.max(.05,z.bendDepth??1)),F(`uSaturation`,Math.max(0,z.saturation??1)),F(`uFrostEdge`,Math.max(.05,z.frostEdge??1)),F(`uShadow`,d.shadow*d.strength),F(`uShadowSoft`,d.shadowSoftness),F(`uShadowOffset`,d.shadowOffset),F(`uShadowFlush`,+!!d.shadowFlush),F(`uSurface`,...d.surface),F(`uColor`,...d.color),F(`uEdgeClear`,d.edgeClear),F(`uBorder`,...d.border??d.color);let Ge=d.outline&&d.outline.alpha>0?Math.max(0,d.outline.width):0;F(`uBorderWidth`,d.border?(Math.max(0,d.borderWidth??1)+Ge)/_:0),F(`uOutline`,...d.outline?.color??d.color,Ge?w(d.outline.alpha):0),F(`uOutlineWidth`,Ge/_),F(`uBorderAlpha`,w(d.borderAlpha??1));let{aim:Ke,mix:W}=Ze(d);F(`uLightDir`,Math.cos(Ke),Math.sin(Ke)),F(`uLightMix`,W);let G=d.glow??Je(e);F(`uGlow`,(G?.x??0)/_,(G?.y??0)/_,(G?.r??0)/_,Math.max(0,G?.amount??0)),F(`uGlowHalo`,G?.halo?G.halo.around===`blob`&&L?2:1:0,w(G?.halo?.amount??0)),F(`uGlowBlob`,w(G?.blob??1));let K=H.get(e),qe=d.lightOf&&d.lightOf!==e?H.get(d.lightOf):void 0;if(qe)K={...qe,x:qe.x+qe.sx-qe.bodyX-d.screenX,y:qe.y+qe.sy-d.screenY};else if(s.on&&d.pointerLight!==!1){if(!K){let t=U(e);K={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!t&&getComputedStyle(t).pointerEvents===`none`,sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},H.set(e,K)}K.sx=d.screenX+d.bodyX,K.sy=d.screenY,K.hx=d.hx,K.hy=d.hy,K.bodyX=d.bodyX,K.blob=L?{x:L.x,y:L.y,hx:L.hx,hy:L.hy}:null;let t=K.press||V.id!==-1&&Ue(e,K)&&We(e);t!==K.press&&(Ve=!0,t&&(K.x=V.x-d.screenX,K.y=V.y-d.screenY,K.onBlob=He(K)&&(Math.abs(V.x-K.sx)>K.hx||Math.abs(V.y-K.sy)>K.hy))),K.press=t}let q=K?Qe(K,d):null;q?F(`uLight`,q[0]/_,q[1]/_,q[2]/_,q[3]):F(`uLight`,0,0,1,0);let J=e.button===!0&&u.on?X.get(e):void 0,Ye=J?Math.min(4,J.length/tt):0;F(`uNearCount`,Ye),Ye&&F(`uNearFade`,Math.max(.01,u.lightFade));for(let e=0;e<Ye;e++){let t=$e[e];for(let n=0;n<t.length;n++){let r=e*tt+n*4;F(t[n],J[r],J[r+1],J[r+2],J[r+3])}F(et[e],J[e*tt+tt-2],J[e*tt+tt-1])}if(y&&f.sent.length===P.length&&P.every((e,t)=>e===f.sent[t]))return;f.sent=P.slice(),(a.width<h||a.height<g)&&(a.width=Math.max(a.width,h),a.height=Math.max(a.height,g)),o.viewport(0,0,h,g),o.activeTexture(o.TEXTURE0),b&&x?b.held=ee(b.back,x.back.canvas,!0,te):o.bindTexture(o.TEXTURE_2D,b?.back.tex??we.back),o.activeTexture(o.TEXTURE1),b&&x?.front&&S?ee(b.front,x.front.canvas,!1):o.bindTexture(o.TEXTURE_2D,S&&b?.front.tex||we.front),D&&ae?([D.pic,D.was]=[D.was,D.pic],o.activeTexture(o.TEXTURE5),ee(D.next,k.canvas,!0)):D&&(o.activeTexture(D.since?o.TEXTURE5:o.TEXTURE2),ee(D.since?D.next:D.pic,k.canvas,!0)),oe?.since&&(se>=1?be(oe):xe(oe,se,h,g)),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,oe?.pic.tex||we.back),Fe();let Xe=v&&!L?.material?Math.max(0,v.blur??0)*Math.min(1,Math.max(.05,z.frostEdge??1))*m:0,Y=Xe>=Ee.sigma&&4*d.hx*d.hy*m*m>=Ee.area?Math.min(Ee.most,Math.floor(Xe/Ee.texel)):0,nt=Y>=2?Math.ceil(h/Y)+1:0,rt=Y>=2?Math.ceil(g/Y)+1:0;if(Y>=2&&ke(nt,rt)){let e=1/(Y*N.w),t=1/(Y*N.h);o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,we.front),o.bindFramebuffer(o.FRAMEBUFFER,N.fbo),o.invalidateFramebuffer(o.FRAMEBUFFER,[o.COLOR_ATTACHMENT0]),o.viewport(0,0,nt,rt),o.uniform4f(De,1,Y,e,t),o.drawArrays(o.TRIANGLES,0,3),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,h,g),o.bindTexture(o.TEXTURE_2D,N.tex),o.uniform4f(De,2,Y,e,t),Oe=2}else Oe&&=(o.uniform4f(De,0,1,0,0),0);let Z=pt(d,m,h,g,Ye,!!G?.halo);Z&&(o.enable(o.SCISSOR_TEST),o.scissor(Z.x,g-Z.y-Z.h,Z.w,Z.h)),o.drawArrays(o.TRIANGLES,0,3),e.ctx.clearRect(0,0,h,g),Z?(o.disable(o.SCISSOR_TEST),e.ctx.drawImage(a,Z.x,a.height-g+Z.y,Z.w,Z.h,Z.x,Z.y,Z.w,Z.h)):e.ctx.drawImage(a,0,a.height-g,h,g,0,0,h,g),e.drawn?.()},ht=new Set,gt=e=>{let t=!1;for(let n of[...ht])n(e)?t=!0:ht.delete(n);return t},_t=!1,vt=0,yt=e=>{let t=vt?Math.min((e-vt)/1e3,1/30):1/60;vt=e,_t=gt(t),_t?requestAnimationFrame(yt):vt=0},bt=()=>{!_t&&ht.size&&(_t=!0,requestAnimationFrame(yt))},xt=0,St=0,Ct=e=>{if(xt=0,R)return;let t=St?Math.min((e-St)/1e3,1/30):1/60;St=e;let n=L.matches,r=B.active&&!n?1:0,i=B.mix;B.mix+=(r-B.mix)*Math.min(1,t*6),Math.abs(B.mix-r)<.002&&(B.mix=r);let a=B.moved||B.mix!==i;B.moved=!1;let o=B.mix!==r;Se=Ce||o,gt(t)&&(o=Se=!0);let s=u.on;if(!s&&X.size){for(let e of X.keys())e.near=void 0,e.dirty=!0;X.clear()}let c=[],l=!1,d=!1,f=it;it=!1;for(let e of I){let r=e.step(t,n),i=Y(e,t,n),u=r||i,p=Ge(e,t,n),m=qe(e,t,n),h=p||m;(u||h)&&(o=Se=!0);let g=s&&e.button===!0;g&&e.visible!==Z.has(e)&&(f=!0);let _=pe.delete(e);if(!e.visible)continue;let v=e.repaint===!0;if(e.around===`changed`){let t=A.get(e);t&&l?d=!0:(e.around=void 0,t&&(l=_=t.due=!0))}if(u||h||e.dirty||v||a||_){let t=!(u||h||e.dirty||v||a),n=e.dirty;e.dirty=!1,e.repaint=!1;let r=!(u||h||n||v);g?c.push({v:e,refresh:n,repaint:u||n||v,kept:t,lightOnly:r}):mt(e,n,u||n||v,void 0,t,r)}}if(s&&(c.length||f)){let e=new Map;for(let t of c)e.set(t.v,t.v.lens(t.refresh));let{changed:t,regrouped:n}=ct(e);for(let r of c)mt(r.v,r.refresh,r.repaint||n.has(r.v),e.get(r.v),r.kept,r.lightOnly&&!t.has(r.v)&&!n.has(r.v));for(let r of t)r.visible&&!c.some(e=>e.v===r)&&mt(r,!1,n.has(r),e.get(r))}if(Ve&&(o=!0),Ve=!1,o)for(let e of fe)e.busy=!0;if(fe.length=0,Ce=o,o)Q();else{xt||(St=0);let e=!1;for(let[t,n]of A)n.busy&&(n.busy=!1,n.due=!0,n.at=0,t.repaint=!0,e=!0);e&&Q()}(pe.size||d)&&Q()},Q=()=>{!xt&&!R&&(xt=requestAnimationFrame(Ct))},wt=()=>{for(let e of I)e.dirty=!0;Q()},$={at:0,timer:0,boxes:new Set,beside:new Set},Tt=()=>{let e=120-(performance.now()-$.at);if(e>1){$.timer=window.setTimeout(Tt,e);return}$.timer=0,$.boxes.clear();let t=!1;for(let e of $.beside)I.has(e)&&(e.around=`changed`,t=!0);$.beside.clear(),t&&Q()};window.addEventListener(`scroll`,e=>{let t=e.target instanceof Element?e.target:null;if(t&&A.size){if(!$.boxes.has(t)){$.boxes.add(t);let e;for(let[n,r]of A){if(!n.visible||!r.w||$.beside.has(n)||t.contains(n.canvas))continue;e??=t.getBoundingClientRect();let i=n.canvas.getBoundingClientRect();e.right>i.left-r.reach&&e.left<i.right+r.reach&&e.bottom>i.top-r.reach&&e.top<i.bottom+r.reach&&($.beside.add(n),n.around=`moving`)}}$.at=e.timeStamp,$.timer||=window.setTimeout(Tt,120)}},{passive:!0,capture:!0}),window.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(B.x=e.clientX,B.y=e.clientY,B.active=!0,B.moved=!0,Q())},{passive:!0}),document.documentElement.addEventListener(`pointerleave`,()=>{B.active=!1,B.moved=!0,Q()}),window.addEventListener(`pointerdown`,e=>{if(!l.on||e.button!==0||L.matches||!(e.target instanceof Node)||p.has(e))return;let t=null,n=null;for(let r of I){let i=U(r);if(r.pull===!0&&i&&i.contains(e.target)&&!i.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)){if(q.get(r)?.by)return;(!n||n.contains(i))&&(t=r,n=i)}}if(!t||!n)return;let r=J(t);if(!r.moved){let e=getComputedStyle(n).translate;r.own=!e||e===`none`?null:e.split(` `)}let i=Ye(n,r);r.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:i.x,cy:i.y,lastX:i.x,lastY:i.y,size:Math.max(n.offsetWidth,n.offsetHeight)},r.driftX=r.driftY=0,t.held=!0,Q()},{passive:!0,capture:!0}),window.addEventListener(`pointermove`,e=>{for(let t of q.values())t.by?.id===e.pointerId&&(t.by.nowX=e.clientX,t.by.nowY=e.clientY,Q())},{passive:!0,capture:!0});let Et=e=>{for(let[t,n]of q)n.by?.id===e.pointerId&&(Xe(t,n),Q())};window.addEventListener(`pointerup`,Et,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,Et,{passive:!0,capture:!0});let Dt=()=>{B.moved=!0,Q()};window.addEventListener(`pointermove`,e=>{s.on&&e.pointerId===V.id&&(V.x=e.clientX,V.y=e.clientY,V.over=e.target,Dt())},{passive:!0,capture:!0}),window.addEventListener(`pointerdown`,e=>{s.on&&e.button===0&&!p.has(e)&&(V.x=e.clientX,V.y=e.clientY,V.over=e.target,V.id=e.pointerId,Dt())},{passive:!0,capture:!0});let Ot=e=>{if(e.pointerId===V.id){V.id=-1;for(let e of H.values())e.press=!1;Dt()}};window.addEventListener(`pointerup`,Ot,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,Ot,{passive:!0,capture:!0}),window.addEventListener(`pointerdown`,e=>{if(e.button!==0||p.has(e)||!(e.target instanceof Node))return;let t=e.target instanceof Element?e.target.closest(Ke):null,n=t&&!t.matches(`[data-disabled], [aria-disabled="true"]`)?t:null,r=null,i=null;for(let t of I){let a=U(t);a&&!a.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)&&((t.button===!0?!(t.pressArea??a).contains(e.target):!n||t.choices===!1||!t.visible||!a.contains(n))||(!i||i.contains(a))&&(r=t,i=a))}let a=r&&K(r,e.clientX,e.clientY,r.button===!0?void 0:n??void 0);a&&(a.by=e.pointerId)},{passive:!0,capture:!0});let kt=e=>{for(let t of W.values())t.by===e.pointerId&&(t.by=-1,Q())};window.addEventListener(`pointerup`,kt,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,kt,{passive:!0,capture:!0});let At=e=>{if(e.key!==` `&&e.key!==`Enter`)return;let t=e.type===`keydown`;if(t&&e.repeat)return;if(!t){for(let e of W.values())e.key=!1;return Q()}let n=document.activeElement;if(!n)return;let r=n.closest(Ke),i=r&&!r.matches(`[data-disabled], [aria-disabled="true"]`)?r:null,a=null,o=null;for(let e of I){let t=U(e);if(t&&!t.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)){if(e.button===!0){if(!n.contains(e.canvas))continue;let t=K(e);t&&(t.key=!0)}else i&&e.choices!==!1&&e.visible&&t.contains(i)&&(!o||o.contains(t))&&(a=e,o=t)}}if(a&&i){let e=i.getBoundingClientRect(),t=K(a,e.left+e.width/2,e.top+e.height/2,i);t&&(t.key=!0)}Q()};window.addEventListener(`keydown`,At,!0),window.addEventListener(`keyup`,At,!0),window.addEventListener(`focusout`,()=>{for(let e of W.values())e.key=!1;Q()},!0);let jt=e=>{if(e.key!==` `&&e.key!==`Enter`)return;let t=e.type===`keydown`;if(t&&(!s.on||e.repeat))return;let n=document.activeElement;for(let[e,r]of H){let i=t&&!r.free&&!!n&&n.contains(e.canvas);i&&!r.key&&!r.press&&(r.x=r.bodyX,r.y=0),r.key=i}Q()};return window.addEventListener(`keydown`,jt,!0),window.addEventListener(`keyup`,jt,!0),window.addEventListener(`focusout`,()=>{for(let e of H.values())e.key=!1;Q()},!0),new MutationObserver(wt).observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`data-theme`,`style`]}),new MutationObserver(wt).observe(document.body,{attributes:!0,attributeFilter:[`data-theme`],subtree:!0}),window.matchMedia(`(prefers-color-scheme: dark)`).addEventListener(`change`,wt),window.addEventListener(`resize`,wt,{passive:!0}),a.addEventListener(`webglcontextlost`,()=>{R=!0;for(let e of I)e.lost(),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height);for(let[e,t]of q){let n=U(e);e.held=!1,n&&t.moved&&(n.style.translate=``),n&&t.scaled&&(n.style.scale=``)}q.clear(),bt(),ce=void 0}),{add:e=>{I.add(e),it=!0,Q()},remove:e=>{I.delete(e),H.delete(e),W.delete(e),e.button===!0&&(it=!0,Q()),X.delete(e),Z.delete(e),e.near=void 0;let t=q.get(e);if(t){q.delete(e),e.held=!1;let n=U(e);n&&t.moved&&(n.style.translate=``),n&&t.scaled&&(n.style.scale=``)}let n=A.get(e);n&&(A.delete(e),pe.delete(e),clearTimeout(n.timer),o.deleteTexture(n.pic.tex),o.deleteTexture(n.was.tex),o.deleteTexture(n.next.tex));let r=de.get(e);r&&(de.delete(e),o.deleteTexture(r.back.tex),o.deleteTexture(r.front.tex))},wake:Q,light:(e,t)=>{e.button===!0||t?.press?K(e,void 0,void 0,void 0,t?.on,t?.press===!0&&e.button!==!0,t?.brief):K(e,void 0,void 0,t?.on??U(e)??void 0,void 0,!1,t?.brief)},lit:e=>(W.get(e)?.glow.x??0)>.004||(H.get(e)?.glow.x??0)>.004,drive:e=>(ht.add(e),R?bt():Q(),()=>void ht.delete(e)),resolveColor:Be}}var ce;function le(){return typeof window>`u`?null:(ce===void 0&&(ce=se()),ce)}export{te as C,v as E,re as S,E as T,d as _,x as a,ne as b,ee as c,o as d,l as f,w as g,y as h,r as i,S as l,c as m,u as n,p as o,m as p,t as r,s,f as t,a as u,le as v,e as w,_ as x,C as y};