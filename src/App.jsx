import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CommitteesPage from './pages/CommitteesPage';
import PrepHubPage from './pages/PrepHubPage';
import RegisterPage from './pages/RegisterPage';

function readLocation() {
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || ''
  };
}

export default function App() {
  const [loc, setLoc] = useState(readLocation);

  useEffect(() => {
    const onPopState = () => setLoc(readLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to) => {
    window.history.pushState({}, '', to);
    setLoc(readLocation());
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const replaceQuery = useCallback((to) => {
    window.history.replaceState({}, '', to);
    setLoc(readLocation());
  }, []);

  const queryParams = useMemo(() => new URLSearchParams(loc.search), [loc.search]);

  const path = loc.pathname.replace(/\/+$/, '') || '/';

  let content = null;
  if (path === '/committees') {
    content = <CommitteesPage onNavigate={navigate} />;
  } else if (path === '/prep-hub') {
    content = (
      <PrepHubPage
        queryParams={queryParams}
        onReplaceQuery={replaceQuery}
        onNavigate={navigate}
      />
    );
  } else if (path === '/register') {
    content = <RegisterPage queryParams={queryParams} onNavigate={navigate} />;
  } else {
    content = <HomePage onNavigate={navigate} />;
  }

  return (
    <div className="page-shell">
      <Header currentPath={path} onNavigate={navigate} />
      <main className="page-main">{content}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
