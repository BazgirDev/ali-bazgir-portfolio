import { siC, siDocker, siGo, siJavascript, siNextdotjs, siNodedotjs, siPostgresql, siPython, siReact, siRedis, siTelegram, siTypescript, siVercel } from 'simple-icons'

const paths: Record<string, string> = {
  C: siC.path,
  Docker: siDocker.path,
  Go: siGo.path,
  JavaScript: siJavascript.path,
  'Next.js': siNextdotjs.path,
  'Node.js': siNodedotjs.path,
  Neon: siPostgresql.path,
  PostgreSQL: siPostgresql.path,
  Python: siPython.path,
  React: siReact.path,
  Redis: siRedis.path,
  Telegram: siTelegram.path,
  'Telegram API': siTelegram.path,
  TypeScript: siTypescript.path,
  Vercel: siVercel.path,
}

function TechIcon({ name }: { name: string }) {
  const logo = paths[name]
  if (logo) return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={logo} /></svg>
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === 'Java' ? <path d="M4 10h13v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zm13 1h2a2 2 0 0 1 0 4h-2M3 22h17M9 7c-2-2 2-3 0-5m4 5c-2-2 2-3 0-5" />
      : <path d="m8 6-5 6 5 6m8-12 5 6-5 6m-2-15-4 18" />}
  </svg>
}

export function TechnologyList({ names }: { names: readonly string[] }) {
  return <ul className="technology-list">{names.map(name => <li key={name}><TechIcon name={name} /><bdi>{name}</bdi></li>)}</ul>
}
