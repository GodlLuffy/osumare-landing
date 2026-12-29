import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import DigitalMastery from './components/DigitalMastery'
import Services from './components/Services'
import LandscapeInsights from './components/LandscapeInsights'
import ConversionSection from './components/ConversionSection'
import ExpertiseSection from './components/ExpertiseSection'
import PeaceOfMind from './components/PeaceOfMind'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <DigitalMastery />
        <Services />
        <LandscapeInsights />
        <ConversionSection />
        <ExpertiseSection />
        <div className="ambient-band">
          <div className="ambient-band__glow ambient-band__glow--left" aria-hidden="true" />
          <div className="ambient-band__glow ambient-band__glow--right" aria-hidden="true" />
          <PeaceOfMind />
          <Testimonials />
        </div>
        <FAQ />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
