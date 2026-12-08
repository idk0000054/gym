import { facilitiesList } from '../data/facilities';

export default function Facilities() {
  return (
    <section id="facilities" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Training Spaces</span>
          <h2 className="section-title">Everything You Need to Progress.</h2>
          <p className="section-subtitle">
            Clean, organized training zones built to support beginners and regular lifters
            without crowding.
          </p>
        </div>

        <div className="facilities-grid">
          {facilitiesList.map((facility) => (
            <article key={facility.id} className="facility-card">
              <div className="facility-media">
                <img
                  src={facility.image}
                  alt={facility.imageAlt}
                  loading="lazy"
                  width="640"
                  height="480"
                />
              </div>
              <div className="facility-body">
                <span className="facility-cat">{facility.category}</span>
                <h3 className="facility-name">{facility.name}</h3>
                <p className="facility-desc">{facility.description}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="helper-note">
          Sample facility layout — confirm final zones and equipment inventory before launch.
        </p>
      </div>
    </section>
  );
}
