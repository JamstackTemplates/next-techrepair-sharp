// Home page sections. Each owns its layout and artwork; the page passes the copy as children.
import type { ReactNode } from 'react';
import { addressLine, business, money } from '../content/business';
import { devices, familySummaries, formatTurnaround, railPosition, railRepairs, scalePosition, type FamilyId } from '../content/repairs';
import { mapDirectionsUrl } from '../lib/maps';
import { PartsTray, TraceDivider } from './art/bench-art';
import { AngleGuides, Fiducial, Loupe, PcbPrint, ScrewsPrint, Waveform } from './decor';
import { Icon } from './art/icons';
import { GoogleMap } from './google-map';
import { HoursTable } from './hours-table';
import { Live } from './live';
import { OpenBadge } from './open-badge';
import { SiteLink } from './site-link';
import { TimeZoneNote } from './time-zone-note';

type ContentProps = { children: ReactNode };

export function SectionTitle({ children, className = '' }: ContentProps & { className?: string }) {
  return <h2 className={`text-[clamp(2rem,4.2vw,3.4rem)] ${className}`}>{children}</h2>;
}
export function Lede({ children, className = '' }: ContentProps & { className?: string }) {
  return <p className={`mt-4 max-w-(--measure) text-[1.08rem] text-muted ${className}`}>{children}</p>;
}

/* ---- The three benches ------------------------------------------------------------------ */

function LayerCrop({ family }: { family: FamilyId }) {
  const line = { stroke: 'var(--art-line)', strokeWidth: 1.25, vectorEffect: 'non-scaling-stroke' as const };
  if (family === 'screen') return <svg viewBox="0 0 240 130" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true" focusable="false">
    <path d="M40 130 V40 A30 30 0 0 1 70 10 H240 V130 Z" fill="var(--art-glass)" {...line} />
    <path d="M60 130 V48 A22 22 0 0 1 82 26 H240" fill="none" stroke="var(--art-panel)" strokeWidth="2" opacity=".35" />
    <polygon points="90,10 150,10 40,110 40,60" fill="var(--art-sheen)" opacity=".4" />
    <g fill="none" stroke="var(--art-line)" strokeWidth="1" vectorEffect="non-scaling-stroke">
      <path d="M170 70 L240 30 M170 70 L240 104 M170 70 L196 130 M170 70 L110 130 M170 70 L80 40 M170 70 L150 10 M170 70 L240 66" />
      <path d="M152 60 L172 50 L192 62 L190 84 L166 92 L148 80 Z M130 50 L170 30 L214 48 L218 92 L184 116 L136 106 L118 76 Z" />
    </g>
  </svg>;
  if (family === 'battery') return <svg viewBox="0 0 240 130" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true" focusable="false">
    <path d="M96 30 V12 H132 V30" fill="var(--art-plastic)" {...line} />
    <rect x="30" y="30" width="180" height="110" rx="6" fill="var(--art-cell)" {...line} />
    <rect x="42" y="42" width="156" height="98" rx="3" fill="none" stroke="var(--art-cell-mark)" strokeWidth=".75" opacity=".5" />
    <path d="M64 86 H88 M76 74 V98 M152 86 H176" stroke="var(--art-cell-mark)" strokeWidth="3" />
    {[0, 1, 2, 3, 4].map(i => <rect key={i} x={78 + i * 18} y="112" width="12" height="4" fill="var(--art-cell-mark)" opacity=".45" />)}
  </svg>;
  return <svg viewBox="0 0 240 130" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true" focusable="false">
    <path d="M10 10 H240 V130 H10 Z" fill="var(--art-board)" {...line} />
    <g fill="none" stroke="var(--art-copper)" strokeWidth="1.25">
      <path d="M10 40 H60 L76 56 H96" /><path d="M10 52 H56 L72 68 H96" /><path d="M160 40 H200 L220 60 V130" /><path d="M128 106 V122 L136 130" /><path d="M10 100 H40 L60 120 H90" />
    </g>
    <rect x="96" y="30" width="64" height="64" fill="var(--art-chip)" {...line} />
    <rect x="106" y="40" width="44" height="44" fill="none" stroke="var(--art-chip-hi)" strokeWidth=".75" />
    {[[180, 90], [188, 90], [196, 90], [40, 20], [48, 20], [178, 20]].map(([x, y], i) => <rect key={i} x={x} y={y} width="5" height="9" fill="var(--art-chip-hi)" />)}
    {[[30, 80], [216, 30], [70, 116]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill="var(--art-copper)" />)}
  </svg>;
}

export function Benches({ children }: ContentProps) {
  const items = familySummaries();
  const spans = ['md:col-span-5', 'md:col-span-4', 'md:col-span-3'];
  const crop = ['h-40', 'h-32 md:mt-10', 'h-28 md:mt-20'];
  return <section className="board-band mt-[clamp(1rem,3vw,2.5rem)] py-[clamp(3.5rem,7vw,6.5rem)]" aria-labelledby="benches-title">
    <PcbPrint className="opacity-70" />
    <Fiducial className="absolute right-[4%] top-10 hidden size-8 text-copper md:block" />
    <Fiducial className="absolute bottom-10 left-[3%] hidden size-8 text-copper md:block" />
    <div className="wrap relative">
    <div className="max-w-3xl">{children}</div>
    <div className="relative mt-10">
      <Live className="pointer-events-none absolute inset-x-0 top-[5.5rem] hidden md:block"><TraceDivider className="h-12 w-full" /></Live>
      <ol className="relative grid gap-5 md:grid-cols-12 md:items-start">
        {items.map(({ family, fromPrice, fastest, count }, i) => <li key={family.id} className={`lifted ${spans[i]}`}>
          <SiteLink href={`/repairs/?family=${family.id}#${family.id}`} className={`hl-${family.layer} plate grid-paper group block no-underline hover:no-underline`}>
            <div className={`overflow-hidden border-b border-line ${crop[i]}`}><LayerCrop family={family.id} /></div>
            <div className="grid gap-3 p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-[1.6rem]">{family.label}</h3>
                <span className="code">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <p className="text-[.98rem] text-muted">{family.summary}</p>
              <p className="flex items-baseline gap-2 font-mono text-[.85rem] text-muted">from <span className="font-display text-[clamp(2.4rem,4vw,3.2rem)] font-bold leading-none text-ink">{money(fromPrice)}</span></p>
              <dl className="grid grid-cols-2 gap-3 border-t border-dashed border-line pt-3 font-mono text-[.82rem]">
                <div><dt className="text-muted">Fastest</dt><dd>{formatTurnaround(fastest.turnaround)}</dd></div>
                <div><dt className="text-muted">In the guide</dt><dd>{count} {count === 1 ? 'repair' : 'repairs'}</dd></div>
              </dl>
            </div>
          </SiteLink>
        </li>)}
      </ol>
    </div>
    </div>
  </section>;
}

/* ---- Turnaround rail ---------------------------------------------------------------------- */

const SCALE_TICKS: [number, string][] = [[30, '30 min'], [60, '1 hr'], [240, '4 hrs'], [1440, '1 day'], [4320, '3 days'], [14400, '10 days']];

export function TurnaroundRail({ children }: ContentProps) {
  const items = railRepairs();
  const deviceLabel = (id: string) => devices.find(d => d.id === id)?.label ?? id;
  return <section className="relative bg-band text-on-bar" aria-labelledby="rail-title">
    <div aria-hidden="true" className="ribbon" />
    <div aria-hidden="true" className="graticule pointer-events-none absolute inset-x-0 bottom-[10px] top-[18px]" />
    <Waveform className="pointer-events-none absolute right-0 top-[9%] hidden h-[20%] w-[42%] md:block" />
    <div className="wrap relative py-[clamp(3rem,7vw,5.5rem)]">
      <div className="max-w-3xl [&_p]:text-bar-muted">{children}</div>
      <Live className="relative mt-12">
        {/* the rail */}
        <div aria-hidden="true" className="hidden h-3 border border-[#536a71] bg-[linear-gradient(#8aa0a5,#4b5f65)] md:block" />
        <ol className="relative grid gap-4 md:grid-cols-6 md:gap-3">
          {items.map((repair, i) => {
            const pos = railPosition(repair.turnaround);
            return <li key={repair.id} className="tag-hang relative flex flex-col md:pt-[var(--drop)]"
              style={{ '--i': i, '--tilt': `${i % 2 ? 1.5 : -1.5}deg`, '--drop': `${18 + (i % 3) * 22}px`, '--pos': pos } as React.CSSProperties}>
              <span aria-hidden="true" className="absolute left-1/2 top-0 hidden h-[var(--drop)] w-px bg-[#b5a37a] md:block" />
              <div className="relative flex-1 bg-[var(--art-paper)] px-4 pb-4 pt-8 text-ink [clip-path:polygon(28%_0,72%_0,100%_18px,100%_100%,0_100%,0_18px)]
                [mask:radial-gradient(circle_6px_at_50%_13px,transparent_98%,#000)]">
                <span aria-hidden="true" className="absolute left-1/2 top-[5px] size-4 -translate-x-1/2 rounded-full border-2 border-[#b5a37a]" />
                <p className="font-mono text-[.74rem] text-muted">{repair.devices.map(deviceLabel).join(' / ')}</p>
                <h3 className="mt-1 text-[1.06rem] leading-tight">{repair.name}</h3>
                <p className="mt-3 font-display text-[1.5rem] font-bold leading-none text-accent-ink">{formatTurnaround(repair.turnaround)}</p>
                <div className="gauge mt-3 md:hidden" style={{ '--fill': pos } as React.CSSProperties} />
              </div>
            </li>;
          })}
        </ol>
        {/* the log scale, with each tag's true position marked */}
        <div aria-hidden="true" className="relative mt-14 hidden md:block">
          <div className="h-px bg-[#536a71]" />
          {items.map((repair, i) => {
            const pos = railPosition(repair.turnaround);
            return <svg key={repair.id} className="absolute -top-14 left-0 h-14 w-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 56">
              <path d={`M${(i + .5) * (100 / 6)} 0 V16 L${pos * 100} 56`} fill="none" stroke="var(--copper)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>;
          })}
          {items.map(repair => {
            const pos = railPosition(repair.turnaround);
            return <span key={repair.id} className="absolute -top-[5px] size-[11px] -translate-x-1/2 rounded-full border-2 border-copper bg-band" style={{ left: `${pos * 100}%` }} />;
          })}
          {SCALE_TICKS.map(([m, label]) => <span key={label} className="absolute top-0 -translate-x-1/2 pt-3 font-mono text-[.78rem] text-bar-muted" style={{ left: `${scalePosition(m) * 100}%` }}>
            <span className="absolute left-1/2 top-0 h-2 w-px bg-[#8aa0a5]" />{label}
          </span>)}
        </div>
      </Live>
      <div className="mt-16 md:mt-20" />
    </div>
    <div aria-hidden="true" className="mouse-bites" />
  </section>;
}

/* ---- Bench promises ----------------------------------------------------------------------- */

export function Promises({ children }: ContentProps) {
  return <section className="wrap relative py-[clamp(3rem,7vw,6rem)]" aria-labelledby="promises-title">
    <div className="lifted"><div className="plate grid-paper p-6 sm:p-10 [--c:26px]">{children}</div></div>
    <Loupe className="pointer-events-none absolute -right-6 -top-2 hidden w-56 rotate-[8deg] drop-shadow-[6px_8px_0_rgba(0,0,0,.18)] lg:block xl:-right-16" />
  </section>;
}
function PromiseGrid({ children }: ContentProps) {
  return <dl className="mt-10 grid gap-10 md:grid-cols-3 md:gap-0">{children}</dl>;
}
function Figure({ value, unit, icon, children }: { value: ReactNode; unit?: ReactNode; icon: Parameters<typeof Icon>[0]['name']; children: ReactNode }) {
  return <div className="relative md:border-l md:border-line md:px-8 first:md:border-l-0 first:md:pl-0">
    <dt className="flex items-end gap-3">
      <span className="font-display text-[clamp(3.6rem,7vw,6rem)] font-bold leading-[.85] tracking-[-.02em]">{value}</span>
      {unit ? <span className="pb-1 font-display text-[1.6rem] font-semibold text-accent-ink">{unit}</span> : null}
    </dt>
    {/* dimension bracket under the figure */}
    <div aria-hidden="true" className="mt-4 flex items-center gap-2 text-copper">
      <span className="h-3 w-px bg-current" /><span className="h-px flex-1 bg-current" /><Icon name={icon} className="size-5" /><span className="h-px flex-1 bg-current" /><span className="h-3 w-px bg-current" />
    </div>
    <dd className="mt-4 max-w-[22rem] text-muted">{children}</dd>
  </div>;
}
Promises.Grid = PromiseGrid;
Promises.Figure = Figure;

/* ---- How a repair goes -------------------------------------------------------------------- */

export function StepsStrip({ children, steps, link }: { children: ReactNode; steps: ReactNode[]; link: ReactNode }) {
  return <section className="project-mat relative border-y-[6px] border-bar py-[clamp(3rem,6vw,5.5rem)]" aria-labelledby="steps-title">
    <ScrewsPrint className="!opacity-20" />
    <div className="wrap relative">
    <div className="grid gap-6 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">{children}</div>
      <div className="md:col-span-5 md:text-right">{link}</div>
    </div>
    <Live className="relative mt-12">
      <span aria-hidden="true" className="absolute bottom-2 left-[13px] top-2 w-0.5 bg-copper md:hidden" />
      <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
        {steps.map((step, i) => <li key={i} className="relative flex items-start gap-4 md:block" style={{ '--t': `${i * 3.2}rem` } as React.CSSProperties}>
          {i < steps.length - 1 ? <>
            <span aria-hidden="true" className="absolute left-9 right-[calc(3.2rem-42px)] top-[calc(var(--t)+17px)] hidden h-0.5 bg-copper md:block" />
            <span aria-hidden="true" className="absolute left-[calc(100%+42px-3.2rem)] top-[calc(var(--t)+17px)] hidden h-0.5 w-[calc(3.2rem*1.4142)] origin-left rotate-45 bg-copper md:block" />
          </> : null}
          <span className="relative z-10 grid size-7 shrink-0 place-items-center rounded-full border-[3px] border-copper bg-bg font-mono text-[.72rem] font-medium md:mb-4 md:mt-[var(--t)] md:size-9 md:text-[.8rem]">{i + 1}</span>
          <div className="max-w-[16rem]">{step}</div>
        </li>)}
      </ol>
    </Live>
    </div>
  </section>;
}
export function Step({ title, children }: { title: ReactNode; children: ReactNode }) {
  return <><h3 className="text-[1.25rem]">{title}</h3><p className="mt-1.5 text-[.97rem] text-muted">{children}</p></>;
}

/* ---- Find the bench ----------------------------------------------------------------------- */

export function FindUs({ children, showMap = true }: ContentProps & { showMap?: boolean }) {
  const address = addressLine();
  // Shown when there is an address or published hours; each part hides when blank.
  if (!address && !business.hours.length) return null;
  return <section className="cut-mat relative overflow-hidden py-[clamp(3rem,6vw,5.5rem)]" aria-labelledby="find-title">
    <AngleGuides className="pointer-events-none absolute bottom-0 left-0 h-full w-full" />
    <div className="wrap relative">
    <div className="lifted"><div className="plate grid md:grid-cols-2 [--c:26px]">
      <div className="grid content-start gap-5 p-6 sm:p-10">
        {children}
        {business.findUs ? <p className="text-muted">{business.findUs}</p> : null}
        {address ? <>
          <p className="flex items-start gap-3 font-mono text-[.98rem]"><Icon name="pin" className="mt-0.5 size-5 shrink-0 text-copper" />{address}</p>
          <a className="text-link w-fit font-mono text-[.92rem]" href={mapDirectionsUrl(business.address)}>Directions to the counter</a>
        </> : null}
        {business.hours.length ? <div className="mt-2">
          <p className="mb-2 font-mono text-[.88rem] text-accent-ink"><OpenBadge hours={business.hours} /></p>
          <HoursTable hours={business.hours} />
          <TimeZoneNote />
        </div> : null}
      </div>
      <div className="relative min-h-80 border-t border-line md:border-l md:border-t-0">
        {showMap && address
          ? <><div aria-hidden="true" className="absolute inset-0 grid place-items-center p-10 opacity-60"><PartsTray className="w-full max-w-sm" /></div>
            <GoogleMap address={business.address} title={`Map showing ${address}`} className="absolute inset-3 [clip-path:polygon(18px_0,100%_0,100%_calc(100%-18px),calc(100%-18px)_100%,0_100%,0_18px)]" /></>
          : <div className="grid h-full place-items-center p-8"><PartsTray className="w-full max-w-md" /></div>}
      </div>
    </div></div>
    </div>
  </section>;
}

/* ---- Quote band --------------------------------------------------------------------------- */

export function QuoteBand({ children, action, tag }: { children: ReactNode; action: ReactNode; tag: ReactNode[] }) {
  return <section className="perf-top relative overflow-hidden bg-accent pt-3 text-on-accent" aria-labelledby="quote-title">
    <div aria-hidden="true" className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_1.4px)] [background-size:8px_8px]" />
    <div className="wrap relative grid items-center gap-10 py-[clamp(3rem,7vw,5rem)] md:grid-cols-12">
      <div className="md:col-span-5">
        <div className="relative mx-auto max-w-[19rem] rotate-[-3deg] md:mx-0">
          <span aria-hidden="true" className="absolute -top-10 left-1/2 h-12 w-px bg-white/70" />
          <div className="relative bg-[var(--art-paper)] px-6 pb-6 pt-10 text-ink shadow-[6px_6px_0_#0004] [clip-path:polygon(28%_0,72%_0,100%_22px,100%_100%,0_100%,0_22px)] [mask:radial-gradient(circle_8px_at_50%_16px,transparent_98%,#000)]">
            <span aria-hidden="true" className="absolute left-1/2 top-[6px] size-5 -translate-x-1/2 rounded-full border-2 border-[#b5a37a]" />
            <ul className="grid gap-2.5 font-mono text-[.9rem]">
              {tag.map((item, i) => <li key={i} className="flex items-center gap-3 border-b border-dashed border-[#b5a37a] pb-2 last:border-0">
                <span aria-hidden="true" className="size-2.5 rounded-full bg-[var(--art-chip-hi)] ring-2 ring-[var(--art-steel-dark)]" />{item}
              </li>)}
            </ul>
          </div>
        </div>
      </div>
      <div className="md:col-span-7">
        {children}
        <div className="mt-7">{action}</div>
      </div>
    </div>
  </section>;
}
export function QuoteTitle({ children }: ContentProps) {
  return <h2 id="quote-title" className="text-[clamp(2rem,4.4vw,3.6rem)] uppercase">{children}</h2>;
}
export function QuoteText({ children }: ContentProps) {
  return <p className="mt-4 max-w-[36rem] text-[1.1rem] text-white/85">{children}</p>;
}
export function QuoteAction({ children }: ContentProps) {
  return <SiteLink href="/contact/" className="button min-h-13 bg-bar px-7 text-[1.08rem] text-on-bar hover:bg-[#000]">{children}</SiteLink>;
}
