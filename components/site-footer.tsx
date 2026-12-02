import { addressLine, business, phoneHref } from '../content/business';
import { TraceDivider } from './art/bench-art';
import { SiteLink } from './site-link';
import { Wordmark } from './wordmark';

const dayShort = (day: string) => day.slice(0, 3);

/** Weekday hours grouped into runs with identical times, e.g. "Mon–Fri 09:30–18:30". */
function hourRuns() {
  const runs: { from: string; to: string; time: string }[] = [];
  for (const entry of business.hours) {
    const time = entry.opens && entry.closes ? `${entry.opens}–${entry.closes}` : 'Closed';
    const last = runs[runs.length - 1];
    if (last && last.time === time) last.to = entry.day; else runs.push({ from: entry.day, to: entry.day, time });
  }
  return runs;
}

export function SiteFooter() {
  const address = addressLine();
  return <footer className="mt-24 bg-bar text-on-bar">
    <TraceDivider className="block h-10 w-full -translate-y-1/2" />
    <div className="wrap grid gap-10 pb-10 pt-2 md:grid-cols-[1.3fr_1fr_1fr]">
      <div className="grid content-start gap-4">
        <SiteLink href="/" className="w-fit text-[1.1rem] no-underline hover:no-underline"><Wordmark /></SiteLink>
        <p className="max-w-[26rem] text-[.95rem] text-bar-muted">Independent repair shop. Not affiliated with any device manufacturer.</p>
      </div>
      <div className="grid content-start gap-2 font-mono text-[.88rem]">
        <h2 className="mb-1 font-display text-[1.05rem] text-on-bar">The counter</h2>
        {address ? <p className="text-bar-muted">{address}</p> : null}
        {business.hours.length ? <ul className="text-bar-muted">
          {hourRuns().map(run => <li key={run.from}>{run.from === run.to ? dayShort(run.from) : `${dayShort(run.from)}–${dayShort(run.to)}`} {run.time}</li>)}
        </ul> : null}
      </div>
      <div className="grid content-start gap-2 font-mono text-[.88rem]">
        <h2 className="mb-1 font-display text-[1.05rem] text-on-bar">Reach the bench</h2>
        <a className="w-fit break-all text-on-bar" href={`mailto:${business.email}`}>{business.email}</a>
        {business.phone ? <a className="w-fit text-on-bar" href={phoneHref()}>{business.phone}</a> : null}
        <nav aria-label="Footer" className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
          <SiteLink href="/repairs/" className="text-bar-muted">Repairs</SiteLink>
          <SiteLink href="/how-it-works/" className="text-bar-muted">How it works</SiteLink>
          <SiteLink href="/contact/" className="text-bar-muted">Get a quote</SiteLink>
        </nav>
      </div>
    </div>
    <div className="border-t border-[#2c4048]">
      <div className="wrap flex flex-wrap justify-between gap-3 py-4 font-mono text-[.78rem] text-bar-muted">
        <p>Prices are guide prices in US dollars. Sales tax is added at collection.</p>
        <span title="Made with love by jamstacks.net">with <span role="img" aria-label="love">❤️</span> <a className="no-underline hover:underline" href="https://jamstacks.net">jamstacks.net</a></span>
      </div>
    </div>
  </footer>;
}
