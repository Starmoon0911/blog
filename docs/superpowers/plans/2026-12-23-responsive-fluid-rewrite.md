# Responsive Fluid Rewrite Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the global canvas-scale unit (`--u`) on the blog homepage with a fluid responsive layout that is box-identical at 1920×1080 and ≤768 px, fluidly adaptive at 1024–1920 px, and gets a real single-column composition below 1024 px.

**Architecture:** Every `calc(N*var(--u))` is N design-px at 1920×1080 and is replaced by the viewport-relative expression its class evaluates to (spec "Calibration rule"). A disposable Playwright harness measures overflow and element boxes at fixed viewports. The 1920×1080 and ≤768 px boxes are a **fidelity invariant** preserved against the baseline captured in Task 1 — that is this project's test cycle, since no unit-test framework exists.

**Tech Stack:** Astro 5, Tailwind v4 (CSS-config, `@custom-variant`), `liquid-glass-react`, Playwright in the temp dir only (never a site dependency).

**Spec:** `docs/superpowers/specs/2026-12-23-responsive-fluid-rewrite-design.md` — read it before implementing; conversions come from it, this plan pins the values.

## Global Constraints

- Node `>=22.23.4`, pnpm, commands from repo root. Dev server `pnpm dev` (`localhost:4321`).
- No new site dependencies; nothing under the temp dir is committed.
- Tailwind config stays in `src/styles/global.css`; no JS config file.
- Allowed sizing mechanisms: `min()`, `clamp()`, `%`, `vw`, `dvh`, `em`, `aspect-*`. Forbidden: `calc()` for layout, `var(--u)` (final grep must return nothing), `transform: scale()` on sections.
- Box fidelity at 1920×1080 and at ≤768 px vs. baseline ≤ 1 px on every task. 768–1023 intentionally changes — the deliverable, not a regression.

**Temp dir used throughout:** `$T=/private/var/folders/1k/kr9209ts2m988_t84pg0f9vh0000gn/T/opencode/responsive-check`

## Review Focus

Failure modes the spec implies that no single task's build catches — each line is pinned by a test in the owning task:

1. **Wide-short desktop** (1920×900): content must fill width, only vertical rhythm compresses — a reasonable person expects no zoom-out. → Task 5/6: container width == innerWidth ±2 at 1920×900.
2. **Phone shapes off the test list**: mobile image uses the `min(vw,dvh)` identity rewrite; any box drift vs. baseline at 390×844/375×812 means the identity was broken. → Task 3: box diff ≤ 1 px vs. baseline at both mobile viewports.
3. **Exactly 1024 px**: `home-mobile` variant is `max-width:1023px`, so 1024 is desktop two-column. → Task 2/6: `getComputedStyle(#home).display === "grid"` at 1024×768.
4. **Rotated hero image corners**: container `overflow-clip` must keep the rotated image from extending the page. → Task 3/6: no page overflow at any viewport; image box inside column box (clipped corners are by design).
5. **Glass layer at fluid header sizes**: `.glass` must span the header inner width at every viewport (library keeps px constants; layout is ours). → Task 4: `.glass` width == `header` width ±2 at all viewports.

## File Structure

- Modify: `src/pages/index.astro`, `src/components/Hero.astro`, `src/components/Header.astro`, `src/components/GlassHeader.tsx`, `src/styles/global.css`
- Create (temp dir, not repo): `$T/check.mjs`, `$T/package.json`, `$T/baseline/`

---

### Task 1: Validation harness and baseline

**Files:**
- Create: `$T/package.json`, `$T/check.mjs`, `$T/baseline/` (screenshots + boxes.json)

**Interfaces:**
- Produces: `$T/check.mjs` — CLI: `node check.mjs --url URL --out DIR [--baseline DIR] [--viewport WxH]`. For each viewport of `{1920x1080, 1920x900, 1440x900, 1366x768, 1024x768, 1024x1366, 768x1024, 390x844, 375x812}`: load page (`waitUntil:"networkidle"`), `waitForSelector(".glass")`, wait 300 ms, then per viewport record `{overflow: scrollWidth > innerWidth+1, heroDisplay: getComputedStyle(#home).display, maxBoxDelta, boxes}` where `boxes` = bounding boxes of selectors `["header", "#home h1", "#home img[src='/images/winter.png']", "#home a:has(svg.lucide)", "blockquote", ".glass"]`, write `boxes.json` + `WxH.png` into `--out`, print a table. With `--baseline`, compute `maxBoxDelta` per viewport (worst-selector displacement in px). Exits nonzero when `--fail-on-overflow` is passed and any viewport has `overflow: true`.

- [ ] **Step 1: Init the harness dir**

```bash
mkdir -p "$T" && cd "$T" && npm init -y >/dev/null && npm i playwright && npx playwright install chromium
```

- [ ] **Step 2: Write `check.mjs` implementing the interface above** (selectors, viewport list, output format pinned there; implementation choices are yours).
- [ ] **Step 3: Start dev server and capture baseline** — `pnpm dev` (background), then:

```bash
node "$T/check.mjs" --url http://localhost:4321 --out "$T/baseline"
```

Expected: table with 9 rows; `overflow=false` everywhere (current build); baseline dirs contain PNGs + boxes.json. If the current build shows overflow anywhere, record it and note it (do not fix in this task).
- [ ] **Step 4: No repo change** — nothing to commit; leave the tree as-is.

---

### Task 2: Redefine the structural breakpoint

**Files:**
- Modify: `src/styles/global.css:39-44`

**Interfaces:**
- Consumes: Task 1 harness.
- Produces: `home-mobile` variant active at `max-width:1023px` (was 767px) — every `home-mobile:` utility in all four components now switches there too.

- [ ] **Step 1: Change the variant**, replacing the media query and its comment:

```css
/* Structural mobile composition from 1023px down; <768px must render as before. */
@custom-variant home-mobile {
  @media (max-width: 1023px) {
    @slot;
  }
}
```

- [ ] **Step 2: `pnpm build`** — Expected: success.
- [ ] **Step 3: Run harness** `node "$T/check.mjs" --url http://localhost:4321 --out "$T/task2" --baseline "$T/baseline"`.
  Expected: ≤1 px box deltas at 1920×1080, 1920×900, 390×844, 375×812 (variant inactive there, or branch content unchanged). 768×1024 and 1024×1366 will differ — stretched-phone rendering until Tasks 3/5; do not gate on them. At 1024×768 assert two-column (Review Focus 3): in check.mjs output `#home h1` box height should match the 1920 pattern, not the stacked one.
- [ ] **Step 4: Commit**

```bash
git add src/styles/global.css
git commit -m "Switch structural breakpoint from 767px to 1023px"
```

---

### Task 3: Convert `Hero.astro`

**Files:**
- Modify: `src/components/Hero.astro` (whole file)

**Interfaces:**
- Consumes: Task 2's `home-mobile` variant at ≤1023 px.
- Produces: hero fully `--u`-free. The page-root `--u` definition stays defined-but-unused until Task 5.

**Conversion table** (`→` = replace left with right; values follow the spec's calibration formulas, floors = `ceil(0.533*N)` at 1024 anchor):

| Current | New |
| --- | --- |
| grid `gap-[calc(110*var(--u))]` | `gap-[clamp(59px,5.73vw,110px)]` |
| grid `mt-[calc(118*var(--u))]` | `mt-[clamp(63px,10.93dvh,118px)]` |
| grid `ms-[calc(91*var(--u))]` | `ms-[clamp(49px,4.74vw,91px)]` |
| grid `me-[calc(35*var(--u))]` | `me-[clamp(19px,1.82vw,35px)]` |
| image wrapper `h-[calc(829*var(--u))]` | `aspect-[845/829]` (keep `overflow-clip`; add `home-mobile:aspect-auto` so the fixed mobile `h-[clamp(160px,25dvh,280px)]` wins) |
| image wrapper `home-mobile:[--u:min(0.1vw,0.03dvh)]` | delete (nested scale unit, spec identity rewrite) |
| blob blurs `blur-[calc(65*var(--u))]` | `blur-[clamp(40px,3.39vw,65px)]` (all blobs) |
| img `w-[calc(603*var(--u))]` | desktop `w-[71.36%] aspect-[603/778]`; add `home-mobile:w-[min(60.3vw,18.09dvh)] home-mobile:aspect-auto` |
| img `h-[calc(778*var(--u))]` | delete desktop (aspect governs); `home-mobile:h-[min(77.8vw,23.34dvh)]` |
| img `left-[calc(120.5*var(--u))]` | `left-[14.26%]`; `home-mobile:left-[min(12.05vw,3.61dvh)]` |
| img `top-[calc(-17.5*var(--u))]` | `top-[-2.11%]`; `home-mobile:top-[max(-1.75vw,-0.53dvh)]` |
| text col `pt-[calc(17*var(--u))]` | `pt-[clamp(10px,0.89vw,17px)]` |
| h1 `text-[clamp(3.75rem,calc(150*var(--u)),9.375rem)]` | `text-[clamp(3.75rem,7.81vw,9.375rem)]` |
| h1 `tracking-[calc(60*var(--u))]` | `tracking-[0.4em]` (60u/150u ratio) |
| p `max-w-[calc(593*var(--u))]` | `max-w-[clamp(317px,30.89vw,593px)]` |
| p `mt-[calc(19*var(--u))]` | `mt-[clamp(11px,0.99vw,19px)]` |
| p `text-[clamp(0.875rem,calc(24*var(--u)),1.5rem)]` | `text-[clamp(0.875rem,1.25vw,1.5rem)]` |
| CTA `gap-[calc(10*var(--u))]` / `mt-[calc(29*var(--u))]` | `gap-[clamp(6px,0.52vw,10px)]` / `mt-[clamp(16px,1.51vw,29px)]` |
| CTA `h-[calc(58*var(--u))]` | `h-[clamp(44px,3.02vw,58px)]` (keep `min-h-11`) |
| CTA `px-[calc(24*var(--u))]` / `rounded-[calc(20*var(--u))]` | `px-[clamp(13px,1.25vw,24px)]` / `rounded-[clamp(14px,1.04vw,20px)]` |
| CTA `text-[clamp(0.875rem,calc(24*var(--u)),1.5rem)]` | `text-[clamp(0.875rem,1.25vw,1.5rem)]` |
| CTA `ArrowRight size-[calc(32*var(--u))]` | `size-[clamp(18px,1.67vw,32px)]` (keep `min-w-5 min-h-5`) |
| blockquote `w-[calc(739*var(--u))]` | `w-[clamp(394px,38.49vw,739px)]` (keep `max-w-full`) |
| blockquote `mt-[calc(81*var(--u))]` `py-`/`px-[calc(...)]` | `mt-[clamp(44px,4.22vw,81px)]` `py-[clamp(10px,0.94vw,18px)]` `px-[clamp(12px,1.09vw,21px)]` |
| quote svgs `w-[calc(41.143*var(--u))] h-[calc(36*var(--u))]` | `w-[clamp(22px,2.14vw,41.14px)] h-auto` (all four corners; mobile `home-mobile:w-[22px]` then matches the clamp floor — may drop the override) |

`block-quote p` text clamps and every `home-mobile:` fixed-px override stay exactly as they are.

- [ ] **Step 1: Apply the table.** The `min(vw,dvh)` mobile values are the identity rewrite of `min(0.1vw,0.03dvh)*N` — check arithmetic by evaluating both formulas at 390×844.
- [ ] **Step 2: `pnpm build`** — Expected: success.
- [ ] **Step 3: Run harness** `node "$T/check.mjs" --url http://localhost:4321 --out "$T/task3" --baseline "$T/baseline"`.
  Expected: ≤1 px at 1920×1080, 1920×900 (mobile image and h1 blocks — Review Focus 2), 390×844, 375×812. No overflow anywhere (Review Focus 4).
- [ ] **Step 4: 1024×1366 image sanity** — image PNG shows the rotated photo inside the column, not stretching the page.
- [ ] **Step 5: Commit**

```bash
git add src/components/Hero.astro
git commit -m "Make hero layout fluid with viewport-relative sizing"
```

---

### Task 4: Convert `Header.astro` + `GlassHeader.tsx`

**Files:**
- Modify: `src/components/Header.astro`, `src/components/GlassHeader.tsx`

**Interfaces:**
- Consumes: Task 2's variant.
- Produces: header `--u`-free; `.glass` fills the fluid header width.

| Current | New |
| --- | --- |
| Header `h-[clamp(54px,calc(90*var(--u)),100px)]` (and the GlassHeader grid `min-h` twin) | `clamp(54px,4.69vw,100px)` in both files |
| Header `ms-[calc(65*var(--u))]` / `me-[calc(85*var(--u))]` | `ms-[clamp(35px,3.39vw,65px)]` / `me-[clamp(46px,4.43vw,85px)]` |
| grid `ps-[calc(38*var(--u))]` / `pe-[calc(49*var(--u))]` | `ps-[clamp(21px,1.98vw,38px)]` / `pe-[clamp(27px,2.55vw,49px)]` |
| wordmark `text-[clamp(2rem,calc(60*var(--u)),4rem)]` / `tracking-[calc(5*var(--u))]` | `text-[clamp(2rem,3.13vw,4rem)]` / `tracking-[0.0833em]` |
| nav `text-[clamp(0.875rem,calc(30*var(--u)),2rem)]` / `tracking-[calc(5*var(--u))]` | `text-[clamp(0.875rem,1.56vw,2rem)]` / `tracking-[0.1667em]` |
| nav `gap-[calc(20*var(--u))]` | `gap-[clamp(11px,1.04vw,20px)]` |
| social `gap-[calc(30*var(--u))]` / img `w-[clamp(18px,calc(30*var(--u)),32px)]` | `gap-[clamp(17px,1.56vw,30px)]` / `w-[clamp(18px,1.56vw,32px)]` |

LiquidGlass props (`cornerRadius={50}`, `blurAmount={0.16}`, …) unchanged.

- [ ] **Step 1: Apply both tables.**
- [ ] **Step 2: `pnpm build`** — Expected: success.
- [ ] **Step 3: Run harness** `--out "$T/task4" --baseline "$T/baseline"`.
  Expected: ≤1 px at 1920×1080, 1920×900, both mobiles; `.glass` width == `header` width ±2 at all 9 viewports (Review Focus 5).
- [ ] **Step 4: Commit**

```bash
git add src/components/Header.astro src/components/GlassHeader.tsx
git commit -m "Make header fluid"
```

---

### Task 5: Convert `index.astro` and delete the scale unit

**Files:**
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: Tasks 3–4 made every consumer `--u`-independent, so this task can delete both `--u` definitions without breaking anything.
- Produces: page fully fluid; no `--u` remains in `src/`.

| Current | New |
| --- | --- |
| `[--u:min(0.052083333vw,0.092592593dvh)]` (line 8) and `home-mobile:[--u:0.1vw]` (line 9) | delete both |
| container `w-[min(100%,calc(1920*var(--u)))]` + `home-mobile:w-full` | `w-full max-w-[1920px]` |
| container `pt-[calc(33*var(--u))]` | `pt-[clamp(18px,1.72vw,33px)]` (keep `home-mobile:pt-4`) |
| mask container `h-[calc(245*var(--u))]` | `h-[clamp(131px,22.69dvh,245px)]` |
| blob1 `top-[calc(-168*var(--u))]` / `h-[calc(200*var(--u))]` | `top-[clamp(-168px,-15.56dvh,-90px)]` / `h-[clamp(107px,18.52dvh,200px)]` |
| blob2 `top-[calc(-40*var(--u))]` / `h-[calc(130*var(--u))]` | `top-[clamp(-40px,-3.7dvh,-22px)]` / `h-[clamp(70px,12.04dvh,130px)]` |
| blob3 `top-[calc(35*var(--u))]` / `h-[calc(110*var(--u))]` | `top-[clamp(19px,3.24dvh,35px)]` / `h-[clamp(59px,10.19dvh,110px)]` |
| blob blur `blur-[calc(65*var(--u))]` | `blur-[clamp(40px,3.39vw,65px)]` (×3) |
| WINTER `top-[calc(269*var(--u))]` | `top-[clamp(144px,24.91dvh,269px)]` |
| WINTER `text-[length:calc(300*var(--u))]` / `tracking-[calc(75*var(--u))]` | `text-[clamp(160px,15.63vw,300px)]` / `tracking-[0.25em]` (keep `home-mobile:` px overrides) |
| WINTER `[-webkit-text-stroke:calc(5*var(--u))_rgb(255_255_255/5%)]` | `[-webkit-text-stroke:clamp(3px,0.26vw,5px)_rgb(255_255_255/5%)]` |

% positions, colors, `rotate-*`, focus-visible outlines, aria attributes: untouched.

- [ ] **Step 1: Apply the table, both `--u` definitions deleted.**
- [ ] **Step 2: Grep gate** — `grep -rn "var(--u)" src/` → Expected: empty output.
- [ ] **Step 3: `pnpm build`** — Expected: success.
- [ ] **Step 4: Run harness** `--out "$T/task5" --baseline "$T/baseline"`.
  Expected: ≤1 px at 1920×1080 and mobile viewports; at 1920×900 the container spans full width (±2 px — Review Focus 1, the fix for the zoom-out bug).
- [ ] **Step 5: Commit**

```bash
git add src/pages/index.astro
git commit -m "Remove canvas-scale unit from page shell"
```

---

### Task 6: Full validation and owner handoff

**Files:**
- No intended source changes — fixes only where checks fail.

**Interfaces:**
- Consumes: everything above; `$T/baseline` screenshots.

- [ ] **Step 1: `pnpm build && pnpm preview`** — serve the production build (default port 4321).
- [ ] **Step 2: Run harness against the built site** `--out "$T/final" --baseline "$T/baseline"`.
  Expected: `overflow=false` in all 9 rows; ≤1 px deltas at 1920×1080, 1920×900 (width check), 390×844, 375×812; 1024×768 reports `grid` two-column.
- [ ] **Step 3: Fidelity diff** — compare `final/1920x1080.png` and `final/375x812.png` against `baseline/`; only antialiasing-level differences.
- [ ] **Step 4: Owner sign-off set** — the screenshots of the derived bands (`768x1024.png`, `1024x1366.png`, `1440x900.png`, `1920x900.png`, `1366x768.png`) are listed for the owner with the overflow table, per spec "Owner-approval gate". Fix and re-run only what fails; commit fixes as `fix: adjust <value> for <viewport>`.
- [ ] **Step 5: Commit any leftover fixes** (may be a no-op).
