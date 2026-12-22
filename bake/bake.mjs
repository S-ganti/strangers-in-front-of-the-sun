// node bake/bake.mjs [samples] [hall]  ->  docs/data/light{n}.bin.gz + src/charts.json
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import zlib from 'node:zlib'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url'
import { HALLS, MATERIALS } from '../src/plan.js'
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url))), tmp = process.env.BAKE_TMP ?? path.join(os.tmpdir(), 'strangers-bake'); fs.mkdirSync(tmp, { recursive: true })
const zig = process.env.ZIG ?? path.join(root, '../tmp/ziglib/ziglang/zig.exe'), oidn = process.env.OIDN ?? 'oidnDenoise'
const exe = path.join(tmp, 'bake.exe'); if (!fs.existsSync(exe) || fs.statSync(exe).mtimeMs < fs.statSync(path.join(root, 'bake/bake.cpp')).mtimeMs) execFileSync(zig, ['c++', '-std=c++20', '-O3', '-ffast-math', '-w', '-march=native', path.join(root, 'bake/bake.cpp'), '-o', exe], { stdio: 'inherit' })
const spp = +(process.argv[2] ?? 256), only = process.argv[3], len = v => Math.hypot(...v), mats = Object.keys(MATERIALS)
const chartFile = path.join(root, 'src/charts.json'), all = fs.existsSync(chartFile) ? JSON.parse(fs.readFileSync(chartFile)) : []
export function lampTris(l) {
  const add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), sub = (a, b) => a.map((v, i) => v - b[i]), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
  if (l.shape === 'rect') {
    const c = l.c, p = [add(add(c, l.u, -1), l.v, -1), add(add(c, l.u), l.v, -1), add(add(c, l.u), l.v), add(add(c, l.u, -1), l.v)]; let q = [[p[0], p[1], p[2]], [p[0], p[2], p[3]]]
    const n = cross(l.u, l.v), flip = l.down ? n[1] > 0 : l.inward ? n[0] * c[0] + n[1] * (c[1] - 3.6) > 0 : false; if (flip) q = q.map(t => [t[0], t[2], t[1]]); return q.map(t => [t[0], sub(t[1], t[0]), sub(t[2], t[0])])
  }
  const n = l.n, u = l.u ?? (Math.abs(n[1]) > .9 ? [1, 0, 0] : cross([0, 1, 0], n)), v = [0, 1, 0]; let ring = []
  if (l.shape === 'disc') for (let i = 0; i < 64; i++) { const a = i / 64 * 2 * Math.PI; ring.push(add(add(l.c, u, l.r * Math.cos(a)), v, l.r * Math.sin(a))) }
  else { const r = l.w / 2, y = l.h - r; ring.push(add(l.c, u, -r), add(l.c, u, r)); for (let i = 0; i <= 20; i++) { const a = i / 20 * Math.PI; ring.push(add(add(l.c, u, r * Math.cos(a)), v, y + r * Math.sin(a))) } }
  ring = ring.map(p => [p[0], Math.max(p[1], .02), p[2]]); const c = l.shape === 'disc' ? l.c : add(l.c, v, l.h / 2), out = []
  for (let i = 0; i < ring.length; i++) { const a = ring[i], b = ring[(i + 1) % ring.length], e1 = sub(a, c), e2 = sub(b, c), k = cross(e1, e2); if (len(k) < 1e-6) continue; const f = k[0] * n[0] + k[1] * n[1] + k[2] * n[2] > 0; out.push([c, f ? e1 : e2, f ? e2 : e1]) }
  return out
}
for (const [hi, h] of HALLS.entries()) {
  if (only !== undefined && +only !== hi) continue
  // One chart per patch, shelf-packed. Texel centres sit on the patch edges, so charts need no gutters.
  const ch = h.patches.map((p, i) => ({ i, w: Math.max(2, Math.ceil(len(p.u) * p.d) + 1), h: Math.max(2, Math.ceil(len(p.v) * p.d) + 1) })), area = ch.reduce((a, c) => a + c.w * c.h, 0)
  const W = Math.max(256, Math.ceil(Math.max(Math.sqrt(area) * 1.05, ...ch.map(c => c.w)) / 32) * 32); let x = 0, y = 0, row = 0
  for (const c of [...ch].sort((a, b) => b.h - a.h || b.w - a.w)) { if (x + c.w > W) { x = 0; y += row; row = 0 } c.x = x; c.y = y; x += c.w; row = Math.max(row, c.h) } const H = Math.ceil((y + row) / 4) * 4
  const f = [], i32 = v => { const b = Buffer.alloc(4); b.writeInt32LE(v); f.push(b) }, f32 = a => { const b = Buffer.alloc(a.length * 4); a.forEach((v, i) => b.writeFloatLE(v, i * 4)); f.push(b) }, lamps = h.lights.flatMap(l => lampTris(l).map(t => [...t, l.emit]))
  ;[W, H, mats.length, h.patches.length, lamps.length, h.sun ? 1 : 0].forEach(i32); f32(h.sky); f32(h.sun?.dir ?? [0, 1, 0]); f32(h.sun?.col ?? [0, 0, 0]); mats.forEach(m => f32(MATERIALS[m]))
  h.patches.forEach((p, i) => { if (!(p.mat in MATERIALS)) throw p.mat; f32(p.o); f32(p.u); f32(p.v);[mats.indexOf(p.mat), ch[i].x, ch[i].y, ch[i].w, ch[i].h].forEach(i32) }); lamps.forEach(l => l.forEach(f32))
  const s = path.join(tmp, `s${hi}.bin`), raw = path.join(tmp, `r${hi}.pfm`), den = path.join(tmp, `d${hi}.pfm`); fs.writeFileSync(s, Buffer.concat(f))
  process.stdout.write(h.name + ': ' + execFileSync(exe, [s, raw, String(spp)]))
  execFileSync(oidn, ['-f', 'RTLightmap', '--hdr', raw, '-o', den], { stdio: 'pipe' })
  const b = fs.readFileSync(den); let at = 0; for (let n = 0; n < 3; at++) if (b[at] === 10) n++
  const px = new Float32Array(b.buffer.slice(b.byteOffset + at, b.byteOffset + at + W * H * 12)), out = new Uint32Array(W * H)
  for (let i = 0; i < W * H; i++) { // shared-exponent RGB9E5
    const r = Math.max(0, px[i * 3]), g = Math.max(0, px[i * 3 + 1]), bl = Math.max(0, px[i * 3 + 2]), m = Math.max(r, g, bl, 1e-6); let e = Math.max(-16, Math.floor(Math.log2(m))) + 16, d = 2 ** (e - 24); if (Math.round(m / d) >= 512) { e++; d *= 2 }
    out[i] = (Math.round(r / d) | Math.round(g / d) << 9 | Math.round(bl / d) << 18 | e << 27) >>> 0 }
  const gz = zlib.gzipSync(Buffer.from(out.buffer), { level: 9 }); fs.writeFileSync(path.join(root, `docs/data/light${hi}.bin`), gz)
  all[hi] = { W, H, c: ch.map(c => [c.x, c.y, c.w, c.h]) }; console.log(`  ${(gz.length / 1e6).toFixed(2)} MB`)
}
fs.writeFileSync(chartFile, JSON.stringify(all))
