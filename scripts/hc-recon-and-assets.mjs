// Extract full HidenCloud mobile screenshot, computed section metrics, and download all assets locally.
import { firefox } from "playwright-core";
import fs from "node:fs/promises";
import path from "node:path";

const OUT = "/root/vertex-website/docs/research/hidencloud";
const REF = "/root/vertex-website/docs/design-references";
const PUB = "/root/vertex-website/public/sites/hidencloud";

await fs.mkdir(OUT, { recursive: true });
await fs.mkdir(REF, { recursive: true });
await fs.mkdir(PUB, { recursive: true });

const browser = await firefox.launch({ headless: true });

async function inspect(label, viewport) {
  const ctx = await browser.newContext({ viewport, locale: "en-US" });
  const page = await ctx.newPage();
  const assetUrls = new Set();

  page.on("response", (r) => {
    const t = r.request().resourceType();
    if (["image", "media", "font"].includes(t) && r.status() === 200) {
      assetUrls.add(r.url());
    }
  });

  await page.goto("https://www.hidencloud.com/", { waitUntil: "load", timeout: 45000 });
  await page.waitForTimeout(2500);

  // Scroll sweep
  const totalH = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < totalH; y += 600) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(80);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);

  await page.screenshot({ path: `${REF}/hidencloud-${label}-full.png`, fullPage: true });
  // Also capture top-of-page hero crop for crisp inspection
  await page.screenshot({ path: `${REF}/hidencloud-${label}-hero.png`, fullPage: false });

  const metrics = await page.evaluate(() => {
    const sections = [...document.querySelectorAll("nav[aria-label='Main navigation'], #services-header, .mobile-header-card, section, footer")].map((el) => {
      const r = el.getBoundingClientRect();
      return {
        tag: el.tagName.toLowerCase(),
        id: el.id || null,
        aria: el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || null,
        cls: el.className?.toString().slice(0, 120),
        top: Math.round(r.top + scrollY),
        h: Math.round(r.height),
        w: Math.round(r.width),
      };
    }).filter((s) => s.h > 10);

    const imgs = [...document.querySelectorAll("img")].map((img) => ({
      src: img.currentSrc || img.src,
      attrSrc: img.getAttribute("src"),
      alt: img.alt,
      w: img.naturalWidth,
      h: img.naturalHeight,
    }));

    return {
      title: document.title,
      scrollHeight: document.documentElement.scrollHeight,
      scrollWidth: document.documentElement.scrollWidth,
      sections,
      imgs,
    };
  });

  await fs.writeFile(`${OUT}/metrics-${label}.json`, JSON.stringify({ metrics, assetUrls: [...assetUrls] }, null, 2));
  console.log(label, "H:", metrics.scrollHeight, "W:", metrics.scrollWidth, "imgs:", metrics.imgs.length, "sections:", metrics.sections.length);
  await ctx.close();
  return { metrics, assetUrls: [...assetUrls] };
}

const d = await inspect("desktop", { width: 1440, height: 900 });
const m = await inspect("mobile", { width: 375, height: 812 });
await browser.close();

// Collect ALL local asset paths from raw HTML + discovered URLs
const rawHtml = await fs.readFile(`${OUT}/raw-page.html`, "utf8");
const allUrls = new Set([...d.assetUrls, ...m.assetUrls]);
for (const match of rawHtml.matchAll(/(?:src|href|data-game-image|poster)=["'](\/assets\/[^"']+)["']/gi)) {
  allUrls.add("https://www.hidencloud.com" + match[1]);
}
// Also capture any external image URLs (like steamstatic, youtube, etc.)
for (const img of [...d.metrics.imgs, ...m.metrics.imgs]) {
  if (img.src && img.src.startsWith("http")) allUrls.add(img.src);
}

const toDownload = [...allUrls].filter((u) => {
  try {
    const parsed = new URL(u);
    if (parsed.hostname.includes("hidencloud.com") && parsed.pathname.startsWith("/assets/")) return true;
    return false;
  } catch {
    return false;
  }
});

console.log("Downloading", toDownload.length, "HidenCloud local assets...");
const routeMap = [];
const BATCH = 6;
for (let i = 0; i < toDownload.length; i += BATCH) {
  const slice = toDownload.slice(i, i + BATCH);
  await Promise.all(
    slice.map(async (url) => {
      const parsed = new URL(url);
      const rel = parsed.pathname.replace(/^\/assets\//, "");
      const dest = path.join(PUB, rel);
      await fs.mkdir(path.dirname(dest), { recursive: true });
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = Buffer.from(await res.arrayBuffer());
        await fs.writeFile(dest, buf);
        routeMap.push({ source: url, local: `/sites/hidencloud/${rel}`, bytes: buf.length });
      } catch (err) {
        console.error("FAILED:", url, err.message);
      }
    }),
  );
}

await fs.writeFile(`${OUT}/downloaded-assets.json`, JSON.stringify(routeMap, null, 2));
console.log("Downloaded", routeMap.length, "files cleanly!");
