/**
 * Cria um elemento DOM de forma declarativa, sem innerHTML.
 * Texto vindo de qualquer fonte é inserido como TextNode (seguro contra XSS).
 *
 *   h('a', { href: '#x', class: 'link' }, 'texto', h('span', {}, '!'))
 */
export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);

  for (const [key, value] of Object.entries(props ?? {})) {
    if (value == null || value === false) continue;

    if (key === 'class') el.className = value;
    else if (key === 'dataset') Object.assign(el.dataset, value);
    else if (key.startsWith('on') && typeof value === 'function') {
      el.addEventListener(key.slice(2).toLowerCase(), value);
    } else el.setAttribute(key, value === true ? '' : value);
  }

  appendChildren(el, children);
  return el;
}

export function appendChildren(el, children) {
  for (const child of children.flat(Infinity)) {
    if (child == null || child === false) continue;
    el.append(child instanceof Node ? child : String(child));
  }
  return el;
}

/** Link externo seguro (nova aba + rel noopener). */
export function externalLink(href, props = {}, ...children) {
  return h('a', { href, target: '_blank', rel: 'noopener noreferrer', ...props }, ...children);
}
