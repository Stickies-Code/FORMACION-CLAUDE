import { CURSO } from './curso.js';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ICON_DL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19.5h14"/></svg>';

function fecha(iso) {
  if (!iso) return '';
  return new Date(iso + 'T12:00:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
}

function render(me) {
  const actual = Math.min(Math.max(me.sesionActual || 1, 1), CURSO.sesiones.length);
  $('#empresa').textContent = me.empresa;
  $('#navEmpresa').textContent = `Formación Claude · ${me.empresa}`;
  $('#formador').textContent = me.formador;
  document.title = `Formación Claude · ${me.empresa} · flu–o`;
  $('#nEj').textContent = CURSO.sesiones.reduce((a, s) => a + s.nEjercicios, 0);

  const s = CURSO.sesiones[actual - 1];
  $('#progTitulo').textContent = `Estamos en la sesión ${actual}: ${s.titulo}`;
  $('#track').innerHTML = CURSO.sesiones.map((x, i) => {
    const st = x.n < actual ? 'done' : x.n === actual ? 'now' : '';
    const lab = x.n < actual ? 'Hecha' : x.n === actual ? 'Ahora' : 'Próximamente';
    const f = me.fechas[i] ? `<div class="dt">${esc(fecha(me.fechas[i]))}</div>` : `<div class="dt">${x.duracion}</div>`;
    return `<div class="tk ${st}"><div class="st">Sesión ${x.n} · ${lab}</div><h3>${esc(x.titulo)}</h3>${f}</div>`;
  }).join('');
  requestAnimationFrame(() => { $('#barra').style.width = `${((actual - 0.5) / CURSO.sesiones.length) * 100}%`; });

  $('#sesiones').innerHTML = CURSO.sesiones.map((x) => {
    const abierta = x.n <= actual;
    const cls = x.n === actual ? 'now' : abierta ? 'open' : '';
    const pdf = x.pdf && abierta
      ? `<a class="btn btn-green" href="${x.pdf}" download>${ICON_DL} Descargar PDF</a>`
      : `<span class="btn" aria-disabled="true">PDF disponible antes de la sesión</span>`;
    const ej = x.ejercicios && abierta ? `<a class="btn btn-ghost" href="${x.ejercicios}" download>${ICON_DL} Ejercicios (${x.nEjercicios})</a>` : '';
    return `<article class="ses ${cls} reveal"><div class="no">0${x.n}</div><div>
      <h3>${esc(x.titulo)}</h3>
      <div class="meta"><span class="tag ${x.n === actual ? 'g' : ''}">${x.n < actual ? 'Hecha' : x.n === actual ? 'Sesión actual' : 'Próxima'}</span><span class="tag">${x.duracion}</span><span class="tag">${x.nEjercicios} ejercicios</span></div>
      <p class="res">${esc(x.resumen)}</p>
      <ul>${x.temas.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <p class="llevas"><b>Te llevas:</b> ${esc(x.llevas)}</p>
      <div class="acts">${pdf}${ej}</div></div></article>`;
  }).join('') + `<article class="ses reveal"><div class="no" style="font-size:clamp(48px,6vw,84px)">+</div><div>
      <h3>${esc(CURSO.anexo.titulo)}</h3><div class="meta"><span class="tag">Anexo</span></div><p class="res">${esc(CURSO.anexo.resumen)}</p>
      <div class="acts">${CURSO.anexo.pdf ? `<a class="btn btn-green" href="${CURSO.anexo.pdf}" download>${ICON_DL} Descargar PDF</a>` : '<span class="btn" aria-disabled="true">Disponible al final de la formación</span>'}</div></div></article>`;

  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
}

fetch('/api/me', { credentials: 'same-origin' })
  .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
  .then(render)
  .catch(() => { location.href = '/acceso'; });
