// node --test servicio/worker.test.mjs
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { beforeEach, test } from 'node:test';
import worker from './worker.js';

const ORIGIN = 'https://ejemplo.test';
const SITE = `${ORIGIN}/curso`;
const MANUAL = 'llaves-ssh-github';
const COURSE = JSON.parse(readFileSync(new URL('../quizzes.json', import.meta.url), 'utf8'));
const QUIZZES = { [MANUAL]: COURSE[MANUAL], ...COURSE }; // aquí MANUAL es el primer nivel, siempre abierto
const [, SECOND, THIRD] = Object.keys(QUIZZES);
const VERIFIER = 'a'.repeat(64);
const sha = text => createHash('sha256').update(text).digest('hex');
const rightFor = manual => Object.fromEntries(Object.entries(QUIZZES[manual].preguntas).map(([id, q]) => [id, q.correcta]));
const right = rightFor(MANUAL);

// Imita la parte de D1 que usa el servicio sobre SQLite real.
const fakeD1 = db => {
  const prepare = sql => ({
    bind: (...args) => ({
      run: async () => ({ meta: { changes: Number(db.prepare(sql).run(...args).changes) } }),
      first: async () => db.prepare(sql).get(...args) ?? null,
      all: async () => ({ results: db.prepare(sql).all(...args) }),
    }),
  });
  return { prepare, batch: async list => { const results = []; for (const item of list) results.push(await item.run()); return results; } };
};

let db, env, sent, slackStatus, githubUser, githubToken;
beforeEach(() => {
  db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'));
  sent = [];
  slackStatus = 200;
  githubUser = { id: 42, login: 'ana-dev' };
  githubToken = { access_token: 'token-de-github' };
  globalThis.fetch = async (url, init) => {
    if (url === `${SITE}/quizzes.json`) return Response.json(QUIZZES);
    if (url === 'https://github.com/login/oauth/access_token') return Response.json(githubToken);
    if (url === 'https://api.github.com/user') return Response.json(githubUser);
    sent.push(JSON.parse(init.body).text);
    return new Response('ok', { status: slackStatus });
  };
  env = {
    DB: fakeD1(db), ALLOWED_ORIGIN: ORIGIN, SITE_URL: SITE, SLACK_WEBHOOK_URL: 'https://slack.test',
    GITHUB_CLIENT_ID: 'cliente', GITHUB_CLIENT_SECRET: 'secreto', LIMITE: { limit: async () => ({ success: true }) },
  };
});

const open = path => worker.fetch(new Request(`https://api.test${path}`), env);
const call = async (path, body, { origin = ORIGIN, method = 'POST', session } = {}) => {
  const response = await worker.fetch(new Request(`https://api.test${path}`, {
    method,
    headers: { Origin: origin, ...(session && { Authorization: `Bearer ${session}` }) },
    body: method === 'POST' ? JSON.stringify(body) : undefined,
  }), env);
  return { status: response.status, body: response.status === 204 ? null : await response.json() };
};
const begin = async () => {
  const response = await open(`/entrar?manual=${MANUAL}&reto=${sha(VERIFIER)}`);
  return new URL(response.headers.get('Location'));
};
const callback = async (state, query = 'code=abc') => (await open(`/callback?${query}&state=${state}`)).headers.get('Location');
const getTicket = async () => (await callback((await begin()).searchParams.get('state'))).split('#codigo=')[1];
const login = async () => (await call('/sesion', { codigo: await getTicket(), verificador: VERIFIER })).body.sesion;
const work = extra => ({ manual: MANUAL, pasos: ['paso-1', 'paso-2'], ...extra });
const count = table => db.prepare(`SELECT COUNT(*) n FROM ${table}`).get().n;

test('entra con GitHub y vuelve al manual sin pedir permisos extra', async () => {
  const url = await begin();
  assert.equal(url.origin + url.pathname, 'https://github.com/login/oauth/authorize');
  assert.equal(url.searchParams.get('redirect_uri'), 'https://api.test/callback');
  assert.equal(url.searchParams.has('scope'), false);
  assert.equal(url.searchParams.get('prompt'), 'select_account');
  const location = await callback(url.searchParams.get('state'));
  assert.match(location, new RegExp(`^${SITE}/manuales/${MANUAL}/#codigo=[0-9a-f]{64}$`));
  const { status, body } = await call('/sesion', { codigo: location.split('=')[1], verificador: VERIFIER });
  assert.equal(status, 200);
  assert.equal(body.usuario, 'ana-dev');
  assert.equal(count('entradas'), 0);
  assert.equal(db.prepare('SELECT id FROM sesiones').get().id, sha(body.sesion));
});

test('el código de entrada exige el verificador y sirve una sola vez', async () => {
  const codigo = await getTicket();
  assert.equal((await call('/sesion', { codigo, verificador: 'b'.repeat(64) })).status, 401);
  assert.equal((await call('/sesion', { codigo, verificador: VERIFIER })).status, 200);
  assert.equal((await call('/sesion', { codigo, verificador: VERIFIER })).status, 401);
  assert.equal((await call('/sesion', { codigo: 1, verificador: VERIFIER })).status, 400);
});

test('el state de GitHub sirve una sola vez y no vale como código', async () => {
  const state = (await begin()).searchParams.get('state');
  assert.equal((await call('/sesion', { codigo: state, verificador: VERIFIER })).status, 401);
  assert.match(await callback(state), /#codigo=/);
  assert.equal(await callback(state), `${SITE}/`);
  assert.equal(await callback('inventado'), `${SITE}/`);
});

test('una entrada caducada no funciona', async () => {
  const state = (await begin()).searchParams.get('state');
  db.exec("UPDATE entradas SET expira = '2000-01-01T00:00:00.000Z'");
  assert.equal(await callback(state), `${SITE}/`);
});

test('vuelve al manual si la persona cancela o GitHub falla', async () => {
  const next = async query => callback((await begin()).searchParams.get('state'), query);
  assert.match(await next('error=access_denied'), /#entrada=cancelada$/);
  githubToken = { error: 'bad_verification_code' };
  assert.match(await next('code=malo'), /#entrada=error$/);
  githubToken = { access_token: 'x' };
  githubUser = { id: 1, login: '<!channel>' };
  assert.match(await next('code=abc'), /#entrada=error$/);
  delete env.GITHUB_CLIENT_SECRET;
  assert.match((await begin()).href, /#entrada=error$/);
});

test('permite entrar desde la portada y vuelve a ella', async () => {
  const start = async () => new URL((await open(`/entrar?reto=${sha(VERIFIER)}`)).headers.get('Location')).searchParams.get('state');
  const location = await callback(await start());
  assert.match(location, new RegExp(`^${SITE}/#codigo=[0-9a-f]{64}$`));
  assert.equal((await call('/sesion', { codigo: location.split('=')[1], verificador: VERIFIER })).body.usuario, 'ana-dev');
  assert.equal(await callback(await start(), 'error=access_denied'), `${SITE}/#entrada=cancelada`);
});

test('rechaza enlaces de entrada no válidos', async () => {
  assert.equal((await open(`/entrar?manual=${MANUAL}&reto=corto`)).status, 400);
  assert.equal((await open(`/entrar?manual=//malo.test&reto=${sha(VERIFIER)}`)).status, 400);
});

test('exige una sesión vigente y permite cerrarla', async () => {
  assert.equal((await call('/resultados', work({ respuestas: right }))).status, 401);
  assert.equal((await call('/progreso', work(), { session: 'f'.repeat(64) })).status, 401);
  const session = await login();
  assert.equal((await call('/progreso', work(), { session })).status, 200);
  await call('/salir', {}, { session });
  assert.equal((await call('/progreso', work(), { session })).status, 401);
  const old = await login();
  db.exec("UPDATE sesiones SET expira = '2000-01-01T00:00:00.000Z'");
  assert.equal((await call('/progreso', work(), { session: old })).status, 401);
});

test('guarda el resultado con el usuario de GitHub, no con uno enviado por la página', async () => {
  const session = await login();
  const { body } = await call('/resultados', work({ respuestas: right, nombre: 'otro', alumno: 'github:1' }), { session });
  assert.deepEqual(body, { aciertos: 10, total: 10, aprobado: true, fallos: [], mejor: 10, enviado: true });
  assert.match(sent[0], /\*ana-dev\*[^]*\*10 de 10\* \(aprobado\), intento 1\n.*2 de 7$/);
  assert.deepEqual({ ...db.prepare('SELECT alumno, nombre FROM intentos').get() }, { alumno: 'github:42', nombre: 'ana-dev' });
});

test('indica qué releer sin revelar la respuesta correcta', async () => {
  const respuestas = { ...right, listado: 'a', huella: 'a', exito: 'b' };
  const { body } = await call('/resultados', work({ respuestas }), { session: await login() });
  assert.equal(body.aprobado, false);
  assert.deepEqual(body.fallos, ['listado', 'huella', 'exito']);
  assert.match(sent[0], /por repasar[^]*Para releer: Paso 2, Paso 6$/);
  assert.ok(!JSON.stringify(body).includes('correcta'));
});

test('recupera el avance y el mejor resultado desde otra computadora', async () => {
  const path = `/progreso?manual=${MANUAL}`;
  assert.deepEqual((await call(path, null, { method: 'GET', session: await login() })).body, { usuario: 'ana-dev', pasos: [], mejor: null, abierto: true });
  const session = await login();
  await call('/resultados', work({ respuestas: right }), { session });
  await call('/resultados', work({ respuestas: { ...right, listado: 'a' }, pasos: ['paso-3', 'paso-99', '<x>'] }), { session });
  assert.match(sent[1], /intento 2/);
  assert.deepEqual((await call(path, null, { method: 'GET', session: await login() })).body, { usuario: 'ana-dev', pasos: ['paso-3'], mejor: 10, abierto: true });
  assert.equal(count('progresos'), 1);
  assert.equal((await call(path, null, { method: 'GET' })).status, 401);
});

test('conserva el resultado aunque Slack falle o falte el secreto', async () => {
  const session = await login();
  slackStatus = 500;
  assert.equal((await call('/resultados', work({ respuestas: right }), { session })).body.enviado, false);
  delete env.SLACK_WEBHOOK_URL;
  assert.equal((await call('/resultados', work({ respuestas: right }), { session })).body.enviado, false);
  assert.equal(count('intentos'), 2);
});

test('rechaza datos incompletos, manuales desconocidos y otros orígenes', async () => {
  const session = await login();
  const status = async (path, body, options) => (await call(path, body, { session, ...options })).status;
  assert.equal(await status('/resultados', work({ respuestas: { listado: 'a' } })), 400);
  assert.equal(await status('/resultados', work({ respuestas: { ...right, listado: ['c'] } })), 400);
  assert.equal(await status('/resultados', null), 400);
  assert.equal(await status('/progreso', work({ manual: 'constructor' })), 404);
  assert.equal(await status('/progreso', work({ manual: [MANUAL] })), 404);
  assert.equal(await status('/progreso', work({ relleno: 'x'.repeat(5000) })), 413);
  assert.equal(await status('/otra', work()), 404);
  assert.equal(await status('/resultados', null, { method: 'GET' }), 404);
  assert.equal(await status('/progreso', work(), { origin: 'https://malo.test' }), 403);
  assert.equal(await status('/progreso', null, { method: 'OPTIONS' }), 204);
});

test('limita los intentos diarios y las solicitudes por minuto', async () => {
  const session = await login();
  const responses = await Promise.all(Array.from({ length: 13 }, () => call('/resultados', work({ respuestas: right }), { session })));
  assert.equal(responses.filter(({ status }) => status === 429).length, 3);
  assert.equal(count('intentos'), 10);
  assert.equal(sent.length, 10);
  env.LIMITE = { limit: async () => ({ success: false }) };
  assert.equal((await call('/progreso', work(), { session })).status, 429);
  assert.equal((await open(`/entrar?manual=${MANUAL}&reto=${sha(VERIFIER)}`)).status, 429);
});

test('pasado el tope diario guarda y corrige, pero no avisa a Slack', async () => {
  const session = await login();
  const insert = db.prepare('INSERT INTO intentos (alumno, manual, nombre, aciertos, total, respuestas, creado) VALUES (?, ?, ?, 1, 10, ?, ?)');
  for (let i = 0; i < 100; i++) insert.run(`otro-${i}`, MANUAL, 'Otro', '{}', new Date().toISOString());
  const { status, body } = await call('/resultados', work({ respuestas: right }), { session });
  assert.equal(status, 200);
  assert.equal(body.enviado, false);
  assert.equal(sent.length, 0);
});

test('un error de la base de datos no filtra detalles', async () => {
  const session = await login();
  env.DB = { prepare: () => { throw new Error('detalle interno'); } };
  const { status, body } = await call('/progreso', work(), { session });
  assert.equal(status, 500);
  assert.ok(!body.error.includes('interno'));
});

test('resume el mejor puntaje, los intentos y la última vez de cada manual', async () => {
  const session = await login();
  const summary = async () => (await call('/resumen', null, { method: 'GET', session })).body;
  assert.deepEqual(await summary(), { usuario: 'ana-dev', foto: 'https://avatars.githubusercontent.com/u/42?s=192', manuales: [], avances: [], abiertos: [MANUAL] });
  await call('/resultados', work({ respuestas: right }), { session });
  await call('/resultados', work({ respuestas: { ...right, listado: 'a' } }), { session });
  db.prepare("INSERT INTO intentos (alumno, manual, nombre, aciertos, total, respuestas, creado) VALUES ('github:1', ?, 'otro', 1, 10, '{}', '2030-01-01')").run(MANUAL);
  db.prepare("INSERT INTO progresos (alumno, manual, nombre, pasos, actualizado) VALUES ('github:1', 'otro', 'otro', '[]', '2030-01-01')").run();
  const { manuales: [row, ...others], avances } = await summary();
  assert.deepEqual(avances.map(({ manual, pasos }) => [manual, pasos]), [[MANUAL, 2]]);
  assert.equal(others.length, 0);
  assert.deepEqual([row.manual, row.mejor, row.total, row.intentos], [MANUAL, 10, 10, 2]);
  assert.equal(row.ultimo, db.prepare("SELECT MAX(creado) c FROM intentos WHERE alumno = 'github:42'").get().c);
  assert.equal((await call('/resumen', null, { method: 'GET' })).status, 401);
});

test('un nivel se abre solo al aprobar el anterior', async () => {
  const session = await login();
  const opened = async () => (await call('/resumen', null, { method: 'GET', session })).body.abiertos;
  const isOpen = async manual => (await call(`/progreso?manual=${manual}`, null, { method: 'GET', session })).body.abierto;
  const send = (manual, respuestas) => call('/resultados', { manual, pasos: [], respuestas }, { session });
  assert.equal((await send(SECOND, rightFor(SECOND))).status, 403);
  assert.equal((await call('/progreso', { manual: SECOND, pasos: ['paso-1'] }, { session })).status, 403);
  assert.equal(await isOpen(SECOND), false);
  await send(MANUAL, { ...right, listado: 'a', huella: 'a', exito: 'b' });
  assert.deepEqual(await opened(), [MANUAL]);
  await send(MANUAL, right);
  assert.deepEqual(await opened(), [MANUAL, SECOND]);
  assert.equal(await isOpen(SECOND), true);
  assert.equal((await send(SECOND, rightFor(SECOND))).status, 200);
  assert.deepEqual(await opened(), [MANUAL, SECOND, THIRD]);
});

test('quien administra el curso tiene todo abierto, aunque otra persona use su nombre no', async () => {
  const opened = async session => (await call('/resumen', null, { method: 'GET', session })).body.abiertos;
  githubUser = { id: 14812743, login: 'cswni' };
  const admin = await login();
  assert.deepEqual(await opened(admin), Object.keys(QUIZZES));
  assert.equal((await call(`/progreso?manual=${THIRD}`, null, { method: 'GET', session: admin })).body.abierto, true);
  assert.equal((await call('/resultados', { manual: THIRD, pasos: [], respuestas: rightFor(THIRD) }, { session: admin })).status, 200);
  githubUser = { id: 99, login: 'cswni' };
  assert.deepEqual(await opened(await login()), [MANUAL]);
});

test('lo que un alumno ya empezó sigue abierto', async () => {
  const session = await login();
  db.prepare("INSERT INTO progresos (alumno, manual, nombre, pasos, actualizado) VALUES ('github:42', ?, 'ana-dev', '[]', '2026-01-01')").run(THIRD);
  assert.deepEqual((await call('/resumen', null, { method: 'GET', session })).body.abiertos, [MANUAL, THIRD]);
  assert.equal((await call('/progreso', { manual: THIRD, pasos: ['paso-1'] }, { session })).status, 200);
});

test('avisa si no puede leer los quizzes y sigue con los que ya tenía', async () => {
  const { findQuiz } = await import('./quizzes.js?copia');
  const online = globalThis.fetch;
  globalThis.fetch = async () => new Response('', { status: 500 });
  await assert.rejects(findQuiz(env, MANUAL), { status: 503 });
  globalThis.fetch = online;
  assert.equal((await findQuiz(env, MANUAL)).pasos, 7);
  globalThis.fetch = async () => { throw new Error('sin red'); };
  assert.equal((await findQuiz(env, MANUAL)).pasos, 7);
  assert.equal(await findQuiz(env, 'constructor'), null);
});
