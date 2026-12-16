export const profile = {
  name: 'Georginis Matheus Nascimento',
  shortName: 'Georginis',
  careerStart: { year: 2020, month: 8 },

  coreTechnologies: ['Node.js', 'TypeScript', 'React', 'Next.js', 'AWS'],

  links: {
    github: 'https://github.com/georginm',
    linkedin: 'https://www.linkedin.com/in/georginis-nascimento/',
    portfolioRepository: 'https://github.com/georginm/professional-portfolio',
  },

  contact: {
    email: 'georginmatheus@gmail.com',
    // International format: country code + area code + number, digits only.
    whatsapp: '5584998576548',
  },

  resume: {
    pt: '/resume/curriculo-full-stack-pt.pdf',
    en: '/resume/resume-full-stack-en.pdf',
  },
} as const
