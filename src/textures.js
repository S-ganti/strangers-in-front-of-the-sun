// Noise that repeats without a seam, computed when the page opens.
import * as T from 'three'
export function noiseTexture(n = 512) {   // tileable, four independent channels, five octaves
  const a = new Uint8Array(n * n * 4); let s = 1234567; const R = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  for (let c = 0; c < 4; c++) { const f = new Float32Array(n * n); let amp = .5; for (const g of [8, 16, 32, 64, 128]) { const q = Float32Array.from({ length: g * g }, R), fx = new Float32Array(n), ix = new Uint16Array(n), jx = new Uint16Array(n); for (let x = 0; x < n; x++) { const u = x / n * g; ix[x] = u | 0; jx[x] = (ix[x] + 1) % g; const t = u - ix[x]; fx[x] = t * t * (3 - 2 * t) } for (let y = 0; y < n; y++) { const j = ix[y] * g, k = jx[y] * g, w = fx[y]; for (let x = 0; x < n; x++) { const A = q[j + ix[x]], B = q[j + jx[x]], C = q[k + ix[x]], D = q[k + jx[x]]; f[y * n + x] += amp * ((A + (B - A) * fx[x]) * (1 - w) + (C + (D - C) * fx[x]) * w) } } amp *= .52 } let lo = 9, hi = -9; for (const v of f) { if (v < lo) lo = v; if (v > hi) hi = v } for (let k = 0; k < n * n; k++) a[k * 4 + c] = (f[k] - lo) / (hi - lo) * 255 }
  const t = new T.DataTexture(a, n, n, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t
}
