import React, { useEffect, useState } from 'react';
import CountryMatrix from '../components/CountryMatrix';
import BackgroundGuides from '../components/BackgroundGuides';
import GuideReaderDrawer from '../components/GuideReaderDrawer';
import PortfolioRequestDrawer from '../components/PortfolioRequestDrawer';

const VALID_COMMITTEES = ['All', 'DISEC', 'UNHRC', 'UNCSW', 'IP'];

function normalizeCommittee(val) {
  if (!val) return 'All';
  const upper = val.toUpperCase();
  return VALID_COMMITTEES.includes(upper) ? upper : 'All';
}

export default function PrepHubPage({ queryParams, onReplaceQuery, onNavigate }) {
  const initialTab = queryParams.get('tab') === 'guides' ? 'guides' : 'matrix';
  const initialCommittee = normalizeCommittee(queryParams.get('committee'));
  const initialSearch = queryParams.get('search') || '';

  const [tab, setTab] = useState(initialTab);
  const [committee, setCommittee] = useState(initialCommittee);
  const [search, setSearch] = useState(initialSearch);
  const [availability, setAvailability] = useState('All');
  const [tier, setTier] = useState('All');

  const [activeGuide, setActiveGuide] = useState(null);
  const [selectedPortfolio, setSelectedPortfolio] = useState(null);

  // Sync state when URL query params change via navigation links
  useEffect(() => {
    setTab(queryParams.get('tab') === 'guides' ? 'guides' : 'matrix');
    setCommittee(normalizeCommittee(queryParams.get('committee')));
    setSearch(queryParams.get('search') || '');
  }, [queryParams.toString()]);

  const pushParams = (nextTab, nextCommittee, nextSearch) => {
    const params = new URLSearchParams();
    params.set('tab', nextTab);
    if (nextCommittee && nextCommittee !== 'All') {
      params.set('committee', nextCommittee);
    }
    if (nextSearch && nextSearch.trim()) {
      params.set('search', nextSearch.trim());
    }
    onReplaceQuery(`/prep-hub?${params.toString()}`);
  };

  const handleTabChange = (nextTab) => {
    setTab(nextTab);
    pushParams(nextTab, committee, search);
  };

  const handleCommitteeChange = (nextCommittee) => {
    setCommittee(nextCommittee);
    pushParams(tab, nextCommittee, search);
  };

  const handleSearchChange = (nextSearch) => {
    setSearch(nextSearch);
    pushParams(tab, committee, nextSearch);
  };

  const handleResetFilters = () => {
    setSearch('');
    setCommittee('All');
    setAvailability('All');
    setTier('All');
    pushParams(tab, 'All', '');
  };

  const handleProceedToRegister = (entry) => {
    setSelectedPortfolio(null);
    const params = new URLSearchParams({
      committee: entry.committee,
      country: entry.portfolio
    });
    onNavigate(`/register?${params.toString()}`);
  };

  return (
    <div>
      <section className="page-header" style={{ paddingBottom: 0 }}>
        <div className="container">
          <span className="plate-label">
            Prep Hub &middot; <span className="plate-label__num">Archive</span>
          </span>
          <h1 className="page-header__title">Matrix &amp; Guides</h1>
          <p className="page-header__subtitle">
            Search open country assignments across all four committees or preview structured
            background guide briefings before submitting your registration preferences. Filters stay
            synced across both views and in the URL.
          </p>

          <div className="hub-tabs" role="tablist" aria-label="Prep Hub sections">
            <button
              type="button"
              role="tab"
              id="tab-country-matrix"
              aria-selected={tab === 'matrix'}
              className={`hub-tab ${tab === 'matrix' ? 'hub-tab--active' : ''}`}
              onClick={() => handleTabChange('matrix')}
            >
              Country Matrix
            </button>
            <button
              type="button"
              role="tab"
              id="tab-background-guides"
              aria-selected={tab === 'guides'}
              className={`hub-tab ${tab === 'guides' ? 'hub-tab--active' : ''}`}
              onClick={() => handleTabChange('guides')}
            >
              Background Guides
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {tab === 'matrix' ? (
            <CountryMatrix
              search={search}
              onSearchChange={handleSearchChange}
              committee={committee}
              onCommitteeChange={handleCommitteeChange}
              availability={availability}
              onAvailabilityChange={setAvailability}
              tier={tier}
              onTierChange={setTier}
              onResetFilters={handleResetFilters}
              onRequestPortfolio={setSelectedPortfolio}
            />
          ) : (
            <BackgroundGuides
              search={search}
              onSearchChange={handleSearchChange}
              committee={committee}
              onCommitteeChange={handleCommitteeChange}
              onResetFilters={handleResetFilters}
              onOpenReader={setActiveGuide}
            />
          )}
        </div>
      </section>

      <GuideReaderDrawer guide={activeGuide} onClose={() => setActiveGuide(null)} />
      <PortfolioRequestDrawer
        entry={selectedPortfolio}
        onClose={() => setSelectedPortfolio(null)}
        onProceedToRegister={handleProceedToRegister}
      />
    </div>
  );
}
