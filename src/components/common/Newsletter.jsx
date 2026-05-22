import { Mail, Send } from "lucide-react";
import React, { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-content">
        <div className="newsletter-icon">
          <Mail size={32} />
        </div>
        <div>
          <h3>Subscribe to our newsletter</h3>
          <p>Get exclusive deals, new arrivals, and styling tips delivered to your inbox.</p>
        </div>
      </div>

      <form className="newsletter-form" onSubmit={handleSubmit}>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />
        <button type="submit" className="button primary" aria-label="Subscribe to newsletter">
          <Send size={18} />
        </button>
      </form>

      {submitted && <div className="newsletter-success">Thanks for subscribing!</div>}
    </section>
  );
}
