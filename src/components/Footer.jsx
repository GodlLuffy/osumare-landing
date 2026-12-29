import logoImg from '../assets/images/osumare-logo.webp'
import { FOOTER_MENU, SOCIAL_LINKS } from '../data/content'
import { MailIcon, PhoneIcon, SocialIcon } from './Icons'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__card">
          <div className="site-footer__brand">
            <a href="#top" className="site-footer__logo" aria-label="Osumare home">
              <img
                src={logoImg}
                alt="Osumare Marketing Solutions"
                width="137"
                height="76"
                loading="lazy"
                decoding="async"
              />
            </a>
            <p className="site-footer__tagline">
              The best digital marketing agency in Pune with a proven track
              record of consistently delivering quality service.
            </p>

            <div className="site-footer__info-group">
              <h3 className="site-footer__heading">Address</h3>
              <address className="site-footer__address">
                Survey No. 43, Pathare
                <br />
                Thube Nagar, Nagar
                <br />
                Road, Kharadi, Pune-14,
                <br />
                Maharastra, India.
              </address>
            </div>

            <div className="site-footer__info-group">
              <h3 className="site-footer__heading site-footer__heading--lg">
                Contacts
              </h3>
              <ul className="site-footer__contacts">
                <li>
                  <a href="mailto:hello@osumare.in" className="site-footer__contact-link">
                    <MailIcon />
                    <span>hello@osumare.in</span>
                  </a>
                </li>
                <li>
                  <a href="tel:+918459876226" className="site-footer__contact-link">
                    <PhoneIcon />
                    <span>+91 8459 8762 26</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <nav className="site-footer__menu" aria-label="Footer navigation">
            <h3 className="site-footer__heading site-footer__heading--lg">Menu</h3>
            <ul className="site-footer__menu-list">
              {FOOTER_MENU.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="site-footer__menu-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__social">
            <h3 className="site-footer__heading site-footer__heading--lg">
              Social
            </h3>
            <ul className="site-footer__social-list">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className="site-footer__social-link"
                  >
                    <SocialIcon name={item.id} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="site-footer__copyright">
          &copy; 2023 Osumare. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
