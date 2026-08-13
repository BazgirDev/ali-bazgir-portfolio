import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { CrowdCanvas } from '@/components/ui/skiper39'
import './App.css'

type IconName = 'arrow' | 'book' | 'code' | 'github' | 'linkedin' | 'mail'

const navItems = [
  { label: 'About me', path: '/about' },
  { label: 'My projects', path: '/projects' },
  { label: 'Right now', path: '/now' },
  { label: 'Contact me', path: '/contact' },
]

const icons: Record<IconName, ReactNode> = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v17H6.5A2.5 2.5 0 0 0 4 22.5Z" /><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v17h4.5a2.5 2.5 0 0 1 2.5 2.5Z" /></>,
  code: <><path d="m8 9-4 3 4 3M16 9l4 3-4 3" /><path d="m14 5-4 14" /></>,
  github: <path d="M12 2.6a9.4 9.4 0 0 0-3 18.3c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 0 1.6 1 1.6 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.7-1.4-2.3-.3-4.7-1.1-4.7-4.7 0-1 .4-1.9 1-2.6-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 4.9 0c1.8-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.6 0 3.6-2.4 4.4-4.7 4.7.4.3.7 1 .7 2v2.6c0 .3.2.6.7.5A9.4 9.4 0 0 0 12 2.6Z" />,
  linkedin: <><path d="M5.2 9.2V19M5.2 5v.1" /><path d="M10 19v-5.3c0-2.4 1.4-4 3.7-4s3.8 1.6 3.8 4V19M10 9.2V19" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
}

function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return <svg className="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">{icons[name]}</svg>
}

function Brand() {
  return <Link className="brand" to="/" aria-label="Ali Bazgir, home">
    <svg viewBox="0 0 54 54" aria-hidden="true"><rect x="2" y="2" width="50" height="50" rx="17" /><path d="M16 36 25.5 15h3L38 36h-5l-2-5H23l-2 5Zm9-10h4l-2-5.5Z" /></svg>
    <span>Ali Bazgir</span>
  </Link>
}

function Menu() {
  const [open, setOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname])
  useEffect(() => {
    const escape = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    const outside = (event: PointerEvent) => panelRef.current && !panelRef.current.contains(event.target as Node) && setOpen(false)
    window.addEventListener('keydown', escape)
    window.addEventListener('pointerdown', outside)
    return () => { window.removeEventListener('keydown', escape); window.removeEventListener('pointerdown', outside) }
  }, [])

  return <div className={`menu-wrap delayed-reveal ${open ? 'is-open' : ''}`} ref={panelRef}>
    <button className="menu-button clay-button" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen((value) => !value)}>
      <svg viewBox="0 0 32 32" aria-hidden="true"><path className="menu-line line-one" d="M7 10h18" /><path className="menu-line line-two" d="M7 16h18" /><path className="menu-line line-three" d="M7 22h18" /></svg>
    </button>
    <nav className="menu-panel" id="primary-navigation" aria-hidden={!open}>
      <span className="menu-caption">Navigate</span>
      {navItems.map((item, index) => <NavLink key={item.path} to={item.path} tabIndex={open ? 0 : -1} style={{ '--item-index': index } as CSSProperties}>
        <span>{String(index + 1).padStart(2, '0')}</span>{item.label}<Icon name="arrow" size={18} />
      </NavLink>)}
    </nav>
  </div>
}

function Shell({ children }: { children: ReactNode }) {
  const location = useLocation()
  return <div className="site-shell">
    <header className="site-header"><Brand /><Menu /></header>
    <main key={location.pathname} className="page-enter">{children}</main>
  </div>
}

function HomePage() {
  return <section className="home-page">
    <div className="home-grid" aria-hidden="true" />
    <div className="hero-copy delayed-reveal">
      <p className="eyebrow">Junior frontend designer and developer</p>
      <h1>Why should you hire me among all these frontend developers<span className="question-mark" aria-label="question mark">?</span></h1>
      <p className="hero-note">I learn by building, solve what I do not know, and turn ideas into working products.</p>
    </div>
    <div className="crowd-stage" aria-label="Animated crowd illustration"><CrowdCanvas src="/images/peeps/all-peeps.png" rows={15} cols={7} /><div className="crowd-fade" /></div>
    <div className="home-footer delayed-reveal"><span>Based in Iran</span><Link to="/about">Start with my story<Icon name="arrow" size={18} /></Link></div>
  </section>
}

function PageHeading({ index, eyebrow, title, intro }: { index: string; eyebrow: string; title: string; intro: string }) {
  return <div className="page-heading"><span className="page-number">{index}</span><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="page-intro">{intro}</p></div></div>
}

const timeline = [
  { period: 'Foundation', title: 'C and Java', body: 'I started close to the fundamentals: object-oriented programming, algorithms, and the habit of breaking a hard problem into smaller, clear steps.' },
  { period: 'Mobile', title: 'Flutter and Kotlin', body: 'Wanting to create real applications pulled me toward mobile development. It taught me to think about interfaces as products people actually use.' },
  { period: 'The shift', title: 'PWA, CRA and Vite', body: 'Discovering progressive web apps and modern frontend tooling showed me that the web could deliver the kind of app experiences I wanted to build.' },
  { period: 'Now', title: 'HTML, CSS, Tailwind, JavaScript and React', body: 'I built up the frontend stack layer by layer, then moved into React to create maintainable interfaces from reusable components.' },
]

function AboutPage() {
  return <section className="content-page about-page">
    <PageHeading index="01" eyebrow="About me" title="My path into development" intro="I came to programming because I like creating applications. Curiosity started the path; building real things keeps me on it." />
    <div className="timeline">{timeline.map((item, index) => <article className="timeline-item clay-card" key={item.title}><div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div><div><p className="card-label">{item.period}</p><h2>{item.title}</h2><p>{item.body}</p></div></article>)}</div>
    <blockquote className="philosophy"><span className="quote-mark">“</span><p>I would rather jump into the water and learn to swim than stay on the shore with theory and tiny exercises.</p></blockquote>
  </section>
}

function ProjectsPage() {
  return <section className="content-page projects-page">
    <PageHeading index="02" eyebrow="Selected work" title="Projects that taught me to own the outcome" intro="The work I value most begins with an unclear problem and ends with something real people can use." />
    <div className="project-list">
      <Project index="01" title="Alef Academy Bots" duration="2 months" summary="An end-to-end information service delivered through Telegram and Bale, an Iranian messenger." what="I owned the entire project: gathering and organizing the source data, defining the bot flows, implementing both messenger bots, and preparing them for actual use." how="I turned scattered information into structured responses, connected each platform through its bot API, and kept the interaction simple enough for users to find answers quickly." tags={['Data gathering', 'Telegram API', 'Bale API', 'Bot UX']} />
      <Project dark index="02" title="KeeshMaaT" duration="In progress · 2+ months" summary="A long-held product idea that became my reason to learn an entirely new backend world by building inside it." what="I am shaping the product from the original concept through its data model, services, APIs, caching, containers, and the interface that connects it all." how="I began without prior experience in relational databases, Docker, APIs, ORMs, Go, or Redis. I jumped in, mapped each unknown to a real product need, and learned it while making the system work." tags={['Go', 'RDBMS', 'Docker', 'ORM', 'Redis', 'API design']} />
    </div>
  </section>
}

function Project({ index, title, duration, summary, what, how, tags, dark = false }: { index: string; title: string; duration: string; summary: string; what: string; how: string; tags: string[]; dark?: boolean }) {
  return <article className={`project-card clay-card ${dark ? 'project-card-dark' : ''}`}>
    <div className="project-topline"><span className="project-index">{index}</span><span className="duration">{duration}</span></div><h2>{title}</h2><p className="project-summary">{summary}</p>
    <div className="project-columns"><div><h3>What I did</h3><p>{what}</p></div><div><h3>How I did it</h3><p>{how}</p></div></div>
    <div className="tag-row">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
  </article>
}

const books = [
  { number: '01', title: 'Seriously Good Software', author: 'Marco Faella', note: 'Reading code through the lenses of correctness, robustness, readability, and performance.' },
  { number: '02', title: 'Algorithmic Thinking', author: 'Daniel Zingaro', note: 'Strengthening the way I recognize patterns, choose data structures, and reason about solutions.' },
]

function Book({ book }: { book: (typeof books)[number] }) {
  return <article className="book-group"><div className="book-cover"><div className="book-spine"><span>{book.number}</span></div><div className="book-face"><Icon name="book" size={30} /><span className="book-kicker">Currently reading</span><h2>{book.title}</h2><span className="book-author">{book.author}</span></div></div><p>{book.note}</p></article>
}

function NowPage() {
  return <section className="content-page now-page">
    <PageHeading index="03" eyebrow="Right now" title="Reading broadly, building deliberately" intro="My current focus is making my fundamentals stronger while expanding from React into the frameworks around it." />
    <div className="bookshelf">{books.map((book) => <Book book={book} key={book.title} />)}<div className="shelf-line" aria-hidden="true" /></div>
    <div className="learning-card clay-card"><div className="learning-icon"><Icon name="code" size={30} /></div><div><p className="card-label">Learning next</p><h2>Nest, Next, and the wider frontend ecosystem</h2><p>I am exploring how modern frontend frameworks make different tradeoffs, while learning NestJS to understand the backend architecture that supports strong product interfaces.</p></div><div className="learning-tags"><span>NestJS</span><span>Next.js</span><span>Frontend frameworks</span></div></div>
  </section>
}

const contacts = [
  { label: 'GitHub', value: '@BazgirDev', href: 'https://github.com/BazgirDev', icon: 'github' as const },
  { label: 'LinkedIn', value: 'Ali Bazgir', href: 'https://www.linkedin.com/in/ali-bazgir-0b93b0396/', icon: 'linkedin' as const },
  { label: 'Email', value: 'BazgirDev@gmail.com', href: 'mailto:BazgirDev@gmail.com', icon: 'mail' as const },
]

function ContactPage() {
  return <section className="content-page contact-page">
    <PageHeading index="04" eyebrow="Contact me" title="Let’s build something useful" intro="I am looking for a team where I can contribute, learn quickly, and take responsibility for real product work." />
    <div className="contact-grid">{contacts.map((contact) => <a className="contact-card clay-card" href={contact.href} target={contact.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" key={contact.label}><div className="contact-icon"><Icon name={contact.icon} size={28} /></div><div><span>{contact.label}</span><h2>{contact.value}</h2></div><Icon name="arrow" size={22} /></a>)}</div>
    <div className="availability"><span className="status-dot" /><p>Available for junior frontend opportunities and collaborative product work.</p></div>
  </section>
}

function NotFoundPage() {
  return <section className="not-found"><p className="eyebrow">404</p><h1>This page has not been built yet.</h1><Link className="clay-button back-button" to="/">Return home <Icon name="arrow" size={18} /></Link></section>
}

function App() {
  return <BrowserRouter><Shell><Routes><Route path="/" element={<HomePage />} /><Route path="/about" element={<AboutPage />} /><Route path="/projects" element={<ProjectsPage />} /><Route path="/now" element={<NowPage />} /><Route path="/contact" element={<ContactPage />} /><Route path="*" element={<NotFoundPage />} /></Routes></Shell></BrowserRouter>
}

export default App
