import { h } from '../../utils/dom.js';
import { experience } from '../../data/experience.js';
import { sectionWindow, tagList } from './window.js';

export function renderExperience() {
  const timeline = h(
    'ol',
    { class: 'timeline' },
    experience.map((job, index) =>
      h(
        'li',
        { class: 'timeline__item reveal', style: `--i:${index}` },
        h('span', { class: 'timeline__dot', 'aria-hidden': 'true' }),
        h(
          'article',
          { class: 'job' },
          h(
            'header',
            { class: 'job__header' },
            h('p', { class: 'job__period' }, h('span', { class: 'sr-only' }, 'Período: '), job.period),
            h('h3', { class: 'job__company' }, job.company),
            h('p', { class: 'job__role' }, job.role, h('span', { class: 'job__domain' }, job.domain)),
          ),
          h('ul', { class: 'job__highlights' }, job.highlights.map((item) => h('li', {}, item))),
          tagList(job.stack, `Tecnologias utilizadas na ${job.company}`),
        ),
      ),
    ),
  );

  return sectionWindow({
    id: 'experience',
    title: 'Trajetória profissional',
    lead: 'Desde 2017 desenvolvendo e mantendo sistemas corporativos.',
    children: timeline,
  });
}
