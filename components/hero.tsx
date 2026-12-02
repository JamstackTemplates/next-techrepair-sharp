import { Children, type ReactNode } from 'react';
import { business, money } from '../content/business';
import { familySummaries, formatTurnaround, type Layer } from '../content/repairs';
import { CALLOUT_POINTS, ExplodedView, VIEW } from './art/exploded-view';
import { EsdMark } from './art/bench-art';
import { Fiducial, PcbPrint } from './decor';
import { OpenBadge } from './open-badge';
import { SiteLink } from './site-link';

type ContentProps = { children: ReactNode };

/** Split a plain headline into sentences so the last one can be accented. Never hand-split the copy. */
export function sentences(text: string): string[] {
  return text.match(/[^.!?]+[.!?]*(?:\s+|$)/g)?.map(s => s.trim()).filter(Boolean) ?? [text];
}

function Callouts({ variant }: { variant: 'pinned' | 'row' }) {
  const items = familySummaries();
  return <ol className={variant === 'row' ? 'grid grid-cols-3 gap-1.5' : 'contents'} aria-label="Repair families">
    {items.map(({ family, fromPrice, fastest }, i) => {
      const point = CALLOUT_POINTS[family.layer as Layer];
      const number = String(i + 1).padStart(2, '0');
      const href = `/repairs/?family=${family.id}#${family.id}`;
      if (variant === 'row') {
        return <li key={family.id}>
          <SiteLink href={href} className={`hl-${family.layer} plate block h-full px-2.5 py-1.5 no-underline [--c:8px] hover:no-underline`}>
            <span className="flex items-baseline justify-between gap-1"><span className="block font-display text-[.88rem] font-semibold leading-tight">{family.label}</span><span className="code text-[.68rem]">{number}</span></span>
            <span className="mt-0.5 block font-mono text-[.76rem] text-muted">from {money(fromPrice)}</span>
          </SiteLink>
        </li>;
      }
      return <li key={family.id} className="absolute w-[30%] -translate-y-1/2 pl-3"
        style={{ left: `${(point.x / VIEW.width) * 100}%`, top: `${(point.y / VIEW.height) * 100}%` }}>
        <SiteLink href={href} className={`hl-${family.layer} plate block px-4 py-3 no-underline [--c:12px] hover:no-underline`}>
          <span className="flex items-baseline justify-between gap-2">
            <span className="font-display text-[1.12rem] font-semibold leading-tight">{family.label}</span>
            <span className="code">{number}</span>
          </span>
          <span className="mt-1.5 block font-mono text-[.86rem]">from <strong className="font-medium text-accent-ink">{money(fromPrice)}</strong></span>
          <span className="block font-mono text-[.8rem] text-muted">fastest {formatTurnaround(fastest.turnaround)}</span>
        </SiteLink>
      </li>;
    })}
  </ol>;
}

function HeroSection({ children }: ContentProps) {
  return <section className="relative overflow-x-clip">
    {/* bench edge: a vertical ruler down the left margin and fiducials framing the text column */}
    <div aria-hidden="true" className="ruler-y absolute bottom-10 left-0 top-6 hidden w-3 text-line xl:block" />
    <Fiducial className="absolute left-6 top-6 hidden size-6 text-copper xl:block" />
    <Fiducial className="absolute bottom-10 left-6 hidden size-6 text-copper xl:block" />
    <div className="wrap grid items-center gap-x-8 gap-y-5 pb-12 pt-4 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12 lg:py-10">
      <div className="order-2 lg:order-1 lg:col-span-6 xl:col-span-5">{children}</div>
      <div className="relative order-1 lg:order-2 lg:col-span-6 xl:col-span-7 lg:-mr-[max(1.25rem,calc((100vw-76rem)/2))]">
        <div className="relative hidden lg:block">
          <div aria-hidden="true" className="plate absolute inset-y-[4%] left-[2%] right-0 [--c:28px] [--plate-bg:color-mix(in_srgb,var(--art-mat)_70%,transparent)]
            bg-[radial-gradient(circle_at_1px_1px,var(--dots)_1.2px,transparent_1.6px)]" />
          <div aria-hidden="true" className="absolute inset-y-[4%] left-[2%] right-0 overflow-hidden [clip-path:polygon(28px_0,100%_0,100%_calc(100%-28px),calc(100%-28px)_100%,0_100%,0_28px)]">
            <PcbPrint className="opacity-30" />
            <div className="ruler absolute inset-x-0 top-0 h-3 text-line" />
          </div>
          <EsdMark className="absolute bottom-[6%] left-[5%] size-9 text-muted opacity-70" />
          <ExplodedView className="relative block h-auto w-full max-h-[calc(100svh-6rem)]" />
          <Callouts variant="pinned" />
        </div>
        <div className="lg:hidden">
          <ExplodedView compact className="mx-auto block h-[24svh] max-h-72 min-h-44 w-auto" />
          <Callouts variant="row" />
        </div>
      </div>
    </div>
  </section>;
}

function Status({ children }: ContentProps) {
  return <p className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[.78rem] text-muted sm:text-[.88rem] lg:mb-5">
    <span className="relative inline-flex size-2.5"><span className="absolute inset-0 bg-signal" /></span>
    <span>{children}</span>
    {business.hours.length ? <span className="text-ink"><OpenBadge hours={business.hours} /></span> : null}
  </p>;
}

/** One plain string; every sentence becomes its own line and the last one is set in green. */
function Heading({ children }: ContentProps) {
  const text = Children.toArray(children).join('');
  const parts = sentences(text);
  // Longer headlines step down a size so the actions stay on the first screen.
  const size = text.length > 64 ? 'text-[clamp(1.9rem,3.8vw,3.3rem)]' : text.length > 44 ? 'text-[clamp(2.1rem,4.4vw,3.9rem)]' : 'text-[clamp(2.3rem,5.4vw,4.75rem)]';
  return <h1 className={`${size} font-bold uppercase leading-[.95] tracking-[-.005em]`}>
    {parts.map((part, i) => <span key={i} className={`block ${i === parts.length - 1 && parts.length > 1 ? 'text-accent-ink' : ''}`}>{part}</span>)}
  </h1>;
}

function Introduction({ children }: ContentProps) {
  return <p className="mt-4 max-w-[34rem] text-[clamp(1.02rem,1.4vw,1.22rem)] text-muted lg:mt-6">{children}</p>;
}

function Actions({ children }: ContentProps) {
  return <div className="mt-5 flex flex-wrap items-center gap-3 lg:mt-7">{children}</div>;
}

function Contact({ children }: ContentProps) {
  return <SiteLink href="/contact/" className="button min-h-13 px-6 text-[1.08rem]">{children}</SiteLink>;
}

function Guide({ children }: ContentProps) {
  return <SiteLink href="/repairs/" className="button button-quiet min-h-13 px-6 text-[1.08rem]">{children}</SiteLink>;
}

export const Hero = Object.assign(HeroSection, { Status, Heading, Introduction, Actions, Contact, Guide });
