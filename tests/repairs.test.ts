import assert from 'node:assert/strict';
import { test } from 'node:test';
import { business } from '../content/business.ts';
import {
  availabilityLabel, familySummaries, filterRepairs, formatTurnaround, guidePrice, homeRail, railRepairs, repairs, validateRepairs, type Repair,
} from '../content/repairs.ts';
import { businessStructuredData } from '../lib/structured-data.ts';

const copy = (): Repair[] => structuredClone(repairs);
const edit = (id: string, change: Partial<Repair>) => copy().map(r => r.id === id ? { ...r, ...change } : r);

test('the price guide is valid as published', () => {
  assert.doesNotThrow(() => validateRepairs());
  assert.equal(repairs.length, 16);
});

test('invalid repairs fail with the id to fix', () => {
  const list = copy();
  list.push({ ...list[0] });
  assert.throws(() => validateRepairs(list), /phone-screen-oled: duplicate id/);
  assert.throws(() => validateRepairs(edit('phone-battery', { id: 'Phone Battery' })), /Phone Battery: id must be kebab-case/);
  assert.throws(() => validateRepairs(edit('phone-battery', { family: 'audio' as never })), /phone-battery: unknown family/);
  assert.throws(() => validateRepairs(edit('phone-battery', { devices: ['watch' as never] })), /phone-battery: unknown device/);
  assert.throws(() => validateRepairs(edit('phone-battery', { priceTo: 50 })), /phone-battery: priceTo/);
  assert.throws(() => validateRepairs(edit('phone-battery', { priceFrom: 0 })), /phone-battery: priceFrom/);
  assert.throws(() => validateRepairs(edit('phone-battery', { priceFrom: 69.5 })), /phone-battery: priceFrom/);
  assert.throws(() => validateRepairs(edit('phone-battery', { turnaround: { min: 4, max: 2, unit: 'hours' } })), /phone-battery: turnaround/);
  assert.throws(() => validateRepairs(copy(), [...homeRail, 'missing-job']), /homeRail: unknown repair "missing-job"/);
  assert.throws(() => validateRepairs(edit('phone-battery', { availability: 'paused' })), /homeRail: phone-battery is paused/);
  const noBattery = copy().map(r => r.family === 'battery' ? { ...r, availability: 'paused' as const } : r);
  assert.throws(() => validateRepairs(noBattery, []), /families: battery/);
});

test('Home figures are derived from the collection', () => {
  const [screen, battery, board] = familySummaries();
  assert.deepEqual([screen.fromPrice, battery.fromPrice, board.fromPrice], [49, 69, 59]);
  assert.deepEqual([screen.count, battery.count, board.count], [6, 4, 6]);
  assert.equal(formatTurnaround(screen.fastest.turnaround), '30–45 min');
  assert.equal(formatTurnaround(board.fastest.turnaround), '1–2 hours');
  // A common owner edit: a cheaper phone battery moves the Battery bench card and hero callout.
  assert.equal(familySummaries(edit('phone-battery', { priceFrom: 59 }))[1].fromPrice, 59);
});

test('turnaround wording and the rail order', () => {
  assert.equal(formatTurnaround({ min: 1, max: 1, unit: 'business-days' }), '1 business day');
  assert.equal(formatTurnaround({ min: 5, max: 10, unit: 'business-days' }), '5–10 business days');
  assert.equal(formatTurnaround({ min: 24, max: 24, unit: 'hours' }), '24 hours');
  assert.deepEqual(railRepairs().map(r => r.id).at(-1), 'dead-board-data');
});

test('filters match the brief', () => {
  assert.deepEqual(filterRepairs(repairs, { family: 'board', device: 'laptop' }).map(r => r.id),
    ['liquid-damage-clean', 'laptop-dc-jack', 'laptop-board-repair', 'dead-board-data']);
  assert.equal(filterRepairs(repairs, { family: 'all', device: 'all' }).length, 16);
  assert.equal(filterRepairs(repairs, { family: 'battery', device: 'tablet' }).length, 2);
});

test('a paused repair shows no price and leaves the schema catalogue', () => {
  const list = edit('laptop-board-repair', { availability: 'paused' });
  const paused = list.find(r => r.id === 'laptop-board-repair')!;
  assert.equal(availabilityLabel[paused.availability], 'Not quoting this right now');
  assert.equal(guidePrice(paused), '—');
  const names = businessStructuredData(list).hasOfferCatalog.itemListElement.map(o => o.itemOffered.name);
  assert.equal(names.length, 15);
  assert.ok(!names.some(n => n.includes('Logic board component repair')));
});

test('owner edit: a laptop panel back in stock with a new top price', () => {
  const list = edit('laptop-display-panel', { availability: 'in-stock', priceTo: 499 });
  const panel = list.find(r => r.id === 'laptop-display-panel')!;
  assert.equal(availabilityLabel[panel.availability], 'In stock');
  assert.equal(guidePrice(panel), '$189–$499');
  const offer = businessStructuredData(list).hasOfferCatalog.itemListElement.find(o => o.itemOffered.name === 'Laptop: Display panel replacement')!;
  assert.deepEqual([offer.priceSpecification.minPrice, offer.priceSpecification.maxPrice], [189, 499]);
});

test('structured data is an ElectronicsStore with USD offers for every quotable repair', () => {
  const data = businessStructuredData();
  assert.equal(data['@type'], 'ElectronicsStore');
  assert.equal(data.hasOfferCatalog.itemListElement.length, 16);
  for (const offer of data.hasOfferCatalog.itemListElement) {
    assert.equal(offer.priceSpecification.priceCurrency, 'USD');
    assert.ok(offer.priceSpecification.maxPrice >= offer.priceSpecification.minPrice);
  }
  const openDays = business.hours.filter(h => h.opens && h.closes).length;
  assert.equal(data.openingHoursSpecification?.length ?? 0, openDays);
});
