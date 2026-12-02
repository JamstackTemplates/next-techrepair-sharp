import type { Metadata } from 'next';
import { ToolRoll } from '../components/art/bench-art';
import { Hero } from '../components/hero';
import { Benches, FindUs, Lede, Promises, QuoteAction, QuoteBand, QuoteText, QuoteTitle, SectionTitle, Step, StepsStrip, TurnaroundRail } from '../components/home-sections';
import { SiteLink } from '../components/site-link';
import { business, headline, introduction } from '../content/business';
import { absoluteUrl } from '../lib/paths';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = { alternates: { canonical: absoluteUrl('/') } };

export default function HomePage() {
  return <>
    <Hero>
      <Hero.Status>Bench status</Hero.Status>
      <Hero.Heading>{headline}</Hero.Heading>
      <Hero.Introduction>{introduction}</Hero.Introduction>
      <Hero.Actions>
        <Hero.Contact>Get a repair quote</Hero.Contact>
        <Hero.Guide>See the price guide</Hero.Guide>
      </Hero.Actions>
    </Hero>

    <Benches>
      <SectionTitle className="uppercase"><span id="benches-title">Three layers, three benches</span></SectionTitle>
      <Lede>Most faults live in one of three places: the glass on top, the cell in the middle or the board underneath. Pick the one that matches yours.</Lede>
    </Benches>

    <TurnaroundRail>
      <SectionTitle className="uppercase"><span id="rail-title">How long you’ll be without it</span></SectionTitle>
      <Lede>A camera lens takes a coffee. A dead board takes a week. Here’s where six common jobs sit on the clock, from walk-in to ready.</Lede>
    </TurnaroundRail>

    <ToolRoll className="block h-28 w-full sm:h-36" />

    <Promises>
      <SectionTitle><span id="promises-title">What every repair comes with</span></SectionTitle>
      <Promises.Grid>
        <Promises.Figure value={business.warrantyDays} unit="days" icon="shield">Warranty on the part and the labour, written on your receipt.</Promises.Figure>
        <Promises.Figure value="$0" icon="screen">To diagnose a screen or battery fault. Bring it in and we’ll tell you what it needs.</Promises.Figure>
        <Promises.Figure value="0" unit="files opened" icon="lock">We test the hardware, not your photos. Your data stays yours.</Promises.Figure>
      </Promises.Grid>
    </Promises>

    <StepsStrip
      link={<SiteLink href="/how-it-works/" className="text-link font-mono">How a repair works, step by step</SiteLink>}
      steps={[
        <Step key="1" title="Send the model and fault">Use the quote form or email. A photo of the damage helps.</Step>,
        <Step key="2" title="Get a quote back">We reply with a price and a time, usually the same working day.</Step>,
        <Step key="3" title="Drop it at the counter">Walk in during opening hours. Small jobs can be done while you wait.</Step>,
        <Step key="4" title="Collect and pay">Pay when it works, after you’ve checked it at the counter.</Step>,
      ]}>
      <SectionTitle><span id="steps-title">How a repair goes</span></SectionTitle>
    </StepsStrip>

    <FindUs>
      <SectionTitle><span id="find-title">Find the bench</span></SectionTitle>
    </FindUs>

    <QuoteBand
      tag={['Make and model', 'What happened', 'What still works', 'Drop-off day']}
      action={<QuoteAction>Send us the details</QuoteAction>}>
      <QuoteTitle>Tell us the model and what happened</QuoteTitle>
      <QuoteText>We’ll reply with a guide price and how long it will take. Nothing is booked until you bring it in.</QuoteText>
    </QuoteBand>

    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }} />
  </>;
}
