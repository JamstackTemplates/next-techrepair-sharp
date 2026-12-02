'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { money } from '../content/business';
import { availabilityLabel, devices, families, filterRepairs, formatTurnaround, guidePrice, railPosition, repairCode, repairs, type DeviceId, type FamilyId, type Repair, type RepairFilter } from '../content/repairs';
import { ExplodedView } from './art/exploded-view';
import { FractureRule, TraceDivider } from './art/bench-art';
import { Icon } from './art/icons';

const stampTone: Record<Repair['availability'], string> = {
  'in-stock': 'text-accent-ink',
  'order-in': 'text-copper-ink',
  paused: 'text-amber-ink',
};

export function RepairRow({ repair }: { repair: Repair }) {
  const paused = repair.availability === 'paused';
  return <li id={repair.id} className={`grid scroll-mt-36 gap-x-6 gap-y-3 border-b border-line py-5 md:grid-cols-[4rem_minmax(0,1fr)_9.5rem_10.5rem] ${paused ? 'opacity-60' : ''}`}>
    <p className="code pt-1">{repairCode(repair)}</p>
    <div>
      <h3 className="font-sans text-[1.12rem] font-semibold leading-snug tracking-normal">{repair.name}</h3>
      <p className="mt-1 max-w-[38rem] text-[.97rem] text-muted">{repair.summary}</p>
      {repair.note ? <p className="mt-1.5 max-w-[38rem] font-mono text-[.82rem] text-copper-ink">{repair.note}</p> : null}
      <p className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[.8rem] text-muted">
        {repair.devices.map(id => <span key={id} className="inline-flex items-center gap-1"><Icon name={id} className="size-4" />{devices.find(d => d.id === id)?.label}</span>)}
      </p>
    </div>
    <div className="grid content-start gap-2">
      <p className="flex items-center gap-2 font-mono text-[.86rem]"><Icon name="clock" className="size-4 text-muted" />{formatTurnaround(repair.turnaround)}</p>
      <div className="gauge" style={{ '--fill': railPosition(repair.turnaround) } as React.CSSProperties} aria-hidden="true" />
      <p className="font-mono text-[.78rem] text-muted">{repair.whileYouWait ? 'While you wait' : 'Leave it with us'}</p>
    </div>
    <div className="flex items-start justify-between gap-4 md:grid md:justify-items-end">
      <p className="font-display text-[1.45rem] font-bold leading-none md:text-right">{paused ? <span aria-label="No price while paused">—</span> : guidePrice(repair, money)}</p>
      <span className={`stamp ${stampTone[repair.availability]}`}>{availabilityLabel[repair.availability]}</span>
    </div>
  </li>;
}

type Filter = RepairFilter;

const layerOf: Record<FamilyId, string> = { screen: 'glass', battery: 'cell', board: 'board' };

/**
 * The price guide with family and device filters. Without JavaScript every row is shown and the
 * family chips are anchor links; with JavaScript they become toggle buttons mirrored to the URL.
 */
export function RepairGuide({ intro }: { intro?: ReactNode }) {
  const [enhanced, setEnhanced] = useState(false);
  const [filter, setFilter] = useState<Filter>({ family: 'all', device: 'all' });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const family = params.get('family');
    const device = params.get('device');
    setFilter({
      family: families.some(f => f.id === family) ? family as FamilyId : 'all',
      device: devices.some(d => d.id === device) ? device as DeviceId : 'all',
    });
    setEnhanced(true);
  }, []);

  useEffect(() => {
    if (!enhanced) return;
    const url = new URL(window.location.href);
    for (const key of ['family', 'device'] as const) {
      if (filter[key] === 'all') url.searchParams.delete(key); else url.searchParams.set(key, filter[key]);
    }
    window.history.replaceState(window.history.state, '', url);
  }, [filter, enhanced]);

  const shown = useMemo(() => enhanced ? filterRepairs(repairs, filter) : repairs, [enhanced, filter]);

  const chip = 'inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap px-3 font-mono text-[.86rem] no-underline hover:no-underline';
  const chipStyle = (on: boolean) => on
    ? `${chip} bg-ink text-bg [clip-path:polygon(7px_0,100%_0,100%_calc(100%-7px),calc(100%-7px)_100%,0_100%,0_7px)]`
    : `${chip} shadow-[inset_0_0_0_1px_var(--line)] bg-surface hover:shadow-[inset_0_0_0_1px_var(--text)]`;

  return <div className="wrap grid gap-x-10 lg:grid-cols-12">
    {/* sticky mini exploded view: lights up the chosen family */}
    <aside aria-hidden="true" className="no-print hidden lg:col-span-3 lg:block">
      <div className="sticky top-40 pt-4">
        <ExplodedView compact className="w-full" />
        <p className="mt-2 font-mono text-[.78rem] text-muted">Hover a family to find it in the phone.</p>
      </div>
    </aside>
    <div className="punched relative min-w-0 lg:col-span-9">
      <div className="no-print sticky top-16 z-30 -mx-5 border-b border-line bg-bg/95 px-5 py-3 backdrop-blur-sm sm:mx-0 sm:px-0">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <div role="group" aria-label="Repair family" className="-mx-5 flex w-[calc(100%+2.5rem)] min-w-0 gap-1.5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:w-auto sm:flex-wrap sm:px-0">
            {enhanced
              ? <>
                <button type="button" className={chipStyle(filter.family === 'all')} aria-pressed={filter.family === 'all'} onClick={() => setFilter(f => ({ ...f, family: 'all' }))}>All</button>
                {families.map(f => <button key={f.id} type="button" className={`hl-${layerOf[f.id]} ${chipStyle(filter.family === f.id)}`} aria-pressed={filter.family === f.id}
                  onClick={() => setFilter(prev => ({ ...prev, family: prev.family === f.id ? 'all' : f.id }))}>
                  <Icon name={f.id} className="size-4" />{f.label}</button>)}
              </>
              : families.map(f => <a key={f.id} href={`#${f.id}`} className={`hl-${layerOf[f.id]} ${chipStyle(false)}`}><Icon name={f.id} className="size-4" />{f.label}</a>)}
          </div>
          {enhanced ? <div role="group" aria-label="Device" className="-mx-5 flex w-[calc(100%+2.5rem)] min-w-0 gap-1.5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:w-auto sm:flex-wrap sm:px-0">
            <button type="button" className={chipStyle(filter.device === 'all')} aria-pressed={filter.device === 'all'} onClick={() => setFilter(f => ({ ...f, device: 'all' }))}>Any device</button>
            {devices.map(d => <button key={d.id} type="button" className={chipStyle(filter.device === d.id)} aria-pressed={filter.device === d.id}
              onClick={() => setFilter(prev => ({ ...prev, device: prev.device === d.id ? 'all' : d.id }))}>
              <Icon name={d.id} className="size-4" />{d.label}</button>)}
          </div> : null}
          <p role="status" aria-live="polite" className="ml-auto font-mono text-[.82rem] text-muted">{shown.length} {shown.length === 1 ? 'repair' : 'repairs'} shown</p>
        </div>
      </div>
      {intro}
      {families.map((family, i) => {
        const rows = shown.filter(r => r.family === family.id);
        if (!rows.length) return null;
        return <section key={family.id} id={family.id} aria-labelledby={`${family.id}-title`} className="scroll-mt-32 pt-12">
          {i === 0 ? <FractureRule className="mb-6 block h-8 w-full" /> : <TraceDivider className="mb-6 block h-10 w-full" flip={i % 2 === 0} />}
          <div className="flex flex-wrap items-end gap-x-5 gap-y-2 border-b-2 border-ink pb-4">
            <span className="font-display text-[clamp(3rem,6vw,4.6rem)] font-bold leading-[.8] text-copper">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h2 id={`${family.id}-title`} className="flex items-center gap-3 text-[clamp(1.8rem,3.4vw,2.6rem)]"><Icon name={family.id} className="size-7" />{family.label}</h2>
              <p className="mt-1 text-muted">{family.summary}</p>
            </div>
          </div>
          <div aria-hidden="true" className="hidden grid-cols-[4rem_minmax(0,1fr)_9.5rem_10.5rem] gap-x-6 border-b border-line py-2 font-mono text-[.74rem] text-muted md:grid">
            <span>Ref.</span><span>Repair</span><span>Turnaround</span><span className="text-right">Guide price</span>
          </div>
          <ol>{rows.map(repair => <RepairRow key={repair.id} repair={repair} />)}</ol>
        </section>;
      })}
      {enhanced && shown.length === 0 ? <div className="plate mt-10 p-8">
        <p className="font-display text-[1.4rem]">No repair in the guide matches both filters.</p>
        <p className="mt-2 text-muted">Clear a filter, or describe the fault in a quote enquiry and we’ll price it.</p>
        <button type="button" className="button button-quiet mt-5" onClick={() => setFilter({ family: 'all', device: 'all' })}>Clear filters</button>
      </div> : null}
    </div>
  </div>;
}
