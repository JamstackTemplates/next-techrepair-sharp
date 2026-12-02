import { DarkModeToggle } from 'jamstacks';
import { SiteLink } from './site-link';
import { Wordmark } from './wordmark';

const nav = [
  { href: '/repairs/', label: 'Repairs' },
  { href: '/how-it-works/', label: 'How it works' },
];

export function SiteHeader() {
  return <header className="sticky top-0 z-50 bg-bar text-on-bar ">
    <div className="wrap flex min-h-16 items-center justify-between gap-4 py-2">
      <SiteLink href="/" className="min-w-0 max-w-[16rem] text-[.98rem] no-underline hover:no-underline sm:max-w-none sm:text-[1.05rem]">
        <Wordmark />
      </SiteLink>
      <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
        {nav.map(item => <SiteLink key={item.href} href={item.href} markCurrent="section"
          className="font-mono text-[.9rem] text-on-bar no-underline decoration-copper decoration-2 underline-offset-[.5em] hover:underline aria-[current]:underline">{item.label}</SiteLink>)}
        <SiteLink href="/contact/" markCurrent="page" className="button min-h-10 py-2 text-[.95rem]">Get a quote</SiteLink>
        <DarkModeToggle />
      </nav>
      <div className="flex items-center gap-2 md:hidden">
        <DarkModeToggle />
        <details className="menu relative">
          <summary className="flex min-h-11 cursor-pointer items-center gap-2 border border-[#3b5058] px-3 font-mono text-[.9rem]">
            <svg className="size-4" viewBox="0 0 16 16" aria-hidden="true"><path d="M1 4 H15 M1 8 H15 M1 12 H10" stroke="currentColor" strokeWidth="1.5" /></svg>
            Menu
          </summary>
          <nav aria-label="Main" className="absolute right-0 top-full mt-2 grid w-60 gap-1 border border-[#3b5058] bg-bar p-3 shadow-[4px_4px_0_var(--copper)]">
            {nav.map(item => <SiteLink key={item.href} href={item.href} markCurrent="section" className="px-2 py-2.5 font-mono text-[.95rem] no-underline aria-[current]:text-copper">{item.label}</SiteLink>)}
            <SiteLink href="/contact/" markCurrent="page" className="button mt-2">Get a quote</SiteLink>
          </nav>
        </details>
      </div>
    </div>
    <div aria-hidden="true" className="ruler h-2 text-[#3b5058]" />
  </header>;
}
