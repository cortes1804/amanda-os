import { h } from '../../utils/dom.js';
import { icon } from '../icons.js';
import { education, courses, coursesNote } from '../../data/education.js';
import { sectionWindow } from './window.js';

export function renderEducation() {
  const degrees = h(
    'div',
    { class: 'degrees' },
    education.map((item) =>
      h(
        'article',
        { class: 'degree reveal' },
        h('span', { class: 'degree__icon' }, icon('graduation', { size: 22 })),
        h(
          'div',
          {},
          h('p', { class: `status ${item.status === 'Em andamento' ? 'status--active' : ''}` }, item.status),
          h('h3', { class: 'degree__course' }, item.course),
          h('p', { class: 'degree__institution' }, item.institution),
          h('p', { class: 'degree__details' }, item.details.join(' · ')),
        ),
      ),
    ),
  );

  const courseList = h(
    'div',
    { class: 'courses reveal' },
    h('h3', { class: 'courses__title' }, 'Cursos e desenvolvimento profissional'),
    h(
      'ul',
      { class: 'courses__list' },
      courses.map((c) => h('li', {}, h('span', {}, c.title), h('span', { class: 'courses__year' }, c.year))),
    ),
    h('p', { class: 'courses__note' }, coursesNote),
  );

  return sectionWindow({
    id: 'education',
    title: 'Formação',
    children: [degrees, courseList],
  });
}
