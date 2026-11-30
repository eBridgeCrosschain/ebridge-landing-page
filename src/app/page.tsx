import { ChainShowcase, FeatureCards, Hero, Mechanisms, Partners } from '../components/landing-sections';
import { SiteFooter, SiteHeader } from '../components/site-chrome';
import ServiceNotice from './notice';

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <ServiceNotice />
        <FeatureCards />
        <ChainShowcase />
        <Mechanisms />
        <Partners />
      </main>
      <SiteFooter />
    </>
  );
}
