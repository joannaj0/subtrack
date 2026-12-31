import { Pause, Play, Pencil, Trash2 } from 'lucide-react';

const DEFAULT_SUBSCRIPTIONS = [
  {
    id: 1,
    name: 'x',
    dotColor: '#ef4444',
    category: 'Streaming',
    cycle: 'Monthly',
    price: 0.0,
    nextDueDate: 'Jan 01, 2027',
    active: true,
  },
  {
    id: 2,
    name: 'x',
    dotColor: '#22c55e',
    category: 'Streaming',
    cycle: 'Monthly',
    price: 0.0,
    nextDueDate: 'Jan 04, 2027',
    active: true,
  },
  {
    id: 3,
    name: 'x',
    dotColor: '#3b82f6',
    category: 'Cloud/Software',
    cycle: 'Monthly',
    price: 0.0,
    nextDueDate: 'Jan 17, 2027',
    active: true,
  },
  {
    id: 4,
    name: 'x',
    dotColor: '#64748b',
    category: 'Streaming',
    cycle: 'Monthly',
    price: 0.0,
    nextDueDate: 'Jan 21, 2027',
    active: true,
  },
  {
    id: 5,
    name: 'x',
    dotColor: '#f8fafc',
    category: 'Productivity',
    cycle: 'Monthly',
    price: 0.0,
    nextDueDate: 'Jan 21, 2027',
    active: true,
  },
  {
    id: 6,
    name: 'x',
    dotColor: '#60a5fa',
    category: 'Cloud/Software',
    cycle: 'Monthly',
    price: 0.0,
    nextDueDate: 'Jan 25, 2027',
    active: false,
  },
  {
    id: 7,
    name: 'x',
    dotColor: '#4ade80',
    category: 'Fitness',
    cycle: 'Quarterly',
    price: 0.0,
    nextDueDate: 'Feb 14, 2027',
    active: true,
  },
  {
    id: 8,
    name: 'x',
    dotColor: '#f97316',
    category: 'Fitness',
    cycle: 'Yearly',
    price: 0.0,
    nextDueDate: 'Aug 03, 2027',
    active: false,
  },
  {
    id: 9,
    name: 'x',
    dotColor: '#a855f7',
    category: 'Productivity',
    cycle: 'Yearly',
    price: 0.0,
    nextDueDate: 'Sep 10, 2027',
    active: true,
  },
];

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
  subscriptions = DEFAULT_SUBSCRIPTIONS,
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