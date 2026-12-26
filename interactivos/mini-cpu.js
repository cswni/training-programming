// Una CPU de juguete que suma dos números de la memoria con dos estilos de instrucciones.
import { button, choice, element, live, row } from './piezas.js';

const LOAD = (register, address) => ({ text: `CARGA ${register}, [${address}]`, run: s => ({ ...s, [register]: s[address] }), note: s => `Copia ${s[address]} de la casilla ${address} al registro ${register}.` });
const STORE = register => ({ text: `GUARDA [12], ${register}`, run: s => ({ ...s, 12: s[register] }), note: s => `Copia ${s[register]} del registro ${register} a la casilla 12.` });
const PROGRAMS = [
  ['Estilo RISC (ARM)', [LOAD('R1', 10), LOAD('R2', 11),
    { text: 'SUMA R3, R1, R2', run: s => ({ ...s, R3: s.R1 + s.R2 }), note: s => `Suma ${s.R1} y ${s.R2}. Los dos ya estaban en registros.` }, STORE('R3')]],
  ['Estilo CISC (x86)', [LOAD('R1', 10),
    { text: 'SUMA R1, [11]', run: s => ({ ...s, R1: s.R1 + s[11] }), note: s => `Una sola instrucción lee ${s[11]} de la memoria y lo suma a ${s.R1}.` }, STORE('R1')]],
];
const START = { 10: 5, 11: 3, 12: 0, R1: 0, R2: 0, R3: 0 };

export function montar(node) {
  let program = 0;
  let at = 0;
  let state = START;
  const code = element('ol', { className: 'programa' });
  const cells = element('div', { className: 'celdas' });
  const text = live();
  const cell = (name, value, isNew) => element('span', { className: isNew ? 'nueva' : '' }, element('small', { textContent: name }), element('b', { textContent: value }));
  const show = before => {
    const steps = PROGRAMS[program][1];
    code.replaceChildren(...steps.map((step, index) => element('li', { className: index === at ? 'ahora' : index < at ? 'hecha' : '' }, element('code', { textContent: step.text }))));
    cells.replaceChildren(...Object.keys(START).sort((a, b) => a.localeCompare(b)).map(key => cell(key[0] === 'R' ? `Registro ${key}` : `Memoria ${key}`, state[key], before && before[key] !== state[key])));
    next.disabled = at === steps.length;
  };
  const reset = () => { at = 0; state = START; text.textContent = 'Pulsa «Ejecutar» para dar el primer paso.'; show(); };
  const next = button('Ejecutar una instrucción', () => {
    const step = PROGRAMS[program][1][at];
    const before = state;
    text.textContent = step.note(state);
    state = step.run(state);
    at += 1;
    if (at === PROGRAMS[program][1].length) text.append(` Terminó en ${at} instrucciones.`);
    show(before);
  }, 'principal');
  node.append(choice('Estilo de instrucciones', PROGRAMS.map(([name]) => name), index => { program = index; reset(); }), code, cells, text, row(next, button('Empezar de nuevo', reset)));
  reset();
}
