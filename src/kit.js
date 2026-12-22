// The stonemason. Everything built is cut from these few shapes: chamfered blocks, moulded sweeps, turned columns, branches.
// Faces are divided finely enough to hold the light that bake/light.cpp works out for every corner. Runs in the browser and in node.
export const rng = s => () => (s = s * 16807 % 2147483647) / 2147483647
export const mix = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x) }
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k]
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = a => Math.hypot(...a), norm = a => mul(a, 1 / (len(a) || 1))
export const K = { stone: 0, gold: 1, glow: 2, ink: 3, bark: 4, earth: 5 }
export const AX = { z: { u: [1, 0, 0], v: [0, 1, 0], w: [0, 0, 1] }, y: { u: [1, 0, 0], v: [0, 0, -1], w: [0, 1, 0] }, x: { u: [0, 0, -1], v: [0, 1, 0], w: [1, 0, 0] } }
export const tilt = (yaw, pitch, roll = 0) => { const c = Math.cos, s = Math.sin, r = ([x, y, z]) => { [x, y] = [x * c(roll) - y * s(roll), x * s(roll) + y * c(roll)];[y, z] = [y * c(pitch) - z * s(pitch), y * s(pitch) + z * c(pitch)];[x, z] = [x * c(yaw) + z * s(yaw), -x * s(yaw) + z * c(yaw)]; return [x, y, z] }; return { u: r([1, 0, 0]), v: r([0, 1, 0]), w: r([0, 0, 1]) } }

export class Kit {
  constructor(tess = 3, cell = 70) { Object.assign(this, { tess, cell, p: [], n: [], c: [], cells: new Map(), count: 0, eye: [0, 0], alb: .8, kind: 0, pat: 1 }) }
  // Current material: how pale, what it is, whether it is laid in courses.
  as(alb, kind = 0, pat = kind === 0 ? 1 : 0) { this.alb = alb; this.kind = kind; this.pat = pat; return this }
  v(p, n, a = this.alb) { this.p.push(p[0], p[1], p[2]); this.n.push(n[0], n[1], n[2]); this.c.push(Math.round(clamp(a) * 255), this.kind * 32, Math.round(this.pat * 255), 255); return this.count++ }
  tri(a, b, c) { const P = this.p; if (this.cell > 1e5) { let q = this.cells.get('0'); if (!q) this.cells.set('0', q = []); q.push(a, b, c); return } const x = (P[a * 3] + P[b * 3] + P[c * 3]) / 3, z = (P[a * 3 + 2] + P[b * 3 + 2] + P[c * 3 + 2]) / 3, k = Math.floor(x / this.cell) + ',' + Math.floor(z / this.cell); let q = this.cells.get(k); if (!q) this.cells.set(k, q = []); q.push(a, b, c) }
  step(p) { return this.tess * (1 + Math.max(0, Math.hypot(p[0], p[1] * .7) - 14) / 26) }   // finer near the path, coarser far above it
  // Four corners in any order round the face; n says which way is out.
  quad(a, b, c, d, n, nu, nv) {
    if (dot(cross(sub(b, a), sub(d, a)), n) < 0) { [b, d] = [d, b];[nu, nv] = [nv, nu] } const s = this.step(mul(add(a, c), .5)); nu ??= Math.max(1, Math.min(60, Math.round(len(sub(b, a)) / s))); nv ??= Math.max(1, Math.min(60, Math.round(len(sub(d, a)) / s))); const o = this.count
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv, A = add(a, sub(b, a), u), B = add(d, sub(c, d), u); this.v(add(A, sub(B, A), v), n) }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const q = o + j * (nu + 1) + i; this.tri(q, q + 1, q + nu + 2); this.tri(q, q + nu + 2, q + nu + 1) }
  }
  // A block from its centre and three half-axes, every edge taken off by ch.
  block(o, X, Y, Z, ch = .06, skip = '') {
    const h = [len(X), len(Y), len(Z)], U = [norm(X), norm(Y), norm(Z)]; ch = Math.min(ch, h[0] * .45, h[1] * .45, h[2] * .45); const P = (s, full) => { let p = o; for (let k = 0; k < 3; k++) p = add(p, U[k], s[k] * (full === k ? h[k] : h[k] - ch)); return p }
    for (let a = 0; a < 3; a++) { const b = (a + 1) % 3, c = (a + 2) % 3; for (const s of [-1, 1]) { if (skip.includes('xyz'[a] + (s > 0 ? '+' : '-'))) continue; const S = (i, j) => { const q = [0, 0, 0]; q[a] = s; q[b] = i; q[c] = j; return P(q, a) }; this.quad(S(-1, -1), S(1, -1), S(1, 1), S(-1, 1), mul(U[a], s)) } }
    if (ch < .005) return
    for (let c = 0; c < 3; c++) { const a = (c + 1) % 3, b = (c + 2) % 3; for (const s of [-1, 1]) for (const t of [-1, 1]) { const S = (e, f) => { const q = [0, 0, 0]; q[a] = s; q[b] = t; q[c] = e; return P(q, f) }, n = norm(add(mul(U[a], s), U[b], t)), long = Math.max(1, Math.min(60, Math.round(h[c] * 2 / this.step(o)))); if (dot(cross(sub(S(1, a), S(-1, a)), sub(S(-1, b), S(-1, a))), n) > 0) this.quad(S(-1, a), S(1, a), S(1, b), S(-1, b), n, long, 1); else this.quad(S(-1, b), S(1, b), S(1, a), S(-1, a), n, long, 1) } }
    for (let i = 0; i < 8; i++) { const s = [i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1], n = norm(add(add(mul(U[0], s[0]), U[1], s[1]), U[2], s[2])), q = [0, 1, 2].map(f => P(s, f)); if (dot(cross(sub(q[1], q[0]), sub(q[2], q[0])), n) < 0) q.reverse(); const e = q.map(p => this.v(p, n)); this.tri(...e) }
  }
  box(x0, x1, y0, y1, z0, z1, ch = .06, skip) { this.block([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [(x1 - x0) / 2, 0, 0], [0, (y1 - y0) / 2, 0], [0, 0, (z1 - z0) / 2], ch, skip) }
  beam(a, b, w, h = w, ch = .04) { const d = sub(b, a), l = len(d), u = mul(d, 1 / l), s = Math.abs(u[1]) > .95 ? [1, 0, 0] : norm(cross([0, 1, 0], u)); this.block(mul(add(a, b), .5), mul(s, w / 2), mul(cross(u, s), h / 2), mul(u, l / 2), ch) }
  // A moulding [out, along] swept round a circle. Closed profile, any winding.
  band(o, ax, R, prof, { seg = 160, a0 = 0, a1 = Math.PI * 2, squash = 1 } = {}) {
    let ar = 0; prof.forEach((p, i) => { const q = prof[(i + 1) % prof.length]; ar += p[0] * q[1] - q[0] * p[1] }); if (ar < 0) prof = [...prof].reverse(); const full = a1 - a0 > 6.28
    prof.forEach((p, i) => {
      const q = prof[(i + 1) % prof.length], dr = q[0] - p[0], dw = q[1] - p[1], l = Math.hypot(dr, dw); if (l < 1e-5) return; const nr = dw / l, nw = -dr / l, nv = Math.max(1, Math.min(24, Math.round(l / Math.max(this.tess, R * .035)))), b = this.count
      for (let j = 0; j <= nv; j++) for (let k = 0; k <= seg; k++) { const a = a0 + (a1 - a0) * k / seg, e = add(mul(ax.u, Math.cos(a)), ax.v, Math.sin(a) * squash), t = j / nv; this.v(add(add(o, e, R + p[0] + dr * t), ax.w, p[1] + dw * t), norm(add(mul(e, nr), ax.w, nw))) }
      for (let j = 0; j < nv; j++) for (let k = 0; k < seg; k++) { const A = b + j * (seg + 1) + k, B = A + 1, C = A + seg + 1, D = C + 1; const s = dot(cross(ax.u, ax.v), ax.w) > 0; s ? (this.tri(A, B, D), this.tri(A, D, C)) : (this.tri(A, D, B), this.tri(A, C, D)) }
      if (!full && i === 0) for (const [a, s] of [[a0, -1], [a1, 1]]) { const e = add(mul(ax.u, Math.cos(a)), ax.v, Math.sin(a)), n = mul(add(mul(ax.u, -Math.sin(a)), ax.v, Math.cos(a)), s), P = prof.map(q => this.v(add(add(o, e, R + q[0]), ax.w, q[1]), n)); for (let k = 1; k < P.length - 1; k++) s > 0 ? this.tri(P[0], P[k + 1], P[k]) : this.tri(P[0], P[k], P[k + 1]) }
    })
  }
  // n things set round a circle: fn(place(out, round, along) -> point, axes, i, angle)
  around(o, ax, R, n, fn, a0 = 0, a1 = Math.PI * 2) { for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i + .5) / n, e = add(mul(ax.u, Math.cos(a)), ax.v, Math.sin(a)), t = add(mul(ax.u, -Math.sin(a)), ax.v, Math.cos(a)); fn((r, s, w) => add(add(add(o, e, R + r), t, s), ax.w, w), { e, t, w: ax.w }, i, a) } }
  // Turned shapes. prof: [radius, height]; flutes cut into anything between lo and hi.
  turn(o, prof, { sides = 28, flutes = 0, up = [0, 1, 0], deep = .07 } = {}) {
    const u = Math.abs(up[1]) > .9 ? [1, 0, 0] : norm(cross([0, 1, 0], up)), w = cross(u, up); if (flutes) sides = flutes * 4
    for (let i = 0; i < prof.length - 1; i++) { const [r0, y0, f0 = 0] = prof[i], [r1, y1] = prof[i + 1], dy = y1 - y0, dr = r1 - r0, l = Math.hypot(dy, dr) || 1, nv = f0 ? Math.max(1, Math.round(Math.abs(dy) / this.step(add(o, up, y0)))) : 1, b = this.count
      for (let j = 0; j <= nv; j++) for (let k = 0; k <= sides; k++) { const a = k / sides * Math.PI * 2, e = add(mul(u, Math.cos(a)), w, Math.sin(a)), t = add(mul(u, -Math.sin(a)), w, Math.cos(a)), g = f0 && flutes ? 1 - deep * (.5 - .5 * Math.cos(a * flutes)) : 1, sl = f0 && flutes ? deep * .5 * flutes * Math.sin(a * flutes) : 0; this.v(add(add(o, up, y0 + dy * j / nv), e, (r0 + dr * j / nv) * g), norm(add(add(mul(e, dy / l), t, sl * dy / l), up, -dr / l))) }
      for (let j = 0; j < nv; j++) for (let k = 0; k < sides; k++) { const A = b + j * (sides + 1) + k, B = A + 1, C = A + sides + 1, D = C + 1; dy >= 0 ? (this.tri(A, D, B), this.tri(A, C, D)) : (this.tri(A, D, B), this.tri(A, C, D)) } }
  }
  column(o, h, r, flutes = 14) { const s = r * 1.32; this.block(add(o, [0, r * .22, 0]), [s, 0, 0], [0, r * .22, 0], [0, 0, s], .05); this.turn(add(o, [0, r * .44, 0]), [[r * 1.25, 0], [r * 1.25, r * .18], [r * 1.02, r * .34], [r, r * .42, 1], [r * .86, h - r * 1.3], [r * .92, h - r * 1.25], [r * 1.2, h - r * .86], [r * 1.2, h - r * .8]], { flutes }); this.block(add(o, [0, h - r * .18, 0]), [s, 0, 0], [0, r * .18, 0], [0, 0, s], .05) }
  steps(x0, x1, y, z, n, rise, run, down = true) { for (let i = 0; i < n; i++) this.box(x0, x1, y + (i + 1) * rise - (down ? (i + 1) * rise + 1.5 : rise), y + (i + 1) * rise, z - (i + 1) * run, z - i * run, .035, 'y-z-') }
  // A tapering tube through points, frame carried along; rib gives bark or cable.
  tube(pts, rad, sides, rib = 0) {
    const n = pts.length; let s = null, prev = null; for (let i = 0; i < n; i++) { const d = norm(sub(pts[Math.min(n - 1, i + 1)], pts[Math.max(0, i - 1)])); if (!s) s = norm(cross(Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0], d)); s = norm(sub(s, mul(d, dot(s, d)))); const t = cross(d, s), ring = [], r = Array.isArray(rad) ? rad[i] : rad
      for (let j = 0; j <= sides; j++) { const a = j / sides * Math.PI * 2, e = 1 + (rib ? rib * Math.sin(a * 5 + i * .7) + rib * .6 * Math.sin(a * 9 - i * .5) : 0), q = add(mul(s, Math.cos(a)), t, Math.sin(a)); ring.push(this.v(add(pts[i], q, r * e), q)) } if (prev) for (let j = 0; j < sides; j++) { this.tri(prev[j], prev[j + 1], ring[j + 1]); this.tri(prev[j], ring[j + 1], ring[j]) } prev = ring }
  }
  sheet(fn, nu, nv) { const e = 1e-3, b = this.count; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv, A = sub(fn(Math.min(1, u + e), v), fn(Math.max(0, u - e), v)), B = sub(fn(u, Math.min(1, v + e)), fn(u, Math.max(0, v - e))); this.v(fn(u, v), norm(cross(A, B))) } for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = b + j * (nu + 1) + i, c = a + nu + 1; this.tri(a, a + 1, c + 1); this.tri(a, c + 1, c) } }
  // A picture frame: a moulding [out from the opening, towards you] run round w x h with true mitres.
  frame(o, r, up, w, h, prof, z0 = 0) {
    const n = cross(r, up), P = (i, [q, d]) => { const s = [[-1, -1], [1, -1], [1, 1], [-1, 1]][i % 4]; return add(add(add(o, r, s[0] * (w / 2 + q)), up, s[1] * (h / 2 + q)), n, d + z0) }; let ar = 0; prof.forEach((p, i) => { const q = prof[(i + 1) % prof.length]; ar += p[0] * q[1] - q[0] * p[1] }); if (ar < 0) prof = [...prof].reverse()
    for (let k = 0; k < 4; k++) { const out = [mul(up, -1), r, up, mul(r, -1)][k]; prof.forEach((p, i) => { const q = prof[(i + 1) % prof.length], dq = q[0] - p[0], dd = q[1] - p[1], l = Math.hypot(dq, dd); if (l < 1e-5) return; this.quad(P(k, p), P(k + 1, p), P(k + 1, q), P(k, q), norm(add(mul(out, dd / l), n, -dq / l)), undefined, 1) }) }
  }
}

// Branches that are smaller copies of the branch they grew from. `pull` bends every one of them towards a shape, so a wood can grow into a ring.
export function grow(g, { at = [0, 0, 0], dir = [0, 1, 0], L = 24, R = 2, depth = 6, spread = .6, seed = 1, pull = null, roots = 0, rib = .08, sides = 11 }) {
  const r = rng(seed), tips = [], turn = (d, a, b) => { const s = norm(cross(Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0], d)), t = cross(d, s); return norm(add(mul(d, Math.cos(a)), add(mul(s, Math.cos(b)), t, Math.sin(b)), Math.sin(a))) }
  const go = (p, d, l, w, lv) => {
    const n = lv < 2 ? 7 : lv < 4 ? 4 : 2, pts = [p], rad = [lv ? w : w * 1.5]; let q = p, e = d; for (let i = 1; i <= n; i++) { e = norm(add(e, [(r() - .5) * .34, .04, (r() - .5) * .34])); if (pull) e = pull(q, e, lv); q = add(q, e, l / n); pts.push(q); rad.push(mix(w, w * .64, i / n)) }
    g.tube(pts, rad, Math.max(4, sides - lv * 2), lv < 2 ? rib : 0); if (lv >= depth - 2) tips.push([...q, l * .6]); if (lv >= depth) return; const k = lv < 2 ? 3 : r() < .35 ? 3 : 2, a0 = r() * 6.28; for (let i = 0; i < k; i++) go(q, turn(e, spread * (.5 + r() * .8), a0 + i * 6.283 / k + (r() - .5) * .7), l * (.62 + r() * .2), w * .62 * (k === 3 ? .68 : .76), lv + 1)
  }; go(at, dir, L, R, 0)
  for (let i = 0; i < roots; i++) { const a = i / roots * 6.283 + r() * .6, l = R * (3 + r() * 3.2), pts = [], rad = []; for (let j = 0; j <= 7; j++) { const t = j / 7, w = Math.sin(t * 5 + a) * R * .4 * t; pts.push(add(at, [Math.cos(a) * l * t - Math.sin(a) * w, R * 1.9 * (1 - t) ** 2.2 - .9 * t, Math.sin(a) * l * t + Math.cos(a) * w])); rad.push(R * mix(.6, .08, t)) } g.tube(pts, rad, 8, .06) } return tips
}
