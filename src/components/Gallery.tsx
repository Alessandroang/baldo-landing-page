import { content } from '../content'
import { useI18n } from '../i18nCore'

export default function Gallery() {
  const { t } = useI18n()
  return (
    <div className="container">
      <h2>{t('section_gallery')}</h2>
      <div className="grid gallery">
        {content.galleryImages.map((src, i) => (
          <img
            key={`${src}-${i}`}
            src={src}
            alt="Scena"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(e) => { e.currentTarget.src = '/vite.svg' }}
          />
        ))}
      </div>
    </div>
  )
}