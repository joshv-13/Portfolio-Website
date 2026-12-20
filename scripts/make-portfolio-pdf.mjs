// Prints /portfolio-print from the built site (out/) to public/Portfolio_JoshVisser.pdf.
// Run with `npm run pdf`, which builds first. Needs Google Chrome; set CHROME to its path
// if it is not in the default macOS location.
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const OUT = path.join(ROOT, 'out')
const BASE = '/Portfolio-Website'
const PDF = 'Portfolio_JoshVisser.pdf'
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.json': 'application/json' }

if (!fs.existsSync(path.join(OUT, 'portfolio-print', 'index.html'))) {
  console.error('Build the site first (npm run build).')
  process.exit(1)
}

// Minimal static server for out/, mounted at the site's base path.
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  if (!p.startsWith(BASE)) return res.writeHead(404).end()
  p = path.join(OUT, p.slice(BASE.length))
  if (!p.startsWith(OUT)) return res.writeHead(403).end()
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html')
  if (!fs.existsSync(p)) return res.writeHead(404).end()
  res.writeHead(200, { 'content-type': types[path.extname(p)] ?? 'application/octet-stream' })
  fs.createReadStream(p).pipe(res)
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const url = `http://127.0.0.1:${server.address().port}${BASE}/portfolio-print/`

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'pdf-chrome-'))
const target = path.join(ROOT, 'public', PDF)
// Chrome runs asynchronously so this process can keep serving its requests.
const status = await new Promise((resolve) => {
  const chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--no-first-run', `--user-data-dir=${profile}`,
  '--no-pdf-header-footer', '--virtual-time-budget=15000', `--print-to-pdf=${target}`, url,
  ], { stdio: ['ignore', 'ignore', 'ignore'] })
  const timer = setTimeout(() => chrome.kill(), 120_000)
  chrome.on('exit', (code) => { clearTimeout(timer); resolve(code) })
})
server.close()
fs.rmSync(profile, { recursive: true, force: true })

if (status !== 0 || !fs.existsSync(target)) {
  console.error('Chrome could not print the PDF.')
  process.exit(1)
}
fs.copyFileSync(target, path.join(OUT, PDF))
console.log(`Wrote public/${PDF} (${(fs.statSync(target).size / 1e6).toFixed(1)} MB)`)
