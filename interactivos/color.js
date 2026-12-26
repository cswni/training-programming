// Mezcla rojo, verde y azul y mira el color en hexadecimal.
import { element, field, live } from './piezas.js';

const hex = number => number.toString(16).toUpperCase().padStart(2, '0');

export function montar(node) {
  const sample = element('div', { className: 'muestra' });
  const text = live();
  const sliders = [['Rojo', 255], ['Verde', 198], ['Azul', 41]].map(([name, value]) => {
    const input = element('input', { type: 'range', min: 0, max: 255 });
    input.value = value;
    input.addEventListener('input', () => show());
    return [name, input];
  });
  const show = () => {
    const values = sliders.map(([, input]) => Number(input.value));
    const code = `#${values.map(hex).join('')}`;
    sample.style.background = code;
    text.replaceChildren(element('code', { textContent: code }), ` ${sliders.map(([name], index) => `${name}: ${values[index]} es ${hex(values[index])}`).join('. ')}.`);
  };
  node.append(sample, ...sliders.map(([name, input]) => field(name, input)), text);
  show();
}
