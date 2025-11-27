import { createContext, useContext } from 'react'

export type Theme = 'dark' | 'light'
export type ThemeValue = { theme: Theme; toggle: () => void }
export const ThemeCtx = createContext<ThemeValue | null>(null)

export function useTheme() {
  const ctx = useContext(ThemeCtx)
  if (!ctx) throw new Error('ThemeProvider missing')
  return ctx
}