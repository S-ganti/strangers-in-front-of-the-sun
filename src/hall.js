// Turns the plan into something you can stand in. One draw for the building, one for the floor, then lamps, prints, lettering, people.
import * as T from 'three'
import { HALLS, MATERIALS } from './plan.js'
import CHARTS from './charts.json' with { type: 'json' }
import FIG from './figures.json' with { type: 'json' }

export const U = {   // shared by every material in the building
  uEye: { value: new T.Vector3() }, uTime: { value: 0 }, uExp: { value: 1 }, uRes: { value: new T.Vector2(1, 1) }, uMir: { value: 0 },
  uLampP: { value: Array.from({ length: 5 }, () => new T.Vector4()) }, uLampC: { value: Array.from({ length: 5 }, () => new T.Vector3()) },
  uFog: { value: new T.Vector4(0, 0, 0, 0) }, uNoise: { value: null }, uYou: { value: new T.Vector4() }, uSun: { value: new T.Vector3(0, 1, 0) }, uSunC: { value: new T.Vector3() },
  uShadow: { value: null }, uShadowM: { value: new T.Matrix4() }, uYouMask: { value: null }, uLift: { value: 0 }
}
export const COMMON = /* glsl */`
uniform vec3 uEye; uniform float uTime, uExp, uMir, uLift; uniform vec2 uRes; uniform vec4 uLampP[5]; uniform vec3 uLampC[5]; uniform vec4 uFog;
vec3 enc(vec3 c){ c = clamp(c, 0., 1.); return mix(1.055*pow(c, vec3(1./2.4)) - .055, c*12.92, lessThan(c, vec3(.0031308))); }
vec3 film(vec3 x){ x = max(x*uExp, 0.); return (x*(2.51*x + .03))/(x*(2.43*x + .59) + .14); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056, .00583715)))); }
// Light scattered toward the eye by the air in front of p: the closed form of 1/d^2 along the view ray, for each lamp.
vec3 air(vec3 p){
  vec3 d = p - uEye, s = vec3(0.); float L = length(d); d /= L;
  for (int i = 0; i < 5; i++) { if (uLampP[i].w <= 0.) break; vec3 l = uLampP[i].xyz - uEye; float b = dot(l, d), h = sqrt(max(dot(l, l) - b*b, uLampP[i].w*uLampP[i].w)); s += uLampC[i]*(atan((L - b)/h) + atan(b/h))/h; }
  return s;
}
vec4 show(vec3 c, vec3 p){ float k = 1. - exp(-uFog.w*max(0., length(p - uEye) - 5.)); c = mix(c + air(p), uFog.rgb, k); return vec4(enc(film(c) + uLift) + (ign(gl_FragCoord.xy) - .5)/200., 1.); }`
const VERT = /* glsl */`uniform float uMir; attribute vec2 uvl; attribute vec4 mat; varying vec2 vL; varying vec3 vP, vN; varying vec4 vM;
void main(){ vL = uvl; vM = mat; vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position, 1.); }`
const SURF = /* glsl */`
uniform sampler2D uLight, uNoise, uYouMask; uniform vec3 uSun, uSunC; uniform vec4 uYou;
#ifdef SUN
uniform highp sampler2DShadow uShadow; uniform mat4 uShadowM;
float sunlit(vec3 p, vec3 n){
  vec4 q = uShadowM*vec4(p + n*.035, 1.); vec3 s = q.xyz*.5 + .5; float a = 0.;
  if (s.x < 0. || s.x > 1. || s.y < 0. || s.y > 1.) a = 1.; else { vec2 t = vec2(.75/4096.); a = .25*(texture(uShadow, s + vec3(t.x, t.y, 0.)) + texture(uShadow, s + vec3(-t.x, t.y, 0.)) + texture(uShadow, s + vec3(t.x, -t.y, 0.)) + texture(uShadow, s - vec3(t.x, t.y, 0.))); }
  return a;
}
#endif
// The visitor is a stranger too: a flat figure turned square to the sun, tested along the ray from the surface to the light.
float you(vec3 p){
  vec2 f = normalize(uSun.xz); vec3 d = vec3(uYou.xyz) - p; float t = dot(d.xz, f)/length(uSun.xz); if (t < .02 || uYou.w <= 0.) return 0.;
  vec3 h = p + uSun*t; vec2 q = vec2(dot(h.xz - uYou.xz, vec2(-f.y, f.x))/(1.86*FIGA) + .5, (h.y - uYou.y)/1.86); if (q.x < 0. || q.x > 1. || q.y < 0. || q.y > 1.) return 0.;
  return textureLod(uYouMask, q, clamp(t*.35, 0., 3.5)).r*uYou.w;
}
vec3 surface(vec3 p, vec3 n, vec3 alb, float id){
  vec2 q = abs(n.y) > .5 ? p.xz : abs(n.x) > .5 ? p.zy : p.xy; vec4 a = texture2D(uNoise, q*.11), b = texture2D(uNoise, q*.83 + a.xy*.03), c = texture2D(uNoise, q*4.1);
  float k = 1. + (a.r - .5)*.10 + (b.g - .5)*.08 + (c.b - .5)*.05;
  if (id > .5 && id < 1.5) { vec2 g = q/vec2(1.5, 1.); g.x += .5*mod(floor(g.y), 2.); vec2 f = abs(fract(g) - .5)*vec2(1.5, 1.), w = fwidth(q)*1.2 + .004; vec2 e = smoothstep(vec2(.75, .5) - w, vec2(.75, .5) - .001, f); k *= 1. - .34*max(e.x, e.y)*clamp(.012/max(w.x, w.y)*2., 0., 1.); k += (texture2D(uNoise, floor(g)*.37).r - .5)*.10; }
  if (id > 1.5 && id < 2.5) { float s = fract(q.x/.62), w = fwidth(q.x/.62) + .004; k *= 1. - .30*(1. - smoothstep(0., w*1.6, min(s, 1. - s)))*clamp(.03/w, 0., 1.); k += (texture2D(uNoise, vec2(floor(q.x/.62)*.071, q.y*.02)).g - .5)*.16; }
  return alb*k; }`
const FRAG = COMMON + SURF + /* glsl */`
varying vec2 vL; varying vec3 vP, vN; varying vec4 vM;
void main(){ vec3 L = texture2D(uLight, vL).rgb;
#ifdef SUN
  float c = dot(vN, uSun); if (c > 0.) { float s = sunlit(vP, vN); if (s > 0.) L += uSunC*c*s*(1. - .97*you(vP)); }
#endif
  gl_FragColor = show(surface(vP, vN, vM.rgb, vM.a)*L, vP); }`
const FLOOR = COMMON + SURF + /* glsl */`
uniform sampler2D uMirror; uniform float uWater; varying vec2 vL; varying vec3 vP, vN; varying vec4 vM;
void main(){ vec3 V = uEye - vP; float D = length(V); V /= D; vec2 r = vec2(0.), q = vP.xz;
  if (uWater > .5) {   // three crossing swells of noise, fading with distance so the far water lies flat
    r += texture2D(uNoise, q*.055 + vec2(uTime*.006, uTime*.011)).rg - .5; r += .6*(texture2D(uNoise, q*.17 - vec2(uTime*.013, uTime*.009)).gb - .5); r += .35*(texture2D(uNoise, q*.6 + vec2(-uTime*.03, uTime*.026)).br - .5); r *= 1.25/(1. + D*.035); if (vM.a > 2.5) r *= .16;
  } else r = (texture2D(uNoise, q*.35).rg - .5)*.10;
  vec2 uv = gl_FragCoord.xy/uRes + r*vec2(.012, uWater > .5 ? .055 : .012); float f = pow(1. - clamp(V.y + r.x*.12, 0., 1.), 5.);
  vec3 R = texture2D(uMirror, uv).rgb; if (uWater < .5) { float k = .004 + .012*clamp(D*.04, 0., 1.); R = (R*2. + texture2D(uMirror, uv + vec2(0., k)).rgb + texture2D(uMirror, uv - vec2(0., k)).rgb)*.25; }
  float F = uWater > .5 ? (vM.a > 2.5 ? .30 + .70*pow(f, .8) : .06 + .94*f) : .10 + .62*f; vec3 c = surface(vP, vN, vM.rgb, vM.a)*texture2D(uLight, vL).rgb*(1. - F);
  gl_FragColor = show(c, vP); vec3 g = gl_FragColor.rgb; g = 1. - (1. - g)*(1. - R*F*(uWater > .5 ? vec3(.86, .95, .96) : vec3(1.))); gl_FragColor.rgb = g + (ign(gl_FragCoord.xy + 7.) - .5)/220.; }`
const LAMPV = /* glsl */`attribute vec4 emit, info; varying vec4 vE, vI; varying vec2 vQ; varying vec3 vP; void main(){ vE = emit; vI = info; vQ = uv; vP = position; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position, 1.); }`
const LAMPF = COMMON + /* glsl */`uniform sampler2D uNoise; varying vec4 vE, vI; varying vec2 vQ; varying vec3 vP;
void main(){ float a = 1.; vec3 e = vE.rgb; vec2 q = vQ;
  if (vI.x < .5) { float r = length(q), w = fwidth(r); a = 1. - smoothstep(1. - w*1.5, 1., r); float n = texture2D(uNoise, q*.16 + vec2(uTime*.003, -uTime*.002)).r; e *= (.80 + .20*sqrt(max(0., 1. - r*r)))*(.93 + .14*n); if (e.b > e.r*8.) e = mix(vec3(.0, .75, 1.5), vec3(5., 9., 11.), smoothstep(1.05, .25, length(q - vec2(-.22, .18)) + (n - .5)*.5)); if (e.r > e.b*1.6) e *= mix(vec3(1., .74, .46), vec3(1.), smoothstep(-1.15, .15, q.y)); }
  else if (vI.x < 1.5) { vec2 p = q*vI.yz; float r = vI.y*.5, h = vI.z - r, d = p.y > h ? length(p - vec2(0., h)) - r : abs(p.x) - r, w = fwidth(d); a = 1. - smoothstep(-w, 0., d); float up = clamp(p.y/vI.z, 0., 1.), n = texture2D(uNoise, vec2(p.x*.05 + vI.w, p.y*.016 - uTime*.02)).r; float st = texture2D(uNoise, vec2(p.x*.9 + vI.w, p.y*.05)).g, k = up + (n - .5)*.5 + (st - .5)*.35, side = 1. - smoothstep(-.55, .0, d); e = mix(vec3(.55, .055, .0), vec3(2.1, .52, .015), smoothstep(-.05, .35, k)); e = mix(e, vec3(6., 3.6, .9), smoothstep(.35, .85, k)*(.35 + .65*side)); e *= .8 + .5*st; }
  else if (vI.x < 2.5) { float s = fract(vI.w*7.3 + uTime*(.035 + .05*fract(vI.w*31.))), k = q.x*.5 + .5, w = vI.y; float h = smoothstep(0., .02, s*1.35 - k)*smoothstep(0., .4, k + 1.25 - s*1.35); float dash = smoothstep(.25, .45, abs(fract(k*w*9.) - .5)*2. + .28); a = h*mix(1., dash, .75); a *= smoothstep(1., .35, abs(q.y)); if (a < .01) discard; gl_FragColor = vec4(enc(film(e*.12)), a); return; }
  else if (vI.x < 3.5) { float g = atan(q.y, q.x)/6.2831853 + vI.w*.13 + uTime*vI.z; float s = fract(g*5.), t = fract(g*13. + vI.w); a = smoothstep(.0, .5, s)*step(s, .985)*(.55 + .45*t); if (a < .02) discard; gl_FragColor = vec4(enc(film(e*a)), a); return; }
  else { float r = length(q), w = fwidth(r), n = texture2D(uNoise, vec2(atan(q.y, q.x)*.6, r*.13 - uTime*.006)).r; float c = exp(-max(0., r - .72)*9.)*(.55 + .9*n); float in_ = 1. - smoothstep(.72 - w*1.5, .72, r); gl_FragColor = vec4(mix(vec3(1.), vec3(0.), in_), in_ + (1. - in_)*c*.0); a = in_; if (a < .004) discard; gl_FragColor = vec4(vec3(0.), a); return; }
  if (a < .004) discard; gl_FragColor = vec4(show(e, vP).rgb, a); }`
const PRINTF = COMMON + SURF + /* glsl */`uniform sampler2D uPhoto; uniform float uOn, uAim; uniform vec3 uN; varying vec2 vQ; varying vec3 vP;
void main(){ vec3 c = texture2D(uPhoto, vQ).rgb; float s = 1.;
#ifdef SUN
  s = mix(.80, 1., sunlit(vP, uN)*(1. - you(vP)));
#endif
  gl_FragColor = vec4(enc(c*s*uOn) + (ign(gl_FragCoord.xy) - .5)/255., 1.); }`
const FLATV = /* glsl */`varying vec2 vQ; varying vec3 vP; void main(){ vQ = uv; vP = (vec4(position, 1.)).xyz; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position, 1.); }`
const TEXTF = COMMON + /* glsl */`uniform sampler2D uMap; uniform vec3 uInk; uniform float uOn; varying vec2 vQ; varying vec3 vP; void main(){ float a = texture2D(uMap, vQ).a*uOn; if (a < .004) discard; gl_FragColor = vec4(uInk, a); }`
const FIGV = /* glsl */`uniform vec3 uAt; uniform vec2 uSize; uniform vec3 uEye; uniform float uFlip; varying vec2 vQ; varying vec3 vP;
void main(){ vQ = vec2(uFlip > 0. ? uv.x : 1. - uv.x, uv.y); vec2 f = normalize(uEye.xz - uAt.xz); vP = uAt + vec3(f.y, 0., -f.x)*position.x*uSize.x + vec3(0., position.y*uSize.y, 0.); gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(vP, 1.); }`
const FIGF = COMMON + /* glsl */`uniform sampler2D uMask, uNoise; uniform float uGone; uniform vec3 uBody; varying vec2 vQ; varying vec3 vP;
void main(){ float m = texture2D(uMask, vQ).r, a = smoothstep(.35, .65, m); if (uGone > 0.) { float in_ = textureLod(uMask, vQ, 5.2).r*.55 + textureLod(uMask, vQ, 6.4).r*.45 + (texture2D(uNoise, vQ*vec2(.25, .6) + vec2(0., -uTime*.012)).r - .5)*.16; a *= smoothstep(uGone*1.15 - .10, uGone*1.15, in_ + .06); } if (a < .01) discard; gl_FragColor = vec4(show(uBody, vP).rgb, a); }`

const mk = (frag, vert, extra, opt = {}) => new T.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms: { ...U, ...extra }, ...opt })
const col = m => MATERIALS[m]
const FLOORS = new Set(['bed', 'film', 'tarFloor'])
const kind = m => m === 'pavement' ? 1 : m === 'petrol' || m === 'dawn' || m === 'petrolDark' ? 2 : m === 'film' ? 3 : 0

function geometry(h, i, pick) {
  const c = CHARTS[i], n = h.patches.length, P = [], N = [], L = [], M = [], I = []; let k = 0
  for (let j = 0; j < n; j++) {
    const p = h.patches[j]; if (!pick(p)) continue; const { o, u, v } = p, [x, y, w, hh] = c.c[j]
    const nn = new T.Vector3(...u).cross(new T.Vector3(...v)).normalize(), a0 = (x + .5) / c.W, a1 = (x + w - .5) / c.W, b0 = (y + .5) / c.H, b1 = (y + hh - .5) / c.H
    for (const [s, t] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { P.push(o[0] + u[0] * s + v[0] * t, o[1] + u[1] * s + v[1] * t, o[2] + u[2] * s + v[2] * t); N.push(nn.x, nn.y, nn.z); L.push(s ? a1 : a0, t ? b1 : b0); M.push(...col(p.mat), kind(p.mat)) }
    I.push(k, k + 1, k + 2, k, k + 2, k + 3); k += 4
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('uvl', new T.Float32BufferAttribute(L, 2)); g.setAttribute('mat', new T.Float32BufferAttribute(M, 4)); g.setIndex(I); return g
}
function lampGeometry(h) {
  const P = [], Q = [], E = [], F = [], I = []; let k = 0
  const quad = (c, u, v, q, e, f) => { for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(c[0] + u[0] * s + v[0] * t, c[1] + u[1] * s + v[1] * t, c[2] + u[2] * s + v[2] * t); Q.push(...q(s, t)); E.push(...e, 1); F.push(...f) } I.push(k, k + 1, k + 2, k, k + 2, k + 3); k += 4 }
  for (const l of h.lights) {
    if (!l.show) continue
    if (l.shape === 'disc') { const u = Math.abs(l.n[2]) > .5 ? [l.r, 0, 0] : [0, 0, l.r], o = l.n.map((v, a) => l.c[a] + v * .012); quad(o, u, [0, l.r, 0], (s, t) => [s, t], l.emit, [0, 0, 0, 0]) }
    else if (l.shape === 'arch') quad([l.c[0] + .012, l.h / 2, l.c[2]], [0, 0, -l.w / 2], [0, l.h / 2, 0], (s, t) => [s * .5, t * .5 + .5], l.emit, [1, l.w, l.h, l.c[2] * .13])
    else quad(l.c, l.u, [0, .06, 0], (s, t) => [s, t], l.emit, [2, Math.hypot(...l.u) * 2, 0, l.seed])
  }
  for (const r of h.rings ?? []) { const w = r.r * .045; for (let j = 0; j < 72; j++) for (const [a, b, c] of [[0, 0, 1]]) { const t0 = j / 72 * 6.28318531, t1 = (j + 1) / 72 * 6.28318531; for (const [t, R, z] of [[t0, r.r, .14], [t1, r.r, .14], [t1, r.r, -.14], [t0, r.r, -.14]]) { P.push(R * Math.cos(t), 3.6 + R * Math.sin(t), r.z + z); Q.push(Math.cos(t), Math.sin(t)); E.push(16, 13.6, 10.8, 1); F.push(3, 0, (r.seed % 2 > 1 ? 1 : -1) * (.035 + .012 * (r.seed % 3)), r.seed) } I.push(k, k + 1, k + 2, k, k + 2, k + 3); k += 4 } }
  if (h.name === 'Noon') quad([0, h.exit.c[1], h.exit.c[2] + .02], [h.exit.r / .72, 0, 0], [0, h.exit.r / .72, 0], (s, t) => [s, t], [0, 0, 0], [4, 0, 0, 0])
  if (!k) return null
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(Q, 2)); g.setAttribute('emit', new T.Float32BufferAttribute(E, 4)); g.setAttribute('info', new T.Float32BufferAttribute(F, 4)); g.setIndex(I); return g
}
function quadAt(p, w, h, dx = 0, dy = 0, dn = 0) { const c = Math.cos(p.yaw), s = Math.sin(p.yaw), g = new T.PlaneGeometry(w, h); g.applyMatrix4(new T.Matrix4().makeRotationY(p.yaw)); g.translate(p.pos[0] + c * dx + s * dn, p.pos[1] + dy, p.pos[2] - s * dx + c * dn); return g }
export function lettering(text, width, size, { ink = [1, 1, 1], ppm = 230, font = '500 {}px "Familjen Grotesk"', leading = 1.22 } = {}) {
  const c = document.createElement('canvas'), x = c.getContext('2d'), W = Math.round(width * ppm), S = size * ppm, f = font.replace('{}', S.toFixed(1)); x.font = f
  const lines = []; let l = ''; for (const w of text.split(' ')) { const t = l ? l + ' ' + w : w; if (x.measureText(t).width > W && l) { lines.push(l); l = w } else l = t } lines.push(l)
  c.width = W; c.height = Math.ceil(S * leading * lines.length + S * .3); x.font = f; x.fillStyle = '#fff'; x.textBaseline = 'alphabetic'; lines.forEach((s, i) => x.fillText(s, 0, S * (.95 + i * leading)))
  const t = new T.CanvasTexture(c); t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 16; return { t, w: width, h: c.height / ppm }
}
export const LAMPS = [   // what the air is lit by, per hall: position, softening radius, strength
  [[0, 4.9, -78, 4.4, [.70, .36, .12]]], [], [[-8.9, 3.4, -3, 2, [.045, .013, .001]], [-8.9, 3.4, -11, 2.4, [.05, .015, .001]], [8.9, 5.3, -39, 3.4, [.001, .055, .10]], [0, 3.3, -104, 3, [.16, .155, .15]], [0, 4, -62, 8, [.004, .016, .05]]], []]
export const EXPOSURE = [.66, .40, .95, 2.6]
const WAY = [[[0, .02, -70], [0, .02, -74]], [[3.2, 0, -21], [-5.5, 0, -34], [3.5, 0, -48], [0, 0, -62]], [[-1, 0, -30], [1, 0, -52], [-.6, 0, -73], [0, 0, -99]], []]
const STAND = [[], [], [], [['pairL', -5.4, -35.5, 1.84, 1], ['pairR', -4.5, -35.9, 1.72, 1], ['street', 5.0, -35.2, 1.86, 1], ['woman', 6.3, -36.4, 1.74, -1], ['walker', -7.6, -37.5, 1.82, 1], ['wader', 8.3, -38.2, 1.8, 1], ['runner', -10.4, -34, 1.85, 1], ['child1', -6.4, -37, 1.25, 1], ['child2', 7.3, -37.4, 1.2, 1], ['waiter', 10.6, -35.4, 1.84, 1]]]

export class Building {
  constructor(renderer, figs) { this.r = renderer; this.figs = figs; this.halls = []; this.mirror = null; this.shadowReady = false }
  async light(i) {
    const r = await fetch(`data/light${i}.bin`); if (!r.ok) throw Error('light ' + r.status); const c = CHARTS[i]
    const b = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
    const t = new T.DataTexture(new Uint32Array(b), c.W, c.H, T.RGBFormat, T.UnsignedInt5999Type); t.internalFormat = 'RGB9_E5'; t.minFilter = t.magFilter = T.LinearFilter; t.generateMipmaps = false; t.needsUpdate = true; return t
  }
  async hall(i, photo) { return this.halls[i] ??= this.make(i, photo) }
  async make(i, photo) {
    const h = HALLS[i], light = await this.light(i), scene = new T.Scene(), root = new T.Group(), sun = !!h.sun; scene.add(root); scene.matrixWorldAutoUpdate = true
    const def = { FIGA: (FIG.stranger.w / FIG.stranger.h).toFixed(4), ...(sun ? { SUN: 1 } : {}) }, out = { i, h, scene, root, prints: [], people: [], air: LAMPS[i] }
    const add = (g, m, order = 0) => { const o = new T.Mesh(g, m); o.frustumCulled = false; o.renderOrder = order; o.matrixAutoUpdate = false; root.add(o); return o }
    const isFloor = p => FLOORS.has(p.mat)
    out.body = add(geometry(h, i, p => !isFloor(p)), mk(FRAG, VERT, { uLight: { value: light } }, { defines: def }))
    if (h.mirror) out.floor = add(geometry(h, i, isFloor), mk(FLOOR, VERT, { uLight: { value: light }, uMirror: { value: null }, uWater: { value: h.mirror === 'water' ? 1 : 0 } }, { defines: def }))
    if (sun) this.shadow(h, out.body.geometry)
    const lg = lampGeometry(h); if (lg) add(lg, mk(LAMPF, LAMPV, {}, { transparent: true, side: T.DoubleSide, depthWrite: false }), 1)
    for (const p of h.prints) {
      if (p.id === 13) { out.you = p; out.prints.push({ ...p, mesh: null }); const t = lettering(p.text, p.w, .42); add(new T.PlaneGeometry(t.w, t.h * 2.3).rotateX(-Math.PI / 2).translate(p.pos[0], .006, p.pos[2] + .6 + t.h * 1.15), mk(TEXTF, FLATV, { uMap: { value: t.t }, uInk: { value: new T.Vector3(.055, .055, .06) }, uOn: { value: 1 } }, { transparent: true, depthWrite: false }), 4); continue }
      const o = { ...p, on: { value: 1 } }
      if (h.sun) { const s = add(quadAt(p, p.w + .5, p.h + .5, .05, -.1, -.008), mk(COMMON + /* glsl */`varying vec2 vQ; varying vec3 vP; uniform vec2 uS; void main(){ vec2 d = abs(vQ - .5)*uS - uS*.5 + .25; float k = length(max(d, 0.)); gl_FragColor = vec4(0., 0., 0., .5*exp(-k*k*70.)); }`, FLATV, { uS: { value: new T.Vector2(p.w + .5, p.h + .5) } }, { transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 }), 2); s.name = 'contact' }
      o.mesh = add(quadAt(p, p.w, p.h, 0, 0, h.sun ? .03 : 0), mk(PRINTF, FLATV, { uPhoto: { value: photo(p.id) }, uOn: o.on, uN: { value: new T.Vector3(...p.n) } }, { defines: def }), 3); o.mesh.userData.print = o
      const pale = p.line === 'dark', size = i === 3 ? .42 : p.w > 5 ? .245 : .215, t = lettering(p.text, p.w > 5 ? p.w * .8 : p.w + .1, size)
      if (i === 3) add(new T.PlaneGeometry(t.w, t.h * 2.3).rotateX(-Math.PI / 2).translate(p.pos[0] - (p.w - t.w) / 2, .006, p.pos[2] + .6 + t.h * 1.15), mk(TEXTF, FLATV, { uMap: { value: t.t }, uInk: { value: new T.Vector3(.055, .055, .06) }, uOn: { value: 1 } }, { transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }), 4)
      else add(quadAt(p, t.w, t.h, -(p.w - t.w) / 2, -p.h / 2 - .2 - t.h / 2, .004), mk(TEXTF, FLATV, { uMap: { value: t.t }, uInk: { value: new T.Vector3(...(pale ? [.80, .82, .82] : [.055, .055, .06])) }, uOn: { value: 1 } }, { transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), 4)
      out.prints.push(o)
    }
    const person = (name, at, height, flip = 1) => { const f = FIG[name], g = new T.PlaneGeometry(1, 1).translate(0, .5, 0), u = { uAt: { value: new T.Vector3(...at) }, uSize: { value: new T.Vector2(height * f.w / f.h, height) }, uFlip: { value: flip }, uMask: { value: this.figs[name] }, uGone: { value: 0 }, uBody: { value: new T.Vector3(.004, .004, .005) } }; const m = add(g, mk(FIGF, FIGV, u, { transparent: true, side: T.DoubleSide }), 5); return { m, u } }
    if (WAY[i].length) { out.stranger = { ...person('stranger', WAY[i][0], 1.9), way: WAY[i], k: 0 } }
    for (const [n, x, z, s, f] of STAND[i]) out.people.push(person(n, [x, 0, z], s, f))
    if (h.spawn && i === 3) out.fog = [1, 1, 1, .020]
    return out
  }
  shadow(h, geo) {
    const rt = new T.WebGLRenderTarget(4096, 4096, { count: 1, format: T.RedFormat }), d = new T.DepthTexture(4096, 4096, T.UnsignedIntType); d.compareFunction = T.LessEqualCompare; d.minFilter = d.magFilter = T.LinearFilter; rt.depthTexture = d
    const cam = new T.OrthographicCamera(), dir = new T.Vector3(...h.sun.dir); cam.position.copy(dir.clone().multiplyScalar(90)).add(new T.Vector3(0, 0, -30)); cam.lookAt(0, 0, -30); cam.updateMatrixWorld(); const inv = cam.matrixWorldInverse.copy(cam.matrixWorld).invert()
    const b = new T.Box3(); for (const x of [-12.5, 12.5]) for (const y of [0, 9.7]) for (const z of [-67, 7.5]) b.expandByPoint(new T.Vector3(x, y, z).applyMatrix4(inv))
    cam.left = b.min.x; cam.right = b.max.x; cam.bottom = b.min.y; cam.top = b.max.y; cam.near = -b.max.z - 1; cam.far = -b.min.z + 1; cam.updateProjectionMatrix()
    const s = new T.Scene(), m = new T.Mesh(geo, new T.MeshBasicMaterial({ side: T.DoubleSide, colorWrite: false })); m.frustumCulled = false; s.add(m); this.r.setRenderTarget(rt); this.r.clear(); this.r.render(s, cam); this.r.setRenderTarget(null)
    U.uShadow.value = d; U.uShadowM.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); U.uSun.value.copy(dir); U.uSunC.value.set(...h.sun.col)
  }
  enter(hall) {
    hall.air.concat(Array(5).fill(null)).slice(0, 5).forEach((a, k) => { if (a) { U.uLampP.value[k].set(a[0], a[1], a[2], a[3]); U.uLampC.value[k].set(...a[4]) } else U.uLampP.value[k].w = 0 })
    U.uFog.value.set(...(hall.fog ?? [0, 0, 0, 0])); U.uExp.value = EXPOSURE[hall.i]; if (hall.stranger) { hall.stranger.k = 0; hall.stranger.u.uAt.value.set(...hall.stranger.way[0]); hall.stranger.u.uGone.value = 0 }
  }
  // The stranger is always ahead. Come within a few metres and there is nobody there.
  people(hall, eye, dt, calm) {
    const s = hall.stranger; if (!s) return; const a = s.u.uAt.value, d = Math.hypot(a.x - eye.x, a.z - eye.z), g = s.u.uGone, near = !calm && (d < 8 || eye.z < a.z + 1)
    g.value = Math.min(1, Math.max(0, g.value + (near ? dt * .9 : -dt * .5))); if (g.value >= 1) { const n = Math.min(s.way.length - 1, s.k + 1); if (n !== s.k) { s.k = n; a.set(...s.way[n]) } }
  }
  draw(hall, cam, target = null, scale = .5) {
    const r = this.r, bg = hall.i === 3 ? 0xffffff : hall.i === 1 ? 0x0a0a0b : 0; U.uEye.value.copy(cam.position)
    if (hall.floor) {
      const s = r.getDrawingBufferSize(new T.Vector2()), w = Math.max(2, Math.round(s.x * scale)), hh = Math.max(2, Math.round(s.y * scale)); this.mirror ??= new T.WebGLRenderTarget(w, hh, { samples: 0, depthBuffer: true }); if (this.mirror.width !== w || this.mirror.height !== hh) this.mirror.setSize(w, hh)
      hall.floor.visible = false; hall.root.scale.y = -1; U.uEye.value.y *= -1; U.uMir.value = 1; hall.root.updateMatrixWorld(true); r.setRenderTarget(this.mirror); r.setClearColor(bg, 1); r.clear(); r.render(hall.scene, cam)
      hall.floor.visible = true; hall.root.scale.y = 1; U.uEye.value.y *= -1; U.uMir.value = 0; hall.root.updateMatrixWorld(true); hall.floor.material.uniforms.uMirror.value = this.mirror.texture; U.uRes.value.copy(s)
    }
    r.setRenderTarget(target); r.setClearColor(bg, 1); r.clear(); r.render(hall.scene, cam)
  }
}
export function noiseTexture(n = 256) {   // tileable, four independent channels, three octaves
  const a = new Uint8Array(n * n * 4); let s = 1234567; const R = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  for (let c = 0; c < 4; c++) { const f = new Float32Array(n * n); let amp = .5, tot = 0; for (const g of [8, 16, 32, 64]) { const q = Float32Array.from({ length: g * g }, R); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / n * g, v = y / n * g, i = u | 0, j = v | 0; let fx = u - i, fy = v - j; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); const A = q[j * g + i], B = q[j * g + (i + 1) % g], C = q[((j + 1) % g) * g + i], D = q[((j + 1) % g) * g + (i + 1) % g]; f[y * n + x] += amp * ((A + (B - A) * fx) * (1 - fy) + (C + (D - C) * fx) * fy) } tot += amp; amp *= .55 } let lo = 9, hi = -9; for (const v of f) { lo = Math.min(lo, v); hi = Math.max(hi, v) } for (let k = 0; k < n * n; k++) a[k * 4 + c] = (f[k] - lo) / (hi - lo) * 255 }
  const t = new T.DataTexture(a, n, n, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t
}
export { FIG }
