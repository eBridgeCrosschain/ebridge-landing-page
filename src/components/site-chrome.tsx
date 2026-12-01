import Image from 'next/image';
import content from '../content/home.json';
import { assetPath, homePath } from '../content/paths';
import { ResourceLinks } from './resource-links';
import { Copyright } from './copyright';

export { ResourceLinks } from './resource-links';
export { SiteHeader } from './site-header';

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
        <div className="footer-menus">{[...content.footerGroups, { title: 'Open Source', links: content.openSource }].map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2>{title}</h2>
            <ResourceLinks links={links} />
          </nav>
        ))}</div>
      </div>
      <div className="page-container footer-bar">
        <ul className="footer-socials">
          {content.socials.map(({ label, url, icon, activeIcon }) => (
            <li key={url}><a href={url} aria-label={label} className="social-link">
              <Image src={assetPath(icon)} alt="" width={24} height={24} />
              <Image src={assetPath(activeIcon)} alt="" width={24} height={24} className="active-icon" />
            </a></li>
          ))}
        </ul>
        <Copyright buildYear={new Date().getFullYear()} />
      </div>
    </footer>
  );
}
