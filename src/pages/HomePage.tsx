import { Faq } from '../components/Faq';
import { Features } from '../components/Features';
import { GetTheApp } from '../components/GetTheApp';
import { Hero } from '../components/Hero';
import { Hosts } from '../components/Hosts';
import { HowItWorks } from '../components/HowItWorks';
import { Layout } from '../components/Layout';

export function HomePage() {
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
