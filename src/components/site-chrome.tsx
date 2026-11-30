import Image from 'next/image';
import content from '../content/home.json';
import { assetPath, homePath, statusPath } from '../content/paths';

type Resource = { label: string; url: string };

export function ResourceLinks({ links }: { links: Resource[] }) {
  return <ul className="link-list">{links.map(({ label, url }) => (
    <li key={url}><a href={url}>{label}</a></li>
  ))}</ul>;
}

export function SiteHeader() {
  const groups = [...content.navigation, { title: 'Open Source', links: content.openSource }];

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <aside className="suspension-banner" aria-label="Official service status">
        <div className="banner-inner">
          <p><strong>Our hosted cross-chain service is suspended.</strong>{' '}
            <span>Due to a security incident and ongoing security risks, do not initiate transfers through the official eBridge service.</span>
          </p>
          <a href={statusPath}>View notice</a>
        </div>
      </aside>
      <header className="site-header">
        <a className="site-logo" href={homePath} aria-label="eBridge home">
          <Image src={assetPath('/brand/logo.png')} alt="eBridge" width={200} height={32} priority />
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          {groups.map(({ title, links }) => (
            <details className="nav-group" name="primary-navigation" key={title}>
              <summary>{title}</summary>
              <ResourceLinks links={links} />
            </details>
          ))}
        </nav>
        <a className="brand-button header-action" href={statusPath}>Service Status</a>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-content">
        <div className="footer-main">
          <a href={homePath} aria-label="eBridge home">
            <Image src={assetPath('/brand/footer-logo.png')} alt="eBridge" width={142} height={32} />
          </a>
          <p>{content.hero.title}</p>
        </div>
        {[...content.footerGroups, { title: 'Open Source', links: content.openSource }].map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2>{title}</h2>
            <ResourceLinks links={links} />
          </nav>
        ))}
      </div>
      <div className="page-container footer-bar">
        <span>eBridge</span>
        <ul className="footer-socials">
          {content.socials.map(({ label, url, icon, activeIcon }) => (
            <li key={url}><a href={url} aria-label={label} className="social-link">
              <Image src={assetPath(icon)} alt="" width={24} height={24} />
              <Image src={assetPath(activeIcon)} alt="" width={24} height={24} className="active-icon" />
            </a></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
