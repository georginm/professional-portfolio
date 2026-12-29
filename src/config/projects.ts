import { profile } from './profile'

export const projects = [
  {
    id: 'asteriskRealtime',
    category: 'current',
    name: 'Asterisk Contact Center Platform',
    href: 'https://github.com/georginm/asterisk-contact-center',
    technologies: [
      'Asterisk Realtime',
      'Python',
      'AMI',
      'PJSIP',
      'MariaDB',
      'ODBC',
      'Docker Compose',
      'pytest',
    ],
  },
  {
    id: 'portfolio',
    category: 'current',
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
  {
    id: 'boleto',
    category: 'learning',
    name: 'Brazilian Payment Slip API',
    href: 'https://github.com/georginm/api-boleto',
    technologies: ['Node.js', 'TypeScript', 'Express', 'TSyringe', 'Jest'],
  },
  {
    id: 'sales',
    category: 'learning',
    name: 'Sales Management API',
    href: 'https://github.com/georginm/api-vendas',
    technologies: [
      'Node.js',
      'TypeScript',
      'Express',
      'PostgreSQL',
      'TypeORM',
      'Redis',
      'AWS',
      'Docker',
    ],
  },
  {
    id: 'rentx',
    category: 'learning',
    name: 'RentX — Vehicle Rental API',
    href: 'https://github.com/georginm/rentx',
    technologies: [
      'Node.js',
      'TypeScript',
      'Express',
      'TypeORM',
      'PostgreSQL',
      'Jest',
      'Swagger',
      'Docker',
    ],
  },
] as const

export type Project = (typeof projects)[number]
export type ProjectId = Project['id']
