import { CompanyBar } from '../components/company/CompanyBar';
import { CompanyFooter } from '../components/company/CompanyFooter';
import { Slats } from '../components/company/Slats';
import { Phone } from '../components/parkly/Phone';

export function CompanyPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <CompanyBar />
      <main id="main">
        <section className="co-hero">
          <Slats />
          <div className="container">
            <h1>Intelligence in action.</h1>
            <p className="co-lede">
              Erudite 42 builds software that gives people the right information at the moment they need
              it, so the next step is easy.
            </p>
            <div className="hero-actions">
              <a className="co-button" href="parkly.html">
                Meet Parkly
              </a>
              <a className="co-button co-button-ghost" href="#approach">
                How we think
              </a>
            </div>
          </div>
        </section>

        <section id="products" className="co-section">
          <div className="container">
            <h2>Our products</h2>
            <article className="co-product">
              <div className="co-product-copy">
                <p className="co-product-name">
                  <img src="assets/parkly-logo.svg" alt="" width="44" height="44" />
                  Parkly
                </p>
                <h3>Know where you’re parking before you leave home.</h3>
                <p>
                  Parkly is a marketplace for event-day parking. Neighbors near stadiums and arenas list
                  their driveways, garages and lots, and drivers book a spot in the app.
                </p>
                <p>Coming soon to iPhone and Android, starting in Detroit.</p>
                <a className="co-button co-button-parkly" href="parkly.html">
                  Explore Parkly
                </a>
              </div>
              <div className="co-product-visual">
                <Phone
                  screen="marketplace"
                  alt="The Parkly marketplace: upcoming events and parking spots with prices and walking distance"
                />
                <Phone
                  screen="listing"
                  alt="A $15 private driveway listing, 0.3 miles from the arena, about 8 minutes on foot"
                />
              </div>
            </article>

            <article className="co-product-soon">
              <div>
                <h3>Live Parking</h3>
                <p>Find empty parking spots near you, live.</p>
              </div>
              <p className="co-soon-label">Coming Soon</p>
            </article>
          </div>
        </section>

        <section id="approach" className="co-section co-approach">
          <div className="container">
            <h2>What intelligence in action means to us</h2>
            <dl>
              <div>
                <dt>Answer the real question</dt>
                <dd>
                  People don’t want more data, they want to decide. In Parkly, that’s the price and the
                  walk to the venue on every spot.
                </dd>
              </div>
              <div>
                <dt>Show the whole deal</dt>
                <dd>
                  No surprises after you commit. Parkly hosts see exactly what they’ll be paid before they
                  publish a listing.
                </dd>
              </div>
              <div>
                <dt>Share only what’s needed</dt>
                <dd>
                  Information should reach the right person and no one else. Gate codes in Parkly are only
                  shown to the driver who paid.
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>
      <CompanyFooter />
    </>
  );
}
