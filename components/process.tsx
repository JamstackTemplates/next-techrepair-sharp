// Sections for How it works: steps on a zig-zag trace, parts bags, clauses, the warning panel and FAQ.
import { Children, type ReactNode } from 'react';
import { EsdMark, PartsBag, SwollenCell } from './art/bench-art';
import { Icon, type IconName } from './art/icons';
import { Live } from './live';
import { Reticle } from './decor';

type ContentProps = { children: ReactNode };

/** Five steps as vias on a vertical copper trace that zig-zags at 45°. */
export function TraceSteps({ children }: ContentProps) {
  const steps = Children.toArray(children);
  return <Live className="relative mx-auto mt-12 max-w-5xl">
    <Reticle className="pointer-events-none absolute left-1/2 top-1/2 hidden w-[min(46rem,90%)] -translate-x-1/2 -translate-y-1/2 text-line opacity-60 md:block" />
    <svg aria-hidden="true" className="absolute inset-y-0 left-[13px] hidden h-full w-[calc(50%-13px)] md:left-0 md:block md:w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <path className="trace-path" d={`M50 0 ${steps.map((_, i) => `V${(i + .3) * (100 / steps.length)} L${i % 2 ? 46 : 54} ${(i + .5) * (100 / steps.length)} L50 ${(i + .7) * (100 / steps.length)}`).join(' ')} V100`}
        fill="none" stroke="var(--copper)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
    <span aria-hidden="true" className="absolute inset-y-0 left-[13px] w-0.5 bg-copper md:hidden" />
    <ol className="relative grid gap-10 md:gap-4">
      {steps.map((step, i) => <li key={i} className="relative grid grid-cols-[1.75rem_1fr] gap-4 md:grid-cols-2 md:gap-16">
        <span aria-hidden="true" className="relative z-10 grid size-7 place-items-center rounded-full border-[3px] border-copper bg-bg font-mono text-[.75rem] font-medium md:absolute md:left-1/2 md:top-1/2 md:size-11 md:-translate-x-1/2 md:-translate-y-1/2 md:text-[.9rem]">{i + 1}</span>
        <div className={`md:py-6 ${i % 2 ? 'md:col-start-2' : 'md:col-start-1 md:text-right'}`}>
          <div className={`max-w-[26rem] ${i % 2 ? '' : 'md:ml-auto'}`}>{step}</div>
        </div>
      </li>)}
    </ol>
  </Live>;
}
export function TraceStep({ title, children }: { title: ReactNode; children: ReactNode }) {
  return <><h3 className="text-[1.5rem]">{title}</h3><p className="mt-2 text-muted">{children}</p></>;
}

/** Two parts bags side by side, with a dimension line carrying what they share. */
export function PartsGrades({ children, shared }: ContentProps & { shared: ReactNode }) {
  const bags = Children.toArray(children);
  return <div className="mt-10">
    <div className="grid gap-6 md:grid-cols-2 md:gap-14">
      {bags.map((bag, i) => <div key={i} className={`relative ${i ? 'md:mt-10' : ''}`}>
        <PartsBag className="absolute inset-0 h-full w-full" />
        <EsdMark className="absolute right-5 top-12 size-8 text-amber-ink opacity-80" />
        <div className="relative px-6 pb-8 pt-14 sm:px-9">{bag}</div>
      </div>)}
    </div>
    <div className="mt-6 flex items-center gap-3 font-mono text-[.86rem] text-copper-ink">
      <span aria-hidden="true" className="h-4 w-px bg-current" /><span aria-hidden="true" className="h-px flex-1 bg-current" />
      <span className="text-center">{shared}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-current" /><span aria-hidden="true" className="h-4 w-px bg-current" />
    </div>
  </div>;
}
export function Grade({ title, children }: { title: ReactNode; children: ReactNode }) {
  return <><h3 className="text-[1.7rem]">{title}</h3><div className="mt-3 grid gap-2 text-muted">{children}</div></>;
}

export function Clauses({ children }: ContentProps) {
  return <div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">{children}</div>;
}
export function Clause({ icon, title, children }: { icon: IconName; title: ReactNode; children: ReactNode }) {
  return <div className="grid grid-cols-[2.5rem_1fr] gap-3">
    <Icon name={icon} className="size-8 text-copper" />
    <div><h3 className="text-[1.3rem]">{title}</h3><div className="mt-2 grid gap-2 text-muted">{children}</div></div>
  </div>;
}

/** Amber-ruled safety panel for swollen batteries. */
export function WarningPanel({ title, children }: { title: ReactNode; children: ReactNode }) {
  return <section aria-labelledby="swollen-title" className="wrap py-[clamp(2.5rem,6vw,4.5rem)]">
    <div aria-hidden="true" className="hazard h-4" />
    <div className="grid items-center gap-8 bg-[repeating-linear-gradient(135deg,transparent_0_14px,color-mix(in_srgb,var(--amber)_9%,transparent)_14px_28px)] px-6 py-10 sm:px-10 md:grid-cols-12">
      <div className="md:col-span-7">
        <h2 id="swollen-title" className="flex items-center gap-3 text-[clamp(1.9rem,3.6vw,2.8rem)]"><Icon name="warning" className="size-9 shrink-0 text-amber" />{title}</h2>
        <div className="mt-4 grid gap-3 text-[1.08rem]">{children}</div>
      </div>
      <SwollenCell className="mx-auto w-full max-w-sm md:col-span-5" />
    </div>
    <div aria-hidden="true" className="hazard h-4" />
  </section>;
}

/** FAQ entries styled as a manual index. */
export function Faq({ children }: ContentProps) {
  return <div className="mt-8 border-t-2 border-ink">{children}</div>;
}
export function FaqItem({ number, question, children }: { number: string; question: ReactNode; children: ReactNode }) {
  return <details className="faq group border-b border-line">
    <summary className="grid cursor-pointer grid-cols-[3rem_1fr_1.75rem] items-center gap-3 py-5">
      <span className="code">{number}</span>
      <span className="font-display text-[1.25rem] font-semibold leading-snug">{question}</span>
      <span aria-hidden="true" className="pm relative size-7 shadow-[inset_0_0_0_1.5px_currentColor] [clip-path:polygon(6px_0,100%_0,100%_calc(100%-6px),calc(100%-6px)_100%,0_100%,0_6px)]" />
    </summary>
    <div className="max-w-[44rem] pb-6 pl-[3.75rem] text-muted">{children}</div>
  </details>;
}
