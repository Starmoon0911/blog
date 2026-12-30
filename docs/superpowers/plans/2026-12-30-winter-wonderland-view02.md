# Winter Wonderland (View 02) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn View 02 (`Beyond`) into a layered winter environment: SVG frost boundary creeping into the hero, giant scroll-linked snowflakes, grounded snowmen, and snow caps resting on two bento cards, with CSS-only scroll motion.

**Architecture:** All new decoration is server-rendered Astro SVG components plus one React-side `SnowCap` element, animated exclusively with CSS `view-timeline` inside the `@supports ((animation-timeline: view()))` guard already used by `Beyond.astro`, so unsupported browsers and `prefers-reduced-motion` users see a complete static scene. No new dependencies, no JS observers.

**Tech Stack:** Astro, Tailwind v4 utilities, inline SVG, CSS `view-timeline`.

**Spec:** `docs/superpowers/specs/2026-12-30-winter-wonderland-view02-design.md` — read it before implementing; every task argues from it.

## Global Constraints

- Astro + Tailwind v4; TypeScript; two-space indent; match surrounding file style. No new dependencies. Node >= 22.23.4, pnpm.
- There is no test framework in this repo. Verification = `pnpm build` (must pass, no console errors) plus the visual checks listed in each task and `Task 5` validation, done in `pnpm dev`. Do not claim a check you did not run.
- All new nodes are decorative: `aria-hidden="true"` and `pointer-events: none` on every layer wrapper.
- Every scroll/timeline animation lives inside `@supports ((animation-timeline: view()) and (animation-range: entry))` + `@media (prefers-reduced-motion: no-preference)`. Time-based float keyframes get their own `prefers-reduced-motion: reduce` off-switch. Static end-state must be visually complete.
- No horizontal overflow at any viewport (`overflow-clip` on `.beyond` stays).
- Ink colors and card surfaces stay: text remains `#102431`-class on the pale section (contrast unchanged).

## Review Focus

- Unsupported browsers / reduced motion: static state shows frost fully revealed, flakes upright, snowmen grounded, no half-revealed seam (spec "Reduced motion").
- Horizontal overflow: every bleed layer (frost band, flake, snowman, bank) must be clipped or inset at 390px, 820px, 1280px, 1920px.
- Text collision: at each breakpoint no flake/snowman/bank overlaps `#beyond-title`, the lede, or card copy; check mid-scroll positions too.
- Rest-state seam: with the section not yet scrolled into view, the old `rounded-t-*` seam must be covered by the frost band; no straight white line over `#131313`.
- Stacking: frost band must sit above the hero's dark background but below hero text/watermark, and must not cover the sticky header; bento content stays above all decoration (`z-[2]` wrapper).

---

### Task 1: Giant snowflakes layer

**Files:**
- Create: `src/components/GiantSnowflakes.astro`
- Modify: `src/components/Beyond.astro` (insert layer before content wrapper; add its keyframes/timeline rules)

**Interfaces:**
- Consumes: nothing from earlier tasks.
- Produces: `<div class="snow-flakes">` with three children `[data-snowflake="one|two|three"]`, `view-timeline: --beyond-view` animations keyed `snowflake-<name>`; z-index 0 under `.beyond`'s `z-[2]` content wrapper.

- [ ] **Step 1: Create `src/components/GiantSnowflakes.astro`**

Structure it as:

```astro
<div class="snow-flakes" aria-hidden="true">
  <svg data-snowflake="one" ...>…</svg>
  <svg data-snowflake="two" ...>…</svg>
  <svg data-snowflake="three" ...>…</svg>
</div>
```

Authoring rules (decide path geometry freely, respect these values):
- Each flake a 6-fold symmetric SVG on a `0 0 120 120` viewBox, center `60 60`, built as one arm duplicated 6× with `<use rotate>`. The three flakes differ: arm style (plates vs needles vs forked), arm count accents (some with small in-between needles), and inner hexagon ring presence.
- Container: `position: absolute; inset: 0; pointer-events: none; z-index: 0;`.
- Sizes/positions at `lg+`: one `clamp(180px,14vw,260px)` top-left `top:[6%] left:[2%]`, one `clamp(260px,20vw,380px)` mid-right `top:[38%] right:[-6%]`, one `clamp(300px,22vw,420px)` bottom-left `bottom:[-8%] left:[-4%]`. Fills alternate `#ffffff` / `#bfe6f7`; opacities `0.05 / 0.08 / 0.13`; blurs `1.5px / 2px / 3px` via `filter`.
- Below `lg`: hide `three`, scale the other two by ~0.7. Below `sm`: only two at 0.6 size. Use Tailwind responsive classes on the svg elements, geometry in attributes, CSS only for animation.

- [ ] **Step 2: Wire into `Beyond.astro`**

Import and render `<GiantSnowflakes />` directly inside the `<section>` before the orbs or right after them (same stacking tier, behind content). Its `view-timeline` animations (names `snowflake-one|two|three`): rotate `0 → 80deg`, `0 → -110deg`, `0 → 60deg` plus 3-6% `translate3d` drift over `--beyond-view`, inside the existing `@supports`+reduced-motion guard, mirroring the `.beyond-orb` rule shape (`--beyond-timeline: --beyond-view`).

- [ ] **Step 3: Verify**

`pnpm build` passes. In `pnpm dev`, scroll into View 02: three translucent flakes visible behind cards, rotating subtly, none overlapping `#beyond-title` text at 1280+; at 820px only two; no scrollbar appears at 390px.

- [ ] **Step 4: Commit**

`git add src/components/GiantSnowflakes.astro src/components/Beyond.astro && git commit -m "Add giant snowflake layer to View 02"`

---

### Task 2: Frost boundary transition

**Files:**
- Create: `src/components/FrostEdge.astro`
- Modify: `src/components/Beyond.astro` (remove `rounded-t-[30px] sm:rounded-t-[44px] lg:rounded-t-[64px]`, keep `-mt` values; mount `<FrostEdge />` as first child of `<section>`; add keyframes)

**Interfaces:**
- Consumes: `--beyond-view` (defined by `.beyond` in `Beyond.astro`).
- Produces: `<div class="frost-edge" aria-hidden="true">` containing `[data-frost-back]` and `[data-frost-front]` bands, each an SVG; animation names `frost-reveal` and `frost-drift`.

- [ ] **Step 1: Create `src/components/FrostEdge.astro`**

Layout: `position: absolute; top: calc(-1 * clamp(120px, 13vw, 240px)); left: 0; width: 100%; height: calc(100% + clamp(120px, 13vw, 240px))` is NOT the shape — use a band anchored to the section's top edge: `position: absolute; bottom: 100%; left: 0; width: 100%; height: clamp(140px, 14vw, 260px)` so it sits above the section over the hero, plus the section's own white fill continues under it. Both SVGs `viewBox="0 0 1440 260" preserveAspectRatio="none"`, `width: 100%; height: 100%`, absolutely stacked.

Path authoring rules:
- Back band: rolling lobes (amplitude ≤ 26px) with a translucent `#cfeaf8` fill at 0.5 opacity, and a 1px-ish rim highlight `#e8f6ff` along the edge; fill covers downward to the bottom of the viewBox.
- Front band: whiter (`#f6fbff`, opacity 0.94) irregular edge with 5-9 icicle spikes of varied depth (12-40px, asymmetric) below the lobes, and 10-16 small detached crystal shards (tiny rotated hexagons, `#ffffff`, opacity 0.5-0.9) scattered above the edge. Keep all spikes/shards within the top 120px so stretching stays safe.

- [ ] **Step 2: Wire scroll reveal in `Beyond.astro` style block**

- `.frost-edge` gets `pointer-events: none; z-index: 1;` (above hero background, below header: header is a different stacking context in `index.astro`, verify visually).
- Inside the existing `@supports`+no-preference guard: `.frost-edge { animation: frost-reveal linear both; animation-timeline: view(); animation-range: entry 0% entry 55%; }` where `frost-reveal` animates `clip-path: inset(0 0 100% 0)` → `inset(0 0 0 0)` plus `translate3d(0, 16px, 0)` → none. (Use `clip-path`, not mask gradient: the band already straddles the hero, and clip reveals it bottom-up cleanly.)
- `[data-frost-back]` gets a slower `frost-drift` (`translate3d(0, -14px, 0)` → `0` over `--beyond-view`); front band drift is `translate3d(0, -8px, 0)` → `0`, same timeline.
- End-state (no timeline support / reduced motion): fully revealed band at rest position.

- [ ] **Step 3: Seam cleanup**

Delete the three `rounded-t-*` classes from `.beyond`. Keep the negative margin utilities. If any sliver of straight edge shows where band height is thinnest (narrow viewports), increase band `height` clamp minimum until covered — the band, not `overflow-clip`, is responsible for covering the seam.

- [ ] **Step 4: Verify**

`pnpm build` passes. In `pnpm dev`: at 1920/1280/820/390 the hero/View-02 boundary shows only the irregular frost edge (no straight line at rest, no double seam while scrolling); frost reaches full coverage by ~55% of section entry; header unchanged and clickable.

- [ ] **Step 5: Commit**

`git add src/components/FrostEdge.astro src/components/Beyond.astro && git commit -m "Add scroll-linked frost boundary between hero and View 02"`

---

### Task 3: Snow bank and snowmen

**Files:**
- Create: `src/components/Snowbank.astro`
- Create: `src/components/Snowman.astro`
- Modify: `src/components/Beyond.astro` (mount bank at section bottom + one at the frost seam; place two snowmen; add float keyframes)

**Interfaces:**
- Consumes: `--beyond-view` for the tiny snowman rotation.
- Produces: `<Snowbank position="top|bottom" />`; `<Snowman variant="left|right" class="…" />`.

- [ ] **Step 1: Create `src/components/Snowbank.astro`**

Props (Astro): `position: "top" | "bottom"`. One SVG `viewBox="0 0 1440 90" preserveAspectRatio="none"`, hand-authored irregular lumps; `position: absolute; left: 0; width: 100%; height: clamp(56px, 6vw, 90px); pointer-events: none; z-index: 0`. `top` variant sits at `top: 0` of the section (fuses under the frost band); `bottom` variant sits at `bottom: 0`. Fill `#ffffff`, opacity 0.85, with a faint underside `#bcdcec` shadow path.

- [ ] **Step 2: Create `src/components/Snowman.astro`**

Props: `variant: "left" | "right"`, optional `class`. Inline SVG, `viewBox="0 0 120 140"`, `width: clamp(70px, 6vw, 110px)`, `height: auto`:
- three stacked ellipses with slight squash (largest at bottom), fill `#ffffff`, outline-free, two faint `#cfe6f2` side shadows for volume;
- three dot eyes/mouth? eyes only + coal mouth dots, `#102431` (keeps brand ink); twig arms two-stroke `#7c5a49`; scarf: one path `#1f6787` (ties to section accent — write this as the identity motif touch, antislop R-31);
- grounding ellipse `#2c4a5c` opacity 0.12 under the base, plus 3-4 lump shapes fusing the base into the snow the figure stands on.
- `variant="left"` faces right (arms mirrored), `variant="right"` faces left.
- Wrapper class comes from the consumer; component root is `aria-hidden` svg inside a `div class="snowman ${class}"` with `position: absolute; pointer-events: none; z-index: 1`.

- [ ] **Step 3: Mount in `Beyond.astro`**

- Add both bank variants (top already under the frost band; bottom at section foot).
- Snowman left: `left: clamp(8px, 1.5vw, 28px)`, `top: 34%` of `.beyond`; snowman right: `right: clamp(8px, 1.5vw, 28px)`, `bottom: 12%`. Both must sit on visible snow: if they fall where no bank exists, extend the nearest bank or add a small local mound SVG (same lump style) — no snowman may float above dark background; at `lg+` content has `px-10`+ margin, so verify they are outside the text column at 1024/1280/1560+.
- Float: `@keyframes snowman-float { 50% { translate: 0 -4px } }`, 8s / 9.5s ease-in-out infinite, per-variant rotation via a scroll timeline ±1.5deg inside the guard. Reduced motion: no float, no rotation, static.
- Responsive: right snowman `hidden lg:block`; left snowman shrinks below `lg` (`size ~70%`) and is `hidden` below `sm`. Re-check text collision at 390 (left snowman hidden) and 820.

- [ ] **Step 4: Verify**

`pnpm build` passes. In `pnpm dev`: snowmen grounded on snow at both edges at 1280/1560; gentle float loop visible; they do not touch card text; below `lg` only the left one remains; banks read as one continuous snow line at the section top and bottom.

- [ ] **Step 5: Commit**

`git add src/components/Snowbank.astro src/components/Snowman.astro src/components/Beyond.astro && git commit -m "Ground snowmen and snow banks on View 02"`

---

### Task 4: Snow caps on two bento cards

**Files:**
- Modify: `src/components/BeyondBento.tsx` (add `relative` to Reveal wrappers for cards 1 and 6; render `SnowCap` inside each; define `function SnowCap({ variant }: { variant: "left" | "right" })` in the same file)

**Interfaces:**
- Consumes: nothing.
- Produces: snow caps rendered server-side (they are pure SVG spans inside `BlurFade` wrappers); no new props on `MagicCard`/`BlurFade`.

- [ ] **Step 1: Implement `SnowCap`**

Inside `BeyondBento.tsx`:

```tsx
function SnowCap({ variant }: { variant: "left" | "right" }) { … }
```

An `<svg aria-hidden="true" className="pointer-events-none absolute -top-[9px] left-3 right-3 z-20 h-[12px]">`, `viewBox="0 0 100 8" preserveAspectRatio="none"`, white fill with 1-2 tiny `#cfe6f2` shadow slugs; `variant="left"` places mass on the left third, `"right"` on the right third (they must not mirror identically). The `Reveal` wrappers for card 1 (`index={1}`) and card 6 (`index={6}`) get `relative` added to their `className`; the cap lives inside those wrappers, not inside `MagicCard` (which is not positioned and clips in places).

- [ ] **Step 2: Verify**

`pnpm build` passes. In `pnpm dev`: caps rest on the top border of the Who-Am-I and Current Projects cards at `lg`, follow the reveal/fade with the card, disappear below `sm` (`hidden sm:block` on the svg), hover-lift of the card does not detach the cap (the whole wrapper translates).

- [ ] **Step 3: Commit**

`git add src/components/BeyondBento.tsx && git commit -m "Rest snow caps on the two wide bento cards"`

---

### Task 5: Responsive pass, reduced motion, validation

**Files:**
- Modify: only the files above, if checks fail.
- Create: `docs/superpowers/plans/verification-notes-2026-12-30.md` (short evidence log)

**Interfaces:** none; this task consumes all previous tasks' output.

- [ ] **Step 1: Reduced-motion audit**

Grep every new animation rule: each `animation:` declaration must be inside the `@supports … no-preference` guard or have an explicit `prefers-reduced-motion: reduce` off-switch. Emulate reduced motion in devtools: page static, scene complete.

- [ ] **Step 2: Viewport pass**

At 1920×1080, 1280×800, 820×1180, 390×844 in `pnpm dev`: document (a) no horizontal scrollbar; (b) no overlap of any decoration with heading/lede/card copy while scrolling; (c) seam covered at rest; (d) flake/snowman counts per breakpoint match the spec's Responsive budget. Fix, re-check.

- [ ] **Step 3: Build + console**

`pnpm build` then `pnpm preview`: click through every interactive element on the page (header nav, hero links, card hover states) and watch the console: zero new errors from the decoration layers.

- [ ] **Step 4: Antislop delivery gate**

Run the gate from `~/.config/opencode/skills/antislop/SKILL.md` (during mode): Block 1 items, Block 2 items touching this change (R-10 glass dose unchanged, R-12/R-13 no new glow/shadow, R-19 motion purpose written = winter continuity, R-31 reasons table in spec), Block 3 dials: ENERGY 2 / RHYTHM 2 / MOTION 2, one-line Design Read, and record the PASS/FAIL lines with evidence in the verification notes file.

- [ ] **Step 5: Commit**

`git add -A && git commit -m "Verify winter scene across viewports and record evidence"`
