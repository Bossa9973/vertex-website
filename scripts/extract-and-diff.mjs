import fs from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { firefox } from "playwright-core";

const ROOT = process.cwd();
const SRC_REF_DIR = path.join(ROOT, "docs/research/source-reference");
const PUBLIC_DIR = path.join(ROOT, "public");
const REF_IMG_DIR = path.join(ROOT, "docs/design-references");
const QA_IMG_DIR = path.join(ROOT, "docs/design-references/qa");
const RESEARCH_DIR = path.join(ROOT, "docs/research");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".glb": "model/gltf-binary",
  ".svg": "image/svg+xml",
};

function startRefServer(port = 3098) {
  const routes = new Map([
    ["/", path.join(SRC_REF_DIR, "index.html")],
    ["/index.html", path.join(SRC_REF_DIR, "index.html")],
    ["/style.css", path.join(SRC_REF_DIR, "style.css")],
    ["/motion.css", path.join(SRC_REF_DIR, "motion.css")],
    ["/legal.css", path.join(SRC_REF_DIR, "legal.css")],
    ["/app.js", path.join(SRC_REF_DIR, "app.js")],
    ["/assets/viewer.js", path.join(SRC_REF_DIR, "viewer.js")],
    ["/privacy", path.join(SRC_REF_DIR, "privacy.html")],
    ["/privacy/", path.join(SRC_REF_DIR, "privacy.html")],
    ["/privacy/index.html", path.join(SRC_REF_DIR, "privacy.html")],
    ["/terms", path.join(SRC_REF_DIR, "terms.html")],
    ["/terms/", path.join(SRC_REF_DIR, "terms.html")],
    ["/terms/index.html", path.join(SRC_REF_DIR, "terms.html")],
  ]);

  const server = http.createServer(async (req, res) => {
    try {
      const urlPath = (req.url || "/").split("?")[0];
      let filePath = routes.get(urlPath);
      if (!filePath) {
        const safeRel = path.normalize(urlPath).replace(/^(\.\.(\/|\\|$))+/, "");
        filePath = path.join(PUBLIC_DIR, safeRel);
      }
      const data = await fs.readFile(filePath);
      const ext = path.extname(filePath);
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end("Not Found");
    }
  });

  return new Promise((resolve) => {
    server.listen(port, "127.0.0.1", () => resolve(server));
  });
}

const COMPARE_PROPS = [
  "display", "position", "fontFamily", "fontSize", "fontWeight", "lineHeight",
  "letterSpacing", "color", "backgroundColor", "paddingTop", "paddingRight",
  "paddingBottom", "paddingLeft", "marginTop", "marginBottom", "borderTopWidth",
  "borderBottomWidth", "borderRadius", "gap", "gridTemplateColumns",
  "minHeight", "maxWidth", "textTransform", "textDecorationLine",
];

const LANDING_SELECTORS = [
  "body",
  "header.topbar",
  ".navrow",
  ".wordmark",
  ".wordmark img",
  ".desktop-nav",
  ".desktop-nav a",
  ".navrow .btn.dark",
  ".mobile-toggle",
  "section.hero",
  ".hero-wrap",
  ".hero .eyebrow",
  ".hero h1",
  ".hero .intro",
  ".hero-actions .btn.primary",
  ".hero-actions .btn.quiet",
  ".machine-stage",
  "#blueprint",
  "#inspect",
  ".techstrip",
  ".techrow",
  ".strip-label",
  ".techbrand",
  "section#platform",
  "#platform h2",
  ".platform-grid",
  ".runtime.vps",
  ".runtime.docker",
  ".runtime h3",
  ".runtime summary",
  ".roundplus",
  "section#credits",
  ".budget",
  ".topups",
  ".offer",
  ".offer strong",
  ".catalog",
  "#reset",
  ".resource",
  ".stepper",
  ".stepper button",
  ".stepper output",
  ".allocation-meter",
  ".budget-summary",
  "#spent",
  "#remaining",
  "section#faq",
  ".faq h2",
  ".questions summary",
  ".start-band",
  ".start-band h2",
  "footer.site-foot",
  ".foot-row",
  ".foot-row .wordmark",
  ".foot-row .wordmark img",
  ".foot-row small",
];

const LEGAL_SELECTORS = [
  ".policy-page",
  ".policy-header",
  ".policy-brand",
  ".policy-brand img",
  ".policy-header a.policy-dashboard",
  ".policy-intro",
  ".policy-crumb",
  ".policy-intro h1",
  ".policy-intro p",
  ".policy-date",
  ".policy-layout",
  ".policy-toc",
  ".policy-toc summary",
  ".policy-toc a",
  ".policy-text section",
  ".policy-text h2",
  ".policy-text p",
  ".policy-text ul",
  ".policy-footer",
  ".policy-footer .policy-brand img",
];

async function capturePageMetrics(page, selectors) {
  return page.evaluate(({ selectors, props }) => {
    const out = {
      docHeight: document.documentElement.scrollHeight,
      docWidth: document.documentElement.scrollWidth,
      fontsLoaded: [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family),
      brokenImages: [...document.querySelectorAll("img")]
        .filter((i) => !i.complete || i.naturalWidth === 0)
        .map((i) => i.getAttribute("src")),
      elements: {},
    };
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (!el) {
        out.elements[sel] = null;
        continue;
      }
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const styles = {};
      for (const p of props) {
        styles[p] = cs[p];
      }
      out.elements[sel] = {
        rect: {
          w: Math.round(r.width * 10) / 10,
          h: Math.round(r.height * 10) / 10,
        },
        styles,
      };
    }
    return out;
  }, { selectors, props: COMPARE_PROPS });
}

async function revealAllAndResetScroll(page) {
  const totalH = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y <= totalH; y += 500) {
    await page.evaluate((pos) => window.scrollTo({ top: pos, behavior: "instant" }), y);
    await page.waitForTimeout(80);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(250);
}

async function runExtraction(browser, refOrigin) {
  await fs.mkdir(REF_IMG_DIR, { recursive: true });
  await fs.mkdir(RESEARCH_DIR, { recursive: true });

  const extracted = { desktop1440: {}, tablet768: {}, mobile390: {}, states: {} };

  // Desktop 1440
  const ctx1440 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx1440.newPage();
  await page.goto(`${refOrigin}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1700);
  await revealAllAndResetScroll(page);

  await page.screenshot({ path: path.join(REF_IMG_DIR, "ref-desktop-1440.png"), fullPage: true });
  extracted.desktop1440.landing = await capturePageMetrics(page, LANDING_SELECTORS);

  // Asset discovery
  const assets = await page.evaluate(() => ({
    images: [...document.querySelectorAll("img")].map((img) => ({
      src: img.getAttribute("src"),
      alt: img.alt,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      classes: img.className,
      position: getComputedStyle(img).position,
      zIndex: getComputedStyle(img).zIndex,
    })),
    svgCount: document.querySelectorAll("svg").length,
    fonts: [...document.fonts].map((f) => ({ family: f.family, weight: f.weight, status: f.status })),
    scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    scrollPaddingTop: getComputedStyle(document.documentElement).scrollPaddingTop,
  }));
  await fs.writeFile(path.join(RESEARCH_DIR, "assets-discovery.json"), JSON.stringify(assets, null, 2));

  // Scroll state diff
  const scroll0 = await page.evaluate(() => ({
    progress: getComputedStyle(document.querySelector(".reading-progress")).transform,
    scrollVar: document.querySelector(".machine-stage").style.getPropertyValue("--scroll"),
    spreadVar: document.querySelector(".machine-stage").style.getPropertyValue("--spread"),
  }));
  await page.evaluate(() => window.scrollTo({ top: 400, behavior: "instant" }));
  await page.waitForTimeout(200);
  const scroll400 = await page.evaluate(() => ({
    progress: getComputedStyle(document.querySelector(".reading-progress")).transform,
    scrollVar: document.querySelector(".machine-stage").style.getPropertyValue("--scroll"),
    spreadVar: document.querySelector(".machine-stage").style.getPropertyValue("--spread"),
  }));
  extracted.states.scroll = { scroll0, scroll400 };
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(200);

  // Blueprint toggle
  await page.click("#blueprint");
  await page.waitForTimeout(950);
  await page.locator("section.hero").screenshot({ path: path.join(REF_IMG_DIR, "ref-hero-blueprint-1440.png") });
  extracted.states.blueprintOn = await page.evaluate(() => ({
    pressed: document.querySelector("#blueprint").getAttribute("aria-pressed"),
    clipPath: getComputedStyle(document.querySelector(".blueprint-image")).clipPath,
    guideOpacity: getComputedStyle(document.querySelector(".drawing-guide")).opacity,
  }));
  await page.click("#blueprint");
  await page.waitForTimeout(300);

  // 3D Viewer modal
  await page.click("#inspect");
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(REF_IMG_DIR, "ref-viewer-modal-1440.png") });
  extracted.states.viewerModal = await page.evaluate(() => ({
    open: document.querySelector("#viewer").hasAttribute("open"),
    hasCanvas: !!document.querySelector("#viewport canvas"),
    status: document.querySelector("#view-status").textContent,
    statusHidden: document.querySelector("#view-status").hasAttribute("hidden"),
    sliderDisabled: document.querySelector("#layer-spacing").disabled,
    resetDisabled: document.querySelector("#reset-view").disabled,
  }));
  await page.click(".view-close");
  await page.waitForTimeout(250);

  // Credits over-budget test
  await page.locator('.resource[data-cost="2500"] button[data-change="1"]').click();
  await page.locator('.resource[data-cost="2500"] button[data-change="1"]').click();
  await page.locator('.resource[data-cost="500"] button[data-change="1"]').click();
  await page.waitForTimeout(300);
  extracted.states.creditsOverBudget = await page.evaluate(() => ({
    spent: document.querySelector("#spent").textContent,
    balanceLabel: document.querySelector("#balance-label").textContent,
    allocation: document.querySelector(".allocation-meter").style.getPropertyValue("--allocation"),
  }));
  await page.locator("section#credits").screenshot({ path: path.join(REF_IMG_DIR, "ref-credits-overbudget-1440.png") });
  await page.click("#reset");

  // Privacy & Terms 1440
  await page.goto(`${refOrigin}/privacy/index.html`, { waitUntil: "networkidle" });
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(REF_IMG_DIR, "ref-privacy-1440.png"), fullPage: true });
  extracted.desktop1440.privacy = await capturePageMetrics(page, LEGAL_SELECTORS);

  await page.goto(`${refOrigin}/terms/index.html`, { waitUntil: "networkidle" });
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(REF_IMG_DIR, "ref-terms-1440.png"), fullPage: true });
  extracted.desktop1440.terms = await capturePageMetrics(page, LEGAL_SELECTORS);
  await ctx1440.close();

  // Tablet 768
  const ctx768 = await browser.newContext({ viewport: { width: 768, height: 1024 } });
  const pageT = await ctx768.newPage();
  await pageT.goto(`${refOrigin}/`, { waitUntil: "networkidle" });
  await pageT.waitForTimeout(1600);
  await revealAllAndResetScroll(pageT);
  await pageT.screenshot({ path: path.join(REF_IMG_DIR, "ref-tablet-768.png"), fullPage: true });
  extracted.tablet768.landing = await capturePageMetrics(pageT, LANDING_SELECTORS);
  await ctx768.close();

  // Mobile 390
  const ctx390 = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const pageM = await ctx390.newPage();
  await pageM.goto(`${refOrigin}/`, { waitUntil: "networkidle" });
  await pageM.waitForTimeout(1600);
  await revealAllAndResetScroll(pageM);
  await pageM.screenshot({ path: path.join(REF_IMG_DIR, "ref-mobile-390.png"), fullPage: true });
  extracted.mobile390.landing = await capturePageMetrics(pageM, LANDING_SELECTORS);

  await pageM.click(".mobile-toggle");
  await pageM.waitForTimeout(200);
  await pageM.screenshot({ path: path.join(REF_IMG_DIR, "ref-mobile-nav-open-390.png") });
  await ctx390.close();

  await fs.writeFile(path.join(RESEARCH_DIR, "extracted-computed-styles.json"), JSON.stringify(extracted, null, 2));
  console.log("Extraction complete!");
  return extracted;
}

function diffMetrics(refMetrics, cloneMetrics, label) {
  const diffs = [];
  if (Math.abs(refMetrics.docHeight - cloneMetrics.docHeight) > 2) {
    diffs.push({ label, selector: "DOCUMENT", field: "docHeight", ref: refMetrics.docHeight, clone: cloneMetrics.docHeight });
  }
  for (const sel of Object.keys(refMetrics.elements)) {
    const a = refMetrics.elements[sel];
    const b = cloneMetrics.elements[sel];
    if (!a && !b) continue;
    if (!a || !b) {
      diffs.push({ label, selector: sel, field: "presence", ref: !!a, clone: !!b });
      continue;
    }
    if (Math.abs(a.rect.w - b.rect.w) > 1.5 || Math.abs(a.rect.h - b.rect.h) > 1.5) {
      diffs.push({ label, selector: sel, field: "rect", ref: a.rect, clone: b.rect });
    }
    for (const prop of COMPARE_PROPS) {
      if (a.styles[prop] !== b.styles[prop]) {
        diffs.push({ label, selector: sel, field: `style.${prop}`, ref: a.styles[prop], clone: b.styles[prop] });
      }
    }
  }
  return diffs;
}

async function runDiff(browser, refOrigin, cloneOrigin) {
  await fs.mkdir(QA_IMG_DIR, { recursive: true });
  const allDiffs = [];
  const interactiveReport = {};

  const viewports = [
    { name: "desktop-1440", width: 1440, height: 900, paths: ["/", "/privacy", "/terms"] },
    { name: "tablet-768", width: 768, height: 1024, paths: ["/"] },
    { name: "mobile-390", width: 390, height: 844, paths: ["/", "/privacy", "/terms"] },
    { name: "small-360", width: 360, height: 780, paths: ["/"] },
  ];

  for (const vp of viewports) {
    const ctxRef = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const ctxClone = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const pageRef = await ctxRef.newPage();
    const pageClone = await ctxClone.newPage();

    const cloneErrors = [];
    pageClone.on("pageerror", (e) => cloneErrors.push(`pageerror: ${e.message}`));

    for (const p of vp.paths) {
      const refUrl = p === "/" ? `${refOrigin}/` : `${refOrigin}${p}/index.html`;
      const cloneUrl = `${cloneOrigin}${p}`;
      const selectors = p === "/" ? LANDING_SELECTORS : LEGAL_SELECTORS;

      await pageRef.goto(refUrl, { waitUntil: "networkidle" });
      await pageClone.goto(cloneUrl, { waitUntil: "networkidle" });
      await pageRef.waitForTimeout(1600);
      await pageClone.waitForTimeout(1600);

      if (p === "/") {
        await revealAllAndResetScroll(pageRef);
        await revealAllAndResetScroll(pageClone);
      }

      const mRef = await capturePageMetrics(pageRef, selectors);
      const mClone = await capturePageMetrics(pageClone, selectors);
      allDiffs.push(...diffMetrics(mRef, mClone, `${vp.name}:${p}`));

      const slug = p === "/" ? "landing" : p.slice(1);
      await pageClone.screenshot({ path: path.join(QA_IMG_DIR, `clone-${slug}-${vp.name}.png`), fullPage: true });
    }

    // Extra interactive checks on 1440px clone
    if (vp.name === "desktop-1440") {
      await pageClone.goto(`${cloneOrigin}/`, { waitUntil: "networkidle" });
      await pageClone.waitForTimeout(1600);

      // Pointer tilt check
      const stageBox = await pageClone.locator(".machine-stage").boundingBox();
      await pageClone.mouse.move(stageBox.x + stageBox.width * 0.8, stageBox.y + stageBox.height * 0.2);
      await pageClone.waitForTimeout(100);
      interactiveReport.pointerTilt = await pageClone.evaluate(() => ({
        tiltx: document.querySelector(".machine-stage").style.getPropertyValue("--tiltx"),
        tilty: document.querySelector(".machine-stage").style.getPropertyValue("--tilty"),
      }));

      // Scroll spread + progress
      await pageClone.evaluate(() => window.scrollTo({ top: 400, behavior: "instant" }));
      await pageClone.waitForTimeout(150);
      interactiveReport.scrollAt400 = await pageClone.evaluate(() => ({
        progress: getComputedStyle(document.querySelector(".reading-progress")).transform,
        scrollVar: document.querySelector(".machine-stage").style.getPropertyValue("--scroll"),
        spreadVar: document.querySelector(".machine-stage").style.getPropertyValue("--spread"),
      }));
      await pageClone.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await pageClone.waitForTimeout(150);

      // Blueprint toggle
      await pageClone.click("#blueprint");
      await pageClone.waitForTimeout(950);
      await pageClone.locator("section.hero").screenshot({ path: path.join(QA_IMG_DIR, "clone-hero-blueprint-1440.png") });
      interactiveReport.blueprintOn = await pageClone.evaluate(() => ({
        pressed: document.querySelector("#blueprint").getAttribute("aria-pressed"),
        drawingMode: document.querySelector(".machine-stage").classList.contains("drawing-mode"),
      }));
      await pageClone.click("#blueprint");
      await pageClone.waitForTimeout(300);

      // 3D viewer modal + slider + reset
      await pageClone.click("#inspect");
      await pageClone.waitForTimeout(2200);
      await pageClone.screenshot({ path: path.join(QA_IMG_DIR, "clone-viewer-modal-1440.png") });
      interactiveReport.viewerModal = await pageClone.evaluate(() => ({
        open: document.querySelector("#viewer").hasAttribute("open"),
        hasCanvas: !!document.querySelector("#viewport canvas"),
        status: document.querySelector("#view-status").textContent,
        statusHidden: document.querySelector("#view-status").hasAttribute("hidden"),
        sliderDisabled: document.querySelector("#layer-spacing").disabled,
      }));
      await pageClone.click(".view-close");
      await pageClone.waitForTimeout(200);

      // Credits over-budget + reset
      await pageClone.locator('.resource[data-cost="2500"] button[data-change="1"]').click();
      await pageClone.locator('.resource[data-cost="2500"] button[data-change="1"]').click();
      await pageClone.locator('.resource[data-cost="500"] button[data-change="1"]').click();
      await pageClone.waitForTimeout(300);
      interactiveReport.creditsOverBudget = await pageClone.evaluate(() => ({
        spent: document.querySelector("#spent").textContent,
        balanceLabel: document.querySelector("#balance-label").textContent,
        allocation: document.querySelector(".allocation-meter").style.getPropertyValue("--allocation"),
      }));
      await pageClone.click("#reset");
      await pageClone.waitForTimeout(150);
      interactiveReport.creditsAfterReset = await pageClone.evaluate(() => ({
        spent: document.querySelector("#spent").textContent,
        remaining: document.querySelector("#remaining").textContent,
        resetDisabled: document.querySelector("#reset").disabled,
      }));

      // Platform & FAQ details
      await pageClone.locator(".runtime.vps summary").click();
      await pageClone.locator(".questions details:first-child summary").click();
      await pageClone.waitForTimeout(200);
      interactiveReport.detailsExpanded = await pageClone.evaluate(() => ({
        vpsOpen: document.querySelector(".runtime.vps details").open,
        faqOpen: document.querySelector(".questions details:first-child").open,
      }));

      interactiveReport.cloneErrors = cloneErrors;
    }

    if (vp.name === "mobile-390") {
      await pageClone.goto(`${cloneOrigin}/`, { waitUntil: "networkidle" });
      await pageClone.waitForTimeout(1400);
      await pageClone.click(".mobile-toggle");
      await pageClone.waitForTimeout(200);
      await pageClone.screenshot({ path: path.join(QA_IMG_DIR, "clone-mobile-nav-open-390.png") });
      interactiveReport.mobileNavOpen = await pageClone.evaluate(() => ({
        expanded: document.querySelector(".mobile-toggle").getAttribute("aria-expanded"),
        hidden: document.querySelector("#mobile-nav").hidden,
      }));
      await pageClone.keyboard.press("Escape");
      await pageClone.waitForTimeout(150);
      interactiveReport.mobileNavAfterEsc = await pageClone.evaluate(() => ({
        expanded: document.querySelector(".mobile-toggle").getAttribute("aria-expanded"),
        hidden: document.querySelector("#mobile-nav").hidden,
      }));
    }

    await ctxRef.close();
    await ctxClone.close();
  }

  // Reduced motion check
  const ctxRM = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const pageRM = await ctxRM.newPage();
  await pageRM.goto(`${cloneOrigin}/`, { waitUntil: "networkidle" });
  await pageRM.waitForTimeout(400);
  interactiveReport.reducedMotion = await pageRM.evaluate(() => ({
    pendingCount: document.querySelectorAll(".reveal.pending").length,
    layerCount: document.querySelectorAll(".machine-art .layer").length,
    scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
  }));
  await ctxRM.close();

  const report = { diffCount: allDiffs.length, diffs: allDiffs, interactiveReport };
  await fs.writeFile(path.join(RESEARCH_DIR, "qa-diff-report.json"), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
}

async function main() {
  const mode = process.argv[2] || "--extract";
  const cloneOrigin = process.env.QA_BASE_URL || "http://127.0.0.1:3099";
  const server = await startRefServer(3098);
  const browser = await firefox.launch({
    headless: true,
    firefoxUserPrefs: {
      "webgl.force-enabled": true,
      "webgl.disabled": false,
      "webgl.enable-webgl2": true,
    },
  });

  try {
    if (mode === "--extract") {
      await runExtraction(browser, "http://127.0.0.1:3098");
    } else if (mode === "--diff") {
      await runDiff(browser, "http://127.0.0.1:3098", cloneOrigin);
    } else if (mode === "--both") {
      await runExtraction(browser, "http://127.0.0.1:3098");
      await runDiff(browser, "http://127.0.0.1:3098", cloneOrigin);
    }
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
