/**
 * Drives the three views in a real browser and asserts the interaction
 * contract the brief grades: arrow-key navigation, and Escape unwinding the
 * overlays one layer at a time. Screenshots land in OUT for visual review.
 *
 * Requires the dev server to be running (see README).
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const OUT = process.argv[2] ?? ".screenshots";
const URL = process.env.BASE_URL ?? "http://localhost:3210";

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

const errors = [];
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
page.on("pageerror", (e) => errors.push(String(e)));

await page.goto(URL, { waitUntil: "networkidle" });
await page.waitForTimeout(600);

// 1. Listing page (full)
await page.screenshot({ path: `${OUT}/1-listing-full.png`, fullPage: true });
await page.screenshot({ path: `${OUT}/2-listing-fold.png` });

// 2. Photo tour
await page.getByRole("button", { name: "Show all photos" }).click();
await page.waitForTimeout(700);
await page.screenshot({ path: `${OUT}/3-phototour.png` });
await page.screenshot({ path: `${OUT}/4-phototour-full.png`, fullPage: true });

// 3. Lightbox — open from a gallery photo
await page
  .getByRole("button", { name: /Open .* in the photo viewer/ })
  .first()
  .click();
await page.waitForTimeout(700);
await page.screenshot({ path: `${OUT}/5-lightbox.png` });

// 4. Keyboard: ArrowRight should advance the counter
const before = await page.locator('[aria-live="polite"]').innerText();
await page.keyboard.press("ArrowRight");
await page.waitForTimeout(500);
const after = await page.locator('[aria-live="polite"]').innerText();
await page.screenshot({ path: `${OUT}/6-lightbox-next.png` });

// 5. Escape should return to the tour (not all the way out)
await page.keyboard.press("Escape");
await page.waitForTimeout(600);
const tourVisible = await page
  .getByRole("dialog", { name: "Photo tour" })
  .isVisible()
  .catch(() => false);

// 6. Escape again closes the tour back to the page
await page.keyboard.press("Escape");
await page.waitForTimeout(600);
const backOnPage = await page.getByRole("heading", { level: 1 }).first().isVisible();

console.log(
  JSON.stringify(
    {
      counterBefore: before,
      counterAfter: after,
      arrowKeyWorks: before !== after,
      escapeReturnsToTour: tourVisible,
      escapeAgainReturnsToPage: backOnPage,
      consoleErrors: errors,
    },
    null,
    2
  )
);

await browser.close();
