import { DroppedPhone } from '../components/art/bench-art';
import { CrackField } from '../components/decor';
import { SiteLink } from '../components/site-link';

export default function NotFound() {
  return <section className="relative overflow-hidden">
    <CrackField className="pointer-events-none absolute inset-0 h-full w-full" />
    <div className="wrap relative grid justify-items-center py-[clamp(3rem,8vw,6rem)] text-center">
    <DroppedPhone className="w-full max-w-[34rem]" />
    <p className="code mt-6">Error 404</p>
    <h1 className="mt-3 max-w-[16ch] text-[clamp(2.4rem,6vw,4.4rem)] uppercase">This page didn’t survive the drop.</h1>
    <p className="mt-5 max-w-[34rem] text-[1.1rem] text-muted">The link may be cracked or the page has been moved to another bench.</p>
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      <SiteLink href="/" className="button">Back to the front counter</SiteLink>
      <SiteLink href="/repairs/" className="button button-quiet">See the price guide</SiteLink>
    </div>
    </div>
  </section>;
}
