import type { Metadata } from 'next';
import { SolderStation } from '../../components/art/bench-art';
import { Lede, QuoteAction, QuoteBand, QuoteText, QuoteTitle, SectionTitle } from '../../components/home-sections';
import { PageHead } from '../../components/page-head';
import { Clause, Clauses, Faq, FaqItem, Grade, PartsGrades, TraceStep, TraceSteps, WarningPanel } from '../../components/process';
import { business, money } from '../../content/business';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'How it works',
  description: 'How a repair goes from quote to collection, the parts we fit, the warranty, how we treat your data, and what to do with a swollen battery.',
  alternates: { canonical: absoluteUrl('/how-it-works/') },
};

export default function HowItWorksPage() {
  return <>
    <PageHead sheet="03" title="From fault to fixed" artSide="left" art={<SolderStation className="mx-auto w-full max-w-[32rem]" />}>
      <p>What happens between telling us what broke and picking it up working, and what we promise along the way.</p>
    </PageHead>

    <section className="wrap py-[clamp(2rem,5vw,4rem)]" aria-labelledby="steps-title">
      <SectionTitle className="md:text-center"><span id="steps-title">Five steps along the trace</span></SectionTitle>
      <TraceSteps>
        <TraceStep title="Send the model and fault">Use the quote form or email us. Give the exact model and what happened; a photo of the damage helps.</TraceStep>
        <TraceStep title="We reply with a quote">A guide price, the part grade and how long it will take, usually the same working day. Nothing is booked yet.</TraceStep>
        <TraceStep title="Drop it at the counter">Bring it in during opening hours. We check it with you, note any other damage and give you a ticket.</TraceStep>
        <TraceStep title="Bench work and testing">The repair, then a test of everything we touched: touch, display, charging, cameras, speakers and sensors.</TraceStep>
        <TraceStep title="Collect and pay">Check it at the counter before you pay. Your warranty starts the day you collect.</TraceStep>
      </TraceSteps>
    </section>

    <section className="wrap py-[clamp(2.5rem,6vw,5rem)]" aria-labelledby="grades-title">
      <SectionTitle><span id="grades-title">Two grades of part</span></SectionTitle>
      <Lede>Your quote says which grade it uses. Ask for the other one and we’ll price that too.</Lede>
      <PartsGrades shared={<>Same warranty on both: {business.warrantyDays} days</>}>
        <Grade title="Genuine">
          <p>Made for the device maker and bought through their repair channel, where they sell to independent shops.</p>
          <p>Costs more, and some models wait a day or two for stock.</p>
        </Grade>
        <Grade title="Premium compatible">
          <p>Made by a parts supplier we trust, and tested on the bench before it goes into your device.</p>
          <p>Usually cheaper and on the shelf. Screens match brightness and touch response.</p>
        </Grade>
      </PartsGrades>
    </section>

    <section className="wrap py-[clamp(2.5rem,6vw,5rem)]" aria-labelledby="warranty-title">
      <div className="lifted"><div className="plate grid-paper p-6 sm:p-10 [--c:26px]">
        <SectionTitle><span id="warranty-title">Warranty and your data</span></SectionTitle>
        <Clauses>
          <Clause icon="shield" title="The warranty">
            <p>Every repair carries a {business.warrantyDays}-day warranty on the part we fitted and the work we did.</p>
            <p>It doesn’t cover a new drop, liquid, or the device being opened by someone else after us.</p>
          </Clause>
          <Clause icon="lock" title="Your data">
            <p>Screen and battery jobs never need your passcode. We test with the lock screen and the built-in diagnostics.</p>
            <p>Board work may need a test login. We ask first, and we never open your photos, messages or files.</p>
          </Clause>
          <Clause icon="board" title="Board diagnostics">
            <p>A logic-board fault gets a bench diagnostic for {money(business.boardDiagnosticFee)}, credited if you go ahead.</p>
            <p>If it can’t be fixed, you pay the diagnostic only and take the device back as it came.</p>
          </Clause>
          <Clause icon="warning" title="Manufacturer warranty">
            <p>We’re an independent shop. A repair by us may affect any warranty you still have with the maker, so check first if it’s still covered.</p>
          </Clause>
        </Clauses>
      </div></div>
    </section>

    <WarningPanel title="Swollen batteries">
      <p className="font-semibold">Stop charging it. Don’t press the case closed. Bring it in a bag or box, not your pocket.</p>
      <p className="text-muted">A swollen cell can push the screen out or split the case. Swollen-battery jobs jump the queue, so come straight to the counter during opening hours.</p>
    </WarningPanel>

    <section className="wrap py-[clamp(2.5rem,6vw,5rem)]" aria-labelledby="faq-title">
      <SectionTitle><span id="faq-title">Questions at the counter</span></SectionTitle>
      <Faq>
        <FaqItem number="Q.01" question="Can I wait while you do it?">
          <p>Yes for most phone screens, batteries, camera lenses and charging ports: the price guide marks them “While you wait”. Bigger jobs stay with us.</p>
        </FaqItem>
        <FaqItem number="Q.02" question="Will my phone still be water-resistant?">
          <p>We fit a new adhesive seal after every screen or battery job, but we can’t guarantee the original water-resistance rating once a phone has been opened.</p>
        </FaqItem>
        <FaqItem number="Q.03" question="Do you keep my old parts?">
          <p>They’re yours. Ask at drop-off and we’ll hand them back in a bag; otherwise we recycle them.</p>
        </FaqItem>
        <FaqItem number="Q.04" question="What if it can’t be fixed?">
          <p>For board faults you pay the bench diagnostic only, and there’s no repair fee. Screen and battery checks cost nothing.</p>
        </FaqItem>
        <FaqItem number="Q.05" question="Do you recycle batteries?">
          <p>Yes. Old cells go to a certified battery recycler, including ones you bring in from other devices.</p>
        </FaqItem>
        <FaqItem number="Q.06" question="Do you do business accounts?">
          <p>We look after small offices with a few phones and laptops. Send an enquiry with the number and type of devices and we’ll reply with how we can help.</p>
        </FaqItem>
      </Faq>
    </section>

    <QuoteBand
      tag={['Make and model', 'What happened', 'What still works', 'Drop-off day']}
      action={<QuoteAction>Ask for a quote</QuoteAction>}>
      <QuoteTitle>Ready when you are</QuoteTitle>
      <QuoteText>Send the model and the fault, and we’ll reply with a quote. Nothing is booked or charged until you bring it in.</QuoteText>
    </QuoteBand>
  </>;
}
