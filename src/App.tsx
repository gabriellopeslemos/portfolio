import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarCheck,
  Check,
  Copy,
  Download,
  FlaskConical,
  GraduationCap,
  Lock,
  Mail,
  ShieldCheck,
  TrainFront,
} from 'lucide-react'
import Scene from './components/Scene'
import { AwsIcon, BrandIcon, GithubIcon, LinkedinIcon, stack } from './components/Icons'
import { links, missions, projects, skills, stats, ui, type Project } from './content'

const artIcon: Record<Project['art'], typeof ShieldCheck> = {
  shield: ShieldCheck,
  calendar: CalendarCheck,
  train: TrainFront,
  flask: FlaskConical,
  academic: GraduationCap,
  book: BookOpen,
}

const artTheme: Record<Project['art'], string> = {
  shield: 'theme-cyan',
  calendar: 'theme-violet',
  train: 'theme-sunset',
  flask: 'theme-teal',
  academic: 'theme-pink',
  book: 'theme-gold',
}

function Loading({ onDone }: { onDone: () => void }) {
  const [tip] = useState(() => ui.loading.tips[Math.floor(Math.random() * ui.loading.tips.length)])
  useEffect(() => {
    const t = setTimeout(onDone, 2200)
    return () => clearTimeout(t)
  }, [onDone])
  return (
    <div className="loading" onClick={onDone} role="presentation">
      <div className="loading-inner">
        <div className="logo-big">GL</div>
        <div className="loading-bar">
          <span />
        </div>
        <p className="tip">{tip}</p>
        <p className="skip">{ui.loading.skip}</p>
      </div>
    </div>
  )
}

function SectionTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="section-title">
      <h2>
        <span className="slash">/</span>
        {title}
      </h2>
      {sub && <p>{sub}</p>}
    </div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(() => !sessionStorage.getItem('seen-intro'))
  const [active, setActive] = useState('about')
  const [copied, setCopied] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = ['about', 'projects', 'missions', 'skills', 'contact']
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const finishLoading = () => {
    sessionStorage.setItem('seen-intro', '1')
    setLoading(false)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${links.email}`
    }
  }

  const nav = [
    ['about', ui.nav.about],
    ['projects', ui.nav.projects],
    ['missions', ui.nav.missions],
    ['skills', ui.nav.skills],
    ['contact', ui.nav.contact],
  ] as const

  return (
    <>
      {loading && <Loading onDone={finishLoading} />}

      <header className={`topbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#about" className="logo" aria-label="Gabriel Lemos">
          GL
        </a>
        <nav aria-label="Main">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>
              {label}
            </a>
          ))}
        </nav>
        <div className="top-actions">
          <a href="#contact" className="btn-outline small talk">
            {ui.nav.talk} <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      <main>
        <section id="about" className="hero">
          <Scene />
          <div className="hero-content">
            <h1 className="name">
              Gabriel Lemos
            </h1>
            <p className="role">{ui.hero.role}</p>
            <p className="tagline">
              {ui.hero.tagline} <span className="pink">//</span>
            </p>
            <div className="cta">
              <a href="#projects" className="btn-primary">
                {ui.hero.explore} <ArrowRight size={18} />
              </a>
              <a href={links.cv} className="btn-outline" download>
                {ui.hero.cv} <Download size={18} />
              </a>
            </div>
            <div className="socials">
              <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <GithubIcon />
              </a>
              <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <LinkedinIcon />
              </a>
              <a href={`mailto:${links.email}`} aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div className="stack-bar reveal">
            <div className="stack-label">
              <strong>
                <span className="pink">/</span> {ui.stack.title}
              </strong>
              <small>{ui.stack.sub}</small>
            </div>
            <ul className="stack-icons">
              {stack.map((s) => (
                <li key={s.label} title={s.label}>
                  {s.icon === 'aws' ? <AwsIcon size={30} /> : <BrandIcon icon={s.icon} size={36} />}
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <a href="#projects" className="scroll-down" aria-label="Scroll down">
            <ArrowDown size={18} />
          </a>
        </section>

        <section id="projects" className="section">
          <div className="projects-head reveal">
            <SectionTitle title={ui.projects.title} sub={ui.projects.sub} />
            <a href={links.github} target="_blank" rel="noreferrer" className="link-pink">
              {ui.projects.all} <ArrowRight size={16} />
            </a>
          </div>
          <div className="cards">
            {projects.map((p) => {
              const Icon = artIcon[p.art]
              const href = p.live ?? p.repo
              return (
                <article key={p.name} className={`card reveal ${artTheme[p.art]}`}>
                  <div className={`card-art ${p.shot ? 'has-shot' : ''}`}>
                    {p.shot ? (
                      <img
                        className="shot"
                        src={`${import.meta.env.BASE_URL}shots/${p.shot}`}
                        alt={`Screenshot of ${p.name}`}
                        loading="lazy"
                      />
                    ) : (
                      <>
                        <div className="grid" />
                        <Icon className="art-icon" strokeWidth={1.4} />
                      </>
                    )}
                    <span className="year">{p.year}</span>
                  </div>
                  <div className="card-body">
                    <h3>
                      {href ? (
                        <a href={href} target="_blank" rel="noreferrer">
                          {p.name}
                        </a>
                      ) : (
                        p.name
                      )}
                    </h3>
                    <p>{p.desc}</p>
                    <div className="tags">
                      {p.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <div className="card-links">
                      {p.repo && (
                        <a href={p.repo} target="_blank" rel="noreferrer">
                          <GithubIcon size={16} /> {ui.projects.code}
                        </a>
                      )}
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noreferrer">
                          <ArrowUpRight size={16} /> {ui.projects.live}
                        </a>
                      )}
                      {p.isPrivate && (
                        <span className="muted">
                          <Lock size={14} /> {ui.projects.private}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section id="missions" className="section">
          <div className="reveal">
            <SectionTitle title={ui.missions.title} sub={ui.missions.sub} />
          </div>
          <div className="missions">
            {missions.map((m) => (
              <article key={m.company} className={`mission reveal ${m.active ? 'is-active' : ''}`}>
                <div className="mission-head">
                  <div>
                    <h3>{m.company}</h3>
                    <p className="mission-role">{m.role}</p>
                  </div>
                  <div className="mission-meta">
                    <span className={`badge ${m.active ? 'badge-live' : ''}`}>
                      {m.active ? ui.missions.active : ui.missions.passed}
                    </span>
                    <small>
                      {m.period} · {m.place}
                    </small>
                  </div>
                </div>
                {m.bullets.length > 0 && (
                  <ul>
                    {m.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <div className="reveal">
            <SectionTitle title={ui.stats.title} sub={ui.stats.sub} />
          </div>
          <div className="stats">
            {stats.map((s) => (
              <div key={s.value} className="stat reveal">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <div className="reveal" style={{ marginTop: '4rem' }}>
            <SectionTitle title={ui.skills.title} sub={ui.skills.sub} />
          </div>
          <div className="skills">
            {skills.map((g) => (
              <div key={g.group} className="skill-group reveal">
                <h3>{g.group}</h3>
                <div className="tags">
                  {g.items.map((i) => (
                    <span key={i}>{i}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="contact-text reveal">
            <SectionTitle title={ui.contact.title} sub={ui.contact.sub} />
            <div className="cta">
              <a href={`mailto:${links.email}`} className="btn-primary">
                <Mail size={18} /> {links.email}
              </a>
              <button className="btn-outline" onClick={copyEmail}>
                {copied ? <Check size={18} /> : <Copy size={18} />} {copied ? ui.contact.copied : ui.contact.copy}
              </button>
            </div>
          </div>
          <div className="phone reveal" aria-label={ui.contact.contacts}>
            <div className="phone-notch" />
            <div className="phone-screen">
              <div className="phone-status">
                <span>21:47</span>
                <span>▮▮▮ 5G</span>
              </div>
              <p className="phone-title">{ui.contact.contacts}</p>
              <a className="contact-row" href={`mailto:${links.email}`}>
                <span className="avatar a1">
                  <Mail size={18} />
                </span>
                <span>
                  <strong>{ui.contact.email}</strong>
                  <small>{links.email}</small>
                </span>
              </a>
              <a className="contact-row" href={links.linkedin} target="_blank" rel="noreferrer">
                <span className="avatar a2">
                  <LinkedinIcon size={18} />
                </span>
                <span>
                  <strong>LinkedIn</strong>
                  <small>in/gabriel-lopes-lemos</small>
                </span>
              </a>
              <a className="contact-row" href={links.github} target="_blank" rel="noreferrer">
                <span className="avatar a3">
                  <GithubIcon size={18} />
                </span>
                <span>
                  <strong>GitHub</strong>
                  <small>@gabriellopeslemos</small>
                </span>
              </a>
              <a className="contact-row" href={links.cv} download>
                <span className="avatar a4">
                  <Download size={18} />
                </span>
                <span>
                  <strong>CV</strong>
                  <small>Gabriel_Lemos_Resume.pdf</small>
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span className="logo small-logo">GL</span>
        <p>
          © {new Date().getFullYear()} Gabriel Lemos · {ui.footer.made}
        </p>
      </footer>
    </>
  )
}
