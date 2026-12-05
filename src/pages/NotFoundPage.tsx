import type { MouseEvent } from 'react'
import { Link, useLocation } from 'react-router'
import { useTransition } from '../components/layout/TransitionContext.tsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.ts'

export default function NotFoundPage() {
  const { pathname } = useLocation()
  const { wipeNavigate } = useTransition()
  useDocumentTitle('Page not found')

  const handleWalkMap = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    wipeNavigate('/')
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col px-4 pt-24 pb-16 sm:px-6 sm:pt-20 md:pb-24">
      <div className="flex flex-col items-start gap-5 rounded-[2px] border border-t-[3px] border-border-strong border-t-accent bg-surface p-6 sm:p-10">
        <p className="font-mono text-xs font-bold tracking-[0.22em] text-accent uppercase">
          404 // PAGE NOT FOUND
        </p>
        <h1 className="text-2xl font-semibold tracking-[-0.02em] sm:text-title">
          Page not found
        </h1>
        <p className="text-sm text-muted">
          Nothing lives at{' '}
          <code className="border border-border bg-bg px-1.5 py-0.5 font-mono text-xs break-all text-text">
            {pathname}
          </code>
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to="/projects"
            className="inline-flex h-10 items-center rounded-none border border-l-[5px] border-border-strong border-l-accent bg-border-strong px-5 font-mono text-xs font-bold tracking-[0.12em] text-bg uppercase focus-ring transition-colors duration-150 ease-out hover:border-accent hover:bg-accent hover:text-[#e2dac4]"
          >
            All projects
          </Link>
          <Link
            to="/"
            onClick={handleWalkMap}
            className="inline-flex h-10 items-center rounded-none border border-l-[5px] border-border-strong bg-bg px-5 font-mono text-xs font-bold tracking-[0.12em] text-text uppercase focus-ring transition-colors duration-150 ease-out hover:bg-border-strong hover:text-bg"
          >
            Walk the map
          </Link>
        </div>
      </div>
    </div>
  )
}
