export interface ProjectLink {
  label: string
  href: string
}

export interface Metric {
  label: string
  value: string
}

export type WorkArea = 'AI/RAG' | 'Backend' | 'Data'

export const projectFilters = ['All', 'AI/RAG', 'Backend', 'Data'] as const
export type ProjectFilter = (typeof projectFilters)[number]

export interface CaseStudy {
  id: string
  kicker: string
  title: string
  summary: string
  problem?: string
  contribution?: string
  technologies: string[]
  metrics: Metric[]
  status?: string
  links: ProjectLink[]
}

export interface WorkProject extends CaseStudy {
  area: WorkArea
}

export interface ExperienceItem {
  id: string
  role: string
  organization: string
  period: string
  impact: string
}

export interface CommunityBadge {
  id: string
  title: string
  organization?: string
  period?: string
  detail?: string
}

export const profile = {
  name: 'Samar Balousha',
  title: 'Intelligent Systems & AI Engineer',
  initials: 'SB',
  portrait: { src: '/images/samar-avatar.png', alt: 'Portrait of Samar Balousha' },
  introduction:
    "I'm Samar Balousha, an AI engineer focused on turning complex ideas into practical applications — from knowledge-based assistants and RAG systems to backend services and intelligent automation.",
  footerNote: 'Intelligent systems, built with care.',
} as const

export const rotatingRoles = ['AI Engineer', 'Automation Builder', 'Data Analyst'] as const

export const profileLinks = {
  github: 'https://github.com/Samarbal',
  linkedIn: 'https://www.linkedin.com/in/samar-balousha',
  instagram: 'https://www.instagram.com/samar_balousha/',
} as const

export const navigation = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Community', href: '#community' },
  { label: 'Contact', href: '#contact' },
] as const

export const focusAreas: { label: string; area: WorkArea }[] = [
  { label: 'AI / RAG Systems', area: 'AI/RAG' },
  { label: 'Backend Engineering', area: 'Backend' },
  { label: 'Data', area: 'Data' },
]

export const about = {
  lead: "I'm Samar Balousha, an Intelligent Systems & AI Engineer focused on applied AI and software development.",
  support: 'My work sits at the intersection of machine learning, intelligent applications, and backend engineering.',
} as const

export const education = {
  institution: 'Al-Aqsa University',
  degree: 'Smart Systems & Computer Engineering',
  graduation: 'July 2027',
} as const

export const philosophy = {
  line: 'Curious by nature.',
  accent: 'An engineer by approach.',
} as const

export const contactCopy = {
  heading: 'Good ideas deserve solid engineering.',
  supportingLine: 'From promising ideas to working systems.',
  text: "Building an AI product or looking for someone who can turn complex requirements into reliable software? Let's talk.",
} as const

export const graduationProject: CaseStudy = {
  id: 'breast-mass-analysis',
  kicker: 'Graduation project',
  title: 'Explainable Deep Learning for Breast Mass Analysis',
  summary: 'A graduation project on explainable deep learning for breast mass analysis in mammography.',
  technologies: [],
  metrics: [],
  links: [],
}

const repositories = {
  assistant: 'https://github.com/Samarbal/AI-Assistant-Builder',
  recommender: 'https://github.com/Samarbal/smart-product-recommender-site',
  analyzer: 'https://github.com/Samarbal/github-portfolio-analyzer',
  trendy: 'https://github.com/Samarbal/TRENDY',
  weather: 'https://github.com/Samarbal/weather-app',
} as const

export const projects: WorkProject[] = [
  {
    id: 'assistant-builder',
    area: 'AI/RAG',
    kicker: 'Knowledge systems',
    title: 'AI Assistant Builder',
    status: 'In development',
    problem: 'Business knowledge is difficult to turn into an assistant that owners can configure and control.',
    summary: 'A platform for creating, managing, and publishing knowledge-based AI assistants.',
    contribution:
      'Lead developer and system architect. Designed the architecture and built assistant management, owner access controls, document processing, RAG infrastructure, and automated tests.',
    technologies: ['FastAPI', 'Supabase Auth', 'PostgreSQL', 'React', 'TypeScript'],
    metrics: [],
    links: [{ label: 'GitHub', href: repositories.assistant }],
  },
  {
    id: 'smart-recommender',
    area: 'AI/RAG',
    kicker: 'Recommendation systems',
    title: 'Smart Product Recommender',
    problem: 'Find a device that fits the way you work.',
    summary: 'RAG-powered recommendations for laptops, tablets, and 2-in-1 devices based on user needs.',
    technologies: ['RAG'],
    metrics: [],
    links: [{ label: 'GitHub', href: repositories.recommender }],
  },
  {
    id: 'github-analyzer',
    area: 'Data',
    kicker: 'Developer tools',
    title: 'GitHub Portfolio Analyzer',
    problem: 'A GitHub profile contains useful engineering evidence, but it takes time to assess across repositories.',
    summary: 'Analysis of public GitHub profiles and repositories.',
    contribution:
      'Developed the GitHub profile and repository analysis application. AI insights integration was still in progress at the time of the presentation.',
    technologies: ['React', 'FastAPI', 'GitHub REST API'],
    metrics: [],
    links: [{ label: 'GitHub', href: repositories.analyzer }],
  },
  {
    id: 'trendy-ai',
    area: 'Backend',
    kicker: 'Team project',
    title: 'TRENDY AI — Backend Engineering',
    problem: 'Support an AI-powered content platform with dependable backend services.',
    summary: 'Collaborative AI-powered content platform developed during Taqat Code Map, July–October 2026.',
    contribution:
      'Led backend development, including APIs, integrations, access control, testing, defect resolution, and backend reliability.',
    technologies: [],
    metrics: [],
    links: [{ label: 'GitHub', href: repositories.trendy }],
  },
  {
    id: 'weather-app',
    area: 'Backend',
    kicker: 'Forecast experience',
    title: 'Weather App',
    problem: 'Weather information should be easy to scan, with forecasts and location flows that stay understandable.',
    summary: 'A FastAPI and React weather application with forecast processing and AI-generated weather guidance.',
    contribution:
      'Solo full-stack developer. Built the FastAPI and React application, weather API integration, forecast processing, and AI-generated weather guidance.',
    technologies: ['FastAPI', 'React', 'TypeScript', 'OpenWeather'],
    metrics: [],
    links: [{ label: 'GitHub', href: repositories.weather }],
  },
  {
    id: 'cat-facts',
    area: 'AI/RAG',
    kicker: 'RAG / Conversational AI',
    title: 'Cat Facts RAG Chatbot',
    summary: 'A focused chatbot exploring retrieval-augmented answers.',
    technologies: [],
    metrics: [],
    links: [],
  },
]

/** Documented explorations without a public repository. Shown with the other projects. */
export const explorations: WorkProject[] = [
  {
    id: 'segmentation',
    area: 'Data',
    kicker: 'Data science',
    title: 'E-Commerce Customer Segmentation',
    summary: 'Customer segmentation for understanding distinct purchasing patterns.',
    technologies: [],
    metrics: [],
    links: [],
  },
  {
    id: 'activity',
    area: 'Data',
    kicker: 'Machine learning',
    title: 'Human Activity Recognition using PCA and LDA',
    summary: 'Exploring activity recognition with dimensionality reduction.',
    technologies: [],
    metrics: [],
    links: [],
  },
  {
    id: 'career',
    area: 'Data',
    kicker: 'Career intelligence',
    title: 'Tech Career Intelligence Platform',
    summary: 'An exploration of data and AI for navigating technology careers.',
    technologies: [],
    metrics: [],
    links: [],
  },
]

export const experience: ExperienceItem[] = [
  {
    id: 'brr',
    role: 'Data Science & AI Intern',
    organization: 'BRR Technology Solutions',
    period: 'November 2026 – Present',
    impact: 'Participating in a data science and AI internship.',
  },
  {
    id: 'mind-ai',
    role: 'AI-Native Development Lifecycle',
    organization: 'Mind AI',
    period: 'October 2026 – Present',
    impact:
      'Practical AI-assisted software development across requirements, specifications, implementation, testing, and iterative workflows.',
  },
  {
    id: 'trendy',
    role: 'Backend Developer & Team Lead — TRENDY AI',
    organization: 'Taqat Code Map',
    period: 'July – October 2026',
    impact:
      'Led backend development for a collaborative team project, with responsibility for APIs, integrations, access control, testing, defect resolution, and backend reliability.',
  },
  {
    id: 'anoon',
    role: 'Data Analyst Intern',
    organization: 'Anoon for Digital Solutions',
    period: 'March – June 2026',
    impact:
      'Developed a workspace management system using Google Apps Script and Google Sheets and implemented n8n-based automation for operational workflows.',
  },
]

/** Tools already named in project and experience copy. Used by the stack marquee. */
export const techStack = [
  'FastAPI',
  'React',
  'TypeScript',
  'PostgreSQL',
  'Supabase Auth',
  'RAG',
  'GitHub REST API',
  'OpenWeather',
  'Google Apps Script',
  'Google Sheets',
  'n8n',
] as const

export const community: CommunityBadge[] = [
  {
    id: 'gdg',
    title: 'GDGoC',
    organization: 'Al-Aqsa University',
    period: 'October 2026 – Present',
    detail: 'Public Relations Team Member, supporting technical community activities.',
  },
  {
    id: 'ieeextreme',
    title: 'IEEEXtreme',
    period: 'October 2026',
    detail: 'Competitor',
  },
  {
    id: 'mentor',
    title: 'AI Agents Co-Mentor',
    organization: 'AI for Palestine / Taqat',
    period: 'July – August 2026',
    detail: 'Supported learners with AI agent concepts and technical challenges.',
  },
  {
    id: 'zoom',
    title: 'Zoom Challenge',
    organization: 'Initiator & Lead Organizer',
    period: 'June 2026',
    detail: 'Initiated and coordinated a student-led technical hackathon.',
  },
  {
    id: 'cdmc',
    title: 'CDMC Hackathon',
    period: 'May 2026',
    detail: 'First Place',
  },
]

/** Counts derived from the listed work, experience, and community entries above. */
export const highlights = [
  { id: 'works', value: 1 + projects.length + explorations.length, label: 'Listed works' },
  { id: 'roles', value: experience.length, label: 'Experience roles' },
  { id: 'community', value: community.length, label: 'Community highlights' },
] as const
