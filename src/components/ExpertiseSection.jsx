import { EXPERTISE_ITEMS } from '../data/content'

export default function ExpertiseSection() {
  return (
    <section
      id="work"
      className="pillar-section pillar-section--expertise"
      aria-labelledby="expertise-title"
    >
      <div className="container">
        <h2 id="expertise-title" className="section-heading section-heading--center">
          Our Expertise in Action
        </h2>

        <ul className="pillar-grid">
          {EXPERTISE_ITEMS.map((item) => (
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
  )
}
