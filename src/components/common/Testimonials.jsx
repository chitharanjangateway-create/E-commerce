import React from "react";

export default function Testimonials({ testimonials }) {
  return (
    <section className="container section-block testimonials-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Testimonials</span>
          <h2>Loved by customers</h2>
        </div>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="testimonial-card">
            <div className="testimonial-quote">"{testimonial.text}"</div>
            <div className="testimonial-author">
              <img
                src={testimonial.image}
                alt={testimonial.author}
                className="author-image"
              />
              <div>
                <div className="author-name">{testimonial.author}</div>
                <div className="author-role">{testimonial.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
