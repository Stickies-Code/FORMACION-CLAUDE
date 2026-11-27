// Vercel Routing Middleware: todo es privado salvo la página de acceso y sus recursos.
import { readCookie, verifyToken } from './lib/auth.js';

export const config = {
  matcher: ['/((?!acceso|api/login|fonts/|assets/|styles.css|favicon).*)'],
};

export default async function middleware(request) {
  const acceso = await verifyToken(readCookie(request.headers.get('cookie')));
  if (acceso) return; // sigue a la página o al archivo pedido
  const url = new URL(request.url);
  if (url.pathname.startsWith('/api/')) {
    return new Response(JSON.stringify({ error: 'no-autorizado' }), { status: 401, headers: { 'content-type': 'application/json' } });
  }
  return Response.redirect(new URL('/acceso', request.url), 307);
}
