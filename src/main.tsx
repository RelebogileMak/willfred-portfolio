import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, BriefcaseBusiness, Code2, ExternalLink, Eye, Mail, Menu, Moon, Sun, X } from 'lucide-react'
import type { Project } from './types'
import './styles.css'

type Theme = 'light' | 'dark'

/**
 * Single source of truth for contact details, so they never drift apart again.
 * TODO: point LinkedIn at Willfred's actual profile - it currently resolves to
 * the platform homepage rather than his account.
 */
const contact = {
  email: 'user99.wilfred@gmail.com',
  github: 'https://github.com/RelebogileMak',
  linkedin: 'https://www.linkedin.com/',
}

// Flip to true once public/resume.pdf exists; both Resume links reappear.
const hasResume = false

const projects: Project[] = [
  {
    number: '01',
    title: 'A useful product, in progress',
    description: 'A full-stack project with a clear problem, considered interface, and a backend that earns its place.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    tone: 'lime',
    preview: 'A product concept focused on making a useful task feel clear from the first interaction through to the data behind it.',
    details: ['A focused, responsive interface', 'A Node.js API backed by PostgreSQL', 'A complete product flow, from input to result'],
  },
  {
    number: '02',
    title: 'A service that scales cleanly',
    description: 'A Java and Spring Boot build focused on dependable APIs, thoughtful data modeling, and maintainable structure.',
    tags: ['Java', 'Spring Boot', 'Docker'],
    tone: 'violet',
    preview: 'A backend-first case study exploring dependable service boundaries and a clean path from API design to delivery.',
    details: ['REST API design with Spring Boot', 'Thoughtful relational data modeling', 'A container-ready development setup'],
  },
  {
    number: '03',
    title: 'The next case study',
    description: 'This space is reserved for the project that best shows how I think, build, and improve through iteration.',
    tags: ['Case study', 'Coming soon'],
    tone: 'coral',
    preview: 'A space for the next project: a real problem, a considered approach, and the lessons learned along the way.',
    details: ['The problem and intended audience', 'Design and implementation decisions', 'What changed through testing and iteration'],
  },
]

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#github', label: 'GitHub' },
  { href: '#contact', label: 'Contact' },
]

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = window.localStorage.getItem('willfred-theme')
    return savedTheme === 'dark' ? 'dark' : 'light'
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const projectDialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('willfred-theme', theme)
  }, [theme])

  useEffect(() => {
    const dialog = projectDialogRef.current
    if (!dialog) return

    if (selectedProject && !dialog.open) {
      dialog.showModal()
    } else if (!selectedProject && dialog.open) {
      dialog.close()
    }
  }, [selectedProject])

  const toggleTheme = () => setTheme((current) => (current === 'light' ? 'dark' : 'light'))

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>

      <aside className="side-rail">
        <a className="monogram" href="#top" aria-label="Back to the top">WM</a>
        <div className="rail-copy">
          <span className="rail-line" />
          <span>FULL-STACK<br />DEVELOPER</span>
        </div>
        <div className="rail-socials" aria-label="Social links">
          <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Code2 size={17} strokeWidth={1.8} /></a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><BriefcaseBusiness size={17} strokeWidth={1.8} /></a>
          <a href={`mailto:${contact.email}`} aria-label="Email"><Mail size={17} strokeWidth={1.8} /></a>
        </div>
      </aside>

      <header className="topbar" id="top">
        <a className="mobile-brand" href="#top">WM<span>.</span></a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
          <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
        </button>
        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} id="site-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
          ))}
          {hasResume && <a href="/resume.pdf" className="resume-link">Resume <ArrowUpRight size={15} /></a>}
        </nav>
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
          {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
        </button>
      </header>

      <main id="main-content">
        <section className="hero section-pad" aria-labelledby="hero-title">
          <div className="hero-meta reveal-up">
            <span className="eyebrow">01 / INTRODUCTION</span>
            <span className="location">Based anywhere good work happens</span>
          </div>
          <figure className="hero-portrait reveal-up delay-1">
            <picture>
              <source
                type="image/webp"
                srcSet="/willfred-profile-400.webp 400w, /willfred-profile-800.webp 800w"
                sizes="(max-width: 760px) 25rem, 21rem"
              />
              <img
                src="/willfred-profile-800.jpg"
                srcSet="/willfred-profile-400.jpg 400w, /willfred-profile-800.jpg 800w"
                sizes="(max-width: 760px) 25rem, 21rem"
                width={800}
                height={1067}
                alt="Portrait of Willfred Makgato wearing a suit"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          </figure>
          <div className="hero-content reveal-up delay-1">
            <p className="hero-kicker">Hello, I am</p>
            <h1 id="hero-title">Willfred<br /><em>Makgato</em><span className="accent-dot">.</span></h1>
            <p className="hero-summary">A full-stack developer building clear, useful products from the first interface to the final API.</p>
            <a className="text-link" href="#work">See selected work <ArrowUpRight size={18} /></a>
          </div>
          <div className="hero-mark" aria-hidden="true">WM</div>
          <div className="scroll-note"><span className="scroll-line" /> Scroll to explore</div>
        </section>

        <section className="about section-pad section-rule" id="about" aria-labelledby="about-title">
          <div className="section-intro">
            <span className="eyebrow">02 / ABOUT</span>
            <span className="section-index">A little context</span>
          </div>
          <div className="about-layout">
            <h2 id="about-title">I like the space<br />between <span>ideas</span><br />and working software.</h2>
            <div className="about-copy">
              <p>I am an open-minded full-stack developer interested in the whole shape of a product: the details people see, the systems they do not, and the decisions that connect the two.</p>
              <p>My toolkit spans modern frontend work, backend services, relational data, and containerized delivery. I am currently building new projects that show how I solve real problems, not just how many technologies I can list.</p>
              <a className="text-link" href="#contact">Let&apos;s connect <ArrowUpRight size={18} /></a>
            </div>
          </div>
        </section>

        <section className="work section-pad section-rule" id="work" aria-labelledby="work-title">
          <div className="section-intro">
            <span className="eyebrow">03 / SELECTED WORK</span>
            <span className="section-index">Built with intent</span>
          </div>
          <div className="section-heading-row">
            <h2 id="work-title">Projects in<br /><span>progress.</span></h2>
            <p className="section-note">A growing collection of full-stack experiments and products. Each project will become a case study with the problem, process, and result in view.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={`project-visual ${project.tone}`}>
                  <span className="project-number">{project.number}</span>
                  <div className="visual-window" aria-hidden="true">
                    <span className="window-bar"><i /><i /><i /></span>
                    <span className="visual-line wide" /><span className="visual-line medium" /><span className="visual-line short" />
                    <span className="visual-block" />
                  </div>
                </div>
                <div className="project-info">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <div className="project-footer">
                    <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <button className="project-preview-button" type="button" onClick={() => setSelectedProject(project)} aria-label={`Quick view: ${project.title}`}>
                      <Eye size={16} />
                      <span>Quick view</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <dialog
            className="project-dialog"
            ref={projectDialogRef}
            aria-labelledby="project-dialog-title"
            onClose={() => setSelectedProject(null)}
          >
            {selectedProject && (
              <div className="project-dialog-content">
                <div className={`project-dialog-visual ${selectedProject.tone}`}>
                  <div className="project-dialog-topline">
                    <span className="eyebrow">PROJECT {selectedProject.number} / QUICK VIEW</span>
                    <button className="project-dialog-close" type="button" onClick={() => projectDialogRef.current?.close()} aria-label="Close project preview">
                      <X size={19} />
                    </button>
                  </div>
                  <div className="project-dialog-window" aria-hidden="true">
                    <span className="window-bar"><i /><i /><i /></span>
                    <span className="visual-line wide" /><span className="visual-line medium" /><span className="visual-line short" />
                    <span className="visual-block" />
                  </div>
                </div>
                <div className="project-dialog-info">
                  <div className="project-dialog-heading">
                    <div>
                      <span className="eyebrow">IN PROGRESS</span>
                      <h2 id="project-dialog-title">{selectedProject.title}</h2>
                    </div>
                    <div className="tag-list">{selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  </div>
                  <p className="project-dialog-preview">{selectedProject.preview}</p>
                  <div className="project-dialog-details">
                    <span className="eyebrow">WHAT TO EXPECT</span>
                    <ul>
                      {selectedProject.details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  </div>
                  {selectedProject.link && (
                    <a className="text-link" href={selectedProject.link} target="_blank" rel="noreferrer">
                      View live project <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
            )}
          </dialog>
        </section>

        <section className="github section-pad section-rule" id="github" aria-labelledby="github-title">
          <div className="section-intro">
            <span className="eyebrow">04 / GITHUB</span>
            <span className="section-index">A year of work, at a glance</span>
          </div>
          <div className="github-layout">
            <div>
              <h2 id="github-title">My GitHub<br /><span>contributions.</span></h2>
              <p className="section-note">A snapshot of my recent activity, projects, and steady progress on GitHub.</p>
              <a className="text-link" href={contact.github} target="_blank" rel="noreferrer">Visit my profile <ArrowUpRight size={18} /></a>
            </div>
            <div className="github-panel">
              <div className="github-panel-head"><span>RelebogileMak / contributions</span><a href={contact.github} target="_blank" rel="noreferrer">View on GitHub <ArrowUpRight size={13} /></a></div>
              <div className="github-chart-scroll">
                <img
                  className="github-chart"
                  src="https://ghchart.rshah.org/RelebogileMak"
                  alt="GitHub contribution chart for RelebogileMak over the past year"
                  width="663"
                  height="104"
                  loading="lazy"
                />
              </div>
              <p className="github-panel-foot">Contribution activity updates from GitHub.</p>
            </div>
          </div>
        </section>

        <section className="contact section-pad section-rule" id="contact" aria-labelledby="contact-title">
          <div className="section-intro">
            <span className="eyebrow">05 / CONTACT</span>
            <span className="section-index">Open to what is next</span>
          </div>
          <div className="contact-layout">
            <h2 id="contact-title">Have a good<br /><span>project?</span><br />Let&apos;s talk.</h2>
            <div className="contact-side">
              <p>Whether you have a role, an idea, or a thoughtful question, I would be glad to hear from you.</p>
              <a className="contact-email" href={`mailto:${contact.email}`}>{contact.email} <ArrowUpRight size={22} /></a>
              <div className="contact-links">
                <a href={contact.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={16} /> LinkedIn</a>
                <a href={contact.github} target="_blank" rel="noreferrer"><Code2 size={16} /> GitHub</a>
                {hasResume && <a href="/resume.pdf"><ArrowUpRight size={16} /> Resume</a>}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-pad">
        <span>Willfred Makgato</span>
        <span>Built with care and a little curiosity.</span>
        <a href="#top" aria-label="Back to top">Back to top <ArrowUpRight size={15} /></a>
      </footer>
    </div>
  )
}

export default App

createRoot(document.getElementById('root')!).render(<App />)
