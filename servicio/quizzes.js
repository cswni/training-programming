// Lee las claves de respuestas publicadas con el sitio. Así, agregar un manual no obliga a publicar el servicio.
import { HttpError } from './http.js';

const FRESH_MS = 5 * 60 * 1000;
const RETRY_MS = 15 * 1000; // un manual desconocido puede ser recién publicado
const TIMEOUT_MS = 8000;
let cache = { quizzes: null, at: 0 };

async function load(env) {
  try {
    const response = await fetch(`${env.SITE_URL}/quizzes.json`, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!response.ok) throw new Error(`el sitio respondió ${response.status}`);
    cache = { quizzes: await response.json(), at: Date.now() };
  } catch (error) {
    console.error(`No se pudieron leer los quizzes: ${error.message}`);
    if (!cache.quizzes) throw new HttpError(503, 'El quiz no está disponible ahora. Inténtalo en un minuto.');
    cache = { ...cache, at: Date.now() };
  }
}

// El orden de las claves es el del curso.
export async function listManuals(env) {
  if (!cache.quizzes || Date.now() - cache.at > FRESH_MS) await load(env);
  return Object.keys(cache.quizzes);
}

export async function findQuiz(env, manual) {
  if (typeof manual !== 'string') return null;
  const isKnown = () => cache.quizzes !== null && Object.hasOwn(cache.quizzes, manual);
  if (Date.now() - cache.at > (isKnown() ? FRESH_MS : RETRY_MS)) await load(env);
  return isKnown() ? cache.quizzes[manual] : null;
}
