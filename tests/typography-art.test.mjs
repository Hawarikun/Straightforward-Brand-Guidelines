import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

test('TypographySection renders #typography, both typeface specimens, and 4 sizing rows', () => {
  const typo = fs.readFileSync(path.join(ROOT, 'src/components/TypographySection.astro'), 'utf8');
  assert.ok(typo.includes('id="typography"'));
  assert.ok(typo.includes('Rethink Sans Reg') && typo.includes('Hedvig Letters Serif'));
  assert.ok(typo.includes('SIZING_SPECS'));
});

test('ArtDirectionSection renders #art-direction and preserves exact Figma crop CSS', () => {
  const art = fs.readFileSync(path.join(ROOT, 'src/components/ArtDirectionSection.astro'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'src/styles/sections.css'), 'utf8');
  assert.ok(art.includes('id="art-direction"'));
  assert.ok(art.includes('ART_DIRECTION_ITEMS'));
  for (const val of ['105.41%', '-5.41%', '123.38%', '-14.07%', '151.08%', '-38.22%']) {
    assert.ok(css.includes(val), `Missing exact Art Direction crop value: ${val}`);
  }
});
