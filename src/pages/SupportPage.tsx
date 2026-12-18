import { DocLayout } from '../components/parkly/DocLayout';

export function SupportPage() {
  return (
    <DocLayout>
      <h1>Support</h1>
      <p className="updated">Help with bookings, listings and payouts.</p>

      <h2>Contact us</h2>
      <p>Parkly hasn’t launched yet. A support email will be listed here at launch, and you’ll also be able to reach us from inside the app.</p>

      <h2>For drivers</h2>
      <p><strong>Where do I find my parking instructions?</strong><br />Open <em>Purchases</em> in the Marketplace tab. Each paid booking shows the address, the parking window, the host’s instructions and a Directions button.</p>
      <p><strong>My payment didn’t go through.</strong><br />You haven’t been charged, and the space is held for you for a short time, so you can try again with another card.</p>
      <p><strong>I couldn’t get into the space I booked.</strong><br />Contact us with your booking details and we’ll sort it out, including a refund if the space wasn’t available.</p>

      <h2>For hosts</h2>
      <p><strong>How do I start selling?</strong><br />Tap <em>Sell</em> in the Marketplace tab. The first time, you’ll set up payouts with Stripe, which takes a few minutes and needs your bank details.</p>
      <p><strong>When do I get paid?</strong><br />Your share (85% of the price) is sent to your Stripe payout account when a driver pays, and Stripe pays it to your bank on its regular schedule. You can see your payouts from <em>Your listings</em>.</p>
      <p><strong>How do I pause or remove a listing?</strong><br />Open the listing from <em>Your listings</em> and choose Pause or Delete. Paused listings are hidden from drivers until you turn them back on.</p>

      <h2>Your account</h2>
      <p>To delete your account and personal information, contact us and we’ll take care of it. See our <a href="privacy.html">Privacy Policy</a> for details.</p>
    </DocLayout>
  );
}
