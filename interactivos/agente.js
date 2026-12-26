// Acompaña a un agente: tú decides si le das permiso en el paso delicado.
import { button, element, live, row } from './piezas.js';

const RUN = [
  ['Objetivo', 'Tú pides: «El programa tareas.py falla al abrir. Arréglalo».'],
  ['Piensa', 'Antes de cambiar nada, necesito ver el error.'],
  ['Usa una herramienta', 'Ejecuta: python3 tareas.py'],
  ['Observa', "FileNotFoundError: 'tareas.json'"],
  ['Piensa', 'El programa espera un archivo que no existe. Puede empezar con una lista vacía.'],
  ['Pide permiso', 'Quiero modificar tareas.py para crear la lista vacía cuando falte el archivo. ¿Me dejas?'],
];
const YES = [['Usa una herramienta', 'Edita tareas.py y vuelve a ejecutarlo.'], ['Observa', 'El programa abre y muestra el menú.'], ['Termina', 'Informa: qué falló, qué cambió y cómo lo comprobó. Ahora te toca revisar el cambio.']];
const NO = [['Observa', 'La persona dijo que no.'], ['Piensa', 'Puedo ayudar sin tocar el archivo.'], ['Termina', 'Explica el error y te propone el cambio para que lo hagas tú.']];

export function montar(node) {
  let steps; let at;
  const log = element('ol', { className: 'bitacora' });
  const status = live();
  const show = () => {
    const isAsking = at === RUN.length - 1 && steps === RUN;
    log.replaceChildren(...steps.slice(0, at + 1).map(([kind, text]) => element('li', { className: kind === 'Pide permiso' ? 'pide' : '' }, element('b', { textContent: kind }), element('span', { textContent: text }))));
    status.textContent = isAsking ? 'El agente espera tu decisión.' : at === steps.length - 1 ? 'El agente terminó.' : '';
    next.hidden = isAsking || at === steps.length - 1;
    yes.hidden = no.hidden = !isAsking;
  };
  const answer = rest => { steps = [...RUN, ...rest]; at += 1; show(); next.focus(); };
  const next = button('Siguiente paso', () => { at += 1; show(); }, 'principal');
  const yes = button('Permitir', () => answer(YES), 'principal');
  const no = button('Rechazar', () => answer(NO));
  const reset = () => { steps = RUN; at = 0; show(); };
  node.append(log, status, row(next, yes, no, button('Empezar de nuevo', reset)));
  reset();
}
