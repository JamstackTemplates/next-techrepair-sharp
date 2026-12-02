import type { Metadata } from 'next';
import { PartsTray } from '../../components/art/bench-art';
import { QuoteAction, QuoteBand, QuoteText, QuoteTitle } from '../../components/home-sections';
import { PageHead } from '../../components/page-head';
import { RepairGuide } from '../../components/repair-guide';
import { SmallPrint } from '../../components/small-print';
import { business, money } from '../../content/business';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Price guide',
  description: 'Guide prices and turnaround times for screen, battery and logic-board repairs on phones, tablets and laptops.',
  alternates: { canonical: absoluteUrl('/repairs/') },
};

export default function RepairsPage() {
  return <>
    <PageHead sheet="02" title="Price guide" art={<PartsTray className="mx-auto w-full max-w-[30rem] md:ml-auto md:mr-0" />}>
      <p>Guide prices include parts and labour. Your quote is confirmed by reply once we know the exact model and fault.</p>
    </PageHead>

    <RepairGuide />

    <section className="wrap mt-20" aria-labelledby="notes-title">
      <SmallPrint title={<span id="notes-title">What a guide price covers</span>}>
        <SmallPrint.Clause>Every price includes the part, the labour and testing before you collect. Ranges cover different models; the exact figure comes back in your quote.</SmallPrint.Clause>
        <SmallPrint.Clause>Screen and battery faults are diagnosed free. Logic-board faults need a bench diagnostic of <strong>{money(business.boardDiagnosticFee)}</strong>, which is credited if you go ahead with the repair.</SmallPrint.Clause>
        <SmallPrint.Clause>Most repairs can use a genuine part or a premium compatible part. Genuine parts cost more where we can get them; both carry the same warranty.</SmallPrint.Clause>
        <SmallPrint.Clause>“Part ordered on quote” means we order the part once you accept the quote, which adds one to two business days.</SmallPrint.Clause>
        <SmallPrint.Clause>Prices are in US dollars. Sales tax is added at collection, and you only pay once the repair works.</SmallPrint.Clause>
        <SmallPrint.Clause>Turnaround is counted from when the device and any ordered part are at the bench, during opening hours.</SmallPrint.Clause>
      </SmallPrint>
    </section>

    <QuoteBand
      tag={['Make and model', 'The fault you see', 'When it started', 'Opened before?']}
      action={<QuoteAction>Describe the fault</QuoteAction>}>
      <QuoteTitle>Not sure which repair you need?</QuoteTitle>
      <QuoteText>Describe the fault and we’ll quote it. If it isn’t in the guide, we’ll tell you whether the bench can take it on.</QuoteText>
    </QuoteBand>
  </>;
}
