// Shared business facts. Each value is stored once here and read by every page, the metadata and
// the structured data. Page-specific copy lives in each route's app/**/page.tsx instead.
import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';
import { site } from '../lib/site.ts';

// ---- Setup literals ----------------------------------------------------------------------------
// Each fact below is one plain literal that the Jamstacks setup form rewrites for a new owner.
// Keep them as double-quoted strings on a single line; everything else on the site derives from them.

/** Home page hero headline. Each sentence becomes its own line; the last one is set in green. */
export const headline: string = "Cracked, flat or dead. Fixed at the bench.";
/** Paragraph under the headline; also the structured-data description. */
export const introduction: string = "Guide prices and turnaround times for phone, tablet and laptop repairs, so you know the cost and the wait before you walk in.";
/** Public contact address, never a private notification destination. */
export const publicEmail: string = "bench@circuitandglassrepair.com";
/** Public number as displayed; blank hides every phone row and link. */
export const publicPhone: string = "(206) 555-0148";
/** "Street, Town, Region Postcode, CC". Used for the map, directions and structured data; blank hides it. */
export const mapAddress: string = "1427 Western Ave, Seattle, WA 98101, US";
/** The one sentence naming the landmark, shown in "Find the bench" and on Contact. Blank hides it. */
export const findUs: string = "We’re on Western Avenue, a short walk down the hillclimb stairs from Pike Place Market.";
/** Weekly hours as "Mo-Fr HH:MM–HH:MM; Sa HH:MM–HH:MM" (or one entry per day). Unlisted days are closed; blank hides the hours. */
export const openingSchedule: string = "Mo-Fr 09:30–18:30; Sa 10:00–17:00";

export interface Business {
  /** Public display name. It comes from site.config.json `name`; rename it there. */
  name: string;
  /** Plain-text introduction used by fallback metadata and structured data. */
  introduction: string;
  /** Public contact address, never a private notification destination. */
  email: string;
  /** Public number as displayed; blank hides every phone row and link. */
  phone: string;
  /** Walk-in counter address as one line, ending in a two-letter country code. */
  address: string;
  /** The one sentence that names the landmark. Blank hides it. */
  findUs: string;
  /** Seven records, Monday to Sunday; same-day intervals only. Empty hides the hours and the badge. */
  hours: OpeningHours[];
  /** Warranty on parts and labour, in days. */
  warrantyDays: number;
  /** Bench diagnostic for logic-board faults, in whole currency units, credited to the repair. */
  boardDiagnosticFee: number;
  /** ISO 4217 currency for every price on the site. */
  currency: 'USD';
  /** Contact copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** No booking, payment or delivery promises. */
    introduction: string;
    /** Suggestions for the message, not additional form inputs. */
    usefulToInclude: string[];
  };
}

export const business: Business = {
  name: site.name,
  introduction,
  email: publicEmail,
  phone: publicPhone,
  address: mapAddress,
  findUs,
  hours: parseOpeningHours(openingSchedule),
  warrantyDays: 180,
  boardDiagnosticFee: 39,
  currency: 'USD',
  enquiries: {
    title: 'Request a repair quote',
    introduction: 'Tell us the device and the fault and we’ll reply with a quote by email, usually the same working day. A quote is an estimate until you drop the device off and we confirm it. Nothing is booked or charged from this form.',
    usefulToInclude: [
      'The device make and exact model (find it under Settings → About).',
      'What happened and when: dropped, liquid, or it slowly stopped charging.',
      'What still works: does it power on, show an image, respond to touch, charge?',
      'Whether it has been opened or repaired before.',
      'Whether the data on it must be kept.',
      'Which day suits you to drop it off.',
    ],
  },
};

/** The address as shown to visitors (without the country code), or '' when no address is published. */
export function addressLine(address: string = business.address): string {
  return address.trim().replace(/,\s*[A-Z]{2}$/, '');
}

/** tel: link. Numbers written with a leading + keep their country code; others are dialled as written. */
export function phoneHref(phone: string = business.phone): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

/** Whole-dollar price formatter for the site's currency. */
export function money(value: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: business.currency, maximumFractionDigits: 0 }).format(value);
}
