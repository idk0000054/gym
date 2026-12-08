import { useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function Navbar({ isMenuOpen, onToggleMenu, onCloseMenu, onJoinClick }) {
  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseMenu();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen, onCloseMenu]);

  const handleLinkClick = () => {
    onCloseMenu();
  };

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#home" className="brand-link" aria-label={`${siteConfig.brandName} Home`}>
            <span className="brand-mark" aria-hidden="true">
              YG
            </span>
            <span className="brand-text">
              <span className="brand-name">{siteConfig.brandName}</span>
              <span className="brand-sub">{siteConfig.brandSubtitle}</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {siteConfig.navLinks.map((item) => (
              <a key={item.href} href={item.href} className="desktop-nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="btn btn--primary header-join-desktop"
              onClick={onJoinClick}
            >
              Join Now
            </button>

            <button
              type="button"
              className="menu-toggle"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={onToggleMenu}
            >
              {isMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <div
          className="drawer-backdrop"
          onClick={onCloseMenu}
          role="presentation"
        >
          <div
            id="mobile-navigation-drawer"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="drawer-top">
              <div className="brand-link">
                <span className="brand-mark" aria-hidden="true">
                  YG
                </span>
                <span className="brand-name">{siteConfig.brandName}</span>
              </div>
              <button
                type="button"
                className="menu-toggle"
                aria-label="Close navigation menu"
                onClick={onCloseMenu}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav className="drawer-nav" aria-label="Mobile sections">
              {siteConfig.navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="drawer-link"
                  onClick={handleLinkClick}
                >
                  <span>{item.label}</span>
                  <ChevronRight size={16} color="#66716A" aria-hidden="true" />
                </a>
              ))}
            </nav>

            <div className="drawer-cta">
              <button
                type="button"
                className="btn btn--primary btn--full"
                onClick={() => {
                  onCloseMenu();
                  onJoinClick();
                }}
              >
                Join Now
              </button>
              <a
                href="#free-trial"
                className="btn btn--secondary btn--full"
                onClick={handleLinkClick}
              >
                Book a Free Trial
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
