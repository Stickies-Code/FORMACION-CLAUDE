import { findByPassword, makeToken, COOKIE } from '../lib/auth.js';

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return Object.fromEntries(new URLSearchParams(req.body));
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks).toString();
  try { return JSON.parse(raw); } catch { return Object.fromEntries(new URLSearchParams(raw)); }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.statusCode = 405; return res.end('Método no permitido'); }
  const body = await readBody(req);
  const acceso = await findByPassword(String(body.password || ''));
  if (!acceso) {
    await new Promise((r) => setTimeout(r, 600)); // frena intentos repetidos
    res.statusCode = 303; res.setHeader('Location', '/acceso?error=1'); return res.end();
  }
  const token = await makeToken(acceso.slug);
  res.setHeader('Set-Cookie', `${COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${60 * 60 * 24 * 90}`);
  res.statusCode = 303; res.setHeader('Location', '/'); res.end();
}
