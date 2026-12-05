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

  useEffect(() => {
    if (navigationType !== 'POP') {
      window.scrollTo(0, 0)
    }
  }, [navigationType, pathname])

  return (
    <TransitionContext value={transition}>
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
