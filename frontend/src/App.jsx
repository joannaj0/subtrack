import { useState } from 'react';
import './App.css';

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
    <div className="topbar-shell">
      <header className="topbar" role="banner">
        <div className="topbar-left">
          <a className="brand" href="#top" aria-label="SubTrack">
            <span className="brand-icon" aria-hidden="true">
              <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
                <rect
                  x="1"
                  y="1"
                  width="18"
                  height="14"
                  rx="2.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <line
                  x1="1.5"
                  y1="5.5"
                  x2="18.5"
                  y2="5.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <line
                  x1="4.5"
                  y1="10.5"
                  x2="9.5"
                  y2="10.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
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
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3.5 8.5L6.5 11.5L12.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <rect
                    x="5.5"
                    y="5.5"
                    width="7.5"
                    height="8"
                    rx="1.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M10.5 5.5V3.5C10.5 2.95 10.05 2.5 9.5 2.5H4C3.45 2.5 3 2.95 3 3.5V9.5C3 10.05 3.45 10.5 4 10.5H5.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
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
            <svg
              className="btn-icon"
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 1.8L9.2 5.3L12.7 6.5L9.2 7.7L8 11.2L6.8 7.7L3.3 6.5L6.8 5.3L8 1.8Z"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <path
                d="M12.6 10.4L13.1 11.8L14.5 12.3L13.1 12.8L12.6 14.2L12.1 12.8L10.7 12.3L12.1 11.8L12.6 10.4Z"
                fill="currentColor"
              />
            </svg>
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
  );
}