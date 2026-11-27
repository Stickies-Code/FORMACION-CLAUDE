// Servidor local que imita Vercel (middleware + /api + archivos estáticos). Uso: npm run dev → http://localhost:3000
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import middleware, { config } from '../middleware.js';
const root = new URL('..', import.meta.url).pathname;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.zip': 'application/zip', '.json': 'application/json' };
const matcher = new RegExp('^' + config.matcher[0].replace('/((?!', '/(?!(').replace(').*)', ')).*') + '$');
http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost:3000');
  if (matcher.test(url.pathname)) {
    const r = await middleware(new Request(url, { headers: req.headers }));
    if (r) { res.writeHead(r.status, Object.fromEntries(r.headers)); return res.end(await r.text()); }
  }
  if (url.pathname.startsWith('/api/')) {
    const mod = await import(join(root, url.pathname + '.js'));
    res.status = (c) => { res.statusCode = c; return res; };
    return mod.default(req, res);
  }
  let p = normalize(url.pathname === '/' ? '/index.html' : url.pathname);
  if (!extname(p)) p += '.html';
  try { await stat(join(root, p)); res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' }); res.end(await readFile(join(root, p))); }
  catch { res.writeHead(404); res.end('No encontrado'); }
}).listen(3000, () => console.log('http://localhost:3000'));
