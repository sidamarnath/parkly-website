interface StoreButtonProps {
  platform: string;
  iconPath: string;
}

/** Placeholder until launch. Replace with a link to the store listing. */
function StoreButton({ platform, iconPath }: StoreButtonProps) {
  return (
    <span className="store-button" aria-disabled="true">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={iconPath} />
      </svg>
      <span>
        <small>Coming soon</small>
        {platform}
      </span>
    </span>
  );
}

export function GetTheApp() {
  return (
    <section id="get-the-app" className="section">
      <div className="container">
        <div className="cta">
          <img src="assets/parkly-logo.svg" alt="" width="56" height="56" />
          <h2>Parkly is coming soon to iPhone and Android</h2>
          <p>We’re getting ready for launch in Detroit. Check back here for the download links.</p>
          <div className="store-buttons">
            <StoreButton
              platform="iPhone"
              iconPath="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.9-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.6s-2.5-1-2.5-3.8zM14.1 5.8c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3z"
            />
            <StoreButton
              platform="Android"
              iconPath="M4 3.5v17l9-8.5zM14.2 11L5.6 2.9l10.9 6.3zm0 2l2.3 2.1-10.9 6.3zm3.8-3.1l2.6 1.5c.6.4.6 1.2 0 1.6l-2.6 1.5-2.5-2.3z"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
