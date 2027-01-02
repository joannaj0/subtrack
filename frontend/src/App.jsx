import { useEffect, useState } from 'react';
import AddSubscriptionModal from './components/AddSubscriptionModal';
import StatsRow from './components/StatsRow';
import MiddleRow from './components/MiddleRow';
import SubscriptionsTable from './components/SubscriptionsTable';
import './App.css';

import { Check, Copy, CreditCard, Sparkles } from 'lucide-react';

const SHARE_URL = 'subtrack.app -- ...';
const API_URL = 'http://localhost:8080/api/subscriptions';

export default function App({ onAiImport, onAddSubscription }) {
  const [copied, setCopied] = useState(false);
  const [subscriptions, setSubscriptions] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingSubscription, setEditingSubscription] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setSubscriptions(data))
      .catch((err) => console.error('Failed to load subscriptions:', err));
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(`https://${SHARE_URL}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  function handleOpenAddModal() {
    setEditingSubscription(null);
    setIsAddModalOpen(true);
    onAddSubscription?.();
  }

  async function handleSaveSubscription(payload, id) {
    const isEditing = id != null;
    const url = isEditing ? `${API_URL}/${id}` : API_URL;
    const method = isEditing ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const text = await res.text();
       throw new Error(text || (isEditing ? 'Failed to update subscription' : 'Failed to save subscription')
      );
    }

    const saved = await res.json();
    setSubscriptions((prev) => isEditing
      ? prev.map((item) => (item.id === id ? saved : item))
      : [...prev, saved]
  );
  }

  function handleEditSubscription(sub) {
    setEditingSubscription(sub);
    setIsAddModalOpen(true);
  }

  function handleCloseModal() {
    setIsAddModalOpen(false);
    setEditingSubscription(null);
  }

  async function handleToggleActive(sub) {
    const prevActive = Boolean(sub.active);
    const nextActive = !prevActive;

    setSubscriptions((prev) =>
      prev.map((item) =>
        item.id === sub.id ? { ...item, active: nextActive } : item
      )
    );

    try {
      const res = await fetch(`${API_URL}/${sub.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ active: nextActive }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const text = await res.text();
      const updated = text ? JSON.parse(text) : null;

      setSubscriptions((prev) =>
        prev.map((item) => {
        if (item.id !== sub.id) return item;
        if (!updated || typeof updated !== 'object') {
          return { ...item, active: nextActive };
        }
        return {
          ...item,
          ...updated,
          active: typeof updated.active === 'boolean' ? updated.active : nextActive,
        };
      })
    );
    } catch (err) {
      setSubscriptions((prev) =>
        prev.map((item) =>
          item.id === sub.id ? { ...item, active: prevActive } : item
        )
      );
      console.error('Failed to toggle active:', err);
    }
  }

  async function handleDeleteSubscription(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error(`Delete failed: ${response.status}`);
    }

    setSubscriptions((prev) => prev.filter((sub) => sub.id !== id));
  } catch (error) {
    console.error('Failed to delete subscription:', error);
  }
}

  const sortedSubscriptions = [...subscriptions].sort((a, b) => {
    const aActive = Boolean(a.active);
    const bActive = Boolean(b.active);

    if (aActive !== bActive) {
      return aActive ? -1 : 1;
    }

    const aDate = a.nextDueDate ? new Date(a.nextDueDate).getTime() : Number.POSITIVE_INFINITY;
    const bDate = b.nextDueDate ? new Date(b.nextDueDate).getTime() : Number.POSITIVE_INFINITY;

    return aDate - bDate;

  });

  return (
  <>
    <div className="topbar-shell">
      <header className="topbar" role="banner">
        <div className="topbar-left">
          <a className="brand" href="#top" aria-label="SubTrack">
            <span className="brand-icon" aria-hidden="true">
              <CreditCard size={18} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="brand-name">SubTrack</span>
          </a>

          <div className="share-pill">
            <span className="share-label">Share Link:</span>
            <span className="share-url">{SHARE_URL}</span>
            <button
              type="button"
              className="copy-btn"
              onClick={handleCopy}
              aria-label={copied ? 'Copied share link' : 'Copy share link'}
              title={copied ? 'Copied' : 'Copy share link'}
            >
              {copied ? (
                 <Check size={14} strokeWidth={2} aria-hidden="true" />
              ) : (
                 <Copy size={14} strokeWidth={1.7} aria-hidden="true" />  
              )}
            </button>
          </div>
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={onAiImport}
          >   
            <Sparkles
               className="btn-icon"
               size={14}
               strokeWidth={1.8}
               aria-hidden="true"
            />
            <span>AI Import</span>
          </button>

          <button
            type="button"
            className="btn-primary"
            onClick={handleOpenAddModal}
          >
            + Add Subscription
          </button>
        </div>
      </header>
    </div>

    <main className="page-main">
        <StatsRow />
        <MiddleRow />
        <SubscriptionsTable
          subscriptions={sortedSubscriptions}
          onToggleActive={handleToggleActive}
          onEdit={handleEditSubscription}
          onDelete={handleDeleteSubscription}
        />
      </main>

      <AddSubscriptionModal
        isOpen={isAddModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveSubscription}
        initialSubscription={editingSubscription}
      />
  </>
  );
}