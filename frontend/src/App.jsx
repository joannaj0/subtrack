import { useState } from 'react';
import StatsRow from './components/StatsRow';
import MiddleRow from './components/MiddleRow';
import SubscriptionsTable from './components/SubscriptionsTable';
import './App.css';

import { Check, Copy, CreditCard, Sparkles } from 'lucide-react';

const SHARE_URL = 'subtrack.app -- ...';

export default function App({ onAiImport, onAddSubscription }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(`https://${SHARE_URL}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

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
            onClick={onAddSubscription}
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
          onEdit={(sub) => console.log('Edit:', sub)}
          onDelete={(id) => console.log('Delete:', id)}
        />
      </main>
  </>
  );
}