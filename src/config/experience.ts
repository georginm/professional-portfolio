export const experiences = [
  {
    id: 'ewally',
    company: 'Ewally',
    startDate: '2022-07',
    endDate: null,
    technologies: [
      'Node.js',
      'TypeScript',
      'React',
      'Next.js',
      'AWS',
      'DynamoDB',
      'MySQL',
      'Amazon Redshift',
    ],
  },
  {
    id: 'brisanet',
    company: 'Brisanet',
    startDate: '2021-03',
    endDate: '2022-07',
    technologies: [
      'Node.js',
      'JavaScript',
      'React',
      'PHP',
      'Asterisk',
      'AdonisJS',
      'MariaDB',
      'Linux',
    ],
  },
] as const

export type ExperienceId = (typeof experiences)[number]['id']
