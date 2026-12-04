import fs from "node:fs/promises";
import path from "node:path";
import { firefox } from "playwright-core";

const BASE = process.env.QA_BASE_URL || "http://127.0.0.1:3099";
const OUT_DIR = path.resolve(process.cwd(), "docs/design-references/qa");

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const browser = await firefox.launch({ headless: true });
  const errors = [];

  try {
    // 1. Desktop 1440px
    const ctx1440 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx1440.newPage();
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(`console.error: ${m.text()}`);
    });

    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    await page.waitForTimeout(1700);

    // Reveal all sections
    const totalH = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= totalH; y += 500) {
      await page.evaluate((pos) => window.scrollTo({ top: pos, behavior: "instant" }), y);
      await page.waitForTimeout(120);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(350);

    await page.screenshot({ path: path.join(OUT_DIR, "qa-desktop-1440.png"), fullPage: true });

    // Check broken images & font loaded
    const imgCheck = await page.evaluate(() => {
      const imgs = [...document.querySelectorAll("img")];
      return {
        total: imgs.length,
        broken: imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src),
        fontsLoaded: [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family),
      };
    });

    // Test Blueprint toggle
    await page.click("#blueprint");
    await page.waitForTimeout(950);
    const blueprintState = await page.evaluate(() => ({
      pressed: document.querySelector("#blueprint")?.getAttribute("aria-pressed"),
      hasDrawingMode: document.querySelector(".machine-stage")?.classList.contains("drawing-mode"),
    }));
    await page.locator("section.hero").screenshot({ path: path.join(OUT_DIR, "qa-hero-blueprint-1440.png") });
    await page.click("#blueprint");
    await page.waitForTimeout(300);

    // Test 3D viewer modal
    await page.click("#inspect");
    await page.waitForTimeout(2000);
    const viewerState = await page.evaluate(() => ({
      open: document.querySelector("#viewer")?.hasAttribute("open"),
      hasCanvas: !!document.querySelector("#viewport canvas"),
      status: document.querySelector("#view-status")?.textContent,
      statusHidden: document.querySelector("#view-status")?.hasAttribute("hidden"),
    }));
    await page.screenshot({ path: path.join(OUT_DIR, "qa-viewer-modal-1440.png") });
    await page.click(".view-close");
    await page.waitForTimeout(250);

    // Test Credit calculator
    await page.locator('label.offer:has(input[value="30000"])').click();
    await page.locator('.resource[data-cost="500"] button[data-change="1"]').click();
    await page.locator('.resource[data-cost="500"] button[data-change="1"]').click();
    await page.locator('.resource[data-cost="2500"] button[data-change="1"]').click();
    await page.waitForTimeout(350);
    const calcActive = await page.evaluate(() => ({
      spent: document.querySelector("#spent")?.textContent,
      balanceLabel: document.querySelector("#balance-label")?.textContent,
      resetDisabled: document.querySelector("#reset")?.disabled,
    }));
    await page.click("#reset");
    await page.waitForTimeout(200);
    const calcReset = await page.evaluate(() => ({
      spent: document.querySelector("#spent")?.textContent,
      resetDisabled: document.querySelector("#reset")?.disabled,
    }));

    // Test Privacy & Terms
    const privRes = await page.goto(`${BASE}/privacy`, { waitUntil: "networkidle" });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT_DIR, "qa-privacy-1440.png"), fullPage: true });

    const termsRes = await page.goto(`${BASE}/terms`, { waitUntil: "networkidle" });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT_DIR, "qa-terms-1440.png"), fullPage: true });
    await ctx1440.close();

    // 2. Tablet 768px
    const ctx768 = await browser.newContext({ viewport: { width: 768, height: 1024 } });
    const pageT = await ctx768.newPage();
    await pageT.goto(`${BASE}/`, { waitUntil: "networkidle" });
    await pageT.waitForTimeout(1600);
    const hT = await pageT.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= hT; y += 500) {
      await pageT.evaluate((pos) => window.scrollTo({ top: pos, behavior: "instant" }), y);
      await pageT.waitForTimeout(100);
    }
    await pageT.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await pageT.waitForTimeout(300);
    await pageT.screenshot({ path: path.join(OUT_DIR, "qa-tablet-768.png"), fullPage: true });
    await ctx768.close();

    // 3. Mobile 390px
    const ctx390 = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const pageM = await ctx390.newPage();
    await pageM.goto(`${BASE}/`, { waitUntil: "networkidle" });
    await pageM.waitForTimeout(1600);
    const hM = await pageM.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= hM; y += 500) {
      await pageM.evaluate((pos) => window.scrollTo({ top: pos, behavior: "instant" }), y);
      await pageM.waitForTimeout(100);
    }
    await pageM.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await pageM.waitForTimeout(300);
    await pageM.screenshot({ path: path.join(OUT_DIR, "qa-mobile-390.png"), fullPage: true });

    await pageM.click(".mobile-toggle");
    await pageM.waitForTimeout(200);
    const mobileMenuState = await pageM.evaluate(() => ({
      expanded: document.querySelector(".mobile-toggle")?.getAttribute("aria-expanded"),
      navHidden: document.querySelector("#mobile-nav")?.hidden,
    }));
    await pageM.keyboard.press("Escape");
    await pageM.waitForTimeout(150);
    const mobileMenuAfterEsc = await pageM.evaluate(() => ({
      expanded: document.querySelector(".mobile-toggle")?.getAttribute("aria-expanded"),
      navHidden: document.querySelector("#mobile-nav")?.hidden,
    }));
    await ctx390.close();

    console.log(JSON.stringify({
      imgCheck,
      blueprintState,
      viewerState,
      calcActive,
      calcReset,
      privacyStatus: privRes?.status(),
      termsStatus: termsRes?.status(),
      mobileMenuState,
      mobileMenuAfterEsc,
      errors,
    }, null, 2));
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
