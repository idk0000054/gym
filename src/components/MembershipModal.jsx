import { useEffect, useState } from 'react';
import { X, Check, ShieldCheck, Info, ArrowLeft, MessageCircle } from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../data/siteConfig';

export default function MembershipModal({ plan, onClose }) {
  const [step, setStep] = useState('details'); // 'details' | 'confirm' | 'gateway-pending'
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!plan) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [plan, onClose]);

  if (!plan) return null;

  const validateDetails = () => {
    const nextErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    return nextErrors;
  };

  const handleDetailsSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateDetails();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setStep('confirm');
  };

  /**
   * Placeholder handler prepared for future Razorpay Checkout + backend order verification.
   * Does NOT simulate payment success or activate membership on the frontend.
   */
  const handleContinueToPayment = () => {
    setStep('gateway-pending');
  };

  const whatsappPlanMessage = `Hi YOUR GYM team, I am interested in the ${plan.name} plan (${plan.currency}${plan.price} ${plan.duration}).\nName: ${fullName}\nPhone: ${phone}`;

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="membership-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <span className="section-eyebrow" style={{ marginBottom: '2px' }}>
              Membership Selection
            </span>
            <h2 id="membership-modal-title" className="modal-title">
              {plan.name} Plan
            </h2>
          </div>

          <button
            type="button"
            className="icon-btn"
            aria-label="Close membership details"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="step-indicator" aria-label="Checkout progress">
          <span className="step-pill">
            {step === 'details'
              ? 'Step 1 of 2 · Your Details'
              : 'Step 2 of 2 · Confirm & Payment'}
          </span>
          <span>{siteConfig.payment.gatewayName}-ready flow</span>
        </div>

        <div className="plan-summary-box">
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.9375rem' }}>
              {plan.name} Membership
            </div>
            <div style={{ fontSize: '0.8125rem', color: '#66716A' }}>
              {plan.billingNote}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.375rem', color: '#355A43' }}>
              {plan.currency}
              {plan.price}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#66716A' }}>{plan.duration}</div>
          </div>
        </div>

        {step === 'details' && (
          <form onSubmit={handleDetailsSubmit} noValidate>
            <div style={{ marginBottom: '16px' }}>
              <p className="plan-group-title">Included in this plan</p>
              <ul className="plan-list">
                {plan.facilities.slice(0, 3).map((item) => (
                  <li key={item} className="plan-list-item">
                    <Check size={16} className="plan-list-icon" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="member-full-name" className="field-label">
                  Full Name
                </label>
                <input
                  id="member-full-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(event) => {
                    setFullName(event.target.value);
                    if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                  }}
                  className={`field-input ${errors.fullName ? 'has-error' : ''}`}
                  aria-invalid={Boolean(errors.fullName)}
                />
                {errors.fullName && (
                  <span className="field-error">{errors.fullName}</span>
                )}
              </div>

              <div className="field">
                <label htmlFor="member-phone" className="field-label">
                  Phone Number
                </label>
                <input
                  id="member-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="e.g. 98765 43210"
                  value={phone}
                  onChange={(event) => {
                    setPhone(event.target.value);
                    if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                  }}
                  className={`field-input ${errors.phone ? 'has-error' : ''}`}
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>
            </div>

            <div style={{ marginTop: '18px' }}>
              <button type="submit" className="btn btn--primary btn--full">
                Review Confirmation
              </button>
            </div>
          </form>
        )}

        {step === 'confirm' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div
              style={{
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '0.875rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                <span style={{ color: '#66716A' }}>Member Name</span>
                <strong>{fullName}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                <span style={{ color: '#66716A' }}>Phone Number</span>
                <strong>{phone}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                <span style={{ color: '#66716A' }}>Selected Plan</span>
                <strong>
                  {plan.name} ({plan.currency}
                  {plan.price} {plan.duration})
                </strong>
              </div>
            </div>

            <div className="alert alert--success" style={{ backgroundColor: '#F7F8F5' }}>
              <ShieldCheck size={18} color="#355A43" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
              <span>
                No card details are collected on this screen. Payment is processed securely via{' '}
                {siteConfig.payment.gatewayName} once backend verification is connected.
              </span>
            </div>

            <button
              type="button"
              className="btn btn--primary btn--full"
              onClick={handleContinueToPayment}
            >
              Continue to Payment ({siteConfig.payment.gatewayName})
            </button>

            <button
              type="button"
              className="btn btn--secondary btn--full"
              onClick={() => setStep('details')}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Edit Details</span>
            </button>
          </div>
        )}

        {step === 'gateway-pending' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="alert alert--success" role="status">
              <Info size={20} color="#355A43" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
              <div>
                <strong>Payment Gateway Integration Pending</strong>
                <p style={{ marginTop: '4px' }}>
                  This frontend is ready for {siteConfig.payment.gatewayName} checkout. Because
                  backend order creation and payment verification are not yet connected, no
                  transaction was run and your membership has not been activated.
                </p>
              </div>
            </div>

            <a
              href={getWhatsAppUrl(whatsappPlanMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--full"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>Confirm Plan Inquiry on WhatsApp</span>
            </a>

            <button
              type="button"
              className="btn btn--secondary btn--full"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
