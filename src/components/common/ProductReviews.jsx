import { Star } from "lucide-react";
import React from "react";

export default function ProductReviews({ product }) {
  const stars = Array.from({ length: 5 }).map((_, i) => (
    <Star
      key={i}
      size={16}
      fill={i < Math.floor(product.rating) ? "currentColor" : "none"}
    />
  ));

  return (
    <section className="reviews-section">
      <h3>Customer Reviews</h3>
      
      <div className="rating-summary">
        <div className="rating-score">
          <div className="score-number">{product.rating}</div>
          <div className="score-stars">{stars}</div>
          <div className="score-count">Based on {product.reviewCount} reviews</div>
        </div>
      </div>

      <div className="reviews-list">
        {product.reviews.map((review, idx) => (
          <div key={idx} className="review-item">
            <div className="review-header">
              <div className="review-author">{review.author}</div>
              <div className="review-date">{review.date}</div>
            </div>
            <div className="review-stars">
              {Array.from({ length: review.rating }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </div>
            <p className="review-text">{review.text}</p>
          </div>
        ))}
      </div>

      <button className="button secondary">Load more reviews</button>
    </section>
  );
}
