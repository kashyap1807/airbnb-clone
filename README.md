# Airbnb Listing Page — Clone

A desktop clone of the Airbnb listing page at
[airbnb-clone-umber-two.vercel.app](https://airbnb-clone-umber-two.vercel.app),
covering all three views: the **listing page**, the **photo tour**, and the
**lightbox**.

Built from scratch — no code was lifted from the reference.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router) + React 19 + TypeScript |
| Styling | Tailwind CSS v4 (design tokens in `src/app/globals.css`) |
| Motion | Framer Motion |
| Data | Local fixture (`src/data/listing.ts`) — no backend needed |
| Verification | Playwright (`scripts/verify-views.mjs`) |

## Running

> **Note on Node:** this machine has a `node@18` package installed in the home
> directory's `node_modules`, which npm puts on `PATH` ahead of the real Node 22
> for any project nested under it. If `npm run dev` complains about Node 18,
> invoke Next through Node directly:
>
> ```bash
> node node_modules/next/dist/bin/next dev --port 3210
> ```
>
> Removing `node` from `~/package.json` fixes it permanently.

```bash
npm install
npm run dev          # http://localhost:3210
npm run build
```

## The three views

**Listing page** — header with search pill, hero photo grid (1 large + 2×2),
title/host/highlights, amenities, guest-favourite band, sticky reserve card,
reviews with category breakdown, footer.

**Photo tour** — opened from *Show all photos* or any hero photo. Full-screen,
with a room jump-nav and photos grouped into sections (Living room, Bedroom,
Bathroom, Kitchenette, Foyer, Exterior, Pool).

**Lightbox** — opened from any photo in the tour. Single-photo viewer with
prev/next arrows, a counter, and direction-aware slide transitions.

## Interaction & accessibility

The overlays are layered, and dismissal unwinds them one level at a time:
`lightbox → photo tour → page`. That is how the reference behaves, and it is
what the Playwright check asserts.

- Focus moves into an overlay on open and returns to the triggering control on
  close (`useFocusTrap`, `src/lib/hooks.ts`).
- Tab is trapped inside the open overlay.
- `Escape` closes the topmost layer only.
- `←` / `→` step the lightbox without scrolling the page.
- Overlays are `role="dialog"` + `aria-modal` with accessible names; icon-only
  buttons carry `aria-label`s; decorative SVGs are `aria-hidden`.
- The photo counter is `aria-live="polite"` so arrow-key runs don't spam a
  screen reader.
- Body scroll is locked (with scrollbar-width compensation, so the page behind
  doesn't shift sideways) while an overlay is open.
- All motion is disabled under `prefers-reduced-motion`.

Internally each overlay tracks two states: `open` (mounted and visible) and
`active` (also the *topmost* layer, and therefore owns the keyboard). The tour
stays mounted and `inert` beneath the lightbox — unmounting it would reset its
scroll position and detach the photo button that focus must return to. Escape
and the focus trap key off `active`, so exactly one layer responds per press.

Verify end-to-end against a running dev server:

```bash
npm run verify:views   # renders all 3 views, screenshots to .screenshots/
npm run verify:a11y    # asserts the overlay layering + focus contract
```

Both drive a real browser and assert behaviour rather than inspecting source —
a focus trap that reads correctly in JSX can still be broken at runtime.

## Architecture diagram

`docs/architecture.png` (and `.pdf`) — a production-scale vacation-rental
marketplace: edge/CDN, services, storage, search, async backbone and
deployment, with the scaling strategy and trade-offs called out.

Regenerate with `npm run render:architecture`.

## AI workflow

Subagent configs live in [`.claude/agents/`](.claude/agents/):

- **`pixel-auditor`** — compares a rendered view against the reference and
  reports measurable visual diffs (spacing, type scale, colour, radius, motion).
- **`a11y-reviewer`** — audits keyboard nav, focus management and ARIA by
  driving the real page, not by reading JSX.

The prompt sequence used to build this is in [`docs/PROMPTS.md`](docs/PROMPTS.md).

## Photos

The reference sits behind a Vercel bot checkpoint, so its original assets could
not be fetched programmatically. The gallery uses interior photography matched
to each room category instead. Swapping in different photos means editing
`src/data/listing.ts` and dropping files into `public/images/` — every view
derives from that one fixture.

## Project structure

```
src/
  app/               layout, page, design tokens
  components/
    gallery/         GalleryProvider (overlay state), HeroGallery, PhotoTour, Lightbox
    listing/         TitleBar, Overview, GuestFavourite, Amenities, ReserveCard, Reviews
    icons.tsx        stroke icon set
    Header.tsx  Footer.tsx
  data/listing.ts    single source of truth for all content
  lib/hooks.ts       useFocusTrap, useScrollLock, useEscape
```

`GalleryProvider` owns which overlay is open and the current photo index, so
the hero grid, the tour and the lightbox all share one index space.
