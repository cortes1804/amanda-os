import { h, externalLink } from '../../utils/dom.js';
import { icon } from '../icons.js';
import { links, profile } from '../../data/profile.js';
import { sectionWindow } from './window.js';

function contactCard({ href, iconName, label, value, external = true }) {
  const content = [
    h('span', { class: 'contact-card__icon' }, icon(iconName, { size: 22 })),
    h('span', { class: 'contact-card__text' }, h('span', { class: 'contact-card__label' }, label), h('span', { class: 'contact-card__value' }, value)),
    icon(external ? 'external' : 'arrowRight', { size: 16, className: 'icon contact-card__arrow' }),
  ];
  return external
    ? externalLink(href, { class: 'contact-card' }, content)
    : h('a', { href, class: 'contact-card' }, content);
}

function copyButton(text) {
  const label = h('span', {}, 'Copiar e-mail');
  const button = h('button', { type: 'button', class: 'btn btn--ghost btn--sm' }, icon('copy', { size: 16 }), label);
  const status = h('span', { class: 'sr-only', role: 'status' });

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      label.textContent = 'Copiado!';
      status.textContent = 'E-mail copiado para a área de transferência.';
    } catch {
      label.textContent = 'Não foi possível copiar';
      status.textContent = `Não foi possível copiar. O e-mail é ${text}.`;
    }
    setTimeout(() => {
      label.textContent = 'Copiar e-mail';
      status.textContent = '';
    }, 2500);
  });

  // A API de clipboard exige contexto seguro; sem ela, o botão não é exibido.
  return navigator.clipboard ? [button, status] : null;
}

export function renderContact() {
  const cards = h(
    'div',
    { class: 'contact-grid' },
    contactCard({ href: links.linkedin, iconName: 'linkedin', label: 'LinkedIn', value: 'amanda-eduarda-cortes' }),
    contactCard({ href: links.github, iconName: 'github', label: 'GitHub', value: 'cortes1804' }),
    contactCard({ href: `mailto:${links.email}`, iconName: 'mail', label: 'E-mail', value: links.email, external: false }),
  );

  const cv = h(
    'div',
    { class: 'cv-box reveal' },
    h(
      'div',
      { class: 'cv-box__text' },
      h('h3', { class: 'cv-box__title' }, 'Currículo'),
      h('p', {}, 'Versão completa em PDF, com experiências, competências e formação.'),
    ),
    h(
      'div',
      { class: 'cv-box__actions' },
      h('a', { class: 'btn btn--primary', href: links.cv, target: '_blank', rel: 'noopener' }, icon('file', { size: 18 }), 'Visualizar'),
      h('a', { class: 'btn btn--ghost', href: links.cv, download: links.cvFileName }, icon('download', { size: 18 }), 'Baixar PDF'),
    ),
  );

  return sectionWindow({
    id: 'contact',
    title: 'Vamos conversar?',
    lead: `Entre em contato pelos canais abaixo. ${profile.location.replace(' · ', ', ')}.`,
    children: [h('div', { class: 'reveal' }, cards, h('div', { class: 'contact-extra' }, copyButton(links.email))), cv],
  });
}
