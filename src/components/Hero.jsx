import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function Hero() {
  const { hero } = siteConfig;

  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div>
          <span className="hero-eyebrow">{hero.eyebrow}</span>
          <h1 className="hero-title">{hero.heading}</h1>
          <p className="hero-subtitle">{hero.subheading}</p>

          <div className="hero-actions">
            <a href="#plans" className="btn btn--primary">
              <span>{hero.primaryCta}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#free-trial" className="btn btn--secondary">
              {hero.secondaryCta}
            </a>
          </div>
        </div>

        <div className="hero-media">
          <img
            src={hero.image}
            alt={hero.imageAlt}
            width="1200"
            height="900"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
