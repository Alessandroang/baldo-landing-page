//
import { useI18n } from '../i18nCore'

export default function About() {
  const { t } = useI18n()
  return (
    <div className="container narrow">
      <h2>{t('section_bio')}</h2>
      <p>{t('about_p1')}</p>
      <p>{t('about_p2')}</p>
    </div>
  )
}