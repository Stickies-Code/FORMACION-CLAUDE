// Contenido del temario. Para publicar un PDF nuevo: súbelo a /material y pon su ruta en "pdf".
export const CURSO = {
  titulo: 'Formación Claude para empresas',
  horas: 10,
  sesiones: [
    {
      n: 1, titulo: 'Arrancar con Claude', duracion: '2 h 30 min',
      resumen: 'Qué es Claude y qué puede hacer por tu empresa, qué plan elegir, cómo pedirle las cosas y, sobre todo, cómo comprobar lo que te contesta.',
      temas: ['Qué es Claude, sus modelos y dónde se usa', 'Planes y precios para una persona, un equipo o toda la empresa', 'Los 5 fallos típicos de Claude y las 6 comprobaciones', 'Enseñarle a decir «no lo sé»', 'Crear la cuenta e instalar las apps', 'El método de las 5 piezas para pedirle las cosas'],
      llevas: 'Tu cuenta lista, las apps instaladas y 5 tareas reales resueltas.',
      pdf: '/material/sesion-1-arrancar-con-claude.pdf', ejercicios: '/material/ejercicios-sesion-1.zip', nEjercicios: 2,
    },
    {
      n: 2, titulo: 'Claude como mano derecha', duracion: '2 h 30 min',
      resumen: 'Organiza tu empresa dentro de Claude, saca documentos y análisis listos para usar, encuentra los errores de tus Excel y vigila a la competencia.',
      temas: ['Proyectos y memoria: una carpeta por área', 'Documentos, presentaciones, hojas de cálculo y paneles', 'Analizar datos y detectar errores en Excel', 'Competencia y marketing: precios, webs y opiniones de clientes', 'Ofertas, contratos y documentos de RR. HH.'],
      llevas: 'Un proyecto por área, un Excel revisado y un informe de tu competencia.',
      pdf: '/material/sesion-2-claude-como-mano-derecha.pdf', ejercicios: '/material/ejercicios-sesion-2.zip', nEjercicios: 4,
    },
    {
      n: 3, titulo: 'Conectar, delegar y automatizar', duracion: '2 h 30 min',
      resumen: 'Claude deja de ser un chat: se conecta a tu correo y tus archivos, hace tareas largas solo en tu ordenador y repite trabajo cada semana sin que se lo pidas.',
      temas: ['Conectores: correo, calendario, archivos y CRM', 'Delegar tareas largas con Cowork', 'Encargar tareas desde el móvil', 'De la grabación de una reunión al acta', 'Skills y plugins', 'Tareas programadas: informes que llegan solos'],
      llevas: 'Tu correo conectado, una tarea delegada, una Skill propia y una tarea programada.',
      pdf: null, ejercicios: '/material/ejercicios-sesion-3.zip', nEjercicios: 4,
    },
    {
      n: 4, titulo: 'Diseño, fotos, vídeo y herramientas propias', duracion: '2 h 30 min',
      resumen: 'Diseña, crea fotos y vídeos de producto desde Claude y descubre cómo crear herramientas a medida para cada departamento, como un CRM propio.',
      temas: ['Claude Design y Skills de diseño', 'Fotos y vídeo con IA conectando Claude', 'Claude Code explicado para no programadores', 'GitHub, Supabase y Vercel sin tecnicismos', 'Webs organizadoras tipo CRM por departamento', 'Política de uso de IA y plan de 30 días'],
      llevas: 'Un diseño, una foto y un vídeo hechos, y el plan para extenderlo a tu equipo.',
      pdf: null, ejercicios: null, nEjercicios: 2,
    },
  ],
  anexo: { titulo: 'Chuleta de Claude', resumen: 'Los mejores pedidos por departamento, las 6 comprobaciones, la plantilla de política de uso de IA y el glosario.', pdf: null },
};
