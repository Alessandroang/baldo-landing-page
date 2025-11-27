import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { ThemeCtx, type Theme, type ThemeValue } from './themeCore'

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('theme') as Theme) || 'dark')
  useEffect(() => { localStorage.setItem('theme', theme) }, [theme])
  const value = useMemo<ThemeValue>(() => ({ theme, toggle: () => setTheme(t => (t === 'dark' ? 'light' : 'dark')) }), [theme])
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>
}

export default ThemeProvider