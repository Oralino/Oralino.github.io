import { projects } from '../../data/projects.ts'
import { topTech } from '../../lib/projects.ts'

const TECHS = topTech(projects, 10)

export default function TechMarquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {TECHS.map((tech) => (
          <span key={`a-${tech}`}>{tech}</span>
        ))}
        {TECHS.map((tech) => (
          <span key={`b-${tech}`}>{tech}</span>
        ))}
      </div>
    </div>
  )
}
