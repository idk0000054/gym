import { siteConfig } from '../data/siteConfig';

export default function TrustIndicators() {
  return (
    <section className="trust-section" aria-label="Gym highlights">
      <div className="container">
        <div className="trust-grid">
          {siteConfig.trustIndicators.map((stat) => (
            <div key={stat.id} className="trust-card">
              <div className="trust-value">{stat.value}</div>
              <div className="trust-label">{stat.label}</div>
              <div className="trust-sub">{stat.sublabel}</div>
            </div>
          ))}
        </div>
        <p className="helper-note">{siteConfig.trustNote}</p>
      </div>
    </section>
  );
}
