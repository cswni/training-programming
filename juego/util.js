export const byId = id => document.getElementById(id);
export const element = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};
export const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

const SVG = 'http://www.w3.org/2000/svg';
export const icon = (id, className = '') => {
  const { width, height } = document.querySelector(`symbol#${id}`).viewBox.baseVal;
  const svg = document.createElementNS(SVG, 'svg');
  const use = document.createElementNS(SVG, 'use');
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', className);
  use.setAttribute('href', `#${id}`);
  svg.append(use);
  return svg;
};
