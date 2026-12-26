// Dibuja el mapa de mundos de la portada a partir de contenido/orden.json y contenido/mundos.svg.
import { escapeHtml } from './marcado.mjs';

const MOBILE_SCALE = 0.62;
const BASES = { islas: 'm-isla', nubes: 'm-nube' }; // donde no hay tierra firme, cada nivel lleva la suya
const HILLS = {
  lejos: 'M0 90C120 20 240 10 360 60S600 100 720 46s240-46 360 4 240 40 360-10v100H0z',
  suelo: 'M0 26C180-6 380 0 560 18s420 14 880-10v992H0z',
  manchas: 'M60 420c120-70 330-60 420 0s-60 130-230 130S-40 480 60 420zM860 300c150-60 420-40 500 20s-120 120-300 110-330-80-200-130zM620 760c170-60 480-50 560 20s-160 130-340 120-380-90-220-140z',
};

function readSymbols(source) {
  const symbols = [...source.matchAll(/<symbol id="([\w-]+)" viewBox="0 0 (\d+) (\d+)">/g)];
  return new Map(symbols.map(([, id, width, height]) => [id, { width, height }]));
}

export function createMap(source) {
  const symbols = readSymbols(source);
  const use = (id, className = '', style = '') => {
    const size = symbols.get(id);
    if (!size) throw new Error(`contenido/mundos.svg: no existe «${id}»`);
    return `<svg class="${className}"${style && ` style="${style}"`} viewBox="0 0 ${size.width} ${size.height}" aria-hidden="true"><use href="#${id}"/></svg>`;
  };

  // «nombre x y ancho» en computadora y «x y ancho» en móvil; un guion lo oculta en móvil.
  const prop = text => {
    const [name, x, y, width, mx, my, mobileWidth] = text.split(' ');
    const mobile = mx === '-' ? '' : `;--mx:${mx};--my:${my};--mw:${mobileWidth ?? Math.round(width * MOBILE_SCALE)}`;
    return use(`m-${name}`, `cosa ${name}${mobile ? '' : ' solo-ancho'}`, `--x:${x};--y:${y};--w:${width}${mobile}`);
  };
  const place = text => { const [x, y, mx, my] = text.split(' '); return `--x:${x};--y:${y};--mx:${mx};--my:${my}`; };

  const world = (stage, index, stages, levels) => {
    const next = stages[index + 1];
    const base = BASES[stage.escena] ? use(BASES[stage.escena], 'base') : '';
    const last = levels.at(-1).number;
    if (stage.camino.length !== levels.length + 1) throw new Error(`${stage.mundo}: el camino necesita un punto por nivel y otro para la salida`);
    const nodes = levels.map(({ slug, number, name }, at) => `<li class="nivel" style="${place(stage.camino[at])}"><a href="manuales/${slug}/" data-nivel="${slug}">${base}
<span class="ficha">${number}</span><span class="rotulo">${escapeHtml(name)}</span></a></li>`);
    return `<section class="mundo ${stage.escena}" id="mundo-${index + 1}" aria-labelledby="nombre-mundo-${index + 1}" data-articulo="${stage.articulo}" data-reliquia="${stage.reliquia.dibujo}" data-premio="${escapeHtml(stage.reliquia.nombre)}">
<div class="astro" aria-hidden="true"></div>
<svg class="lejos" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true"><path d="${HILLS.lejos}" fill="var(--lejos)"/></svg>
<svg class="suelo" viewBox="0 0 1440 1000" preserveAspectRatio="none" aria-hidden="true"><path d="${HILLS.suelo}" fill="var(--suelo)"/><path d="${HILLS.manchas}" fill="var(--suelo2)" opacity=".55"/></svg>
<div class="tablero ${levels.length > 4 ? 'alto' : ''}">
<div class="cielo-nubes" aria-hidden="true">${use('m-nube')}${use('m-nube')}${use('m-nube')}</div>
${stage.cosas.map(prop).join('\n')}
<svg class="camino" aria-hidden="true"><path class="orilla"/><path class="senda"/><path class="hecho"/></svg>
<div class="salida" style="${place(stage.camino.at(-1))}">${base}${use(next ? 'm-portal' : 'm-cohete')}</div>
<ol class="niveles">
${nodes.join('\n')}
</ol>
<div class="niebla" aria-hidden="true">${use('m-nube').repeat(6)}</div>
<div class="titulo-mundo"><h3 id="nombre-mundo-${index + 1}">${escapeHtml(stage.mundo)}</h3>
<p>${escapeHtml(stage.titulo)}. ${escapeHtml(stage.descripcion)}</p><p class="cuenta-mundo">Niveles ${levels[0].number} a ${last}</p></div>
<p class="aviso-mundo" hidden></p>
</div></section>`;
  };

  return (stages, levelOf) => [
    `<svg hidden>${source.match(/<symbol[^]*<\/symbol>/)[0]}</svg>`,
    ...stages.map((stage, index) => world(stage, index, stages, stage.manuales.map(levelOf))),
  ].join('\n');
}
