import { useState } from 'react'

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  message: '',
}

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (submitted) {
      setSubmitted(false)
    }
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.phone.trim()) next.phone = 'Please enter your phone number.'
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim()) next.message = 'Please enter a message.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSubmitted(false)
      return
    }
    setErrors({})
    setSubmitted(true)
    setForm(INITIAL_FORM)
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact__glow contact__glow--left" aria-hidden="true" />
      <div className="contact__glow contact__glow--right" aria-hidden="true" />

      <div className="container contact__inner">
        <div className="section-header">
          <h2 id="contact-title" className="section-heading">
            Connect with Our Digital Marketing Experts
          </h2>
          <p className="section-subtitle contact__subtitle">
            Reach Out for Tailored Strategies and Results-Driven Solutions.
            <br />
            Let&apos;s Elevate Your Online Presence Together
          </p>
        </div>

        <form className="contact-card" onSubmit={handleSubmit} noValidate>
          <div className="contact-card__grid">
            <div className="contact-card__fields">
              <div className="field">
                <label htmlFor="contact-name" className="field__label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`field__input${errors.name ? ' field__input--error' : ''}`}
                />
                {errors.name && (
                  <p id="contact-name-error" className="field__error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="contact-phone" className="field__label">
                  Phone
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Enter your Number"
                  value={form.phone}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                  className={`field__input${errors.phone ? ' field__input--error' : ''}`}
                />
                {errors.phone && (
                  <p id="contact-phone-error" className="field__error" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="contact-email" className="field__label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your Total No of Vehicles:"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`field__input${errors.email ? ' field__input--error' : ''}`}
                />
                {errors.email && (
                  <p id="contact-email-error" className="field__error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="field field--textarea">
              <label htmlFor="contact-message" className="field__label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Enter your Message."
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? 'contact-message-error' : undefined
                }
                className={`field__textarea${errors.message ? ' field__input--error' : ''}`}
              />
              {errors.message && (
                <p id="contact-message-error" className="field__error" role="alert">
                  {errors.message}
                </p>
              )}
            </div>
          </div>

          {submitted && (
            <p className="contact-card__success" role="status">
              Thank you for reaching out. Our digital marketing team will get
              back to you shortly.
            </p>
          )}

          <div className="contact-card__actions">
            <button type="submit" className="btn btn-primary btn-primary-lg">
              Get started
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
