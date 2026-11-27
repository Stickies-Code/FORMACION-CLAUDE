import { COOKIE } from '../lib/auth.js';

export default function handler(req, res) {
  res.setHeader('Set-Cookie', `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`);
  res.statusCode = 303; res.setHeader('Location', '/acceso'); res.end();
}
