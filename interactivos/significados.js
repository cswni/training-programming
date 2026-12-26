// Un mapa de palabras: las que se parecen en significado están cerca. Las posiciones son inventadas.
import { live, svg } from './piezas.js';

const WORDS = [['perro', 90, 70], ['gato', 132, 104], ['conejo', 76, 128], ['caballo', 168, 58], ['manzana', 330, 66], ['pera', 372, 100], ['pan', 410, 54], ['queso', 440, 112],
  ['Python', 118, 262], ['JavaScript', 196, 292], ['programa', 176, 236], ['error', 256, 262], ['alegría', 396, 236], ['risa', 446, 268], ['tristeza', 372, 288], ['calma', 424, 304]];
const NEAREST = 3;

export function montar(node) {
  const picture = svg('svg', { viewBox: '0 0 520 330', class: 'significados' });
  const lines = svg('g');
  const text = live();
  const select = (word, x, y) => {
    const near = WORDS.filter(([name]) => name !== word).map(([name, a, b]) => ({ name, a, b, far: Math.hypot(a - x, b - y) })).sort((p, q) => p.far - q.far).slice(0, NEAREST);
    lines.replaceChildren(...near.map(({ a, b }) => svg('path', { d: `M${x} ${y}L${a} ${b}` })));
    for (const group of picture.querySelectorAll('[role=button]')) group.classList.toggle('elegida', group.dataset.word === word);
    text.textContent = `Lo más cercano a «${word}»: ${near.map(({ name }) => name).join(', ')}.`;
  };
  const points = WORDS.map(([word, x, y]) => {
    const name = svg('text', { x, y: y - 12 });
    name.textContent = word;
    const group = svg('g', { role: 'button', tabindex: 0, 'data-word': word }, svg('circle', { cx: x, cy: y, r: 22, class: 'zona' }), svg('circle', { cx: x, cy: y, r: 7 }), name);
    group.addEventListener('click', () => select(word, x, y));
    group.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); select(word, x, y); } });
    return group;
  });
  picture.append(lines, ...points);
  node.append(picture, text);
  select(...WORDS[0]);
}
