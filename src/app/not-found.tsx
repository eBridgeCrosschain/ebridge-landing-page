import { SiteFooter, SiteHeader } from '../components/site-chrome';
import ServiceNotice from './notice';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <ServiceNotice missingPage />
      </main>
      <SiteFooter />
    </>
  );
}
