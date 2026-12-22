import React from 'react';
import { ArrowRight } from 'lucide-react';
import config from '../config/conferenceConfig.json';

export default function CommitteesPage({ onNavigate }) {
  const go = (e, path) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <span className="plate-label">
            Plate <span className="plate-label__num">I</span> &middot; Committee Dossiers
          </span>
          <h1 className="page-header__title">Committees</h1>
          <p className="page-header__subtitle">
            Four rooms, straightforward mandates, and explicit placeholders where room numbers and
            chairs are still pending confirmation. Jump directly into the searchable Country Matrix
            or Background Guide Hub for any committee below.
          </p>
          <div style={{ marginTop: '1.35rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <a
              href="/prep-hub?tab=matrix"
              className="btn btn--primary btn--sm"
              onClick={(e) => go(e, '/prep-hub?tab=matrix')}
            >
              Open Matrix &amp; Guides
              <ArrowRight size={14} />
            </a>
            <a
              href="/register"
              className="btn btn--sm"
              onClick={(e) => go(e, '/register')}
            >
              Go to Registration
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="dossier-list">
            {config.committees.map((c) => (
              <article key={c.id} className="dossier-card" id={`committee-${c.id.toLowerCase()}`}>
                <div className="dossier-card__main">
                  <div className="committee-card__top">
                    <span className="committee-card__code">{c.shortName}</span>
                    <span className="committee-card__plate">Plate {c.plate}</span>
                  </div>
                  <h2
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.45rem',
                      fontWeight: 500,
                      color: 'var(--navy)',
                      lineHeight: 1.2
                    }}
                  >
                    {c.name}
                  </h2>
                  <p
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-ui)',
                      fontSize: '0.76rem',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: 'var(--burgundy)'
                    }}
                  >
                    {c.organ}
                  </p>
                  <p
                    style={{
                      margin: '0.25rem 0 0',
                      fontFamily: 'var(--font-body)',
                      fontSize: '1.02rem',
                      fontWeight: 500,
                      color: 'var(--navy)'
                    }}
                  >
                    Agenda: {c.agenda}
                  </p>
                  <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.98rem' }}>
                    {c.summary}
                  </p>
                  <div className="committee-card__tags" style={{ marginTop: '0.35rem' }}>
                    {c.focusTags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div
                    style={{
                      marginTop: 'auto',
                      paddingTop: '1rem',
                      borderTop: '1px solid var(--rule)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.75rem'
                    }}
                  >
                    <a
                      href={`/prep-hub?tab=matrix&committee=${c.id}`}
                      className="btn btn--sm btn--primary"
                      onClick={(e) => go(e, `/prep-hub?tab=matrix&committee=${c.id}`)}
                    >
                      View {c.shortName} Matrix
                    </a>
                    <a
                      href={`/prep-hub?tab=guides&committee=${c.id}`}
                      className="btn btn--sm"
                      onClick={(e) => go(e, `/prep-hub?tab=guides&committee=${c.id}`)}
                    >
                      {c.shortName} Guide
                    </a>
                    <a
                      href={`/register?committee=${c.id}`}
                      className="text-link"
                      style={{ alignSelf: 'center', marginLeft: '0.25rem' }}
                      onClick={(e) => go(e, `/register?committee=${c.id}`)}
                    >
                      Apply for {c.shortName}
                    </a>
                  </div>
                </div>

                <aside className="dossier-card__aside">
                  <dl className="dossier-dl">
                    <div>
                      <dt>Format</dt>
                      <dd>{c.delegationFormat}</dd>
                    </div>
                    <div>
                      <dt>Recommended Level</dt>
                      <dd>{c.experienceLevel}</dd>
                    </div>
                    <div>
                      <dt>Room Assignment</dt>
                      <dd style={{ fontStyle: 'italic', color: 'var(--ink-subtle)' }}>{c.room}</dd>
                    </div>
                    <div>
                      <dt>Committee Dais / Chair</dt>
                      <dd style={{ fontStyle: 'italic', color: 'var(--ink-subtle)' }}>{c.chair}</dd>
                    </div>
                    <div>
                      <dt>Background Guide</dt>
                      <dd>
                        <span className="status-badge status-badge--pending">{c.guideStatus}</span>
                      </dd>
                    </div>
                  </dl>
                </aside>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
