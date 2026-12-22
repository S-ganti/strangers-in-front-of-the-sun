// How sharp the picture is allowed to stay, and the real frame rate, with nothing forced. Run it alone.
import { start } from './serve.mjs'
const s = await start({ w: 1920, h: 1080 }), p = s.page; await p.goto(s.base + '?idle=off')
const look = async n => console.log(n.padEnd(24), await p.evaluate(async () => { const t = []; let l = performance.now(); const a = l; while (l - a < 1500) { await new Promise(r => requestAnimationFrame(r)); const n = performance.now(); t.push(n - l); l = n } t.sort((a, b) => a - b); return `sharpness ${__w.S.scale.toFixed(2)}   ${(1000 * t.length / (l - a)).toFixed(0)} frames a second   middle ${t[t.length >> 1].toFixed(1)} ms   slow ${t[t.length * .95 | 0].toFixed(1)} ms   rooms ${__w.W.rooms.filter(r => r?.done).length}` }))
await look('while loading'); await p.waitForFunction(() => __w.W.rooms.length === 11 && __w.W.rooms.every(r => r?.done)); await look('just loaded'); await p.waitForTimeout(4000); await look('4 s later'); await p.click('#go')
for (const i of [0, 2, 6]) { await p.locator('nav button').nth(i).click(); await p.waitForFunction(i => __w.S.here === i && !__w.S.busy, i); await p.waitForTimeout(2000); await look('room ' + i) }
await s.stop()
