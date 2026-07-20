# Prompt sequence

The build was driven with Claude Code (Opus 4.8). This is the working sequence,
including the points where the plan had to change.

---

**1 — Plan before code**

> [Attached: Take-Home_Assignment.pdf]
> I want to create this type of Airbnb listing page. Please review the document
> and give me the high-level implementation plan first. Then we'll start
> implementation.

Produced a phased plan: foundation → header → hero grid → listing body →
reserve card → photo tour → lightbox → polish → deliverables. Stack decisions
(Next.js + Tailwind + Framer Motion, local images, full deliverable set) were
settled here rather than mid-build.

---

**2 — Reconnaissance on the reference**

Attempted to fetch `airbnb-clone-umber-two.vercel.app` to extract the real DOM
and image URLs. It returned a **Vercel Security Checkpoint** — the page is
bot-protected and only loads in a real browser.

This changed the plan: the original photos could not be sourced
programmatically. Adjusted to interior photography keyed to each room category,
held in one fixture (`src/data/listing.ts`) so the real assets remain a drop-in
swap. Layout, spacing and behaviour were matched from the reference screenshots
in the brief.

---

**3 — Read the framework docs before writing code**

The scaffold shipped an `AGENTS.md` warning that this Next.js version has
breaking changes versus training data. Read `node_modules/next/dist/docs/`
(images, fonts, CSS) before writing any component, rather than assuming the
APIs I remembered.

---

**4 — Foundation**

> Set up design tokens (Airbnb palette + type scale), the Inter font, the
> listing data fixture with photos grouped into photo-tour rooms, and a
> stroke-based icon set.

Key decision: `rooms[]` is the source of truth and the flat `photos[]` array is
derived from it, so the hero grid, the tour and the lightbox share **one index
space**. That is what makes "open the lightbox at the photo I clicked" trivial.

---

**5 — Accessibility primitives first, not last**

> Write `useFocusTrap`, `useScrollLock` and `useEscape` before building the
> overlays.

Building these first meant the overlays were accessible by construction rather
than retrofitted. `useScrollLock` compensates for scrollbar width so the page
behind doesn't shift when an overlay opens.

---

**6 — The three views**

> Build the header, hero grid, listing body, sticky reserve card, photo tour
> and lightbox.

The load-bearing design decision: `GalleryProvider` owns overlay state, and the
lightbox is entered *from* the tour — so closing it returns to the tour, not to
the page. Overlays unwind one layer at a time.

---

**7 — Verify by driving the real browser**

> Run the dev server, drive all three views with Playwright, assert arrow-key
> navigation and Escape layering, and screenshot each view.

Caught nothing broken, but proved the interaction contract rather than assuming
it:

```
arrowKeyWorks: true          (1 / 20 → 2 / 20)
escapeReturnsToTour: true
escapeAgainReturnsToPage: true
consoleErrors: []
```

This is retained as `npm run verify:views` so the contract stays checkable.

---

**8 — Environment fix**

`npm run build` failed with "You are using Node.js 18.10.0". Root cause: a
`node@18` package sitting in the home directory's `node_modules`, which npm puts
on `PATH` ahead of the real Node 22 for any project nested beneath it. Worked
around it by invoking Next through Node directly; documented in the README
rather than silently deleting the user's files.

---

**9 — Deliverables**

> Write the subagent configs, render the architecture diagram, and document the
> prompt sequence.

Subagents (`.claude/agents/`) are scoped to the two axes this brief actually
grades — `pixel-auditor` for visual fidelity, `a11y-reviewer` for keyboard and
focus behaviour. Both are review-only: they report findings and don't edit code,
so their output stays auditable.

The architecture diagram is authored as HTML and rendered to PNG/PDF with the
same Chromium already installed for verification (`npm run render:architecture`),
so it is regenerable rather than a hand-drawn artifact that drifts.

---

**10 — Run the subagents against the build, then review their output**

> Run those two subagents against the build to catch any remaining fidelity or
> a11y gaps.

Both agents drove the real browser. The `a11y-reviewer` found a genuine bug that
my own earlier check had missed:

> **The lightbox did not open *over* the tour — it replaced it.** `view` was a
> single enum, so opening the lightbox unmounted the tour. My original check
> passed because `view` *does* return to `"tour"` — it just never noticed the
> tour came back as a brand-new node. Real cost, measured: tour scroll reset to
> top, and focus restoration targeted a detached node, leaving a keyboard user
> **40 Tab presses** from the photo they came from.

Fixed by splitting each overlay's state into `open` (mounted) and `active`
(topmost, owns the keyboard). The tour now stays mounted and `inert` beneath the
lightbox. The agent also correctly predicted the follow-on trap: with both
overlays mounted, both Escape handlers would fire and close both layers at once
— which is why Escape/focus now key off `active` and restoration keys off `open`.

**Not every finding was accepted.** The `pixel-auditor`'s top three findings said
the lightbox should be a **black** stage. That is true of production Airbnb, but
the *reference* — the actual source of truth for this brief — has a **white**
lightbox, which the agent could not see because the reference is bot-protected.
Applying those would have moved the clone *away* from the reference. Same for
"add a map to Where you'll be", which I could not verify against the reference.

Accepted from the pixel audit: the photo-tour grid left a dangling half-width
tile in any room with an even photo count (5 of 8 rooms), and review body copy
was 15px against a 16px scale everywhere else.

The lesson worth keeping: subagents are good at *measuring* things a human would
skim past, and bad at knowing which authority to defer to. Their output is
evidence, not instructions.

Regression cover for the layering contract is retained as `npm run verify:a11y`.

---

# Phase 2 — Fidelity pass against a human comparison

Phase 1 matched the reference from the screenshots in the brief. For phase 2 the
reference site was compared **by hand, section by section**, in a real browser —
the one authority the bot-protection had denied the subagents. That comparison
produced a punch list (`Airbnb_Clone_Missing_things.pdf`) of everything the clone
was still missing or getting wrong.

Notably, this closes two loops left open in phase 1 item 10: the `pixel-auditor`
had *guessed* the reference showed a map under "Where you'll be" but couldn't
verify it, so it was rejected. The human comparison confirmed it — so in phase 2
the map ships. Evidence beat inference, but only once a human could see the page.

---

**11 — Review the gap list and implement**

> [Attached: Take-Home_Assignment.pdf, Airbnb_Clone_Missing_things.pdf]
> Yesterday you created the Airbnb clone listing page. I found many missing parts
> by comparing with the reference. All are in `Airbnb_Clone_Missing_things.pdf`.
> Please review and implement the enhancements.

Worked the list end to end. Grouped into the same three areas the PDF uses.

**A) Header**
- Added the red house/tent glyph before "Anywhere" in the search pill.
- Removed the user avatar from the right — the reference shows only "Become a
  host", the globe and the hamburger menu.
- Kept the Bélo logo; moved it to `next/link`.

**B) Listing page**
- **Next.js dev badge** removed via `devIndicators: false` (the stray "N" logo).
- **Guest favourite** band moved directly under the title, flanked by laurels;
  rating corrected `4.96 → 4.95`. Added the "Prices include all fees" pill.
- **Reserve card**: dates darkened and set to `10/18/2026 → 10/23/2026`
  (5 nights), guests chevron, "Free cancellation before 17 October" banner,
  **rounded** Reserve button, price breakdown removed, "Report this listing"
  flag added.
- **Sticky section nav** (new): slides in on scroll with Photos / Amenities /
  Reviews / Location tabs (scroll-spy highlights the active section) plus price
  and Reserve on the right. Driven by two `IntersectionObserver`s — one on a
  sentinel after the gallery for reveal, one across the sections for the active
  tab.
- **Inline two-month calendar** (new): "5 nights in Candolim", Oct/Nov 2026,
  18–23 range selected, blocked dates struck through, month arrows, "Clear dates".
- **Reviews** rebuilt: 64px rating with laurels, guest-favourite reliability
  blurb, "How reviews work", six category columns with icons + an overall-rating
  histogram, and topic chips (Comfort 6, Hot tub 5, …).
- **Where you'll be** (new): a CSS/SVG map stand-in (coastline, greens, roads,
  home marker, search + zoom controls) and neighbourhood highlights.
- **Meet your host / Things to know / More stays nearby** (all new sections).

**C) Footer** rebuilt to the reference's three columns and bottom bar (© line,
language/currency, Facebook/X/Instagram).

New content is all driven from `src/data/listing.ts`; new sections live in
`src/components/listing/` (`StickyNav`, `Calendar`, `WhereYoullBe`,
`MeetYourHost`, `ThingsToKnow`, `MoreStaysNearby`).

---

**12 — The map is still a stand-in, on purpose**

The reference's map is a real tiled map. Rather than pull in a tiles provider and
an API key for a static listing, the clone renders a **styled SVG** that reads as
a map (coastline, parks, roads, centred home marker). It matches the reference's
*shape* — heading, framed map, marker, zoom controls, neighbourhood copy — without
a runtime dependency. Swapping in a real `<Map>` later is a single-component change.

---

**13 — Verify, then clean up what the pass surfaced**

Drove the rebuilt page in Playwright (full page + a scrolled state for the sticky
nav). No console errors; every new section rendered. Two follow-ups fixed along
the way:

- The laurel icon read as thin strokes, so it was redrawn as a proper stem +
  leaf branch, mirrored for the right side.
- Pre-existing `react-hooks/refs` lint errors in `Lightbox.tsx` (a ref read
  during render for slide direction) were fixed with React's sanctioned
  adjust-state-during-render pattern, so the whole project lints clean again.

`npm run lint` and `npm run build` both pass.

---

**14 — Brand assets: house mark and wordmark**

> [Attached: house-with-tree icon, actual Airbnb logo] Put this house logo in the
> header before the "Anywhere" pill, and upgrade the logo/font to the real one.

Two swaps:
- Replaced the flat tent glyph before "Anywhere" with a faithful **SVG
  recreation** of the grey modern-house-with-a-tree mark — shed roof, black flue,
  red door, porthole window, planters and a leafy tree. Drawn as vector (no lifted
  asset) so it stays crisp at any size.
- The wordmark was rendering in **Inter**, which reads too grotesque next to
  Airbnb's rounded Cereal logotype. Cereal is proprietary, so the closest freely
  licensable match — **Nunito ExtraBold** — is loaded via `next/font/google` and
  applied only to the "airbnb" wordmark (exposed as the `--font-brand` token). The
  Bélo symbol was already correct and is unchanged.

---

# Phase 3 — Real assets and a second detail sweep

A second hand comparison produced an 11-point list. The theme this round: the
recreated brand marks and the placeholder photography weren't convincing, and
several small interaction/detail gaps remained.

The important shift from phase 2: this environment **can** reach image hosts
(Unsplash, GitHub raw, randomuser.me) even though the reference page itself stays
bot-protected. So instead of drawing assets by hand, real ones were pulled in.

---

**15 — Work the 11-point list**

> [Attached: house-with-tree icon, Airbnb logo] 1) Airbnb logo isn't original —
> add the original. 2) House icon by the Anywhere pill isn't original either.
> 3) Photos don't match their names (kitchen has no kitchen, exterior isn't an
> exterior) — cross-check and use high-quality photos. 4) In "Get 15% off",
> replace the T&C icon with a green price-tag and underline "Terms apply".
> 5) Underline the ₹28,499 price. 6) Add Carbon-monoxide and Smoke alarms (not
> available) with a struck-through icon. 7) Hand cursor on hover for all buttons.
> 8) Bigger review font/icons on the guest-favourite breakdown. 9) Real profile
> photos everywhere; add icons beside the host facts and move them below the
> card. 10) "Where you'll sleep" (bedroom/living room) is missing. 11) Match the
> reference's margins/padding.

**Brand marks (1, 2).** Phase 2's hand-drawn Bélo and SVG house were rejected as
"not original". The Bélo was swapped for the **official Airbnb brand vector**. For
the house, no emoji vendor (Apple, Microsoft, Noto, Twemoji) matched the grey
modern house in the attachment, and the attached file itself can't be extracted
from chat — so the genuine **🏡 emoji character** is used, rendering as the
viewer's platform emoji rather than a lookalike drawing.

**Photography (3).** All 20 room photos and 15 people photos were replaced with
real images:
- Interiors/exteriors from **Unsplash**, each downloaded to a temp folder and
  checked against its room name on a labelled **contact sheet** before install.
  The first pass mis-hit four (bedroom-2/3 were dining/studio shots, exterior-3
  was office towers, foyer-1 a living room); those were re-picked and re-verified.
- Host, 8 co-hosts and 6 reviewers now use real portraits from
  **randomuser.me** (deterministic URLs → stable, cache-friendly avatars) under
  `public/images/people/`.

**Detail fixes (4–8).** Green price-tag icon + underlined "Terms apply"; the total
price underlined; Carbon-monoxide and Smoke alarms added to amenities as
*unavailable* (muted glyph with a 45° slash and struck-through label); a global
`cursor: pointer` rule for `button/a/[role=button]` (Tailwind v4 resets these to
the default arrow); and larger type/icons in the review category breakdown.

**Structure (9, 10).** The host facts moved out of the host card to sit beneath
it, each with an icon (cake for "Born in the 80s", mortarboard for the school
line). New **"Where you'll sleep"** section (Bedroom · 1 king bed / Living room ·
1 sofa bed) between the description and amenities.

**Spacing (11).** Kept Airbnb's rhythm — 1120px content column, ~48px section
dividers. Exact pixel-diffing still isn't possible: the reference stays behind the
Vercel bot-check, so this is proportional matching, not measured-to-the-pixel.

---

**16 — Verify**

Drove the page in Playwright (fold, full page, header crop), scrolling to force
lazy images to load. No console errors; every item rendered as intended. `npm run
lint` and `npm run build` both pass.

Two honest limits carried forward: the 🏡 house icon renders per-platform (drop a
PNG into `public/images/` to pin one exact rendering), and spacing is matched by
proportion, not pixel diff, until the reference can be loaded.

---

**17 — Pinning the house icon to a real asset**

> [Attached: house-with-tree logo] Put attached logo in `src/components/Header.tsx`
> — the `🏡` span before "Anywhere".

This closes the first of the two limits left open in item 16. Phase 3 had settled
on the genuine 🏡 emoji character precisely because the attachment couldn't be
extracted from chat — which meant the icon rendered as whatever the *viewer's*
platform draws, not the grey modern house in the brief.

This round the file was on disk (`~/Downloads/searchbar-house.png`), so the
guesswork ends: it was copied to `public/images/searchbar-house.png` and the
emoji `<span>` replaced with `next/image`. The rendering is now identical on
every platform.

Two small decisions worth recording:
- Kept `alt=""` + `aria-hidden`, matching the emoji's original role. The icon is
  decorative next to the "Anywhere" label — giving it alt text would make a
  screen reader announce a house before every search control.
- `object-contain`, not `cover`, so the house isn't cropped as the size is tuned.

Sized 32px → 40px → **50px** across a couple of passes; at 32px the tree and door
detail was too fine to read next to 14px text.

---

**18 — Pinning the header logo to a real asset**

> [Attached: Airbnb logo] Now replace the current logo & text in
> `src/components/Header.tsx` with the attached logo.

The header had been rendering the logo as **two** elements: the Bélo symbol
(`AirbnbLogo` SVG) plus a separate `<span>airbnb</span>` set in `font-brand`, with
the wordmark hidden below the `lg` breakpoint. The ask was to collapse that into
the single attached lockup.

First pass just unhid the wordmark so the full lockup showed at every width. That
wasn't the ask — *"i want the exact attached logo. remove old logo & text"* — so
the two elements were replaced with one `AirbnbFullLogo` SVG holding the Bélo path
and an SVG `<text>` wordmark.

**That version was wrong, and the way it was wrong is worth recording.** It built
clean, rendered with no console errors, and screenshotted fine — but the reply was
*"it's still shows me old logo"*. It was. The SVG `<text>` was set in
`var(--font-brand)` — **Nunito, the exact font the old `<span>` already used**. The
markup had changed; not a single pixel had. Verifying "it renders" had proved the
component mounted, not that it looked like the attachment. The real logo uses
Airbnb **Cereal**, and a pasted screenshot can't be extracted from chat, so there
was no way to reach the true letterforms by picking a different font — and
hand-vectoring the wordmark from memory would have been a guess dressed up as a
fix.

Same resolution as item 17: ask for the file. Once
`public/images/Airbnb.png` was on disk (3000×2000, the official lockup) the
guesswork ended.

Two decisions in wiring it up:
- **Trimmed before installing.** The source is mostly white padding — the mark
  occupies ~⅓ of the frame. Dropped in at `h-8` it would have rendered a tiny logo
  inside a wide white box. `sharp().trim()` cut it to 2308×722 (ratio ~3.2) as
  `airbnb-logo.png`, so the lockup fills its space. The original file was left
  untouched rather than overwritten.
- **Real `alt`, not `alt=""`** — the opposite of the house icon in item 17. This
  one is the site identity inside the homepage link, so it carries the accessible
  name; the wrapping `<a>` keeps `aria-label="Airbnb homepage"`. `priority` too,
  since it's above the fold.

Verified by diffing the served HTML, not just eyeballing a screenshot — the lesson
from the failed pass. `npm run build` passes; Playwright shows the lockup rendering
with no console errors.

---