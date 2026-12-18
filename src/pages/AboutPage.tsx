import { CompanyBar } from '../components/company/CompanyBar';
import { CompanyFooter } from '../components/company/CompanyFooter';

export function AboutPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <CompanyBar />
      <main id="main" className="co-about">
        <div className="container co-about-inner">
          <section aria-labelledby="about-erudite">
            <h1 id="about-erudite">About Erudite 42</h1>
            <p className="co-about-tagline">Intelligence in Action.</p>
            <p>
              Erudite 42 is a technology company focused on building intelligent solutions that transform how
              businesses operate and make decisions.
            </p>
            <p>
              We combine artificial intelligence, machine learning, computer vision, and modern software
              engineering to solve real-world challenges through practical, scalable technology.
            </p>
            <p>
              Our philosophy is simple: technology should do more than process information. It should create
              meaningful insights, simplify complex operations, and empower people to make smarter decisions.
            </p>
            <p>
              Through continuous innovation and a commitment to solving real problems, we aim to bridge the gap
              between emerging technology and its practical applications across industries.
            </p>
            <p className="co-about-closing">We don’t just build technology. We put intelligence into action.</p>
          </section>

          <section className="co-about-product" aria-labelledby="about-parkly">
            <h2 id="about-parkly">Meet Parkly</h2>
            <p className="co-about-tagline">Smarter Parking. Powered by Intelligence.</p>
            <p>
              Parkly is an AI-powered parking intelligence platform developed by Erudite 42, designed to make
              parking operations smarter, more efficient, and data-driven.
            </p>
            <p>
              Parking environments generate valuable information every day, yet much of that information goes
              underutilized. Parkly aims to change that by combining computer vision, artificial intelligence,
              and real-time data analytics to provide visibility into parking availability and utilization.
            </p>
            <p>
              By transforming visual data into actionable insights, Parkly is designed to help parking operators
              better understand occupancy patterns, monitor facility activity, anticipate demand, and make
              informed operational decisions.
            </p>
            <p>
              Our vision is to move parking beyond traditional monitoring and toward intelligent, connected
              infrastructure.
            </p>
            <p className="co-about-closing">Parkly — A smarter way to see, understand, and manage parking.</p>
          </section>
        </div>
      </main>
      <CompanyFooter />
    </>
  );
}
