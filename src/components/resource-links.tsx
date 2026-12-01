type Resource = { label: string; url: string };

export function ResourceLinks({ links, onNavigate }: { links: Resource[]; onNavigate?: () => void }) {
  return <ul className="link-list">{links.map(({ label, url }) => (
    <li key={url}><a href={url} onClick={onNavigate}
      {...(url.startsWith('https://') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {label}
    </a></li>
  ))}</ul>;
}
