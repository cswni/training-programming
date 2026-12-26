// El mapa: caminos, niveles abiertos o cerrados, el explorador y la ceremonia al abrir algo nuevo.
import { openLevel } from './nivel.js';
import { play } from './sonido.js';
import { byId, count, element, icon } from './util.js';

const WALK_MS = 1500;
const PORTAL_MS = 700;
const FOG_MS = 1500;
const TOAST_MS = 9000;
const HERO_LIFT = 22; // el explorador se para sobre la ficha del nivel
const isCalm = matchMedia('(prefers-reduced-motion:reduce)');
const wait = ms => new Promise(resolve => { setTimeout(resolve, isCalm.matches ? 0 : ms); });

const hero = icon('m-bit', 'bit quieto');
let spot = null; // dónde está el explorador: { world, at }

const worlds = [...document.querySelectorAll('.mundo')].map(section => ({
  section,
  name: `${section.dataset.articulo} ${section.querySelector('h3').textContent}`,
  board: section.querySelector('.tablero'),
  exit: section.querySelector('.salida'),
  nodes: [...section.querySelectorAll('.nivel')],
  relic: { id: section.dataset.reliquia, name: section.dataset.premio },
  points: [],
  segments: [],
  reached: 0,
}));

const ofWorld = ({ name }) => `de ${name}`.replace('de el ', 'del ');

// Curva suave que pasa por todos los puntos, partida en un tramo por nivel.
const curve = points => points.slice(1).map((end, index) => {
  const start = points[index];
  const before = points[index - 1] ?? start;
  const after = points[index + 2] ?? end;
  const control = (from, a, b, sign) => `${from.x + sign * (b.x - a.x) / 6} ${from.y + sign * (b.y - a.y) / 6}`;
  return `C${control(start, before, end, 1)} ${control(end, start, after, -1)} ${end.x} ${end.y}`;
});
const route = ({ points, segments }, until) => (points.length ? `M${points[0].x} ${points[0].y}${segments.slice(0, until).join('')}` : '');

function moveHero(x, y, isLeft = false) {
  hero.style.transform = `translate(${x}px,${y - HERO_LIFT}px) translate(-50%,-100%) scaleX(${isLeft ? -1 : 1})`;
}
function placeHero(world, at) {
  spot = { world, at };
  if (hero.parentElement !== world.board) world.board.append(hero);
  const { x, y } = world.points[at];
  moveHero(x, y);
}

function drawWorld(world) {
  world.points = [...world.nodes, world.exit].map(({ offsetLeft: x, offsetTop: y }) => ({ x, y }));
  world.segments = curve(world.points);
  const [edge, path, done] = world.board.querySelectorAll('.camino path');
  edge.setAttribute('d', route(world));
  path.setAttribute('d', route(world));
  done.setAttribute('d', route(world, world.reached));
  if (spot?.world === world && !hero.classList.contains('camina')) placeHero(world, spot.at);
}

async function walk(world, from) {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', `M${world.points[from].x} ${world.points[from].y}${world.segments[from]}`);
  const length = path.getTotalLength();
  if (!isCalm.matches) {
    hero.classList.replace('quieto', 'camina');
    const start = performance.now();
    await new Promise(resolve => {
      const step = now => {
        const progress = Math.min((now - start) / WALK_MS, 1);
        const { x, y } = path.getPointAtLength(length * progress);
        const ahead = path.getPointAtLength(Math.min(length * progress + 2, length));
        moveHero(x, y, ahead.x < x);
        if (progress < 1) requestAnimationFrame(step); else resolve();
      };
      requestAnimationFrame(step);
    });
    hero.classList.replace('camina', 'quieto');
  }
  world.reached = Math.max(world.reached, from + 1);
  drawWorld(world);
  placeHero(world, from + 1);
}

function announce(picture, text) {
  const toast = byId('hallazgo');
  toast.replaceChildren(icon(picture), element('span', { textContent: text }));
  setTimeout(() => { if (toast.textContent === text) toast.replaceChildren(); }, TOAST_MS);
}

export function createMap(levels) {
  const nodeOf = new Map(worlds.flatMap(({ nodes }) => nodes).map(node => [node.querySelector('a').dataset.nivel, node]));
  const worldOf = level => worlds.find(({ nodes }) => nodes.includes(nodeOf.get(level.slug)));
  const indexOf = level => worldOf(level).nodes.indexOf(nodeOf.get(level.slug));
  let states = new Map();

  const drawNode = (level, state, isCurrent) => {
    const node = nodeOf.get(level.slug);
    node.classList.toggle('cerrado', !state.isOpen);
    node.classList.toggle('superado', state.isPassed);
    node.classList.toggle('actual', isCurrent);
    const stars = state.stars.filter(Boolean).length;
    node.querySelector('.estrellas')?.remove();
    if (state.isOpen) node.querySelector('.rotulo').append(element('span', { className: 'estrellas' }, ...state.stars.map(isDone => icon('m-estrella', isDone ? 'ok' : ''))));
    node.querySelector('a').setAttribute('aria-label', `Nivel ${level.number}, ${level.title}: ${state.isOpen ? `${state.isPassed ? 'superado' : 'abierto'}, ${stars} de 3 estrellas` : 'cerrado'}`);
  };

  const drawState = (world, index) => {
    const own = levels.filter(level => worldOf(level) === world);
    const open = own.filter(level => states.get(level).isOpen);
    const passed = own.filter(level => states.get(level).isPassed).length;
    const stars = own.reduce((total, level) => total + states.get(level).stars.filter(Boolean).length, 0);
    const isComplete = passed === own.length;
    world.reached = isComplete ? own.length : Math.max(0, ...open.map(level => own.indexOf(level)));
    world.section.classList.toggle('cerrado', !open.length);
    world.section.classList.toggle('completo', isComplete);
    world.section.querySelector('.cuenta-mundo').textContent = open.length ? `${passed} de ${own.length} niveles superados, ${stars} de ${own.length * 3} estrellas` : '';
    const notice = world.section.querySelector('.aviso-mundo');
    notice.hidden = open.length > 0;
    if (!open.length) {
      const before = levels.filter(level => worldOf(level) === worlds[index - 1]);
      const missing = before.filter(level => !states.get(level).isPassed).length;
      notice.replaceChildren(icon('m-candado'), missing === before.length
        ? `Para despejar la niebla, supera los ${before.length} niveles ${ofWorld(worlds[index - 1])}.`
        : `Para despejar la niebla, te ${missing === 1 ? 'falta 1 nivel' : `faltan ${missing} niveles`} ${ofWorld(worlds[index - 1])}.`);
    }
    drawWorld(world);
  };

  const currentLevel = () => levels.find(level => states.get(level).isOpen && !states.get(level).isPassed);
  const show = nextStates => {
    states = nextStates;
    const current = currentLevel();
    for (const level of levels) drawNode(level, states.get(level), level === current);
    worlds.forEach(drawState);
    if (current) placeHero(worldOf(current), indexOf(current));
    else placeHero(worlds.at(-1), worlds.at(-1).nodes.length);
  };

  const focusOn = async target => {
    target.scrollIntoView({ block: 'center', behavior: isCalm.matches ? 'auto' : 'smooth' });
    await wait(PORTAL_MS);
  };

  // «passed» es el nivel recién superado; «opened», el que se abre. Al terminar el curso no se abre ninguno.
  // Si entretanto cambia la sesión o llega otro resumen, la ceremonia se corta y queda lo más reciente.
  const celebrate = async (passed, opened, finalStates, isCurrent) => {
    const stop = () => {
      if (isCurrent()) return false;
      hero.style.opacity = '';
      show(states);
      return true;
    };
    const world = worldOf(passed);
    const at = indexOf(passed);
    placeHero(world, at);
    await focusOn(nodeOf.get(passed.slug));
    if (stop()) return;
    await walk(world, at);
    if (stop()) return;
    if (opened && worldOf(opened) === world) {
      play('abrir');
      show(finalStates);
      announce('m-estrella', `Se abrió el nivel ${opened.number}: ${opened.title}`);
      return;
    }
    world.section.classList.add('completo');
    play('mundo');
    announce(world.relic.id, `Completaste ${world.name} y ganaste una reliquia: ${world.relic.name}.${opened ? '' : ' Terminaste el curso.'}`);
    await wait(PORTAL_MS);
    if (stop()) return;
    if (!opened) { show(finalStates); return; }
    hero.style.opacity = 0;
    await wait(PORTAL_MS);
    await focusOn(worldOf(opened).board);
    if (stop()) return;
    show(finalStates);
    await wait(FOG_MS);
    if (stop()) return;
    hero.style.opacity = '';
    announce(world.relic.id, `Descubriste ${worldOf(opened).name}. Llevas contigo: ${world.relic.name}.`);
  };

  for (const level of levels) {
    const node = nodeOf.get(level.slug);
    node.querySelector('.ficha').append(icon('m-candado', 'cierre'));
    node.querySelector('a').addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || !states.has(level)) return;
      event.preventDefault();
      play('paso');
      openLevel(level, states.get(level), levels[levels.indexOf(level) - 1]);
    });
  }

  const resize = new ResizeObserver(entries => { for (const { target } of entries) drawWorld(worlds.find(({ board }) => board === target)); });
  const sight = new IntersectionObserver(entries => { for (const { target, isIntersecting } of entries) target.classList.toggle('a-la-vista', isIntersecting); });
  for (const { board, section } of worlds) { resize.observe(board); sight.observe(section); }

  const relics = () => worlds.map(({ relic, name, section }) => ({ ...relic, world: name, isWon: section.classList.contains('completo') }));
  return { show, celebrate, relics };
}
