// Nobody walks through a photograph, the boat or the ring. node test/solid.mjs
import { start } from './serve.mjs'
const s = await start({ w: 640, h: 360 }), p = s.page; await p.goto(s.base + '?idle=off&scale=1'); await p.waitForFunction(() => document.body.classList.contains('ready') && __w.W.rooms.length === 11 && __w.W.rooms.every(r => r?.done), null, { timeout: 60000 })
const r = await p.evaluate(() => { const { S, W, T, world, ground } = __w, out = []; for (let i = 0; i < 10; i++) { S.here = i; for (const a of W.rooms[i].photos.filter(p => p.k)) { let open = 0; for (let t = -.4; t <= .41; t += .1) { const q = a.C.clone().addScaledVector(a.N, -.18); q.x += -a.N.z * a.w * t * -1; q.z += a.N.x * a.w * t * -1; q.y = 0; const w = world(i, q); w.y = 0; S.pos.copy(w); const g = ground(w); if (g !== null && g < .55) open++ } out.push([a.id, open]) } }
  S.here = 8; const b = world(8, new T.Vector3(-8.6, 0, -14.5)), g = ground(b); S.here = 10; const t = 41 * Math.PI / 180, legs = [-23.6, 23.6].map(x => ground(new T.Vector3(x * Math.cos(.257), 0, -24))); return { out, boat: g, legs } })
console.log(JSON.stringify(r)); await s.stop()
