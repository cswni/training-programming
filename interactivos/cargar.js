// Carga solo las piezas interactivas que usa la página.
for (const node of document.querySelectorAll('[data-recorrido]')) import('./recorrido.js').then(({ montar }) => montar(node));

for (const node of document.querySelectorAll('[data-juego]')) {
  const notice = node.querySelector('p');
  import(`./${node.dataset.juego}.js`).then(({ montar }) => {
    const data = JSON.parse(node.querySelector('script').textContent);
    notice.remove();
    montar(node, data);
  }).catch(error => {
    console.error(error);
    notice.textContent = 'No se pudo cargar esta parte. Recarga la página.';
  });
}
