import { LANDSCAPE_INSIGHTS } from '../data/content'
import weAreExpertImg from '../assets/images/we-are-expert.webp'
import { ServiceIcon } from './Icons'

export default function LandscapeInsights() {
  return (
    <section id="insights" className="landscape" aria-labelledby="landscape-title">
      <div className="container">
        <div className="section-header">
          <h2 id="landscape-title" className="section-heading">
            Navigating Real Estate&apos;s Digital Landscape
          </h2>
          <p className="section-subtitle">
            Insights for Real Estate Marketing Advantage
          </p>
        </div>

        <div className="landscape__layout">
          <ul className="landscape__list">
            {LANDSCAPE_INSIGHTS.map((item) => (
              <li key={item.id} className="feature-row">
                <div className="feature-row__icon">
                  <ServiceIcon name={item.icon} />
                </div>
                <div className="feature-row__copy">
                  <h3 className="feature-row__title">{item.title}</h3>
                  <p className="feature-row__desc">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="landscape__visual">
            <img
              src={weAreExpertImg}
              alt="Illustration of a marketing specialist presenting beside a board reading We Are Expert"
              width="679"
              height="758"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
