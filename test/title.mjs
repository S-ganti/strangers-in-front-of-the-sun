import { start } from './serve.mjs'
const s = await start({ w: 1600, h: 900 }), p = s.page; await p.goto(s.base + '?idle=off&scale=1'); await p.waitForFunction(() => __w.W.rooms.length === 11 && __w.W.rooms.every(r => r?.done)); await p.waitForTimeout(1500); await s.shot('title'); await p.click('#go'); await p.waitForTimeout(1200); await s.shot('begin'); await s.stop()
