import type { Content } from './types'

export const pt: Content = {
  meta: {
    title: 'João Gabriel | Desenvolvedor Full Stack Sênior',
    description:
      'Desenvolvedor Full Stack Sênior com 11 anos de experiência em PHP/Laravel, Vue.js, TypeScript e Node.js.',
    htmlLang: 'pt-BR',
  },
  nav: {
    about: 'Sobre',
    experience: 'Experiência',
    projects: 'Projetos',
    skills: 'Habilidades',
    contact: 'Contato',
  },
  ui: {
    themeToggle: 'Alternar tema claro/escuro',
    menu: 'Abrir menu',
    langSwitch: 'Switch to English',
    skip: 'Pular para o conteúdo',
    download: 'Baixar',
    visit: 'Visitar site',
    footer: 'Feito com Vue 3 e Vite. Hospedado na Cloudflare.',
    whatsappMessage: 'Olá, João Gabriel! Vi seu portfólio e gostaria de conversar.',
  },
  hero: {
    greeting: 'Olá, eu sou',
    role: 'Desenvolvedor Full Stack Sênior',
    stack: 'PHP/Laravel · Vue.js · TypeScript · Node.js',
    location: 'Paulista, PE, Brasil · Remoto',
    availability: 'Disponível para novos projetos',
    ctaProjects: 'Ver projetos',
    ctaContact: 'Fale comigo',
    ctaCv: 'Baixar currículo',
    cvFile: '/cv/joao-gabriel-cv-pt.pdf',
  },
  stats: [
    { value: '11+', label: 'anos de experiência' },
    { value: '50 mil+', label: 'profissionais usando sistemas que desenvolvo' },
    { value: '~35%', label: 'menos tempo de resposta nas APIs otimizadas' },
  ],
  about: {
    title: 'Sobre mim',
    paragraphs: [
      'Sou desenvolvedor Full Stack com 11 anos de experiência, quase todos na mesma empresa, onde comecei como estagiário e cresci até sênior.',
      'Hoje atuo na migração de um ERP legado em Delphi para uma plataforma SaaS em Laravel 11 e Vue 3, usada por mais de 50 mil profissionais de conselhos regionais em todo o Brasil.',
      'Trabalho bem com autonomia: construí sozinho, do banco ao frontend, um sistema completo de gestão de cursos e certificados.',
    ],
    languagesTitle: 'Idiomas',
    languages: ['Português (nativo)', 'Inglês (intermediário, B1/B2)'],
  },
  experience: {
    title: 'Experiência',
    jobs: [
      {
        company: 'Incorp Technology',
        role: 'Desenvolvedor Full Stack Sênior',
        period: '2023 – atual',
        bullets: [
          'Migração de um ERP legado em Delphi para uma plataforma SaaS (PWA) em Laravel 11 e Vue 3/Quasar, usada por mais de 50 mil profissionais de conselhos regionais.',
          'Otimização de endpoints REST de consultas analíticas e cadastrais, reduzindo o tempo médio de resposta em cerca de 35%.',
          'Processamento assíncrono com Laravel Queues e Redis para emissão de certidões, boletos e conciliações em lote, eliminando os timeouts HTTP nos picos de uso.',
          'Testes automatizados com Pest/PHPUnit no backend e Cypress (E2E) no frontend, cobrindo os fluxos críticos de cobrança e cadastro.',
          'Padronização dos ambientes com Docker/Docker Compose e armazenamento de arquivos no Amazon S3.',
        ],
      },
      {
        company: 'Incorp Technology',
        role: 'Estagiário → Desenvolvedor Full Stack',
        period: '2015 – 2022',
        bullets: [
          'Projetei e desenvolvi sozinho o sistema de gestão de cursos e certificação (GDC), do banco ao frontend.',
          'Reescrevi o IncorpNet, sistema de gestão fazendária de conselhos regionais, migrando de HTML puro para Vue.js 2 com API em Node.js.',
          'Criei APIs REST em Laravel com autenticação, RBAC e relatórios financeiros para os módulos administrativos (Magnetar).',
        ],
      },
      {
        company: 'SysfacTech',
        role: 'Desenvolvedor Frontend (freelance)',
        period: '2020 – 2022',
        bullets: [
          'SPA em Vue.js 2 para a plataforma de gestão de associações e entidades de classe: telas administrativas, componentes reutilizáveis e integração com APIs REST.',
          'Ajustes no build com Webpack (code-splitting, minificação) para reduzir o tempo de carregamento inicial.',
        ],
      },
    ],
  },
  projects: {
    title: 'Projetos em destaque',
    subtitle: 'Sistemas que projetei e desenvolvi ao longo da carreira.',
    items: [
      {
        title: 'ERP SaaS para conselhos regionais',
        context: 'Incorp Technology · 2023 – atual',
        description:
          'Migração de um ERP legado em Delphi para uma PWA SaaS usada por mais de 50 mil profissionais, com filas assíncronas, testes E2E e ambientes padronizados.',
        tags: ['Laravel 11', 'Vue 3', 'Quasar', 'Redis', 'Docker', 'AWS S3'],
      },
      {
        title: 'GDC: cursos e certificação',
        context: 'Incorp Technology',
        description:
          'Sistema completo projetado e construído sozinho: frontend em Vue.js, backend em Node.js e integração com bases legadas para emissão automática de certificados.',
        tags: ['Vue.js', 'Node.js', 'SQL Server'],
      },
      {
        title: 'IncorpNet',
        context: 'Incorp Technology',
        description:
          'Reescrita do sistema de gestão fazendária de conselhos regionais: frontend migrado de HTML puro para Vue.js 2 e nova API em Node.js consultando o SQL Server, integrada ao sistema em Delphi.',
        tags: ['Vue.js 2', 'Node.js', 'SQL Server', 'Delphi'],
      },
      {
        title: 'Magnetar',
        context: 'Incorp Technology',
        description:
          'Módulos administrativos com APIs REST em Laravel, autenticação, controle de acesso por perfil (RBAC) e relatórios financeiros.',
        tags: ['Laravel', 'PHP', 'REST', 'RBAC'],
      },
      {
        title: 'Plataforma SysfacTech',
        context: 'Freelance · 2020 – 2022',
        description:
          'SPA em Vue.js 2 para gestão de associações e entidades de classe, com componentes reutilizáveis e build otimizado para carregar mais rápido.',
        tags: ['Vue.js 2', 'Webpack', 'REST'],
        url: 'https://sysfactech.com.br',
      },
    ],
  },
  skills: {
    title: 'Habilidades',
    groups: [
      { name: 'Backend', items: ['PHP 8.x', 'Laravel (8–11)', 'Node.js', 'APIs REST', 'Laravel Queues', 'Redis'] },
      { name: 'Frontend', items: ['TypeScript', 'JavaScript (ES6+)', 'Vue.js 2 e 3', 'Quasar', 'Pinia', 'Vite', 'Webpack', 'PWA'] },
      { name: 'Banco de dados', items: ['MySQL', 'MariaDB', 'SQL Server', 'Stored procedures', 'Otimização de consultas'] },
      { name: 'Testes', items: ['Pest', 'PHPUnit', 'Cypress', 'Vitest'] },
      { name: 'Infra', items: ['Docker', 'Docker Compose', 'Nginx', 'Linux', 'AWS S3', 'Git', 'CI/CD'] },
    ],
  },
  education: {
    title: 'Formação',
    degree: 'Bacharelado em Ciência da Computação',
    school: 'FATEC-PE (Faculdade de Tecnologia de Pernambuco)',
    year: '2016',
  },
  contact: {
    title: 'Vamos conversar?',
    text: 'Estou aberto a novas oportunidades, inclusive como PJ. Trabalho remoto, no fuso UTC-3.',
  },
}
