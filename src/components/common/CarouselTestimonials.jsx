import React, { useState, useEffect, useRef } from "react";

export default function CarouselTestimonials({ testimonials }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef(null);

  // Auto-play functionality
  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    if (!isHovered) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex >= testimonials.length - 1 ? 0 : prevIndex + 1
        );
      }, 5000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [testimonials.length, isHovered]);

  const goToPrev = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex >= testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Get visible indicators
  const getVisibleDots = () => {
    const dots = [];
    for (let i = 0; i < testimonials.length; i++) {
dots.push(
        <button
          key={i}
          onClick={() => goToSlide(i)}
          className="ransition-all duration-300"
          aria-label="Go to testimonial"
        />
      );
    }
    return dots;
  };

  return (
    <section className="container section-block testimonials-section">
      <div className="section-heading observe-animate">
        <div>
          <span className="eyebrow animate-fade-in-up">Testimonials</span>
          <h2 className="animate-fade-in-up animation-delay-100">Loved by customers</h2>
        </div>
      </div>

      <div 
        className="carousel-container relative max-w-4xl mx-auto"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Testimonial Slide */}
        <div className="testimonial-slide relative h-64">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card absolute inset-0 bg-white rounded-2xl shadow-lg p-8 transition-all duration-500 transform"
            >
              <div className="testimonial-quote text-lg font-medium text-gray-700 mb-6 leading-relaxed">
                "{testimonial.text}"
              </div>
              <div className="testimonial-author flex items-center space-x-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.author}
                  className="author-image w-16 h-16 rounded-full object-cover border-4 border-primary-200 hover-scale-110 transition-transform"
                />
                <div>
                  <div className="author-name font-semibold text-gray-900">
                    {testimonial.author}
                  </div>
                  <div className="author-role text-sm text-gray-600">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={goToPrev}
          className="carousel-arrow left-arrow absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:bg-white hover-lift transition-all duration-300 z-20"
          aria-label="Previous testimonial"
        >
          <svg className="w-5 h-5 text-gray-600 hover:text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <button
          onClick={goToNext}
          className="carousel-arrow right-arrow absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:bg-white hover-lift transition-all duration-300 z-20"
          aria-label="Next testimonial"
        >
          <svg className="w-5 h-5 text-gray-600 hover:text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dots Navigation */}
        <div className="carousel-dots absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {getVisibleDots()}
        </div>
      </div>
    </section>
  );
}
