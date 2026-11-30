import Image from 'next/image';
import content from '../content/home.json';
import { assetPath, statusPath } from '../content/paths';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="page-container hero-content">
        <h1 id="hero-title">{content.hero.title}</h1>
        <p>{content.hero.description}</p>
        <a className="brand-button hero-action" href={statusPath}>View Service Status</a>
      </div>
    </section>
  );
}

export function FeatureCards() {
  return (
    <section className="page-container section features" aria-labelledby="features-title">
      <h2 id="features-title">{content.features.title}</h2>
      <p className="section-description">{content.features.description}</p>
      <ul className="feature-grid">
        {content.features.items.map(({ title, description, icon }) => (
          <li key={title}>
            <Image src={assetPath(icon)} alt="" width={64} height={64} />
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ChainShowcase() {
  return (
    <section className="page-container section chains" aria-labelledby="chains-title">
      <h2 id="chains-title">{content.chains.title}</h2>
      <p className="section-description">{content.chains.description}</p>
      <ul className="chain-list">
        {content.chains.items.map(({ name, icon }) => (
          <li key={name}>
            <Image src={assetPath(icon)} alt="" width={60} height={60} />
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Mechanisms() {
  const { title, description, bulletIcon, cross, liquidity } = content.mechanisms;

  return (
    <section className="section mechanisms" aria-labelledby="mechanisms-title">
      <div className="page-container">
        <h2 id="mechanisms-title">{title}</h2>
        <p className="section-description">{description}</p>
        {[cross, liquidity].map(({ title, image, description }) => (
          <div className="mechanism" key={title}>
            <Image src={assetPath(image)} alt="" width={500} height={500} sizes="(max-width: 991px) 295px, 500px" />
            <div>
              <h3>{title}</h3>
              <ul className="mechanism-list">
                {description.map((item) => (
                  <li key={item}>
                    <Image src={assetPath(bulletIcon)} alt="" width={24} height={24} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Partners() {
  return (
    <section className="page-container section partners" aria-labelledby="partners-title">
      <h2 id="partners-title">{content.partners.title}</h2>
      <ul className="partner-grid">
        {content.partners.items.map(({ name, image, hoverImage, url }) => {
          const logo = (
            <>
              <Image src={assetPath(image)} alt="" width={200} height={50} />
              <Image src={assetPath(hoverImage)} alt="" width={200} height={50} className="active-icon" />
            </>
          );

          return (
            <li key={name}>
              {url ? <a href={url} aria-label={name}>{logo}</a> : <span role="img" aria-label={name}>{logo}</span>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
