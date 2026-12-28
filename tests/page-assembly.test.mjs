import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = process.cwd();

test('npm run build succeeds and dist/index.html contains all sections in order with zero regressions', () => {
  execSync('npm run build', { cwd: ROOT, stdio: 'pipe' });
  const html = fs.readFileSync(path.join(ROOT, 'dist/index.html'), 'utf8');

  // Verify section order
  const markers = [
    'id="top"',
    'Brand Guidelines',
    'Contents',
    'id="brand-strategy"',
    'id="personality"',
    'id="logo"',
    'id="color"',
    'id="typography"',
    'id="art-direction"',
    'Back to the top',
    'All Rights Reserved',
  ];
  let lastIdx = -1;
  for (const m of markers) {
    const idx = html.indexOf(m);
    assert.ok(idx > lastIdx, `Missing or out-of-order marker: ${m}`);
    lastIdx = idx;
  }

  // Verify zero temporary Figma URLs in dist
  assert.doesNotMatch(html, /figma\.com\/api\/mcp\/asset/i);

  // Verify all referenced /assets/... files exist in dist/
  const assetRefs = [...html.matchAll(/["'](\/assets\/[^"']+)["']/g)].map((m) => m[1]);
  assert.ok(assetRefs.length >= 25, `Expected >=25 asset references, got ${assetRefs.length}`);
  for (const ref of new Set(assetRefs)) {
    const full = path.join(ROOT, 'dist', ref);
    assert.ok(fs.existsSync(full), `Missing built asset: ${ref}`);
    assert.ok(fs.statSync(full).size > 0, `Empty built asset: ${ref}`);
  }

  // Verify zero CSS animation/transition/smooth-scroll in built CSS
  const astroDir = path.join(ROOT, 'dist/_astro');
  if (fs.existsSync(astroDir)) {
    for (const file of fs.readdirSync(astroDir).filter((f) => f.endsWith('.css'))) {
      const css = fs.readFileSync(path.join(astroDir, file), 'utf8');
      assert.doesNotMatch(css, /@keyframes|\banimation\s*:|\btransition\s*:|scroll-behavior\s*:\s*smooth/i, `Found animation in ${file}`);
    }
  }
});
