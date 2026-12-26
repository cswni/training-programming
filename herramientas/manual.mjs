// Lee un contenido/<slug>.md y lo valida.
import { blocks, inline, render } from './marcado.mjs';

const FIELDS = ['titulo', 'corto', 'descripcion', 'tarjeta', 'necesita', 'aprobado', 'fuentes'];
const FIXED_IDS = { Repaso: 'repaso', 'Si algo falla': 'errores', Quiz: 'quiz' };
const KEYS = ['a', 'b', 'c'];

function readFields(source, slug) {
  const match = source.match(/^---\n([^]*?)\n---\n([^]*)$/);
  if (!match) throw new Error(`${slug}: falta la cabecera`);
  const fields = Object.fromEntries(match[1].split('\n').map(line => {
    const at = line.indexOf(': ');
    return [line.slice(0, at), line.slice(at + 2)];
  }));
  for (const name of FIELDS) if (!fields[name]) throw new Error(`${slug}: falta «${name}»`);
  return { fields, body: match[2] };
}

function readSection({ text }) {
  const [title, short = title] = text.split(' | ');
  const step = title.match(/^(\d+)\. /)?.[1];
  const id = step ? `paso-${step}` : FIXED_IDS[title] ?? 'cuidados';
  return { id, title, short: short.replace(/^\d+\. /, ''), step: step && Number(step), blocks: [] };
}

function readQuestions(items, slug) {
  const questions = [];
  for (const block of items) {
    if (block.type === '###') {
      const [id, review] = block.text.split(' | ');
      if (!/^\w+$/.test(id) || !review) throw new Error(`${slug}: pregunta mal escrita «${block.text}»`);
      questions.push({ id, review, leer: '' });
      continue;
    }
    const question = questions.at(-1);
    if (block.type === 'fence') { question.codigo = block.body; continue; }
    if (!block.lines[0].startsWith('? ')) { question.leer += (question.leer && ' ') + block.lines.join(' '); continue; }
    const options = block.lines.slice(1).map(line => line.match(/^- \[([x ])\] (.+)$/));
    if (options.length !== KEYS.length || options.some(option => !option) || options.filter(([, mark]) => mark === 'x').length !== 1) {
      throw new Error(`${slug}/${question.id}: hacen falta tres opciones y una sola correcta`);
    }
    question.pregunta = block.lines[0].slice(2);
    question.opciones = Object.fromEntries(options.map(([, , text], index) => [KEYS[index], text]));
    question.correcta = KEYS[options.findIndex(([, mark]) => mark === 'x')];
  }
  for (const question of questions) if (!question.pregunta || !question.leer) throw new Error(`${slug}/${question.id}: está incompleta`);
  if (new Set(questions.map(({ id }) => id)).size !== questions.length) throw new Error(`${slug}: hay preguntas repetidas`);
  return questions;
}

export function readManual(slug, source) {
  const { fields, body } = readFields(source.replace(/\r\n/g, '\n'), slug);
  const intro = [];
  const sections = [];
  for (const block of blocks(body)) {
    if (block.type === '##') sections.push(readSection(block));
    else (sections.at(-1)?.blocks ?? intro).push(block);
  }
  const quiz = sections.find(({ id }) => id === 'quiz');
  if (!quiz) throw new Error(`${slug}: falta el quiz`);
  const steps = sections.filter(({ step }) => step);
  steps.forEach(({ step }, index) => { if (step !== index + 1) throw new Error(`${slug}: los pasos no van en orden`); });
  if (new Set(sections.map(({ id }) => id)).size !== sections.length) throw new Error(`${slug}: hay secciones con el mismo id`);
  return {
    slug, ...fields, intro, pasos: steps.length,
    sections: sections.filter(section => section !== quiz),
    preguntas: readQuestions(quiz.blocks, slug),
  };
}

export function renderSection({ id, title, blocks: items }, slug) {
  const html = [];
  let isOpen = false;
  for (const block of items) {
    if (block.type !== '###') { html.push(render(block, slug)); continue; }
    if (isOpen) html[html.length - 1] += '</details>';
    html.push(`<details><summary>${inline(block.text)}</summary>`);
    isOpen = true;
  }
  if (isOpen) html[html.length - 1] += '</details>';
  return `<section id="${id}">\n<h2>${inline(title)}</h2>\n${html.join('\n')}\n</section>`;
}
