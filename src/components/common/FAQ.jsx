import { ChevronDown } from "lucide-react";
import React, { useState } from "react";

export default function FAQ({ faqs }) {
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="container section-block faq-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Help & Support</span>
          <h2>Frequently asked questions</h2>
        </div>
      </div>

      <div className="faq-list">
        {faqs.map((faq) => (
          <div key={faq.id} className="faq-item">
            <button
              className="faq-question"
              onClick={() => toggleFAQ(faq.id)}
              aria-expanded={openId === faq.id}
            >
              <span>{faq.question}</span>
              <ChevronDown
                size={20}
                className={`faq-icon ${openId === faq.id ? "open" : ""}`}
              />
            </button>
            {openId === faq.id && <div className="faq-answer">{faq.answer}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}
