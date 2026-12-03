import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { TechnologyList } from './TechnologyList'
import './Roadmap.css'

type Localized = { en: string; fa: string }
type Status = 'completed' | 'current' | 'upcoming'
type Milestone = 'code' | 'web' | 'bot' | 'server' | 'book' | 'chip' | 'atom'

export type RoadmapStage = {
  id: string
  status: Status
  icon: Milestone
  title: Localized
  summary: Localized
  detail: Localized
  tools: readonly string[]
  project?: { to: string; label: Localized }
}

const statusText: Record<Status, Localized> = {
  completed: { en: 'Completed', fa: 'انجام‌شده' },
  current: { en: 'You are here', fa: 'ایستگاه فعلی' },
  upcoming: { en: 'Upcoming', fa: 'پیش رو' },
}

const iconPaths: Record<Milestone, string> = {
  code: 'm8 6-5 6 5 6m8-12 5 6-5 6m-2-15-4 18',
  web: 'M3 5h18v14H3zm0 4h18m-15-2h1m2 0h1',
  bot: 'M5 8h14v11H5zm7-4v4m-3 5v1m6-1v1M3 11v5m18-5v5m-11 0h4',
  server: 'M4 4h16v6H4zm0 10h16v6H4zm3-7h1m-1 10h1',
  book: 'M3 5c4-1 7 0 9 2 2-2 5-3 9-2v13c-4-1-7 0-9 2-2-2-5-3-9-2zm9 2v13',
  chip: 'M7 7h10v10H7zm3 3h4v4h-4zM9 3v4m6-4v4m-6 10v4m6-4v4M3 9h4m-4 6h4m10-6h4m-4 6h4',
  atom: 'M12 12h.01M12 3a4 9 0 1 1 0 18 4 9 0 1 1 0-18zm0 0a4 9 60 1 1 0 18 4 9 60 1 1 0-18z',
}

function StageIcon({ name }: { name: Milestone }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={iconPaths[name]} /></svg>
}

const trailOffsets = [44, 66, 54, 29, 48, 69, 45]

export function Roadmap({ stages, language }: { stages: readonly RoadmapStage[]; language: 'en' | 'fa' }) {
  const [selected, setSelected] = useState(stages.find(stage => stage.status === 'current')?.id)
  const offset = (index: number) => trailOffsets[index % trailOffsets.length]

  return <ol className="career-path" aria-label={language === 'fa' ? 'مسیر یادگیری' : 'Learning roadmap'}>
    {stages.map((stage, index) => {
      const open = selected === stage.id
      const next = stages[index + 1]
      const x = offset(index)
      const nextX = offset(index + 1)
      const panelId = `path-detail-${stage.id}`
      return <li className={`career-stop career-stop--${stage.status}`} key={stage.id}>
        <div className="career-track" style={{ '--stop-x': `${x}%` } as CSSProperties} aria-hidden="true">
          {next && <svg className="career-connector" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path vectorEffect="non-scaling-stroke" d={`M ${x} 0 C ${x} 52, ${nextX} 48, ${nextX} 100`} className={next.status === 'upcoming' ? 'career-connector-upcoming' : undefined} />
          </svg>}
          <span className="career-marker"><StageIcon name={stage.icon} />
            {stage.status === 'completed' && <svg className="career-check" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 8 2.5 2.5L12 5" /></svg>}
          </span>
        </div>
        <div className="career-card clay-card">
          <h2><button type="button" className="career-trigger" aria-current={stage.status === 'current' ? 'step' : undefined}
            aria-expanded={open} aria-controls={panelId} onClick={() => setSelected(open ? undefined : stage.id)}>
            <span className="career-title"><span className="career-status">{statusText[stage.status][language]}</span><strong>{stage.title[language]}</strong><span className="career-summary">{stage.summary[language]}</span></span>
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </button></h2>
          <div className="career-detail" id={panelId} hidden={!open}>
            <p>{stage.detail[language]}</p>
            <TechnologyList names={stage.tools} />
            {stage.project && <Link to={stage.project.to} className="career-project">{stage.project.label[language]}</Link>}
          </div>
        </div>
      </li>
    })}
  </ol>
}
