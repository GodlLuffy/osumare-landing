import heroHouseImg from '../assets/images/hero-house.webp'
import heroSkylineImg from '../assets/images/hero-skyline.webp'

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__glow" />
        <img
          src={heroSkylineImg}
          alt=""
          className="hero__skyline"
          width="1435"
          height="1024"
          decoding="async"
          loading="eager"
        />
      </div>

      <div className="container hero__content">
        <h1 id="hero-title" className="hero__title">
          Elevate <span className="hero__title-accent">Real Estate Success</span> with{' '}
          <br />
          Osumare&apos;s Digital Expertise
        </h1>
        <p className="hero__subtitle">
          Tailored Solutions for Thriving in the Digital Real Estate Landscape
        </p>
        <a href="#contact" className="btn btn-primary btn-primary-lg hero__cta">
          Get started
        </a>
        <div className="hero__illustration">
          <img
            src={heroHouseImg}
            alt="Illustrated house with a hanging sign reading We Need Marketing"
            width="805"
            height="557"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  )
}
