import { DocLayout } from '../components/parkly/DocLayout';

export function PrivacyPage() {
  return (
    <DocLayout>
      <h1>Privacy Policy</h1>
      <p className="updated">Last updated: December 10, 2026</p>
      <p className="notice">This is a draft. It will be reviewed and finalized before Parkly launches.</p>

      <p>Parkly (“Parkly”, “we”, “us”) runs a marketplace where people list parking spaces for events and other people book them. This policy explains what information we collect when you use the Parkly app and website, how we use it, and the choices you have.</p>

      <h2>Information you give us</h2>
      <ul>
        <li><strong>Account details:</strong> your name and email address, and a password. Passwords are stored in hashed form by our authentication provider; we can’t see them.</li>
        <li><strong>Listings:</strong> if you host, the details of the spaces you list: the address and map location, photos, description, price, availability and any private access instructions (for example a gate code).</li>
        <li><strong>Bookings:</strong> the spaces you book or sell, the amounts paid and the status of each booking.</li>
        <li><strong>Messages to support:</strong> anything you send us when you ask for help.</li>
      </ul>

      <h2>Payment information</h2>
      <p>Payments are processed by <a href="https://stripe.com/privacy">Stripe</a>. When you pay, your card details go directly to Stripe; Parkly never receives or stores your full card number. Hosts who set up payouts give their identity and bank details directly to Stripe, as required by law. We receive limited information back from Stripe, such as whether a payment succeeded and whether a host’s payout account is ready.</p>

      <h2>Location</h2>
      <p>The app asks for your location only when you tap “Use my location” while listing a spot, to fill in that spot’s address. We don’t track your location in the background. We use the addresses of listings and venues to show how far each spot is from the event.</p>

      <h2>Photos</h2>
      <p>If you add a photo to a listing, the app asks for access to your photo library so you can choose one. Only the photo you choose is uploaded, and it’s shown publicly with your listing.</p>

      <h2>How we use information</h2>
      <ul>
        <li>To run the marketplace: show listings, process bookings and payments, and pay hosts.</li>
        <li>To show other users what they need: drivers see a listing’s details and the host’s display name; hosts see the display name of drivers who booked their space.</li>
        <li>To share a listing’s private access instructions, only with drivers who have paid for that listing.</li>
        <li>To provide support, prevent fraud and abuse, and keep Parkly secure.</li>
        <li>To meet legal obligations, such as tax and payment regulations.</li>
      </ul>
      <p>We don’t sell your personal information, and we don’t use it for third-party advertising.</p>

      <h2>Who we share information with</h2>
      <ul>
        <li><strong>Other Parkly users,</strong> as described above.</li>
        <li><strong>Service providers</strong> that help us run Parkly: <a href="https://supabase.com/privacy">Supabase</a> (database, accounts and file storage) and <a href="https://stripe.com/privacy">Stripe</a> (payments and payouts). They may only use your information to provide their services to us.</li>
        <li><strong>Authorities,</strong> when required by law or to protect the rights and safety of our users and others.</li>
      </ul>

      <h2>Keeping and deleting information</h2>
      <p>We keep your information while your account is open. You can ask us to delete your account and personal information at any time through our <a href="support.html">Support page</a>. We may keep some records, such as payment history, for as long as the law requires.</p>

      <h2>Security</h2>
      <p>We use encrypted connections, access controls that limit who can see each piece of data, and payment providers that meet industry security standards. No system is perfectly secure, so please use a strong, unique password.</p>

      <h2>Children</h2>
      <p>Parkly is for people 18 and older. We don’t knowingly collect information from children.</p>

      <h2>Changes to this policy</h2>
      <p>If we make important changes, we’ll update the date above and let you know in the app or by email.</p>

      <h2>Contact</h2>
      <p>Questions about privacy? Reach us through the <a href="support.html">Support page</a>.</p>
    </DocLayout>
  );
}
