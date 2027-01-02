import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const CATEGORIES = ['Streaming', 'Cloud/Software', 'Productivity', 'Fitness'];
const CYCLES = ['Monthly', 'Quarterly', 'Yearly'];

const INITIAL_FORM = {
  name: '',
  category: 'Streaming',
  cycle: 'Monthly',
  price: '',
  currency: 'USD',
  nextDueDate: '',
  dotColor: '#6366f1',
};

const CATEGORY_TO_API = {
  Streaming: 'STREAMING',
  'Cloud/Software': 'CLOUD_SOFTWARE',
  Productivity: 'PRODUCTIVITY',
  Fitness: 'FITNESS',
};

const CYCLE_TO_API = {
  Monthly: 'MONTHLY',
  Quarterly: 'QUARTERLY',
  Yearly: 'YEARLY',
};

const CATEGORY_FROM_API = Object.fromEntries(
  Object.entries(CATEGORY_TO_API).map(([label, apiValue]) => [apiValue, label])
);

const CYCLE_FROM_API = Object.fromEntries(
  Object.entries(CYCLE_TO_API).map(([label, apiValue]) => [apiValue, label])
);

function getTodayIso() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function AddSubscriptionModal({ isOpen, onClose, onSave, initialSubscription = null, }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const isEditMode = Boolean(initialSubscription?.id);

useEffect(() => {
  if (!isOpen) return;

  setError('');

  if (!initialSubscription) {
    setForm(INITIAL_FORM);
    return;
  }

  setForm({
    name: initialSubscription.name ?? '',
    category:
      CATEGORY_FROM_API[initialSubscription.category] ??
      initialSubscription.category ??
      'Streaming',
    cycle:
      CYCLE_FROM_API[initialSubscription.billingCycle] ??
      initialSubscription.billingCycle ??
      'Monthly',
    price:
      initialSubscription.price !== undefined && initialSubscription.price !== null
        ? String(initialSubscription.price)
        : '',
    currency: initialSubscription.currency ?? 'USD',
    nextDueDate: initialSubscription.nextDueDate
      ? String(initialSubscription.nextDueDate).slice(0, 10)
      : '',
    dotColor: initialSubscription.dotColor ?? '#6366f1',
  });
}, [isOpen, initialSubscription]);

  if (!isOpen) return null;

  const today = getTodayIso();

  function handleChange(e) {
    const { name, value } = e.target;

    if (name === 'price' && value !== '' && Number(value) < 0) {
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const trimmedName = form.name.trim();
    const numericPrice = Number(form.price);

    if (!trimmedName || form.price === '' || !form.nextDueDate) {
      setError('Please fill in the name, price, and next due date.');
      return;
    }

    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      setError('Price cannot be negative.');
      return;
    }

    if (!isEditMode && form.nextDueDate < today) {
      setError('Next due date cannot be earlier than today.');
      return;
    }

    try {
      setSubmitting(true);
      await onSave({
        name: trimmedName,
        category: CATEGORY_TO_API[form.category] ?? form.category,
        billingCycle: CYCLE_TO_API[form.cycle] ?? form.cycle,
        price: numericPrice,
        currency: form.currency,
        nextDueDate: form.nextDueDate,
        active: isEditMode ? Boolean(initialSubscription.active) : true,
        dotColor: form.dotColor
      },
      initialSubscription?.id ?? null);
      setForm(INITIAL_FORM);
      onClose();
    } catch (err) {
      setError(
        err?.message ||
          'Failed to save subscription. Check if the backend is running.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-sub-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="modal-header">
          <h2 id="add-sub-title" className="panel-title">
            {isEditMode ? 'Update Subscription' : 'Add Subscription'}
          </h2>
          <button
            type="button"
            className="icon-action-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </header>

        <form className="modal-form" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Service name</span>
            <input
              type="text"
              name="name"
              placeholder="Netflix"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>

          <div className="form-row">
            <label className="form-field">
              <span>Category</span>
              <select name="category" value={form.category} onChange={handleChange}>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span>Cycle</span>
              <select name="cycle" value={form.cycle} onChange={handleChange}>
                {CYCLES.map((cycle) => (
                  <option key={cycle} value={cycle}>
                    {cycle}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="form-row">
            <label className="form-field">
              <span>Price (USD)</span>
              <input
                type="number"
                name="price"
                step="0.01"
                min="0.01"
                placeholder="17.99"
                value={form.price}
                onChange={handleChange}
                required
              />
            </label>

            <label className="form-field">
              <span>Next Due Date</span>
              <input
                type="date"
                name="nextDueDate"
                min={isEditMode ? undefined : today}
                value={form.nextDueDate}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <div className="form-field">
           <div className="color-picker-stack">
           <span className="color-field-label">Color dot</span>
            <label className="color-picker-custom" title="Pick any color">
              <input
                type="color"
                name="dotColor"
                value={form.dotColor}
                onChange={handleChange}
              />
              <span>Choose color</span>
              <span className="color-hex">{form.dotColor.toUpperCase()}</span>
            </label>
          </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : isEditMode ? 'Update' : 'Save Subscription'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}