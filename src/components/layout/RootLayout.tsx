import { useEffect } from 'react'
import {
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigationType,
} from 'react-router'
import ModeControls from './ModeControls.tsx'
import {
  TransitionContext,
  useTransitionController,
} from './TransitionContext.tsx'

export default function RootLayout() {
  const transition = useTransitionController()
  const { pathname } = useLocation()
  const navigationType = useNavigationType()

  // On in-app navigation: jump to the top and move focus to <main>, so keyboard and
  // screen reader users start on the new page instead of the mode switch they clicked.
  // The map (/) focuses its own canvas, so it is left alone.
  useEffect(() => {
    if (navigationType === 'POP') return
    window.scrollTo(0, 0)
    if (pathname !== '/') {
      document.getElementById('main')?.focus({ preventScroll: true })
    }
  }, [navigationType, pathname])

  return (
    <TransitionContext value={transition}>
      {pathname !== '/' && (
        <a href="#main" className="skip-link focus-ring">
          Skip to content
        </a>
      )}
      <div className="grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <div
        className={transition.irisClosed ? 'iris closed' : 'iris'}
        aria-hidden="true"
      />
      <ModeControls />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Outlet />
      </main>
      <ScrollRestoration />
    </TransitionContext>
  )
}
