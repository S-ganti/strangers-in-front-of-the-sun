// Six things to do, none of them twice. Each one is what the story needs at that moment, and each ends the same way: done, and the story moves.
//   down(p) drag(p) up(p) get the pointer; tick(dt) runs always; self(dt) does it for you (keyboard, gallery film, or if you would rather watch).
import * as T from 'three'
import { inst, mesh, mat, U, OVER, val, v3 } from './engine.js'
import * as G from './glsl.js'
import { mix, clamp, smooth, rng } from './kit.js'
import { sound } from './sound.js'
const damp = (a, b, k, dt) => mix(a, b, 1 - Math.exp(-k * dt)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), Q = new T.Quaternion(), M = new T.Matrix4()
const pose = (o, p, r, s) => { o.matrix.compose(p, Q.setFromEuler(new T.Euler(...r)), v3([s, s, s])); o.matrixWorld.copy(o.matrix) }
export const ACTS = {
  // The river comes up under the arches until every half ring meets its reflection. The photograph fills with it.
  tide(x) {
    let a = 0, to = 0, y0 = 0, t0 = 0, tick = 0; const w = x.q.water.material.uniforms, low = x.q.w.water.y; x.photo.u.uCover.value = 0
    return { down(p) { y0 = p.y; t0 = to }, drag(p) { to = clamp(Math.max(to, t0 + (y0 - p.y) / x.H * 1.7)) }, up() { }, self(dt) { to = clamp(to + dt * .36) },
      tick(dt) { a = damp(a, to, 2.2, dt); if (Math.floor(a * 9) > tick) { tick = Math.floor(a * 9); sound.drop(tick) } w.uY.value = mix(low, 0, smooth(0, 1, a)); w.uRough.value = mix(1.9, .55, a); x.photo.u.uCover.value = a; if (to >= 1 && a > .985) { x.photo.u.uCover.value = 1; w.uY.value = 0; x.done() } }, skip() { w.uY.value = 0; w.uRough.value = .55; x.photo.u.uCover.value = 1 } }
  },
  // Pull the ring back against the evening and let it go.
  throw(x) {
    const h = x.q.hero, c = x.cam, f = x.photo.h, hand = v3(f.at).addScaledVector(v3(f.r), (.592 - .5) * f.w).add(v3([0, (.5 - .055) * f.h, 0])).addScaledVector(v3(f.n), 1.1); let pull = [0, 0], held = false, fly = -1, from, spin = 0, s = 1, auto = 0, D = f.h * .062; h.visible = true
    const rest = () => { const u = c.far * 0, e = c.position, z = v3([0, 0, -1]).applyQuaternion(c.quaternion), r = v3([1, 0, 0]).applyQuaternion(c.quaternion), k = x.wide ? -.30 : -.05, d = 15; return e.clone().addScaledVector(z, d).addScaledVector(r, d * (k + pull[0] * .55)).add(v3([0, d * (-.27 - pull[1] * .34), 0])) }
    return { down(p) { if (fly < 0) { held = true; x0 = p.x; y0 = p.y } }, drag(p) { if (held) pull = [clamp((p.x - x0) / x.H, -.5, .5), clamp((p.y - y0) / x.H, -.1, .45)] }, up() { if (!held) return; held = false; const L = Math.hypot(...pull); if (L > .09) { from = rest(); fly = 0; sound.whoosh() } else pull = [0, 0] },
      self(dt) { if (fly >= 0) return; auto += dt; held = true; pull = [-.18 * smooth(0, 1.1, auto), .30 * smooth(0, 1.1, auto)]; if (auto > 1.4) this.up() },
      tick(dt) { spin += dt * (fly >= 0 ? 9 : .9); if (fly >= 0 && fly < 1) { fly = Math.min(1, fly + dt / 1.75); const t = fly, m = 1 - (1 - t) ** 1.7, p = from.clone().lerp(hand, m); p.y += Math.sin(Math.PI * m) * f.h * .34; pose(h, p, [spin * .8, spin, .3], mix(1.5, D, m)); if (fly >= 1) { sound.catch(); x.done() } } else if (fly >= 1) { s = damp(s, 0, 1.4, dt); pose(h, hand, [.35, spin * .25, .2], D) } else pose(h, rest(), [.5 + pull[1], spin, .25 + pull[0]], 1.5) }, skip() { h.visible = true; fly = 1; pose(h, hand, [.35, 0, .2], D) } }
    var x0, y0
  },
  // Leaves lie over the sleeper. Your hand is the wind.
  wind(x) {
    const f = x.photo.h, n = 760, r = rng(8), P = new Float32Array(n * 4), A = new Float32Array(n * 4), V = new Float32Array(n * 3), rest = new Uint8Array(n), spinV = Float32Array.from({ length: n }, () => (r() - .5) * 6), o = v3(f.at), R = v3(f.r), N = v3(f.n); let last = null, gone = 0, t = 0, over = false, n0 = 0
    for (let i = 0; i < n; i++) { const u = (r() - .5) * f.w * 1.02, v = (r() - .5) * f.h * 1.02, z = .5 + r() * 1.5; P.set([...o.clone().addScaledVector(R, u).add(v3([0, v, 0])).addScaledVector(N, z).toArray(), 1.5 + r() * 1.5], i * 4); A.set([f.yaw + (r() - .5) * .9, (r() - .5) * .9, r() * 6.28, r()], i * 4); rest[i] = 1 }
    const g = inst(new T.PlaneGeometry(1, 1), { at: [P, 4], turn: [A, 4] }, true), m = mesh(g, mat(G.LOOSE_V, G.LOOSE_F, OVER), 7); m.frustumCulled = false; x.q.scene.add(m); x.extra.push(m); const at = g.attributes.at, tu = g.attributes.turn; P.set(at.array); 
    const blow = (px, py, vx, vy, k) => { for (let i = 0; i < n; i++) { const j = i * 4, dx = at.array[j] - o.x, dz = at.array[j + 2] - o.z, u = dx * R.x + dz * R.z, v = at.array[j + 1] - o.y, d = Math.hypot(u - px, v - py), q = f.h * .19; if (d < q) { const s = (1 - d / q) * k, U0 = vx * s + (u - px) / q * 5 * s, V0 = vy * s + (v - py) / q * 5 * s + 3 * s; V[i * 3] += R.x * U0 + N.x * 5 * s; V[i * 3 + 1] += V0; V[i * 3 + 2] += R.z * U0 + N.z * 5 * s; if (s > .1 && rest[i]) { rest[i] = 0; gone++ } } } }
    const brush = (p, dt) => { const h = x.onPhoto(p); if (!h) { last = null; return } const u = (h[0] - .5) * f.w, v = (.5 - h[1]) * f.h; if (last) { const dx = u - last[0], dy = v - last[1], L = Math.hypot(dx, dy); if (L > .02) { blow(u, v, dx * 9, dy * 9, Math.min(1, L * 1.4)); if ((n0 += L) > 4) { n0 = 0; sound.leaves() } } } last = [u, v] }
    return { hover: brush, down(p) { last = null; brush(p) }, drag: brush, up() { last = null }, self(dt) { t += dt; const u = Math.sin(t * 2.6) * f.w * .5, v = mix(-.5, .55, clamp(t / 3.4)) * f.h; blow(u, v, Math.cos(t * 2.6) * 26, 5, .75) },
      tick(dt) { let live = 0; for (let i = 0; i < n; i++) { if (rest[i]) { if (!over) continue; rest[i] = 0; V[i * 3] = R.x * 9 * (r() - .3); V[i * 3 + 1] = 4 + 6 * r(); V[i * 3 + 2] = R.z * 9 * (r() - .3) + N.z * 5 } const j = i * 4; if (at.array[j + 1] < -4) continue; live++; const d = Math.exp(-1.1 * dt); V[i * 3] *= d; V[i * 3 + 2] *= d; V[i * 3 + 1] = V[i * 3 + 1] * d - 6.2 * dt; const s = Math.sin(U.uTime.value * 3 + i); at.array[j] += (V[i * 3] + s * .9) * dt; at.array[j + 1] += V[i * 3 + 1] * dt; at.array[j + 2] += V[i * 3 + 2] * dt; tu.array[j] += spinV[i] * dt; tu.array[j + 1] += spinV[i] * .7 * dt } if (live) at.needsUpdate = tu.needsUpdate = true; if (!over && gone > n * .72) { over = true; sound.leaves(); x.done() } }, skip() { m.visible = false } }
  },
  // The photograph is cut into rings, and the train only runs when they agree. The tunnel turns with your hand.
  turn(x) {
    const u = x.photo.u.uRot.value, a = [.95, -1.5, 2.2, -.8], K = ['x', 'y', 'z', 'w'], locked = [0, 0, 0, 0]; let on = -1, last = 0, cur = 0; const set = () => K.forEach((k, i) => u[k] = a[i]); set()
    const polar = p => { const h = x.onPhoto(p, true), b = x.photo.u.uBands.value, dx = (h[0] - b.x) * b.z, dy = -(h[1] - (1 - b.y)); return [Math.hypot(dx, dy) / .115, Math.atan2(dy, dx)] }
    const lock = i => { a[i] = 0; locked[i] = 1; sound.click(i); if (locked.every(Boolean)) { set(); x.done() } }
    return { down(p) { const [r, t] = polar(p); on = Math.min(3, Math.floor(r)); if (locked[on]) { const free = [0, 1, 2, 3].filter(i => !locked[i]); on = free.sort((i, j) => Math.abs(i + .5 - r) - Math.abs(j + .5 - r))[0] ?? -1 } last = t }, drag(p) { if (on < 0) return; const t = polar(p)[1], d = wrap(t - last); last = t; a[on] = wrap(a[on] + d); x.spin(d * 14); if (Math.abs(a[on]) < .045) { lock(on); on = -1 } set() }, up() { if (on >= 0 && Math.abs(a[on]) < .17) lock(on); on = -1; set() },
      self(dt) { const i = locked.findIndex(v => !v); if (i < 0) return; const s = Math.sign(a[i]) * dt * 1.7; if (Math.abs(a[i]) <= Math.abs(s) + .01) lock(i); else { a[i] -= s; x.spin(-s * 10) } set() }, tick(dt) { cur += dt }, skip() { a.fill(0); set() } }
  },
  // Everything is dark except where you point.
  light(x) {
    const L = x.photo.u.uLamp.value, f = x.photo.h, spot = [.415, .735]; let p = [.72, .30], to = [.72, .30], near = 0, over = 0, t = 0; L.set(...p, .20, 0); const h = x.q.hero, w = v3(f.at).addScaledVector(v3(f.r), (spot[0] - .5) * f.w).add(v3([0, (.5 - spot[1]) * f.h, 0])).addScaledVector(v3(f.n), 1.6), mv = q => { const h = x.onPhoto(q, true); to = [clamp(h[0], -.1, 1.1), clamp(h[1], -.1, 1.1)] }; h.visible = true
    return { hover: mv, down: mv, drag: mv, up() { }, self(dt) { t += dt; to = t < 1.6 ? [.25 + .5 * Math.sin(t * 1.6) ** 2, .35] : spot.slice() },
      tick(dt) { p = p.map((v, i) => damp(v, to[i], 6, dt)); const d = Math.hypot(p[0] - spot[0], p[1] - spot[1]); if (!over) { near = clamp(near + (d < .085 ? dt * 1.5 : -dt)); if (near >= 1) { over = .001; sound.catch(); x.done() } } else { over = Math.min(1, over + dt / 2.2); x.beam(1 - over) } L.set(p[0], 1 - p[1], mix(.19, .6, over), smooth(0, 1, over)); const g = Math.exp(-d * d / .012); pose(h, w, [.4, U.uTime.value * 1.3, .3], (.55 + .35 * smooth(0, 1, over)) * smooth(.05, .5, Math.max(g, over))); x.aim(v3(f.at).addScaledVector(v3(f.r), (p[0] - .5) * f.w).add(v3([0, (.5 - p[1]) * f.h, 0])).addScaledVector(v3(f.n), 1), mix(4.4, 11, over)) }, skip() { L.w = 1; x.beam(0); h.visible = true; pose(h, w, [.4, 0, .3], .9) } }
  },
  // It was only ever small. Hold, and the ring comes down out of the sky to the size of a hand.
  give(x) {
    const o = x.q.moving[0], base = o.matrix.clone(), O = v3(o.info.at), e = x.cam.position.clone(), end = v3([x.q.w.two[0], 1.22, x.q.w.two[2] + .35]); let held = false, a = 0, over = 0, told = 0
    const put = k => { const s1 = Math.exp(mix(0, Math.log(9 / O.distanceTo(e)), smooth(0, .62, k))), c = e.clone().addScaledVector(O.clone().sub(e), s1), b = smooth(.50, 1, k), p = c.lerp(end, b), s = Math.exp(mix(Math.log(s1), Math.log(.0036), b)); o.matrix.makeScale(s, s, s).premultiply(M.makeRotationY(b * 6.283 * 1.5)); o.matrix.setPosition(p); o.matrixWorld.copy(o.matrix) }
    return { down() { held = true }, drag() { }, up() { held = false }, self() { held = true }, tick(dt) { if (over) { x.dolly(end, dt); o.matrix.multiply(M.makeRotationY(dt * .7)); o.matrixWorld.copy(o.matrix); return } a = clamp(a + (held ? dt / 3.6 : -dt / 2.4)); if (held && a > told) { told += .125; sound.rise(told) } put(a); if (a >= 1) { over = 1; sound.give(); x.done() } }, skip() { put(1); over = 1 }, undo() { o.matrix.copy(base); o.matrixWorld.copy(base) } }
  }
}
