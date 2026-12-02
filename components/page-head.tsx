import type { ReactNode } from 'react';
import { DrawingSheet } from './decor';

/**
 * Heading block for inner pages, framed as an engineering drawing sheet: zone markers on two edges
 * and a title block carrying the sheet number. `artSide` puts the drawing left or right at desktop;
 * at small widths it sits above the title.
 */
export function PageHead({ sheet, title, children, art, artSide = 'right' }: {
  /** Drawing-sheet reference, e.g. "02". Shown in the title block (and above the title on phones). */
  sheet?: string;
  title: ReactNode;
  children?: ReactNode;
  art?: ReactNode;
  artSide?: 'left' | 'right';
}) {
  return <header className="wrap pb-[clamp(2rem,4vw,3.5rem)] pt-[clamp(1.5rem,4vw,3rem)]">
    <DrawingSheet sheet={sheet}>
      <div className="grid-paper grid items-center gap-8 bg-surface/60 px-5 pb-10 pt-8 sm:px-10 md:grid-cols-12 md:pb-14 md:pt-12">
        <div className={`md:col-span-6 ${artSide === 'left' ? 'md:order-2 md:col-start-7' : ''}`}>
          {sheet ? <p className="code mb-4 md:hidden">Sheet {sheet}</p> : null}
          <h1 className="max-w-[14ch] text-[clamp(2.6rem,6.4vw,5rem)]">{title}</h1>
          {children ? <div className="mt-5 max-w-(--measure) text-[clamp(1.05rem,1.5vw,1.2rem)] text-muted">{children}</div> : null}
        </div>
        {art ? <div className={`order-first md:order-none md:col-span-6 ${artSide === 'left' ? 'md:order-1' : ''}`}>{art}</div> : null}
      </div>
    </DrawingSheet>
  </header>;
}
