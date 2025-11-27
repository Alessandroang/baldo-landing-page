import { useEffect, useRef, useState } from 'react'
import { content } from '../content'
import { useI18n } from '../i18nCore'

export default function Showreel() {
  const { t } = useI18n()
  const imgs = content.galleryImages
  const loopImgs = [...imgs, ...imgs]
  const [index, setIndex] = useState(0)
  const [noTransition, setNoTransition] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex(i => {
        const next = i + 1
        if (next === imgs.length) {
          setNoTransition(true)
          requestAnimationFrame(() => setNoTransition(false))
          return 0
        }
        return next
      })
    }, 3000)
    return () => clearInterval(id)
  }, [imgs.length])
  return (
    <div className="container">
      <h2>{t('section_showreel')}</h2>
      <div className="slider" aria-label="Galleria immagini">
        <div
          ref={trackRef}
          className={`slider-track ${noTransition ? 'no-transition' : ''}`}
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {loopImgs.map((src, i) => (
            <div key={`${i}-${src}`} className="slider-slide">
              <img src={src} alt="Showreel" loading="lazy" onError={(e) => { e.currentTarget.src = '/vite.svg' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}