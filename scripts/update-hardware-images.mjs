import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { firefox } from "playwright-core";

const ROOT = process.cwd();
const HW_DIR = path.join(ROOT, "public/assets/hardware");
const ORIG_HW_DIR = path.join(ROOT, "docs/research/source-reference/hardware-orig");
const QA_DIR = path.join(ROOT, "docs/design-references/qa");
const FONT_PATH = path.join(ROOT, "public/assets/inter-tight.woff2");
const VERTEX_FAVICON = "/root/vertex-website/public/favicon.svg";

fs.mkdirSync(ORIG_HW_DIR, { recursive: true });
fs.mkdirSync(QA_DIR, { recursive: true });

// Backup original untouched assets once
for (const name of ["top.webp", "middle.webp", "server.webp", "blueprint.webp"]) {
  const backup = path.join(ORIG_HW_DIR, name);
  if (!fs.existsSync(backup)) {
    fs.copyFileSync(path.join(HW_DIR, name), backup);
  }
}
const markBackup = path.join(ORIG_HW_DIR, "mark.png");
if (!fs.existsSync(markBackup)) {
  fs.copyFileSync(path.join(ROOT, "public/mark.png"), markBackup);
}

// Exact pixel-calibrated region specs (from 2x zoomed coordinate grids on 960x880 renders)
// Each region has:
//   quad: [TL, TR, BR, BL] erase polygon (slightly padded around old text)
//   origin: [x, y] top-left of new text box
//   uVec: [dx, dy] horizontal text axis per 1px of font height (normalized direction * scale)
//   vVec: [dx, dy] downward text axis (from cap-top to baseline)
//   text, fontWeight, letterSpacing, fillColor, strokeColor, strokeWidth, blur
const TOP_REGIONS = [
  {
    id: "wordmark",
    quad: [[254, 130], [444, 184], [422, 203], [234, 148]],
    origin: [259, 134],
    // Downward cap-to-baseline vector along top deck (-18, +14)
    vVec: [-18, 14],
    // Horizontal advance direction along top deck (slope ~ +0.288)
    uDir: [1.0, 0.288],
    fontSize: 38,
    scaleX: 0.94,
    text: "VERTEX",
    fontWeight: 780,
    letterSpacing: "0.025em",
    fillColor: "#e2e2dc",
    bpStrokeColor: "#315cb5",
    bpStrokeWidth: 1.05,
  },
  {
    id: "subtext",
    quad: [[226, 152], [352, 189], [344, 198], [218, 161]],
    origin: [230, 155],
    vVec: [-5.5, 4.3],
    uDir: [1.0, 0.292],
    fontSize: 10,
    scaleX: 0.96,
    text: "VX / MODULAR SYSTEM",
    fontWeight: 600,
    letterSpacing: "0.24em",
    fillColor: "#a2a8b2",
    bpStrokeColor: "#3d68bd",
    bpStrokeWidth: 0.72,
  },
  {
    id: "top_vx01",
    quad: [[176, 185], [214, 196], [206, 206], [169, 195]],
    origin: [179, 187.5],
    vVec: [-7.5, 5.8],
    uDir: [1.0, 0.295],
    fontSize: 14,
    scaleX: 0.96,
    text: "VX-01",
    fontWeight: 740,
    letterSpacing: "0.04em",
    fillColor: "#dcdcd6",
    bpStrokeColor: "#3d66b8",
    bpStrokeWidth: 1.0,
  },
  {
    id: "front_vx01",
    quad: [[403, 351], [462, 369], [462, 389], [403, 372]],
    origin: [407, 355],
    vVec: [0, 16.5],
    uDir: [1.0, 0.318],
    fontSize: 22,
    scaleX: 0.88,
    text: "VX-01",
    fontWeight: 720,
    letterSpacing: "0.02em",
    fillColor: "#e6e6e0",
    bpStrokeColor: "#3d66b8",
    bpStrokeWidth: 1.25,
  },
];

const MID_REGIONS = [
  {
    id: "mid_vx",
    quad: [[534, 575], [570, 586], [570, 599], [534, 589]],
    origin: [537, 578],
    vVec: [0, 10.5],
    uDir: [1.0, 0.32],
    fontSize: 13.5,
    scaleX: 0.88,
    text: "V / X",
    fontWeight: 720,
    letterSpacing: "0.02em",
    fillColor: "#e2e2dc",
    bpStrokeColor: "#3d66b8",
    bpStrokeWidth: 1.0,
  },
];

async function main() {
  const fontB64 = fs.readFileSync(FONT_PATH).toString("base64");
  const browser = await firefox.launch({ headless: true });
  const page = await browser.newPage();

  await page.setContent(`
    <!doctype html>
    <html>
      <head>
        <style>
          @font-face {
            font-family: "Inter Tight";
            src: url("data:font/woff2;base64,${fontB64}") format("woff2");
            font-weight: 100 900;
          }
          body { margin: 0; font-family: "Inter Tight", sans-serif; }
        </style>
      </head>
      <body><span style="font-weight:780">VERTEX</span><span style="font-weight:600">VX</span></body>
    </html>
  `);
  await page.evaluate(() => document.fonts.ready);

  async function processImage(filename, regions, isBlueprint = false) {
    const srcB64 = fs.readFileSync(path.join(ORIG_HW_DIR, filename)).toString("base64");
    const outPngB64 = await page.evaluate(async ({ srcB64, regions, isBlueprint }) => {
      const img = new Image();
      img.src = "data:image/webp;base64," + srcB64;
      await img.decode();

      const W = img.width;
      const H = img.height;
      const c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      const ctx = c.getContext("2d");
      ctx.drawImage(img, 0, 0);

      // Helper: sample average RGBA around a point (radius r)
      const imgData = ctx.getImageData(0, 0, W, H);
      const data = imgData.data;
      function sampleAvg(px, py, r = 2) {
        let sr = 0, sg = 0, sb = 0, sa = 0, n = 0;
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            const x = Math.max(0, Math.min(W - 1, Math.round(px + dx)));
            const y = Math.max(0, Math.min(H - 1, Math.round(py + dy)));
            const idx = (y * W + x) * 4;
            sr += data[idx]; sg += data[idx + 1]; sb += data[idx + 2]; sa += data[idx + 3];
            n++;
          }
        }
        return [sr / n, sg / n, sb / n, sa / n];
      }

      // 1. Erase old markings cleanly using bilinear border-sampled fill (preserves subtle ice-blue chassis tint on blueprint too!)
      for (const reg of regions) {
        const [tl, tr, br, bl] = reg.quad;
        {
          // Bilinear gradient fill sampled from slightly outside the 4 corners of the erase quad
          const cx = (tl[0] + tr[0] + br[0] + bl[0]) / 4;
          const cy = (tl[1] + tr[1] + br[1] + bl[1]) / 4;
          const pushOut = (pt, d = 4) => {
            const vx = pt[0] - cx, vy = pt[1] - cy;
            const len = Math.hypot(vx, vy) || 1;
            return [pt[0] + (vx / len) * d, pt[1] + (vy / len) * d];
          };
          const cTL = sampleAvg(...pushOut(tl, 3), 2);
          const cTR = sampleAvg(...pushOut(tr, 3), 2);
          const cBR = sampleAvg(...pushOut(br, 3), 2);
          const cBL = sampleAvg(...pushOut(bl, 3), 2);

          // Rasterize quad with smooth bilinear edge-color interpolation
          const minX = Math.max(0, Math.floor(Math.min(tl[0], tr[0], br[0], bl[0])));
          const maxX = Math.min(W - 1, Math.ceil(Math.max(tl[0], tr[0], br[0], bl[0])));
          const minY = Math.max(0, Math.floor(Math.min(tl[1], tr[1], br[1], bl[1])));
          const maxY = Math.min(H - 1, Math.ceil(Math.max(tl[1], tr[1], br[1], bl[1])));

          // Mask canvas to test inside quad with soft anti-aliased edge
          const maskC = document.createElement("canvas");
          maskC.width = maxX - minX + 1;
          maskC.height = maxY - minY + 1;
          const mctx = maskC.getContext("2d");
          mctx.fillStyle = "#fff";
          mctx.beginPath();
          mctx.moveTo(tl[0] - minX, tl[1] - minY);
          mctx.lineTo(tr[0] - minX, tr[1] - minY);
          mctx.lineTo(br[0] - minX, br[1] - minY);
          mctx.lineTo(bl[0] - minX, bl[1] - minY);
          mctx.closePath();
          mctx.fill();
          const mData = mctx.getImageData(0, 0, maskC.width, maskC.height).data;

          // Basis vectors from TL
          const ux = tr[0] - tl[0], uy = tr[1] - tl[1];
          const vx = bl[0] - tl[0], vy = bl[1] - tl[1];
          const det = ux * vy - uy * vx || 1;

          const cur = ctx.getImageData(0, 0, W, H);
          const cd = cur.data;
          for (let y = minY; y <= maxY; y++) {
            for (let x = minX; x <= maxX; x++) {
              const ma = mData[((y - minY) * maskC.width + (x - minX)) * 4 + 3] / 255;
              if (ma <= 0) continue;
              const rx = x - tl[0], ry = y - tl[1];
              const u = Math.max(0, Math.min(1, (rx * vy - ry * vx) / det));
              const v = Math.max(0, Math.min(1, (ux * ry - uy * rx) / det));
              const idx = (y * W + x) * 4;
              for (let ch = 0; ch < 3; ch++) {
                const topC = cTL[ch] * (1 - u) + cTR[ch] * u;
                const botC = cBL[ch] * (1 - u) + cBR[ch] * u;
                const val = topC * (1 - v) + botC * v;
                cd[idx + ch] = Math.round(cd[idx + ch] * (1 - ma) + val * ma);
              }
            }
          }
          ctx.putImageData(cur, 0, 0);
        }
      }

      // 2. Composite crisp affine-transformed "Inter Tight" Vertex typography
      for (const reg of regions) {
        ctx.save();
        // We draw text in local space where cap-height = 100px (fontSize = 136px so cap height ~ 100px)
        const baseCap = 100;
        const drawFontPx = 138;
        const uLen = (reg.fontSize / baseCap) * reg.scaleX;
        const a = reg.uDir[0] * uLen;
        const b = reg.uDir[1] * uLen;
        const cM = reg.vVec[0] / baseCap;
        const dM = reg.vVec[1] / baseCap;
        const e = reg.origin[0];
        const f = reg.origin[1];

        ctx.setTransform(a, b, cM, dM, e, f);
        ctx.font = `${reg.fontWeight} ${drawFontPx}px "Inter Tight", sans-serif`;
        if ("letterSpacing" in ctx && reg.letterSpacing) {
          ctx.letterSpacing = reg.letterSpacing;
        }
        ctx.textBaseline = "alphabetic";
        ctx.textAlign = "left";

        if (isBlueprint) {
          ctx.strokeStyle = reg.bpStrokeColor;
          ctx.lineWidth = (reg.bpStrokeWidth / Math.hypot(a, b)) * 0.95;
          ctx.lineJoin = "round";
          ctx.strokeText(reg.text, 0, baseCap);
        } else {
          ctx.fillStyle = reg.fillColor;
          ctx.fillText(reg.text, 0, baseCap);
        }
        ctx.restore();
      }

      return c.toDataURL("image/png").split(",")[1];
    }, { srcB64, regions, isBlueprint });

    const tmpPng = path.join(QA_DIR, `tmp-${filename}.png`);
    const outWebp = path.join(HW_DIR, filename);
    fs.writeFileSync(tmpPng, Buffer.from(outPngB64, "base64"));
    execFileSync("ffmpeg", [
      "-y",
      "-i", tmpPng,
      "-c:v", "libwebp",
      "-quality", "95",
      "-compression_level", "6",
      outWebp,
    ], { stdio: "ignore" });
    fs.unlinkSync(tmpPng);
    console.log(`Updated public/assets/hardware/${filename}`);
  }

  await processImage("top.webp", TOP_REGIONS, false);
  await processImage("middle.webp", MID_REGIONS, false);
  await processImage("server.webp", [...TOP_REGIONS, ...MID_REGIONS], false);
  await processImage("blueprint.webp", [...TOP_REGIONS, ...MID_REGIONS], true);

  // Render Vertex V mark from favicon.svg -> public/mark.png & public/seo/mark.png
  const faviconSvg = fs.readFileSync(VERTEX_FAVICON, "utf8");
  const markB64 = await page.evaluate(async (svgText) => {
    const img = new Image();
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgText);
    await img.decode();
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0, 256, 256);
    return c.toDataURL("image/png").split(",")[1];
  }, faviconSvg);
  const markBuf = Buffer.from(markB64, "base64");
  fs.writeFileSync(path.join(ROOT, "public/mark.png"), markBuf);
  fs.writeFileSync(path.join(ROOT, "public/seo/mark.png"), markBuf);
  console.log("Generated Vertex public/mark.png & public/seo/mark.png from favicon.svg");

  // Also render glb-vertex-preview.svg -> glb-vertex-preview.png for visual inspection
  const glbSvgPath = path.join(QA_DIR, "glb-vertex-preview.svg");
  if (fs.existsSync(glbSvgPath)) {
    const svgText = fs.readFileSync(glbSvgPath, "utf8");
    const glbPngB64 = await page.evaluate(async (svg) => {
      const img = new Image();
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      await img.decode();
      const c = document.createElement("canvas");
      c.width = 1100;
      c.height = 680;
      c.getContext("2d").drawImage(img, 0, 0);
      return c.toDataURL("image/png").split(",")[1];
    }, svgText);
    fs.writeFileSync(path.join(QA_DIR, "glb-vertex-preview.png"), Buffer.from(glbPngB64, "base64"));
    console.log("Rendered glb-vertex-preview.png");
  }

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
