// Ocho interruptores que forman un número, visto en cuatro bases.
import { button, element, field, live, row } from './piezas.js';

const BASES = [['Decimal', 10, /^\d+$/], ['Binario', 2, /^[01]+$/], ['Octal', 8, /^[0-7]+$/], ['Hexadecimal', 16, /^[0-9a-f]+$/i]];
const BITS = [128, 64, 32, 16, 8, 4, 2, 1];
const MAX = 255;

export function montar(node) {
  let value = 77;
  const notice = live();
  const bits = BITS.map(weight => button('', () => { value ^= weight; show(); }, 'bit-boton'));
  const inputs = BASES.map(([name, base, valid]) => {
    const input = element('input', { type: 'text', spellcheck: false, autocomplete: 'off' });
    input.addEventListener('input', () => {
      const text = input.value.trim();
      const number = parseInt(text, base);
      if (!valid.test(text) || number > MAX) {
        notice.textContent = `Escribe un número ${name.toLowerCase()} entre 0 y ${MAX.toString(base).toUpperCase()}.`;
        return;
      }
      value = number;
      show(input);
    });
    return input;
  });
  const show = source => {
    BITS.forEach((weight, index) => {
      const isOn = (value & weight) > 0;
      bits[index].replaceChildren(element('b', { textContent: isOn ? '1' : '0' }), element('small', { textContent: weight }));
      bits[index].setAttribute('aria-pressed', String(isOn));
      bits[index].setAttribute('aria-label', `Bit de ${weight}`);
    });
    BASES.forEach(([, base], index) => { if (inputs[index] !== source) inputs[index].value = base === 2 ? value.toString(2).padStart(8, '0') : value.toString(base).toUpperCase(); });
    const used = BITS.filter(weight => value & weight);
    notice.textContent = used.length ? `${used.join(' + ')} = ${value}` : 'Todos los bits apagados: 0';
  };
  node.append(element('div', { className: 'bits' }, ...bits), notice, row(...BASES.map(([name], index) => field(name, inputs[index]))));
  show();
}
