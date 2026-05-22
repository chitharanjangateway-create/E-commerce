import React from "react";
import Testimonials from "../components/common/Testimonials";
import CarouselTestimonials from "../components/common/CarouselTestimonials";
import { products, testimonials } from "../data/products";

export default function CustomerReviews() {
  const productReviews = products.flatMap((product) =>
    product.reviews.map((review) => ({
      ...review,
      productName: product.name,
      productImage: product.image,
      id: `${product.id}-${review.author}`
    }))
  );

  return (
    <>
      <section className="container page-layout reviews-page">
        <div className="page-title">
          <span className="eyebrow">Company</span>
          <h1>Customer reviews</h1>
          <p>Real feedback from shoppers across our most-loved products.</p>
        </div>

        <div className="reviews-grid">
          {productReviews.map((review) => (
            <article key={review.id} className="review-card overflow-hidden">
              <img
                src={review.productImage}
                alt={review.productName}
                className="mb-4 h-40 w-full rounded-xl object-cover"
                loading="lazy"
              />
              <div className="review-card-top">
                <strong>{review.author}</strong>
                <span>{review.rating}/5</span>
              </div>
              <p>"{review.text}"</p>
              <div>
                <span>{review.productName}</span>
                <small>{review.date}</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured carousel testimonials */}
      <CarouselTestimonials testimonials={testimonials} />
      
      {/* Additional testimonials grid */}
      <Testimonials testimonials={testimonials} />
    </>
  );
}
