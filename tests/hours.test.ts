import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DAYS, openingLabel, validateHours, type OpeningHours } from '../lib/hours.ts';

const hours: OpeningHours[] = DAYS.map(day => day === 'Monday' ? { day } : { day, opens: '09:00', closes: '17:00' });
const at = (date: string, zone = 'America/New_York') => openingLabel(hours, zone, new Date(date));
test('opening inclusive, closing exclusive; business zone wins over visitor zone', () => {
  assert.equal(at('2026-11-17T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-17T22:00:00Z'), 'Closed · opens Wednesday at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z', 'Asia/Tokyo'), 'Closed · opens Wednesday at 09:00');
});
test('closed weekdays and week wrap find the next service', () => {
  assert.equal(at('2026-11-16T18:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(at('2026-11-15T23:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC'), 'Closed · see opening hours');
});
test('missing/invalid zones stay neutral and DST changes preserve local service times', () => {
  assert.equal(at('2026-11-17T14:00:00Z', ''), 'See opening hours');
  assert.equal(at('2026-11-17T14:00:00Z', 'Mars/Base'), 'See opening hours');
  assert.equal(at('2026-03-08T12:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-03-08T13:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-01T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-01T14:00:00Z'), 'Open now · until 17:00');
});
test('invalid/incomplete/overnight intervals name the weekday to fix', () => {
  assert.doesNotThrow(() => validateHours(hours));
  for (const opens of ['24:00', '9:00', '18:00']) assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, opens } : x)), /Tuesday/);
  assert.throws(() => validateHours(hours.slice(1)), /Monday/);
  assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, closes: undefined } : x)), /Tuesday/);
});

import { business } from '../content/business.ts';
import { parseOpeningHours } from '../lib/hours.ts';
const sampleShopHours = parseOpeningHours('Mo-Fr 09:30–18:30; Sa 10:00–17:00');
const shop = (iso: string) => openingLabel(sampleShopHours, 'America/Los_Angeles', new Date(iso));
test('the counter hours: weekday close, Saturday open, Sunday closed', () => {
  if (business.hours.length) assert.doesNotThrow(() => validateHours(business.hours));
  assert.doesNotThrow(() => validateHours(sampleShopHours));
  // Friday 4 Dec 2026, Pacific Standard Time (UTC−8)
  assert.equal(shop('2026-12-05T02:29:00Z'), 'Open now · until 18:30');
  assert.equal(shop('2026-12-05T02:30:00Z'), 'Closed · opens Saturday at 10:00');
  // Saturday 5 Dec 2026
  assert.equal(shop('2026-12-05T17:59:00Z'), 'Closed · opens today at 10:00');
  assert.equal(shop('2026-12-05T18:00:00Z'), 'Open now · until 17:00');
  // Sunday 6 Dec 2026, all day
  assert.equal(shop('2026-12-06T20:00:00Z'), 'Closed · opens Monday at 09:30');
});
test('the counter hours keep local time across US DST changes', () => {
  // Monday after spring forward (8 Mar 2027 is PDT, UTC−7): opens 09:30 local = 16:30Z
  assert.equal(shop('2027-03-15T16:29:00Z'), 'Closed · opens today at 09:30');
  assert.equal(shop('2027-03-15T16:30:00Z'), 'Open now · until 18:30');
  // Spring-forward Sunday itself stays closed
  assert.equal(shop('2027-03-14T18:00:00Z'), 'Closed · opens Monday at 09:30');
  // Monday after fall back (7 Nov 2027 → PST, UTC−8): opens 09:30 local = 17:30Z
  assert.equal(shop('2027-11-08T17:29:00Z'), 'Closed · opens today at 09:30');
  assert.equal(shop('2027-11-08T17:30:00Z'), 'Open now · until 18:30');
});
