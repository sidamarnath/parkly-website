import { useState } from 'react';

export function Header({ isHome }: { isHome: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const home = isHome ? '' : 'parkly.html';

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="parkly.html" aria-label="Parkly home">
          <img src="assets/parkly-logo.svg" alt="" width="32" height="32" />
          <span>Parkly</span>
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">Menu</span>
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <nav id="site-nav" className={menuOpen ? 'site-nav open' : 'site-nav'} aria-label="Main">
          <a href={`${home}#how-it-works`} onClick={closeMenu}>
            How it works
          </a>
          <a href={`${home}#hosts`} onClick={closeMenu}>
            For hosts
          </a>
          <a href={`${home}#faq`} onClick={closeMenu}>
            FAQ
          </a>
          <a className="button button-small" href={`${home}#get-the-app`} onClick={closeMenu}>
            Get the app
          </a>
        </nav>
      </div>
    </header>
  );
}
