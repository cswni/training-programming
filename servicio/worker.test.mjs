// node --test servicio/worker.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { beforeEach, test } from 'node:test';
import { QUIZZES } from './quizzes.js';
import worker from './worker.js';

const ORIGIN = 'https://ejemplo.test';
const MANUAL = 'llaves-ssh-github';
const ALUMNO = '11111111-2222-4333-8444-555555555555';
const right = Object.fromEntries(Object.entries(QUIZZES[MANUAL].preguntas).map(([id, q]) => [id, q.correcta]));

// Imita la parte de D1 que usa el servicio sobre SQLite real.
const fakeD1 = db => {
  const prepare = sql => ({
    bind: (...args) => ({
      run: async () => db.prepare(sql).run(...args),
      first: async () => db.prepare(sql).get(...args),
    }),
  });
  return { prepare, batch: async list => { for (const item of list) await item.run(); } };
};

let db, env, sent, slackStatus;
beforeEach(() => {
  db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'));
  sent = [];
  slackStatus = 200;
  globalThis.fetch = async (url, init) => { sent.push(JSON.parse(init.body).text); return new Response('ok', { status: slackStatus }); };
  env = { DB: fakeD1(db), ALLOWED_ORIGIN: ORIGIN, SLACK_WEBHOOK_URL: 'https://slack.test', LIMITE: { limit: async () => ({ success: true }) } };
});

const call = async (path, body, { origin = ORIGIN, method = 'POST' } = {}) => {
  const response = await worker.fetch(new Request(`https://api.test${path}`, {
    method, headers: { Origin: origin }, body: method === 'POST' ? JSON.stringify(body) : undefined,
  }), env);
  return { status: response.status, body: response.status === 204 ? null : await response.json() };
};
const student = extra => ({ alumno: ALUMNO, nombre: 'Ana María', manual: MANUAL, pasos: ['paso-1', 'paso-2'], ...extra });

test('guarda el resultado perfecto y lo envía a Slack', async () => {
  const { status, body } = await call('/resultados', student({ respuestas: right }));
  assert.equal(status, 200);
  assert.deepEqual(body, { aciertos: 10, total: 10, aprobado: true, fallos: [], mejor: 10, enviado: true });
  assert.match(sent[0], /\*Ana María\*[^]*\*10 de 10\* \(aprobado\), intento 1\n.*2 de 7$/);
  assert.equal(db.prepare('SELECT COUNT(*) n FROM intentos').get().n, 1);
});

test('indica qué releer sin revelar la respuesta correcta', async () => {
  const respuestas = { ...right, listado: 'a', huella: 'a', exito: 'b' };
  const { body } = await call('/resultados', student({ respuestas }));
  assert.equal(body.aprobado, false);
  assert.deepEqual(body.fallos, ['listado', 'huella', 'exito']);
  assert.match(sent[0], /por repasar[^]*Para releer: Paso 2, Paso 6$/);
  assert.ok(!JSON.stringify(body).includes('correcta'));
});

test('conserva el mejor resultado y cuenta los intentos', async () => {
  await call('/resultados', student({ respuestas: right }));
  const { body } = await call('/resultados', student({ respuestas: { ...right, listado: 'a' } }));
  assert.equal(body.mejor, 10);
  assert.match(sent[1], /intento 2/);
});

test('el progreso se actualiza sin duplicarse y descarta pasos inventados', async () => {
  await call('/progreso', student());
  await call('/progreso', student({ pasos: ['paso-3', 'paso-99', '<x>'] }));
  const rows = db.prepare('SELECT pasos FROM progresos').all();
  assert.deepEqual(rows.map(r => r.pasos), ['["paso-3"]']);
  assert.equal(sent.length, 0);
});

test('conserva el resultado aunque Slack falle o falte el secreto', async () => {
  slackStatus = 500;
  assert.equal((await call('/resultados', student({ respuestas: right }))).body.enviado, false);
  delete env.SLACK_WEBHOOK_URL;
  assert.equal((await call('/resultados', student({ respuestas: right }))).body.enviado, false);
  assert.equal(db.prepare('SELECT COUNT(*) n FROM intentos').get().n, 2);
});

test('rechaza nombres que podrían crear enlaces o menciones', async () => {
  for (const nombre of ['<!channel>', 'http://x.co', 'spam.com', '*a*', 'A', 'a'.repeat(41), 7]) {
    assert.equal((await call('/resultados', student({ nombre, respuestas: right }))).status, 400, String(nombre));
  }
  assert.equal(sent.length, 0);
});

test('rechaza datos incompletos, manuales desconocidos y otros orígenes', async () => {
  assert.equal((await call('/resultados', student({ respuestas: { listado: 'a' } }))).status, 400);
  assert.equal((await call('/resultados', student({ alumno: 'x', respuestas: right }))).status, 400);
  assert.equal((await call('/resultados', null)).status, 400);
  assert.equal((await call('/progreso', student({ alumno: [ALUMNO] }))).status, 400);
  assert.equal((await call('/progreso', student({ manual: [MANUAL] }))).status, 404);
  assert.equal((await call('/resultados', student({ respuestas: { ...right, listado: ['c'] } }))).status, 400);
  assert.equal((await call('/progreso', student({ manual: 'constructor' }))).status, 404);
  assert.equal((await call('/progreso', student({ relleno: 'x'.repeat(5000) }))).status, 413);
  assert.equal((await call('/otra', student())).status, 404);
  assert.equal((await call('/progreso', student(), { method: 'GET' })).status, 405);
  assert.equal((await call('/progreso', student(), { origin: 'https://malo.test' })).status, 403);
  assert.equal((await call('/progreso', null, { method: 'OPTIONS' })).status, 204);
});

test('limita los intentos diarios y las solicitudes por minuto', async () => {
  for (let i = 0; i < 10; i++) await call('/resultados', student({ respuestas: right }));
  assert.equal((await call('/resultados', student({ respuestas: right }))).status, 429);
  assert.equal(sent.length, 10);
  env.LIMITE = { limit: async () => ({ success: false }) };
  assert.equal((await call('/progreso', student())).status, 429);
});

test('pasado el tope diario guarda y corrige, pero no avisa a Slack', async () => {
  const insert = db.prepare('INSERT INTO intentos (alumno, manual, nombre, aciertos, total, respuestas, creado) VALUES (?, ?, ?, 1, 10, ?, ?)');
  for (let i = 0; i < 100; i++) insert.run(`otro-${i}`, MANUAL, 'Otro', '{}', new Date().toISOString());
  const { status, body } = await call('/resultados', student({ respuestas: right }));
  assert.equal(status, 200);
  assert.equal(body.aciertos, 10);
  assert.equal(body.enviado, false);
  assert.equal(sent.length, 0);
});

test('un error de la base de datos no filtra detalles', async () => {
  env.DB = { prepare: () => { throw new Error('detalle interno'); } };
  const { status, body } = await call('/progreso', student());
  assert.equal(status, 500);
  assert.ok(!body.error.includes('interno'));
});

test('las preguntas del manual coinciden con la clave de respuestas', () => {
  const html = readFileSync(new URL(`../manuales/${MANUAL}/index.html`, import.meta.url), 'utf8');
  const ids = [...html.matchAll(/^    id: '(\w+)'/gm)].map(match => match[1]);
  assert.deepEqual(ids, Object.keys(QUIZZES[MANUAL].preguntas));
});
