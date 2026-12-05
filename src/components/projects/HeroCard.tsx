import portrait from '../../assets/owner/portrait.webp'
import { site } from '../../data/site.ts'
import { useTransition } from '../layout/TransitionContext.tsx'

interface HeroCardProps {
  onScrollToDeck: (index: number) => void
}

export default function HeroCard({ onScrollToDeck }: HeroCardProps) {
  const { wipeNavigate } = useTransition()
  const titleLetters = [...site.name]

  return (
    <div className="title-card" id="top">
      <div className="rays" aria-hidden="true" />
      <span className="corner tl" aria-hidden="true" />
      <span className="corner tr" aria-hidden="true" />
      <span className="corner bl" aria-hidden="true" />
      <span className="corner br" aria-hidden="true" />
      <div className="card-inner">
        <div className="cameo">
          <img src={portrait} alt="Portrait of Oralino" />
        </div>
        <div>
          <div className="kicker">■ Software projects</div>
          <h1 className="big-title" aria-label={site.name}>
            {titleLetters.map((letter, index) => (
              <span
                key={`${letter}-${index}`}
                aria-hidden="true"
                style={{ animationDelay: `${0.1 + index * 0.07}s` }}
              >
                {letter}
              </span>
            ))}
          </h1>
          <p className="lede">{site.tagline}</p>
          <div className="tickets">
            <a
              className="ticket"
              href="#featured"
              onClick={(e) => {
                e.preventDefault()
                onScrollToDeck(0)
              }}
            >
              See the projects
            </a>
            <a
              className="ticket alt"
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
          </div>
        </div>
      </div>
    </div>
  )
}
