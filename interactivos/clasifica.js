// Muestra un caso, pide elegir y explica por qué.
import { button, element, live, row, shuffle } from './piezas.js';

export function montar(node, { opciones, filas }) {
  let cases = shuffle(filas);
  let at = 0;
  let right = 0;
  const place = element('p', { className: 'cuenta-juego' });
  const item = element('p', { className: 'caso' });
  const answer = live();
  const next = button('Siguiente', () => { at += 1; show(); }, 'principal');
  const buttons = opciones.map(option => button(option, () => {
    const [, correct, why] = cases[at];
    const isRight = option === correct;
    right += Number(isRight);
    for (const one of buttons) { one.disabled = true; one.classList.toggle('acierto', one.textContent === correct); }
    answer.replaceChildren(element('strong', { textContent: isRight ? 'Correcto. ' : `Es ${correct}. ` }), why);
    next.hidden = false;
    next.focus();
  }));
  const again = button('Jugar otra vez', () => { cases = shuffle(filas); at = 0; right = 0; show(); }, 'principal');
  const show = () => {
    const isOver = at === cases.length;
    place.textContent = isOver ? 'Terminaste' : `${at + 1} de ${cases.length}`;
    item.textContent = isOver ? `Acertaste ${right} de ${cases.length}` : cases[at][0];
    for (const one of buttons) { one.hidden = isOver; one.disabled = false; one.classList.remove('acierto'); }
    answer.replaceChildren();
    next.hidden = true;
    again.hidden = !isOver;
  };
  node.append(place, item, row(...buttons), answer, row(next, again));
  show();
}
