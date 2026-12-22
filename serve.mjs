// Shows the exhibition on this computer only: node serve.mjs [port] [open]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { spawn } from 'node:child_process'
const site = path.join(path.dirname(fileURLToPath(import.meta.url)), 'docs'), port = +(process.argv[2] ?? 4180), url = `http://localhost:${port}/`
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff': 'font/woff', '.bin': 'application/octet-stream' }
const show = () => process.argv[3] === 'open' && spawn('cmd', ['/c', 'start', '', url], { stdio: 'ignore' })
http.createServer((q, r) => {
  let f; try { f = path.join(site, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')) } catch { r.writeHead(400); return r.end() }
  if (!f.startsWith(site + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); return r.end() }
  r.writeHead(200, { 'Content-Type': types[path.extname(f)] ?? 'text/plain', 'Cache-Control': 'no-cache' }); fs.createReadStream(f).pipe(r)
}).on('error', e => { if (e.code === 'EADDRINUSE') { console.log('Already open at ' + url); show() } else throw e }).listen(port, '127.0.0.1', () => { console.log('Open ' + url + '   (close this window to stop)'); show() })
