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
  {
    id: 'report-optimization',
    company: 'Ewally',
    featured: false,
    technologies: ['SQL', 'Node.js', 'Map / Set'],
  },
  {
    id: 'regulatory-reporting',
    company: 'Ewally',
    featured: false,
    technologies: ['Node.js', 'SQL', 'Data validation'],
  },
  {
    id: 'monetary-precision',
    company: 'Ewally',
    featured: false,
    technologies: ['JavaScript', 'Debugging', 'Financial systems'],
  },
  {
    id: 'manual-report-automation',
    company: 'Ewally',
    featured: false,
    technologies: ['Process automation', 'Reporting', 'Data processing'],
  },
  {
    id: 'admin-platform',
    company: 'Ewally',
    featured: false,
    technologies: ['React', 'Node.js', 'AWS Lambda'],
  },
  {
    id: 'compliance-risk',
    company: 'Ewally',
    featured: false,
    technologies: ['Reporting', 'Data consolidation', 'Compliance'],
  },
  {
    id: 'financial-integrations',
    company: 'Ewally',
    featured: false,
    technologies: ['REST APIs', 'Pix', 'KYC / KYB'],
  },
  {
    id: 'technical-collaboration',
    company: 'Ewally',
    featured: false,
    technologies: ['Code review', 'System design', 'Knowledge sharing'],
  },
  {
    id: 'ivr-development',
    company: 'Brisanet',
    featured: false,
    technologies: ['Asterisk', 'PHP', 'AGI', 'SIP'],
  },
  {
    id: 'call-recording',
    company: 'Brisanet',
    featured: false,
    technologies: ['Asterisk', 'VoIP', 'Debugging'],
  },
  {
    id: 'call-analytics',
    company: 'Brisanet',
    featured: false,
    technologies: ['Node.js', 'Express', 'REST APIs'],
  },
] as const

export type CaseStudy = (typeof caseStudies)[number]
export type CaseStudyId = CaseStudy['id']
