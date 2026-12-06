import { h, externalLink } from '../../utils/dom.js';
import { profile, links } from '../../data/profile.js';
import { experience } from '../../data/experience.js';
import { skills } from '../../data/skills.js';
import { projects } from '../../data/projects.js';
import { education } from '../../data/education.js';
import { sections } from '../../data/navigation.js';

const code = (text) => h('code', { class: 't-code' }, text);
const muted = (text) => h('span', { class: 't-muted' }, text);
const accent = (text) => h('span', { class: 't-accent' }, text);
const row = (key, ...value) => h('span', { class: 't-row' }, h('span', { class: 't-key' }, key), h('span', {}, ...value));

const navigated = (id) => [h('span', { class: 't-ok' }, '→ '), 'abrindo ', accent(`~/${id}`)];

/**
 * Cria o conjunto de comandos do terminal.
 * Cada comando recebe os argumentos e devolve as linhas de saída (nós ou strings).
 *
 * @param {{ navigate: (id: string) => boolean, open: (url: string) => void, mailto: (email: string) => void, clear: () => void }} ctx
 */
export function createCommands(ctx) {
  const commands = {
    help: {
      description: 'lista os comandos disponíveis',
      run: () => [
        'Comandos disponíveis:',
        ...Object.entries(commands)
          .filter(([, cmd]) => !cmd.hidden)
          .map(([name, cmd]) => row(name, muted(cmd.description))),
        muted('Dica: use ↑ ↓ para o histórico e Tab para completar.'),
      ],
    },

    whoami: {
      description: 'quem sou eu',
      run: () => [
        h('strong', { class: 't-strong' }, profile.name),
        profile.role,
        muted(profile.specialties.join(' · ')),
        profile.availability ? h('span', { class: 't-ok' }, `● ${profile.availability}`) : null,
      ].filter(Boolean),
    },

    ls: {
      description: 'lista as seções do portfólio',
      run: () => [h('span', { class: 't-inline-list' }, ...sectionIds().map((id) => accent(`${id}/`)))],
    },

    cd: {
      description: 'navega até uma seção (ex.: cd skills)',
      run: ([target = '']) => {
        const id = target.replace(/^~?\/?/, '').replace(/\/$/, '') || 'home';
        if (!sections.some((s) => s.id === id)) {
          return [h('span', { class: 't-error' }, `cd: seção não encontrada: ${target}`), muted('Use ls para ver as seções.')];
        }
        ctx.navigate(id);
        return [navigated(id)];
      },
    },

    about: {
      description: 'sobre mim',
      run: () => {
        ctx.navigate('about');
        return [navigated('about'), profile.about[0]];
      },
    },

    experience: {
      description: 'trajetória profissional',
      run: () => {
        ctx.navigate('experience');
        return [
          navigated('experience'),
          ...experience.map((job) => row(job.period, job.company, muted(` — ${job.role}`))),
        ];
      },
    },

    skills: {
      description: 'competências técnicas',
      run: () => {
        ctx.navigate('skills');
        return [navigated('skills'), ...skills.map((group) => row(group.title, group.items.join(', ')))];
      },
    },

    projects: {
      description: 'projetos',
      run: () => {
        ctx.navigate('projects');
        return [
          navigated('projects'),
          ...projects.map((p) =>
            row(p.name, p.repo ? externalLink(p.repo, { class: 't-link' }, p.repo.replace('https://', '')) : 'repositório privado'),
          ),
        ];
      },
    },

    education: {
      description: 'formação acadêmica',
      run: () => {
        ctx.navigate('education');
        return [
          navigated('education'),
          ...education.map((e) => row(e.status, `${e.course} — ${e.institution}`)),
        ];
      },
    },

    contact: {
      description: 'formas de contato',
      run: () => {
        ctx.navigate('contact');
        return [
          navigated('contact'),
          row('linkedin', externalLink(links.linkedin, { class: 't-link' }, 'linkedin.com/in/amanda-eduarda-cortes…')),
          row('github', externalLink(links.github, { class: 't-link' }, 'github.com/cortes1804')),
          row('email', h('a', { class: 't-link', href: `mailto:${links.email}` }, links.email)),
        ];
      },
    },

    cv: {
      description: 'abre o currículo em PDF',
      run: () => {
        ctx.open(links.cv);
        return [
          'Abrindo o currículo em uma nova aba…',
          muted('Se nada abriu: '),
          h('a', { class: 't-link', href: links.cv, target: '_blank', rel: 'noopener' }, 'curriculo-amanda-cortes.pdf'),
        ];
      },
    },

    github: {
      description: 'abre meu GitHub',
      run: () => {
        ctx.open(links.github);
        return ['Abrindo GitHub…', externalLink(links.github, { class: 't-link' }, links.github)];
      },
    },

    linkedin: {
      description: 'abre meu LinkedIn',
      run: () => {
        ctx.open(links.linkedin);
        return ['Abrindo LinkedIn…', externalLink(links.linkedin, { class: 't-link' }, links.linkedin)];
      },
    },

    email: {
      description: 'escreve um e-mail para mim',
      run: () => {
        ctx.mailto(links.email);
        return ['Abrindo seu cliente de e-mail…', h('a', { class: 't-link', href: `mailto:${links.email}` }, links.email)];
      },
    },

    clear: {
      description: 'limpa o terminal',
      run: () => {
        ctx.clear();
        return [];
      },
    },

    // Aliases (não aparecem no help)
    resume: { hidden: true, run: (args) => commands.cv.run(args) },
    curriculo: { hidden: true, run: (args) => commands.cv.run(args) },
    home: { hidden: true, run: () => commands.cd.run(['home']) },
  };

  return commands;
}

function sectionIds() {
  return sections.filter((s) => s.id !== 'home').map((s) => s.id);
}

export { code, muted };
