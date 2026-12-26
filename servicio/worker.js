// Guarda el avance de los alumnos en D1 y envía los resultados del quiz a Slack.
import { createSession, endSession, finishLogin, requireUser, startLogin } from './auth.js';
import { HttpError } from './http.js';
import { findQuiz, listManuals } from './quizzes.js';

const PASS_RATIO = 0.8;
// Quienes administran el curso ven todos los niveles abiertos. Va el número de cuenta, que no cambia ni se reutiliza.
const ADMINS = ['github:14812743']; // cswni
const MAX_BODY_CHARS = 4000;
const MAX_ATTEMPTS_PER_DAY = 10; // por alumno y manual
const MAX_NOTICES_PER_DAY = 100; // en total: después se guarda el resultado sin avisar a Slack
const SLACK_TIMEOUT_MS = 8000;
const DAY_MS = 24 * 60 * 60 * 1000;

const isObject = value => typeof value === 'object' && value !== null && !Array.isArray(value);

async function readBody(request) {
  const text = await request.text();
  if (text.length > MAX_BODY_CHARS) throw new HttpError(413, 'La solicitud es demasiado grande.');
  let body;
  try { body = JSON.parse(text); } catch { throw new HttpError(400, 'La solicitud no es válida.'); }
  if (!isObject(body)) throw new HttpError(400, 'La solicitud no es válida.');
  return body;
}

async function requireQuiz(env, manual) {
  const quiz = await findQuiz(env, manual);
  if (!quiz) throw new HttpError(404, 'Ese manual no existe.');
  return quiz;
}

// Un nivel se abre al aprobar el anterior. Los que el alumno ya empezó siguen abiertos aunque cambie el orden del curso.
async function readOpenManuals(env, alumno) {
  if (ADMINS.includes(alumno)) return listManuals(env);
  const [manuals, { results: rows }] = await Promise.all([
    listManuals(env),
    env.DB.prepare(
      `SELECT manual, MAX(aciertos * 1.0 / total) AS nota FROM intentos WHERE alumno = ?1 GROUP BY manual
       UNION ALL SELECT manual, 0 AS nota FROM progresos WHERE alumno = ?1`,
    ).bind(alumno).all(),
  ]);
  const started = new Set(rows.map(({ manual }) => manual));
  const passed = new Set(rows.filter(({ nota }) => nota >= PASS_RATIO).map(({ manual }) => manual));
  return manuals.filter((manual, index) => index === 0 || started.has(manual) || passed.has(manuals[index - 1]));
}

async function readStudent(request, env) {
  const user = await requireUser(request, env);
  const body = await readBody(request);
  const quiz = await requireQuiz(env, body.manual);
  if (!(await readOpenManuals(env, user.alumno)).includes(body.manual)) {
    throw new HttpError(403, 'Este nivel está cerrado. Aprueba antes el quiz del nivel anterior.');
  }
  const valid = Array.from({ length: quiz.pasos }, (_, i) => `paso-${i + 1}`);
  const pasos = Array.isArray(body.pasos) ? valid.filter(id => body.pasos.includes(id)) : [];
  return { ...user, manual: body.manual, pasos, quiz, respuestas: body.respuestas };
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

// El límite va dentro del INSERT para que varios envíos simultáneos no puedan saltárselo.
const saveAttempt = (db, student, result, now, since) => db.prepare(
  `INSERT INTO intentos (alumno, manual, nombre, aciertos, total, respuestas, creado)
   SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7
   WHERE (SELECT COUNT(*) FROM intentos WHERE alumno = ?1 AND manual = ?2 AND creado > ?8) < ?9`,
).bind(student.alumno, student.manual, student.nombre, result.aciertos, result.total,
  JSON.stringify(result.respuestas), now, since, MAX_ATTEMPTS_PER_DAY);

const readHistory = (db, student, since) => db.prepare(
  `SELECT COUNT(*) AS intentos, MAX(aciertos) AS mejor,
   (SELECT COUNT(*) FROM intentos WHERE creado > ?3) AS recientes
   FROM intentos WHERE alumno = ?1 AND manual = ?2`,
).bind(student.alumno, student.manual, since).first();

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

async function getProgress(request, env) {
  const { alumno, nombre } = await requireUser(request, env);
  const manual = new URL(request.url).searchParams.get('manual');
  await requireQuiz(env, manual);
  const row = await env.DB.prepare(
    `SELECT (SELECT pasos FROM progresos WHERE alumno = ?1 AND manual = ?2) AS pasos,
     (SELECT MAX(aciertos) FROM intentos WHERE alumno = ?1 AND manual = ?2) AS mejor`,
  ).bind(alumno, manual).first();
  const abierto = (await readOpenManuals(env, alumno)).includes(manual);
  return { usuario: nombre, pasos: JSON.parse(row.pasos ?? '[]'), mejor: row.mejor, abierto };
}

// Los datos del perfil y un renglón por manual, para la portada.
async function getSummary(request, env) {
  const { alumno, nombre } = await requireUser(request, env);
  const attempts = env.DB.prepare(
    `SELECT manual, aciertos AS mejor, total, intentos, ultimo FROM (
       SELECT manual, aciertos, total,
       ROW_NUMBER() OVER (PARTITION BY manual ORDER BY aciertos * 1.0 / total DESC) AS puesto,
       COUNT(*) OVER (PARTITION BY manual) AS intentos,
       MAX(creado) OVER (PARTITION BY manual) AS ultimo
       FROM intentos WHERE alumno = ?
     ) WHERE puesto = 1`,
  ).bind(alumno).all();
  const progress = env.DB.prepare(
    'SELECT manual, json_array_length(pasos) AS pasos, actualizado FROM progresos WHERE alumno = ?',
  ).bind(alumno).all();
  const [{ results: manuales }, { results: avances }, abiertos] = await Promise.all([attempts, progress, readOpenManuals(env, alumno)]);
  const foto = `https://avatars.githubusercontent.com/u/${alumno.replace('github:', '')}?s=192`;
  return { usuario: nombre, foto, manuales, avances, abiertos };
}

async function postProgress(request, env) {
  const student = await readStudent(request, env);
  await saveProgress(env.DB, student, new Date().toISOString()).run();
  return { guardado: true };
}

async function postResult(request, env) {
  const student = await readStudent(request, env);
  const result = grade(student.quiz, student.respuestas);
  const now = new Date();
  const since = new Date(now.getTime() - DAY_MS).toISOString();
  const [, attempt] = await env.DB.batch([
    saveProgress(env.DB, student, now.toISOString()),
    saveAttempt(env.DB, student, result, now.toISOString(), since),
  ]);
  if (!attempt.meta.changes) throw new HttpError(429, 'Ya usaste tus intentos de hoy. Relee el manual y vuelve mañana.');
  const history = await readHistory(env.DB, student, since);
  const enviado = history.recientes <= MAX_NOTICES_PER_DAY
    && await notifySlack(env, slackMessage(student, result, history.intentos));
  const { aciertos, total, aprobado, fallos } = result;
  return { aciertos, total, aprobado, fallos, mejor: history.mejor, enviado };
}

// Las abre el navegador como página, así que llegan sin cabecera Origin.
const PAGES = { '/entrar': startLogin, '/callback': finishLogin };
const API = {
  'POST /sesion': async (request, env) => createSession(await readBody(request), env),
  'POST /salir': endSession,
  'GET /progreso': getProgress,
  'GET /resumen': getSummary,
  'POST /progreso': postProgress,
  'POST /resultados': postResult,
};

async function checkRate(request, env, pathname) {
  const { success } = await env.LIMITE.limit({ key: `${request.headers.get('CF-Connecting-IP')}${pathname}` });
  if (!success) throw new HttpError(429, 'Demasiadas solicitudes. Espera un minuto.');
}

export default {
  async fetch(request, env) {
    const headers = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN,
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Methods': 'GET, POST',
      'Access-Control-Max-Age': '86400',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      Vary: 'Origin',
    };
    const reply = (status, body) => Response.json(body, { status, headers });
    try {
      const { pathname } = new URL(request.url);
      if (request.method === 'GET' && Object.hasOwn(PAGES, pathname)) {
        await checkRate(request, env, pathname);
        return await PAGES[pathname](request, env).catch(error => {
          if (error.status !== 503) throw error;
          return Response.redirect(`${env.SITE_URL}/`, 302);
        });
      }
      if (request.headers.get('Origin') !== env.ALLOWED_ORIGIN) throw new HttpError(403, 'Origen no permitido.');
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
      const route = `${request.method} ${pathname}`;
      if (!Object.hasOwn(API, route)) throw new HttpError(404, 'No encontrado.');
      await checkRate(request, env, pathname);
      return reply(200, await API[route](request, env));
    } catch (error) {
      if (error instanceof HttpError) return reply(error.status, { error: error.message });
      console.error(error);
      return reply(500, { error: 'Algo falló al guardar. Inténtalo de nuevo.' });
    }
  },
};
