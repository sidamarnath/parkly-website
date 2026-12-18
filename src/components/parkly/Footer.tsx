import { useCurrentYear } from '../../lib/useCurrentYear';

export function Footer({ note }: { note?: string }) {
  const year = useCurrentYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a className="brand" href="parkly.html">
            <img src="assets/parkly-logo.svg" alt="" width="28" height="28" />
            <span>Parkly</span>
          </a>
          <p>Event parking from the neighbors.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <a href="./">Erudite 42</a>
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
