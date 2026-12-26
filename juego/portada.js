// La portada: entrada con GitHub, perfil del alumno y estado del mapa.
import { createMap } from './mapa.js';
import { isSoundOn, play, setSound } from './sonido.js';
import { byId, count, element, icon } from './util.js';

const API = 'https://manuales-aprender.cswni.workers.dev';
const TIMEOUT_MS = 15000;
const PASS_RATIO = 0.8; // igual que en servicio/worker.js
const SESSION_KEY = 'sesion'; // compartida con los manuales
const LOGIN_KEY = 'entrada';
const SEEN_KEY = 'mapa'; // el último resumen que vio el alumno: se muestra al cargar y sirve para celebrar lo nuevo
const MANUAL_KEYS = ['manual', 'pendiente', 'de', 'borrador', 'quiz']; // lo que guarda cada manual en esta computadora
const shortDate = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short', year: 'numeric' });
const notify = text => { byId('estado').textContent = text; };
const signedOutText = byId('perfil-texto').textContent;

// El curso se lee de la lista de la página: así el perfil siempre coincide con ella.
const manuals = [...document.querySelectorAll('.manual')].map(row => {
  const note = row.querySelector('.nota');
  return {
    slug: note.dataset.manual, steps: Number(note.dataset.pasos), number: Number(row.querySelector('.n').textContent),
    title: row.querySelector('h3').textContent, text: row.querySelector('h3 + p').textContent, href: row.getAttribute('href'), note, row,
  };
});
const map = createMap(manuals);

const readStore = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const readSession = () => {
  const session = readStore(SESSION_KEY);
  return typeof session?.token === 'string' && typeof session.usuario === 'string' ? session : null;
};
const request = (method, path, { token, data } = {}) => fetch(API + path, {
  method,
  headers: { ...(data && { 'Content-Type': 'application/json' }), ...(token && { Authorization: `Bearer ${token}` }) },
  body: data && JSON.stringify(data),
  signal: AbortSignal.timeout(TIMEOUT_MS),
});

const showPerson = usuario => {
  byId('perfil-nombre').textContent = usuario ?? 'Tu perfil';
  byId('perfil-inicial').textContent = usuario?.[0].toUpperCase() ?? '?';
  byId('perfil-texto').replaceChildren(usuario
    ? element('a', { href: `https://github.com/${encodeURIComponent(usuario)}`, textContent: 'Ver mi cuenta de GitHub' })
    : signedOutText);
  byId('cuenta').textContent = usuario ? 'Salir' : 'Entrar con GitHub';
  byId('cuenta').classList.toggle('salir', Boolean(usuario));
};
const clearProgress = () => {
  byId('avance').hidden = true;
  byId('hallazgo').replaceChildren();
  byId('perfil-foto').querySelector('img')?.remove();
  render(withProgress(EMPTY));
};

const EMPTY = { manuales: [], avances: [], abiertos: [manuals[0].slug] };
const withProgress = ({ manuales, avances, abiertos }) => new Map(manuals.map(manual => {
  const quiz = manuales.find(row => row.manual === manual.slug);
  const reading = avances.find(row => row.manual === manual.slug);
  const steps = Math.min(reading?.pasos ?? 0, manual.steps);
  const isPassed = Boolean(quiz) && quiz.mejor >= quiz.total * PASS_RATIO;
  const stars = [steps === manual.steps, isPassed, Boolean(quiz) && quiz.mejor === quiz.total];
  return [manual, { quiz, steps, isPassed, stars, isOpen: abiertos.includes(manual.slug), isStarted: Boolean(quiz) || steps > 0, lastSeen: [quiz?.ultimo, reading?.actualizado] }];
}));

const showNote = ({ note, row }, { quiz, isOpen }) => {
  row.classList.toggle('cerrado', !isOpen);
  note.hidden = isOpen && !quiz;
  if (!isOpen) note.replaceChildren(element('span', { textContent: 'Nivel cerrado' }));
  if (!quiz) return;
  note.replaceChildren(
    element('b', { textContent: `${quiz.mejor} de ${quiz.total}` }),
    element('span', { textContent: count(quiz.intentos, 'intento', 'intentos') }),
    element('span', { textContent: `Último: ${shortDate.format(new Date(quiz.ultimo))}` }));
};

const render = progress => {
  for (const [manual, row] of progress) showNote(manual, row);
  map.show(progress);
};

// Si desde la última visita se superó un nivel, el explorador camina hasta lo que se abrió.
const readSeen = usuario => { const seen = readStore(SEEN_KEY); return seen?.usuario === usuario ? seen : null; };
const passedIn = progress => manuals.filter(manual => progress.get(manual).isPassed);
const showNews = async (seen, progress, isCurrent) => {
  const before = withProgress(seen ?? EMPTY);
  const [passed, ...others] = passedIn(progress).filter(manual => !before.get(manual).isPassed);
  if (!passed || others.length) return;
  const next = manuals[manuals.indexOf(passed) + 1];
  const isNew = next ? !before.get(next).isOpen && !progress.get(next).isStarted : passedIn(progress).length === manuals.length;
  if (!isNew) return;
  // Antes de la ceremonia, el nivel nuevo se muestra cerrado.
  render(new Map([...progress].map(([manual, row]) => [manual, manual === next ? { ...row, isOpen: false } : row])));
  await map.celebrate(passed, next, progress, isCurrent);
};

const showProgress = progress => {
  const rows = [...progress.values()];
  const sum = pick => rows.reduce((total, row) => total + pick(row), 0);
  const attempts = sum(({ quiz }) => quiz?.intentos ?? 0);
  const lastSeen = rows.flatMap(row => row.lastSeen).filter(Boolean).sort().at(-1);
  byId('aprobados').textContent = `${sum(({ stars }) => stars.filter(Boolean).length)} de ${manuals.length * 3} estrellas`;
  byId('detalle').textContent = [
    `${sum(({ isPassed }) => Number(isPassed))} de ${manuals.length} quizzes aprobados`,
    `${sum(({ steps }) => steps)} de ${manuals.reduce((total, { steps }) => total + steps, 0)} pasos listos`,
    count(attempts, 'intento de quiz', 'intentos de quiz'),
    ...(lastSeen ? [`última actividad: ${shortDate.format(new Date(lastSeen))}`] : []),
  ].join(', ');
  const next = manuals.find(manual => progress.get(manual).isOpen && !progress.get(manual).isPassed);
  byId('siguiente').hidden = !next;
  if (next) {
    byId('siguiente').href = next.href;
    byId('siguiente').textContent = `${progress.get(next).isStarted ? 'Continuar' : 'Empezar'} el nivel ${next.number}`;
  }
  byId('mochila').replaceChildren(...map.relics().map(({ id, name, world, isWon }) => element('li', { className: isWon ? '' : 'falta' }, icon(id),
    element('div', {}, element('b', { textContent: isWon ? name : 'Reliquia por descubrir' }), element('span', { textContent: isWon ? `Ganada en ${world}` : `Completa ${world}` })))));
  byId('avance').hidden = false;
};

const showPhoto = url => {
  const photo = element('img', { alt: '', width: 88, height: 88, referrerPolicy: 'no-referrer', src: url });
  photo.addEventListener('error', () => photo.remove()); // queda la inicial
  byId('perfil-foto').querySelector('img')?.remove();
  byId('perfil-foto').append(photo);
};

let shownToken; // de qué sesión son los datos en pantalla
let lastLoad = 0;
const load = async () => {
  const session = readSession();
  lastLoad += 1;
  const id = lastLoad;
  const isCurrent = () => id === lastLoad && readSession()?.token === session.token;
  if (shownToken !== session?.token) clearProgress();
  shownToken = session?.token;
  showPerson(session?.usuario);
  if (!session) return;
  const seen = readSeen(session.usuario);
  if (byId('avance').hidden) {
    notify('Cargando tu progreso…');
    if (seen) render(withProgress(seen));
  }
  try {
    const response = await request('GET', '/resumen', { token: session.token });
    if (!isCurrent()) return;
    if (response.status === 401) {
      closeSession();
      notify('Tu sesión terminó. Entra de nuevo para ver tu progreso.');
      return;
    }
    if (!response.ok) throw new Error(`El servicio respondió ${response.status}`);
    const summary = await response.json();
    if (!isCurrent()) return;
    const progress = withProgress(summary);
    showPerson(summary.usuario);
    showPhoto(summary.foto);
    render(progress);
    showProgress(progress);
    notify('');
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(summary)); } catch { /* sin espacio: solo se pierde la animación */ }
    await showNews(seen, progress, isCurrent);
  } catch (error) {
    console.error(error);
    if (isCurrent()) notify('No se pudo cargar tu progreso. Recarga la página en un momento.');
  }
};

const toHex = bytes => [...new Uint8Array(bytes)].map(byte => byte.toString(16).padStart(2, '0')).join('');
const startLogin = async () => {
  const verificador = toHex(crypto.getRandomValues(new Uint8Array(32)));
  const reto = toHex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verificador)));
  try {
    sessionStorage.setItem(LOGIN_KEY, JSON.stringify({ verificador }));
  } catch {
    notify('Tu navegador bloquea el almacenamiento, que hace falta para entrar.');
    return;
  }
  location.assign(`${API}/entrar?${new URLSearchParams({ reto })}`);
};

// Al volver de GitHub, la dirección trae un código de un solo uso. Se quita enseguida del historial.
const finishLogin = async () => {
  const params = new URLSearchParams(location.hash.slice(1));
  const codigo = params.get('codigo');
  const outcome = params.get('entrada');
  if (!codigo && !outcome) return;
  history.replaceState(null, '', location.pathname + location.search);
  byId('perfil').scrollIntoView();
  if (outcome) {
    notify(outcome === 'cancelada' ? 'No entraste. Puedes leer los manuales e intentarlo cuando quieras.' : 'GitHub no respondió como esperábamos. Inténtalo de nuevo.');
    return;
  }
  try {
    const { verificador } = JSON.parse(sessionStorage.getItem(LOGIN_KEY));
    sessionStorage.removeItem(LOGIN_KEY);
    const response = await request('POST', '/sesion', { data: { codigo, verificador } });
    if (!response.ok) throw new Error(`El servicio respondió ${response.status}`);
    const { sesion, usuario } = await response.json();
    localStorage.setItem(SESSION_KEY, JSON.stringify({ token: sesion, usuario }));
  } catch (error) {
    console.error(error);
    notify('No se pudo completar la entrada. Vuelve a pulsar Entrar con GitHub.');
  }
};

const closeSession = () => {
  localStorage.removeItem(SESSION_KEY);
  showPerson();
  clearProgress();
};
// Deja la computadora limpia para la siguiente persona.
const signOut = async () => {
  const { token } = readSession() ?? {};
  const hasPending = manuals.some(({ slug }) => readStore(`pendiente-${slug}`) === true);
  if (hasPending && !confirm('Hay pasos marcados que aún no se guardaron en tu cuenta. Si sales ahora, se pierden. ¿Salir de todos modos?')) return;
  for (const { slug } of manuals) for (const key of MANUAL_KEYS) localStorage.removeItem(`${key}-${slug}`);
  localStorage.removeItem(SEEN_KEY);
  closeSession();
  notify('Saliste. Tu avance sigue guardado en tu cuenta.');
  if (token) await request('POST', '/salir', { token, data: {} }).catch(error => console.error(error));
};

byId('cuenta').addEventListener('click', () => (readSession() ? signOut() : startLogin()));
addEventListener('storage', event => { if (event.key === SESSION_KEY) { notify(''); load(); } });
addEventListener('pageshow', () => finishLogin().then(load));

const showView = isList => {
  byId('lista').hidden = !isList;
  byId('mapa').hidden = isList;
  byId('ver-lista').setAttribute('aria-pressed', String(isList));
};
byId('ver-lista').addEventListener('click', () => showView(!byId('mapa').hidden));
byId('sonido').setAttribute('aria-pressed', String(isSoundOn()));
byId('sonido').addEventListener('click', () => {
  setSound(!isSoundOn());
  byId('sonido').setAttribute('aria-pressed', String(isSoundOn()));
  play('abrir');
});
showView(false);
render(withProgress(EMPTY));
