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
      'I am a Full Stack Software Engineer with professional experience in technology and software development in the financial services and telecommunications industries.',
      'My work combines backend and frontend development, distributed systems architecture, cloud services, and data processing. I have experience turning business requirements into reliable, scalable, and maintainable software solutions.',
      'Beyond implementation, I contribute to solution design, architectural decisions, code reviews, and knowledge sharing with fellow engineers.',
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
          'Development and evolution of financial solutions, internal systems, administrative platforms, integrations, and process automation.',
        highlights: [
          'Developed backend and frontend applications using serverless and event-driven architectures.',
          'Implemented and optimized financial and regulatory reporting workflows.',
          'Developed integrations, shared libraries, and operational automation solutions.',
          'Contributed to architectural decisions, code reviews, and technical guidance for fellow developers.',
        ],
      },
      brisanet: {
        role: 'Junior Full Stack Developer',
        industry: 'Telecommunications',
        description:
          'Development of VoIP telephony systems and applications supporting customer service operations.',
        highlights: [
          'Developed and maintained telephony solutions using Asterisk, PHP, and AGI.',
          'Implemented features for administrative and customer service platforms.',
          'Proposed and developed an MVP for centralized telephony configuration management.',
          'Implemented contingency solutions to support operational continuity.',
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
          'VoIP telephony platform built with Asterisk Realtime, dynamic PJSIP extension and queue configuration, MariaDB, ODBC, and Docker Compose. The current infrastructure supports calls and queue agent management. The next milestone plans an event-driven integration with Node.js, AWS, and a React dashboard.',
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
