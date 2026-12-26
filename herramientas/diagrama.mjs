// Dibuja un diagrama a partir de líneas de texto:
//   caja id x y ancho alto color icono Texto / segunda línea     (icono: una pieza de contenido/piezas.svg, o -)
//   flecha origen destino Etiqueta opcional
import { escapeHtml } from './marcado.mjs';

const COLORS = ['llave', 'coral', 'menta', 'cielo', 'papel', 'oscuro'];
const ICON = 46;
const LINE = 21;
const HEAD = 11;
const PAIR_GAP = 11; // separa la flecha de ida de la de vuelta

function readBox(line) {
  const [, id, x, y, w, h, color, icon, label = ''] = line.match(/^caja (\w+) (\d+) (\d+) (\d+) (\d+) (\w+) (\S+) ?(.*)$/) ?? [];
  if (!id || !COLORS.includes(color)) throw new Error(`Caja mal escrita: ${line}`);
  return { id, x: +x, y: +y, w: +w, h: +h, color, icon, lines: label ? label.split(' / ') : [] };
}

function drawBox({ id, x, y, w, h, color, icon, lines }) {
  const hasIcon = icon !== '-';
  const height = (hasIcon ? ICON + (lines.length ? 8 : 0) : 0) + lines.length * LINE;
  const top = y + (h - height) / 2;
  const textTop = top + (hasIcon ? ICON + 8 : 0) + 16;
  const picture = hasIcon ? `<use href="#${icon}" x="${x + (w - ICON) / 2}" y="${top}" width="${ICON}" height="${ICON}"/>` : '';
  const text = lines.map((line, index) => `<text x="${x + w / 2}" y="${textTop + index * LINE}">${escapeHtml(line)}</text>`).join('');
  return `<g class="caja ${color}" data-p="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>${picture}${text}</g>`;
}

// Punto donde la línea entre los centros sale de la caja.
function edge(box, dx, dy) {
  const scale = Math.min(box.w / 2 / Math.abs(dx || 1e-9), box.h / 2 / Math.abs(dy || 1e-9));
  return { x: box.x + box.w / 2 + dx * scale, y: box.y + box.h / 2 + dy * scale };
}

function drawArrow({ from, to, label }, boxes, isPair) {
  const [a, b] = [boxes.get(from), boxes.get(to)];
  if (!a || !b) throw new Error(`Flecha sin caja: ${from} ${to}`);
  // Si las cajas se cruzan en un eje, la flecha va recta por el tramo común.
  const overlap = (p, ps, q, qs) => { const start = Math.max(p, q); const end = Math.min(p + ps, q + qs); return end - start > 24 ? (start + end) / 2 : null; };
  const sharedX = overlap(a.x, a.w, b.x, b.w);
  const sharedY = overlap(a.y, a.h, b.y, b.h);
  let start; let end;
  if (sharedY !== null) {
    const isRight = b.x > a.x;
    start = { x: isRight ? a.x + a.w : a.x, y: sharedY }; end = { x: isRight ? b.x : b.x + b.w, y: sharedY };
  } else if (sharedX !== null) {
    const isDown = b.y > a.y;
    start = { x: sharedX, y: isDown ? a.y + a.h : a.y }; end = { x: sharedX, y: isDown ? b.y : b.y + b.h };
  } else {
    const dx = b.x + b.w / 2 - a.x - a.w / 2; const dy = b.y + b.h / 2 - a.y - a.h / 2;
    start = edge(a, dx, dy); end = edge(b, -dx, -dy);
  }
  const length = Math.hypot(end.x - start.x, end.y - start.y);
  const [ux, uy] = [(end.x - start.x) / length, (end.y - start.y) / length];
  const shift = isPair ? PAIR_GAP : 0;
  const move = ({ x, y }, along) => ({ x: +(x + ux * along - uy * shift).toFixed(1), y: +(y + uy * along + ux * shift).toFixed(1) });
  const [p, q, neck] = [move(start, 5), move(end, -5), move(end, -5 - HEAD)];
  const wing = side => `${(neck.x - uy * 7 * side).toFixed(1)} ${(neck.y + ux * 7 * side).toFixed(1)}`;
  const isFlat = Math.abs(ux) > Math.abs(uy);
  const middle = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 };
  const side = isPair ? Math.sign(ux || 1) : -1;
  const at = isFlat ? { x: middle.x, y: middle.y + (side > 0 ? 21 : -9), anchor: 'middle' } : { x: middle.x + (isPair && uy > 0 ? -10 : 10), y: middle.y + 5, anchor: isPair && uy > 0 ? 'end' : 'start' };
  const text = label ? `<text x="${at.x}" y="${at.y}" text-anchor="${at.anchor}">${escapeHtml(label)}</text>` : '';
  return `<g class="flecha" data-p="${from}>${to}"><path d="M${p.x} ${p.y}L${neck.x} ${neck.y}"/><path class="punta" d="M${q.x} ${q.y}L${wing(1)}L${wing(-1)}z"/>${text}</g>`;
}

export function diagram(info, lines) {
  const [, width, height, alt] = info.match(/^(\d+) (\d+) \| (.+)$/) ?? [];
  if (!alt) throw new Error(`Diagrama mal escrito: ${info}`);
  const boxes = new Map(lines.filter(line => line.startsWith('caja ')).map(readBox).map(box => [box.id, box]));
  for (const { id, x, y, w, h } of boxes.values()) if (x + w > width || y + h > height) throw new Error(`La caja «${id}» se sale del diagrama`);
  const arrows = lines.filter(line => line.startsWith('flecha ')).map(line => {
    const [, from, to, label = ''] = line.match(/^flecha (\w+) (\w+) ?(.*)$/) ?? [];
    return { from, to, label };
  });
  if (boxes.size + arrows.length !== lines.length) throw new Error(`Diagrama con líneas que no se entienden: ${alt}`);
  const isPair = arrow => arrows.some(({ from, to }) => from === arrow.to && to === arrow.from);
  const svg = `<svg class="diagrama" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(alt).replaceAll('"', '&quot;')}">${[...boxes.values()].map(drawBox).join('')}${arrows.map(arrow => drawArrow(arrow, boxes, isPair(arrow))).join('')}</svg>`;
  return { svg, parts: new Set([...boxes.keys(), ...arrows.map(({ from, to }) => `${from}>${to}`)]) };
}
