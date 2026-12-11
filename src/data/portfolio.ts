export type SkillCategory =
  | 'All'
  | 'Automation & Tools'
  | 'Languages'
  | 'Testing Methodologies'
  | 'Platforms & Domains'
  | 'Test Management & AI';

export type WorkFilter = 'All' | 'Tricentis Tosca' | 'Playwright Python' | 'AI & MCP';

export interface ProfileConfig {
  fullName: string;
  initials: string;
  title: string;
  subtitle: string;
  location: string;
  workPreference: string;
  email: string;
  secondaryEmail: string;
  phone: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubLabel: string;
  domain: string;
  summary: string;
}

export interface SnapshotMetric {
  label: string;
  value: number;
  suffix: string;
  detail: string;
  formatCommas?: boolean;
}

export interface SkillGroup {
  category: Exclude<SkillCategory, 'All'>;
  description: string;
  items: string[];
  accent: 'sky' | 'emerald' | 'indigo' | 'cyan' | 'amber';
}

export interface PillarItem {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  bullets: string[];
  tools: string[];
}

export interface WorkHighlight {
  id: string;
  title: string;
  company: string;
  period: string;
  category: Exclude<WorkFilter, 'All'>;
  tagline: string;
  outcome: string;
  description: string;
  responsibilities: string[];
  tools: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  badges: string[];
  year?: string;
  credentialId?: string;
  detail: string;
}

export const PROFILE: ProfileConfig = {
  fullName: 'Abhrajyoti Dutta Ray',
  initials: 'ADR',
  title: 'QA Automation Engineer',
  subtitle: '6X TOSCA Certified · Playwright-Python & MCP · Generative AI · Prompt Engineering · CPQ & eCommerce',
  location: 'Bengaluru, Karnataka, India',
  workPreference: 'Open to Work · Hybrid / Remote',
  email: 'ajduttaray@gmail.com',
  secondaryEmail: 'ajduttaray@arcticborder.com',
  phone: '(+91) 80127-27387',
  linkedinUrl: 'https://www.linkedin.com/in/abhrajyoti-dutta-ray',
  linkedinLabel: 'linkedin.com/in/abhrajyoti-dutta-ray',
  githubUrl: 'https://github.com/abhrajo',
  githubHandle: 'github.com/abhrajo',
  githubLabel: 'github.com/abhrajo',
  domain: 'arcticborder.com',
  summary:
    'Seasoned QA Automation Engineer with 7 years of experience accelerating release cycles across enterprise CPQ, eCommerce, and retail platforms. 6X Tricentis TOSCA Certified and experienced in transitioning enterprise frameworks to code-first Playwright-Python architectures using Model Context Protocol (MCP), GitHub Copilot, and Generative AI within Agile/Scrum teams.',
} as ProfileConfig & { githubHandle?: string };

export const SNAPSHOT_METRICS: SnapshotMetric[] = [
  {
    label: 'Years Experience',
    value: 7,
    suffix: '',
    detail: 'TCS · Infosys · Accenture',
  },
  {
    label: 'Tosca Certifications',
    value: 6,
    suffix: 'X',
    detail: 'AS1·AS2 · TD1·TD2 · AE1 · API',
  },
  {
    label: 'Verified Credentials',
    value: 11,
    suffix: '+',
    detail: 'Tricentis · Harvard · Google · Infosys',
  },
  {
    label: 'GenAI & HMM Certified',
    value: 2024,
    suffix: '',
    detail: 'LLMs · MCP · Prompt Engineering',
    formatCommas: false,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Automation & Tools',
    description: 'Enterprise & open-source automation platforms, API testing, and cross-browser execution.',
    items: ['Tricentis Tosca', 'Playwright', 'Postman API', 'BrowserStack', 'GitHub Actions'],
    accent: 'sky',
  },
  {
    category: 'Languages',
    description: 'Test automation scripting and web fundamentals.',
    items: ['Python (Test Automation)', 'HTML / CSS'],
    accent: 'cyan',
  },
  {
    category: 'Testing Methodologies',
    description: 'Full-spectrum quality engineering across functional, regression, API, and mobile testing.',
    items: [
      'End-to-End (E2E)',
      'API & Integration Testing',
      'Functional & Regression',
      'Risk Analysis',
      'Exploratory Testing',
      'Mobile (Android/iOS)',
      'Test Automation Frameworks',
    ],
    accent: 'emerald',
  },
  {
    category: 'Platforms & Domains',
    description: 'Production testing expertise across enterprise CPQ, martech, and retail POS.',
    items: [
      'Salesforce CPQ',
      'Salesforce Marketing Cloud',
      'Optimizely',
      'ContentStack',
      'OpenText Media Management (OTMM)',
      'eCommerce & Retail POS',
    ],
    accent: 'indigo',
  },
  {
    category: 'Test Management & AI',
    description: 'Agile quality governance paired with AI-accelerated engineering and test workflows.',
    items: [
      'Jira & Confluence',
      'QMetry',
      'SpiraTest',
      'HP ALM',
      'Tricentis Test Management',
      'Model Context Protocol (MCP)',
      'GitHub Copilot',
      'Generative AI & Prompt Engineering',
    ],
    accent: 'amber',
  },
];

export const LINKEDIN_ASSESSMENTS = ['Agile Methodologies'];

export const CORE_PILLARS: PillarItem[] = [
  {
    title: '6X TOSCA & Enterprise CPQ',
    subtitle: 'Tricentis TOSCA · TDS · TCP · Salesforce CPQ',
    description:
      'Architecting scalable end-to-end regression suites for dynamic product bundling, discount waterfall logic, multi-currency quote-to-order workflows, and stateful test data.',
    tags: ['Tricentis Tosca', 'TDS & TCP', 'Salesforce CPQ'],
  },
  {
    title: 'Playwright-Python Modernization',
    subtitle: 'Code-First E2E · GitHub Actions · BrowserStack',
    description:
      'Leading feasibility analyses and migrations from licensed enterprise frameworks to fast, cost-effective Playwright-Python architectures with API and cross-browser coverage.',
    tags: ['Playwright Python', 'Postman API', 'BrowserStack'],
  },
  {
    title: 'AI, MCP & Prompt Engineering',
    subtitle: 'Model Context Protocol · Copilot · LLMs',
    description:
      'Applying Generative AI, Prompt Engineering, Model Context Protocol (MCP), and GitHub Copilot to accelerate test script synthesis, maintenance, and Agile coverage.',
    tags: ['Playwright MCP', 'GitHub Copilot', 'Prompt Engineering'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: 'Feb 2026 – Present',
    role: 'Automation Engineer',
    company: 'Tata Consultancy Services',
    location: 'Bengaluru, Karnataka, India · Hybrid',
    summary:
      'Engineering scalable Tricentis TOSCA suites for enterprise CPQ workflows and spearheading migration to Playwright-Python with AI & MCP.',
    bullets: [
      'Engineered scalable end-to-end regression suites in Tricentis TOSCA for enterprise CPQ workflows, automating dynamic product bundling, discount waterfall logic, and multi-currency quote-to-order approvals across global markets.',
      'Streamlined release cycles across newly provisioned test environments, leveraging TOSCA Test Data Service (TDS), Test Configuration Parameters (TCP), and Business Parameters to manage stateful data and catch critical configuration drift prior to production rollout.',
      'Spearheading the strategic, cost-effective framework migration from enterprise TOSCA to open-source Playwright-Python, utilizing AI Model Context Protocol (MCP) and GitHub Copilot to accelerate automated script generation and test maintenance.',
    ],
    tools: ['Tricentis Tosca', 'Salesforce CPQ', 'SpiraTest', 'Playwright-Python', 'MCP', 'GitHub Copilot'],
  },
  {
    period: 'Jan 2022 – Jan 2026',
    role: 'Quality Engineering Analyst',
    company: 'Infosys',
    location: 'Bengaluru, Karnataka, India · Remote',
    summary:
      'Built UI/API automation suites for global eCommerce rollouts, led cross-platform integrations, and advised on Playwright-Python modernization.',
    bullets: [
      'Designed and executed comprehensive automated UI/API test suites primarily using TOSCA, accelerating regression testing cycles for enterprise eCommerce web applications.',
      'Conducted feasibility and compatibility analysis for a framework migration to Playwright-Python, advising the client on architecture modernization and cost reduction.',
      'Developed modular, reusable test workflows to support large-scale enterprise rollouts across global markets.',
      'Led cross-platform integration testing (Salesforce Marketing Cloud, OTMM, ContentStack, Optimizely) and collaborated in daily Agile triage via Jira, Confluence, and QMetry.',
    ],
    tools: [
      'Tricentis Tosca',
      'Playwright',
      'Salesforce Marketing Cloud',
      'ContentStack',
      'Optimizely',
      'QMetry & Jira',
    ],
  },
  {
    period: 'Feb 2018 – Nov 2019',
    role: 'Application Development Associate',
    company: 'Accenture',
    location: 'Bengaluru, Karnataka, India · On-site',
    summary:
      'Created a TOSCA-based automation framework for retail POS and SSCO software with full requirement traceability.',
    bullets: [
      'Created a TOSCA-based automation framework for POS and SSCO retail software, establishing a robust foundation for continuous testing.',
      'Developed reusable TOSCA modules and mapped requirements for full traceability, drastically reducing manual testing effort.',
      'Executed daily functional and regression tests, tracking and resolving critical application defects via HP ALM alongside Postman API checks.',
    ],
    tools: ['Tricentis Tosca', 'Postman API', 'HP ALM', 'POS & SSCO'],
  },
];

export const WORK_HIGHLIGHTS: WorkHighlight[] = [
  {
    id: 'tcs-cpq-tosca',
    title: 'Enterprise CPQ End-to-End Regression Suite',
    company: 'Tata Consultancy Services',
    period: 'Feb 2026 – Present',
    category: 'Tricentis Tosca',
    tagline: 'Automated dynamic product bundling, discount waterfall logic & multi-currency quote-to-order approvals.',
    outcome: 'Caught critical configuration drift prior to production rollout across global markets',
    description:
      'Engineered scalable end-to-end regression suites in Tricentis TOSCA for Salesforce CPQ workflows across newly provisioned test environments and global pricing markets.',
    responsibilities: [
      'Automated dynamic product bundling, discount waterfall logic, and multi-currency quote-to-order approvals.',
      'Managed stateful test data across newly provisioned environments using TOSCA Test Data Service (TDS), Test Configuration Parameters (TCP), and Business Parameters.',
      'Prevented production configuration issues by catching environment drift early in the release cycle.',
    ],
    tools: ['Tricentis TOSCA', 'Salesforce CPQ', 'TOSCA TDS & TCP', 'SpiraTest', 'E2E Regression'],
  },
  {
    id: 'tcs-playwright-mcp',
    title: 'TOSCA to Playwright-Python Migration with AI (MCP & Copilot)',
    company: 'Tata Consultancy Services',
    period: 'Feb 2026 – Present',
    category: 'AI & MCP',
    tagline: 'Transitioning enterprise regression suites from licensed TOSCA to code-first Playwright-Python.',
    outcome: 'Cost-effective open-source architecture with AI-accelerated script generation',
    description:
      'Spearheading the strategic framework migration from enterprise Tricentis TOSCA to open-source Playwright-Python, combining Model Context Protocol (MCP), Prompt Engineering, and GitHub Copilot.',
    responsibilities: [
      'Architected the open-source Playwright-Python replacement path for legacy TOSCA workflows.',
      'Utilized Model Context Protocol (MCP) and GitHub Copilot to speed up automated script generation and maintenance.',
      'Maintained full regression parity while reducing proprietary licensing dependencies.',
    ],
    tools: ['Playwright-Python', 'Playwright MCP', 'GitHub Copilot', 'GitHub Actions', 'Prompt Engineering'],
  },
  {
    id: 'infosys-ecommerce-integration',
    title: 'Global eCommerce & Cross-Platform Martech Integration QA',
    company: 'Infosys',
    period: 'Jan 2022 – Jan 2026',
    category: 'Tricentis Tosca',
    tagline: 'Automated UI/API suites across SFMC, OTMM, ContentStack & Optimizely.',
    outcome: 'Accelerated regression cycles for large-scale global enterprise rollouts',
    description:
      'Designed modular, reusable TOSCA UI/API test suites for enterprise eCommerce applications and led cross-platform integration verification with daily Agile triage in Jira and QMetry.',
    responsibilities: [
      'Designed and executed automated UI and API test suites primarily using Tricentis TOSCA.',
      'Led cross-platform integration testing across Salesforce Marketing Cloud, OTMM, ContentStack, and Optimizely.',
      'Collaborated in daily Agile triage via Jira, Confluence, and QMetry to resolve critical pre-release defects.',
    ],
    tools: ['Tricentis TOSCA', 'Salesforce Marketing Cloud', 'OTMM', 'ContentStack', 'Optimizely', 'QMetry'],
  },
  {
    id: 'infosys-migration-feasibility',
    title: 'Playwright-Python Migration Feasibility & Architecture Study',
    company: 'Infosys',
    period: 'Jan 2022 – Jan 2026',
    category: 'Playwright Python',
    tagline: 'Technical compatibility evaluation guiding enterprise test architecture modernization.',
    outcome: 'Advised client leadership on modernization roadmap and license cost reduction',
    description:
      'Conducted a structured feasibility and compatibility analysis comparing existing TOSCA coverage against code-first Playwright-Python, Postman API verification, and BrowserStack execution.',
    responsibilities: [
      'Evaluated framework compatibility across enterprise eCommerce UI, API, and mobile web journeys.',
      'Defined architecture patterns for transitioning modular TOSCA workflows into maintainable Playwright-Python suites.',
      'Presented cost-reduction and modernization recommendations to client stakeholders.',
    ],
    tools: ['Playwright-Python', 'Postman API', 'BrowserStack', 'Mobile (Android/iOS)'],
  },
  {
    id: 'accenture-pos-ssco',
    title: 'B2C Retail POS & SSCO Continuous Automation Framework',
    company: 'Accenture',
    period: 'Feb 2018 – Nov 2019',
    category: 'Tricentis Tosca',
    tagline: 'TOSCA-based automation framework for Point-of-Sale and Self-Checkout retail software.',
    outcome: 'Full requirement traceability & major reduction in manual testing effort',
    description:
      'Created a TOSCA-based automation framework from scratch for B2C Retail POS and SSCO applications, running daily functional and regression suites integrated with HP ALM.',
    responsibilities: [
      'Created reusable TOSCA modules for POS and SSCO retail workflows.',
      'Mapped requirements end-to-end for complete test traceability.',
      'Executed daily functional and regression tests and resolved defects in HP ALM.',
    ],
    tools: ['Tricentis TOSCA', 'POS & SSCO Retail', 'HP ALM', 'Regression Testing'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: '6X Tricentis Tosca Certified',
    issuer: 'Tricentis',
    badges: ['AS1 & AS2', 'TD1 & TD2', 'AE1', 'API'],
    year: '2018 onwards',
    credentialId: 'COC0053969 · COC0064151 · 9tx45p66zyzr',
    detail:
      'Automation Specialist 1 & 2, Test Design Specialist 1 & 2, Automation Engineer 1, and Automation Specialist for API.',
  },
  {
    title: 'Infosys Certified Generative AI Professional',
    issuer: 'Infosys',
    badges: ['Generative AI', 'LLMs', 'Prompting'],
    year: '2024',
    detail: 'Enterprise certification in Generative AI workflows, LLMs, and AI-assisted software engineering.',
  },
  {
    title: 'HMM Decision Making & Global Collaboration',
    issuer: 'Harvard Business Publishing',
    badges: ['Decision-Making', 'Global Collaboration'],
    year: 'Oct 2024',
    detail: 'Harvard ManageMentor leadership credentials in structured decision-making and global collaboration.',
  },
  {
    title: 'DevOps & Google Cloud Essentials',
    issuer: 'Google',
    badges: ['DevOps Essentials', 'Google Cloud'],
    year: 'Nov 2021',
    detail: 'Foundational cloud architecture and DevOps continuous delivery principles.',
  },
  {
    title: 'Jira Fundamentals Badge',
    issuer: 'Atlassian',
    badges: ['Jira', 'Agile Triage'],
    year: 'Jun 2022',
    credentialId: '214406580',
    detail: 'Agile sprint tracking, defect lifecycle management, and cross-functional QA collaboration.',
  },
];
