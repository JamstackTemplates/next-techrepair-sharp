import { Children, type ReactNode } from 'react';

/** Numbered clauses on a two-column "small print" plate. */
export function SmallPrint({ title, children }: { title: ReactNode; children: ReactNode }) {
  return <div className="lifted"><div className="plate grid-paper p-6 sm:p-10 [--c:22px]">
    <h2 className="text-[clamp(1.7rem,3vw,2.4rem)]">{title}</h2>
    <ol className="mt-8 grid gap-x-12 gap-y-6 md:grid-cols-2">
      {Children.toArray(children).map((clause, i) => <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-2 border-t border-dashed border-line pt-4">
        <span className="code pt-0.5">{String(i + 1).padStart(2, '0')}</span>{clause}
      </li>)}
    </ol>
  </div></div>;
}
function Clause({ children }: { children: ReactNode }) {
  return <p className="text-[.98rem] text-muted [&_strong]:font-semibold [&_strong]:text-ink">{children}</p>;
}
SmallPrint.Clause = Clause;
