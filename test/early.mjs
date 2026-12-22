// Pressing "Walk in", or a photograph, before the hall has loaded: the title is there at once and the press is kept.
import { start } from './serve.mjs'
let bad = 0; const ok = (n, v, x = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'FAIL', n, x) }
for (const [w, h, b, want] of [[1600, 900, '#go', 'walk'], [1600, 900, '#shot', 'photo'], [390, 844, '#go', 'walk']]) {
  const s = await start({ w, h }), p = s.page; await p.goto(s.base + '?idle=off', { waitUntil: 'commit' }); await p.waitForSelector(b, { state: 'visible' }); await p.waitForTimeout(350)
  const before = await p.evaluate(b => ({ ready: document.body.classList.contains('ready'), t: Math.round(performance.now()), o: +getComputedStyle(document.querySelector('#intro')).opacity, text: document.querySelector('#now').innerText.trim().slice(0, 40), b: document.querySelector(b).innerText }), b)
  if (w > 400 && b === '#go') await p.screenshot({ path: 'test/shots/early.jpg', type: 'jpeg', quality: 85 })
  await p.click(b, { timeout: 5000 }); await p.waitForFunction(() => window.__w && __w.S.mode !== 'title', null, { timeout: 30000 }).catch(() => {}); await p.waitForTimeout(want === 'photo' ? 3500 : 1200)
  const after = await p.evaluate(() => ({ mode: __w.S.mode, fly: !!__w.S.fly, wait: document.body.classList.contains('wait'), ready: document.body.classList.contains('ready') }))
  ok(`${w} ${b}: pressed early and kept`, !before.ready && after.mode !== 'title' && !after.wait && after.ready && (want !== 'photo' || after.fly), JSON.stringify({ before, after })); await s.stop() }
console.log(bad ? `${bad} FAILED` : 'passed')
