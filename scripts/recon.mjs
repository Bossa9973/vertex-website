import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
let playwright;
try {
  playwright = require("playwright-core");
} catch {
  playwright = require("/root/vertex-website/node_modules/playwright-core");
}

const CHROME_PATH = "/root/.cache/ms-playwright/chromium-1255/chrome-linux-arm64/chrome";
const REF_DIR = path.resolve(process.cwd(), "docs/design-references");
const RESEARCH_DIR = path.resolve(process.cwd(), "docs/research");

const PROPS = [
  "fontSize", "fontWeight", "fontFamily", "lineHeight", "letterSpacing", "color",
  "textTransform", "textDecoration", "backgroundColor", "background",
  "padding", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft",
  "margin", "marginTop", "marginRight", "marginBottom", "marginLeft",
  "width", "height", "maxWidth", "minWidth", "maxHeight", "minHeight",
  "display", "flexDirection", "justifyContent", "alignItems", "gap",
  "gridTemplateColumns", "gridTemplateRows",
  "borderRadius", "border", "borderTop", "borderBottom", "borderLeft", "borderRight",
  "boxShadow", "overflow", "overflowX", "overflowY",
  "position", "top", "right", "bottom", "left", "zIndex",
  "opacity", "transform", "transition", "cursor",
  "objectFit", "objectPosition", "mixBlendMode", "filter", "backdropFilter",
  "whiteSpace", "textOverflow"
];

async function extractSection(page, selector) {
  return page.evaluate(({ selector, props }) => {
    const el = document.querySelector(selector);
    if (!el) return { error: "Element not found: " + selector };
    function extractStyles(element) {
      const cs = getComputedStyle(element);
      const styles = {};
      for (const p of props) {
        const v = cs[p];
        if (v && v !== "none" && v !== "normal" && v !== "auto" && v !== "0px" && v !== "rgba(0, 0, 0, 0)") {
          styles[p] = v;
        }
      }
      return styles;
    }
    function walk(element, depth) {
      if (depth > 4) return null;
      const children = [...element.children];
      return {
        tag: element.tagName.toLowerCase(),
        id: element.id || undefined,
        classes: element.className?.toString().split(" ").filter(Boolean).slice(0, 5).join(" ") || undefined,
        rect: (() => {
          const r = element.getBoundingClientRect();
          return { w: Math.round(r.width), h: Math.round(r.height) };
        })(),
        text: element.childNodes.length === 1 && element.childNodes[0].nodeType === 3
          ? element.textContent.trim().slice(0, 200)
          : undefined,
        styles: extractStyles(element),
        images: element.tagName === "IMG"
          ? { src: element.src, alt: element.alt, naturalWidth: element.naturalWidth, naturalHeight: element.naturalHeight }
          : undefined,
        childCount: children.length,
        children: children.slice(0, 20).map((c) => walk(c, depth + 1)).filter(Boolean),
      };
    }
    return walk(el, 0);
  }, { selector, props: PROPS });
}

async function main() {
  await fs.mkdir(REF_DIR, { recursive: true });
  await fs.mkdir(RESEARCH_DIR, { recursive: true });

  const browser = await playwright.firefox.launch({
    headless: true,
  });

  try {
    // 1. Desktop 1440px full sweep
    const ctxDesktop = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const page = await ctxDesktop.newPage();
    await page.goto("https://nodaroo.com/", { waitUntil: "networkidle" });
    await page.waitForTimeout(1800); // let intro wipe & layer images settle

    // Scroll through page so IntersectionObserver reveals everything for full-page screenshot
    const totalHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= totalHeight; y += 500) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(150);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);

    await page.screenshot({ path: path.join(REF_DIR, "live-desktop-1440.png"), fullPage: true });
    console.log("Captured live-desktop-1440.png");

    // Asset discovery
    const assets = await page.evaluate(() => ({
      images: [...document.querySelectorAll("img")].map((img) => ({
        src: img.src || img.currentSrc,
        alt: img.alt,
        width: img.naturalWidth,
        height: img.naturalHeight,
        classes: img.className,
        parentClasses: img.parentElement?.className,
        siblings: img.parentElement ? [...img.parentElement.querySelectorAll("img")].length : 0,
        position: getComputedStyle(img).position,
        zIndex: getComputedStyle(img).zIndex,
      })),
      videos: [...document.querySelectorAll("video")].map((v) => ({
        src: v.src || v.querySelector("source")?.src,
        poster: v.poster,
      })),
      backgroundImages: [...document.querySelectorAll("*")]
        .filter((el) => {
          const bg = getComputedStyle(el).backgroundImage;
          return bg && bg !== "none";
        })
        .map((el) => ({
          url: getComputedStyle(el).backgroundImage,
          element: el.tagName + "." + (el.className?.toString().split(" ")[0] || ""),
        })),
      svgCount: document.querySelectorAll("svg").length,
      fonts: [...new Set([...document.querySelectorAll("*")].slice(0, 200).map((el) => getComputedStyle(el).fontFamily))],
      favicons: [...document.querySelectorAll('link[rel*="icon"]')].map((l) => ({ href: l.href, sizes: l.sizes?.toString() })),
      smoothScrollCheck: {
        htmlClasses: document.documentElement.className,
        bodyClasses: document.body.className,
        scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
        scrollPaddingTop: getComputedStyle(document.documentElement).scrollPaddingTop,
      },
    }));
    await fs.writeFile(path.join(RESEARCH_DIR, "assets-discovery.json"), JSON.stringify(assets, null, 2));

    // Per-section computed styles + screenshots
    const sections = [
      { name: "header", selector: "header.topbar" },
      { name: "hero", selector: "section.hero" },
      { name: "techstrip", selector: "div.techstrip" },
      { name: "platform", selector: "section#platform" },
      { name: "credits", selector: "section#credits" },
      { name: "faq", selector: "section#faq" },
      { name: "start-band", selector: "div.start-band" },
      { name: "footer", selector: "footer.site-foot" },
    ];

    const extracted = { desktop1440: {}, states: {} };
    for (const s of sections) {
      extracted.desktop1440[s.name] = await extractSection(page, s.selector);
      const loc = page.locator(s.selector);
      if (s.name !== "header") {
        await page.evaluate((sel) => {
          const el = document.querySelector(sel);
          if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
        }, s.selector);
        await page.waitForTimeout(250);
      } else {
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await page.waitForTimeout(150);
      }
      await loc.screenshot({ path: path.join(REF_DIR, `section-${s.name}-1440.png`) });
      console.log(`Captured section-${s.name}-1440.png`);
    }

    // Multi-state captures
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    const scroll0State = await page.evaluate(() => ({
      readingProgressTransform: getComputedStyle(document.querySelector(".reading-progress")).transform,
      stageScrollVar: document.querySelector(".machine-stage").style.getPropertyValue("--scroll"),
      stageSpreadVar: document.querySelector(".machine-stage").style.getPropertyValue("--spread"),
      headerHeight: document.querySelector("header.topbar").getBoundingClientRect().height,
    }));
    await page.evaluate(() => window.scrollTo(0, 400));
    await page.waitForTimeout(250);
    const scroll400State = await page.evaluate(() => ({
      readingProgressTransform: getComputedStyle(document.querySelector(".reading-progress")).transform,
      stageScrollVar: document.querySelector(".machine-stage").style.getPropertyValue("--scroll"),
      stageSpreadVar: document.querySelector(".machine-stage").style.getPropertyValue("--spread"),
      headerHeight: document.querySelector("header.topbar").getBoundingClientRect().height,
    }));
    extracted.states.scroll = { at0: scroll0State, at400: scroll400State };

    // Blueprint mode toggle
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);
    await page.click("#blueprint");
    await page.waitForTimeout(950);
    await page.locator("section.hero").screenshot({ path: path.join(REF_DIR, "section-hero-blueprint-1440.png") });
    extracted.states.blueprintActive = await page.evaluate(() => ({
      pressed: document.querySelector("#blueprint").getAttribute("aria-pressed"),
      stageClasses: document.querySelector(".machine-stage").className,
      blueprintClipPath: getComputedStyle(document.querySelector(".blueprint-image")).clipPath,
      guideOpacity: getComputedStyle(document.querySelector(".drawing-guide")).opacity,
    }));
    await page.click("#blueprint");
    await page.waitForTimeout(400);

    // 3D Viewer modal
    await page.click("#inspect");
    await page.waitForTimeout(2000);
    await page.screenshot({ path: path.join(REF_DIR, "section-viewer-modal-1440.png") });
    extracted.states.viewerModal = await extractSection(page, "dialog#viewer");
    await page.click(".view-close");
    await page.waitForTimeout(300);

    // Credits interactive test: select $25 (30,000 cr) and add Memory x2 + IPv4 x1
    await page.locator("section#credits").scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await page.locator('label.offer:has(input[value="30000"])').click();
    await page.locator('.resource[data-cost="500"] button[data-change="1"]').click();
    await page.locator('.resource[data-cost="500"] button[data-change="1"]').click();
    await page.locator('.resource[data-cost="2500"] button[data-change="1"]').click();
    await page.waitForTimeout(350);
    extracted.states.creditsInteractive = await page.evaluate(() => ({
      spent: document.querySelector("#spent").textContent,
      balanceLabel: document.querySelector("#balance-label").textContent,
      allocation: document.querySelector(".allocation-meter").style.getPropertyValue("--allocation"),
      resetDisabled: document.querySelector("#reset").disabled,
    }));
    await page.locator("section#credits").screenshot({ path: path.join(REF_DIR, "section-credits-active-1440.png") });

    // Platform details expanded
    await page.locator("section#platform").scrollIntoViewIfNeeded();
    await page.locator(".runtime.vps summary").click();
    await page.locator(".runtime.docker summary").click();
    await page.waitForTimeout(350);
    await page.locator("section#platform").screenshot({ path: path.join(REF_DIR, "section-platform-expanded-1440.png") });

    // FAQ expanded
    await page.locator("section#faq").scrollIntoViewIfNeeded();
    await page.locator(".questions details:first-child summary").click();
    await page.waitForTimeout(350);
    await page.locator("section#faq").screenshot({ path: path.join(REF_DIR, "section-faq-expanded-1440.png") });

    // Privacy & Terms desktop
    await page.goto("https://nodaroo.com/privacy/index.html", { waitUntil: "networkidle" });
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(REF_DIR, "live-privacy-1440.png"), fullPage: true });
    extracted.desktop1440.privacy = await extractSection(page, "body.policy-page");

    await page.goto("https://nodaroo.com/terms/index.html", { waitUntil: "networkidle" });
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(REF_DIR, "live-terms-1440.png"), fullPage: true });
    extracted.desktop1440.terms = await extractSection(page, "body.policy-page");
    await ctxDesktop.close();

    // 2. Tablet 768px
    const ctxTablet = await browser.newContext({ viewport: { width: 768, height: 1024 }, deviceScaleFactor: 1 });
    const pageT = await ctxTablet.newPage();
    await pageT.goto("https://nodaroo.com/", { waitUntil: "networkidle" });
    await pageT.waitForTimeout(1600);
    const hT = await pageT.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= hT; y += 500) {
      await pageT.evaluate((pos) => window.scrollTo(0, pos), y);
      await pageT.waitForTimeout(100);
    }
    await pageT.evaluate(() => window.scrollTo(0, 0));
    await pageT.waitForTimeout(400);
    await pageT.screenshot({ path: path.join(REF_DIR, "live-tablet-768.png"), fullPage: true });
    console.log("Captured live-tablet-768.png");
    await ctxTablet.close();

    // 3. Mobile 390px
    const ctxMobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    const pageM = await ctxMobile.newPage();
    await pageM.goto("https://nodaroo.com/", { waitUntil: "networkidle" });
    await pageM.waitForTimeout(1600);
    const hM = await pageM.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= hM; y += 500) {
      await pageM.evaluate((pos) => window.scrollTo(0, pos), y);
      await pageM.waitForTimeout(100);
    }
    await pageM.evaluate(() => window.scrollTo(0, 0));
    await pageM.waitForTimeout(400);
    await pageM.screenshot({ path: path.join(REF_DIR, "live-mobile-390.png"), fullPage: true });
    console.log("Captured live-mobile-390.png");

    // Mobile nav open state
    await pageM.click(".mobile-toggle");
    await pageM.waitForTimeout(250);
    await pageM.screenshot({ path: path.join(REF_DIR, "live-mobile-nav-open-390.png") });
    extracted.states.mobileNavOpen = await pageM.evaluate(() => ({
      expanded: document.querySelector(".mobile-toggle").getAttribute("aria-expanded"),
      navHidden: document.querySelector("#mobile-nav").hidden,
      navDisplay: getComputedStyle(document.querySelector("#mobile-nav")).display,
      navRect: document.querySelector("#mobile-nav").getBoundingClientRect(),
    }));

    await pageM.goto("https://nodaroo.com/privacy/index.html", { waitUntil: "networkidle" });
    await pageM.waitForTimeout(300);
    await pageM.screenshot({ path: path.join(REF_DIR, "live-privacy-390.png"), fullPage: true });

    await pageM.goto("https://nodaroo.com/terms/index.html", { waitUntil: "networkidle" });
    await pageM.waitForTimeout(300);
    await pageM.screenshot({ path: path.join(REF_DIR, "live-terms-390.png"), fullPage: true });
    await ctxMobile.close();

    await fs.writeFile(path.join(RESEARCH_DIR, "extracted-computed-styles.json"), JSON.stringify(extracted, null, 2));
    console.log("Recon complete!");
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
