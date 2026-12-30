# Winter Wonderland (View 02) — Design

Date: 2026-12-30
Status: draft
Approach chosen by owner: hand-authored SVG frost edge (approach 1)

## Intent and why

The homepage is one continuous physical winter environment: the first viewport shows Winter (aespa) as the subject, the second should be the winter world around her. The existing View 02 (`src/components/Beyond.astro`, `BeyondBento.tsx`) already holds the content (bento grid introducing Wesley Chen) but ends at the hero with a clean rounded white corner, which breaks the illusion. This design adds frost, snow, and depth so the section reads as weather, not decoration.

Goal per owner spec: nothing may look like "randomly positioned PNG stickers". Snow rests on surfaces, frost grows from the boundary, snowflakes occupy real spatial depths, and all motion is restrained and scroll-bound.

## Goals

- An irregular frost boundary between the dark hero (`#131313`) and View 02, replacing the current rounded-top seam (`rounded-t-[64px]` + `-mt` on `.beyond`), that progressively creeps upward into the hero area as the section scrolls into view.
- A layered 2.5D composition: atmosphere / distant snowflakes / snow environment / bento content / foreground details, moving at different speeds.
- 3 giant translucent snowflakes (180-420px, opacity 0.05-0.13, soft blur, behind content), rotation and slight drift bound to scroll.
- Small snowmen at the outer layout edges, grounded on snow, with subtle floating/rotation only.
- Snow accumulation resting on selected card top edges and along section boundaries, as organic irregular shapes.
- Works at desktop/tablet/mobile, honors `prefers-reduced-motion`, zero horizontal overflow.

## Non-goals

- No changes to bento content, copy, card structure, or existing scroll-reveal timing (`BlurFade`, `beyond-rise`, orb timelines stay).
- No new dependencies, no JS scroll observers (the codebase pattern is CSS `view-timeline`).
- No photorealistic textures, no generated raster assets.
- No snowfall particle system (the spec asks for restrained, scroll-bound motion, not ambient weather loops).

## Anti-goals

- Sticker look: floating clip-art shapes with no relationship to surfaces.
- Visible uniform white borders or straight horizontal seams.
- Parallax so strong content moves relative to its own layer, or motion that competes with reading.
- Any decorative element overlapping headings or body copy at any tested breakpoint.

## Constraints

- Astro + Tailwind v4 + React islands; scroll motion via CSS `view-timeline` inside the existing `@supports ((animation-timeline: view()))` guard, so unsupported browsers render the static end-state (same fallback pattern already in `Beyond.astro`).
- All decoration is `aria-hidden="true"`, `pointer-events: none`; text contrast must stay WCAG AA (`#102431` ink on the pale section, unchanged).
- The hero's own pointer-parallax (`Hero.astro`) and glow layers must be untouched; the frost layer sits visually between hero background and hero content.
- pnpm, Node >= 22.23.4; match existing file style; keep `client:visible` hydration pattern for `BeyondBento`.

## Approaches considered

1. **Hand-authored SVG frost edge (chosen).** One irregular "frozen shoreline" path per layer, used as the visible white-ice shape and/or mask; scroll reveals it with a `view-timeline` gradient mask. Crisp at every size, cheap, easy to keep subtle, matches the codebase's CSS-only motion pattern.
2. `feTurbulence` noise-displaced edge. More organic for free, but GPU-heavy across full viewport width, hard to control near text, and tends mushy rather than crystalline.
3. Raster frost textures. Heaviest, and the sticker/flat look the spec explicitly warns against.

Chosen: 1. 2 risks the restrained look at section scale; 3 contradicts the physical-integration principle and adds payload.

## Design

### Layer stack (inside `.beyond`, back to front)

1. Existing gradient background + orbs (unchanged, slowest parallax).
2. 3 giant snowflakes: hand-authored SVG (6-fold radial arms, one distinct shape per flake, reused via `<use>` is avoided so they read as different objects), 180-420px, `fill: #ffffff` and `#bfe6f7` variants, opacity 0.05-0.13, `filter: blur(1.5-3px)`, positioned behind the content wrapper (`z-0`; content wrapper keeps `z-[2]`). Scroll rotation 0 to ±90-120deg and 3-6% drift via `view()` keyframes.
3. Frost boundary layer at the section top (`FrostEdge`), plus snowmen and snow banks anchored to environment positions.
4. Bento grid (unchanged) with snow caps resting on selected cards.
5. No foreground layer at mobile (decoration is reduced, not reordered).

### Frost boundary (`src/components/FrostEdge.astro`)

- Mounted inside the hero wrapper (`index.astro`), not inside `.beyond` (whose `overflow-clip` would cut off anything crossing the seam): `position: absolute; bottom: 0; width: 100%; height: clamp(190px, 16vw, 300px)`, `z-index: 0`, placed before the content column in tree order — paints above the hero background/glow/wordmark (negative z) but below hero imagery and text (positioned later in tree order or with explicit `z-2`). The band's bottom edge sits below the seam (`.beyond`'s overlap region), so the fill below the ice line is hidden by the section itself.
- Two stacked SVG bands for depth: a back band (cool translucent blue-white, larger soft lobes) and a front band (white crystalline edge with tapered crystal spikes and small detached crystal shards above it). Both use `preserveAspectRatio="none"` with deliberately shallow spikes so horizontal stretching stays safe; each path hand-authored once around a 1440×260 viewBox.
- Scroll reveal: the band's own `view()` (`--beyond-view` is not in scope from the hero wrapper), keyframes animate `clip-path` bottom-up plus a small `translateY` (16px), `animation-range: cover 0% cover 70%` — frost is already ~25% rimmed on the dark hero at page load and creeps fully up while the seam moves through the lower half of the viewport, the end-state timing the spec targets. Static end-state (no timeline support / reduced motion) = fully revealed.
- `.beyond` loses `rounded-t-*`; keep the existing `-mt-6 sm:-mt-9 lg:-mt-12` so the frost band fully covers the seam.

### Snowmen (`src/components/Snowman.astro`, used twice)

- Inline SVG, minimal: 2-3 stacked circles, slight ellipse squash for weight, two dot eyes + dot mouth, twig arms, a single cool-gray shadow ellipse grounding it.
- Two instances: one upper-left, one lower-right of `.beyond`, both at the outer margin (outside the max-w-[1560px] content column at `lg+`), each standing on a small local snow mound that fuses into the boundary snow bank.
- Motion: `translateY ±3-4px` float (CSS keyframes, 7-10s ease-in-out, phase-offset) plus a scroll-timeline rotation of ±1.5deg. Nothing else.
- Below `lg`: only one snowman (upper-left), smaller; below `sm`: none (`hidden`), to guarantee no text collision.

### Snow accumulation

- **Section boundary:** a full-width snow bank SVG (hand-authored irregular lumps, white with faint blue underside shadow) resting along the very top of `.beyond` under the frost bands, and a thinner drift along the section bottom edge.
- **Card edges (`BeyondBento.tsx`):** add a `SnowCap` SVG element absolutely positioned inside the `Reveal` wrappers, straddling the top border of the MagicCard on two wide cards: card 1 (Who Am I) and card 6 (Current Projects). Shape: 1-3 asymmetric lumps hugging the top edge, `h-[10-14px]`, so it reads as resting snow, not a border. The two `Reveal` wrappers must gain `relative` on their `className` (they are not positioned today; `BlurFade` animates the wrapper itself, so the cap stays pinned to the card). Sits above the card surface, below content (`z` above card background, content keeps `z-10`). Not scroll-animated: anchored, fades with the card reveal.

### Parallax budget (all `view()` timelines on `--beyond-view`)

- Orbs: unchanged.
- Snowflakes: rotate + 3-6% translate (medium speed).
- Frost back band: 18px translate slower than front band (10px), so the boundary separates with scroll.
- Snowmen float is time-based, not scroll-based; rotation is scroll-based and tiny.
- Content wrapper and snow caps: no parallax (anchored rule).

### Responsive budget

- `lg+` (1024+): full composition (3 flakes, 2 snowmen, caps, both banks).
- `sm`-`lg`: 2 flakes (smaller), 1 snowman, caps only visible on full-width stacked cards, frost band height shrinks with `clamp`.
- `<sm`: 2 flakes at low opacity, no snowmen, snow caps hidden (`hidden sm:block`), frost band still present (it is the boundary itself).

### Reduced motion

- Inside the existing `prefers-reduced-motion: no-preference` + `@supports` guard: all new scroll/timeline animations. Float keyframes disabled with the same media query. Static state must look complete: frost fully revealed, flakes upright at rest position, snowmen grounded.
- `[data-bento-reveal]` override pattern unchanged.

## Decisions with reasons (keystone R-31)

- Hand-authored SVG paths: crisp, animatable, zero payload beyond markup; turbulence/PNG rejected on purpose (see Approaches).
- CSS `view-timeline`: matches the codebase's established mechanism; JS observers would add failure modes for no gain.
- Opacity caps on flakes (max 0.13) + blur: they must read as depth, never as stickers; purpose is spatial layering per spec §4.
- Snowmen only float, never "walk": the spec requires minimal motion; a wandering snowman is decoration competing with content.
- Snow caps on 2 cards only: accumulation should be selective and organic, not uniform (spec §3: "selected Bento cards").
- Ink and surfaces untouched except the removed top seam: content hierarchy is already validated; the winter layer must never demand re-tuning text contrast.

## Validation

- `pnpm build` then `pnpm dev`.
- Viewports: 1920×1080, 1280×800, 820×1180 (tablet), 390×844 (mobile): no horizontal overflow, no element overlap over headings/lede, seam covered at rest.
- Scroll mid-page at each viewport: frost fully revealed at section entry >55%, flake rotation visible but subtle, no jank (devtools performance tab spot check).
- Emulate `prefers-reduced-motion: reduce`: all decoration static, page complete.
- Keyboard-only smoke: no new interactive elements exist; focus order unchanged.
- Grep after work: `aria-hidden` on every new decorative node; no `loading="lazy"` added; no new scripts.
