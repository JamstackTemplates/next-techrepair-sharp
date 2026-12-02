// The price guide. Owners edit this file most: prices, availability and turnaround.
// Every value on Home (from-prices, fastest turnaround, repair counts, the turnaround rail) and in
// the structured data is derived from these records; nothing is typed in twice.

export type FamilyId = 'screen' | 'battery' | 'board';
export type DeviceId = 'phone' | 'tablet' | 'laptop';
/** The exploded-view layer each family lights up. */
export type Layer = 'glass' | 'cell' | 'board';

export interface Family {
  id: FamilyId;
  label: string;
  /** Short code prefix for the part-style row codes on Repairs, e.g. "SG". */
  code: string;
  layer: Layer;
  /** One sentence shown under the family heading on Repairs and on the Home bench plates. */
  summary: string;
}

export interface Device {
  id: DeviceId;
  label: string;
}

export interface Turnaround {
  /** Shortest usual time, greater than 0. */
  min: number;
  /** Longest usual time, at least `min`. Equal to `min` for a single figure. */
  max: number;
  unit: 'minutes' | 'hours' | 'business-days';
}

/**
 * - `in-stock`: the part is on the shelf.
 * - `order-in`: the part is ordered once the quote is accepted; adds 1–2 business days.
 * - `paused`: shown greyed out as "Not quoting this right now", with no price, and left out of the schema.
 */
export type Availability = 'in-stock' | 'order-in' | 'paused';

export interface Repair {
  /** Unique kebab-case id; also the row anchor on /repairs/. Don't change it once published. */
  id: string;
  family: FamilyId;
  /** One or more device ids. */
  devices: DeviceId[];
  name: string;
  /** One sentence, shown verbatim. */
  summary: string;
  /** Guide price in whole US dollars, parts and labour included. */
  priceFrom: number;
  /** Top of the guide range in whole US dollars; omit for a fixed price. */
  priceTo?: number;
  turnaround: Turnaround;
  /** True when the visitor can usually wait at the counter. */
  whileYouWait: boolean;
  availability: Availability;
  /** Optional one-sentence note shown under the summary. */
  note?: string;
}

export const families: Family[] = [
  { id: 'screen', label: 'Screen & glass', code: 'SG', layer: 'glass',
    summary: 'Cracked fronts, shattered backs, dead pixels and scratched camera lenses.' },
  { id: 'battery', label: 'Battery', code: 'BT', layer: 'cell',
    summary: 'Short charge, sudden shutdowns and swollen cells pushing the case apart.' },
  { id: 'board', label: 'Logic board', code: 'LB', layer: 'board',
    summary: 'No power, no image, liquid damage, loose ports and data on a dead board.' },
];

export const devices: Device[] = [
  { id: 'phone', label: 'Phone' },
  { id: 'tablet', label: 'Tablet' },
  { id: 'laptop', label: 'Laptop' },
];

export const repairs: Repair[] = [
  // Screen & glass
  { id: 'phone-screen-oled', family: 'screen', devices: ['phone'], name: 'OLED screen replacement',
    summary: 'A new OLED panel and cover glass, with colour calibration and face-unlock pairing carried over where the model allows.',
    priceFrom: 149, priceTo: 329, turnaround: { min: 45, max: 60, unit: 'minutes' }, whileYouWait: true, availability: 'in-stock' },
  { id: 'phone-screen-lcd', family: 'screen', devices: ['phone'], name: 'LCD screen replacement',
    summary: 'A full LCD and digitizer assembly for standard-range phones, fitted with a new adhesive seal.',
    priceFrom: 89, priceTo: 149, turnaround: { min: 45, max: 60, unit: 'minutes' }, whileYouWait: true, availability: 'in-stock' },
  { id: 'phone-back-glass', family: 'screen', devices: ['phone'], name: 'Back glass replacement',
    summary: 'Shattered back glass lifted off the frame and replaced, leaving the camera and coil untouched.',
    priceFrom: 79, priceTo: 169, turnaround: { min: 2, max: 3, unit: 'hours' }, whileYouWait: false, availability: 'in-stock' },
  { id: 'camera-lens-glass', family: 'screen', devices: ['phone'], name: 'Rear camera lens glass',
    summary: 'A cracked lens cover swapped so photos stop flaring and the sensor stays sealed.',
    priceFrom: 49, priceTo: 79, turnaround: { min: 30, max: 45, unit: 'minutes' }, whileYouWait: true, availability: 'in-stock' },
  { id: 'tablet-glass-digitizer', family: 'screen', devices: ['tablet'], name: 'Glass and digitizer replacement',
    summary: 'Cracked tablet glass and touch layer replaced, with the display kept if it still shows a clean image.',
    priceFrom: 119, priceTo: 249, turnaround: { min: 1, max: 2, unit: 'business-days' }, whileYouWait: false, availability: 'order-in' },
  { id: 'laptop-display-panel', family: 'screen', devices: ['laptop'], name: 'Display panel replacement',
    summary: 'A cracked, lined or dark laptop panel replaced and calibrated against the original.',
    priceFrom: 189, priceTo: 549, turnaround: { min: 2, max: 3, unit: 'business-days' }, whileYouWait: false, availability: 'order-in',
    note: 'Touch and high-refresh panels sit at the top of the range.' },
  // Battery
  { id: 'phone-battery', family: 'battery', devices: ['phone'], name: 'Battery replacement',
    summary: 'A fresh cell for a phone that dies by lunchtime, with the health readout reset where supported.',
    priceFrom: 69, priceTo: 109, turnaround: { min: 30, max: 45, unit: 'minutes' }, whileYouWait: true, availability: 'in-stock' },
  { id: 'tablet-battery', family: 'battery', devices: ['tablet'], name: 'Battery replacement',
    summary: 'A tablet cell replaced under the screen, which means a new adhesive seal around the glass.',
    priceFrom: 99, priceTo: 159, turnaround: { min: 1, max: 1, unit: 'business-days' }, whileYouWait: false, availability: 'in-stock' },
  { id: 'laptop-battery', family: 'battery', devices: ['laptop'], name: 'Battery replacement',
    summary: 'Glued or screwed-in laptop batteries removed cleanly and replaced with a tested pack.',
    priceFrom: 119, priceTo: 219, turnaround: { min: 2, max: 4, unit: 'hours' }, whileYouWait: false, availability: 'in-stock' },
  { id: 'swollen-battery', family: 'battery', devices: ['phone', 'tablet', 'laptop'], name: 'Swollen battery removal and replacement',
    summary: 'A puffed cell removed safely before it bends the frame or cracks the screen, then replaced.',
    priceFrom: 139, priceTo: 249, turnaround: { min: 2, max: 4, unit: 'hours' }, whileYouWait: false, availability: 'in-stock',
    note: 'Priority job: swollen cells go to the front of the queue.' },
  // Logic board
  { id: 'phone-charge-port', family: 'board', devices: ['phone'], name: 'Charging port replacement',
    summary: 'A loose, corroded or dead charging port cleaned or replaced, and tested with three cables.',
    priceFrom: 79, priceTo: 129, turnaround: { min: 1, max: 2, unit: 'hours' }, whileYouWait: true, availability: 'in-stock' },
  { id: 'liquid-damage-clean', family: 'board', devices: ['phone', 'tablet', 'laptop'], name: 'Liquid damage clean and assessment',
    summary: 'The board stripped, cleaned in an ultrasonic bath, dried and checked, with a written quote for what it needs next.',
    priceFrom: 59, turnaround: { min: 24, max: 24, unit: 'hours' }, whileYouWait: false, availability: 'in-stock',
    note: 'The fee is credited if you go ahead with the repair.' },
  { id: 'phone-microsolder', family: 'board', devices: ['phone', 'tablet'], name: 'Board micro-soldering (no power, no image, audio, backlight)',
    summary: 'Component-level work under the microscope: chips, filters and connectors replaced on the board itself.',
    priceFrom: 149, priceTo: 299, turnaround: { min: 3, max: 5, unit: 'business-days' }, whileYouWait: false, availability: 'in-stock' },
  { id: 'laptop-dc-jack', family: 'board', devices: ['laptop'], name: 'Charging port and DC jack repair',
    summary: 'A wobbly or burnt charging socket replaced, including the small board or cable it sits on.',
    priceFrom: 99, priceTo: 169, turnaround: { min: 2, max: 2, unit: 'business-days' }, whileYouWait: false, availability: 'order-in' },
  { id: 'laptop-board-repair', family: 'board', devices: ['laptop'], name: 'Logic board component repair',
    summary: 'Shorted rails, failed power chips and liquid-eaten traces repaired instead of replacing the whole board.',
    priceFrom: 189, priceTo: 449, turnaround: { min: 5, max: 7, unit: 'business-days' }, whileYouWait: false, availability: 'in-stock' },
  { id: 'dead-board-data', family: 'board', devices: ['phone', 'laptop'], name: 'Data recovery from a dead board',
    summary: 'A board brought back far enough to copy your photos and files off it, even when the device won’t be usable again.',
    priceFrom: 249, priceTo: 599, turnaround: { min: 5, max: 10, unit: 'business-days' }, whileYouWait: false, availability: 'in-stock',
    note: 'We recover your files to a drive you supply; we never open or read them.' },
];

/** The six repairs hung on Home's turnaround rail, in any order; positions come from their turnaround. */
export const homeRail: string[] = [
  'camera-lens-glass', 'phone-battery', 'phone-charge-port', 'laptop-battery', 'tablet-glass-digitizer', 'dead-board-data',
];

// ---- Derived values -------------------------------------------------------------------------

const UNIT_MINUTES: Record<Turnaround['unit'], number> = { minutes: 1, hours: 60, 'business-days': 1440 };

/** Turnaround converted to minutes (a business day counts as 24 hours for comparison). */
export function minutesOf(t: Turnaround, edge: 'min' | 'max' = 'min'): number {
  return t[edge] * UNIT_MINUTES[t.unit];
}

/** Position from 0 to 1 on the shared log scale, 30 minutes to 10 days. */
export const SCALE_MIN = 30;
export const SCALE_MAX = 14400;
export function scalePosition(minutes: number): number {
  const clamped = Math.min(SCALE_MAX, Math.max(SCALE_MIN, minutes));
  return Math.log(clamped / SCALE_MIN) / Math.log(SCALE_MAX / SCALE_MIN);
}

/** Position of a turnaround's geometric midpoint on the shared log scale. */
export function railPosition(t: Turnaround): number {
  return scalePosition(Math.sqrt(minutesOf(t, 'min') * minutesOf(t, 'max')));
}

/** "45–60 min", "2–4 hours", "1 business day", "5–10 business days". */
export function formatTurnaround(t: Turnaround): string {
  const range = t.min === t.max ? `${t.min}` : `${t.min}–${t.max}`;
  if (t.unit === 'minutes') return `${range} min`;
  if (t.unit === 'hours') return `${range} ${t.max === 1 ? 'hour' : 'hours'}`;
  return `${range} business ${t.max === 1 ? 'day' : 'days'}`;
}

/** Stamp wording for each availability state, shown on every row of the price guide. */
export const availabilityLabel: Record<Availability, string> = {
  'in-stock': 'In stock',
  'order-in': 'Part ordered on quote',
  paused: 'Not quoting this right now',
};

/** "$149–$329", "$59" for a fixed price, or "—" while a repair is paused. */
export function guidePrice(repair: Repair, format: (value: number) => string = v => `$${v}`): string {
  if (repair.availability === 'paused') return '—';
  return repair.priceTo === undefined || repair.priceTo === repair.priceFrom
    ? format(repair.priceFrom) : `${format(repair.priceFrom)}–${format(repair.priceTo)}`;
}

export interface RepairFilter { family: FamilyId | 'all'; device: DeviceId | 'all' }

/** Repairs matching a family and device filter, in guide order. */
export function filterRepairs(list: Repair[], filter: RepairFilter): Repair[] {
  return list.filter(r => (filter.family === 'all' || r.family === filter.family) && (filter.device === 'all' || r.devices.includes(filter.device)));
}

export const activeRepairs = (list: Repair[] = repairs) => list.filter(r => r.availability !== 'paused');

export interface FamilySummary {
  family: Family;
  count: number;
  fromPrice: number;
  fastest: Repair;
}

/** Lowest guide price, fastest turnaround and count of quotable repairs for each family. */
export function familySummaries(list: Repair[] = repairs): FamilySummary[] {
  return families.map(family => {
    const items = activeRepairs(list).filter(r => r.family === family.id);
    const fastest = [...items].sort((a, b) => minutesOf(a.turnaround) - minutesOf(b.turnaround))[0];
    return { family, count: items.length, fromPrice: Math.min(...items.map(r => r.priceFrom)), fastest };
  });
}

/** Short part-style code for a row, e.g. "SG-03". */
export function repairCode(repair: Repair, list: Repair[] = repairs): string {
  const family = families.find(f => f.id === repair.family)!;
  const index = list.filter(r => r.family === repair.family).indexOf(repair) + 1;
  return `${family.code}-${String(index).padStart(2, '0')}`;
}

export function railRepairs(list: Repair[] = repairs): Repair[] {
  return homeRail.map(id => list.find(r => r.id === id)!).filter(Boolean)
    .sort((a, b) => minutesOf(a.turnaround) - minutesOf(b.turnaround));
}

/** Throws with the repair id when the collection is invalid. Run by tests and at build time. */
export function validateRepairs(list: Repair[] = repairs, rail: string[] = homeRail): void {
  const ids = new Set<string>();
  for (const r of list) {
    const at = `repairs: ${r.id || '(missing id)'}`;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.id)) throw new Error(`${at}: id must be kebab-case`);
    if (ids.has(r.id)) throw new Error(`${at}: duplicate id`);
    ids.add(r.id);
    if (!families.some(f => f.id === r.family)) throw new Error(`${at}: unknown family "${r.family}"`);
    if (!r.devices.length) throw new Error(`${at}: needs at least one device`);
    for (const d of r.devices) if (!devices.some(x => x.id === d)) throw new Error(`${at}: unknown device "${d}"`);
    if (!r.name.trim() || !r.summary.trim()) throw new Error(`${at}: name and summary are required`);
    if (!Number.isInteger(r.priceFrom) || r.priceFrom < 1 || r.priceFrom > 1500) throw new Error(`${at}: priceFrom must be a whole number from 1 to 1500`);
    if (r.priceTo !== undefined && (!Number.isInteger(r.priceTo) || r.priceTo < r.priceFrom || r.priceTo > 1500)) {
      throw new Error(`${at}: priceTo must be a whole number from priceFrom to 1500`);
    }
    const t = r.turnaround;
    if (!(t.min > 0) || !(t.max >= t.min) || !(t.unit in UNIT_MINUTES)) throw new Error(`${at}: turnaround needs 0 < min <= max and a known unit`);
    if (!['in-stock', 'order-in', 'paused'].includes(r.availability)) throw new Error(`${at}: unknown availability "${r.availability}"`);
  }
  for (const f of families) {
    if (!activeRepairs(list).some(r => r.family === f.id)) throw new Error(`families: ${f.id} needs at least one repair that isn't paused`);
  }
  for (const id of rail) {
    const r = list.find(x => x.id === id);
    if (!r) throw new Error(`homeRail: unknown repair "${id}"`);
    if (r.availability === 'paused') throw new Error(`homeRail: ${id} is paused`);
  }
}

validateRepairs();
