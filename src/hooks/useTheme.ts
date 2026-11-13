import { useCallback, useEffect, useRef, useState } from 'react'

export type Theme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'willfred-theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'

function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark'
}

/** Reads the explicit choice the visitor made, if any. Storage can throw in private mode. */
function readStoredTheme(): Theme | null {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    return isTheme(saved) ? saved : null
  } catch {
    return null
  }
}

function prefersDark(): boolean {
  return typeof window.matchMedia === 'function' && window.matchMedia(DARK_QUERY).matches
}

/**
 * Resolves the starting theme without overriding the OS preference:
 * an explicit past choice wins, then whatever the boot script in index.html already
 * applied (keeps the first paint and React's first render identical), then the OS.
 */
function resolveInitialTheme(): Theme {
  const stored = readStoredTheme()
  if (stored) return stored

  const applied = document.documentElement.dataset.theme
  if (isTheme(applied)) return applied

  return prefersDark() ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(resolveInitialTheme)
  // Only an explicit toggle is persisted — merely visiting must not pin the
  // visitor to whichever mode their OS happened to be in.
  const shouldPersist = useRef(false)

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme

    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#191a18' : '#f4f1ea')

    if (shouldPersist.current) {
      shouldPersist.current = false
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, theme)
      } catch {
        // Storage unavailable: the toggle still works for this session.
      }
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    shouldPersist.current = true
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }, [])

  return { theme, toggleTheme }
}
