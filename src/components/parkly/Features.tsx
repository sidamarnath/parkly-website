import type { ReactNode } from 'react';

interface Feature {
  title: string;
  text: string;
  /** Shapes drawn inside a 24×24 SVG. */
  icon: ReactNode;
}

const features: Feature[] = [
  {
    title: 'Distance and walk time',
    text: 'How far each spot is from the venue, and roughly how long the walk takes.',
    icon: (
      <>
        <circle cx="13" cy="4" r="2" />
        <path d="M10 22l2-7 3 3v6M8 12l2-5 4 2 2 4M10 7L7 9" />
      </>
    ),
  },
  {
    title: 'The spot itself',
    text: 'Driveway, garage, private lot, lawn or street permit, and the largest vehicle that fits.',
    icon: <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  },
  {
    title: 'When you can park',
    text: 'The window the host has set, so you know how early you can arrive and when to leave.',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
  {
    title: 'Extras',
    text: 'Tailgating OK, covered, EV charging, security, in-and-out access, easy exit and more.',
    icon: <path d="M5 12l4 4L19 6" />,
  },
  {
    title: 'Secure payment',
    text: 'Card payments are handled by Stripe. Parkly never sees or stores your card number.',
    icon: (
      <>
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <path d="M3 10h18" />
      </>
    ),
  },
  {
    title: 'Private instructions',
    text: 'Gate codes and directions from the host are only shown to the driver who paid.',
    icon: (
      <>
        <circle cx="8" cy="15" r="4" />
        <path d="M11 12l9-9M17 6l3 3" />
      </>
    ),
  },
];

export function Features() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">What’s in every listing</p>
          <h2>Everything you’d want to know before you drive over</h2>
        </div>
        <ul className="features" role="list">
          {features.map(({ title, text, icon }) => (
            <li key={title}>
              <span className="feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">{icon}</svg>
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
