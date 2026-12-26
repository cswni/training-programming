// La ficha que se abre al tocar un nivel del mapa.
import { byId, count, element, icon } from './util.js';

const shortDate = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short', year: 'numeric' });

const starRow = (isDone, text) => element('li', { className: isDone ? 'ok' : '' }, icon('m-estrella'),
  element('span', {}, text, element('span', { className: 'oculto', textContent: isDone ? ': conseguida' : ': pendiente' })));

const scoreText = ({ quiz }) => quiz
  ? `Mejor puntaje: ${quiz.mejor} de ${quiz.total}. ${count(quiz.intentos, 'intento', 'intentos')}, el último el ${shortDate.format(new Date(quiz.ultimo))}.`
  : '';

export function openLevel(level, state, previous) {
  const [allSteps, passed, perfect] = state.stars;
  byId('nivel-titulo').textContent = `${level.number}. ${level.title}`;
  byId('nivel-texto').textContent = level.text;
  byId('nivel-dibujo').replaceChildren(level.row.querySelector('svg').cloneNode(true));
  byId('nivel-logros').replaceChildren(
    starRow(allSteps, `Todos los pasos listos (${state.steps} de ${level.steps})`),
    starRow(passed, 'Quiz aprobado'),
    starRow(perfect, 'Quiz sin errores'));
  byId('nivel-marca').textContent = state.isOpen ? scoreText(state) : `Este nivel está cerrado. Para abrirlo, aprueba el quiz del nivel ${previous.number}: ${previous.title}.`;
  const enter = byId('nivel-entrar');
  enter.hidden = !state.isOpen;
  enter.href = level.href;
  enter.textContent = state.isPassed ? 'Volver a este nivel' : state.isStarted ? 'Continuar este nivel' : 'Entrar al nivel';
  byId('nivel').showModal();
}

byId('nivel').addEventListener('click', event => { if (event.target === event.currentTarget) event.currentTarget.close(); });
byId('nivel-cerrar').addEventListener('click', () => byId('nivel').close());
