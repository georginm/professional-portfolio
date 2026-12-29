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
      'Sou engenheiro de software Full Stack com experiência em fintech e telecomunicações. Trabalho principalmente com Node.js, TypeScript, React e AWS.',
      'Na Ewally, ajudei a migrar o processamento de relatórios regulatórios para uma arquitetura orientada a eventos. Na Brisanet, desenvolvi soluções de telefonia que permitiam aos atendentes entrar em filas pelo próprio ramal.',
      'Também participo de decisões de arquitetura, reviso código e ajudo desenvolvedores a conhecer os serviços e a infraestrutura do time.',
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
          'Desenvolvo sistemas financeiros e ferramentas internas para equipes de operações e compliance.',
        highlights: [
          'Participei da migração de relatórios para fluxos assíncronos com AWS Lambda, controle de estado no DynamoDB e processamento de arquivos no S3.',
          'Liderei o desenvolvimento dos relatórios CADOC 4111 e 6309 até a entrega em produção.',
          'Integrei APIs financeiras e automatizei consultas de dados para apoiar a análise de risco de clientes.',
          'Reviso código, participo de decisões de arquitetura e apoio quem chega ao time.',
        ],
      },
      brisanet: {
        role: 'Desenvolvedor Full Stack — Júnior',
        industry: 'Telecomunicações',
        description:
          'Desenvolvi sistemas de telefonia e atendimento para uma operação com cerca de 2.500 chamadas por dia.',
        highlights: [
          'Desenvolvi e mantive URAs dinâmicas em PHP integradas ao Asterisk via AGI.',
          'Implementei login pelo ramal, pausas e saída das filas de atendimento.',
          'Usei o UniqueID do canal para rastrear gravações duplicadas e removi chamadas redundantes ao MixMonitor.',
          'Propus e desenvolvi um MVP com Asterisk Realtime, Node.js e React para centralizar a gestão de ramais e filas.',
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
          'Montei uma fila de suporte com dois ramais SIP e configuração via MariaDB. Desenvolvi um cliente AMI em Python que autentica no Asterisk e consulta chamadas em espera e agentes. A suíte inclui testes com um servidor TCP simulado. Planejo separar os serviços no Kubernetes, centralizar os registros SIP no Kamailio e implementar um distribuidor automático de chamadas (ACD) com reserva de agentes.',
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
