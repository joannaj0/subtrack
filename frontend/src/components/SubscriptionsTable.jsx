import { Pause, Play, Pencil, Trash2 } from 'lucide-react';

const CATEGORY_CLASS_MAP = {
  Streaming: 'badge-streaming',
  'Cloud/Software': 'badge-cloud',
  Productivity: 'badge-productivity',
  Fitness: 'badge-fitness',
};

function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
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
            {subscriptions.map((sub) => (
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
                      CATEGORY_CLASS_MAP[sub.category] ?? 'badge-default'
                    }`}
                  >
                    {sub.category}
                  </span>
                </td>

                <td className="col-cycle cell-muted">{sub.cycle}</td>
                <td className="col-price cell-price">{formatPrice(sub.price)}</td>
                <td className="col-date cell-muted">{sub.nextDueDate}</td>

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
            ))}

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