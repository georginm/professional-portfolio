export const skillGroups = {
  backend: [
    'Node.js',
    'TypeScript',
    'JavaScript',
    'Express',
    'PHP',
    'Laravel',
    'AdonisJS',
    'REST APIs',
  ],
  frontend: [
    'React',
    'Next.js',
    'HTML',
    'CSS',
    'Tailwind CSS',
    'Styled Components',
  ],
  cloud: [
    'AWS Lambda',
    'Amazon SQS',
    'Amazon SNS',
    'Amazon S3',
    'Amazon API Gateway',
    'Amazon ECS',
    'Amazon RDS',
    'Amazon CloudWatch',
    'AWS CDK',
    'Serverless Framework',
    'Docker',
    'Kubernetes',
    'CI/CD',
  ],
  databases: [
    'PostgreSQL',
    'MySQL',
    'MariaDB',
    'DynamoDB',
    'MongoDB',
    'Amazon Redshift',
  ],
  architecture: [
    'Microservices',
    'Event-driven Architecture',
    'Serverless Architecture',
    'Clean Architecture',
    'Automated Testing',
    'TDD',
    'Mocha',
    'Code Review',
    'JWT',
    'OAuth',
    'IAM',
  ],
  telecommunications: [
    'Asterisk',
    'VoIP',
    'SIP',
    'PJSIP',
    'AGI',
    'IVR',
    'Linux',
  ],
} as const

export type SkillGroup = keyof typeof skillGroups

export const personalProjectSkills = [
  'Python',
  'Asterisk AMI',
  'pytest',
  'NestJS',
  'Apache Kafka',
] as const

export const learningSkills = ['RabbitMQ'] as const
