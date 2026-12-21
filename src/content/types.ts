export type Locale = 'pt' | 'en'

export interface Job {
  company: string
  role: string
  period: string
  bullets: string[]
}

export interface Project {
  title: string
  context: string
  description: string
  tags: string[]
  url?: string
}

export interface Content {
  meta: { title: string; description: string; htmlLang: string }
  nav: { about: string; experience: string; projects: string; skills: string; contact: string }
  ui: {
    themeToggle: string
    menu: string
    langSwitch: string
    skip: string
    download: string
    visit: string
    footer: string
    whatsappMessage: string
  }
  hero: {
    greeting: string
    role: string
    stack: string
    location: string
    availability: string
    ctaProjects: string
    ctaContact: string
    ctaCv: string
    cvFile: string
  }
  stats: { value: string; label: string }[]
  about: { title: string; paragraphs: string[]; languagesTitle: string; languages: string[] }
  experience: { title: string; jobs: Job[] }
  projects: { title: string; subtitle: string; items: Project[] }
  skills: { title: string; groups: { name: string; items: string[] }[] }
  education: { title: string; degree: string; school: string; year: string }
  contact: { title: string; text: string }
}
