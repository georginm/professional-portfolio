import type { Dictionary } from '@/i18n/types'
import caseStudies from './caseStudies.pt'

const dictionary = {
  seo: {
    title: 'Georginis Matheus | Engenheiro de Software Full Stack',
    description:
      'Engenheiro de Software Full Stack com experiência em Node.js, TypeScript, React, Next.js, AWS e sistemas distribuídos.',
  },

  navigation: {
    home: 'Início',
    about: 'Sobre mim',
    experience: 'Experiência',
    caseStudies: 'Estudos de caso',
    skills: 'Competências',
    projects: 'Projetos',
    contact: 'Contato',
    language: 'EN — Visualizar em inglês',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    accessibilityLabel: 'Navegação principal',
    skipToContent: 'Ir para o conteúdo principal',
  },

  theme: {
    toggle: 'Alternar tema',
  },

  hero: {
    role: 'Engenheiro de Software Full Stack',
    description:
      'Desenvolvo aplicações web, sistemas distribuídos e soluções em nuvem, com experiência em processamento de dados, integrações e automação de processos.',
    viewWork: 'Conheça meu trabalho',
    downloadResume: 'Baixar currículo',
    experienceLabel: 'Anos de experiência em tecnologia',
    industriesLabel: 'Experiência em',
    industries: 'Fintech e Telecom',
  },

  about: {
    title: 'Sobre mim',
    paragraphs: [
      'Sou engenheiro de software Full Stack com mais de seis anos de experiência profissional em tecnologia, atuando nos setores financeiro e de telecomunicações. Trabalho principalmente com Node.js, TypeScript, React, Next.js e AWS.',
      'Minha experiência abrange o desenvolvimento de aplicações frontend e backend, plataformas administrativas, microsserviços, sistemas distribuídos e integrações com serviços externos. Também atuo com processamento de grandes volumes de dados, otimização de performance e automação de processos.',
      'Na Ewally, desenvolvo soluções financeiras e regulatórias em um ambiente de Banking as a Service. Anteriormente, na Brisanet, trabalhei com aplicações web e sistemas de comunicação e telefonia VoIP.',
      'Participo do levantamento de requisitos, desenho de soluções, decisões arquiteturais e revisões de código. Gosto de compreender os problemas de negócio, compartilhar conhecimento e colaborar com diferentes áreas na construção de soluções de software.',
    ],
    educationLabel: 'Formação acadêmica',
    degree: 'Bacharelado em Tecnologia da Informação — UFERSA, 2023',
    languagesLabel: 'Idiomas',
    portuguese: 'Português',
    nativeLevel: 'Nativo',
    english: 'Inglês',
    englishLevel: 'B2',
    englishAssessment: 'Intermediário superior · Autoavaliação',
  },

  experience: {
    title: 'Experiência profissional',
    present: 'Atual',
    entries: {
      ewally: {
        role: 'Engenheiro de Software Full Stack — Pleno',
        industry: 'Fintech',
        description:
          'Atuo em uma fintech de Banking as a Service (BaaS), desenvolvendo sistemas financeiros, plataformas administrativas, microsserviços e soluções de automação com Node.js, TypeScript, React, Next.js e AWS.',
        highlights: [
          'Desenvolvimento de funcionalidades frontend e backend para portais administrativos e de Compliance, incluindo autenticação, notificações, relatórios, cadastros e processos de KYC e KYB.',
          'Participação no desenho e implementação de fluxos assíncronos de processamento de relatórios com AWS Lambda, DynamoDB, S3 e mecanismos de retentativa.',
          'Desenvolvimento de bibliotecas compartilhadas entre os times de engenharia, incluindo processamento incremental de dados com Node.js Streams, Redshift e S3.',
          'Desenvolvimento e otimização de relatórios financeiros utilizando SQL e estruturas de dados.',
          'Desenvolvimento dos regulatórios CADOC 4111 e 6309, desde a análise das especificações até a entrega em produção, além de contribuições para DIMP e e-Financeira.',
          'Integrações com serviços financeiros, Pix e automação de processos operacionais.',
          'Participação em decisões arquiteturais, revisões de código, levantamento de requisitos e integração de novos profissionais ao time.',
        ],
      },
      brisanet: {
        role: 'Desenvolvedor Full Stack — Júnior',
        industry: 'Telecomunicações',
        description:
          'Desenvolvi e mantive aplicações web, sistemas administrativos e soluções de telefonia VoIP para uma operação de atendimento com aproximadamente 2.500 chamadas diárias.',
        highlights: [
          'Idealização e desenvolvimento de um MVP Full Stack para gerenciamento centralizado de configurações de telefonia com Asterisk Realtime, Node.js, AdonisJS, React e MariaDB, aprovado pela diretoria.',
          'Desenvolvimento de APIs e funcionalidades backend para uma plataforma de atendimento e administração, incluindo consultas de chamadas e indicadores operacionais para dashboards.',
          'Desenvolvimento e manutenção de URAs dinâmicas em PHP integradas ao Asterisk via AGI, com consultas a bancos de dados e APIs internas durante as chamadas.',
          'Implementação de funcionalidades de login, pausa e saída de agentes das filas de atendimento.',
          'Desenvolvimento de um mecanismo de contingência para login de agentes diretamente pelos ramais durante indisponibilidade do sistema principal.',
          'Investigação e correção de gravações duplicadas durante transferências de chamadas, utilizando UniqueID e identificando execuções redundantes do MixMonitor.',
        ],
      },
    },
  },

  caseStudies,

  skills: {
    title: 'Competências técnicas',
    description:
      'Tecnologias, ferramentas e práticas de engenharia utilizadas ao longo da minha experiência profissional.',
    coreStack: 'Stack principal',
    professionalSkills: 'Experiência profissional',
    groups: {
      backend: 'Backend',
      frontend: 'Frontend',
      cloud: 'Cloud e DevOps',
      databases: 'Bancos de dados',
      architecture: 'Arquitetura, qualidade e segurança',
      telecommunications: 'Telecomunicações',
    },
    personalProjects: 'Experiência em projetos pessoais',
    currentlyLearning: 'Em estudo',
  },

  projects: {
    title: 'Projetos',
    description:
      'Projetos autorais e estudos práticos que demonstram minha evolução técnica e minha abordagem ao desenvolvimento de software.',
    currentTitle: 'Projetos atuais',
    learningTitle: 'Projetos de estudo',
    learningDescription:
      'Projetos desenvolvidos em etapas anteriores da minha carreira para aprofundar conhecimentos técnicos. São registros de aprendizado, sem manutenção ativa, e não representam aplicações atualizadas para produção.',
    learningStatus: 'Sem manutenção ativa',
    entries: {
      asteriskRealtime: {
        status: 'Em desenvolvimento',
        description:
          'Laboratório de desenvolvimento de uma plataforma de Contact Center com Asterisk Realtime, Python, Node.js e React. Atualmente conta com infraestrutura em Docker, ramais PJSIP, filas de atendimento, configuração dinâmica via MariaDB e um cliente AMI desenvolvido em Python com testes automatizados. A evolução planejada inclui APIs administrativas em Node.js e TypeScript, dashboard React em tempo real, arquitetura orientada a eventos, Kubernetes, Kamailio e distribuição automática de chamadas com gerenciamento compartilhado da disponibilidade dos agentes.',
        linkLabel: 'Ver código-fonte',
      },
      portfolio: {
        status: 'Publicado',
        description:
          'Este portfólio profissional, construído com renderização estática, internacionalização, preferência de tema, testes automatizados e validações contínuas no GitHub Actions.',
        linkLabel: 'Ver código-fonte',
      },
      boleto: {
        description:
          'API REST de estudo para interpretação de linhas digitáveis de boletos bancários e documentos de arrecadação, com algoritmos de dígitos verificadores, reconstrução de códigos de barras, extração de valor e vencimento e testes unitários.',
        linkLabel: 'Ver código-fonte',
      },
      sales: {
        description:
          'API REST de estudo para gerenciamento de clientes, produtos, pedidos, estoque e usuários, com autenticação JWT, cache e limitação de requisições com Redis, persistência relacional e integrações com AWS S3 e SES.',
        linkLabel: 'Ver código-fonte',
      },
      rentx: {
        description:
          'Projeto de estudo de uma API de locação de veículos, com gerenciamento de reservas e disponibilidade, autenticação, injeção de dependências, abstrações de persistência e testes unitários e de integração.',
        linkLabel: 'Ver código-fonte',
      },
    },
  },
  contact: {
    title: 'Vamos conversar?',
    description:
      'Estou aberto a oportunidades de engenharia de software no Brasil e no exterior. Escolha um dos canais abaixo para entrar em contato ou conhecer meu trabalho.',
    emailLabel: 'E-mail',
    resumeTitle: 'Currículo profissional',
    resumeDescription: 'Escolha a versão do currículo que deseja baixar.',
    resumePortuguese: 'Português — PDF',
    resumeEnglish: 'Inglês — PDF',
  },
  footer: {
    backToTop: 'Voltar ao início',
    tagline: 'Engenheiro de Software Full Stack',
  },
} satisfies Dictionary

export default dictionary
