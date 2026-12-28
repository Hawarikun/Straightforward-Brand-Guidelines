import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

test('LogoSection renders #logo, 5 diagram headings, and 16x16 incorrect usage icon', () => {
  const logo = fs.readFileSync(path.join(ROOT, 'src/components/LogoSection.astro'), 'utf8');
  for (const heading of ['Primary Lockup', 'Clearspace', 'Secondary Lockups', 'Incorrect Usage', 'Partnerships']) {
    assert.ok(logo.includes(heading), `Missing heading: ${heading}`);
  }
  assert.ok(logo.includes('id="logo"'));
  assert.ok(logo.includes('width="16"') && logo.includes('height="16"'));
});

test('ColorSection renders #color, Primary/Secondary/Gradient palettes with circular swatches', () => {
  const color = fs.readFileSync(path.join(ROOT, 'src/components/ColorSection.astro'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'src/styles/sections.css'), 'utf8');
  for (const heading of ['Primary Palette', 'Secondary Palette', 'Gradient Palette']) {
    assert.ok(color.includes(heading), `Missing heading: ${heading}`);
  }
  assert.ok(color.includes('id="color"'));
  assert.ok(css.includes('border-radius: 9999px') || css.includes('border-radius: 50%'));
});
