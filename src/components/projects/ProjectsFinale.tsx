import { site } from '../../data/site.ts'
import { useTransition } from '../layout/TransitionContext.tsx'

export default function ProjectsFinale() {
  const { wipeNavigate } = useTransition()

  return (
    <>
      <div className="finale" id="outro">
        <h2>Rather take a walk?</h2>
        <p>The same projects, on a pixel map you explore with WASD.</p>
        <div className="tickets">
          <a
            className="ticket"
            href="/"
            onClick={(e) => {
              if (
                e.metaKey ||
                e.ctrlKey ||
                e.shiftKey ||
                e.altKey ||
                e.button !== 0
              ) {
                return
              }
              e.preventDefault()
              wipeNavigate('/')
            }}
          >
            Walk the map
          </a>
          <a
            className="ticket alt"
            href={site.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
      <footer className="foot">
        <span>{site.name} 2026</span>
        <a href={site.githubUrl} target="_blank" rel="noreferrer">
          github.com/Oralino
        </a>
      </footer>
    </>
  )
}
