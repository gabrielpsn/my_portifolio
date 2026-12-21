import type { Content } from './types'

export const en: Content = {
  meta: {
    title: 'João Gabriel | Senior Full Stack Developer',
    description:
      'Senior Full Stack Developer with 11 years of experience in PHP/Laravel, Vue.js, TypeScript and Node.js.',
    htmlLang: 'en',
  },
  nav: {
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    contact: 'Contact',
  },
  ui: {
    themeToggle: 'Toggle light/dark theme',
    menu: 'Open menu',
    langSwitch: 'Mudar para português',
    skip: 'Skip to content',
    download: 'Download',
    visit: 'Visit site',
    footer: 'Built with Vue 3 and Vite. Hosted on Cloudflare.',
    whatsappMessage: 'Hi João Gabriel! I saw your portfolio and would like to talk.',
  },
  hero: {
    greeting: "Hi, I'm",
    role: 'Senior Full Stack Developer',
    stack: 'PHP/Laravel · Vue.js · TypeScript · Node.js',
    location: 'Recife area, Brazil · Remote, UTC-3',
    availability: 'Open to contractor (B2B) roles',
    ctaProjects: 'See projects',
    ctaContact: 'Get in touch',
    ctaCv: 'Download résumé',
    cvFile: '/cv/joao-gabriel-cv-en.pdf',
  },
  stats: [
    { value: '11+', label: 'years of experience' },
    { value: '50k+', label: 'professionals using systems I build' },
    { value: '~35%', label: 'faster responses on optimized APIs' },
  ],
  about: {
    title: 'About me',
    paragraphs: [
      "I'm a full stack developer with 11 years of experience, most of it at one company, where I grew from intern to senior.",
      "I currently work on migrating a legacy Delphi ERP to a Laravel 11 and Vue 3 SaaS platform used by 50,000+ professionals across Brazil's regional regulatory councils.",
      'I work well independently: I designed and built a complete course and certification system on my own, from database to UI.',
    ],
    languagesTitle: 'Languages',
    languages: ['Portuguese (native)', 'English (intermediate, B1/B2)'],
  },
  experience: {
    title: 'Experience',
    jobs: [
      {
        company: 'Incorp Technology',
        role: 'Senior Full Stack Developer',
        period: '2023 – present',
        bullets: [
          'Migrating a legacy Delphi ERP to a SaaS PWA built with Laravel 11 and Vue 3/Quasar, serving 50,000+ professionals at regional regulatory councils.',
          'Optimized REST endpoints for analytical and registration queries, cutting average response time by about 35%.',
          'Built background processing with Laravel Queues and Redis for certificates, payment slips and batch bank reconciliation, removing HTTP timeouts during peak usage.',
          'Added automated tests with Pest/PHPUnit (backend) and Cypress (E2E) covering critical billing and registration flows.',
          'Standardized dev and staging environments with Docker Compose; moved file storage to Amazon S3.',
        ],
      },
      {
        company: 'Incorp Technology',
        role: 'Intern → Full Stack Developer',
        period: '2015 – 2022',
        bullets: [
          'Designed and built the course and certification system (GDC) on my own, from database to UI.',
          'Rebuilt IncorpNet, the financial management system for regional councils, moving it from plain HTML to Vue.js 2 with a Node.js API.',
          'Built Laravel REST APIs with authentication, RBAC and financial reports for the admin modules (Magnetar).',
        ],
      },
      {
        company: 'SysfacTech',
        role: 'Frontend Developer (freelance)',
        period: '2020 – 2022',
        bullets: [
          'Vue.js 2 SPA for a management platform for associations and professional bodies: admin screens, reusable components and REST API integration.',
          'Tuned the Webpack build (code splitting, minification) to reduce initial load time.',
        ],
      },
    ],
  },
  projects: {
    title: 'Featured projects',
    subtitle: "Systems I've designed and built throughout my career.",
    items: [
      {
        title: 'SaaS ERP for regional councils',
        context: 'Incorp Technology · 2023 – present',
        description:
          'Migrating a legacy Delphi ERP to a SaaS PWA used by 50,000+ professionals, with background queues, E2E tests and standardized environments.',
        tags: ['Laravel 11', 'Vue 3', 'Quasar', 'Redis', 'Docker', 'AWS S3'],
      },
      {
        title: 'GDC: courses and certification',
        context: 'Incorp Technology',
        description:
          'A complete system I designed and built alone: Vue.js frontend, Node.js backend and integration with legacy databases for automatic certificate issuing.',
        tags: ['Vue.js', 'Node.js', 'SQL Server'],
      },
      {
        title: 'IncorpNet',
        context: 'Incorp Technology',
        description:
          'Rebuilt the financial management system for regional councils: frontend moved from plain HTML to Vue.js 2, with a new Node.js API over SQL Server integrated with the Delphi system.',
        tags: ['Vue.js 2', 'Node.js', 'SQL Server', 'Delphi'],
      },
      {
        title: 'Magnetar',
        context: 'Incorp Technology',
        description:
          'Admin modules with Laravel REST APIs, authentication, role-based access control (RBAC) and financial reports.',
        tags: ['Laravel', 'PHP', 'REST', 'RBAC'],
      },
      {
        title: 'SysfacTech platform',
        context: 'Freelance · 2020 – 2022',
        description:
          'Vue.js 2 SPA for managing associations and professional bodies, with reusable components and a build tuned for faster loading.',
        tags: ['Vue.js 2', 'Webpack', 'REST'],
        url: 'https://sysfactech.com.br',
      },
    ],
  },
  skills: {
    title: 'Skills',
    groups: [
      { name: 'Backend', items: ['PHP 8.x', 'Laravel (8–11)', 'Node.js', 'REST APIs', 'Laravel Queues', 'Redis'] },
      { name: 'Frontend', items: ['TypeScript', 'JavaScript (ES6+)', 'Vue.js 2 & 3', 'Quasar', 'Pinia', 'Vite', 'Webpack', 'PWA'] },
      { name: 'Databases', items: ['MySQL', 'MariaDB', 'SQL Server', 'Stored procedures', 'Query tuning'] },
      { name: 'Testing', items: ['Pest', 'PHPUnit', 'Cypress', 'Vitest'] },
      { name: 'Infrastructure', items: ['Docker', 'Docker Compose', 'Nginx', 'Linux', 'AWS S3', 'Git', 'CI/CD'] },
    ],
  },
  education: {
    title: 'Education',
    degree: 'B.Sc. in Computer Science',
    school: 'FATEC-PE (Faculdade de Tecnologia de Pernambuco)',
    year: '2016',
  },
  contact: {
    title: "Let's talk",
    text: "I'm open to new opportunities, including contractor (B2B) roles. Remote, UTC-3, with overlap with US and EU hours.",
  },
}
