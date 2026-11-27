// Accesos a la formación: una entrada por empresa o grupo.
// Para añadir una empresa: node scripts/nueva-empresa.mjs <slug> "<Nombre visible>" <contraseña> [sesiónActual]
// Para quitar el acceso: pon activo: false.
// Solo se guarda la huella (hash) de la contraseña, nunca la contraseña.
export const SALT = 'formacion-claude-fluo';

export const ACCESOS = [
  {
    slug: 'criscolor',
    empresa: 'Criscolor',
    hash: 'c09f451a4e1d080408ce67da46dfd1f29cf7563f3f512b291e8ba63e73ff4176',
    activo: true,
    sesionActual: 1,
    fechas: [],
  },
  {
    slug: 'demo',
    empresa: 'tu empresa',
    hash: 'b3fa8eb6e3bb0393fc05723ede023f45b87c3774ad2cf8fcea6e35f30f790931',
    activo: true,
    sesionActual: 2,
    fechas: [],
  },
];
