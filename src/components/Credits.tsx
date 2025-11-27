import { content } from '../content'
import { useI18n } from '../i18nCore'

export default function Credits() {
  const { t } = useI18n()
  return (
    <div className="container narrow">
      <h2>{t('section_credits')}</h2>
      <ul className="credits">
        {content.credits.map(c => (
          <li key={c.title}>
            <span className="credit-title">{c.title}</span>
            <span className="credit-role">{c.role}</span>
            <span className="credit-year">{c.year}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}