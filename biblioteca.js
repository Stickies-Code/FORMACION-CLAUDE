const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const state = { dep: '', tipo: '', q: '' };
let DATA = null;
let actual = null;

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const hl = (s) => esc(s).replace(/\[[^\]\n]{2,80}\]/g, (m) => `<mark>${m}</mark>`);

function filtrar() {
  const q = norm(state.q.trim());
  return DATA.prompts.filter((p) => (!state.dep || p.dep === state.dep) && (!state.tipo || p.tipo === state.tipo)
    && (!q || norm(`${p.titulo} ${p.resumen} ${p.dep} ${p.prompt}`).includes(q)));
}

function pintar() {
  const lista = filtrar();
  $('#count').textContent = `${lista.length} ${lista.length === 1 ? 'prompt' : 'prompts'}`;
  $('#grid').innerHTML = lista.length ? lista.map((p) => `
    <button class="pc" data-id="${p.id}">
      <span class="pc-top"><span class="tag g">${esc(p.dep)}</span><span class="tag">${esc(p.tipo)}</span></span>
      <h3>${esc(p.titulo)}</h3>
      <p>${esc(p.resumen)}</p>
      <span class="pc-go">Ver y copiar <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-5-5 5 5-5 5"/></svg></span>
    </button>`).join('') : '<p class="empty">No hay prompts con ese filtro. Prueba con otra palabra.</p>';
  document.querySelectorAll('#deps button').forEach((b) => b.classList.toggle('on', b.dataset.d === state.dep));
}

function abrir(id) {
  const p = DATA.prompts.find((x) => x.id === id);
  if (!p) return;
  actual = p;
  $('#mDep').textContent = p.dep;
  $('#mTipo').textContent = p.tipo === 'Proyecto' ? 'Instrucciones de Proyecto' : 'Para un chat';
  $('#mLen').textContent = `${p.prompt.split(/\s+/).length} palabras`;
  $('#mTitle').textContent = p.titulo;
  $('#mRes').textContent = p.resumen;
  $('#mUso').textContent = p.uso;
  $('#mPrompt').innerHTML = hl(p.prompt);
  $('#mFuente').innerHTML = p.url ? `Fuente: <a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.fuente)}</a>` : `Fuente: ${esc(p.fuente)}`;
  $('#copy').textContent = 'Copiar prompt';
  $('#modal').hidden = false;
  document.body.style.overflow = 'hidden';
  history.replaceState(null, '', `#${id}`);
  $('#mPrompt').scrollTop = 0;
}
function cerrar() {
  $('#modal').hidden = true;
  document.body.style.overflow = '';
  history.replaceState(null, '', location.pathname);
}

async function copiar() {
  if (!actual) return;
  try {
    await navigator.clipboard.writeText(actual.prompt);
  } catch {
    const r = document.createRange(); r.selectNodeContents($('#mPrompt'));
    const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand('copy'); s.removeAllRanges();
  }
  $('#copy').textContent = 'Copiado ✓';
  setTimeout(() => { $('#copy').textContent = 'Copiar prompt'; }, 2200);
}

function init(me, data) {
  DATA = data;
  $('#empresa').textContent = me.empresa;
  document.title = `Biblioteca de prompts · ${me.empresa} · flu–o`;
  const n = (d) => data.prompts.filter((p) => p.dep === d).length;
  $('#deps').innerHTML = `<button data-d="" class="on">Todas las áreas <i>${data.prompts.length}</i></button>` +
    data.departamentos.filter(n).map((d) => `<button data-d="${esc(d)}">${esc(d)} <i>${n(d)}</i></button>`).join('');
  $('#deps').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { state.dep = b.dataset.d; pintar(); } });
  $('#tipos').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    state.tipo = b.dataset.t; document.querySelectorAll('#tipos button').forEach((x) => x.classList.toggle('on', x === b)); pintar();
  });
  $('#q').addEventListener('input', (e) => { state.q = e.target.value; pintar(); });
  $('#grid').addEventListener('click', (e) => { const b = e.target.closest('.pc'); if (b) abrir(b.dataset.id); });
  $('#modal').addEventListener('click', (e) => { if (e.target.closest('[data-close]')) cerrar(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#modal').hidden) cerrar(); });
  $('#copy').addEventListener('click', copiar);

  const abiertas = (me.sesionActual || 1) >= 3;
  $('#skills').innerHTML = data.skills.map((s) => `
    <div class="pc sk ${abiertas ? '' : 'locked'}">
      <span class="pc-top"><span class="tag ${abiertas ? 'g' : ''}">${abiertas ? 'Skill oficial' : 'Sesión 3'}</span></span>
      <h3>${esc(s.titulo)}</h3><p>${esc(s.desc)}</p>
      ${abiertas ? `<a class="pc-go" href="${esc(s.url)}" target="_blank" rel="noopener">Ver en GitHub <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-5-5 5 5-5 5"/></svg></a>` : '<span class="pc-go mute">Se desbloquea en la sesión 3</span>'}
    </div>`).join('');

  pintar();
  if (location.hash) abrir(location.hash.slice(1));
}

Promise.all([
  fetch('/api/me', { credentials: 'same-origin' }).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
  fetch('/data/biblioteca.json', { credentials: 'same-origin' }).then((r) => r.json()),
]).then(([me, data]) => init(me, data)).catch(() => { location.href = '/acceso'; });
