import React, { useEffect, useState } from 'react';
import { X, Copy, Check, Download } from 'lucide-react';

export default function GuideReaderDrawer({ guide, onClose }) {
  const [copied, setCopied] = useState(false);
  const [pdfNotice, setPdfNotice] = useState(false);

  useEffect(() => {
    setCopied(false);
    setPdfNotice(false);
    if (!guide) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [guide, onClose]);

  if (!guide) return null;

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(guide.citation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadClick = () => {
    if (guide.pdfUrl) {
      window.open(guide.pdfUrl, '_blank', 'noopener,noreferrer');
    } else {
      setPdfNotice(true);
    }
  };

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-reader-title"
      onClick={onClose}
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <span className="plate-label">
              {guide.committee} &middot; {guide.releaseStatus} &middot; {guide.readTime}
            </span>
            <h2 className="drawer-title" id="guide-reader-title">
              {guide.title}
            </h2>
          </div>
          <button
            type="button"
            className="drawer-close"
            id="close-guide-reader"
            onClick={onClose}
            aria-label="Close background guide reader"
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {!guide.pdfUrl && (
            <div className="drawer-notice">
              {guide.pdfNote}
              {pdfNotice && (
                <span style={{ display: 'block', marginTop: '0.4rem', fontWeight: 500 }}>
                  No downloadable PDF has been uploaded yet. Last updated: {guide.lastUpdated}.
                </span>
              )}
            </div>
          )}

          {guide.sections.map((section) => (
            <section key={section.heading} className="reader-section">
              <h3 className="reader-section__heading">{section.heading}</h3>
              {section.body.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </section>
          ))}

          <section className="reader-section">
            <h3 className="reader-section__heading">Position Paper Checklist</h3>
            <div className="guide-checklist" style={{ marginTop: 0 }}>
              <div className="guide-checklist__row">
                <span>Length</span>
                <strong>{guide.checklist.wordCount}</strong>
              </div>
              <div className="guide-checklist__row">
                <span>Citation Style</span>
                <strong>{guide.checklist.citationStyle}</strong>
              </div>
              <div className="guide-checklist__row">
                <span>Deadline</span>
                <strong>{guide.checklist.deadline}</strong>
              </div>
            </div>
          </section>

          <section className="reader-section">
            <h3 className="reader-section__heading">Suggested Citation</h3>
            <div className="citation-box">{guide.citation}</div>
          </section>
        </div>

        <div className="drawer-footer">
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            id="reader-copy-citation"
            onClick={handleCopyCitation}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Citation Copied' : 'Copy Citation'}
          </button>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            id="reader-download-pdf"
            onClick={handleDownloadClick}
          >
            <Download size={14} />
            {guide.pdfUrl ? 'Download PDF' : 'PDF Pending Release'}
          </button>
        </div>
      </div>
    </div>
  );
}
