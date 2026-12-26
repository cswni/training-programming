// Un árbol de carpetas para abrir y explorar. Los datos son filas «ruta | explicación».
import { element, live, toggle } from './piezas.js';

export function montar(node, { filas }) {
  const info = live();
  info.textContent = 'Pulsa una carpeta o un archivo para saber qué es.';
  const root = element('ul', { className: 'arbol-carpetas' });
  const folders = new Map([['', root]]);
  for (const [path, text] of filas) {
    const isFolder = path.endsWith('/');
    const parts = path.replace(/\/$/, '').split('/');
    const name = parts.pop();
    const tell = () => { info.replaceChildren(element('code', { textContent: name + (isFolder ? '/' : '') }), ` ${text}`); };
    const item = element('li', { className: parts.concat(name).some(part => /^\.\w/.test(part)) ? 'oculto-punto' : '' });
    if (isFolder) {
      const list = element('ul');
      const details = element('details', { open: parts.length === 0 }, element('summary', { textContent: `${name}/` }), list);
      details.firstChild.addEventListener('click', tell);
      item.append(details);
      folders.set([...parts, name].join('/'), list);
    } else {
      const file = element('button', { type: 'button', textContent: name });
      file.addEventListener('click', tell);
      item.append(file);
    }
    folders.get(parts.join('/')).append(item);
  }
  const showHidden = isOn => root.classList.toggle('con-ocultos', isOn);
  node.append(toggle('Mostrar ocultos (ls -a)', false, showHidden), root, info);
}
