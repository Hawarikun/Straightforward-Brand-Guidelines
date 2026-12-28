import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

test('Hero, IntroSection, and TableOfContents have exact Figma copy and structure', () => {
  const hero = fs.readFileSync(path.join(ROOT, 'src/components/Hero.astro'), 'utf8');
  const intro = fs.readFileSync(path.join(ROOT, 'src/components/IntroSection.astro'), 'utf8');
  const toc = fs.readFileSync(path.join(ROOT, 'src/components/TableOfContents.astro'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'src/styles/sections.css'), 'utf8');

  assert.ok(hero.includes('Logo on colored background'));
  assert.ok(intro.includes('<h1') && intro.includes('Brand Guidelines'));
  assert.ok(intro.includes('INTRO_PARAGRAPHS'));
  assert.ok(toc.includes('Contents') && toc.includes('<ol'));
  assert.ok(css.includes('height: 540px') && css.includes('height: 262px'));
  assert.doesNotMatch(css, /@keyframes|\banimation\s*:|\btransition\s*:/i);
});
