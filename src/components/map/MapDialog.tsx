import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react'
import { Link } from 'react-router'
import ownerPortrait from '../../assets/owner/portrait.webp'
import { site } from '../../data/site.ts'
import type { DialogTarget } from '../../map/types.ts'
import type { Project } from '../../types/project.ts'
import { useTransition } from '../layout/TransitionContext.tsx'
import ProjectDetailContent from '../projects/ProjectDetailContent.tsx'
import ImageLightbox from '../ui/ImageLightbox.tsx'

interface MapDialogProps {
  target: DialogTarget | null
  projectCount: number
  onClose: () => void
}

function projectWhereLabel(project: Project): string {
  if (project.course) return `COURSEWORK ${project.course}`
  if (project.featured) return 'FEATURED'
  if (project.area === 'ai') return 'AI'
  if (project.area === 'games') return 'GAME TOOLS'
  if (project.area === 'utilities') return 'UTILITIES'
  return 'PROJECT'
}

export default function MapDialog({
  target,
  projectCount,
  onClose,
}: MapDialogProps) {
  const { wipeNavigate } = useTransition()
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const [selection, setSelection] = useState<{ slug: string; idx: number }>({
    slug: '',
    idx: 0,
  })
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null)
  const [lightbox, setLightbox] = useState<{
    slug: string
    idx: number
  } | null>(null)

  const expanded =
    target?.kind === 'project' && expandedSlug === target.project.slug

  const handleClose = useCallback(() => {
    setExpandedSlug(null)
    setLightbox(null)
    onClose()
  }, [onClose])

  const openWithWipe = (to: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    wipeNavigate(to)
  }

  useEffect(() => {
    if (!target) return
    closeBtnRef.current?.focus()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        handleClose()
        return
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = [
          ...dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ]
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [target, handleClose])

  // Move focus into the view that just rendered: opening the detail view, and also
  // "Back" to the compact card (that button unmounts, which would drop focus to <body>
  // and let Tab escape the modal).
  const wasExpandedRef = useRef(false)
  useEffect(() => {
    const wasExpanded = wasExpandedRef.current
    wasExpandedRef.current = expanded
    if (!expanded && !wasExpanded) return
    if (expanded && dialogRef.current) dialogRef.current.scrollTop = 0
    closeBtnRef.current?.focus()
  }, [expanded])

  if (!target) return null

  if (target.kind === 'welcome') {
    return (
      <>
        <div className="dialog-back" onClick={handleClose} aria-hidden="true" />
        <div
          ref={dialogRef}
          className="dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="map-dialog-title"
        >
          <button
            ref={closeBtnRef}
            type="button"
            className="pbtn close"
            onClick={handleClose}
            aria-label="Close"
          >
            X
          </button>
          <div className="dialog-welcome">
            <div className="welcome-portrait">
              <img
                src={ownerPortrait}
                alt="Portrait of Oralino"
                width={600}
                height={600}
              />
            </div>
            <div className="body">
              <span className="where">WELCOME</span>
              <h2 id="map-dialog-title">ORALINO</h2>
              <p>
                {projectCount} projects are across this town. Featured projects
                are on the boards right here in the square. Walk into the
                landmark buildings to the north (AI), east (Game tools), west
                (Utilities) and south (Coursework) to browse framed wall
                portraits of every repo.
              </p>
              <div className="row">
                <Link
                  className="pbtn primary"
                  to="/projects"
                  onClick={openWithWipe('/projects')}
                >
                  Open project list
                </Link>
                <a
                  className="pbtn"
                  href={site.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </>
    )
  }

  const { project } = target

  if (expanded) {
    return (
      <>
        <div className="dialog-back" onClick={handleClose} aria-hidden="true" />
        <div
          ref={dialogRef}
          className="dialog dialog--detail"
          role="dialog"
          aria-modal="true"
          aria-labelledby="map-dialog-title"
        >
          <div className="dialog-bar">
            <div className="row">
              <button
                type="button"
                className="pbtn"
                onClick={() => setExpandedSlug(null)}
              >
                ← Back
              </button>
              <Link
                className="pbtn"
                to={`/projects/${project.slug}`}
                onClick={openWithWipe(`/projects/${project.slug}`)}
              >
                Open full page
              </Link>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              className="pbtn"
              onClick={handleClose}
              aria-label="Close"
            >
              X
            </button>
          </div>
          <div className="dialog-detail-body">
            <ProjectDetailContent project={project} inModal />
          </div>
        </div>
      </>
    )
  }

  const gallery = project.images ?? []
  const activeIdx =
    selection.slug === project.slug && selection.idx < gallery.length
      ? selection.idx
      : 0
  const activeImg = gallery[activeIdx]
  const activeLightboxIdx =
    lightbox && lightbox.slug === project.slug && lightbox.idx < gallery.length
      ? lightbox.idx
      : null

  return (
    <>
      <div className="dialog-back" onClick={handleClose} aria-hidden="true" />
      <div
        ref={dialogRef}
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="map-dialog-title"
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="pbtn close"
          onClick={handleClose}
          aria-label="Close"
        >
          X
        </button>
        {activeImg ? (
          <button
            type="button"
            className="shot shot--zoom"
            onClick={() => setLightbox({ slug: project.slug, idx: activeIdx })}
            aria-label={`Zoom ${activeImg.caption ?? activeImg.alt}`}
          >
            <img src={activeImg.src} alt={activeImg.alt} />
          </button>
        ) : (
          <div className="shot">
            <div className="none">NO SCREENSHOT</div>
          </div>
        )}
        <div className="body">
          <span className="where">{projectWhereLabel(project)}</span>
          <h2 id="map-dialog-title">{project.name.toUpperCase()}</h2>
          <p>{project.summary}</p>
          {gallery.length > 1 && (
            <div className="thumbs">
              {gallery.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  aria-label={`Screenshot ${i + 1}`}
                  aria-current={i === activeIdx ? 'true' : undefined}
                  onClick={() => setSelection({ slug: project.slug, idx: i })}
                >
                  <img src={img.src} alt="" />
                </button>
              ))}
            </div>
          )}
          <div className="stamps">
            {project.tech.map((t) => (
              <span key={t} className="stamp">
                {t}
              </span>
            ))}
          </div>
          <div className="row">
            <button
              type="button"
              className="pbtn primary"
              onClick={() => setExpandedSlug(project.slug)}
            >
              Project page
            </button>
            {project.store && (
              <a
                className="pbtn"
                href={project.store.url}
                target="_blank"
                rel="noreferrer"
              >
                {project.store.label}
              </a>
            )}
            {project.releaseUrl && (
              <a
                className="pbtn"
                href={project.releaseUrl}
                target="_blank"
                rel="noreferrer"
              >
                Download
              </a>
            )}
            {project.repoUrl ? (
              <a
                className="pbtn"
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            ) : (
              <span className="note">Private repository</span>
            )}
          </div>
        </div>
      </div>

      <ImageLightbox
        images={gallery}
        index={activeLightboxIdx}
        onChangeIndex={(next) => setLightbox({ slug: project.slug, idx: next })}
        onClose={() => setLightbox(null)}
      />
    </>
  )
}
