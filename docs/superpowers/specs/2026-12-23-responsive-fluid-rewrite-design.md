# Responsive Fluid Rewrite — Design

Date: 2026-12-23
Status: draft
Approach chosen by owner: full fluid rewrite

## Intent and why

The homepage (`src/pages/index.astro`, with `Header.astro`, `GlassHeader.tsx`, `Hero.astro`) is built on one global canvas-scale unit, `--u = min(0.052083vw, 0.0925926dvh)`, so every `calc(N*var(--u))` is exactly N design px at a 1920×1080 viewport and everything scales proportionally everywhere else. The owner wants this replaced with a genuinely fluid responsive layout per the project guidelines: the design reproduced faithfully, no proportional canvas scaling, structural changes at real breakpoints instead of shrink-everything.

Why now: the canvas scaling visibly misbehaves off the 16:9 canvas — wide-but-short viewports (e.g. 1920×900) render zoomed-out with dead margins, tall viewports oversized, and 768–1023px is just a 40–53% desktop clone with no structural response.

## Goals

- Identical visual result at 1920×1080 (the Figma canvas) — 1920 px = 1 design unit remains the calibration point.
- Fluid, proportional-feeling adaptation from 1024 px to 1920 px using clamp-based sizing, not whole-page scaling.
- A real single-column composition below 1024 px, with mobile (<768 px) rendered as today.
- No `--u`, no layout `calc()` expressions, no `transform: scale()` sections — including the nested mobile unit.
- Zero horizontal overflow or content clipping across the validation viewports.
- < 768 px renders exactly like today on *all* phone shapes, not just the test viewports (guaranteed by the identity rewrite of the mobile scale unit below).

## Non-goals

- Any visual redesign — spacing values, colors, fonts, copy, and composition stay as they are.
- Other pages (none exist) or new dependencies.
- Changing `<768px` mobile design decisions (they were tuned deliberately).
- Reworking `liquid-glass-react` internals or its px constants (`cornerRadius={50}`, `blurAmount={0.16}`, …) — these are library API, not layout.

## Anti-goals

- A zoomed-out look on wide/short viewports.
- Reintroducing any global scale variable, however hidden.
- Horizontal scrollbars or clipped decorative blobs/rotated images at any tested size.
- Doubling the calc/variant complexity instead of replacing it.

## Constraints

- Astro + Tailwind v4: theme tokens and the `home-mobile` custom variant live in `src/styles/global.css`; there is no JS config. Keep this pattern.
- pnpm, Node ≥ 22.23.4. No formatter/linter configured — match surrounding file style.
- Existing accessibility details (focus-visible outlines, `min-h-11` tap targets, aria labels) must survive.
- The rotated `-24.54deg` hero image, the quote SVGs, and the glass header displacement must keep working.

## Approaches considered

1. **Full fluid rewrite (chosen).** Delete `--u`; map every Figma-px metric to clamp-based CSS with the 1920 calibration. Highest effort, simplest resulting CSS, exactly what the guidelines prescribe.
2. **Hybrid: fluid layout, scaled decor.** Keep `calc(N*var(--u))` only for decorative blobs/watermark. Less churn, but `--u` survives as scaffolding the guidelines ban; future edits inherit the same trap.
3. **More breakpoints, keep `--u`.** Fixed-px overrides per band, like today's `home-mobile`. Cheapest short-term, worst long-term: combinatorial variants, still breaks on untested aspect ratios.

Chosen: 1. 2 keeps the banned mechanism; 3 adds the CSS complexity the owner explicitly wants out of this codebase.

## Design

### Calibration rule

At 1920 CSS px: 1 design unit = 1 px. Every removed `calc(N*var(--u))` resolves to N px at 1920 and is replaced per its value class:

- **Font sizes** — keep the existing `clamp(minrem, …, maxrem)` floors/ceilings, replace the middle term with `(N/19.2)vw`. Examples: `24*u` → `1.25vw`, `150*u` → `7.8125vw`, `30*u` → `1.5625vw`.
- **Proportional letter-spacing** — express as `em` of the same component's font-size, so tracking follows the type that scales with it. Hero h1 `60*u` at `150*u` = `0.4em`; watermark `75*u` at `300*u` = `0.25em`; header wordmark/nav `5*u` become `em` equivalents (≈`0.0833em`/`0.1667em`). Mobile tracking overrides stay.
- **Structural horizontal spacing** (margins, gaps, padding that track viewport width) — `clamp(MINpx, (N/19.2)vw, Npx)`. MIN is chosen per value so that at 1024 px the value sits near the mobile-composition value rather than a blind half (e.g. hero `gap 110*u` → `clamp(40px, 5.73vw, 110px)`).
- **Vertical rhythm** (page `pt`, hero `mt`, blob `top`) — dvh-based clamps: `clamp(MINpx, (N/10.8)dvh, Npx)` so short viewports compress vertical space instead of stealing horizontal.
- **Decorative layers** (index blobs, hero blobs, blur) — sizes/positions already in % stay %; blur → `clamp(40px, 3.4vw, 65px)`; absolute px offsets → % or dvh clamps.
- **Small component values** (button height/radius, icon size, border) — px with light clamp (`clamp(44px, 3vw, 58px)` button height) while keeping `min-h-11`/`min-w-5` floors.
- **Hero image column** — replace the fixed `h-[calc(829*u)]` with `aspect-ratio: 845/829` on the container and position the `<img>` with percentages and intrinsic ratio (`w-[71.4%]`, `left-[14.3%]`, `top -2.1%`, rotate preserved, container `overflow-clip`). This removes the `max-w-none` absolute-size trap entirely.
- **Mobile scale units — owner decision.** Two places define their own `--u` below the breakpoint: the `home-mobile:[--u:min(0.1vw,0.03dvh)]` on `Hero.astro`'s image column, and `home-mobile:[--u:0.1vw]` on `index.astro`. Both are rewritten as **identity rewrites**: every `calc(N*u)` becomes the plain viewport expression it evaluates to — `calc(603*min(0.1vw,0.03dvh))` → `min(60.3vw,18.09dvh)` style terms (one `min()` of vw/dvh, no calc, no variable), `calc(N*0.1vw)` → `(N/10)*vw`. This is mathematically identical to today's rendering on every viewport shape while satisfying the no-scale-unit goal; the mobile image therefore keeps its dvh-keyed behavior by design (it is one component's fluid sizing, not whole-page canvas scaling). A final grep for `var(--u)` must return nothing.

### Breakpoints (my call, correctable)

- **≥ 1920 px**: full-bleed; page container becomes `w-full max-w-[1920px] mx-auto`.
- **1024–1919 px**: two-column hero via the existing `grid-cols-[845fr_839fr]` (fr is already fluid); all spacing fluid per rules above.
- **< 1024 px**: single-column composition — the `home-mobile` variant is redefined in `global.css` from `max-width:767px` to `max-width:1023px`, its structural values stay, and the values that would look like an enlarged phone (image height, title size, blockquote) get clamps/dvh so 768–1023 is a real tablet composition. Rendering at ≤ 767 px must match today; clamps are set so the mobile branch's fixed values are hit at ≤ 767 px.

### Component map

- `index.astro` — drop `--u` definitions, `w-[min(100%,calc(1920*var(--u)))]` → `w-full max-w-[1920px]`, blobs/watermark per decorative rules, focus-outline utilities untouched.
- `Hero.astro` — grid/clamps per calibration rule; image column → aspect-ratio block; blockquote `w-[calc(739*u)]` → fluid `max-w` + padding clamps; quote SVGs keep `%`-friendly sizing (`h-auto` + clamp width).
- `Header.astro` / `GlassHeader.tsx` — header height clamp already correct, keep; wordmark/nav/CTA gaps and paddings → clamps; nav two-row mobile pattern now triggers at < 1024.

### Validation

- `pnpm build`, then `pnpm dev`.
- Disposable Playwright script (in the session temp dir, not committed): open the page at 1920×1080, 1440×900, 1366×768, 1024×768, 1024×1366, 768×1024, 390×844, 375×812; assert `document.scrollWidth ≤ innerWidth` and capture bounding boxes of header/hero title/image/CTA to detect clipping; emit a table. Screenshots go to the temp dir for the owner's visual check against the current build.
- Visual side-by-side at 1920×1080 old-vs-new is the acceptance gate for "identical design".
- **Owner-approval gate (owner decision).** The bands where old and new necessarily differ — tablet 768–1023, wide/short, portrait mixes — have no Figma reference and no meaningful old-vs-new diff. For these the owner signs off from the new build's screenshots + the overflow/clipping table, not from a pre-coded design pass. Builder derives those compositions from the rules above (mobile structural values + clamps), and that derivation is the deliverable to review; corrections happen after code exists rather than as a separate design round.

## Left to the builder

Exact clamp mins for each spacing value (following the 1024-anchor rule above), watermark/blob `dvh` clamp values, whether any single 768-px tweak still needs a second media query after the variant change, and screenshot naming. None of these change what gets built.
