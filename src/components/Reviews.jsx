import { useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { reviewsList } from '../data/reviews';
import { siteConfig } from '../data/siteConfig';

export default function Reviews() {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || !track.clientWidth) return;
    const index = Math.round(track.scrollLeft / (track.firstElementChild?.clientWidth || track.clientWidth));
    setActiveIndex(Math.max(0, Math.min(reviewsList.length - 1, index)));
  };

  const scrollToSlide = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(reviewsList.length - 1, index));
    const child = track.children[clamped];
    if (child) {
      child.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    }
    setActiveIndex(clamped);
  };

  return (
    <section id="reviews" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Community Feedback</span>
          <h2 className="section-title">What Our Members Say.</h2>
          <p className="section-subtitle">
            Sample feedback layout ready to be connected to your gym’s genuine Google reviews.
          </p>
        </div>

        <div className="carousel-controls">
          <div className="carousel-dots" role="tablist" aria-label="Member review slides">
            {reviewsList.map((review, index) => (
              <button
                key={review.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                aria-label={`View review ${index + 1}`}
                className={`carousel-dot ${activeIndex === index ? 'is-active' : ''}`}
                onClick={() => scrollToSlide(index)}
              />
            ))}
          </div>

          <div className="carousel-arrows">
            <button
              type="button"
              className="icon-btn"
              aria-label="Previous review"
              disabled={activeIndex === 0}
              onClick={() => scrollToSlide(activeIndex - 1)}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Next review"
              disabled={activeIndex === reviewsList.length - 1}
              onClick={() => scrollToSlide(activeIndex + 1)}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="carousel-track"
          onScroll={handleScroll}
          aria-roledescription="carousel"
          aria-label="Member reviews"
        >
          {reviewsList.map((review) => (
            <article key={review.id} className="carousel-slide carousel-slide--review">
              <div className="review-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={16}
                        fill="#355A43"
                        color="#355A43"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="placeholder-pill">Sample</span>
                </div>

                <p className="review-text">“{review.text}”</p>

                <div className="review-author">
                  <div className="review-avatar" aria-hidden="true">
                    {review.memberName.slice(0, 1)}
                  </div>
                  <div>
                    <div className="review-name">{review.memberName}</div>
                    <div className="review-role">{review.memberRole}</div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="reviews-footer">
          <a
            href={siteConfig.contact.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary"
          >
            <span>Read More Reviews</span>
            <ExternalLink size={16} aria-hidden="true" />
          </a>
          <p className="helper-note">
            Placeholder cards only — connect “Read More Reviews” to your live Google Business
            reviews URL in src/data/siteConfig.js.
          </p>
        </div>
      </div>
    </section>
  );
}
