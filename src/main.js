import * as T from 'three'
import { HALLS, PHOTOS } from './plan.js'
import { Building, U, FIG, noiseTexture, LAMPS } from './hall.js'
import { WORLDS, WorldView } from './worlds.js'
import { sound } from './sound.js'
import { develop, favourite, SUNS } from './thirteen.js'

const $ = s => document.querySelector(s), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, damp = (a, b, k, dt) => mix(a, b, 1 - Math.exp(-k * dt)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a))
const ORDER = HALLS.flatMap((h, i) => h.prints.filter(p => p.id !== 13).map(p => ({ ...p, hall: i }))), LINE = Object.fromEntries(ORDER.map(p => [p.id, p.text]))
const query = new URLSearchParams(location.search), still = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches, body = document.body
const canvas = $('#c'), S = { mode: 'load', hall: null, i: 0, film: false, scale: 1, fps: 0, veil: 1, veilTo: 1, idle: 0 }
const V = { path: [], dwell: {}, metres: 0, seen: new Set(), t: 0 }
let R, B, W, H, dpr = 1, world, figs = {}, last = 0, tween = null
const cam = new T.PerspectiveCamera(58, 1, .08, 400), eye = { x: 0, y: 1.65, z: 3.5, yaw: 0, pitch: 0, vx: 0, vz: 0, tyaw: 0, tpitch: 0 }, keys = new Set()

// ------------------------------------------------------------------ pictures
const photos = {}
function photo(id) {
  if (photos[id]) return photos[id].tex; const tex = new T.Texture(); tex.colorSpace = T.SRGBColorSpace; tex.flipY = false; tex.generateMipmaps = true; tex.minFilter = T.LinearMipmapLinearFilter; tex.anisotropy = 16
  const ready = fetch(`photo/${id}.jpg`).then(r => { if (!r.ok) throw Error(`photo ${id}`); return r.blob() }).then(b => createImageBitmap(b, { imageOrientation: 'flipY', premultiplyAlpha: 'none' })).then(m => { tex.image = m; tex.needsUpdate = true; R.initTexture(tex) }); photos[id] = { tex, ready }; return tex
}
const img = src => new Promise((ok, no) => { const m = new Image(); m.onload = () => ok(m); m.onerror = () => no(Error(src)); m.src = src })
async function loadFigures() { await Promise.all(Object.keys(FIG).map(async n => { const m = await img(`fig/${n}.webp`), t = new T.Texture(m); t.colorSpace = T.NoColorSpace; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.needsUpdate = true; figs[n] = t })) }

// ------------------------------------------------------------------ halls
async function prepare(i) { const h = await B.hall(i, photo); await Promise.all(h.h.prints.filter(p => p.id !== 13).map(p => { photo(p.id); return photos[p.id].ready })); if (!h.warm) { h.warm = true; R.compile(h.scene, cam) } if (h.you && !h.thirteen) thirteenPrint(h); return h }
function place(x, z, yaw = 0, pitch = 0) { Object.assign(eye, { x, z, yaw, tyaw: yaw, pitch, tpitch: pitch, vx: 0, vz: 0, y: HALLS[S.i].floorY + 1.65 }) }
async function enterHall(i, at) {
  const tone = ['#fff', '#fff', '#000', '#fff'][i]; $('#veil').style.background = tone; S.veil = S.veilTo = 1; paintVeil(); const h = await prepare(i); S.hall = h; S.i = i; B.enter(h); sound.hall(i); body.dataset.hall = i; const p = at ?? [h.h.spawn[0], h.h.spawn[1], 0]; place(...p); S.veilTo = 0; S.leaving = false; h.enter = performance.now(); prepare((i + 1) % 4); if (S.mode === 'walk') chapter(h.h.name)
}
function paintVeil() { $('#veil').style.opacity = S.veil.toFixed(3) }
function chapter(name) { const e = $('#chapter'); e.textContent = name; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on') }
function hint(t, ms = 6000) { const e = $('#hint'); clearTimeout(hint.t); e.textContent = t; e.classList.toggle('on', !!t); if (ms && t) hint.t = setTimeout(() => e.classList.remove('on'), ms) }

// ------------------------------------------------------------------ moving through it
function go(to, secs, done) { tween = { from: { x: eye.x, y: eye.y, z: eye.z, yaw: eye.yaw, pitch: eye.pitch }, to: { x: eye.x, y: HALLS[S.i].floorY + 1.65, z: eye.z, yaw: eye.yaw, pitch: 0, ...to }, t: 0, secs: still ? .01 : secs, done }; tween.to.yaw = eye.yaw + wrap(tween.to.yaw - eye.yaw) }
function solids(x, z) {
  const h = HALLS[S.i], r = .5, b = h.bounds; x = clamp(x, b[0], b[1]); z = clamp(z, b[2], b[3])
  for (const q of h.boxes ?? []) { if (q[2] > 2) continue; const x0 = q[0] - r, x1 = q[1] + r, z0 = q[4] - r, z1 = q[5] + r; if (x > x0 && x < x1 && z > z0 && z < z1) { const d = [x - x0, x1 - x, z - z0, z1 - z], m = Math.min(...d); if (m === d[0]) x = x0; else if (m === d[1]) x = x1; else if (m === d[2]) z = z0; else z = z1 } }
  for (const p of h.prints) { const q = p.solid; if (!q) continue; const c = Math.cos(q.yaw), s = Math.sin(q.yaw), dx = x - q.x, dz = z - q.z; let a = dx * c - dz * s, n = dx * s + dz * c; const hw = q.hw + r; if (Math.abs(a) < hw && n < r && n > -q.hd - r) { const e = [hw - a, a + hw, r - n, n + q.hd + r], m = Math.min(...e); if (m === e[0]) a = hw; else if (m === e[1]) a = -hw; else if (m === e[2]) n = r; else n = -q.hd - r; x = q.x + a * c + n * s; z = q.z - a * s + n * c } }
  return [x, z]
}
function walk(dt) {
  if (tween) { const w = tween; w.t = Math.min(1, w.t + dt / w.secs); const e = ease(w.t), ox = eye.x, oz = eye.z; for (const k of ['x', 'y', 'z', 'yaw', 'pitch']) eye[k] = mix(w.from[k], w.to[k], e); eye.tyaw = eye.yaw; eye.tpitch = eye.pitch; eye.vx = eye.vz = 0; if (S.mode === 'walk') V.metres += Math.hypot(eye.x - ox, eye.z - oz); if (w.t >= 1) { tween = null; w.done?.() } return }
  if (S.mode !== 'walk') return
  let f = 0, r = 0; if (keys.has('KeyW') || keys.has('ArrowUp')) f++; if (keys.has('KeyS') || keys.has('ArrowDown')) f--; if (keys.has('KeyD')) r++; if (keys.has('KeyA')) r--; if (keys.has('ArrowLeft')) eye.tyaw += 1.7 * dt; if (keys.has('ArrowRight')) eye.tyaw -= 1.7 * dt
  const n = Math.hypot(f, r) || 1, v = (keys.has('ShiftLeft') || keys.has('ShiftRight') ? 9.5 : 4.8) / n, s = Math.sin(eye.yaw), c = Math.cos(eye.yaw), k = f || r ? 7 : 9; eye.vx = damp(eye.vx, (-s * f + c * r) * v, k, dt); eye.vz = damp(eye.vz, (-c * f - s * r) * v, k, dt)
  eye.yaw = damp(eye.yaw, eye.tyaw, 26, dt); eye.pitch = damp(eye.pitch, eye.tpitch, 26, dt); const [x, z] = solids(eye.x + eye.vx * dt, eye.z + eye.vz * dt); V.metres += Math.hypot(x - eye.x, z - eye.z); eye.x = x; eye.z = z; eye.y = damp(eye.y, HALLS[S.i].floorY + 1.65, 10, dt)
}
function crossing() { // the end of every hall is a sun; you leave by walking into it
  const e = HALLS[S.i].exit; if (!e || S.leaving || S.mode !== 'walk') return; const d = eye.z - e.z, k = Math.abs(eye.x - e.c[0]) < e.r ? smooth(7, .6, d) : 0; if (S.veilTo < 1) { S.near = k; if (k > 0) $('#veil').style.background = S.i === 1 ? '#000' : '#fff' }
  if (d < .35 && k > .5) { S.leaving = true; S.near = 0; S.veil = 1; paintVeil(); enterHall(S.i + 1) }
}
const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x) }

// ------------------------------------------------------------------ looking at one photograph
const vw = $('#viewer'), pic = $('#pic'), Z = { k: 1, x: 0, y: 0, tk: 1, tx: 0, ty: 0 }
let cur = null
function fit(id) { const a = PHOTOS[id].w / PHOTOS[id].h, m = Math.min(W, H) * (W < 700 ? .035 : .045), foot = W < 700 ? 118 : Math.max(76, H * .085), w = Math.min(W - 2 * m, (H - m - foot) * a), h = w / a; return { x: (W - w) / 2, y: m + (H - m - foot - h) / 2, w, h } }
function aimAt(p) { // stand where the print covers exactly the rectangle the viewer will use
  const r = fit(p.id), t = Math.tan(cam.fov * Math.PI / 360), d = p.h * H / (2 * t * r.h), sy = (r.y + r.h / 2 - H / 2) / H * 2 * t * d; return { x: p.pos[0] + p.n[0] * d, z: p.pos[2] + p.n[2] * d, y: p.pos[1] + sy, yaw: Math.atan2(p.n[0], p.n[2]), pitch: 0, d } }
function open(p) {
  if (S.mode !== 'walk' || tween) return; if (p.id === 13) return openThirteen(); cur = p; S.mode = 'dolly'; keys.clear(); document.exitPointerLock?.(); hint(''); sound.open(); const a = aimAt(p), dist = Math.hypot(a.x - eye.x, a.z - eye.z)
  showPic(p.id); go(a, clamp(.7 + dist * .075, .9, 2.4), () => { S.mode = 'view'; vw.classList.add('on'); Z.k = Z.tk = 1; Z.x = Z.y = Z.tx = Z.ty = 0; pic.focus?.() })
}
function showPic(id) { const g = WORLDS[id].ground, light = id === 659 || id === 165; vw.dataset.light = light ? 1 : 0; vw.style.setProperty('--ground', g); pic.src = `photo/${id}.jpg`; pic.alt = LINE[id]; pic.dataset.full = ''; $('#line').textContent = LINE[id]; $('#num').textContent = 'No. ' + id; layoutPic() }
function layoutPic() { if (!cur) return; const r = fit(cur.id); Object.assign(pic.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' }) }
function zoomPic(dt) { const r = fit(cur.id); Z.k = damp(Z.k, Z.tk, 14, dt); const mx = Math.max(0, (r.w * Z.tk - W) / 2 + W * .08), my = Math.max(0, (r.h * Z.tk - H) / 2 + H * .08); if (Z.tk <= 1.001) Z.tx = Z.ty = 0; Z.tx = clamp(Z.tx, -mx, mx); Z.ty = clamp(Z.ty, -my, my); Z.x = damp(Z.x, Z.tx, 14, dt); Z.y = damp(Z.y, Z.ty, 14, dt); pic.style.transform = `translate3d(${Z.x.toFixed(2)}px,${Z.y.toFixed(2)}px,0) scale(${Z.k.toFixed(4)})`; vw.classList.toggle('close', Z.tk > 1.02) }
function zoomTo(k, cx, cy) {
  const r = fit(cur.id), max = Math.max(3, PHOTOS[cur.id].w / r.w / devicePixelRatio * 1.0, 3), n = clamp(k, 1, max), ox = cx - (r.x + r.w / 2), oy = cy - (r.y + r.h / 2), f = n / Z.tk; Z.tx = ox - (ox - Z.tx) * f; Z.ty = oy - (oy - Z.ty) * f; Z.tk = n
  if (n > 1.15 && !pic.dataset.full) { const id = cur.id; pic.dataset.full = 'loading'; img(`full/${id}.jpg`).then(m => m.decode().then(() => { if (cur?.id === id) { pic.src = m.src; pic.dataset.full = 'on' } })).catch(() => { pic.dataset.full = '' }) }
}
function closePic() { if (S.mode !== 'view') return; const p = cur, a = aimAt(p), back = p.w > 5 ? 9.5 : 8; vw.classList.remove('on'); S.mode = 'walk'; S.idle = 0; const [x, z] = solids(p.pos[0] + p.n[0] * back, p.pos[2] + p.n[2] * back); go({ x, z, yaw: a.yaw }, 1.3, () => { cur = null; if (S.film) film.next() }) }
function stepIn(demo = false) { if (S.mode !== 'view') return; Z.tk = Z.k = 1; Z.x = Z.y = Z.tx = Z.ty = 0; zoomPic(1); S.mode = 'world'; const h = world.enter(cur.id, fit(cur.id), demo); sound.inWorld = true; body.classList.add('world'); requestAnimationFrame(() => requestAnimationFrame(() => vw.classList.remove('on'))); clearTimeout(stepIn.t); stepIn.t = setTimeout(() => { if (S.mode === 'world' && !S.film) hint(touch ? h.replace('Hold', 'Press and hold') : h, 9000) }, 1700) }
function stepOut(r) { S.mode = 'view'; sound.inWorld = false; body.classList.remove('world'); hint(''); vw.classList.add('on'); if (r.full) V.seen.add(r.done); if (S.film) film.next() }

// ------------------------------------------------------------------ the thirteenth
function thirteenPrint(h) {
  const p = h.you, c = document.createElement('canvas'), t = new T.CanvasTexture(c); c.width = 12; c.height = 8; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 16; const g = new T.PlaneGeometry(p.w, p.h).translate(...p.pos), m = new T.ShaderMaterial({ transparent: true, uniforms: { uPhoto: { value: t }, uDev: { value: 0 }, uNoise: U.uNoise }, vertexShader: 'varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }', fragmentShader: `uniform sampler2D uPhoto, uNoise; uniform float uDev; varying vec2 q; vec3 e(vec3 c){ return mix(1.055*pow(max(c,0.), vec3(1./2.4)) - .055, c*12.92, lessThan(c, vec3(.0031308))); } void main(){ vec3 c = e(texture2D(uPhoto, q).rgb); float n = texture2D(uNoise, q*vec2(.62, .4)).r; float k = smoothstep(n*.75, n*.75 + .35, uDev*1.1); float l = dot(c, vec3(.3, .6, .1)); vec3 w = vec3(.955); c = mix(w, mix(vec3(l), c, smoothstep(.4, 1., uDev)), k*smoothstep(1.15 - uDev*1.6, .0, l*.5)); gl_FragColor = vec4(c, 1.); }` }), o = new T.Mesh(g, m)
  o.renderOrder = 6; o.frustumCulled = false; h.root.add(o); h.thirteen = { c, t, m, o, dev: 0, sun: null }; const q = h.prints.find(x => x.id === 13); q.mesh = o; o.userData.print = q
}
function developPrint(dt) { const h = S.hall, y = h?.thirteen; if (!y) return; const d = Math.hypot(eye.x - h.you.pos[0], eye.z - h.you.pos[2]); if (d < 24 && y.sun === null) { y.sun = favourite(V); develop(y.c, V, y.sun, figs, 1500); y.t.dispose(); y.t.needsUpdate = true } y.dev = damp(y.dev, y.sun !== null && d < 19 ? 1 : 0, .55, dt); y.m.uniforms.uDev.value = y.dev }
let picked = null
function openThirteen() {
  if (S.mode !== 'walk') return; S.mode = 'you'; keys.clear(); document.exitPointerLock?.(); hint(''); sound.open(); picked = S.hall?.thirteen?.sun ?? favourite(V); const box = $('#suns'); box.innerHTML = ''
  for (const p of ORDER) { const b = document.createElement('button'), s = SUNS[p.id]; b.type = 'button'; b.setAttribute('aria-label', 'The sun from No. ' + p.id); b.title = 'No. ' + p.id; b.style.background = `radial-gradient(circle, ${s[3]} 0 34%, ${s[2]} 37%, ${s[1]} 68%, ${s[0]} 100%)`; b.onclick = () => { picked = p.id; drawYou() }; b.dataset.id = p.id; box.append(b) } drawYou(); $('#you').classList.add('on'); if (S.film) setTimeout(() => { closeYou(); film.next() }, 9000)
}
function drawYou() { develop($('#yours'), V, picked, figs); for (const b of $('#suns').children) b.setAttribute('aria-pressed', b.dataset.id == picked); const f = favourite(V), m = Math.round(V.metres), y = S.hall?.thirteen; $('#youline').textContent = (m > 3 ? `You walked ${m} metres` : 'You came straight here') + (Object.keys(V.dwell).length ? ` and stayed longest with No. ${f}.` : '.') + ' The line of light is your path.'; if (y) { y.sun = picked; develop(y.c, V, picked, figs, 1500); y.t.dispose(); y.t.needsUpdate = true } }
function closeYou() { if (S.mode !== 'you') return; $('#you').classList.remove('on'); S.mode = 'walk' }
$('#save').onclick = () => $('#yours').toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'stranger-13.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000) }, 'image/png')
$('#again').onclick = () => { closeYou(); Object.assign(V, { path: [], dwell: {}, metres: 0 }); if (S.hall?.thirteen) S.hall.thirteen.sun = null; enterHall(0) }
$('#youback').onclick = closeYou

// ------------------------------------------------------------------ hands-free: the exhibition walks itself
const VIA = { 659: [[0, -4]], 914: [[3.4, -13.2], [3.4, -17]], 891: [[-2.6, -26.3], [-3.4, -29]], 234: [[1.2, -39.3], [1.6, -43]] }, LAST = { 1: [[-3, -53.3], [0, -58]] }
const film = {
  q: [], start() { S.film = true; body.classList.add('film'); hint(''); this.q = []; for (const [i, h] of HALLS.entries()) { this.q.push({ hall: i }); for (const p of h.prints) { for (const v of VIA[p.id] ?? []) this.q.push({ via: v }); this.q.push({ see: p }); } for (const v of LAST[i] ?? []) this.q.push({ via: v }); if (h.exit) this.q.push({ out: h.exit }) } this.next() },
  stop() { if (!S.film) return; S.film = false; body.classList.remove('film'); clearTimeout(this.t); this.q = []; if (S.mode === 'world') world.leave(); hint(touch ? 'Tap the floor to walk.' : 'You have the exhibition back.', 3000) },
  wait(ms, f) { clearTimeout(this.t); this.t = setTimeout(() => S.film && f(), ms) },
  move(x, z, yaw, then) { const d = Math.hypot(x - eye.x, z - eye.z); go({ x, z, yaw }, clamp(d / 3.6, 1.6, 26), then) },
  next() {
    if (!S.film) return; const s = this.q.shift(); if (!s) return this.start(); if (S.mode === 'title') { S.mode = 'walk'; body.classList.remove('title') }
    if ('hall' in s) { if (S.i === s.hall && S.hall && S.entered) return this.wait(600, () => this.next()); enterHall(s.hall).then(() => { S.entered = true; this.wait(1600, () => this.next()) }); return }
    if (s.via) return this.move(s.via[0], s.via[1], 0, () => this.next())
    if (s.out) { S.entered = false; return this.move(s.out.c[0], s.out.z + .9, 0, () => this.next()) }
    const p = s.see, back = 10.5, h = HALLS[S.i], x = clamp(p.pos[0] + p.n[0] * back, h.bounds[0], h.bounds[1]), z = Math.min(p.pos[2] + p.n[2] * back, 4), yaw = Math.atan2(-(p.pos[0] - x), -(p.pos[2] - z)); this.move(x, z, yaw, () => this.wait(2600, () => { const q = S.hall.prints.find(v => v.id === p.id); open(q); if (p.id !== 13) this.view(0) }))
  },
  view(n) { if (!S.film) return; if (S.mode !== 'view') return this.wait(300, () => this.view(n)); this.wait(5200, () => { if (n) return closePic(); const nx = film.next; film.next = () => { film.next = nx; film.view2() }; stepIn(true) }) }, view2() { this.wait(3000, () => closePic()) }
}

// ------------------------------------------------------------------ hands on
const ray = new T.Raycaster(); let hot = null, drag = null, pinch = 0; const pts = new Map(), mouse = { x: 0, y: 0 }
function pick(px, py) { if (!S.hall) return {}; ray.setFromCamera(new T.Vector2(px / W * 2 - 1, 1 - py / H * 2), cam); const pr = ray.intersectObjects(S.hall.prints.map(p => p.mesh).filter(Boolean))[0], bd = ray.intersectObject(S.hall.body)[0]; if (pr && (!bd || pr.distance < bd.distance + .08)) return { print: pr.object.userData.print, d: pr.distance }; const o = ray.ray.origin, d = ray.ray.direction, t = (HALLS[S.i].floorY - o.y) / d.y; if (d.y < -.02 && t < 45 && (!bd || t < bd.distance + .3)) return { floor: [o.x + d.x * t, o.z + d.z * t] }; return {} }
const locked = () => document.pointerLockElement === canvas
function act(px, py) { if (tween && S.mode === 'walk') tween = null; const p = pick(px, py); if (p.print) return open(p.print); if (p.floor && (touch || !locked())) { const [x, z] = solids(...p.floor), d = Math.hypot(x - eye.x, z - eye.z); if (d > 1) { const e = HALLS[S.i].exit; go({ x, z: e && z < e.z + 3 && Math.abs(x) < e.r ? e.z + .2 : z, pitch: 0 }, clamp(d / 5.5, .7, 9)) } } if (!touch && !locked()) canvas.requestPointerLock?.()?.catch?.(() => { }) }
const wake = () => { S.idle = 0; if (S.film) { film.stop(); return true } return false }
canvas.addEventListener('pointerdown', e => { if (wake()) return; sound.start(); pts.set(e.pointerId, e); if (!locked()) canvas.setPointerCapture?.(e.pointerId); if (S.mode === 'world') return world.pointer(e.clientX, e.clientY, true); drag = { x: e.clientX, y: e.clientY, d: 0, t: performance.now() } })
addEventListener('pointermove', e => {
  if (S.film && Math.hypot(e.movementX, e.movementY) > 14) wake(); if (!S.film) S.idle = 0; mouse.x = e.clientX; mouse.y = e.clientY; if (S.mode === 'world') return world.pointer(e.clientX, e.clientY, pts.size > 0 || (e.buttons & 1) > 0)
  if (S.mode === 'view') { if (pts.has(e.pointerId)) { const o = pts.get(e.pointerId); if (pts.size === 2) { const [a, b] = [...pts.values()]; pts.set(e.pointerId, e); const [c, d] = [...pts.values()], k = Math.hypot(c.clientX - d.clientX, c.clientY - d.clientY) / Math.max(1, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)); zoomTo(Z.tk * k, (c.clientX + d.clientX) / 2, (c.clientY + d.clientY) / 2) } else { Z.tx += e.clientX - o.clientX; Z.ty += e.clientY - o.clientY; pts.set(e.pointerId, e) } } return }
  if (S.mode !== 'walk') return; const s = .0021; if (locked()) { eye.tyaw -= e.movementX * s; eye.tpitch = clamp(eye.tpitch - e.movementY * s, -1.2, 1.2) } else if (drag && pts.has(e.pointerId)) { const o = pts.get(e.pointerId), dx = e.clientX - o.clientX, dy = e.clientY - o.clientY; drag.d += Math.abs(dx) + Math.abs(dy); if (drag.d > 7 && !tween) { eye.tyaw += dx * .0042; eye.tpitch = clamp(eye.tpitch + dy * .0042, -1.2, 1.2) } pts.set(e.pointerId, e) }
})
addEventListener('pointerup', e => { pts.delete(e.pointerId); if (S.mode === 'world') { world.pointer(e.clientX, e.clientY, false); return } if (S.mode === 'walk' && drag && e.target === canvas && (locked() || drag.d < 9)) act(locked() ? W / 2 : e.clientX, locked() ? H / 2 : e.clientY); drag = null }); addEventListener('pointercancel', e => { pts.delete(e.pointerId); drag = null; if (S.mode === 'world') world.pointer(mouse.x, mouse.y, false) })
pic.addEventListener('pointerdown', e => { e.preventDefault(); pts.set(e.pointerId, e); pic.setPointerCapture(e.pointerId) }); pic.addEventListener('dblclick', e => zoomTo(Z.tk > 1.1 ? 1 : 99, e.clientX, e.clientY)); vw.addEventListener('wheel', e => { e.preventDefault(); zoomTo(Z.tk * Math.exp(-e.deltaY * .0016), e.clientX, e.clientY) }, { passive: false })
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.code !== 'KeyF' && wake()) return; S.idle = 0; const c = e.code, on = document.activeElement?.tagName === 'BUTTON'
  if (c === 'Escape') { if ($('#index').classList.contains('on')) return toggleIndex(false); if (S.mode === 'world') world.leave(); else if (S.mode === 'view') closePic(); else if (S.mode === 'you') closeYou(); return }
  if (c === 'KeyM') return setMute(!sound.muted); if (c === 'KeyF') { S.film ? film.stop() : begin(true); return } if (c === 'KeyI') return toggleIndex()
  if (S.mode === 'title' && !on && (c === 'Enter' || c === 'Space')) return begin(); if (S.mode === 'view' && !on && (c === 'Enter' || c === 'Space')) { e.preventDefault(); return stepIn() } if (S.mode === 'walk' && !on && (c === 'Enter' || c === 'Space')) { e.preventDefault(); const p = nearest(); return p && open(p) } if (/^(Arrow|Space)/.test(c)) e.preventDefault(); if (tween && S.mode === 'walk' && /^(Key[WASD]|Arrow)/.test(c)) tween = null; keys.add(c)
}); addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => keys.clear())
function nearest() { let b = null, d = 15; for (const p of S.hall?.prints ?? []) { const x = p.pos[0] - eye.x, z = p.pos[2] - eye.z, l = Math.hypot(x, z), f = (x * -Math.sin(eye.yaw) + z * -Math.cos(eye.yaw)) / l, front = -(x * p.n[0] + z * p.n[2]) / l; if (l < d && f > .55 && front > .2) { d = l; b = p } } return b }
function setMute(m) { sound.mute(m); if (!m) sound.start(); $('#mute').textContent = m ? 'Sound off' : 'Sound on'; $('#mute').setAttribute('aria-pressed', !m) }
$('#mute').onclick = () => setMute(!sound.muted); $('#film').onclick = e => { e.stopPropagation(); begin(true) }; $('#play').onclick = () => begin(true); $('#enter').onclick = () => begin(); $('#in').onclick = () => stepIn(); $('#out').onclick = closePic; $('#leave').onclick = () => world.leave(); $('#all').onclick = () => toggleIndex()
function toggleIndex(on = !$('#index').classList.contains('on')) { $('#index').classList.toggle('on', on); $('#index').inert = !on; $('#all').setAttribute('aria-expanded', on); if (on) { document.exitPointerLock?.(); $('#index button')?.focus() } }
function buildIndex() { const g = $('#grid'); for (const p of ORDER) { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<img loading="lazy" src="thumb/${p.id}.jpg" alt="" width="${PHOTOS[p.id].w}" height="${PHOTOS[p.id].h}"><span></span>`; b.lastChild.textContent = p.text; b.onclick = () => jump(p); g.append(b) } $('#index').inert = true }
async function jump(p) { toggleIndex(false); if (!R) { window.open(`full/${p.id}.jpg`, '_self'); return } if (S.mode === 'world') { world.active = null; body.classList.remove('world') } vw.classList.remove('on'); $('#you').classList.remove('on'); body.classList.remove('title'); tween = null; S.film = false; S.mode = 'walk'; const [x, z] = [p.pos[0] + p.n[0] * 9, p.pos[2] + p.n[2] * 9]; await enterHall(p.hall, [x, z, Math.atan2(p.n[0], p.n[2])]); setTimeout(() => open(S.hall.prints.find(q => q.id === p.id)), 500) }

function begin(play = false) {
  if (S.mode === 'load') return; sound.start(); if (document.activeElement) document.activeElement.blur(); S.idle = 0; const first = S.mode === 'title'; if (first) { body.classList.remove('title'); S.mode = 'walk'; if (!play && !touch) canvas.requestPointerLock?.()?.catch?.(() => { }) } else if (!play) return
  if (play) { if (S.mode === 'view') closePic(); if (S.mode !== 'walk') return; S.entered = first; if (first) go({ x: 0, z: 3.5, yaw: 0, pitch: 0 }, 6.5, () => film.start()); else film.start(); return }
  chapter(HALLS[0].name); go({ x: 0, z: 3.5, yaw: 0, pitch: .02 }, 5.2, () => hint(touch ? 'Drag to look. Tap the floor to walk, tap a photograph to go to it.' : 'Walk with W A S D, look with the mouse. Click a photograph to go to it. The way out is the sun.', 11000))
}

// ------------------------------------------------------------------ frame
function resize() { W = innerWidth; H = innerHeight; const a = W / H; cam.aspect = a; cam.fov = a > 1.1 ? 58 : a > .8 ? 66 : 76; cam.updateProjectionMatrix(); dpr = Math.min(devicePixelRatio || 1, Math.sqrt(3.7e6 / (W * H)), 2) * S.scale; R.setPixelRatio(dpr); R.setSize(W, H); layoutPic(); if (cur && S.mode === 'view') { const q = aimAt(cur); Object.assign(eye, { x: q.x, y: q.y, z: q.z, yaw: q.yaw }) } if (world?.active) world.active.rect = fit(world.active.id) }
const perf = { n: 0, slow: 0, good: 0, sum: 0, log: [] }
function adapt(ms) { if (ms > 250 || document.hidden) return; perf.log.push(ms); if (perf.log.length > 600) perf.log.shift(); perf.n++; perf.sum += ms; if (ms > 21) perf.slow++; if (perf.n < 75) return; S.fps = 1000 * perf.n / perf.sum; const bad = perf.slow / perf.n; if (bad > .14 && S.scale > .5) { S.scale = Math.max(.5, S.scale * (bad > .5 ? .8 : .9)); S.cap = S.scale; perf.good = 0; resize() } else if (bad < .02 && S.scale < 1 && ++perf.good > 10 && S.scale * 1.08 < (S.cap ?? 1) * 1.02) { S.scale = Math.min(1, S.scale * 1.08); perf.good = 0; resize() } perf.n = perf.slow = perf.sum = 0 }
const v3 = new T.Vector3()
function titleClip() { const e = HALLS[0].exit, at = (dx, dy) => { v3.set(e.c[0] + dx, e.c[1] + dy, -77.93).project(cam); return [(v3.x * .5 + .5) * W, (.5 - v3.y * .5) * H] }, t = at(0, e.r)[1], b = at(0, -e.r)[1], l = at(-e.r, 0)[0], r = at(e.r, 0)[0]; for (const el of document.querySelectorAll('.ink')) { const q = el.getBoundingClientRect(); el.style.clipPath = `ellipse(${((r - l) / 2).toFixed(1)}px ${((b - t) / 2).toFixed(1)}px at ${((l + r) / 2 - q.left).toFixed(1)}px ${((t + b) / 2 - q.top).toFixed(1)}px)` } }
function frame(now) {
  requestAnimationFrame(frame); const ms = now - last; last = now; const dt = Math.min(.05, ms / 1000); if (S.mode === 'load' || S.freeze) return; adapt(ms); U.uTime.value += dt; V.t += dt
  if (S.mode === 'title') { const k = still ? 0 : 1; eye.x = Math.sin(now * .00013) * .32 * k; eye.yaw = -eye.x * .02; eye.tyaw = eye.yaw; const p = [(mouse.x / W - .5) || 0, (mouse.y / H - .5) || 0]; S.px = damp(S.px ?? 0, p[0], 2, dt); eye.x += S.px * .7 * k }
  walk(dt); crossing(); cam.position.set(eye.x, eye.y, eye.z); cam.rotation.set(eye.pitch, eye.yaw, 0, 'YXZ'); cam.updateMatrixWorld()
  const vt = S.leaving ? 1 : Math.max(S.veilTo, S.near ?? 0); S.veil = S.leaving ? 1 : vt > S.veil ? vt : Math.max(vt, S.veil - dt / 1.5); if (S.mode !== 'walk') S.near = 0; paintVeil()
  if (S.hall && S.mode !== 'world' && !(S.mode === 'view' && vw.classList.contains('solid')) && S.mode !== 'you') { B.people(S.hall, eye, dt, S.mode === 'title'); developPrint(dt); U.uYou.value.set(eye.x, HALLS[S.i].floorY, eye.z, S.mode === 'walk' ? 1 : Math.max(0, (S.you ?? 1))); B.draw(S.hall, cam, null, S.mirror ?? .5); if (S.mode === 'title') titleClip() }
  if (S.mode === 'dolly') { S.you = Math.max(0, (S.you ?? 1) - dt * 1.5) } else S.you = 1
  if (S.mode === 'world') { if (S.film && world.active?.t > 45) world.leave(); const r = world.update(dt, W, H); if (world.active) world.draw(W, H, dpr); if (r) stepOut(r); else if (cur) V.dwell[cur.id] = (V.dwell[cur.id] ?? 0) + dt }
  if (S.mode === 'view') { zoomPic(dt); V.dwell[cur.id] = (V.dwell[cur.id] ?? 0) + dt }
  if (S.mode === 'walk') { S.log = (S.log ?? 0) + dt; const h = locked() ? pick(W / 2, H / 2) : touch || drag ? {} : pick(mouse.x, mouse.y); if (h.print !== hot) { hot = h.print; body.classList.toggle('hot', !!hot) } if (S.log > .25) { S.log = 0; const n = nearest(), sp = Math.hypot(eye.vx, eye.vz); if (n && n.id !== 13) V.dwell[n.id] = (V.dwell[n.id] ?? 0) + .15; if (sp > .1 || tween || V.path.length < 4) { V.path.push({ x: eye.x / HALLS[S.i].bounds[1], m: V.metres, near: n && n.id !== 13 ? n.id : undefined, stop: sp < 1 }); if (V.path.length > 2400) V.path.shift() } } }
  if (!S.film && !document.hidden) { S.idle += dt; if (S.idle > (S.mode === 'title' ? 60 : 150) && query.get('idle') !== 'off' && (S.mode === 'title' || S.mode === 'walk')) { S.idle = 0; begin(true) } }
}
vw.addEventListener('transitionend', e => { if (e.target === vw && e.propertyName === 'opacity') vw.classList.toggle('solid', vw.classList.contains('on')) })

async function boot() {
  buildIndex(); R = new T.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance', stencil: false }); R.outputColorSpace = T.LinearSRGBColorSpace; R.toneMapping = T.NoToneMapping; R.autoClear = false; R.info.autoReset = true
  if (query.has('scale')) { S.scale = +query.get('scale') } resize(); addEventListener('resize', resize); U.uNoise.value = noiseTexture(); await Promise.all([loadFigures(), document.fonts.load('500 40px "Familjen Grotesk"'), document.fonts.load('400 40px "League Gothic"')]); U.uYouMask.value = figs.stranger; B = new Building(R, figs); world = new WorldView(R, figs, photo, sound)
  S.hall = await prepare(0); B.enter(S.hall); S.i = 0; place(0, -62.2, 0, .105); S.mode = 'title'; body.classList.add('title', 'ready'); S.veilTo = 0; last = performance.now(); requestAnimationFrame(frame); prepare(1)
  if (query.has('film')) begin(true)
}
window.__s = { S, V, eye, world: () => world, film, open: id => open(S.hall.prints.find(p => p.id === id)), stepIn, closePic, enterHall, begin, perf, prepare, place, jump: id => jump(ORDER.find(p => p.id === id)), ORDER, HALLS, go, WORLDS, pick, tw: () => tween, resize, fit, need: id => (photo(id), photos[id].ready) }
boot().catch(e => { console.error(e); R = null; body.classList.add('plain', 'ready'); $('#plain').hidden = false; toggleIndex(true) })
