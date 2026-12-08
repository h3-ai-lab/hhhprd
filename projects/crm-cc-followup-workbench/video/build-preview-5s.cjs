const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const PROTOTYPE = path.join(ROOT, "prototype", "index.html");
const OUTPUT_DIR = path.join(ROOT, "video");
const RECORDING_DIR = path.join(OUTPUT_DIR, ".recording-preview");
const OUTPUT_MP4 = path.join(OUTPUT_DIR, "preview-5s-en-960x600.mp4");
const OUTPUT_POSTER = path.join(OUTPUT_DIR, "preview-5s-en-poster.jpg");
const FFMPEG = process.env.FFMPEG_BIN || "ffmpeg";

fs.mkdirSync(RECORDING_DIR, { recursive: true });

async function overlay(page) {
  await page.addStyleTag({
    content: `
      #preview-cursor, #preview-highlight { pointer-events:none; position:fixed; z-index:9999; }
      #preview-cursor { width:18px; height:18px; border:3px solid #fff; border-radius:50%; background:rgba(35,104,216,.82); box-shadow:0 0 0 2px rgba(10,27,50,.8); transform:translate(-50%,-50%); transition:left .28s ease,top .28s ease; }
      #preview-highlight { display:none; border:3px solid #2a72e8; border-radius:9px; box-shadow:0 0 0 5px rgba(42,114,232,.16); transition:all .2s ease; }
    `,
  });
  await page.evaluate(() => {
    const cursor = document.createElement("div");
    cursor.id = "preview-cursor";
    const highlight = document.createElement("div");
    highlight.id = "preview-highlight";
    document.body.append(cursor, highlight);
  });
}

async function point(page, selector) {
  const locator = page.locator(selector).first();
  await locator.waitFor({ state: "visible" });
  await locator.scrollIntoViewIfNeeded();
  const box = await locator.boundingBox();
  if (!box) return;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.evaluate(({ box, x, y }) => {
    const cursor = document.querySelector("#preview-cursor");
    const highlight = document.querySelector("#preview-highlight");
    cursor.style.left = `${x}px`;
    cursor.style.top = `${y}px`;
    highlight.style.display = "block";
    highlight.style.left = `${box.x - 4}px`;
    highlight.style.top = `${box.y - 4}px`;
    highlight.style.width = `${box.width + 8}px`;
    highlight.style.height = `${box.height + 8}px`;
  }, { box, x, y });
}

async function main() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    recordVideo: { dir: RECORDING_DIR, size: { width: 960, height: 600 } },
  });
  await context.addInitScript(() => {
    const nativeSetTimeout = window.setTimeout.bind(window);
    window.setTimeout = (callback, duration, ...args) => {
      if ([9000, 16000, 22000].includes(Number(duration))) return 0;
      return nativeSetTimeout(callback, duration, ...args);
    };
  });
  const page = await context.newPage();
  await page.goto(`file://${PROTOTYPE}`, { waitUntil: "networkidle" });
  await page.click('[data-lang="en"]');
  await overlay(page);
  await page.waitForTimeout(700);
  await point(page, ".title");
  await page.waitForTimeout(1200);
  await point(page, ".daily-metrics");
  await page.waitForTimeout(1200);
  await point(page, '[data-queue="p2"]');
  await page.locator('[data-queue="p2"]').click();
  await page.waitForTimeout(1300);
  await point(page, "tbody tr");
  await page.waitForTimeout(900);

  const video = page.video();
  await context.close();
  const webmPath = await video.path();
  await browser.close();

  const conversion = spawnSync(FFMPEG, [
    "-y", "-ss", "0.75", "-i", webmPath, "-t", "5",
    "-vf", "scale=960:600:flags=lanczos,fps=20",
    "-c:v", "libx264", "-preset", "medium", "-crf", "22",
    "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", OUTPUT_MP4,
  ], { stdio: "inherit" });
  if (conversion.status !== 0) throw new Error("FFmpeg conversion failed");

  const poster = spawnSync(FFMPEG, [
    "-y", "-ss", "1.2", "-i", OUTPUT_MP4, "-frames:v", "1", "-q:v", "2", OUTPUT_POSTER,
  ], { stdio: "inherit" });
  if (poster.status !== 0) throw new Error("Poster extraction failed");

  fs.rmSync(RECORDING_DIR, { recursive: true, force: true });
  console.log(JSON.stringify({ video: OUTPUT_MP4, poster: OUTPUT_POSTER }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
