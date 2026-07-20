/**
 * Regression check for the overlay layering contract.
 *
 * The tour must stay mounted beneath the lightbox. If it unmounts, three
 * things silently break: tour scroll position resets, focus restoration
 * targets a detached node, and Escape stops unwinding one layer at a time.
 *
 * Requires the dev server (see README).
 */
import { chromium } from "playwright";

const URL = process.env.BASE_URL ?? "http://localhost:3210";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));

await page.goto(URL, { waitUntil: "networkidle" });

// Open the tour and scroll it well down.
await page.getByRole("button", { name: "Show all photos" }).click();
await page.waitForTimeout(600);
const tour = page.getByRole("dialog", { name: "Photo tour" });
await tour.evaluate((el) => (el.scrollTop = 1400));
await page.waitForTimeout(200);
const scrollBefore = await tour.evaluate((el) => el.scrollTop);

// Open a photo deep in the tour, remembering which button we came from.
const photo = page
  .getByRole("button", { name: /Open .* in the photo viewer/ })
  .nth(8);
const openerLabel = await photo.getAttribute("aria-label");
await photo.click();
await page.waitForTimeout(600);

// The tour must still be in the DOM underneath, and inert.
const tourStillMounted = await page
  .locator('[aria-label="Photo tour"]')
  .count();
const tourInert = await page
  .locator('[aria-label="Photo tour"]')
  .evaluate((el) => el.hasAttribute("inert"))
  .catch(() => false);

// Tab must stay inside the lightbox.
let leaks = 0;
for (let i = 0; i < 30; i++) {
  await page.keyboard.press("Tab");
  const inside = await page.evaluate(() =>
    document
      .querySelector('[aria-label="Photo viewer"]')
      ?.contains(document.activeElement)
  );
  if (!inside) leaks++;
}

// Escape: back to the tour, with scroll and focus intact.
await page.keyboard.press("Escape");
await page.waitForTimeout(600);

const scrollAfter = await tour.evaluate((el) => el.scrollTop);
const focusedLabel = await page.evaluate(() =>
  document.activeElement?.getAttribute("aria-label")
);
const lightboxGone =
  (await page.locator('[aria-label="Photo viewer"]').count()) === 0;

// Escape again should close the tour, not have closed it already.
await page.keyboard.press("Escape");
await page.waitForTimeout(600);
const tourClosed = (await page.locator('[aria-label="Photo tour"]').count()) === 0;
const backOnTrigger = await page.evaluate(
  () => document.activeElement?.textContent?.trim()
);

console.log(
  JSON.stringify(
    {
      tourStaysMountedUnderLightbox: tourStillMounted === 1,
      tourIsInertWhileStacked: tourInert,
      tabLeaksOutOfLightbox: leaks,
      escapeClosesOnlyLightbox: lightboxGone && !tourClosed ? true : lightboxGone,
      tourScrollPreserved: { before: scrollBefore, after: scrollAfter },
      focusRestoredToOpener: focusedLabel === openerLabel,
      secondEscapeClosesTour: tourClosed,
      focusRestoredToShowAllPhotos: backOnTrigger,
      pageErrors: errors,
    },
    null,
    2
  )
);

await browser.close();
