// Arma un prompt por partes. Los datos son filas «parte | texto | qué queda en duda sin ella».
import { element, live, row, toggle } from './piezas.js';

export function montar(node, { filas }) {
  let active = [filas[0][0]];
  const view = element('pre', { className: 'pseudo' });
  const text = live();
  const show = () => {
    view.textContent = filas.filter(([name]) => active.includes(name)).map(([, content]) => content).join('\n') || 'El prompt está vacío.';
    const missing = filas.filter(([name]) => !active.includes(name));
    text.replaceChildren(...(missing.length
      ? [element('strong', { textContent: 'El modelo tendrá que adivinar: ' }), `${missing.map(([, , doubt]) => doubt).join('; ')}.`]
      : [element('strong', { textContent: 'Completo. ' }), 'Quien lea esto sabe qué hacer, con qué y cómo entregarlo.']));
  };
  node.append(row(...filas.map(([name]) => toggle(name, active.includes(name), isOn => { active = active.filter(one => one !== name).concat(isOn ? name : []); show(); }))), view, text);
  show();
}
