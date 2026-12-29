import { TrendingUp } from 'lucide-react';

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export default function StatsRow({
  monthlySpending = 0.0,
  annualEstimate = 0,
  upcomingCount = 0,
}) {
  return (
    <section className="stats-grid" aria-label="Subscription summary">
      <article className="stat-card">
        <div className="stat-content">
          <span className="stat-label">Monthly Spending</span>
          <div className="stat-value-row">
            <strong className="stat-value">
              {formatCurrency(monthlySpending)}
            </strong>
            <span className="stat-suffix">/mo</span>
          </div>
        </div>
        <span className="stat-trend" aria-hidden="true">
          <TrendingUp size={52} strokeWidth={2.2} />
        </span>
      </article>

      <article className="stat-card">
        <div className="stat-content">
          <span className="stat-label">Annual Estimate</span>
          <div className="stat-value-row">
            <strong className="stat-value">
              {formatCurrency(annualEstimate)}
            </strong>
            <span className="stat-suffix">/yr</span>
          </div>
        </div>
      </article>

      <article className="stat-card">
        <div className="stat-content">
          <span className="stat-label">Upcoming (7 Days)</span>
          <div className="stat-value-row">
            <strong className="stat-value">
              {upcomingCount} {upcomingCount === 1 ? 'Renewal Due' : 'Renewals Due'}
            </strong>
          </div>
        </div>
        <span
          className={`stat-dot ${upcomingCount > 0 ? 'is-warning' : 'is-idle'}`}
          aria-hidden="true"
        />
      </article>
    </section>
  );
}