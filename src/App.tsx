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
  MapPin,
  ShieldCheck,
  TrainFront,
} from 'lucide-react'
import Scene from './components/Scene'
import { AwsIcon, BrandIcon, GithubIcon, LinkedinIcon, stack } from './components/Icons'
import { links, missions, projects, skills, stats, ui, type Lang, type Project } from './content'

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

function Loading({ lang, onDone }: { lang: Lang; onDone: () => void }) {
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
        <p className="tip">{tip[lang]}</p>
        <p className="skip">{ui.loading.skip[lang]}</p>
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
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('lang')
    if (saved === 'en' || saved === 'pt') return saved
    return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
  })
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
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  }, [lang])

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
  }, [lang])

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
      {loading && <Loading lang={lang} onDone={finishLoading} />}

      <header className={`topbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#about" className="logo" aria-label="Gabriel Lopes Lemos">
          GL
        </a>
        <nav aria-label="Main">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>
              {label[lang]}
            </a>
          ))}
        </nav>
        <div className="top-actions">
          <div className="lang" role="group" aria-label="Language">
            <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')} aria-pressed={lang === 'en'}>
              EN
            </button>
            <button className={lang === 'pt' ? 'on' : ''} onClick={() => setLang('pt')} aria-pressed={lang === 'pt'}>
              PT
            </button>
          </div>
          <a href="#contact" className="btn-outline small talk">
            {ui.nav.talk[lang]} <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      <main>
        <section id="about" className="hero">
          <Scene />
          <div className="hero-content">
            <h1 className="name">
              <span>Gabriel</span>
              <span>Lopes Lemos</span>
            </h1>
            <p className="role">{ui.hero.role[lang]}</p>
            <p className="tagline">
              {ui.hero.tagline[lang]} <span className="pink">//</span>
            </p>
            <p className="location">
              <MapPin size={16} /> {ui.hero.location[lang]}
            </p>
            <div className="cta">
              <a href="#projects" className="btn-primary">
                {ui.hero.explore[lang]} <ArrowRight size={18} />
              </a>
              <a href={links.cv} className="btn-outline" download>
                {ui.hero.cv[lang]} <Download size={18} />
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
                <span className="pink">/</span> {ui.stack.title[lang]}
              </strong>
              <small>{ui.stack.sub[lang]}</small>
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
            <SectionTitle title={ui.projects.title[lang]} sub={ui.projects.sub[lang]} />
            <a href={links.github} target="_blank" rel="noreferrer" className="link-pink">
              {ui.projects.all[lang]} <ArrowRight size={16} />
            </a>
          </div>
          <div className="cards">
            {projects.map((p) => {
              const Icon = artIcon[p.art]
              const href = p.live ?? p.repo
              return (
                <article key={p.name} className={`card reveal ${artTheme[p.art]}`}>
                  <div className="card-art">
                    <div className="grid" />
                    <Icon className="art-icon" strokeWidth={1.4} />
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
                    <p>{p.desc[lang]}</p>
                    <div className="tags">
                      {p.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <div className="card-links">
                      {p.repo && (
                        <a href={p.repo} target="_blank" rel="noreferrer">
                          <GithubIcon size={16} /> {ui.projects.code[lang]}
                        </a>
                      )}
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noreferrer">
                          <ArrowUpRight size={16} /> {ui.projects.live[lang]}
                        </a>
                      )}
                      {p.isPrivate && (
                        <span className="muted">
                          <Lock size={14} /> {ui.projects.private[lang]}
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
            <SectionTitle title={ui.missions.title[lang]} sub={ui.missions.sub[lang]} />
          </div>
          <div className="missions">
            {missions.map((m) => (
              <article key={m.company} className={`mission reveal ${m.active ? 'is-active' : ''}`}>
                <div className="mission-head">
                  <div>
                    <h3>{m.company}</h3>
                    <p className="mission-role">{m.role[lang]}</p>
                  </div>
                  <div className="mission-meta">
                    <span className={`badge ${m.active ? 'badge-live' : ''}`}>
                      {m.active ? ui.missions.active[lang] : ui.missions.passed[lang]}
                    </span>
                    <small>
                      {m.period[lang]} · {m.place}
                    </small>
                  </div>
                </div>
                {m.bullets.length > 0 && (
                  <ul>
                    {m.bullets.map((b, i) => (
                      <li key={i}>{b[lang]}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <div className="reveal">
            <SectionTitle title={ui.stats.title[lang]} sub={ui.stats.sub[lang]} />
          </div>
          <div className="stats">
            {stats.map((s) => (
              <div key={s.value} className="stat reveal">
                <strong>{s.value}</strong>
                <span>{s.label[lang]}</span>
              </div>
            ))}
          </div>
          <div className="reveal" style={{ marginTop: '4rem' }}>
            <SectionTitle title={ui.skills.title[lang]} sub={ui.skills.sub[lang]} />
          </div>
          <div className="skills">
            {skills.map((g) => (
              <div key={g.group.en} className="skill-group reveal">
                <h3>{g.group[lang]}</h3>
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
            <SectionTitle title={ui.contact.title[lang]} sub={ui.contact.sub[lang]} />
            <div className="cta">
              <a href={`mailto:${links.email}`} className="btn-primary">
                <Mail size={18} /> {links.email}
              </a>
              <button className="btn-outline" onClick={copyEmail}>
                {copied ? <Check size={18} /> : <Copy size={18} />} {copied ? ui.contact.copied[lang] : ui.contact.copy[lang]}
              </button>
            </div>
          </div>
          <div className="phone reveal" aria-label={ui.contact.contacts[lang]}>
            <div className="phone-notch" />
            <div className="phone-screen">
              <div className="phone-status">
                <span>21:47</span>
                <span>▮▮▮ 5G</span>
              </div>
              <p className="phone-title">{ui.contact.contacts[lang]}</p>
              <a className="contact-row" href={`mailto:${links.email}`}>
                <span className="avatar a1">
                  <Mail size={18} />
                </span>
                <span>
                  <strong>{ui.contact.email[lang]}</strong>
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
          © {new Date().getFullYear()} Gabriel Lopes Lemos · {ui.footer.made[lang]}
        </p>
      </footer>
    </>
  )
}
