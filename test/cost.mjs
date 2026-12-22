// node test/cost.mjs [worlds]   GPU milliseconds per frame at 1920x1080, whole and with each part taken away
import { start } from './serve.mjs'
const s = await start({ w: 1920, h: 1080 }), { page } = s
for (const i of (process.argv[2] ?? '0,1,2,3,4').split(',')) { await page.goto(s.base + `?idle=off&scale=1&world=${i}`); await page.waitForFunction(() => window.__s?.S.w && !__s.S.busy, null, { timeout: 60000 }); await page.waitForTimeout(700)
  console.log('world', i, await page.evaluate(() => { const E = __s.E(), q = E.q, gl = E.R.getContext(), px = new Uint8Array(4), cam = __s.cam; __s.S.freeze = true; __s.S.mode = 'walk'; __s.S.giant = 1; const t = f => { E.R.setRenderTarget(null); const run = n => { const a = performance.now(); for (let k = 0; k < n; k++) f(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return (performance.now() - a) / n }; run(3); return +run(10).toFixed(1) }
    const all = t(() => E.draw(cam)), o = { all }, P = E.p, pass = E.pass; for (const [n, l] of [['air', ['air']], ['blur', ['blur']], ['bloom', ['pick', 'down', 'up']], ['film', ['film']]]) { E.pass = function (m, ...a) { if (l.some(k => P[k] === m)) return; return pass.call(this, m, ...a) }; o['-' + n] = +(all - t(() => E.draw(cam))).toFixed(1) } E.pass = pass; for (const k of [1, .85, .75]) { __s.S.scale = k; __s.resize(); o['scale ' + k] = t(() => E.draw(cam)) } __s.S.scale = 1; __s.resize()
    return JSON.stringify(o) })) }
await s.stop()
