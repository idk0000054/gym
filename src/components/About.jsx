import { siteConfig } from '../data/siteConfig';

export default function About() {
  const { about } = siteConfig;

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Our Philosophy</span>
          <h2 className="section-title">{about.heading}</h2>
          <p className="section-subtitle">{about.lead}</p>
        </div>

        <div className="about-grid">
          <div className="about-media">
            <img
              src={about.image}
              alt={about.imageAlt}
              loading="lazy"
              width="960"
              height="640"
            />
          </div>

          <div className="about-pillars">
            {about.pillars.map((pillar) => (
              <div key={pillar.title} className="pillar-card">
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-body">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
