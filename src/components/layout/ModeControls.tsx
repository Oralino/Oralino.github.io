import { useLocation } from 'react-router'
import { useTransition } from './TransitionContext.tsx'

export default function ModeControls() {
  const { pathname } = useLocation()
  const { theme, wipeNavigate, wipeTheme } = useTransition()
  const isMap = pathname === '/'

  return (
    <div className={isMap ? 'controls controls--map' : 'controls'}>
      <div className="switch" role="group" aria-label="Site mode">
        <button
          type="button"
          aria-pressed={isMap}
          onClick={() => wipeNavigate('/')}
        >
          Map
        </button>
        <button
          type="button"
          aria-pressed={!isMap}
          onClick={() => wipeNavigate('/projects')}
        >
          Projects
        </button>
      </div>
      {!isMap && (
        <div className="switch" role="group" aria-label="Colour theme">
          <button
            type="button"
            aria-pressed={theme === 'dark'}
            onClick={() => wipeTheme('dark')}
          >
            Dark
          </button>
          <button
            type="button"
            aria-pressed={theme === 'paper'}
            onClick={() => wipeTheme('paper')}
          >
            Paper
          </button>
        </div>
      )}
    </div>
  )
}
