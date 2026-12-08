import { useEffect } from 'react';
import { X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const legalContent = {
  privacy: {
    title: 'Privacy Policy (Placeholder)',
    paragraphs: [
      `This Privacy Policy is a starter placeholder for ${siteConfig.brandName}. Replace this text with your official privacy notice before launching live.`,
      'Inquiry details entered in the Free Trial or Membership selection forms remain in your browser session in this initial frontend version and are not stored on a server.',
      'Once backend booking and Razorpay payment verification are integrated, update this policy to state how contact details, trial bookings, and payment confirmations are handled.',
    ],
  },
  terms: {
    title: 'Terms and Conditions (Placeholder)',
    paragraphs: [
      `These Terms and Conditions are a starter placeholder for ${siteConfig.brandName}. Replace them with your gym’s official membership rules and billing policies prior to launch.`,
      'Sample prices, trainer profiles, and transformation cards shown in this initial build are placeholders for design review and do not constitute an active offer or guaranteed outcome.',
      'Memberships become active only after official onboarding and verified payment processing.',
    ],
  },
};

export default function LegalModal({ type, onClose }) {
  useEffect(() => {
    if (!type) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [type, onClose]);

  if (!type || !legalContent[type]) return null;

  const doc = legalContent[type];

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="legal-modal-title" className="modal-title">
            {doc.title}
          </h2>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close legal dialog"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem', color: '#66716A', lineHeight: 1.6 }}>
          {doc.paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>

        <div style={{ marginTop: '18px' }}>
          <button type="button" className="btn btn--primary btn--full" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
