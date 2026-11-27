import { readCookie, verifyToken, publicData } from '../lib/auth.js';

export default async function handler(req, res) {
  const acceso = await verifyToken(readCookie(req.headers.cookie));
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', 'no-store');
  if (!acceso) { res.statusCode = 401; return res.end(JSON.stringify({ error: 'no-autorizado' })); }
  res.end(JSON.stringify(publicData(acceso)));
}
