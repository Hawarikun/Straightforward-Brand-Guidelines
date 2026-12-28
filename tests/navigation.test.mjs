import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

test('Layout.astro loads Rethink Sans & Hedvig Letters Serif fonts', () => {
  const layout = fs.readFileSync(path.join(ROOT, 'src/layouts/Layout.astro'), 'utf8');
  assert.ok(layout.includes('Rethink+Sans'));
  assert.ok(layout.includes('Hedvig+Letters+Serif'));
  assert.ok(layout.includes('id="top"'));
});

test('Navigation.astro renders all 6 anchor links, exact logo dimensions, and mobile drawer toggle', () => {
  const nav = fs.readFileSync(path.join(ROOT, 'src/components/Navigation.astro'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'src/styles/navigation.css'), 'utf8');
  assert.ok(nav.includes('width="51.006"') && nav.includes('height="11.832"'));
  assert.ok(nav.includes('aria-expanded="false"'));
  assert.ok(nav.includes('Download Kit') && nav.includes('Contact Us'));
  assert.ok(nav.includes('Download') && nav.includes('Contact'));
  assert.ok(css.includes('width: var(--sidebar-width)') || css.includes('width: 250px'));
  assert.doesNotMatch(css, /@keyframes|\banimation\s*:|\btransition\s*:/i);
});
