import { h } from '../../utils/dom.js';
import { icon } from '../icons.js';
import { profile, links } from '../../data/profile.js';
import { createTerminal } from '../terminal/terminal.js';

/** Tela inicial: terminal interativo + painel de informações do sistema. */
export function renderHome({ navigate }) {
  const terminal = createTerminal({ navigate });

  const panel = h(
    'aside',
    { class: 'window sysinfo', 'aria-labelledby': 'sysinfo-title' },
    h(
      'div',
      { class: 'sysinfo__head' },
      h('p', { id: 'sysinfo-title', class: 'sysinfo__title' }, 'Amanda OS', h('span', { class: 'cursor', 'aria-hidden': 'true' }, '_')),
      h('p', { class: 'sysinfo__sub' }, 'Portfólio profissional'),
      profile.availability ? h('p', { class: 'status status--active sysinfo__status' }, profile.availability) : null,
    ),
    h(
      'dl',
      { class: 'sysinfo__list' },
      profile.system.map(({ label, value }) =>
        h('div', { class: 'sysinfo__row' }, h('dt', {}, label), h('dd', {}, value)),
      ),
    ),
    h(
      'div',
      { class: 'sysinfo__actions' },
      h(
        'a',
        { class: 'btn btn--primary', href: links.cv, target: '_blank', rel: 'noopener' },
        icon('file', { size: 18 }),
        'Ver currículo',
      ),
      h('a', { class: 'btn btn--ghost', href: '#contact', dataset: { nav: 'contact' } }, icon('mail', { size: 18 }), 'Contato'),
    ),
  );

  const section = h(
    'section',
    { id: 'home', class: 'section section--home', 'aria-label': 'Início' },
    h('div', { class: 'hero' }, terminal.element, panel),
  );

  return { section, terminal };
}
