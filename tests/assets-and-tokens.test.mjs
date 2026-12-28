import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const EXPECTED_ASSETS = [
  'public/assets/brand/redo-logo-nav.svg',
  'public/assets/brand/redo-logo-footer-desktop.svg',
  'public/assets/brand/redo-logo-footer-mobile.svg',
  'public/assets/icons/incorrect-usage-icon.svg',
  'public/assets/images/hero.png',
  'public/assets/images/strategy-ipad.png',
  'public/assets/images/personality-banner.png',
  'public/assets/images/logo-primary-lockup.png',
  'public/assets/images/logo-clearspace.png',
  'public/assets/images/logo-secondary-lockups.png',
  'public/assets/images/logo-incorrect-1-resize.png',
  'public/assets/images/logo-incorrect-2-rotate.png',
  'public/assets/images/logo-incorrect-3-color.png',
  'public/assets/images/logo-incorrect-4-outline.png',
  'public/assets/images/logo-incorrect-5-reverse.png',
  'public/assets/images/logo-incorrect-6-gradient.png',
  'public/assets/images/logo-partnerships.png',
  'public/assets/images/gradient-1.png',
  'public/assets/images/gradient-2.png',
  'public/assets/images/gradient-3.png',
  'public/assets/images/gradient-4.png',
  'public/assets/images/typography-specimen.png',
  'public/assets/images/art-1-clean-casual.png',
  'public/assets/images/art-2-tech.png',
  'public/assets/images/art-3-storytelling.png',
  'public/assets/images/art-4-confidence.png',
];

test('all 26 Figma assets exist locally and are non-empty', () => {
  for (const rel of EXPECTED_ASSETS) {
    const full = path.join(ROOT, rel);
    assert.ok(fs.existsSync(full), `Missing asset: ${rel}`);
    assert.ok(fs.statSync(full).size > 0, `Empty asset: ${rel}`);
  }
});

test('tokens.css defines core Figma tokens and global.css has zero animations', () => {
  const tokens = fs.readFileSync(path.join(ROOT, 'src/styles/tokens.css'), 'utf8');
  const globalCss = fs.readFileSync(path.join(ROOT, 'src/styles/global.css'), 'utf8');
  for (const needle of ['#000000', '#575757', '#f45f00', 'rgba(0, 0, 0, 0.1)', 'Rethink Sans', 'Hedvig Letters Serif']) {
    assert.ok(tokens.includes(needle), `Missing token value: ${needle}`);
  }
  const combined = `${tokens}\n${globalCss}`;
  assert.doesNotMatch(combined, /@keyframes|\banimation\s*:|\btransition\s*:|scroll-behavior\s*:\s*smooth/i);
});

test('brand.ts contains zero temporary figma.com asset URLs', () => {
  const data = fs.readFileSync(path.join(ROOT, 'src/data/brand.ts'), 'utf8');
  assert.doesNotMatch(data, /figma\.com\/api\/mcp\/asset/i);
});
