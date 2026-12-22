export const COMMON = /* glsl */`precision highp float; precision highp sampler3D;
#ifdef PLAIN
#define STEPS 3
#else
#define STEPS 6
#endif
uniform sampler2D uHero, uNoise; uniform sampler3D uAir; uniform vec3 uEye, uHC, uHR, uHU, uLo, uSz; uniform float uHas, uHW, uFog, uGain, uCon, uMono, uTime, uClipY, uDim, uSat;
float ign(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056, .00583715)))); }
vec3 look(vec3 c){ c = max(c, 0.)*uGain; c = max(mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, uSat*(1. - uMono)), 0.); c = pow(1. - exp(-c), vec3(uCon))*uDim; float n = ign(gl_FragCoord.xy) - .5; vec3 s = sqrt(c) + n*.010; return s*s*step(0., s); }
vec3 airAt(vec3 p){ return texture(uAir, (p - uLo)/uSz).rgb; }
// Light hanging in the air between the eye and a surface, taken from the light measured in the room.
vec3 air(vec3 c, vec3 P){ vec3 d = P - uEye; float L = length(d), j = fract(ign(gl_FragCoord.xy + 17.) + floor(uTime*60.)*.61803), dt = L/float(STEPS); d /= L; vec3 s = vec3(0.); for (int i = 0; i < STEPS; i++) { float t = (float(i) + j)*dt; s += airAt(uEye + d*t)*exp(-uFog*t); }
  float f = 1. + 1.6*uHas*pow(max(dot(d, normalize(uHC - uEye)), 0.), 6.); return c*exp(-uFog*L) + s*dt*uFog*f; }
// Where a reflected ray meets the photograph, and how soft it is by then.
vec3 photo(vec3 P, vec3 R, float rough){ if (uHas < .5) return vec3(0.); vec3 N = normalize(cross(uHR, uHU)); float k = dot(R, N); if (k > -.002) return vec3(0.); float t = dot(uHC - P, N)/k; if (t < 0.) return vec3(0.); vec3 q = P + R*t - uHC; vec2 uv = vec2(dot(q, uHR)/dot(uHR, uHR), dot(q, uHU)/dot(uHU, uHU));
  float s = rough*t/length(uHR) + .002; vec2 w = 1. - smoothstep(1. - s, 1. + s, abs(uv)); return textureLod(uHero, clamp(uv, -1., 1.)*.5 + .5, log2(max(s*uHW*.6, 1.))).rgb*w.x*w.y; }
`
export const SOLID_V = /* glsl */`attribute vec4 pos, nrm, lit; uniform vec3 uO; uniform float uS; varying vec3 vP, vN; varying vec4 vL; varying vec2 vM;
void main(){ vP = pos.xyz*uS + uO; vN = nrm.xyz/127.; vM = vec2(nrm.w, pos.w/8000.); vL = lit; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`
export const SOLID_F = COMMON + /* glsl */`varying vec3 vP, vN; varying vec4 vL; varying vec2 vM; uniform sampler2D uStone, uPave, uMirror; uniform vec2 uRes; uniform float uRip; uniform vec2 uTop;
#ifdef FAR
vec4 tri(sampler2D t, vec3 p, vec3 n, vec3 dx, vec3 dy){ return vec4(0., 0., 0., 0.711); }
#else
vec4 tri(sampler2D t, vec3 p, vec3 n, vec3 dx, vec3 dy){ vec3 w = abs(n); w *= w; w *= w; w *= w; w /= w.x + w.y + w.z; vec4 o = vec4(0.);
  if (w.x > .02) { vec3 c = textureGrad(t, p.zy, dx.zy, dy.zy).rgb; o += w.x*vec4(0., c.g - .5, .5 - c.r, c.b); } if (w.y > .02) { vec3 c = textureGrad(t, p.xz, dx.xz, dy.xz).rgb; o += w.y*vec4(.5 - c.r, 0., c.g - .5, c.b); } if (w.z > .02) { vec3 c = textureGrad(t, p.xy, dx.xy, dy.xy).rgb; o += w.z*vec4(.5 - c.r, c.g - .5, 0., c.b); } return mix(o, vec4(0., 0., 0., 0.711), smoothstep(28., 44., length(vP - uEye))); }
#endif
void main(){
#ifdef PLAIN
  if (vP.y < uClipY) discard;
#endif
  vec3 n = normalize(vN), v = uEye - vP; float D = length(v); v /= D; int m = int(vM.x + .5); vec3 E = max(vL.rgb, 0.)*(1. - smoothstep(uTop.x, uTop.y, vP.y)*.985); float see = clamp(vL.a, 0., 1.), tone = vM.y; vec3 dx = dFdx(vP), dy = dFdy(vP);
  float big = texture2D(uNoise, vec2(vP.x + vP.z*.7, vP.y)*.021).r, run = texture2D(uNoise, vec2((vP.x + vP.z)*.33, vP.y*.016)).g, fine = texture2D(uNoise, vP.xz*.35 + vP.y*.21).b, rough = .7, alb, F0 = .04, bump = 1.; vec3 nb = n, c;
#ifdef FLOOR
  float nv = max(dot(n, v), 0.); vec2 s = gl_FragCoord.xy/uRes;
  if (m == 2) {      // still water: the room upside down, moved by slow ripples
    vec2 u = vP.xz*.09, x = vP.xz*.31; vec2 r = texture2D(uNoise, u + uTime*vec2(.006, .004)).rg + .6*texture2D(uNoise, x - uTime*vec2(.011, .013)).ba - .8; r *= uRip*(.35 + .65*exp(-D*.02)); vec3 q = textureLod(uMirror, clamp(s + vec2(r.x*.022, -abs(r.y)*.13), .002, .998), .6 + .8*smoothstep(10., 60., D)).rgb; float F = clamp(.34 + .66*pow(1. - nv, 2.2), 0., .94); gl_FragColor = vec4(q*F*uDim + look(air(E*.02, vP))*(1. - F), 1.); return; }
  vec4 t = tri(uPave, vP/4.8, n, dx/4.8, dy/4.8); nb = normalize(n + t.xyz*1.6); alb = .40*t.w*tone*(.6 + .7*big); float wet = smoothstep(.40, .62, texture2D(uNoise, vP.xz*.037).r*.65 + texture2D(uNoise, vP.xz*.13).g*.35 + (.45 - t.w)*.35), k = clamp(mix(.10, .52, wet) + .62*pow(1. - nv, 3.), 0., .9);
  c = E*alb*(1. - .5*wet); vec3 q = textureLod(uMirror, clamp(s + t.xz*mix(.05, .006, wet) + (texture2D(uNoise, vP.xz*.8 + uTime*.01).rg - .5)*.004*uRip, .002, .998), mix(3.6, .7, wet)).rgb; gl_FragColor = vec4(min(look(air(c, vP)) + q*k*uDim, 1.), 1.);
#else
#ifdef PLAIN
  alb = m == 0 ? .42*tone*mix(.55, 1.25, big) : m == 1 ? .28*tone : m == 3 ? .022*(.6 + big) : m == 4 ? .78*tone : m == 5 ? .10 : .60*tone; gl_FragColor = vec4(look(air(E*alb, vP)), 1.); return;
#endif
  vec4 t = vec4(0., 0., 0., .7); vec3 q = vP/3.6;
  if (m == 0) { t = tri(uStone, q, n, dx/3.6, dy/3.6); alb = .60*t.w*tone*mix(.55, 1.25, big)*(1. - .30*smoothstep(.42, .80, run)*(1. - abs(n.y))); rough = .62 - .22*smoothstep(.5, .7, run); nb = normalize(n + t.xyz*1.9); }
  else if (m == 1) { t = tri(uPave, vP/4.8, n, dx/4.8, dy/4.8); alb = .40*t.w*tone; rough = .35; nb = normalize(n + t.xyz*1.6); }
  else if (m == 3) { alb = .022*(.6 + big); rough = .20 + .22*fine; F0 = .16; nb = normalize(n + (texture2D(uNoise, vec2(vP.x + vP.z, vP.y)*1.7).rgb - .5)*.05); }
  else if (m == 4) { t = tri(uStone, q*.8, n, dx*.8/3.6, dy*.8/3.6); alb = .80*tone*mix(.90, 1.06, t.w)*mix(.93, 1.05, big); rough = .55; nb = normalize(n + t.xyz*.38); }
  else if (m == 5) { t = tri(uStone, q*1.7, n, dx*1.7/3.6, dy*1.7/3.6); alb = .15*t.w*mix(.5, 1.3, fine); rough = .9; nb = normalize(n + (t.xyz*1.6 + (texture2D(uNoise, vP.xz*.9).rgb - .5)*.35)*exp(-D*.06)); }
  else { float w = texture2D(uNoise, vec2((vP.x + vP.z)*2.6, vP.y*.10)).a - .5; alb = .62*tone*(1. + w*.22); rough = .8; nb = normalize(n + vec3(w, 0., -w)*.22); }
  vec3 L; if (uHas > .5) { vec3 e = vP - uHC; L = normalize(uHC + uHR*clamp(dot(e, uHR)/dot(uHR, uHR), -.7, .7) + uHU*clamp(dot(e, uHU)/dot(uHU, uHU), -.7, .7) - vP); }
  else { vec3 h = vec3(1.4, 0., 0.); vec3 o = vP + n*1.5; const vec3 W = vec3(.33); L = normalize(vec3(dot(airAt(o + h.xyy), W) - dot(airAt(o - h.xyy), W), .0001, dot(airAt(o + h.yyx), W) - dot(airAt(o - h.yyx), W)) + n*1e-4); see = .7; }
  float g = max(dot(n, L), .14); bump = mix(1., clamp(max(dot(nb, L), 0.)/g, .15, 2.4), see*.85*exp(-D*.012)); float nv = max(dot(nb, v), 0.); float F = (F0 + (1. - F0)*pow(1. - nv, 5.))*(1. - rough*.75)*(1. - smoothstep(uTop.x, uTop.y, vP.y));
  c = E*alb*bump + photo(vP, reflect(-v, nb), rough)*F*see; gl_FragColor = vec4(look(air(c, vP)), 1.);
#endif
}`
export const PHOTO_V = /* glsl */`uniform vec3 uC, uR, uU; varying vec2 q; varying vec3 vP; void main(){ q = uv; vP = uC + uR*position.x*2. + uU*position.y*2.; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`
// The photograph itself: its own pixels, nothing added.
export const PHOTO_F = /* glsl */`uniform sampler2D uMap; uniform float uShow, uClipY, uOver; varying vec2 q; varying vec3 vP; void main(){ if (vP.y < uClipY) discard; gl_FragColor = vec4(texture2D(uMap, q).rgb*uShow, uOver); }`
export const BLADE_V = /* glsl */`precision highp float; precision highp sampler3D; uniform sampler3D uAir; uniform vec3 uEye, uLo, uSz, uHC; uniform float uTime; vec3 airAt(vec3 p){ return texture(uAir, (p - uLo)/uSz).rgb; }
attribute vec4 a; attribute vec2 b; varying vec3 vC, vP; void main(){ float t = position.y, h = a.w, w = .019*(1. - t*t)*(.8 + .5*b.y), g = sin(uTime*.9 + a.x*.31 + a.z*.23)*.5 + .5*sin(uTime*2.1 + a.x*.9), l = t*t*h*(b.y*.75 + g*.07); vec2 s = vec2(cos(b.x), sin(b.x)); float far = clamp(length(a.xz - uEye.xz)*.05, 1., 4.);
  vP = a.xyz + vec3(s.x*position.x*w*far - s.y*l, t*h*(1. - .2*b.y*t), s.y*position.x*w*far + s.x*l); vec3 sun = normalize(uHC - vP), eye = normalize(vP - uEye); vC = airAt(vP + vec3(0., .4, 0.))*(.03 + .12*t*t + .55*t*t*pow(max(dot(sun, eye), 0.), 10.)); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`
export const BLADE_F = COMMON + /* glsl */`varying vec3 vC, vP; void main(){ gl_FragColor = vec4(look(air(vC, vP)), 1.); }`
export const CARD_V = /* glsl */`attribute vec3 a, b; varying vec2 q; varying vec3 vP; void main(){ q = uv; float w = position.x*.5592*b.y; vP = vec3(a.x + cos(b.x)*w, a.y + uv.y*1.1*b.z, a.z - sin(b.x)*w); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`
export const CARD_F = COMMON + /* glsl */`uniform sampler2D uIron; varying vec2 q; varying vec3 vP; void main(){ if (vP.y < uClipY) discard; float a = texture2D(uIron, q, -1.).r; a = smoothstep(.25, .6, a); if (a < .1) discard; gl_FragColor = vec4(look(air(airAt(vP)*.16, vP)), a); }`
export const BIRD_V = /* glsl */`attribute vec4 a, b; uniform float uTime; uniform vec3 uBox; varying vec3 vP; void main(){ float ph = a.w*6.283, r = 7. + 22.*b.x, sp = (.09 + .06*b.y)*(b.z > .35 ? 1. : -1.), t = ph + uTime*sp; vec3 c = vec3((a.x - .5)*uBox.x*.9 + cos(t)*r*.6, 6.5 + a.y*uBox.y + sin(t*2.3 + ph)*1.3, -uBox.z*(.18 + .66*a.z) + sin(t)*r); vec3 f = normalize(vec3(-sin(t)*.6, .12*cos(t*2.3 + ph), cos(t))*sign(sp)), s = normalize(vec3(f.z, 0., -f.x)), u = cross(s, f);
  float glide = smoothstep(-.2, .5, sin(uTime*.37 + ph*3.)), k = sin(uTime*(8. + 3.*b.w) + ph*9.)*mix(.75, .10, glide) + .12, w = position.x, S = .8 + .5*b.w; vec3 p = (f*position.z + s*w*cos(k*abs(w)*1.3) + u*abs(w)*sin(k)*.9)*S; vP = c + p; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`
export const BIRD_F = COMMON + /* glsl */`varying vec3 vP; void main(){ if (vP.y < uClipY) discard; gl_FragColor = vec4(look(air(vec3(.0004), vP)), 1.); }`
export const QUAD_V = 'varying vec2 q; void main(){ q = position.xy*.5 + .5; gl_Position = vec4(position.xy, 0., 1.); }'
export const PICK_F = 'precision highp float; uniform sampler2D uS; uniform vec2 uPx; varying vec2 q; void main(){ vec3 a = vec3(0.); for (int i = 0; i < 4; i++) { vec3 c = texture2D(uS, q + (vec2(i & 1, i >> 1) - .5)*2.*uPx).rgb; a += c*smoothstep(.45, 1., max(c.r, max(c.g, c.b))); } gl_FragColor = vec4(a/4., 1.); }'
export const DOWN_F = 'precision highp float; uniform sampler2D uS; uniform vec2 uPx; varying vec2 q; void main(){ vec3 c = texture2D(uS, q).rgb*4.; for (int i = 0; i < 4; i++) c += texture2D(uS, q + (vec2(i & 1, i >> 1) - .5)*2.*uPx).rgb; gl_FragColor = vec4(c/8., 1.); }'
export const UP_F = 'precision highp float; uniform sampler2D uS; uniform vec2 uPx; varying vec2 q; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++) { vec2 d = vec2(i & 1, i >> 1)*2. - 1.; c += texture2D(uS, q + d*uPx*.5).rgb*2.; } c += texture2D(uS, q + vec2(uPx.x, 0.)).rgb + texture2D(uS, q - vec2(uPx.x, 0.)).rgb + texture2D(uS, q + vec2(0., uPx.y)).rgb + texture2D(uS, q - vec2(0., uPx.y)).rgb; gl_FragColor = vec4(c/12., 1.); }'
export const PRINT_F = /* glsl */`precision highp float; uniform sampler2D uS, uB; uniform float uTime, uGlow, uGrain; varying vec2 q; float ign(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056, .00583715)))); }
float h(vec2 p){ vec3 a = fract(vec3(p.xyx)*.1031); a += dot(a, a.yzx + 33.33); return fract((a.x + a.y)*a.z); }
vec3 enc(vec3 c){ c = clamp(c, 0., 1.); return mix(1.055*pow(c, vec3(1./2.4)) - .055, c*12.92, lessThan(c, vec3(.0031308))); }
void main(){ vec4 c = texture2D(uS, q); float w = c.a; vec3 b = texture2D(uB, q).rgb*uGlow*w, x = 1. - (1. - c.rgb)*(1. - min(b, .9)); vec2 v = q - .5; x *= 1. - dot(v, v)*.5*w; x = enc(x); float f = floor(uTime*18.), l = dot(x, vec3(.33)); x += (h(gl_FragCoord.xy + f*7.3) - .5)*uGrain*w*(.25 + 1.6*l*(1. - l)) + (ign(gl_FragCoord.xy + 5.) - .5)/255.*w; gl_FragColor = vec4(x, 1.); }`
