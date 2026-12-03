import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { CrowdCanvas } from '@/components/ui/skiper39'
import '@fontsource-variable/noto-sans-arabic'
import { persianBooks, persianProjects, persianRoadmap } from './persian'
import { TechnologyList } from './TechnologyList'
import './App.css'

const PersianContext = createContext(false)

function useText() {
  const fa = useContext(PersianContext)
  return (en: string, persian: string) => fa ? persian : en
}

type IconName = 'arrow' | 'book' | 'code' | 'github' | 'linkedin' | 'mail' | 'profile' | 'projects' | 'activity' | 'contact'

const navItems = [
  { label: 'About me', path: '/about', icon: 'profile' as const },
  { label: 'My projects', path: '/projects', icon: 'projects' as const },
  { label: 'Right now', path: '/now', icon: 'activity' as const },
  { label: 'Contact me', path: '/contact', icon: 'contact' as const },
]

const icons: Record<IconName, ReactNode> = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v17H6.5A2.5 2.5 0 0 0 4 22.5Z" /><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v17h4.5a2.5 2.5 0 0 1 2.5 2.5Z" /></>,
  code: <><path d="m8 9-4 3 4 3M16 9l4 3-4 3" /><path d="m14 5-4 14" /></>,
  github: <path d="M12 2.6a9.4 9.4 0 0 0-3 18.3c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 0 1.6 1 1.6 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.7-1.4-2.3-.3-4.7-1.1-4.7-4.7 0-1 .4-1.9 1-2.6-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 4.9 0c1.8-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.6 0 3.6-2.4 4.4-4.7 4.7.4.3.7 1 .7 2v2.6c0 .3.2.6.7.5A9.4 9.4 0 0 0 12 2.6Z" />,
  linkedin: <><path d="M5.2 9.2V19M5.2 5v.1" /><path d="M10 19v-5.3c0-2.4 1.4-4 3.7-4s3.8 1.6 3.8 4V19M10 9.2V19" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  profile: <><circle cx="12" cy="8" r="3.25" /><path d="M5.5 20c.4-4 2.55-6 6.5-6s6.1 2 6.5 6" /></>,
  projects: <><rect x="3" y="4" width="8" height="7" rx="1.5" /><rect x="13" y="4" width="8" height="7" rx="1.5" /><rect x="3" y="13" width="8" height="7" rx="1.5" /><path d="M17 14v5m-2.5-2.5h5" /></>,
  activity: <><path d="M3 12h4l2.1-5 4.2 10 2.2-5H21" /><path d="M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" /></>,
  contact: <><path d="M7 5.5h10A2.5 2.5 0 0 1 19.5 8v6A2.5 2.5 0 0 1 17 16.5h-5l-4 3v-3H7A2.5 2.5 0 0 1 4.5 14V8A2.5 2.5 0 0 1 7 5.5Z" /><path d="M8 10h8m-8 3h5" /></>,
}

function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return <svg className="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">{icons[name]}</svg>
}

function Brand() {
  const t = useText()
  return <Link className="brand" to="/" aria-label={t("Ali Bazgir, home", "علی بازگیر، خانه")}>
    <svg viewBox="0 0 54 54" aria-hidden="true"><rect x="2" y="2" width="50" height="50" rx="17" /><path d="M16 36 25.5 15h3L38 36h-5l-2-5H23l-2 5Zm9-10h4l-2-5.5Z" /></svg>
    <span>{t("Ali Bazgir", "علی بازگیر")}</span>
  </Link>
}

function Menu() {
  const t = useText()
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

  return <div className={`menu-wrap ${location.pathname === "/" ? "delayed-reveal" : "menu-ready"} ${open ? 'is-open' : ''}`} ref={panelRef}>
    <button className="menu-button clay-button" type="button" aria-label={open ? t("Close navigation", "بستن منو") : t("Open navigation", "باز کردن منو")} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen((value) => !value)}>
      <svg viewBox="0 0 32 32" aria-hidden="true"><path className="menu-line line-one" d="M7 10h18" /><path className="menu-line line-two" d="M7 16h18" /><path className="menu-line line-three" d="M7 22h18" /></svg>
    </button>
    <nav className="menu-panel" id="primary-navigation" aria-hidden={!open}>
      <span className="menu-caption">{t("Navigate", "صفحه‌ها")}</span>
      {navItems.map((item, index) => <NavLink key={item.path} to={item.path} tabIndex={open ? 0 : -1} style={{ '--item-index': index } as CSSProperties}>
        <span className="menu-item-icon"><Icon name={item.icon} size={20} /></span><span className="menu-item-copy"><small>{String(index + 1).padStart(2, '0')}</small>{t(item.label, ["دربارهٔ من", "پروژه‌ها", "در حال یادگیری", "ارتباط"][index])}</span><Icon name="arrow" size={18} />
      </NavLink>)}
    </nav>
  </div>
}

function Shell({ children, toggleLanguage }: { children: ReactNode; toggleLanguage: () => void }) {
  const fa = useContext(PersianContext)
  const location = useLocation()
  return <div className="site-shell">
    <header className="site-header"><Brand /><div className="header-controls"><button type="button" className="language-toggle clay-button" lang={fa ? "en" : "fa"} onClick={toggleLanguage} aria-label={fa ? "Switch to English" : "تغییر زبان به فارسی"}>{fa ? "English" : "فارسی"}</button><Menu /></div></header>
    <div className="site-grid" aria-hidden="true" />
    <main key={location.pathname} className="page-enter">{children}</main>
  </div>
}

function HomePage() {
  const t = useText()
  return <section className="home-page">
    <div className="hero-copy delayed-reveal">
      <p className="eyebrow">{t("Junior developer", "توسعه‌دهندهٔ جونیور")}</p>
      <h1>{t("What’s my difference with these other developers", "چه فرقی با این توسعه‌دهنده‌ها دارم")}<span className="question-mark" aria-label={t("question mark", "علامت سؤال")}>{t("?", "؟")}</span></h1>
    </div>
    <div className="crowd-stage" aria-label={t("Animated crowd illustration", "تصویر متحرک جمعیت")}><CrowdCanvas src="/images/peeps/all-peeps.png" rows={15} cols={7} /><div className="crowd-fade" /></div>
    <div className="home-footer delayed-reveal"><span>{t("Based in Iran", "ایران")}</span><Link to="/projects">{t("Explore my projects", "دیدن پروژه‌ها")}<Icon name="arrow" size={18} /></Link></div>
  </section>
}

function PageHeading({ index, eyebrow, title, intro }: { index: string; eyebrow: string; title: string; intro: string }) {
  return <div className="page-heading"><span className="page-number">{index}</span><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="page-intro">{intro}</p></div></div>
}

const timeline = [
  { period: 'Foundation', title: 'Java and C', body: 'I started with Java and C to learn programming fundamentals, algorithms, and object-oriented design.' },
  { period: 'Web', title: 'JavaScript, React, and Next.js', body: 'I moved from JavaScript to React interfaces, then used Next.js to learn how pages and server routes fit together.' },
  { period: 'First bot', title: 'Python and Telegram', body: 'I built a small Telegram bot in Python that received updates through long polling.' },
  { period: 'Serverless projects', title: 'Next.js and Node.js', body: 'I used JavaScript and Node.js for webhook handlers and Next.js for web apps and API routes, with serverless functions handling requests.' },
  { period: 'Now', title: 'Next.js and system design', body: 'I’m practicing API design, data modeling, authentication, and how to organize services and handle failures.' },
]

const missions = [
  { tools: ['Java', 'C'], task: ['See where I started with programming fundamentals.', 'ببینید یادگیری مبانی برنامه‌نویسی را از کجا شروع کردم.'] },
  { tools: ['JavaScript', 'React', 'Next.js'], task: ['See how I moved from browser code to web apps.', 'مسیر من را از کدنویسی در مرورگر تا ساخت وب‌اپ دنبال کنید.'] },
  { tools: ['Python', 'Telegram'], task: ['See how my first bot received updates.', 'ببینید اولین رباتم چطور پیام‌ها را دریافت می‌کرد.'] },
  { tools: ['Next.js', 'Node.js', 'JavaScript', 'Vercel'], task: ['See how I handled requests with serverless functions.', 'ببینید چطور درخواست‌ها را با توابع سرورلس پردازش کردم.'] },
  { tools: ['Next.js', 'PostgreSQL', 'API design'], task: ['See what I’m practicing in system design.', 'با موضوعاتی که در طراحی سیستم تمرین می‌کنم آشنا شوید.'] },
] as const

function AboutPage() {
  const t = useText()
  const [active, setActive] = useState(0)
  const [completed, setCompleted] = useState(0)
  const step = timeline[active]
  const mission = missions[active]
  const finishMission = () => {
    setCompleted(count => Math.max(count, active + 1))
    if (active < timeline.length - 1) setActive(active + 1)
  }

  return <section className="content-page about-page compact-page">
    <PageHeading index="01" eyebrow={t("About me", "دربارهٔ من")} title={t("My development roadmap", "مسیر یادگیری من")} intro={t("Junior developer focused on backend systems, APIs, and serverless projects.", "توسعه‌دهندهٔ جونیور با تمرکز بر بک‌اند، طراحی API و پروژه‌های سرورلس.")} />
    <ol className="mission-map" aria-label={t("Learning missions", "ایستگاه‌های یادگیری")}>
      {timeline.map((item, index) => <li key={item.period}>
        <button type="button" className="mission-node clay-button" aria-pressed={active === index} aria-controls="roadmap-detail" disabled={index > completed} onClick={() => setActive(index)}>
          {index < completed ? <span aria-hidden="true">✓</span> : <Icon name={(['code', 'projects', 'contact', 'activity', 'book'] as const)[index]} size={20} />}
          <span>{t(item.period, persianRoadmap[index][0])}</span>
        </button>
      </li>)}
    </ol>
    <article id="roadmap-detail" className="roadmap-detail clay-card">
      <div key={active} aria-live="polite">
        <p className="card-label">{t(mission.task[0], mission.task[1])}</p>
        <h2>{t(step.title, persianRoadmap[active][1])}</h2><p>{t(step.body, persianRoadmap[active][2])}</p>
        <TechnologyList names={mission.tools} />
      </div>
      {active < completed && active === timeline.length - 1
        ? <p role="status">{t("You’ve reached the end of the map.", "به پایان مسیر رسیدید.")}</p>
        : <button type="button" className="mission-action" onClick={finishMission}>
          {active < completed ? t("Next mission", "مرحلهٔ بعد") : active === timeline.length - 1 ? t("Finish roadmap", "پایان مسیر") : t("Complete mission and continue", "تکمیل مرحله و ادامه")}
          <Icon name="arrow" size={16} />
        </button>}
    </article>
    <p className="compact-note">{t("Backend stack", "ابزارهای بک‌اند")}</p>
    <TechnologyList names={['Node.js', 'Python', 'Next.js', 'PostgreSQL']} />
  </section>
}

function ProjectsPage() {
  const t = useText()
  return <section className="content-page projects-page compact-page">
    <PageHeading index="02" eyebrow={t("Selected work", "نمونه‌کارها")} title={t("Projects", "پروژه‌ها")} intro={t("Web apps, Telegram bots, and tools I’ve built.", "وب‌اپ‌ها، ربات‌های تلگرام و ابزارهایی که ساخته‌ام.")} />
    <div className="project-list">
      <Project index="01" title="Vajeh / واژه" duration="Playable MVP"
        summary="A Persian word guessing game built around a right-to-left interface, short puzzles, and offline practice."
        what="I built categorized puzzles with four difficulty levels, a Persian keyboard, feedback for every guess, and word definitions after play. The practice pack contains more than 1,300 curated words."
        how="The Next.js App Router serves the interface. A TypeScript game engine normalizes Persian letters and evaluates guesses, a bundled practice pack supplies puzzles, and local browser storage preserves progress. A service worker supports offline play after the first production visit."
        tags={['Next.js', 'TypeScript', 'React', 'PWA', 'Vazirmatn']}
        gallery />
      <Project index="02" title="Academy Alef" duration="Education"
        summary="A Telegram bot that helps Iranian students estimate exam results, explore admissions outcomes, and request counseling."
        what="I updated the Konkur rank estimator and used historical admission cutoffs to suggest fields and universities by rank and region. I added specialist consultation preregistration, referral tracking, and daily activity summaries for administrators."
        how="I built the current Telegram service with Node.js and Telegraf. Vercel webhooks handle incoming updates and Neon PostgreSQL stores conversation state, referrals, and consultation requests. The bot checks channel membership before granting access."
        tags={['Node.js', 'Telegraf', 'Telegram', 'Vercel', 'PostgreSQL']} href="https://github.com/BazgirDev/rank-bot" />
      <Project index="03" title="BotOrder.ir" duration="Web and messaging"
        summary="A Persian website for businesses to explore Telegram and Bale bot services and submit a project brief."
        what="I built the service pages, pricing and process guides, and an inquiry form. I connected the website to the Telegram admin inbox so incoming briefs can be reviewed and answered from the bot."
        how="I built the right-to-left site with Next.js and Vazirmatn. The form saves inquiries to Neon PostgreSQL before notifying the Telegram admin, so a failed notification does not discard the request."
        tags={['Next.js', 'React', 'Neon', 'Telegram API', 'RTL']} href="https://botorder.ir" website />
      <Project dark index="04" title="KeeshMaaT" duration="In progress · 2+ months" summary="A full-stack online chess platform where competitive play, training, analysis, and player progress live in one responsive experience." what="I am building passwordless accounts, rated matchmaking, friend challenges, Bullet, Blitz and Rapid games, reconnection, profiles, ratings, achievements, puzzles, tournaments, spectating, game history, and Stockfish-powered post-game analysis." how="I designed a server-authoritative Go backend that validates moves, clocks, results, and rating changes over WebSockets. React, TypeScript, and Vite power the PWA; PostgreSQL stores durable data, Redis coordinates live state, and Docker with NGINX provides a consistent deployment environment." tags={['React', 'TypeScript', 'Go', 'WebSockets', 'PostgreSQL', 'Redis', 'Stockfish', 'Docker']} href="https://github.com/BazgirDev/KeeshMaaT-showcase" />
    </div>
  </section>
}

function Project({ index, title, duration, summary, what, how, tags, href, dark = false, gallery = false, website = false }: { index: string; title: string; duration: string; summary: string; what: string; how: string; tags: string[]; href?: string; dark?: boolean; gallery?: boolean; website?: boolean }) {
  const t = useText()
  const dialog = useRef<HTMLDialogElement>(null)
  const [label, description, contribution, implementation] = persianProjects[Number(index) - 1]
  return <article className={`project-card project-box clay-card ${dark ? 'project-card-dark' : ''}`}>
    <button type="button" className="project-box-trigger" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      <span className="project-stamp" aria-hidden="true">{index === "04" ? "♞" : <Icon name={index === "01" ? "book" : index === "02" ? "contact" : "projects"} size={27} />}</span>
      <span className="project-box-name"><span className="duration">{t(duration, label)}</span><strong>{title}</strong></span>
      <Icon name="arrow" size={18} />
    </button>
    <dialog ref={dialog} className="project-dialog" aria-labelledby={`project-title-${index}`} onClick={event => {
      if (event.target === event.currentTarget) dialog.current?.close()
    }}>
      <div className="project-dialog-surface">
        <header className="project-dialog-header">
          <div><p className="card-label">{t(duration, label)}</p><h2 id={`project-title-${index}`}>{title}</h2></div>
          <button type="button" className="project-dialog-close clay-button" autoFocus aria-label={t("Close project", "بستن پروژه")} onClick={() => dialog.current?.close()}>
            <svg viewBox="0 0 24 24" className="icon" width="22" height="22" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </header>
        <div className="project-box-content">
    <p className="project-summary">{t(summary, description)}</p>
    <TechnologyList names={tags} />
    {gallery && <div className="project-gallery">
      {[
        { file: 'home', title: 'Home', alt: 'Vajeh home screen in Persian' },
        { file: 'setup', title: 'Puzzle setup', alt: 'Category and difficulty options in Vajeh' },
        { file: 'puzzle', title: 'Puzzle in play', alt: 'Vajeh puzzle board and Persian keyboard' },
      ].map(({ file, title, alt }) => <figure key={file}>
        <a href={`/projects/vajeh/${file}.png`} target="_blank" rel="noreferrer" aria-label={t(`Open Vajeh screenshot: ${title}`, "باز کردن تصویر واژه")}>
          <img src={`/projects/vajeh/${file}.png`} alt={t(alt, "تصویر محیط بازی واژه")} width="430" height="900" loading="lazy" />
        </a>
        <figcaption>{t(title, ({ home: "خانه", setup: "تنظیم بازی", puzzle: "محیط بازی" })[file as "home" | "setup" | "puzzle"])}</figcaption>
      </figure>)}
    </div>}
    <div className="project-columns"><div><h3>{t("What I did", "چه ساختم")}</h3><p>{t(what, contribution)}</p></div><div><h3>{t("How I did it", "روش پیاده‌سازی")}</h3><p>{t(how, implementation)}</p></div></div>
    <div className="project-footer">{href && <a className="project-link" href={href} target="_blank" rel="noreferrer"><Icon name={website ? "code" : "github"} size={20} />{website ? t("Visit BotOrder.ir", "بازدید از بات‌اوردر") : t("View on GitHub", "دیدن در گیت‌هاب")}<Icon name="arrow" size={18} /></a>}</div>
        </div>
      </div>
    </dialog>
  </article>
}

const books = [
  { title: 'Computer Architecture', author: 'Charles Fox', status: 'On my shelf', href: 'https://nostarch.com/computerarchitecture' },
  { title: 'Algorithmic Thinking', author: 'Daniel Zingaro', status: '60% read', progress: 60, href: 'https://nostarch.com/algorithmic-thinking-2nd-edition/' },
  { title: 'Building Applications with AI Agents', author: 'Michael Albada · O’Reilly', status: 'Reading', href: 'https://www.oreilly.com/library/view/building-applications-with/9781098176495/' },
  { title: 'Fundamentals of Software Engineering', author: 'Nathaniel Schutta and Dan Vega · O’Reilly', status: 'Reading', href: 'https://www.oreilly.com/library/view/fundamentals-of-software/9781098143220/' },
]

function Book({ book }: { book: (typeof books)[number] }) {
  const t = useText()
  const [title, author] = persianBooks[books.indexOf(book)]
  return <article className="book-group">
    <a className="book-cover" href={book.href} target="_blank" rel="noreferrer" aria-label={t(`Read about ${book.title} on the publisher’s site`, `دیدن اطلاعات کتاب ${title}`)}>
      <div className="book-spine" aria-hidden="true" />
      <div className="book-face">
        <Icon name="book" size={25} />
        <h2>{t(book.title, title)}</h2>
        <span className="book-author">{t(book.author, author)}</span>
        <span className="book-kicker">{t(book.status, book.progress ? "۶۰٪ خوانده شده" : book.status === "On my shelf" ? "در کتابخانه" : "در حال مطالعه")}</span>
        {book.progress !== undefined && <progress max={100} value={book.progress} aria-label={t(`${book.title} reading progress`, "پیشرفت مطالعه")} />}
      </div>
    </a>
  </article>
}

function NowPage() {
  const t = useText()
  return <section className="content-page now-page compact-page">
    <PageHeading index="03" eyebrow={t("Right now", "این روزها")} title={t("Reading and learning", "مطالعه و یادگیری")} intro={t("My bookshelf and what I’m practicing in system design.", "کتاب‌هایی که می‌خوانم و موضوعاتی که در طراحی سیستم تمرین می‌کنم.")} />
    <div className="bookshelf" aria-label={t("Reading library", "کتابخانه")}>
      <div className="shelf-row">{books.map((book) => <Book book={book} key={book.title} />)}</div>
    </div>
    <div className="learning-card clay-card"><div className="learning-icon"><Icon name="code" size={30} /></div><div><p className="card-label">{t("Learning now", "در حال یادگیری")}</p><h2>{t("Next.js and system design", "نکست و طراحی سیستم")}</h2><p>{t("API design, data modeling, authentication, and failure handling.", "طراحی API، مدل‌سازی داده، احراز هویت و مدیریت خطا.")}</p></div><div className="learning-tags"><span>Next.js</span><span>API design</span><span>Data modeling</span></div></div>
  </section>
}

const contacts = [
  { label: 'GitHub', value: '@BazgirDev', href: 'https://github.com/BazgirDev', icon: 'github' as const },
  { label: 'LinkedIn', value: 'Ali Bazgir', href: 'https://www.linkedin.com/in/ali-bazgir-0b93b0396/', icon: 'linkedin' as const },
  { label: 'Email', value: 'BazgirDev@gmail.com', href: 'mailto:BazgirDev@gmail.com', icon: 'mail' as const },
]

function ContactPage() {
  const t = useText()
  return <section className="content-page contact-page compact-page">
    <PageHeading index="04" eyebrow={t("Contact me", "تماس با من")} title={t("Get in touch", "در ارتباط باشیم")} intro={t("I’m open to junior developer opportunities and collaborative projects.", "برای فرصت‌های توسعه‌دهندگی جونیور و همکاری در پروژه‌ها آماده‌ام.")} />
    <div className="contact-grid">{contacts.map((contact, index) => <a className="contact-card clay-card" href={contact.href} target={contact.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" key={contact.label}><div className="contact-icon"><Icon name={contact.icon} size={28} /></div><div><span>{t(contact.label, ["گیت‌هاب", "لینکدین", "ایمیل"][index])}</span><h2><bdi>{t(contact.value, index === 1 ? "علی بازگیر" : contact.value)}</bdi></h2></div><Icon name="arrow" size={22} /></a>)}</div>
  </section>
}

function NotFoundPage() {
  const t = useText()
  return <section className="not-found"><p className="eyebrow">404</p><h1>{t("This page has not been built yet.", "این صفحه پیدا نشد.")}</h1><Link className="clay-button back-button" to="/">{t("Return home", "بازگشت به خانه")} <Icon name="arrow" size={18} /></Link></section>
}

function App() {
  const [fa, setFa] = useState(() => localStorage.getItem('portfolio-language') === 'fa')
  useEffect(() => {
    document.documentElement.lang = fa ? 'fa' : 'en'
    document.documentElement.dir = fa ? 'rtl' : 'ltr'
    document.title = fa ? 'علی بازگیر — توسعه‌دهندهٔ جونیور' : 'Ali Bazgir — Junior Developer'
    localStorage.setItem('portfolio-language', fa ? 'fa' : 'en')
  }, [fa])
  return <PersianContext.Provider value={fa}><BrowserRouter><Shell toggleLanguage={() => setFa(value => !value)}><Routes><Route path="/" element={<HomePage />} /><Route path="/about" element={<AboutPage />} /><Route path="/projects" element={<ProjectsPage />} /><Route path="/now" element={<NowPage />} /><Route path="/contact" element={<ContactPage />} /><Route path="*" element={<NotFoundPage />} /></Routes></Shell></BrowserRouter></PersianContext.Provider>
}

export default App
