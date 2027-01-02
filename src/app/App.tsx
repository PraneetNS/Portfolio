import { useState, useEffect, useMemo, useRef } from 'react'
import { BrandLogo } from './BrandLogo'
import { articlesData, SUBSTACK_ARCHIVE_URL, SUBSTACK_SUBSCRIBE_URL } from './data/articles'
import './portfolio.css'

// --------------------------------------------------
// DATA DEFINITIONS (Verified from Praneet's repositories)
// --------------------------------------------------

interface ProjectItem {
  id: string
  title: string
  description: string
  stack: string[]
  githubUrl: string
  liveUrl?: string
}

const projectsData: ProjectItem[] = [
  {
    id: 'neuroarena',
    title: 'NeuroArena',
    description: 'An open-world 3D browser game where you collect and clean text data, then train and inspect your own small GPT entirely on-device using WebGPU (WGSL) and WebAssembly.',
    stack: ['TypeScript', 'React', 'Three.js', 'WebGPU', 'WGSL', 'WebAssembly'],
    githubUrl: 'https://github.com/PraneetNS/NeuroArena',
    liveUrl: 'https://neuroarena.in',
  },
  {
    id: 'myos',
    title: 'MyOS',
    description: 'A 64-bit x86 operating system written from scratch in C and assembly where AI agents are a kernel feature — enforcing per-agent permissions, budgets, and tamper-evident audit logs in kernel space. Includes a custom TCP/IP + TLS 1.2 stack, ext2/3/4 & FAT filesystems, desktop window manager, 177 Linux syscalls (running Python 3.12, Git, SQLite, Go & Rust), and a minimal build in 1.25 MB RAM.',
    stack: ['C', 'x86-64 Assembly', 'Linux ABI', 'TCP/IP & TLS', 'QEMU', 'Kernel Security'],
    githubUrl: 'https://github.com/PraneetNS/MyOS',
  },
  {
    id: 'ai-tutor',
    title: 'Aether AI Tutor',
    description: 'An intelligent pedagogical engine featuring Bayesian Knowledge Tracing (BKT), deterministic concept-graph root cause diagnosis, and Socratic intervention dialogues.',
    stack: ['Python', 'FastAPI', 'React', 'Three.js', 'BKT', 'PostgreSQL'],
    githubUrl: 'https://github.com/PraneetNS/AI_Tutor',
  },
  {
    id: 'course-rag',
    title: 'EduBot Course RAG',
    description: 'An interactive engineering mentor integrating hybrid search (BM25 + vector embeddings), reciprocal rank fusion, multimodal slide grounding, and local LLM reasoning.',
    stack: ['Python', 'ChromaDB', 'BM25', 'FastAPI', 'RRF', 'PyMuPDF'],
    githubUrl: 'https://github.com/PraneetNS/edbot_rag',
  },
  {
    id: 'clinical-sense',
    title: 'Clinical Documentation AI',
    description: 'A clinical documentation assistant converting unstructured medical consultations into standardized SOAP notes with automated ICD-10 extraction and patient records.',
    stack: ['Next.js', 'FastAPI', 'PostgreSQL', 'Groq', 'TailwindCSS'],
    githubUrl: 'https://github.com/PraneetNS/clinical-sense',
    liveUrl: 'https://clinical-sense.vercel.app',
  },
  {
    id: 'edumentor',
    title: 'EduMentor Voice',
    description: 'A voice-first educational assistant combining low-latency speech recognition, quantized local language models, and text-to-speech audio synthesis.',
    stack: ['FastAPI', 'Whisper', 'llama.cpp', 'React', 'PostgreSQL'],
    githubUrl: 'https://github.com/PraneetNS/STS-Edumentor',
  },
  {
    id: 'air-canvas',
    title: 'Air Canvas Vision',
    description: 'A contactless digital drawing canvas using real-time computer vision, hand landmark tracking, and gesture geometry for real-time virtual canvas drawing.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'NumPy'],
    githubUrl: 'https://github.com/PraneetNS/python-projects',
  },
]

interface MergedPrItem {
  number: number
  title: string
  url: string
  mergedDate: string
}

interface OpenSourceRepo {
  repo: string
  repoUrl: string
  language: string
  stars: string
  prs: MergedPrItem[]
}

const GITHUB_MERGED_PRS_URL = 'https://github.com/pulls?q=is%3Apr+author%3APraneetNS+is%3Amerged+-user%3APraneetNS'

const openSourceData: OpenSourceRepo[] = [
  {
    repo: 'pytorch/pytorch',
    repoUrl: 'https://github.com/pytorch/pytorch',
    language: 'Python',
    stars: '106k+',
    prs: [
      {
        number: 205147,
        title: '[overrides] Fix Tensor shape method signatures in get_testing_overrides',
        url: 'https://github.com/pytorch/pytorch/pull/205147',
        mergedDate: 'Dec 2026',
      },
    ],
  },
  {
    repo: 'affaan-m/ECC',
    repoUrl: 'https://github.com/affaan-m/ECC',
    language: 'JavaScript',
    stars: '332k+',
    prs: [
      {
        number: 4557,
        title: 'fix(security): harden runCommand quote and Windows metacharacter parsing',
        url: 'https://github.com/affaan-m/ECC/pull/4557',
        mergedDate: 'Dec 2026',
      },
      {
        number: 4446,
        title: 'fix(hooks): detect OpenSSH/PGP keys, github_pat_, sk- keys, and unquoted secrets in governance capture',
        url: 'https://github.com/affaan-m/ECC/pull/4446',
        mergedDate: 'Dec 2026',
      },
    ],
  },
  {
    repo: 'n8n-io/n8n',
    repoUrl: 'https://github.com/n8n-io/n8n',
    language: 'TypeScript',
    stars: '216k+',
    prs: [
      {
        number: 47998,
        title: 'fix(core): Preserve computed property access in optional-chaining expression extensions',
        url: 'https://github.com/n8n-io/n8n/pull/47998',
        mergedDate: 'Dec 2026',
      },
    ],
  },
  {
    repo: 'home-assistant/core',
    repoUrl: 'https://github.com/home-assistant/core',
    language: 'Python',
    stars: '93k+',
    prs: [
      {
        number: 199588,
        title: 'Fix AsyncIteratorReader.read returning short reads across small chunks',
        url: 'https://github.com/home-assistant/core/pull/199588',
        mergedDate: 'Dec 2026',
      },
      {
        number: 199589,
        title: 'Return after sending not_found error in ws_delete_item',
        url: 'https://github.com/home-assistant/core/pull/199589',
        mergedDate: 'Dec 2026',
      },
      {
        number: 199590,
        title: 'Handle reversed input ranges in template remap clamp mode',
        url: 'https://github.com/home-assistant/core/pull/199590',
        mergedDate: 'Dec 2026',
      },
    ],
  },
  {
    repo: 'promptfoo/promptfoo',
    repoUrl: 'https://github.com/promptfoo/promptfoo',
    language: 'TypeScript',
    stars: '29k+',
    prs: [
      {
        number: 13592,
        title: 'fix(csv): preserve file:// prefix for Python file assertions',
        url: 'https://github.com/promptfoo/promptfoo/pull/13592',
        mergedDate: 'Jan 2027',
      },
      {
        number: 12441,
        title: 'docs(site): document PROMPTFOO_SHORT_CIRCUIT_TEST_FAILURES and PROMPTFOO_CSV_DELIMITER',
        url: 'https://github.com/promptfoo/promptfoo/pull/12441',
        mergedDate: 'Jan 2027',
      },
    ],
  },
  {
    repo: 'yushui2022/Moltskin-Browser',
    repoUrl: 'https://github.com/yushui2022/Moltskin-Browser',
    language: 'Python',
    stars: '3k+',
    prs: [
      {
        number: 203,
        title: 'fix(compat): avoid orphan proxies on rejected AdsPower updates',
        url: 'https://github.com/yushui2022/Moltskin-Browser/pull/203',
        mergedDate: 'Dec 2026',
      },
    ],
  },
  {
    repo: 'heymrun/heym',
    repoUrl: 'https://github.com/heymrun/heym',
    language: 'Python',
    stars: '1.5k+',
    prs: [
      {
        number: 1350,
        title: 'fix(json_output): unwrap fenced JSON containing triple backticks in strings (#1347)',
        url: 'https://github.com/heymrun/heym/pull/1350',
        mergedDate: 'Dec 2026',
      },
      {
        number: 1352,
        title: 'fix(schedules): compare DST range bounds in UTC (#1345)',
        url: 'https://github.com/heymrun/heym/pull/1352',
        mergedDate: 'Dec 2026',
      },
    ],
  },
]

interface AchievementItem {
  id: string
  title: string
  program: string
  role: string
  description: string
  badgeUrl: string
  badgeAlt: string
  projectUrl?: string
  projectLabel?: string
}

const achievementsData: AchievementItem[] = [
  {
    id: 'wocs-project-admin',
    title: 'NeuroArena Accepted & Project Admin',
    program: 'Winter of Code Social (WOCS)',
    role: 'Project Admin',
    description: 'NeuroArena was accepted as an official project in Winter of Code Social, and I was approved as Project Admin to guide contributors and review pull requests.',
    badgeUrl: '/images/badges/wocs-project-admin.jpg',
    badgeAlt: 'Winter of Code Social Project Admin Badge',
    projectUrl: 'https://github.com/PraneetNS/NeuroArena',
    projectLabel: 'NeuroArena',
  },
  {
    id: 'wocs-contributor',
    title: 'Open Source Contributor',
    program: 'Winter of Code Social (WOCS)',
    role: 'Contributor',
    description: 'Selected to join Winter of Code Social as an official contributor collaborating on community open-source repositories.',
    badgeUrl: '/images/badges/wocs-contributor.jpg',
    badgeAlt: 'Winter of Code Social Contributor Badge',
  },
  {
    id: 'swoc-s7-contributor',
    title: 'SWOC Season 7 Contributor',
    program: 'Social Winter of Code (SWOC)',
    role: 'Contributor',
    description: 'Joined Social Winter of Code Season 7 as an official open-source contributor (@PraneetNS).',
    badgeUrl: '/images/badges/swoc-s7-contributor.png',
    badgeAlt: 'Social Winter of Code Season 7 Contributor Badge',
  },
]

interface SkillCategory {
  category: string
  items: string[]
}

const skillsData: SkillCategory[] = [
  {
    category: 'AI / Machine Learning',
    items: [
      'LLMs',
      'RAG',
      'Hybrid Retrieval',
      'Reranking',
      'Bayesian Knowledge Tracing (BKT)',
      'Concept Graphs',
      'Embeddings',
      'Whisper',
      'MediaPipe',
      'OpenCV',
      'Model Evaluation',
    ],
  },
  {
    category: 'Data Analytics',
    items: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Plotly',
      'Power BI',
      'Tableau',
      'Microsoft Excel',
      'Exploratory Data Analysis (EDA)',
      'Data Cleaning & Wrangling',
      'Data Visualization',
      'Statistical Analysis',
      'A/B Testing',
      'KPI & Dashboarding',
      'ETL Pipelines',
      'Jupyter Notebooks',
    ],
  },
  {
    category: 'Languages & Systems',
    items: ['Python', 'TypeScript', 'JavaScript', 'C', 'x86 Assembly', 'Rust', 'SQL'],
  },
  {
    category: 'Frameworks & Backend',
    items: ['FastAPI', 'Flask', 'React', 'Next.js', 'Node.js', 'Laravel', 'REST APIs'],
  },
  {
    category: 'Data, DevOps & Infrastructure',
    items: [
      'PostgreSQL',
      'Redis',
      'ChromaDB',
      'Firebase',
      'Docker',
      'Docker Compose',
      'Git',
      'GitHub Actions',
      'CI/CD Pipelines',
      'Nginx',
      'Bash / Shell Scripting',
      'Cloud Deployment',
      'Vercel',
      'Hugging Face',
      'Linux',
    ],
  },
]

interface RoleItem {
  id: string
  role: string
  period: string
  badge: string
  location?: string
  description: string
}

interface TimelineEntry {
  organization: string
  websiteUrl?: string
  logoUrl?: string
  logoAlt?: string
  initials: string
  totalPeriod?: string
  location?: string
  roles: RoleItem[]
}

const timelineData: TimelineEntry[] = [
  {
    organization: 'Edutainer',
    websiteUrl: 'https://www.edutainer.in',
    logoUrl: '/images/edutainer_icon.png',
    logoAlt: 'Edutainer official logo',
    initials: 'ED',
    totalPeriod: 'Jan 2026 – Present',
    location: 'Bengaluru · On-site',
    roles: [
      {
        id: 'edutainer-engineer',
        role: 'AIML Engineer',
        period: 'June 2026 – Present',
        badge: 'Full-time',
        location: 'Bengaluru · On-site',
        description: 'Integrating AI into legacy systems , Building workflows , automations .',
      },
      {
        id: 'edutainer-intern',
        role: 'AIML Intern',
        period: 'Jan 2026 – June 2026',
        badge: 'Internship',
        location: 'Bengaluru · On-site',
        description: "Building RAG Systems , Finetuning LLM's , Research about models , Integrating AI , Research about machine learning systems",
      },
    ],
  },
  {
    organization: 'VRIF',
    websiteUrl: 'https://www.vtuvrif.com',
    logoUrl: '/images/vrif_logo.png',
    logoAlt: 'Visvesvaraya Research & Innovation Foundation (VRIF) official logo',
    initials: 'VR',
    totalPeriod: 'Aug 2025 – Dec 2025',
    location: 'Belgaum · On-site',
    roles: [
      {
        id: 'vrif-intern',
        role: 'AIML Intern',
        period: 'Aug 2025 – Dec 2025',
        badge: 'Internship',
        location: 'Belgaum · On-site',
        description: 'Building AI Services , Research about machine learning systems',
      },
    ],
  },
]

function TimelineLogo({ item }: { item: TimelineEntry }) {
  const [hasError, setHasError] = useState(false)

  if (!item.logoUrl || hasError) {
    return <span className="timeline-fallback-initials">{item.initials}</span>
  }

  return (
    <img
      src={item.logoUrl}
      alt={item.logoAlt || `${item.organization} logo`}
      className="timeline-logo-img"
      loading="lazy"
      onError={() => setHasError(true)}
    />
  )
}

// --------------------------------------------------
// INLINE ICONS (Matching Lucide minimal aesthetic)
// --------------------------------------------------

function HomeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

function BriefcaseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="14" x="2" y="7" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  )
}

function LayersIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  )
}

function FolderGitIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="18" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <path d="M6 9v12" />
      <path d="M18 15a9 9 0 0 0-9-9" />
    </svg>
  )
}

function GitMergeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="18" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <path d="M6 21V9a9 9 0 0 0 9 9" />
    </svg>
  )
}

function AwardIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  )
}

function GraduationCapIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  )
}

function CommandIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function GithubIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function XTwitterIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  )
}

function HuggingFaceIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 9.5a1 1 0 1 0 0 .01" />
      <path d="M15.5 9.5a1 1 0 1 0 0 .01" />
      <path d="M8.5 13.5c.8 1.5 2.1 2.25 3.5 2.25s2.7-.75 3.5-2.25" />
      <path d="M4.5 15.5c1 1.5 2.2 2 3.5 1.5" />
      <path d="M19.5 15.5c-1 1.5-2.2 2-3.5 1.5" />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" x2="22" y1="12" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}

function ArrowUpRight({ className = '' }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}

function BookOpenIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function ArrowRightIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

// --------------------------------------------------
// MAIN APP COMPONENT
// --------------------------------------------------

// --------------------------------------------------
// SCRAMBLE / DECODING ANIMATION CONSTANTS & HELPERS
// --------------------------------------------------
const TARGET_NAME = 'PRANEET SAVANT'
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
const LETTER_INDICES = [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13] // skips index 7 (space)

function getRandomChar() {
  return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
}

function generateInitialScramble() {
  return TARGET_NAME.split('').map((char) => (char === ' ' ? ' ' : getRandomChar())).join('')
}

export function App() {
  const [activeSection, setActiveSection] = useState<string>('top')
  const [selectedSkillCategory, setSelectedSkillCategory] = useState<string>('All')
  const [commandOpen, setCommandOpen] = useState<boolean>(false)
  const [commandQuery, setCommandQuery] = useState<string>('')
  const [activeBadge, setActiveBadge] = useState<AchievementItem | null>(null)
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false)
  const [showAllArticles, setShowAllArticles] = useState<boolean>(false)
  const [introDone, setIntroDone] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true
    }
    return false
  })

  // Scramble decode states
  const [displayedName, setDisplayedName] = useState<string>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return TARGET_NAME
    }
    return generateInitialScramble()
  })
  const [resolvedCount, setResolvedCount] = useState<number>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return LETTER_INDICES.length
    }
    return 0
  })

  const searchInputRef = useRef<HTMLInputElement>(null)
  const isProgrammaticScrollRef = useRef<boolean>(false)
  const scrollTimeoutRef = useRef<number | null>(null)

  // Random letter scramble and progressive left-to-right decode animation (1.5s decode, hold, smooth exit)
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayedName(TARGET_NAME)
      setResolvedCount(LETTER_INDICES.length)
      setIntroDone(true)
      return
    }

    const startTime = performance.now()
    const pureScrambleDuration = 200 // ms of full-word rapid scramble
    const decodeDuration = 1150 // ms for progressive left-to-right letter lock-in
    const totalScrambleTime = pureScrambleDuration + decodeDuration // 1350ms total
    const totalLetters = LETTER_INDICES.length // 13 letters

    let rafId: number
    let lastTick = 0
    const frameInterval = 35 // update random letters every 35ms

    const updateFrame = (now: number) => {
      const elapsed = now - startTime

      if (elapsed >= totalScrambleTime) {
        setDisplayedName(TARGET_NAME)
        setResolvedCount(totalLetters)
        return
      }

      if (now - lastTick >= frameInterval) {
        lastTick = now

        let currentResolved = 0
        if (elapsed > pureScrambleDuration) {
          const decodeProgress = (elapsed - pureScrambleDuration) / decodeDuration
          currentResolved = Math.min(totalLetters, Math.floor(decodeProgress * totalLetters))
        }

        const chars = TARGET_NAME.split('')
        for (let i = 0; i < totalLetters; i++) {
          const charIndex = LETTER_INDICES[i]
          if (i >= currentResolved) {
            chars[charIndex] = getRandomChar()
          }
        }

        setDisplayedName(chars.join(''))
        setResolvedCount(currentResolved)
      }

      rafId = requestAnimationFrame(updateFrame)
    }

    rafId = requestAnimationFrame(updateFrame)

    // Unmount intro overlay after scramble (1.5s) + hold (0.9s) + transition (0.6s) = 3.0s
    const unmountTimer = setTimeout(() => {
      setIntroDone(true)
    }, 3100)

    return () => {
      cancelAnimationFrame(rafId)
      clearTimeout(unmountTimer)
    }
  }, [])

  // 1. Scroll-Spy observer for active dock indicator
  useEffect(() => {
    const sectionIds = ['top', 'about', 'work', 'writing', 'skills', 'projects', 'open-source', 'achievements', 'education']
    const handleScroll = () => {
      if (isProgrammaticScrollRef.current) return

      const scrollHeight = document.documentElement.scrollHeight
      const scrollPosition = window.scrollY
      const windowHeight = window.innerHeight

      // If at or near bottom of page (within 80px), education (the last section) is definitely active
      if (windowHeight + scrollPosition >= scrollHeight - 80) {
        setActiveSection('education')
        return
      }

      // If at top of page
      if (scrollPosition < 100) {
        setActiveSection('top')
        return
      }

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i]
        const element = document.getElementById(id)
        if (element) {
          const rect = element.getBoundingClientRect()
          // For education at the bottom, trigger earlier as it enters lower-mid viewport
          const threshold = id === 'education' ? windowHeight * 0.72 : windowHeight * 0.4
          if (rect.top <= threshold) {
            setActiveSection(id)
            break
          }
        }
      }
    }

    const resetProgrammatic = () => {
      isProgrammaticScrollRef.current = false
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('wheel', resetProgrammatic, { passive: true })
    window.addEventListener('touchmove', resetProgrammatic, { passive: true })
    handleScroll()
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('wheel', resetProgrammatic)
      window.removeEventListener('touchmove', resetProgrammatic)
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current)
    }
  }, [])

  // 2. Keyboard shortcuts for Command Palette (Cmd+K / Ctrl+K) and modals (Esc)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setActiveBadge(null)
        setCommandOpen((prev) => !prev)
      } else if (e.key === 'Escape') {
        if (activeBadge) setActiveBadge(null)
        else if (commandOpen) setCommandOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [commandOpen, activeBadge])

  // Focus search input when command palette opens
  useEffect(() => {
    if (commandOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus()
      }, 50)
    } else {
      setCommandQuery('')
    }
  }, [commandOpen])

  // Lock body scroll when command palette or badge modal is open
  useEffect(() => {
    document.body.style.overflow = commandOpen || activeBadge ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [commandOpen, activeBadge])


  // 3. Filtered skills computation
  const skillCategories = useMemo(() => {
    const total = skillsData.reduce((acc, s) => acc + s.items.length, 0)
    return [
      { category: 'All', count: total },
      ...skillsData.map((s) => ({ category: s.category, count: s.items.length })),
    ]
  }, [])
  const displayedSkills = useMemo(() => {
    if (selectedSkillCategory === 'All') {
      return skillsData.flatMap((g) => g.items)
    }
    const found = skillsData.find((s) => s.category === selectedSkillCategory)
    return found ? found.items : []
  }, [selectedSkillCategory])

  const scrollToSection = (id: string) => {
    setCommandOpen(false)
    setActiveSection(id)
    isProgrammaticScrollRef.current = true
    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current)
    scrollTimeoutRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = false
    }, 850)

    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // 4. Command palette actions
  const commandActions = useMemo(
    () => [
      { label: 'Go to Home / Profile', icon: <HomeIcon />, action: () => scrollToSection('top') },
      { label: 'Go to About', icon: <UserIcon />, action: () => scrollToSection('about') },
      { label: 'Go to Work Experience', icon: <BriefcaseIcon />, action: () => scrollToSection('work') },
      { label: 'Go to Writing & Essays', icon: <BookOpenIcon />, action: () => scrollToSection('writing') },
      { label: 'Go to Skills', icon: <LayersIcon />, action: () => scrollToSection('skills') },
      { label: 'Go to Projects', icon: <FolderGitIcon />, action: () => scrollToSection('projects') },
      { label: 'Go to Open Source Contributions', icon: <GitMergeIcon />, action: () => scrollToSection('open-source') },
      { label: 'Go to Achievements', icon: <AwardIcon />, action: () => scrollToSection('achievements') },
      { label: 'Go to Education', icon: <GraduationCapIcon />, action: () => scrollToSection('education') },
      {
        label: 'Open Substack Publication (praneetsavant.substack.com)',
        icon: <BookOpenIcon />,
        action: () => {
          window.open(SUBSTACK_ARCHIVE_URL, '_blank', 'noreferrer')
          setCommandOpen(false)
        },
      },
      {
        label: 'Subscribe to Substack Newsletter',
        icon: <MailIcon />,
        action: () => {
          window.open(SUBSTACK_SUBSCRIBE_URL, '_blank', 'noreferrer')
          setCommandOpen(false)
        },
      },
      {
        label: copiedEmail ? 'Email Copied to Clipboard!' : 'Copy Email Address (savantpraneet@gmail.com)',
        icon: <MailIcon />,
        action: () => {
          navigator.clipboard.writeText('savantpraneet@gmail.com')
          setCopiedEmail(true)
          setTimeout(() => setCopiedEmail(false), 2000)
        },
      },
      {
        label: 'Open GitHub Profile (PraneetNS)',
        icon: <GithubIcon />,
        action: () => {
          window.open('https://github.com/PraneetNS', '_blank', 'noreferrer')
          setCommandOpen(false)
        },
      },
      {
        label: 'Open LinkedIn Profile',
        icon: <LinkedinIcon />,
        action: () => {
          window.open('https://linkedin.com/in/praneetsavant', '_blank', 'noreferrer')
          setCommandOpen(false)
        },
      },
      {
        label: 'Open X / Twitter Profile',
        icon: <XTwitterIcon />,
        action: () => {
          window.open('https://x.com/praneetsavant', '_blank', 'noreferrer')
          setCommandOpen(false)
        },
      },
      {
        label: 'Open Hugging Face Profile (PraneetNS)',
        icon: <HuggingFaceIcon />,
        action: () => {
          window.open('https://huggingface.co/PraneetNS', '_blank', 'noreferrer')
          setCommandOpen(false)
        },
      },
      {
        label: 'Open NeuroArena Live Demo (neuroarena.in)',
        icon: <GlobeIcon />,
        action: () => {
          window.open('https://neuroarena.in', '_blank', 'noreferrer')
          setCommandOpen(false)
        },
      },
      {
        label: 'Open Clinical Documentation Demo',
        icon: <GlobeIcon />,
        action: () => {
          window.open('https://clinical-sense.vercel.app', '_blank', 'noreferrer')
          setCommandOpen(false)
        },
      },
    ],
    [copiedEmail]
  )

  const filteredCommands = useMemo(() => {
    if (!commandQuery.trim()) return commandActions
    return commandActions.filter((cmd) => cmd.label.toLowerCase().includes(commandQuery.toLowerCase()))
  }, [commandActions, commandQuery])

  return (
    <>
      {/* ==================================================
          OPENING INTRO ANIMATION OVERLAY
          Full-viewport clean white intro that gives way smoothly
          to the underlying portfolio (1.2s - 1.8s)
          ================================================== */}
      {!introDone && (
        <div className="intro-overlay" aria-hidden="true">
          <div className="intro-center-hero">
            <div className="intro-hero-name" aria-label={TARGET_NAME}>
              <span className="scramble-word">
                {displayedName.slice(0, 7).split('').map((char, idx) => (
                  <span
                    key={`first-${idx}`}
                    className={`scramble-char ${idx < resolvedCount ? 'is-resolved' : 'is-scrambling'}`}
                  >
                    {char}
                  </span>
                ))}
              </span>
              <span className="scramble-space">&nbsp;</span>
              <span className="scramble-word">
                {displayedName.slice(8, 14).split('').map((char, idx) => {
                  const globalLetterIdx = idx + 7
                  return (
                    <span
                      key={`last-${idx}`}
                      className={`scramble-char ${globalLetterIdx < resolvedCount ? 'is-resolved' : 'is-scrambling'}`}
                    >
                      {char}
                    </span>
                  )
                })}
              </span>
            </div>
            <p className="intro-hero-tagline">AI ENGINEERING, INTELLIGENT SYSTEMS AT SCALE</p>
          </div>
        </div>
      )}

      <main className="portfolio-shell">
        {/* ==================================================
            HERO / PROFILE HEADER (#top)
            ================================================== */}
        <section className="portfolio-section" id="top" aria-label="Profile Header">
          <div className="hero-header">
            <div className="hero-bio-col">
              <h1 className="hero-name">Praneet Savant</h1>
              <p className="hero-headline">AI/ML engineer and full-stack developer building educational AI systems, course-grounded retrieval pipelines, and systems software.</p>
              <div className="hero-social-row">
                <a className="social-btn" href="mailto:savantpraneet@gmail.com" aria-label="Send Email (savantpraneet@gmail.com)">
                  <MailIcon />
                </a>
                <a className="social-btn" href="https://github.com/PraneetNS" target="_blank" rel="noreferrer" aria-label="GitHub Profile">
                  <GithubIcon />
                </a>
                <a className="social-btn" href="https://linkedin.com/in/praneetsavant" target="_blank" rel="noreferrer" aria-label="LinkedIn Profile">
                  <LinkedinIcon />
                </a>
                <a className="social-btn" href="https://x.com/praneetsavant" target="_blank" rel="noreferrer" aria-label="X Profile">
                  <XTwitterIcon />
                </a>
                <a className="social-btn" href="https://huggingface.co/PraneetNS" target="_blank" rel="noreferrer" aria-label="Hugging Face Profile" title="Hugging Face">
                  <HuggingFaceIcon />
                </a>
              </div>
            </div>

            <div className="hero-avatar-wrap" aria-label="Avatar of Praneet Savant">
              <BrandLogo showText={false} size={92} />
            </div>
          </div>
        </section>

        {/* ==================================================
            ABOUT SECTION (#about)
            ================================================== */}
        <section className="portfolio-section" id="about" aria-label="About Section">
          <div className="section-header">
            <h2 className="section-title">About</h2>
          </div>
          <div className="about-content">
            <p>I'm a B.Tech graduate focused on the intersection of AI research and robust product engineering. I build software systems with strong theoretical grounding that are measurable, dependable, and ready to ship.</p>
            <p>My core research focus centers on educational AI: course-grounded retrieval, multimodal document understanding, Bayesian Knowledge Tracing (BKT), and tutoring systems designed around student context and Socratic intervention.</p>
            <p>Across the stack, I engineer Python services, low-latency APIs, database architectures, and frontend applications — from custom operating system kernels in C to production full-stack systems.</p>
            <div className="about-actions">
              <a className="action-pill-btn" href="mailto:savantpraneet@gmail.com">
                <MailIcon />
                <span>Get in touch</span>
              </a>
              <a className="action-pill-btn" href="#projects">
                <FolderGitIcon />
                <span>Explore projects</span>
              </a>
            </div>
          </div>
        </section>

        {/* ==================================================
            WORK EXPERIENCE / TIMELINE (#work)
            ================================================== */}
        <section className="portfolio-section" id="work" aria-label="Work Experience Section">
          <div className="section-header">
            <h2 className="section-title">Work Experience</h2>
            <p className="section-subtitle">Engineering milestones and technical focus</p>
          </div>
          <div className="timeline-wrapper">
            <div className="timeline-line" aria-hidden="true" />
            {timelineData.map((item) => {
              const isMultiRole = item.roles.length > 1

              return (
                <article className="timeline-item" key={item.organization}>
                  <div className="timeline-node">
                    <TimelineLogo item={item} />
                  </div>

                  {isMultiRole ? (
                    // LinkedIn-style connected career progression within the same company
                    <div className="timeline-grouped-entry">
                      <div className="timeline-group-header">
                        <div className="timeline-group-title-row">
                          {item.websiteUrl ? (
                            <a
                              href={item.websiteUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="timeline-company-link"
                              aria-label={`${item.organization} website (opens in new tab)`}
                            >
                              <h3 className="timeline-group-company">{item.organization}</h3>
                              <ArrowUpRight />
                            </a>
                          ) : (
                            <h3 className="timeline-group-company">{item.organization}</h3>
                          )}
                        </div>
                        <div className="timeline-group-meta">
                          {item.totalPeriod && <span className="timeline-group-period">{item.totalPeriod}</span>}
                          {item.location && <span className="timeline-location">· {item.location}</span>}
                        </div>
                      </div>

                      <div className="timeline-nested-roles">
                        <div className="timeline-nested-line" aria-hidden="true" />
                        {item.roles.map((subRole) => (
                          <div className="timeline-nested-role-item" key={subRole.id}>
                            <div className="timeline-nested-dot" aria-hidden="true" />
                            <div className="timeline-header">
                              <div>
                                <h4 className="timeline-role">{subRole.role}</h4>
                                <div className="timeline-company-row">
                                  <span className="timeline-badge">{subRole.badge}</span>
                                  {subRole.location && (
                                    <span className="timeline-location">{subRole.location}</span>
                                  )}
                                </div>
                              </div>
                              <span className="timeline-date">{subRole.period}</span>
                            </div>
                            <p className="timeline-desc">{subRole.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    // Single-role entry (e.g. VRIF)
                    <div>
                      {item.roles.map((subRole) => (
                        <div key={subRole.id}>
                          <div className="timeline-header">
                            <div>
                              <h3 className="timeline-role">{subRole.role}</h3>
                              <div className="timeline-company-row">
                                {item.websiteUrl ? (
                                  <a
                                    href={item.websiteUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="timeline-company-link"
                                    aria-label={`${item.organization} website (opens in new tab)`}
                                  >
                                    <span className="timeline-company">{item.organization}</span>
                                    <ArrowUpRight />
                                  </a>
                                ) : (
                                  <span className="timeline-company">{item.organization}</span>
                                )}
                                <span className="timeline-badge">{subRole.badge}</span>
                                {subRole.location && (
                                  <span className="timeline-location">{subRole.location}</span>
                                )}
                              </div>
                            </div>
                            <span className="timeline-date">{subRole.period}</span>
                          </div>
                          <p className="timeline-desc">{subRole.description}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </section>

        {/* ==================================================
            WRITING / BLOGS SECTION (#writing)
            ================================================== */}
        <section className="portfolio-section" id="writing" aria-label="Writing and Essays Section">
          <div className="writing-section-header">
            <div>
              <h2 className="section-title">Writing</h2>
              <p className="section-subtitle">Technical deep-dives, systems analysis, and AI architecture</p>
            </div>
            <div className="writing-actions-row">
              <a
                href={SUBSTACK_SUBSCRIBE_URL}
                target="_blank"
                rel="noreferrer"
                className="action-pill-btn"
                aria-label="Subscribe to Praneet's Substack"
              >
                <MailIcon />
                <span>Subscribe</span>
              </a>
              <a
                href={SUBSTACK_ARCHIVE_URL}
                target="_blank"
                rel="noreferrer"
                className="action-pill-btn"
                aria-label="View all writing on Substack"
              >
                <span>View all writing</span>
                <ArrowRightIcon />
              </a>
            </div>
          </div>

          <div className="writing-grid">
            {(showAllArticles ? articlesData : articlesData.slice(0, 4)).map((article) => (
              <article key={article.slug} className="writing-card">
                <div className="writing-meta-row">
                  <CalendarIcon />
                  <time dateTime={article.isoDate}>{article.date}</time>
                  <span aria-hidden="true">•</span>
                  <span className="writing-topic-badge">{article.topic}</span>
                  <span aria-hidden="true">•</span>
                  <ClockIcon />
                  <span>{article.readTime}</span>
                </div>

                <h3 className="writing-card-title">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                    className="writing-card-link"
                  >
                    {article.title}
                    <ArrowUpRight />
                  </a>
                </h3>

                <p className="writing-card-desc">{article.subtitle}</p>

                <div className="writing-card-footer">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                    className="writing-read-btn"
                  >
                    <span>Read on Substack</span>
                    <ArrowUpRight />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {articlesData.length > 4 && (
            <div className="writing-toggle-row">
              <button
                type="button"
                className="action-pill-btn"
                onClick={() => setShowAllArticles((prev) => !prev)}
                aria-label={showAllArticles ? 'Show fewer articles' : `Show all ${articlesData.length} articles`}
              >
                {showAllArticles ? (
                  <span>Show fewer articles</span>
                ) : (
                  <span>Show all {articlesData.length} articles</span>
                )}
              </button>
            </div>
          )}
        </section>

        {/* ==================================================
            SKILLS SECTION (#skills)
            ================================================== */}
        <section className="portfolio-section" id="skills" aria-label="Skills Section">
          <div className="section-header">
            <h2 className="section-title">Skills</h2>
            <p className="section-subtitle">Interactive practical toolkit</p>
          </div>

          <div className="skills-filter-row" role="tablist" aria-label="Skill Categories">
            {skillCategories.map((item) => (
              <button
                key={item.category}
                type="button"
                role="tab"
                aria-selected={selectedSkillCategory === item.category}
                className={`filter-chip ${selectedSkillCategory === item.category ? 'active' : ''}`}
                onClick={() => setSelectedSkillCategory(item.category)}
              >
                <span>{item.category}</span>
                <span className="filter-count">{item.count}</span>
              </button>
            ))}
          </div>

          <div className="skills-cloud" aria-live="polite">
            {displayedSkills.map((skill) => (
              <span className="skill-tag" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* ==================================================
            PROJECTS SECTION (#projects)
            ================================================== */}
        <section className="portfolio-section" id="projects" aria-label="Projects Section">
          <div className="section-header">
            <h2 className="section-title">Research & Engineering Projects</h2>
            <p className="section-subtitle">Systems built, tested, and iterated</p>
          </div>

          <div className="projects-grid">
            {projectsData.map((project) => (
              <article className="project-card" key={project.id}>
                <div className="project-card-top">
                  <h3 className="project-card-title">
                    <span className="live-indicator-dot" title="Active Project" />
                    <a href={project.githubUrl} target="_blank" rel="noreferrer">
                      {project.title}
                    </a>
                  </h3>
                </div>

                <p className="project-card-desc">{project.description}</p>

                <div className="project-tags-row">
                  {project.stack.map((tag) => (
                    <span className="project-tag-pill" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-links-row">
                  <a className="project-action-link" href={project.githubUrl} target="_blank" rel="noreferrer">
                    <GithubIcon />
                    <span>Source</span>
                    <ArrowUpRight />
                  </a>
                  {project.liveUrl && (
                    <a className="project-action-link" href={project.liveUrl} target="_blank" rel="noreferrer">
                      <GlobeIcon />
                      <span>Live Demo</span>
                      <ArrowUpRight />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ==================================================
            OPEN SOURCE CONTRIBUTIONS SECTION (#open-source)
            ================================================== */}
        <section className="portfolio-section" id="open-source" aria-label="Open Source Contributions Section">
          <div className="writing-section-header">
            <div>
              <h2 className="section-title">Open Source Contributions</h2>
              <p className="section-subtitle">Merged pull requests to external repositories</p>
            </div>
            <div className="writing-actions-row">
              <a
                href={GITHUB_MERGED_PRS_URL}
                target="_blank"
                rel="noreferrer"
                className="action-pill-btn"
                aria-label="View all merged pull requests on GitHub"
              >
                <GithubIcon />
                <span>All merged PRs</span>
                <ArrowUpRight />
              </a>
            </div>
          </div>

          <div className="oss-grid">
            {openSourceData.map((item) => (
              <article className="oss-card" key={item.repo}>
                <div className="oss-card-top">
                  <h3 className="oss-repo-name">
                    <a href={item.repoUrl} target="_blank" rel="noreferrer">
                      {item.repo}
                      <ArrowUpRight />
                    </a>
                  </h3>
                  <div className="oss-repo-meta">
                    <span className="project-tag-pill">{item.language}</span>
                    <span className="oss-stars-pill">★ {item.stars}</span>
                  </div>
                </div>

                <ul className="oss-pr-list">
                  {item.prs.map((pr) => (
                    <li className="oss-pr-item" key={pr.number}>
                      <a href={pr.url} target="_blank" rel="noreferrer" className="oss-pr-link">
                        <span className="oss-merged-badge">
                          <GitMergeIcon />
                          <span>#{pr.number}</span>
                        </span>
                        <span className="oss-pr-title">{pr.title}</span>
                        <span className="oss-pr-date">{pr.mergedDate}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* ==================================================
            ACHIEVEMENTS SECTION (#achievements)
            ================================================== */}
        <section className="portfolio-section" id="achievements" aria-label="Achievements Section">
          <div className="section-header">
            <h2 className="section-title">Achievements</h2>
            <p className="section-subtitle">Open-source programs, leadership roles, and verified badges</p>
          </div>

          <div className="achievements-grid">
            {achievementsData.map((item) => (
              <article className="achievement-card" key={item.id}>
                <div className="achievement-top">
                  <span className="achievement-program">{item.program}</span>
                  <span className="project-tag-pill">{item.role}</span>
                </div>

                <h3 className="achievement-title">{item.title}</h3>
                <p className="achievement-desc">{item.description}</p>

                <div className="project-links-row">
                  <button
                    type="button"
                    className="project-action-link"
                    onClick={() => setActiveBadge(item)}
                  >
                    <AwardIcon />
                    <span>View Badge</span>
                  </button>
                  {item.projectUrl && item.projectLabel && (
                    <a
                      className="project-action-link"
                      href={item.projectUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <GithubIcon />
                      <span>{item.projectLabel}</span>
                      <ArrowUpRight />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ==================================================
            EDUCATION SECTION (#education)
            ================================================== */}
        <section className="portfolio-section" id="education" aria-label="Education Section">
          <div className="section-header">
            <h2 className="section-title">Education</h2>
          </div>

          <div className="education-card">
            <div className="education-top">
              <h3 className="education-school">S. G. Balekundri Institute of Technology</h3>
              <span className="education-date">Belgaum, Karnataka · Graduated 2026</span>
            </div>
            <p className="education-degree">Bachelor of Technology (B.Tech)</p>
            <p className="education-detail">Rigorous engineering coursework in Data Structures & Algorithms, Operating Systems, Machine Learning, Database Management Systems, and Systems Architecture.</p>
          </div>
        </section>

        {/* ==================================================
            FOOTER
            ================================================== */}
        <footer className="portfolio-footer">
          <span>Praneet Savant © {new Date().getFullYear()}</span>
          <a href="#top" onClick={(e) => { e.preventDefault(); scrollToSection('top'); }}>
            Back to Top ↑
          </a>
        </footer>
      </main>

      {/* ==================================================
          PERSISTENT FLOATING BOTTOM DOCK
          ================================================== */}
      <div className="dock-container" role="toolbar" aria-label="Quick Navigation Dock">
        <nav className="dock-pill">
          <a
            href="#top"
            className={`dock-item ${activeSection === 'top' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); scrollToSection('top'); }}
            aria-label="Home / Profile"
          >
            <HomeIcon />
            <span className="dock-label">Home</span>
          </a>

          <a
            href="#about"
            className={`dock-item ${activeSection === 'about' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
            aria-label="About"
          >
            <UserIcon />
            <span className="dock-label">About</span>
          </a>

          <a
            href="#work"
            className={`dock-item ${activeSection === 'work' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); scrollToSection('work'); }}
            aria-label="Work Experience"
          >
            <BriefcaseIcon />
            <span className="dock-label">Work</span>
          </a>

          <a
            href="#writing"
            className={`dock-item ${activeSection === 'writing' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); scrollToSection('writing'); }}
            aria-label="Writing & Essays"
          >
            <BookOpenIcon />
            <span className="dock-label">Writing</span>
          </a>

          <a
            href="#skills"
            className={`dock-item ${activeSection === 'skills' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }}
            aria-label="Skills"
          >
            <LayersIcon />
            <span className="dock-label">Skills</span>
          </a>

          <a
            href="#projects"
            className={`dock-item ${activeSection === 'projects' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}
            aria-label="Projects"
          >
            <FolderGitIcon />
            <span className="dock-label">Projects</span>
          </a>

          <a
            href="#open-source"
            className={`dock-item ${activeSection === 'open-source' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); scrollToSection('open-source'); }}
            aria-label="Open Source Contributions"
          >
            <GitMergeIcon />
            <span className="dock-label">Open Source</span>
          </a>

          <a
            href="#achievements"
            className={`dock-item ${activeSection === 'achievements' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); scrollToSection('achievements'); }}
            aria-label="Achievements"
          >
            <AwardIcon />
            <span className="dock-label">Achievements</span>
          </a>

          <a
            href="#education"
            className={`dock-item ${activeSection === 'education' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); scrollToSection('education'); }}
            aria-label="Education"
          >
            <GraduationCapIcon />
            <span className="dock-label">Education</span>
          </a>

          <div className="dock-divider" aria-hidden="true" />

          <button
            type="button"
            className="dock-item"
            onClick={() => setCommandOpen(true)}
            aria-label="Open Command Menu (Ctrl+K)"
            title="Command Menu (Ctrl+K)"
          >
            <CommandIcon />
            <span className="dock-label">Menu</span>
          </button>
        </nav>
      </div>

      {/* ==================================================
          BADGE LIGHTBOX MODAL
          ================================================== */}
      {activeBadge && (
        <div
          className="command-overlay badge-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={activeBadge.badgeAlt}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveBadge(null)
          }}
        >
          <div className="badge-modal-card">
            <div className="badge-modal-header">
              <div>
                <h3 className="badge-modal-title">{activeBadge.title}</h3>
                <p className="badge-modal-subtitle">{activeBadge.program}</p>
              </div>
              <div className="badge-modal-actions">
                <a
                  href={activeBadge.badgeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-action-link"
                >
                  <span>Open full image</span>
                  <ArrowUpRight />
                </a>
                <button
                  type="button"
                  className="project-action-link"
                  onClick={() => setActiveBadge(null)}
                  aria-label="Close badge preview"
                >
                  Close
                </button>
              </div>
            </div>
            <div className="badge-modal-body">
              <img
                src={activeBadge.badgeUrl}
                alt={activeBadge.badgeAlt}
                className="badge-modal-img"
              />
            </div>
          </div>
        </div>
      )}

      {/* ==================================================
          COMMAND PALETTE / MODAL (Ctrl+K / Cmd+K)
          ================================================== */}
      {commandOpen && (
        <div
          className="command-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Quick Command Palette"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCommandOpen(false)
          }}
        >
          <div className="command-card">
            <div className="command-input-row">
              <SearchIcon />
              <input
                ref={searchInputRef}
                type="text"
                className="command-input"
                placeholder="Type a command or search section..."
                value={commandQuery}
                onChange={(e) => setCommandQuery(e.target.value)}
              />
              <span className="command-kbd">ESC</span>
            </div>

            <div className="command-list" role="menu">
              <div className="command-group-title">NAVIGATION & ACTIONS</div>
              {filteredCommands.length === 0 ? (
                <div style={{ padding: '1rem', textAlign: 'center', fontSize: '0.8125rem', color: 'var(--muted-foreground)' }}>
                  No matching commands found.
                </div>
              ) : (
                filteredCommands.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    role="menuitem"
                    className="command-item"
                    onClick={item.action}
                  >
                    <div className="command-item-left">
                      {item.icon}
                      <span>{item.label}</span>
                    </div>
                    <ArrowUpRight className="command-item-arrow" />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
