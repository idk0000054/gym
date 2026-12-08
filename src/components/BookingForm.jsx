import { useState } from 'react';
import { CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/siteConfig';

const initialForm = {
  fullName: '',
  phone: '',
  visitDate: '',
  visitTime: '',
  fitnessGoal: '',
};

const timeOptions = [
  'Morning (06:00 AM – 10:00 AM)',
  'Midday (10:00 AM – 04:00 PM)',
  'Evening (04:00 PM – 09:00 PM)',
];

const goalOptions = [
  'Beginner — Getting Started',
  'Muscle Building & Strength',
  'Weight Management & Fat Loss',
  'General Fitness & Mobility',
  'Personal Training Inquiry',
];

export default function BookingForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedDraft, setSubmittedDraft] = useState(null);
  const [todayStr] = useState(() => new Date().toISOString().split('T')[0]);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const digits = values.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (!values.visitDate) {
      nextErrors.visitDate = 'Please select a preferred visit date.';
    } else if (values.visitDate < todayStr) {
      nextErrors.visitDate = 'Please choose today or a future date.';
    }

    if (!values.visitTime) {
      nextErrors.visitTime = 'Please choose a preferred time window.';
    }

    if (!values.fitnessGoal) {
      nextErrors.fitnessGoal = 'Please select your primary fitness goal.';
    }

    return nextErrors;
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedDraft(null);
      return;
    }

    setErrors({});
    setSubmittedDraft({ ...form });
  };

  const buildTrialWhatsAppMessage = (draft) =>
    `Hi YOUR GYM team, I would like to book a free trial visit.\nName: ${draft.fullName}\nPhone: ${draft.phone}\nDate: ${draft.visitDate}\nTime: ${draft.visitTime}\nGoal: ${draft.fitnessGoal}`;

  return (
    <section id="free-trial" className="section section--alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Free Trial Visit</span>
          <h2 className="section-title">Your Journey Starts With One Visit.</h2>
          <p className="section-subtitle">
            Experience the gym, meet our trainers and explore the facilities.
          </p>
        </div>

        <div className="booking-card">
          {submittedDraft ? (
            <div role="status" aria-live="polite" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="alert alert--success">
                <CheckCircle2 size={20} color="#355A43" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <div>
                  <strong>Trial request validated (Frontend Preview)</strong>
                  <p style={{ marginTop: '4px', color: '#19221C' }}>
                    Thank you, {submittedDraft.fullName}. Your visit details for{' '}
                    <strong>{submittedDraft.visitDate}</strong> ({submittedDraft.visitTime}) are
                    ready. Because this is the initial frontend build without a connected booking
                    server, no request has been automatically transmitted yet.
                  </p>
                </div>
              </div>

              <div className="contact-actions">
                <a
                  href={getWhatsAppUrl(buildTrialWhatsAppMessage(submittedDraft))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>Send Trial Request on WhatsApp</span>
                </a>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => {
                    setSubmittedDraft(null);
                    setForm(initialForm);
                  }}
                >
                  Edit or Submit Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {Object.keys(errors).length > 0 && (
                <div className="alert alert--error" role="alert" style={{ marginBottom: '16px' }}>
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                  <span>Please review the highlighted fields below before submitting.</span>
                </div>
              )}

              <div className="form-grid form-grid--2col">
                <div className="field">
                  <label htmlFor="trial-name" className="field-label">
                    Full Name
                  </label>
                  <input
                    id="trial-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={form.fullName}
                    onChange={handleChange('fullName')}
                    className={`field-input ${errors.fullName ? 'has-error' : ''}`}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'trial-name-error' : undefined}
                  />
                  {errors.fullName && (
                    <span id="trial-name-error" className="field-error">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="trial-phone" className="field-label">
                    Phone Number
                  </label>
                  <input
                    id="trial-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="e.g. 98765 43210"
                    value={form.phone}
                    onChange={handleChange('phone')}
                    className={`field-input ${errors.phone ? 'has-error' : ''}`}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'trial-phone-error' : undefined}
                  />
                  {errors.phone && (
                    <span id="trial-phone-error" className="field-error">
                      {errors.phone}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="trial-date" className="field-label">
                    Preferred Visit Date
                  </label>
                  <input
                    id="trial-date"
                    name="visitDate"
                    type="date"
                    min={todayStr}
                    value={form.visitDate}
                    onChange={handleChange('visitDate')}
                    className={`field-input ${errors.visitDate ? 'has-error' : ''}`}
                    aria-invalid={Boolean(errors.visitDate)}
                    aria-describedby={errors.visitDate ? 'trial-date-error' : undefined}
                  />
                  {errors.visitDate && (
                    <span id="trial-date-error" className="field-error">
                      {errors.visitDate}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="trial-time" className="field-label">
                    Preferred Time
                  </label>
                  <select
                    id="trial-time"
                    name="visitTime"
                    value={form.visitTime}
                    onChange={handleChange('visitTime')}
                    className={`field-select ${errors.visitTime ? 'has-error' : ''}`}
                    aria-invalid={Boolean(errors.visitTime)}
                    aria-describedby={errors.visitTime ? 'trial-time-error' : undefined}
                  >
                    <option value="">Select a time slot</option>
                    {timeOptions.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.visitTime && (
                    <span id="trial-time-error" className="field-error">
                      {errors.visitTime}
                    </span>
                  )}
                </div>
              </div>

              <div className="field" style={{ marginTop: '14px' }}>
                <label htmlFor="trial-goal" className="field-label">
                  Fitness Goal
                </label>
                <select
                  id="trial-goal"
                  name="fitnessGoal"
                  value={form.fitnessGoal}
                  onChange={handleChange('fitnessGoal')}
                  className={`field-select ${errors.fitnessGoal ? 'has-error' : ''}`}
                  aria-invalid={Boolean(errors.fitnessGoal)}
                  aria-describedby={errors.fitnessGoal ? 'trial-goal-error' : undefined}
                >
                  <option value="">Choose your main goal</option>
                  {goalOptions.map((goal) => (
                    <option key={goal} value={goal}>
                      {goal}
                    </option>
                  ))}
                </select>
                {errors.fitnessGoal && (
                  <span id="trial-goal-error" className="field-error">
                    {errors.fitnessGoal}
                  </span>
                )}
              </div>

              <div style={{ marginTop: '18px' }}>
                <button type="submit" className="btn btn--primary btn--full">
                  Book Free Trial Visit
                </button>
              </div>

              <p className="helper-note">
                Frontend validation active — ready to connect to your booking backend or CRM
                webhook.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
