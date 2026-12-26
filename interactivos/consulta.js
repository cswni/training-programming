// Arma una consulta SQL con botones y mira el resultado al instante.
import { choice, count, element, live, row, toggle } from './piezas.js';

const COLUMNS = ['id', 'titulo', 'persona', 'minutos', 'lista'];
const TASKS = [[1, 'Escribir el README', 'Ana', 40, 1], [2, 'Corregir el menú', 'Luis', 25, 0], [3, 'Hacer una copia', 'Ana', 10, 0], [4, 'Probar en el móvil', 'Marta', 30, 1], [5, 'Revisar los colores', 'Luis', 15, 0]];
const FILTERS = [['Todas', '', () => true], ['Pendientes', 'lista = 0', task => task[4] === 0], ['De Ana', "persona = 'Ana'", task => task[2] === 'Ana'], ['Más de 20 minutos', 'minutos > 20', task => task[3] > 20]];
const ORDERS = [['Sin ordenar', '', null], ['Por minutos', 'minutos', 3], ['Por título', 'titulo', 1]];

export function montar(node) {
  const state = { columns: new Set(['titulo', 'persona']), filter: 0, order: 0 };
  const code = element('pre', { className: 'pseudo' });
  const table = element('table');
  const text = live();
  const show = () => {
    const columns = COLUMNS.filter(name => state.columns.has(name));
    const [, where, test] = FILTERS[state.filter];
    const [, orderBy, key] = ORDERS[state.order];
    const found = TASKS.filter(test);
    const sorted = key === null ? found : found.toSorted((a, b) => (typeof a[key] === 'number' ? a[key] - b[key] : a[key].localeCompare(b[key])));
    code.textContent = columns.length ? `SELECT ${columns.length === COLUMNS.length ? '*' : columns.join(', ')}\nFROM tareas${where && `\nWHERE ${where}`}${orderBy && `\nORDER BY ${orderBy}`};` : 'Elige al menos una columna.';
    table.replaceChildren(...(columns.length ? [element('tr', {}, ...columns.map(name => element('th', { textContent: name }))),
      ...sorted.map(task => element('tr', {}, ...columns.map(name => element('td', { textContent: task[COLUMNS.indexOf(name)] }))))] : []));
    text.textContent = columns.length ? `${count(sorted.length, 'fila', 'filas')} de ${TASKS.length}.` : '';
  };
  const title = content => element('p', { className: 'rotulo-juego', textContent: content });
  node.append(
    title('Columnas'), row(...COLUMNS.map(name => toggle(name, state.columns.has(name), isOn => { state.columns = new Set([...state.columns].filter(one => one !== name).concat(isOn ? name : [])); show(); }))),
    title('Filas'), choice('Filas', FILTERS.map(([name]) => name), index => { state.filter = index; show(); }),
    title('Orden'), choice('Orden', ORDERS.map(([name]) => name), index => { state.order = index; show(); }),
    code, element('div', { className: 'tabla' }, table), text);
  show();
}
