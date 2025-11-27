import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { I18nCtx, dict, type I18nValue, type Locale } from './i18nCore'

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('it')
  const value = useMemo<I18nValue>(() => ({ locale, setLocale, t: (k) => dict[k][locale] }), [locale])
  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>
}

export default I18nProvider