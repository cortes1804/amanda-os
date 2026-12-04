import { h } from '../../utils/dom.js';

/** Barra de título de janela (decorativa, sem controles falsos). */
export function windowBar(path) {
  return h(
    'div',
    { class: 'window__bar', 'aria-hidden': 'true' },
    h('span', { class: 'window__path' }, 'amanda@os:', h('span', { class: 'accent' }, path)),
  );
}

/**
 * Moldura padrão de uma seção: <section> com uma janela do sistema.
 * O título (h2) recebe tabindex=-1 para receber foco na navegação.
 */
export function sectionWindow({ id, title, lead, children }) {
  return h(
    'section',
    { id, class: `section section--${id}`, 'aria-labelledby': `${id}-title` },
    h(
      'div',
      { class: 'window reveal' },
      windowBar(`~/${id}`),
      h(
        'div',
        { class: 'window__body' },
        h(
          'header',
          { class: 'section__header' },
          h('p', { class: 'section__eyebrow', 'aria-hidden': 'true' }, `/${id}`),
          h('h2', { id: `${id}-title`, class: 'section__title', tabindex: '-1' }, title),
          lead ? h('p', { class: 'section__lead' }, lead) : null,
        ),
        children,
      ),
    ),
  );
}

export const tagList = (items, label) =>
  h(
    'ul',
    { class: 'tags', 'aria-label': label },
    items.map((item) => h('li', { class: 'tag' }, item)),
  );
