// Elige una compuerta, enciende las entradas y mira la salida y su tabla de verdad.
import { choice, element, live, row, svg, toggle } from './piezas.js';

const AND = 'M150 40h50a50 50 0 0 1 0 100h-50z';
const OR = 'M140 40h30c42 0 68 22 82 50-14 28-40 50-82 50h-30c18-32 18-68 0-100z';
const GATES = [
  ['Y (AND)', (a, b) => a && b, AND, 'Enciende solo si las dos entradas están encendidas.'],
  ['O (OR)', (a, b) => a || b, OR, 'Enciende si al menos una entrada está encendida.'],
  ['NO (NOT)', a => !a, 'M150 40l92 50-92 50z', 'Da lo contrario de su única entrada.'],
  ['O exclusivo (XOR)', (a, b) => a !== b, OR, 'Enciende si las entradas son distintas.'],
  ['NO-Y (NAND)', (a, b) => !(a && b), AND, 'Lo contrario de Y: apaga solo si las dos están encendidas.'],
];
const bit = value => (value ? '1' : '0');

export function montar(node) {
  const state = { gate: 0, a: true, b: false };
  const picture = svg('svg', { viewBox: '0 0 400 180', class: 'circuito', role: 'img' });
  const text = live();
  const table = element('table');
  const inputB = toggle('Entrada B', state.b, isOn => { state.b = isOn; show(); });
  const show = () => {
    const [name, compute, shape, rule] = GATES[state.gate];
    const isSingle = compute.length === 1;
    const out = compute(state.a, state.b);
    const hasBubble = state.gate === 2 || state.gate === 4;
    const wire = (d, isOn) => svg('path', { d, class: isOn ? 'cable vivo' : 'cable' });
    inputB.hidden = isSingle;
    picture.setAttribute('aria-label', `Compuerta ${name}: salida ${bit(out)}`);
    picture.replaceChildren(
      wire(isSingle ? 'M30 90H150' : 'M30 65H156', state.a), ...(isSingle ? [] : [wire('M30 115H156', state.b)]), wire('M250 90H330', out),
      svg('path', { d: shape, class: 'compuerta' }), ...(state.gate === 3 ? [svg('path', { d: 'M126 40c18 32 18 68 0 100', class: 'compuerta linea' })] : []),
      ...(hasBubble ? [svg('circle', { cx: state.gate === 2 ? 250 : 258, cy: 90, r: 8, class: 'compuerta' })] : []),
      svg('circle', { cx: 354, cy: 90, r: 26, class: out ? 'luz-salida viva' : 'luz-salida' }));
    text.textContent = `${rule} Ahora la salida es ${bit(out)}.`;
    const cases = isSingle ? [[false], [true]] : [[false, false], [false, true], [true, false], [true, true]];
    table.replaceChildren(
      element('tr', {}, ...(isSingle ? ['A', 'Salida'] : ['A', 'B', 'Salida']).map(title => element('th', { textContent: title }))),
      ...cases.map(([a, b]) => element('tr', { className: a === state.a && (isSingle || b === state.b) ? 'actual-fila' : '' },
        ...[a, ...(isSingle ? [] : [b]), compute(a, b)].map(value => element('td', { textContent: bit(value) })))));
  };
  node.append(choice('Compuerta', GATES.map(([name]) => name), index => { state.gate = index; show(); }),
    row(toggle('Entrada A', state.a, isOn => { state.a = isOn; show(); }), inputB), picture, text, table);
  show();
}
