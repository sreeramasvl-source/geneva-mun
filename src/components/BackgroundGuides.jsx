import React, { useMemo, useState } from 'react';
import { Search, BookOpen, Copy, Check, Download, RotateCcw } from 'lucide-react';
import { BACKGROUND_GUIDES } from '../data/prepHubData';

const COMMITTEES = ['All', 'DISEC', 'UNHRC', 'UNCSW', 'IP'];

export default function BackgroundGuides({
  search,
  onSearchChange,
  committee,
  onCommitteeChange,
  onResetFilters,
  onOpenReader
}) {
  const [copiedId, setCopiedId] = useState(null);
  const [pdfNoticeId, setPdfNoticeId] = useState(null);

  const filteredGuides = useMemo(() => {
    const q = search.trim().toLowerCase();
    return BACKGROUND_GUIDES.filter((g) => {
      if (committee !== 'All' && g.committee !== committee) return false;
      if (q) {
        const text = [
          g.committee,
          g.title,
          g.topicSummary,
          g.releaseStatus,
          g.checklist.wordCount,
          g.checklist.citationStyle,
          ...g.sections.flatMap((s) => [s.heading, ...s.body])
        ]
          .join(' ')
          .toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [search, committee]);

  const handleCopy = async (guide) => {
    try {
      await navigator.clipboard.writeText(guide.citation);
      setCopiedId(guide.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const handleDownload = (guide) => {
    if (guide.pdfUrl) {
      window.open(guide.pdfUrl, '_blank', 'noopener,noreferrer');
    } else {
      setPdfNoticeId(guide.id);
      setTimeout(() => setPdfNoticeId((prev) => (prev === guide.id ? null : prev)), 4000);
    }
  };

  const hasFilters = search.trim() !== '' || committee !== 'All';

  return (
    <div>
      {/* Filter Controls (synced with Matrix) */}
      <div className="filter-bar">
        <div className="filter-row">
          <div className="search-field">
            <Search size={15} className="search-field__icon" aria-hidden="true" />
            <input
              type="search"
              id="guides-search-input"
              className="search-field__input"
              placeholder="Search guides, topics, or citations…"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search background guides"
            />
          </div>

          {hasFilters && (
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              id="guides-reset-inline"
              onClick={onResetFilters}
            >
              <RotateCcw size={13} />
              Reset
            </button>
          )}
        </div>

        <div className="filter-row">
          <div className="pill-group" role="group" aria-label="Filter guides by committee">
            <span className="pill-group__label">Committee</span>
            {COMMITTEES.map((c) => (
              <button
                key={c}
                type="button"
                id={`guides-committee-${c.toLowerCase()}`}
                className={`filter-pill ${committee === c ? 'filter-pill--active' : ''}`}
                onClick={() => onCommitteeChange(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.75rem', color: 'var(--ink-subtle)' }}>
            Showing {filteredGuides.length} of {BACKGROUND_GUIDES.length} guides
          </span>
        </div>
      </div>

      {filteredGuides.length === 0 ? (
        <div className="empty-state">
          <h3 className="empty-state__title">No matching background guides</h3>
          <p className="empty-state__copy">
            Clear your search or switch the committee filter back to All.
          </p>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={onResetFilters}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="guides-grid">
          {filteredGuides.map((guide) => (
            <article key={guide.id} className="guide-card">
              <div className="guide-card__top">
                <span className="guide-card__committee">{guide.committee}</span>
                <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                  <span className="status-badge status-badge--pending">{guide.releaseStatus}</span>
                  <span
                    style={{
                      fontFamily: 'var(--font-ui)',
                      fontSize: '0.72rem',
                      color: 'var(--ink-subtle)'
                    }}
                  >
                    {guide.readTime}
                  </span>
                </div>
              </div>

              <h3 className="guide-card__title">{guide.title}</h3>
              <p className="guide-card__summary">{guide.topicSummary}</p>

              <div className="guide-checklist">
                <span className="guide-checklist__heading">Position Paper Checklist</span>
                <div className="guide-checklist__row">
                  <span>Word count</span>
                  <strong>{guide.checklist.wordCount}</strong>
                </div>
                <div className="guide-checklist__row">
                  <span>Citation</span>
                  <strong>{guide.checklist.citationStyle}</strong>
                </div>
                <div className="guide-checklist__row">
                  <span>Deadline</span>
                  <strong>{guide.checklist.deadline}</strong>
                </div>
              </div>

              {pdfNoticeId === guide.id && (
                <div className="drawer-notice" style={{ padding: '0.55rem 0.75rem', fontSize: '0.74rem' }}>
                  PDF file not yet uploaded by Secretariat. Use <strong>Preview Briefing</strong> to
                  read all structured sections.
                </div>
              )}

              <div className="guide-card__actions">
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  id={`open-guide-${guide.committee.toLowerCase()}`}
                  onClick={() => onOpenReader(guide)}
                >
                  <BookOpen size={13} />
                  Preview Briefing
                </button>
                <button
                  type="button"
                  className="btn btn--sm"
                  onClick={() => handleCopy(guide)}
                >
                  {copiedId === guide.id ? <Check size={13} /> : <Copy size={13} />}
                  {copiedId === guide.id ? 'Copied' : 'Copy Citation'}
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => handleDownload(guide)}
                >
                  <Download size={13} />
                  {guide.pdfUrl ? 'PDF' : 'PDF Pending'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
