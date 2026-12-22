// Walking, looking, and stepping up to a photograph.
import * as T from 'three'
import { World, ORDER, place, hall, v3, DW, TH } from './world.js'
import INFO from '../build/photos.json' with { type: 'json' }
const $ = s => document.querySelector(s), Q = new URLSearchParams(location.search), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const NAMES = { mono: 'Black and white', red: 'Red', orange: 'Orange', yellow: 'Yellow', green: 'Green', cyan: 'Cyan', blue: 'Blue', pink: 'Pink', white: 'White', black: 'Black' }, INK = { mono: '#8d8d8d', red: '#e3230b', orange: '#ff6a00', yellow: '#ffb000', green: '#12c93a', cyan: '#19a7c4', blue: '#1f55c9', pink: '#d6126c', white: '#f1f1f1', black: '#1c1c1c' }
const R = new T.WebGLRenderer({ canvas: $('#c'), antialias: false, powerPreference: 'high-performance', alpha: false }), W = new World(R, ORDER.map(n => INK[n])), cam = new T.PerspectiveCamera(62, 1, .06, 420); cam.rotation.order = 'YXZ'; cam.matrixAutoUpdate = cam.matrixWorldAutoUpdate = false
const S = { pos: v3([0, 0, 44]), yaw: 0, pitch: .10, y: 0, here: hall, mode: 'title', keys: new Set(), path: [], stuck: 0, fly: null, idle: 0, scale: 1, tour: 0, off: false, vel: v3() }, EYE = 1.68
const local = (i, p) => p.clone().applyMatrix4(place[i].inv), world = (i, p) => p.clone().applyMatrix4(place[i].m)

function size() { const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, 2) * (Q.has('scale') ? +Q.get('scale') : S.scale); R.setPixelRatio(1); R.setSize(Math.round(w * d), Math.round(h * d), false); W.size(Math.round(w * d), Math.round(h * d)); cam.aspect = w / h; cam.fov = w < h ? 78 : 62; cam.updateProjectionMatrix(); if (frames) W.draw(cam, S.here, S.focus, S.fly?.p ?? null) } // drawn at once: a new size wipes the canvas
addEventListener('resize', size)

// ---- standing and walking
function floor(i, x, z) { const q = W.rooms[i]; if (!q?.walk) return null; const [nx, nz, c, x0, z0] = q.w.walk, a = Math.floor((x - x0) / c), b = Math.floor((z - z0) / c); if (a < 0 || b < 0 || a >= nx || b >= nz) return null; const v = q.walk[b * nx + a]; return v < -30000 ? null : v / 1000 }
function ground(p) {   // height underfoot, or null where nobody can stand
  for (let i = 0; i < hall; i++) { if (S.here !== hall && S.here !== i) continue; const l = local(i, p); if (Math.abs(l.x) < DW - .3 && l.z > -.9 && l.z < TH + .5) return 0 }
  const l = local(S.here, p); let y = null; for (const [a, b] of [[0, 0], [.32, 0], [-.32, 0], [0, .32], [0, -.32]]) { const h = floor(S.here, l.x + a, l.z + b); if (h === null) return null; y = y === null ? h : Math.max(y, h) } return y
}
function step(dx, dz) { const t = (a, b) => { const p = S.pos.clone(); p.x += a; p.z += b; const g = ground(p); if (g === null || g - S.pos.y > .55) return false; S.pos.x = p.x; S.pos.z = p.z; S.pos.y = g; return true }; const ok = t(dx, dz) || t(dx, 0) || t(0, dz); crossing(); return ok }
function crossing() { if (S.here === hall) { for (let i = 0; i < hall; i++) { const l = local(i, S.pos); if (Math.abs(l.x) < DW && l.z < TH * .5 && l.z > -2) { if (!W.rooms[i]?.done) { W.load(i); return } enter(i); return } } } else if (local(S.here, S.pos).z > TH * .6) enter(hall) }
function enter(i) { if (S.here === i) return; S.here = i; W.relax(i); label(); if (i !== hall) { const q = W.rooms[i]; W.sharpen(q.photos[0]).then(async () => { await q.rest; for (const p of q.photos.slice(1)) if (S.here === i) await W.sharpen(p) }) } }
function label() { const n = S.here === hall ? '' : ORDER[S.here]; $('#room').textContent = n ? NAMES[n] : ''; $('#when').textContent = S.fly && !S.fly.back ? INFO[S.fly.p.id].when : ''; document.querySelectorAll('nav button').forEach((b, k) => b.toggleAttribute('aria-current', k === S.here)); document.body.classList.toggle('near', !!S.fly && !S.fly.back) }

// ---- looking at one photograph: rise to it, square on, all of it in view
function view(p) { const m = place[p.room].m, q = new T.Quaternion().setFromRotationMatrix(m), C = world(p.room, p.C), N = p.N.clone().applyQuaternion(q), U = p.U.clone().applyQuaternion(q), Rr = p.R.clone().applyQuaternion(q), t = Math.tan(cam.fov * Math.PI / 360), d = Math.max(p.h / 2 / t, p.w / 2 / t / cam.aspect) * 1.07; return { pos: C.clone().addScaledVector(N, d), quat: new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(Rr, U, N)), d, C, N, U, R: Rr } }
function approach(p) { if (S.fly) return; S.path = []; S.fly = { p, t: 0, a: { pos: cam.position.clone(), quat: cam.quaternion.clone() }, b: view(p), z: 1, x: 0, y: 0, zz: 1, xx: 0, yy: 0, back: false }; W.sharpen(p); label() }
function leave() { const f = S.fly; if (!f || f.back) return; f.back = true; f.t = Math.min(f.t, 1); label() }
function flying(dt) { const f = S.fly, T0 = calm ? .5 : 2.2; f.t += (f.back ? -1.25 : 1) * dt / T0; if (f.back && f.t <= 0) { S.fly = null; label(); return false } const k = ease(clamp(f.t, 0, 1)), s = 1 - Math.exp(-dt * 9); if (f.back) { f.zz = 1; f.xx = f.yy = 0 } f.z += (f.zz - f.z) * s; f.x += (f.xx - f.x) * s; f.y += (f.yy - f.y) * s; const b = f.b, to = b.pos.clone().addScaledVector(b.N, b.d * (1 / f.z - 1)).addScaledVector(b.R, f.x).addScaledVector(b.U, f.y); cam.position.lerpVectors(f.a.pos, to, k); cam.quaternion.slerpQuaternions(f.a.quat, b.quat, k); S.focus = clamp((k - .45) / .5, 0, 1); return true }
function zoom(f, by, x, y) { const z = clamp(f.zz * by, 1, 14), h = Math.tan(cam.fov * Math.PI / 360) * f.b.d, u = (x / innerWidth * 2 - 1) * h * cam.aspect, v = (1 - y / innerHeight * 2) * h; f.xx += u * (1 / f.zz - 1 / z); f.yy += v * (1 / f.zz - 1 / z); f.zz = z; keep(f) }
function keep(f) { const h = Math.tan(cam.fov * Math.PI / 360) * f.b.d / f.zz, X = Math.max(0, f.p.w / 2 - h * cam.aspect * .8), Y = Math.max(0, f.p.h / 2 - h * .8); f.xx = clamp(f.xx, -X, X); f.yy = clamp(f.yy, -Y, Y) }

// ---- where a click lands
function ray(x, y) { const p = v3([x / innerWidth * 2 - 1, 1 - y / innerHeight * 2, .5]).unproject(cam); return { o: cam.position.clone(), d: p.sub(cam.position).normalize() } }
function hitPhoto(r) { const q = W.rooms[S.here]; if (!q?.photos) return null; let best = null; for (const p of q.photos) { const o = local(S.here, r.o), d = r.d.clone().transformDirection(place[S.here].inv), k = d.dot(p.N); if (k > -.01) continue; const t = p.C.clone().sub(o).dot(p.N) / k; if (t < 0 || (best && t > best.t)) continue; const e = o.addScaledVector(d, t).sub(p.C); if (Math.abs(e.dot(p.R)) < p.w / 2 && Math.abs(e.dot(p.U)) < p.h / 2) best = { t, p } } return best }
function tap(x, y) {
  if (S.fly) return leave(); const r = ray(x, y), g = r.d.y < -.01 ? (S.pos.y - r.o.y) / r.d.y : 1e9, h = hitPhoto(r); if (h && h.t < g) return approach(h.p)
  const at = r.o.clone().addScaledVector(r.d, Math.min(g, 60)); if (S.here === hall) { const d = Math.hypot(r.d.x, r.d.z), dx = r.d.x / d, dz = r.d.z / d, b = r.o.x * dx + r.o.z * dz, c = r.o.x ** 2 + r.o.z ** 2 - 48 ** 2, t = -b + Math.sqrt(Math.max(0, b * b - c)), X = r.o.x + dx * t, Z = r.o.z + dz * t, reach = g * d; if (reach > t - 3 && Z < 6) { const a = Math.atan2(X, -Z) * 180 / Math.PI, i = Math.round((a + 90) / 20); if (i >= 0 && i < hall && Math.abs(a + 90 - i * 20) < 4.5) return walkIn(i) } }
  else if (local(S.here, at).z > -.5) { S.path = [world(S.here, v3([0, 0, -2])), world(S.here, v3([0, 0, 6]))]; return } S.path = [at.setY(0)]; S.stuck = 0
}
const walkIn = i => { S.stuck = 0; S.path = [world(i, v3([0, 0, 7])), world(i, v3([0, 0, -3.5]))]; W.load(i) }
async function travel(i) { if (S.busy) return; S.busy = true; S.fly = null; S.focus = 0; S.path = []; const v = $('#veil'); v.style.background = i === hall ? '#050505' : INK[ORDER[i]]; v.classList.add('on'); await Promise.all([W.load(i), new Promise(r => setTimeout(r, 650))]); if (i === hall) { S.pos.set(0, 0, 30); S.yaw = 0 } else { S.pos.copy(world(i, v3([0, 0, -1.6]))); S.yaw = -place[i].t } S.pitch = .12; S.vel.set(0, 0, 0); S.pos.y = 0; enter(i); await new Promise(r => setTimeout(r, 120)); v.classList.remove('on'); S.busy = false }

// ---- hands
const ptr = new Map(); let moved = 0, pinch = 0; const busy = () => { S.idle = 0; if (S.tour) { S.tour++; S.touring = false; S.path = [] } }
const el = $('#c'); el.addEventListener('pointerdown', e => { busy(); el.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); if (ptr.size === 1) moved = 0; if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); moved = 99 } })
el.addEventListener('pointermove', e => { const o = ptr.get(e.pointerId); if (!o) return; S.idle = 0; const dx = e.clientX - o[0], dy = e.clientY - o[1]; ptr.set(e.pointerId, [e.clientX, e.clientY]); if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (S.fly) zoom(S.fly, d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch = d; return } moved += Math.abs(dx) + Math.abs(dy); if (moved < 5 || S.mode === 'title') return
  if (S.fly) { const f = S.fly, k = 2 * Math.tan(cam.fov * Math.PI / 360) * f.b.d / f.zz / innerHeight; f.xx -= dx * k; f.yy += dy * k; keep(f) } else { const k = cam.fov * Math.PI / 180 / innerHeight * 1.15; S.yaw += dx * k; S.pitch = clamp(S.pitch + dy * k, -1.35, 1.45) } })
const up = e => { if (!ptr.delete(e.pointerId)) return; if (e.type === 'pointerup' && moved < 6 && S.mode === 'walk') tap(e.clientX, e.clientY) }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
el.addEventListener('wheel', e => { e.preventDefault(); busy(); if (S.mode !== 'walk') return; if (S.fly) { if (S.fly.zz <= 1.001 && e.deltaY > 0) return leave(); zoom(S.fly, Math.exp(-clamp(e.deltaY, -120, 120) * .0022), e.clientX, e.clientY) } else S.push = clamp((S.push ?? 0) - e.deltaY * .02, -9, 9) }, { passive: false })
const MOVE = { KeyW: [0, -1], ArrowUp: [0, -1], KeyS: [0, 1], ArrowDown: [0, 1], KeyA: [-1, 0], KeyD: [1, 0] }
addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey) return; busy(); if (S.mode === 'title') return; const c = e.code; if (c === 'Escape') { S.fly ? leave() : S.here !== hall && travel(hall); return } if (MOVE[c] || c === 'ArrowLeft' || c === 'ArrowRight' || c.startsWith('Shift')) { if (S.fly && MOVE[c]) leave(); if (c.startsWith('Arrow')) e.preventDefault(); S.path = []; S.keys.add(c) } if (c === 'Space' && document.activeElement?.tagName !== 'BUTTON') { e.preventDefault(); if (S.fly) return leave(); const h = hitPhoto(ray(innerWidth / 2, innerHeight / 2)) ?? (S.here !== hall ? { p: W.rooms[S.here].photos[0] } : null); if (h) approach(h.p) } })
addEventListener('keyup', e => S.keys.delete(e.code)); addEventListener('blur', () => S.keys.clear())

// ---- left alone for a while, it walks by itself
const wait = (ms, id) => new Promise((r, x) => setTimeout(() => S.tour === id ? r() : x('stop'), ms)), until = async (f, id, max = 60000) => { const t = performance.now(); while (!f()) { if (performance.now() - t > max) return; await wait(80, id) } }
async function tour() { const id = ++S.tour; S.touring = true; try { if (S.mode === 'title') begin(); for (let k = S.here === hall ? 0 : S.here; ; k = (k + 1) % hall) { if (S.here !== k) await travel(k); if (S.tour !== id) return; await wait(1500, id); for (const p of W.rooms[k].photos) { if (!p.k) { S.path = [world(k, v3([0, 0, -W.rooms[k].w.D * .32]))]; S.slow = true; await until(() => !S.path.length, id, 14000); S.slow = false; await wait(1800, id) } approach(p); await wait(8500, id); leave(); await until(() => !S.fly, id) } } } catch (e) { if (e !== 'stop') throw e } finally { S.slow = false } }

function begin() { S.mode = 'walk'; document.body.classList.replace('title', 'walk'); el.focus() }
// Sharpness follows the speed: judged on the middle of 60 pictures, so one hitch does not count. A cut that brings no speed is undone, because then the screen itself is the limit.
let times = [], cut = null, rest = 0
function adapt(m) {
  times = []; const o = S.scale; if (rest > 0) { rest--; return }
  if (cut && m > cut.m * .93) { S.scale = cut.from; rest = 30 } else if (m > .0205 && o > .55) { cut = { m, from: o }; S.scale = Math.max(.55, o * .8); return size() } else if (m < .0174 && o < 1) S.scale = Math.min(1, o * 1.08)
  cut = null; if (S.scale !== o) size()
}
let last = 0, frames = 0
function frame(now) {
  requestAnimationFrame(frame); if (S.off) return; const raw = (now - last) / 1000, dt = Math.min(.05, raw); last = now; W.time.value = now / 1000; frames++; S.focus = 0
  if (!(S.fly && flying(dt))) {
    if (S.mode === 'walk') {
      const turn = (S.keys.has('ArrowLeft') ? 1 : 0) - (S.keys.has('ArrowRight') ? 1 : 0); S.yaw += turn * dt * 1.5; let x = 0, z = 0; for (const k of S.keys) if (MOVE[k]) { x += MOVE[k][0]; z += MOVE[k][1] } const run = [...S.keys].some(k => k.startsWith('Shift')) ? 10 : 4.6, want = v3(), c = Math.cos(S.yaw), s = Math.sin(S.yaw)
      if (x || z) { const l = Math.hypot(x, z); want.set((x * c + z * s) / l * run, 0, (z * c - x * s) / l * run) } if (Math.abs(S.push ?? 0) > .05) { want.x -= s * S.push; want.z -= c * S.push; S.push *= Math.exp(-dt * 2.6) }
      if (S.path.length) { const g = S.path[0], dx = g.x - S.pos.x, dz = g.z - S.pos.z, d = Math.hypot(dx, dz), v = S.slow ? 2.4 : Math.min(8.5, 2.2 + d * .55); if (d < .6) S.path.shift(); else { want.set(dx / d * v, 0, dz / d * v); if (S.path.length > 1 || S.here !== hall || S.slow || d > 25) { const a = Math.atan2(-dx, -dz); let e = a - S.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); if (!ptr.size) S.yaw += e * (1 - Math.exp(-dt * 1.6)) } } }
      S.vel.lerp(want, 1 - Math.exp(-dt * 7)); if (S.vel.lengthSq() > 1e-4) { const n = Math.ceil(S.vel.length() * dt / .2); let ok = true; for (let i = 0; i < n; i++) ok = step(S.vel.x * dt / n, S.vel.z * dt / n); if (S.path.length) { S.stuck = ok ? 0 : S.stuck + dt; if (S.stuck > .35) S.path = [] } }
    } else S.yaw = calm ? 0 : Math.sin(now / 9000) * .05
    S.y += (S.pos.y - S.y) * (1 - Math.exp(-dt * 9)); const bob = calm ? 0 : Math.sin(now / 1000 * 7.2) * .012 * Math.min(1, S.vel.length() / 4); cam.position.set(S.pos.x, S.y + EYE + bob, S.pos.z); cam.rotation.set(S.pitch, S.yaw, 0); cam.quaternion.setFromEuler(cam.rotation)
  }
  cam.matrixWorld.compose(cam.position, cam.quaternion, cam.scale); cam.matrixWorldInverse.copy(cam.matrixWorld).invert(); W.draw(cam, S.here, S.focus, S.fly?.p ?? null)
  if (Q.get('idle') !== 'off') { S.idle += raw; if (S.idle > 45 && !S.touring) { S.idle = 0; tour() } }
  if (!Q.has('scale') && raw < .25 && !S.fly && !S.busy && W.rooms.length > hall && W.rooms.every(r => r?.done)) { times.push(raw); if (times.length === 60) adapt(times.sort((a, b) => a - b)[30]); }
}
const nav = $('nav'); ORDER.forEach((n, i) => { const b = document.createElement('button'); b.style.setProperty('--ink', INK[n]); b.innerHTML = `<i></i><span>${NAMES[n]}</span>`; b.setAttribute('aria-label', NAMES[n]); b.onclick = () => { busy(); if (S.mode === 'title') begin(); S.here === i ? S.fly && leave() : travel(i); b.blur() }; nav.append(b) }); $('#back').onclick = () => { busy(); S.fly ? leave() : travel(hall) }; $('#go').onclick = () => { busy(); begin() }
el.addEventListener('webglcontextlost', e => { e.preventDefault(); $('#fail').hidden = false }); size()
W.ready.then(async () => { const first = ORDER.map((_, i) => i).filter(i => i !== 0); requestAnimationFrame(t => { last = t; frame(t) }); await Promise.all([4, 5].map(i => W.load(i))); document.body.classList.add('ready'); const rest = [3, 6, 2, 7, 1, 8, 9, 0], next = async () => { while (rest.length) await W.load(rest.shift()).catch(e => console.error(e)) }; next(); next() }).catch(e => { console.error(e); $('#fail').hidden = false })
globalThis.__w = { S, W, cam, R, travel, approach, leave, frames: () => frames, T, place, local, world, ground, begin, hall, tour }
