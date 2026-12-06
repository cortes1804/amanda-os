// Projetos reais, descritos a partir do README de cada repositório.
// Os repositórios públicos analisados (Extrato, myportfolio, aula1, trunfo_c)
// são estudos/esqueletos e não são apresentados como projetos profissionais.
// `repo: null` indica repositório privado: o card não mostra link.

export const projects = [
  {
    name: 'Amanda OS',
    kind: 'Portfólio',
    description:
      'Este portfólio. Uma interface inspirada em sistemas operacionais, com terminal interativo que executa comandos reais de navegação, construída sem frameworks e publicada no GitHub Pages.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Vite', 'GitHub Pages'],
    repo: 'https://github.com/cortes1804/amanda-os',
    note: 'Você está navegando nele agora.',
  },
  {
    name: 'Catálogo SaaS Multi-Tenant',
    kind: 'SaaS · Full stack',
    description:
      'Mini SaaS multiempresa: cada empresa gerencia o próprio catálogo de produtos e conversa com um assistente de IA que consulta somente os produtos dela, via tool calling da Gemini API. Isolamento entre empresas, perfis admin e user, JWT em cookie httpOnly com proteção CSRF e testes no backend e no frontend.',
    stack: ['TypeScript', 'Node.js', 'Express', 'MongoDB', 'React', 'Vite', 'Gemini API'],
    repo: 'https://github.com/cortes1804/saas-multi-tenant',
  },
  {
    name: 'App da Cabanha',
    kind: 'App mobile',
    description:
      'Aplicativo iOS para gestão de cavalos do CT Tabernáculo: cadastro de animais, pelagens, proprietários e modalidades, com geração da Ficha Cadastral do Cavalo em PDF. Funciona 100% offline, com banco SQLite no aparelho, acesso por PIN e Face ID, e backup e restauração.',
    stack: ['TypeScript', 'React Native', 'Expo', 'SQLite'],
    repo: null,
  },
];
