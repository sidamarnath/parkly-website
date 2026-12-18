import { useRef, useState, type KeyboardEvent } from 'react';
import { Phone } from './Phone';

interface Audience {
  id: string;
  label: string;
  steps: { title: string; text: string }[];
  screens: { screen: string; alt: string }[];
}

const audiences: Audience[] = [
  {
    id: 'drivers',
    label: 'I need parking',
    steps: [
      {
        title: 'Pick your event',
        text: 'See upcoming games, concerts and shows, with how many spots are left and the lowest price.',
      },
      {
        title: 'Compare spots',
        text: 'Sort by closest or cheapest. Every listing shows the price, walk time, spot type, the largest vehicle that fits and when you can park.',
      },
      {
        title: 'Pay and park',
        text: 'Pay in the app. Your spot is held while you check out, so no one else can take it. The host’s parking instructions unlock as soon as you’ve paid.',
      },
    ],
    screens: [
      { screen: 'event', alt: 'Spots near the arena sorted by closest, with prices from $10 to $28' },
      {
        screen: 'purchases',
        alt: 'A confirmed booking with the address, parking window, host instructions and a directions button',
      },
    ],
  },
  {
    id: 'hosts',
    label: 'I have a spot',
    steps: [
      {
        title: 'List your spot',
        text: 'Pick the event, add a photo, the address and a few details. It takes about two minutes.',
      },
      {
        title: 'Set your price',
        text: 'You choose the price, and you see exactly what you’ll receive before you publish. Parkly keeps 15% and you keep the rest.',
      },
      {
        title: 'Get paid',
        text: 'Payments go through Stripe and are paid out to your bank account. Gate codes and instructions are only shared with drivers who have paid.',
      },
    ],
    screens: [
      { screen: 'sell', alt: 'Listing a spot: buyer pays $15.00, Parkly fee $2.25, you receive $12.75' },
      { screen: 'listing', alt: 'A published driveway listing with distance, spot type and parking hours' },
    ],
  },
];

export function HowItWorks() {
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Left and right arrow keys move between the tabs.
  const handleKeyDown = (event: KeyboardEvent, index: number) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    const next = (index + step + audiences.length) % audiences.length;
    setSelected(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="how-it-works" className="section">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">How it works</p>
          <h2>Two sides of the same driveway</h2>
          <p className="section-lede">
            Parkly connects people who need a spot near the event with people who have one.
          </p>
        </div>

        <div className="tabs">
          <div className="tab-list" role="tablist" aria-label="Who are you?">
            {audiences.map(({ id, label }, index) => (
              <button
                key={id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-controls={`panel-${id}`}
                aria-selected={index === selected}
                tabIndex={index === selected ? 0 : -1}
                onClick={() => setSelected(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                {label}
              </button>
            ))}
          </div>

          {audiences.map(({ id, steps, screens }, index) => (
            <div
              key={id}
              role="tabpanel"
              id={`panel-${id}`}
              aria-labelledby={`tab-${id}`}
              className="tab-panel"
              hidden={index !== selected}
            >
              <ol className="steps" role="list">
                {steps.map(({ title, text }) => (
                  <li key={title}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ol>
              <div className="step-visuals">
                {screens.map(({ screen, alt }) => (
                  <Phone key={screen} className="phone-sm" screen={screen} alt={alt} lazy />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
