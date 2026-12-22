// What people read: title, entering a room, an open photograph, the menu. node test/ui.mjs desk|phone
import { start } from './serve.mjs'
const phone = process.argv[2] === 'phone', s = await start(phone ? { w: 390, h: 844, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : { w: 1600, h: 900 }), p = s.page, T = phone ? 'p' : 'd'
await p.goto(s.base + '?idle=off&scale=1'); await p.waitForFunction(() => document.body.classList.contains('ready') && __w.frames() > 3, null, { timeout: 40000 }); await p.waitForTimeout(900); await s.shot(T + '0')
await p.evaluate(() => __w.begin(false)); let n = 1
for (const i of phone ? [7, 8] : [1, 8, 5]) { await p.evaluate(i => __w.travel(i), i); await p.waitForTimeout(1600); await s.shot(T + n++) }
await p.evaluate(() => { const { S, W, approach } = __w; approach(W.rooms[S.here].photos[0]) }); await p.waitForTimeout(4500); await s.shot(T + n++)
await p.evaluate(() => { __w.leave() }); await p.waitForTimeout(2600); await p.evaluate(() => __w.menu(true)); await p.waitForTimeout(900); await s.shot(T + n++)
console.log([...new Set(s.errors)].join('\n').slice(0, 900) || 'no errors'); await s.stop()
