import fs from "node:fs/promises";
import path from "node:path";

const ORIGIN = "https://nodaroo.com";
const PUBLIC_DIR = path.resolve(process.cwd(), "public");

const ASSETS = [
  { remote: "/mark.png", local: "mark.png" },
  { remote: "/mark.png", local: "seo/mark.png" },
  { remote: "/assets/inter-tight.woff2", local: "assets/inter-tight.woff2" },
  { remote: "/assets/hardware/server.webp", local: "assets/hardware/server.webp" },
  { remote: "/assets/hardware/bottom.webp", local: "assets/hardware/bottom.webp" },
  { remote: "/assets/hardware/middle.webp", local: "assets/hardware/middle.webp" },
  { remote: "/assets/hardware/top.webp", local: "assets/hardware/top.webp" },
  { remote: "/assets/hardware/blueprint.webp", local: "assets/hardware/blueprint.webp" },
  { remote: "/assets/hardware/server.glb", local: "assets/hardware/server.glb" },
];

async function downloadOne({ remote, local }) {
  const url = new URL(remote, ORIGIN).toString();
  const dest = path.join(PUBLIC_DIR, local);
  await fs.mkdir(path.dirname(dest), { recursive: true });
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed ${url}: HTTP ${res.status}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(dest, buf);
  return { remote, local, bytes: buf.length };
}

async function main() {
  const results = [];
  const batchSize = 4;
  for (let i = 0; i < ASSETS.length; i += batchSize) {
    const batch = ASSETS.slice(i, i + batchSize);
    const settled = await Promise.all(batch.map(downloadOne));
    results.push(...settled);
  }
  for (const r of results) {
    console.log(`Downloaded ${r.remote} -> public/${r.local} (${r.bytes.toLocaleString()} bytes)`);
  }
  console.log(`Total assets saved: ${results.length}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
