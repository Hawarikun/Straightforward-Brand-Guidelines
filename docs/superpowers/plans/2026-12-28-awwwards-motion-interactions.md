# Straightforward Brand Guidelines — Awwwards-Grade Motion & Interactions Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Layer editorial, accessible GSAP choreography, Lenis smooth scrolling, scroll-spy navigation, and tactile micro-interactions onto the static Straightforward Brand Guidelines Astro site (`straightforward-brand`) following the `build-awwwards-quality-sites` quality bar.

**Architecture:** Progressive-enhancement client module (`src/scripts/motion/`) initialized from `Layout.astro` only when `prefers-reduced-motion: reduce` is NOT active. Uses **GSAP + ScrollTrigger** for section-by-section choreography and **Lenis** as the sole smooth-scroll engine, paired with vanilla CSS (`src/styles/motion.css`) for hover, focus, tap, and drawer states. The static HTML first frame remains 100% readable and usable without JavaScript.

**Tech Stack:** Astro `^7.5.2`, TypeScript (strict), Vanilla CSS, `gsap`, `lenis`, npm, Node built-in test runner (`node --test`).

**Spec:**
- Base static layout plan: `docs/superpowers/plans/2026-12-28-figma-to-astro-brand-guidelines.md` (prerequisite Phase 1)
- Skill guidance: `build-awwwards-quality-sites`
- Figma prototype interactions (`thYZVt4RQuzULlKzQF9aqs`, nodes `2:1193` & `2:36`): Nav link hover (`2:243 -> 2:246`), Nav/TOC `SCROLL_TO` (`01`–`06`), Footer `Back to the top` (`#top`), Mobile nav `Menu` <-> `Close` (`2:205 <-> 2:212`).

## Art & Motion Direction

- **Selected Web-Design Skill:** `build-awwwards-quality-sites`
- **Visual & Motion Thesis:** Swiss-editorial financial precision for Redo ("rewind, correct, optimize"). High-damping, zero-bounce easing (`power3.out` / `cubic-bezier(0.22, 1, 0.36, 1)`), disciplined typography masks, and calm scroll cadence that reinforces clarity rather than competing with brand documentation.
- **Hero Focal Asset:** Full-bleed Redo brand hero (`hero.png`) paired with `Brand Guidelines` H1 word-by-word masked reveal and intro copy sequence while navigation stays immediately usable.
- **Smooth-Scroll Engine:** **Lenis** (`lenis`) — sole smooth-scroll engine (never install or initialize Locomotive Scroll). Connected to GSAP `ScrollTrigger.update` via `gsap.ticker`, refreshed after `document.fonts.ready`, destroyed cleanly on `pagehide`.
- **Three.js Decision:** **Omitted by design.** A clean Swiss-grid Brand Guidelines specification has no spatial/shader narrative need; adding a WebGL canvas would be ornamental noise.
- **Asset Provenance:** Uses the 26 local Figma assets downloaded in Phase 1 (`public/assets/`); no new uncredited stock, no model-drawn SVG illustrations.

## Global Constraints

- Prerequisite: Phase 1 static site (`docs/superpowers/plans/2026-12-28-figma-to-astro-brand-guidelines.md`) must be implemented first; this plan supersedes Phase 1's zero-animation constraint with reduced-motion-safe editorial motion.
- Package manager: `npm` only. Install ONLY `gsap` and `lenis` (`npm install gsap lenis`). Never install `locomotive-scroll` or `three`.
- `prefers-reduced-motion: reduce`: bypass Lenis initialization, bypass all ScrollTrigger scrubbed timelines, render final states immediately, and disable CSS transitions.
- No-JS & first-frame completeness: never hide content with `opacity: 0` in static CSS; initial hidden states are applied strictly by JS only when motion is active.
- Accessible split text: preserve the unsplit accessible name (`aria-label`) on any split heading, mark decorative split word spans `aria-hidden="true"`, and never split links or inline `<span class="section-num">` semantics.
- CSS owns hover, focus-visible, and tap states; GSAP ScrollTrigger owns scroll choreography — never let two systems animate the same property on the same element.

## Review Focus

1. **Invisible content when JS fails or is disabled:** Setting `opacity: 0` in static CSS breaks no-JS fallback — pinned by Task 1 & Task 5 tests checking `motion.css` and `dist/`.
2. **Duplicate smooth-scroll engines or leaked RAF/ScrollTriggers:** Installing both Lenis and Locomotive Scroll, or failing to call `lenis.destroy()` + `ScrollTrigger.killAll()` on `pagehide`, causes jank/leaks — pinned by Task 1 & Task 2 tests.
3. **Broken screen-reader announcements on split headings:** Splitting `<h2>` words without setting `aria-label` and `aria-hidden="true"` causes screen readers to spell fragments — pinned by Task 3 test.
4. **Sticky header overlap on anchor scroll:** Scrolling to `#brand-strategy`–`#art-direction` without offsetting `88px` (tablet) or `48px` (mobile) hides the section heading under the sticky nav — pinned by Task 2 test.
5. **Reduced-motion users still seeing scrubbed parallax or Lenis hijack:** Failing to short-circuit `initMotion()` when `matchMedia('(prefers-reduced-motion: reduce)').matches` violates accessibility — pinned by Task 2 & Task 4 tests.

---

## File Structure

- `package.json` — adds `gsap` and `lenis` dependencies.
- `src/styles/motion.css` — refined CSS hover/focus/active transitions, `:focus-visible` indicator (`#f45f00`), word-mask clip utility (`.word-mask`, `.word-inner`), swatch copy toast styling, and `@media (prefers-reduced-motion: reduce)` reset.
- `src/scripts/motion/smooth-scroll.ts` — Lenis initialization, GSAP ticker + `ScrollTrigger.update` bridge, responsive sticky-offset `scrollToTarget()`, and `destroySmoothScroll()`.
- `src/scripts/motion/scroll-spy.ts` — ScrollTrigger active-section tracking (`aria-current="location"` + `.is-active` class on Desktop/Tablet/Mobile nav links).
- `src/scripts/motion/split-heading.ts` — accessible word splitter (`splitHeadingWords`, `revertSplitHeadings`).
- `src/scripts/motion/hero.ts` — first-viewport composed GSAP intro sequence (`initHeroChoreography`).
- `src/scripts/motion/sections.ts` — section-by-section ScrollTrigger reveals + bounded Hero/Personality banner parallax (`initSectionChoreography`).
- `src/scripts/motion/swatch-copy.ts` — click-to-copy Hex interaction with `aria-live="polite"` feedback (`initSwatchCopy`).
- `src/scripts/motion/index.ts` — top-level orchestrator (`initMotion`, `destroyMotion`), reduced-motion guard, `document.fonts.ready` refresh, `pagehide` cleanup.
- `src/layouts/Layout.astro` — imports `motion.css` and initializes `src/scripts/motion/index.ts`.
- `src/components/Navigation.astro` — upgrades mobile drawer with `Escape` key close, focus return, and Lenis anchor routing.
- `src/components/ColorSection.astro` — adds interactive copy-hex button semantics + `aria-live="polite"` status region.
- `tests/motion-*.test.mjs` — Node built-in tests verifying dependencies, reduced-motion, split-text accessibility, cleanup, and production build.

---

### Task 1: Motion Dependencies (`gsap`, `lenis`), CSS Interaction States & Reduced-Motion Baseline

**Files:**
- Modify: `package.json` (via `npm install gsap lenis`)
- Create: `src/styles/motion.css`
- Modify: `src/layouts/Layout.astro`
- Test: `tests/motion-baseline.test.mjs`

**Interfaces:**
- Consumes: `src/styles/tokens.css`, `src/layouts/Layout.astro`
- Produces:
  - `src/styles/motion.css`: `.word-mask`, `.word-inner`, `.nav-link.is-active`, `.swatch-copy-btn`, `.swatch-feedback`, `:focus-visible`, `@media (prefers-reduced-motion: reduce)`

- [ ] **Step 1: Write the failing test `tests/motion-baseline.test.mjs`**

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

test('package.json includes gsap and lenis and excludes locomotive-scroll and three', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  assert.ok(deps.gsap, 'Missing gsap dependency');
  assert.ok(deps.lenis, 'Missing lenis dependency');
  assert.equal(deps['locomotive-scroll'], undefined, 'Must not install locomotive-scroll alongside lenis');
  assert.equal(deps.three, undefined, 'Three.js intentionally omitted');
});

test('motion.css defines focus-visible, reduced-motion bypass, and never hides static content at opacity 0', () => {
  const css = fs.readFileSync(path.join(ROOT, 'src/styles/motion.css'), 'utf8');
  assert.ok(css.includes(':focus-visible'));
  assert.ok(css.includes('prefers-reduced-motion: reduce'));
  assert.ok(css.includes('.word-mask') && css.includes('.word-inner'));
  assert.doesNotMatch(css, /\.section-frame\s*\{[^}]*opacity\s*:\s*0/i);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/motion-baseline.test.mjs`
Expected: FAIL with missing `gsap`/`lenis` and ENOENT for `src/styles/motion.css`.

- [ ] **Step 3: Install `gsap` and `lenis`, create `src/styles/motion.css`, import in `Layout.astro`**

Run: `npm install gsap lenis`

Create `src/styles/motion.css`:
- CSS transitions (`160ms cubic-bezier(0.22, 1, 0.36, 1)`) strictly for color/opacity/transform on `.nav-link`, `.toc-link`, `.footer-link`, `.swatch-circle`, and `.swatch-copy-btn` (never animating layout properties).
- `:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 3px; }`.
- Active scroll-spy state: `.nav-link.is-active .nav-num, .nav-link[aria-current="location"] .nav-num { color: var(--color-accent); }` and `.nav-link.is-active .nav-label { color: var(--color-text-secondary); }`.
- Word-split mask styles: `.word-mask { display: inline-block; overflow: hidden; vertical-align: top; }` and `.word-inner { display: inline-block; will-change: transform; }`.
- Swatch button subtle hover lift (`transform: scale(1.025)` on `@media (hover: hover)`) and `.swatch-feedback` pill (`font-size: 11px; color: var(--color-accent);`).
- `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition: none !important; animation: none !important; scroll-behavior: auto !important; } }`.
- Import `../styles/motion.css` in `src/layouts/Layout.astro`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/motion-baseline.test.mjs`
Expected: PASS (2/2 tests passing).

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json src/styles/motion.css src/layouts/Layout.astro tests/motion-baseline.test.mjs
git commit -m "feat: add gsap, lenis, and reduced-motion-safe interaction stylesheet"
```

---

### Task 2: Lenis Smooth-Scroll Engine, GSAP Ticker Bridge & Scroll-Spy

**Files:**
- Create: `src/scripts/motion/smooth-scroll.ts`
- Create: `src/scripts/motion/scroll-spy.ts`
- Test: `tests/smooth-scroll.test.mjs`

**Interfaces:**
- Consumes: `gsap`, `gsap/ScrollTrigger`, `lenis`
- Produces:
  - `getStickyOffset(viewportWidth: number): number` — returns `0` (`>= 1280`), `-88` (`768..1279`), `-48` (`< 768`)
  - `initSmoothScroll(): Lenis | null`
  - `scrollToTarget(selector: string): void`
  - `destroySmoothScroll(): void`
  - `initScrollSpy(): () => void`

- [ ] **Step 1: Write the failing test `tests/smooth-scroll.test.mjs`**

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

test('smooth-scroll.ts wires Lenis to ScrollTrigger, checks reduced motion, and cleans up', () => {
  const src = fs.readFileSync(path.join(ROOT, 'src/scripts/motion/smooth-scroll.ts'), 'utf8');
  assert.ok(src.includes('prefers-reduced-motion: reduce'));
  assert.ok(src.includes('ScrollTrigger.update'));
  assert.ok(src.includes('gsap.ticker.add'));
  assert.ok(src.includes('gsap.ticker.remove'));
  assert.ok(src.includes('lenis.destroy()'));
  assert.ok(src.includes('-88') && src.includes('-48'));
});

test('scroll-spy.ts updates aria-current="location" across nav links', () => {
  const src = fs.readFileSync(path.join(ROOT, 'src/scripts/motion/scroll-spy.ts'), 'utf8');
  assert.ok(src.includes('aria-current'));
  assert.ok(src.includes('location'));
  assert.ok(src.includes('ScrollTrigger.create'));
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/smooth-scroll.test.mjs`
Expected: FAIL with ENOENT for `src/scripts/motion/smooth-scroll.ts`.

- [ ] **Step 3: Implement `src/scripts/motion/smooth-scroll.ts` and `src/scripts/motion/scroll-spy.ts`**

- `smooth-scroll.ts`:
  - Export `getStickyOffset(width: number): number` (`width >= 1280 ? 0 : width >= 768 ? -88 : -48`).
  - `initSmoothScroll()`: return `null` immediately if `window.matchMedia('(prefers-reduced-motion: reduce)').matches`. Otherwise instantiate `new Lenis({ duration: 1.05, easing: (t) => 1 - Math.pow(1 - t, 3), smoothWheel: true })`, attach `lenis.on('scroll', ScrollTrigger.update)`, register ticker callback `(time: number) => lenis.raf(time * 1000)` via `gsap.ticker.add`, and set `gsap.ticker.lagSmoothing(0)`.
  - `scrollToTarget(selector: string)`: if Lenis active, call `lenis.scrollTo(selector, { offset: selector === '#top' ? 0 : getStickyOffset(window.innerWidth) })`; else call `document.querySelector(selector)?.scrollIntoView({ behavior: 'auto' })`.
  - Intercept click on internal anchor links `a[href^="#"]` and route through `scrollToTarget`.
  - `destroySmoothScroll()`: remove ticker callback, remove click listener, call `lenis.destroy()`, null reference.
- `scroll-spy.ts`:
  - `initScrollSpy()`: create `ScrollTrigger.create` for each `#brand-strategy`, `#personality`, `#logo`, `#color`, `#typography`, `#art-direction` (`start: 'top 45%'`, `end: 'bottom 45%'`). On `onEnter` / `onEnterBack`, set `aria-current="location"` and `.is-active` on matching `a[href="#<id>"]` links and clear from others. Return cleanup function killing those triggers.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/smooth-scroll.test.mjs`
Expected: PASS (2/2 tests passing).

- [ ] **Step 5: Commit**

```bash
git add src/scripts/motion/smooth-scroll.ts src/scripts/motion/scroll-spy.ts tests/smooth-scroll.test.mjs
git commit -m "feat: add Lenis smooth-scroll engine, GSAP ticker bridge, and ScrollTrigger scroll-spy"
```

---

### Task 3: Accessible Word-Split Helper & Hero / Intro First-Viewport Choreography

**Files:**
- Create: `src/scripts/motion/split-heading.ts`
- Create: `src/scripts/motion/hero.ts`
- Test: `tests/hero-motion.test.mjs`

**Interfaces:**
- Consumes: `gsap`
- Produces:
  - `splitHeadingWords(el: HTMLElement): HTMLElement[]` — splits text nodes into `.word-mask > .word-inner` (`aria-hidden="true"`), preserves `aria-label` on `el`, keeps `.section-num` intact, returns animated `.word-inner` array
  - `revertSplitHeadings(): void`
  - `initHeroChoreography(): gsap.core.Timeline | null`

- [ ] **Step 1: Write the failing test `tests/hero-motion.test.mjs`**

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

test('split-heading.ts preserves aria-label, sets aria-hidden on word wrappers, and supports revert', () => {
  const src = fs.readFileSync(path.join(ROOT, 'src/scripts/motion/split-heading.ts'), 'utf8');
  assert.ok(src.includes("setAttribute('aria-label'"));
  assert.ok(src.includes("setAttribute('aria-hidden', 'true')"));
  assert.ok(src.includes('revertSplitHeadings'));
  assert.ok(src.includes('word-mask') && src.includes('word-inner'));
});

test('hero.ts choreographs hero image, H1 words, and intro copy with power3.out', () => {
  const src = fs.readFileSync(path.join(ROOT, 'src/scripts/motion/hero.ts'), 'utf8');
  assert.ok(src.includes('splitHeadingWords'));
  assert.ok(src.includes('power3.out'));
  assert.ok(src.includes('.hero img'));
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/hero-motion.test.mjs`
Expected: FAIL with ENOENT for `src/scripts/motion/split-heading.ts`.

- [ ] **Step 3: Implement `src/scripts/motion/split-heading.ts` and `src/scripts/motion/hero.ts`**

- `split-heading.ts`:
  - Store original `innerHTML` in a `Map<HTMLElement, string>` so `revertSplitHeadings()` restores original DOM and removes added `aria-label` cleanly.
  - Only split direct text nodes (and preserve `<span class="section-num">` inside its own `.word-mask > .word-inner` wrapper without losing its class/color); skip elements containing `<a>` tags.
  - Set `el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim())` and `aria-hidden="true"` on each `.word-mask`.
- `hero.ts`:
  - `initHeroChoreography()`: returns `null` under reduced motion.
  - Runs a composed `gsap.timeline({ defaults: { ease: 'power3.out' } })`:
    1. `.hero img`: `from({ scale: 1.04, duration: 0.9 }, 0)`
    2. `.intro-section h1` via `splitHeadingWords`: `from({ yPercent: 105, duration: 0.65, stagger: 0.045 }, 0.08)`
    3. `.intro-section .section-body p`: `from({ y: 16, opacity: 0, duration: 0.55, stagger: 0.06 }, 0.22)`
  - Never blocks or hides `Navigation`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/hero-motion.test.mjs`
Expected: PASS (2/2 tests passing).

- [ ] **Step 5: Commit**

```bash
git add src/scripts/motion/split-heading.ts src/scripts/motion/hero.ts tests/hero-motion.test.mjs
git commit -m "feat: add accessible word-split helper and composed Hero/Intro GSAP sequence"
```

---

### Task 4: Section-by-Section ScrollTrigger Choreography & Motion Orchestrator

**Files:**
- Create: `src/scripts/motion/sections.ts`
- Create: `src/scripts/motion/index.ts`
- Modify: `src/layouts/Layout.astro`
- Test: `tests/section-motion.test.mjs`

**Interfaces:**
- Consumes: `initSmoothScroll`, `destroySmoothScroll`, `initScrollSpy`, `splitHeadingWords`, `revertSplitHeadings`, `initHeroChoreography`, `initSwatchCopy` (stubbed or wired in Task 5)
- Produces:
  - `initSectionChoreography(): () => void`
  - `initMotion(): void` / `destroyMotion(): void`

- [ ] **Step 1: Write the failing test `tests/section-motion.test.mjs`**

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

test('sections.ts choreographs TOC, all 6 sections, Footer, and bounded parallax', () => {
  const src = fs.readFileSync(path.join(ROOT, 'src/scripts/motion/sections.ts'), 'utf8');
  for (const id of ['#brand-strategy', '#personality', '#logo', '#color', '#typography', '#art-direction', '.toc-section', '.site-footer']) {
    assert.ok(src.includes(id), `Missing choreography target: ${id}`);
  }
  assert.ok(src.includes('once: true'));
  assert.ok(src.includes('scrub: true'));
});

test('motion/index.ts guards reduced-motion, refreshes on fonts.ready, and cleans up on pagehide', () => {
  const src = fs.readFileSync(path.join(ROOT, 'src/scripts/motion/index.ts'), 'utf8');
  assert.ok(src.includes('prefers-reduced-motion: reduce'));
  assert.ok(src.includes('document.fonts'));
  assert.ok(src.includes('ScrollTrigger.refresh'));
  assert.ok(src.includes('pagehide'));
  assert.ok(src.includes('destroyMotion'));
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/section-motion.test.mjs`
Expected: FAIL with ENOENT for `src/scripts/motion/sections.ts`.

- [ ] **Step 3: Implement `src/scripts/motion/sections.ts`, `src/scripts/motion/index.ts`, and wire `<script>` in `Layout.astro`**

- `sections.ts`:
  - Uses `gsap.context(() => { ... })` for clean teardown.
  - For `.toc-section`, `#brand-strategy`, `#personality`, `#logo`, `#color`, `#typography`, `#art-direction`, and `.site-footer`:
    - Reveal heading (`h2`) via `splitHeadingWords` (`yPercent: 105 -> 0`, `duration: 0.6`, `stagger: 0.04`, `ease: 'power3.out'`, `scrollTrigger: { trigger: section, start: 'top 84%', once: true }`).
    - Sequence supporting copy & media/grid items (`y: 18 -> 0`, `opacity: 0 -> 1`, `duration: 0.55`, `stagger: 0.055`, `clearProps: 'transform,opacity'`).
  - Bounded parallax scrub (`gsap.fromTo(img, { yPercent: -3 }, { yPercent: 3, ease: 'none', scrollTrigger: { trigger: wrapper, start: 'top bottom', end: 'bottom top', scrub: true } })`) on `.hero img` and `.personality-banner img` only.
  - Returns `() => ctx.revert()`.
- `index.ts`:
  - Registers `gsap.registerPlugin(ScrollTrigger)`.
  - If `window.matchMedia('(prefers-reduced-motion: reduce)').matches`, skip Lenis, Hero, and Section animations (still initialize non-motion UI utilities like swatch copy in Task 5).
  - Otherwise call `initSmoothScroll()`, `initHeroChoreography()`, `initSectionChoreography()`, `initScrollSpy()`.
  - After `document.fonts?.ready`, call `ScrollTrigger.refresh()`.
  - Attach `window.addEventListener('pagehide', destroyMotion)` which reverts GSAP contexts, reverts split headings, destroys ScrollSpy, and calls `destroySmoothScroll()`.
- Import `<script>import '../scripts/motion/index.ts';</script>` in `src/layouts/Layout.astro`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/section-motion.test.mjs`
Expected: PASS (2/2 tests passing).

- [ ] **Step 5: Commit**

```bash
git add src/scripts/motion/sections.ts src/scripts/motion/index.ts src/layouts/Layout.astro tests/section-motion.test.mjs
git commit -m "feat: add section-by-section ScrollTrigger choreography and motion lifecycle"
```

---

### Task 5: Interactive Color Swatch Copy, Mobile Drawer Polish & Full Build Verification

**Files:**
- Create: `src/scripts/motion/swatch-copy.ts`
- Modify: `src/scripts/motion/index.ts`
- Modify: `src/components/ColorSection.astro`
- Modify: `src/components/Navigation.astro`
- Test: `tests/motion-build.test.mjs`

**Interfaces:**
- Consumes: `scrollToTarget` from `src/scripts/motion/smooth-scroll.ts`
- Produces:
  - `initSwatchCopy(): () => void`
  - Verified production static bundle in `dist/`

- [ ] **Step 1: Write the failing test `tests/motion-build.test.mjs`**

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = process.cwd();

test('ColorSection exposes copyable hex buttons and aria-live status; Navigation handles Escape', () => {
  const color = fs.readFileSync(path.join(ROOT, 'src/components/ColorSection.astro'), 'utf8');
  const nav = fs.readFileSync(path.join(ROOT, 'src/components/Navigation.astro'), 'utf8');
  assert.ok(color.includes('data-copy-hex'));
  assert.ok(color.includes('aria-live="polite"'));
  assert.ok(nav.includes('Escape'));
});

test('npm run build succeeds with GSAP + Lenis bundled and complete static HTML fallback', () => {
  execSync('npm run build', { cwd: ROOT, stdio: 'pipe' });
  const html = fs.readFileSync(path.join(ROOT, 'dist/index.html'), 'utf8');
  assert.ok(html.includes('Brand Guidelines'));
  assert.ok(html.includes('id="brand-strategy"') && html.includes('id="art-direction"'));
  assert.doesNotMatch(html, /figma\.com\/api\/mcp\/asset/i);
  assert.doesNotMatch(html, /locomotive-scroll/i);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/motion-build.test.mjs`
Expected: FAIL because `data-copy-hex` and `Escape` handling are not yet implemented.

- [ ] **Step 3: Implement `swatch-copy.ts`, update `ColorSection.astro`, `Navigation.astro`, and `motion/index.ts`**

- `ColorSection.astro`: wrap each swatch card trigger as `<button type="button" class="swatch-copy-btn" data-copy-hex={swatch.hex}>` preserving exact visual layout, and add a single `<span class="sr-only" aria-live="polite" data-swatch-announcer></span>`.
- `src/scripts/motion/swatch-copy.ts`: on click, call `navigator.clipboard?.writeText(hex)` (graceful fallback if unavailable), update `.swatch-feedback` badge text to `Copied` for `1400ms`, and announce `Copied ${hex}` in `[data-swatch-announcer]`. Works even under `prefers-reduced-motion: reduce`.
- `src/scripts/motion/index.ts`: call `initSwatchCopy()` unconditionally (both normal and reduced motion) and clean up in `destroyMotion()`.
- `Navigation.astro`: add `keydown` listener for `Escape` to close `#mobile-nav-drawer` and restore focus to `.nav-mobile-toggle`.

- [ ] **Step 4: Run full motion test suite and production build**

Run: `node --test tests/motion-*.test.mjs tests/smooth-scroll.test.mjs tests/hero-motion.test.mjs tests/section-motion.test.mjs`
Expected: PASS (all motion & build tests green).

- [ ] **Step 5: Commit**

```bash
git add src/scripts/motion/swatch-copy.ts src/scripts/motion/index.ts src/components/ColorSection.astro src/components/Navigation.astro tests/motion-build.test.mjs
git commit -m "feat: add interactive color swatch copy, mobile drawer Escape handling, and build verification"
```
