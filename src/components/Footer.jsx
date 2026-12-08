import { siteConfig } from '../data/siteConfig';

export default function Footer({ onOpenLegal }) {
  const { brandName, navLinks, contact, footer } = siteConfig;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-link" style={{ marginBottom: '10px' }}>
              <span className="brand-mark" aria-hidden="true">
                YG
              </span>
              <span className="brand-name">{brandName}</span>
            </div>
            <p style={{ fontSize: '0.875rem', color: '#66716A', lineHeight: 1.55, maxWidth: '38ch' }}>
              {footer.intro}
            </p>
          </div>

          <div>
            <h3 style={{ fontSize: '0.8125rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#66716A', marginBottom: '10px' }}>
              Quick Links
            </h3>
            <nav className="footer-links" aria-label="Footer navigation">
              {navLinks.map((item) => (
                <a key={item.href} href={item.href} className="footer-link">
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 style={{ fontSize: '0.8125rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#66716A', marginBottom: '10px' }}>
              Contact
            </h3>
            <div style={{ fontSize: '0.875rem', color: '#66716A', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <span>{contact.addressLine1}</span>
              <span>{contact.displayPhone}</span>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
                style={{ minHeight: 'auto' }}
              >
                Instagram: {contact.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {footer.copyrightYear} {brandName}. All rights reserved.
          </span>
          <div className="footer-legal">
            <button
              type="button"
              className="legal-btn"
              onClick={() => onOpenLegal('privacy')}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              className="legal-btn"
              onClick={() => onOpenLegal('terms')}
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
