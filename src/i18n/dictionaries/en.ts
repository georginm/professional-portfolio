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
      'I’m a full-stack software engineer working across fintech and telecommunications. My main tools are Node.js, TypeScript, React and AWS.',
      'At Ewally, I helped move regulatory reporting to an event-driven architecture. At Brisanet, I built a way for contact center agents to join queues directly from their phones.',
      'I also contribute to architecture decisions, review code and help teammates get up to speed on services and infrastructure.',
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
          'I build financial systems and internal tools for operations and compliance teams.',
        highlights: [
          'Helped migrate reporting to asynchronous AWS Lambda workflows, tracking progress in DynamoDB and processing files in S3.',
          'Led development of CADOC 4111 and 6309 regulatory reports through production rollout.',
          'Integrated financial APIs and automated data collection for customer risk assessments.',
          'Review code, contribute to architecture decisions and onboard teammates.',
        ],
      },
      brisanet: {
        role: 'Junior Full Stack Developer',
        industry: 'Telecommunications',
        description:
          'Built telephony and agent tools for a contact center handling about 2,500 calls per day.',
        highlights: [
          'Built and maintained dynamic IVR flows in PHP using Asterisk and AGI.',
          'Implemented phone-based queue login and controls for agents to pause or leave queues.',
          'Traced duplicate recordings using the channel UniqueID and removed redundant MixMonitor calls.',
          'Proposed and built an MVP with Asterisk Realtime, Node.js and React to manage extensions and queues centrally.',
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
          'I set up a support queue with two SIP extensions and MariaDB-backed configuration. I built a Python AMI client that authenticates with Asterisk and reports waiting calls and queue members. Tests include a simulated TCP server. I plan to run the services in separate Kubernetes pods, centralize SIP registration in Kamailio and build an automatic call distributor (ACD) that reserves agents before routing calls.',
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
