import { useState } from 'react'
import { projects } from '../../data/projects.ts'
import { topTech } from '../../lib/projects.ts'

const TECHS = topTech(projects, 10)

/* Endlessly scrolling strip of the most used tech on the projects page (ProjectsPage).
   The strip is decorative and hidden from screen readers; the Pause button stops it for
   anyone the motion bothers (WCAG 2.2.2), and reduced motion stops it without the button */
export default function TechMarquee() {
  const [paused, setPaused] = useState(false)

  return (
    <div className={paused ? 'marquee paused' : 'marquee'}>
      <div className="track" aria-hidden="true">
        {TECHS.map((tech) => (
          <span key={`a-${tech}`}>{tech}</span>
        ))}
        {TECHS.map((tech) => (
          <span key={`b-${tech}`}>{tech}</span>
        ))}
      </div>
      <button
        type="button"
        className="marquee-toggle focus-ring"
        aria-label={
          paused
            ? 'Play the scrolling tech list'
            : 'Pause the scrolling tech list'
        }
        onClick={() => setPaused((p) => !p)}
      >
        {paused ? 'Play' : 'Pause'}
      </button>
    </div>
  )
}
