'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { assetPath } from '../content/paths';

type Chain = { name: string; icon: string };

export function ChainCarousel({ items }: { items: Chain[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const firstGroup = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const container = viewport.current;
    const group = firstGroup.current;
    if (!container || !group) return;
    const measure = () => setDistance(group.scrollWidth > container.clientWidth ? group.scrollWidth + 60 : 0);
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(group);
    measure();
    return () => observer.disconnect();
  }, []);

  const logos = items.map(({ name, icon }) => <li key={name}>
    <Image src={assetPath(icon)} alt="" width={40} height={40} /><span>{name}</span>
  </li>);

  return <div className="chain-carousel" data-overflow={distance > 0} data-paused={paused}
    style={{ '--chain-distance': `${-distance}px`, '--chain-duration': `${distance / 60}s` } as CSSProperties}>
    <div ref={viewport} className="chain-viewport" tabIndex={distance > 0 ? 0 : undefined}
      role="region" aria-label="Supported chains. Pause the animation to scroll manually.">
      <div className="chain-track">
        <ul ref={firstGroup} className="chain-list">{logos}</ul>
        {distance > 0 && <ul className="chain-list chain-copy" aria-hidden="true">{logos}</ul>}
      </div>
    </div>
    {distance > 0 && <button type="button" className="chain-pause" data-ui-control="carousel" aria-pressed={paused}
      onClick={() => {
        if (paused && viewport.current) viewport.current.scrollLeft = 0;
        setPaused(!paused);
      }}>
      {paused ? 'Resume animation' : 'Pause animation'}
    </button>}
  </div>;
}
