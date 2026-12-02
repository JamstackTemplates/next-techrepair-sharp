import { addressLine, business } from '../content/business.ts';
import { activeRepairs, devices, repairs, type Repair } from '../content/repairs.ts';
import { DAYS } from './hours.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

const schemaDays = (day: string) => `https://schema.org/${day}`;

/** ElectronicsStore with address, hours and an offer catalogue derived from the non-paused repairs. */
export function businessStructuredData(list: Repair[] = repairs) {
  const url = absoluteUrl('/');
  const deviceLabel = (id: string) => devices.find(d => d.id === id)?.label ?? id;
  return {
    '@context': 'https://schema.org', '@type': 'ElectronicsStore',
    name: business.name, description: business.introduction, email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url, image: `${site.url}/og.png` } : {}),
    ...(addressLine() ? { address: business.address } : {}),
    ...(business.hours.length ? { openingHoursSpecification: DAYS.flatMap(day => {
      const entry = business.hours.find(h => h.day === day);
      return entry?.opens && entry.closes ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: schemaDays(day), opens: entry.opens, closes: entry.closes }] : [];
    }) } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog', name: 'Repair price guide',
      itemListElement: activeRepairs(list).map(repair => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: `${repair.devices.map(deviceLabel).join(', ')}: ${repair.name}`, description: repair.summary },
        priceSpecification: { '@type': 'PriceSpecification', priceCurrency: business.currency, minPrice: repair.priceFrom, maxPrice: repair.priceTo ?? repair.priceFrom },
      })),
    },
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
