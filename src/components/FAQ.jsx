import { useState } from 'react'
import { FAQ_ITEMS } from '../data/content'
import { ChevronDownIcon } from './Icons'

export default function FAQ() {
  const [openId, setOpenId] = useState('faq-3')

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="faq" className="faq" aria-labelledby="faq-title">
      <div className="container">
        <div className="section-header">
          <h2 id="faq-title" className="section-heading">
            Frequently Asked Questions
          </h2>
          <p className="section-subtitle faq__subtitle">
            Pinpoint your audience with precision, ensuring your marketing
            efforts reach those most likely to engage with your brand.
          </p>
        </div>

        <div className="faq__accordion">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id
            const panelId = `${item.id}-panel`
            const btnId = `${item.id}-btn`

            return (
              <div
                key={item.id}
                className={`faq-item${isOpen ? ' faq-item--open' : ''}`}
              >
                <h3 className="faq-item__heading">
                  <button
                    id={btnId}
                    type="button"
                    className="faq-item__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-item__chevron" aria-hidden="true">
                      <ChevronDownIcon />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="faq-item__panel"
                  hidden={!isOpen}
                >
                  <p className="faq-item__answer">{item.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
