// Compara buscar uno por uno con buscar por mitades.
import { button, count, element, live, row } from './piezas.js';

const NUMBERS = [3, 8, 12, 17, 21, 26, 30, 35, 41, 46, 52, 58, 63, 71, 80, 94];

const linear = target => NUMBERS.slice(0, NUMBERS.indexOf(target) + 1).map((_, index) => index);
function binary(target) {
  const visited = [];
  let [low, high] = [0, NUMBERS.length - 1];
  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    visited.push(middle);
    if (NUMBERS[middle] === target) break;
    if (NUMBERS[middle] < target) low = middle + 1; else high = middle - 1;
  }
  return visited;
}

export function montar(node) {
  let target = 71;
  const text = live();
  const cards = NUMBERS.map(number => button(String(number), () => { target = number; clear(); }));
  const paint = (visited, method) => {
    cards.forEach((card, index) => {
      const order = visited.indexOf(index);
      card.className = order < 0 ? 'descartada' : index === visited.at(-1) ? 'hallada' : 'visitada';
      card.replaceChildren(String(NUMBERS[index]), element('small', { textContent: order < 0 ? '' : `${order + 1}.º` }));
    });
    text.textContent = `${method}: encontró el ${target} después de mirar ${count(visited.length, 'tarjeta', 'tarjetas')}.`;
  };
  const clear = () => {
    cards.forEach((card, index) => { card.className = NUMBERS[index] === target ? 'buscada' : ''; card.replaceChildren(String(NUMBERS[index]), element('small')); });
    text.textContent = `Vas a buscar el ${target}. Pulsa otra tarjeta para cambiarlo.`;
  };
  node.append(element('div', { className: 'tarjetas' }, ...cards), text,
    row(button('Una por una', () => paint(linear(target), 'Una por una'), 'principal'), button('Por mitades', () => paint(binary(target), 'Por mitades'), 'principal')));
  clear();
}
