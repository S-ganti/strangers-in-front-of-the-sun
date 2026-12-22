import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'
import { chromium } from '../node_modules/playwright-core/index.mjs'
export const root = path.dirname(path.dirname(fileURLToPath(import.meta.url))), site = path.join(root, 'docs'), shots = path.join(root, 'test/shots'); fs.mkdirSync(shots, { recursive: true })
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff': 'font/woff', '.bin': 'application/octet-stream' }
export async function start({ w = 1920, h = 1080, url, ...ctx } = {}) {
  const server = http.createServer((q, r) => { const f = path.join(site, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(site) || !fs.existsSync(f)) { r.writeHead(404); return r.end() } r.setHeader('Content-Type', types[path.extname(f)] ?? 'text/plain'); fs.createReadStream(f).pipe(r) }); await new Promise(k => server.listen(0, '127.0.0.1', k))
  const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11', '--autoplay-policy=no-user-gesture-required'] }), context = await browser.newContext({ viewport: { width: w, height: h }, ...ctx }), page = await context.newPage(), errors = []
  page.on('pageerror', e => errors.push('pageerror ' + e.message)); page.on('console', m => { if (['error', 'warning'].includes(m.type())) errors.push(m.type() + ' ' + m.text().slice(0, 1200)) }); page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()) })
  const base = url ?? `http://127.0.0.1:${server.address().port}/`; return { page, errors, base, stop: async () => { await browser.close(); server.close() }, shot: n => page.screenshot({ path: path.join(shots, n + '.jpg'), quality: 88, type: 'jpeg' }) }
}
