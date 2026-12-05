import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useTheme, type Theme } from '../../hooks/useTheme.ts'

export interface TransitionContextValue {
  theme: Theme
  irisClosed: boolean
  wipeNavigate: (to: string) => void
  wipeTheme: (next: Theme) => void
}

const IRIS_CLOSE_MS = 560
const IRIS_OPEN_DELAY_MS = 80

export const TransitionContext = createContext<TransitionContextValue>({
  theme: 'dark',
  irisClosed: false,
  wipeNavigate: () => {},
  wipeTheme: () => {},
})

export function useTransition(): TransitionContextValue {
  return useContext(TransitionContext)
}

export function useTransitionController(): TransitionContextValue {
  const { theme, setTheme } = useTheme()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [irisClosed, setIrisClosed] = useState(false)

  const closeTimerRef = useRef<number | null>(null)
  const openTimerRef = useRef<number | null>(null)

  const clearTimers = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current)
      openTimerRef.current = null
    }
  }, [])

  useEffect(() => clearTimers, [clearTimers])

  const runWipe = useCallback(
    (action: () => void) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        clearTimers()
        setIrisClosed(false)
        action()
        return
      }
      clearTimers()
      setIrisClosed(true)
      closeTimerRef.current = window.setTimeout(() => {
        closeTimerRef.current = null
        action()
        openTimerRef.current = window.setTimeout(() => {
          openTimerRef.current = null
          setIrisClosed(false)
        }, IRIS_OPEN_DELAY_MS)
      }, IRIS_CLOSE_MS)
    },
    [clearTimers],
  )

  const wipeNavigate = useCallback(
    (to: string) => {
      if (to === pathname) return
      runWipe(() => {
        void navigate(to)
      })
    },
    [navigate, pathname, runWipe],
  )

  const wipeTheme = useCallback(
    (next: Theme) => {
      if (next === theme) return
      runWipe(() => {
        setTheme(next)
      })
    },
    [runWipe, setTheme, theme],
  )

  return useMemo(
    () => ({
      theme,
      irisClosed,
      wipeNavigate,
      wipeTheme,
    }),
    [irisClosed, theme, wipeNavigate, wipeTheme],
  )
}
