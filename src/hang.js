// A place where photographs live. The first one hangs in the world; when it is touched it comes loose, runs like wet
// paint along the lines of its own drawing, breaks into grains, and the grains settle as the next photograph.
import * as T from 'three'
import { COMMON } from './glsl.js'
import { U, mat, mesh } from './engine.js'
import { sizeOf } from './story.js'
import { mix, clamp, smooth, rng } from './geo.js'
const val = value => ({ value }), SIM = 256, GX = 236, GY = 168
const FLOW = /* glsl */`
float lum(vec3 c){ return dot(c, vec3(.3, .59, .11)); }
// The flow map of a photograph is the photograph: along its edges, never across them.
vec2 flowOf(sampler2D t, vec2 u, sampler2D n){ float e = .013, l = 4.6; vec2 g = vec2(lum(textureLod(t, u + vec2(e, 0.), l).rgb) - lum(textureLod(t, u - vec2(e, 0.), l).rgb), lum(textureLod(t, u + vec2(0., e), l).rgb) - lum(textureLod(t, u - vec2(0., e), l).rgb)); vec2 f = vec2(-g.y, g.x)*3.2 + (texture2D(n, u*.55).rg - .5)*1.1; return f/(1. + length(f)); }`
const PLACE = /* glsl */`uniform vec3 uPos, uRight, uN; uniform vec2 uSize, uSizeA, uSizeB; uniform float uRelief, uBend, uSquare, uP, uExp, uLook; uniform sampler2D uA, uB, uSim;
vec2 inA(vec2 u){ return (u - .5)*uSize/uSizeA + .5; } vec2 inB(vec2 u){ return (u - .5)*uSize/uSizeB + .5; }`
const BLEND = { transparent: true, depthWrite: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor }
const FILM = /* glsl */`vec3 film(vec3 x){ return clamp((x*(2.51*x + .03))/(x*(2.43*x + .59) + .14), 0., 1.); }`
const VERT = FLOW + PLACE + /* glsl */`uniform float uTime; varying vec2 q; varying vec3 vP;
void main(){ q = uv; vec4 s = textureLod(uSim, uv, 0.); float l = mix(lum(textureLod(uA, inA(uv), 4.2).rgb), lum(textureLod(uB, inB(uv), 4.2).rgb), smoothstep(.3, .7, s.z)); vec2 c = uv*2. - 1.;
  // Displacement: whatever is dark in the photograph stands forward of whatever is light.
  float z = (.42 - l)*uRelief*(1. - pow(max(abs(c.x), abs(c.y)), 6.)) + uBend*((1. - c.x*c.x)*(1. - c.y*c.y*.7)*1.1 + .10*sin(c.x*5. + uTime*.9)*sin(c.y*3. - uTime*.6)*(1. - c.x*c.x)) + s.z*(1. - s.z)*4.*uSize.y*.045;
  vP = uPos + uRight*position.x*uSize.x + vec3(0., position.y*uSize.y, 0.) + uN*z; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`
const FRAG = COMMON + FLOW + PLACE + FILM + /* glsl */`uniform float uRag, uFade; varying vec2 q; varying vec3 vP;
void main(){
  vec4 s = texture2D(uSim, q); float front = s.z*(1. - s.z)*4.; vec2 u = q + s.xy; vec2 fa = vec2(0.), fb = vec2(0.); if (s.z > .002) { fa = flowOf(uA, inA(q), uNoise); fb = flowOf(uB, inB(q), uNoise); }
  vec3 a = texture2D(uA, inA(u) + fa*s.z*s.z*.20).rgb, b = texture2D(uB, inB(q + s.xy*(1. - s.z)) - fb*(1. - s.z)*(1. - s.z)*.17).rgb; float n = texture2D(uNoise, q*2.3).r; float m = smoothstep(.40, .60, s.z + (n - .5)*.55*front); vec3 c = mix(a, b, m); c = clamp(c, 0., 1.);
  float ember = pow(front, 3.)*smoothstep(.25, .0, abs(s.z + (n - .5)*.55*front - .5))*uLook;
  // Until you come close, the edge belongs to the world: torn sailcloth, moss, mist.
  vec2 e = min(q, 1. - q)*uSize; float d = min(e.x, e.y), r = texture2D(uNoise, q*uSize*.045).r*.62 + texture2D(uNoise, q*uSize*.21).g*.38, w = fwidth(d) + .001; float torn = smoothstep(0., w*1.5 + .03, d - uRag*max(0., r - .30)*2.6), mist = smoothstep(0., uFade, d + (r - .5)*uFade*.8); float k = mix(torn*(uFade > 0. ? mist : 1.), 1., uSquare); if (k < .01) discard;
  vec3 dir = vP - uEye; float D = length(dir); dir /= D; float h = haze(vP, D)*(1. - uLook); c = mix(c, film(fogC(dir)*uExp), h); gl_FragColor = vec4(c*k + ember*vec3(3.2, 1.25, .25), k*(1. - ember)); }`
const GRAIN_V = FLOW + PLACE + /* glsl */`uniform sampler2D uNoise; uniform float uPx, uTime; attribute vec4 seed; varying vec4 vC;
void main(){ vec2 h = position.xy; vec4 s = textureLod(uSim, h, 0.); float L = 1.5 + 1.1*seed.x, t = s.w/L; if (s.z < .4 || t <= 0. || t >= 1.) { gl_Position = vec4(9., 9., 9., 1.); gl_PointSize = 0.; return; }
  float fly = sin(t*3.14159), e = t*t*(3. - 2.*t); vec2 f = flowOf(uA, inA(h), uNoise); vec3 n = textureLod(uNoise, h*1.7 + seed.yz*.2 + t*.13, 0.).rgb - .5; vec2 g = h - .5; vec3 o = vec3(f*fly*.34 + s.xy*1.4*fly + n.xy*fly*.42 + g*fly*.10, (.05 + .60*seed.w*seed.w)*fly);
  vec3 p = uPos + uRight*(g.x + o.x)*uSize.x + vec3(0., (g.y + o.y + fly*.05*seed.y)*uSize.y, 0.) + uN*(o.z*uSize.y*.62 + .08); vec3 a = textureLod(uA, inA(h), 1.5).rgb, b = textureLod(uB, inB(h), 1.5).rgb; vC = vec4(mix(a, b, smoothstep(.35, .85, t)), smoothstep(0., .08, t)*smoothstep(1., .90, t)); vC.rgb *= 1. + 1.6*pow(fly, 2.)*lum(vC.rgb);
  vec4 c = viewMatrix*vec4(p, 1.); gl_Position = projectionMatrix*c; gl_PointSize = max(1.2, uSize.x/${GX}.*uPx/max(.5, -c.z)*(1.25 - .55*fly + .5*seed.z*fly)); }`
const GRAIN_F = /* glsl */`varying vec4 vC; void main(){ float a = smoothstep(.52, .36, length(gl_PointCoord - .5))*vC.a; if (a < .02) discard; gl_FragColor = vec4(vC.rgb*a, a*.8); }`
const STEP = FLOW + /* glsl */`uniform sampler2D uS, uA, uNoise; uniform vec4 uPt; uniform vec2 uVel; uniform float uDt, uDown, uGrow, uForce, uAsp, uTime; varying vec2 q;
void main(){ vec2 k = vec2(uAsp, 1.); vec4 s0 = texture2D(uS, q), s = texture2D(uS, q - s0.xy*uDt*2.2); vec2 ab = (uPt.zw - uPt.xy)*k, ap = (q - uPt.xy)*k; float t = clamp(dot(ap, ab)/max(dot(ab, ab), 1e-6), 0., 1.), d = length(ap - ab*t), b = exp(-d*d/(.0085))*uDown;
  vec2 f = flowOf(uA, q, uNoise); s.xy = s.xy*exp(-uDt*2.1) - b*uVel*uDt*2.4; s.xy = clamp(s.xy, -.30, .30); float o = (1.2 + uGrow*.55)/256., n = texture2D(uNoise, q*1.9 + .1).g; float nb = max(max(texture2D(uS, q - f*o*2.2).z, texture2D(uS, q + f*o).z), max(max(texture2D(uS, q + vec2(o, 0.)).z, texture2D(uS, q - vec2(o, 0.)).z), max(texture2D(uS, q + vec2(0., o)).z, texture2D(uS, q - vec2(0., o)).z)));
  float z = s0.z + uDt*(b*4.5*step(.001, uGrow) + uGrow*2.3*smoothstep(.12, .75, nb)*(.30 + 1.6*n)) + uForce*uDt; gl_FragColor = vec4(s.xy, clamp(z, 0., 1.), s0.w + (z > .45 ? uDt : 0.)); }`

export class Hang {
  constructor(E, w, j, photos) {
    const p = this.p = w.places[j]; Object.assign(this, { E, w, j, photos, chain: photos.chain(w.i, j), k: 0, tt: -1, prog: 0, square: 0, look: 0, seen: false, acc: 0, ptr: { x: .5, y: .5, px: .5, py: .5, down: 0, vx: 0, vy: 0 } }); const [bend, rag, fade, relief] = [[2.6, 1.1, 0, 1.6], [.9, .35, 0, 1.6], [.8, 3.2, 0, 2.2], [0, 0, 0, 1.6], [0, 0, 7, 1.8]][w.i]; this.rest = { bend, relief }
    this.u = { uPos: val(new T.Vector3(p.x, p.y, p.z)), uRight: val(new T.Vector3(...p.r)), uN: val(new T.Vector3(...p.n)), uSize: val(new T.Vector2()), uSizeA: val(new T.Vector2()), uSizeB: val(new T.Vector2()), uRelief: val(relief), uBend: val(bend), uSquare: val(0), uLook: val(0), uP: val(0), uExp: val(w.exp), uA: val(null), uB: val(null), uSim: val(Hang.zero ??= Object.assign(new T.DataTexture(new Uint8Array(4), 1, 1), { needsUpdate: true })), uRag: val(rag), uFade: val(fade) }
    this.m = mat(VERT, FRAG, BLEND, this.u); this.o = mesh(new T.PlaneGeometry(1, 1, 110, 84), this.m, 5); this.o.frustumCulled = false; this.set(0)
  }
  get id() { return this.chain[this.k][0] } get text() { return this.chain[this.k][1] } get next() { return this.chain[this.k + 1]?.[0] }
  set(k) { this.k = k; const a = this.chain[k][0], b = this.next ?? a, A = sizeOf(a, this.p.area), B = sizeOf(b, this.p.area); this.A = A; this.B = B; this.u.uA.value = this.photos.tex(a); this.u.uB.value = this.photos.tex(b); this.u.uSizeA.value.set(...A); this.u.uSizeB.value.set(...B); this.u.uSize.value.set(...A); this.prog = 0; this.tt = -1; return this }
  get size() { const e = smooth(0, 1, this.prog); return [mix(this.A[0], this.B[0], e), mix(this.A[1], this.B[1], e)] }
  // Only the photograph in front of the visitor gets a simulation and grains.
  wake() {
    if (this.rt) return; const o = { type: T.HalfFloatType, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter }; this.rt = [new T.WebGLRenderTarget(SIM, SIM, o), new T.WebGLRenderTarget(SIM, SIM, o)]; this.clear()
    this.sim = mat('varying vec2 q; void main(){ q = position.xy*.5 + .5; gl_Position = vec4(position.xy, 0., 1.); }', STEP, { depthTest: false, depthWrite: false }, { uS: val(null), uA: this.u.uA, uPt: val(new T.Vector4()), uVel: val(new T.Vector2()), uDt: val(1 / 60), uDown: val(0), uGrow: val(0), uForce: val(0), uAsp: val(1) })
    if (!Hang.grains) { const g = Hang.grains = new T.BufferGeometry(), r = rng(8), a = new Float32Array(GX * GY * 3), s = new Float32Array(GX * GY * 4); for (let i = 0; i < GX * GY; i++) { a[i * 3] = (i % GX + r()) / GX; a[i * 3 + 1] = (Math.floor(i / GX) + r()) / GY; for (let k = 0; k < 4; k++) s[i * 4 + k] = r() } g.setAttribute('position', new T.BufferAttribute(a, 3)); g.setAttribute('seed', new T.BufferAttribute(s, 4)) }
    this.grain = new T.Points(Hang.grains, mat(GRAIN_V, GRAIN_F, { ...BLEND, depthWrite: false }, this.u)); this.grain.frustumCulled = false; this.grain.renderOrder = 8; this.grain.visible = false; this.E.q.scene.add(this.grain); for (const [id] of this.chain) this.photos.tex(id)
  }
  sleep() { if (!this.rt) return; this.u.uSim.value = Hang.zero; this.rt.forEach(t => t.dispose()); this.rt = null; this.grain.parent?.remove(this.grain); this.grain.material.dispose(); this.sim.dispose() }
  clear() { const R = this.E.R; for (const t of this.rt) { R.setRenderTarget(t); R.setClearColor(0, 0); R.clear() } R.setRenderTarget(null); this.u.uSim.value = this.rt[0].texture }
  touch(x, y, down) { const p = this.ptr; if (down && !p.down) { p.px = p.x = x; p.py = p.y = y } p.x = x; p.y = y; p.down = down ? 1 : 0; if (down && this.tt < 0 && this.next && this.photos.loaded(this.next)) { this.tt = 0; return true } }
  update(dt, looking) {
    const u = this.u, k = 1 - Math.exp(-dt * 3); this.square += ((looking ? 1 : 0) - this.square) * k; this.look += ((looking ? 1 : 0) - this.look) * k; if (looking && this.square > .998) this.square = this.look = 1; u.uSquare.value = this.square; u.uLook.value = this.look; u.uRelief.value = this.rest.relief * (1 - this.look * .9); u.uBend.value = this.rest.bend * (1 - this.look); this.m.transparent = this.square < 1; if (!this.rt) return
    let done = false; this.acc = Math.min(this.acc + dt, .034); while (this.acc >= 1 / 61) { this.acc -= 1 / 60; const p = this.ptr, s = this.sim.uniforms, h = 1 / 60; p.vx = mix(p.vx, (p.x - p.px) / h, .5); p.vy = mix(p.vy, (p.y - p.py) / h, .5); s.uPt.value.set(p.px, p.py, p.x, p.y); s.uVel.value.set(p.vx, p.vy); s.uDown.value = p.down; p.px = p.x; p.py = p.y; if (this.tt >= 0) { this.tt += h * (p.down ? 1 : .92); s.uGrow.value = .5 + 4.6 * smooth(.1, 2.1, this.tt); s.uForce.value = smooth(2.3, 3.1, this.tt) * 2.4; this.prog = smooth(.7, 2.9, this.tt); if (this.tt > 5.3) done = true } else s.uGrow.value = s.uForce.value = 0
      s.uAsp.value = this.size[0] / this.size[1]; s.uS.value = this.rt[0].texture; this.E.pass(this.sim, this.rt[1]); this.rt.reverse(); u.uSim.value = this.rt[0].texture } this.E.R.setRenderTarget(null)
    u.uSize.value.set(...this.size); this.grain.visible = this.tt >= 0; if (done) { this.set(this.k + 1); this.clear(); return 'next' } if (this.tt >= 0 && this.tt > 1.5 && !this.said) { this.said = true; return 'say' } if (this.tt < 0) this.said = false
  }
}

// While you stand still in front of a photograph it is drawn once more, straight onto the screen, pixel for pixel:
// whatever the scenery is costing, the picture itself is never softened.
const PRINT_F = FLOW + PLACE + /* glsl */`uniform float uMix; varying vec2 q; varying vec3 vP; void main(){ vec3 c = clamp(texture2D(uA, inA(q)).rgb, 0., 1.); gl_FragColor = vec4(mix(1.055*pow(c, vec3(1./2.4)) - .055, c*12.92, lessThan(c, vec3(.0031308))), uMix); }`
export class Print {
  constructor(E) { this.E = E; this.k = 0; this.s = new T.Scene(); this.s.matrixWorldAutoUpdate = false }
  draw(h, on, cam, dt) {
    this.k = on ? Math.min(1, this.k + dt * 3) : Math.max(0, this.k - dt * 9); if (!h || this.k <= 0) return
    if (this.of !== h) { if (this.o) { this.s.remove(this.o); this.o.material.dispose() } this.of = h; this.o = mesh(h.o.geometry, mat(VERT, PRINT_F, { transparent: true, depthTest: false, depthWrite: false }, { ...h.u, uMix: val(0) })); this.o.frustumCulled = false; this.s.add(this.o) }
    this.o.material.uniforms.uMix.value = this.k; this.E.R.setRenderTarget(null); this.E.R.render(this.s, cam)
  }
}

// A thread of light from the last thing you saw to the next.
export class Guide {
  constructor(scene) { const n = 340, r = rng(2), g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('seed', new T.BufferAttribute(Float32Array.from({ length: n * 4 }, r), 4)); this.u = { a: val(new T.Vector3()), b: val(new T.Vector3()), c: val(new T.Vector3()), uK: val(0) }; this.o = new T.Points(g, mat(/* glsl */`attribute vec4 seed; uniform vec3 a, b, c, uEye; uniform float uTime, uPx, uK; varying float vA; void main(){ float t = fract(seed.x + uTime*(.045 + .02*seed.y)); vec3 p = mix(mix(a, b, t), mix(b, c, t), t); float w = .25 + 1.9*sin(t*3.1416); p += w*vec3(sin(uTime*.8 + seed.y*20. + t*9.), sin(uTime*.6 + seed.z*20. + t*7.), cos(uTime*.7 + seed.w*20.))*(.25 + seed.w); vec4 v = viewMatrix*vec4(p, 1.); gl_Position = projectionMatrix*v; vA = uK*smoothstep(0., .1, t)*smoothstep(1., .9, t)*smoothstep(2.5, 7., -v.z); gl_PointSize = clamp((.05 + .10*seed.z*seed.z)*uPx/max(.5, -v.z), 1.3, 14.); }`, 'varying float vA; uniform vec3 uOrbC; void main(){ float a = smoothstep(.5, .0, length(gl_PointCoord - .5)); gl_FragColor = vec4(uOrbC*.9*a*a*vA, 0.); }', { transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor }, this.u)); this.o.frustumCulled = false; this.o.renderOrder = 11; scene.add(this.o) }
  aim(a, c) { this.u.a.value.set(...a); this.u.c.value.set(...c); this.u.b.value.set((a[0] + c[0]) / 2, Math.max(a[1], c[1]) + 5, (a[2] + c[2]) / 2); this.u.uK.value = 0; this.on = true } update(dt) { this.u.uK.value = clamp(this.u.uK.value + (this.on ? dt : -dt) * .8) }
}
