import type { Copy } from '../types'

export const ptBR = {
  nav: { home: 'Início', about: 'Sobre mim', experience: 'Experiência profissional', projects: 'Projetos em destaque', skills: 'Competências técnicas', certifications: 'Certificações e credenciais', education: 'Formação', contact: 'Contato' },
  skip: 'Ir para o conteúdo', navigation: 'Navegação principal', menu: 'Menu de navegação', theme: 'Tema claro',
  headline: ['Engenharia de dados.', 'Valor para o negócio.'],
  intro: "Engenharia de dados e analytics engineering para operações financeiras e comerciais.",
  viewProjects: "Explorar projetos",
  coreTechnologies: "Principais tecnologias",
  flowTitle: "Arquitetura de dados",
  flow: ["Sistemas de origem","Ingestão de dados","Data warehouse","Analytics e inteligência"],
  about: [
    "Sou Senior BI Analyst e tenho mais de seis anos de experiência em análise de dados, automação e integração de sistemas.",
    "Desenvolvo soluções de dados em nuvem para operações financeiras e comerciais no Brasil e no Chile, integrando dados de faturamento, consumo de nuvem, contratos e CRM.",
    "Combino SQL avançado, Python, Google Cloud, pipelines de dados, integrações via API e modelagem analítica para aumentar a confiabilidade dos dados, automatizar processos de negócio e apoiar decisões estratégicas.",
    "Atualmente, curso bacharelado em Ciência de Dados e aprofundo minha atuação em Engenharia de Dados e Analytics Engineering."
  ],
  current: 'Cargo atual',
  present: "Atual",
  responsibilities: {
    "tigabytes-senior": [
      "Desenvolvimento e manutenção de pipelines com Python, BigQuery, Cloud Run e Cloud Scheduler.",
      "Integração entre HubSpot e NetSuite via APIs.",
      "Consolidação de dados de faturamento e consumo de nuvem das operações do Brasil e do Chile.",
      "Modelagem de dados e otimização de consultas SQL.",
      "Análises financeiras e comerciais.",
      "Automação de processos e validação de dados.",
      "Desenvolvimento de dashboards executivos no Looker Studio."
    ],
    "tigabytes-mid": [
      "Desenvolvimento de pipelines e automações na Google Cloud.",
      "Integração e transformação de dados via APIs REST e ETL.",
      "Modelagem de dados e otimização de consultas SQL.",
      "Desenvolvimento de indicadores financeiros e comerciais.",
      "Automação de rotinas analíticas."
    ],
    "destro-mid": [
      "Desenvolvimento de dashboards e indicadores comerciais.",
      "Automação de processos com Python, Google Sheets e Excel.",
      "Manipulação e integração de dados em BigQuery e DB2.",
      "Integração das plataformas Neogrid, Accera e Mtrix.",
      "Execução e monitoramento de automações via Jenkins.",
      "Interface entre tecnologia e áreas de negócio."
    ],
    "destro-trade": [
      "Análise de dados e desenvolvimento de relatórios com SAP Business Objects.",
      "Monitoramento de indicadores comerciais.",
      "Implantação de plataformas, integração e validação de dados."
    ],
    "destro-intern": [
      "Extração de relatórios de BI.",
      "Análise de informações e indicadores comerciais.",
      "Monitoramento de desempenho de campanhas de vendas."
    ],
    "texs-support": [
      "Suporte técnico e atendimento remoto.",
      "Testes de produtos.",
      "Rotinas de backup."
    ]
  },
  projectsIntro: "Projetos planejados em plataformas de dados, integrações empresariais e análises financeiras.",
  moreProjects: "Projetos planejados",
  statuses: { planned: "Planejado", published: "Publicado" },
  architecture: "Arquitetura proposta",
  technologies: "Tecnologias propostas",
  publishedArchitecture: "Arquitetura do pipeline",
  publishedTechnologies: "Tecnologias utilizadas",
  dashboard: "Ver painel",
  dashboardPreview: "Prévia do Looker Studio · Dados públicos de demonstração",
  features: "Funcionalidades do projeto",
  pendingRepository: 'Repositório em breve', repository: "Ver repositório", backToTop: 'Voltar ao início',
  downloadCv: 'Baixar currículo',
  contact: 'Tenho interesse em oportunidades em Data Engineering e Analytics Engineering.',
  skillGroups: {
    "development": "Programação e linguagens de consulta",
    "cloud": "Nuvem e infraestrutura",
    "engineering": "Engenharia de dados",
    "analytics": "Analytics e BI",
    "integration": "Integração de sistemas",
    "tools": "Ferramentas adicionais",
    "learning": "Em aprendizado"
  },
  location: "Região de Campinas, Brasil",
  credentialGroups: {
    "professional": "Certificado profissional",
    "badges": "Selos de competência da Google Cloud",
    "courses": "Cursos complementares"
  },
  credentialTypes: { validation: 'Validação' },
  credentialLevels: { foundational: 'Fundamental', intermediate: 'Intermediário' },
  verifyCredential: 'Verificar no Credly',
  languages: {
    title: 'Idiomas',
    items: {
      pt: { name: 'Português', proficiency: 'Nativo' },
      es: {
        name: 'Espanhol',
        proficiency: 'Intermediário — Comunicação profissional',
        detail: 'Boa comunicação verbal com equipes da América Latina, especialmente do Chile.',
      },
    },
  },
  programs: {
    "univesp": "Bacharelado em Ciência de Dados",
    "usf": "Análise e Desenvolvimento de Sistemas"
  },
  inProgress: "Em andamento",
  expected: "previsão",
  skillLabels: {
    "Data Pipelines": "Pipelines de dados",
    "Data Ingestion": "Ingestão de dados",
    "Data Modeling": "Modelagem de dados",
    "Data Warehousing": "Data warehousing",
    "Data Validation": "Validação de dados",
    "SQL Optimization": "Otimização de SQL",
    "Financial Analytics": "Análises financeiras",
    "Commercial Analytics": "Análises comerciais",
    "SaaS Metrics": "Métricas de SaaS",
    "REST APIs": "APIs REST",
    "Advanced Analytics Engineering": "Analytics Engineering avançado"
  },
  projects: {
    ecommerce: {
      category: "Engenharia de dados e analytics",
      description: "Pipeline de dados de e-commerce de ponta a ponta, com dados públicos do BigQuery, ETL em Python, modelagem analítica em SQL e um painel interativo no Looker Studio.",
      architecture: ["Dataset público do BigQuery","ETL em Python","Data warehouse no BigQuery","Análises em SQL","Looker Studio"],
      screenshotAlt: "Painel do Looker Studio com vendas ao longo do tempo, ticket médio, status de pedidos e categorias de produtos.",
      features: [
        "Extrair dados de um dataset público",
        "Limpar e transformar dados",
        "Carregar dados no data warehouse em nuvem",
        "Modelar uma tabela fato analítica",
        "Analisar vendas e ticket médio",
        "Analisar status de pedidos e categorias de produtos",
        "Explorar dados em um painel interativo",
      ],
    },
    "pipeline": { description: "Validar lotes sintéticos antes de carregá-los no data warehouse.", architecture: ["Arquivos","Cloud Storage","Validação em Python","BigQuery"] },
    "warehouse": { description: "Construir um data warehouse dimensional com modelos testados e documentados.", architecture: ["Tabelas brutas","Staging dbt","Modelos dimensionais","Data marts"] },
    "integration": { description: "Sincronizar sistemas empresariais simulados por meio de eventos assíncronos.", architecture: ["API simulada","Pub/Sub","Cloud Run","API de destino"] },
    "revenue": { description: "Acompanhar receita recorrente, churn e retenção com dados sintéticos de cobrança.", architecture: ["Eventos de cobrança","Modelos dbt","Looker Studio"] },
    "financial-ai": { description: "Responder perguntas financeiras usando indicadores sintéticos.", architecture: ["Dados sintéticos","BigQuery","Consulta em Python","Vertex AI"] },
    "cloud": { description: "Provisionar ambientes reproduzíveis com infraestrutura versionada.", architecture: ["GitHub Actions","Plano Terraform","Google Cloud"] },
  },
} satisfies Copy
