// The five worlds. Metres; the visitor starts near z = 0 and moves toward -z. Shared by the page and by the light baker.
import { Geo, M, rng, mix, clamp, smooth, add, sub, mul, norm, fractal } from './geo.js'
import { WORLDS, sizeOf } from './story.js'
const TAU = Math.PI * 2
const place = (x, y, z, yaw, area = 820) => ({ x, y, z, yaw, area, n: [Math.sin(yaw), 0, Math.cos(yaw)], r: [Math.cos(yaw), 0, -Math.sin(yaw)] })
const corner = (p, a, b, n = 0) => [p.x + p.r[0] * a + p.n[0] * n, p.y + b, p.z + p.r[2] * a + p.n[2] * n]
const extent = (w, j, area) => WORLDS[w].places[j].reduce((m, [id]) => { const s = sizeOf(id, area); return [Math.max(m[0], s[0] / 2), Math.max(m[1], s[1] / 2)] }, [0, 0])

// ------------------------------------------------ The sea: the skeleton of a ship too big to have been built. You walk its keel into the sun.
function sea() {
  const g = new Geo(), wood = [.050, .040, .034], wet = [.022, .021, .021], r = rng(11), Z1 = -330
  const W = z => 43 * smooth(Z1 - 14, -150, z) ** .7 + 3, H = z => 84 + 34 * smooth(-120, Z1, z) + 5 * Math.sin(z * .09)
  const rib = (z, s, cut) => { const w = W(z), h = H(z), q = [[0, -5], [.52 * w, -3.6], [.88 * w, 8], [w, h * .46], [.80 * w, h]], P = t => { const f = t * 4, i = Math.min(3, Math.floor(f)), u = f - i, a = q[Math.max(0, i - 1)], b = q[i], c = q[i + 1], d = q[Math.min(4, i + 2)]; return [0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3)) }
    const n = 13, pts = []; for (let i = 0; i <= n; i++) { const t = i / n * cut, [x, y] = P(t); pts.push([s * x, y, z + Math.sin(i * 1.3 + z) * .35]) }
    for (let i = 0; i < n; i++) { const t = i / n, w = mix(4.2, 1.5, t), a = pts[i], b = pts[i + 1], u = norm(sub(b, a)), m = [-u[1], u[0], 0]; g.obox(add(a, sub(b, a), .5), mul(m, w * .62), [0, 0, w * .42], mul(u, Math.hypot(...sub(b, a)) * .53), wood, M.bark) } return pts }
  const ribs = []; for (let z = 26; z > Z1; z -= 15.5) for (const s of [-1, 1]) ribs.push({ z, s, p: rib(z, s, r() < .2 ? .45 + r() * .35 : 1) })
  // What is left of the planking: long strakes that still hold on to a few ribs, and stripe the water with shadow.
  for (let k = 0; k < 46; k++) { const s = k % 2 ? 1 : -1, a = Math.floor(r() * 17), n = 2 + Math.floor(r() * 5), j = 3 + Math.floor(r() * 9), L = ribs.filter(q => q.s === s); for (let i = a; i < Math.min(L.length - 1, a + n); i++) { const p = L[i].p[j], q = L[i + 1].p[j]; if (Math.abs(p[1] - q[1]) < 14) g.beam([p[0] + s * 1.2, p[1], p[2]], [q[0] + s * 1.2, q[1], q[2]], .5, wood, M.bark, 2.6) } }
  g.boxes(-2, 2, .2, 1.3, Z1 - 6, 34, 31, wet, M.wet); g.boxes(-2.35, -1.9, .9, 1.42, Z1, 34, 15.5, wood, M.bark); g.boxes(1.9, 2.35, .9, 1.42, Z1, 34, 15.5, wood, M.bark)
  const stem = []; for (let i = 0; i <= 14; i++) { const t = i / 14; stem.push([0, -4 + 138 * t, Z1 - 6 - 40 * t ** 2.2]) } for (let i = 0; i < 14; i++) { const a = stem[i], b = stem[i + 1], u = norm(sub(b, a)); g.obox(add(a, sub(b, a), .5), [mix(2.6, 1.3, i / 14), 0, 0], mul([0, -u[2], u[1]], 2.6), mul(u, Math.hypot(...sub(b, a)) * .54), wood, M.bark) }
  // No. 398 at the size it felt: a tanker's bow standing over the wreck.
  const bow = (o, yaw, L, B, T) => { const c = Math.cos(yaw), s = Math.sin(yaw); for (const k of [-1, 1]) g.sheet((u, v) => { const h = v * T, w = B * (1 - (1 - u) ** 2.2) * mix(.42, 1, v ** .55), x = k * w * (k > 0 ? 1 : 1), z = -L * u - (1 - v) * 13 * (1 - u); return [o[0] + x * c + z * s, o[1] + h, o[2] - x * s + z * c] }, 18, 12, (u, v) => v < .42 ? [.20, .045, .025] : k < 0 ? [.035, .11, .20] : [.23, .19, .13], M.metal, true); for (let i = 0; i < 9; i++) for (const k of [-1, 1]) { const u = i / 9, w = B * (1 - (1 - u) ** 2.2), x = k * w, z = -L * u; g.beam([o[0] + x * c + z * s, o[1] + T, o[2] - x * s + z * c], [o[0] + x * c + z * s, o[1] + T + 5, o[2] - x * s + z * c], .5, wood) } g.lattice(o[0] - 26 * s, o[2] - 26 * c, 5, o[1] + T, o[1] + T + 60, 7, .5, [.12, .06, .03]) }
  bow([104, -14, -150], -.55, 150, 30, 88)
  // The boat from No. 332, moored inside.
  const boat = (o, yaw, L, k = 1) => { const c = Math.cos(yaw), s = Math.sin(yaw); for (const e of [-1, 1]) g.sheet((u, v) => { const w = 3.4 * k * Math.sin(Math.PI * clamp(u * .94 + .05)) ** .7 * mix(.12, 1, v ** .7) * e, y = k * (-.8 + v * 3.2 + 7.5 * Math.max(0, u - .55) ** 1.8 * 3 + (u < .1 ? .4 : 0)), x = (u - .5) * L; return [o[0] + x * c + w * s, o[1] + y, o[2] - x * s + w * c] }, 22, 5, [.012, .012, .013], M.wet, true) }
  boat([20, 0, -248], .25, 30, 1.2); boat([-24, 0, -30], 1.1, 22); boat([27, 0, -88], -.5, 24)
  const places = [place(-19.5, 20.5, -84, .50), place(19.5, 20.5, -156, -.50), place(-18, 20.5, -228, .46)]
  places.forEach((p, j) => { const [w, h] = extent(0, j, p.area); g.beam(corner(p, -w - 3, h + 1.6, -.8), corner(p, w + 3, h + 1.6, -.8), 1.1, wood, M.bark); for (const k of [-1, 1]) { g.beam(corner(p, k * (w + 2), h + 1.6, -.8), [Math.sign(p.x) * 34 + k * 2, 76, p.z + k * 8], .22, wood) } })
  return { geo: g, places, area: 820, ground: () => 1.3, bounds: [-1.6, 1.6, -300, 22], spawn: [0, 12], water: 'sea', probe: [-64, 64, 0, 116, -350, 40],
    light: { dir: norm([.10, .24, -1]), col: [13, 5.6, 1.9] }, sky: { top: [.012, .050, .062], hor: [.27, .066, .015], glow: [.50, .135, .020], low: [.012, .018, .022] }, disc: { dir: norm([0, .105, -1]), ang: .245, col: [7.4, 3.3, .85] }, fog: { d: .0021, h: .010, shaft: .55 }, exp: .84,
    people: [['waiter', -.4, -118, 1.8], ['bather1', -9, -46, 1.9, -1.9], ['bather2', -11.4, -48, 1.9, -1.9], ['walker', 1.2, -196, 1.8], ['pairL', -.9, -262, 1.8], ['pairR', .5, -263, 1.75]], air: 'spark', orb: [1, .55, .2] }
}

// ------------------------------------------------ The tower: everyone who could climb, climbed.
function tower() {
  const g = new Geo(), steel = [.030, .022, .016], pale = [.30, .235, .165], r = rng(5), up = z => 3 + 62 * smooth(-10, -285, z)
  for (let z = 22; z > -312; z -= 5.2) { const y = up(z), y2 = up(z - 5.2); g.obox([0, (y + y2) / 2 - .35, z - 2.6], [4.1, 0, 0], [0, .3, 0], [0, (y2 - y) / 2, -2.52], pale, M.concrete); for (const s of [-1, 1]) { g.beam([s * 4, y, z], [s * 4, y + 1.15, z], .1, steel); g.beam([s * 4, y + 1.15, z], [s * 4, y2 + 1.15, z - 5.2], .09, steel); g.beam([s * 3.8, y - 1, z], [s * 3.8, y2 - 1, z - 5.2], .5, steel, 1, 1.4) } }
  // Two lines of towers whose feet and heads are both lost in the air.
  for (let i = 0; i < 9; i++) { const z = 18 - i * 41; for (const s of [-1, 1]) { const x = s * (30 + 5 * Math.sin(i * 2.1 + s)), top = 150 + 90 * r(); const c = [-78, -152, -226].find((c, j) => (j % 2 ? 1 : -1) === s && z > c - 12 && z < c + 66); g.lattice(c ? x + s * 13 : x, z, 12, -70, top, 12, .72, steel); g.lattice(s * (68 + 14 * r()), z - 16, 16, -70, 120 + 170 * r(), 16, .95, steel)
      for (let k = 0; k < 7; k++) if (r() < .62) { const y = -34 + k * 27 + 6 * r(); if ([-78, -152, -226].some((c, j) => (j % 2 ? 1 : -1) === s && z > c - 16 && z < c + 44 && Math.abs(y - up(c) - 15) < 30)) continue; g.box(x - 8.5, x + 8.5, y, y + 1.1, z - 9, z + 9, pale, M.concrete); for (let q = 0; q < 9; q++) { const a = x - 8 + 16 * r(), b = z - 8.5 + 17 * r(); g.beam([a, y + 1, b], [a + (r() - .5) * .5, y + 2.4 + 3 * r(), b], .11, steel) } } }
    g.truss([-31, up(z) + 58 + 14 * r(), z], [31, up(z) + 58 + 14 * r(), z], 5, .55, steel) }
  // Cranes, as in No. 408.
  const crane = (x, z, y, yaw, J) => { const d = [Math.cos(yaw), 0, Math.sin(yaw)]; g.lattice(x, z, 5, -70, y, 6, .45, steel); const o = [x, y, z]; g.truss(add(o, d, -26), add(o, d, J), 4.6, .4, steel); g.beam(o, [x, y + 19, z], .8, steel); g.beam([x, y + 19, z], add([x, y + 4.6, z], d, J * .72), .18, steel); g.beam([x, y + 19, z], add([x, y + 4.6, z], d, -23), .18, steel); const c = add(o, d, -21); g.box(c[0] - 3, c[0] + 3, y - 6, y, c[2] - 3, c[2] + 3, pale); const t = add(o, d, J * .55); for (const k of [-1, 1]) g.beam([t[0] + k, y, t[2]], [t[0], y - 34, t[2]], .13, steel); return t }
  crane(-48, -62, 148, .35, 82); crane(54, -130, 176, 2.7, 92); crane(-56, -196, 208, .1, 84); crane(46, -262, 232, 2.4, 74); crane(-34, -330, 196, .0, 66)
  // The unfinished top: rings of columns round the place where the sun is being hoisted.
  const C = [0, 122, -392]; for (let k = 0; k < 5; k++) { const R = 60 + k * 2, y = 18 + k * 34; for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, b = (i + 1) / 26 * TAU, p = [C[0] + Math.cos(a) * R, y, C[2] + Math.sin(a) * R], q = [C[0] + Math.cos(b) * R, y, C[2] + Math.sin(b) * R]; if (p[2] > C[2] + 30 && Math.abs(p[0]) < 26) continue; if (r() < .93 - k * .09) g.beam(p, [p[0], y + 34, p[2]], 2.6, pale, M.concrete); if (r() < .9 - k * .1) g.beam(p, q, 2.2, pale, M.concrete, 3.4) } }
  const places = [place(-21.5, up(-78) + 15, -78, .50), place(21.5, up(-152) + 15, -152, -.50), place(-21.5, up(-226) + 14, -226, .50)]
  places.forEach((p, j) => { const [w, h] = extent(1, j, p.area), a = corner(p, -w - 1, h + 2, -.7), b = corner(p, w + 1, h + 2, -.7); g.beam(a, b, .7, steel, 1, 1.1); g.beam(corner(p, -w - 1, -h - 2, -.7), corner(p, w + 1, -h - 2, -.7), .5, steel); const m = corner(p, 0, h + 42, -.7); for (const q of [a, b]) g.beam(q, m, .16, steel); g.beam(m, add(m, [0, 70, 0]), .22, steel); for (const k of [-1, 1]) g.beam(corner(p, k * (w + 1), h + 2, -.7), corner(p, k * (w + 1), -h - 2, -.7), .16, steel) })
  return { geo: g, places, ground: (x, z) => up(z), bounds: [-3.5, 3.5, -300, 12], spawn: [0, 8], probe: [-90, 90, -40, 200, -440, 40],
    light: { dir: norm([.16, .36, -1]), col: [10, 5.2, 1.35] }, sky: { top: [.52, .175, .010], hor: [.66, .235, .014], glow: [.52, .24, .03], low: [.16, .045, .006] }, ball: { c: C, r: 25, col: [16, 9, 3] }, fog: { d: .0023, h: .003, shaft: .7 }, exp: .80,
    people: [['walker', 1.6, -44, 1.8], ['spinner', -1.5, -112, 1.8], ['woman', 1.9, -186, 1.7], ['pairL', -1.6, -258, 1.8], ['leap', 0, -291, 1.8], ['waiter', 30, -64, 1.8, 0, up(-64) + 14], ['street', -30, -146, 1.8, 0, up(-146) + 20]], air: 'dust', orb: [1, .75, .4] }
}

// ------------------------------------------------ The forest: trees that grew by copying themselves until they were taller than weather.
const land = (x, z) => { const a = Math.abs(x + 2.2 * Math.sin(z * .031)), n = Math.sin(x * .11 + z * .07) * Math.sin(z * .093 - x * .05), m = Math.sin(x * .31 + 1.3 * Math.sin(z * .17)) * Math.cos(z * .27 + x * .13); return mix(.95 + .12 * m, -1.7 + 2.3 * n + .5 * m, smooth(3.4, 10, a)) + 9 * smooth(46, 120, Math.abs(x)) * (.6 + .4 * n) }
function forest() {
  const g = new Geo(), bark = [.052, .043, .032], r = rng(23), leaves = [], kinds = [[92, 4.4, 3, 6, .60], [108, 5.4, 9, 6, .52], [80, 3.6, 17, 6, .72]].map(([H, R, seed, depth, spread]) => { const t = new Geo(1e6), tips = fractal(t, { H, R, seed, depth, spread, col: bark }); return { t, tips } })
  const root = (x, z, k, s, yaw) => { const K = kinds[k], c = Math.cos(yaw), n = Math.sin(yaw), y = land(x, z); g.stamp(K.t, [x, y, z], yaw, s); for (const q of K.tips) leaves.push([x + (q.p[0] * c + q.p[2] * n) * s, y + q.p[1] * s, z + (-q.p[0] * n + q.p[2] * c) * s, q.s * s]) }
  const places = [place(-30, 18, -80, .56), place(30, 18, -152, -.56), place(-30, 18, -224, .56)]
  places.forEach((p, j) => { const [w, h] = extent(2, j, p.area); for (const k of [-1, 1]) { const q = corner(p, k * (w + 5.4), 0, -3); root(q[0], q[2], (j + (k > 0)) % 3, .92 + .1 * j, r() * 6.28) }
    // Roots and boughs that have grown round the photograph.
    for (let i = 0; i < 7; i++) { const a = corner(p, -w - 4.5, 0, -2 + i * .3), b = corner(p, w + 4.5, 0, -2 + i * .3), t = [], e = [], top = h + 4 + i * 1.2 + 3 * r(), sag = (r() - .5) * 6; for (let m = 0; m <= 12; m++) { const u = m / 12, q = add(mul(a, 1 - u), b, u); t.push([q[0] + Math.sin(u * 9 + i) * .8, i < 5 ? p.y + top * (.72 + .28 * Math.sin(u * Math.PI)) + sag * Math.sin(u * TAU) * .5 : land(q[0], q[2]) + .4 + 1.4 * Math.sin(u * 7 + i) ** 2, q[2] + Math.cos(u * 8 + i * 2) * .8]); e.push(mix(.95, .38, Math.sin(u * Math.PI)) * (1 - i * .06)) } g.tube(t, e, 7, bark, M.bark, .06) } })
  for (let i = 0; i < 25; i++) { const s = i % 2 ? 1 : -1, z = 14 - i * 14.6, x = s * (25 + 46 * r()); if (places.some(p => Math.hypot(p.x - x, p.z - z) < 27 || Math.hypot(p.x + p.n[0] * 30 - x, p.z + p.n[2] * 30 - z) < 15)) { root(s * (62 + 14 * r()), z, i % 3, 1.15, r() * 6.28); continue } root(x, z, i % 3, .8 + .45 * r(), r() * 6.28) }
  g.sheet((u, v) => { const x = mix(-150, 150, u), z = mix(40, -370, v); return [x, land(x, z), z] }, 110, 150, [.040, .037, .020], M.rock)
  // Where it broke: shards of the sun, still lit.
  const shards = []; for (let i = 0; i < 130; i++) { const z = -40 - 250 * r(), x = (r() < .5 ? -1 : 1) * (4.5 + 26 * r() ** 1.6), s = .12 + .75 * r() ** 3, y = Math.max(-.1, land(x, z)); const a = r() * 6.28, l = r() * .9; g.obox([x, y + s * .7, z], mul([Math.cos(a), 0, Math.sin(a)], s * .35), mul(norm([Math.sin(l) * Math.cos(a), Math.cos(l), Math.sin(l) * Math.sin(a)]), s * 1.5), mul([-Math.sin(a), 0, Math.cos(a)], s * .22), [1, .62, .16], M.glow); shards.push([x, y, z, s]) }
  return { geo: g, places, leaves, ground: (x, z) => Math.max(.35, land(x, z)), bounds: [-5.5, 5.5, -300, 12], spawn: [0, 8], water: 'still', probe: [-84, 84, -2, 112, -370, 40], shards,
    light: { dir: norm([-.30, .62, -1]), col: [8.4, 7.2, 2.7] }, sky: { top: [.105, .165, .105], hor: [.120, .140, .045], glow: [.80, .66, .20], low: [.03, .04, .015] }, fog: { d: .0050, h: .008, shaft: 1.0 }, exp: .92,
    people: [['woman', 1.4, -40, 1.7], ['walker', -2, -114, 1.8], ['child1', 1.6, -186, 1.1], ['child2', 2.3, -187, 1.0], ['waiter', 2.6, -186.4, 1.8], ['street', -1.2, -262, 1.8]], air: 'leaf', orb: [1, .8, .35] }
}

// ------------------------------------------------ The city: a street so deep that evening never leaves it.
function city() {
  const g = new Geo(), stone = [.055, .055, .062], dark = [.020, .021, .026], r = rng(31), places = [place(-30, 20, -76, 0), place(30, 20, -146, 0), place(-30, 20, -218, 0)]
  g.boxes(-60, 60, -1, 0, -430, 40, 47, [.020, .021, .024], M.wet); for (const s of [-1, 1]) g.boxes(s > 0 ? 13 : -15, s > 0 ? 15 : -13, 0, .28, -420, 40, 47, stone, M.concrete)
  for (const s of [-1, 1]) for (let z = 40; z > -410;) { const L = 26 + 22 * r(), H = 90 + 190 * r() ** 1.3, x = 42 + 5 * r(), d = 40; g.box(s > 0 ? x : -x - d, s > 0 ? x + d : -x, 0, H, z - L + 1.5, z, dark, M.windows); if (r() < .7) { const h = H * (.35 + .4 * r()), e = 5 + 5 * r(); g.box(s > 0 ? x - e : -x, s > 0 ? x : -x + e, 0, h, z - L + 5, z - 5, dark, M.windows) } for (let k = 0; k < 3; k++) { const y = H * (.3 + .25 * k); g.box(s > 0 ? x - 1.2 : -x, s > 0 ? x : -x + 1.2, y, y + 2.2, z - L + 1.5, z, stone) } z -= L }
  // Each photograph is the lit window of a building that stands out into the street.
  places.forEach((p, j) => { const [w, h] = extent(3, j, p.area), s = Math.sign(p.x), a = p.x - w - 1.2, b = p.x + w + 1.2, y0 = p.y - h - 1.2, y1 = p.y + h + 1.2, z = p.z, X = s * 62, T = 128 + 34 * j, D = 24, q = (x0, x1, ya, yb) => { if (x1 - x0 > .1) g.box(x0, x1, ya, yb, z - D, z + 1.6, dark, M.windows) }
    const x0 = Math.min(a - 3, X), x1 = Math.max(b + 3, X); q(x0, a, 0, T); q(b, x1, 0, T); q(a, b, 0, y0); q(a, b, y1, T); g.box(a, b, y0, y1, z - 3, z - 1.4, [.004, .004, .005]); for (const [c, d, e, f] of [[a - .9, a, y0 - .9, y1 + .9], [b, b + .9, y0 - .9, y1 + .9], [a, b, y0 - .9, y0], [a, b, y1, y1 + .9]]) g.box(c, d, e, f, z + 1.6, z + 2.5, stone) })
  // Gates across the whole street, one arch each, as in No. 74.
  const gate = (z, w, h, T, D) => { const n = 22, R = w / 2, y = h - R; for (const s of [-1, 1]) g.box(s > 0 ? R : -50, s > 0 ? 50 : -R, 0, T, z - D, z, stone, M.concrete); for (let i = 0; i < n; i++) { const a = Math.PI * i / n, b = Math.PI * (i + 1) / n, A = [Math.cos(a) * R, y + Math.sin(a) * R], B = [Math.cos(b) * R, y + Math.sin(b) * R]; g.quad([A[0], A[1], z], [A[0], T, z], [B[0], T, z], [B[0], B[1], z], stone, 0, [0, 0, 1]); g.quad([B[0], B[1], z - D], [B[0], T, z - D], [A[0], T, z - D], [A[0], A[1], z - D], stone, 0, [0, 0, -1]); g.quad([A[0], A[1], z], [B[0], B[1], z], [B[0], B[1], z - D], [A[0], A[1], z - D], stone, 0) } g.box(-50, 50, T, T + 4, z - D - 2, z + 2, stone)
    for (let i = 0; i < 24; i++) { const a = Math.PI * (i + .5) / 24, o = [Math.cos(a) * (R + 1.5), y + Math.sin(a) * (R + 1.5), z + .35]; g.obox(o, mul([Math.cos(a), Math.sin(a), 0], 1.9), mul([-Math.sin(a), Math.cos(a), 0], R * .06), [0, 0, .5], stone) } }
  gate(-90, 30, 58, 128, 9); gate(-296, 40, 74, 150, 12); gate(-340, 40, 74, 170, 12)
  // Streets in the air: bridges between the towers, still lit, and seams of light that run the full height of a wall.
  for (const [z, y, h, d] of [[-34, 84, 9, 12], [-58, 132, 7, 8], [-128, 74, 10, 14], [-176, 112, 8, 10], [-186, 58, 5, 6], [-252, 96, 12, 16], [-270, 150, 9, 12]]) { g.box(-48, 48, y, y + h, z - d, z, dark, M.windows); g.box(-48, 48, y - 1, y, z - d - .8, z + .8, stone); g.box(-48, 48, y + h, y + h + 1, z - d - .8, z + .8, stone) }
  for (let k = 0; k < 16; k++) { const s = k % 2 ? 1 : -1, z = 10 - k * 23 - 6 * r(), x = s * 41.4, y = 12 + 30 * r(); g.box(x - .22, x + .22, y, y + 60 + 90 * r(), z - .22, z + .22, r() < .7 ? [.05, .36, .55] : [.62, .22, .05], M.glow) }
  // Elevated lines that carry the traffic of No. 228 between the towers.
  const trails = []; for (let k = 0; k < 3; k++) { const y = 52 + k * 17, x = [-33, 31, -24][k]; g.boxes(x - 3.4, x + 3.4, y - 2.6, y - 1, -336, 40, 47, stone); for (let z = 20; z > -336; z -= 44) if (!places.some(p => p.x * x > 0 && z > p.z - 2 && z < p.z + 75)) g.box(x - 1.2, x + 1.2, 0, y - 2.6, z - 1.2, z + 1.2, stone) ; for (let i = 0; i < 16; i++) trails.push({ x: x + (r() - .5) * 5.6, y: y - .6 + r() * 2.6, z: 30 - r() * 60, L: 330 + 60 * r(), c: Math.floor(r() * 4), s: (r() < .5 ? -1 : 1) * (18 + 40 * r()), w: .05 + .09 * r(), a: r() * 6.28 }) }
  for (let i = 0; i < 30; i++) trails.push({ x: (i % 2 ? 1 : -1) * (4.6 + 5.6 * r()), y: .5 + 1.5 * r(), z: 30 - r() * 60, L: 330 + 60 * r(), c: i % 2 ? 0 : 1, s: (i % 2 ? -1 : 1) * (14 + 26 * r()), w: .03 + .05 * r(), a: r() * 6.28 })
  return { geo: g, places, trails, ground: () => 0, bounds: [-9, 9, -288, 12], spawn: [0, 8], water: 'street', probe: [-60, 60, 0, 170, -420, 40],
    light: { dir: norm([.05, .30, -1]), col: [.9, 6.4, 9.4] }, sky: { top: [.002, .005, .016], hor: [.010, .085, .15], glow: [.05, .55, .85], low: [.004, .008, .014] }, ball: { c: [0, 96, -452], r: 38, col: [2.2, 13, 17] }, fog: { d: .0042, h: .010, shaft: 1.15 }, exp: 1.12,
    people: [['woman', -3.4, -48, 1.75], ['waiter', 3.2, -52, 1.8], ['street', 5, -98, 1.8], ['walker', -4.6, -122, 1.8], ['pairL', 2.2, -176, 1.8], ['pairR', 3.3, -176.4, 1.75], ['woman', -5, -204, 1.75], ['woman', 4.4, -246, 1.7], ['walker', -2, -262, 1.8], ['waiter', 1.4, -278, 1.8]], air: 'rain', orb: [1, .7, .35] }
}

// ------------------------------------------------ The lamp: the bridge from No. 875, and what was waiting at the end of it.
function lamp() {
  const g = new Geo(), iron = [.012, .012, .013], stone = [.62, .62, .63], r = rng(3)
  g.boxes(-9, 9, -2.2, 0, -330, 40, 37, stone, M.concrete); for (const s of [-1, 1]) g.boxes(s > 0 ? 9 : -10.2, s > 0 ? 10.2 : -9, -3, .5, -330, 40, 37, iron, M.concrete)
  for (let z = 6; z > -330; z -= 56) { for (const s of [-1, 1]) { g.box(s > 0 ? 6 : -11, s > 0 ? 11 : -6, -160, -2.2, z - 5, z + 5, iron, M.concrete); for (let i = 0; i < 12; i++) { const a = Math.PI * i / 12, b = Math.PI * (i + 1) / 12; g.beam([s * 8.6, -30 + 26 * Math.sin(a), z - 28 + 23 * Math.cos(a)], [s * 8.6, -30 + 26 * Math.sin(b), z - 28 + 23 * Math.cos(b)], 1.2, iron, 0, 1.6) } } }
  const post = (o, k) => { const P = y => [o[0], o[1] + y * k, o[2]]; for (const [w, a, b] of [[17, 0, 3], [14, 3, 6], [11.5, 6, 17], [13, 17, 19]]) g.box(o[0] - w / 2 * k, o[0] + w / 2 * k, o[1] + a * k, o[1] + b * k, o[2] - w / 2 * k, o[2] + w / 2 * k, iron, M.concrete)
    g.lathe(P(19), [[4.6, 0], [4.9, 2], [3.5, 4], [3.1, 7], [3.6, 9], [2.7, 11], [2.3, 38], [2.6, 40], [3.9, 42], [2.4, 45], [1.7, 52], [2.4, 54], [.9, 60], [.1, 66]].map(q => q.map(v => v * k)), 18, iron, M.metal)
    for (const s of [-1, 1]) { const t = [], e = []; for (let i = 0; i <= 26; i++) { const u = i / 26, a = -1.35 + u * 3.6; t.push([o[0] + s * (2 + 16.5 * u + 3.2 * Math.sin(a * 1.3)) * k, o[1] + (59 + 17 * u ** 1.5 - 5 * Math.sin(u * 3.14)) * k, o[2]]); e.push(mix(1.15, .62, u) * k) } g.tube(t, e, 9, iron, M.metal); const c = t[26], q = []; for (let i = 0; i <= 20; i++) { const a = i / 20 * 7.2, R = 4.4 * (1 - i / 25); q.push([o[0] + s * (8.6 + R * Math.cos(a)) * k, o[1] + (63 - R * Math.sin(a)) * k, o[2]]) } g.tube(q, .5 * k, 6, iron, M.metal)
      g.lathe([c[0], c[1], c[2]], [[.6, 0], [2.6, 1.2], [3.0, 2], [2.1, 2.6]].map(v => v.map(n => n * k)), 12, iron, M.metal); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; g.beam([c[0] + Math.cos(a) * 2.2 * k, c[1] + 2.4 * k, c[2] + Math.sin(a) * 2.2 * k], [c[0] + Math.cos(a) * 3.4 * k, c[1] + 9 * k, c[2] + Math.sin(a) * 3.4 * k], .22 * k, iron) } g.lathe([c[0], c[1] + 9 * k, c[2]], [[4.1, 0], [3.2, 1.4], [1.1, 3], [.5, 5], [.05, 6.4]].map(v => v.map(n => n * k)), 12, iron, M.metal) } }
  post([0, 0, -352], 1.75); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) post([s * 9.6, .4, 2 - i * 56], .155)
  const places = [place(-23, 15, -74, .52), place(24, 15, -146, -.52), place(-23, 15, -218, .52)]
  places.forEach((p, j) => { const [w, h] = extent(4, j, p.area); for (const k of [-1, 1]) { const c = corner(p, k * (w * .8), -h, -1.2); g.beam([c[0], -160, c[2]], c, 1.1, iron, 0) } })
  return { geo: g, places, ground: () => 0, bounds: [-7.6, 7.6, -286, 12], spawn: [0, 8], fence: { x: 9.6, z0: -330, z1: 40, h: 2.5 }, probe: [-60, 60, -30, 170, -390, 40],
    light: { dir: norm([.22, .42, -1]), col: [1.5, 1.5, 1.5] }, sky: { top: [.80, .81, .83], hor: [1.02, 1.02, 1.02], glow: [.25, .25, .25], low: [.93, .93, .94] }, dawn: { light: [10, 4.6, 1.6], top: [.030, .095, .20], hor: [.62, .215, .075], glow: [.95, .36, .10], low: [.26, .10, .055] }, give: { c: [0, 162, -352], r: 26, col: [22, 12.5, 5.2] }, fog: { d: .0040, h: .0, shaft: .35 }, exp: .92,
    people: [['runner', 1.8, -40, 1.8], ['pairL', 6.4, -104, 1.8], ['pairR', 7.3, -104, 1.75], ['street', -5.6, -182, 1.8]], crowd: 46, air: 'bird', orb: [1, .62, .25] }
}

const build = [sea, tower, forest, city, lamp], made = []
export const makeWorld = i => made[i] ??= Object.assign(build[i](), { i, name: WORLDS[i].name, open: WORLDS[i].open })
