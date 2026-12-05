// All site copy lives here. Edit this file to update projects, experience and skills.


type T = string

export const links = {
  email: 'gabrielllemos96@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gabriel-lopes-lemos',
  github: 'https://github.com/gabriellopeslemos',
  cv: `${import.meta.env.BASE_URL}Gabriel_Lemos_Resume.pdf`,
}

export const ui = {
  nav: {
    about: 'About',
    projects: 'Projects',
    missions: 'Experience',
    skills: 'Skills',
    contact: 'Contact',
    talk: "Let's Talk",
  },
  hero: {
    role: 'Software Developer',
    tagline: 'Building secure and scalable solutions.',
    explore: 'Explore my projects',
    cv: 'Download CV',
  },
  stack: {
    title: 'Tech stack',
    sub: 'Technologies I work with',
  },
  projects: {
    title: 'Featured Projects',
    sub: 'A selection of projects that showcase my skills and passion for development.',
    all: 'View all on GitHub',
    code: 'Code',
    live: 'Live',
    private: 'Private repo',
  },
  missions: {
    title: 'Missions',
    sub: 'Where I have been working and what I shipped there.',
    active: 'Mission active',
    passed: 'Mission passed',
  },
  stats: {
    title: 'Stats',
    sub: 'Numbers from real production work.',
  },
  skills: {
    title: 'Arsenal',
    sub: 'Skills I bring to every job.',
  },
  contact: {
    title: "Let's Talk",
    sub: 'Got a job, a project or just want to say hi? My phone is always on.',
    contacts: 'Contacts',
    email: 'Email',
    copy: 'Copy email',
    copied: 'Copied!',
  },
  loading: {
    tips: [
      'Tip: every project card links to its source code.',
      'Tip: the stats section is real production numbers, not cheat codes.',
      'Tip: the CV is one click away. No cheat code needed.',
    ] as T[],
    skip: 'Click to skip',
  },
  footer: {
    made: 'Built with React, TypeScript and a lot of sunsets.',
  },
}

export type Project = {
  name: string
  art: 'shield' | 'calendar' | 'train' | 'flask' | 'academic' | 'book'
  desc: T
  tags: string[]
  repo?: string
  live?: string
  isPrivate?: boolean
  shot?: string
  year: string
}

export const projects: Project[] = [
  {
    name: 'Medical Scheduling System',
    art: 'calendar',
    year: '2026',
    desc: 'Scheduling app for a medical practice: slot generation, double-booking prevented at the database level, reminders and LGPD-aware patient data.',
    tags: ['React', 'FastAPI', 'SQL'],
    repo: 'https://github.com/gabriellopeslemos/mulherViva',
    shot: 'mulherviva-1.jpg',
  },
  {
    name: 'De Felice Lab Website',
    art: 'flask',
    year: '2026',
    desc: "Bilingual (EN/PT) site for a Queen's University research lab, with ORCID-powered publications, built to WCAG 2.1 AA.",
    tags: ['HTML', 'CSS', 'JavaScript', 'i18n'],
    shot: 'defelice-1.jpg',
    repo: 'https://github.com/gabriellopeslemos/deFeliceLab',
  },
  {
    name: 'Zombie Train',
    art: 'train',
    year: '2026',
    desc: 'A 3D FPS survival game in a post-apocalyptic world, defended from a moving train.',
    tags: ['Godot', 'GDScript', 'Blender'],
    isPrivate: true,
    shot: 'zombietrain-1.jpg',
  },
  {
    name: 'Security Log Analyzer',
    art: 'shield',
    year: '2025',
    desc: 'Detects SSH brute-force patterns by IP, with severity classification and cooldowns to prevent alert fatigue.',
    tags: ['Python', 'Security'],
    repo: 'https://github.com/gabriellopeslemos/logAnalyzer',
    shot: 'loganalyzer-1.jpg',
  },
  {
    name: 'UniversitarIA',
    art: 'academic',
    year: '2025',
    desc: 'A smart academic planner for university students.',
    tags: ['React', 'Python', 'Supabase'],
    isPrivate: true,
  },
  {
    name: 'Build-a-Sentence',
    art: 'book',
    year: '2025',
    desc: 'TOEFL "Build a Sentence" practice website for exam preparation.',
    tags: ['TypeScript', 'React'],
    repo: 'https://github.com/gabriellopeslemos/buildSentence',
    live: 'https://build-sentence.vercel.app/',
    shot: 'buildsentence-1.jpg',
  },
]

export type Mission = {
  company: string
  role: T
  period: T
  place: string
  active?: boolean
  bullets: T[]
}

export const missions: Mission[] = [
  {
    company: 'Icatu Seguros',
    role: 'Software Engineer Intern, Cyber Defense',
    period: 'Mar 2025 – Present',
    place: 'Rio de Janeiro, BR',
    active: true,
    bullets: [
      'Built a vulnerability remediation platform (FastAPI, React, TypeScript) that matches scanner findings with patch data via CVEs, surfacing a deployable patch for 84% of 3,300+ vulnerable hosts.',
      'Automated security compliance checks on IT tickets across 6 security platforms: from up to 3 business days to under 10 seconds.',
      'Took an employee evaluation platform (Flask, React) from idea to production in 3 months, with hierarchy-based access on Entra ID SSO and Playwright tests in CI/CD.',
      'Co-built an ITAM platform mapping 1,275 servers and 357 systems, and designed its versioned REST API (scoped API keys, cursor pagination, OpenAPI).',
      'Co-built an LLM incident-triage agent (Python, Gemini) via SOAR that handles ~400 incidents a month and removes confirmed phishing automatically.',
    ],
  },
  {
    company: 'Serede',
    role: 'IT Support Assistant',
    period: 'Jun 2023 – Mar 2025',
    place: 'Rio de Janeiro, BR',
    bullets: [
      'L1/L2 support for ~5,000 employees nationwide, owning incidents from troubleshooting to root cause.',
      'Helped plan a domain migration of ~2,000 machines and maintained standardized Windows images.',
      'Bridged cloud engineers and internal teams during the on-prem to AWS migration.',
    ],
  },
  {
    company: 'Unicesumar',
    role: 'Technologist Degree, Systems Analysis and Development',
    period: 'Aug 2023 – May 2026',
    place: 'GPA 3.6 / 4.0',
    bullets: [],
  },
]

export const stats: { value: string; label: T }[] = [
  { value: '3,300+', label: 'vulnerable hosts triaged for patching' },
  { value: '<10s', label: 'compliance checks, down from 3 days' },
  { value: '~400', label: 'security incidents triaged by AI / month' },
  { value: '1,275', label: 'servers mapped to their owners' },
]

export const skills: { group: T; items: string[] }[] = [
  {
    group: 'Languages & AI',
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Bash', 'HTML/CSS', 'Gemini', 'RAG'],
  },
  {
    group: 'Back end',
    items: ['FastAPI', 'Flask', 'SQLAlchemy', 'Alembic', 'REST / OpenAPI', 'Pandas', 'pytest'],
  },
  {
    group: 'Front end',
    items: ['React', 'Vite', 'TanStack Query', 'Tailwind CSS', 'Astro', 'Playwright'],
  },
  {
    group: 'Cloud & DevOps',
    items: ['Azure DevOps', 'Git', 'CI/CD', 'Linux', 'Nginx', 'Gunicorn', 'AWS'],
  },
  {
    group: 'Security & Auth',
    items: ['Entra ID SSO', 'OAuth 2.0 / OIDC', 'JWT', 'RBAC', 'SAST', 'SOAR'],
  },
  {
    group: 'Extras',
    items: ['AWS Cloud Practitioner', 'Portuguese (native)', 'English (C2)'],
  },
]
