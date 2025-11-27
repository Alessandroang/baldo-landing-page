import { useI18n } from '../i18nCore'

export default function Media() {
  const { t } = useI18n()
  return (
    <div className="container">
      <h2>{t('section_media')}</h2>
      <div className="press-grid">
        <a className="press-item" href="/press/biografia.txt" download>Biografia (TXT)</a>
        <a className="press-item" href="#" aria-disabled>Foto ad alta risoluzione</a>
        <a className="press-item" href="#showreel">Showreel</a>
        <a className="press-item" href="#" aria-disabled>Curriculum</a>
      </div>
      <p className="press-note">{t('press_note')}</p>
    </div>
  )
}