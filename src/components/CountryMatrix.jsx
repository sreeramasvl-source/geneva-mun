import React, { useMemo } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { COUNTRY_MATRIX, DELEGATION_TIERS } from '../data/prepHubData';

const COMMITTEES = ['All', 'DISEC', 'UNHRC', 'UNCSW', 'IP'];
const AVAILABILITY_OPTIONS = ['All', 'Open Only', 'Taken'];

export default function CountryMatrix({
  search,
  onSearchChange,
  committee,
  onCommitteeChange,
  availability,
  onAvailabilityChange,
  tier,
  onTierChange,
  onResetFilters,
  onRequestPortfolio
}) {
  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return COUNTRY_MATRIX.filter((row) => {
      if (committee !== 'All' && row.committee !== committee) return false;
      if (availability === 'Open Only' && row.status !== 'Available') return false;
      if (availability === 'Taken' && row.status === 'Available') return false;
      if (tier !== 'All' && row.tier !== tier) return false;
      if (q) {
        const haystack = [
          row.portfolio,
          row.committee,
          row.bloc,
          row.region,
          row.tier,
          row.notes,
          ...row.topics
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [search, committee, availability, tier]);

  const summary = useMemo(() => {
    const total = COUNTRY_MATRIX.length;
    const open = COUNTRY_MATRIX.filter((r) => r.status === 'Available').length;
    const committeesCovered = new Set(COUNTRY_MATRIX.map((r) => r.committee)).size;
    return {
      total,
      open,
      committeesCovered,
      showing: filteredRows.length
    };
  }, [filteredRows]);

  const hasActiveFilters =
    search.trim() !== '' || committee !== 'All' || availability !== 'All' || tier !== 'All';

  return (
    <div>
      {/* Summary Strip */}
      <div className="summary-strip" aria-label="Country matrix summary">
        <div className="summary-cell">
          <span className="summary-cell__label">Total Portfolios</span>
          <span className="summary-cell__value">{summary.total}</span>
        </div>
        <div className="summary-cell">
          <span className="summary-cell__label">Open Seats</span>
          <span className="summary-cell__value" style={{ color: 'var(--status-available-ink)' }}>
            {summary.open}
          </span>
        </div>
        <div className="summary-cell">
          <span className="summary-cell__label">Committees Covered</span>
          <span className="summary-cell__value">{summary.committeesCovered}</span>
        </div>
        <div className="summary-cell">
          <span className="summary-cell__label">Matching Rows</span>
          <span className="summary-cell__value" style={{ color: 'var(--burgundy)' }}>
            {summary.showing}
          </span>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="filter-bar">
        <div className="filter-row">
          <div className="search-field">
            <Search size={15} className="search-field__icon" aria-hidden="true" />
            <input
              type="search"
              id="matrix-search-input"
              className="search-field__input"
              placeholder="Search country, bloc, or topic…"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search country matrix"
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
            <label htmlFor="tier-filter-select" className="pill-group__label" style={{ margin: 0 }}>
              Tier
            </label>
            <select
              id="tier-filter-select"
              className="filter-select"
              value={tier}
              onChange={(e) => onTierChange(e.target.value)}
            >
              <option value="All">All Tiers</option>
              {DELEGATION_TIERS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                id="matrix-reset-inline"
                onClick={onResetFilters}
              >
                <RotateCcw size={13} />
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="filter-row">
          <div className="pill-group" role="group" aria-label="Filter by committee">
            <span className="pill-group__label">Committee</span>
            {COMMITTEES.map((c) => (
              <button
                key={c}
                type="button"
                id={`matrix-committee-${c.toLowerCase()}`}
                className={`filter-pill ${committee === c ? 'filter-pill--active' : ''}`}
                onClick={() => onCommitteeChange(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="pill-group" role="group" aria-label="Filter by availability">
            <span className="pill-group__label">Status</span>
            {AVAILABILITY_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                id={`matrix-availability-${opt.toLowerCase().replace(/\s+/g, '-')}`}
                className={`filter-pill ${availability === opt ? 'filter-pill--active' : ''}`}
                onClick={() => onAvailabilityChange(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredRows.length === 0 ? (
        <div className="empty-state">
          <h3 className="empty-state__title">No matching portfolios found</h3>
          <p className="empty-state__copy">
            Try clearing the search query or widening the committee, availability, or tier filters.
          </p>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            id="matrix-empty-reset"
            onClick={onResetFilters}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="matrix-table-wrap">
            <table className="matrix-table">
              <thead>
                <tr>
                  <th>Country / Portfolio</th>
                  <th>Committee</th>
                  <th>Status</th>
                  <th>Bloc / Region</th>
                  <th style={{ textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredRows.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <span className="matrix-country">{row.portfolio}</span>
                      <span className="matrix-tier">{row.tier}</span>
                    </td>
                    <td>
                      <span className="tag tag--burgundy">{row.committee}</span>
                    </td>
                    <td>
                      <span className={`status-badge status-badge--${row.status.toLowerCase()}`}>
                        {row.status}
                      </span>
                    </td>
                    <td>
                      <span style={{ display: 'block', color: 'var(--navy)' }}>{row.bloc}</span>
                      <span style={{ display: 'block', fontSize: '0.73rem', color: 'var(--ink-subtle)' }}>
                        {row.region}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button
                        type="button"
                        className={`btn btn--sm ${row.status === 'Available' ? 'btn--primary' : ''}`}
                        onClick={() => onRequestPortfolio(row)}
                      >
                        Request Portfolio
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards (<640px) */}
          <div className="matrix-cards">
            {filteredRows.map((row) => (
              <div key={row.id} className="matrix-mobile-card">
                <div className="matrix-mobile-card__top">
                  <div>
                    <span className="matrix-country">{row.portfolio}</span>
                    <span className="matrix-tier">{row.tier}</span>
                  </div>
                  <span className={`status-badge status-badge--${row.status.toLowerCase()}`}>
                    {row.status}
                  </span>
                </div>
                <div className="matrix-mobile-card__meta">
                  <span className="tag tag--burgundy">{row.committee}</span>
                  <span className="tag">{row.bloc}</span>
                  <span className="tag">{row.region}</span>
                </div>
                <button
                  type="button"
                  className={`btn btn--sm ${row.status === 'Available' ? 'btn--primary' : ''}`}
                  style={{ width: '100%' }}
                  onClick={() => onRequestPortfolio(row)}
                >
                  Request Portfolio
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
