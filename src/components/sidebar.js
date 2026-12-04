import { h } from '../utils/dom.js';
import { icon } from './icons.js';
import { sections } from '../data/navigation.js';
import { links } from '../data/profile.js';

/**
 * Navegação principal. Desktop: barra lateral. Mobile: barra superior com
 * rolagem horizontal (o layout muda apenas via CSS).
 */
export function createSidebar() {
  const items = new Map();

  const list = h(
    'ul',
    { class: 'nav__list' },
    sections.map(({ id, label, icon: iconName }) => {
      const link = h(
        'a',
        { class: 'nav__link', href: `#${id}`, dataset: { nav: id } },
        icon(iconName, { size: 22, className: 'icon nav__icon' }),
        h('span', { class: 'nav__label' }, label),
      );
      items.set(id, link);
      return h('li', {}, link);
    }),
    h(
      'li',
      { class: 'nav__item--cv' },
      h(
        'a',
        { class: 'nav__link', href: links.cv, target: '_blank', rel: 'noopener' },
        icon('file', { size: 22, className: 'icon nav__icon' }),
        h('span', { class: 'nav__label' }, 'Currículo'),
        h('span', { class: 'sr-only' }, ' (PDF, abre em nova aba)'),
      ),
    ),
  );

  const nav = h('nav', { class: 'nav', 'aria-label': 'Seções do portfólio' }, list);

  const element = h(
    'header',
    { class: 'sidebar' },
    h(
      'a',
      { class: 'brand', href: '#home', dataset: { nav: 'home' }, 'aria-label': 'Amanda OS — início' },
      h('span', { class: 'brand__mark', 'aria-hidden': 'true' }, icon('terminal', { size: 20 })),
      h('span', { class: 'brand__name', 'aria-hidden': 'true' }, 'Amanda OS', h('span', { class: 'cursor' }, '_')),
    ),
    nav,
  );

  function setActive(id) {
    for (const [key, link] of items) {
      const active = key === id;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }

    // Na barra horizontal (mobile), mantém o item ativo visível sem mexer na rolagem da página.
    const link = items.get(id);
    if (link && nav.scrollWidth > nav.clientWidth) {
      const target = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
      nav.scrollTo({ left: target, behavior: 'smooth' });
    }
  }

  return { element, setActive };
}
