// Small kit for very large things. Everything is plain triangles in z-ordered chunks, so the page can draw them and
// the light baker (bake/probes.cpp) can trace them. Runs in the browser and in node.
export const rng = s => () => (s = s * 16807 % 2147483647) / 2147483647
export const mix = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x) }
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k]
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = a => Math.hypot(...a), norm = a => mul(a, 1 / (len(a) || 1))
// Material ids, read by the surface shader: what the procedural texture does to the colour.
export const M = { concrete: 0, metal: 1, bark: 2, rock: 3, windows: 4, glow: 5, wet: 6 }

export class Geo {
  constructor(chunk = 70) { this.size = chunk; this.chunks = new Map() }
  at(z) { const k = Math.floor(z / this.size); let c = this.chunks.get(k); if (!c) this.chunks.set(k, c = { p: [], n: [], c: [], i: [], v: 0 }); return c }
  vert(c, p, n, col, id) { c.p.push(p[0], p[1], p[2]); c.n.push(n[0], n[1], n[2]); c.c.push(Math.sqrt(clamp(col[0])) * 255, Math.sqrt(clamp(col[1])) * 255, Math.sqrt(clamp(col[2])) * 255, id * 32); return c.v++ }
  quad(a, b, c, d, col, id = 0, n) { const k = this.at((a[2] + c[2]) / 2); n ??= norm(cross(sub(b, a), sub(d, a))); const q = [a, b, c, d].map(p => this.vert(k, p, n, col, id)); k.i.push(q[0], q[1], q[2], q[0], q[2], q[3]) }
  // A box from its centre and three half-axes.
  obox(o, x, y, z, col, id = 0) {
    const P = (a, b, c) => add(add(add(o, x, a), y, b), z, c), f = (a, b, c, d) => this.quad(a, b, c, d, col, id), s = dot(cross(x, y), z) > 0
    const q = [[P(1, -1, 1), P(1, -1, -1), P(1, 1, -1), P(1, 1, 1)], [P(-1, -1, -1), P(-1, -1, 1), P(-1, 1, 1), P(-1, 1, -1)], [P(-1, 1, 1), P(1, 1, 1), P(1, 1, -1), P(-1, 1, -1)], [P(-1, -1, -1), P(1, -1, -1), P(1, -1, 1), P(-1, -1, 1)], [P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1)], [P(1, -1, -1), P(-1, -1, -1), P(-1, 1, -1), P(1, 1, -1)]]
    for (const t of q) s ? f(...t) : f(t[3], t[2], t[1], t[0])
  }
  box(x0, x1, y0, y1, z0, z1, col, id = 0) { this.obox([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [(x1 - x0) / 2, 0, 0], [0, (y1 - y0) / 2, 0], [0, 0, (z1 - z0) / 2], col, id) }
  // Long boxes are cut so that every piece lands in its own chunk.
  boxes(x0, x1, y0, y1, z0, z1, step, col, id = 0) { for (let z = z1; z > z0 + .01; z -= step) this.box(x0, x1, y0, y1, Math.max(z0, z - step), z, col, id) }
  beam(a, b, w, col, id = 1, h = w) { const d = sub(b, a), l = len(d); if (l < 1e-4) return; const u = mul(d, 1 / l); let s = Math.abs(u[1]) > .95 ? [1, 0, 0] : norm(cross([0, 1, 0], u)); const t = cross(u, s); this.obox(add(a, d, .5), mul(s, w / 2), mul(t, h / 2), mul(u, l / 2), col, id) }
  // A round, tapering tube through points; smooth normals, frame carried along the curve.
  tube(pts, rad, sides, col, id = 0, rib = 0) {
    const n = pts.length, k = this.at(pts[0][2]); let s = null, prev = null
    for (let i = 0; i < n; i++) {
      const d = norm(sub(pts[Math.min(n - 1, i + 1)], pts[Math.max(0, i - 1)])); if (!s) s = norm(cross(Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0], d)); s = norm(sub(s, mul(d, dot(s, d)))); const t = cross(d, s), ring = [], r = Array.isArray(rad) ? rad[i] : rad
      for (let j = 0; j <= sides; j++) { const a = j / sides * Math.PI * 2, e = 1 + (rib ? rib * Math.sin(a * 5 + i * .7) + rib * .6 * Math.sin(a * 9 - i * .5) : 0), q = add(mul(s, Math.cos(a)), t, Math.sin(a)); ring.push(this.vert(k, add(pts[i], q, r * e), q, col, id)) }
      if (prev) for (let j = 0; j < sides; j++) k.i.push(prev[j], prev[j + 1], ring[j + 1], prev[j], ring[j + 1], ring[j]); prev = ring
    }
  }
  // A surface through a grid of points, smooth. fn(u, v) -> point.
  sheet(fn, nu, nv, col, id = 0, two = false) {
    const k = this.at(fn(.5, .5)[2]), e = 1e-3, g = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv, p = fn(u, v), a = sub(fn(Math.min(1, u + e), v), fn(Math.max(0, u - e), v)), b = sub(fn(u, Math.min(1, v + e)), fn(u, Math.max(0, v - e))), c = typeof col === 'function' ? col(u, v, p) : col; g.push(this.vert(k, p, norm(cross(a, b)), c, id)) }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = g[j * (nu + 1) + i], b = a + 1, c = a + nu + 1, d = c + 1; k.i.push(a, b, d, a, d, c); if (two) k.i.push(a, d, b, a, c, d) }
  }
  lathe(o, prof, sides, col, id = 0) { this.sheet((u, v) => { const t = v * (prof.length - 1), i = Math.min(prof.length - 2, Math.floor(t)), r = mix(prof[i][0], prof[i + 1][0], t - i), y = mix(prof[i][1], prof[i + 1][1], t - i), a = -u * Math.PI * 2; return [o[0] + Math.cos(a) * r, o[1] + y, o[2] + Math.sin(a) * r] }, sides, (prof.length - 1) * 2, col, id) }
  // An open steel tower: four legs, a ring and one diagonal per face per storey.
  lattice(x, z, w, y0, y1, step, b, col, id = 1, d = w) {
    const q = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([a, c]) => [x + a, z + c]); for (const [a, c] of q) this.beam([a, y0, c], [a, y1, c], b * 1.5, col, id)
    for (let y = y0, k = 0; y < y1 - .1; y += step, k++) for (let i = 0; i < 4; i++) { const a = q[i], c = q[(i + 1) % 4], t = Math.min(y1, y + step); this.beam([a[0], t, a[1]], [c[0], t, c[1]], b, col, id); (k + i) % 2 ? this.beam([a[0], y, a[1]], [c[0], t, c[1]], b * .7, col, id) : this.beam([c[0], y, c[1]], [a[0], t, a[1]], b * .7, col, id) }
  }
  // A flat truss from a to b, as deep as h.
  truss(a, b, h, b0, col, id = 1, wide = h * .8) {
    const d = sub(b, a), L = len(d), u = mul(d, 1 / L), s = mul(norm(cross([0, 1, 0], u)), wide / 2), n = Math.max(2, Math.round(L / h)), up = [0, h, 0]; for (const k of [-1, 1]) this.beam(add(a, s, k), add(b, s, k), b0, col, id); this.beam(add(a, up), add(b, up), b0, col, id)
    for (let i = 0; i < n; i++) { const p = add(a, u, L * i / n), q = add(a, u, L * (i + .5) / n), r = add(a, u, L * (i + 1) / n); for (const k of [-1, 1]) { this.beam(add(p, s, k), add(q, up), b0 * .55, col, id); this.beam(add(q, up), add(r, s, k), b0 * .55, col, id) } this.beam(add(p, s, -1), add(p, s, 1), b0 * .5, col, id) }
  }
  // Copy another Geo in, turned, scaled and moved.
  stamp(g, o, yaw = 0, k = 1) { const c = Math.cos(yaw), s = Math.sin(yaw); for (const q of g.chunks.values()) { const t = this.at(o[2]), b = t.v; for (let i = 0; i < q.p.length; i += 3) { const x = q.p[i] * k, y = q.p[i + 1] * k, z = q.p[i + 2] * k; t.p.push(o[0] + x * c + z * s, o[1] + y, o[2] - x * s + z * c); const nx = q.n[i], nz = q.n[i + 2]; t.n.push(nx * c + nz * s, q.n[i + 1], -nx * s + nz * c) } for (const v of q.c) t.c.push(v); for (const v of q.i) t.i.push(v + b); t.v += q.v } }
  get tris() { let n = 0; for (const c of this.chunks.values()) n += c.i.length / 3; return n }
}

// A fractal tree: every branch is a smaller copy of the tree it grew from. Returns the tips, where leaves go.
export function fractal(g, { H = 90, R = 4.2, seed = 1, depth = 6, spread = .62, col, droop = 0, roots = 7 }) {
  const r = rng(seed), tips = [], turn = (d, a, b) => { const s = norm(cross(Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0], d)), t = cross(d, s); return norm(add(mul(d, Math.cos(a)), add(mul(s, Math.cos(b)), t, Math.sin(b)), Math.sin(a))) }
  const grow = (p, d, L, w, lv) => {
    const n = lv < 2 ? 5 : lv < 4 ? 3 : 2, pts = [p], rad = [lv ? w : w * 1.7]; let q = p, e = d
    for (let i = 1; i <= n; i++) { e = norm(add(e, [(r() - .5) * .34, .05 - droop * lv * .03, (r() - .5) * .34])); q = add(q, e, L / n); pts.push(q); rad.push(mix(w, w * .62, i / n)) }
    g.tube(pts, rad, Math.max(3, 11 - lv * 2), col, M.bark, lv < 2 ? .09 : 0)
    if (lv >= depth - 2) tips.push({ p: q, d: e, s: L * .6 }); if (lv >= depth) return
    const k = lv < 2 ? 3 : r() < .35 ? 3 : 2, a0 = r() * 6.28; for (let i = 0; i < k; i++) grow(q, turn(e, spread * (.55 + r() * .75), a0 + i * 6.283 / k + (r() - .5) * .7), L * (.62 + r() * .2), w * .62 * (k === 3 ? .66 : .74), lv + 1)
  }
  grow([0, -1, 0], [0, 1, 0], H * .33, R, 0)
  for (let i = 0; i < roots; i++) { const a = i / roots * 6.283 + r() * .6, L = R * (3.2 + r() * 3.4), pts = [], rad = []; for (let j = 0; j <= 6; j++) { const t = j / 6, w = Math.sin(t * 5 + a) * R * .35 * t; pts.push([Math.cos(a) * L * t - Math.sin(a) * w, R * 2.1 * (1 - t) ** 2.2 - 1.2 * t, Math.sin(a) * L * t + Math.cos(a) * w]); rad.push(R * mix(.62, .10, t)) } g.tube(pts, rad, 7, col, M.bark, .06) }
  return tips
}
