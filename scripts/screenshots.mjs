// Full-page screenshots of key pages at the required viewports.
// Usage: node scripts/screenshots.mjs [baseUrl] [outDir]
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:3000";
const out = process.argv[3] ?? "docs/screenshots";
const only = process.env.ONLY?.split(",");
mkdirSync(out, { recursive: true });

const viewports = [
  ["360x800", 360, 800], ["375x812", 375, 812], ["390x844", 390, 844], ["430x932", 430, 932],
  ["768x1024", 768, 1024], ["1024x768", 1024, 768], ["1440x900", 1440, 900],
];
const pages = [
  ["home", "/"], ["shop", "/shop"], ["product", "/shop/royal-blue-jamdani-frock-with-tissue-border"], ["about", "/about"], ["contact", "/contact"],
];

const browser = await chromium.launch();
for (const [vname, w, h] of viewports) {
  if (only && !only.includes(vname)) continue;
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: "reduce", isMobile: w < 768, hasTouch: w < 768 });
  const page = await ctx.newPage();
  for (const [pname, path] of pages) {
    if (process.env.PAGES && !process.env.PAGES.split(",").includes(pname)) continue;
    await page.goto(base + path, { waitUntil: "networkidle" });
    // Scroll through so lazy images and in-view reveals resolve.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(600);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await page.screenshot({ path: `${out}/${pname}-${vname}.png`, fullPage: true });
    console.log(`${pname} ${vname}${overflow > 0 ? `  OVERFLOW ${overflow}px` : ""}`);
  }
  await ctx.close();
}
await browser.close();
