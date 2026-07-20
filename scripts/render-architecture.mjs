import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import path from "node:path";

const html = pathToFileURL(path.resolve("docs/architecture.html")).href;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 1200 } });

await page.goto(html, { waitUntil: "networkidle" });
await page.screenshot({ path: "docs/architecture.png", fullPage: true });
await page.pdf({
  path: "docs/architecture.pdf",
  width: "1600px",
  height: "1180px",
  printBackground: true,
});

await browser.close();
console.log("wrote docs/architecture.png and docs/architecture.pdf");
