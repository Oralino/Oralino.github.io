import { useState } from 'react'
import ButtonLink from '../ui/ButtonLink.tsx'
import CourseBadge from '../ui/CourseBadge.tsx'
import type { IconName } from '../ui/Icon.tsx'
import ImageLightbox from '../ui/ImageLightbox.tsx'
import SpecList, { type SpecItem } from '../ui/SpecList.tsx'
import TechList from '../ui/TechList.tsx'
import { courseNames } from '../../data/site.ts'
import { repoName } from '../../lib/projects.ts'
import type { Project } from '../../types/project.ts'

const inlineLink = 'link-inline focus-ring'
// Links in the spec list: a 24px-tall tap target
const specLink = `${inlineLink} inline-flex min-h-6 items-center`

// Gallery height caps in CSS px (brain/design/DESIGN.md -> Imagery): the first row fits a laptop viewport below
// the header; later images never outweigh the lead.
const LEAD_MAX_HEIGHT = 640
const REST_MAX_HEIGHT = 384

interface ProjectDetailContentProps {
  project: Project
  /** True when rendered inside the in-map popup dossier card */
  inModal?: boolean
}

/** Shared project dossier body used on `/projects/:slug` and the expanded in-map popup. */
export default function ProjectDetailContent({
  project,
  inModal = false,
}: ProjectDetailContentProps) {
  const courseName = project.course ? courseNames[project.course] : undefined
  const images = project.images ?? []
  const features = project.features ?? []
  const [lightbox, setLightbox] = useState<{
    slug: string
    idx: number
  } | null>(null)
  const activeLightboxIdx =
    lightbox && lightbox.slug === project.slug && lightbox.idx < images.length
      ? lightbox.idx
      : null
  const isPortrait = (i: number) =>
    images[i] !== undefined && images[i].height > images[i].width
  const leadCount = isPortrait(0) && isPortrait(1) ? 2 : 1
  const loneLast = (images.length - leadCount) % 2 === 1
  const spans = (i: number) =>
    (i === 0 && leadCount === 1) || (loneLast && i === images.length - 1)
  const hasBody =
    images.length > 0 || Boolean(project.overview) || features.length > 0

  const specs: SpecItem[] = [
    {
      label: 'type',
      value: project.course ? 'Course project' : 'Personal project',
    },
    ...(project.course
      ? [
          {
            label: 'course',
            value: (
              <span className="inline-flex flex-wrap items-center gap-2">
                <CourseBadge code={project.course} />
                <span>{courseName}</span>
              </span>
            ),
          },
        ]
      : []),
    { label: 'stack', value: <TechList tech={project.tech} /> },
    {
      label: 'repository',
      value: project.repoUrl ? (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className={`font-mono text-xs break-all ${specLink}`}
        >
          {repoName(project.repoUrl)}
        </a>
      ) : (
        <span className="font-mono text-xs tracking-[0.08em] text-muted uppercase">
          private
        </span>
      ),
    },
    ...(project.store
      ? [
          {
            label: 'store',
            value: (
              <a
                href={project.store.url}
                target="_blank"
                rel="noreferrer"
                className={specLink}
              >
                {project.store.label}
              </a>
            ),
          },
        ]
      : []),
    ...(project.releaseUrl
      ? [
          {
            label: 'release',
            value: (
              <a
                href={project.releaseUrl}
                target="_blank"
                rel="noreferrer"
                className={specLink}
              >
                Latest release
              </a>
            ),
          },
        ]
      : []),
  ]

  // Header buttons, most direct way to get the project first; only the first one is primary
  const actions: { label: string; href: string; icon: IconName }[] = []
  if (project.store)
    actions.push({
      label: `Get it from ${project.store.label}`,
      href: project.store.url,
      icon: 'download',
    })
  if (project.releaseUrl)
    actions.push({
      label: 'Download latest release',
      href: project.releaseUrl,
      icon: 'download',
    })
  if (project.repoUrl)
    actions.push({
      label: 'View repository',
      href: project.repoUrl,
      icon: 'github',
    })

  // Section headings sit one level below the title: h1 on the page, h2 in the map dialog
  const SectionHeading = inModal ? 'h3' : 'h2'
  const gridColsClass = inModal ? 'md:grid-cols-12' : 'lg:grid-cols-12'
  const specStickyClass = inModal
    ? hasBody
      ? 'md:self-start md:sticky md:top-20 md:order-2 md:col-span-4'
      : 'max-w-xl md:col-span-12'
    : hasBody
      ? 'lg:self-start lg:sticky lg:top-20 lg:order-2 lg:col-span-4'
      : 'max-w-xl lg:col-span-12'
  const bodyColClass = inModal
    ? 'flex min-w-0 flex-col gap-10 md:order-1 md:col-span-8'
    : 'flex min-w-0 flex-col gap-10 lg:order-1 lg:col-span-8'

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <p className="flex flex-wrap items-center gap-2.5 text-xs text-muted">
          {project.course ? (
            <>
              <CourseBadge code={project.course} />
              <span className="font-mono tracking-[0.12em] uppercase">
                {courseName}
              </span>
            </>
          ) : (
            <span className="font-mono font-bold tracking-[0.18em] text-accent uppercase">
              ■ Personal project
            </span>
          )}
        </p>

        {inModal ? (
          <h2
            id="map-dialog-title"
            className="text-2xl font-semibold tracking-[-0.02em] sm:text-title"
          >
            {project.name}
          </h2>
        ) : (
          <h1 className="text-2xl font-semibold tracking-[-0.02em] sm:text-title">
            {project.name}
          </h1>
        )}

        <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          {actions.map((action, i) => (
            <ButtonLink
              key={action.href}
              href={action.href}
              icon={action.icon}
              variant={i === 0 ? 'primary' : 'secondary'}
            >
              {action.label}
            </ButtonLink>
          ))}
        </div>
      </div>

      <div
        className={`grid gap-10 border-t border-border-strong pt-8 ${gridColsClass}`}
      >
        <aside aria-label="Project details" className={specStickyClass}>
          <SpecList items={specs} />
        </aside>

        {hasBody && (
          <div className={bodyColClass}>
            {images.length > 0 && (
              <div className="grid gap-4 md:grid-cols-2">
                {images.map((image, index) => (
                  <figure
                    key={image.src}
                    className={`flex flex-col gap-2 ${spans(index) ? 'md:col-span-2' : ''}`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({ slug: project.slug, idx: index })
                      }
                      className="group flex w-full flex-1 cursor-(--cursor-pointer) items-center overflow-hidden rounded-[2px] border border-t-[3px] border-border-strong bg-surface p-4 text-left focus-ring transition-colors duration-150 hover:border-t-accent sm:p-6"
                    >
                      <img
                        src={image.src}
                        width={image.width}
                        height={image.height}
                        alt={image.alt}
                        loading={index < leadCount ? 'eager' : 'lazy'}
                        style={{
                          maxWidth: Math.min(
                            image.width,
                            Math.round(
                              (image.width *
                                (index < leadCount
                                  ? LEAD_MAX_HEIGHT
                                  : REST_MAX_HEIGHT)) /
                                image.height,
                            ),
                          ),
                        }}
                        className="mx-auto h-auto w-full border border-border transition-transform duration-300 ease-out group-hover:scale-[1.025] group-focus-visible:scale-[1.025]"
                      />
                      <span className="sr-only">(zoom image)</span>
                    </button>
                    {image.caption && (
                      <figcaption className="font-mono text-xs text-muted">
                        {image.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            )}

            {project.imageCredit && (
              <p className="-mt-6 text-xs leading-relaxed text-muted">
                Video in the pictures:{' '}
                <a
                  href={project.imageCredit.url}
                  target="_blank"
                  rel="noreferrer"
                  className={inlineLink}
                >
                  {project.imageCredit.title}
                </a>{' '}
                by {project.imageCredit.author},{' '}
                <a
                  href={project.imageCredit.licenseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={inlineLink}
                >
                  {project.imageCredit.license}
                </a>
              </p>
            )}

            {project.overview && (
              <section
                aria-labelledby="overview-title"
                className="flex max-w-2xl flex-col gap-4"
              >
                <SectionHeading
                  id="overview-title"
                  className="border border-l-[6px] border-border-strong border-l-accent bg-surface px-4 py-2.5 text-base font-medium tracking-[0.18em] uppercase"
                >
                  Overview
                </SectionHeading>
                <p className="text-base leading-relaxed">{project.overview}</p>
              </section>
            )}

            {features.length > 0 && (
              <section
                aria-labelledby="features-title"
                className="flex max-w-2xl flex-col gap-4"
              >
                <SectionHeading
                  id="features-title"
                  className="border border-l-[6px] border-border-strong border-l-accent bg-surface px-4 py-2.5 text-base font-medium tracking-[0.18em] uppercase"
                >
                  Features
                </SectionHeading>
                <ul className="flex flex-col gap-2.5">
                  {features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-3 text-sm leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 bg-accent"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}
      </div>

      <ImageLightbox
        images={images}
        index={activeLightboxIdx}
        onChangeIndex={(next) => setLightbox({ slug: project.slug, idx: next })}
        onClose={() => setLightbox(null)}
      />
    </div>
  )
}
