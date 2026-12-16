import { useEffect, useState } from 'react';

export function Footer({ note }: { note?: string }) {
  // The HTML is rendered at build time, so the current year is filled in once the page loads.
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a className="brand" href="./">
            <img src="assets/logo.svg" alt="" width="28" height="28" />
            <span>Parkly</span>
          </a>
          <p>Event parking from the neighbors.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <a href="support.html">Support</a>
          <a href="privacy.html">Privacy</a>
          <a href="terms.html">Terms</a>
        </nav>
      </div>
      <div className="container footer-legal">
        <p>
          © {year} Parkly. Parkly is not affiliated with any team, league or venue.
          {note && ` ${note}`}
        </p>
      </div>
    </footer>
  );
}
