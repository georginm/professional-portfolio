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
  previousContribution: 'Previous contribution',
  nextContribution: 'Next contribution',
  carouselHint: 'Swipe or use the arrows to explore.',
  entries: {
    'serverless-reporting': {
      title: 'Large-scale serverless report processing',
      context:
        'Regulatory reporting on an EC2-based architecture could run overnight and encounter failures as data volumes increased.',
      contribution:
        'I contributed to designing and implementing the migration to asynchronous serverless workflows. We adapted an existing orchestration mechanism to separate processing into Lambda stages, persist intermediate state, and handle failures through retries and notifications.',
      outcome:
        'The new architecture supported large-scale data processing and provided visibility into individual execution stages, making failures easier to identify and failed operations easier to reprocess. A load test involving 20 million records was conducted to assess the solution’s ability to handle growing data volumes.',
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
        'Company leadership approved the MVP. My involvement ended before the production rollout was complete.',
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
    'report-optimization': {
      title: 'Financial report optimization',
      context: 'Broad queries and nested loops increased processing effort.',
      contribution:
        'I optimized queries using joins, CTEs, filters, aggregations and indexes, and replaced nested loops with Map and Set.',
      outcome:
        'I developed at least ten reports and optimized at least ten others, by conservative estimate; comparable runtimes were not recorded.',
      highlight: '20+ reports',
      highlightDetail: 'Developed or optimized (estimate)',
    },
    'regulatory-reporting': {
      title: 'Regulatory reporting and data quality',
      context:
        'Changes to official specifications required rule interpretation, data consolidation and validation.',
      contribution:
        'I led development of CADOC 4111 and 6309 reports through production delivery, contributed to DIMP and e-Financeira input files, and implemented data validations.',
      outcome:
        'I delivered regulatory reports and an inconsistency report, and supported issue investigation.',
      highlight: 'CADOC 4111 & 6309',
      highlightDetail: 'Development from analysis to delivery',
    },
    'monetary-precision': {
      title: 'Monetary precision in transfers',
      context:
        'Floating-point conversion followed by truncation caused one-cent discrepancies in some transfers.',
      contribution:
        'I investigated the cause and contributed to correcting the monetary conversion issue.',
      outcome:
        'The identified issue was corrected; the affected transaction volume and monetary impact were not quantified.',
      highlight: 'Monetary integrity',
      highlightDetail: 'Corrected conversion discrepancies',
    },
    'manual-report-automation': {
      title: 'Manual report automation',
      context:
        'Preparing certain financial reports in spreadsheets could take days.',
      contribution:
        'I developed features to automate report generation from available data.',
      outcome:
        'Generation moved to minutes; subsequent human review was estimated at 30–60 minutes.',
      highlight: 'Days → minutes',
      highlightDetail: 'Automated generation; review separate',
    },
    'admin-platform': {
      title: 'Administrative platform evolution',
      context:
        'Multiple departments used an internal portal with permission-controlled features.',
      contribution:
        'I developed and maintained backend and frontend features involving login, notifications, users, and report requests and viewing.',
      outcome:
        'I contributed to centralizing operational activities and making internal features available in an existing platform.',
      highlight: 'Full stack',
      highlightDetail: 'Evolution of internal features',
    },
    'compliance-risk': {
      title: 'Compliance risk information consolidation',
      context:
        'Compliance staff had to look up individual customer information to classify risk.',
      contribution:
        'I developed a risk classification report and contributed to the initial structure, customer registration and notifications of the Compliance portal.',
      outcome:
        'The report consolidated information previously gathered manually; individual assessment remained human and the portal was still in development.',
      highlight: 'Centralized data',
      highlightDetail: 'Support for human risk assessment',
    },
    'financial-integrations': {
      title: 'Financial service integrations',
      context:
        'Financial and customer verification processes relied on external systems.',
      contribution:
        'I contributed to integrations involving financial and regulatory services, Pix instant payments, and customer identity verification.',
      outcome:
        'I helped connect internal systems to external services as part of the team.',
      highlight: 'System integration',
      highlightDetail: 'Financial and customer verification services',
    },
    'technical-collaboration': {
      title: 'Technical collaboration and knowledge sharing',
      context:
        'System evolution required alignment across developers, technical leadership and internal stakeholders.',
      contribution:
        'I conduct code reviews, contribute to technical decisions, and helped onboard a new tech lead by introducing services, repositories and infrastructure.',
      outcome:
        'I supported knowledge transfer and helped teammates resolve technical questions without formal people management responsibilities.',
      highlight: 'Knowledge sharing',
      highlightDetail: 'Code reviews and technical onboarding',
    },
    'ivr-development': {
      title: 'IVR development and evolution',
      context:
        'The contact center handled about 2,500 calls a day across departments using IVRs, queues and SIP extensions.',
      contribution:
        'I built an IVR for the fleet department and extended existing menus. Each IVR used its own PHP entry script, invoked through AGI, to look up data and decide how to route the call.',
      outcome: 'The fleet department gained a dedicated call flow.',
      highlight: '~2,500 calls/day',
      highlightDetail: 'Estimated daily volume across the contact center',
    },
    'call-recording': {
      title: 'Duplicate call recording fix',
      context:
        'Call transfers could trigger redundant recordings within a single customer interaction.',
      contribution:
        'I matched recordings by channel UniqueID and traced the call through the dialplan and IVRs. I found multiple points that started MixMonitor for the same call and removed the redundant invocations.',
      outcome:
        'I eliminated redundant recordings in that workflow while preserving a complete recording per interaction.',
      highlight: 'One recording per interaction',
      highlightDetail: 'Corrected transfer recording logic',
    },
    'call-analytics': {
      title: 'Customer service APIs and analytics',
      context:
        'The customer service and administration platform needed call data and operational indicators.',
      contribution:
        'I built backend features and call queries, making customer service data available to frontend dashboards.',
      outcome:
        'The existing dashboards could display call data from these APIs.',
      highlight: 'Operational indicators',
      highlightDetail: 'Call queries and backend APIs',
    },
  },
} satisfies CaseStudiesDictionary

export default caseStudies
