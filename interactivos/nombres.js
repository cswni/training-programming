// Escribe una frase y mírala en cada estilo.
import { element, field } from './piezas.js';

const capital = word => word[0].toUpperCase() + word.slice(1);
const STYLES = [
  ['camelCase', words => words.map((word, index) => (index ? capital(word) : word)).join('')],
  ['PascalCase', words => words.map(capital).join('')],
  ['snake_case', words => words.join('_')],
  ['SCREAMING_SNAKE_CASE', words => words.join('_').toUpperCase()],
  ['kebab-case', words => words.join('-')],
];
const readWords = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().match(/[a-z0-9]+/g) ?? [];

export function montar(node) {
  const input = element('input', { type: 'text', value: 'Total de la compra', maxLength: 60, spellcheck: false });
  const list = element('dl', { className: 'resultados' });
  const show = () => {
    const words = readWords(input.value);
    list.replaceChildren(...STYLES.flatMap(([name, join]) => [
      element('dt', { textContent: name }), element('dd', {}, element('code', { textContent: words.length ? join(words) : 'escribe algo' }))]));
  };
  input.addEventListener('input', show);
  node.append(field('Escribe una frase', input), list);
  show();
}
