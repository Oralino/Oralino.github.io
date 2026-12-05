import { useEffect, useState } from 'react'

export type Theme = 'dark' | 'paper'

function readStored(): Theme | null {
  try {
    const value = localStorage.getItem('theme')
    if (value === 'paper' || value === 'light') return 'paper'
    if (value === 'dark') return 'dark'
    return null
  } catch {
    return null
  }
}

// The initial attribute is set by the inline script in index.html.
function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'paper' ? 'paper' : 'dark'
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => {
    const stored = readStored()
    return stored ?? currentTheme()
  })

  useEffect(() => {
    const root = document.documentElement
    if (root.dataset.theme === theme) return
    root.classList.add('theme-switching')
    root.dataset.theme = theme
    const frame = requestAnimationFrame(() =>
      root.classList.remove('theme-switching'),
    )
    return () => {
      cancelAnimationFrame(frame)
      root.classList.remove('theme-switching')
    }
  }, [theme])

  function setTheme(next: Theme) {
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage unavailable (private mode): choice lasts for this page view only.
    }
    setThemeState(next)
  }

  function toggle() {
    setTheme(theme === 'dark' ? 'paper' : 'dark')
  }

  return { theme, setTheme, toggle }
}
