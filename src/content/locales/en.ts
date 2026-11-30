import type { Copy } from '../types'

export const en = {
  nav: { home: 'Home', about: 'About Me', experience: 'Professional Experience', projects: 'Featured Projects', skills: 'Technical Skills', certifications: 'Certifications & Credentials', education: 'Education', contact: 'Contact' },
  skip: 'Skip to content', navigation: 'Main navigation', menu: 'Navigation menu', theme: 'Light theme',
  headline: ['Engineering data.', 'Delivering business value.'],
  intro: "Data Engineering and Analytics Engineering for financial and commercial operations.",
  viewProjects: "Explore projects",
  coreTechnologies: "Core technologies",
  flowTitle: "Data architecture",
  flow: ["Source Systems","Data Ingestion","Data Warehouse","Analytics & Intelligence"],
  about: [
    "I'm a Senior BI Analyst with over six years of experience in data analytics, automation, and systems integration.",
    "I develop cloud-based data solutions supporting financial and commercial operations across Brazil and Chile, connecting billing, cloud consumption, contracts, and CRM data.",
    "My work combines advanced SQL, Python, Google Cloud, data pipelines, API integrations, and analytical modeling to improve data reliability, automate business processes, and support strategic decision-making.",
    "I'm currently pursuing a Bachelor's degree in Data Science and expanding my expertise in Data Engineering and Analytics Engineering."
  ],
  current: 'Current role',
  present: "Present",
  responsibilities: {
    "tigabytes-senior": [
      "Develop and maintain pipelines with Python, BigQuery, Cloud Run, and Cloud Scheduler.",
      "Integrate HubSpot and NetSuite through APIs.",
      "Consolidate billing and cloud consumption data from operations in Brazil and Chile.",
      "Model data and optimize SQL queries.",
      "Perform financial and commercial analytics.",
      "Automate processes and validate data.",
      "Develop executive dashboards in Looker Studio."
    ],
    "tigabytes-mid": [
      "Developed pipelines and automations on Google Cloud.",
      "Integrated and transformed data using REST APIs and ETL.",
      "Modeled data and optimized SQL queries.",
      "Developed financial and commercial indicators.",
      "Automated analytical workflows."
    ],
    "destro-mid": [
      "Developed dashboards and commercial indicators.",
      "Automated processes with Python, Google Sheets, and Excel.",
      "Processed and integrated data in BigQuery and DB2.",
      "Integrated Neogrid, Accera, and Mtrix platforms.",
      "Ran and monitored automations through Jenkins.",
      "Liaised between technology and business teams."
    ],
    "destro-trade": [
      "Analyzed data and built reports using SAP Business Objects.",
      "Monitored commercial indicators.",
      "Implemented platforms and integrated and validated their data."
    ],
    "destro-intern": [
      "Extracted BI reports.",
      "Analyzed commercial data and indicators.",
      "Monitored sales campaign performance."
    ],
    "texs-support": [
      "Provided technical support and remote assistance.",
      "Tested products.",
      "Performed routine backups."
    ]
  },
  projectsIntro: "Planned builds covering data platforms, enterprise integrations, and financial analytics.",
  moreProjects: "Planned projects",
  statuses: { planned: "Planned", published: "Published" },
  architecture: "Proposed architecture",
  technologies: "Proposed technologies",
  publishedArchitecture: "Pipeline architecture",
  publishedTechnologies: "Technologies used",
  dashboard: "View Dashboard",
  dashboardPreview: "Looker Studio preview · Public demo data",
  features: "Project features",
  pendingRepository: 'Repository coming soon', repository: "View Repository", backToTop: 'Back to top',
  downloadCv: 'Download CV',
  contact: 'I’m interested in opportunities in Data Engineering and Analytics Engineering.',
  skillGroups: {
    "development": "Programming & Query Languages",
    "cloud": "Cloud & Infrastructure",
    "engineering": "Data Engineering",
    "analytics": "Analytics & BI",
    "integration": "Systems Integration",
    "tools": "Additional Tools",
    "learning": "Currently Learning"
  },
  location: "Campinas Region, Brazil",
  credentialGroups: {
    "professional": "Professional Certificate",
    "badges": "Google Cloud Skill Badges",
    "courses": "Additional Courses"
  },
  credentialTypes: { validation: 'Validation' },
  credentialLevels: { foundational: 'Foundational', intermediate: 'Intermediate' },
  verifyCredential: 'Verify on Credly',
  languages: {
    title: 'Languages',
    items: {
      pt: { name: 'Portuguese', proficiency: 'Native proficiency' },
      es: {
        name: 'Spanish',
        proficiency: 'Intermediate — Professional communication',
        detail: 'Strong verbal communication with Latin American teams, especially in Chile.',
      },
    },
  },
  programs: {
    "univesp": "Bachelor's Degree in Data Science",
    "usf": "Systems Analysis and Development"
  },
  inProgress: "In progress",
  expected: "expected",
  skillLabels: {},
  projects: {
    ecommerce: {
      category: "Data Engineering & Analytics",
      description: "An end-to-end e-commerce data pipeline using public BigQuery data, Python ETL, SQL analytical models, and an interactive Looker Studio dashboard.",
      architecture: ["BigQuery Public Dataset","Python ETL","BigQuery Data Warehouse","SQL Analytics","Looker Studio"],
      screenshotAlt: "Looker Studio dashboard showing sales over time, average order value, order status and product categories.",
      features: [
        "Extract data from a public dataset",
        "Clean and transform data",
        "Load data into a cloud data warehouse",
        "Model an analytical fact table",
        "Analyze sales and average order value",
        "Analyze order status and product categories",
        "Explore data in an interactive dashboard",
      ],
    },
    "pipeline": { description: "Validate synthetic batches before loading them into a cloud warehouse.", architecture: ["Source files","Cloud Storage","Python validation","BigQuery"] },
    "warehouse": { description: "Build a dimensional warehouse with tested, documented models.", architecture: ["Raw tables","dbt staging","Dimensional models","Data marts"] },
    "integration": { description: "Synchronize simulated enterprise systems through asynchronous events.", architecture: ["Mock API","Pub/Sub","Cloud Run","Target API"] },
    "revenue": { description: "Track recurring revenue, churn, and retention using synthetic billing data.", architecture: ["Billing events","dbt models","Looker Studio"] },
    "financial-ai": { description: "Answer financial questions using synthetic indicators.", architecture: ["Synthetic data","BigQuery","Python retrieval","Vertex AI"] },
    "cloud": { description: "Provision reproducible environments with versioned infrastructure.", architecture: ["GitHub Actions","Terraform plan","Google Cloud"] },
  },
} satisfies Copy
