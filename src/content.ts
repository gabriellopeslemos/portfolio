// All site copy lives here. Edit this file to update projects, experience and skills.

export type Lang = 'en' | 'pt'
type T = Record<Lang, string>

export const links = {
  email: 'gabrielllemos96@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gabriel-lopes-lemos',
  github: 'https://github.com/gabriellopeslemos',
  cv: `${import.meta.env.BASE_URL}Gabriel_Lemos_Resume.pdf`,
}

export const ui = {
  nav: {
    about: { en: 'About', pt: 'Sobre' },
    projects: { en: 'Projects', pt: 'Projetos' },
    missions: { en: 'Experience', pt: 'Experiência' },
    skills: { en: 'Skills', pt: 'Skills' },
    contact: { en: 'Contact', pt: 'Contato' },
    talk: { en: "Let's Talk", pt: 'Vamos conversar' },
  },
  hero: {
    role: { en: 'Software Developer', pt: 'Desenvolvedor de Software' },
    tagline: {
      en: 'Building scalable solutions, one line of code at a time.',
      pt: 'Construindo soluções escaláveis, uma linha de código por vez.',
    },
    location: {
      en: 'Rio de Janeiro, Brazil · open to relocation',
      pt: 'Rio de Janeiro, Brasil · aberto a realocação',
    },
    explore: { en: 'Explore my projects', pt: 'Ver meus projetos' },
    cv: { en: 'Download CV', pt: 'Baixar CV' },
  },
  stack: {
    title: { en: 'Tech stack', pt: 'Tech stack' },
    sub: { en: 'Technologies I work with', pt: 'Tecnologias que eu uso' },
  },
  projects: {
    title: { en: 'Featured Projects', pt: 'Projetos em Destaque' },
    sub: {
      en: 'A selection of projects that showcase my skills and passion for development.',
      pt: 'Uma seleção de projetos que mostram minhas skills e minha paixão por desenvolvimento.',
    },
    all: { en: 'View all on GitHub', pt: 'Ver tudo no GitHub' },
    code: { en: 'Code', pt: 'Código' },
    live: { en: 'Live', pt: 'Online' },
    private: { en: 'Private repo', pt: 'Repo privado' },
  },
  missions: {
    title: { en: 'Missions', pt: 'Missões' },
    sub: {
      en: 'Where I have been working and what I shipped there.',
      pt: 'Onde eu trabalhei e o que entreguei por lá.',
    },
    active: { en: 'Mission active', pt: 'Missão ativa' },
    passed: { en: 'Mission passed', pt: 'Missão cumprida' },
  },
  stats: {
    title: { en: 'Stats', pt: 'Stats' },
    sub: { en: 'Numbers from real production work.', pt: 'Números de trabalho real em produção.' },
  },
  skills: {
    title: { en: 'Arsenal', pt: 'Arsenal' },
    sub: { en: 'Skills I bring to every job.', pt: 'Skills que levo para cada trabalho.' },
  },
  contact: {
    title: { en: "Let's Talk", pt: 'Vamos Conversar' },
    sub: {
      en: 'Got a job, a project or just want to say hi? My phone is always on.',
      pt: 'Tem uma vaga, um projeto ou só quer dar um oi? Meu celular está sempre ligado.',
    },
    contacts: { en: 'Contacts', pt: 'Contatos' },
    email: { en: 'Email', pt: 'E-mail' },
    copy: { en: 'Copy email', pt: 'Copiar e-mail' },
    copied: { en: 'Copied!', pt: 'Copiado!' },
  },
  loading: {
    tips: [
      {
        en: 'Tip: every project card links to its source code.',
        pt: 'Dica: cada card de projeto leva ao código-fonte.',
      },
      {
        en: 'Tip: you can switch between English and Portuguese at the top.',
        pt: 'Dica: dá para trocar entre inglês e português lá em cima.',
      },
      {
        en: 'Tip: the CV is one click away. No cheat code needed.',
        pt: 'Dica: o CV está a um clique. Nenhum cheat code necessário.',
      },
    ] as T[],
    skip: { en: 'Click to skip', pt: 'Clique para pular' },
  },
  footer: {
    made: { en: 'Built with React, TypeScript and a lot of sunsets.', pt: 'Feito com React, TypeScript e muito pôr do sol.' },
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
  year: string
}

export const projects: Project[] = [
  {
    name: 'Medical Scheduling System',
    art: 'calendar',
    year: '2026',
    desc: {
      en: 'Scheduling app for a medical practice: slot generation, double-booking prevented at the database level, reminders and LGPD-aware patient data.',
      pt: 'App de agendamento para uma clínica: geração de horários, double-booking barrado no banco, lembretes e dados de pacientes pensados para a LGPD.',
    },
    tags: ['React', 'FastAPI', 'SQL'],
    repo: 'https://github.com/gabriellopeslemos/mulherViva',
  },
  {
    name: 'De Felice Lab Website',
    art: 'flask',
    year: '2026',
    desc: {
      en: "Bilingual (EN/PT) site for a Queen's University research lab, with ORCID-powered publications, built to WCAG 2.1 AA.",
      pt: "Site bilíngue (EN/PT) de um laboratório da Queen's University, com publicações via API do ORCID, feito no padrão WCAG 2.1 AA.",
    },
    tags: ['Astro', 'TypeScript', 'i18n'],
    repo: 'https://github.com/gabriellopeslemos/deFeliceLab',
  },
  {
    name: 'Zombie Train',
    art: 'train',
    year: '2026',
    desc: {
      en: 'A 3D FPS survival game in a post-apocalyptic world, defended from a moving train.',
      pt: 'Um FPS 3D de sobrevivência num mundo pós-apocalíptico, defendido de cima de um trem em movimento.',
    },
    tags: ['Godot', 'GDScript', 'Blender'],
    isPrivate: true,
  },
  {
    name: 'Security Log Analyzer',
    art: 'shield',
    year: '2025',
    desc: {
      en: 'Detects SSH brute-force patterns by IP, with severity classification and cooldowns to prevent alert fatigue.',
      pt: 'Detecta padrões de brute force em SSH por IP, com classificação de severidade e cooldown para evitar fadiga de alertas.',
    },
    tags: ['Python', 'Security'],
    repo: 'https://github.com/gabriellopeslemos/logAnalyzer',
  },
  {
    name: 'UniversitarIA',
    art: 'academic',
    year: '2025',
    desc: {
      en: 'A smart academic planner for university students.',
      pt: 'Um planner acadêmico inteligente para estudantes universitários.',
    },
    tags: ['React', 'Python', 'Supabase'],
    isPrivate: true,
  },
  {
    name: 'Build-a-Sentence',
    art: 'book',
    year: '2025',
    desc: {
      en: 'TOEFL "Build a Sentence" practice website for exam preparation.',
      pt: 'Site para praticar o "Build a Sentence" do TOEFL.',
    },
    tags: ['TypeScript', 'React'],
    repo: 'https://github.com/gabriellopeslemos/buildSentence',
    live: 'https://build-sentence.vercel.app/',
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
    role: { en: 'Software Engineer Intern, Cyber Defense', pt: 'Estagiário de Engenharia de Software, Cyber Defense' },
    period: { en: 'Mar 2025 – Present', pt: 'Mar 2025 – Atual' },
    place: 'Rio de Janeiro, BR',
    active: true,
    bullets: [
      {
        en: 'Built a vulnerability remediation platform (FastAPI, React, TypeScript) that matches scanner findings with patch data via CVEs, surfacing a deployable patch for 84% of 3,300+ vulnerable hosts.',
        pt: 'Criei uma plataforma de remediação de vulnerabilidades (FastAPI, React, TypeScript) que cruza achados de scanners com dados de patches via CVE, achando um patch aplicável para 84% de mais de 3.300 hosts vulneráveis.',
      },
      {
        en: 'Automated security compliance checks on IT tickets across 6 security platforms: from up to 3 business days to under 10 seconds.',
        pt: 'Automatizei checagens de compliance de segurança em chamados de TI integrando 6 plataformas: de até 3 dias úteis para menos de 10 segundos.',
      },
      {
        en: 'Took an employee evaluation platform (Flask, React) from idea to production in 3 months, with hierarchy-based access on Entra ID SSO and Playwright tests in CI/CD.',
        pt: 'Levei uma plataforma de avaliação de funcionários (Flask, React) da ideia à produção em 3 meses, com acesso por hierarquia sobre SSO do Entra ID e testes Playwright no CI/CD.',
      },
      {
        en: 'Co-built an ITAM platform mapping 1,275 servers and 357 systems, and designed its versioned REST API (scoped API keys, cursor pagination, OpenAPI).',
        pt: 'Co-criei uma plataforma de ITAM que mapeia 1.275 servidores e 357 sistemas, e desenhei sua API REST versionada (API keys com escopo, paginação por cursor, OpenAPI).',
      },
      {
        en: 'Co-built an LLM incident-triage agent (Python, Gemini) via SOAR that handles ~400 incidents a month and removes confirmed phishing automatically.',
        pt: 'Co-criei um agente de triagem de incidentes com LLM (Python, Gemini) via SOAR que analisa ~400 incidentes por mês e remove phishing confirmado sozinho.',
      },
    ],
  },
  {
    company: 'Serede',
    role: { en: 'IT Support Assistant', pt: 'Assistente de Suporte de TI' },
    period: { en: 'Jun 2023 – Mar 2025', pt: 'Jun 2023 – Mar 2025' },
    place: 'Rio de Janeiro, BR',
    bullets: [
      {
        en: 'L1/L2 support for ~5,000 employees nationwide, owning incidents from troubleshooting to root cause.',
        pt: 'Suporte N1/N2 para ~5.000 funcionários no país todo, do troubleshooting à causa raiz.',
      },
      {
        en: 'Helped plan a domain migration of ~2,000 machines and maintained standardized Windows images.',
        pt: 'Ajudei a planejar a migração de domínio de ~2.000 máquinas e mantive imagens padrão de Windows.',
      },
      {
        en: 'Bridged cloud engineers and internal teams during the on-prem to AWS migration.',
        pt: 'Fiz a ponte entre engenheiros de cloud e times internos na migração do on-premises para a AWS.',
      },
    ],
  },
  {
    company: 'Unicesumar',
    role: { en: 'Technologist Degree, Systems Analysis and Development', pt: 'Tecnólogo em Análise e Desenvolvimento de Sistemas' },
    period: { en: 'Aug 2023 – May 2026', pt: 'Ago 2023 – Mai 2026' },
    place: 'GPA 3.6 / 4.0',
    bullets: [],
  },
]

export const stats: { value: string; label: T }[] = [
  { value: '3,300+', label: { en: 'vulnerable hosts triaged for patching', pt: 'hosts vulneráveis triados para patch' } },
  { value: '<10s', label: { en: 'compliance checks, down from 3 days', pt: 'checagens de compliance, antes 3 dias' } },
  { value: '~400', label: { en: 'security incidents triaged by AI / month', pt: 'incidentes triados por IA / mês' } },
  { value: '1,275', label: { en: 'servers mapped to their owners', pt: 'servidores mapeados aos donos' } },
]

export const skills: { group: T; items: string[] }[] = [
  {
    group: { en: 'Languages & AI', pt: 'Linguagens & IA' },
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Bash', 'HTML/CSS', 'Gemini', 'RAG'],
  },
  {
    group: { en: 'Back end', pt: 'Back end' },
    items: ['FastAPI', 'Flask', 'SQLAlchemy', 'Alembic', 'REST / OpenAPI', 'Pandas', 'pytest'],
  },
  {
    group: { en: 'Front end', pt: 'Front end' },
    items: ['React', 'Vite', 'TanStack Query', 'Tailwind CSS', 'Astro', 'Playwright'],
  },
  {
    group: { en: 'Cloud & DevOps', pt: 'Cloud & DevOps' },
    items: ['Azure DevOps', 'Git', 'CI/CD', 'Linux', 'Nginx', 'Gunicorn', 'AWS'],
  },
  {
    group: { en: 'Security & Auth', pt: 'Segurança & Auth' },
    items: ['Entra ID SSO', 'OAuth 2.0 / OIDC', 'JWT', 'RBAC', 'SAST', 'SOAR'],
  },
  {
    group: { en: 'Extras', pt: 'Extras' },
    items: ['AWS Cloud Practitioner', 'Portuguese (native)', 'English (C2)'],
  },
]
