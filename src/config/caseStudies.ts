export const caseStudies = [
  {
    id: 'serverless-reporting',
    company: 'Ewally',
    featured: true,
    technologies: ['Node.js', 'AWS Lambda', 'DynamoDB', 'Amazon S3'],
  },
  {
    id: 'customer-onboarding',
    company: 'Ewally',
    featured: true,
    technologies: ['REST APIs', 'KYC', 'KYB'],
  },
  {
    id: 'asterisk-realtime',
    company: 'Brisanet',
    featured: true,
    technologies: ['Node.js', 'AdonisJS', 'React', 'MariaDB', 'Asterisk'],
  },
  {
    id: 'incremental-data-processing',
    company: 'Ewally',
    featured: false,
    technologies: [
      'Node.js Streams',
      'Amazon Redshift',
      'Amazon S3',
      'AWS CodeArtifact',
    ],
  },
  {
    id: 'telephony-continuity',
    company: 'Brisanet',
    featured: false,
    technologies: ['Asterisk', 'VoIP'],
  },
] as const

export type CaseStudy = (typeof caseStudies)[number]
export type CaseStudyId = CaseStudy['id']
