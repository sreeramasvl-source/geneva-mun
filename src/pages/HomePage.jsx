import React from 'react';
import { ArrowRight } from 'lucide-react';
import config from '../config/conferenceConfig.json';
import PowersMap from '../components/PowersMap';
import PortraitStrip from '../components/PortraitStrip';

export default function HomePage({ onNavigate }) {
  const go = (e, path) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero__masthead">
            <span>{config.site.edition}</span>
            <span>{config.site.city} &middot; Dates: {config.site.dates}</span>
            <span>{config.site.registrationStatus}</span>
          </div>

          <div className="hero__grid">
            <div>
              <h1 className="hero__title">{config.site.wordmark}</h1>
              <p className="hero__tagline">
                <em>{config.site.taglineFirst}</em> {config.site.taglineSecond}
              </p>
              <p className="hero__intro">{config.site.heroIntro}</p>

              <div className="hero__actions">
                <a
                  href="/register"
                  id="hero-register-btn"
                  className="btn btn--primary"
                  onClick={(e) => go(e, '/register')}
                >
                  Register
                  <ArrowRight size={15} />
                </a>
                <a
                  href="/committees"
                  id="hero-committees-btn"
                  className="btn"
                  onClick={(e) => go(e, '/committees')}
                >
                  Committees
                </a>
                <a
                  href="/prep-hub"
                  id="hero-prephub-link"
                  className="text-link"
                  onClick={(e) => go(e, '/prep-hub')}
                >
                  Matrix &amp; Guides
                  <ArrowRight size={13} />
                </a>
              </div>

              <div className="hero__meta-strip">
                <div className="meta-item">
                  <span className="meta-item__label">Dates</span>
                  <span className="meta-item__value">{config.site.dates}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-item__label">Venue</span>
                  <span className="meta-item__value">{config.site.venue}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-item__label">Committees</span>
                  <span className="meta-item__value">
                    {config.committees.map((c) => c.shortName).join(' · ')}
                  </span>
                </div>
              </div>
            </div>

            <figure className="hero__figure">
              <div className="hero__img-wrap">
                <img
                  src={config.heroImage.src}
                  alt={config.heroImage.alt}
                  className="hero__img"
                />
              </div>
              <figcaption className="hero__caption">
                <span>{config.heroImage.caption}</span>
                <span>
                  {config.heroImage.credit} ({config.heroImage.license}) &middot;{' '}
                  <a href={config.heroImage.sourceUrl} target="_blank" rel="noreferrer">
                    Wikimedia Commons
                  </a>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Plate I — Committees Overview */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-header section-header--split">
            <div>
              <span className="plate-label">
                Plate <span className="plate-label__num">I</span> &middot; Assemblies
              </span>
              <h2 className="section-title">Four committees, clearly scoped</h2>
            </div>
            <p className="section-intro">
              Each committee meets with one focused agenda and an open reading list, so delegates
              can spend preparation time on primary treaties instead of filler.
            </p>
          </div>

          <div className="committee-grid">
            {config.committees.map((committee) => (
              <article key={committee.id} className="committee-card">
                <div className="committee-card__top">
                  <span className="committee-card__code">{committee.shortName}</span>
                  <span className="committee-card__plate">No. {committee.plate}</span>
                </div>
                <h3 className="committee-card__name">{committee.name}</h3>
                <p className="committee-card__agenda">{committee.agenda}</p>
                <div className="committee-card__tags">
                  {committee.focusTags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="committee-card__footer">
                  <a
                    href={`/prep-hub?tab=matrix&committee=${committee.id}`}
                    className="text-link"
                    onClick={(e) => go(e, `/prep-hub?tab=matrix&committee=${committee.id}`)}
                  >
                    Country Matrix
                  </a>
                  <a
                    href={`/prep-hub?tab=guides&committee=${committee.id}`}
                    className="text-link"
                    onClick={(e) => go(e, `/prep-hub?tab=guides&committee=${committee.id}`)}
                  >
                    Background Guide
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: '1.75rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <a
              href="/committees"
              className="btn btn--sm"
              onClick={(e) => go(e, '/committees')}
            >
              Read full committee dossiers
            </a>
            <a
              href="/prep-hub"
              className="btn btn--sm btn--ghost"
              onClick={(e) => go(e, '/prep-hub')}
            >
              Open Prep Hub
            </a>
          </div>
        </div>
      </section>

      {/* Plate II — Powers on the Map */}
      <section className="section">
        <div className="container">
          <div className="section-header section-header--split">
            <div>
              <span className="plate-label">
                Plate <span className="plate-label__num">II</span> &middot; Geography
              </span>
              <h2 className="section-title">Powers on the map</h2>
            </div>
            <p className="section-intro">
              Select any of the six major delegations below—drawn from public-domain Natural Earth
              boundaries—to read how their foreign-policy instincts frame debate inside our
              committees.
            </p>
          </div>

          <PowersMap onNavigate={onNavigate} />
        </div>
      </section>

      {/* Plate III — Step into their shoes */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-header section-header--split">
            <div>
              <span className="plate-label">
                Plate <span className="plate-label__num">III</span> &middot; Archive
              </span>
              <h2 className="section-title">Step into their shoes</h2>
            </div>
            <p className="section-intro">
              Six diplomats, jurists, and heads of delegation whose arguments helped draft the
              charter language, human-rights conventions, and multilateral norms referenced on the
              floor. All photographs come from Wikimedia Commons with credit underneath.
            </p>
          </div>

          <PortraitStrip />
        </div>
      </section>

      {/* Closing Callout */}
      <section className="section section--navy">
        <div className="container">
          <div className="closing-callout">
            <p className="closing-callout__script">Your placard is waiting.</p>
            <p className="closing-callout__copy">
              Browse open seats in the country matrix, read the committee briefings, or register a
              preference directly with the Secretariat.
            </p>
            <div className="closing-callout__actions">
              <a
                href="/register"
                id="closing-register-btn"
                className="btn btn--primary"
                onClick={(e) => go(e, '/register')}
              >
                Register as a Delegate
                <ArrowRight size={15} />
              </a>
              <a
                href="/prep-hub?tab=matrix"
                className="btn btn--light"
                onClick={(e) => go(e, '/prep-hub?tab=matrix')}
              >
                View Country Matrix
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
