import { useEffect, useRef, useState } from 'react'
import { TESTIMONIALS } from '../data/content'
import { ArrowLeftIcon, ArrowRightIcon, PlayIcon, QuoteIcon } from './Icons'

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)
  const playBtnRef = useRef(null)
  const closeBtnRef = useRef(null)

  const current = TESTIMONIALS[activeIndex]

  const goPrev = () =>
    setActiveIndex((idx) => (idx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)

  const goNext = () =>
    setActiveIndex((idx) => (idx + 1) % TESTIMONIALS.length)

  useEffect(() => {
    if (!modalOpen) return
    closeBtnRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setModalOpen(false)
        playBtnRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [modalOpen])

  const closeModal = () => {
    setModalOpen(false)
    playBtnRef.current?.focus()
  }

  return (
    <section
      id="testimonials"
      className="testimonials"
      aria-labelledby="testimonials-title"
    >
      <div className="container">
        <div className="section-header">
          <h2 id="testimonials-title" className="section-heading">
            What Our Pharma Partners Say
          </h2>
          <p className="section-subtitle">
            Driving Transformations, One Brand at a Time
          </p>
        </div>

        <article className="testimonial-card" aria-live="polite">
          <div className="testimonial-card__media testimonial-card__media--video">
            <img
              src={current.thumbnail}
              alt={`Video testimonial from ${current.name}`}
              width="600"
              height="464"
              loading="lazy"
              decoding="async"
              className="testimonial-card__thumb"
            />
            <button
              ref={playBtnRef}
              type="button"
              className="testimonial-card__play"
              aria-label={`Preview testimonial from ${current.name}`}
              onClick={() => setModalOpen(true)}
            >
              <PlayIcon />
            </button>
          </div>

          <div className="testimonial-card__body">
            <div className="testimonial-card__header">
              <div className="testimonial-card__author">
                <img
                  src={current.avatar}
                  alt=""
                  width="80"
                  height="80"
                  loading="lazy"
                  decoding="async"
                  className="testimonial-card__avatar"
                />
                <span className="testimonial-card__name">{current.name}</span>
              </div>
              <div className="testimonial-card__quote-mark">
                <QuoteIcon />
              </div>
            </div>

            <blockquote className="testimonial-card__quote">
              {current.quote}
            </blockquote>
          </div>
        </article>

        <div className="testimonial-controls" aria-label="Testimonial navigation">
          <button
            type="button"
            className="testimonial-controls__btn"
            aria-label="Previous testimonial"
            disabled={TESTIMONIALS.length <= 1}
            onClick={goPrev}
          >
            <ArrowLeftIcon />
          </button>
          <button
            type="button"
            className="testimonial-controls__btn"
            aria-label="Next testimonial"
            disabled={TESTIMONIALS.length <= 1}
            onClick={goNext}
          >
            <ArrowRightIcon />
          </button>
        </div>
      </div>

      {modalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="testimonial-modal-title"
          onClick={closeModal}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button
              ref={closeBtnRef}
              type="button"
              className="modal-panel__close"
              aria-label="Close testimonial preview"
              onClick={closeModal}
            >
              &times;
            </button>
            <h3 id="testimonial-modal-title" className="modal-panel__title">
              {current.name}
            </h3>
            <p className="modal-panel__quote">&ldquo;{current.quote}&rdquo;</p>
            <p className="modal-panel__note">
              Plot twist, Pratik Dhere: this play button is all dressed up with
              nowhere to go&mdash;the video file wasn&apos;t inside the Figma!
              Send it over and Tabish starts talking immediately.
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
