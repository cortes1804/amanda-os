import './styles/main.css';

import { h } from './utils/dom.js';
import { scrollBehavior } from './utils/motion.js';
import { initReveal } from './utils/reveal.js';
import { initScrollSpy } from './utils/scroll-spy.js';
import { links, profile } from './data/profile.js';

import { createSidebar } from './components/sidebar.js';
import { renderHome } from './components/sections/home.js';
import { renderAbout } from './components/sections/about.js';
import { renderExperience } from './components/sections/experience.js';
import { renderSkills } from './components/sections/skills.js';
import { renderProjects } from './components/sections/projects.js';
import { renderEducation } from './components/sections/education.js';
import { renderContact } from './components/sections/contact.js';

/**
 * Navega até uma seção: rola, move o foco para o título (acessibilidade)
 * e atualiza o hash da URL sem criar entradas extras no histórico.
 */
function navigate(id, { instant = false } = {}) {
  const section = document.getElementById(id);
  if (!section) return false;

  section.scrollIntoView({ behavior: instant ? 'auto' : scrollBehavior(), block: 'start' });

  const heading = section.querySelector('h2[tabindex="-1"]');
  if (heading) heading.focus({ preventScroll: true });

  const url = id === 'home' ? location.pathname + location.search : `#${id}`;
  history.replaceState(null, '', url);
  return true;
}

function footer() {
  return h(
    'footer',
    { class: 'footer' },
    h('p', {}, `© ${new Date().getFullYear()} ${profile.name}`),
    h('p', { class: 'footer__meta' }, 'Feito com HTML, CSS e JavaScript · ', h('a', { href: links.github, target: '_blank', rel: 'noopener noreferrer' }, 'GitHub')),
  );
}

function mount() {
  const app = document.getElementById('app');
  const main = document.getElementById('main');
  if (!app || !main) throw new Error('Estrutura base (#app, #main) não encontrada.');

  const sidebar = createSidebar();
  const home = renderHome({ navigate });

  app.prepend(sidebar.element);
  main.replaceChildren(
    home.section,
    renderAbout(),
    renderExperience(),
    renderSkills(),
    renderProjects(),
    renderEducation(),
    renderContact(),
    footer(),
  );

  // Links internos (navegação, marca, botões) passam pelo mesmo fluxo.
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-nav]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
    if (navigate(link.dataset.nav)) event.preventDefault();
  });

  initScrollSpy([...main.querySelectorAll('section[id]')], sidebar.setActive);
  initReveal(main);
  document.documentElement.classList.add('is-ready');

  // Abre direto na seção do link compartilhado (ex.: /amanda-os/#skills).
  const initial = decodeURIComponent(location.hash.slice(1));
  if (initial && initial !== 'home') {
    requestAnimationFrame(() => navigate(initial, { instant: true }));
  } else if (window.matchMedia('(pointer: fine) and (min-width: 900px)').matches) {
    home.terminal.focus();
  }
}

try {
  mount();
} catch (error) {
  console.error('[amanda-os] falha ao montar a interface', error);
  document.documentElement.classList.add('is-ready');
  const fallback = document.getElementById('fallback');
  if (fallback) fallback.hidden = false;
}
