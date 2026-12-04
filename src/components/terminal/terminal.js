import { h } from '../../utils/dom.js';
import { profile } from '../../data/profile.js';
import { createCommands, code, muted } from './commands.js';

const PROMPT = 'amanda@os:~$';
const SHORTCUTS = ['help', 'about', 'experience', 'skills', 'projects', 'contact', 'cv'];
const HISTORY_LIMIT = 50;

/**
 * Terminal interativo da tela inicial.
 * @param {{ navigate: (id: string) => boolean }} options
 */
export function createTerminal({ navigate }) {
  const history = [];
  let historyIndex = 0;

  const log = h('div', {
    class: 'terminal__log',
    role: 'log',
    'aria-live': 'polite',
    'aria-label': 'Saída do terminal',
  });

  const input = h('input', {
    id: 'terminal-input',
    class: 'terminal__input',
    type: 'text',
    autocomplete: 'off',
    autocapitalize: 'off',
    autocorrect: 'off',
    spellcheck: 'false',
    enterkeyhint: 'send',
    'aria-describedby': 'terminal-hint',
  });

  const commands = createCommands({
    navigate,
    clear: () => log.replaceChildren(),
    open: (url) => window.open(url, '_blank', 'noopener'),
    mailto: (email) => {
      window.location.href = `mailto:${email}`;
    },
  });
  const visibleNames = Object.keys(commands).filter((name) => !commands[name].hidden);

  // ---------- saída ----------

  function print(lines, className = 't-out') {
    for (const line of lines) log.append(h('div', { class: className }, line));
    log.scrollTop = log.scrollHeight;
  }

  function echo(raw) {
    print([[h('span', { class: 't-prompt', 'aria-hidden': 'true' }, PROMPT), ' ', h('span', { class: 't-input' }, raw)]], 't-echo');
  }

  // ---------- execução ----------

  function execute(raw) {
    const text = raw.trim();
    echo(text);
    if (!text) return;

    if (history.at(-1) !== text) history.push(text);
    if (history.length > HISTORY_LIMIT) history.shift();
    historyIndex = history.length;

    const [name, ...args] = text.split(/\s+/);
    const command = commands[name.toLowerCase()];

    if (!command) {
      print([
        h('span', { class: 't-error' }, `comando não encontrado: ${name}`),
        ['Digite ', code('help'), ' para ver os comandos disponíveis.'],
      ]);
      return;
    }

    try {
      print(command.run(args));
    } catch (error) {
      console.error(`[terminal] falha ao executar "${name}"`, error);
      print([h('span', { class: 't-error' }, `erro ao executar ${name}. Tente novamente.`)]);
    }
  }

  // ---------- teclado ----------

  function onKeyDown(event) {
    if (event.key === 'ArrowUp' && history.length) {
      event.preventDefault();
      historyIndex = Math.max(0, historyIndex - 1);
      setInput(history[historyIndex]);
    } else if (event.key === 'ArrowDown' && history.length) {
      event.preventDefault();
      historyIndex = Math.min(history.length, historyIndex + 1);
      setInput(history[historyIndex] ?? '');
    } else if (event.key === 'Tab' && input.value.trim()) {
      // Só intercepta o Tab quando há texto: com o campo vazio, o Tab
      // continua movendo o foco (sem prender o usuário de teclado).
      event.preventDefault();
      autocomplete();
    } else if (event.key === 'l' && event.ctrlKey) {
      event.preventDefault();
      log.replaceChildren();
    }
  }

  function setInput(value) {
    input.value = value;
    requestAnimationFrame(() => input.setSelectionRange(value.length, value.length));
  }

  function autocomplete() {
    const value = input.value.trimStart().toLowerCase();
    if (value.includes(' ')) return;
    const matches = visibleNames.filter((name) => name.startsWith(value));
    if (matches.length === 1) setInput(`${matches[0]} `);
    else if (matches.length > 1) {
      echo(input.value);
      print([h('span', { class: 't-inline-list' }, ...matches.map((m) => h('span', {}, m)))]);
    }
  }

  // ---------- montagem ----------

  const form = h(
    'form',
    {
      class: 'terminal__form',
      onSubmit: (event) => {
        event.preventDefault();
        execute(input.value);
        input.value = '';
      },
    },
    h('label', { for: 'terminal-input', class: 't-prompt' }, PROMPT, h('span', { class: 'sr-only' }, ' digite um comando')),
    input,
  );

  const intro = h(
    'div',
    { class: 'terminal__intro' },
    h('p', { class: 't-echo stagger', style: '--i:0', 'aria-hidden': 'true' }, h('span', { class: 't-prompt' }, '$'), ' whoami'),
    h('h1', { class: 'terminal__name stagger', style: '--i:1' }, profile.name),
    h('p', { class: 'terminal__role stagger', style: '--i:2' }, profile.role),
    h(
      'p',
      { class: 'terminal__specs stagger', style: '--i:3' },
      ...profile.specialties.flatMap((s, i) => [i ? h('span', { class: 'sep', 'aria-hidden': 'true' }, '|') : null, h('span', {}, s)]),
    ),
  );

  const body = h(
    'div',
    {
      class: 'terminal__body',
      // Clicar em uma área vazia do terminal foca o campo (sem roubar seleção de texto).
      onClick: (event) => {
        if (event.target.closest('a, button, input') || window.getSelection()?.toString()) return;
        input.focus({ preventScroll: true });
      },
    },
    intro,
    log,
    form,
  );

  const shortcuts = h(
    'div',
    { class: 'terminal__shortcuts', role: 'group', 'aria-label': 'Comandos rápidos' },
    ...SHORTCUTS.map((name) =>
      h(
        'button',
        {
          type: 'button',
          class: 'chip chip--cmd',
          onClick: () => execute(name),
        },
        h('span', { class: 'chip__prompt', 'aria-hidden': 'true' }, '$'),
        name,
      ),
    ),
  );

  const root = h(
    'div',
    { class: 'terminal-wrap' },
    h(
      'div',
      { class: 'window terminal' },
      h('div', { class: 'window__bar', 'aria-hidden': 'true' }, h('span', { class: 'window__path' }, 'terminal — ', h('span', { class: 'accent' }, 'amanda@os:~'))),
      body,
    ),
    h('p', { id: 'terminal-hint', class: 'terminal__hint' }, 'Digite ', code('help'), ' no terminal ou use os atalhos:'),
    shortcuts,
  );

  input.addEventListener('keydown', onKeyDown);

  print([
    ['Bem-vindo(a) ao ', h('strong', { class: 't-strong' }, 'Amanda OS'), '.'],
    muted('Os comandos navegam pelo portfólio de verdade — experimente about ou skills.'),
  ]);

  return {
    element: root,
    focus: () => input.focus({ preventScroll: true }),
  };
}
