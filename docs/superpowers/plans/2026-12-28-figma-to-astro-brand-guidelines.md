# Straightforward Brand Guidelines (Figma to Astro.js) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the Straightforward Brand Guidelines ("Redo") Figma design (`thYZVt4RQuzULlKzQF9aqs`) into a pixel-perfect, zero-animation static Astro.js site using vanilla CSS and npm.

**Architecture:** Single-page static Astro (`output: 'static'`) site with a two-column desktop shell (`250px` sticky sidebar + fluid main column with `1px solid rgba(0, 0, 0, 0.1)` section dividers), switching to an `88px` sticky top navigation bar on tablet (`768px–1279px`) and a `48px` top bar with an instant-toggle drawer on mobile (`< 768px`). All copy, color swatches, and asset paths live in a single typed data module (`src/data/brand.ts`), styled exclusively with vanilla CSS custom properties (`src/styles/tokens.css`, `global.css`, `navigation.css`, `sections.css`). All 26 Figma assets are downloaded locally into `public/assets/`.

**Tech Stack:** Astro `^7.5.2`, TypeScript (strict), Vanilla CSS, npm, Node built-in test runner (`node --test`).

**Spec:** Figma file `https://www.figma.com/design/thYZVt4RQuzULlKzQF9aqs/Untitled` — Page 1 (`0:1`): Styles (`2:36`), Navigation (`2:162`), Mobile nav (`2:204`), Link (`2:242`), Footer (`2:92`), Home Desktop (`2:251`, `1280px`), Tablet (`2:565`, `800px`), Mobile (`2:879`, `375px`).

## Global Constraints

- Project path: `C:\Users\it.cipta\Documents\madebyhawari\landing-page\straightforward-brand`
- Package manager: `npm` only; do not add Tailwind CSS, UI frameworks, or animation libraries.
- Output mode: static site (`output: 'static'` in `astro.config.mjs`).
- Zero animations: NO CSS `transition`, NO `@keyframes` / `animation`, NO `scroll-behavior: smooth`, NO JS motion. Hover states and mobile menu toggle switch instantaneously.
- Fonts: Google Fonts `Rethink Sans` (weights `400, 500, 600, 700`) and `Hedvig Letters Serif` (weight `400`).
- Breakpoints (matching Figma `1280px` / `800px` / `375px`): Desktop `>= 1280px`, Tablet `768px–1279px`, Mobile `<= 767px`.
- Asset rule: Download all 26 Figma assets locally into `public/assets/`; zero `figma.com/api/mcp/asset/` URLs allowed in `src/` or `dist/`. Preserve SVG root `width`/`height` attributes (`51.006×11.832`, `349.12×80.999`, `270×63.186`, `16×16`).
- Verbatim Figma copy: preserve exact Figma text including `"because tin business"`, `"Do not add gradients the logo"`, `"on clarit"`, `"White"` with `"Hex: #000000"`, `"Caption"` with `"Hex: #48749E"`, `"Deep Orange"` with `"Hex: #CD4900"` (fill `#F45F00`), `"Black"` with `"Hex: #000000"` (fill `#040404`), and Sizing Lorem ipsum.

## Review Focus

1. **Temporary Figma asset URL leak:** Leaving an expiring `figma.com/api/mcp/asset/...` URL breaks images after 7 days — pinned by Task 1 & Task 7 tests scanning `src/` and `dist/`.
2. **Accidental CSS animation or smooth scrolling:** Any `transition`, `animation`, `@keyframes`, or `scroll-behavior: smooth` violates the zero-animation requirement — pinned by Task 1 & Task 7 tests scanning `src/styles/` and `dist/`.
3. **Art Direction custom crop loss:** Cards 1, 3, and 4 use non-default Figma crops (`h: 105.41% top: -5.41%`, `w: 123.38% h: 125% left: -14.07% top: -11.51%`, `w: 143.72% h: 151.08% left: -38.22% top: -25.54%`); generic `object-fit: cover` shifts framing — pinned by Task 6 test.
4. **Collapsed or distorted SVGs:** Omitting explicit `width`/`height` on nav logo (`51.006×11.832`), footer logos (`349.12×80.999` / `270×63.186`), or incorrect-usage icons (`16×16`) causes layout shift — pinned by Tasks 2, 5, and 7 tests.
5. **Mobile nav drawer state desync:** Clicking a section link in mobile nav must close the drawer and reset `aria-expanded="false"` and button text `"Menu"` instantaneously — pinned by Task 2 test.

---

## File Structure

- `astro.config.mjs` — static output config (`output: 'static'`).
- `public/assets/brand/` — `redo-logo-nav.svg`, `redo-logo-footer-desktop.svg`, `redo-logo-footer-mobile.svg`.
- `public/assets/icons/` — `incorrect-usage-icon.svg`.
- `public/assets/images/` — 22 raster PNGs (`hero.png`, `strategy-ipad.png`, `personality-banner.png`, `logo-*.png`, `gradient-1..4.png`, `typography-specimen.png`, `art-1..4-*.png`).
- `src/data/brand.ts` — typed data & constants for navigation, TOC, all 6 sections, swatches, sizing specs, art direction cards, and footer links.
- `src/styles/tokens.css` — CSS custom properties for exact Figma colors, font families, type scale, radii, spacing, and dividers.
- `src/styles/global.css` — box-sizing reset, base typography, app-shell grid (`250px` sidebar + `1fr` main), zero-animation enforcement, responsive breakpoint rules.
- `src/styles/navigation.css` — Desktop sidebar, Tablet topbar, Mobile header + drawer, instant Link hover state (`#000000 -> #575757`, `#575757 -> #f45f00`).
- `src/styles/sections.css` — shared section frame (`border-left`, `border-top`, padding) and per-section pixel-exact layouts across Desktop/Tablet/Mobile.
- `src/layouts/Layout.astro` — HTML document shell, Google Fonts `<link>`, CSS imports, `<div id="top" class="app-shell">`.
- `src/components/Navigation.astro` — Desktop sidebar + Tablet topbar + Mobile header/drawer with tiny vanilla `<script>` toggle.
- `src/components/Hero.astro` — Full-bleed hero image (`540px` desktop/tablet, `262px` mobile).
- `src/components/IntroSection.astro` — `Brand Guidelines` H1 + 3-paragraph intro.
- `src/components/TableOfContents.astro` — `Contents` H2 + ordered anchor list `01`–`06`.
- `src/components/StrategySection.astro` — Section `01 Brand Strategy` (`#brand-strategy`).
- `src/components/PersonalitySection.astro` — Section `02 Personality` (`#personality`), banner, Tone & Voice, Sample Copy 4-column grid.
- `src/components/LogoSection.astro` — Section `03 Logo` (`#logo`), Primary Lockup, Clearspace, Secondary Lockups, Incorrect Usage 3×2 grid, Partnerships.
- `src/components/ColorSection.astro` — Section `04 Color` (`#color`), Primary 4-col swatches, Secondary 2×4 swatches, Gradient 2×2 grid.
- `src/components/TypographySection.astro` — Section `05 Typography` (`#typography`), inline accent callouts, 60px specimens, 4 Sizing blocks.
- `src/components/ArtDirectionSection.astro` — Section `06 Art Direction` (`#art-direction`), 2×2 photo grid with exact Figma crops.
- `src/components/Footer.astro` — Responsive footer (Desktop/Tablet/Mobile), `#top` link, legal bar.
- `src/pages/index.astro` — Page composition assembling Layout, Navigation, Hero, all sections, and Footer.
- `tests/*.test.mjs` — Node built-in tests verifying assets, tokens, zero-animation, and built `dist/index.html` markup.

---

### Task 1: Design Tokens, Static Config, Data Module & Local Figma Assets

**Files:**
- Modify: `astro.config.mjs`
- Create: `src/styles/tokens.css`
- Create: `src/styles/global.css`
- Create: `src/data/brand.ts`
- Create: `public/assets/brand/*`, `public/assets/icons/*`, `public/assets/images/*` (26 files)
- Test: `tests/assets-and-tokens.test.mjs`

**Interfaces:**
- Consumes: none
- Produces:
  - `src/styles/tokens.css` CSS variables: `--color-bg`, `--color-text-primary`, `--color-text-secondary`, `--color-text-muted`, `--color-accent`, `--color-divider`, `--color-swatch-*`, `--font-sans`, `--font-serif`
  - `src/data/brand.ts` exports: `NAV_ITEMS: NavItem[]`, `EXTERNAL_LINKS`, `TONE_ROWS: ToneRow[]`, `SAMPLE_COPY: SampleCopyItem[]`, `INCORRECT_USAGE: IncorrectUsageItem[]`, `PRIMARY_SWATCHES: ColorSwatch[]`, `SECONDARY_SWATCHES_ROW1: ColorSwatch[]`, `SECONDARY_SWATCHES_ROW2: ColorSwatch[]`, `GRADIENTS: GradientItem[]`, `SIZING_SPECS: SizingSpec[]`, `ART_DIRECTION_ITEMS: ArtDirectionItem[]`, `ASSETS`

- [ ] **Step 1: Write the failing test `tests/assets-and-tokens.test.mjs`**

```js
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/assets-and-tokens.test.mjs`
Expected: FAIL with missing assets and missing `src/styles/tokens.css`.

- [ ] **Step 3: Download all 26 Figma assets into `public/assets/` using `curl.exe -fsSL`**

Download each URL below to its target path (create directories first):
- `public/assets/brand/redo-logo-nav.svg` <- `https://www.figma.com/api/mcp/asset/26f88d16-8b84-4006-b60b-5c995bba1bd1/182fd5b74793eef1.svg`
- `public/assets/brand/redo-logo-footer-desktop.svg` <- `https://www.figma.com/api/mcp/asset/fc0e8311-698f-44fa-bce0-7e7bec97c48c/d3ca6b06e6cdc94e.svg`
- `public/assets/brand/redo-logo-footer-mobile.svg` <- `https://www.figma.com/api/mcp/asset/fc0e8311-698f-44fa-bce0-7e7bec97c48c/d24ec90a766255cd.svg`
- `public/assets/icons/incorrect-usage-icon.svg` <- `https://www.figma.com/api/mcp/asset/4d726714-0081-4ef7-b77b-52753b9316a1/c96b6b5341bd4674.svg`
- `public/assets/images/hero.png` <- `https://www.figma.com/api/mcp/asset/2dd0daba-76c5-49a4-8a95-a05d87f66862/97306cba76aa46d2.png`
- `public/assets/images/strategy-ipad.png` <- `https://www.figma.com/api/mcp/asset/a9c8a8de-ad90-47bf-84ed-1aa3ed5ae1da/3dba31db0d0238f8.png`
- `public/assets/images/personality-banner.png` <- `https://www.figma.com/api/mcp/asset/7af35a01-39d9-4f73-af37-ccf9cce9cc40/d217b883b21f81b6.png`
- `public/assets/images/logo-primary-lockup.png` <- `https://www.figma.com/api/mcp/asset/4d726714-0081-4ef7-b77b-52753b9316a1/6fb126d5d9b44588.png`
- `public/assets/images/logo-clearspace.png` <- `https://www.figma.com/api/mcp/asset/4d726714-0081-4ef7-b77b-52753b9316a1/ba185b880eb21436.png`
- `public/assets/images/logo-secondary-lockups.png` <- `https://www.figma.com/api/mcp/asset/4d726714-0081-4ef7-b77b-52753b9316a1/94e7f88ad50225ae.png`
- `public/assets/images/logo-incorrect-1-resize.png` <- `https://www.figma.com/api/mcp/asset/4d726714-0081-4ef7-b77b-52753b9316a1/9918d6a14a9aefa2.png`
- `public/assets/images/logo-incorrect-2-rotate.png` <- `https://www.figma.com/api/mcp/asset/4d726714-0081-4ef7-b77b-52753b9316a1/ac9938cd57eee69e.png`
- `public/assets/images/logo-incorrect-3-color.png` <- `https://www.figma.com/api/mcp/asset/4d726714-0081-4ef7-b77b-52753b9316a1/3f8e84f0e35b81de.png`
- `public/assets/images/logo-incorrect-4-outline.png` <- `https://www.figma.com/api/mcp/asset/4d726714-0081-4ef7-b77b-52753b9316a1/59f92cd4255b6a26.png`
- `public/assets/images/logo-incorrect-5-reverse.png` <- `https://www.figma.com/api/mcp/asset/4d726714-0081-4ef7-b77b-52753b9316a1/2ac158a40185e09b.png`
- `public/assets/images/logo-incorrect-6-gradient.png` <- `https://www.figma.com/api/mcp/asset/4d726714-0081-4ef7-b77b-52753b9316a1/5d3aceda1cecf4ad.png`
- `public/assets/images/logo-partnerships.png` <- `https://www.figma.com/api/mcp/asset/4d726714-0081-4ef7-b77b-52753b9316a1/5b35564222d9e157.png`
- `public/assets/images/gradient-1.png` <- `https://www.figma.com/api/mcp/asset/3fe9dda7-2bd9-43bb-b18e-2685d7a093a8/1c0774b27ead0768.png`
- `public/assets/images/gradient-2.png` <- `https://www.figma.com/api/mcp/asset/3fe9dda7-2bd9-43bb-b18e-2685d7a093a8/c4041dd286bd1f99.png`
- `public/assets/images/gradient-3.png` <- `https://www.figma.com/api/mcp/asset/3fe9dda7-2bd9-43bb-b18e-2685d7a093a8/c7f5c1866e5babfa.png`
- `public/assets/images/gradient-4.png` <- `https://www.figma.com/api/mcp/asset/3fe9dda7-2bd9-43bb-b18e-2685d7a093a8/62703962022a5058.png`
- `public/assets/images/typography-specimen.png` <- `https://www.figma.com/api/mcp/asset/d2e7e9a7-f1e5-4dce-9b6b-12d8134596e6/79708f943cb27a1a.png`
- `public/assets/images/art-1-clean-casual.png` <- `https://www.figma.com/api/mcp/asset/bf4d9e9a-9ed4-4f46-8ec7-d2bb5546e83c/4e3050473319f805.png`
- `public/assets/images/art-2-tech.png` <- `https://www.figma.com/api/mcp/asset/bf4d9e9a-9ed4-4f46-8ec7-d2bb5546e83c/80784a6ba319eb88.png`
- `public/assets/images/art-3-storytelling.png` <- `https://www.figma.com/api/mcp/asset/bf4d9e9a-9ed4-4f46-8ec7-d2bb5546e83c/2183fa98b904c52a.png`
- `public/assets/images/art-4-confidence.png` <- `https://www.figma.com/api/mcp/asset/bf4d9e9a-9ed4-4f46-8ec7-d2bb5546e83c/25f858edb8b702bd.png`

- [ ] **Step 4: Configure `astro.config.mjs` and create `src/styles/tokens.css`, `src/styles/global.css`, `src/data/brand.ts`**

- `astro.config.mjs`: set `export default defineConfig({ output: 'static' });`.
- `src/styles/tokens.css`: define `:root` tokens:
  - `--color-bg: #ffffff;`, `--color-text-primary: #000000;`, `--color-text-secondary: #575757;`, `--color-text-muted: #b1b1b1;`, `--color-accent: #f45f00;`, `--color-divider: rgba(0, 0, 0, 0.1);`
  - Swatch tokens: `--swatch-orange: #fa9819;`, `--swatch-blue-tint: #b6c9cf;`, `--swatch-white: #ffffff;`, `--swatch-baby-blue: #c6ebf7;`, `--swatch-navy: #1e3d59;`, `--swatch-blue: #48749e;`, `--swatch-sky-blue: #deeefe;`, `--swatch-off-blue: #e8ebef;`, `--swatch-deep-orange: #f45f00;`, `--swatch-black: #040404;`, `--swatch-dark-grey: #a3a3a3;`, `--swatch-grey: #e5e5e5;`
  - Fonts: `--font-sans: 'Rethink Sans', -apple-system, BlinkMacSystemFont, sans-serif;`, `--font-serif: 'Hedvig Letters Serif', Georgia, serif;`
  - Layout: `--sidebar-width: 250px;`, `--tablet-nav-height: 88px;`, `--mobile-nav-height: 48px;`
- `src/styles/global.css`:
  - `*, *::before, *::after { box-sizing: border-box; }`
  - `html { scroll-behavior: auto; }` and `body { margin: 0; background: var(--color-bg); color: var(--color-text-primary); font-family: var(--font-sans); font-weight: 500; -webkit-font-smoothing: antialiased; }`
  - `h1, h2, h3, p, ol, ul { margin: 0; padding: 0; }` and `ol, ul { list-style: none; }` and `a { color: inherit; text-decoration: none; }`
  - `.app-shell`: Desktop `display: grid; grid-template-columns: var(--sidebar-width) minmax(0, 1fr); align-items: start; width: 100%;` — Tablet/Mobile (`@media (max-width: 1279px)`): `display: block;`.
  - `.main-column`: `min-width: 0; width: 100%;`.
- `src/data/brand.ts`: export typed arrays and `ASSETS` map pointing strictly to `/assets/...` local paths, with all verbatim Figma copy and swatch definitions.

- [ ] **Step 5: Run test to verify it passes**

Run: `node --test tests/assets-and-tokens.test.mjs`
Expected: PASS (3/3 tests passing).

- [ ] **Step 6: Commit**

```bash
git add astro.config.mjs public/assets src/styles/tokens.css src/styles/global.css src/data/brand.ts tests/assets-and-tokens.test.mjs
git commit -m "feat: add design tokens, static config, brand data, and local Figma assets"
```

---

### Task 2: Base Layout & Responsive Navigation (Desktop Sidebar, Tablet Topbar, Mobile Drawer)

**Files:**
- Create: `src/layouts/Layout.astro`
- Create: `src/components/Navigation.astro`
- Create: `src/styles/navigation.css`
- Test: `tests/navigation.test.mjs`

**Interfaces:**
- Consumes: `src/styles/tokens.css`, `src/styles/global.css`, `NAV_ITEMS`, `EXTERNAL_LINKS`, `ASSETS` from `src/data/brand.ts`
- Produces:
  - `Layout.astro` props: `{ title?: string; description?: string }` with `<slot />` inside `<div id="top" class="app-shell">`
  - `Navigation.astro` (no props): renders Desktop sticky sidebar (`250px`), Tablet sticky topbar (`88px`), and Mobile sticky topbar (`48px`) + toggleable drawer (`aria-expanded`)

- [ ] **Step 1: Write the failing test `tests/navigation.test.mjs`**

```js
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/navigation.test.mjs`
Expected: FAIL with ENOENT for `src/layouts/Layout.astro`.

- [ ] **Step 3: Implement `src/layouts/Layout.astro`, `src/components/Navigation.astro`, and `src/styles/navigation.css`**

- `src/layouts/Layout.astro`:
  - `<head>` includes `<link rel="preconnect" href="https://fonts.googleapis.com" />`, `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />`, and `<link href="https://fonts.googleapis.com/css2?family=Hedvig+Letters+Serif:opsz@12&family=Rethink+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />`.
  - Imports `../styles/tokens.css`, `../styles/global.css`, `../styles/navigation.css`, `../styles/sections.css` (note: create empty stub or import in index/layout — create `src/styles/navigation.css` here and import `sections.css` once created in Task 3, or create minimal `sections.css` in Task 3). Better: import `tokens.css` & `global.css` in `Layout.astro`, and import `navigation.css` inside `Navigation.astro`!
- `src/components/Navigation.astro`:
  - **Desktop sidebar** (`.nav-desktop`, visible `>= 1280px`): `position: sticky; top: 0; width: 250px; background: #fff; display: flex; flex-direction: column; gap: 24px; padding-bottom: 30px;`.
    - Logo row: `padding: 30px 20px 30px 32px; border-bottom: 1px solid var(--color-divider);` with `<a href="#top"><img src={ASSETS.logoNav} alt="Redo company logo" width="51.006" height="11.832" /></a>`.
    - Contents list: `padding: 0 20px 30px 32px; border-bottom: 1px solid var(--color-divider); display: flex; flex-direction: column; gap: 10px;`. Each link renders `<span class="nav-label">{item.label}</span><span class="nav-num">{item.num}</span>` (`13px` `#000000` + `10px` `#575757`, `letter-spacing: -0.02em`, `line-height: 1.2`; on `:hover`, label turns `#575757` and num turns `#f45f00` instantaneously).
    - Contact block: `padding: 0 20px 0 32px;`, `Download Kit` and `Contact Us` (`15px`, `#575757`, `letter-spacing: -0.02em`, `line-height: 1.2`, `href="https://www.figma.com/sites" target="_blank" rel="noopener noreferrer"`).
  - **Tablet topbar** (`.nav-tablet`, visible `768px–1279px`): `position: sticky; top: 0; z-index: 20; width: 100%; background: #fff; border-bottom: 1px solid var(--color-divider); padding: 0 32px;`. Row 1 (`padding: 14px 0`, logo left + `Download Kit` / `Contact Us` `13px` `#575757` `gap: 12px` right); Row 2 (`padding: 14px 0; border-top: 1px solid var(--color-divider); justify-content: space-between` with the 6 links).
  - **Mobile nav** (`.nav-mobile`, visible `<= 767px`): `position: sticky; top: 0; z-index: 20; width: 100%; background: #fff; padding: 0 16px;`. Header bar (`padding: 16px 0`, logo left + `<button type="button" class="nav-mobile-toggle" aria-expanded="false" aria-controls="mobile-nav-drawer">Menu</button>` `13px` `#000000`). Drawer `#mobile-nav-drawer` (`hidden` by default): `padding-top: 24px; display: flex; flex-direction: column; gap: 24px;` (note `[hidden] { display: none !important; }`), 6 links (`13px` `#000000` + `10px` `#b1b1b1`), `1px` divider, `Download` (`15px` `#575757`), `Contact` (`15px` `#575757`), `1px` divider.
  - Inline `<script>`: toggles `hidden` on `#mobile-nav-drawer`, toggles `aria-expanded` & button text (`Menu` <-> `Close`), adds/removes `.is-open` border on mobile header, and closes drawer immediately when any `.nav-mobile-link` is clicked.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/navigation.test.mjs`
Expected: PASS (2/2 tests passing).

- [ ] **Step 5: Commit**

```bash
git add src/layouts/Layout.astro src/components/Navigation.astro src/styles/navigation.css tests/navigation.test.mjs
git commit -m "feat: add base Layout and responsive Desktop/Tablet/Mobile Navigation"
```

---

### Task 3: Hero, Intro & Table of Contents Sections

**Files:**
- Create: `src/styles/sections.css`
- Create: `src/components/Hero.astro`
- Create: `src/components/IntroSection.astro`
- Create: `src/components/TableOfContents.astro`
- Test: `tests/hero-intro-toc.test.mjs`

**Interfaces:**
- Consumes: `ASSETS`, `NAV_ITEMS` from `src/data/brand.ts`
- Produces:
  - `src/styles/sections.css`: shared `.section-frame`, `.section-header`, `.section-title`, `.section-num`, `.section-body` classes reused by Tasks 4–6
  - `Hero.astro`, `IntroSection.astro`, `TableOfContents.astro`

- [ ] **Step 1: Write the failing test `tests/hero-intro-toc.test.mjs`**

```js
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
  assert.ok(intro.includes('precision and clarity'));
  assert.ok(toc.includes('Contents') && toc.includes('<ol'));
  assert.ok(css.includes('height: 540px') && css.includes('height: 262px'));
  assert.doesNotMatch(css, /@keyframes|\banimation\s*:|\btransition\s*:/i);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/hero-intro-toc.test.mjs`
Expected: FAIL with ENOENT for `src/components/Hero.astro`.

- [ ] **Step 3: Implement `src/styles/sections.css`, `Hero.astro`, `IntroSection.astro`, `TableOfContents.astro`**

- `src/styles/sections.css`:
  - `.hero`: `position: relative; width: 100%; height: 540px; overflow: hidden;` (`height: 262px;` at `<= 767px`), `img { width: 100%; height: 100%; object-fit: cover; display: block; }`.
  - `.section-frame`: Desktop `border-left: 1px solid var(--color-divider); border-top: 1px solid var(--color-divider); padding: 32px 32px 120px 32px;` (`.intro-section` has no `border-top`). Tablet (`<= 1279px`): `border-left: none; padding: 32px 32px 80px 32px;`. Mobile (`<= 767px`): `padding: 32px 20px 80px 20px;`.
  - `.section-title`: Desktop `font-size: 60px; font-weight: 500; line-height: 1.1; letter-spacing: -0.01em; color: #000;`; Tablet `45px`; Mobile `30px`. `.section-num { color: var(--color-accent); }`.
  - `.section-body`: Desktop `font-size: 18px; font-weight: 500; line-height: 1.2; letter-spacing: -0.01em; color: var(--color-text-secondary);`; Tablet/Mobile `16px`. Paragraph spacing: blank paragraph spacing matches `1.2em` (`gap: 1.2em` or `p + p { margin-top: 1.2em; }`).
  - `.intro-grid`: Desktop `display: flex; gap: 32px; align-items: flex-start;`, title `width: 419px; flex-shrink: 0;` (Tablet `316px`; Mobile `flex-direction: column; width: 100%;`).
  - `.toc-section`: Desktop `display: flex; gap: 32px;`, both halves `flex: 1 0 0; min-width: 0;` (Mobile `flex-direction: column;`). Heading `Contents` and `<ol>` items: `font-size: 30px; font-weight: 500; line-height: 1.2; letter-spacing: -0.02em;`, list `gap: 10px`, number span `#575757`, label `#000000`, each item is an `<a href={`#${item.id}`}>`.
- Implement `Hero.astro`, `IntroSection.astro`, and `TableOfContents.astro` using exact Figma copy.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/hero-intro-toc.test.mjs`
Expected: PASS (1/1 test passing).

- [ ] **Step 5: Commit**

```bash
git add src/styles/sections.css src/components/Hero.astro src/components/IntroSection.astro src/components/TableOfContents.astro tests/hero-intro-toc.test.mjs
git commit -m "feat: add Hero, IntroSection, and TableOfContents components"
```

---

### Task 4: Section 01 (Brand Strategy) & Section 02 (Personality)

**Files:**
- Create: `src/components/StrategySection.astro`
- Create: `src/components/PersonalitySection.astro`
- Modify: `src/styles/sections.css`
- Test: `tests/strategy-personality.test.mjs`

**Interfaces:**
- Consumes: `ASSETS`, `TONE_ROWS`, `SAMPLE_COPY` from `src/data/brand.ts`; `.section-frame`, `.section-title`, `.section-num`, `.section-body` from `src/styles/sections.css`
- Produces: `StrategySection.astro` (`id="brand-strategy"`), `PersonalitySection.astro` (`id="personality"`)

- [ ] **Step 1: Write the failing test `tests/strategy-personality.test.mjs`**

```js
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/strategy-personality.test.mjs`
Expected: FAIL with ENOENT for `src/components/StrategySection.astro`.

- [ ] **Step 3: Implement `StrategySection.astro`, `PersonalitySection.astro`, and their CSS in `src/styles/sections.css`**

- `StrategySection.astro` (`<section id="brand-strategy" class="section-frame strategy-section">`):
  - Two equal columns (`flex: 1 0 0; gap: 32px;`, stacked on mobile). Left: `<h2 class="section-title strategy-title"><span class="section-num">01</span>{"  "}Brand Strategy</h2>` (`max-width: 299px` on desktop so it wraps identically to Figma's `132px` two-line heading). Right (`gap: 32px`): 2 intro paragraphs + `<div class="strategy-image">` (`aspect-ratio: 860 / 888; width: 100%;` with `object-fit: cover`) + 2 closing paragraphs.
- `PersonalitySection.astro` (`<section id="personality" aria-label="Section 2 out of 6" class="section-frame personality-section">`):
  - Vertical stack `gap: 30px`.
  - Header (`padding-bottom: 32px; display: flex; gap: 32px;`): left `02  Personality`, right intro paragraph.
  - Banner image: `aspect-ratio: 966 / 500; width: 100%;` (`alt="'precise, trustworthy, approachable, reliable'"`).
  - Tone & Voice block (`padding: 32px 0; display: flex; gap: 32px;`): left `<h3>Tone & Voice</h3>` (`22px`, `font-weight: 600`), right 3 rows (`gap: 40px`), each row has bold title (`15px`, `font-weight: 700`, `#000`) + `4px` gap + body (`18px` desktop / `16px` tablet-mobile, `#575757`).
  - Sample Copy block (`border-top: 1px solid var(--color-divider); padding: 32px 0; gap: 64px;`): `<h3>Sample Copy</h3>` + 4-column grid (`grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px;` on desktop, `repeat(2, minmax(0, 1fr))` on tablet, `1fr` on mobile). Each card: bold title (`15px`, `700`) + `20px` gap + body (`18px`/`16px`, `#575757`).

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/strategy-personality.test.mjs`
Expected: PASS (2/2 tests passing).

- [ ] **Step 5: Commit**

```bash
git add src/components/StrategySection.astro src/components/PersonalitySection.astro src/styles/sections.css tests/strategy-personality.test.mjs
git commit -m "feat: add Brand Strategy (01) and Personality (02) sections"
```

---

### Task 5: Section 03 (Logo) & Section 04 (Color)

**Files:**
- Create: `src/components/LogoSection.astro`
- Create: `src/components/ColorSection.astro`
- Modify: `src/styles/sections.css`
- Test: `tests/logo-color.test.mjs`

**Interfaces:**
- Consumes: `ASSETS`, `INCORRECT_USAGE`, `PRIMARY_SWATCHES`, `SECONDARY_SWATCHES_ROW1`, `SECONDARY_SWATCHES_ROW2`, `GRADIENTS` from `src/data/brand.ts`
- Produces: `LogoSection.astro` (`id="logo"`), `ColorSection.astro` (`id="color"`)

- [ ] **Step 1: Write the failing test `tests/logo-color.test.mjs`**

```js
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/logo-color.test.mjs`
Expected: FAIL with ENOENT for `src/components/LogoSection.astro`.

- [ ] **Step 3: Implement `LogoSection.astro`, `ColorSection.astro`, and their CSS in `src/styles/sections.css`**

- `LogoSection.astro` (`<section id="logo" class="section-frame logo-section">`):
  - Header (`gap: 32px`): left `03  Logo`, right 3 verbatim paragraphs.
  - Diagrams container (`gap: 64px`):
    - Diagram 1 (`padding-top: 40px; gap: 10px;`): `Primary Lockup` + `logo-primary-lockup.png` (`aspect-ratio: 966 / 500.09`).
    - Diagram 2 (`gap: 10px`): `Clearspace` + `logo-clearspace.png` (`aspect-ratio: 464 / 240`).
    - Diagram 3 (`gap: 10px`): `Secondary Lockups` + `logo-secondary-lockups.png` (`aspect-ratio: 966 / 500`).
    - Diagram 4 (`gap: 10px`): `Incorrect Usage` + 3-column × 2-row grid (`grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 16px; row-gap: 30px;` desktop/tablet, `1fr` mobile). Each card: image (`aspect-ratio: 464 / 240`) + `10px` gap + label row (`gap: 5px; align-items: center;`) with `<img src={ASSETS.incorrectIcon} alt="" width="16" height="16" />` + `13px` caption.
    - Diagram 5 (`gap: 10px`): `Partnerships` + `logo-partnerships.png` (`aspect-ratio: 464 / 240`).
- `ColorSection.astro` (`<section id="color" class="section-frame color-section">`):
  - Header (`gap: 32px`): left `04  Color`, right 2 paragraphs at `15px` (exact Figma size in Color section!).
  - Palettes container (`gap: 64px`):
    - `Primary Palette` (`padding-top: 40px; gap: 40px;`): 4-column swatch row (`grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px;` desktop/tablet, `1fr` centered `max-width: 311px` mobile). Each swatch: circular `aspect-ratio: 1 / 1; border-radius: 9999px;` (`border: 1px solid #000` on White swatch), `10px` gap, name + hex (`13px`, `gap: 4px`).
    - `Secondary Palette` (`gap: 20px`): two 4-column rows (`gap: 16px` cols, `20px` rows).
    - `Gradient Palette` (`padding: 0 32px;` on desktop, `0` on mobile; `gap: 20px`): 2×2 grid (`grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 32px; row-gap: 20px;` desktop/tablet, `1fr` mobile), each image `aspect-ratio: 435 / 292.48` + `10px` gap + `13px` label (`Gradient 1`..`Gradient 4`).

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/logo-color.test.mjs`
Expected: PASS (2/2 tests passing).

- [ ] **Step 5: Commit**

```bash
git add src/components/LogoSection.astro src/components/ColorSection.astro src/styles/sections.css tests/logo-color.test.mjs
git commit -m "feat: add Logo (03) and Color (04) sections"
```

---

### Task 6: Section 05 (Typography) & Section 06 (Art Direction)

**Files:**
- Create: `src/components/TypographySection.astro`
- Create: `src/components/ArtDirectionSection.astro`
- Modify: `src/styles/sections.css`
- Test: `tests/typography-art.test.mjs`

**Interfaces:**
- Consumes: `ASSETS`, `SIZING_SPECS`, `ART_DIRECTION_ITEMS` from `src/data/brand.ts`
- Produces: `TypographySection.astro` (`id="typography"`), `ArtDirectionSection.astro` (`id="art-direction"`)

- [ ] **Step 1: Write the failing test `tests/typography-art.test.mjs`**

```js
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/typography-art.test.mjs`
Expected: FAIL with ENOENT for `src/components/TypographySection.astro`.

- [ ] **Step 3: Implement `TypographySection.astro`, `ArtDirectionSection.astro`, and their CSS in `src/styles/sections.css`**

- `TypographySection.astro` (`<section id="typography" class="section-frame typography-section">`):
  - Header (`padding-bottom: 40px; gap: 32px;`): left `05  Typography`, right (`gap: 40px`): lead paragraph + `typography-specimen.png` (`aspect-ratio: 467 / 300;`) + 3 paragraphs with inline `<span class="type-callout">(Rethink Sans Reg)</span>` and `<span class="type-callout">(Hedvig Letters Serif)</span>` (`color: #f45f00; font-size: 15px;`).
  - Type styles wrapper (`padding: 0 32px;` desktop, `0` mobile; `gap: 100px` desktop, `40px` mobile):
    - Specimens (`gap: 40px`): `Primary Typeface` (`15px` / `13px` mobile) -> `Rethink Sans Reg` (`font-family: var(--font-sans); font-weight: 400; font-size: 60px; line-height: 1.3; letter-spacing: -0.02em;`, `41px` mobile); `Secondary Typeface` -> `Hedvig Letters Serif` (`font-family: var(--font-serif); font-weight: 400; font-size: 60px; line-height: 1.3; letter-spacing: -0.02em;`, `41px` mobile).
    - Sizing block: top header (`border-top: 1px solid var(--color-divider); padding: 32px 0; gap: 64px;`) with `<h3>Sizing</h3>` + Lorem ipsum paragraph; followed by 4 sizing rows (`padding: 30px 32px 30px 0;` desktop, `30px 0` mobile; inner `border-bottom: 1px solid var(--color-divider); padding-bottom: 10px; gap: 30px;`):
      1. `50px`, Rethink Sans 400, `line-height: 1.1`, `letter-spacing: -0.02em`, `max-width: 546px` — `Type Sizes > 72pt/px` | `100% Leading` | `-2% Tracking`
      2. `32px`, Rethink Sans 400, `line-height: 1.1`, `letter-spacing: -0.02em`, `max-width: 654px` — `Type Sizes 55–72pt/px` | `110% Leading` | `-2% Tracking`
      3. `20px`, Rethink Sans 400, `line-height: 1.2`, `letter-spacing: -0.01em`, `max-width: 505px` — `Type Sizes 24–55pt/px` | `120% Leading` | `-1% Tracking`
      4. `14px`, Hedvig Letters Serif 400, `line-height: 1.3`, `letter-spacing: 0`, `max-width: 517px` — `Type Sizes 0–24pt/px` | `130% Leading` | `0% Tracking`
- `ArtDirectionSection.astro` (`<section id="art-direction" class="section-frame art-section">`):
  - `padding: 0;` on section wrapper, `gap: 65px` (matches Figma's `Header` `pt: 20px px: 32px` and `Photo grid` `px: 32px`).
  - 2×2 grid (`grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 32px; row-gap: 40px;` desktop/tablet, `1fr` mobile).
  - Image box `aspect-ratio: 467 / 295.36; position: relative; overflow: hidden;` with exact crop classes:
    - `.art-crop-1`: `position: absolute; width: 100%; height: 105.41%; left: 0; top: -5.41%; max-width: none;`
    - `.art-crop-2`: `width: 100%; height: 100%; object-fit: cover; display: block;`
    - `.art-crop-3`: `position: absolute; width: 123.38%; height: 125%; left: -14.07%; top: -11.51%; max-width: none;`
    - `.art-crop-4`: `position: absolute; width: 143.72%; height: 151.08%; left: -38.22%; top: -25.54%; max-width: none;`
  - Caption (`13px`, `gap: 8px`): `#000000` title + `#575757` verbatim body.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/typography-art.test.mjs`
Expected: PASS (2/2 tests passing).

- [ ] **Step 5: Commit**

```bash
git add src/components/TypographySection.astro src/components/ArtDirectionSection.astro src/styles/sections.css tests/typography-art.test.mjs
git commit -m "feat: add Typography (05) and Art Direction (06) sections"
```

---

### Task 7: Footer, Page Assembly (`index.astro`) & Full Build Verification

**Files:**
- Create: `src/components/Footer.astro`
- Modify: `src/styles/sections.css`
- Modify: `src/pages/index.astro`
- Test: `tests/page-assembly.test.mjs`

**Interfaces:**
- Consumes: `Layout.astro`, `Navigation.astro`, `Hero.astro`, `IntroSection.astro`, `TableOfContents.astro`, `StrategySection.astro`, `PersonalitySection.astro`, `LogoSection.astro`, `ColorSection.astro`, `TypographySection.astro`, `ArtDirectionSection.astro`, `Footer.astro`, `ASSETS`
- Produces: complete static build in `dist/index.html`

- [ ] **Step 1: Write the failing test `tests/page-assembly.test.mjs`**

```js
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/page-assembly.test.mjs`
Expected: FAIL because `index.astro` still renders the default `<h1>Astro</h1>` template.

- [ ] **Step 3: Implement `Footer.astro`, footer styles in `src/styles/sections.css`, and assemble `src/pages/index.astro`**

- `Footer.astro`:
  - Outer `<footer class="site-footer">` (`padding: 128px 0 32px; display: flex; flex-direction: column; gap: 31px;`).
  - Top row (`.footer-top`): Desktop `display: flex; align-items: flex-end; gap: 59px; padding: 0 40px;` (Tablet: `flex-direction: column; align-items: flex-start; gap: 59px; padding: 0 40px;`; Mobile: `padding: 0 16px; gap: 59px;`).
    - Desktop/Tablet logo: `<img class="footer-logo-desktop" src={ASSETS.logoFooterDesktop} alt="Redo company logo" width="349.12" height="80.999" />`
    - Mobile logo (`<= 767px`): `<img class="footer-logo-mobile" src={ASSETS.logoFooterMobile} alt="Redo company logo" width="270" height="63.186" />`
    - Links group (`.footer-links`): Desktop/Tablet `display: flex; gap: 51px;`; Mobile `flex-direction: column; gap: 19px;`. Contains `Download Kit` (`15px`), `Contact Us` (`15px`), `<a href="#top" class="footer-top-link">Back to the top</a>` (`13px`).
  - Bottom legal row (`.footer-legal-bar`): `border-top: 1px solid var(--color-divider); padding: 40px 40px 20px;` (`40px 16px 20px` mobile), `font-size: 13px; letter-spacing: -0.01em; display: flex; justify-content: space-between; gap: 16px;`: left group `© Redo` (`font-weight: 600` tablet/mobile, `500` desktop), `Legal`, `Privacy` (`gap: 16px`); right `All Rights Reserved`.
- `src/pages/index.astro`: compose `<Layout title="Brand Guidelines — Redo">`, `<Navigation />`, `<main class="main-column">` containing `<Hero />`, `<IntroSection />`, `<TableOfContents />`, `<StrategySection />`, `<PersonalitySection />`, `<LogoSection />`, `<ColorSection />`, `<TypographySection />`, `<ArtDirectionSection />`, and `<Footer />` inside `</main>`.

- [ ] **Step 4: Run full test suite & production build to verify everything passes**

Run: `node --test tests/*.test.mjs`
Expected: PASS (all test files green, `npm run build` exits 0).

- [ ] **Step 5: Commit**

```bash
git add src/components/Footer.astro src/styles/sections.css src/pages/index.astro tests/page-assembly.test.mjs
git commit -m "feat: assemble Redo Brand Guidelines page with Footer and full build verification"
```
