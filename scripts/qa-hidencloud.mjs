import { firefox } from "playwright-core";
import fs from "node:fs/promises";

const OUT = "/root/vertex-website/docs/design-references";
await fs.mkdir(OUT, { recursive: true });

const browser = await firefox.launch({ headless: true });

async function checkRoute(route, name, viewport) {
  const ctx = await browser.newContext({ viewport });
  const page = await ctx.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => pageErrors.push(err.message));
  page.on("response", (res) => {
    if (res.status() >= 400 && !res.url().includes("/api/catalog")) {
      failedRequests.push(`${res.status()} ${res.url()}`);
    }
  });

  await page.goto(`http://127.0.0.1:3000${route}`, { waitUntil: "load", timeout: 45000 });
  await page.waitForTimeout(1200);

  // Scroll through to load lazy images
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 600) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(60);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);

  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });

  const stats = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll("img")];
    const broken = imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute("src"));
    return {
      scrollHeight: document.documentElement.scrollHeight,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      imgCount: imgs.length,
      brokenCount: broken.length,
      broken,
    };
  });

  // Interactive smoke tests for /hidencloud desktop
  const interactions = {};
  if (route === "/hidencloud" && viewport.width >= 1200) {
    await page.getByRole("button", { name: /^Annual/i }).click();
    await page.waitForTimeout(150);
    interactions.annualText = await page.locator("#hc-plans").innerText().then((t) => t.includes("/YEAR"));
    await page.getByRole("button", { name: /Monthly/i }).click();

    await page.getByRole("button", { name: /Show more comparisons/i }).click();
    await page.waitForTimeout(150);
    interactions.showMoreOpen = await page.locator("#hc-plans").innerText().then((t) => t.includes("SWAP:"));

    await page.fill('input[placeholder="Type your game name"]', "Rust");
    await page.waitForTimeout(150);
    await page.getByRole("button", { name: /Rust/i }).first().click();
    await page.waitForTimeout(150);
    interactions.rustSelected = await page.locator("section[aria-labelledby='game-selector-title']").innerText().then((t) => t.includes("Rust"));

    await page.locator("section[aria-label='Frequently Asked Questions'] button").first().click();
    await page.waitForTimeout(150);
    interactions.faqOpened = await page.locator("section[aria-label='Frequently Asked Questions'] button").first().getAttribute("aria-expanded");
  }

  console.log(JSON.stringify({ route, name, viewport, stats, interactions, consoleErrors, pageErrors, failedRequests }, null, 2));
  await ctx.close();
}

await checkRoute("/hidencloud", "clone-hidencloud-desktop", { width: 1440, height: 900 });
await checkRoute("/hidencloud", "clone-hidencloud-mobile", { width: 375, height: 812 });
await browser.close();
