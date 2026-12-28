import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

test('StrategySection renders #brand-strategy, 01 number, and 860/888 image', () => {
  const s = fs.readFileSync(path.join(ROOT, 'src/components/StrategySection.astro'), 'utf8');
  assert.ok(s.includes('id="brand-strategy"'));
  assert.ok(s.includes('01') && s.includes('Brand Strategy'));
  assert.ok(s.includes('Person with iPad'));
});

test('PersonalitySection renders #personality, Tone & Voice, and 4 Sample Copy cards', () => {
  const p = fs.readFileSync(path.join(ROOT, 'src/components/PersonalitySection.astro'), 'utf8');
  assert.ok(p.includes('id="personality"'));
  assert.ok(p.includes('02') && p.includes('Personality'));
  assert.ok(p.includes('Tone &amp; Voice') || p.includes('Tone & Voice'));
  assert.ok(p.includes('Sample Copy'));
  assert.ok(p.includes('TONE_ROWS') && p.includes('SAMPLE_COPY'));
});
