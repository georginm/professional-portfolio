import type { CaseStudiesDictionary } from '@/i18n/types'

const caseStudies = {
  title: 'Estudos de caso',
  description:
    'Problemas reais que ajudei a resolver, com foco nas decisões técnicas, na minha contribuição e nos resultados observados.',
  contextLabel: 'Contexto e desafio',
  contributionLabel: 'Minha contribuição',
  outcomeLabel: 'Resultado',
  flowLabel: 'Fluxo conceitual',
  additionalTitle: 'Outras contribuições',
  expandLabel: 'Explorar estudo de caso',
  collapseLabel: 'Recolher detalhes',
  entries: {
    'serverless-reporting': {
      title: 'Processamento de relatórios em larga escala',
      context:
        'A geração de relatórios regulatórios em uma arquitetura baseada em EC2 podia se estender de um dia para o outro e apresentar falhas à medida que o volume de dados crescia.',
      contribution:
        'Participei do desenho e da implementação da migração para workflows serverless assíncronos. Adaptamos uma orquestração existente para separar o processamento em etapas executadas por Lambdas, persistir estados intermediários e tratar falhas com retentativas e notificações.',
      outcome:
        'A nova arquitetura viabilizou o processamento de volumes de milhões de registros e tornou as etapas mais fáceis de monitorar. Um teste de carga com 20 milhões de registros foi realizado para avaliar a capacidade de crescimento; não se trata de volume de produção nem de capacidade máxima comprovada.',
      highlight: '20 milhões',
      highlightDetail: 'Registros em teste de carga',
      flow: [
        'Orquestração',
        'Etapas assíncronas',
        'DynamoDB / S3',
        'Geração do relatório',
      ],
    },
    'customer-onboarding': {
      title: 'Automação do onboarding de clientes',
      context:
        'A equipe financeira consultava sistemas internos e externos manualmente para verificar informações cadastrais, enriquecer dados e avaliar riscos antes de decidir sobre a aprovação de clientes.',
      contribution:
        'Implementei todo o fluxo de automação, integrando consultas a APIs, enriquecimento de informações e análise de risco para consolidar os dados relevantes e apresentar um parecer à equipe responsável.',
      outcome:
        'O processo, antes realizado em horas, passou a ser estimado em minutos. A decisão final de aprovar ou rejeitar clientes continuou sob responsabilidade humana.',
      highlight: 'Horas → minutos',
      highlightDetail: 'Estimativa do tempo de análise, não medição formal',
      flow: [
        'Consultas a APIs',
        'Enriquecimento de dados',
        'Análise de risco',
        'Decisão humana',
      ],
    },
    'asterisk-realtime': {
      title: 'Gerenciamento centralizado de telefonia',
      context:
        'As configurações de telefonia eram mantidas em arquivos estáticos, sujeitas a erros manuais e exigindo reinicializações no ambiente existente para aplicar alterações.',
      contribution:
        'Propus e desenvolvi um MVP Full Stack baseado em Asterisk Realtime, incluindo modelagem do banco MariaDB, migrations, APIs com Node.js e AdonisJS e interfaces administrativas em React para gerenciar ramais, filas e usuários.',
      outcome:
        'O MVP foi aprovado pela diretoria. A centralização era uma proposta de evolução arquitetural; a implantação em produção e os ganhos operacionais não foram confirmados.',
      highlight: 'MVP aprovado',
      highlightDetail: 'Validação da proposta pela diretoria',
      flow: [
        'Interface React',
        'API Node.js / AdonisJS',
        'MariaDB',
        'Asterisk Realtime',
      ],
    },
    'incremental-data-processing': {
      title: 'Processamento incremental com streams',
      context:
        'Grandes resultados de consultas podiam exigir a materialização de muitos dados em memória antes de gerar arquivos.',
      contribution:
        'Criei e evoluí uma biblioteca compartilhada de arquivos para suportar streams e compactação ZIP com criptografia. Ampliei uma biblioteca existente de Redshift para exportar resultados ao S3 e permitir o consumo incremental.',
      outcome:
        'As bibliotecas foram adotadas por todos os times da empresa, por meio do AWS CodeArtifact. O processamento incremental reduz a necessidade de materializar os dados integralmente em memória; não houve medição formal de economia.',
      highlight: 'Adoção transversal',
      highlightDetail: 'Bibliotecas compartilhadas entre todos os times',
    },
    'telephony-continuity': {
      title: 'Continuidade operacional em telefonia',
      context:
        'Uma indisponibilidade do sistema de login impedia que atendentes ingressassem nas filas pelo fluxo habitual.',
      contribution:
        'Implementei um mecanismo alternativo de login nas filas diretamente pelos ramais, independente da interface indisponível.',
      outcome:
        'A solução permitiu a continuidade do atendimento e permaneceu disponível como contingência.',
      highlight: 'Contingência operacional',
      highlightDetail:
        'Continuidade do atendimento durante a indisponibilidade',
    },
  },
} satisfies CaseStudiesDictionary

export default caseStudies
