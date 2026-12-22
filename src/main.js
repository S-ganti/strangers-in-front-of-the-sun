// Walking, looking, and stepping up to a photograph.
import * as T from 'three'
import { World, ORDER, place, hall, v3, DW, TH } from './world.js'
import TALES from '../build/stories.json' with { type: 'json' }
import DAYS from '../build/lore.json' with { type: 'json' }
import WORDS from '../build/writings.json' with { type: 'json' }
const $ = s => document.querySelector(s), Q = new URLSearchParams(location.search), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const NAMES = { mono: 'Black and white', red: 'Red', orange: 'Orange', yellow: 'Yellow', green: 'Green', cyan: 'Cyan', blue: 'Blue', pink: 'Pink', white: 'White', black: 'Black' }, INK = { mono: '#8d8d8d', red: '#e3230b', orange: '#ff6a00', yellow: '#ffb000', green: '#12c93a', cyan: '#19a7c4', blue: '#1f55c9', pink: '#d6126c', white: '#f1f1f1', black: '#1c1c1c' }
const R = new T.WebGLRenderer({ canvas: $('#c'), antialias: false, powerPreference: 'high-performance', alpha: false }), W = new World(R, ORDER.map(n => INK[n])), cam = new T.PerspectiveCamera(62, 1, .06, 420); cam.rotation.order = 'YXZ'; cam.matrixAutoUpdate = cam.matrixWorldAutoUpdate = false
const S = { pos: v3([0, 0, 44]), yaw: 0, pitch: .10, y: 0, here: hall, mode: 'title', menu: false, keys: new Set(), path: [], stuck: 0, fly: null, near: null, idle: 0, scale: 1, tour: 0, off: false, vel: v3(), turn: [0, 0], lean: 0, locked: false, touch: matchMedia('(pointer: coarse)').matches, seen: new Set(), walked: 0, looked: 0 }, EYE = 1.68
const local = (i, p) => p.clone().applyMatrix4(place[i].inv), world = (i, p) => p.clone().applyMatrix4(place[i].m)
const body = document.body, el = $('#c'), open = () => S.fly && !S.fly.back

function size() { const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, 2) * (Q.has('scale') ? +Q.get('scale') : S.scale); R.setPixelRatio(1); R.setSize(Math.round(w * d), Math.round(h * d), false); W.size(Math.round(w * d), Math.round(h * d)); cam.aspect = w / h; cam.fov = w < h ? 78 : 62; cam.updateProjectionMatrix(); if (S.fly) S.fly.b = view(S.fly.p); if (S.type) letters(); if (frames) W.draw(cam, S.here, S.focus, S.fly?.p ?? null) } // drawn at once: a new size wipes the canvas
addEventListener('resize', size)

// ---- standing and walking
function floor(i, x, z) { const q = W.rooms[i]; if (!q?.walk) return null; const [nx, nz, c, x0, z0] = q.w.walk, a = Math.floor((x - x0) / c), b = Math.floor((z - z0) / c); if (a < 0 || b < 0 || a >= nx || b >= nz) return null; const v = q.walk[b * nx + a]; return v < -30000 ? null : v / 1000 }
const RIM = [[0, 0], ...Array.from({ length: 8 }, (_, k) => [Math.cos(k * Math.PI / 4) * .32, Math.sin(k * Math.PI / 4) * .32])]
function ground(p) {   // height underfoot, or null where nobody can stand
  for (let i = 0; i < hall; i++) { if (S.here !== hall && S.here !== i) continue; const l = local(i, p); if (Math.abs(l.x) < DW - .3 && l.z > -.9 && l.z < TH + .5) return 0 }
  const l = local(S.here, p); let y = null; for (const [a, b] of RIM) { const h = floor(S.here, l.x + a, l.z + b); if (h === null) return null; y = y === null ? h : Math.max(y, h) } return y
}
// One step. When something is in the way the step bends round it, whatever angle the wall stands at.
const BEND = [0, .3, .6, .9, 1.2, 1.45]
function step(dx, dz) {
  const p = S.pos.clone(); for (const a of BEND) for (const s of a ? [S.lean || 1, -(S.lean || 1)] : [0]) { const c = Math.cos(a), n = Math.sin(a) * s, k = a ? c : 1; p.x = S.pos.x + (dx * c - dz * n) * k; p.z = S.pos.z + (dx * n + dz * c) * k; const g = ground(p); if (g === null || g - S.pos.y > .55) continue; S.lean = a ? s : 0; S.walked += Math.hypot(p.x - S.pos.x, p.z - S.pos.z); S.pos.set(p.x, g, p.z); crossing(); return true }
  if (ground(S.pos) === null) for (let r = .3; r < 4; r += .3) for (let k = 0; k < 12; k++) { p.set(S.pos.x + r * Math.cos(k * .5236), 0, S.pos.z + r * Math.sin(k * .5236)); const g = ground(p); if (g !== null) { S.pos.set(p.x, g, p.z); return true } }
  return false
}
function crossing() {
  if (S.here !== hall) { if (local(S.here, S.pos).z > TH * .6) enter(hall); return }
  for (let i = 0; i < hall; i++) { const l = local(i, S.pos); if (Math.abs(l.x) < DW + 2 && l.z < 9 && l.z > -2 && W.rooms[i]?.done && S.soon !== i) { S.soon = i; W.relax(i); W.sharpen(W.rooms[i].photos[0]) } if (Math.abs(l.x) < DW && l.z < TH * .5 && l.z > -2) { if (!W.rooms[i]?.done) { W.load(i); return } enter(i); return } }
}
function enter(i) { if (S.here === i) return; const from = S.here; S.here = i; label(); clearTimeout(S.saying); body.classList.remove('said'); if (i === hall) { if (!S.touring && !S.busy) throwTitle(Math.PI - place[from].t); return } S.sunk = i * 3 + 1; const w = WORDS.find(w => w.room === ORDER[i]); $('#line').innerHTML = `<b>${w.element}</b>\n${w.en}`; body.classList.add('said'); S.saying = setTimeout(() => body.classList.remove('said'), 9000); S.soon = i; W.relax(i); const q = W.rooms[i]; W.sharpen(q.photos[0]).then(async () => { await q.rest; for (const p of q.photos.slice(1)) if (S.here === i) await W.sharpen(p) }) }
const at = s => [s.place, s.when].filter(Boolean).join(', '), tell = (o, id) => { const s = TALES[id]; o.querySelector('h2').textContent = s.title; o.querySelector('.at').textContent = at(s); o.querySelector('.st').textContent = s.story }
function label() { const n = S.here === hall ? '' : ORDER[S.here]; $('#room').textContent = n ? NAMES[n] : ''; if (open()) tell($('#tale'), S.fly.p.id); document.querySelectorAll('nav button').forEach((b, k) => b.toggleAttribute('aria-current', k === (S.here === hall ? 0 : S.here + 1))); body.classList.toggle('near', !!open()); body.classList.toggle('menu', S.menu); body.classList.toggle('pale', n === 'white') }

// ---- the mouse belongs to the walk: moving it looks around. Esc gives it back and shows the menu.
let refused = 0
function grab() { if (S.touch || S.locked || !el.requestPointerLock) return; const no = () => { refused++ }; try { const r = el.requestPointerLock(); r?.catch?.(no) } catch { no() } }
const release = () => { if (document.pointerLockElement) document.exitPointerLock() }
document.addEventListener('pointerlockchange', () => { S.locked = document.pointerLockElement === el; body.classList.toggle('locked', S.locked); if (S.locked) { refused = 0; S.mouse = null; if (S.menu) menu(false) } else if (S.mode === 'walk' && !S.fly && !S.busy && !S.touring) menu(true) })
function menu(on) { if (S.menu === on || S.mode !== 'walk') return; if (on && S.touring) endWalk(); S.menu = on; S.keys.clear(); S.path = []; S.turn = [0, 0]; if (on) { release(); $('#on').focus({ preventScroll: true }) } else { el.focus({ preventScroll: true }); grab() } label() }

// ---- looking at one photograph: rise to it, square on, all of it in view, with its story beside it (under it on a tall screen)
function view(p) { const m = place[p.room].m, q = new T.Quaternion().setFromRotationMatrix(m), C = world(p.room, p.C), N = p.N.clone().applyQuaternion(q), U = p.U.clone().applyQuaternion(q), Rr = p.R.clone().applyQuaternion(q), t = Math.tan(cam.fov * Math.PI / 360), w = innerWidth, h = innerHeight, g = clamp(w * .026, 18, 52), side = w > h, tw = clamp(w * .22, 190, 400), x0 = side ? g * 2 + tw : g, y0 = Math.max(h * .085, g + 38), y1 = h * (side ? .915 : .6), px = Math.min((w - g - x0) / p.w, (y1 - y0) / p.h), d = h / 2 / t / px, cx = Math.max(x0 + p.w * px / 2, w / 2), cy = (y0 + y1) / 2, low = cy + p.h * px / 2, o = document.documentElement.style
  body.classList.toggle('tall', !side); o.setProperty('--tw', tw + 'px'); o.setProperty('--tb', h - low + 'px'); o.setProperty('--tt', low + 20 + 'px'); return { tall: +!side, shade: side ? (g + tw) / w : 1 - low / h, ox: (cx - w / 2) / px, oy: (h / 2 - cy) / px, pos: C.clone().addScaledVector(N, d), quat: new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(Rr, U, N)), d, C, N, U, R: Rr } }
function approach(p) { if (S.fly || S.busy) return; if (S.menu) { S.menu = false; el.focus({ preventScroll: true }) } S.path = []; S.keys.clear(); S.turn = [0, 0]; S.vel.set(0, 0, 0); S.near = null; S.seen.add(p.id); S.fly = { p, t: 0, a: { pos: cam.position.clone(), quat: cam.quaternion.clone() }, b: view(p), z: 1, x: 0, y: 0, zz: 1, xx: 0, yy: 0, back: false }; release(); W.sharpen(p); label() }
function leave() { const f = S.fly; if (!f) return; if (f.back) { f.fast = true; return } f.back = true; f.t = Math.min(f.t, 1); label(); if (!S.touring) grab() }
function flying(dt) { const f = S.fly, T0 = calm ? .5 : 1.9; f.t += (f.back ? f.fast ? -4 : -1.5 : 1) * dt / T0; if (f.back && f.t <= 0) { S.fly = null; label(); return false } const k = ease(clamp(f.t, 0, 1)), s = 1 - Math.exp(-dt * 9); if (f.back) { f.zz = 1; f.xx = f.yy = 0 } f.z += (f.zz - f.z) * s; f.x += (f.xx - f.x) * s; f.y += (f.yy - f.y) * s; const b = f.b, g = aside(f.z), to = b.pos.clone().addScaledVector(b.N, b.d * (1 / f.z - 1)).addScaledVector(b.R, f.x - b.ox * g).addScaledVector(b.U, f.y - b.oy * g); cam.position.lerpVectors(f.a.pos, to, k); cam.quaternion.slerpQuaternions(f.a.quat, b.quat, k); S.focus = clamp((k - .35) / .6, 0, 1); W.p.print.uniforms.uShade.value.set(b.shade, b.tall, .86 * S.focus * g); return true }
const aside = z => { const k = clamp(2 - z, 0, 1); return k * k * (3 - 2 * k) }      // the photograph stands off centre to leave room for its story; zooming in brings it back to the middle
function zoom(f, by, x, y) { const z = clamp(f.zz * by, 1, 14), h = Math.tan(cam.fov * Math.PI / 360) * f.b.d, u = (x / innerWidth * 2 - 1) * h * cam.aspect, v = (1 - y / innerHeight * 2) * h; const g = aside(z) - aside(f.zz); f.xx += u * (1 / f.zz - 1 / z) + f.b.ox * g; f.yy += v * (1 / f.zz - 1 / z) + f.b.oy * g; f.zz = z; keep(f) }
function keep(f) { const h = Math.tan(cam.fov * Math.PI / 360) * f.b.d / f.zz, X = Math.max(0, f.p.w / 2 - h * cam.aspect * .8), Y = Math.max(0, f.p.h / 2 - h * .8); f.xx = clamp(f.xx, -X, X); f.yy = clamp(f.yy, -Y, Y) }
// The photograph a visitor is close enough to and facing. For the large one this means a third of the way into its room.
const reach = p => 3.1 * Math.max(p.w, p.h), DEEP = .3
function facing() {
  if (S.here === hall || S.mode !== 'walk') return null; const q = W.rooms[S.here], me = local(S.here, S.pos), eye = local(S.here, cam.position), f = v3([0, 0, -1]).applyQuaternion(cam.quaternion).transformDirection(place[S.here].inv); let best = null, low = .24
  for (const p of q.photos) { const v = p.C.clone().sub(eye), d = v.length(); if (-me.z < (p.k ? 5 : q.w.D * DEEP) || p.k && d > reach(p)) continue; v.divideScalar(d); if (-v.dot(p.N) < .1) continue; const a = Math.acos(clamp(f.dot(v), -1, 1)) - Math.atan(Math.min(p.w, p.h) / 2 / d) - (p.k ? .06 : 0); if (a < low) { low = a; best = p } } return best
}

// ---- where a click lands
function ray(x, y) { const p = v3([x / innerWidth * 2 - 1, 1 - y / innerHeight * 2, .5]).unproject(cam); return { o: cam.position.clone(), d: p.sub(cam.position).normalize() } }
function hitPhoto(r) { const q = W.rooms[S.here]; if (!q?.photos) return null; let best = null; for (const p of q.photos) { const o = local(S.here, r.o), d = r.d.clone().transformDirection(place[S.here].inv), k = d.dot(p.N); if (k > -.01) continue; const t = p.C.clone().sub(o).dot(p.N) / k; if (t < 0 || (best && t > best.t)) continue; const e = o.addScaledVector(d, t).sub(p.C); if (Math.abs(e.dot(p.R)) < p.w / 2 && Math.abs(e.dot(p.U)) < p.h / 2) best = { t, p } } return best }
function tap(x, y) {
  if (S.fly) return leave(); const r = ray(x, y), g = r.d.y < -.01 ? (S.pos.y - r.o.y) / r.d.y : 1e9, h = hitPhoto(r)
  if (h && h.t < g) { if (h.p === S.near) return approach(h.p); const q = W.rooms[S.here], c = h.p.C, n = h.p.N, d = h.p.k ? reach(h.p) * .55 : 0; S.stuck = 0; S.path = [world(S.here, h.p.k ? v3([c.x + n.x * d, 0, c.z + n.z * d]) : v3([0, 0, -q.w.D * (DEEP + .06)]))]; return }
  const at = r.o.clone().addScaledVector(r.d, Math.min(g, 60)); if (S.here === hall) { const d = Math.hypot(r.d.x, r.d.z), dx = r.d.x / d, dz = r.d.z / d, b = r.o.x * dx + r.o.z * dz, c = r.o.x ** 2 + r.o.z ** 2 - 48 ** 2, t = -b + Math.sqrt(Math.max(0, b * b - c)), X = r.o.x + dx * t, Z = r.o.z + dz * t, reach = g * d; if (reach > t - 3 && Z < 6) { const a = Math.atan2(X, -Z) * 180 / Math.PI, i = Math.round((a + 90) / 20); if (i >= 0 && i < hall && Math.abs(a + 90 - i * 20) < 4.5) return walkIn(i) } }
  else if (local(S.here, at).z > -.5) { S.path = [world(S.here, v3([0, 0, -2])), world(S.here, v3([0, 0, 6]))]; return } S.path = [at.setY(0)]; S.stuck = 0
}
const walkIn = i => { S.stuck = 0; S.path = [world(i, v3([0, 0, 7])), world(i, v3([0, 0, -3.5]))]; W.load(i) }
async function travel(i, face) { if (S.busy) return; S.busy = true; if (S.menu) menu(false); S.fly = null; S.focus = 0; S.path = []; S.keys.clear(); const v = $('#veil'); v.style.background = i === hall ? '#050505' : INK[ORDER[i]]; v.classList.add('on'); try { await Promise.all([W.load(i), new Promise(r => setTimeout(r, 650))]); if (i === hall && face !== undefined) { const t = place[face].t; S.pos.set(-Math.sin(t) * 7, 0, Math.cos(t) * 7); if (ground(S.pos) === null) step(0, 0); S.yaw = -t; S.sunk = face * 3 + 1 } else if (i === hall) { S.pos.set(0, 0, 40); S.yaw = 0 } else { S.pos.copy(world(i, v3([0, 0, -1.6]))); S.yaw = -place[i].t } S.pitch = .12; S.turn = [0, 0]; S.vel.set(0, 0, 0); S.y = S.pos.y = 0; enter(i); if (i === hall) throwTitle(S.yaw, true); await new Promise(r => setTimeout(r, 120)) } finally { v.classList.remove('on'); S.busy = false } }

// ---- hands
const ptr = new Map(); let moved = 0, pinch = 0; const busy = () => { S.idle = 0; if (S.touring) endWalk() }
const LOOK = .0021, look = (dx, dy, k = LOOK) => { S.turn[0] -= dx * k; S.turn[1] -= dy * k; S.looked += Math.hypot(dx, dy) * k }
// The one thing a click or E does: look at the photograph in front of you, or step back from it.
const act = () => { if (S.fly) leave(); else if (S.near) approach(S.near); else return false; return true }
el.addEventListener('pointerdown', e => { if (S.guided) return holdWalk(); busy(); if (e.pointerType === 'touch') S.touch = true; if (S.locked) { if (e.button === 0) act(); return } el.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); if (ptr.size === 1) moved = 0; if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); moved = 99 } })
el.addEventListener('pointermove', e => {
  if (S.locked) { S.idle = 0; if (S.mode === 'walk' && !S.fly && Math.abs(e.movementX) < 400 && Math.abs(e.movementY) < 400) look(e.movementX, e.movementY); return }
  const o = ptr.get(e.pointerId), was = S.mouse; if (e.pointerType === 'mouse') { S.mouse = [e.clientX, e.clientY]; if (was && (was[0] !== e.clientX || was[1] !== e.clientY)) S.idle = 0; if (!S.fly) { if (S.mode === 'walk' && !S.menu && was && (!S.touring || S.hold && !S.busy)) look(e.clientX - was[0], e.clientY - was[1], LOOK * 1.5); if (o) moved += was ? Math.hypot(e.clientX - was[0], e.clientY - was[1]) : 0; return } }
  if (!o) return; S.idle = 0; const dx = e.clientX - o[0], dy = e.clientY - o[1]; ptr.set(e.pointerId, [e.clientX, e.clientY]); if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (S.fly) zoom(S.fly, d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch = d; return } moved += Math.abs(dx) + Math.abs(dy); if (moved < 5 || S.mode === 'title') return
  if (S.fly) { const f = S.fly, k = 2 * Math.tan(cam.fov * Math.PI / 360) * f.b.d / f.zz / innerHeight; f.xx -= dx * k; f.yy += dy * k; keep(f) } else look(-dx, -dy, cam.fov * Math.PI / 180 / innerHeight * 1.15) })
const up = e => { if (!ptr.delete(e.pointerId) || e.type !== 'pointerup' || S.mode !== 'walk') return; if (S.menu) return menu(false); if (moved > 8) return; if (e.pointerType === 'mouse' && !S.fly && !S.near && refused < 2) return grab(); if (e.pointerType === 'mouse' && act()) return; tap(e.clientX, e.clientY) }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
document.addEventListener('pointerleave', () => { S.mouse = null }); el.addEventListener('contextmenu', e => e.preventDefault())
el.addEventListener('wheel', e => { e.preventDefault(); if (S.guided) return; busy(); if (S.mode !== 'walk' || S.menu) return; if (S.fly) { if (S.fly.zz <= 1.001 && e.deltaY > 0) return leave(); zoom(S.fly, Math.exp(-clamp(e.deltaY, -120, 120) * .0022), S.locked ? innerWidth / 2 : e.clientX, S.locked ? innerHeight / 2 : e.clientY) } else S.push = clamp((S.push ?? 0) - e.deltaY * .02, -9, 9) }, { passive: false })
const MOVE = { KeyW: [0, -1], ArrowUp: [0, -1], KeyS: [0, 1], ArrowDown: [0, 1], KeyA: [-1, 0], KeyD: [1, 0] }
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return; const c = e.code; if (body.classList.contains('walks')) { if (c === 'Escape') { e.preventDefault(); walks(false) } return } if (S.guided && !(c in MOVE) && c !== 'Escape') { if (c === 'ArrowRight' || c === 'ArrowLeft') { e.preventDefault(); go(c === 'ArrowRight' ? 1 : -1) } else if (c === 'Space' && document.activeElement?.tagName !== 'BUTTON') { e.preventDefault(); holdWalk() } return } busy(); if (S.mode === 'title') return; const onButton = document.activeElement?.tagName === 'BUTTON'
  if (c === 'Escape') { e.preventDefault(); if (e.repeat) return; S.fly ? leave() : menu(!S.menu); return } if (S.menu) return
  if (MOVE[c] || c === 'ArrowLeft' || c === 'ArrowRight' || c.startsWith('Shift')) { if (S.fly && MOVE[c]) leave(); if (c.startsWith('Arrow')) e.preventDefault(); S.path = []; S.keys.add(c) }
  if ((c === 'KeyE' || c === 'Enter' || c === 'Space') && !(onButton && c !== 'KeyE') && !e.repeat) { e.preventDefault(); act() } })
addEventListener('keyup', e => S.keys.delete(e.code)); addEventListener('blur', () => S.keys.clear())

// ---- the guided walk: chosen from the menu, or started by itself when nobody has touched anything for a while
const wait = (ms, id) => new Promise((r, x) => { let left = ms, t = performance.now(); const f = () => { const n = performance.now(); if (!S.hold) left -= n - t; t = n; if (S.tour !== id) x('stop'); else if (left <= 0) r(); else setTimeout(f, Math.min(80, left)) }; f() }), until = async (f, id, max = 60000) => { for (let t = 0; !f() && t < max; t += 80) await wait(80, id) }
async function guide(list, at = 0, chosen = true) {
  const id = ++S.tour; Object.assign(S, { touring: true, guided: chosen, hold: false, list, at, path: [], slow: 0, idle: 0 }); S.keys.clear(); body.classList.remove('walks', 'said'); body.classList.toggle('guided', chosen); if (S.menu) { S.menu = false; label() } release(); if (chosen) { drawMarks(); $('#hold').textContent = 'Pause' }
  try {
    if (S.mode === 'title') begin(false); if (S.fly) { leave(); await until(() => !S.fly, id) } await until(() => !S.busy, id)
    for (let n = at; n < list.length || !chosen; n++) {
      S.at = n %= list.length; if (chosen) drawMarks(); const k = ORDER.indexOf(list[n].slice(0, -1)); W.load(k)
      if (S.here !== k) {      // across the hall: the title gathers over the next door, then through it
        await travel(hall, k); if (S.tour !== id) return; await wait(3600, id); await W.load(k); S.slow = 7.5; walkIn(k); await until(() => S.here === k && !S.path.length || !S.path.length && S.here !== k, id, 16000); S.slow = 0; if (S.here !== k) await travel(k); if (S.tour !== id) return }
      const q = W.rooms[k], p = q.photos[+list[n].slice(-1)]; if (!p.k && local(k, S.pos).z > -q.w.D * .24) { S.slow = 4.2; S.path = [world(k, v3([0, 0, -q.w.D * .3]))]; await until(() => !S.path.length, id, 9000); S.slow = 0; await wait(700, id) }
      approach(p); await wait(4200 + TALES[p.id].story.split(' ').length * 235, id); leave(); await until(() => !S.fly, id); await wait(500, id)
    }
    endWalk(); await travel(hall)
  } catch (e) { if (e !== 'stop') throw e }
}
function endWalk() { S.tour++; Object.assign(S, { touring: false, guided: false, hold: false, path: [], slow: 0 }); body.classList.remove('guided'); label() }
function holdWalk() { S.hold = !S.hold; S.vel.set(0, 0, 0); $('#hold').textContent = S.hold ? 'Go on' : 'Pause' }
const go = d => { const n = S.at + d; if (n < 0) return; if (n >= S.list.length) { endWalk(); travel(hall) } else guide(S.list, n) }
const drawMarks = () => { $('#marks').innerHTML = S.list.map((id, k) => `<i style="--ink:${INK[id.slice(0, -1)]}"${k === S.at ? ' class="on"' : ''}></i>`).join('') }
function walks(on) { body.classList.toggle('walks', on); if (on) $('#list button').focus({ preventScroll: true }); else $(S.mode === 'title' ? '#lead' : '#lead2').focus({ preventScroll: true }) }

// ---- the title: drawn once as the page sets it, then thrown into the hall as light from where the visitor stands
const TITLE = W.title, sheet = document.createElement('canvas'), Sun = { x: .5, y: .5, c: new T.Color(), rim: 0, v: 0, want: null, still: 0 }, away = new T.Matrix4(), from = new T.PerspectiveCamera(); from.rotation.order = 'YXZ'
function letters() {
  const h1 = $('h1'), b = h1.getBoundingClientRect(), k = Math.min(3, 4096 / b.width, 4096 / (b.height * 1.1)), g = sheet.getContext('2d'), css = getComputedStyle(h1), pad = b.height * .05, r = document.createRange(); sheet.width = Math.round(b.width * k); sheet.height = Math.round((b.height + pad * 2) * k); g.fillStyle = '#000'; g.fillRect(0, 0, sheet.width, sheet.height); g.scale(k, k); g.fillStyle = '#fff'; g.font = `${css.fontWeight} ${css.fontSize} "Familjen Grotesk"`
  for (const s of h1.querySelectorAll('span')) { const t = s.firstChild; for (let i = 0; i < t.length; i++) { r.setStart(t, i); r.setEnd(t, i + 1); const q = r.getBoundingClientRect(), c = t.data[i], m = g.measureText(c); if (c !== ' ') g.fillText(c, q.left - b.left, (q.top + q.bottom) / 2 - b.top + pad + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2) } }
  if (TITLE.uTitle.value !== W.black) TITLE.uTitle.value.dispose(); const t = TITLE.uTitle.value = new T.CanvasTexture(sheet); t.format = T.RedFormat; t.colorSpace = T.NoColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter
  TITLE.uBox.value.set(b.left / innerWidth, 1 - (b.bottom + pad) / innerHeight, b.width / innerWidth, (b.height + pad * 2) / innerHeight); if (S.mode === 'title') aim(S.pos, 0, .10); else if (Sun.last) aim(...Sun.last)
}
function aim(p, yaw, pitch) { Sun.last = [p.clone(), yaw, pitch]; from.projectionMatrix.copy(cam.projectionMatrix); from.position.set(p.x, EYE, p.z); from.rotation.set(pitch, yaw, 0); from.updateMatrixWorld(true); TITLE.uCast.value.multiplyMatrices(from.projectionMatrix, away.copy(from.matrixWorld).invert()); TITLE.uCastE.value.copy(from.position); TITLE.uSunP.value.w = innerWidth / innerHeight }
const ahead = yaw => { const x = -Math.sin(yaw), z = -Math.cos(yaw), b = S.pos.x * x + S.pos.z * z; let d = -b + Math.sqrt(Math.max(0, b * b - S.pos.x ** 2 - S.pos.z ** 2 + 48 ** 2)); if (S.pos.z + z * d > 0) d = Math.min(x ? ((x > 0 ? 48 : -48) - S.pos.x) / x : 1e9, z ? ((z > 0 ? 56 : -56) - S.pos.z) / z : 1e9); return d }      // how far the wall is
// It is thrown above the doors, so that it never covers a doorway or a writing. now: without waiting for the old one to fade
function throwTitle(yaw, now) { const d = ahead(yaw), z = S.pos.z - Math.cos(yaw) * d, w = [S.pos.clone(), yaw, z > 40 ? .10 : Math.max(.10, Math.atan2(17.5, d) - .02)]; Sun.still = 0; if (now) { aim(...w); Sun.v = 0; Sun.want = null; if (S.touring) S.pitch = w[2] + .06 } else Sun.want = w }
function titleLight(dt) {
  const k = S.sunk ?? 0, s = k / 29, n = ORDER[Math.floor(k / 3)], C = INK[n], title = S.mode === 'title', tall = innerHeight > innerWidth, x = S.touring && !title ? .5 : tall ? .2 + .6 * s : .1 + .8 * s, y = (tall ? .76 : .60) + (tall ? .07 : .17) * Math.sin(Math.PI * s), e = calm ? 1 : 1 - Math.exp(-dt * 1.5)
  Sun.x += (x - Sun.x) * e; Sun.y += (y - Sun.y) * e; Sun.c.lerp(tint.set(C), e); Sun.rim += ((n === 'black' ? 1 : 0) - Sun.rim) * e
  if (!title && S.here === hall && !S.touring && !S.menu) { const l = Sun.last, moved = !l || Math.hypot(l[0].x - S.pos.x, l[0].z - S.pos.z) > 5 || Math.abs(Math.atan2(Math.sin(l[1] - S.yaw), Math.cos(l[1] - S.yaw))) > .5; Sun.still = S.vel.length() < .1 && Math.abs(S.turn[0]) < .001 && !S.path.length ? Sun.still + dt : 0; if (Sun.still > 1.6 && moved && !Sun.want && Math.abs(S.pitch) < .7 && ahead(S.yaw) > 42) throwTitle(S.yaw) }      // stand still and it gathers in front of you
  if (Sun.want) { Sun.v -= dt / (calm ? .01 : .45); if (Sun.v <= 0) { Sun.v = 0; aim(...Sun.want); Sun.want = null } } else if (body.classList.contains('ready')) Sun.v = Math.min(1, Sun.v + dt / (calm ? .01 : 1.5))
  const v = Sun.v * Sun.v * (3 - 2 * Sun.v); TITLE.uSunC.value.copy(Sun.c).multiplyScalar(.95 * (1 - Sun.rim)); TITLE.uSunP.value.x = Sun.x; TITLE.uSunP.value.y = Sun.y; TITLE.uSunP.value.z = tall ? .13 : .20; TITLE.uShow.value.set(v * (title ? 1 : .85), Sun.rim)
}
const tint = new T.Color()

function begin(hold = true) { if (S.mode === 'walk') return; S.mode = 'walk'; body.classList.replace('title', 'walk'); body.classList.remove('hot', 'wide'); el.focus({ preventScroll: true }); if (hold) { grab(); $('#line').textContent = '\u201cI think the face is the least interesting part of a portrait. Light, smoke, a hand or a shadow usually tells you more.\u201d\nThe photographer'; body.classList.add('said'); S.saying = setTimeout(() => body.classList.remove('said'), 11000) } }
// ---- the title: thirty photographs, one at a time, each with its story
const ALL = ORDER.flatMap(n => [0, 1, 2].map(k => n + k)), shots = document.querySelectorAll('#shot img'), index = $('#index'); let at30 = -1, since = 0, hold30 = false
index.innerHTML = ALL.map(id => `<i style="--ink:${INK[id.slice(0, -1)]}"></i>`).join('')
async function show(k) {
  k = (k + 30) % 30; since = 0; S.sunk = k; if (k === at30) return; const id = ALL[k], s = TALES[id], first = at30 < 0; at30 = k; index.children[k].className = 'on'; [...index.children].forEach((o, j) => { if (j !== k) o.className = '' }); index.setAttribute('aria-valuenow', k + 1); index.setAttribute('aria-valuetext', `${s.title}, ${NAMES[id.slice(0, -1)]}`)
  const now = $('#now'); if (!first) now.classList.add('turn'); const im = shots[0].classList.contains('on') ? shots[1] : shots[0]; im.src = `photo/${id}-far.jpg`; await Promise.all([im.decode().catch(() => 0), new Promise(r => setTimeout(r, first || calm ? 0 : 380))]); if (at30 !== k) return
  $('#shot').style.setProperty('--ar', im.naturalWidth / im.naturalHeight || 1.5); shots.forEach(o => o.classList.toggle('on', o === im)); im.alt = s.title; tell(now, id); $('#shot').setAttribute('aria-label', `Go to ${s.title}`); now.classList.remove('turn'); since = 0; new Image().src = `photo/${ALL[(k + 1) % 30]}-far.jpg`
}
async function visit(id) {      // from the title straight to one photograph: its room first, for a moment, then up to it
  const i = ORDER.indexOf(id.slice(0, -1)), k = +id.slice(-1); begin(false); await travel(i); const p = W.rooms[i].photos[k], c = p.C, d = k ? Math.min(reach(p) * .55, 14) : 0; S.pos.copy(world(i, k ? v3([c.x + p.N.x * d, 0, c.z + p.N.z * d]) : v3([0, 0, -W.rooms[i].w.D * (DEEP + .04)]))); if (ground(S.pos) === null) step(0, 0); S.pos.y = S.y = ground(S.pos) ?? 0
  const e = world(i, c).sub(S.pos); S.yaw = Math.atan2(-e.x, -e.z); S.pitch = clamp(Math.atan2(e.y - EYE, Math.hypot(e.x, e.z)), -.3, .8); await new Promise(r => setTimeout(r, calm ? 200 : 900)); if (S.here === i && !S.fly && !S.menu) approach(p)
}
const soon = f => async () => { busy(); if (!body.classList.contains('ready')) { if (body.classList.contains('wait')) return; body.classList.add('wait'); await S.set; body.classList.remove('wait') } if (S.mode === 'title') f() }      // pressed before the hall is there: it goes as soon as it is
const pick = e => { const r = [...index.children].map(o => o.getBoundingClientRect()); let b = 0; r.forEach((q, k) => { if (e.clientX >= q.left) b = k }); hold30 = true; show(b) }
index.addEventListener('pointerdown', e => { busy(); index.setPointerCapture(e.pointerId); pick(e) }); index.addEventListener('pointermove', e => { if (index.hasPointerCapture(e.pointerId)) { busy(); pick(e) } })
index.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 3, PageDown: -3 }[e.code]; if (d) { e.preventDefault(); hold30 = true; show(at30 + d) } else if (e.code === 'Enter') soon(() => visit(ALL[at30]))() })
$('#shot').onclick = soon(() => visit(ALL[at30]))
{ let x = null; const o = $('#shot'); o.addEventListener('touchstart', e => { x = e.touches[0].clientX }, { passive: true }); o.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - (x ?? 0); if (x !== null && Math.abs(d) > 40) { e.preventDefault(); busy(); hold30 = true; show(at30 - Math.sign(d)) } x = null }) }
show(6)

// ---- the pointer is a small copy of the broken ring: it turns with you, like a compass, and opens over anything that can be opened
const ring = $('#ring'), P = { x: innerWidth / 2, y: innerHeight / 2, on: false }
{ const pt = (r, a) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`, A = -.28, B = A + 2 * Math.PI - .62, arc = (r, a = A, b = B) => `M${pt(r, a)}A${r} ${r} 0 1 1 ${pt(r, b)}`, tick = (r, s, a) => `M${pt(r, a)}L${pt(s, a)}`, N = 54, along = k => A + (B - A) * k / N
  const edge = [[A, .05, -.03, .04], [B, -.06, .02, -.05]].map(([a, x, y, z]) => [pt(40, a + x), pt(35.5, a + y), pt(31, a + z)]), band = `M${pt(44, A)}A44 44 0 1 1 ${pt(44, B)}L${edge[1].join('L')}A31 31 0 1 0 ${edge[0].reverse().join('L')}Z`
  ring.innerHTML = `<svg viewBox="-46 -46 92 92"><path d="${band}" fill="#fff" stroke="none"/><g stroke="#000"><path stroke-width="1.1" d="${Array.from({ length: N - 1 }, (_, k) => (k + 1) % 9 ? tick(42, (k + 1) % 3 ? 39.5 : 36, along(k + 1)) : '').join('')}"/><path stroke-width=".7" d="${arc(33, A + .12, B - .12)}"/><g stroke-width="1.2">${[1, 2, 3, 4, 5].map(k => { const [x, y] = pt(37.7, along(k * 9)).split(' '); return `<circle cx="${x}" cy="${y}" r="3.5"/><circle cx="${x}" cy="${y}" r="1.1" fill="#000" stroke="none"/>` }).join('')}</g></g><g class="eye" stroke-width="1"><circle r="20"/><path d="${Array.from({ length: 30 }, (_, k) => tick(23, k % 3 ? 25 : 28, k * Math.PI / 15)).join('')}"/></g><circle class="dot" r="3.4"/></svg>` }
// the same drawing for the renderer, which shows it at the centre while the mouse is held: band on the left half, inner eye on the right
{ const c = document.createElement('canvas'), g = c.getContext('2d'), o = ring.firstChild, part = async (hide, x) => { const n = o.cloneNode(true); n.querySelectorAll(hide).forEach(e => e.remove()); n.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); n.setAttribute('width', 512); n.setAttribute('height', 512); n.setAttribute('fill', 'none'); n.setAttribute('stroke', '#fff'); const im = new Image(); im.src = 'data:image/svg+xml,' + encodeURIComponent(n.outerHTML); await im.decode(); g.drawImage(im, x, 0, 512, 512) }; c.width = 1024; c.height = 512; g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 512); Promise.all([part('.eye,.dot', 0), part('path:not(.eye *),svg>g:not(.eye),.dot', 512)]).then(() => { const t = new T.CanvasTexture(c); t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; W.p.print.uniforms.uRingT.value = t }).catch(e => console.error(e)) }
const held = on => { P.on = on; body.classList.toggle('held', on) }
addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; if (!S.locked) { P.x = e.clientX; P.y = e.clientY } if (!P.on) held(true); if (!S.locked) turnRing(); const o = S.locked ? null : e.target.closest?.('button,[role=slider]'); body.classList.toggle('hot', !!o); body.classList.toggle('wide', o?.id === 'shot') }, { passive: true })
addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') body.classList.add('down'); else held(false) }, true); addEventListener('pointerup', () => body.classList.remove('down'), true); document.documentElement.addEventListener('pointerleave', () => { if (!S.locked) held(false) })
function point(dt) {
  const G = W.p.print.uniforms, O = G.uRingO.value, see = S.locked && !S.fly && !S.menu && G.uRingT.value ? 1 : 0, near = S.near ? 1 : 0, k1 = 1 - Math.exp(-dt * 9), n = W.main.width, m = W.main.height; O.x += (see - O.x) * k1; O.y += (near - O.y) * k1; if (!see && O.x < .02) O.x = 0; G.uRing.value.set(n / 2, m / 2, 46 * (.5 + .5 * O.y) * (body.classList.contains('down') ? .9 : 1) * n / innerWidth, S.yaw + S.pitch * .5)
  if (!P.on || S.locked) return; turnRing() }
const turnRing = () => { ring.style.transform = `translate3d(${P.x}px,${P.y}px,0) rotate(${(S.yaw + S.pitch * .5).toFixed(4)}rad)` }
// ---- one line of help, the one that matters now, until it has been done
const say = (mouse, touch) => S.touch ? touch : mouse; let told = ''
const OVER = ['Three roses of stone, like the round windows of the French cathedrals.', 'Stones that lean until they meet, like the galleries of Angkor.', 'A hollow tower, like those over the shrines of southern India.', 'Columns that branch like trees, like those of the Sagrada Familia in Barcelona.', 'A hanging lotus, like those in the temples of southern India.', 'A pointed nave, like those of the cathedrals of Europe.', 'Here the photograph is the ceiling.', 'A dome in sixteen parts, like the Little Hagia Sophia in Istanbul.', 'A boat turned over, like the timber roofs of old churches by the sea.', 'A net of ribs, like those over late Gothic choirs.']
function help() {
  let t = ''; const l = S.here === hall || S.mode !== 'walk' ? null : local(S.here, S.pos), back = l && Math.cos(S.yaw + place[S.here].t) < -.55; if (S.mode === 'walk' && !S.menu && !S.touring && !S.busy) {
    if (open()) { if (S.fly.t > 1 && S.seen.size < 4) t = say('Scroll to zoom in, drag to move. Esc steps back.', 'Pinch to zoom in, drag to move. Tap to step back.') }
    else if (S.fly) t = ''; else if (S.near) t = ''
    else if (S.walked < 5 || S.looked < .5) t = say('Move the mouse to look around. Walk with W A S D, hold Shift to go faster.', 'Drag to look around. Tap the floor to walk there.')
    else if (S.here !== hall && S.pitch > .75) t = OVER[S.here]
    else if (S.here === hall && S.pitch > .8) t = 'Overhead: where the sun stands at noon, day by day, for a year. The bright points are the days these photographs were taken.'
    else if (back && l.z > -16 && l.x > -9 && l.x < 9 && S.pitch < .5) t = `${DAYS[S.here]} days between the first and the last photograph in this room, one mark for each.`
    else if (S.here === hall) t = S.seen.size || S.been ? '' : say('Walk through any doorway.', 'Tap a doorway to walk in.')
    else if (!S.seen.size) t = 'Walk closer to the photograph. When you are near enough you can view it on its own.'
    else if (S.seen.size === 1 && S.here !== hall) t = 'Two more photographs stand in this room.'
  }
  if (S.here !== hall) S.been = true; const v = S.near && !S.fly && !S.menu && S.mode === 'walk' ? S.near.id : ''
  if (t + '|' + v !== told) { told = t + '|' + v; if (t) $('#help').textContent = t; body.classList.toggle('told', !!t); body.classList.toggle('can', !!v) }
  const r = !!open() && S.focus > .75 && S.fly.zz < 1.2; if (r !== S.read) body.classList.toggle('read', S.read = r)
}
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
      const go = !S.menu, turn = (S.keys.has('ArrowLeft') ? 1 : 0) - (S.keys.has('ArrowRight') ? 1 : 0), k = 1 - Math.exp(-dt * 32), a = S.turn[0] * k, b = S.turn[1] * k; S.turn[0] -= a; S.turn[1] -= b; S.yaw += a + turn * dt * 1.6; S.pitch = clamp(S.pitch + b, -1.4, 1.45)
      if (go && S.mouse && !S.locked && !S.touch && refused && !S.touring) { const m = (v, n) => { const u = v / n * 2 - 1, e = Math.max(0, Math.abs(u) - .7) / .3; return Math.sign(u) * e * e }, x = m(S.mouse[0], innerWidth); S.yaw -= x * dt * 2.2; S.pitch = clamp(S.pitch - m(S.mouse[1], innerHeight) * dt * 1.1, -1.4, 1.45) }     // where the browser will not lend the mouse, the edges of the screen keep turning
      let x = 0, z = 0; if (go) for (const k of S.keys) if (MOVE[k]) { x += MOVE[k][0]; z += MOVE[k][1] } const run = [...S.keys].some(k => k.startsWith('Shift')) ? 13 : 6, want = v3(), c = Math.cos(S.yaw), s = Math.sin(S.yaw)
      if (x || z) { const l = Math.hypot(x, z); want.set((x * c + z * s) / l * run, 0, (z * c - x * s) / l * run) } if (Math.abs(S.push ?? 0) > .05) { want.x -= s * S.push; want.z -= c * S.push; S.push *= Math.exp(-dt * 2.6) }
      if (S.path.length && !S.hold) { const g = S.path[0], dx = g.x - S.pos.x, dz = g.z - S.pos.z, d = Math.hypot(dx, dz), v = S.slow || Math.min(8.5, 2.2 + d * .55); if (d < .6) S.path.shift(); else { want.set(dx / d * v, 0, dz / d * v); if ((S.touch || S.slow) && (S.path.length > 1 || S.here !== hall || S.slow || d > 25)) { const a = Math.atan2(-dx, -dz); let e = a - S.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); if (!ptr.size) S.yaw += e * (1 - Math.exp(-dt * 1.6)) } if (S.touring) S.pitch += (.12 - S.pitch) * (1 - Math.exp(-dt * .9)) } }
      S.vel.lerp(want, 1 - Math.exp(-dt * (want.lengthSq() > S.vel.lengthSq() ? 9 : 13))); if (S.vel.lengthSq() > 1e-3) { const n = Math.ceil(S.vel.length() * dt / .16); let ok = true; for (let i = 0; i < n; i++) ok = step(S.vel.x * dt / n, S.vel.z * dt / n); if (S.path.length) { S.stuck = ok ? 0 : S.stuck + dt; if (S.stuck > .35) S.path = [] } }
    } else { S.yaw = calm ? 0 : Math.sin(now / 9000) * .012; if (!hold30 && !calm && !document.hidden && !$('#now').matches(':hover,:focus-within') && document.activeElement !== index && body.classList.contains('ready') && (since += dt) > 9) show(at30 + 1) }
    S.y += (S.pos.y - S.y) * (1 - Math.exp(-dt * 9)); S.sway = (S.sway ?? 0) + S.vel.length() * dt; const bob = calm ? 0 : Math.sin(S.sway * 1.9) * .009 * Math.min(1, S.vel.length() / 4); cam.position.set(S.pos.x, S.y + EYE + bob, S.pos.z); cam.rotation.set(S.pitch, S.yaw, 0); cam.quaternion.setFromEuler(cam.rotation); S.near = S.menu || S.busy ? null : facing()
  }
  titleLight(dt); W.lit.value = S.mode === 'title' ? 0 : Math.min(1, W.lit.value + dt * .7); help(); point(dt); cam.matrixWorld.compose(cam.position, cam.quaternion, cam.scale); cam.matrixWorldInverse.copy(cam.matrixWorld).invert(); W.draw(cam, S.here, S.focus, S.fly?.p ?? null)
  if (Q.get('idle') !== 'off') { S.idle += raw; if (S.idle > (S.mode === 'title' ? 90 : 240) && !S.touring && !S.menu && !body.classList.contains('walks')) { S.idle = 0; guide(ALL, S.here === hall ? 0 : S.here * 3, false) } }
  if (!Q.has('scale') && raw < .25 && !S.fly && !S.busy && W.rooms.length > hall && W.rooms.every(r => r?.done)) { times.push(raw); if (times.length === 60) adapt(times.sort((a, b) => a - b)[30]); }
}
// the walks to choose from, each with the ten doorways it passes through
{ const pickAll = L => ALL.filter(id => L.includes(id)), L = [['The whole exhibition', ALL], ['One photograph from each room', ORDER.map(n => n + 0)], ['The strangers', pickAll('mono0 mono1 mono2 red1 red2 orange2 green1 blue2 pink2 white2 black0'.split(' '))], ['Sea and sky', pickAll('green2 cyan0 cyan1 cyan2 blue0 blue1 white0 white1 white2'.split(' '))], ['Fire and night', pickAll('red0 red2 orange0 orange1 orange2 pink0 pink1 black1 black2'.split(' '))]]
  for (const [name, ids] of L) { const b = document.createElement('button'), rooms = new Set(ids.map(id => id.slice(0, -1))), sec = ids.reduce((a, id) => a + 7.6 + TALES[id].story.split(' ').length * .235, 0) + rooms.size * 16; b.innerHTML = `<span class="doors">${ORDER.map(n => `<i${rooms.has(n) ? ` style="--ink:${INK[n]}"` : ' class="off"'}></i>`).join('')}</span><b>${name}</b><span>${ids.length} photographs, about ${Math.round(sec / 60)} minutes</span>`; b.onclick = () => guide(ids); $('#list').append(b) } }
const nav = $('nav'); ['The hall', ...ORDER.map(n => NAMES[n])].forEach((n, k) => { const i = k ? k - 1 : hall, b = document.createElement('button'); if (k) b.style.setProperty('--ink', INK[ORDER[i]]); else b.className = 'all'; b.innerHTML = `<i></i><span>${n}</span>`; b.setAttribute('aria-label', n); b.onclick = () => { busy(); if (S.mode === 'title') begin(); if (S.fly) leave(); b.blur(); if (S.here === i && i !== hall) menu(false); else travel(i) }; nav.append(b) })
$('#back').onclick = () => { busy(); leave() }; $('#view').onclick = () => { busy(); act() }; $('#go').onclick = soon(begin.bind(null, true)); $('#on').onclick = () => { busy(); menu(false) }; $('#more').onclick = () => { busy(); menu(true) }; $('#lead').onclick = soon(() => walks(true)); $('#lead2').onclick = () => walks(true); $('#shut').onclick = () => walks(false)
$('#prev').onclick = () => go(-1); $('#next').onclick = () => go(1); $('#hold').onclick = () => holdWalk(); $('#stop').onclick = () => { endWalk(); if (S.fly) leave() }
el.addEventListener('webglcontextlost', e => { e.preventDefault(); $('#fail').hidden = false }); size(); document.fonts.load('600 40px "Familjen Grotesk"').then(() => { S.type = true; letters() })
S.set = W.ready.then(async () => { requestAnimationFrame(t => { last = t; frame(t) }); await Promise.all([4, 5].map(i => W.load(i))); body.classList.add('ready'); const rest = [3, 6, 2, 7, 1, 8, 9, 0], next = async () => { while (rest.length) await W.load(rest.shift()).catch(e => console.error(e)) }; next(); next() }).catch(e => { console.error(e); $('#fail').hidden = false })
globalThis.__w = { S, W, cam, R, travel, approach, leave, frames: () => frames, T, place, local, world, ground, begin, show, visit, hall, guide, crossing, menu, facing, reach, step }
