import { useState } from 'react';
import { Check, Minus, ChevronDown, ChevronUp } from 'lucide-react';
import { membershipPlans, comparisonFeatures } from '../data/plans';

function renderComparisonCell(value) {
  if (value === true) {
    return (
      <span className="check-yes" aria-label="Included">
        <Check size={16} strokeWidth={2.5} aria-hidden="true" />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="check-no" aria-label="Not included">
        <Minus size={16} aria-hidden="true" />
      </span>
    );
  }
  return <span className="check-text">{value}</span>;
}

export default function MembershipPlans({ onSelectPlan }) {
  const [comparisonOpen, setComparisonOpen] = useState(false);

  return (
    <section id="plans" className="section section--alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Memberships</span>
          <h2 className="section-title">Find Your Perfect Plan.</h2>
          <p className="section-subtitle">
            Flexible membership options for every fitness goal.
          </p>
        </div>

        <div className="plans-grid">
          {membershipPlans.map((plan) => (
            <article
              key={plan.id}
              className={`plan-card ${plan.featured ? 'plan-card--featured' : ''}`}
            >
              <div className="plan-top">
                <div>
                  <h3 className="plan-name">{plan.name}</h3>
                </div>
                <span className="plan-badge">{plan.badge}</span>
              </div>

              <div>
                <div className="plan-price-row">
                  <span className="plan-price">
                    {plan.currency}
                    {plan.price}
                  </span>
                  <span className="plan-duration">{plan.duration}</span>
                </div>
                <p className="plan-billing-note">{plan.billingNote}</p>
              </div>

              <p className="plan-summary">{plan.summary}</p>

              <div>
                <p className="plan-group-title">Included Facilities</p>
                <ul className="plan-list">
                  {plan.facilities.map((item) => (
                    <li key={item} className="plan-list-item">
                      <Check size={16} className="plan-list-icon" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="plan-group-title">Additional Benefits</p>
                <ul className="plan-list">
                  {plan.benefits.map((item) => (
                    <li key={item} className="plan-list-item">
                      <Check size={16} className="plan-list-icon" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="plan-cta-wrap">
                <button
                  type="button"
                  className={`btn btn--full ${plan.featured ? 'btn--primary' : 'btn--tint'}`}
                  onClick={() => onSelectPlan(plan)}
                >
                  Choose {plan.name}
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="comparison-box">
          <button
            type="button"
            className="comparison-trigger"
            aria-expanded={comparisonOpen}
            aria-controls="plan-comparison-panel"
            onClick={() => setComparisonOpen((prev) => !prev)}
          >
            <span>Compare Membership Benefits</span>
            {comparisonOpen ? (
              <ChevronUp size={20} aria-hidden="true" />
            ) : (
              <ChevronDown size={20} aria-hidden="true" />
            )}
          </button>

          {comparisonOpen && (
            <div id="plan-comparison-panel" className="comparison-panel">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th scope="col">Benefit</th>
                    <th scope="col">Basic</th>
                    <th scope="col" className="is-featured">
                      Standard
                    </th>
                    <th scope="col">Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((row) => (
                    <tr key={row.feature}>
                      <td>{row.feature}</td>
                      <td>{renderComparisonCell(row.basic)}</td>
                      <td>{renderComparisonCell(row.standard)}</td>
                      <td>{renderComparisonCell(row.premium)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <p className="helper-note">
          Sample prices shown above are editable placeholders and do not represent final live
          gym pricing until confirmed.
        </p>
      </div>
    </section>
  );
}
