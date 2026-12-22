import * as T from 'three'
import { Engine, U, mat, mesh, ADD } from './engine.js'
import { WORLDS, PHOTOS, ORDER, LINE, MISSING, GIVEN } from './story.js'
import { Hang, Guide, Print } from './hang.js'
import { FIG } from './textures.js'
import { sound } from './sound.js'
import { develop, favourite, SUNS, sunFor } from './thirteen.js'

const $ = s => document.querySelector(s), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, damp = (a, b, k, dt) => mix(a, b, 1 - Math.exp(-k * dt)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x) }
const query = new URLSearchParams(location.search), still = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches, body = document.body, canvas = $('#c'), N = WORLDS.length
const S = { mode: 'load', i: 0, w: null, film: false, scale: 1, fps: 0, veil: 1, veilTo: 1, idle: 0, given: 0, giant: 0 }, V = { path: [], dwell: {}, metres: 0, seen: new Set() }
let R, E, W, H, print, last = 0, tween = null, hangs = [], guide, cur = null, orb, figs = {}
const cam = new T.PerspectiveCamera(58, 1, .12, 1700); cam.matrixAutoUpdate = true
const eye = { x: 0, y: 1.7, z: 8, yaw: 0, pitch: 0, vx: 0, vz: 0, tyaw: 0, tpitch: 0 }, keys = new Set()

// ------------------------------------------------------------------ pictures: only this world's photographs stay in memory
const photos = {
  all: {}, chain: (i, j) => WORLDS[i].places[j],
  tex(id) {
    if (this.all[id]) return this.all[id].tex; const tex = new T.Texture(), e = this.all[id] = { tex, ok: false }; tex.colorSpace = T.SRGBColorSpace; tex.flipY = false; tex.wrapS = tex.wrapT = T.MirroredRepeatWrapping; tex.minFilter = T.LinearMipmapLinearFilter; tex.anisotropy = 8
    e.ready = fetch(`photo/${id}.jpg`).then(r => { if (!r.ok) throw Error(`photo ${id}`); return r.blob() }).then(b => createImageBitmap(b, { imageOrientation: 'flipY', premultiplyAlpha: 'none' })).then(m => { if (this.all[id] !== e) return m.close(); tex.image = m; tex.needsUpdate = true; R.initTexture(tex); e.ok = true }); return tex
  }, loaded(id) { return !!this.all[id]?.ok },
  keep(i) { const k = new Set(WORLDS[i].places.flat().map(p => p[0])); for (const id in this.all) if (!k.has(+id)) { const e = this.all[id]; delete this.all[id]; e.tex.dispose(); e.tex.image?.close?.() } }
}
const img = src => new Promise((ok, no) => { const m = new Image(); m.onload = () => ok(m); m.onerror = () => no(Error(src)); m.src = src })
const paintVeil = () => { $('#veil').style.opacity = S.veil.toFixed(3) }
function chapter(name) { const e = $('#chapter'); e.textContent = name; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on') }
function hint(t, ms = 6000) { const e = $('#hint'); clearTimeout(hint.t); if (t) e.textContent = t; e.classList.toggle('on', !!t); if (ms && t) hint.t = setTimeout(() => e.classList.remove('on'), ms) }
// The storyteller. One sentence at a time; the next one waits for the last to leave.
function say(t, ms = 0) { const e = $('#say'); clearTimeout(say.t); if (say.now === t && t) { if (ms) say.t = setTimeout(() => say(''), ms); return } clearTimeout(say.u); const on = !!say.now; say.now = t; e.classList.remove('on'); if (t) say.u = setTimeout(() => { e.textContent = t; e.classList.add('on') }, on ? 420 : 30); if (t && ms) say.t = setTimeout(() => say(''), ms) }

// ------------------------------------------------------------------ worlds
async function enterWorld(i, at) {
  const w0 = S.w; S.busy = true; $('#veil').style.background = ['#fff1dc', '#fff1dc', '#ffd98a', '#f6f7ef', '#0b2a33'][i] ?? '#fff'; S.veil = S.veilTo = 1; paintVeil(); say(''); for (const h of hangs) { h.sleep(); h.o.parent?.remove(h.o); h.o2?.parent?.remove(h.o2); h.o.geometry.dispose(); h.m.dispose() } hangs = []; photos.keep(i)
  const q = await E.load(i), w = q.w; hangs = w.places.map((_, j) => new Hang(E, w, j, photos)); await Promise.all(w.places.map((_, j) => { const id = WORLDS[i].places[j][0][0]; photos.tex(id); return photos.all[id].ready })); for (const h of hangs) { q.scene.add(h.o); if (w.water) { h.o2 = new T.Mesh(h.o.geometry, h.o.material); h.o2.frustumCulled = false; h.o2.renderOrder = h.o.renderOrder; h.o2.matrixAutoUpdate = false; h.o2.matrix.copy(h.o.matrix); q.mirror.add(h.o2) } } q.scene.add(orb); q.guide ??= new Guide(q.scene); guide = q.guide
  document.body.toggleAttribute('data-dawn', i === 4 && S.given > .35); S.i = i; S.w = w; S.exp = w.exp; E.enter(q); if (i === 4) E.dawn(S.given); if (at) place(...at); else place(w.spawn[0], w.spawn[1]); sound.hall(i); body.dataset.world = i; S.leaving = false; S.near = 0; S.told = new Set(); E.boost = .6; aimGuide(-1); R.compile(q.scene, cam); S.veilTo = 0; S.busy = false; if (S.mode === 'walk') chapter(w.name)
}
const ground = (x, z) => S.w.ground(x, z) + 1.7
function place(x, z, yaw = 0, pitch = .03) { Object.assign(eye, { x, z, yaw, tyaw: yaw, pitch, tpitch: pitch, vx: 0, vz: 0, y: ground(x, z) }); tween = null }
const middle = h => [h.p.x, h.p.y, h.p.z]
function aimGuide(j) { const w = S.w, n = hangs[j + 1], a = j < 0 ? [w.spawn[0], ground(0, w.spawn[1]) - .3, w.spawn[1] - 5] : middle(hangs[j]); const e = w.bounds[2] - 24; guide.aim(a, n ? middle(n) : [0, w.ground(0, w.bounds[2]) + 5, e]); S.goal = j + 1 }

// ------------------------------------------------------------------ moving
function go(to, secs, done) { tween = { from: { x: eye.x, y: eye.y, z: eye.z, yaw: eye.yaw, pitch: eye.pitch }, to: { x: eye.x, z: eye.z, yaw: eye.yaw, pitch: .02, ...to }, walk: to.y === undefined, t: 0, secs: still ? .01 : secs, done }; tween.to.yaw = eye.yaw + wrap(tween.to.yaw - eye.yaw) }
const hold = (x, z) => { const b = S.w.bounds; return [clamp(x, b[0], b[1]), clamp(z, b[2], b[3])] }
function walk(dt) {
  if (tween) { const w = tween; w.t = Math.min(1, w.t + dt / w.secs); const e = w.even ? w.t : ease(w.t), ox = eye.x, oz = eye.z; for (const k of ['x', 'z', 'yaw', 'pitch']) eye[k] = mix(w.from[k], w.to[k], e); eye.y = mix(w.from.y, w.walk ? ground(eye.x, eye.z) : w.to.y, w.walk ? smooth(0, .4, e) : e); eye.tyaw = eye.yaw; eye.tpitch = eye.pitch; eye.vx = eye.vz = 0; if (S.mode === 'walk') V.metres += Math.hypot(eye.x - ox, eye.z - oz); if (w.t >= 1) { tween = null; w.done?.() } return }
  if (S.mode !== 'walk') return
  let f = 0, r = 0; if (keys.has('KeyW') || keys.has('ArrowUp')) f++; if (keys.has('KeyS') || keys.has('ArrowDown')) f--; if (keys.has('KeyD')) r++; if (keys.has('KeyA')) r--; if (keys.has('ArrowLeft')) eye.tyaw += 1.7 * dt; if (keys.has('ArrowRight')) eye.tyaw -= 1.7 * dt
  const n = Math.hypot(f, r) || 1, v = (keys.has('ShiftLeft') || keys.has('ShiftRight') ? 19 : 9) / n, s = Math.sin(eye.yaw), c = Math.cos(eye.yaw), k = f || r ? 4.5 : 5.5; eye.vx = damp(eye.vx, (-s * f + c * r) * v, k, dt); eye.vz = damp(eye.vz, (-c * f - s * r) * v, k, dt); eye.yaw = damp(eye.yaw, eye.tyaw, 24, dt); eye.pitch = damp(eye.pitch, eye.tpitch, 24, dt)
  const [x, z] = hold(eye.x + eye.vx * dt, eye.z + eye.vz * dt); V.metres += Math.hypot(x - eye.x, z - eye.z); eye.x = x; eye.z = z; eye.y = damp(eye.y, ground(x, z), 9, dt)
}
function crossing() {   // the way out of every world is into its light
  if (S.mode !== 'walk' || S.leaving || S.busy || !S.w) return; const d = eye.z - S.w.bounds[2]; if (S.i === N - 1) { if (d < 14 && !S.given) offer(); return } S.near = smooth(30, 1.5, d); if (d < 1.2) { S.leaving = true; S.near = 0; S.veil = 1; const n = S.i + 1; enterWorld(n) }
}

// ------------------------------------------------------------------ one photograph
const vw = $('#viewer'), pic = $('#pic'), Z = { k: 1, x: 0, y: 0, tk: 1, tx: 0, ty: 0 }
function fit([a, b]) { const r = a / b, m = Math.min(W, H) * .045, foot = W < 700 ? H * .24 : Math.max(96, H * .155), w = Math.min(W - 2 * m, (H - m - foot) * r), h = w / r; return { x: (W - w) / 2, y: m + (H - m - foot - h) / 2, w, h } }
function aimAt(h) { const p = h.p, s = h.size, r = fit(s), t = Math.tan(cam.fov * Math.PI / 360), d = s[1] * H / (2 * t * r.h), up = (r.y + r.h / 2 - H / 2) / H * 2 * t * d; return { x: p.x + p.n[0] * d, z: p.z + p.n[2] * d, y: p.y + up, yaw: p.yaw, pitch: 0, d } }
function open(h) {
  if (S.mode !== 'walk' || S.busy || S.leaving) return; tween = null; cur = h; S.mode = 'dolly'; hot = false; body.classList.remove('hot'); keys.clear(); document.exitPointerLock?.(); hint(''); sound.open(); h.wake(); say(h.text); const a = aimAt(h), d = Math.hypot(a.x - eye.x, a.y - eye.y, a.z - eye.z)
  go(a, clamp(1.1 + d * .035, 1.4, 3), () => { S.mode = 'view'; vw.classList.add('on'); setPic(); V.seen.add(h.id); if (!S.film) teach(h) }); if (h.j >= 1 && S.i < N - 1) setTimeout(() => E.load(S.i + 1).catch(() => { }), 3200)
}
function teach(h) { if (h.next) hint(touch ? 'Put your finger on the photograph and pull it through.' : 'Press on the photograph and pull it through itself.', 7000) }
function setPic() { Z.k = Z.tk = 1; Z.x = Z.y = Z.tx = Z.ty = 0; pic.dataset.full = ''; pic.src = `photo/${cur.id}.jpg`; pic.alt = cur.text; vw.classList.remove('close'); layoutPic() }
function layoutPic() { if (!cur) return; const r = fit(cur.size); Object.assign(pic.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' }) }
function zoomPic(dt) { const r = fit(cur.size); Z.k = damp(Z.k, Z.tk, 14, dt); const mx = Math.max(0, (r.w * Z.tk - W) / 2 + W * .08), my = Math.max(0, (r.h * Z.tk - H) / 2 + H * .08); if (Z.tk <= 1.001) Z.tx = Z.ty = 0; Z.tx = clamp(Z.tx, -mx, mx); Z.ty = clamp(Z.ty, -my, my); Z.x = damp(Z.x, Z.tx, 14, dt); Z.y = damp(Z.y, Z.ty, 14, dt); pic.style.transform = `translate3d(${Z.x.toFixed(2)}px,${Z.y.toFixed(2)}px,0) scale(${Z.k.toFixed(4)})`; const c = Z.k > 1.01 || Z.tk > 1.01; if (vw.classList.contains('close') !== c) { vw.classList.toggle('close', c); body.classList.toggle('closer', c) } }
function zoomTo(k, cx, cy) {
  if (!cur || cur.tt >= 0) return; const r = fit(cur.size), max = Math.max(3, PHOTOS[cur.id].w / r.w / devicePixelRatio), n = clamp(k, 1, max), ox = cx - (r.x + r.w / 2), oy = cy - (r.y + r.h / 2), f = n / Z.tk; Z.tx = ox - (ox - Z.tx) * f; Z.ty = oy - (oy - Z.ty) * f; Z.tk = n
  if (n > 1.15 && !pic.dataset.full) { const id = cur.id; pic.dataset.full = 'loading'; img(`full/${id}.jpg`).then(m => m.decode().then(() => { if (cur?.id === id) { pic.src = m.src; pic.dataset.full = 'on' } })).catch(() => { pic.dataset.full = '' }) }
}
function closePic() {
  if (S.mode !== 'view') return; if (Z.tk > 1.02) { Z.tk = 1; return } const h = cur, a = aimAt(h); h.ptr.down = 0; vw.classList.remove('on'); hint(''); S.mode = 'walk'; S.idle = 0; say(''); if (h.j >= S.goal - 0) aimGuide(h.j); const [x, z] = hold(a.x * .3, Math.min(a.z, h.p.z + 26) - 6); S.told.add(h.j)
  go({ x, z, yaw: 0, pitch: .03 }, 2, () => { if (cur === h) { cur = null } h.sleep(); if (S.film) film.next() })
}
const local = (px, py, h) => { ray.setFromCamera(new T.Vector2(px / W * 2 - 1, 1 - py / H * 2), cam); const o = ray.ray.origin, d = ray.ray.direction, p = h.p, k = d.x * p.n[0] + d.z * p.n[2], t = ((p.x - o.x) * p.n[0] + (p.z - o.z) * p.n[2]) / k; if (t < 0 || k > 0) return null; const x = o.x + d.x * t - p.x, y = o.y + d.y * t - p.y, z = o.z + d.z * t - p.z, s = h.size, u = (x * p.r[0] + z * p.r[2]) / s[0] + .5, v = y / s[1] + .5; return { u, v, t, in: u > 0 && u < 1 && v > 0 && v < 1 } }
function press(px, py, down) { const q = local(px, py, cur); if (!q) return; if (down && !q.in && !cur.ptr.down) return; if (cur.touch(q.u, q.v, down)) { hint(''); sound.flow() } }

// ------------------------------------------------------------------ the end: giving it back
function offer() { S.mode = 'offer'; keys.clear(); document.exitPointerLock?.(); say(MISSING); go({ x: 0, z: S.w.bounds[2] + 6, yaw: 0, pitch: .36 }, 3.6, () => { S.canGive = true; if (S.film) film.wait(3200, give); else hint(touch ? 'Touch the sky to give it back.' : 'Click to give it back.', 0) }) }
function give() { if (!S.canGive) return; S.canGive = false; S.mode = 'give'; S.giveT = 0; hint(''); say(''); sound.give(); S.from = orb.position.clone() }
function giving(dt) {
  const t = S.giveT += dt; S.given = smooth(3.2, 11.5, t); E.dawn(S.given); if (t < 11.6 && Math.floor(t * 60) % 3 === 0) { } E.boost = 1.1 * Math.exp(-(((t - 3.7) / .55) ** 2)); const back = smooth(4.2, 17, t); eye.pitch = eye.tpitch = mix(.62, .235, smooth(3.8, 14, t)) * smooth(0, 3, t) + .36 * (1 - smooth(0, 3, t)); eye.z = S.w.bounds[2] + 6 + 168 * back; eye.y = ground(eye.x, eye.z) + 15 * back; document.body.toggleAttribute('data-dawn', S.given > .35); if (t > 8 && !S.toldEnd) { S.toldEnd = true; say(GIVEN) } if (t > 20) { S.mode = 'walk'; S.toldEnd = false; say(''); const y = eye.y; place(eye.x, eye.z, 0, .235); eye.y = y; openYou() }
}
let picked = null
function openYou() {
  S.mode = 'you'; keys.clear(); document.exitPointerLock?.(); hint(''); picked = favourite(V); const box = $('#suns'); box.innerHTML = ''
  for (const id in SUNS) { const b = document.createElement('button'), s = SUNS[id]; b.type = 'button'; b.setAttribute('aria-label', 'The sun from No. ' + id); b.title = 'No. ' + id; b.style.background = `radial-gradient(circle, ${s[3]} 0 34%, ${s[2]} 37%, ${s[1]} 68%, ${s[0]} 100%)`; b.onclick = () => { picked = +id; drawYou() }; b.dataset.id = id; box.append(b) } drawYou(); $('#you').classList.add('on'); if (S.film) setTimeout(() => { if (!S.film) return; closeYou(); again(); film.start() }, 10000)
}
function drawYou() { develop($('#yours'), V, picked, figs); for (const b of $('#suns').children) b.setAttribute('aria-pressed', b.dataset.id == picked); const m = Math.round(V.metres), n = V.seen.size; $('#youline').textContent = `This is you, in front of the sun. The line of light is the way you came${m > 3 ? `: ${m} metres` : ''}${n ? `, past ${n} photograph${n > 1 ? 's' : ''}` : ''}.` }
function closeYou() { if (S.mode !== 'you') return; $('#you').classList.remove('on'); S.mode = 'walk'; eye.tpitch = .1 }
function again() { Object.assign(V, { path: [], dwell: {}, metres: 0 }); V.seen.clear(); S.given = 0; S.giant = 0; return enterWorld(0) }
$('#save').onclick = () => $('#yours').toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'stranger-in-front-of-the-sun.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000) }, 'image/png')
$('#again').onclick = () => { closeYou(); again() }; $('#youback').onclick = closeYou

// ------------------------------------------------------------------ hands-free: it tells itself
const film = {
  start() { S.film = true; body.classList.add('film'); hint(''); this.j = 0; if (S.mode === 'title') { S.mode = 'walk'; body.classList.remove('title') } if (S.given) return again().then(() => this.next()); this.j = Math.max(0, S.w.places.findIndex(p => p.z < eye.z - 14)); if (S.w.places.every(p => p.z >= eye.z - 14)) this.j = 9; this.next() },
  stop() { if (!S.film) return; S.film = false; body.classList.remove('film'); clearTimeout(this.t); if (cur) cur.ptr.down = 0; if (S.mode === 'walk') tween = null; hint(touch ? 'Tap the ground to walk.' : 'It is yours again.', 3000); if (S.mode === 'offer' && S.canGive) hint(touch ? 'Touch the sky to give it back.' : 'Click to give it back.', 0) },
  wait(ms, f) { clearTimeout(this.t); this.t = setTimeout(() => S.film && f(), ms) },
  next() {
    if (!S.film || S.mode === 'offer' || S.mode === 'give' || S.mode === 'you') return; if (S.busy || S.leaving || S.mode !== 'walk') return this.wait(400, () => this.next()); const h = hangs[this.j]
    if (!h) { const z = S.w.bounds[2], i = S.i; go({ x: 0, z: z + (i === N - 1 ? 10 : .4), yaw: 0, pitch: .06 }, clamp((eye.z - z) / 9, 2, 16), () => { }); this.j = 0; const poll = () => this.wait(500, () => S.i !== i && !S.busy ? this.wait(1500, () => this.next()) : S.mode === 'walk' ? poll() : 0); return poll() }
    const z = h.p.z + 47, [x] = hold(h.p.x * -.1, 0), d = eye.z - z; const see = () => { const yaw = Math.atan2(-(h.p.x - eye.x), -(h.p.z - eye.z)); go({ x: eye.x, z: eye.z - 5, yaw: yaw * .8, pitch: .10 }, 2.6, () => this.wait(700, () => { this.j++; open(h); this.view() })) }; d > 3 ? go({ x, z, yaw: 0, pitch: .06 }, clamp(d / 8.5, 1.8, 14), see) : see()
  },
  view() { if (!S.film) return; if (S.mode !== 'view') return this.wait(300, () => this.view()); this.wait(5200, () => { const h = cur; if (!h) return; if (!h.next) return closePic(); const t0 = performance.now(), a = Math.random() * 6; const stroke = () => { if (!S.film || cur !== h) return; const t = (performance.now() - t0) / 1000; if (t > 2.7) { h.touch(h.ptr.x, h.ptr.y, false); return this.wait(3000, () => this.view()) } h.touch(.5 + .33 * Math.sin(t * 2 + a) * (.4 + t * .25), .5 + .30 * Math.cos(t * 2.7 + a) * (.4 + t * .25), true); requestAnimationFrame(stroke) }; sound.flow(); stroke() }) }
}

// ------------------------------------------------------------------ hands on
const ray = new T.Raycaster(), pts = new Map(), mouse = { x: 0, y: 0 }; let hot = false, drag = null
function pick(px, py) { let b = null; for (const h of hangs) { const q = local(px, py, h); if (q?.in && q.t < 130 && (!b || q.t < b.t)) b = { h, t: q.t } } return b }
function floorAt(px, py) { ray.setFromCamera(new T.Vector2(px / W * 2 - 1, 1 - py / H * 2), cam); const o = ray.ray.origin, d = ray.ray.direction; if (d.y > -.01) return null; const t = Math.min(60, 1.7 / -d.y); return [o.x + d.x * t, o.z + d.z * t] }
const locked = () => document.pointerLockElement === canvas, lock = () => { if (!touch && !locked()) canvas.requestPointerLock?.()?.catch?.(() => { }) }
function act(px, py) { if (S.mode === 'offer') return give(); const p = pick(px, py); if (p) return open(p.h); if (touch) { const f = floorAt(px, py); if (f) { const [x, z] = hold(...f), d = Math.hypot(x - eye.x, z - eye.z); if (d > 1) go({ x, z: eye.z - S.w.bounds[2] < 46 && z < eye.z - 18 && S.i < N - 1 ? S.w.bounds[2] : z, yaw: eye.yaw, pitch: eye.pitch }, clamp(d / 9, .7, 8)) } } else lock() }
const wake = () => { S.idle = 0; if (S.film) { film.stop(); return true } return false }
canvas.addEventListener('pointerdown', e => { if (wake()) return; sound.start(); pts.set(e.pointerId, e); if (!locked()) canvas.setPointerCapture?.(e.pointerId); if (S.mode === 'view') { if (e.button === 0 && Z.tk < 1.02) press(e.clientX, e.clientY, true); return } if (S.mode === 'offer') return give(); if (tween && S.mode === 'walk') tween = null; drag = { d: 0 } })
addEventListener('pointermove', e => {
  if (S.film && Math.hypot(e.movementX, e.movementY) > 14) wake(); if (!S.film) S.idle = 0; mouse.x = e.clientX; mouse.y = e.clientY
  if (S.mode === 'view') { if (pts.has(e.pointerId)) { const o = pts.get(e.pointerId); if (pts.size === 2) { cur.ptr.down = 0; const [a, b] = [...pts.values()]; pts.set(e.pointerId, e); const [c, d] = [...pts.values()], k = Math.hypot(c.clientX - d.clientX, c.clientY - d.clientY) / Math.max(1, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)); zoomTo(Z.tk * k, (c.clientX + d.clientX) / 2, (c.clientY + d.clientY) / 2) } else if (Z.tk > 1.02) { Z.tx += e.clientX - o.clientX; Z.ty += e.clientY - o.clientY; pts.set(e.pointerId, e) } else { pts.set(e.pointerId, e); press(e.clientX, e.clientY, true) } } return }
  if (S.mode !== 'walk') return; const s = .0021; if (locked()) { eye.tyaw -= e.movementX * s; eye.tpitch = clamp(eye.tpitch - e.movementY * s, -1.1, 1.35) } else if (drag && pts.has(e.pointerId)) { const o = pts.get(e.pointerId), dx = e.clientX - o.clientX, dy = e.clientY - o.clientY; drag.d += Math.abs(dx) + Math.abs(dy); if (drag.d > 7) { eye.tyaw += dx * .0042; eye.tpitch = clamp(eye.tpitch + dy * .0042, -1.1, 1.35) } pts.set(e.pointerId, e) }
})
const lift = e => { pts.delete(e.pointerId); if (cur) cur.ptr.down = 0 }
addEventListener('pointerup', e => { lift(e); if (S.mode === 'walk' && drag && e.target === canvas && (locked() || drag.d < 9)) act(locked() ? W / 2 : e.clientX, locked() ? H / 2 : e.clientY); drag = null }); addEventListener('pointercancel', e => { lift(e); drag = null })
canvas.addEventListener('dblclick', e => { if (S.mode === 'view' && cur && !cur.next) zoomTo(99, e.clientX, e.clientY) }); pic.addEventListener('pointerdown', e => { e.preventDefault(); pts.set(e.pointerId, e); pic.setPointerCapture(e.pointerId) }); pic.addEventListener('dblclick', e => zoomTo(1, e.clientX, e.clientY)); addEventListener('wheel', e => { if (S.mode !== 'view') return; zoomTo(Z.tk * Math.exp(-e.deltaY * .0016), e.clientX, e.clientY) }, { passive: true })
function nearest(far = 75) { let b = null, d = far; for (const h of hangs) { const x = h.p.x - eye.x, z = h.p.z - eye.z, l = Math.hypot(x, z), f = (x * -Math.sin(eye.yaw) + z * -Math.cos(eye.yaw)) / l, front = -(x * h.p.n[0] + z * h.p.n[2]) / l; if (l < d && f > .5 && front > .15) { d = l; b = h } } return b }
function flowOn() { if (S.mode !== 'view' || !cur?.next || cur.tt >= 0) return; if (cur.touch(.3, .5, true)) { sound.flow(); hint(''); const h = cur; let n = 0; const f = () => { if (++n < 40 && cur === h) { h.touch(.3 + n * .011, .5 + .12 * Math.sin(n * .2), true); requestAnimationFrame(f) } else h.ptr.down = 0 }; f() } }
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.code !== 'KeyF' && wake()) return; S.idle = 0; const c = e.code, on = document.activeElement?.tagName === 'BUTTON', enter = c === 'Enter' || c === 'Space'
  if (c === 'Escape') { if ($('#index').classList.contains('on')) return toggleIndex(false); if (S.mode === 'view') closePic(); else if (S.mode === 'you') closeYou(); return } if (c === 'KeyM') return setMute(!sound.muted); if (c === 'KeyF') { S.film ? film.stop() : begin(true); return } if (c === 'KeyI') return toggleIndex()
  if (enter && !on) { e.preventDefault(); if (S.mode === 'title') return begin(); if (S.mode === 'offer') return give(); if (S.mode === 'view') return cur.next ? flowOn() : closePic(); if (S.mode === 'walk') { const h = nearest(); return h && open(h) } } if (S.mode === 'view' && (c === 'KeyS' || c === 'ArrowDown')) return closePic(); if (/^(Arrow|Space)/.test(c)) e.preventDefault(); if (tween && S.mode === 'walk' && /^(Key[WASD]|Arrow)/.test(c)) { tween = null; if (cur) { cur.sleep(); cur = null } } keys.add(c)
}); addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => { keys.clear(); pts.clear(); if (cur) cur.ptr.down = 0 })
function setMute(m) { sound.mute(m); if (!m) sound.start(); $('#mute').textContent = m ? 'Sound off' : 'Sound on'; $('#mute').setAttribute('aria-pressed', !m) }
$('#mute').onclick = () => setMute(!sound.muted); $('#film').onclick = e => { e.stopPropagation(); begin(true) }; $('#play').onclick = () => begin(true); $('#enter').onclick = () => begin(); $('#out').onclick = () => closePic(); $('#near').onclick = () => zoomTo(2.4, W / 2, H * .42); $('#all').onclick = () => toggleIndex()
function toggleIndex(on = !$('#index').classList.contains('on')) { $('#index').classList.toggle('on', on); $('#index').inert = !on; $('#all').setAttribute('aria-expanded', on); if (on) { document.exitPointerLock?.(); $('#index button')?.focus() } }
function buildIndex() { const g = $('#grid'); WORLDS.forEach((w, i) => { const s = document.createElement('section'), h = document.createElement('h2'), d = document.createElement('div'); h.textContent = w.name; s.append(h, d); for (const p of ORDER.filter(p => p.world === i)) { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<img loading="lazy" src="thumb/${p.id}.jpg" alt="" width="${PHOTOS[p.id].w}" height="${PHOTOS[p.id].h}"><span></span>`; b.lastChild.textContent = p.text; b.onclick = () => jump(p); d.append(b) } g.append(s) }); $('#index').inert = true }
async function jump(p) { toggleIndex(false); if (!R) { window.open(`full/${p.id}.jpg`, '_self'); return } if (S.busy) return; S.film = false; body.classList.remove('film', 'title', 'closer'); vw.classList.remove('on', 'close'); $('#you').classList.remove('on'); tween = null; cur = null; S.mode = 'walk'; S.canGive = false; const w = (await E.load(p.world)).w, q = w.places[p.place]; await enterWorld(p.world, [0, Math.min(q.z + 40, w.bounds[3])]); const h = hangs[p.place]; h.set(p.k); photos.tex(p.id); await photos.all[p.id].ready; setTimeout(() => { if (S.mode === 'walk') open(h) }, 700) }
function begin(play = false) {
  if (S.mode === 'load' || S.busy) return; sound.start(); document.activeElement?.blur?.(); S.idle = 0; const first = S.mode === 'title'; if (first) { body.classList.remove('title'); S.mode = 'walk'; if (!play) lock(); say(WORLDS[0].open, 6500) } else if (!play) return
  if (play) { if (S.mode === 'view') { Z.tk = 1; closePic(); S.film = true; body.classList.add('film'); film.j = cur.j + 1; return } if (S.mode === 'you') { closeYou(); again().then(() => film.start()); return } if (first) go({ x: 0, z: -4, yaw: 0, pitch: .06 }, 5, () => film.start()); else film.start(); return }
  go({ x: 0, z: -4, yaw: 0, pitch: .05 }, 5, () => hint(touch ? 'Drag to look. Tap the ground to walk, tap a photograph to fly to it.' : 'Walk with W A S D, look with the mouse. Click a photograph to fly to it.', 10000))
}

// ------------------------------------------------------------------ frame
function resize() { W = innerWidth; H = innerHeight; const a = W / H; cam.aspect = a; cam.fov = a > 1.1 ? 58 : a > .8 ? 66 : 74; cam.updateProjectionMatrix(); const d = Math.min(devicePixelRatio || 1, Math.sqrt(3.7e6 / (W * H)), 2); R.setPixelRatio(d); R.setSize(W, H); const s = d * S.scale; E.size(Math.round(W * s), Math.round(H * s), Math.round(W * d), Math.round(H * d)); layoutPic() }
const perf = { n: 0, slow: 0, good: 0, sum: 0, log: [] }
function adapt(ms) { if (ms > 250 || document.hidden || query.has('scale')) return; perf.log.push(ms); if (perf.log.length > 600) perf.log.shift(); perf.n++; perf.sum += ms; if (ms > 21) perf.slow++; if (perf.n < 60) return; S.fps = 1000 * perf.n / perf.sum; const bad = perf.slow / perf.n; if (bad > .14 && S.scale > .45) { S.scale = Math.max(.45, S.scale * (bad > .5 ? .82 : .92)); S.cap = S.scale; perf.good = 0; resize() } else if (bad < .02 && S.scale < 1 && ++perf.good > 14 && S.scale * 1.06 < (S.cap ?? 1) * 1.01) { S.scale = Math.min(1, S.scale * 1.06); perf.good = 0; resize() } perf.n = perf.slow = perf.sum = 0 }
const v3 = new T.Vector3()
function titleClip() { const s = S.w.disc; v3.set(...s.dir).multiplyScalar(900).add(cam.position).project(cam); const x = (v3.x * .5 + .5) * W, y = (.5 - v3.y * .5) * H, r = Math.tan(s.ang) * H / 2 / Math.tan(cam.fov * Math.PI / 360); for (const el of document.querySelectorAll('.ink')) { const q = el.getBoundingClientRect(); el.style.clipPath = `circle(${r.toFixed(1)}px at ${(x - q.left).toFixed(1)}px ${(y - q.top).toFixed(1)}px)` } }
// The one that follows. It keeps its distance, it keeps your pace, and it is always between you and the sun.
function follow(dt, now) {
  const g = E.q.giant.material.uniforms, title = S.mode === 'title', b = title ? -.40 : [-.40, .33, .30, .012, -.30][S.i], D = S.i === 3 ? clamp(eye.z + 425, 130, 290) : [300, 300, 205, 0, 260][S.i], HH = [235, 250, 150, D * .50, 160][S.i], want = S.given > .3 ? 0 : 1; S.giant = damp(S.giant, want, .5, dt); S.bear = b; const step = Math.sin(V.metres * .16), a = S.bear + .006 * step + .02 * Math.sin(now * .00005); g.uAt.value.set(eye.x * .6 + Math.sin(a) * D, S.w.ground(0, eye.z) - HH * [.03, .10, .02, 0, .05][S.i] + Math.abs(step) * 1.2, eye.z - Math.cos(a) * D); g.uSide.value.set(Math.cos(a), 0, Math.sin(a)); g.uWH.value.set(HH * E.sheet.cells.stranger.asp, HH); g.uShow.value = S.giant
}
function carry(dt, now) {   // the light you have had since the title
  const f = v3.set(0, 0, -1).applyQuaternion(cam.quaternion), t = now * .001, r = new T.Vector3(1, 0, 0).applyQuaternion(cam.quaternion), u = new T.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), to = new T.Vector3().copy(cam.position); let k = 7, size = .026, gain = .8
  if (S.mode === 'view' || S.mode === 'dolly') { const c = cur, q = c.ptr, s = c.size, a = S.mode === 'view' ? 1 : .0; const x = q.down ? q.x : .5 + .53, y = q.down ? q.y : .04; to.set(c.p.x + c.p.r[0] * (x - .5) * s[0] + c.p.n[0] * 1.4, c.p.y + (y - .5) * s[1], c.p.z + c.p.r[2] * (x - .5) * s[0] + c.p.n[2] * 1.4); size = q.down ? .42 : .2; k = q.down ? 16 : 3.2; gain = q.down ? .8 : .6 }
  else if (S.mode === 'give') { const T0 = clamp(S.giveT / 3.6), e = T0 * T0 * (3 - 2 * T0), c = S.w.give.c; to.set(mix(S.from.x, c[0], e) + Math.sin(e * 9) * 6 * (1 - e) * e, mix(S.from.y, c[1], e), mix(S.from.z, c[2], e)); k = 60; size = .055 + 9 * e ** 3; gain = S.giveT > 4 ? 0 : 1 }
  else { const w = W < 700 ? .32 : .62; to.addScaledVector(f, 1.7).addScaledVector(r, w + .03 * Math.sin(t * .9)).addScaledVector(u, -.42 + .03 * Math.sin(t * 1.3)); k = 11; if (S.given) gain = 0; if (S.mode === 'title') gain = 0 }
  if (S.jump !== S.i) { orb.position.copy(to); S.jump = S.i } orb.position.lerp(to, 1 - Math.exp(-k * dt)); S.osize = damp(S.osize ?? size, size, S.mode === 'give' ? 60 : 4, dt); S.ogain = damp(S.ogain ?? 0, gain, 3, dt); orb.material.uniforms.uAt.value.copy(orb.position); orb.material.uniforms.uR.value = S.osize; orb.material.uniforms.uG.value = S.ogain; U.uOrb.value.set(orb.position.x, orb.position.y, orb.position.z, S.ogain * (S.mode === 'view' ? .5 : 1))
}
function frame(now) {
  requestAnimationFrame(frame); const ms = now - last; last = now; const dt = Math.min(.05, ms / 1000); if (S.mode === 'load' || S.freeze || !S.w) return; if (S.busy) { S.veil = Math.min(1, S.veil + dt * 3); paintVeil(); return } adapt(ms); U.uTime.value += dt; if (S.mode === 'title') { const k = still ? 0 : 1; S.px = damp(S.px ?? 0, (mouse.x / W - .5) || 0, 2, dt); eye.x = (Math.sin(now * .00013) * .5 + S.px * 1.2) * k; eye.yaw = eye.tyaw = -eye.x * .012 }
  walk(dt); crossing(); if (S.mode === 'give') giving(dt); if (S.mode === 'view' && !tween) { const a = aimAt(cur), lean = cur.tt >= 0 || Z.tk > 1.02 ? 0 : 1; S.lx = damp(S.lx ?? 0, ((mouse.x / W - .5) || 0) * lean * (touch ? 0 : 1), 3, dt); eye.x = a.x + cur.p.r[0] * S.lx * 1.6; eye.z = a.z + cur.p.r[2] * S.lx * 1.6; eye.y = a.y; eye.yaw = eye.tyaw = a.yaw + S.lx * 1.6 / a.d }
  cam.position.set(eye.x, eye.y, eye.z); cam.rotation.set(eye.pitch, eye.yaw, 0, 'YXZ'); cam.updateMatrixWorld()
  S.veil = S.veil > S.veilTo ? Math.max(S.veilTo, S.veil - dt / 1.6) : S.veil; const v = Math.max(S.veil, smooth(.55, 1, S.near ?? 0)); $('#veil').style.opacity = v.toFixed(3); if (S.near > .3) $('#veil').style.background = ['#fff1dc', '#ffd98a', '#f6f7ef', '#0b2a33'][S.i]; if (S.mode !== 'give') E.boost = damp(E.boost, (S.near ?? 0) * .9, 2.5, dt)
  const look = S.mode === 'view' || S.mode === 'dolly'; E.focus = damp(E.focus, look ? 1 : 0, 3, dt); if (look && E.focus > .995) E.focus = 1; U.uClear.value = look ? damp(U.uClear.value, 40, 2, dt) : damp(U.uClear.value, 0, 2, dt)
  for (const h of hangs) { const r = h.update(dt, look && h === cur); if (r === 'say') say(h.chain[h.k + 1][1]); if (r === 'next') { V.seen.add(h.id); setPic(); sound.settle(); if (S.film) film.view(); else if (!h.next) hint(touch ? 'Pinch to look closer. Walk on when you are ready.' : 'Scroll to look closer. Walk on when you are ready.', 5000) } }
  if (S.mode === 'view') { zoomPic(dt); vw.classList.toggle('moving', cur.tt >= 0); V.dwell[cur.id] = (V.dwell[cur.id] ?? 0) + dt }
  follow(dt, now); carry(dt, now); guide.on = S.mode === 'walk' && !S.given && S.goal >= 0; guide.update(dt); if (!(S.mode === 'view' && Z.k > 1.6) && S.mode !== 'you') { E.draw(cam, S.mode === 'view' && E.focus === 1); print.draw(cur, S.mode === 'view' && cur.look === 1 && cur.tt < 0, cam, dt) } if (S.mode === 'title') titleClip()
  if (S.mode === 'walk') { const p = locked() ? pick(W / 2, H / 2) : touch || drag ? null : pick(mouse.x, mouse.y); if (!!p !== hot) { hot = !!p; body.classList.toggle('hot', hot) } S.log = (S.log ?? 0) + dt; if (S.log > .25) { S.log = 0; const n = nearest(52), sp = Math.hypot(eye.vx, eye.vz); if (n && !S.told.has(n.j)) { S.told.add(n.j); say(n.text, 6500) } if (sp > .1 || tween || V.path.length < 4) { V.path.push({ x: eye.x / S.w.bounds[1], m: V.metres, near: n ? sunFor(n.id) : undefined, stop: sp < 1 }); if (V.path.length > 2400) V.path.shift() } } }
  if (!S.film && !document.hidden) { S.idle += dt; if (S.idle > (S.mode === 'title' ? 60 : 150) && query.get('idle') !== 'off' && (S.mode === 'title' || S.mode === 'walk')) { S.idle = 0; begin(true) } }
}

async function boot() {
  buildIndex(); R = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' }); R.outputColorSpace = T.LinearSRGBColorSpace; R.toneMapping = T.NoToneMapping; R.autoClear = false; R.setClearColor(0, 0); R.extensions.get('EXT_color_buffer_float'); R.extensions.get('OES_texture_float_linear')
  await Promise.all([...Object.keys(FIG).map(async n => { figs[n] = { image: await img(`fig/${n}.webp`) } }), document.fonts.load('500 40px "Familjen Grotesk"'), document.fonts.load('400 40px "League Gothic"')]); E = new Engine(R, Object.fromEntries(Object.entries(figs).map(([k, v]) => [k, v.image])))
  print = new Print(E); orb = mesh(new T.PlaneGeometry(1, 1), mat('uniform vec3 uAt; uniform float uR; varying vec2 q; void main(){ q = position.xy*2.; vec4 c = viewMatrix*vec4(uAt, 1.); c.xy += position.xy*uR*9.; gl_Position = projectionMatrix*c; }', 'uniform vec3 uOrbC; uniform float uG, uTime; varying vec2 q; void main(){ float r = length(q); float a = smoothstep(.22, .12, r)*1.6 + .13*pow(max(0., 1. - r), 3.) ; gl_FragColor = vec4((uOrbC*.32 + smoothstep(.16, .0, r)*1.1)*a*uG, 0.); }', ADD, { uAt: { value: new T.Vector3() }, uR: { value: .05 }, uG: { value: 0 } }), 12); orb.frustumCulled = false
  S.scale = query.has('scale') ? +query.get('scale') : E.aa === 4 ? 1 : .85; resize(); addEventListener('resize', resize); const at = +(query.get('world') ?? 0); await enterWorld(at); if (at) { S.mode = 'walk'; body.classList.remove('title') } else { place(0, 14, 0, W < H ? .19 : .115); S.mode = 'title'; body.classList.add('title') } body.classList.add('ready'); last = performance.now(); requestAnimationFrame(frame); if (query.has('film')) begin(true)
}
window.__s = { S, V, eye, E: () => E, U, film, open: j => open(hangs[j]), closePic, enterWorld, begin, perf, place, jump: id => jump(ORDER.find(p => p.id === id)), ORDER, go, cur: () => cur, hangs: () => hangs, tw: () => tween, resize, fit, press, give, offer, cam, photos, say, flowOn }
boot().catch(e => { console.error(e); R = null; body.classList.add('plain', 'ready'); $('#plain').hidden = false; toggleIndex(true) })
