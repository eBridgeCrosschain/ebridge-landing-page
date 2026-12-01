'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import content from '../content/home.json';
import { assetPath, homePath, statusPath } from '../content/paths';
import { ResourceLinks } from './resource-links';

const groups = [...content.navigation, { title: 'Open Source', links: content.openSource }];

function Chevron() {
  return <svg className="nav-chevron" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>;
}

function Logo() {
  return <a className="site-logo" href={homePath} aria-label="eBridge home">
    <Image src={assetPath('/brand/logo.png')} alt="eBridge" width={200} height={32} priority />
  </a>;
}

export function SiteHeader() {
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const masthead = useRef<HTMLDivElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = masthead.current;
    if (!element) return;
    const measure = () => document.documentElement.style.setProperty('--masthead-height', `${element.offsetHeight}px`);
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty('--masthead-height');
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const desktop = window.matchMedia('(min-width: 992px)');
    const closeOnDesktop = () => { if (desktop.matches) drawer.current?.close(); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [drawerOpen]);

  function closeDrawer() {
    drawer.current?.close();
  }

  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div className="site-masthead" ref={masthead}>
      <aside className="suspension-banner" aria-label="Official service status">
        <div className="banner-inner">
          <p><strong>Our hosted cross-chain service is suspended.</strong>{' '}
            <span>Due to a security incident and ongoing security risks, do not initiate transfers through the official eBridge service.</span>
          </p>
          <a href={statusPath}>View notice</a>
        </div>
      </aside>
      <header className="site-header">
        <Logo />
        <nav className="site-nav" aria-label="Main navigation">
          {content.navigation.map(({ title, links }, index) => <div className="nav-group" key={title}
            onMouseEnter={() => setActiveGroup(title)}
            onMouseLeave={(event) => { if (!event.currentTarget.contains(document.activeElement)) setActiveGroup(null); }}
            onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActiveGroup(null); }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setActiveGroup(null);
                event.currentTarget.querySelector('button')?.focus();
              }
              if (event.key === 'ArrowDown' && event.target === event.currentTarget.querySelector('button')) {
                event.preventDefault();
                setActiveGroup(title);
                requestAnimationFrame(() => document.getElementById(`desktop-links-${index}`)?.querySelector('a')?.focus());
              }
            }}>
            <button type="button" className="nav-trigger" data-ui-control="navigation"
              aria-expanded={activeGroup === title} aria-controls={`desktop-links-${index}`}
              onClick={(event) => setActiveGroup(event.detail === 0 && activeGroup === title ? null : title)}>
              {title}<Chevron />
            </button>
            <div id={`desktop-links-${index}`} className="nav-popover" hidden={activeGroup !== title}>
              <ResourceLinks links={links} onNavigate={() => setActiveGroup(null)} />
            </div>
          </div>)}
        </nav>
        <a className="brand-button header-action" href={statusPath}>Service Status</a>
        <button type="button" className="mobile-menu-toggle icon-button" data-ui-control="navigation"
          aria-label="Open menu" aria-haspopup="dialog" aria-expanded={drawerOpen} aria-controls="mobile-navigation"
          onClick={() => { drawer.current?.showModal(); setDrawerOpen(true); }}>
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 6h18M3 12h18M3 18h18" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </header>
    </div>
    <dialog id="mobile-navigation" className="mobile-drawer" ref={drawer} aria-label="Main navigation"
      onClose={() => { setDrawerOpen(false); setMobileGroup(null); }}>
      <div className="drawer-heading">
        <Logo />
        <button type="button" className="icon-button" data-ui-control="navigation" aria-label="Close menu" onClick={closeDrawer} autoFocus>
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path d="m5 5 14 14M19 5 5 19" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>
      <nav aria-label="Mobile navigation">
        {groups.map(({ title, links }, index) => <div className="mobile-nav-group" key={title}>
          <button type="button" className="nav-trigger" data-ui-control="navigation"
            aria-expanded={mobileGroup === title} aria-controls={`mobile-links-${index}`}
            onClick={() => setMobileGroup(mobileGroup === title ? null : title)}>
            {title}<Chevron />
          </button>
          <div id={`mobile-links-${index}`} hidden={mobileGroup !== title}>
            <ResourceLinks links={links} onNavigate={closeDrawer} />
          </div>
        </div>)}
        <a className="brand-button drawer-action" href={statusPath} onClick={closeDrawer}>Service Status</a>
      </nav>
    </dialog>
  </>;
}
