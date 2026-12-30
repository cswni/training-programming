// Genera los manuales, la portada, el README y quizzes.json a partir de contenido/.
// node herramientas/construir.mjs               escribe los archivos
// node herramientas/construir.mjs --comprobar   falla si algo generado no está al día
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { escapeHtml, inline, render } from './marcado.mjs';
import { createMap } from './mapa.mjs';
import { readManual, renderSection } from './manual.mjs';

const ROOT = new URL('../', import.meta.url);
const SITE = 'https://cswni.github.io/training-programming';
const PASS_RATIO = 0.8; // igual que en servicio/worker.js
const NUMBERS = ['cero', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];

const read = path => readFileSync(new URL(path, ROOT), 'utf8').replace(/\r\n/g, '\n');
const attribute = text => escapeHtml(text).replaceAll('"', '&quot;');
const template = read('herramientas/plantilla.html');
const parts = read('contenido/piezas.svg');
const stages = JSON.parse(read('contenido/orden.json'));
const order = stages.flatMap(({ manuales }) => manuales);
const manuals = new Map(order.map(slug => [slug, readManual(slug, read(`contenido/${slug}.md`))]));

// Agrega al dibujo solo las piezas compartidas que usa.
const drawing = path => withParts(read(path).trim(), path);
function withParts(svg, path) {
  const used = [...new Set([...svg.matchAll(/href="#([\w-]+)"/g)].map(([, id]) => id))];
  const symbols = used.map(id => {
    const symbol = parts.match(new RegExp(`<symbol id="${id}"[^]*?</symbol>`))?.[0];
    if (!symbol) throw new Error(`${path}: no existe la pieza «${id}»`);
    return symbol;
  });
  return symbols.length ? svg.replace(/>/, `>${symbols.join('')}`) : svg;
}

function reviewLink(manual, review) {
  const [slug, anchor] = review.includes('#') ? review.split('#') : [manual.slug, review];
  const target = manuals.get(slug);
  const section = target?.sections.find(({ id }) => id === anchor);
  if (!section) throw new Error(`${manual.slug}: no existe «${review}» para releer`);
  if (order.indexOf(slug) > order.indexOf(manual.slug)) throw new Error(`${manual.slug}: repasa un manual posterior`);
  const name = section.step ? `Paso ${section.step}` : section.title;
  return slug === manual.slug
    ? { enlace: `#${anchor}`, texto: name }
    : { enlace: `../${slug}/#${anchor}`, texto: `${target.corto}: ${name}` };
}

const stageOf = slug => stages.find(({ manuales }) => manuales.includes(slug));
const minimum = ({ preguntas }) => Math.ceil(preguntas.length * PASS_RATIO);

function footer(slug) {
  const at = order.indexOf(slug);
  const link = (target, label) => target && `<a href="../${target}/">${label}: ${escapeHtml(manuals.get(target).corto)}</a>`;
  return `<span>${link(order[at - 1], 'Anterior') ?? ''}</span><a href="../../#manuales">Mapa del curso</a><span>${link(order[at + 1], 'Siguiente') ?? ''}</span>`;
}

function manualPage(manual) {
  const at = order.indexOf(manual.slug);
  const stage = stageOf(manual.slug);
  const neighbor = slug => slug && { slug, nivel: order.indexOf(slug) + 1, titulo: manuals.get(slug).titulo };
  const next = neighbor(order[at + 1]);
  const data = {
    slug: manual.slug, anterior: neighbor(order[at - 1]), siguiente: next && { ...next, mundo: stageOf(next.slug) === stage ? undefined : `${stageOf(next.slug).articulo} ${stageOf(next.slug).mundo}` },
    minimo: minimum(manual), aprobado: manual.aprobado, listo: { tour: 'Ya lo vi', lectura: 'Ya lo leí' }[manual.tipo] ?? 'Paso listo',
    preguntas: manual.preguntas.map(({ id, leer, codigo, pregunta, opciones, review }) => ({ id, leer, codigo, pregunta, opciones, releer: reviewLink(manual, review) })),
  };
  const values = {
    SLUG: manual.slug,
    NIVEL: at + 1,
    MUNDO: escapeHtml(stage.mundo),
    ESCENA: stage.escena,
    NUMERO_MUNDO: stages.indexOf(stage) + 1,
    CORTO: escapeHtml(manual.corto),
    TITULO: escapeHtml(manual.titulo),
    DESCRIPCION: attribute(manual.descripcion),
    INTRO: manual.intro.map(block => render(block, manual.slug)).join('\n'),
    DIBUJO: drawing(`contenido/${manual.slug}.svg`),
    INDICE: manual.sections.map(({ id, step, short }) => `<li><a href="#${id}">${step ? `${step}. ` : ''}${escapeHtml(short)}</a></li>`).concat('<li><a href="#quiz">Quiz de lectura</a></li>').join('\n'),
    SECCIONES: manual.sections.map(section => renderSection(section, manual.slug)).join('\n'),
    PASOS: manual.pasos,
    TOTAL: NUMBERS[manual.preguntas.length],
    MINIMO: NUMBERS[minimum(manual)],
    FUENTES: inline(manual.fuentes),
    PIE: footer(manual.slug),
    DATOS: JSON.stringify(data, null, 2).replaceAll('<', '\\u003c'),
  };
  const isRich = /data-(juego|recorrido)|class="diagrama"/.test(values.SECCIONES);
  values.SECCIONES = values.SECCIONES.replace(/<svg class="diagrama"[^]*?<\/svg>/g, svg => withParts(svg, manual.slug));
  values.ESTILOS = isRich ? '<link rel="stylesheet" href="../../interactivos/interactivos.css">' : '';
  values.PIEZAS = isRich ? '<script type="module" src="../../interactivos/cargar.js"></script>' : '';
  return template.replace(/@@(\w+)@@/g, (_, name) => {
    if (!(name in values)) throw new Error(`Falta el valor ${name}`);
    return values[name];
  });
}

const quizKeys = () => Object.fromEntries([...manuals.values()].map(manual => [manual.slug, {
  titulo: manual.titulo,
  pasos: manual.pasos,
  preguntas: Object.fromEntries(manual.preguntas.map(({ id, correcta, review }) => [id, { correcta, releer: reviewLink(manual, review).texto }])),
}]));

function homeStage({ titulo, descripcion, color, manuales }) {
  const rows = manuales.map(slug => {
    const manual = manuals.get(slug);
    const card = `contenido/${slug}.tarjeta.svg`;
    const svg = drawing(existsSync(new URL(card, ROOT)) ? card : `contenido/${slug}.svg`)
      .replace(/ role="img" aria-label="[^"]*"/, '').replace('<svg ', '<svg aria-hidden="true" ');
    return `<li><a class="manual" href="manuales/${slug}/">
${svg}
<span class="n">${order.indexOf(slug) + 1}</span>
<div><h3>${escapeHtml(manual.titulo)}</h3>
<p>${escapeHtml(manual.tarjeta)}</p>
<p><strong>Necesitas:</strong> ${escapeHtml(manual.necesita)}.</p></div>
<p class="nota" data-manual="${slug}" data-pasos="${manual.pasos}" hidden></p></a></li>`;
  });
  return `<section class="etapa ${color}"><div class="in">
<div class="sobre"><h2>${escapeHtml(titulo)}</h2><p>${escapeHtml(descripcion)}</p></div>
<ol>
${rows.join('\n')}
</ol>
</div></section>`;
}

const readmeList = () => stages.map(({ titulo, manuales }) => `### ${titulo}\n\n${manuales
  .map(slug => `${order.indexOf(slug) + 1}. [${manuals.get(slug).titulo}](${SITE}/manuales/${slug}/)`).join('\n')}`).join('\n\n');

function between(text, name, content) {
  const [start, end] = [`<!-- ${name}: generado -->`, `<!-- /${name} -->`];
  if (!text.includes(start) || !text.includes(end)) throw new Error(`Faltan las marcas de «${name}»`);
  return `${text.slice(0, text.indexOf(start) + start.length)}\n${content}\n${text.slice(text.indexOf(end))}`;
}

const map = createMap(read('contenido/mundos.svg'))(stages, slug => ({ slug, number: order.indexOf(slug) + 1, name: manuals.get(slug).corto }));

const outputs = {
  ...Object.fromEntries([...manuals.values()].map(manual => [`manuales/${manual.slug}/index.html`, manualPage(manual)])),
  'index.html': between(between(read('index.html'), 'manuales', stages.map(homeStage).join('\n')), 'mapa', map),
  'README.md': between(read('README.md'), 'manuales', `\n${readmeList()}\n`),
  'quizzes.json': `${JSON.stringify(quizKeys())}\n`,
};

const isCurrent = ([path, content]) => existsSync(new URL(path, ROOT)) && read(path) === content;
const stale = Object.entries(outputs).filter(output => !isCurrent(output));
if (process.argv.includes('--comprobar')) {
  if (stale.length) {
    console.error(`Ejecuta node herramientas/construir.mjs. Sin actualizar: ${stale.map(([path]) => path).join(', ')}`);
    process.exit(1);
  }
} else {
  for (const [path, content] of stale) {
    mkdirSync(new URL('./', new URL(path, ROOT)), { recursive: true });
    writeFileSync(new URL(path, ROOT), content);
  }
}
console.log(`${manuals.size} manuales, ${stale.length} archivos ${process.argv.includes('--comprobar') ? 'pendientes' : 'escritos'}`);
