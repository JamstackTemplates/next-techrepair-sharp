import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const root = new URL('..', import.meta.url).pathname;
const files = (dir: string): string[] => readdirSync(join(root, dir)).flatMap(name => {
  const path = join(dir, name);
  return statSync(join(root, path)).isDirectory() ? files(path) : /\.(tsx?|json)$/.test(name) ? [path] : [];
});
const source = ['app', 'components', 'content'].flatMap(files);

// Sentences allowed to use these words, because they say the opposite.
const allowed = ['Nothing is booked', 'is confirmed by reply', 'we confirm it', 'can’t guarantee', 'Nothing is booked or charged'];

test('no copy says a repair is booked, reserved, confirmed or guaranteed', () => {
  for (const file of source) {
    const text = readFileSync(join(root, file), 'utf8');
    for (const line of text.split('\n')) {
      if (/^\s*(\/\/|\*|\/\*)/.test(line)) continue; // code comments aren't visitor copy
      if (!/\b(book(ed|ing)?|reserv\w*|confirmed|guarantee[ds]?)\b/i.test(line)) continue;
      assert.ok(allowed.some(phrase => line.includes(phrase)), `${file}: enquiry wording only — "${line.trim().slice(0, 120)}"`);
    }
  }
});

test('required notices are present', () => {
  const read = (file: string) => readFileSync(join(root, file), 'utf8');
  assert.match(read('components/site-footer.tsx'), /Not affiliated with any device manufacturer\./);
  assert.match(read('app/how-it-works/page.tsx'), /Stop charging it\. Don’t press the case closed\./);
  assert.match(read('app/repairs/page.tsx'), /Guide prices include parts and labour\./);
});

test('identity facts are not repeated as literals outside their single source', () => {
  for (const file of source.filter(f => f !== 'content/business.ts')) {
    const text = readFileSync(join(root, file), 'utf8');
    for (const fact of ['Circuit & Glass', 'Circuit &amp; Glass', '555-0148', 'Western Ave', 'circuitandglassrepair.com', 'Pike Place']) {
      assert.ok(!text.includes(fact), `${file}: "${fact}" belongs in content/business.ts or site.config.json`);
    }
  }
});
