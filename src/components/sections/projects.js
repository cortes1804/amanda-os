import { h, externalLink } from '../../utils/dom.js';
import { icon } from '../icons.js';
import { projects } from '../../data/projects.js';
import { links } from '../../data/profile.js';
import { sectionWindow, tagList } from './window.js';

function projectCard(project) {
  return h(
    'article',
    { class: 'project-card reveal' },
    h(
      'header',
      { class: 'project-card__header' },
      h('p', { class: 'project-card__kind' }, project.kind),
      h('h3', { class: 'project-card__name' }, project.name),
    ),
    h('p', { class: 'project-card__desc' }, project.description),
    project.note ? h('p', { class: 'project-card__note' }, project.note) : null,
    tagList(project.stack, `Tecnologias do projeto ${project.name}`),
    h(
      'div',
      { class: 'project-card__actions' },
      project.repo
        ? externalLink(project.repo, { class: 'btn btn--ghost' }, icon('github', { size: 18 }), 'Código no GitHub')
        : h('p', { class: 'project-card__private' }, 'Repositório privado'),
    ),
  );
}

export function renderProjects() {
  const githubCard = h(
    'article',
    { class: 'project-card project-card--more reveal' },
    h(
      'header',
      { class: 'project-card__header' },
      h('p', { class: 'project-card__kind' }, 'GitHub'),
      h('h3', { class: 'project-card__name' }, 'Repositórios públicos'),
    ),
    h(
      'p',
      { class: 'project-card__desc' },
      'Meu perfil no GitHub reúne também estudos e atividades acadêmicas. A maior parte da minha experiência profissional está em sistemas corporativos de código fechado, descritos na seção de experiência.',
    ),
    h(
      'div',
      { class: 'project-card__actions' },
      externalLink(links.github, { class: 'btn btn--ghost' }, icon('github', { size: 18 }), 'github.com/cortes1804'),
    ),
  );

  return sectionWindow({
    id: 'projects',
    title: 'Projetos',
    children: h('div', { class: 'projects' }, projects.map(projectCard), githubCard),
  });
}
