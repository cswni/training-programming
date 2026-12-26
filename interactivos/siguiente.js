// Un modelo de lenguaje de juguete: probabilidades inventadas para ver cómo se elige el texto, pieza a pieza.
import { button, element, field, live, row } from './piezas.js';

const START = 'El gato';
const NEXT = {
  gato: { duerme: 46, come: 27, salta: 18, programa: 9 },
  duerme: { en: 52, sobre: 31, toda: 17 }, come: { en: 40, pescado: 38, despacio: 22 }, salta: { sobre: 55, en: 29, feliz: 16 }, programa: { en: 58, toda: 25, feliz: 17 },
  en: { casa: 44, silencio: 32, Python: 24 }, sobre: { el: 100 }, el: { teclado: 41, sofá: 39, tejado: 20 }, toda: { la: 100 }, la: { tarde: 54, noche: 46 },
};
const last = text => text.split(' ').at(-1);

// La temperatura aplana o afila las probabilidades.
function heat(options, temperature) {
  const powered = Object.entries(options).map(([word, weight]) => [word, (weight / 100) ** (1 / temperature)]);
  const total = powered.reduce((sum, [, weight]) => sum + weight, 0);
  return powered.map(([word, weight]) => [word, weight / total]);
}
function draw(options) {
  let point = Math.random();
  return (options.find(([, weight]) => { point -= weight; return point < 0; }) ?? options.at(-1))[0];
}

export function montar(node) {
  let text = START;
  const phrase = live('caso');
  const bars = element('ul', { className: 'probabilidades' });
  const slider = element('input', { type: 'range', min: 0.2, max: 2, step: 0.1 });
  slider.value = 1;
  const options = () => (NEXT[last(text)] ? heat(NEXT[last(text)], Number(slider.value)) : []);
  const add = word => { text = `${text} ${word}`; show(); };
  const likely = button('Tomar la más probable', () => add(options().toSorted((a, b) => b[1] - a[1])[0][0]), 'principal');
  const random = button('Sortear', () => add(draw(options())), 'principal');
  const show = () => {
    const list = options();
    phrase.textContent = list.length ? `${text} …` : `${text}.`;
    bars.replaceChildren(...list.map(([word, weight]) => {
      const bar = element('i');
      bar.style.width = `${weight * 100}%`;
      return element('li', {}, element('span', { textContent: word }), bar, element('b', { textContent: `${Math.round(weight * 100)} %` }));
    }));
    likely.disabled = random.disabled = !list.length;
  };
  slider.addEventListener('input', show);
  node.append(phrase, bars, field('Temperatura: menos es más predecible, más es más variado', slider), row(likely, random, button('Empezar de nuevo', () => { text = START; show(); })));
  show();
}
