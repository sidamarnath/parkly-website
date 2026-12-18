import { DocLayout } from '../components/parkly/DocLayout';

export function TermsPage() {
  return (
    <DocLayout>
      <h1>Terms of Service</h1>
      <p className="updated">Last updated: December 10, 2026</p>
      <p className="notice">This is a draft. It will be reviewed by a lawyer and finalized before Parkly launches.</p>

      <p>These terms are an agreement between you and Parkly for using the Parkly app and website. By creating an account or using Parkly, you agree to them.</p>

      <h2>What Parkly is</h2>
      <p>Parkly is a marketplace. It lets people who control parking spaces (“hosts”) offer them for events, and lets drivers book and pay for them. Parkly is not a party to the parking arrangement between a host and a driver, and doesn’t own, operate or inspect any listed space.</p>

      <h2>Your account</h2>
      <ul>
        <li>You must be at least 18 years old and able to enter a binding contract.</li>
        <li>Give accurate information and keep your password secure. You’re responsible for activity on your account.</li>
      </ul>

      <h2>For hosts</h2>
      <ul>
        <li>You may only list a space you own or have permission to rent out, and you’re responsible for following local laws, permits, HOA rules and lease terms that apply to it.</li>
        <li>Your listing must be accurate, including its location, size, availability and access instructions.</li>
        <li>You must make the space available to drivers who book it, for the times you listed.</li>
        <li>To receive payouts you must set up an account with our payment provider, Stripe, and agree to the <a href="https://stripe.com/connect-account/legal">Stripe Connected Account Agreement</a>.</li>
        <li>You’re responsible for any taxes on your earnings.</li>
      </ul>

      <h2>For drivers</h2>
      <ul>
        <li>Park only in the space you booked, during the listed times, and only with a vehicle that fits the listed size.</li>
        <li>Follow the host’s instructions and treat their property with care.</li>
      </ul>

      <h2>Payments and fees</h2>
      <ul>
        <li>Drivers pay the listed price when they book. Prices are in US dollars.</li>
        <li>Parkly keeps a platform fee of 15% of each sale, and the rest is paid to the host through Stripe. For example, on a $15 booking the host receives $12.75.</li>
        <li>A space is held for a short time while a driver checks out. If payment isn’t completed, the hold is released.</li>
      </ul>

      <h2>Cancellations and refunds</h2>
      <p>If a host cancels, or a driver can’t access the space they booked, contact us through the <a href="support.html">Support page</a> and we’ll review a refund. Other refund requests are reviewed case by case. We may recover refunded amounts from the host’s future payouts when the host was responsible.</p>

      <h2>Things you can’t do</h2>
      <ul>
        <li>List spaces you don’t control, or post false or misleading listings.</li>
        <li>Arrange payment outside Parkly for a booking made through Parkly.</li>
        <li>Harass other users, or use Parkly for anything illegal.</li>
        <li>Interfere with how Parkly works, or access it in ways we don’t allow.</li>
      </ul>
      <p>We may remove listings and suspend or close accounts that break these terms.</p>

      <h2>Vehicles and property</h2>
      <p>Drivers park at their own risk. Parkly isn’t responsible for damage to or theft of vehicles or their contents, or for damage to a host’s property. Any claim of that kind is between the host and the driver.</p>

      <h2>Disclaimers and limits on liability</h2>
      <p>Parkly is provided “as is”. To the extent the law allows, we don’t guarantee that it will always be available or error-free, and Parkly’s total liability to you for any claim is limited to the fees Parkly received from you in the 12 months before the claim.</p>

      <h2>Changes</h2>
      <p>We may update these terms. If the changes are important, we’ll let you know in the app or by email before they take effect. Continuing to use Parkly means you accept the updated terms.</p>

      <h2>Contact</h2>
      <p>Questions about these terms? Reach us through the <a href="support.html">Support page</a>.</p>
    </DocLayout>
  );
}
