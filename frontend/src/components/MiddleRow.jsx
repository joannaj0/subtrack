import { CheckCircle2, Cloud, Disc3, Tv } from 'lucide-react';

const DEFAULT_RENEWALS = [
  {
    id: '',
    name: '',
    price: 0.00,
    detail: 'Renews in x days (x)',
    urgent: true,
    brandColor: '#e50914',
    icon: Tv,
  },
  {
    id: '',
    name: '',
    price: 0.00,
    detail: 'Renews in x days (x)',
    urgent: false,
    brandColor: '#1db954',
    icon: Disc3,
  },
  {
    id: '',
    name: '',
    price: 0.00,
    detail: 'Renews in x days',
    urgent: false,
    brandColor: '#38bdf8',
    icon: Cloud,
  },
];

const DEFAULT_CATEGORIES = [
  { name: '', percent: 45, color: '#6366f1' },
  { name: '', percent: 35, color: '#3b82f6' },
  { name: '', percent: 12, color: '#06b6d4' },
  { name: '', percent: 8, color: '#a855f7' },
];

function buildConicGradient(categories) {
  let start = 0;
  const stops = categories.map((cat) => {
    const end = start + cat.percent;
    const stop = `${cat.color} ${start}% ${end}%`;
    start = end;
    return stop;
  });
  return `conic-gradient(${stops.join(', ')})`;
}

export default function MiddleRow({
  renewals = DEFAULT_RENEWALS,
  categories = DEFAULT_CATEGORIES,
}) {
  const donutBackground = buildConicGradient(categories);

  return (
    <section className="middle-grid" aria-label="Renewals and category breakdown">
      <article className="panel-card">
        <header className="panel-header">
          <CheckCircle2
            size={20}
            strokeWidth={2}
            className="panel-header-icon is-warning"
            aria-hidden="true"
          />
          <h2 className="panel-title">Upcoming Renewals</h2>
        </header>

        <ul className="renewals-list">
          {renewals.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.id}
                className={`renewal-item ${item.urgent ? 'is-urgent' : ''}`}
              >
                <div className="renewal-main">
                  <span
                    className="renewal-brand-icon"
                    style={{ color: item.brandColor }}
                    aria-hidden="true"
                  >
                    <Icon size={16} strokeWidth={2.2} />
                  </span>
                  <span className="renewal-name">
                    {item.name} (${item.price.toFixed(2)})
                  </span>
                  <span className="renewal-separator" aria-hidden="true">
                    •
                  </span>
                  <span className="renewal-detail">{item.detail}</span>
                </div>

                {item.urgent && (
                  <span className="renewal-dot" aria-hidden="true" />
                )}
              </li>
            );
          })}
        </ul>
      </article>

      <article className="panel-card">
        <header className="panel-header">
          <h2 className="panel-title">Category Breakdown</h2>
        </header>

        <div className="breakdown-layout">
          <div className="donut-wrap" aria-hidden="true">
            <div
              className="donut-chart"
              style={{ background: donutBackground }}
            />
          </div>

          <ul className="category-list">
            {categories.map((cat) => (
              <li key={cat.name} className="category-row">
                <span className="category-name-wrap">
                  <span
                    className="category-dot"
                    style={{ backgroundColor: cat.color }}
                    aria-hidden="true"
                  />
                  <span className="category-name">{cat.name}</span>
                </span>

                <div className="category-bar-track" aria-hidden="true">
                  <div
                    className="category-bar-fill"
                    style={{
                      width: `${cat.percent}%`,
                      backgroundColor: cat.color,
                    }}
                  />
                </div>

                <span className="category-percent">{cat.percent}%</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </section>
  );
}