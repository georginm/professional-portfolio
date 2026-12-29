import type { Dictionary } from '@/i18n/types'
import caseStudies from './caseStudies.en'

const dictionary = {
  seo: {
    title: 'Georginis Matheus | Full Stack Software Engineer',
    description:
      'Full Stack Software Engineer experienced in Node.js, TypeScript, React, Next.js, AWS, and distributed systems.',
  },

  navigation: {
    home: 'Home',
    about: 'About',
    experience: 'Experience',
    caseStudies: 'Case studies',
    skills: 'Skills',
    projects: 'Projects',
    contact: 'Contact',
    language: 'PT — View in Portuguese',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    accessibilityLabel: 'Primary navigation',
    skipToContent: 'Skip to main content',
  },

  theme: {
    toggle: 'Toggle theme',
  },

  hero: {
    role: 'Full Stack Software Engineer',
    description:
      'I build web applications, distributed systems, and cloud-native solutions, with experience in data processing, system integrations, and process automation.',
    viewWork: 'Explore my work',
    downloadResume: 'Download resume',
    experienceLabel: 'Years of experience in technology',
    industriesLabel: 'Industry experience',
    industries: 'Fintech & Telecom',
  },

  about: {
    title: 'About me',
    paragraphs: [
      'I’m a Full Stack Software Engineer with over six years of professional experience in technology, working across fintech and telecommunications. My primary stack includes Node.js, TypeScript, React, Next.js, and AWS.',
      'My experience spans frontend and backend development, administrative platforms, microservices, distributed systems, and third-party integrations. I also work with large-scale data processing, performance optimization, and process automation.',
      'At Ewally, I develop financial and regulatory solutions in a Banking as a Service environment. Previously, at Brisanet, I worked on web applications, communication systems, and VoIP telephony solutions.',
      'I contribute to requirements gathering, solution design, architectural decisions, and code reviews. I enjoy understanding business challenges, sharing knowledge, and collaborating across teams to build reliable software.',
    ],
    educationLabel: 'Education',
    degree: "Bachelor's Degree in Information Technology — UFERSA, 2023",
    languagesLabel: 'Languages',
    portuguese: 'Portuguese',
    nativeLevel: 'Native',
    english: 'English',
    englishLevel: 'B2',
    englishAssessment: 'Upper intermediate · Self-assessed',
  },

  experience: {
    title: 'Professional experience',
    present: 'Present',
    entries: {
      ewally: {
        role: 'Mid-level Full Stack Software Engineer',
        industry: 'Fintech',
        description:
          'I work at a Banking as a Service (BaaS) fintech, developing financial systems, administrative platforms, microservices, and automation solutions using Node.js, TypeScript, React, Next.js, and AWS.',
        highlights: [
          'Develop frontend and backend features for administrative and compliance portals, including authentication, notifications, reporting, customer registration, and KYC/KYB workflows.',
          'Contributed to the design and implementation of asynchronous reporting workflows using AWS Lambda, DynamoDB, S3, and retry mechanisms.',
          'Developed shared libraries used across engineering teams, including incremental data processing with Node.js Streams, Redshift, and S3.',
          'Developed and optimized financial reports using SQL and efficient data structures.',
          'Delivered CADOC 4111 and 6309 regulatory reports from specification analysis through production deployment, and contributed to DIMP and e-Financeira reporting.',
          'Integrated financial services and Pix payment APIs and automated operational workflows.',
          'Contribute to architectural decisions, code reviews, requirements gathering, and technical onboarding.',
        ],
      },
      brisanet: {
        role: 'Junior Full Stack Developer',
        industry: 'Telecommunications',
        description:
          'Developed and maintained web applications, administrative systems, and VoIP telephony solutions for a contact center handling approximately 2,500 calls per day.',
        highlights: [
          'Proposed and developed a full-stack MVP for centralized telephony configuration management using Asterisk Realtime, Node.js, AdonisJS, React, and MariaDB. The proposal received executive approval.',
          'Developed APIs and backend features for a customer service and administration platform, including call record queries and operational dashboard metrics.',
          'Built and maintained dynamic PHP-based IVRs integrated with Asterisk through AGI, querying databases and internal APIs during calls.',
          'Implemented agent queue login, pause, and logout functionality.',
          'Developed a fallback mechanism that allowed agents to log into queues directly from their phones during an outage of the primary system.',
          'Investigated and resolved duplicate call recordings during transfers by tracing channel UniqueIDs and eliminating redundant MixMonitor invocations.',
        ],
      },
    },
  },

  caseStudies,

  skills: {
    title: 'Technical skills',
    description:
      'Technologies, tools, and engineering practices used throughout my professional experience.',
    coreStack: 'Core stack',
    professionalSkills: 'Professional experience',
    groups: {
      backend: 'Backend',
      frontend: 'Frontend',
      cloud: 'Cloud & DevOps',
      databases: 'Databases',
      architecture: 'Architecture, quality & security',
      telecommunications: 'Telecommunications',
    },
    personalProjects: 'Personal project experience',
    currentlyLearning: 'Currently learning',
  },

  projects: {
    title: 'Projects',
    description:
      'Independent projects and practical learning exercises that demonstrate my technical growth and approach to software development.',
    currentTitle: 'Current projects',
    learningTitle: 'Learning projects',
    learningDescription:
      'Projects developed earlier in my career to deepen my technical knowledge. They are preserved as learning records, are no longer actively maintained, and do not represent up-to-date production applications.',
    learningStatus: 'No active maintenance',
    entries: {
      asteriskRealtime: {
        status: 'In development',
        description:
          'A hands-on contact center platform project built around Asterisk Realtime. The current implementation includes Docker-based infrastructure, PJSIP extensions, call queues, dynamic configuration through MariaDB, and a Python AMI client with automated tests. Planned enhancements include administrative APIs with Node.js and TypeScript, a real-time React dashboard, event-driven architecture, Kubernetes deployment, Kamailio integration, and automatic call distribution with shared agent availability management.',
        linkLabel: 'View source code',
      },
      portfolio: {
        status: 'Published',
        description:
          'This professional portfolio, built with static rendering, internationalization, theme preferences, automated tests, and continuous validation through GitHub Actions.',
        linkLabel: 'View source code',
      },
      boleto: {
        description:
          'A learning-focused REST API for parsing Brazilian bank payment slips and collection documents, with check digit algorithms, barcode reconstruction, amount and due date extraction, and unit tests.',
        linkLabel: 'View source code',
      },
      sales: {
        description:
          'A learning-focused REST API for managing customers, products, orders, inventory, and users, with JWT authentication, Redis caching and rate limiting, relational persistence, and AWS S3 and SES integrations.',
        linkLabel: 'View source code',
      },
      rentx: {
        description:
          'A vehicle rental API learning project covering reservations and availability, authentication, dependency injection, persistence abstractions, and unit and integration tests.',
        linkLabel: 'View source code',
      },
    },
  },
  contact: {
    title: 'Let’s connect',
    description:
      'I am open to software engineering opportunities in Brazil and internationally. Choose one of the channels below to get in touch or explore my work.',
    emailLabel: 'Email',
    resumeTitle: 'Professional resume',
    resumeDescription: 'Choose the resume version you would like to download.',
    resumePortuguese: 'Portuguese — PDF',
    resumeEnglish: 'English — PDF',
  },
  footer: {
    backToTop: 'Back to top',
    tagline: 'Full Stack Software Engineer',
  },
} satisfies Dictionary

export default dictionary
