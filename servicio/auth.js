// Inicio de sesión con GitHub.
//
// 1. La página guarda un verificador secreto y abre /entrar con su hash (el «reto»).
// 2. GitHub vuelve a /callback. El servicio comprueba el usuario y devuelve a la página un código de un solo uso.
// 3. La página cambia código + verificador por la sesión en /sesion.
//
// Así un enlace copiado o ajeno no sirve para entrar: falta el verificador, que nunca sale del navegador.
// El token de GitHub se usa una vez para leer el perfil público y no se guarda.
import { HttpError } from './http.js';
import { findQuiz } from './quizzes.js';

const LOGIN_MS = 10 * 60 * 1000;
const SESSION_MS = 90 * 24 * 60 * 60 * 1000;
const GITHUB_TIMEOUT_MS = 8000;
const HEX_64 = /^[0-9a-f]{64}$/;
const GITHUB_LOGIN = /^[a-z\d](?:[a-z\d_-]{0,99})$/i;

const toHex = bytes => [...new Uint8Array(bytes)].map(byte => byte.toString(16).padStart(2, '0')).join('');
const randomToken = () => toHex(crypto.getRandomValues(new Uint8Array(32)));
const sha256 = async text => toHex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
const fromNow = ms => new Date(Date.now() + ms).toISOString();
const isToken = value => typeof value === 'string' && HEX_64.test(value);

const redirect = location => new Response(null, {
  status: 302,
  headers: { Location: location, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' },
});
// Sin manual, la entrada empezó en la portada y vuelve a ella.
const returnUrl = (env, manual, fragment) => `${env.SITE_URL}/${manual ? `manuales/${manual}/` : ''}#${fragment}`;

const saveLogin = (db, row) => db.prepare(
  'INSERT INTO entradas (id, reto, manual, github_id, usuario, expira) VALUES (?, ?, ?, ?, ?, ?)',
).bind(row.id, row.reto, row.manual, row.githubId ?? null, row.usuario ?? null, fromNow(LOGIN_MS));

export async function startLogin(request, env) {
  const { searchParams } = new URL(request.url);
  const manual = searchParams.get('manual') ?? '';
  const reto = searchParams.get('reto');
  if (!isToken(reto) || (manual && !await findQuiz(env, manual))) throw new HttpError(400, 'El enlace para entrar no es válido.');
  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
    console.error('Faltan GITHUB_CLIENT_ID o GITHUB_CLIENT_SECRET');
    return redirect(returnUrl(env, manual, 'entrada=error'));
  }
  const state = randomToken();
  const now = new Date().toISOString();
  await env.DB.batch([
    env.DB.prepare('DELETE FROM entradas WHERE expira < ?').bind(now),
    env.DB.prepare('DELETE FROM sesiones WHERE expira < ?').bind(now),
    saveLogin(env.DB, { id: await sha256(state), reto, manual }),
  ]);
  const query = new URLSearchParams({
    client_id: env.GITHUB_CLIENT_ID,
    redirect_uri: `${new URL(request.url).origin}/callback`,
    state,
    prompt: 'select_account', // en una computadora compartida, permite elegir otra cuenta
  });
  return redirect(`https://github.com/login/oauth/authorize?${query}`);
}

async function githubJson(url, init) {
  const response = await fetch(url, {
    ...init,
    headers: { Accept: 'application/json', 'User-Agent': 'manuales-aprender', ...init.headers },
    signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`GitHub respondió ${response.status}`);
  return response.json();
}

async function fetchGithubUser(code, env) {
  const { access_token: token } = await githubJson('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code }),
  });
  if (typeof token !== 'string') throw new Error('GitHub no aceptó el código');
  const user = await githubJson('https://api.github.com/user', { headers: { Authorization: `Bearer ${token}` } });
  if (!Number.isSafeInteger(user.id) || !GITHUB_LOGIN.test(user.login)) throw new Error('GitHub devolvió un perfil no válido');
  return user;
}

export async function finishLogin(request, env) {
  const { searchParams } = new URL(request.url);
  const state = searchParams.get('state');
  const login = isToken(state) && await env.DB.prepare(
    'DELETE FROM entradas WHERE id = ? AND usuario IS NULL AND expira > ? RETURNING reto, manual',
  ).bind(await sha256(state), new Date().toISOString()).first();
  if (!login) return redirect(`${env.SITE_URL}/`);

  const code = searchParams.get('code');
  if (!code) return redirect(returnUrl(env, login.manual, 'entrada=cancelada'));
  try {
    const user = await fetchGithubUser(code, env);
    const ticket = randomToken();
    await saveLogin(env.DB, {
      id: await sha256(ticket), reto: login.reto, manual: login.manual, githubId: user.id, usuario: user.login,
    }).run();
    return redirect(returnUrl(env, login.manual, `codigo=${ticket}`));
  } catch (error) {
    console.error(`No se pudo entrar con GitHub: ${error.message}`);
    return redirect(returnUrl(env, login.manual, 'entrada=error'));
  }
}

export async function createSession(body, env) {
  if (!isToken(body.codigo) || !isToken(body.verificador)) throw new HttpError(400, 'La solicitud no es válida.');
  const login = await env.DB.prepare(
    'DELETE FROM entradas WHERE id = ? AND reto = ? AND usuario IS NOT NULL AND expira > ? RETURNING github_id, usuario',
  ).bind(await sha256(body.codigo), await sha256(body.verificador), new Date().toISOString()).first();
  if (!login) throw new HttpError(401, 'La entrada caducó. Vuelve a entrar con GitHub.');
  const token = randomToken();
  await env.DB.prepare('INSERT INTO sesiones (id, github_id, usuario, expira) VALUES (?, ?, ?, ?)')
    .bind(await sha256(token), login.github_id, login.usuario, fromNow(SESSION_MS)).run();
  return { sesion: token, usuario: login.usuario };
}

const bearerToken = request => request.headers.get('Authorization')?.replace(/^Bearer /, '');

export async function requireUser(request, env) {
  const token = bearerToken(request);
  const session = isToken(token) && await env.DB.prepare(
    'SELECT github_id, usuario FROM sesiones WHERE id = ? AND expira > ?',
  ).bind(await sha256(token), new Date().toISOString()).first();
  if (!session) throw new HttpError(401, 'Entra con GitHub para continuar.');
  return { alumno: `github:${session.github_id}`, nombre: session.usuario };
}

export async function endSession(request, env) {
  const token = bearerToken(request);
  if (isToken(token)) await env.DB.prepare('DELETE FROM sesiones WHERE id = ?').bind(await sha256(token)).run();
  return { cerrada: true };
}
