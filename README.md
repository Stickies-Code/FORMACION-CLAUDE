# Formación Claude · flu–o

Web privada de la formación de Claude. Cada empresa o grupo entra con su propia contraseña y ve el temario, su progreso y el material (PDFs y ejercicios).

## Probar en local
`npm run dev` → http://localhost:3000

## Añadir una empresa
`node scripts/nueva-empresa.mjs <slug> "<Nombre>" <contraseña> [sesiónActual]` y subir el cambio a GitHub.
- Avanzar de sesión: cambia `sesionActual` en `data/accesos.js`.
- Quitar acceso: `activo: false`.
- Fechas (opcional): `fechas: ['2026-12-02', '2026-12-09', ...]`.

## Publicar material
Sube el PDF a `material/` y pon su ruta en `curso.js` (campo `pdf`).

## Seguridad
Todo pasa por `middleware.js`: sin contraseña no se ve ninguna página ni ningún archivo. Configura en Vercel la variable `SESSION_SECRET` con un texto largo aleatorio. El repositorio debe ser **privado**.
