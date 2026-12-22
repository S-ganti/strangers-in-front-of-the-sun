// The building. Read by the light baker (bake/bake.mjs) and by the page, so what is lit is what is shown.
// Metres. The visitor enters each hall near z = 0 and walks toward -z, into a sun.
import P from './photos.json' with { type: 'json' }

const patch = (o, u, v, mat, d) => ({ o, u, v, mat, d })
// An axis-aligned box as six patches; `skip` drops faces nobody can see. Order: +x -x +y -y +z -z.
function box(x0, x1, y0, y1, z0, z1, mat, d, skip = '') {
  const X = x1 - x0, Y = y1 - y0, Z = z1 - z0, r = []
  if (!skip.includes('R')) r.push(patch([x1, y0, z1], [0, 0, -Z], [0, Y, 0], mat, d))
  if (!skip.includes('L')) r.push(patch([x0, y0, z0], [0, 0, Z], [0, Y, 0], mat, d))
  if (!skip.includes('T')) r.push(patch([x0, y1, z1], [X, 0, 0], [0, 0, -Z], mat, d))
  if (!skip.includes('B')) r.push(patch([x0, y0, z0], [X, 0, 0], [0, 0, Z], mat, d))
  if (!skip.includes('F')) r.push(patch([x0, y0, z1], [X, 0, 0], [0, Y, 0], mat, d))
  if (!skip.includes('K')) r.push(patch([x1, y0, z0], [-X, 0, 0], [0, Y, 0], mat, d))
  return r
}
// Inside faces of a room.
const room = (x0, x1, y0, y1, z0, z1, m, d) => [
  patch([x0, y0, z1], [0, 0, z0 - z1], [0, y1 - y0, 0], m.wall, d), patch([x1, y0, z0], [0, 0, z1 - z0], [0, y1 - y0, 0], m.wall, d),
  patch([x0, y0, z0], [x1 - x0, 0, 0], [0, y1 - y0, 0], m.end ?? m.wall, d), patch([x1, y0, z1], [x0 - x1, 0, 0], [0, y1 - y0, 0], m.wall, d),
  ...(m.ceiling ? [patch([x0, y1, z0], [x1 - x0, 0, 0], [0, 0, z1 - z0], m.ceiling, d)] : []),
  ...(m.floor ? [patch([x0, y0, z1], [x1 - x0, 0, 0], [0, 0, z0 - z1], m.floor, d * (m.fd ?? 1))] : [])]
// A freestanding panel turned by yaw, carrying one photograph. Returns its patches plus the print record.
function stele(id, { x, z, yaw = 0, y0 = 0, h, side = .5, top = .5, foot = 1.15, depth = .34, mat, line, text, d = 6 }) {
  const p = P[id], w = h * p.w / p.h, W = w + 2 * side, H = h + top + foot
  const c = Math.cos(yaw), s = Math.sin(yaw), at = (a, b, n) => [x + a * c + n * s, y0 + b, z - a * s + n * c], dir = (a, n) => [a * c + n * s, 0, -a * s + n * c]
  const e = depth, up = [0, H, 0]
  return {
    patches: [patch(at(-W / 2, 0, 0), dir(W, 0), up, mat, d), patch(at(W / 2, 0, -e), dir(-W, 0), up, mat, d),
      patch(at(W / 2, 0, 0), dir(0, -e), up, mat, d), patch(at(-W / 2, 0, -e), dir(0, e), up, mat, d), patch(at(-W / 2, H, 0), dir(W, 0), dir(0, -e), mat, d)],
    print: { id, w, h, yaw, pos: at(0, foot + h / 2, .012), n: [s, 0, c], line, text, foot, base: at(-w / 2, foot, .012), solid: { x, z, yaw, hw: W / 2, hd: e } }
  }
}
// A photograph hung straight on a wall that faces the visitor.
const hung = (id, { x, y, z, h, line, text }) => { const p = P[id], w = h * p.w / p.h; return { id, w, h, yaw: 0, pos: [x, y, z + .012], n: [0, 0, 1], line, text, base: [x - w / 2, y - h / 2, z + .012] } }
const glowOf = (pr, k) => { const m = P[pr.id].mean, c = Math.cos(pr.yaw), s = Math.sin(pr.yaw); return { shape: 'rect', c: [pr.pos[0] + .02 * s, pr.pos[1], pr.pos[2] + .02 * c], u: [c * pr.w / 2, 0, -s * pr.w / 2], v: [0, pr.h / 2, 0], emit: m.map(v => v * k), show: false } }

// ------------------------------------------------------------------ I. Morning: a sunrise you can walk into
function morning() {
  const m = { wall: 'petrol', ceiling: 'petrolDark', end: 'dawn' }, Z = -78
  const patches = [...room(-16, 16, 0, 13, Z, 8, m, 2.2), patch([-16, 0, 8], [32, 0, 0], [0, 0, Z - 8], 'bed', 1),
    patch([-1.7, .02, 8], [3.4, 0, 0], [0, 0, Z - 8], 'film', 3), // a shelf just under the surface: you walk on still water
    // A lip along the top of both walls hides the blue light that runs behind it.
    ...box(-14.6, -14.3, 11.2, 13, Z, 8, 'petrolDark', 1.6, 'TFK'), ...box(14.3, 14.6, 11.2, 13, Z, 8, 'petrolDark', 1.6, 'TFK')]
  const s = [
    stele(480, { x: -6.3, z: -19, yaw: .42, h: 5.6, mat: 'basalt', line: 'dark', text: 'Two people walk into the sea before the town is awake.' }),
    stele(508, { x: 6.3, z: -37, yaw: -.42, h: 5.6, mat: 'basalt', line: 'dark', text: 'Something large has just gone by.' }),
    stele(425, { x: -6.3, z: -55, yaw: .42, h: 5.6, mat: 'basalt', line: 'dark', text: 'All morning the light is bigger than anything in it.' })]
  const lights = [{ shape: 'disc', c: [0, 4.9, Z + .06], r: 5.2, n: [0, 0, 1], emit: [17, 11.2, 5.4], show: true },
    ...[-1, 1].map(k => ({ shape: 'rect', c: [k * 15.3, 12.7, Z / 2 + 4], u: [.45, 0, 0], v: [0, 0, 42 * 1], emit: [.5, 5.4, 7.0], down: true })),
    ...s.map(q => glowOf(q.print, 1.6))]
  return { name: 'Morning', patches: [...patches, ...s.flatMap(q => q.patches)], lights, prints: s.map(q => q.print), sky: [0, 0, 0], bounds: [-1.55, 1.55, Z + .4, 5], floorY: .02, spawn: [0, 3.5, 0], exit: { c: [0, 4.9, Z], r: 5.2, z: Z + 1.2 }, mirror: 'water' }
}

// ------------------------------------------------------------------ II. Noon: white walls, black sky, the sun behind you
function noon() {
  const Z = -66, W = 'plaster', d = 5
  const patches = [patch([-12, 0, 7], [24, 0, 0], [0, 0, Z - 7], 'pavement', 7), patch([-12, 0, 7], [0, 0, Z - 7], [0, 7.4, 0], W, d), patch([12, 0, Z], [0, 0, 7 - Z], [0, 7.4, 0], W, d),
    patch([-12, 0, Z], [24, 0, 0], [0, 9.6, 0], W, d), patch([12, 0, 7], [-24, 0, 0], [0, 4.2, 0], W, d)]
  const boxes = [[-10.4, -.6, 0, 6.5, -13.5, -12.9, 'soot'], [1.4, 12, 0, 6.8, -26.6, -26, W], [-12, -2.2, 0, 8.2, -39.6, -39, W], [1, 12, 0, 6.4, -53.6, -53, W]]
  // Beams over the last third throw the railing's stripes across floor and wall.
  for (let i = 0; i < 13; i++) boxes.push([-12, 12, 7.42, 7.62, -40.9 - i * 1.0, -40.66 - i * 1.0, W])
  for (const b of boxes) patches.push(...box(...b, d, b[2] === 0 ? 'B' : ''))
  const prints = [
    hung(659, { x: -5.5, y: 3.45, z: -12.9, h: 4.7, line: 'dark', text: 'By noon one of them is dressed and on land, watching the others.' }),
    hung(914, { x: 6.7, y: 3.55, z: -26, h: 4.8, line: 'light', text: 'The light is so hard now that only their edges get through.' }),
    hung(891, { x: -7.1, y: 4.25, z: -39, h: 6, line: 'light', text: 'The sun is standing in the street. They walk past it.' }),
    hung(234, { x: 6.5, y: 3.45, z: -53, h: 4.5, line: 'light', text: 'Someone runs, and the railings turn into strings.' })]
  const a = .40, el = .44 // the sun: behind the visitor's right shoulder, low enough to throw them forward
  return { name: 'Noon', patches, boxes: [...boxes.map(b => b.slice(0, 6)), [-12.4, -12, 0, 7.4, Z, 7], [12, 12.4, 0, 7.4, Z, 7], [-12, 12, 0, 4.2, 7, 7.4]], lights: prints.map(p => glowOf(p, .8)), prints,
    sky: [.016, .017, .02], sun: { dir: [Math.sin(a) * Math.cos(el), Math.sin(el), Math.cos(a) * Math.cos(el)], col: [5.2, 5.1, 4.9] },
    bounds: [-11.6, 11.6, Z + .4, 5.6], floorY: 0, spawn: [0, 4.4, 0], exit: { c: [0, 3.5, Z], r: 3.5, z: Z + 1.2 } }
}

// ------------------------------------------------------------------ III. After dark: four artificial suns on a black mirror
function night() {
  const Z = -104, m = { wall: 'tar', ceiling: 'tar', floor: 'tarFloor', fd: 1.4 }
  const patches = room(-9, 9, 0, 10.5, Z, 6, m, 2.6), dark = { mat: 'tar2', line: 'dark' }
  const s = [
    stele(74, { x: 3.7, z: -21, yaw: -.36, h: 4.7, foot: 1.1, ...dark, text: 'At dusk every arch is on fire and nobody runs.' }),
    stele(809, { x: -3.9, z: -43, yaw: .36, h: 5.6, foot: 1.1, ...dark, text: 'After dark they build a sun of their own, and stand in front of that one too.' }),
    stele(172, { x: 3.8, z: -64, yaw: -.36, h: 4.9, foot: 1.1, ...dark, text: 'Nobody holds still long enough to be seen. The lights do the drawing.' }),
    stele(848, { x: -4.0, z: -83, yaw: .36, h: 4.9, foot: 1.1, ...dark, text: 'The way home goes round and round.' })]
  const lights = []
  for (let i = 0; i < 4; i++) lights.push({ shape: 'arch', c: [-8.96, 0, -3 - i * 5.2], u: [0, 0, -1], n: [1, 0, 0], w: 3.2, h: 6.6, emit: [9.5, 3.15, .42], show: true, tag: 'arch' })
  lights.push({ shape: 'disc', c: [8.94, 5.3, -39], r: 4.1, n: [-1, 0, 0], emit: [.12, 5.2, 8.6], show: true, tag: 'blue' })
  // Light-writing: strokes along both walls, the length and height of the trails in No. 172.
  let q = 7; const rnd = () => (q = q * 16807 % 2147483647) / 2147483647
  for (let i = 0; i < 22; i++) { const L = 1.4 + rnd() * 6.5, z = -53 - rnd() * 18, k = i % 2 ? 1 : -1; lights.push({ shape: 'rect', c: [k * 8.95, .7 + rnd() * 7.4, z - L / 2], u: [0, 0, -k * L / 2], v: [0, .022, 0], emit: [30, 78, 170], show: true, tag: 'stroke', seed: rnd() }) }
  lights.push({ shape: 'disc', c: [0, 3.3, Z + .06], r: 3.3, n: [0, 0, 1], emit: [9, 9, 9], show: true, tag: 'door' })
  for (const p of s) lights.push(glowOf(p.print, 1.5))
  const rings = Array.from({ length: 9 }, (_, i) => ({ z: -88 - i * 1.75, r: 4.35, seed: i * 1.7 }))
  for (const r of rings) for (let k = 0; k < 5; k++) { const a = r.seed + k * 1.2566, y = 3.6 + r.r * Math.sin(a); if (y > .3 && y < 10) lights.push({ shape: 'rect', c: [r.r * Math.cos(a), y, r.z], u: [-Math.sin(a) * .7, Math.cos(a) * .7, 0], v: [-Math.cos(a) * .03 * 0, 0, .05], emit: [26, 23, 19], show: false, inward: true }) }
  return { name: 'After dark', patches: [...patches, ...s.flatMap(k => k.patches)], lights, prints: s.map(k => k.print), rings, sky: [0, 0, 0], bounds: [-8.4, 8.4, Z + .4, 4.6], floorY: 0, spawn: [0, 3.6, 0], exit: { c: [0, 3.3, Z], r: 3.3, z: Z + 1.2 }, mirror: 'gloss' }
}

// ------------------------------------------------------------------ IV. White: no walls at all
function white() {
  const s = [stele(165, { x: 0, z: -17, h: 6.2, side: .06, top: .06, foot: .06, depth: .12, mat: 'chalk', line: 'light', text: 'The last one has both arms up. Go closer: it is a street lamp.', d: 6 })]
  const you = { id: 13, w: 6.6, h: 4.4, yaw: 0, pos: [0, 2.35, -38 + .012], n: [0, 0, 1], base: [-3.3, .15, -38 + .012], line: 'light', text: 'And you, in front of the sun.', solid: { x: 0, z: -38, yaw: 0, hw: 3.4, hd: .12 } }
  const patches = [patch([-40, 0, 25], [80, 0, 0], [0, 0, -95], 'chalkFloor', 4), ...s.flatMap(k => k.patches), ...box(-3.36, 3.36, 0, 4.61, -38.12, -38, 'chalk', 6, 'B')]
  return { name: 'White', patches, lights: [], prints: [s[0].print, you], sky: [1, 1, 1], bounds: [-13, 13, -36, 5], floorY: 0, spawn: [0, 3, 0], exit: null }
}

export const MATERIALS = {
  petrol: [.30, .37, .38], petrolDark: [.10, .13, .14], bed: [.02, .05, .055], dawn: [.50, .33, .22], film: [.012, .02, .022], basalt: [.018, .02, .021],
  plaster: [.80, .80, .795], pavement: [.62, .62, .615], soot: [.022, .022, .023],
  tar: [.05, .05, .053], tarFloor: [.018, .018, .02], tar2: [.014, .014, .016], chalk: [.93, .93, .925], chalkFloor: [.88, .88, .88]
}
export const HALLS = [morning(), noon(), night(), white()]
export const PHOTOS = P
