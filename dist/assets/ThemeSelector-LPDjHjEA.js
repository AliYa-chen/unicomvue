import{r as e}from"./rolldown-runtime-hePW80VL.js";import{C as t,Mn as n,Nn as r,b as i,jn as a,kn as o,v as s}from"./storage-_XmNUkUX.js";import{D as c,T as l,g as u,v as d}from"./engine-CKztJnuT.js";var f=e(r(),1),p=n(),m={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},h=120,g=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,_=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px
uniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    // (A box of room around what was pressed lets the picture go softly, over its room: light
    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)
    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,v=.19;function y(e,t,n,r){let i=r=>r*e*Math.exp(-r/n)+t*Math.exp(-2*r/n);if(e*n/Math.E+t*Math.exp(-96/n)<v)return 0;if(i(r)>=v)return r;let a=Math.min(n,r);if(i(a)<v)return a;let o=r;for(let e=0;e<24;e++){let e=(a+o)/2;i(e)>=v?a=e:o=e}return o}var b;function x(){if(b!==void 0)return b;b=null;let e=document.createElement(`canvas`),t=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),n=document.createElement(`canvas`),r=n.getContext(`2d`);if(!t||!r)return null;let i=(e,n)=>{let r=t.createShader(e);return r?(t.shaderSource(r,n),t.compileShader(r),r):null},a=i(t.VERTEX_SHADER,g),o=i(t.FRAGMENT_SHADER,_),s=t.createProgram();if(!a||!o||!s)return null;if(t.attachShader(s,a),t.attachShader(s,o),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS)){for(let e of[a,o])t.getShaderParameter(e,t.COMPILE_STATUS)||console.warn(`[liquid-glass] gather shader failed to compile`,t.getShaderInfoLog(e));return null}t.useProgram(s),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let c=t.getAttribLocation(s,`aPos`);t.enableVertexAttribArray(c),t.vertexAttribPointer(c,2,t.FLOAT,!1,0,0),t.uniform1i(t.getUniformLocation(s,`uPage`),0);let l={};for(let e of[`uRes`,`uDpr`,`uO`,`uSpan`,`uReach`,`uScale`,`uGather`,`uHaze`,`uFront`,`uWidth`,`uRing`,`uLean`,`uWave`,`uSplit`,`uKeep`,`uKeepR`,`uKeepSoft`])l[e]=t.getUniformLocation(s,e);return e.setAttribute(`aria-hidden`,`true`),e.setAttribute(`data-glass-skip`,``),e.setAttribute(`data-glass-gather`,``),e.style.cssText=`position:fixed;z-index:2147482999;pointer-events:none;margin:0`,e.addEventListener(`webglcontextlost`,()=>{S?.end(),b=null}),b={canvas:e,gl:t,at:l,tex:null,tw:0,th:0,picture:n,ctx:r},b}var S=null,C=e=>e*e*(3-2*e);function w(e,t,n,r){if(!T())return null;let i=d(),o=x();if(!i||!o)return null;let{canvas:s,gl:c,at:f,picture:p,ctx:g}=o,_=Math.max(120,t.span??m.span),v=_*m.reach,b=Math.max(0,Math.floor(e.x-v)),C=Math.max(0,Math.ceil(t.above??0),Math.floor(e.y-v)),w=Math.min(innerWidth,Math.ceil(e.x+v)),E=Math.min(innerHeight,Math.ceil(e.y+v)),D=w-b,O=E-C;if(D<8||O<8)return null;let k=Math.min(2,devicePixelRatio||1),A=S?.gather??0;S?.end();let j=e=>e.hasAttribute(`data-glass-skip`)||!!t.skip?.(e),M=!1,ee=()=>{M=!1,g.setTransform(k,0,0,k,0,0),g.fillStyle=l(document.body),g.fillRect(0,0,D,O),a(g,document.body,{origin:{left:b,top:C},region:{left:b,top:C,right:w,bottom:E},skip:j,onStale:()=>void(M=!0)}),c.texSubImage2D(c.TEXTURE_2D,0,0,0,c.RGBA,c.UNSIGNED_BYTE,p),c.generateMipmap(c.TEXTURE_2D)},te=()=>document.getAnimations().some(e=>{if(e.playState!==`running`)return!1;let t=e.effect?.target;if(!t)return!1;for(let e=t;e;e=e.parentElement)if(j(e))return!1;let n=t.getBoundingClientRect();return n.width>0&&n.height>0&&n.right>b&&n.left<w&&n.bottom>C&&n.top<E});p.width=Math.round(D*k),p.height=Math.round(O*k),s.width=p.width,s.height=p.height,s.style.left=`${b}px`,s.style.top=`${C}px`,s.style.width=`${D}px`,s.style.height=`${O}px`,c.viewport(0,0,s.width,s.height),c.activeTexture(c.TEXTURE0),!o.tex||o.tw!==p.width||o.th!==p.height?(o.tex&&c.deleteTexture(o.tex),o.tex=c.createTexture(),c.bindTexture(c.TEXTURE_2D,o.tex),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texStorage2D(c.TEXTURE_2D,Math.floor(Math.log2(Math.max(p.width,p.height)))+1,c.RGBA8,p.width,p.height),o.tw=p.width,o.th=p.height):c.bindTexture(c.TEXTURE_2D,o.tex),ee();let ne=performance.now(),N=u(_/600,.25,1),P=.5*v/Math.sqrt(m.tight);c.uniform2f(f.uRes,D,O),c.uniform1f(f.uDpr,k),c.uniform2f(f.uO,e.x-b,e.y-C),c.uniform1f(f.uSpan,_),c.uniform1f(f.uReach,v),c.uniform1f(f.uScale,N),c.uniform1f(f.uWidth,P);let F=m.pull,I=m.falloff*_,re=(t.haze??m.haze)*N;c.uniform2f(f.uLean,F,m.falloff),c.uniform4f(f.uWave,t.haze??m.haze,m.crest,m.trough,m.wake),c.uniform1f(f.uSplit,m.split);let ie=t.keep&&parseFloat(getComputedStyle(t.keep).borderTopLeftRadius)||0,L=Math.max(0,t.soft??0),ae=``,oe=()=>{let e=t.keep?.getBoundingClientRect(),n=e?`${e.left},${e.top},${e.width},${e.height}`:``;if(!e||n===ae)return;ae=n,c.uniform4f(f.uKeep,e.left+e.width/2-b,e.top+e.height/2-C,e.width/2,e.height/2),c.uniform1f(f.uKeepR,Math.min(e.width/2,e.height/2,ie));let r=t.keep instanceof HTMLElement&&t.keep.offsetWidth?e.width/t.keep.offsetWidth:1;c.uniform1f(f.uKeepSoft,L*r)};c.uniform4f(f.uKeep,0,0,0,0),c.uniform1f(f.uKeepR,0),c.uniform1f(f.uKeepSoft,0),oe();let se=performance.now(),R=!1,ce=()=>{},z=()=>{R||(R=!0,ce(),removeEventListener(`scroll`,le,{capture:!0}),removeEventListener(`resize`,z),s.remove(),S===B&&(S=null))},le=()=>{r?.()||z()},B={end:z,gather:A};S=B;let V=!0;return addEventListener(`scroll`,le,{capture:!0,passive:!0}),addEventListener(`resize`,z),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT),document.body.appendChild(s),ce=i.drive(()=>{if(R)return!1;let i=performance.now();r?.()||(M?ee():i-ne>=h&&(ne=i,te()&&ee())),t.keep?.isConnected&&!r?.()&&oe();let a=n(i-se,A,v);if(!a)return z(),!1;B.gather=a.gather;let o=a.ring>0?v:y(Math.abs(a.gather)*F,Math.abs(a.haze)*re,I,v);if(o<=0)return V||(V=!0,c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT)),!0;V=!1,c.uniform1f(f.uGather,a.gather),c.uniform1f(f.uHaze,a.haze),c.uniform1f(f.uFront,a.front),c.uniform1f(f.uRing,a.ring),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT);let l=Math.max(0,Math.floor((e.x-b-o-1)*k)),u=Math.min(s.width,Math.ceil((e.x-b+o+1)*k)),d=Math.max(0,Math.floor((e.y-C-o-1)*k)),p=Math.min(s.height,Math.ceil((e.y-C+o+1)*k)),m=u-l<s.width||p-d<s.height;return m&&(c.enable(c.SCISSOR_TEST),c.scissor(l,s.height-p,Math.max(0,u-l),Math.max(0,p-d))),c.drawArrays(c.TRIANGLES,0,3),m&&c.disable(c.SCISSOR_TEST),!0}),{end:z,canvas:s}}function T(){return typeof window>`u`||document.hidden||c.matches?!1:!!d()&&!!x()}function E(e,t={}){let n=1,r=w(e,t,(e,t,r)=>{if(e<m.in){let r=e/m.in;return n=t+(1-t)*C(r)*r,{gather:n,haze:n,front:0,ring:0}}let i=e-m.in,a=u(i/m.run);if(a>=1)return null;let o=n*Math.max(0,1-i/m.release)**2;return{gather:o,haze:o,front:(m.peek+(1-m.peek)*(1-(1-a)**2.4))*r,ring:(1-a)**1.2*C(u(i/m.ramp))*C(u(i/m.ringIn))}});return r&&r.end}var D=2;function O(e,t={}){let n=0,r=0,i=0,a=0,o=!1,s=w(e,t,(e,t,o)=>({gather:n,haze:r,front:i*o,ring:a}),()=>o);return s&&{lean:(e,t=e)=>{n=u(e,0,D),r=u(t)},ripple:(e,t)=>{i=u(e),a=u(t,0,D)},still:()=>void(o=!0),end:s.end,canvas:s.canvas}}var k={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}},A={colorful:{colors:[[255,186,0],[70,160,255],[180,40,230],[235,90,150],[255,140,80],[120,110,255],[40,190,220]],ahead:[235,90,150],behind:[70,160,255]},green:{colors:[[53,186,0],[40,160,60],[0,196,110],[90,210,40],[0,150,70],[60,200,120],[70,180,20]],ahead:[53,186,0],behind:[0,150,70]},ocean:{colors:[[40,120,255],[20,80,200],[60,150,255],[0,140,220],[30,70,220],[90,130,255],[0,160,230]],ahead:[60,150,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[240,150,40],[240,70,90],[255,120,80],[220,90,200],[235,100,60]],ahead:[255,140,60],behind:[200,60,160]},mono:{colors:[[150,154,162],[120,124,134],[175,178,186],[105,109,118],[140,144,152],[165,168,176],[128,132,140]],ahead:[175,178,186],behind:[100,104,112]}};function j(e){for(let t in k)if(k[t]===e)return A[t];return e}var M={colour:.6,blur:.35,trail:.5};function ee(e){let t={...e};return t.strength*=M.colour,t.rimStrength*=M.colour,t.hairlineOpacity*=M.colour,t.gatherGlow*=M.colour,t.blur*=M.blur,t.blurBehind*=M.trail,(e.palette===k.mono||e.palette===A.mono)&&(t.hairlineOpacity=0),t.palette=j(e.palette),t}function te(e){let t={type:e,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:k.colorful};return e===`center`?{...t,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:k.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}:t}function ne(e){return e.anticipation+Math.max(e.travel*.6,e.linger+e.rimFade,e.linger+e.hairlineLinger+e.hairlineFade,e.particleLife)}function N(e,t,n,r){let i=(e,t,n)=>{let r=1-e;return 3*r*r*e*t+3*r*e*e*n+e*e*e};return a=>{if(a<=0)return 0;if(a>=1)return 1;let o=0,s=1;for(let t=0;t<24;t++){let t=(o+s)/2;i(t,e,n)<a?o=t:s=t}return i((o+s)/2,t,r)}}var P=N(.22,1,.36,1),F=[.22,1,.36,1],I=P;function re(e){let t=e.easeX1??.22,n=e.easeY1??1,r=e.easeX2??.36,i=e.easeY2??1;return t===.22&&n===1&&r===.36&&i===1?P:((t!==F[0]||n!==F[1]||r!==F[2]||i!==F[3])&&(F=[t,n,r,i],I=N(Math.min(Math.max(t,0),1),n,Math.min(Math.max(r,0),1),i)),I)}var ie=N(.42,0,.58,1),L=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)};function ae(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var oe=1.4,se=.22,R=.5,ce=100,z=.45,le=.2,B=.55;function V(e,t,n,r,i,a,o){let s=ne(i),c=Math.min(Math.max(e,0),1)*s,l=c-i.anticipation,u=L(0,Math.max(i.anticipation,.001),c),d=Math.min(Math.max(l/i.travel,0),1),f=re(i)(d),p=i.type===`center`,m=i.type===`horizontal`,h=p?1:oe,g=t.x+t.w/2,_=t.y+t.h/2,v=Math.min(t.w,t.h)/2,y=m?t.h:t.w,b=p?0:Math.max(0,y/2-v),x=m?Math.PI/2:0,S=Math.cos(x),C=Math.sin(x),w=0;if(!p&&a){let e=m?a.y-_:a.x-g;w=Math.min(Math.max(e/Math.max(y/2,1),-1),1)}let T=w*y/2*i.orientation,E=w*i.orientation*z,D=x+E,O=L(0,.45,f),k=Math.cos(D),A=Math.sin(D),j=0;for(let e=0;e<4;e++){let t=(e&1?n:0)-g-T*S,i=(e&2?r:0)-_-T*C;j=Math.max(j,Math.hypot((k*t+A*i)*h,-A*t+k*i))}let M=j+(i.swell+60)*h,ee=1-L(le,B,d),te=v+Math.max(i.launchGap,0),N=l<0?te+i.inhale*(1-u):te+(M+ce-te)*f,P=Math.min(R*Math.max(i.gatherGlow,0),1),F=v-i.rimSoftness,I=j+(i.rimSoftness+i.swell)*h,V=o??ae(),H=L(0,.1,f);return V.ox=g+T*H*S,V.oy=_+T*H*C,V.tilt=x+E*H,V.spine=b*(1-O),V.radius=N,V.moved=f,V.squash=1+(h-1)*L(0,.5,f),V.time=c,V.energy=L(0,.05,d)*ee,V.swell=i.swell*L(0,.3,f),V.width=n,V.height=r,V.gravity=i.pull*u*(1-L(0,se,l)),V.glow=l<0?P*u:(P+(1-P)*L(0,.07,d))*ee,V.clearRadius=F+(I-F)*ie((l-i.linger)/Math.max(i.rimFade,.01)),V.hairClearRadius=F+(I-F)*ie((l-i.linger-i.hairlineLinger)/Math.max(i.hairlineFade,.01)),V.rim=i.rimStrength*L(0,.1,d)*(1-L(.9,1,c/s)),V.sparkle=L(0,Math.max(i.anticipation,.001)*.35,c),V.flying=Math.max(l,0),V.launched=l>0,V.hasCleared=N>M,V.ring=p,V.sideways=m,V.hold=p?v:0,V}var H=new Float32Array(21),U=(e,t,n)=>{let r=Math.sin(e*t+n)*43758.5453;return r-Math.floor(r)};function ue(e,t,n,r,i){let a=4*(Math.max(t/2-r,0)+Math.max(n/2-r,0)+.5*Math.PI*r),o=H;for(let t=0;t<7;t++){let n=U(t,12.9898,1.3),r=U(t,78.233,4.1),s=U(t,39.425,2.7),c=a*(t+.35*n)/7+e*(-22+44*r)*(1+2*i),l=a/7*(.2+.25*s),u=(.25+.3*i)*Math.sin(e*(1.1+1.2*n)*(1+i)+t*2.4);o[t*3]=c,o[t*3+1]=l,o[t*3+2]=(.2+2.6*r)*(1+u)}return o}var de=.22,fe=.3,W=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)};function pe(e){let t=[];for(let n=0;n<Math.round(e.particleCount);n++){let r=n+1,i=e=>r*e%1,a=i(.5497004779);t.push({index:r,column:(i(.7548776662)*2-1)*.92,heading:i(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(i(.8191725134)),drift:15+50*i(.6710436067),sway:3+11*i(.4142135624),swayRate:2.5+3.5*i(.7320508076),twinkleRate:8+12*i(.2360679775),phase:i(.6180339887)*2*Math.PI,life:e.particleLife*(.4+.6*i(.6457513111)),size:e.particleSize*(.55+.45*a*a),brightness:.3+.7*i(.6055512755),hop:.16+.14*i(.1231056256),hopOffset:i(.472135955)})}return t}function me(e,t,n,r,i={x:0,y:0,a:0}){let a=.5+.5*Math.sin(t.time*e.twinkleRate+e.phase),o=e.brightness*(.7+.3*a),s=Math.min(Math.max(r.particleSpread,0),1),c=n.x+n.w/2,l=n.y+n.h/2;if(!t.launched){let a=t.time/e.hop+e.hopOffset,s=Math.floor(a),u=a-s,d=L(0,.25,u)*(1-L(.55,1,u)),f=1-L(r.anticipation*.75,r.anticipation,t.time),p=t.sparkle*d*f*o*r.gatherDots;if(t.ring){let t=W(e.index,s,1)*2*Math.PI,a=Math.min(n.w,n.h)/2+r.particleGap+r.particleFlight,o=a+Math.max(r.particleReach-a,0)*W(e.index,s,2)-r.particleFlight*u*u;return i.x=c+Math.cos(t)*o,i.y=l+Math.sin(t)*o,i.a=p,i}let m=(t.sideways?n.h:n.w)/2,h=(t.sideways?n.w:n.h)/2,g=(W(e.index,s,1)*2-1)*(m+24),_=r.particleGap+r.particleFlight,v=_+Math.max(r.particleReach-_,0)*W(e.index,s,2),y=Math.min(n.w,n.h)/2,b=h+v,x=Math.min(Math.max(g,-m+y),m-y),S=t.sideways?c+b:c+g,C=t.sideways?l+g:l-b,w=(t.sideways?c+h:c+x)-S,T=(t.sideways?l+x:l-h)-C,E=Math.max(Math.hypot(w,T),1),D=r.particleFlight*u*u;return i.x=S+w/E*D,i.y=C+T/E*D,i.a=p,i}let u=(1-L(e.life*.55,e.life,t.flying))*o,d=e.sway*Math.sin(e.swayRate*t.flying+e.phase)*Math.min(t.flying/.25,1);if(t.ring){let r=Math.min(n.w,n.h)/2,a=r+((t.radius-r)*e.pace+e.drift*t.flying)*s,o=Math.cos(e.heading),c=Math.sin(e.heading);return i.x=t.ox+o*a-c*d,i.y=t.oy+c*a+o*d,i.a=u,i}let f=Math.min(n.w,n.h)/2,p=1+de*t.moved*e.pace*s,m=e.column*(t.sideways?n.h:n.w)/2*p+d,h=(f+(t.radius-f)*e.pace*s)*(1-fe*e.column*e.column)+e.drift*t.flying*s,g=Math.cos(t.tilt),_=Math.sin(t.tilt);return i.x=t.ox+g*m+_*h,i.y=t.oy+_*m-g*h,i.a=u,i}function G(e){let t=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},[n,r,i]=[t(e[0]),t(e[1]),t(e[2])],a=Math.cbrt(.4122214708*n+.5363325363*r+.0514459929*i),o=Math.cbrt(.2119034982*n+.6806995451*r+.1073969566*i),s=Math.cbrt(.0883024619*n+.2817188376*r+.6299787005*i);return[.2104542553*a+.793617785*o-.0040720468*s,1.9779984951*a-2.428592205*o+.4505937099*s,.0259040371*a+.7827717662*o-.808675766*s]}var K=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,he=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,q=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,ge=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform vec3 uLumps[7];
out vec4 outColor;

const float coverZone = ${60 .toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < 7; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * (1.0 - uLight) * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,_e=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,ve=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
uniform float uLight;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  // white particles on a dark surface, near-black on a light one
  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);
}`;function ye(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(`${t===e.VERTEX_SHADER?`vertex`:`fragment`} shader: ${e.isContextLost()?`context lost`:e.getShaderInfoLog(r)}`);return r}function J(e,t,n){let r=e.createProgram();if(e.attachShader(r,ye(e,e.VERTEX_SHADER,t)),e.attachShader(r,ye(e,e.FRAGMENT_SHADER,n)),e.bindAttribLocation(r,0,`aPos`),e.bindAttribLocation(r,0,`aDot`),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r)||`link`);let i=new Map;return{p:r,loc:t=>(i.has(t)||i.set(t,e.getUniformLocation(r,t)),i.get(t))}}var be=[`uC0`,`uC1`,`uC2`,`uR0`,`uR1`,`uR2`],Y=7;function X(e){let t=e;return{w:t.naturalWidth||t.videoWidth||t.displayWidth||t.width||1,h:t.naturalHeight||t.videoHeight||t.displayHeight||t.height||1}}var xe=class{canvas;gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;constructor(e,t={}){this.canvas=e,this.alpha=!!t.alpha;let n=e.getContext(`webgl2`,{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!n,this.gl=n,!n){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=J(n,K,ge),this.blur=J(n,K,he),this.copy=J(n,K,q),this.dot=J(n,_e,ve),this.quad=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW),this.dots=n.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,t,n,r=!1){let i=this.gl,a=i.createTexture();return i.bindTexture(i.TEXTURE_2D,a),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n?i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,n):i.texImage2D(i.TEXTURE_2D,0,i.RGBA,e,t,0,i.RGBA,i.UNSIGNED_BYTE,null),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,r?i.LINEAR_MIPMAP_LINEAR:i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),r&&i.generateMipmap(i.TEXTURE_2D),a}target(e,t){let n=this.gl,r=this.texture(e,t),i=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),{tex:r,fb:i,w:e,h:t}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){let t=this.gl;t.useProgram(e.p),t.bindBuffer(t.ARRAY_BUFFER,this.quad),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.drawArrays(t.TRIANGLE_STRIP,0,4)}blurred(e,t,n,r,i){let a=this.gl,o=r*(t/this.sizePt.w),s=Math.max(1,Math.round(o/5)),c=Math.max(1,Math.round(t/s)),l=Math.max(1,Math.round(n/s)),u=i;(!u||u.w!==c||u.h!==l)&&(this.drop(u),u=this.target(c,l));let d=this.scratch(c,l);a.viewport(0,0,c,l),a.bindFramebuffer(a.FRAMEBUFFER,u.fb),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,e),a.useProgram(this.copy.p),a.uniform1i(this.copy.loc(`uTex`),0),a.uniform1f(this.copy.loc(`uLod`),Math.log2(s)),this.quadDraw(this.copy);let f=o/s;return a.useProgram(this.blur.p),a.uniform1i(this.blur.loc(`uTex`),0),a.uniform1f(this.blur.loc(`uSigma`),Math.max(f,.01)),a.bindFramebuffer(a.FRAMEBUFFER,d.fb),a.bindTexture(a.TEXTURE_2D,u.tex),a.uniform2f(this.blur.loc(`uStep`),1/c,0),this.quadDraw(this.blur),a.bindFramebuffer(a.FRAMEBUFFER,u.fb),a.bindTexture(a.TEXTURE_2D,d.tex),a.uniform2f(this.blur.loc(`uStep`),0,1/l),this.quadDraw(this.blur),a.bindFramebuffer(a.FRAMEBUFFER,null),u}scratches=new Map;scratch(e,t){let n=`${e}x${t}`,r=this.scratches.get(n);return r||(r=this.target(e,t),this.scratches.set(n,r)),r}setScreen(e,t,n,r,i=`content`){if(!this.ok)return;let a=this.gl,{w:o,h:s}=X(e);this.sizePt.w=t,this.sizePt.h=n;let c=this.screens[i];c&&(c.w!==o||c.h!==s)&&(this.dropScreen(c),c=null),c?(a.bindTexture(a.TEXTURE_2D,c.sharp),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,e),a.generateMipmap(a.TEXTURE_2D)):c={sharp:this.texture(o,s,e,!0),near:null,far:null,w:o,h:s},c.near=this.blurred(c.sharp,c.w,c.h,Y,c.near),c.far=this.blurred(c.sharp,c.w,c.h,Math.max(r,Y),c.far),this.screens[i]=c,this.farBlur=r}setSize(e,t){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(t,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,t,n,r){if(!this.ok)return;let i=this.screens[e];if(!i)return;let{w:a,h:o}=X(t);if(n<0||r<0||n+a>i.w||r+o>i.h)return;let s=this.gl;s.bindTexture(s.TEXTURE_2D,i.sharp),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texSubImage2D(s.TEXTURE_2D,0,n,r,s.RGBA,s.UNSIGNED_BYTE,t),s.generateMipmap(s.TEXTURE_2D)}reblur(e){if(!this.ok)return;let t=this.screens[e];t&&(t.near=this.blurred(t.sharp,t.w,t.h,Y,t.near),t.far=this.blurred(t.sharp,t.w,t.h,Math.max(this.farBlur,Y),t.far))}setBlur(e){if(this.ok&&e!==this.farBlur){this.farBlur=e;for(let t of[this.screens.content,this.screens.revealed])t&&(t.far=this.blurred(t.sharp,t.w,t.h,Math.max(e,Y),t.far))}}clear(){if(!this.ok)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,t,n,r,i={}){if(!this.ok)return;let a=this.screens.content;if(!a&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}let o=i.same?a:this.screens.revealed??a,s=this.gl,c=this.canvas.width,l=this.canvas.height;s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,c,l),s.disable(s.BLEND);let u=this.main;s.useProgram(u.p);let d=a?null:this.blankTexture();for(let e=0;e<6;e++){let t=e<3?a:o,n=t?e%3==0?t.sharp:e%3==1?t.near.tex:t.far.tex:d;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,n),s.uniform1i(u.loc(be[e]),e)}s.uniform2f(u.loc(`uSize`),this.sizePt.w,this.sizePt.h),s.uniform2f(u.loc(`uPx`),c,l);let f=!!e;if(s.uniform1i(u.loc(`uLive`),+!!f),!e){s.uniform1i(u.loc(`uRevealed`),0),this.quadDraw(u);return}let p=a?Math.min(Math.max(i.gain??1,0),1):0,m=e.energy*p,h=e.gravity*p,g=this.field;g[0]=e.ox,g[1]=e.oy,g[2]=e.spine,g[3]=e.radius,g[4]=e.squash,g[5]=e.time,g[6]=m,g[7]=e.swell,g[8]=e.width,g[9]=e.height,g[10]=h,g[11]=e.glow,g[12]=e.clearRadius,g[13]=e.rim,g[14]=e.tilt,g[15]=+!!e.ring,g[16]=e.hold,g[17]=+!!e.launched,g[18]=e.hairClearRadius,s.uniform1fv(u.loc(`uF`),g);let _=m>0;s.uniform1i(u.loc(`uContent`),+!e.hasCleared),s.uniform1i(u.loc(`uRevealed`),+!!e.launched),s.uniform1i(u.loc(`uLens`),_||h>0?1:0),s.uniform1i(u.loc(`uSame`),i.same||o===a?1:0),s.uniform1i(u.loc(`uRound`),+!!i.round),s.uniform1f(u.loc(`uFloor`),Math.min(Math.max(i.floor??+!this.alpha,0),1)),s.uniform1f(u.loc(`uRelease`),Math.max(i.release??0,0)),s.uniform1f(u.loc(`uAmplitude`),t.amplitude),s.uniform1f(u.loc(`uLensWidth`),t.lensWidth),s.uniform1f(u.loc(`uAberration`),t.aberration),s.uniform1f(u.loc(`uBlur`),_?Math.max(t.blur,Y):0),s.uniform1f(u.loc(`uBlurAhead`),t.blurAhead),s.uniform1f(u.loc(`uBlurBehind`),t.blurBehind),s.uniform1f(u.loc(`uNear`),Y);let v=Math.min(t.palette.colors.length,9);if(this.palKey!==t.palette){this.palKey=t.palette;for(let e=0;e<v;e++)this.pal.set(G(t.palette.colors[e]),e*3);this.ahead.set(G(t.palette.ahead)),this.behind.set(G(t.palette.behind))}if(s.uniform3fv(u.loc(`uPal`),this.pal),s.uniform1i(u.loc(`uPalCount`),Math.max(v,1)),s.uniform3fv(u.loc(`uAhead`),this.ahead),s.uniform3fv(u.loc(`uBehind`),this.behind),s.uniform1f(u.loc(`uLead`),t.lead),s.uniform1f(u.loc(`uTail`),t.tail),s.uniform1f(u.loc(`uStrength`),t.strength),s.uniform1f(u.loc(`uRimWidth`),t.rimWidth),s.uniform1f(u.loc(`uRimSoftness`),t.rimSoftness),s.uniform1f(u.loc(`uCorner`),t.cornerRadius),s.uniform1f(u.loc(`uUneven`),t.rimUnevenness),s.uniform1f(u.loc(`uPulse`),t.rimPulse),s.uniform1f(u.loc(`uHairW`),t.hairlineWidth),s.uniform1f(u.loc(`uHairO`),t.hairlineOpacity),s.uniform1f(u.loc(`uHairWhite`),t.hairlineWhite),s.uniform1f(u.loc(`uLight`),+!!i.light),s.uniform3fv(u.loc(`uLumps`),n),this.quadDraw(u),r&&r.count>0){let e=this.dot;s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.useProgram(e.p),s.uniform2f(e.loc(`uSize`),this.sizePt.w,this.sizePt.h);let n=c/this.sizePt.w;s.uniform1f(e.loc(`uScale`),n),s.uniform1f(e.loc(`uLight`),+!!i.light),s.uniform1f(e.loc(`uPoint`),Math.ceil((t.particleSize+1)*n)+2),s.bindBuffer(s.ARRAY_BUFFER,this.dots),this.dotsSize<r.data.length&&(s.bufferData(s.ARRAY_BUFFER,r.data.byteLength,s.DYNAMIC_DRAW),this.dotsSize=r.data.length),s.bufferSubData(s.ARRAY_BUFFER,0,r.data,0,r.count*3),s.enableVertexAttribArray(0),s.vertexAttribPointer(0,3,s.FLOAT,!1,0,0),s.drawArrays(s.POINTS,0,r.count),s.disable(s.BLEND)}}prime(e,t,n,r,i={}){if(!this.ok)return;let a=this.gl;a.enable(a.SCISSOR_TEST),a.scissor(0,0,1,1),this.render(e,t,n,r,i),a.disable(a.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(let e of this.scratches.values())this.drop(e);this.scratches.clear();for(let t of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(t.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}},Se=[`top`,`bottom`,`left`,`right`,`center`],Ce={look:`wave`,wave:{},letGo:240,from:`top`,colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},we=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,Te=200,Ee=[`pointerdown`,`wheel`,`keydown`],Z=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,De=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`,Q;function Oe(){if(Q!==void 0)return Q;Q=null;let e=document.createElement(`canvas`),t=e.getContext(`webgl`,{alpha:!0,antialias:!1,premultipliedAlpha:!0,depth:!1,stencil:!1});if(!t)return null;let n=(e,n)=>{let r=t.createShader(e);return r?(t.shaderSource(r,n),t.compileShader(r),r):null},r=n(t.VERTEX_SHADER,Z),i=n(t.FRAGMENT_SHADER,De),a=t.createProgram();if(!r||!i||!a)return null;if(t.attachShader(a,r),t.attachShader(a,i),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS))return console.warn(`[sweep] the band shader failed to compile`,t.getShaderInfoLog(i)),null;t.useProgram(a),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let o=t.getAttribLocation(a,`a`);t.enableVertexAttribArray(o),t.vertexAttribPointer(o,2,t.FLOAT,!1,0,0);let s={};for(let e of`uRes.uTime.uProgress.uAlpha.uTight.uTravel.uHue.uBrightness.uSwell.uCurve.uCenter.uFrom.uOrigin.uEdge.uWake.uLine.uDots.uDpr.uLinger.uUnder.uUnderR.uUnderA.uDusk.uTones.uStops.uC0.uC1.uC2.uC3.uPalA.uPalB.uPalC.uPalD`.split(`.`))s[e]=t.getUniformLocation(a,e);return e.setAttribute(`aria-hidden`,`true`),e.setAttribute(`data-glass-skip`,``),e.setAttribute(`data-sweep-band`,``),e.style.cssText=`position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0`,e.addEventListener(`webglcontextlost`,()=>{e.remove(),Q=void 0}),ke(),Q={canvas:e,gl:t,at:s,hue:Math.random()*.4,born:performance.now()},Q}function ke(){if(document.querySelector(`style[data-sweep-css]`))return;let e=document.createElement(`style`);e.setAttribute(`data-sweep-css`,``),e.textContent=we,document.head.appendChild(e)}function Ae(e){let t=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=t.nextNode();for(;n;){let r=!0;if(!e.has(n)&&!n.hasAttribute(`data-glass-gather`)&&!n.hasAttribute(`data-sweep-band`)){let t=getComputedStyle(n),i=t.getPropertyValue(`view-transition-name`);i&&i!==`none`&&(n.setAttribute(`data-sweep-unnamed`,``),e.add(n)),r=t.display!==`none`}n=r?t.nextNode():je(t)}}function je(e){do if(e.nextSibling())return e.currentNode;while(e.parentNode());return null}function Me(e){for(let t of e)t.removeAttribute(`data-sweep-unnamed`);e.clear()}var Ne,Pe=334836,Fe=9e6,Ie={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function Le(){if(Ne!==void 0)return Ne;Ne=null;let e=document.createElement(`canvas`),t=new xe(e,{alpha:!0});if(!t.ok)return null;e.setAttribute(`aria-hidden`,`true`),e.setAttribute(`data-glass-skip`,``),e.setAttribute(`data-sweep-band`,``),e.style.cssText=`position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0`;let n=()=>{let e=document.createElement(`canvas`);return e.setAttribute(`aria-hidden`,`true`),e.setAttribute(`data-glass-skip`,``),e.style.cssText=`position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none`,e},r={canvas:e,renderer:t,pictures:[n(),n()],cut:null};e.addEventListener(`webglcontextlost`,()=>{e.remove();for(let e of r.pictures)e.remove();Ne=void 0}),ke();try{let e=document.createElement(`style`);e.setAttribute(`data-sweep-cut`,``),document.head.appendChild(e);let t=e.sheet;t&&(t.insertRule(`html[data-sweep]::view-transition-old(root) {}`,0),t.insertRule(`html[data-sweep]::view-transition-new(sweep-lean) {}`,1),r.cut=[t.cssRules[0],t.cssRules[1]])}catch{}return Ne=r,r}var Re=e=>{let[t,n,r]=Ge(e);return[t*255,n*255,r*255]},ze=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function Be(e,t){if(e){let[t,n,r,i]=[0,1,2,3].map(t=>Re(e[t%e.length]));return{colors:[n,r,t,i,n,ze(r,i,.5),ze(n,t,.5)],ahead:i,behind:t}}let n=e=>[0,1,2].map(n=>u(t.a[n]+t.b[n]*Math.cos(2*Math.PI*(t.c[n]*e+t.d[n])))*255);return{colors:[0,1,2,3,4,5,6].map(e=>n(e/7)),ahead:ze(n(.2),[255,255,255],.45),behind:ze(n(.7),[0,0,0],.3)}}var Ve=null;function He(e){if(!Ve){let e=document.createElement(`canvas`);e.width=e.height=1,Ve=e.getContext(`2d`,{willReadFrequently:!0})}if(!Ve)return!1;Ve.clearRect(0,0,1,1),Ve.fillStyle=e,Ve.fillRect(0,0,1,1);let[t,n,r]=Ve.getImageData(0,0,1,1).data,i=e=>(e/=255)<=.04045?e/12.92:((e+.055)/1.055)**2.4;return .2126*i(t)+.7152*i(n)+.0722*i(r)>.3}function Ue({point:e,keep:t,under:n,span:r,above:i,work:o,change:s,S:c,from:d,colors:f,taken:p,engine:m,w:h}){Ye=!0;let g=t instanceof HTMLElement?t:null,_=g?.contains(document.activeElement)?document.activeElement:null;g&&(g.inert=!0);let v=()=>{g&&g.inert&&(g.inert=!1,_?.isConnected&&document.activeElement===document.body&&_.focus({preventScroll:!0}))},{canvas:y,renderer:b,pictures:x}=h,S=document.documentElement,C=innerWidth,w=innerHeight,T=p?.lean.canvas.isConnected?p:null,E=!T,D=T?T.lean:E?null:Ze(e,r,t,i),O=T?.gather??0,k=T?.haze??0,A=$e(t,e,c.sink,O),j=()=>c.beat>0?Ke(c.beat):void 0,M=d===`center`,N=M?`center`:d===`left`||d===`right`?`horizontal`:`vertical`,P=d===`right`,F=d===`top`,I=u(Math.sqrt(C*w/Pe),.6,2.2),re=C/I,ie=w/I,L=te(N),oe=L;for(let[e,t]of Object.entries({...M&&!E?Ie:null,...c.wave}))typeof t==`number`&&Number.isFinite(t)&&(oe[e]=t);L.palette=Be(f,c.palette),L.cornerRadius=0,L.hairlineWidth/=Math.sqrt(I),L.particleSize/=Math.sqrt(I);let se=He(l(document.body)),R=se?ee(L):L,ce=ne(R),z=pe(R),le={data:new Float32Array(z.length*3),count:0},B=ae(),H={x:0,y:0,a:0},U=M&&n?.isConnected?n.getBoundingClientRect():null,de=P?C-e.x:e.x,fe=F?w-e.y:e.y,W;if(M)W=U&&U.width>0?{x:U.left,y:U.top,w:U.width,h:U.height}:{x:de-29*I,y:fe-29*I,w:58*I,h:58*I};else if(N===`horizontal`){let e=w-48*I;W={x:-20*I,y:(w-e)/2,w:40*I,h:e}}else{let e=C-48*I;W={x:(C-e)/2,y:w-20*I,w:e,h:40*I}}let G={x:W.x/I,y:W.y/I,w:W.w/I,h:W.h/I},K=Math.min(2,devicePixelRatio||1,Math.sqrt(Fe/(C*w))),he=Math.max(1,Math.round(C*K)),q=Math.max(1,Math.round(w*K)),ge=e=>e.hasAttribute(`data-glass-skip`)||e===t,_e=(e,t)=>{let n=x[e];n.isConnected||document.body.appendChild(n),(n.width!==he||n.height!==q)&&(n.width=he,n.height=q);let r=n.getContext(`2d`);return r?(r.setTransform(P?-K:K,0,0,F?-K:K,P?he:0,F?q:0),r.globalAlpha=1,r.fillStyle=l(document.body),r.fillRect(0,0,C,w),a(r,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:C,bottom:w},skip:ge}),b.setScreen(n,re,ie,R.blur,t),!0):!1};y.width=he,y.height=q,y.style.width=`${C}px`,y.style.height=`${w}px`,y.style.transform=P||F?`scale(${P?-1:1}, ${F?-1:1})`:``,b.clear();let ve=(e=0,t=0)=>{let n=B.radius-60;if(n<=0)return`none`;let r=[],i=(n,i)=>r.push(`${(n-e).toFixed(1)}px ${(i-t).toFixed(1)}px`);for(let[e,t]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])i(e*C,t*w);let a=Math.cos(B.tilt),o=Math.sin(B.tilt);for(let e=0;e<=56;e++){let t=e/56*Math.PI*2,r=((Math.cos(t)>=0?B.spine:-B.spine)+n*Math.cos(t))/B.squash,s=n*Math.sin(t),c=(B.ox+a*r-o*s)*I,l=(B.oy+o*r+a*s)*I;i(P?C-c:c,F?w-l:l)}return`polygon(evenodd, ${r.join(`, `)})`},ye=60+R.swell+12,J=`waiting`,be=performance.now(),Y=0,X=0,xe=0,Se=1,Ce={gather:O,haze:k},we=!1,Z=null,De=null,Q=new Set,Oe=()=>{for(let e of h.cut??[])e.style.clipPath=``},ke=()=>{let e=!!Z&&!B.hasCleared;Z?.skipTransition(),D?.end(),D=null,v(),e&&we&&(we=!1,_e(1,`content`))},je=e=>{ke(),e instanceof PointerEvent&&e.isPrimary&&e.button===0&&qe(e)},Ne=()=>{Z=null,De?.cancel(),De=null,Oe();for(let e of Ee)removeEventListener(e,je,!0);S.removeAttribute(`data-sweep`),Me(Q),t?.removeAttribute(`data-sweep-kept`),J===`run`&&ke()},Le=()=>{xe=performance.now(),Se=Ce.gather,J=`run`},Re=e=>e.catch(()=>{}).then(()=>{ke(),we=!1,_e(0,`content`),requestAnimationFrame(Le)}),ze=()=>{J=`turn`,D?.still(),_e(0,`content`),document.body.appendChild(y),Ae(Q),S.setAttribute(`data-sweep`,``),U&&t?.setAttribute(`data-sweep-kept`,``);let e=Promise.resolve(),n=!1,r=document.startViewTransition(async()=>{e=Promise.resolve().then(s),n=!await Promise.race([e.then(()=>!0,()=>!0),Ke(Te).then(()=>!1)]),n||(we=_e(1,`revealed`),Ae(Q))});Z=r,r.finished.catch(()=>{}).then(Ne),r.ready.then(()=>{if(n){r.skipTransition(),Re(e);return}if(U)try{De=S.animate({opacity:[1,0]},{duration:1e3,fill:`both`,easing:`linear`,pseudoElement:`::view-transition-old(sweep-keep)`}),De.pause()}catch{}for(let e of Ee)addEventListener(e,je,{capture:!0,passive:!0});Le()},()=>void Re(e))},Ve=()=>{D?.end(),D=null,A.end(),Z?.skipTransition(),Oe(),b.lost||b.clear(),y.remove(),Ye=!1,v()};Promise.all([o,Ke(E?0:c.gather)]).then(j).then(()=>{Y=performance.now(),X=Ce.gather,J=`snap`},Ve);let Ue=U?Math.max(...[U.left,U.right].flatMap(e=>[U.top,U.bottom].map(t=>Math.hypot(e-(U.left+U.width/2),t-(U.top+U.height/2))))):0;return m.drive(()=>{if(!Ye)return!1;let e=performance.now(),{gather:t,haze:n}=Ce;if(E&&J===`snap`)return ze(),!0;if(E&&J===`waiting`)return!0;if(J===`waiting`||J===`snap`){let r=u((e-be)/(c.gather+c.beat));if(t=O+Math.max(0,c.hold-O)*$(r)*r,n=k,J===`snap`){let r=Math.max(c.strike,X),i=r>0?c.snap*(1-X/r):0,a=i>0?u((e-Y)/i):1;if(t=X+(r-X)*We(a),n=k+(1-k)*$(a),a>=1)return Ce={gather:t,haze:n},D?.lean(t,n),A.to(t),ze(),!0}}else if(J===`run`){if(b.lost)return Ve(),!1;let r=e-xe,i=u(r/(ce*1e3)),a=Math.max(0,1-Math.max(0,r-R.anticipation*1e3)/Math.max(1,c.letGo))**2;if(t=Se*a,n=Math.min(1,Se)*a,i>=1)return Ve(),!1;if(V(i,G,re,ie,R,null,B),Z){if(B.hasCleared)ke();else if(h.cut){h.cut[0].style.clipPath=ve();let e=D?.canvas.getBoundingClientRect();h.cut[1].style.clipPath=e?ve(e.left,e.top):``}De&&(De.currentTime=$(u((B.radius*I-Ue-24)/(.3*w)))*1e3)}let o=0;for(let e of z)me(e,B,G,R,H),!(H.a<=.002)&&(le.data[o*3]=H.x,le.data[o*3+1]=H.y,le.data[o*3+2]=Math.floor(e.size*10)+Math.min(H.a,.999),o++);le.count=o,b.setSize(re,ie),b.setBlur(R.blur),b.render(B,R,ue(i*ce,re,ie,0,R.rimPulse),le,{floor:0,gain:1,round:!0,same:!we,light:se,release:we?ye:0})}return Ce={gather:t,haze:n},D?.lean(t,n),A.to(t),!0}),!0}var $=e=>e*e*(3-2*e),We=e=>1-(1-e)**3,Ge=e=>{let t=e.replace(`#`,``),n=parseInt(t.length===3?t.replace(/./g,`$&$&`):t,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},Ke=e=>new Promise(t=>setTimeout(t,e));function qe(e){let t=t=>{if(r(),t.target!==document.documentElement)return;let n=document.elementFromPoint(e.clientX,e.clientY);n instanceof HTMLElement&&n!==document.documentElement&&(t.stopImmediatePropagation(),n.closest(`a[href], button, input, select, textarea, summary, [tabindex]`)?.focus({preventScroll:!0}),n.click())},n=setTimeout(()=>r(),1500),r=()=>{clearTimeout(n),removeEventListener(`click`,t,!0)};addEventListener(`click`,t,!0)}function Je({zone:e,along:t,lag:n,center:r,sideways:i,far:a}){let o=n+e,s=Math.ceil((o+e+1.5*t)/4),c=s*4,l=document.createElement(`canvas`);l.width=i?s:96,l.height=i?96:s;let d=l.getContext(`2d`);if(!d)return null;let f=d.createImageData(l.width,l.height);for(let t=0;t<96;t++){let c=u(((t+.5)/96-r)/.5,-1,1),d=o-n*c*c;for(let n=0;n<s;n++){let r=u(((n+.5)*4-d+e)/(2*e)),o=a?s-1-n:n;f.data[(i?t*l.width+o:o*l.width+t)*4+3]=Math.round(255*r*r*(3-2*r))}}d.putImageData(f,0,0);let p=l.toDataURL(`image/png`),m=new Image;return m.src=p,m.decode?.().catch(()=>{}),{url:p,length:c,crest:o,read:m}}var Ye=!1,Xe=()=>typeof document<`u`&&!document.hidden&&typeof document.startViewTransition==`function`&&!c.matches,Ze=(e,t,n,r)=>O(e,{span:t??Math.min(innerWidth,innerHeight),keep:n,soft:Qe(n),above:r,skip:n&&(e=>e===n)}),Qe=e=>{if(!e?.hasAttribute(`data-sweep-keep`))return 0;let t=getComputedStyle(e);return Math.max(0,Math.min(parseFloat(t.paddingTop),parseFloat(t.paddingRight),parseFloat(t.paddingBottom),parseFloat(t.paddingLeft))||0)};function $e(e,t,n,r){let i=n>0&&e instanceof HTMLElement?e:null;if(!i)return{to:e=>{},end:()=>{}};let a=i.getBoundingClientRect(),o={origin:i.style.transformOrigin,transform:i.style.transform};return i.style.transformOrigin=`${t.x-a.left}px ${t.y-a.top}px`,{to:e=>void(i.style.transform=`scale(${(1/(1+n*m.pull*Math.max(0,e-r))).toFixed(4)})`),end:()=>{i.style.transformOrigin=o.origin,i.style.transform=o.transform}}}var et=null;function tt({at:e,keep:t,under:n=t,span:r,above:i,tune:a,work:o,change:s,...c}){let l={...Ce,...a},f=c.from??l.from,p=c.colors===void 0?l.colors:c.colors,h=et;et=null;let g=Xe()&&!Ye?d():null,_=g&&l.look===`wave`?Le():null;if(g&&_)return Ue({point:e,keep:t,under:n,span:r,above:i,work:o,change:s,S:l,from:f,colors:p?.length?p:null,taken:h,engine:g,w:_});let v=g&&Oe();if(!g||!v)return h?.lean.end(),!1;Ye=!0;let y=t instanceof HTMLElement?t:null,b=y?.contains(document.activeElement)?document.activeElement:null;y&&(y.inert=!0);let{canvas:x,gl:S,at:C}=v,w=document.documentElement,T=innerWidth,E=innerHeight,D=Math.min(2,devicePixelRatio||1),O=h?.lean.canvas.isConnected?h:null,k=O?O.lean:Ze(e,r,t,i),A=O?.gather??0,j=O?.haze??0,M=$e(t,e,l.sink,A),ee=()=>l.beat>0?Ke(l.beat):void 0,te=p?.length?p:null,ne=f===`center`,N=f===`left`||f===`right`,P=f===`bottom`||f===`right`,F=l.wake>0&&!!te,I=Math.max(.2,l.linger),re=F?I:Math.max(.2,Math.sqrt(4.6/l.tight)),ie=Math.hypot(Math.max(e.x,T-e.x),Math.max(e.y,E-e.y))/E,L=ne?{start:0,end:ie+re}:{start:-.2,end:1+re+l.curve},ae=u(N?e.y/E:e.x/T),oe=(e,t)=>{let n=P?1-t:t;return N?[n*T,e*E]:[e*T,n*E]},se=(t,n=0,r=0)=>{let i=L.start+(L.end-L.start)*t,a=[],o=(e,t)=>a.push(`${(e-n).toFixed(1)}px ${(t-r).toFixed(1)}px`);if(ne){for(let[e,t]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])o(e*T,t*E);for(let t=0;t<=48;t++){let n=t/48*Math.PI*2;o(e.x+Math.cos(n)*i*E,e.y+Math.sin(n)*i*E)}return`polygon(evenodd, ${a.join(`, `)})`}for(let e=0;e<=32;e++){let t=-.02+1.04*e/32,n=u((t-ae)/.5,-1,1);o(...oe(t,i-l.curve*n*n))}return o(...oe(1.02,i+3)),o(...oe(-.02,i+3)),`polygon(${a.join(`, `)})`},R=N?T:E,ce=ne?0:Math.max(0,l.soft)*.5*R/Math.sqrt(l.tight),z=ce>0?Je({zone:ce,along:R,lag:l.curve*R,center:ae,sideways:N,far:P}):null,le=((ne?ie:1+l.curve+ce/R)-L.start)/(L.end-L.start);x.width=Math.round(T*D),x.height=Math.round(E*D),x.style.width=`${T}px`,x.style.height=`${E}px`,S.viewport(0,0,x.width,x.height),S.uniform2f(C.uRes,x.width,x.height),S.uniform1f(C.uTight,l.tight),S.uniform2f(C.uTravel,L.start,L.end),S.uniform1f(C.uHue,v.hue),S.uniform1f(C.uBrightness,w.getAttribute(`data-theme`)===`dark`?l.dim:l.brightness),S.uniform1f(C.uSwell,l.swell),S.uniform1f(C.uCurve,l.curve),S.uniform1f(C.uCenter,ae),S.uniform1f(C.uFrom,Se.indexOf(f)),S.uniform2f(C.uOrigin,e.x*D,e.y*D),S.uniform1f(C.uEdge,l.edge*D),S.uniform1f(C.uTones,l.tones),S.uniform1f(C.uWake,l.wake*D),S.uniform1f(C.uLine,Math.max(.5,l.line)*D),S.uniform1f(C.uDots,l.dots),S.uniform1f(C.uDpr,D),S.uniform1f(C.uLinger,I);let B=ne&&n?n.getBoundingClientRect():null,V=()=>{let e=n?.isConnected?n.getBoundingClientRect():null;if(!n||!e||e.width<=0)return;let t=Math.min(e.width/2,e.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);S.uniform4f(C.uUnder,(e.left+e.width/2)*D,(e.top+e.height/2)*D,e.width/2*D,e.height/2*D),S.uniform1f(C.uUnderR,t*D)};S.uniform4f(C.uUnder,0,0,0,0),B&&V();let H=B?Math.max(Math.hypot(B.left-e.x,B.top-e.y),Math.hypot(B.right-e.x,B.top-e.y),Math.hypot(B.left-e.x,B.bottom-e.y),Math.hypot(B.right-e.x,B.bottom-e.y)):0,U=[(H+24)/(L.end*E),(H+24)/(L.end*E)+.3/L.end].map(e=>u(e,0,.98)),ue=e=>1-$(u((e-U[0])/Math.max(.001,U[1]-U[0])));if(S.uniform1f(C.uStops,+!!te),te)for(let e=0;e<4;e++)S.uniform3f(C[`uC${e}`],...Ge(te[e%te.length]));let{a:de,b:fe,c:W,d:pe}=l.palette;S.uniform3f(C.uPalA,de[0],de[1],de[2]),S.uniform3f(C.uPalB,fe[0],fe[1],fe[2]),S.uniform3f(C.uPalC,W[0],W[1],W[2]),S.uniform3f(C.uPalD,pe[0],pe[1],pe[2]),S.clearColor(0,0,0,0),S.clear(S.COLOR_BUFFER_BIT),document.body.appendChild(x);let me=l.hold>=l.strike,G=`waiting`,K=performance.now(),he=0,q=0,ge=0,_e=1,ve=1,ye={gather:A,haze:j,progress:0,strength:0},J=null,be=[],Y=new Set,X=()=>{J?.skipTransition(),k?.end(),k=null},xe=e=>{X(),e instanceof PointerEvent&&e.isPrimary&&e.button===0&&qe(e)},we=()=>{J=null;for(let e of be)e.cancel();be=[];for(let e of Ee)removeEventListener(e,xe,!0);w.removeAttribute(`data-sweep`),Me(Y),t?.removeAttribute(`data-sweep-kept`),G===`run`&&X()},Z=()=>{ge=performance.now(),_e=ye.strength,ve=ye.gather,G=`run`},De=()=>{G=`turn`,k?.still(),Ae(Y),w.setAttribute(`data-sweep`,``),B&&t?.setAttribute(`data-sweep-kept`,``);let e=Promise.resolve(),n=!1,r=document.startViewTransition(async()=>{e=Promise.resolve().then(s),n=!await Promise.race([e.then(()=>!0,()=>!0),Ke(Te).then(()=>!1)]),n||Ae(Y)});J=r,r.finished.catch(()=>{}).then(we),r.ready.then(()=>{if(n){r.skipTransition(),e.catch(()=>{}).then(()=>{X(),requestAnimationFrame(Z)});return}let t=(e,t=0,n=0)=>{try{let r=w.animate({clipPath:[se(0,t,n),se(1,t,n)]},{duration:1e3,fill:`both`,easing:`linear`,pseudoElement:e});r.pause(),be.push(r)}catch{}},i=(e,t=0,n=0)=>{if(!z)return!1;try{let r=e=>{let r=(L.start+(L.end-L.start)*e)*R-z.crest,i=P?R-r-z.length:r;return N?`${(i-t).toFixed(1)}px ${-n}px`:`${-t}px ${(i-n).toFixed(1)}px`},i=N?`${z.length}px ${E}px`:`${T}px ${z.length}px`,a=`url("${z.url}")`,o=w.animate({maskImage:[a,a],maskSize:[i,i],maskRepeat:[`no-repeat`,`no-repeat`],maskPosition:[r(0),r(1)]},{duration:1e3,fill:`both`,easing:`linear`,pseudoElement:e});return o.pause(),be.push(o),!0}catch{return!1}},a=(e,n=0,r=0)=>void(i(e,n,r)||t(e,n,r));a(`::view-transition-old(root)`);let o=k?.canvas.getBoundingClientRect();if(o&&a(`::view-transition-new(sweep-lean)`,o.left,o.top),B)try{let e=w.animate({opacity:[1,1,0,0],offset:[0,U[0],U[1],1]},{duration:1e3,fill:`both`,easing:`linear`,pseudoElement:`::view-transition-old(sweep-keep)`});e.pause(),be.push(e)}catch{}for(let e of Ee)addEventListener(e,xe,{capture:!0,passive:!0});Z()},()=>e.catch(()=>{}).then(()=>{X(),Z()}))},Q=()=>{k?.end(),k=null,M.end(),J?.skipTransition(),x.remove(),Ye=!1,y&&(y.inert=!1,b?.isConnected&&document.activeElement===document.body&&b.focus({preventScroll:!0}))};return Promise.all([o,Ke(l.gather)]).then(ee).then(()=>{he=performance.now(),q=ye.gather,G=`snap`},Q),g.drive(()=>{if(!Ye)return!1;let e=performance.now(),{gather:t,haze:n,progress:r,strength:i}=ye,a={along:0,ring:0};if(G===`waiting`||G===`snap`){let a=u((e-K)/(l.gather+l.beat));if(t=A+Math.max(0,l.hold-A)*$(a)*a,n=me?Math.max(j,Math.min(1,t)):j,i=(me?1:.55)*$(a),r=l.peek*$(a),G===`snap`){let r=Math.max(l.strike,q),a=r>0?l.snap*(1-q/r):0,o=a>0?u((e-he)/a):1;t=q+(r-q)*We(o),n=j+(1-j)*$(o),i=Math.max(i,$(o)),o>=1&&De()}}else if(G===`run`){let o=e-ge,s=u(o/l.run),c=Math.max(0,1-o/l.release)**2;t=ve*c,n=Math.min(1,ve)*c;let d=l.rippleRun>0?u(o/l.rippleRun):1;a={along:m.peek+(1-m.peek)*(1-(1-d)**2.4),ring:l.ripple*(1-d)**1.2*$(u(o/l.ramp))},r=l.peek+(1-l.peek)*(1-(1-s)**2.4),i=(F?1-$(u((s-.7)/.3)):(1-s)**1.2)*(_e+(1-_e)*$(u(o/l.ramp)));for(let e of be)e.currentTime=u(r)*1e3;if(J&&r>=le&&X(),s>=1)return Q(),!1}return ye={gather:t,haze:n,progress:r,strength:i},k?.lean(t,n),M.to(t),k?.ripple(a.along,a.ring),S.uniform1f(C.uTime,(e-v.born)/1e3),S.uniform1f(C.uProgress,r),S.uniform1f(C.uAlpha,u(i*l.alpha,0,1.5)),S.uniform1f(C.uUnderA,G===`run`?ue(r):1),S.uniform1f(C.uDusk,u(l.dusk)*u(t)),B&&V(),S.clear(S.COLOR_BUFFER_BIT),S.drawArrays(S.TRIANGLE_STRIP,0,4),!0}),!0}function nt(e,t=Ce.from){let n=e.getBoundingClientRect(),r=t===`center`&&e.matches(`[role="slider"]`),i={x:r?n.right-n.height/2:n.left+n.width/2,y:n.top+n.height/2},a=0;for(let e of document.querySelectorAll(`[data-sweep-above]`))a=Math.max(a,e.getBoundingClientRect().bottom);let o=a<i.y?a:0,s=t===`top`?{x:i.x,y:o}:t===`bottom`?{x:i.x,y:innerHeight}:t===`left`?{x:0,y:i.y}:t===`right`?{x:innerWidth,y:i.y}:i,c=t===`center`&&a<i.y?(i.y-a)/m.reach:1/0,l=r&&e.querySelector(`[data-glass-slide="disc"]`)||e;return{at:s,keep:e.closest(`[data-sweep-keep]`)??e,under:l,span:Math.min(innerWidth,innerHeight,c),above:o,from:t}}var rt={look:`band`,gather:620,hold:1,strike:1,snap:440,release:220,run:2700,tight:28,curve:.12,alpha:1.1,brightness:1.15,dim:1.15,swell:.15,tones:0,soft:1.2,dusk:.09},it={dark:{a:[.6845,.4668,.5485],b:[.3523,.3275,.4449],c:[.5,.5,.5],d:[.8777,.2144,.525]},light:{a:[.2145,.5587,.8347],b:[.258,.2285,.173],c:[.5,.5,.5],d:[.3511,.9302,.6401]}};function at(e,t,n){let r=i(t),a=()=>n(t);if(!e||c.matches||r===document.documentElement.dataset.theme){a();return}let{at:o,keep:s,above:l}=nt(e,`center`);tt({at:o,keep:s,above:l,from:`top`,colors:null,tune:{...rt,palette:it[r]},work:Promise.resolve(),change:()=>(0,p.flushSync)(a)})||a()}var ot=o();function st(e){return(0,ot.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,focusable:`false`,children:e})}var ct=[{value:s.light,label:`浅色`,aria:`浅色主题`,icon:st([(0,ot.jsx)(`circle`,{cx:`12`,cy:`12`,r:`4`},`sun`),(0,ot.jsx)(`path`,{d:`M12 2v2m0 16v2m10-10h-2M4 12H2m17.07 7.07-1.42-1.42M6.35 6.35 4.93 4.93m14.14 0-1.42 1.42M6.35 17.65l-1.42 1.42`},`rays`)])},{value:s.system,label:`系统`,aria:`跟随系统主题`,icon:st([(0,ot.jsx)(`rect`,{x:`3`,y:`3`,width:`18`,height:`14`,rx:`2`},`screen`),(0,ot.jsx)(`path`,{d:`M8 21h8m-4-4v4`},`stand`)])},{value:s.dark,label:`深色`,aria:`深色主题`,icon:st([(0,ot.jsx)(`path`,{d:`M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z`},`moon`)])}];function lt({themeMode:e,onThemeChange:n,compact:r=!1}){let i=(0,f.useRef)(null),a=(0,f.useMemo)(()=>ct.map(e=>({value:e.value,label:r?``:e.label,icon:e.icon,"aria-label":e.aria})),[r]);function o(e){let t=a.findIndex(t=>t.value===e),r=i.current?.querySelectorAll(`[role="radio"]`)[t];at(r,e,n)}return(0,ot.jsx)(`div`,{ref:i,"data-sweep-keep":``,className:r?`w-fit`:`w-full`,children:(0,ot.jsx)(t,{"aria-label":`外观主题`,size:`md`,value:e,onValueChange:o,options:a,className:`rounded-full ${r?``:`w-full justify-between`}`})})}export{T as a,m as i,nt as n,E as o,tt as r,lt as t};