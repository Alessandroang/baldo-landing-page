import { useEffect, useState } from 'react'

export default function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop
      setShow(y > 350)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const goTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  return (
    <button
      className={`backtop ${show ? 'show' : ''}`}
      aria-label="Torna su"
      onClick={goTop}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 5l-7 7h4v7h6v-7h4l-7-7z" fill="currentColor"/>
      </svg>
    </button>
  )
}