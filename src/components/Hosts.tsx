import { CheckList } from './CheckList';
import { EarningsCalculator } from './EarningsCalculator';

export function Hosts() {
  return (
    <section id="hosts" className="section">
      <div className="container hosts-inner">
        <div>
          <p className="eyebrow">For hosts</p>
          <h2>Your driveway is worth more on game day</h2>
          <p className="section-lede">
            You set the price. Parkly keeps a flat 15% and you keep the rest: list a spot for $15 and
            you get $12.75. No listing fees and no monthly fees.
          </p>
          <CheckList
            items={[
              'Payouts to your bank through Stripe',
              'Pause or remove a listing any time',
              'Sell one space or a whole lot',
            ]}
          />
        </div>
        <EarningsCalculator />
      </div>
    </section>
  );
}
