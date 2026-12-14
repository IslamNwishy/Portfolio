# islamnwishy.com

Personal portfolio. One static page, mobile first: most visitors are on phones.

## Stack
- Astro (static output), TypeScript strict, no UI framework.
- Hosted as a Cloudflare Worker with static assets only (`wrangler.jsonc`, serves `dist/`). No Worker script.
- Fonts self-hosted through `@fontsource-variable/*`. No third-party requests at runtime.

## Commands
- `npm run dev`: local dev server.
- `npm run build`: `astro check` then build to `dist/`.
- `npm run preview`: build and serve through `wrangler dev`.

## Layout
- `src/data/site.ts`: all copy. Sections stay presentational.
- `src/components/`: one file per section, each with its own scoped styles.
- `src/styles/`: `tokens.css` (colors, fonts, `--t0`), `base.css`, `motion.css` (shared keyframes and the scroll-animation off-switch).
- `src/scripts/page.ts`: the only runtime JS (intro skip, header section counter).

## Rules
- **Animate first.** Every UI change ships animated. Tone an animation down only when it measurably hurts performance, never by default.
- Animate only `transform` and `opacity` so work stays on the compositor. No scroll listeners: scroll effects use CSS scroll-driven animations (`animation-timeline`).
- Mark scroll-driven elements with `.sd`, write `animation: <name> auto linear both` and then `animation-timeline` (the timeline must come after the shorthand). Keep load and scroll animations on different elements.
- Every scroll effect needs a static fallback under `@supports not (animation-timeline: view())` and `prefers-reduced-motion: reduce`: the page must read correctly with no motion.
- Keyframe names are global (Astro does not scope them): keep them unique across components.
- Keep CSS minified with esbuild (`astro.config.mjs`); Lightning CSS folds `animation-timeline` into the shorthand, which browsers drop.
- Never put `overflow: hidden` on an ancestor of a `view()` animation: it becomes the scroll container and pins the timeline. Use `overflow: clip`.
- Mobile styles are the base; the desktop layout lives in each component's `@media (min-width: 1024px)` block.
- No secrets or `.env` files in the repo. No personal phone number or home address on the site.
