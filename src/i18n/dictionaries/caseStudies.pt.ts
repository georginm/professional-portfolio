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
  previousContribution: 'Contribuição anterior',
  nextContribution: 'Próxima contribuição',
  carouselHint: 'Deslize ou use as setas para explorar.',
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
        'O MVP foi aprovado pela diretoria, validando a proposta de evolução arquitetural. Minha saída da empresa ocorreu antes da conclusão da implantação em produção, o que impossibilitou a mensuração precisa dos ganhos operacionais decorrentes da solução.',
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
    'report-optimization': {
      title: 'Otimização de relatórios financeiros',
      context:
        'Consultas amplas e loops aninhados aumentavam o esforço de processamento.',
      contribution:
        'Otimizei consultas com JOINs, CTEs, filtros, agregações e índices, e substituí loops aninhados por Map e Set.',
      outcome:
        'Desenvolvi ao menos dez relatórios e otimizei outros dez, segundo estimativa conservadora; não há tempos comparáveis registrados.',
      highlight: '20+ relatórios',
      highlightDetail: 'Desenvolvidos ou otimizados (estimativa)',
    },
    'regulatory-reporting': {
      title: 'Relatórios regulatórios e qualidade de dados',
      context:
        'Mudanças em especificações oficiais exigiam interpretação de regras, consolidação e validação de dados.',
      contribution:
        'Conduzi o desenvolvimento dos CADOCs 4111 e 6309 até a produção, contribuí para DIMP e arquivos de carga da e-Financeira e implementei validações.',
      outcome:
        'Entreguei relatórios regulatórios e um relatório para identificação de inconsistências, além de apoiar a investigação de problemas.',
      highlight: 'CADOC 4111 e 6309',
      highlightDetail: 'Desenvolvimento da análise à entrega',
    },
    'monetary-precision': {
      title: 'Precisão monetária em transferências',
      context:
        'Conversões de ponto flutuante seguidas de truncamento provocavam diferenças de um centavo em algumas transferências.',
      contribution:
        'Investiguei a causa da inconsistência e colaborei na correção da conversão de valores monetários.',
      outcome:
        'O erro identificado foi corrigido; não há estimativa de volume ou valor financeiro afetado.',
      highlight: 'Integridade monetária',
      highlightDetail: 'Correção de inconsistências de conversão',
    },
    'manual-report-automation': {
      title: 'Automação de relatórios manuais',
      context:
        'A preparação de determinados relatórios financeiros em planilhas podia levar dias.',
      contribution:
        'Desenvolvi funcionalidades para automatizar a geração desses relatórios a partir dos dados disponíveis.',
      outcome:
        'A geração passou a ocorrer em minutos; a conferência humana posterior foi estimada em 30–60 minutos.',
      highlight: 'Dias → minutos',
      highlightDetail: 'Geração automatizada; conferência separada',
    },
    'admin-platform': {
      title: 'Evolução de plataformas administrativas',
      context:
        'Diversos setores utilizavam um portal interno com funcionalidades controladas por permissões.',
      contribution:
        'Desenvolvi e mantive funcionalidades backend e frontend envolvendo login, notificações, usuários e solicitações e visualização de relatórios.',
      outcome:
        'Contribuí para centralizar atividades operacionais e disponibilizar funcionalidades internas em uma plataforma existente.',
      highlight: 'Full Stack',
      highlightDetail: 'Evolução de funcionalidades internas',
    },
    'compliance-risk': {
      title: 'Consolidação de informações para Compliance',
      context:
        'A equipe consultava informações de clientes individualmente para classificar riscos.',
      contribution:
        'Desenvolvi um relatório de classificação de risco e contribuí para a estrutura inicial, cadastro e notificações do portal de Compliance.',
      outcome:
        'O relatório reuniu informações antes consultadas manualmente; a avaliação individual permaneceu humana e o portal ainda estava em desenvolvimento.',
      highlight: 'Dados centralizados',
      highlightDetail: 'Apoio à análise humana de risco',
    },
    'financial-integrations': {
      title: 'Integrações com serviços financeiros',
      context:
        'Processos financeiros e de verificação de clientes dependiam de sistemas externos.',
      contribution:
        'Participei de integrações com serviços financeiros, regulatórios, Pix e de identificação e verificação de clientes.',
      outcome:
        'Contribuí para conectar sistemas internos a serviços externos; a autoria integral das integrações não é atribuída a mim.',
      highlight: 'Integração de sistemas',
      highlightDetail: 'Serviços financeiros e verificação de clientes',
    },
    'technical-collaboration': {
      title: 'Colaboração e referência técnica',
      context:
        'A evolução dos sistemas exigia alinhamento entre desenvolvedores, liderança técnica e áreas internas.',
      contribution:
        'Realizo revisões de código, contribuo para decisões técnicas e participei do onboarding de um novo Tech Lead, apresentando serviços, repositórios e infraestrutura.',
      outcome:
        'Apoiei a transferência de conhecimento e a resolução de dúvidas técnicas da equipe, sem exercer gestão formal de pessoas.',
      highlight: 'Compartilhamento técnico',
      highlightDetail: 'Code review e onboarding técnico',
    },
    'ivr-development': {
      title: 'Desenvolvimento e evolução de URAs',
      context:
        'A operação de atendimento utilizava URAs, filas, ramais e trunks SIP.',
      contribution:
        'Desenvolvi uma URA para o setor de frotas, evoluí menus e funcionalidades de URAs existentes e mantive configurações de telefonia.',
      outcome:
        'Contribuí para a evolução dos fluxos de atendimento em uma operação de aproximadamente 5 mil chamadas diárias (estimativa).',
      highlight: '~5 mil chamadas/dia',
      highlightDetail: 'Escala estimada da operação, não volume individual',
    },
    'call-recording': {
      title: 'Correção de gravações duplicadas',
      context:
        'Transferências de chamadas podiam iniciar gravações redundantes durante um mesmo atendimento.',
      contribution:
        'Investiguei a lógica de gravação e ajustei o comportamento após validar o requisito com o coordenador.',
      outcome:
        'Eliminei as gravações redundantes nesse fluxo, preservando uma gravação integral por atendimento.',
      highlight: 'Uma gravação por atendimento',
      highlightDetail: 'Correção da lógica de transferência',
    },
    'call-analytics': {
      title: 'APIs de atendimento e indicadores',
      context:
        'A plataforma de atendimento e administração precisava disponibilizar dados de chamadas e indicadores operacionais.',
      contribution:
        'Desenvolvi funcionalidades backend e consultas de chamadas, disponibilizando informações de atendimento para dashboards do frontend.',
      outcome:
        'Contribuí para o acesso a dados operacionais pela plataforma existente, sem atribuir a mim a autoria dos dashboards.',
      highlight: 'Indicadores operacionais',
      highlightDetail: 'APIs e consultas de chamadas',
    },
  },
} satisfies CaseStudiesDictionary

export default caseStudies
