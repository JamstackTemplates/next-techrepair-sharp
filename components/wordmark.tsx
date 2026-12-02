import { site } from '../lib/site';

/**
 * The name in chamfered brackets, read live from site.config.json. When the name contains "&",
 * the ampersand is set in copper; any other name renders plainly.
 */
export function Wordmark({ className = '', name = site.name }: { className?: string; name?: string }) {
  const parts = name.split('&');
  return <span className={`wordmark relative inline-block px-3 py-1 font-display font-semibold uppercase leading-[1.05] tracking-[.06em] ${className}`}>
    <span aria-hidden="true" className="absolute left-0 top-0 size-2.5 border-l-2 border-t-2 border-copper" />
    <span aria-hidden="true" className="absolute bottom-0 right-0 size-2.5 border-b-2 border-r-2 border-copper" />
    {parts.map((part, i) => <span key={i}>{i > 0 ? <span className="text-copper">&amp;</span> : null}{part}</span>)}
  </span>;
}
