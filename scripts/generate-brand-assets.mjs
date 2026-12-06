#!/usr/bin/env node
/**
 * Regenerates the OG image and favicon from the existing brand mark.
 *
 * Requires:
 *   - `pnpm build` first, so the Instrument Sans and JetBrains Mono files exist
 *     in out/_next/static/media.
 *   - External Playwright + Chromium (the same tooling used for site QA). This
 *     is intentionally not a project dependency.
 *
 * Usage:
 *   NODE_PATH=/path/to/node_modules node scripts/generate-brand-assets.mjs
 *   NODE_PATH=/path/to/node_modules node scripts/generate-brand-assets.mjs --og public/og-review.png
 *
 * Writes public/og.png by default. Pass --og to render a review copy instead.
 */
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);

const root = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const args = process.argv.slice(2);
const argValue = (name) => {
  const index = args.indexOf(name);
  return index === -1 ? null : args[index + 1];
};

const ogOutput = path.resolve(root, argValue("--og") || "public/og.png");
const faviconOutput = path.resolve(root, argValue("--favicon") || "src/app/favicon.ico");
const mediaDir = path.join(root, "out/_next/static/media");
const cssDir = path.join(root, "out/_next/static/chunks");

if (!fs.existsSync(mediaDir) || !fs.existsSync(cssDir)) {
  console.error("Run `pnpm build` first so the font files exist in out/.");
  process.exit(1);
}

let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  console.error(
    "Playwright is required. Use the external install already used for QA, or set NODE_PATH to a node_modules directory containing playwright.",
  );
  process.exit(1);
}

function latinFontFile(family) {
  const files = fs.readdirSync(cssDir).filter((file) => file.endsWith(".css"));
  for (const file of files) {
    const css = fs.readFileSync(path.join(cssDir, file), "utf8");
    for (const block of css.match(/@font-face\{[^}]*\}/g) || []) {
      if (
        block.includes(`font-family:${family}`) &&
        block.includes("unicode-range:U+??")
      ) {
        const match = block.match(/url\(\.\.\/media\/([^)]+)\)/);
        if (match) return path.join(mediaDir, match[1]);
      }
    }
  }
  throw new Error(`Could not find the latin ${family} font file. Run pnpm build.`);
}

const fontData = (file) => fs.readFileSync(file).toString("base64");
const instrument = fontData(latinFontFile("Instrument Sans"));
const mono = fontData(latinFontFile("JetBrains Mono"));

const mark = "M347 153H223L160 214l43 42h106l43 42-63 61H165";

const ogHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Instrument Sans';font-style:normal;font-weight:400 700;src:url(data:font/woff2;base64,${instrument}) format('woff2')}
@font-face{font-family:'JetBrains Mono';font-style:normal;font-weight:100 800;src:url(data:font/woff2;base64,${mono}) format('woff2')}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;overflow:hidden}
body{position:relative;background:#0a0e0d;color:#eef4f1;font-family:'Instrument Sans',sans-serif;-webkit-font-smoothing:antialiased}
.grid{position:absolute;inset:0;background-image:linear-gradient(to right,rgba(233,243,240,.06) 1px,transparent 1px),linear-gradient(to bottom,rgba(233,243,240,.06) 1px,transparent 1px);background-size:72px 72px}
.watermark{position:absolute;left:770px;top:45px;width:499px;height:539px}
.brand{position:absolute;left:64px;top:57px;display:flex;align-items:center;gap:9px}
.brand svg{display:block;width:26px;height:28px}
.word{font-size:20.5px;font-weight:580;letter-spacing:-.035em;line-height:1;color:#eef4f1}
.eyebrow{position:absolute;right:64px;top:64px;font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.16em;font-weight:500;color:#5ce0c3;white-space:nowrap}
h1{position:absolute;left:64px;top:197px;max-width:910px;font-size:74px;line-height:.97;letter-spacing:-.045em;font-weight:560}
.sub{position:absolute;left:64px;top:372px;max-width:790px;font-size:24px;line-height:1.5;color:#a8b3b0}
.divider{position:absolute;left:64px;right:64px;top:538px;height:1px;background:#292e2d}
.steps{position:absolute;left:64px;top:558px;display:flex;gap:64px;font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.16em;font-weight:500;color:#7c8784}
.steps .accent{color:#5ce0c3}
</style></head><body>
<div class="grid"></div>
<svg class="watermark" viewBox="136 129 235 254" fill="none" aria-hidden="true"><path d="${mark}" stroke="#0f1b18" stroke-width="52" stroke-linejoin="bevel" stroke-linecap="square"/></svg>
<div class="brand"><svg viewBox="136 129 235 254" fill="none" aria-hidden="true"><path d="${mark}" stroke="#5ce0c3" stroke-width="52" stroke-linejoin="bevel" stroke-linecap="square"/></svg><span class="word">Sentrune</span></div>
<div class="eyebrow">AUTONOMOUS AI INFRASTRUCTURE ENGINEER FOR LINUX</div>
<h1>Your infrastructure deserves more than alerts.</h1>
<p class="sub">Detect incidents across Linux applications and services. Investigate with AI and evidence. Execute human-approved remediation. Verify recovery.</p>
<div class="divider"></div>
<div class="steps"><span>DETECT</span><span>INVESTIGATE</span><span>APPROVE</span><span class="accent">VERIFY</span></div>
</body></html>`;

function buildIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + images.length * 16;
  const entries = images.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    offset += data.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map((image) => image.data)]);
}

const executablePath =
  process.env.CHROMIUM_PATH ||
  ["/usr/local/bin/chromium", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/google-chrome"].find(
    (candidate) => fs.existsSync(candidate),
  );

const browser = await chromium.launch(executablePath ? { executablePath } : {});

try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.setContent(ogHtml, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.screenshot({ path: ogOutput });
  await page.close();
  console.log(`Wrote ${path.relative(root, ogOutput)}`);

  const icon = fs.readFileSync(path.join(root, "src/app/icon.svg"), "utf8");
  const iconBody = icon
    .replace(/^[\s\S]*?<svg[^>]*>/, "")
    .replace(/<\/svg>\s*$/, "");
  const sizes = [16, 32, 48, 64, 128, 256];
  const images = [];
  for (const size of sizes) {
    const iconPage = await browser.newPage({
      viewport: { width: size, height: size },
      deviceScaleFactor: 1,
    });
    await iconPage.setContent(
      `<!doctype html><html><head><style>html,body{margin:0;padding:0;width:${size}px;height:${size}px;overflow:hidden;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style></head><body><svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">${iconBody}</svg></body></html>`,
      { waitUntil: "load" },
    );
    await iconPage.waitForTimeout(80);
    images.push({ size, data: await iconPage.screenshot({ omitBackground: true }) });
    await iconPage.close();
  }
  fs.writeFileSync(faviconOutput, buildIco(images));
  console.log(`Wrote ${path.relative(root, faviconOutput)}`);
} finally {
  await browser.close();
}
