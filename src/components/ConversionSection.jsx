import optimizedPathImg from '../assets/images/optimized-path.webp'
import { CONVERSION_STRATEGIES } from '../data/content'

export default function ConversionSection() {
  return (
    <>
      <section
        id="conversions"
        className="conversions-intro"
        aria-labelledby="conversions-intro-title"
      >
        <div className="container">
          <div className="section-header">
            <h2 id="conversions-intro-title" className="section-heading">
              Driving Property Inquiries to Conversions
            </h2>
            <p className="section-subtitle">
              Streamlined Strategies for Real Estate Success
            </p>
          </div>

          <div className="conversions-intro__grid">
            <div className="conversions-intro__media">
              <img
                src={optimizedPathImg}
                alt="Illustrated home inspected with a magnifying glass"
                width="535"
                height="450"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="conversions-intro__copy">
              <h3 className="conversions-intro__heading">
                Optimized Path to Property Purchase
              </h3>
              <p className="conversions-intro__text">
                In the dynamic realm of real estate, the journey from a property
                inquiry to a successful conversion demands a well-crafted
                approach. At Osumare, we specialize in guiding potential buyers
                through this journey seamlessly, maximizing
                inquiries-turned-conversions with expert strategies.
              </p>
              <a href="#contact" className="btn btn-primary">
                Get started
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        className="pillar-section"
        aria-labelledby="conversions-grid-title"
      >
        <div className="container">
          <h2 id="conversions-grid-title" className="section-heading section-heading--center">
            Driving Property Inquiries to Conversions
          </h2>

          <ul className="pillar-grid">
            {CONVERSION_STRATEGIES.map((item) => (
              <li key={item.id} className="pillar-item">
                <div className="pillar-item__circle">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width="128"
                    height="128"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h3 className="pillar-item__title">{item.title}</h3>
                <p className="pillar-item__desc">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
