// Convierte el texto de contenido/*.md en HTML. Admite solo lo que usan los manuales.
const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;' };
export const escapeHtml = text => text.replace(/[&<>]/g, char => ESCAPES[char]);
const fillFields = html => html
  .replaceAll('{{usuario}}', '<span class="usuario">USUARIO</span>')
  .replaceAll('{{correo}}', '<span id="mail">tu_correo@ejemplo.com</span>');

export function inline(text) {
  const codes = [];
  const withoutCode = text.replace(/`([^`]+)`/g, (_, code) => `\u0000${codes.push(escapeHtml(code)) - 1}\u0000`);
  const html = escapeHtml(withoutCode)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => (url.startsWith('http')
      ? `<a href="${url}" target="_blank" rel="noopener">${label}</a>`
      : `<a href="${url}">${label}</a>`));
  return fillFields(html.replace(/\u0000(\d+)\u0000/g, (_, index) => `<code>${codes[index]}</code>`));
}

const EMAIL_FIELD = '<div class="mail"><label for="correo">Tu correo</label><input id="correo" type="email" autocomplete="email" placeholder="tu_correo@ejemplo.com" aria-describedby="correo-nota"><small id="correo-nota">Opcional. Lo pone en el comando de abajo. No se guarda ni se envía a ningún sitio.</small><p id="correo-aviso" role="status"></p></div>';

function fence(info, body) {
  if (info === '') return `<div class="cmd"><pre><code>${fillFields(escapeHtml(body))}</code></pre></div>`;
  const label = info.match(/^salida (.+)$/)?.[1];
  if (!label) throw new Error(`Bloque desconocido: \`\`\`${info}`);
  return `<div class="out"><b>${inline(label)}</b><pre>${escapeHtml(body)}</pre></div>`;
}

const list = (tag, items, start = 1) => `<${tag}${start > 1 ? ` start="${start}"` : ''}>\n${items.map(item => `<li>${inline(item)}</li>`).join('\n')}\n</${tag}>`;

// Separa en bloques: { tipo, ... }. Las líneas de un mismo párrafo deben ir juntas.
export function blocks(source) {
  const lines = source.split('\n');
  const result = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    if (line.startsWith('```')) {
      const end = lines.indexOf('```', i + 1);
      if (end < 0) throw new Error(`Bloque sin cerrar: ${line}`);
      result.push({ type: 'fence', info: line.slice(3), body: lines.slice(i + 1, end).join('\n') });
      i = end;
      continue;
    }
    const heading = line.match(/^(##|###) (.+)$/);
    if (heading) { result.push({ type: heading[1], text: heading[2] }); continue; }
    const start = i;
    while (i + 1 < lines.length && lines[i + 1].trim() && !/^(#|```)/.test(lines[i + 1])) i++;
    result.push({ type: 'text', lines: lines.slice(start, i + 1) });
  }
  return result;
}

export function render(block) {
  if (block.type === 'fence') return fence(block.info, block.body);
  const { lines } = block;
  if (lines[0] === '{{pedir-correo}}') return EMAIL_FIELD;
  if (lines.every(line => line.startsWith('- '))) return list('ul', lines.map(line => line.slice(2)));
  if (lines.every(line => /^\d+\. /.test(line))) return list('ol', lines.map(line => line.replace(/^\d+\. /, '')), parseInt(lines[0], 10));
  if (lines.every(line => line.startsWith('> '))) return `<p class="note">${inline(lines.map(line => line.slice(2)).join(' '))}</p>`;
  return `<p>${inline(lines.join(' '))}</p>`;
}
