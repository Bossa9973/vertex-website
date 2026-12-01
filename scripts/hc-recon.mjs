// HidenCloud comprehensive recon: screenshots, HTML, computed CSS, stylesheets, assets, and interaction sweep.
import { chromium } from "playwright-core";
import fs from "node:fs/promises";

const OUT = "/root/vertex-website/docs/research/hidencloud";
const REF = "/root/vertex-website/docs/design-references";
await fs.mkdir(OUT, { recursive: true });
await fs.mkdir(REF, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  args: [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-gpu",
    "--disable-dev-shm-usage",
  ],
});

async function run(label, viewport) {
  const ctx = await browser.newContext({
    viewport,
    userAgent:
      "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    locale: "en-US",
  });
  const page = await ctx.newPage();
  const responses = [];
  const cssTexts = {};

  page.on("response", async (r) => {
    const t = r.request().resourceType();
    const url = r.url();
    if (["stylesheet", "font", "image", "media", "script"].includes(t)) {
      responses.push({ url, type: t, status: r.status() });
    }
    if (t === "stylesheet" && r.status() === 200) {
      try {
        cssTexts[url] = await r.text();
      } catch {}
    }
  });

  await page.goto("https://www.hidencloud.com/", { waitUntil: "load", timeout: 60000 });
  await page.waitForTimeout(2500);

  // Scroll sweep to trigger lazy images / reveal animations
  const initialH = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < initialH; y += 500) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(100);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(800);

  // Full page screenshot
  await page.screenshot({ path: `${REF}/hidencloud-${label}-full.png`, fullPage: true });

  // Detailed DOM, style, asset & section extraction
  const info = await page.evaluate(() => {
    const props = [
      "fontSize", "fontWeight", "fontFamily", "lineHeight", "letterSpacing", "color",
      "backgroundColor", "backgroundImage", "padding", "margin", "maxWidth", "height",
      "display", "flexDirection", "justifyContent", "alignItems", "gap",
      "gridTemplateColumns", "borderRadius", "border", "boxShadow", "position", "zIndex",
      "backdropFilter", "transition",
    ];
    const getS = (el) => {
      const cs = getComputedStyle(el);
      const out = {};
      for (const p of props) {
        const v = cs[p];
        if (v && v !== "none" && v !== "normal" && v !== "auto" && v !== "0px" && v !== "rgba(0, 0, 0, 0)") {
          out[p] = v;
        }
      }
      return out;
    };

    const topChildren = [...document.body.children].map((el, idx) => {
      const r = el.getBoundingClientRect();
      return {
        idx,
        tag: el.tagName.toLowerCase(),
        id: el.id || null,
        cls: el.className?.toString().slice(0, 180) || null,
        top: Math.round(r.top + scrollY),
        h: Math.round(r.height),
        w: Math.round(r.width),
        styles: getS(el),
        text: el.textContent.replace(/\s+/g, " ").trim().slice(0, 220),
      };
    });

    const sections = [...document.querySelectorAll("section, nav, header, footer, #bf2026-bar, #services-header")]
      .filter((el, i, a) => a.indexOf(el) === i)
      .map((el) => {
        const r = el.getBoundingClientRect();
        return {
          tag: el.tagName.toLowerCase(),
          id: el.id || null,
          cls: el.className?.toString().slice(0, 180) || null,
          top: Math.round(r.top + scrollY),
          h: Math.round(r.height),
          styles: getS(el),
          headings: [...el.querySelectorAll("h1,h2,h3,h4")].slice(0, 8).map((h) => ({
            tag: h.tagName.toLowerCase(),
            text: h.textContent.replace(/\s+/g, " ").trim(),
            styles: getS(h),
          })),
          text: el.textContent.replace(/\s+/g, " ").trim().slice(0, 260),
        };
      });

    const imgs = [...document.querySelectorAll("img")].map((img) => ({
      src: img.currentSrc || img.src,
      attrSrc: img.getAttribute("src"),
      alt: img.alt,
      w: img.naturalWidth,
      h: img.naturalHeight,
      cls: img.className?.toString().slice(0, 100),
    }));

    const bgs = [];
    for (const el of document.querySelectorAll("*")) {
      const bg = getComputedStyle(el).backgroundImage;
      if (bg && bg.includes("url(")) {
        bgs.push({
          bg,
          tag: el.tagName.toLowerCase(),
          id: el.id || null,
          cls: el.className?.toString().slice(0, 100),
        });
      }
    }

    const inlineStyles = [...document.querySelectorAll("style")].map((s) => s.textContent || "");
    const inlineScripts = [...document.querySelectorAll("script:not([src])")].map((s) => (s.textContent || "").slice(0, 8000));
    const externalScripts = [...document.querySelectorAll("script[src]")].map((s) => s.src);
    const links = [...document.querySelectorAll("link")].map((l) => ({
      rel: l.rel,
      href: l.href,
      as: l.getAttribute("as"),
    }));
    const fonts = [...new Set([...document.querySelectorAll("body, h1, h2, h3, p, a, button, nav")].map((el) => getComputedStyle(el).fontFamily))];

    return {
      title: document.title,
      scrollHeight: document.documentElement.scrollHeight,
      scrollWidth: document.documentElement.scrollWidth,
      bodyBg: getComputedStyle(document.body).backgroundColor,
      bodyColor: getComputedStyle(document.body).color,
      bodyFont: getComputedStyle(document.body).fontFamily,
      topChildren,
      sections,
      imgs,
      bgs,
      links,
      fonts,
      svgCount: document.querySelectorAll("svg").length,
      inlineStylesCount: inlineStyles.length,
      inlineStyles,
      inlineScripts,
      externalScripts,
    };
  });

  // Interaction checks on desktop
  const interactions = {};
  if (label === "desktop") {
    // Check nav scroll behavior
    const navBefore = await page.evaluate(() => {
      const nav = document.querySelector("nav");
      if (!nav) return null;
      const cs = getComputedStyle(nav);
      return { position: cs.position, bg: cs.backgroundColor, cls: nav.className, h: nav.getBoundingClientRect().height };
    });
    await page.evaluate(() => window.scrollTo(0, 400));
    await page.waitForTimeout(400);
    const navAfter = await page.evaluate(() => {
      const nav = document.querySelector("nav");
      if (!nav) return null;
      const cs = getComputedStyle(nav);
      return { position: cs.position, bg: cs.backgroundColor, cls: nav.className, h: nav.getBoundingClientRect().height };
    });
    await page.evaluate(() => window.scrollTo(0, 0));
    interactions.navScroll = { navBefore, navAfter };

    // Capture billing period buttons & prices
    const billingInfo = await page.evaluate(() => {
      const btns = [...document.querySelectorAll("button, [role='tab'], a")]
        .filter((b) => /weekly|monthly|quarterly|annual|yearly/i.test(b.textContent || ""))
        .map((b) => ({ tag: b.tagName, id: b.id, cls: b.className, text: b.textContent.trim(), onclick: b.getAttribute("onclick") }));
      return btns;
    });
    interactions.billingButtons = billingInfo;

    // Save HTML + stylesheets
    await fs.writeFile(`${OUT}/page-desktop.html`, await page.content());
    await fs.writeFile(`${OUT}/stylesheets.json`, JSON.stringify(cssTexts, null, 2));
  }

  await fs.writeFile(`${OUT}/recon-${label}.json`, JSON.stringify({ info, interactions, responses }, null, 2));
  console.log(label, "scrollHeight=", info.scrollHeight, "imgs=", info.imgs.length, "sections=", info.sections.length, "cssFiles=", Object.keys(cssTexts).length);
  await ctx.close();
}

await run("desktop", { width: 1440, height: 900 });
await run("mobile", { width: 375, height: 812 });
await browser.close();
