// Controles que comparten las piezas interactivas.
import { count, element } from '../juego/util.js';

export { count, element };
export const button = (text, onClick, className = '') => {
  const node = element('button', { type: 'button', textContent: text, className });
  node.addEventListener('click', onClick);
  return node;
};
// Un interruptor que se ve encendido o apagado.
export const toggle = (text, isOn, onChange) => {
  const node = button(text, () => {
    const next = node.getAttribute('aria-pressed') !== 'true';
    node.setAttribute('aria-pressed', String(next));
    onChange(next);
  }, 'interruptor');
  node.setAttribute('aria-pressed', String(isOn));
  return node;
};
// Un grupo de botones donde solo uno queda elegido.
export const choice = (label, options, onChange) => {
  const group = element('div', { className: 'opciones' });
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', label);
  const buttons = options.map((text, index) => button(text, () => {
    for (const [at, node] of buttons.entries()) node.setAttribute('aria-pressed', String(at === index));
    onChange(index);
  }, 'interruptor'));
  buttons.forEach((node, index) => node.setAttribute('aria-pressed', String(index === 0)));
  group.append(...buttons);
  return group;
};
export const field = (label, input) => element('label', { className: 'campo' }, element('span', { textContent: label }), input);
export const live = (className = 'respuesta') => {
  const node = element('p', { className });
  node.setAttribute('role', 'status');
  return node;
};
export const row = (...children) => element('div', { className: 'fila' }, ...children);
export const svg = (tag, attributes = {}, ...children) => {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  node.append(...children);
  return node;
};
export const shuffle = list => list.map(item => [Math.random(), item]).sort((a, b) => a[0] - b[0]).map(([, item]) => item);
