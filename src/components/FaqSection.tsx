import { useState } from 'react';
import { SHARED_FAQS } from '../content/siteData';
import { AccordionChevronIcon } from './Icons';

interface FaqSectionProps {
  containerClass?: string;
}

export function FaqSection({ containerClass = 'about-page-faq' }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="section">
      <div className={`w-layout-blockcontainer container ${containerClass} w-container`}>
        <div className="faq-row">
          <div className="faq-column">
            <div className="faq-text-box faq-left-heading">
              <h2
                scroll=""
                text-split=""
                words-slide-up=""
                duration="0.3"
                className="h2-main-heading two-column-size"
              >
                Got Questions? We’ve Got THE Crunch.
              </h2>
              <div className="text-box">
                <p delay="0.3" fade-up="" duration="0.3" className="paragraph">
                  From Mithila sourcing to roasting methods and freshness tips, here are honest
                  answers to what snack lovers ask us most.
                </p>
              </div>
            </div>
          </div>

          <div duration="0.4" fade-up="" className="faq-column-right">
            {SHARED_FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="accordion-toggle w-dropdown">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    className={`faq-question w-dropdown-toggle${isOpen ? ' w--open' : ''}`}
                    onClick={() => toggle(idx)}
                  >
                    <div className="faq-question-title bold">{faq.question}</div>
                    <div className="faq-arrow-wrapper">
                      <div className="faq-arrow-icon w-embed">
                        <AccordionChevronIcon />
                      </div>
                    </div>
                  </button>
                  <div className={`faq-answer w-dropdown-list${isOpen ? ' w--open' : ''}`}>
                    <div className="faq-content">
                      <p className="faq-answer-text">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
