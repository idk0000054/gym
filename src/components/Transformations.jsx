import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { transformationsList } from '../data/transformations';

export default function Transformations() {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || !track.clientWidth) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    setActiveIndex(Math.max(0, Math.min(transformationsList.length - 1, index)));
  };

  const scrollToSlide = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(transformationsList.length - 1, index));
    const child = track.children[clamped];
    if (child) {
      child.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    }
    setActiveIndex(clamped);
  };

  return (
    <section id="transformations" className="section section--alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Member Progress</span>
          <h2 className="section-title">Real People. Real Progress.</h2>
          <p className="section-subtitle">
            Swipe through sample transformation layouts. Replace placeholders with verified
            member stories and photos once approved.
          </p>
        </div>

        <div className="carousel-controls">
          <div className="carousel-dots" role="tablist" aria-label="Transformation slides">
            {transformationsList.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                aria-label={`View transformation ${index + 1}`}
                className={`carousel-dot ${activeIndex === index ? 'is-active' : ''}`}
                onClick={() => scrollToSlide(index)}
              />
            ))}
          </div>

          <div className="carousel-arrows">
            <button
              type="button"
              className="icon-btn"
              aria-label="Previous transformation"
              disabled={activeIndex === 0}
              onClick={() => scrollToSlide(activeIndex - 1)}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Next transformation"
              disabled={activeIndex === transformationsList.length - 1}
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
          aria-label="Member transformation stories"
        >
          {transformationsList.map((item) => (
            <article key={item.id} className="carousel-slide transform-card">
              <div className="transform-meta">
                <div>
                  <h3 className="transform-name">{item.memberName}</h3>
                  <p className="transform-goal">
                    {item.goal} · {item.duration}
                  </p>
                </div>
                <span className="placeholder-pill">Sample Placeholder</span>
              </div>

              <div className="transform-compare">
                <div className="transform-pane">
                  <img
                    src={item.beforeImage}
                    alt={`${item.memberName} before placeholder`}
                    loading="eager"
                    width="360"
                    height="440"
                  />
                  <div className="transform-tag">{item.beforeLabel}</div>
                </div>
                <div className="transform-pane">
                  <img
                    src={item.afterImage}
                    alt={`${item.memberName} after placeholder`}
                    loading="eager"
                    width="360"
                    height="440"
                  />
                  <div className="transform-tag transform-tag--after">{item.afterLabel}</div>
                </div>
              </div>

              <p className="transform-desc">{item.description}</p>
            </article>
          ))}
        </div>

        <p className="helper-note">
          Sample placeholders shown for layout review. Individual fitness outcomes vary based on
          consistency, nutrition, and starting point — no results are guaranteed.
        </p>
      </div>
    </section>
  );
}
