import { firefox } from "playwright-core";
import fs from "node:fs/promises";

const OUT = "/root/vertex-website/docs/design-references";
await fs.mkdir(OUT, { recursive: true });

const browser = await firefox.launch({ headless: true });

async function verify(route, tag, viewport) {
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
  await page.waitForTimeout(1000);

  const totalH = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < totalH; y += 650) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(60);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);

  await page.screenshot({ path: `${OUT}/${tag}.png`, fullPage: true });

  const stats = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll("img")].filter((i) => {
      const style = getComputedStyle(i);
      return style.display !== "none" && style.visibility !== "hidden";
    });
    const broken = imgs
      .filter((i) => !i.complete || i.naturalWidth === 0)
      .map((i) => i.getAttribute("src"));
    return {
      scrollHeight: document.documentElement.scrollHeight,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      visibleImgs: imgs.length,
      brokenCount: broken.length,
      broken,
    };
  });

  const checks = {};

  if (route === "/" && viewport.width >= 1200) {
    // 1. Test Free -> Paid pricing toggle
    await page.getByRole("button", { name: /Paid \(Dedicated IPv4\)/i }).click();
    await page.waitForTimeout(200);
    checks.paidToggleWorks = await page.locator("#pricing").innerText().then((t) => t.includes("Dedicated KVM Starter"));
    await page.getByRole("button", { name: /Free \(BOLTs\)/i }).click();
    await page.waitForTimeout(150);

    // 2. Test Console interactive step switch
    await page.getByRole("button", { name: /2\. Live Output/i }).click();
    await page.waitForTimeout(150);
    checks.consoleLiveOutput = await page.locator("#console").innerText().then((t) => t.includes("cloudflared"));

    // 3. Test adaptive on-light navbar over light editorial band
    await page.locator("#specs-heading").scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    checks.headerOnLight = await page.locator("header.vh-hd").evaluate((el) => el.classList.contains("on-light"));
    await page.screenshot({ path: `${OUT}/qa-home-light-header.png`, fullPage: false });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);

    // 4. Test Services dropdown
    await page.getByRole("button", { name: /^Services$/i }).click();
    await page.waitForTimeout(150);
    checks.servicesDropdownOpen = await page.locator("header.vh-hd").innerText().then((t) => t.includes("1-Click Pterodactyl"));
  }

  if (route === "/hidencloud" && viewport.width >= 1200) {
    await page.getByRole("button", { name: /^Annual/i }).click();
    await page.waitForTimeout(200);
    checks.annualPrice = await page.locator("#hc-plans").innerText().then((t) => t.includes("/YEAR"));
    await page.getByRole("button", { name: /Show more comparisons/i }).click();
    await page.waitForTimeout(200);
    checks.showMoreSpecs = await page.locator("#hc-plans").innerText().then((t) => t.includes("SWAP:"));
    await page.fill('input[placeholder="Type your game name"]', "Rust");
    await page.waitForTimeout(150);
    await page.getByRole("button", { name: /Rust/i }).first().click();
    await page.waitForTimeout(150);
    checks.rustSelected = await page.locator("section[aria-labelledby='game-selector-title']").innerText().then((t) => t.includes("Rust"));
    await page.locator("section[aria-label='Frequently Asked Questions'] button").first().click();
    await page.waitForTimeout(150);
    checks.faqExpanded = await page.locator("section[aria-label='Frequently Asked Questions'] button").first().getAttribute("aria-expanded");
  }

  console.log(JSON.stringify({ route, tag, viewport, stats, checks, consoleErrors, pageErrors, failedRequests }, null, 2));
  await ctx.close();
}

await verify("/", "qa-home-desktop", { width: 1440, height: 900 });
await verify("/", "qa-home-mobile", { width: 375, height: 812 });
await verify("/hidencloud", "qa-hidencloud-desktop", { width: 1440, height: 900 });
await verify("/hidencloud", "qa-hidencloud-mobile", { width: 375, height: 812 });
await verify("/weirdhost", "qa-weirdhost-desktop", { width: 1440, height: 900 });
await verify("/weirdhost", "qa-weirdhost-mobile", { width: 375, height: 812 });
await verify("/plans", "qa-plans-desktop", { width: 1440, height: 900 });

await browser.close();
