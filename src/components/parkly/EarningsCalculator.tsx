import { useState } from 'react';
import { estimateEarnings, formatMoney } from '../../lib/earnings';

export function EarningsCalculator() {
  // Kept as text so a field can be empty while someone is typing.
  const [price, setPrice] = useState('15');
  const [spaces, setSpaces] = useState('1');
  const [events, setEvents] = useState('4');
  const { totalCents, feeCents, payoutCents, monthlyCents } = estimateEarnings(price, spaces, events);

  return (
    <form className="calculator" aria-labelledby="calc-title" onSubmit={(event) => event.preventDefault()}>
      <h3 id="calc-title">Estimate your earnings</h3>
      <label className="field">
        <span>Price per space</span>
        <span className="money-input">
          <span aria-hidden="true">$</span>
          <input
            id="calc-price"
            type="number"
            inputMode="decimal"
            min="1"
            max="500"
            step="1"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
          />
        </span>
      </label>
      <div className="field-row">
        <label className="field">
          <span>Spaces</span>
          <input
            id="calc-spaces"
            type="number"
            inputMode="numeric"
            min="1"
            max="50"
            step="1"
            value={spaces}
            onChange={(event) => setSpaces(event.target.value)}
          />
        </label>
        <label className="field">
          <span>Events a month</span>
          <input
            id="calc-events"
            type="number"
            inputMode="numeric"
            min="1"
            max="31"
            step="1"
            value={events}
            onChange={(event) => setEvents(event.target.value)}
          />
        </label>
      </div>
      <dl className="breakdown" aria-live="polite">
        <div>
          <dt>Driver pays</dt>
          <dd id="calc-total">{formatMoney(totalCents)}</dd>
        </div>
        <div>
          <dt>Parkly fee (15%)</dt>
          <dd id="calc-fee">{`−${formatMoney(feeCents)}`}</dd>
        </div>
        <div className="breakdown-total">
          <dt>You receive per event</dt>
          <dd id="calc-payout">{formatMoney(payoutCents)}</dd>
        </div>
      </dl>
      <p className="calc-month">
        About <strong id="calc-month">{formatMoney(monthlyCents)}</strong> a month if every space sells.
      </p>
    </form>
  );
}
