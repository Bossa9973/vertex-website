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
    await page.waitForTimeout(60);
    const viewerClosing = await page.evaluate(() =>
      document.querySelector("#viewer")?.getAttribute("data-closing"),
    );
    await page.waitForTimeout(260);
    const viewerClosed = await page.evaluate(() =>
      !document.querySelector("#viewer")?.hasAttribute("open"),
    );

    // Test standalone VPS & Docker sections (ClipTabs + SmoothAccordion)
    await page.locator("#vps").scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.locator('#vps button[role="tab"]:has-text("Debian 13")').click();
    await page.locator('#vps button.accordion-trigger').click();
    await page.waitForTimeout(350);
    const vpsState = await page.evaluate(() => ({
      clipPath: document.querySelector("#vps .preset-tabs-active")?.style.clipPath,
      cmd: document.querySelector("#vps .console-body .console-line span:last-child")?.textContent,
      expanded: document.querySelector("#vps .accordion-trigger")?.getAttribute("aria-expanded"),
    }));
    await page.locator("#vps").screenshot({ path: path.join(OUT_DIR, "qa-vps-band-1440.png") });

    await page.locator("#docker").scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.locator('#docker button[role="tab"]:has-text("Node.js")').click();
    await page.waitForTimeout(350);
    const dockerState = await page.evaluate(() => ({
      clipPath: document.querySelector("#docker .preset-tabs-active")?.style.clipPath,
      cmd: document.querySelector("#docker .console-body .console-line span:last-child")?.textContent,
      litCount: document.querySelectorAll("#docker .pod-lit").length,
    }));
    await page.locator("#docker").screenshot({ path: path.join(OUT_DIR, "qa-docker-band-1440.png") });

    // Test FAQ SmoothAccordion
    await page.locator("#faq").scrollIntoViewIfNeeded();
    await page.locator("#faq .accordion-trigger").first().click();
    await page.waitForTimeout(300);
    const faqExpanded = await page.evaluate(() =>
      document.querySelector("#faq .accordion-trigger")?.getAttribute("aria-expanded"),
    );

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
    await pageM.waitForTimeout(280);
    const mobileMenuState = await pageM.evaluate(() => ({
      expanded: document.querySelector(".mobile-toggle")?.getAttribute("aria-expanded"),
      shellOpen: document.querySelector(".mobile-nav-shell")?.getAttribute("data-open"),
      inert: document.querySelector(".mobile-nav-shell")?.hasAttribute("inert"),
    }));
    await pageM.keyboard.press("Escape");
    await pageM.waitForTimeout(280);
    const mobileMenuAfterEsc = await pageM.evaluate(() => ({
      expanded: document.querySelector(".mobile-toggle")?.getAttribute("aria-expanded"),
      shellOpen: document.querySelector(".mobile-nav-shell")?.getAttribute("data-open"),
      inert: document.querySelector(".mobile-nav-shell")?.hasAttribute("inert"),
    }));
    await ctx390.close();

    console.log(JSON.stringify({
      imgCheck,
      blueprintState,
      viewerState,
      viewerClosing,
      viewerClosed,
      vpsState,
      dockerState,
      faqExpanded,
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
