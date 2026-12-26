// Qué responde Python al sumar dos valores de tipos iguales o distintos.
import { choice, element, live } from './piezas.js';

const VALUES = [['5', 'int', 5], ['"5"', 'str', '5'], ['2.5', 'float', 2.5], ['"hola"', 'str', 'hola'], ['True', 'bool', 1], ['None', 'NoneType', null]];

function add([, typeA, a], [, typeB, b]) {
  if (typeA === 'NoneType' || typeB === 'NoneType') return ['TypeError', 'None no es un dato: no se puede sumar con nada.'];
  if (typeA === 'str' && typeB === 'str') return [`'${a}${b}'`, 'Los dos son textos, así que se pegan uno detrás de otro.'];
  if (typeA === 'str' || typeB === 'str') return ['TypeError', `No se puede unir ${typeA} con ${typeB}. Convierte uno de los dos.`];
  const isFloat = typeA === 'float' || typeB === 'float';
  const result = isFloat && Number.isInteger(a + b) ? `${a + b}.0` : String(a + b);
  if (typeA === 'bool' || typeB === 'bool') return [result, 'Funciona, pero es raro: en una cuenta, True vale 1.'];
  return [result, isFloat ? 'Son números. Si uno es decimal, el resultado también lo es.' : 'Los dos son enteros: se suman.'];
}

export function montar(node) {
  let left = VALUES[0];
  let right = VALUES[0];
  const code = element('pre', { className: 'pseudo' });
  const why = live();
  const names = VALUES.map(([name]) => name);
  const title = text => element('p', { className: 'rotulo-juego', textContent: text });
  const show = () => {
    const [result, reason] = add(left, right);
    code.textContent = `>>> ${left[0]} + ${right[0]}\n${result}`;
    why.textContent = reason;
  };
  node.append(title('Primer valor'), choice('Primer valor', names, index => { left = VALUES[index]; show(); }),
    title('Segundo valor'), choice('Segundo valor', names, index => { right = VALUES[index]; show(); }), code, why);
  show();
}
