// Corta un texto en trozos parecidos a tokens. Es una aproximación: cada modelo tiene su propio reparto.
import { count, element, field, live } from './piezas.js';

const LONGEST = 5;
const split = text => (text.match(/\s?[\p{L}]+|\s?\d{1,3}|\s?[^\s\p{L}\d]|\s+/gu) ?? []).flatMap(piece => {
  const [space, word] = [piece.match(/^\s/)?.[0] ?? '', piece.trimStart()];
  if (word.length <= LONGEST + 1) return [piece];
  const parts = word.match(new RegExp(`.{1,${LONGEST - 1}}`, 'gu'));
  return [space + parts[0], ...parts.slice(1)];
});

export function montar(node) {
  const input = element('textarea', { rows: 3, maxLength: 400, value: 'Hola, ¿me ayudas a programar una calculadora en Python?' });
  const view = element('p', { className: 'trozos' });
  const text = live();
  const show = () => {
    const pieces = split(input.value);
    view.replaceChildren(...pieces.map(piece => element('span', { textContent: piece.replace(/ /g, '·').replace(/\n/g, '↵') })));
    const words = input.value.match(/[\p{L}\d]+/gu)?.length ?? 0;
    text.textContent = `${count(words, 'palabra', 'palabras')}, ${count(input.value.length, 'carácter', 'caracteres')} y unos ${count(pieces.length, 'token', 'tokens')}.`;
  };
  input.addEventListener('input', show);
  node.append(field('Escribe un texto', input), view, text);
  show();
}
