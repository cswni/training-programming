// Llena la ventana de contexto y decide qué hacer cuando no cabe más.
import { button, element, live, row } from './piezas.js';

const LIMIT = 100;
const PIECES = [['Mensaje tuyo', 6, 'llave'], ['Respuesta', 18, 'menta'], ['Documento largo', 38, 'coral'], ['Resultado de una herramienta', 22, 'cielo']];
const START = [['Instrucciones', 10, 'papel']];

export function montar(node) {
  let used = START;
  const bar = element('div', { className: 'ventana-contexto' });
  const text = live();
  const total = () => used.reduce((sum, [, size]) => sum + size, 0);
  const show = note => {
    bar.replaceChildren(...used.map(([name, size, color]) => {
      const block = element('span', { className: color, textContent: size >= 14 ? name : '', title: name });
      block.style.width = `${size}%`;
      return block;
    }));
    text.textContent = `${note} Ocupas ${total()} de ${LIMIT}.`;
  };
  const add = piece => {
    if (total() + piece[1] > LIMIT) { show(`No cabe: «${piece[0]}» necesita ${piece[1]} y quedan ${LIMIT - total()}. Resume o empieza de nuevo.`); return; }
    used = [...used, piece];
    show(`Agregaste «${piece[0]}».`);
  };
  const compact = () => {
    if (used.length < 3) { show('Todavía no hay nada que resumir.'); return; }
    used = [...START, ['Resumen', 12, 'llave']];
    show('Lo anterior quedó en un resumen. Hay sitio, pero se perdieron detalles.');
  };
  node.append(bar, text, row(...PIECES.map(piece => button(`+ ${piece[0]}`, () => add(piece)))),
    row(button('Resumir', compact, 'principal'), button('Conversación nueva', () => { used = START; show('Empezaste de cero: el modelo ya no ve lo anterior.'); })));
  show('Las instrucciones siempre van primero.');
}
