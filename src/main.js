import * as T from 'three'
import { Engine, Photo, U, v3 } from './engine.js'
import { STORY, WORLD, PHOTOS } from './story.js'
import { ACTS } from './acts.js'
import { FIG } from './textures.js'
import { sound } from './sound.js'
import { mix, clamp, smooth } from './kit.js'

const $ = s => document.querySelector(s), ease = t => t * t * t * (t * (t * 6 - 15) + 10), damp = (a, b, k, dt) => mix(a, b, 1 - Math.exp(-k * dt)), body = document.body, canvas = $('#c'), query = new URLSearchParams(location.search), calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const S = { mode: 'load', c: 0, b: 0, film: false, scale: +(query.get('scale') ?? 1), fixed: query.has('scale'), idle: 0, t: 0, stay: 0, dusk: 0, seen: new Set(), fast: 1, spin: 0 }
let R, E, W, H, q, was = null, act = null, path = null, photos = new Map(), last = 0, extra = [], iris = null, slow = 0, frames = 0, jumpTo = null
const cam = new T.PerspectiveCamera(50, 1, .3, 2400); cam.matrixAutoUpdate = true
const C = { p: v3(), l: v3([0, 0, -1]), f: 50, sx: 0, sy: 0, d: 30 }, mouse = { x: 0, y: 0, tx: 0, ty: 0, px: 0, py: 0 }

// ------------------------------------------------------------------ photographs
const tex = async (src, colour) => { const r = await fetch(src); if (!r.ok) throw Error(src); const m = await createImageBitmap(await r.blob(), { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: colour ? 'default' : 'none' }), t = new T.Texture(m); t.flipY = false; t.colorSpace = colour ? T.SRGBColorSpace : T.NoColorSpace; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 8; t.wrapS = t.wrapT = T.MirroredRepeatWrapping; t.needsUpdate = true; R.initTexture(t); return t }
const idsOf = c => STORY[c].beats.filter(b => b.photo).map(b => b.photo)
async function hangUp(c) { const e = await E.load(WORLD[c]); await Promise.all(idsOf(c).map(id => { let p = photos.get(id); if (!p) { p = new Photo(e.w.hang[id]); p.c = c; p.wait = p.load(tex); photos.set(id, p) } return p.wait })); return e }
function hangIn(c, e) { for (const [id, p] of photos) if (p.c === c) { for (const o of p.o) e.scene.add(o); p.on = true } else if (p.on || p.c < c - 1) { for (const o of p.o) o.parent?.remove(o); p.drop(); photos.delete(id) } }

// ------------------------------------------------------------------ where to stand
const wide = () => W / H > 1.02
function station(h) {   // straight in front, at the distance that gives the photograph its share of the screen and leaves the rest to the story
  const f = 40, th = Math.tan(f * Math.PI / 360), a = W / H, L = wide(), fh = L ? .755 : .50, fw = L ? .60 : .88, d = Math.max(h.h / (2 * th * fh), h.w / (2 * th * a * fw)), w = h.w / (2 * th * d * a), sx = L ? Math.max(0, (1 - w - .10)) * (h.side ?? (h.at[0] < -1 ? -1 : 1)) : 0, sy = L ? 0 : .30
  return { p: v3(h.at).addScaledVector(v3(h.n), d), l: v3(h.at), f, sx, sy, d, w }
}
function spot(c, b) { const w = E.rooms[WORLD[c]].w, k = (c === 7 ? w.last : w.cams)[b]; if (k.photo) return { ...station(w.hang[k.photo]), photo: k.photo }; return free(k) }
const free = k => ({ p: v3(k.p), l: v3(k.l), f: wide() ? k.f : Math.min(82, k.f * 1.32), sx: 0, sy: 0, d: v3(k.p).distanceTo(v3(k.l)), open: k.open })
function route(from, to, via = [], sec) {   // one smooth line through everything on the way
  const K = [from, ...via.map(free), to], n = K.length - 1, at = t => { const x = Math.min(n - 1e-6, t * n), i = Math.floor(x), u = x - i, g = j => K[clamp(j, 0, n)], cr = (a, b, c, d) => .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3), A = [g(i - 1), g(i), g(i + 1), g(i + 2)], V = k => v3([0, 1, 2].map(j => cr(...A.map(q => q[k].getComponent(j))))), F = k => cr(...A.map(q => q[k])); return { p: V('p'), l: V('l'), f: F('f'), sx: F('sx'), sy: F('sy'), d: Math.max(6, F('d')) } }
  const N = 160, len = [0]; let a = at(0), sum = 0; for (let i = 1; i <= N; i++) { const b = at(i / N); sum += a.p.distanceTo(b.p) + a.l.clone().sub(a.p).normalize().distanceTo(b.l.clone().sub(b.p).normalize()) * 26 + .02; len.push(sum); a = b }
  const look = s => { const L = s * sum; let i = 1; while (i < N && len[i] < L) i++; return at((i - 1 + (L - len[i - 1]) / (len[i] - len[i - 1])) / N) }; return { look, t: 0, T: sec ?? clamp(sum / 13, 3.4, 8.5) * (calm ? .7 : 1), open: via.find(k => k.open)?.open }
}

// ------------------------------------------------------------------ telling
function tell(text, hint) { const el = $('#tell'); el.classList.remove('on'); clearTimeout(tell.t); if (!text) return; tell.t = setTimeout(() => { sided(); $('#say').textContent = text; $('#hint').classList.toggle('on', !!hint); $('#hint span').textContent = hint ?? ''; el.classList.add('on') }, el.dataset.used ? 460 : 60); el.dataset.used = 1 }
function sided() { const p = beat().photo, h = p && q.w.hang[p]; body.classList.toggle('right', !!h && h.at[0] < -1) }
function dress(w, late) { const s = body.style, hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(','); s.setProperty('--text', late ? '#ffeede' : w.text); s.setProperty('--veil', hex(late ? '#0b0f26' : w.veil)); document.querySelectorAll('#arcs path').forEach((p, i) => p.classList.toggle('on', i <= S.c)); $('#time').textContent = S.c === 7 ? '7:43' : '7:42' }
const beat = () => STORY[S.c].beats[S.b]

// ------------------------------------------------------------------ moving through the story
async function start(c, b = 0, how = 'iris') {   // step into a chapter
  S.busy = true; const e = await hangUp(c); if (how === 'iris' && q) { E.keepLast(); iris = 0 } was = null; act?.undo?.(); act = null; for (const o of extra) o.parent?.remove(o); extra = []; if (q?.hero) q.hero.visible = false
  q = e; S.c = c; S.b = b; hangIn(c, e); E.enter(e); if (e.water) { e.water.material.uniforms.uY.value = e.w.water.y; if (c === 1 && b > 2) e.water.material.uniforms.uY.value = 0 } S.dusk = c === 7 ? .12 : 0; if (c === 7) E.dusk(S.dusk); sound.hall(c); for (const m of e.moving) if (m.info.ring) { m.matrix.identity().setPosition(...m.info.at); m.matrixWorld.copy(m.matrix) }
  if (e.cone) aim(v3([0, 6, -90]), 7); for (const p of photos.values()) if (p.on) { const s = station(p.h); p.u.uFrom.value.copy(s.p) } dress(e.w, c === 7); const w = e.w; prime(); S.busy = false; return w
}
function prime() { const k = beat(); if (k?.act && !S.seen.has(S.c + '.' + S.b)) { const p = photos.get(k.photo); if (k.act === 'tide') p.u.uCover.value = 0; if (k.act === 'light') p.u.uLamp.value.set(.72, .7, .2, 0) } for (const [j, x] of STORY[S.c].beats.entries()) if (x.act && j > S.b) { const p = photos.get(x.photo); if (x.act === 'tide') p.u.uCover.value = 0; if (x.act === 'light') p.u.uLamp.value.set(.72, .7, .2, 0); if (x.act === 'turn') p.u.uRot.value.set(.95, -1.5, 2.2, -.8) } }
function travel(p, then) { path = p; path.then = then; S.mode = 'move'; tell(null); body.classList.remove('photo', 'doing', 'grab') }
async function go(c, b) {   // to any beat of any chapter
  if (S.busy) return; body.classList.remove('title'); if (c === S.c && q && S.mode !== 'load') { const w = q.w, back = b < S.b; if (act && !act.over) { act.self = null; act.skip?.() } was = act?.over ? act : null; act = null; S.b = b; return travel(route(now(), spot(c, b), back ? [] : c === 7 ? [] : w.via?.[b]), arrive) }
  const next = c === S.c + 1, w = q.w; S.busy = true; hangUp(c).then(() => 0); if (next && S.c !== 7) travel(route(now(), free(w.exit), w.via?.exit, 4.6), () => land(c, b)); else await land(c, b)
}
async function land(c, b) { S.busy = false; const w = await start(c, b), from = b === 0 ? free(c === 7 ? w.lastStart : w.enter ?? { p: [0, 12, 70], l: [0, 40, -250], f: 56 }) : spot(c, Math.max(0, b - 1)); set(from); travel(route(from, spot(c, b), b === 0 && c < 7 ? w.via?.[0] : undefined), arrive) }
function arrive() {
  const k = beat(), id = S.c + '.' + S.b; S.mode = 'stay'; S.stay = 0; path = null; body.classList.toggle('photo', !!k.photo); set(spot(S.c, S.b)); if (k.photo) sound.settle()
  if (k.act && !S.seen.has(id)) { act = ACTS[k.act](ctx(k)); act.name = k.act; tell(k.say, k.hint); body.classList.add('doing', 'grab'); $('#on').textContent = 'Show me' } else { if (k.act) ACTS[k.act](ctx(k)).skip(); tell(S.seen.has(id) && k.after ? k.after : k.say); $('#on').textContent = k.end ? 'Begin again' : 'Go on' }
  if (k.end) S.setting = 0; const n = S.c + 1; if (n < STORY.length) setTimeout(() => hangUp(n).catch(() => { }), 1400)
}
const ctx = k => { let fin = 0; return ({ q, cam, W, H, wide: wide(), photo: photos.get(k.photo), extra, onPhoto, aim, spin: v => S.spin += v, beam(v) { E.beam.value = v }, dolly(to, dt) { if (S.mode !== 'stay') return; const e = to.clone().add(v3([-.6, .35, wide() ? 5.2 : 9])); C.p.lerp(e, 1 - Math.exp(-.8 * dt)); C.l.lerp(to.clone().add(v3([wide() ? -.8 : 0, wide() ? .1 : -1.2, 0])), 1 - Math.exp(-1.1 * dt)); C.f = damp(C.f, 40, .8, dt); C.d = C.p.distanceTo(C.l) }, done() { if (fin) return; fin = 1; act.over = true; S.seen.add(S.c + '.' + S.b); S.stay = 0; body.classList.remove('doing', 'grab', 'held'); $('#on').textContent = 'Go on'; tell(k.after); if (k.act !== 'give') sound.settle() } }) }
function next() { if (S.mode === 'title') return begin(); if (S.mode === 'move') { S.fast = 2.6; return } if (S.mode !== 'stay' || S.busy) return; if (act && !act.over) { act.auto = true; return } const n = STORY[S.c].beats.length; if (S.b + 1 < n) return go(S.c, S.b + 1); if (S.c + 1 < STORY.length) return go(S.c + 1, 0); again() }
function prev() { if (S.mode !== 'stay' || S.busy) return; if (S.b > 0) return go(S.c, S.b - 1); if (S.c > 0) go(S.c - 1, STORY[S.c - 1].beats.length - 1) }
async function again() { S.seen.clear(); await start(0, 0); set(spot(0, 0)); S.mode = 'title'; body.classList.add('title'); body.classList.remove('photo'); tell(null); S.idle = 0; if (S.film) setTimeout(() => S.film && S.mode === 'title' && next(), 7000 / (S.quick ?? 1)) }
function begin() { sound.start(); S.idle = 0; go(0, 1) }
function film(on) { S.film = on; body.classList.toggle('film', on); $('#film').textContent = on ? 'Stop' : 'Watch it play'; if (on) { sound.start(); if (S.mode === 'title') setTimeout(() => S.film && S.mode === 'title' && next(), 5200) } }

// ------------------------------------------------------------------ the camera is a window: move, and the frame stays while the inside shifts
const now = () => ({ p: C.p.clone(), l: C.l.clone(), f: C.f, sx: C.sx, sy: C.sy, d: C.d }), set = k => { C.p.copy(k.p); C.l.copy(k.l); C.f = k.f; C.sx = k.sx; C.sy = k.sy; C.d = k.d }
function place(dt) {
  mouse.x = damp(mouse.x, mouse.tx, 3.2, dt); mouse.y = damp(mouse.y, mouse.ty, 3.2, dt); const sway = calm ? 0 : 1, t = S.t, mx = mouse.x + sway * Math.sin(t * .31) * .16, my = mouse.y + sway * Math.sin(t * .23 + 1) * .12, k = Math.min(1, 40 / C.d), th = Math.tan(C.f * Math.PI / 360), a = W / H
  cam.fov = C.f; cam.aspect = a; cam.position.copy(C.p); cam.up.set(0, 1, 0); cam.lookAt(C.l); const r = v3([1, 0, 0]).applyQuaternion(cam.quaternion), u = v3([0, 1, 0]).applyQuaternion(cam.quaternion), amp = C.d * .075 * k, ox = mx * amp, oy = my * amp * .55; cam.position.addScaledVector(r, ox).addScaledVector(u, oy); if (q?.water) cam.position.y = Math.max(cam.position.y, q.water.material.uniforms.uY.value + .8)
  cam.updateMatrixWorld(); cam.updateProjectionMatrix(); const e = cam.projectionMatrix.elements; e[8] = -(C.sx + ox / (C.d * th * a)); e[9] = -(C.sy + oy / (C.d * th)); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); return Math.hypot(ox, oy) / amp
}
const ray = p => { const a = v3([p.x / W * 2 - 1, 1 - p.y / H * 2, 0]).unproject(cam); return a.sub(cam.position).normalize() }
function onPhoto(p, any) { const h = photos.get(beat().photo)?.h; if (!h) return null; const d = ray(p), n = v3(h.n), t = v3(h.at).sub(cam.position).dot(n) / d.dot(n), x = cam.position.clone().addScaledVector(d, t).sub(v3(h.at)), u = x.dot(v3(h.r)) / h.w + .5, v = .5 - x.y / h.h; return any || (u > -.1 && u < 1.1 && v > -.1 && v < 1.1) ? [u, v] : null }
function aim(to, r) { const o = q.cone, a = v3([0, 47, -60]), d = to.clone().sub(a), L = d.length(), m = new T.Matrix4().makeBasis(...(() => { const y = d.clone().multiplyScalar(-1 / L), x = v3([1, 0, 0]).cross(y).normalize(), z = x.clone().cross(y); return [x.multiplyScalar(r), y.multiplyScalar(L), z.multiplyScalar(r)] })()); m.setPosition(a); o.matrix.copy(m); o.matrixWorld.copy(m) }

// ------------------------------------------------------------------ every frame
function frame(ms) {
  requestAnimationFrame(frame); const raw = Math.min(.1, (ms - last) / 1000 || .016); last = ms; if (!q || S.off || document.hidden) return; const dt = Math.min(.05, raw); S.t += dt; U.uTime.value = S.t; S.idle += dt
  if (path) { path.t = Math.min(1, path.t + dt * S.fast * (S.quick ?? 1) / path.T); const k = path.look(ease(path.t)); set(k); const o = photos.get(path.open ?? path.opening); if (path.open) photos.get(path.open).u.uOpen.value = smooth(.02, .42, path.t) * .75; if (path.t >= 1) { const f = path.then; path = null; S.fast = 1; f?.() } }
  if (S.mode === 'stay') { S.stay += dt * (S.quick ?? 1); if (act) { if (act.auto || (S.film && S.stay > 4.2)) if (!act.over) act.self?.(dt) } if (S.film && S.stay > (act && !act.over ? 60 : beat().photo ? 6.2 : 5)) next() }
  act?.tick(dt); was?.tick(dt); S.spin *= Math.exp(-1.6 * dt); for (const o of q.moving) { const m = o.info; if (m.ring) continue; o.turn += (m.v + S.spin * .25 * Math.sign(m.v)) * dt; o.matrix.makeRotationAxis(v3(m.ax), o.turn); o.matrix.setPosition(...m.at); o.matrixWorld.copy(o.matrix) }
  if (S.c === 7 && !S.busy) { const to = beat().end && S.mode === 'stay' ? 1 : .12; S.dusk = to === 1 ? Math.min(1, S.dusk + dt / 9) : damp(S.dusk, to, 1, dt); E.dusk(ease(S.dusk)) }
  const k = beat(), P = k?.photo, stay = S.mode === 'stay', here = photos.get(P); E.focus = damp(E.focus, stay && P ? 1 : 0, 3, dt); if (iris !== null) { iris = Math.min(1, iris + dt / 1.5); E.iris = iris >= 1 ? 1 : ease(iris) * .999; if (iris >= 1) iris = null }
  const off = place(dt); for (const p of photos.values()) if (p.on) { p.u.uShow.value = damp(p.u.uShow.value, 1, 2, dt); p.u.uClear.value = damp(p.u.uClear.value, p === here ? 1 : 0, 1.6, dt); p.u.uAtEye.value = p === here && stay ? 1 - smooth(.02, .09, off) : 0; p.o[1].visible = p.u.uAtEye.value < .999 }
  E.draw(cam); frames++
  if (!S.fixed && frames > 30) { slow = damp(slow, raw > .0205 ? 1 : 0, .8, raw); if (slow > .5 && S.scale > .62) { S.scale = Math.max(.62, S.scale * .9); slow = 0; size() } }
  if (S.mode === 'title' && S.idle > 100 && query.get('idle') !== 'off' && !S.film) film(true)
}
function size() { W = innerWidth; H = innerHeight; const d = Math.min(devicePixelRatio, W < 800 ? 2 : 1.5) * S.scale; R.setPixelRatio(1); R.setSize(Math.round(W * d), Math.round(H * d), false); E.size(Math.round(W * d), Math.round(H * d)) }

// ------------------------------------------------------------------ hands
const pt = e => ({ x: e.clientX, y: e.clientY }); let down = null
canvas.addEventListener('pointerdown', e => { if (S.film) return film(false); sound.start(); S.idle = 0; down = { ...pt(e), moved: 0 }; canvas.setPointerCapture(e.pointerId); if (S.mode === 'stay' && act && !act.over) { body.classList.add('held'); down.act = act; act.down(pt(e)) } })
addEventListener('pointermove', e => { S.idle = 0; const p = pt(e); if (S.film && e.isTrusted && e.pointerType === 'mouse') { S.nudge = (S.nudge ?? 0) + Math.abs(e.movementX) + Math.abs(e.movementY); if (S.nudge > 260) { S.nudge = 0; film(false) } return } if (e.pointerType === 'mouse' || down) { mouse.tx = p.x / W * 2 - 1; mouse.ty = 1 - p.y / H * 2 } if (S.mode === 'stay' && act && !act.over && e.target === canvas) down ? act.drag(p) : act.hover?.(p); if (down) down.moved = Math.max(down.moved, Math.hypot(p.x - down.x, p.y - down.y)) })
const lift = e => { if (!down) return; const p = pt(e), d = down; down = null; body.classList.remove('held'); if (d.act) return d.act.up(p); if (S.mode === 'stay' && act && !act.over) return; if (e.type === 'pointerup' && e.target === canvas) { const dy = d.y - p.y; if (d.moved < 8 || dy > 50) next(); else if (dy < -50) prev() } }
canvas.addEventListener('pointerup', lift); canvas.addEventListener('pointercancel', lift)
let wheel = 0, wait = 0; canvas.addEventListener('wheel', e => { S.idle = 0; if (S.film) return film(false); const t = performance.now(); if (t - wait < 700) return; wheel = Math.abs(e.deltaY) > 1 ? wheel + e.deltaY : 0; if (wheel > 40) { wheel = 0; wait = t; next() } else if (wheel < -40) { wheel = 0; wait = t; prev() } }, { passive: true })
addEventListener('keydown', e => { S.idle = 0; if (e.key === 'Escape') { if ($('#close').classList.contains('on')) return shut(); if ($('#index').classList.contains('on')) return list(false); if (S.film) return film(false) } if (e.target.closest?.('button') && (e.key === ' ' || e.key === 'Enter')) return; if ($('#index').classList.contains('on') || $('#close').classList.contains('on') || e.repeat) return; if ([' ', 'Enter', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'w', 'W', 'PageDown'].includes(e.key)) { e.preventDefault(); if (S.film) film(false); next() } else if (['ArrowLeft', 's', 'S', 'PageUp'].includes(e.key)) prev() })
$('#enter').onclick = begin; $('#play').onclick = () => { sound.start(); film(true); begin() }; $('#on').onclick = next; $('#film').onclick = () => film(!S.film); $('#mute').onclick = e => { const m = !sound.muted; sound.mute(m); e.target.textContent = m ? 'Sound off' : 'Sound on'; e.target.setAttribute('aria-pressed', !m) }

// ------------------------------------------------------------------ every photograph, full size
const Z = { s: 1, x: 0, y: 0, p: new Map() }, pic = $('#pic'), fit = () => Math.min(innerWidth / pic.naturalWidth, innerHeight / pic.naturalHeight), lay = () => { const w = pic.naturalWidth * Z.s, h = pic.naturalHeight * Z.s, c = (v, a, A) => a <= A ? (A - a) / 2 : clamp(v, A - a, 0); Z.x = c(Z.x, w, innerWidth); Z.y = c(Z.y, h, innerHeight); pic.style.transform = `translate(${Z.x}px,${Z.y}px) scale(${Z.s})` }, zoom = (k, x, y) => { const s = clamp(Z.s * k, fit(), 1 / devicePixelRatio * 2); Z.x = x - (x - Z.x) * s / Z.s; Z.y = y - (y - Z.y) * s / Z.s; Z.s = s; lay() }
async function open(id) { S.off = true; pic.alt = `Photograph ${id}`; pic.src = `full/${id}.jpg`; $('#close').classList.add('on'); await pic.decode().catch(() => { }); Z.s = fit(); Z.x = Z.y = 0; lay(); $('#shut').focus({ preventScroll: true }) }
function shut() { $('#close').classList.remove('on'); S.off = $('#index').classList.contains('on') }
$('#near').onclick = () => open(beat().photo); $('#shut').onclick = shut; pic.onpointerdown = e => { pic.setPointerCapture(e.pointerId); Z.p.set(e.pointerId, pt(e)); Z.m = 0 }; pic.onpointermove = e => { const o = Z.p.get(e.pointerId); if (!o) return; const p = pt(e), two = [...Z.p.values()].find(v => v !== o); if (two) zoom(Math.hypot(p.x - two.x, p.y - two.y) / Math.max(1, Math.hypot(o.x - two.x, o.y - two.y)), (p.x + two.x) / 2, (p.y + two.y) / 2); Z.x += (p.x - o.x) / (two ? 2 : 1); Z.y += (p.y - o.y) / (two ? 2 : 1); Z.m += Math.hypot(p.x - o.x, p.y - o.y); Z.p.set(e.pointerId, p); lay() }; pic.onpointerup = pic.onpointercancel = e => { Z.p.delete(e.pointerId); if (Z.m < 6 && e.type === 'pointerup') zoom(Z.s > fit() * 1.05 ? 1e-3 : 1 / devicePixelRatio / Z.s, e.clientX, e.clientY) }; $('#close').addEventListener('wheel', e => zoom(Math.exp(-e.deltaY * .0016), e.clientX, e.clientY), { passive: true })
function list(on) { $('#index').classList.toggle('on', on); body.classList.toggle('open', on); $('#clock').setAttribute('aria-expanded', on); S.off = on }
$('#clock').onclick = () => { film(false); list(!$('#index').classList.contains('on')) }
function shelf(plain) {
  STORY.forEach((r, c) => { const s = document.createElement('section'), h = document.createElement('h2'), d = document.createElement('div'); h.textContent = r.name; s.append(h, d); r.beats.forEach((k, b) => { if (!k.photo) return; const n = document.createElement('button'), m = new Image(), t = document.createElement('span'); m.src = `thumb/${k.photo}.jpg`; m.loading = 'lazy'; m.width = PHOTOS[k.photo].w; m.height = PHOTOS[k.photo].h; m.alt = `Photograph ${k.photo}`; t.textContent = k.say + (plain && k.after ? ' ' + k.after : ''); n.append(m, t); n.onclick = () => { if (plain) return open(k.photo); list(false); if (S.mode === 'move' || S.busy) return; go(c, b) }; d.append(n) }); $('#grid').append(s) })
  $('#arcs').innerHTML = STORY.map((_, i) => { const g = .10, a = i / 8 * 6.2832 + g / 2, b = (i + 1) / 8 * 6.2832 - g / 2, p = t => (50 + 45 * Math.cos(t)).toFixed(2) + ' ' + (50 + 45 * Math.sin(t)).toFixed(2); return `<path d="M${p(a)}A45 45 0 0 1 ${p(b)}"/>` }).join(''); $('#first').textContent = STORY[0].beats[0].say
}

// ------------------------------------------------------------------ opening
async function main() {
  const img = src => new Promise((ok, no) => { const m = new Image(); m.onload = () => ok(m); m.onerror = () => no(Error(src)); m.src = src }); shelf(query.has('plain')); if (query.has('plain')) throw Error('plain'); R = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' }); R.autoClear = false; R.outputColorSpace = T.LinearSRGBColorSpace; R.info.autoReset = true; canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); location.reload() })
  const names = Object.keys(FIG), figs = Object.fromEntries(await Promise.all(names.map(async n => [n, await img(`fig/${n}.webp`)]))); await document.fonts.ready; E = new Engine(R, figs); size(); addEventListener('resize', () => { size(); if (q) { for (const p of photos.values()) if (p.on) p.u.uFrom.value.copy(station(p.h).p); if (S.mode === 'stay' || S.mode === 'title') set(spot(S.c, S.b)) } })
  const c = clamp(+(query.get('room') ?? 0), 0, 7), b = +(query.get('beat') ?? 0); await start(c, b, null); set(spot(c, b)); if (query.has('room')) { body.classList.remove('title'); arrive() } else { S.mode = 'title'; dress(q.w) } window.__s = { S, E, C, cam, U, photos, go, next, prev, start, set, spot, free, film, mouse, act: () => act, q: () => q, path: () => path, frames: () => frames, arrive }; requestAnimationFrame(frame); setTimeout(() => body.classList.add('ready'), 120); if (query.has('film')) { film(true) } if (c < 7) setTimeout(() => hangUp(c + 1).catch(() => { }), 2500)
}
main().catch(e => { if (e.message !== 'plain') console.error(e); body.classList.remove('title'); body.classList.add('ready'); if (!$('#grid').children.length) shelf(true); $('#plain').hidden = false; $('#index').classList.add('on'); $('#clock').style.display = 'none'; document.querySelectorAll('#grid button').forEach(b => { const id = +b.querySelector('img').alt.split(' ')[1]; b.onclick = () => open(id) }) })
