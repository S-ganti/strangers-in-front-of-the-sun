// node bake/bake.mjs [rays] [room]   ->  docs/data/light{n}.bin : one RGBA8 per corner, colour x strength
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import zlib from 'node:zlib'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url'
import { makeRoom, ROOMS, lin } from '../src/rooms.js'; import { K } from '../src/kit.js'
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url))), tmp = process.env.BAKE_TMP ?? path.join(os.tmpdir(), 'strangers-bake'); fs.mkdirSync(tmp, { recursive: true }); fs.mkdirSync(path.join(root, 'docs/data'), { recursive: true })
const zig = process.env.ZIG ?? path.join(root, '../tmp/ziglib/ziglang/zig.exe'), src = path.join(root, 'bake/light.cpp'), exe = path.join(tmp, 'light.exe')
if (!fs.existsSync(exe) || fs.statSync(exe).mtimeMs < fs.statSync(src).mtimeMs) execFileSync(zig, ['c++', '-std=c++20', '-O3', '-ffast-math', '-w', '-march=native', src, '-o', exe], { stdio: 'inherit' })
const rays = process.argv[2] ?? '512', only = process.argv[3]
for (let i = 0; i < ROOMS; i++) {
  if (only !== undefined && !only.split(',').includes(String(i))) continue; const w = makeRoom(i), kits = [w.kit, ...w.moving.map(m => m.kit)], tri = [], mat = [], P = [], N = [], s = w.light
  for (const [n, k] of kits.entries()) { const at = n ? w.moving[n - 1].at : [0, 0, 0]
    for (let v = 0; v < k.p.length; v += 3) { P.push(k.p[v] + at[0], k.p[v + 1] + at[1], k.p[v + 2] + at[2]); N.push(k.n[v], k.n[v + 1], k.n[v + 2]) }
    for (const ix of k.cells.values()) for (let t = 0; t < ix.length; t += 3) { const [a, b, c] = [0, 1, 2].map(j => [0, 1, 2].map(q => k.p[ix[t + j] * 3 + q] + at[q])), al = k.c[ix[t] * 4] / 255, kind = Math.round(k.c[ix[t] * 4 + 1] / 32); tri.push(...a, b[0] - a[0], b[1] - a[1], b[2] - a[2], c[0] - a[0], c[1] - a[1], c[2] - a[2]); const g = kind === K.glow; mat.push(...(g ? [0, 0, 0] : w.stone.map(q => q * al)), ...(g ? w.glow.map(q => q * al * w.glowK) : [0, 0, 0])) } }
  const head = Buffer.alloc(8 + 72); head.writeInt32LE(tri.length / 9, 0); head.writeInt32LE(P.length / 3, 4);[...s.top, ...s.hor, ...s.halo, ...s.low, ...s.dir, ...s.sun].forEach((v, k) => head.writeFloatLE(v, 8 + k * 4))
  const a = path.join(tmp, `r${i}.bin`), b = path.join(tmp, `o${i}.bin`); fs.writeFileSync(a, Buffer.concat([head, ...[tri, mat, P, N].map(q => Buffer.from(new Float32Array(q).buffer))])); process.stdout.write(`${i}: ` + execFileSync(exe, [a, b, rays]))
  const o = fs.readFileSync(b), f = new Float32Array(o.buffer.slice(o.byteOffset, o.byteOffset + o.length)), D = new Uint8Array(f.length / 3 * 4), q = v => Math.max(0, Math.min(255, Math.round(v * 255)))
  for (let k = 0; k < f.length / 3; k++) { const c = [0, 1, 2].map(j => Math.max(0, f[k * 3 + j])), m = Math.max(...c, 1e-5); for (let j = 0; j < 3; j++) D[k * 4 + j] = q(Math.sqrt(c[j] / m)); D[k * 4 + 3] = q(Math.sqrt(m / 6)) }
  const pl = Buffer.alloc(D.length), n4 = D.length / 4; for (let k = 0; k < n4; k++) for (let j = 0; j < 4; j++) pl[j * n4 + k] = D[k * 4 + j]
  const gz = zlib.gzipSync(pl, { level: 9 }); fs.writeFileSync(path.join(root, `docs/data/light${i}.bin`), gz); console.log(`   ${(gz.length / 1e6).toFixed(2)} MB`)
}
