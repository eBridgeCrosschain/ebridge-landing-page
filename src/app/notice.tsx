import content from '../content/home.json';
import { homePath } from '../content/paths';
import { ResourceLinks } from '../components/site-chrome';

export const notice = {
  title: 'Official hosted cross-chain service suspended',
  description: 'Due to a security incident and ongoing security risks, the official hosted eBridge cross-chain service has been suspended.',
  instruction: 'Do not initiate transfers through the official eBridge service.',
  resources: 'The project code and documentation remain publicly available. Developers can review them and evaluate independent self-hosting under the applicable repository terms. Assess dependencies and security before operating any deployment. Do not rely on the former hosted backend.',
};

export default function ServiceNotice({ missingPage = false }: { missingPage?: boolean }) {
  return (
    <section className="service-notice page-container" id="service-status" tabIndex={-1} aria-labelledby="service-status-title">
      {missingPage ? <h1 id="service-status-title">{notice.title}</h1> : <h2 id="service-status-title">{notice.title}</h2>}
      {missingPage && <p>The requested page is unavailable.</p>}
      <p>{notice.description} <strong>{notice.instruction}</strong></p>
      <p>{notice.resources}</p>
      <ResourceLinks links={[content.navigation[0].links[0], content.openSource[0]]} />
      <div id="support" tabIndex={-1}>
        <h3>Support</h3>
        <p>For project information and common questions, see the <a href={content.navigation[0].links[0].url}>Documentation</a> and <a href={content.navigation[0].links[1].url}>FAQ</a>.</p>
      </div>
      {missingPage && <p><a className="brand-button" href={homePath}>Return to the eBridge website</a></p>}
    </section>
  );
}
