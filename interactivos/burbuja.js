// Ordenar por burbuja, comparación por comparación, junto a su pseudocódigo.
import { button, element, live, row, shuffle } from './piezas.js';

const LINES = ['repetir hasta que no haya cambios', '  para cada par de vecinos', '    si el izquierdo es mayor que el derecho', '      intercambiarlos', 'fin'];
const SPEED_MS = 550;

// Todos los estados del algoritmo, calculados antes: así se puede avanzar sin esperar.
function* sort(values) {
  let list = values;
  let changed = true;
  let limit = list.length - 1;
  while (changed) {
    changed = false;
    for (let i = 0; i < limit; i++) {
      const isWrong = list[i] > list[i + 1];
      yield { list, pair: i, line: 2, text: `¿${list[i]} es mayor que ${list[i + 1]}? ${isWrong ? 'Sí' : 'No'}.` };
      if (!isWrong) continue;
      list = list.with(i, list[i + 1]).with(i + 1, list[i]);
      changed = true;
      yield { list, pair: i, line: 3, text: 'Se intercambian.' };
    }
    limit -= 1;
  }
  yield { list, pair: -2, line: 4, text: 'No hubo cambios en la última vuelta: la lista está ordenada.' };
}

export function montar(node) {
  let steps; let at; let timer;
  const bars = element('div', { className: 'barras' });
  const code = element('pre', { className: 'pseudo' });
  const text = live();
  const stop = () => { clearInterval(timer); timer = null; auto.textContent = 'Reproducir'; };
  const show = () => {
    const { list, pair, line, text: note } = steps[at];
    bars.replaceChildren(...list.map((value, index) => {
      const bar = element('span', { textContent: value, className: index === pair || index === pair + 1 ? 'mirada' : '' });
      bar.style.height = `${24 + value * 13}px`;
      return bar;
    }));
    code.replaceChildren(...LINES.map((content, index) => element('span', { textContent: `${content}\n`, className: index === line ? 'ahora' : '' })));
    text.textContent = `${note} Paso ${at + 1} de ${steps.length}.`;
    next.disabled = at === steps.length - 1;
    if (next.disabled) stop();
  };
  const reset = () => { stop(); steps = [...sort(shuffle([1, 2, 3, 5, 7, 9]))]; at = 0; show(); };
  const next = button('Un paso', () => { at += 1; show(); }, 'principal');
  const auto = button('Reproducir', () => {
    if (timer) { stop(); return; }
    if (at === steps.length - 1) at = 0;
    auto.textContent = 'Pausar';
    timer = setInterval(() => { at += 1; show(); }, SPEED_MS);
  });
  node.append(element('div', { className: 'dos' }, bars, code), text, row(next, auto, button('Otra lista', reset)));
  reset();
}
