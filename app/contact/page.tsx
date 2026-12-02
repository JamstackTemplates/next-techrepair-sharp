import type { Metadata } from 'next';
import { ExplodedView } from '../../components/art/exploded-view';
import { Icon } from '../../components/art/icons';
import { CopyEmail } from '../../components/copy-email';
import { AngleGuides } from '../../components/decor';
import { HoursTable } from '../../components/hours-table';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { OpenBadge } from '../../components/open-badge';
import { PageHead } from '../../components/page-head';
import { TimeZoneNote } from '../../components/time-zone-note';
import { addressLine, business, phoneHref } from '../../content/business';
import { mapDirectionsUrl } from '../../lib/maps';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = { title: business.enquiries.title, description: business.enquiries.introduction,
  alternates: { canonical: absoluteUrl('/contact/') } };

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  const address = addressLine();
  return <>
    <PageHead sheet="04" title={business.enquiries.title}
      art={<ExplodedView compact className="mx-auto h-56 w-auto opacity-90 md:ml-auto md:mr-0 md:h-72" />}>
      <p>{business.enquiries.introduction}</p>
    </PageHead>

    <div className="cut-mat relative overflow-hidden border-t-[6px] border-bar py-[clamp(2.5rem,6vw,4.5rem)]">
    <AngleGuides className="pointer-events-none absolute bottom-0 right-0 hidden h-full w-1/2 -scale-x-100 lg:block" />
    <div className="wrap relative grid gap-10 lg:grid-cols-12">
      {/* What to put in the message, on a repair tag */}
      <aside aria-labelledby="include-title" className="lg:order-2 lg:col-span-5">
        <div className="relative mx-auto max-w-[28rem] rotate-[1.5deg] pt-8 lg:mx-0">
          <span aria-hidden="true" className="absolute left-1/2 top-0 h-12 w-px bg-[#b5a37a]" />
          <div className="relative bg-[var(--art-paper)] px-6 pb-7 pt-12 text-ink shadow-[5px_5px_0_var(--shadow)] [clip-path:polygon(28%_0,72%_0,100%_24px,100%_100%,0_100%,0_24px)] [mask:radial-gradient(circle_8px_at_50%_18px,transparent_98%,#000)] sm:px-8">
            <span aria-hidden="true" className="absolute left-1/2 top-[8px] size-5 -translate-x-1/2 rounded-full border-2 border-[#b5a37a]" />
            <h2 id="include-title" className="text-[1.6rem]">What to put in your message</h2>
            <p className="mt-1 text-[.95rem] text-muted">The form only has name, email and message, so add these to the message.</p>
            <ul className="mt-5 grid gap-3">
              {business.enquiries.usefulToInclude.map(tip => <li key={tip} className="grid grid-cols-[1.25rem_1fr] gap-3 border-b border-dashed border-[#b5a37a] pb-3 text-[.97rem] last:border-0">
                <svg aria-hidden="true" className="mt-1 size-4" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="var(--art-chip-hi)" stroke="var(--art-steel-dark)" strokeWidth="1.5" /><path d="M5 8.2 L7.2 10.3 L11 5.8" fill="none" stroke="var(--art-line)" strokeWidth="1.6" /></svg>
                {tip}
              </li>)}
            </ul>
          </div>
        </div>
      </aside>

      <section aria-label="Quote enquiry form" className="lg:order-1 lg:col-span-7">
        <div className="lifted"><div className="plate p-6 sm:p-9 [--c:22px]">
          {hosted ? <JamstacksSupportForm siteId={site.jamstacksSite} embedUrl={site.jamstacksEmbedUrl} email={business.email} />
            : <div>
              <h2 className="text-[1.8rem]">Email the bench</h2>
              <p className="mt-3 text-muted">The quote form isn’t connected on this copy of the site. Send the same details by email and we’ll reply with a quote.</p>
              <a className="button mt-6 max-w-full break-all" href={`mailto:${business.email}`}>{business.email}</a>
            </div>}
        </div></div>

        <dl className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="grid content-start gap-2">
            <dt className="flex items-center gap-2 font-display text-[1.15rem] font-semibold"><Icon name="mail" className="size-5 text-copper" />Email</dt>
            <dd className="grid gap-2">
              <a className="text-link break-all font-mono" href={`mailto:${business.email}`}>{business.email}</a>
              <span className="flex flex-wrap items-center gap-3"><CopyEmail email={business.email} /></span>
            </dd>
          </div>
          {business.phone ? <div className="grid content-start gap-2">
            <dt className="flex items-center gap-2 font-display text-[1.15rem] font-semibold"><Icon name="call" className="size-5 text-copper" />Phone</dt>
            <dd><a className="text-link font-mono" href={phoneHref()}>{business.phone}</a></dd>
          </div> : null}
          {address ? <div className="grid content-start gap-2">
            <dt className="flex items-center gap-2 font-display text-[1.15rem] font-semibold"><Icon name="pin" className="size-5 text-copper" />The counter</dt>
            <dd className="grid gap-2">
              <span className="font-mono">{address}</span>
              {business.findUs ? <span className="text-muted">{business.findUs}</span> : null}
              <a className="text-link w-fit font-mono text-[.92rem]" href={mapDirectionsUrl(business.address)}>Get directions</a>
            </dd>
          </div> : null}
          {business.hours.length ? <div className="grid content-start gap-2">
            <dt className="flex items-center gap-2 font-display text-[1.15rem] font-semibold"><Icon name="clock" className="size-5 text-copper" />Opening hours</dt>
            <dd>
              <p className="mb-2 font-mono text-[.88rem] text-accent-ink"><OpenBadge hours={business.hours} /></p>
              <HoursTable hours={business.hours} />
              <TimeZoneNote />
            </dd>
          </div> : null}
        </dl>
      </section>
    </div>
    </div>
  </>;
}
