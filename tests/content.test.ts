import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addressLine, business, headline, mapAddress, phoneHref } from '../content/business.ts';
import { parseOpeningHours } from '../lib/hours.ts';
import { jsonLd } from '../lib/structured-data.ts';

test('business content has actionable required fields', () => {
  for (const key of ['name', 'introduction', 'email'] as const) assert.ok(business[key].trim(), `business.${key}: required`);
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: valid public email required');
  assert.ok(business.enquiries.title.trim(), 'business.enquiries.title: required');
  assert.ok(business.enquiries.introduction.trim(), 'business.enquiries.introduction: required');
  assert.ok(business.enquiries.usefulToInclude.length, 'business.enquiries.usefulToInclude: include message guidance');
  for (const tip of business.enquiries.usefulToInclude) assert.ok(tip.trim(), 'business.enquiries.usefulToInclude: empty tip');
});
test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});

test('setup literals: headline, address and phone derive cleanly', () => {
  assert.ok(headline.trim(), 'headline: required');
  assert.equal(addressLine('1427 Western Ave, Seattle, WA 98101, US'), '1427 Western Ave, Seattle, WA 98101');
  assert.equal(addressLine('221B Baker Street, London, NW1 6XE, GB'), '221B Baker Street, London, NW1 6XE');
  assert.equal(addressLine(''), '');
  if (mapAddress.trim()) assert.ok(!/,\s*[A-Z]{2}$/.test(addressLine(mapAddress)), 'addressLine strips trailing country code');
  assert.equal(phoneHref('(206) 555-0148'), 'tel:2065550148');
  assert.equal(phoneHref('+44 20 7946 0321'), 'tel:+442079460321');
});

test('opening schedule parses into seven days and rejects bad entries', () => {
  const hours = parseOpeningHours('Mo-Fr 09:30–18:30; Sa 10:00–17:00');
  assert.equal(hours.length, 7);
  assert.deepEqual(hours[4], { day: 'Friday', opens: '09:30', closes: '18:30' });
  assert.deepEqual(hours[6], { day: 'Sunday' });
  assert.ok(business.hours.length === 0 || business.hours.length === 7);
  // The setup form writes one entry per day.
  assert.equal(parseOpeningHours('Mo 08:00–16:00; We 08:00–12:00; Su 11:00–15:00').filter(h => h.opens).length, 3);
  assert.deepEqual(parseOpeningHours(''), []);
  assert.throws(() => parseOpeningHours('Mo-Fr 9:30–18:30'), /can't read/);
  assert.throws(() => parseOpeningHours('Mo 18:00–09:00'), /Monday/);
  assert.throws(() => parseOpeningHours('Mo-Fr 09:00–17:00; Fr 10:00–12:00'), /Friday is listed twice/);
});
