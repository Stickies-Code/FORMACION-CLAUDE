// Autenticación sencilla por contraseña de empresa, válida en Node y en el Edge de Vercel.
import { ACCESOS, SALT } from '../data/accesos.js';

export const COOKIE = 'fc_sesion';
const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');

function secret() {
  const env = (typeof process !== 'undefined' && process.env && process.env.SESSION_SECRET) || '';
  return env || 'cambia-esto-en-vercel:' + SALT;
}

export async function sha256(text) {
  return hex(await crypto.subtle.digest('SHA-256', enc.encode(text)));
}

export async function hashPassword(password) {
  return sha256(SALT + ':' + password.trim());
}

async function hmac(value) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret()), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, enc.encode(value)));
}

export async function findByPassword(password) {
  if (!password) return null;
  const h = await hashPassword(password);
  return ACCESOS.find((a) => a.activo && a.hash === h) || null;
}

export async function makeToken(slug) {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 90; // 90 días
  const payload = `${slug}.${exp}`;
  return `${payload}.${await hmac(payload)}`;
}

export async function verifyToken(token) {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [slug, exp, sig] = parts;
  if (Number(exp) < Date.now()) return null;
  if ((await hmac(`${slug}.${exp}`)) !== sig) return null;
  return ACCESOS.find((a) => a.activo && a.slug === slug) || null;
}

export function readCookie(header, name = COOKIE) {
  if (!header) return null;
  for (const part of header.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return decodeURIComponent(v.join('='));
  }
  return null;
}

export function publicData(a) {
  return { empresa: a.empresa, sesionActual: a.sesionActual, fechas: a.fechas || [], formador: a.formador || 'Borja Cervera' };
}
