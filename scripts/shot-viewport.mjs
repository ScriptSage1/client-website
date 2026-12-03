// Viewport (first-screen) screenshots of given paths at desktop and mobile.
// Usage: node scripts/shot-viewport.mjs <base> <outDir> /path1 /path2 ...
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
const [base, out, ...paths] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const b = await chromium.launch();
for (const [n, w, h] of [["d", 1440, 900], ["m", 390, 844]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 768, hasTouch: w < 768, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  p.on("console", (m) => m.type() === "error" && console.log("console error:", m.text().slice(0, 300)));
  for (const path of paths) {
    await p.goto(base + path, { waitUntil: "networkidle" });
    if (process.env.FULL === "1") {
      await p.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 90)); }
        window.scrollTo(0, 0);
      });
      await p.waitForLoadState("networkidle");
    }
    await p.waitForTimeout(700);
    if (n === "d") for (const m of await p.evaluate(() => window.__errs ?? [])) console.log("console:", m);
    await p.screenshot({ path: `${out}/${path.replace(/\W+/g, "_")}-${n}.png`, fullPage: process.env.FULL === "1" });
  }
  await ctx.close();
}
await b.close();
