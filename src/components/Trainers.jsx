import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { trainersList } from '../data/trainers';

export default function Trainers() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleDetails = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="trainers" className="section section--alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Coaching Team</span>
          <h2 className="section-title">Meet Your Fitness Partners.</h2>
          <p className="section-subtitle">
            Supportive trainers focused on proper form, beginner comfort, and steady progress.
          </p>
        </div>

        <div className="trainers-grid">
          {trainersList.map((trainer) => {
            const isOpen = expandedId === trainer.id;
            return (
              <article key={trainer.id} className="trainer-card">
                <div className="trainer-media">
                  <img
                    src={trainer.image}
                    alt={trainer.imageAlt}
                    loading="lazy"
                    width="640"
                    height="480"
                  />
                </div>

                <div className="trainer-body">
                  <div className="trainer-head">
                    <div>
                      <h3 className="trainer-name">{trainer.name}</h3>
                      <p className="trainer-role">{trainer.designation}</p>
                    </div>
                    <span className="trainer-exp">{trainer.experience}</span>
                  </div>

                  <div className="trainer-tags">
                    {trainer.expertise.map((area) => (
                      <span key={area} className="trainer-tag">
                        {area}
                      </span>
                    ))}
                  </div>

                  <p className="trainer-intro">{trainer.shortIntro}</p>

                  {isOpen && (
                    <div
                      id={`trainer-details-${trainer.id}`}
                      className="trainer-detail-box"
                    >
                      <p>{trainer.fullBio}</p>
                      <p>
                        <strong>Typical Floor Hours:</strong> {trainer.availability}
                      </p>
                    </div>
                  )}

                  <div className="plan-cta-wrap">
                    <button
                      type="button"
                      className="btn btn--secondary btn--full"
                      aria-expanded={isOpen}
                      aria-controls={`trainer-details-${trainer.id}`}
                      onClick={() => toggleDetails(trainer.id)}
                    >
                      <span>{isOpen ? 'Hide Details' : 'View More Details'}</span>
                      {isOpen ? (
                        <ChevronUp size={18} aria-hidden="true" />
                      ) : (
                        <ChevronDown size={18} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="helper-note">
          Sample trainer profiles shown — replace with real team photos, names, and verified
          experience in src/data/trainers.js.
        </p>
      </div>
    </section>
  );
}
