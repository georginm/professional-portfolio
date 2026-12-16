import { profile } from './profile'

export const projects = [
  {
    id: 'portfolio',
    name: 'Professional Portfolio',
    href: profile.links.portfolioRepository,
    technologies: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Vitest',
      'GitHub Actions',
    ],
  },
] as const

export type ProjectId = (typeof projects)[number]['id']
