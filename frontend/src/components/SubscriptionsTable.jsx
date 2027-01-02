import { Pause, Play, Pencil, Trash2 } from 'lucide-react';

const CATEGORY_CLASS_MAP = {
  STREAMING: { label: 'Streaming', className: 'badge-streaming' },
  CLOUD_SOFTWARE: { label: 'Cloud/Software', className: 'badge-cloud' },
  PRODUCTIVITY: { label: 'Productivity', className: 'badge-productivity' },
  FITNESS: { label: 'Fitness', className: 'badge-fitness' },
};

const CYCLE_LABELS = {
  MONTHLY: 'Monthly',
  QUARTERLY: 'Quarterly',
  YEARLY: 'Yearly',
  WEEKLY: 'Weekly',
};

function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatDate(value) {
  if (!value) return '—';

  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value).trim());
  const date = isoMatch
    ? new Date(Date.UTC(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3])))
    : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export default function SubscriptionsTable({
  subscriptions = [],
  onEdit,
  onDelete,
  onToggleActive,
}) {
  return (
    <section className="table-card" aria-label="Subscriptions">
      <header className="table-card-header">
        <h2 className="panel-title">Subscriptions</h2>
      </header>

      <div className="table-scroll">
        <table className="subs-table">
          <colgroup>
            <col className="col-service" />
            <col className="col-category" />
            <col className="col-cycle" />
            <col className="col-price" />
            <col className="col-date" />
            <col className="col-actions" />
          </colgroup>

          <thead>
            <tr>
              <th className="col-service">Service</th>
              <th className="col-category">Category</th>
              <th className="col-cycle">Cycle</th>
              <th className="col-price">Price</th>
              <th className="col-date">Next Due Date</th>
              <th className="col-actions">Actions</th>
            </tr>
          </thead>

          <tbody>
            {subscriptions.map((sub) => {
              const categoryMeta = CATEGORY_CLASS_MAP[sub.category];
              const rawCycle = sub.cycle ?? sub.billingCycle;
              const cycleLabel = CYCLE_LABELS[rawCycle] ?? rawCycle ?? '—';

              return (
              <tr key={sub.id} className={sub.active ? '' : 'is-inactive'}>
                <td className="col-service">
                  <div className="service-cell">
                    <span
                      className="service-dot"
                      style={{ backgroundColor: sub.dotColor }}
                      aria-hidden="true"
                    />
                    <span className="service-name">{sub.name}</span>
                  </div>
                </td>

                <td className="col-category">
                <span
                      className={`category-badge ${
                        categoryMeta?.className ?? 'badge-default'
                      }`}
                    >
                      {categoryMeta?.label ?? sub.category}
               </span>
                </td>

                <td className="col-cycle cell-muted">{cycleLabel}</td>
                <td className="col-price cell-price">{formatPrice(sub.price)}</td>
                <td className="col-date cell-muted">{formatDate(sub.nextDueDate)}</td>

                <td className="col-actions">
                  <div className="row-actions">
                    <button
                      type="button"
                      className="icon-action-btn"
                      onClick={() => onEdit?.(sub)}
                      aria-label={`Edit ${sub.name}`}
                      title={`Edit ${sub.name}`}
                    >
                      <Pencil size={15} strokeWidth={1.9} aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      className="icon-action-btn"
                      onClick={() => onToggleActive?.(sub)}
                      aria-label={sub.active ? `Pause ${sub.name}` : `Activate ${sub.name}`}
                      title={sub.active ? `Pause ${sub.name}` : `Activate ${sub.name}`}
                    >
                      {sub.active ? (
                        <Pause size={15} strokeWidth={1.9} aria-hidden="true" />
                      ) : (
                        <Play size={15} strokeWidth={1.9} aria-hidden="true" />
                      )}
                    </button>

                    <button
                      type="button"
                      className="icon-action-btn is-danger"
                      onClick={() => onDelete?.(sub.id)}
                      aria-label={`Delete ${sub.name}`}
                      title={`Delete ${sub.name}`}
                    >
                      <Trash2 size={15} strokeWidth={1.9} aria-hidden="true" />
                    </button>
                  </div>
                </td>
              </tr>
              );
})}

            {subscriptions.length === 0 && (
              <tr>
                <td colSpan={6} className="table-empty">
                  No subscriptions yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}