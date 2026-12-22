// The title on a desk and a phone, the menu of guided walks, and every control of a walk. node test/walks.mjs desk|phone
import { start } from './serve.mjs'
const phone = process.argv[2] === 'phone', s = await start(phone ? { w: 390, h: 844, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : { w: 1600, h: 900 }), p = s.page, N = phone ? 'p' : 'd', bad = []
const ok = (n, v, x = '') => { console.log(v ? 'ok  ' : 'FAIL', n, x); if (!v) bad.push(n) }, hit = q => phone ? p.tap(q) : p.click(q), st = f => p.evaluate(f), till = (f, ms = 30000) => p.waitForFunction(f, null, { timeout: ms }).then(() => true, () => false)
await p.goto(s.base + '?idle=off&scale=' + (phone ? .75 : 1)); await p.waitForFunction(() => __w.W.rooms.length === 11 && __w.W.rooms.every(r => r?.done)); await p.waitForTimeout(3500); await s.shot(N + 'title')
ok('title is thrown', await st(() => __w.W.title.uShow.value.x > .95 && getComputedStyle(document.querySelector('h1')).opacity < .05))
const over = await st(() => [...document.querySelectorAll('h1 span,#intro button,#now h2,#now .st,#shot img.on')].filter(e => { const r = e.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1 }).length); ok('nothing leaves the screen', !over, over)
await hit('#lead'); await p.waitForTimeout(900); await s.shot(N + 'walks'); ok('five walks', await st(() => document.querySelectorAll('#list button').length === 5))
if (!phone) { await p.keyboard.press('Escape'); ok('Escape closes the list', await st(() => !document.body.classList.contains('walks') && __w.S.mode === 'title')); await p.click('#lead') }
await hit('#list button:nth-child(2)'); ok('a walk begins', await till(() => __w.S.guided && __w.S.here === 10 && !__w.S.busy)); await p.waitForTimeout(2300); await s.shot(N + 'gather')
ok('it walks into the first room', await till(() => __w.S.here === 0)); ok('and stops at its photograph', await till(() => document.body.classList.contains('read'), 40000)); await p.waitForTimeout(700); await s.shot(N + 'stop')
await hit('#hold'); const a = await st(() => __w.S.at); await p.waitForTimeout(2500); ok('pause holds', await st(() => __w.S.hold && !!__w.S.fly) && a === await st(() => __w.S.at)); await hit('#hold'); ok('go on', await st(() => !__w.S.hold))
await hit('#next'); ok('next', await till(() => __w.S.at === 1 && __w.S.here === 1, 40000)); await p.waitForTimeout(600); await s.shot(N + 'red'); await hit('#prev'); ok('previous', await till(() => __w.S.at === 0 && __w.S.here === 0, 40000))
if (phone) { await hit('#stop') } else { await p.waitForTimeout(500); await p.keyboard.down('KeyW'); await p.waitForTimeout(400); await p.keyboard.up('KeyW') }
ok(phone ? 'End walk hands over' : 'W takes over', await till(() => !__w.S.touring && !document.body.classList.contains('guided'), 3000)); await p.waitForTimeout(1600); await s.shot(N + 'after')
const E = s.errors.filter(e => !e.includes('X3595')); ok('no errors', !E.length, E.slice(0, 3).join(' | ')); await s.stop(); process.exit(bad.length ? 1 : 0)
