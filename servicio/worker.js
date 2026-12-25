// Guarda el avance de los alumnos en D1 y envía los resultados del quiz a Slack.
import { QUIZZES } from './quizzes.js';

const PASS_RATIO = 0.8;
const MAX_BODY_CHARS = 4000;
const MAX_ATTEMPTS_PER_DAY = 10; // por alumno y manual
const MAX_NOTICES_PER_DAY = 100; // en total: después se guarda el resultado sin avisar a Slack
const SLACK_TIMEOUT_MS = 8000;
const DAY_MS = 24 * 60 * 60 * 1000;

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
// Sin puntos ni símbolos: el nombre no puede formar enlaces ni menciones en Slack.
const NAME = /^[\p{L}\p{M}][\p{L}\p{M}\p{N}' -]{1,39}$/u;

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const isObject = value => typeof value === 'object' && value !== null && !Array.isArray(value);

async function readStudent(request) {
  const text = await request.text();
  if (text.length > MAX_BODY_CHARS) throw new HttpError(413, 'La solicitud es demasiado grande.');
  let body;
  try { body = JSON.parse(text); } catch { throw new HttpError(400, 'La solicitud no es válida.'); }
  if (!isObject(body) || typeof body.alumno !== 'string' || !UUID.test(body.alumno)) throw new HttpError(400, 'La solicitud no es válida.');

  const nombre = typeof body.nombre === 'string' ? body.nombre.trim() : '';
  if (!NAME.test(nombre)) throw new HttpError(400, 'Escribe un nombre de 2 a 40 letras, sin símbolos.');
  if (typeof body.manual !== 'string' || !Object.hasOwn(QUIZZES, body.manual)) throw new HttpError(404, 'Ese manual no existe.');

  const quiz = QUIZZES[body.manual];
  const valid = Array.from({ length: quiz.pasos }, (_, i) => `paso-${i + 1}`);
  const pasos = Array.isArray(body.pasos) ? valid.filter(id => body.pasos.includes(id)) : [];
  return { alumno: body.alumno, nombre, manual: body.manual, pasos, quiz, respuestas: body.respuestas };
}

function grade(quiz, answers) {
  const questions = Object.entries(quiz.preguntas);
  if (!isObject(answers) || !questions.every(([id]) => ['a', 'b', 'c'].includes(answers[id]))) {
    throw new HttpError(400, 'Responde todas las preguntas.');
  }
  const wrong = questions.filter(([id, question]) => answers[id] !== question.correcta);
  return {
    total: questions.length,
    aciertos: questions.length - wrong.length,
    aprobado: questions.length - wrong.length >= questions.length * PASS_RATIO,
    fallos: wrong.map(([id]) => id),
    releer: [...new Set(wrong.map(([, question]) => question.releer))],
    respuestas: Object.fromEntries(questions.map(([id]) => [id, answers[id]])),
  };
}

const saveProgress = (db, student, now) => db.prepare(
  `INSERT INTO progresos (alumno, manual, nombre, pasos, actualizado) VALUES (?, ?, ?, ?, ?)
   ON CONFLICT (alumno, manual) DO UPDATE SET
   nombre = excluded.nombre, pasos = excluded.pasos, actualizado = excluded.actualizado`,
).bind(student.alumno, student.manual, student.nombre, JSON.stringify(student.pasos), now);

const saveAttempt = (db, student, result, now) => db.prepare(
  `INSERT INTO intentos (alumno, manual, nombre, aciertos, total, respuestas, creado)
   VALUES (?, ?, ?, ?, ?, ?, ?)`,
).bind(student.alumno, student.manual, student.nombre, result.aciertos, result.total,
  JSON.stringify(result.respuestas), now);

// Devuelve si todavía se puede avisar a Slack hoy.
async function checkDailyLimits(db, student, now) {
  const since = new Date(now.getTime() - DAY_MS).toISOString();
  const row = await db.prepare(
    `SELECT COUNT(*) AS todos,
     COALESCE(SUM(alumno = ? AND manual = ?), 0) AS propios
     FROM intentos WHERE creado > ?`,
  ).bind(student.alumno, student.manual, since).first();
  if (row.propios >= MAX_ATTEMPTS_PER_DAY) throw new HttpError(429, 'Ya usaste tus intentos de hoy. Relee el manual y vuelve mañana.');
  return row.todos < MAX_NOTICES_PER_DAY;
}

export function slackMessage(student, result, intento) {
  const estado = result.aprobado ? 'aprobado' : 'por repasar';
  const releer = result.releer.length ? `\nPara releer: ${result.releer.join(', ')}` : '';
  return `*${student.nombre}* hizo el quiz de lectura «${student.quiz.titulo}»\n`
    + `Resultado: *${result.aciertos} de ${result.total}* (${estado}), intento ${intento}\n`
    + `Pasos marcados como listos: ${student.pasos.length} de ${student.quiz.pasos}${releer}`;
}

// Un fallo de Slack no debe perder el resultado, que ya está guardado.
async function notifySlack(env, text) {
  if (!env.SLACK_WEBHOOK_URL) {
    console.error('Falta el secreto SLACK_WEBHOOK_URL');
    return false;
  }
  try {
    const response = await fetch(env.SLACK_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
      signal: AbortSignal.timeout(SLACK_TIMEOUT_MS),
    });
    if (!response.ok) console.error(`Slack respondió ${response.status}`);
    return response.ok;
  } catch (error) {
    console.error(`No se pudo contactar a Slack: ${error.name}`);
    return false;
  }
}

async function postProgress(request, env) {
  const student = await readStudent(request);
  await saveProgress(env.DB, student, new Date().toISOString()).run();
  return { guardado: true };
}

async function postResult(request, env) {
  const student = await readStudent(request);
  const result = grade(student.quiz, student.respuestas);
  const now = new Date();
  const canNotify = await checkDailyLimits(env.DB, student, now);
  await env.DB.batch([
    saveProgress(env.DB, student, now.toISOString()),
    saveAttempt(env.DB, student, result, now.toISOString()),
  ]);
  const history = await env.DB.prepare(
    'SELECT COUNT(*) AS intentos, MAX(aciertos) AS mejor FROM intentos WHERE alumno = ? AND manual = ?',
  ).bind(student.alumno, student.manual).first();
  const enviado = canNotify && await notifySlack(env, slackMessage(student, result, history.intentos));
  const { aciertos, total, aprobado, fallos } = result;
  return { aciertos, total, aprobado, fallos, mejor: history.mejor, enviado };
}

const ROUTES = { '/progreso': postProgress, '/resultados': postResult };

export default {
  async fetch(request, env) {
    const headers = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN,
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'POST',
      'X-Content-Type-Options': 'nosniff',
      Vary: 'Origin',
    };
    const reply = (status, body) => Response.json(body, { status, headers });
    try {
      if (request.headers.get('Origin') !== env.ALLOWED_ORIGIN) throw new HttpError(403, 'Origen no permitido.');
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
      const { pathname } = new URL(request.url);
      if (!Object.hasOwn(ROUTES, pathname)) throw new HttpError(404, 'No encontrado.');
      if (request.method !== 'POST') throw new HttpError(405, 'Método no permitido.');
      const { success } = await env.LIMITE.limit({ key: `${request.headers.get('CF-Connecting-IP')}${pathname}` });
      if (!success) throw new HttpError(429, 'Demasiadas solicitudes. Espera un minuto.');
      return reply(200, await ROUTES[pathname](request, env));
    } catch (error) {
      if (error instanceof HttpError) return reply(error.status, { error: error.message });
      console.error(error);
      return reply(500, { error: 'Algo falló al guardar. Inténtalo de nuevo.' });
    }
  },
};
