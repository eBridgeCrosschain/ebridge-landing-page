'use client';

import { useEffect, useState } from 'react';

export function Copyright({ buildYear }: { buildYear: number }) {
  const [year, setYear] = useState(buildYear);

  useEffect(() => {
    const refresh = () => setYear(new Date().getFullYear());
    refresh();
    // Refresh after a suspended tab resumes, and while a page stays open across New Year.
    const timer = window.setInterval(refresh, 60_000);
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('pageshow', refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('pageshow', refresh);
    };
  }, []);

  return <span className="copyright">Copyright © {year} eBridge</span>;
}
