// node test/look.mjs title|h0|h1|h2|h3 ...   stills of the halls from chosen places
import { start } from './serve.mjs'
const VIEW = { h0: [[0, 3.5, 0, .02], [0, -9, .35, .06], [0, -27, -.35, .06], [0, -45, .4, .06]], h1: [[0, 4.4, 0, .05], [-3, -3, .2, .08], [4.5, -16, -.1, .08], [-4.5, -28, .1, .1], [3, -42, -.15, .08], [0, -57, 0, .1]], h2: [[0, 3.6, 0, .05], [0, -10, -.2, .08], [0, -31, .1, .08], [0, -53, -.15, .08], [0, -72, .15, .08], [0, -89, 0, .08]], h3: [[0, 3, 0, .04], [0, -8, 0, .08], [2, -26, .05, .03]] }
const s = await start({ w: +(process.env.W ?? 1600), h: +(process.env.H ?? 900) }), { page } = s; await page.goto(s.base + '?idle=off&scale=1'); await page.waitForFunction(() => window.__s?.S.mode === 'title' || document.body.classList.contains('plain'), null, { timeout: 60000 }); await page.waitForTimeout(2600)
for (const a of process.argv.slice(2)) {
  if (a === 'title') { await s.shot('title'); continue }
  const i = +a[1]; await page.evaluate(async i => { document.body.classList.remove('title'); __s.S.mode = 'walk'; await __s.enterHall(i); __s.S.veil = 0; document.querySelector('#chapter').style.display = 'none' }, i)
  for (const [k, v] of VIEW[a].entries()) { await page.evaluate(v => { __s.place(...v); __s.S.veil = 0; __s.S.near = 0 }, v); await page.waitForTimeout(500); await s.shot(`${a}-${k}`) }
}
console.log([...new Set(s.errors)].join('\n') || 'no errors', await page.evaluate(() => JSON.stringify({ fps: __s.S.fps, scale: __s.S.scale }))); await s.stop()
