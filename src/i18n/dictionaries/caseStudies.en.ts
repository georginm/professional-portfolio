import type { CaseStudiesDictionary } from '@/i18n/types'

const caseStudies = {
  title: 'Case studies',
  description:
    'Real problems I helped solve, focusing on engineering decisions, my individual contributions, and observed outcomes.',
  contextLabel: 'Context & challenge',
  contributionLabel: 'My contribution',
  outcomeLabel: 'Outcome',
  flowLabel: 'Conceptual workflow',
  additionalTitle: 'Additional contributions',
  expandLabel: 'Explore case study',
  collapseLabel: 'Collapse details',
  entries: {
    'serverless-reporting': {
      title: 'Large-scale serverless report processing',
      context:
        'Regulatory reporting on an EC2-based architecture could run overnight and encounter failures as data volumes increased.',
      contribution:
        'I contributed to designing and implementing the migration to asynchronous serverless workflows. We adapted an existing orchestration mechanism to separate processing into Lambda stages, persist intermediate state, and handle failures through retries and notifications.',
      outcome:
        'The new architecture enabled processing of millions of records and made individual stages easier to monitor. A load test with 20 million records evaluated the ability to accommodate growth; this was not production volume or a verified maximum capacity.',
      highlight: '20 million',
      highlightDetail: 'Records in a load test',
      flow: [
        'Orchestration',
        'Asynchronous stages',
        'DynamoDB / S3',
        'Report generation',
      ],
    },
    'customer-onboarding': {
      title: 'Customer onboarding automation',
      context:
        'Finance staff manually consulted internal and external systems to verify customer information, enrich data, and assess risk before making approval decisions.',
      contribution:
        'I implemented the entire automation workflow, integrating API queries, data enrichment, and risk analysis to consolidate relevant information and present an assessment to the responsible team.',
      outcome:
        'The process went from hours to an estimated number of minutes. Final customer approval or rejection remained a human decision.',
      highlight: 'Hours → minutes',
      highlightDetail: 'Estimated assessment time, not a formal measurement',
      flow: [
        'API queries',
        'Data enrichment',
        'Risk analysis',
        'Human decision',
      ],
    },
    'asterisk-realtime': {
      title: 'Centralized telephony management',
      context:
        'Telephony configurations were maintained in static files, which were prone to manual errors and required restarts in the existing environment to apply changes.',
      contribution:
        'I proposed and developed a full stack MVP using Asterisk Realtime, including MariaDB data modeling, migrations, Node.js and AdonisJS APIs, and React administrative interfaces for extensions, queues, and users.',
      outcome:
        'The MVP was approved by company directors. Centralized configuration was a proposed architectural improvement; production deployment and operational gains were not confirmed.',
      highlight: 'Approved MVP',
      highlightDetail: 'Proposal approved by company directors',
      flow: [
        'React interface',
        'Node.js / AdonisJS API',
        'MariaDB',
        'Asterisk Realtime',
      ],
    },
    'incremental-data-processing': {
      title: 'Incremental data processing with streams',
      context:
        'Large query results could require materializing substantial amounts of data in memory before generating files.',
      contribution:
        'I created and evolved a shared file utility library to support streams and encrypted ZIP archives. I also extended an existing Redshift library to export query results to S3 for incremental consumption.',
      outcome:
        'Both libraries were adopted across all company teams through AWS CodeArtifact. Incremental processing reduces the need to materialize complete datasets in memory; savings were not formally measured.',
      highlight: 'Cross-team adoption',
      highlightDetail: 'Shared libraries used across all teams',
    },
    'telephony-continuity': {
      title: 'Telephony business continuity',
      context:
        'An outage in the agent login system prevented customer service agents from joining queues through the usual workflow.',
      contribution:
        'I implemented an alternative way for agents to join queues directly from their phone extensions, independent of the unavailable interface.',
      outcome:
        'The solution enabled customer service operations to continue and remained available as a contingency mechanism.',
      highlight: 'Operational continuity',
      highlightDetail: 'Customer service continued during the outage',
    },
  },
} satisfies CaseStudiesDictionary

export default caseStudies
