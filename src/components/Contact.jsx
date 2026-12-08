import { MapPin, Phone, Clock, MessageCircle, ExternalLink } from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../data/siteConfig';

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Contact() {
  const { contact } = siteConfig;

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Visit &amp; Connect</span>
          <h2 className="section-title">Contact &amp; Location.</h2>
          <p className="section-subtitle">
            Have questions about memberships, timings, or getting started? Reach out directly on
            WhatsApp or drop by for a tour.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-row">
              <span className="contact-icon" aria-hidden="true">
                <MapPin size={18} />
              </span>
              <div>
                <div className="contact-label">Gym Address</div>
                <div className="contact-val">
                  {contact.addressLine1}
                  <br />
                  {contact.addressLine2}
                </div>
              </div>
            </div>

            <div className="contact-row">
              <span className="contact-icon" aria-hidden="true">
                <Phone size={18} />
              </span>
              <div>
                <div className="contact-label">Contact Number</div>
                <div className="contact-val">{contact.displayPhone}</div>
              </div>
            </div>

            <div className="contact-row">
              <span className="contact-icon" aria-hidden="true">
                <Clock size={18} />
              </span>
              <div>
                <div className="contact-label">Opening Hours</div>
                <div className="contact-val">
                  {contact.hours.map((item) => (
                    <div key={item.days}>
                      <strong>{item.days}:</strong> {item.time}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="contact-row">
              <span className="contact-icon" aria-hidden="true">
                <InstagramIcon />
              </span>
              <div>
                <div className="contact-label">Instagram</div>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-val"
                  style={{ textDecoration: 'underline' }}
                >
                  {contact.instagramHandle}
                </a>
              </div>
            </div>

            <div className="contact-actions">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--full"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="contact-card">
            <div className="map-placeholder">
              <span className="placeholder-pill">Google Maps Location</span>
              <h3 style={{ fontSize: '1.0625rem', fontWeight: 700 }}>
                Directions &amp; Parking
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#66716A', lineHeight: 1.55 }}>
                Connect your exact Google Maps pin and embed URL in{' '}
                <code>src/data/siteConfig.js</code> once your gym address is finalized.
              </p>
              <a
                href={contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                <span>Open in Google Maps</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>

            <p className="helper-note">
              Address, phone, and WhatsApp number are configurable placeholders until real gym
              contact details are provided.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
