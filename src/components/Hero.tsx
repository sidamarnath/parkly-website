import { CheckList } from './CheckList';
import { Phone } from './Phone';

export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Event parking, from the people who live there</p>
          <h1>Park closer to the game. Or get paid for your driveway.</h1>
          <p className="lede">
            Parkly is a marketplace for event-day parking. Neighbors near stadiums and arenas list their
            driveways, garages and lots. Drivers compare price and walking distance, pay in the app, and
            know exactly where they’re parking before they leave home.
          </p>
          <div className="hero-actions">
            <a className="button" href="#get-the-app">
              Get early access
            </a>
            <a className="button button-ghost" href="#how-it-works">
              See how it works
            </a>
          </div>
          <CheckList
            items={[
              'Distance and walk time to the venue for every spot',
              'Secure card payments through Stripe',
              'Hosts keep 85% of every sale',
            ]}
          />
        </div>
        <div className="hero-visual">
          <Phone
            className="phone-tilt-left phone-back"
            screen="listing"
            alt="A $15 private driveway listing, 0.3 miles from the arena, about 8 minutes on foot"
          />
          <Phone
            className="phone-front"
            screen="marketplace"
            alt="The Parkly marketplace: upcoming events and parking spots with prices and walking distance"
          />
        </div>
      </div>
    </section>
  );
}
