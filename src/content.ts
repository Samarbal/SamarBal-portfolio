export type SectionId = 'projects' | 'services' | 'experience' | 'about' | 'contact'

export interface NavigationItem {
  label: string
  href: `#${SectionId}`
}

export interface ProjectLink {
  label: string
  href: string
  kind: 'repository' | 'demo'
}

export interface Project {
  id: string
  number: string
  name: string
  category: string
  monogram: string
  status: 'In Development' | 'Demo Unavailable'
  problem: string
  contribution: string
  technologies: string[]
  links: ProjectLink[]
  tone: 'peach' | 'slate' | 'crimson'
}

export interface Service {
  number: string
  title: string
  problem: string
  approach: string
}

// Models for the remaining V2 sections. Content will be added in later milestones.
export interface PortfolioProject {
  id: string
  number: string
  title: string
  category: string
  problem: string
  summary: string
  status?: string
  contribution?: string
  technologies?: string[]
  links?: ProjectLink[]
  preview?: 'assistant' | 'recommender' | 'analyzer'
  designPreview?: { src: string; alt: string; caption: string }
}

export interface AdditionalProject {
  id: string
  category: string
  title: string
  description: string
  link?: ProjectLink
  illustration?: { src: string; alt: string; caption: string }
}

export interface TimelineEntry {
  id: string
  title: string
  organization: string
  period: string
  description?: string
}

export type ProfessionalExperience = TimelineEntry
export type TrainingEntry = TimelineEntry
export type CommunityEntry = TimelineEntry

export const urls = {
  assistantRepository: 'https://github.com/Samarbal/AI-Assistant-Builder',
  recommenderRepository: 'https://github.com/Samarbal/smart-product-recommender-site',
  analyzerRepository: 'https://github.com/Samarbal/github-portfolio-analyzer',
  trendyRepository: 'https://github.com/Samarbal/TRENDY',
  weatherRepository: 'https://github.com/Samarbal/weather-app',
  githubProfile: 'https://github.com/Samarbal',
  linkedIn: 'https://www.linkedin.com/in/samar-balousha-58750a258/',
} as const

export const siteContent = {
  name: 'Samar Balousha',
  title: 'Intelligent Systems & AI Engineer',
  portrait: { src: '/images/samar-portrait.jpg', alt: 'Portrait of Samar Balousha' },
  headline: 'Building intelligent applications that solve real problems.',
  headlineLead: 'Building intelligent applications that',
  headlineHighlight: 'solve real problems.',
  introduction:
    "I'm Samar Balousha, an AI engineer focused on turning complex ideas into practical applications — from knowledge-based assistants and RAG systems to backend services and intelligent automation.",
  focus: ['AI Applications', 'RAG Assistants', 'AI Automation & Workflow Integration'],
  focusLabel: 'FOCUS / NOW',
  focusIntroduction: 'Building at the intersection of',
  focusFooter: ['ENGINEERING', 'APPLICATION'],
  primaryCta: { label: 'Explore My Work', href: '#projects' },
  secondaryCta: { label: 'Let’s Connect', href: '#contact' },
  footerNote: 'Intelligent systems, built with care.',
} as const

export const navigation: NavigationItem[] = [
  { label: 'Work', href: '#projects' },
  { label: 'Expertise', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const expertise = [
  { number: '01', title: 'AI Applications & Intelligent Systems', description: 'Purpose-built applications that connect machine learning and language models to real tasks.' },
  { number: '02', title: 'RAG Assistants & Knowledge-Based Solutions', description: 'Retrieval-based experiences that work with relevant documents and domain knowledge.' },
  { number: '03', title: 'Backend & API Development', description: 'The interfaces and application logic that connect data, models, and user experiences.' },
  { number: '04', title: 'AI Automation & Workflow Integration', description: 'Connecting intelligent steps with existing tools and repeatable processes.' },
] as const

export type ExpertiseId = typeof expertise[number]['number']

// Only links backed by the featured project descriptions are included.
export const expertiseEvidence: Record<ExpertiseId, { projectIds: string[]; note: string }> = {
  '01': { projectIds: ['assistant-builder', 'smart-recommender'], note: 'Applied AI in assistant and recommendation workflows.' },
  '02': { projectIds: ['assistant-builder', 'smart-recommender'], note: 'Retrieval-based knowledge and product recommendation work.' },
  '03': { projectIds: ['assistant-builder', 'github-analyzer', 'trendy-ai'], note: 'API, backend, and integration contributions across these projects.' },
  '04': { projectIds: [], note: 'The Anoon internship involved n8n-based automation for operational workflows. A featured project demonstrating this capability is not yet documented.' },
}

export const professionalExperience: ProfessionalExperience[] = [
  { id: 'brr', title: 'Data Science & AI Intern', organization: 'BRR Technology Solutions', period: 'November 2026 – Present', description: 'Participating in a data science and AI internship. Project responsibilities pending confirmation.' },
  { id: 'trendy', title: 'Backend Developer & Team Lead — TRENDY AI', organization: 'Taqat Code Map', period: 'July – October 2026', description: 'Led backend development for a collaborative team project, with responsibility for APIs, integrations, access control, testing, defect resolution, and backend reliability.' },
  { id: 'anoon', title: 'Data Analyst Intern', organization: 'Anoon for Digital Solutions', period: 'March – June 2026', description: 'Developed a workspace management system using Google Apps Script and Google Sheets and implemented n8n-based automation for operational workflows.' },
]

export const specializedTraining: TrainingEntry[] = [
  { id: 'mind-ai', title: 'Mind AI — AI-Native Development Lifecycle', organization: 'Specialized training', period: 'October 2026 – Present', description: 'Practical AI-assisted software development across requirements, specifications, implementation, testing, and iterative workflows.' },
]

// TODO: Confirm dates, exact roles, descriptions, and achievement evidence before publication.
export const communityWork: CommunityEntry[] = [
  { id: 'gdg', title: 'Public Relations Team Member', organization: 'GDG on Campus — Al-Aqsa University', period: 'October 2026 – Present', description: 'Member of the public relations team supporting technical community activities.' },
  { id: 'mentor', title: 'AI Agents Co-Mentor', organization: 'AI for Palestine / Taqat', period: 'July – August 2026', description: 'Supported learners with AI agent concepts and technical challenges.' },
  { id: 'hackathon', title: 'Initiator & Lead Organizer', organization: 'Zoom Challenge Hackathon', period: 'June 2026', description: 'Initiated and coordinated a student-led technical hackathon.' },
]

export const communityAchievement = { title: 'First Place — CDMC Hackathon', period: 'May 2026' } as const

export const education = { degree: 'B.Sc. Intelligent Systems & Computer Engineering', institution: 'Al-Aqsa University', graduation: 'Expected graduation: 2027' } as const

export const projects: Project[] = [
  {
    id: 'assistant-builder',
    number: '01',
    name: 'AI Assistant Builder',
    category: 'Knowledge systems',
    monogram: 'AIB',
    status: 'In Development',
    problem: 'Business knowledge is difficult to turn into an assistant that owners can configure and control.',
    contribution: 'Lead developer and system architect. Designed the architecture and built assistant management, owner access controls, document processing, RAG infrastructure, and automated tests. Public chat is not production-verified.',
    technologies: ['FastAPI', 'Supabase Auth', 'PostgreSQL', 'React', 'TypeScript'],
    links: [{ label: 'View repository', href: urls.assistantRepository, kind: 'repository' }],
    tone: 'peach',
  },
  {
    id: 'github-analyzer',
    number: '02',
    name: 'GitHub Portfolio Analyzer',
    category: 'Evidence-linked analysis',
    monogram: 'GPA',
    status: 'Demo Unavailable',
    problem: 'A GitHub profile contains useful engineering evidence, but it takes time to assess across repositories.',
    contribution: 'Developed the GitHub profile and repository analysis application. AI insights integration was still in progress at the time of the presentation.',
    technologies: ['React', 'FastAPI', 'GitHub REST API'],
    links: [{ label: 'View repository', href: urls.analyzerRepository, kind: 'repository' }],
    tone: 'slate',
  },
  {
    id: 'weather-app',
    number: '03',
    name: 'Weather App',
    category: 'Forecast experience',
    monogram: 'WX',
    status: 'Demo Unavailable',
    problem: 'Weather information should be easy to scan, with forecasts and location flows that stay understandable.',
    contribution: 'Solo full-stack developer. Built the FastAPI and React application, weather API integration, forecast processing, and AI-generated weather guidance. The current public demo could not be verified as working.',
    technologies: ['FastAPI', 'React', 'TypeScript', 'OpenWeather'],
    links: [{ label: 'View repository', href: urls.weatherRepository, kind: 'repository' }],
    tone: 'crimson',
  },
]

// Repository destinations were supplied by Samar. Demo behavior and unconfirmed project scope remain under review.
export const featuredWork: PortfolioProject[] = [
  {
    id: 'assistant-builder', number: '01', title: 'AI Assistant Builder', category: 'Knowledge systems',
    problem: 'Scattered knowledge. One useful assistant.',
    summary: 'A platform for creating, managing, and publishing knowledge-based AI assistants.',
    status: 'In development',
    contribution: 'Owned the backend and reviewed AI-assisted frontend implementation.',
    technologies: ['FastAPI', 'PostgreSQL', 'Supabase', 'RAG'],
    designPreview: { src: '/images/assistant-playground-design-preview.png', alt: 'AI Assistant Builder design preview showing the AI Playground and a sample knowledge-based conversation.', caption: 'Product UI Design Preview · Example conversation · Not a screenshot of a deployed application' },
    links: [{ label: 'GitHub repository', href: urls.assistantRepository, kind: 'repository' }],
  },
  {
    id: 'smart-recommender', number: '02', title: 'Smart Product Recommender', category: 'Recommendation systems',
    problem: 'Find a device that fits the way you work.',
    summary: 'RAG-powered recommendations for laptops, tablets, and 2-in-1 devices based on user needs.',
    status: 'Status to confirm', contribution: 'Individual engineering contribution to confirm.',
    technologies: ['RAG'], preview: 'recommender',
    links: [{ label: 'GitHub repository', href: urls.recommenderRepository, kind: 'repository' }],
  },
  {
    id: 'github-analyzer', number: '03', title: 'GitHub Portfolio Analyzer', category: 'Developer tools',
    problem: 'Make the engineering behind a profile easier to see.',
    summary: 'Analysis of public GitHub profiles and repositories. AI insights integration was in progress at the time of the presentation.',
    status: 'AI insights in progress',
    contribution: 'Developed the portfolio analysis application; precise scope of the AI insights integration needs a current review.',
    technologies: ['React', 'FastAPI', 'GitHub REST API'], preview: 'analyzer',
    links: [{ label: 'GitHub repository', href: urls.analyzerRepository, kind: 'repository' }],
  },
  {
    id: 'trendy-ai', number: '04', title: 'TRENDY AI — Backend Engineering', category: 'Team project',
    problem: 'Support an AI-powered content platform with dependable backend services.',
    summary: 'Collaborative AI-powered content platform developed during Taqat Code Map, July–October 2026.',
    contribution: 'Led backend development, including APIs, integrations, access control, testing, defect resolution, and backend reliability.',
    technologies: [],
    links: [{ label: 'Team repository', href: urls.trendyRepository, kind: 'repository' }],
  },
]

// TODO: Verify each project's public link and detailed technical scope before adding them.
export const additionalWork: AdditionalProject[] = [
  { id: 'weather', category: 'Applied AI', title: 'Weather AI Application', description: 'An exploration of AI-supported weather experiences. Concept visuals use illustrative values.', link: { label: 'GitHub repository', href: urls.weatherRepository, kind: 'repository' }, illustration: { src: '/images/weather-app-concept.png', alt: 'Conceptual Weather App mockup in a laptop frame with illustrative forecast values.', caption: 'Conceptual illustration · Weather values are illustrative · Not an application screenshot' } },
  { id: 'cat-facts', category: 'RAG / Conversational AI', title: 'Cat Facts RAG Chatbot', description: 'A focused chatbot exploring retrieval-augmented answers.' },
  { id: 'segmentation', category: 'Data science', title: 'E-Commerce Customer Segmentation', description: 'Customer segmentation for understanding distinct purchasing patterns.' },
  { id: 'activity', category: 'Machine learning', title: 'Human Activity Recognition using PCA and LDA', description: 'Exploring activity recognition with dimensionality reduction.' },
  { id: 'career', category: 'Career intelligence', title: 'Tech Career Intelligence Platform', description: 'An exploration of data and AI for navigating technology careers.' },
]

export const services: Service[] = [
  {
    number: '01',
    title: 'AI Applications & RAG Assistants',
    problem: 'Teams can struggle to find reliable answers across documents and knowledge sources.',
    approach: 'Design document-grounded search and assistant workflows with attention to retrieval quality, access controls, and source traceability.',
  },
  {
    number: '02',
    title: 'AI Automation & Workflow Integration',
    problem: 'Repeated handoffs and disconnected tools slow down routine work.',
    approach: 'Connect APIs, models, and workflow steps where automation is useful, with scope and feasibility assessed before delivery.',
  },
]

export const contact = {
  heading: 'Good ideas deserve solid engineering.',
  supportingLine: 'From promising ideas to working systems.',
  text: "Building an AI product or looking for someone who can turn complex requirements into reliable software? Let's talk.",
} as const
