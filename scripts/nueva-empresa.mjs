// Uso: node scripts/nueva-empresa.mjs <slug> "<Nombre visible>" <contraseña> [sesiónActual]
// Ejemplo: node scripts/nueva-empresa.mjs tyrsonoil "Tyrsonoil" Tyrson.Claude83 1
import { readFileSync, writeFileSync } from 'node:fs';
import { hashPassword } from '../lib/auth.js';
const [slug, empresa, pass, actual = '1'] = process.argv.slice(2);
if (!slug || !empresa || !pass) { console.error('Faltan datos. Uso: node scripts/nueva-empresa.mjs <slug> "<Nombre>" <contraseña> [sesión]'); process.exit(1); }
const file = new URL('../data/accesos.js', import.meta.url);
let src = readFileSync(file, 'utf8');
if (src.includes(`slug: '${slug}'`)) { console.error(`Ya existe una empresa con slug "${slug}".`); process.exit(1); }
const entry = `  {\n    slug: '${slug}',\n    empresa: '${empresa.replace(/'/g, "\\'")}',\n    hash: '${await hashPassword(pass)}',\n    activo: true,\n    sesionActual: ${Number(actual)},\n    fechas: [],\n  },\n];`;
src = src.replace(/\n\];\s*$/, '\n' + entry + '\n');
writeFileSync(file, src);
console.log(`Añadida "${empresa}". Contraseña: ${pass}. Sube el cambio a GitHub para publicarlo.`);
