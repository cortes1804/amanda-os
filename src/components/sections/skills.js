import { h } from '../../utils/dom.js';
import { icon } from '../icons.js';
import { skills } from '../../data/skills.js';
import { sectionWindow, tagList } from './window.js';

export function renderSkills() {
  const grid = h(
    'div',
    { class: 'skills' },
    skills.map((group, index) =>
      h(
        'article',
        { class: 'skill-card reveal', style: `--i:${index}` },
        h(
          'h3',
          { class: 'skill-card__title' },
          h('span', { class: 'skill-card__icon' }, icon(group.icon, { size: 20 })),
          group.title,
        ),
        tagList(group.items, group.title),
      ),
    ),
  );

  return sectionWindow({
    id: 'skills',
    title: 'Tecnologias e ferramentas',
    lead: 'Competências organizadas por área, conforme minha experiência profissional.',
    children: grid,
  });
}
