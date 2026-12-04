import { h } from '../../utils/dom.js';
import { profile } from '../../data/profile.js';
import { sectionWindow } from './window.js';

/** Converte um valor JS em spans com destaque de sintaxe. */
function token(value) {
  if (Array.isArray(value)) {
    return ['[', value.flatMap((v, i) => [i ? ', ' : null, token(v)]), ']'];
  }
  if (typeof value === 'number') return h('span', { class: 'tok-num' }, String(value));
  return h('span', { class: 'tok-str' }, `"${value}"`);
}

function snapshotCode(data) {
  const entries = Object.entries(data);
  return h(
    'pre',
    { class: 'code-block', 'aria-label': 'Resumo do perfil em formato de código' },
    h(
      'code',
      {},
      h('span', { class: 'tok-kw' }, 'const'),
      ' ',
      h('span', { class: 'tok-var' }, 'amanda'),
      ' = {\n',
      entries.map(([key, value]) => ['  ', h('span', { class: 'tok-key' }, key), ': ', token(value), ',\n']),
      '};',
    ),
  );
}

export function renderAbout() {
  return sectionWindow({
    id: 'about',
    title: 'Sobre mim',
    children: h(
      'div',
      { class: 'about' },
      h('div', { class: 'about__text' }, profile.about.map((p) => h('p', {}, p))),
      snapshotCode(profile.snapshot),
    ),
  });
}
