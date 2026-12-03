import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import data from "../../src/data/products.json" with { type: "json" };

import type { Product } from "../../src/lib/catalog";

const products = data.products as unknown as Product[];
const WA = "https://wa.me/919789469849?text=";
const pages = ["/", "/shop", `/shop/${products[0].slug}`, "/about", "/contact"];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
  });
}

test.describe("homepage", () => {
  test("renders hero, sections and brand", async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Everyday elegance");
    await expect(page.getByRole("link", { name: "Ramanalayas home" })).toBeVisible();
    for (const h of ["Three ways to wear Ramanalayas", "Just arrived", "Every piece shown up close, on camera", "A boutique that began with a question in the comments", "Ask us about any piece"]) {
      await expect(page.getByRole("heading", { name: h })).toBeVisible();
    }
    await expect(page).toHaveTitle(/Ramanalayas/);
    expect(errors, errors.join("\n")).toEqual([]);
  });
});

test.describe("navigation", () => {
  test("main links reach each page", async ({ page, isMobile }) => {
    await page.goto("/");
    if (isMobile) {
      await page.getByRole("button", { name: "Open menu" }).click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible();
      await dialog.getByRole("link", { name: "Our story" }).click();
    } else {
      await page.getByRole("banner").getByRole("link", { name: "Our story" }).click();
    }
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Clothes we would wear ourselves");
    await page.getByRole("contentinfo").getByRole("link", { name: "The collection" }).click();
    await expect(page).toHaveURL(/\/shop$/);
  });

  test("mobile menu opens, traps focus and closes", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link", { name: "The collection" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("button", { name: "Close menu" }).click();
    await expect(page.getByRole("dialog")).toBeHidden();
  });
});

test.describe("shop", () => {
  test("lists every product", async ({ page }) => {
    await page.goto("/shop");
    await expect(page.getByText(`${products.length} pieces`, { exact: true })).toBeVisible();
    await expect(page.locator("main article")).toHaveCount(products.length);
  });

  test("style filter shows only frocks and updates the URL", async ({ page }) => {
    await page.goto("/shop");
    await page.getByRole("button", { name: "Frocks", exact: true }).click();
    await expect(page).toHaveURL(/style=Frock/);
    const frocks = products.filter((p) => p.style === "Frock");
    await expect(page.locator("main article")).toHaveCount(frocks.length);
    for (const f of frocks) await expect(page.getByRole("heading", { name: f.name, exact: true })).toBeVisible();
  });

  test("occasion filter and clear", async ({ page }) => {
    await page.goto("/shop?occasion=Festive+%26+party");
    const festive = products.filter((p) => p.occasions.includes("Festive & party"));
    await expect(page.locator("main article")).toHaveCount(festive.length);
    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect(page.locator("main article")).toHaveCount(products.length);
  });

  test("search finds jamdani pieces", async ({ page }) => {
    await page.goto("/shop");
    await page.getByRole("searchbox", { name: "Search the collection" }).locator("visible=true").fill("jamdani");
    const expected = products.filter((p) => [p.name, p.fabric, p.summary, ...p.details, ...p.colours].join(" ").toLowerCase().includes("jamdani"));
    await expect(page.locator("main article")).toHaveCount(expected.length);
    await expect(page).toHaveURL(/q=jamdani/);
  });

  test("search with no results shows guidance", async ({ page }) => {
    await page.goto("/shop?q=zzzz");
    await expect(page.getByText("Nothing matches those filters")).toBeVisible();
  });

  test("sorting by price is ascending and unpriced pieces come last", async ({ page }) => {
    await page.goto("/shop?sort=price-asc");
    const texts = await page.locator("main article").evaluateAll((els) => els.map((e) => e.textContent ?? ""));
    const prices = texts.map((t) => {
      const m = t.match(/₹([\d,]+)/);
      return m ? Number(m[1].replace(/,/g, "")) : null;
    });
    const priced = prices.filter((x): x is number => x !== null);
    expect(priced).toEqual([...priced].sort((a, b) => a - b));
    const firstNull = prices.indexOf(null);
    if (firstNull >= 0) expect(prices.slice(firstNull).every((x) => x === null)).toBe(true);
  });

  test("fabric filter", async ({ page }) => {
    await page.goto("/shop");
    await page.getByRole("button", { name: /^Filter/ }).click();
    await page.getByRole("dialog").getByRole("combobox", { name: "Fabric" }).selectOption("Mul chanderi");
    await page.getByRole("dialog").getByRole("button", { name: /^Show/ }).click();
    await expect(page.locator("main article")).toHaveCount(products.filter((p) => p.fabric === "Mul chanderi").length);
  });

  test("all product images load", async ({ page }) => {
    await page.goto("/shop");
    await scrollThrough(page);
    await page.waitForLoadState("networkidle");
    const broken = await page.locator("main article img").evaluateAll((imgs) =>
      (imgs as HTMLImageElement[]).filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
    );
    expect(broken).toEqual([]);
  });
});

test.describe("product detail", () => {
  test("card opens product page with details and enquiry", async ({ page }) => {
    const p = products.find((x) => x.priceConfidence === "high")!;
    await page.goto("/shop");
    await page.locator("main article").filter({ has: page.getByRole("heading", { name: p.name, exact: true }) }).getByRole("link").first().click();
    await expect(page).toHaveURL(new RegExp(`/shop/${p.slug}$`));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(p.name);
    await expect(page.getByText(`₹${p.price!.toLocaleString("en-IN")}`).first()).toBeVisible();
    await expect(page.getByText(p.fabric!, { exact: true }).first()).toBeVisible();
  });

  test("WhatsApp enquiry link is encoded and names the product", async ({ page, isMobile }) => {
    const p = products[3];
    await page.goto(`/shop/${p.slug}`);
    const link = isMobile ? page.getByRole("link", { name: "Enquire" }) : page.getByRole("link", { name: "Ask about this piece on WhatsApp" });
    const href = await link.getAttribute("href");
    expect(href!.startsWith(WA)).toBe(true);
    const msg = decodeURIComponent(href!.slice(WA.length));
    expect(msg).toContain(p.name);
    expect(msg).toContain(p.id.toUpperCase());
    expect(msg).toContain("current price, sizes and availability");
    expect(href).not.toMatch(/ /);
    expect(await link.getAttribute("target")).toBe("_blank");
    expect(await link.getAttribute("rel")).toContain("noopener");
  });

  test("estimated and conflicting prices are marked approximate", async ({ page }) => {
    for (const p of products.filter((x) => x.priceConfidence !== "high").slice(0, 2)) {
      await page.goto(`/shop/${p.slug}`);
      await expect(page.locator("h1 + div")).toContainText("approx.");
      await expect(page.locator("main")).not.toContainText("₹0");
    }
  });

  test("gallery thumbnails switch the photo", async ({ page }) => {
    await page.goto(`/shop/${products[5].slug}`);
    const tabs = page.getByRole("tab");
    await expect(tabs).toHaveCount(products[5].images.length + 1);
    await tabs.nth(1).click();
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  });

  test("mobile shows a sticky enquiry bar", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await page.goto(`/shop/${products[0].slug}`);
    const bar = page.getByRole("link", { name: "Enquire" });
    await expect(bar).toBeInViewport();
    await page.mouse.wheel(0, 3000);
    await expect(bar).toBeInViewport();
  });

  test("unknown product returns 404", async ({ page }) => {
    const res = await page.goto("/shop/not-a-real-dress");
    expect(res?.status()).toBe(404);
    await expect(page.getByText("This page has moved on")).toBeVisible();
  });
});

test.describe("contact", () => {
  test("enquiry form composes a WhatsApp message", async ({ page, context }) => {
    // Never contact WhatsApp from tests: answer wa.me locally and inspect the URL.
    await context.route("https://wa.me/**", (route) => route.fulfill({ status: 200, contentType: "text/plain", body: "stub" }));
    await page.goto("/contact");
    await page.getByLabel(/Your name/).fill("Lakshmi");
    await page.getByLabel("A piece you liked").selectOption({ index: 2 });
    await page.getByLabel("Size", { exact: true }).selectOption("L");
    const preview = page.getByText(/^Hi Ramanalayas! I'm Lakshmi\./);
    await expect(preview).toContainText("My size is L.");
    const [popup] = await Promise.all([context.waitForEvent("page"), page.getByRole("button", { name: "Open in WhatsApp" }).click()]);
    const url = new URL(popup.url());
    expect(url.host + url.pathname).toBe("wa.me/919789469849");
    expect(url.searchParams.get("text")).toContain("I'm interested in");
    await popup.close();
  });
});

test.describe("quality gates", () => {
  for (const path of pages) {
    test(`no console errors or horizontal overflow: ${path}`, async ({ page }) => {
      const errors = collectErrors(page);
      await page.goto(path);
      await scrollThrough(page);
      // Compare with the device width: on mobile emulation innerWidth grows with overflowing content.
      const width = page.viewportSize()!.width;
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(scrollWidth).toBeLessThanOrEqual(width);
      expect(errors, errors.join("\n")).toEqual([]);
    });

    test(`accessibility (axe, serious and critical): ${path}`, async ({ page }) => {
      await page.goto(path);
      await scrollThrough(page);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      const bad = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(bad.map((v) => `${v.id}: ${v.help} (${v.nodes.length}) ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
    });
  }

  test("no broken internal links", async ({ page, request, isMobile }) => {
    test.skip(isMobile, "run once");
    const seen = new Set<string>();
    for (const path of ["/", "/shop", "/about", "/contact", `/shop/${products[10].slug}`]) {
      await page.goto(path);
      const hrefs = await page.locator("a[href^='/']").evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute("href")!));
      hrefs.forEach((h) => seen.add(h.split("#")[0]));
    }
    products.forEach((p) => seen.add(`/shop/${p.slug}`));
    const failures: string[] = [];
    for (const href of seen) {
      const res = await request.get(href);
      if (res.status() >= 400) failures.push(`${href} → ${res.status()}`);
    }
    expect(failures).toEqual([]);
  });

  test("keyboard: skip link and visible focus", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop keyboard");
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
    await page.keyboard.press("Tab");
    const outline = await page.evaluate(() => getComputedStyle(document.activeElement as Element).outlineStyle);
    expect(outline).not.toBe("none");
  });

  test("no unverified shipping claims or popularity badges", async ({ page }) => {
    for (const path of ["/", "/shop", `/shop/${products[0].slug}`, "/contact"]) {
      await page.goto(path);
      await expect(page.locator("body")).not.toContainText(/free shipping|loved in store|best ?seller/i);
    }
  });

  test("robots blocks indexing until launch; sitemap lists products", async ({ request }) => {
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Disallow: /");
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain(`/shop/${products[0].slug}`);
  });

  test("no Product structured data while products await owner approval", async ({ page }) => {
    await page.goto(`/shop/${products[0].slug}`);
    const ld = await page.locator("script[type='application/ld+json']").allTextContents();
    expect(ld.some((t) => t.includes('"Product"'))).toBe(false);
  });
});
