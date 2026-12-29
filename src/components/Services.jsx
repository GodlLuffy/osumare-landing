import { SERVICES } from '../data/content'
import { ServiceIcon } from './Icons'

export default function Services() {
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-header">
          <h2 id="services-title" className="section-heading">
            Our Service Offerings
          </h2>
          <p className="section-subtitle">
            Strategies that Drive Property Market Excellence
          </p>
        </div>

        <ul className="services__grid">
          {SERVICES.map((service) => (
            <li key={service.id} className="service-card">
              <div className="service-card__icon">
                <ServiceIcon name={service.icon} />
              </div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.description}</p>
            </li>
          ))}
        </ul>

        <div className="services__cta">
          <a href="#contact" className="btn btn-primary">
            Get started
          </a>
        </div>
      </div>
    </section>
  )
}
