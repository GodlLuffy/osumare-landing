import digitalMasteryImg from '../assets/images/digital-mastery.webp'

export default function DigitalMastery() {
  return (
    <section id="about" className="mastery" aria-labelledby="mastery-title">
      <div className="container">
        <h2 id="mastery-title" className="section-heading section-heading--center">
          Real Estate-Focused Digital Mastery
        </h2>

        <div className="mastery__grid">
          <div className="mastery__media">
            <img
              src={digitalMasteryImg}
              alt="Illustration of a marketer pushing a rising blue growth arrow"
              width="525"
              height="365"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="mastery__copy">
            <h3 className="mastery__heading">
              Unlock the Potential of Digital Real Estate Excellence
            </h3>
            <p className="mastery__text">
              At Osumare, we understand that the real estate landscape demands a
              digital presence that aligns with the intricacies of property
              marketing. Our range of specialized services is meticulously
              designed to catapult your brand&apos;s success in the
              ever-evolving digital property market.
            </p>
            <a href="#contact" className="btn btn-primary">
              Get started
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
