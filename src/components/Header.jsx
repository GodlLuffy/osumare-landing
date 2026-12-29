import { useEffect, useState } from 'react'
import logoImg from '../assets/images/osumare-logo.webp'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <a href="#top" className="site-header__logo" aria-label="Osumare home">
          <img
            src={logoImg}
            alt="Osumare Marketing Solutions"
            width="161"
            height="90"
            decoding="async"
          />
        </a>
        <a href="#contact" className="btn btn-outline site-header__cta">
          Contact us
        </a>
      </div>
    </header>
  )
}
