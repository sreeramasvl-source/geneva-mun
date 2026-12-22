import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import config from '../config/conferenceConfig.json';

export default function Header({ currentPath, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (e, path) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a
          href="/"
          className="brand"
          id="nav-brand"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-label="The Geneva MUN — Home"
        >
          <span className="brand__wordmark">{config.site.wordmark}</span>
          <span className="brand__sub">{config.site.tagline}</span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          {config.navigation.map((item) => {
            const isRegister = item.path === '/register';
            const isActive =
              item.path === '/'
                ? currentPath === '/'
                : currentPath.startsWith(item.path);

            return (
              <a
                key={item.path}
                href={item.path}
                id={`nav-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                className={[
                  'site-nav__link',
                  isRegister ? 'site-nav__cta' : '',
                  isActive ? 'site-nav__link--active' : ''
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={(e) => handleLinkClick(e, item.path)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="nav-toggle"
          id="mobile-nav-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
        </button>
      </div>

      <div className={`mobile-nav ${menuOpen ? 'mobile-nav--open' : ''}`}>
        <div className="container mobile-nav__list">
          {config.navigation.map((item) => {
            const isActive =
              item.path === '/'
                ? currentPath === '/'
                : currentPath.startsWith(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                className={`mobile-nav__link ${isActive ? 'mobile-nav__link--active' : ''}`}
                onClick={(e) => handleLinkClick(e, item.path)}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}
