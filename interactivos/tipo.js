// Dice qué tipo de Python tendría un valor escrito a mano. Reconoce los casos sencillos, no todo el lenguaje.
import { element, field, live } from './piezas.js';

const KINDS = [
  [/^(?:"[^"]*"|'[^']*')$/, 'Texto (str)', 'Va entre comillas, así que es un texto, aunque dentro haya cifras.'],
  [/^[+-]?(?:0|[1-9]\d*)$/, 'Entero (int)', 'Son cifras sin punto ni comillas.'],
  [/^[+-]?(?:\d+\.\d*|\.\d+)$/, 'Decimal (float)', 'Tiene punto decimal, aunque después solo haya un cero.'],
  [/^(?:True|False)$/, 'Booleano (bool)', 'Es uno de los dos valores lógicos.'],
  [/^None$/, 'Vacío (None)', 'Significa que todavía no hay dato.'],
  [/^\[.*\]$/, 'Lista (list)', 'Los corchetes guardan varias cosas en orden.'],
  [/^\{\s*\}$|^\{.*:.*\}$/, 'Diccionario (dict)', 'Las llaves con dos puntos guardan datos con nombre.'],
  [/^\{.+\}$/, 'Conjunto (set)', 'Las llaves sin dos puntos guardan cosas sin repetir.'],
  [/^\(.*,.*\)$/, 'Tupla (tuple)', 'Los paréntesis con comas forman un grupo que no cambia.'],
  [/^[+-]?\d+,\d+$/, 'Cuidado: no es un decimal', 'Los decimales llevan punto. Con coma, Python entiende dos números separados.'],
  [/^0\d+$/, 'Error', 'Un entero no puede empezar por cero. Si es un código, escríbelo entre comillas.'],
  [/^(?:true|false|none|TRUE|FALSE|NONE)$/, 'Un nombre, no un valor', 'En Python se escriben True, False y None, con la primera letra en mayúscula.'],
  [/^[\p{L}_][\p{L}\d_]*$/u, 'Un nombre de variable', 'Sin comillas, Python busca una variable con ese nombre. Si no existe, da un error.'],
];

export function montar(node) {
  const input = element('input', { type: 'text', value: '"25"', maxLength: 60, spellcheck: false, autocomplete: 'off', autocapitalize: 'off' });
  const kind = element('p', { className: 'caso' });
  const why = live();
  const show = () => {
    // Los teclados de móvil ponen comillas tipográficas.
    const text = input.value.trim().replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
    const [, name, reason] = KINDS.find(([pattern]) => pattern.test(text)) ?? [null, text ? 'No lo reconozco' : 'Escribe un valor', text ? 'Prueba con un valor suelto, como 25 o "hola".' : ''];
    kind.textContent = name;
    why.textContent = reason;
  };
  input.addEventListener('input', show);
  node.append(field('Escribe un valor', input), kind, why);
  show();
}
