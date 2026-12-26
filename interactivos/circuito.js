// Tres condiciones combinadas: la puerta abre si (tarjeta Y horario) O NO corriente.
import { live, row, svg, toggle } from './piezas.js';

const wire = (d, isOn) => svg('path', { d, class: isOn ? 'cable vivo' : 'cable' });
const label = (x, y, text) => { const node = svg('text', { x, y }); node.textContent = text; return node; };
const gate = (d, x, y, text) => [svg('path', { d, class: 'compuerta' }), label(x, y, text)];

export function montar(node) {
  const state = { card: true, hours: false, power: true };
  const picture = svg('svg', { viewBox: '0 0 600 250', class: 'circuito', role: 'img' });
  const text = live();
  const show = () => {
    const both = state.card && state.hours;
    const emergency = !state.power;
    const isOpen = both || emergency;
    picture.setAttribute('aria-label', isOpen ? 'La puerta se abre' : 'La puerta sigue cerrada');
    picture.replaceChildren(
      wire('M100 50H200', state.card), wire('M100 110H200', state.hours), wire('M100 200H200', state.power),
      wire('M290 80H340V105H384', both), wire('M282 200H340V155H384', emergency), wire('M490 130H530', isOpen),
      ...gate('M200 35h45a45 45 0 0 1 0 90h-45z', 236, 86, 'Y'), ...gate('M200 170l66 30-66 30z', 220, 206, 'NO'), svg('circle', { cx: 274, cy: 200, r: 8, class: 'compuerta' }),
      ...gate('M370 80h36c40 0 68 22 84 50-16 28-44 50-84 50h-36c18-32 18-68 0-100z', 428, 136, 'O'),
      label(52, 55, 'Tarjeta'), label(52, 115, 'Horario'), label(52, 205, 'Corriente'),
      svg('circle', { cx: 556, cy: 130, r: 26, class: isOpen ? 'luz-salida viva' : 'luz-salida' }));
    text.textContent = isOpen
      ? `La puerta se abre: ${emergency ? 'no hay corriente y se libera por seguridad' : 'tienes tarjeta y es horario de trabajo'}.`
      : `Cerrada: ${state.card ? 'no es horario de trabajo' : 'falta la tarjeta'} y sí hay corriente.`;
  };
  const control = (name, key) => toggle(name, state[key], isOn => { state[key] = isOn; show(); });
  node.append(row(control('Tengo tarjeta', 'card'), control('Es horario de trabajo', 'hours'), control('Hay corriente', 'power')), picture, text);
  show();
}
