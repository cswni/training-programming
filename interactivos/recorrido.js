// Un diagrama que se explica paso a paso: resalta las partes de las que habla cada paso.
import { button, row } from './piezas.js';

export function montar(node) {
  const parts = [...node.querySelectorAll('[data-p]')];
  const steps = [...node.querySelectorAll('li')];
  const list = node.querySelector('ol');
  const board = node.querySelector('.marco');
  let at = 0;
  // En pantallas estrechas el diagrama no cabe entero: se desplaza hasta la parte activa.
  const showPart = part => {
    const [box, frame] = [part.getBoundingClientRect(), board.getBoundingClientRect()];
    board.scrollLeft += box.left + box.width / 2 - frame.left - frame.width / 2;
  };
  const show = () => {
    const active = steps[at].dataset.partes.split(' ');
    for (const part of parts) part.classList.toggle('activa', active.includes(part.dataset.p));
    showPart(parts.find(part => part.dataset.p === active[0]));
    steps.forEach((step, index) => { step.hidden = index !== at; });
    back.disabled = at === 0;
    next.textContent = at === steps.length - 1 ? 'Volver al principio' : 'Siguiente';
    place.textContent = `${at + 1} de ${steps.length}`;
  };
  const back = button('Anterior', () => { at -= 1; show(); });
  const next = button('Siguiente', () => { at = (at + 1) % steps.length; show(); }, 'principal');
  const place = document.createElement('span');
  list.setAttribute('aria-live', 'polite');
  node.classList.add('listo');
  node.append(row(back, next, place));
  show();
}
