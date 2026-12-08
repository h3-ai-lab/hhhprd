const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const PROTOTYPE = path.join(ROOT, "prototype", "index.html");
const OUTPUT_DIR = path.join(ROOT, "video");
const RECORDING_DIR = path.join(OUTPUT_DIR, ".recording");
const OUTPUT_MP4 = path.join(OUTPUT_DIR, "episode-01-overview-480p.mp4");
const OUTPUT_SRT = path.join(OUTPUT_DIR, "episode-01-overview-zh.srt");
const OUTPUT_VTT = path.join(OUTPUT_DIR, "episode-01-overview-zh.vtt");
const OUTPUT_GUIDE = path.join(OUTPUT_DIR, "episode-01-overview.md");
const OUTPUT_POSTER = path.join(OUTPUT_DIR, "episode-01-overview-poster.jpg");
const FFMPEG = process.env.FFMPEG_BIN || "ffmpeg";

fs.mkdirSync(RECORDING_DIR, { recursive: true });

const toSrtTime = (seconds) => {
  const value = Math.max(0, seconds);
  const hours = Math.floor(value / 3600);
  const minutes = Math.floor((value % 3600) / 60);
  const secs = Math.floor(value % 60);
  const millis = Math.round((value - Math.floor(value)) * 1000);
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")},${String(millis).padStart(3, "0")}`;
};

const toVttTime = (seconds) => toSrtTime(seconds).replace(",", ".");

async function installVideoLayer(page) {
  await page.addStyleTag({
    content: `
      #video-cursor, #video-highlight, #video-subtitle, #video-chapter, #video-titlecard {
        font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
      }
      #video-cursor {
        position: fixed; left: 22px; top: 22px; width: 18px; height: 18px; z-index: 10000;
        pointer-events: none; border: 3px solid #fff; border-radius: 50%; background: rgba(35,104,216,.8);
        box-shadow: 0 0 0 2px rgba(16,35,63,.72), 0 5px 18px rgba(0,0,0,.28);
        transform: translate(-50%, -50%); transition: left .42s ease, top .42s ease, transform .16s ease;
      }
      #video-cursor.clicking { transform: translate(-50%, -50%) scale(.72); background: #e53e3e; }
      #video-highlight {
        position: fixed; z-index: 9998; display: none; pointer-events: none; border: 3px solid #2a72e8;
        border-radius: 9px; box-shadow: 0 0 0 5px rgba(42,114,232,.16); transition: all .28s ease;
      }
      #video-subtitle {
        position: fixed; left: 50%; bottom: 18px; z-index: 10001; max-width: 88%;
        transform: translateX(-50%); padding: 10px 20px 11px; border-radius: 9px;
        color: #fff; background: rgba(9,22,43,.9); box-shadow: 0 8px 28px rgba(0,0,0,.28);
        font-size: 24px; font-weight: 600; line-height: 1.38; text-align: center; letter-spacing: .01em;
      }
      #video-chapter {
        position: fixed; left: 250px; top: 88px; z-index: 9997; padding: 7px 12px;
        border: 1px solid #bcd2f4; border-radius: 7px; color: #174b99; background: rgba(240,246,255,.96);
        font-size: 15px; font-weight: 750; box-shadow: 0 5px 16px rgba(27,61,108,.12);
        opacity: 0; transform: translateY(-8px); transition: .25s ease;
      }
      #video-chapter.visible { opacity: 1; transform: translateY(0); }
      #video-titlecard {
        position: fixed; inset: 0; z-index: 10002; display: grid; place-items: center;
        color: #fff; background: radial-gradient(circle at 18% 20%, #2d6fdb, #10233f 58%, #09162b);
        transition: opacity .45s ease;
      }
      #video-titlecard.hidden { opacity: 0; pointer-events: none; }
      .video-title-inner { width: min(760px, 84vw); text-align: center; }
      .video-title-inner small { display: block; margin-bottom: 16px; color: #a9c9ff; font-size: 20px; letter-spacing: .14em; }
      .video-title-inner h1 { margin: 0; font-size: 48px; line-height: 1.18; }
      .video-title-inner p { margin: 18px 0 0; color: #d5e4f8; font-size: 20px; line-height: 1.65; }
    `,
  });
  await page.evaluate(() => {
    const title = document.createElement("div");
    title.id = "video-titlecard";
    title.innerHTML = `<div class="video-title-inner"><small>CC 跟进工作台 · 第 1 集</small><h1>先看懂系统地图<br>再开始跟进</h1><p>六个工作分组、今日指标、二级状态与最小操作闭环</p></div>`;
    document.body.appendChild(title);
    for (const [id, className] of [
      ["video-cursor", ""],
      ["video-highlight", ""],
      ["video-chapter", ""],
      ["video-subtitle", ""],
    ]) {
      const node = document.createElement("div");
      node.id = id;
      if (className) node.className = className;
      document.body.appendChild(node);
    }
    title.addEventListener("transitionend", () => title.remove(), { once: true });
  });
}

async function point(page, selector, index = 0) {
  const locator = page.locator(selector).nth(index);
  await locator.waitFor({ state: "visible" });
  await locator.scrollIntoViewIfNeeded();
  const box = await locator.boundingBox();
  if (!box) return;
  const x = Math.min(box.x + box.width - 8, Math.max(box.x + 8, box.x + box.width / 2));
  const y = Math.min(box.y + box.height - 8, Math.max(box.y + 8, box.y + box.height / 2));
  await page.evaluate(({ x, y, box }) => {
    const cursor = document.querySelector("#video-cursor");
    const highlight = document.querySelector("#video-highlight");
    if (cursor) {
      cursor.style.left = `${x}px`;
      cursor.style.top = `${y}px`;
    }
    if (highlight) {
      highlight.style.display = "block";
      highlight.style.left = `${Math.max(0, box.x - 4)}px`;
      highlight.style.top = `${Math.max(0, box.y - 4)}px`;
      highlight.style.width = `${box.width + 8}px`;
      highlight.style.height = `${box.height + 8}px`;
    }
  }, { x, y, box });
  await page.waitForTimeout(320);
}

async function click(page, selector, index = 0) {
  await point(page, selector, index);
  await page.evaluate(() => document.querySelector("#video-cursor")?.classList.add("clicking"));
  await page.waitForTimeout(150);
  await page.locator(selector).nth(index).click();
  await page.waitForTimeout(260);
  await page.evaluate(() => document.querySelector("#video-cursor")?.classList.remove("clicking"));
}

async function select(page, selector, value) {
  await point(page, selector);
  await page.selectOption(selector, value);
  await page.waitForTimeout(360);
}

async function chapter(page, title) {
  await page.evaluate((text) => {
    const node = document.querySelector("#video-chapter");
    node.textContent = text;
    node.classList.add("visible");
  }, title);
  await page.waitForTimeout(1800);
  await page.evaluate(() => document.querySelector("#video-chapter")?.classList.remove("visible"));
}

async function main() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  });
  const context = await browser.newContext({
    viewport: { width: 1024, height: 576 },
    recordVideo: { dir: RECORDING_DIR, size: { width: 854, height: 480 } },
  });
  await context.addInitScript(() => {
    const nativeSetTimeout = window.setTimeout.bind(window);
    window.setTimeout = (callback, duration, ...args) => {
      if ([9000, 16000, 22000].includes(Number(duration))) return 0;
      return nativeSetTimeout(callback, duration, ...args);
    };
  });
  const page = await context.newPage();
  const nativeWait = (ms) => page.waitForTimeout(ms);
  const startedAt = Date.now();
  const cues = [];
  let activeCue = null;

  async function caption(text, duration) {
    const now = (Date.now() - startedAt) / 1000;
    if (activeCue) {
      activeCue.end = now;
      activeCue = null;
    }
    await page.evaluate((value) => {
      document.querySelector("#video-subtitle").textContent = value;
    }, text);
    activeCue = { start: now, end: now + duration, text };
    cues.push(activeCue);
    await nativeWait(duration * 1000);
  }

  await page.goto(`file://${PROTOTYPE}`, { waitUntil: "networkidle" });
  await installVideoLayer(page);
  await nativeWait(5200);
  await page.evaluate(() => document.querySelector("#video-titlecard")?.classList.add("hidden"));
  await nativeWait(650);

  await chapter(page, "01 · 页面地图");
  await point(page, ".title");
  await caption("这里是“我的跟进”。每天先从这里看当前负责的线索，不需要在多个工作台之间来回切换。", 6.4);
  await point(page, ".sidebar");
  await caption("左侧保留销售中心入口，筛选项固定在列表上方，六个工作分组直接对应销售今天要处理的工作。", 6.4);
  await point(page, ".daily-metrics");
  await caption("顶部先看今日工作量，再向下进入具体分组。处理顺序是：先判断今天做什么，再决定联系谁。", 6.2);

  await chapter(page, "02 · 今日指标");
  await point(page, "#metric-calls");
  await caption("今日外呼是今天实际发起的通话事件数，按呼叫 ID 去重。一个客户打两次，会计为两通。", 6.4);
  await point(page, "#metric-connected");
  await caption("今日接通只看有效接通的通话。接通次数不能被当成联系过的客户人数。", 5.6);
  await point(page, "#metric-booked");
  await caption("今日预约是今天首次形成有效预约的去重客户数，单位是人，不是预约操作次数。", 5.8);
  await point(page, "#metric-deals");
  await caption("今日成交按客户去重。同一个客户今天多笔支付，也只算一个成交客户。", 5.6);
  await point(page, "#metric-gmv");
  await caption("GMV 是今天的有效支付金额，按支付 ID 去重；不同币种分别显示，不会直接相加。", 6.0);

  await chapter(page, "03 · 六个工作分组");
  await click(page, '[data-queue="p0"]');
  await point(page, '[data-queue="p0"]');
  await caption("待付费：用户已完成体验课，但没有有效付费订单，也没有关闭。红色表示最需要优先推进。", 6.2);
  await point(page, "tbody tr", 0);
  await caption("列表把姓名、手机号和用户 ID 合并为用户单元，再展示客户画像、用户状态、推荐套餐、体验课报告和最新跟进。", 8.4);
  await point(page, "[data-report]", 0);
  await caption("体验课报告中的 A 到 D 和课程等级，帮助销售快速判断孩子的基础和沟通策略；点击等级可以查看完整报告。", 7.6);

  await click(page, '[data-queue="p1"]');
  await point(page, '[data-queue="p1"]');
  await caption("待完课：课程系统已经记录客户真实进入课堂，但体验课还没有完成。这里不再使用预约时间判断到课。", 7.0);

  await click(page, '[data-queue="p2"]');
  await point(page, '[data-queue="p2"]');
  await caption("今日试听：销售预约在今天，课程系统尚未确认真实到课。列表展示的是销售预约时间。", 6.6);

  await click(page, '[data-queue="p3"]');
  await point(page, '[data-queue="p3"]');
  await caption("待改期：预约时间已经过去，没有有效到课，也没有取消。销售需要结合沟通结果重新预约。", 6.6);

  await click(page, '[data-queue="p4"]');
  await point(page, '[data-queue="p4"]');
  await caption("今日新客：今天首次注册，或今天首次分配给本人，尚未形成销售确认的预约。", 6.4);
  await point(page, "tbody tr", 0);
  await caption("如果客户自己在客户端提交了预约，状态会显示为已提预约，并展示客户预约时间，避免销售误以为已经确认。", 7.2);

  await click(page, '[data-queue="other"]');
  await point(page, '[data-queue="other"]');
  await caption("其他：没有命中前五组，或已经进入历史与终态的线索。未来预约、等待回拨、暂不跟进、拒绝和关闭都在这里。", 7.6);
  await point(page, "#secondary-status-filter");
  await select(page, "#secondary-status-filter", "waitingCallback");
  await caption("每个一级分组下面还有二级状态。这里选择等待回拨，列表只保留已经约定未来联系时间的用户。", 6.4);

  await chapter(page, "04 · 两层状态");
  await click(page, '[data-queue="p0"]');
  await select(page, "#secondary-status-filter", "all");
  await point(page, "#secondary-status-filter");
  await caption("一级分组回答“这条线索现在归到哪一类工作”，二级状态回答“它当前发生了什么”。两者不能混用。", 7.0);
  await select(page, "#secondary-status-filter", "p0High");
  await caption("高意向表示 CC 主动判断结果。未知、高意向、待决策属于人工判断，不是系统自动打分。", 6.4);
  await select(page, "#secondary-status-filter", "p0LinkUnpaid");
  await caption("已发链接未付款由支付事实自动生成。只要有效链接尚未支付，自动支付状态优先于人工判断。", 6.6);
  await select(page, "#secondary-status-filter", "all");

  await chapter(page, "05 · 三种视图");
  await point(page, '[data-fields="smart"]');
  await caption("当前队列字段视图只展示这个分组最需要看的内容，减少无关信息。", 4.8);
  await click(page, '[data-fields="full"]');
  await point(page, ".full-table thead");
  await caption("完整字段视图承接原 CRM 的全部关键字段，包括购买意向、用户状态、用户类型、首跟 CC、首次触达和完整跟进事实。", 7.8);
  await click(page, '[data-fields="smart"]');
  await click(page, '[data-view="calendar"]');
  await point(page, ".calendar-toolbar");
  await caption("日历按日期展示预约、跟进和注册事件；同一客户如果今天既预约又需要跟进，会出现两条不同类型的事件。", 7.2);
  await click(page, '[data-view="list"]');

  await chapter(page, "06 · 最小操作闭环");
  await click(page, '[data-queue="p2"]');
  await click(page, ".user-link", 0);
  await point(page, ".detail-tabs");
  await caption("点击客户进入详情。概览之外还承接跟进历史、通话记录、订单支付、课程权益和 Lark 会议，原 CRM 信息没有丢。", 7.2);
  await click(page, '[data-close]', 0);
  await click(page, "[data-process]", 0);
  await point(page, "#process-form");
  await caption("点击跟进，表单会回显当前状态、预约时间和已有描述。不同二级状态会自动切换可操作项。", 6.6);
  await point(page, "#open-meeting");
  await caption("今日试听可以在这里创建或查看 Lark 会议。已有待开始会议时显示查看，避免重复创建。", 6.0);
  await click(page, '[data-close]', 0);
  await click(page, "[data-call]", 0);
  await point(page, "#call-dock");
  await caption("点击外呼会同时启动软电话并打开客户详情，销售可以边聊边看信息。", 5.8);
  await nativeWait(900);
  await click(page, "[data-call-hangup]");
  await point(page, "#process-form");
  await caption("挂断后继续填写本次跟进。未接通会由系统自动回写；号码无效会把线索移入无效号码。", 6.2);
  await click(page, '[data-close]', 0);

  await chapter(page, "07 · 今日工作路径");
  await click(page, "#notification-toggle");
  await point(page, ".notification-panel");
  await caption("右上角通知会按一级和二级状态着色。点击任意通知，会清除筛选、按用户 ID 定位该客户，并自动标记已读。", 7.2);
  await click(page, "[data-close-notifications]");
  await point(page, ".queue-strip");
  await caption("每天的标准路径是：先看顶部结果，再选一级分组，继续收窄二级状态，然后打开客户完成外呼、跟进或会议。", 8.0);
  await caption("这就是第一集的系统地图。下一集逐个解释列表中的每一个字段、它的数据来源和在业务判断中的实际用法。", 7.0);

  const finalNow = (Date.now() - startedAt) / 1000;
  if (activeCue) activeCue.end = finalNow;
  await captureScreenshot(page, OUTPUT_POSTER);
  const video = page.video();
  await context.close();
  const webmPath = await video.path();
  await browser.close();

  fs.writeFileSync(OUTPUT_SRT, cues.map((cue, index) =>
    `${index + 1}\n${toSrtTime(cue.start)} --> ${toSrtTime(cue.end)}\n${cue.text}\n`
  ).join("\n"), "utf8");
  fs.writeFileSync(OUTPUT_VTT, `WEBVTT\n\n${cues.map((cue) =>
    `${toVttTime(cue.start)} --> ${toVttTime(cue.end)}\n${cue.text}\n`
  ).join("\n")}`, "utf8");
  fs.writeFileSync(OUTPUT_GUIDE, [
    "# 第 1 集：系统地图与六个工作分组",
    "",
    "本集用于建立工作台的整体操作地图，不展开完整字段字典和所有二级状态。",
    "",
    "## 操作顺序",
    "",
    "1. 先看顶部今日工作概览。",
    "2. 选择六个一级工作分组。",
    "3. 使用二级状态继续收窄线索。",
    "4. 在列表、完整字段或日历视图中查看客户。",
    "5. 通过客户详情、跟进和外呼完成最小操作闭环。",
    "",
    "## 字幕讲稿",
    "",
    ...cues.map((cue) => `- ${toVttTime(cue.start)}：${cue.text}`),
    "",
  ].join("\n"), "utf8");

  const conversion = spawnSync(FFMPEG, [
    "-y",
    "-i", webmPath,
    "-vf", "scale=854:480:flags=lanczos,fps=20",
    "-c:v", "libx264",
    "-preset", "medium",
    "-crf", "24",
    "-pix_fmt", "yuv420p",
    "-movflags", "+faststart",
    "-an",
    OUTPUT_MP4,
  ], { stdio: "inherit" });
  if (conversion.status !== 0) throw new Error("FFmpeg conversion failed");

  const poster = spawnSync(FFMPEG, [
    "-y", "-ss", "2", "-i", OUTPUT_MP4, "-frames:v", "1", "-q:v", "3", OUTPUT_POSTER
  ], { stdio: "inherit" });
  if (poster.status !== 0) throw new Error("FFmpeg poster extraction failed");

  fs.rmSync(RECORDING_DIR, { recursive: true, force: true });
  console.log(JSON.stringify({ video: OUTPUT_MP4, captions: OUTPUT_SRT, webvtt: OUTPUT_VTT, poster: OUTPUT_POSTER, durationSec: finalNow }, null, 2));
}

async function captureScreenshot(page, outputPath) {
  await page.waitForTimeout(300);
  await page.screenshot({ path: outputPath, type: "jpeg", quality: 85 });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
