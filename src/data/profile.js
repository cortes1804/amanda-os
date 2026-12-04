// Fonte única dos dados pessoais e profissionais.
// Todo o conteúdo vem do currículo (public/curriculo-amanda-cortes.pdf).

const base = import.meta.env.BASE_URL;

export const profile = {
  name: 'Amanda Eduarda Cortes',
  role: 'Desenvolvedora de Software',
  specialties: ['Java', 'Backend', 'Sistemas Corporativos', 'IA aplicada ao desenvolvimento'],
  location: 'Blumenau · SC',
  since: 2017,
  // Confirmado pela Amanda em 2026-12-04. Para ocultar, defina como null.
  availability: 'Disponível para novas oportunidades',

  about: [
    'Sou desenvolvedora de software com experiência desde 2017, atuando em sistemas corporativos — ERP, gestão fiscal, financeira e contábil — além de aplicações web e mobile.',
    'Trabalho com desenvolvimento, manutenção e evolução de sistemas, análise de regras de negócio, persistência de dados, consultas SQL e investigação de problemas.',
    'Também utilizo inteligência artificial como ferramenta de apoio ao desenvolvimento, à análise, à refatoração e à produtividade.',
  ],

  // Painel "Amanda OS" da tela inicial
  system: [
    { label: 'Cargo', value: 'Desenvolvedora de Software' },
    { label: 'Stack', value: 'Java' },
    { label: 'Foco', value: 'Backend' },
    { label: 'Atuação', value: 'desde 2017' },
    { label: 'Domínios', value: 'ERP · Fiscal · Contábil' },
    { label: 'Local', value: 'Blumenau · SC' },
  ],

  // Bloco de código da seção "Sobre"
  snapshot: {
    cargo: 'Desenvolvedora de Software',
    desde: 2017,
    foco: ['Java', 'Backend', 'Sistemas Corporativos'],
    dominios: ['ERP', 'Fiscal', 'Financeiro', 'Contábil', 'Gestão pública', 'Saúde'],
    ia: ['Claude', 'Engenharia de contexto', 'Skills'],
  },
};

export const links = {
  github: 'https://github.com/cortes1804',
  linkedin: 'https://linkedin.com/in/amanda-eduarda-cortes-desenvolvedora-software',
  email: 'amandaeduardacorte@gmail.com',
  cv: `${base}curriculo-amanda-cortes.pdf`,
  cvFileName: 'curriculo-amanda-cortes.pdf',
};
