import type { RefObject } from 'react'
import { Link } from 'react-router'
import { projects } from '../../data/projects.ts'
import { projectsByGroup } from '../../lib/projects.ts'
import type { Project, ProjectImage } from '../../types/project.ts'

const DECK_LABELS = [
  'FEATURED',
  'AI',
  'GAME TOOLS',
  'UTILITIES',
  'COURSEWORK',
] as const

const featuredProjects = projectsByGroup(projects, 'featured')
const aiProjects = projectsByGroup(projects, 'ai')
const gameProjects = projectsByGroup(projects, 'games')
const utilityProjects = projectsByGroup(projects, 'utilities')
const courseworkProjects = projectsByGroup(projects, 'coursework')

interface ProjectDeckProps {
  deckTrackRef: RefObject<HTMLDivElement | null>
  deckCardsRef: RefObject<(HTMLElement | null)[]>
  deckBarFillRef: RefObject<HTMLElement | null>
  frontIdx: number
  isStacked: boolean
}

function ProjectShot({ image }: { image?: ProjectImage }) {
  return (
    <div className="shot">
      {image ? (
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
        />
      ) : (
        <div className="none">NO SCREENSHOT</div>
      )}
    </div>
  )
}

function ProjectStamps({ tech }: { tech: Project['tech'] }) {
  return (
    <div className="stamps">
      {tech.map((item) => (
        <span key={item} className="stamp">
          {item}
        </span>
      ))}
    </div>
  )
}

export default function ProjectDeck({
  deckTrackRef,
  deckCardsRef,
  deckBarFillRef,
  frontIdx,
  isStacked,
}: ProjectDeckProps) {
  const cardClass = (index: number) =>
    !isStacked || frontIdx === index ? 'deck-card is-front' : 'deck-card'

  const setCardEl = (index: number) => (el: HTMLElement | null) => {
    deckCardsRef.current[index] = el
  }

  return (
    <div className="deck-track" ref={deckTrackRef}>
      <div className="deck-stage">
        <div className="deck-cards">
          <section
            className={cardClass(0)}
            id="featured"
            ref={setCardEl(0)}
            aria-labelledby="heading-featured"
            inert={isStacked && frontIdx !== 0 ? true : undefined}
          >
            <h2 className="ribbon" id="heading-featured">
              <span>■ Featured</span>
              <span className="sec-idx">01 / 05</span>
            </h2>
            <p className="sec-sub">Three projects to start with.</p>
            <div className="posters">
              {featuredProjects.map((project) => (
                <Link
                  key={project.slug}
                  className="poster"
                  to={`/projects/${project.slug}`}
                >
                  <ProjectShot image={project.images?.[0]} />
                  <div className="body">
                    <h3>{project.name}</h3>
                    <p>{project.summary}</p>
                    <ProjectStamps tech={project.tech} />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section
            className={cardClass(1)}
            id="ai"
            ref={setCardEl(1)}
            aria-labelledby="heading-ai"
            inert={isStacked && frontIdx !== 1 ? true : undefined}
          >
            <h2 className="ribbon" id="heading-ai">
              <span>■ AI</span>
              <span className="sec-idx">02 / 05</span>
            </h2>
            <p className="sec-sub">
              GradPath AI, an agentic RAG app built with LangGraph.
            </p>
            {aiProjects.map((project) => {
              const frames = (project.images ?? []).slice(0, 3)
              return (
                <Link
                  key={project.slug}
                  className="feature"
                  to={`/projects/${project.slug}`}
                >
                  <div className="body">
                    <h3>{project.name}</h3>
                    <p>{project.summary}</p>
                    <ProjectStamps tech={project.tech} />
                  </div>
                  <div className="filmstrip">
                    {frames.length > 0 ? (
                      frames.map((image) => (
                        <ProjectShot key={image.src} image={image} />
                      ))
                    ) : (
                      <ProjectShot />
                    )}
                  </div>
                </Link>
              )
            })}
          </section>

          <section
            className={cardClass(2)}
            id="games"
            ref={setCardEl(2)}
            aria-labelledby="heading-games"
            inert={isStacked && frontIdx !== 2 ? true : undefined}
          >
            <h2 className="ribbon" id="heading-games">
              <span>■ Game tools</span>
              <span className="sec-idx">03 / 05</span>
            </h2>
            <p className="sec-sub">
              Overlays, calculators, odds and scrapers for AION 2 and Throne
              &amp; Liberty.
            </p>
            <div className="cards">
              {gameProjects.map((project) => (
                <Link
                  key={project.slug}
                  className="hcard"
                  to={`/projects/${project.slug}`}
                >
                  <ProjectShot image={project.images?.[0]} />
                  <div className="body">
                    <h3>{project.name}</h3>
                    <p>{project.summary}</p>
                    <ProjectStamps tech={project.tech} />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section
            className={cardClass(3)}
            id="utilities"
            ref={setCardEl(3)}
            aria-labelledby="heading-utilities"
            inert={isStacked && frontIdx !== 3 ? true : undefined}
          >
            <h2 className="ribbon" id="heading-utilities">
              <span>■ Utilities</span>
              <span className="sec-idx">04 / 05</span>
            </h2>
            <p className="sec-sub">A Claude Code mod and a video editor.</p>
            <div className="cards">
              {utilityProjects.map((project) => (
                <Link
                  key={project.slug}
                  className="hcard"
                  to={`/projects/${project.slug}`}
                >
                  <ProjectShot image={project.images?.[0]} />
                  <div className="body">
                    <h3>{project.name}</h3>
                    <p>{project.summary}</p>
                    <ProjectStamps tech={project.tech} />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section
            className={cardClass(4)}
            id="coursework"
            ref={setCardEl(4)}
            aria-labelledby="heading-coursework"
            inert={isStacked && frontIdx !== 4 ? true : undefined}
          >
            <h2 className="ribbon" id="heading-coursework">
              <span>■ Coursework</span>
              <span className="sec-idx">05 / 05</span>
            </h2>
            <p className="sec-sub">
              University course projects, listed by course code.
            </p>
            <div className="ledger">
              {courseworkProjects.map((project) => (
                <Link key={project.slug} to={`/projects/${project.slug}`}>
                  <span className="code">{project.course}</span>
                  <span>
                    <b>{project.name}</b>
                    <span className="s">{project.summary}</span>
                  </span>
                  <span className="go" aria-hidden="true">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <div className="deck-meta" aria-live="polite">
          <span>
            <b>{`0${frontIdx + 1}`}</b>
            {' / 05\u00A0\u00A0'}
            {DECK_LABELS[frontIdx]}
          </span>
          <span className="deck-bar">
            <i ref={deckBarFillRef} />
          </span>
          <span>SCROLL TO SHUFFLE</span>
        </div>
      </div>
    </div>
  )
}
