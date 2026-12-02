'use client';

import { useEffect, useState } from 'react';
import type { OpeningHours } from '../lib/hours';
import { site } from '../lib/site';

/** Weekly hours. After hydration, today's row (in the business time zone) is highlighted. */
export function HoursTable({ hours }: { hours: readonly OpeningHours[] }) {
  const [today, setToday] = useState('');
  useEffect(() => {
    const update = () => {
      try { setToday(new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: site.timeZone || undefined }).format(new Date())); }
      catch { setToday(''); }
    };
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);
  return <table className="w-full max-w-sm border-collapse font-mono text-[.9rem]">
    <caption className="sr-only">Opening hours</caption>
    <tbody>
      {hours.map(entry => <tr key={entry.day} className={`border-b border-dashed border-line ${entry.day === today ? 'bg-[color-mix(in_srgb,var(--copper)_14%,transparent)] font-medium' : ''}`}>
        <th scope="row" className="py-1.5 pl-2 text-left font-normal">{entry.day}{entry.day === today ? <span className="ml-2 text-copper-ink">today</span> : null}</th>
        <td className="py-1.5 pr-2 text-right">{entry.opens && entry.closes ? `${entry.opens}–${entry.closes}` : 'Closed'}</td>
      </tr>)}
    </tbody>
  </table>;
}
