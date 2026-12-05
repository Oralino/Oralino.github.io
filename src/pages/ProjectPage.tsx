import type { MouseEvent } from 'react'
import { Link, useParams } from 'react-router'
import { useTransition } from '../components/layout/TransitionContext.tsx'
import ProjectDetailContent from '../components/projects/ProjectDetailContent.tsx'
import { projects } from '../data/projects.ts'
import { useDocumentTitle } from '../hooks/useDocumentTitle.ts'
import NotFoundPage from './NotFoundPage.tsx'

export default function ProjectPage() {
  const { slug } = useParams()
  const { wipeNavigate } = useTransition()
  const project = projects.find((p) => p.slug === slug)
  // Called before the early return so hook order stays stable.
  useDocumentTitle(project ? project.name : 'Page not found')

  if (!project) return <NotFoundPage />

  const handleWalkMap = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    wipeNavigate('/')
  }

  return (
    <article className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 pt-20 pb-16 sm:px-6 sm:pt-16 md:pb-24">
      <nav
        aria-label="Page navigation"
        className="flex flex-wrap items-center gap-6 font-mono text-xs font-bold tracking-[0.12em] uppercase"
      >
        <Link to="/projects" className="link-ghost focus-ring">
          ← All projects
        </Link>
        <Link to="/" className="link-ghost focus-ring" onClick={handleWalkMap}>
          Walk the map
        </Link>
      </nav>

      <ProjectDetailContent project={project} />
    </article>
  )
}
