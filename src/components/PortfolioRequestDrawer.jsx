import React, { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';

export default function PortfolioRequestDrawer({ entry, onClose, onProceedToRegister }) {
  useEffect(() => {
    if (!entry) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [entry, onClose]);

  if (!entry) return null;

  const statusClass = `status-badge status-badge--${entry.status.toLowerCase()}`;
  const isOpen = entry.status === 'Available';

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-drawer-title"
      onClick={onClose}
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <span className="plate-label">
              {entry.committee} &middot; {entry.tier}
            </span>
            <h2 className="drawer-title" id="portfolio-drawer-title">
              {entry.portfolio}
            </h2>
          </div>
          <button
            type="button"
            className="drawer-close"
            id="close-portfolio-drawer"
            onClick={onClose}
            aria-label="Close portfolio drawer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            <span className={statusClass}>{entry.status}</span>
            <span className="tag">{entry.bloc}</span>
            <span className="tag">{entry.region}</span>
          </div>

          {!isOpen && (
            <div className="drawer-notice">
              This portfolio is currently marked <strong>{entry.status}</strong>. You may still submit a
              registration form listing it as a preference or waitlist request—the Secretariat will
              confirm final allocation manually.
            </div>
          )}

          <div className="reader-section">
            <h3 className="reader-section__heading">Delegation Brief</h3>
            <p>{entry.notes}</p>
          </div>

          <div className="reader-section">
            <h3 className="reader-section__heading">Relevant Keywords</h3>
            <div className="committee-card__tags">
              {entry.topics.map((topic) => (
                <span key={topic} className="tag">
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="reader-section">
            <h3 className="reader-section__heading">What Carries Over</h3>
            <p>
              Continuing to the registration form will pre-fill{' '}
              <strong>{entry.committee}</strong> and <strong>{entry.portfolio}</strong>. Room
              assignments and final dates remain <em>TBD by Secretariat</em>.
            </p>
          </div>
        </div>

        <div className="drawer-footer">
          <button type="button" className="btn btn--ghost btn--sm" onClick={onClose}>
            Back to Matrix
          </button>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            id="proceed-to-register-btn"
            onClick={() => onProceedToRegister(entry)}
          >
            Continue to Register
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
