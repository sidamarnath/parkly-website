import { Faq } from '../components/parkly/Faq';
import { Features } from '../components/parkly/Features';
import { GetTheApp } from '../components/parkly/GetTheApp';
import { Hero } from '../components/parkly/Hero';
import { Hosts } from '../components/parkly/Hosts';
import { HowItWorks } from '../components/parkly/HowItWorks';
import { Layout } from '../components/parkly/Layout';

export function ParklyPage() {
  return (
    <Layout isHome footerNote="Event names in the app screenshots are examples.">
      <Hero />
      <HowItWorks />
      <Features />
      <Hosts />
      <Faq />
      <GetTheApp />
    </Layout>
  );
}
