import { content } from '../content'
import { useI18n } from '../i18nCore'
import { useEffect, useState } from 'react'

export default function Hero() {
  const { t } = useI18n()
  const [dim, setDim] = useState(false)
  useEffect(() => {
    const onScroll = () => setDim((window.scrollY || document.documentElement.scrollTop) > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className={`hero ${dim ? 'dim' : ''}`}>
      <div className="hero-media">
        <img className="hero-img" src={content.profileImage} alt={content.name} />
      </div>
      <div className="hero-content">
        <h1 className="hero-title">{content.name}</h1>
        <p className="hero-sub">{t('hero_role')}</p>
        <div className="hero-cta">
          <a href="#showreel" className="btn primary">{t('hero_cta_showreel')}</a>
          <a href="#contact" className="btn">{t('hero_cta_book')}</a>
        </div>
      </div>
    </div>
  )
}