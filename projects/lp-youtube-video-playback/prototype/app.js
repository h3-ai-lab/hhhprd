const STORAGE_KEY = "lp-youtube-video-playback-v1";
const LANG_KEY = "lp-youtube-video-playback-lang-v1";
const SAMPLE_MP4 = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

const I18N = {
  zh: {
    "surface.brand": "DINO Marketing",
    "surface.workspace": "工作台",
    "surface.language": "语言",
    "surface.skins": "皮肤管理",
    "surface.landing": "落地页预览",
    "surface.role": "权限",
    "role.editor": "营销管理员",
    "role.viewer": "只读成员",
    "role.readonlyStatus": "只读",
    "surface.scenario": "预览场景",
    "scenario.standard": "标准播放框",
    "scenario.compact": "小窗口",
    "scenario.blocked": "YouTube 无法嵌入",

    "nav.section": "增长配置",
    "nav.skins": "落地页皮肤",
    "nav.pages": "落地页管理",
    "nav.footer": "营销中心运行正常",
    "nav.account": "运营管理员",
    "crumb.admin": "营销中心 / 落地页皮肤管理",
    "topbar.title": "落地页皮肤管理",
    "admin.title": "视频与播放",
    "admin.subtitle": "配置落地页视频来源、封面和用户点击后的播放方式。",
    "admin.new": "新建皮肤",
    "admin.readonly": "当前为只读权限。你可以查看配置和全页预览，但不能修改或保存。",
    "admin.search": "搜索皮肤名称",
    "admin.skinList": "皮肤列表",
    "admin.skinCount": "{count} 个皮肤",
    "admin.empty": "没有符合条件的皮肤",
    "admin.updated": "更新于 {time}",
    "admin.business": "业务线：{name}",
    "editor.meta": "最后修改：{name} · {time}",
    "editor.name": "皮肤名称",
    "editor.namePlaceholder": "输入皮肤名称",
    "editor.source": "视频来源",
    "editor.sourceDesc": "可直接保留现有视频，或粘贴 YouTube 链接。非 YouTube 地址继续按现有视频链接处理。",
    "editor.typeLink": "视频链接",
    "editor.typeUpload": "上传视频",
    "editor.youtubeLabel": "视频链接",
    "editor.youtubePlaceholder": "粘贴 youtube.com 或 youtu.be 链接",
    "editor.formats": "支持观看页、youtu.be 短链接、Shorts 和 /embed/ 播放页。",
    "editor.chooseVideo": "选择视频文件",
    "editor.noVideo": "尚未选择视频文件",
    "editor.clearVideo": "移除",
    "editor.cover": "封面",
    "editor.coverDesc": "沿用现有运营封面上传方式。",
    "editor.uploadCover": "上传封面",
    "editor.removeCover": "移除封面",
    "editor.mode": "播放方式",
    "editor.modeDesc": "MP4 可静音循环；YouTube 可选择点击原位播放或弹层播放。",
    "editor.loop": "静音循环",
    "editor.loopDesc": "MP4 保持现有静音循环；YouTube 改为点击原位播放。",
    "editor.inline": "点击原位播放",
    "editor.inlineDesc": "封面留在当前位置，点击后直接播放，带声音和全屏。",
    "editor.lightbox": "弹层播放",
    "editor.lightboxDesc": "点击封面后在现有弹层中播放，适合窄卡片。",
    "editor.youtubeOnlyClick": "YouTube 静音循环将按点击原位播放呈现。",
    "editor.youtubeLoopNote": "YouTube 不使用静音循环。当前配置在 C 端按点击原位播放呈现。",
    "editor.preview": "视频预览",
    "editor.previewDesc": "使用当前编辑内容，保存前也可查看。",
    "editor.compactPreview": "小窗口位置",
    "editor.compactHint": "视频框小于 200×200 时点击会打开弹层。",
    "editor.previewPage": "全页预览",
    "editor.save": "保存皮肤",
    "editor.saveSuccess": "皮肤已保存",
    "editor.saveError": "请先修正视频链接或补全皮肤信息。",
    "editor.nameRequired": "请填写皮肤名称。",
    "editor.readonlySave": "只读角色不能保存",

    "validation.youtube": "YouTube · {format} · {id}",
    "validation.direct": "已识别为非 YouTube 视频链接，将沿用现有播放器。",
    "validation.upload": "已选择视频文件：{name}",
    "validation.required": "请填写视频链接或选择视频文件。",
    "validation.badYoutube": "YouTube 链接格式不正确，请检查视频 ID 或链接路径。",
    "validation.badUrl": "请输入有效的视频链接。",
    "format.watch": "观看页",
    "format.short": "短链接",
    "format.shorts": "Shorts",
    "format.embed": "播放页",

    "video.youtube": "YouTube",
    "video.mp4": "MP4",
    "video.play": "播放视频",
    "video.landscape": "16:9",
    "video.portrait": "9:16",
    "video.openYoutube": "在 YouTube 打开",
    "video.loading": "正在加载播放器",
    "video.retry": "重试",
    "video.unavailable": "视频暂时无法播放",
    "video.unavailableDesc": "视频可能已删除、设为私密，或未允许嵌入。请在 YouTube 中打开，或稍后重试。",
    "video.close": "关闭播放器",
    "video.player": "视频播放器",

    "business.japan": "日本",
    "business.korea": "韩国",
    "business.vietnam": "越南",
    "skin.untitled": "未命名皮肤",
    "skin.jp": "Dino Max · 日本获客页",
    "skin.kr": "Dino Max · 韩国静音演示",
    "skin.vn": "Dino Max · 越南产品演示",

    "landing.navPrograms": "课程",
    "landing.navMethod": "学习方法",
    "landing.navStart": "开始学习",
    "landing.badge": "面向每个学习者的 AI 课程",
    "landing.title1": "按自己的节奏学习，",
    "landing.title2": "每一步都有 AI 陪练。",
    "landing.subtitle": "用一套会随水平调整的学习路径，把碎片时间变成稳定的口语进步。",
    "landing.primaryCta": "查看课程",
    "landing.secondaryCta": "了解学习方法",
    "landing.proof1": "21 次",
    "landing.proof1Label": "年度能力评估",
    "landing.proof2": "1.7×",
    "landing.proof2Label": "学习速度提升",
    "landing.proof3": "24/7",
    "landing.proof3Label": "随时练习",
    "landing.videoHint": "点击封面，立即观看",
    "landing.featuresTitle": "每一次练习，都朝着下一个目标",
    "landing.featuresSubtitle": "课程、练习和反馈保持在同一条学习路径上。",
    "landing.feature1Title": "个性化学习路径",
    "landing.feature1Body": "从当前水平出发，动态调整每周的课程和练习重点。",
    "landing.feature2Title": "真实场景口语",
    "landing.feature2Body": "围绕生活与工作场景反复练习，把知道变成说得出来。",
    "landing.feature3Title": "看得见的进步",
    "landing.feature3Body": "持续记录能力变化和练习表现，下一次学习更有方向。"
  },
  en: {
    "surface.brand": "DINO Marketing",
    "surface.workspace": "Workspace",
    "surface.language": "Language",
    "surface.skins": "Skin management",
    "surface.landing": "Landing page",
    "surface.role": "Role",
    "role.editor": "Marketing admin",
    "role.viewer": "Read-only member",
    "role.readonlyStatus": "read-only",
    "surface.scenario": "Preview",
    "scenario.standard": "Standard player",
    "scenario.compact": "Compact slot",
    "scenario.blocked": "Embedding unavailable",

    "nav.section": "Growth setup",
    "nav.skins": "Landing page skins",
    "nav.pages": "Landing pages",
    "nav.footer": "Marketing Center is operational",
    "nav.account": "Marketing admin",
    "crumb.admin": "Marketing Center / Landing page skins",
    "topbar.title": "Landing page skin management",
    "admin.title": "Video and playback",
    "admin.subtitle": "Configure the video source, cover, and playback behavior after a visitor clicks.",
    "admin.new": "New skin",
    "admin.readonly": "You have read-only access. You can inspect the configuration and full-page preview, but cannot edit or save.",
    "admin.search": "Search skin name",
    "admin.skinList": "Skins",
    "admin.skinCount": "{count} skins",
    "admin.empty": "No matching skins",
    "admin.updated": "Updated {time}",
    "admin.business": "Business Line: {name}",
    "editor.meta": "Last modified by {name} · {time}",
    "editor.name": "Skin name",
    "editor.namePlaceholder": "Enter a skin name",
    "editor.source": "Video source",
    "editor.sourceDesc": "Keep the existing video or paste a YouTube link. Other addresses continue through the current video-link flow.",
    "editor.typeLink": "Video link",
    "editor.typeUpload": "Upload video",
    "editor.youtubeLabel": "Video link",
    "editor.youtubePlaceholder": "Paste a youtube.com or youtu.be link",
    "editor.formats": "Watch pages, youtu.be short links, Shorts, and /embed/ player pages are supported.",
    "editor.chooseVideo": "Choose video file",
    "editor.noVideo": "No video file selected",
    "editor.clearVideo": "Remove",
    "editor.cover": "Cover",
    "editor.coverDesc": "Continues to use the existing cover upload flow.",
    "editor.uploadCover": "Upload cover",
    "editor.removeCover": "Remove cover",
    "editor.mode": "Playback",
    "editor.modeDesc": "MP4 can keep its silent loop; YouTube can play in place or in the lightbox after a click.",
    "editor.loop": "Silent loop",
    "editor.loopDesc": "MP4 keeps its existing silent loop; YouTube switches to click-to-play in place.",
    "editor.inline": "Play in place",
    "editor.inlineDesc": "The cover stays in position; clicking plays with sound and fullscreen controls.",
    "editor.lightbox": "Play in lightbox",
    "editor.lightboxDesc": "Open the existing lightbox after the cover is clicked; suitable for narrow cards.",
    "editor.youtubeOnlyClick": "YouTube silent-loop settings are presented as click-to-play in place.",
    "editor.youtubeLoopNote": "YouTube does not use silent autoplay. This configuration renders as click-to-play in place.",
    "editor.preview": "Video preview",
    "editor.previewDesc": "Uses the current draft, including unsaved changes.",
    "editor.compactPreview": "Compact placement",
    "editor.compactHint": "If the video slot is smaller than 200×200, clicking opens the lightbox.",
    "editor.previewPage": "Preview full page",
    "editor.save": "Save skin",
    "editor.saveSuccess": "Skin saved",
    "editor.saveError": "Fix the video link or complete the required skin details first.",
    "editor.nameRequired": "Enter a skin name.",
    "editor.readonlySave": "Read-only members cannot save",

    "validation.youtube": "YouTube · {format} · {id}",
    "validation.direct": "Recognized as a non-YouTube video link and will use the existing player.",
    "validation.upload": "Video file selected: {name}",
    "validation.required": "Enter a video link or choose a video file.",
    "validation.badYoutube": "This YouTube link is invalid. Check the video ID or link path.",
    "validation.badUrl": "Enter a valid video link.",
    "format.watch": "Watch page",
    "format.short": "Short link",
    "format.shorts": "Shorts",
    "format.embed": "Player page",

    "video.youtube": "YouTube",
    "video.mp4": "MP4",
    "video.play": "Play video",
    "video.landscape": "16:9",
    "video.portrait": "9:16",
    "video.openYoutube": "Open on YouTube",
    "video.loading": "Loading player",
    "video.retry": "Retry",
    "video.unavailable": "Video is unavailable",
    "video.unavailableDesc": "The video may have been removed, made private, or embedding may be disabled. Open it on YouTube or try again later.",
    "video.close": "Close player",
    "video.player": "Video player",

    "business.japan": "Japan",
    "business.korea": "Korea",
    "business.vietnam": "Vietnam",
    "skin.untitled": "Untitled skin",
    "skin.jp": "Dino Max · Japan acquisition",
    "skin.kr": "Dino Max · Korea silent demo",
    "skin.vn": "Dino Max · Vietnam product demo",

    "landing.navPrograms": "Programs",
    "landing.navMethod": "Learning method",
    "landing.navStart": "Start learning",
    "landing.badge": "AI courses for every kind of learner",
    "landing.title1": "Learn at your pace.",
    "landing.title2": "Every step guided by AI.",
    "landing.subtitle": "Turn small pockets of time into steady speaking progress with a learning path that adapts to your level.",
    "landing.primaryCta": "Explore programs",
    "landing.secondaryCta": "See the method",
    "landing.proof1": "21",
    "landing.proof1Label": "annual assessments",
    "landing.proof2": "1.7×",
    "landing.proof2Label": "faster learning",
    "landing.proof3": "24/7",
    "landing.proof3Label": "practice anytime",
    "landing.videoHint": "Click the cover to start watching",
    "landing.featuresTitle": "Every practice moves you forward",
    "landing.featuresSubtitle": "Lessons, practice, and feedback stay connected on one learning path.",
    "landing.feature1Title": "A path built for you",
    "landing.feature1Body": "Start from your current level and adapt lessons and practice every week.",
    "landing.feature2Title": "Speaking for real life",
    "landing.feature2Body": "Practice everyday and workplace situations until the words come naturally.",
    "landing.feature3Title": "Progress you can see",
    "landing.feature3Body": "Track skill changes and practice results so every next step has direction."
  }
};

const DEFAULT_SKINS = [
  {
    id: "skin-jp-001",
    nameZh: "skin.jp",
    nameEn: "skin.jp",
    sourceType: "link",
    source: "https://youtu.be/m_rDIzj6DRE",
    mode: "inline",
    cover: "",
    uploadName: "",
    uploadUrl: "",
    business: "business.japan",
    updated: "2026-12-07 10:24",
    actorZh: "陈运营",
    actorEn: "Chen"
  },
  {
    id: "skin-kr-001",
    nameZh: "skin.kr",
    nameEn: "skin.kr",
    sourceType: "upload",
    source: "",
    mode: "loop",
    cover: "",
    uploadName: "dino-max-loop.mp4",
    uploadUrl: SAMPLE_MP4,
    business: "business.korea",
    updated: "2026-12-06 18:12",
    actorZh: "李运营",
    actorEn: "Li"
  },
  {
    id: "skin-vn-001",
    nameZh: "skin.vn",
    nameEn: "skin.vn",
    sourceType: "link",
    source: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    mode: "lightbox",
    cover: "",
    uploadName: "",
    uploadUrl: "",
    business: "business.vietnam",
    updated: "2026-12-05 15:38",
    actorZh: "王运营",
    actorEn: "Wang"
  }
];

function safeStorageGet(key) {
  try { return localStorage.getItem(key); } catch (_) { return null; }
}

function safeStorageSet(key, value) {
  try { localStorage.setItem(key, value); } catch (_) {}
}

function loadSkins() {
  const raw = safeStorageGet(STORAGE_KEY);
  if (!raw) return DEFAULT_SKINS.map((skin) => ({ ...skin }));
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_SKINS.map((skin) => ({ ...skin }));
  } catch (_) {
    return DEFAULT_SKINS.map((skin) => ({ ...skin }));
  }
}

const savedLang = safeStorageGet(LANG_KEY);
const state = {
  lang: savedLang === "en" ? "en" : "zh",
  screen: "admin",
  role: "editor",
  scenario: "standard",
  selectedId: "skin-jp-001",
  skins: loadSkins(),
  draft: null,
  search: "",
  inlinePlaying: "",
  modalSkin: null,
  blockedRetried: false,
  saveError: "",
  toastTimer: null
};
state.draft = cloneSkin(state.skins.find((skin) => skin.id === state.selectedId) || state.skins[0]);

function t(key, values = {}) {
  const dictionary = I18N[state.lang] || I18N.zh;
  let text = dictionary[key] ?? I18N.zh[key] ?? key;
  Object.entries(values).forEach(([name, value]) => {
    text = text.replaceAll(`{${name}}`, String(value));
  });
  return text;
}

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function cloneSkin(skin) {
  return skin ? { ...skin } : null;
}

function skinName(skin) {
  if (!skin) return "";
  if (skin.name && skin.name.trim()) return skin.name.trim();
  return t(skin[state.lang === "en" ? "nameEn" : "nameZh"] || "skin.untitled");
}

function actorName(skin) {
  return state.lang === "en" ? skin.actorEn : skin.actorZh;
}

function parseYouTube(source) {
  const raw = String(source || "").trim();
  if (!raw) return { kind: "empty" };
  let url;
  try {
    url = new URL(/^[a-z]+:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch (_) {
    return { kind: "invalid-url" };
  }
  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  const parts = url.pathname.split("/").filter(Boolean);
  let id = "";
  let format = "";

  if (host === "youtu.be") {
    id = parts[0] || "";
    format = "short";
  } else if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
    if (parts[0] === "watch") {
      id = url.searchParams.get("v") || "";
      format = "watch";
    } else if (parts[0] === "shorts") {
      id = parts[1] || "";
      format = "shorts";
    } else if (parts[0] === "embed") {
      id = parts[1] || "";
      format = "embed";
    } else {
      return { kind: "invalid-youtube" };
    }
  } else {
    return { kind: "direct", url: url.toString() };
  }

  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return { kind: "invalid-youtube" };
  return {
    kind: "youtube",
    id,
    format,
    portrait: format === "shorts",
    watchUrl: `https://www.youtube.com/watch?v=${id}`,
    thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
  };
}

function inspectSource(skin) {
  if (!skin) return { valid: false, kind: "empty", message: t("validation.required") };
  if (skin.sourceType === "upload") {
    if (!skin.uploadName && !skin.uploadUrl) {
      return { valid: false, kind: "empty", message: t("validation.required") };
    }
    return {
      valid: true,
      kind: "upload",
      url: skin.uploadUrl,
      message: t("validation.upload", { name: skin.uploadName || "MP4" })
    };
  }
  const parsed = parseYouTube(skin.source);
  if (parsed.kind === "youtube") {
    return {
      ...parsed,
      valid: true,
      message: t("validation.youtube", { format: t(`format.${parsed.format}`), id: parsed.id })
    };
  }
  if (parsed.kind === "direct") {
    return { ...parsed, valid: true, message: t("validation.direct") };
  }
  if (parsed.kind === "invalid-youtube") {
    return { valid: false, kind: parsed.kind, message: t("validation.badYoutube") };
  }
  if (parsed.kind === "invalid-url") {
    return { valid: false, kind: parsed.kind, message: t("validation.badUrl") };
  }
  return { valid: false, kind: "empty", message: t("validation.required") };
}

function modeLabel(mode) {
  return t(mode === "loop" ? "editor.loop" : mode === "lightbox" ? "editor.lightbox" : "editor.inline");
}

function modeClass(mode) {
  return mode === "loop" || mode === "lightbox" ? mode : "inline";
}

function effectiveMode(skin, info = inspectSource(skin)) {
  if (info.kind === "youtube" && skin.mode === "loop") return "inline";
  return skin.mode || "inline";
}

function normalizedPosterUrl(skin, info) {
  if (skin.cover) return skin.cover;
  if (info.kind === "youtube") return info.thumbnail;
  return "";
}

function safeCssUrl(value) {
  return String(value || "")
    .replaceAll("\\", "%5C")
    .replaceAll("'", "%27")
    .replaceAll('"', "%22")
    .replace(/[\r\n]/g, "");
}

function posterStyle(skin, info) {
  const url = normalizedPosterUrl(skin, info);
  return url
    ? `style="background-image:url('${safeCssUrl(url)}'),linear-gradient(135deg,#18294b,#4d4894 55%,#bd695f)"`
    : "";
}

function icon(name, size = 16) {
  const paths = {
    video: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3V9Z"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.1-.1l-2 2A5 5 0 0 0 12 20l1.1-1.1"/>',
    upload: '<path d="M12 16V4m0 0L7 9m5-5 5 5"/><path d="M4 15v4h16v-4"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m21 15-5-5L5 20"/>',
    play: '<path d="m9 7 9 5-9 5V7Z"/>',
    volume: '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15 9a4 4 0 0 1 0 6M17 6a7 7 0 0 1 0 12"/>',
    frame: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 4v16M16 4v16M3 9h18M3 15h18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    shield: '<path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-5"/>',
    external: '<path d="M14 5h5v5M10 14 19 5"/><path d="M19 14v5H5V5h5"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    spark: '<path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',
    book: '<path d="M4 5a3 3 0 0 1 3-3h12v18H7a3 3 0 0 0-3 3V5Z"/><path d="M7 2v18"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.video}</svg>`;
}

function renderSurface() {
  const scenarioControl = state.screen === "page"
    ? `<label class="surface-control scenario">
        <span>${esc(t("surface.scenario"))}</span>
        <select data-control="scenario" aria-label="${esc(t("surface.scenario"))}">
          <option value="standard" ${state.scenario === "standard" ? "selected" : ""}>${esc(t("scenario.standard"))}</option>
          <option value="compact" ${state.scenario === "compact" ? "selected" : ""}>${esc(t("scenario.compact"))}</option>
          <option value="blocked" ${state.scenario === "blocked" ? "selected" : ""}>${esc(t("scenario.blocked"))}</option>
        </select>
      </label>`
    : "";
  document.getElementById("surface-bar").innerHTML = `
    <div class="surface-left">
      <div class="surface-brand">
        <span class="brand-mark">${icon("spark", 15)}</span>
        <span>${esc(t("surface.brand"))}</span>
      </div>
      <nav class="surface-tabs" aria-label="${esc(t("surface.workspace"))}">
        <button class="surface-tab ${state.screen === "admin" ? "active" : ""}" data-action="screen" data-screen="admin">
          ${icon("frame", 14)}<span>${esc(t("surface.skins"))}</span>
        </button>
        <button class="surface-tab ${state.screen === "page" ? "active" : ""}" data-action="screen" data-screen="page">
          ${icon("video", 14)}<span>${esc(t("surface.landing"))}</span>
        </button>
      </nav>
    </div>
    <div class="surface-meta">
      ${scenarioControl}
      <label class="surface-control role">
        <span>${esc(t("surface.role"))}</span>
        <select data-control="role" aria-label="${esc(t("surface.role"))}">
          <option value="editor" ${state.role === "editor" ? "selected" : ""}>${esc(t("role.editor"))}</option>
          <option value="viewer" ${state.role === "viewer" ? "selected" : ""}>${esc(t("role.viewer"))}</option>
        </select>
      </label>
      <div class="lang-switch" role="group" aria-label="${esc(t("surface.language"))}">
        <button class="lang-btn ${state.lang === "zh" ? "active" : ""}" data-action="lang" data-lang="zh">中</button>
        <button class="lang-btn ${state.lang === "en" ? "active" : ""}" data-action="lang" data-lang="en">EN</button>
      </div>
    </div>`;
}

function renderApp() {
  document.documentElement.lang = state.lang === "en" ? "en" : "zh-CN";
  document.title = state.lang === "en" ? "DINO Marketing · Landing page skins" : "DINO Marketing · 落地页皮肤";
  renderSurface();
  document.getElementById("app").innerHTML = state.screen === "page" ? renderLandingPage() : renderAdmin();
  hydrateMedia();
}

function rerenderPreservingScroll() {
  const position = window.scrollY;
  renderApp();
  requestAnimationFrame(() => window.scrollTo(0, position));
}

function renderAdmin() {
  const readOnly = state.role === "viewer";
  return `
    <div class="admin-shell">
      <aside class="sidebar">
        <div class="side-label">${esc(t("nav.section"))}</div>
        <button class="side-item active" data-action="screen" data-screen="admin">${icon("frame", 17)}<span>${esc(t("nav.skins"))}</span></button>
        <button class="side-item" data-action="screen" data-screen="page">${icon("video", 17)}<span>${esc(t("nav.pages"))}</span></button>
        <div class="side-foot">
          ${esc(t("nav.footer"))}
          <strong>${esc(t("nav.account"))}</strong>
        </div>
      </aside>
      <section class="admin-main">
        <header class="admin-topbar">
          <div>
            <div class="crumb">${esc(t("crumb.admin"))}</div>
            <h1 class="topbar-title">${esc(t("topbar.title"))}</h1>
          </div>
          <div class="account">
            <span class="avatar">${icon("user", 17)}</span>
            <div>
              <strong>${esc(readOnly ? t("role.viewer") : t("nav.account"))}</strong>
              <span>${readOnly ? esc(t("role.readonlyStatus")) : "huhaihao@dinoai.ai"}</span>
            </div>
          </div>
        </header>
        <div class="admin-content">
          <div class="page-head">
            <div>
              <h2 class="page-title">${esc(t("admin.title"))}</h2>
              <p class="page-subtitle">${esc(t("admin.subtitle"))}</p>
            </div>
            <div class="head-actions">
              ${readOnly ? "" : `<button class="btn btn-ghost" data-action="new-skin">${icon("spark", 15)}${esc(t("admin.new"))}</button>`}
              <button class="btn btn-primary" data-action="preview-page">${icon("video", 15)}${esc(t("editor.previewPage"))}</button>
            </div>
          </div>
          ${readOnly ? `<div class="readonly-banner">${icon("shield", 16)}<span>${esc(t("admin.readonly"))}</span></div>` : ""}
          <div class="toolbar">
            <label class="search-wrap">
              ${icon("search", 16)}
              <input class="input" id="skin-search" value="${esc(state.search)}" placeholder="${esc(t("admin.search"))}" aria-label="${esc(t("admin.search"))}">
            </label>
          </div>
          <div class="admin-grid">
            <section class="panel">
              <div class="panel-head">
                <h3>${esc(t("admin.skinList"))}</h3>
                <span id="skin-count">${esc(t("admin.skinCount", { count: filteredSkins().length }))}</span>
              </div>
              <div class="skin-list" id="skin-list">${renderSkinList()}</div>
            </section>
            <section class="panel editor">${renderEditor()}</section>
          </div>
        </div>
      </section>
    </div>`;
}

function filteredSkins() {
  const query = state.search.trim().toLocaleLowerCase();
  if (!query) return state.skins;
  return state.skins.filter((skin) => skinName(skin).toLocaleLowerCase().includes(query));
}

function renderSkinList() {
  const skins = filteredSkins();
  if (!skins.length) return `<div class="empty-list">${esc(t("admin.empty"))}</div>`;
  return skins.map((skin) => `
    <button class="skin-item ${skin.id === state.draft?.id ? "active" : ""}" data-action="select-skin" data-id="${esc(skin.id)}">
      <strong>${esc(skinName(skin))}</strong>
      <span class="mode-pill ${modeClass(effectiveMode(skin))}">${esc(modeLabel(effectiveMode(skin)))}</span>
      <span>${esc(t("admin.updated", { time: skin.updated }))}</span>
      <span class="mode-pill ${skin.sourceType === "link" && /youtu/i.test(skin.source) ? "youtube" : ""}">${skin.sourceType === "link" && /youtu/i.test(skin.source) ? "YouTube" : "MP4"}</span>
    </button>`).join("");
}

function renderEditor() {
  if (!state.draft) return `<div class="empty-list">${esc(t("admin.empty"))}</div>`;
  const skin = state.draft;
  const info = inspectSource(skin);
  const effective = effectiveMode(skin, info);
  const readOnly = state.role === "viewer";
  const disabled = readOnly ? "disabled" : "";
  return `
    <div class="editor-head">
      <div>
        <h2 class="editor-title">${esc(skinName(skin))}</h2>
        <div class="editor-meta">${esc(t("editor.meta", { name: actorName(skin), time: skin.updated }))}</div>
      </div>
      <span class="mode-pill ${modeClass(effective)}">${esc(modeLabel(effective))}</span>
    </div>
    <div class="editor-body">
      <section class="config-card">
        <h3 class="config-title">${esc(t("editor.source"))}</h3>
        <p class="config-desc">${esc(t("editor.sourceDesc"))}</p>
        <div class="form-grid">
          <div class="field">
            <label for="skin-name">${esc(t("editor.name"))}</label>
            <input class="input" id="skin-name" data-bind="name" value="${esc(skin.name || skinName(skin))}" placeholder="${esc(t("editor.namePlaceholder"))}" ${disabled}>
          </div>
          <div class="field">
            <span class="field-label">${esc(t("admin.business", { name: t(skin.business) }))}</span>
            <div class="input" aria-readonly="true">${esc(t(skin.business))}</div>
          </div>
          <div class="field">
            <span class="field-label">${esc(t("editor.mode"))}</span>
            <div class="input" id="effective-mode-display" aria-readonly="true">${esc(modeLabel(effective))}</div>
          </div>
        </div>
        <div class="segmented" role="group" aria-label="${esc(t("editor.source"))}">
          <button class="seg-btn ${skin.sourceType === "link" ? "active" : ""}" data-action="source-type" data-type="link" ${disabled}>${esc(t("editor.typeLink"))}</button>
          <button class="seg-btn ${skin.sourceType === "upload" ? "active" : ""}" data-action="source-type" data-type="upload" ${disabled}>${esc(t("editor.typeUpload"))}</button>
        </div>
        ${skin.sourceType === "link" ? `
          <div class="field" style="margin-top:12px">
            <label for="video-link">${esc(t("editor.youtubeLabel"))}</label>
            <input class="input" id="video-link" data-bind="source" value="${esc(skin.source)}" placeholder="${esc(t("editor.youtubePlaceholder"))}" ${disabled}>
            <p class="helper">${esc(t("editor.formats"))}</p>
            <div id="source-validation">${renderValidation(info)}</div>
          </div>` : `
          <div class="upload-row" style="margin-top:12px">
            <span>${icon("upload", 18)}</span>
            <span class="file-name" id="source-validation-file">${esc(skin.uploadName || t("editor.noVideo"))}</span>
            <button class="btn btn-ghost" data-action="choose-video" ${disabled}>${esc(t("editor.chooseVideo"))}</button>
            ${skin.uploadName || skin.uploadUrl ? `<button class="btn btn-danger" data-action="clear-video" ${disabled}>${esc(t("editor.clearVideo"))}</button>` : ""}
          </div>
          <div id="source-validation">${renderValidation(info)}</div>`}
        <input class="visually-hidden" id="video-file-input" type="file" accept="video/mp4,video/webm" ${disabled}>
      </section>

      <section class="config-card">
        <h3 class="config-title">${esc(t("editor.cover"))}</h3>
        <p class="config-desc">${esc(t("editor.coverDesc"))}</p>
        <div class="cover-grid">
          <div>
            <div class="cover-actions">
              <button class="btn btn-secondary" data-action="choose-cover" ${disabled}>${icon("image", 15)}${esc(t("editor.uploadCover"))}</button>
              ${skin.cover ? `<button class="btn btn-danger" data-action="clear-cover" ${disabled}>${esc(t("editor.removeCover"))}</button>` : ""}
            </div>
            <input class="visually-hidden" id="cover-file-input" type="file" accept="image/*" ${disabled}>
          </div>
          <div class="cover-tile">
            ${normalizedPosterUrl(skin, info) ? `<img src="${esc(normalizedPosterUrl(skin, info))}" alt="">` : ""}
          </div>
        </div>
      </section>

      <section class="config-card">
        <h3 class="config-title">${esc(t("editor.mode"))}</h3>
        <p class="config-desc">${esc(t("editor.modeDesc"))}</p>
        <div class="mode-grid" role="radiogroup" aria-label="${esc(t("editor.mode"))}">
          ${renderModeOption(skin, effective, "loop", "volume", "editor.loop", "editor.loopDesc", readOnly || info.kind === "youtube")}
          ${renderModeOption(skin, effective, "inline", "play", "editor.inline", "editor.inlineDesc", readOnly)}
          ${renderModeOption(skin, effective, "lightbox", "frame", "editor.lightbox", "editor.lightboxDesc", readOnly)}
        </div>
        ${info.kind === "youtube" && skin.mode === "loop" ? `<div class="note">${icon("shield", 14)}<span>${esc(t("editor.youtubeLoopNote"))}</span></div>` : ""}
      </section>

      <section class="config-card">
        <div class="section-head">
          <div>
            <h3 class="config-title">${esc(t("editor.preview"))}</h3>
            <p class="config-desc" style="margin-bottom:0">${esc(t("editor.previewDesc"))}</p>
          </div>
          <span>${info.kind === "youtube" ? "YouTube" : "MP4"}</span>
        </div>
        <div class="preview-grid">
          <div class="preview-stage" id="editor-preview-stage">
            ${renderVideoCard(skin, info, { context: "admin", compact: false })}
          </div>
          <div class="compact-stage">
            ${renderVideoCard(skin, info, { context: "compact", compact: true })}
            <small>${esc(t("editor.compactHint"))}</small>
          </div>
        </div>
        ${state.saveError ? `<div class="validation invalid" style="margin-top:12px">${icon("shield", 14)}<span>${esc(state.saveError)}</span></div>` : ""}
        <div class="footer-actions">
          <button class="btn btn-ghost" data-action="preview-page">${esc(t("editor.previewPage"))}</button>
          <button class="btn btn-primary" data-action="save-skin" ${disabled} title="${readOnly ? esc(t("editor.readonlySave")) : ""}">${esc(t("editor.save"))}</button>
        </div>
      </section>
    </div>`;
}

function renderValidation(info) {
  const className = info.valid ? "valid" : "invalid";
  const stateIcon = info.valid ? icon("shield", 14) : icon("x", 14);
  return `<div class="validation ${className}" id="source-validation-content">${stateIcon}<span>${esc(info.message)}</span></div>`;
}

function renderModeOption(skin, activeMode, mode, iconName, titleKey, descKey, disabled) {
  return `
    <button class="mode-option ${activeMode === mode ? "active" : ""}" data-action="pick-mode" data-mode="${mode}" role="radio" aria-checked="${activeMode === mode}" ${disabled ? "disabled" : ""}>
      <strong><span class="mode-icon">${icon(iconName, 14)}</span>${esc(t(titleKey))}</strong>
      <span>${esc(t(descKey))}</span>
    </button>`;
}

function renderVideoCard(skin, info, options = {}) {
  const context = options.context || "admin";
  const compact = Boolean(options.compact);
  const ratio = info.portrait ? "ratio-9" : "ratio-16";
  const sourceBadge = info.kind === "youtube" ? t("video.youtube") : t("video.mp4");
  const effective = effectiveMode(skin, info);
  const isPlayingInline = state.inlinePlaying === `${context}-${skin.id}` && !compact;
  const autoplayLoop = effective === "loop" && info.kind !== "youtube" && !compact;

  if (isPlayingInline) {
    return `<div class="video-card ${ratio}" data-video-shell="${esc(skin.id)}">
      ${renderMedia(skin, info, false)}
    </div>`;
  }

  if (autoplayLoop && info.url) {
    return `<div class="video-card ${ratio}" data-video-shell="${esc(skin.id)}">
      <video class="media-video" autoplay muted loop playsinline preload="metadata" src="${esc(info.url)}"></video>
      <span class="video-badge">${esc(sourceBadge)}</span>
      <span class="video-orientation">${esc(t(info.portrait ? "video.portrait" : "video.landscape"))}</span>
    </div>`;
  }

  const poster = posterStyle(skin, info);
  const disabled = !info.valid ? "disabled" : "";
  return `<div class="video-card ${ratio} ${compact ? "compact" : ""}" data-video-shell="${esc(skin.id)}">
    <div class="poster" ${poster}></div>
    <span class="video-badge">${esc(sourceBadge)}</span>
    <span class="video-orientation">${esc(t(info.portrait ? "video.portrait" : "video.landscape"))}</span>
    <button class="play-btn" data-action="play-video" data-id="${esc(skin.id)}" data-context="${esc(context)}" aria-label="${esc(t("video.play"))}" ${disabled}>
      ${icon("play", compact ? 18 : 23)}
    </button>
    ${info.kind === "youtube"
      ? `<div class="video-caption"><a class="external-link" href="${esc(info.watchUrl)}" target="_blank" rel="noopener noreferrer">${esc(t("video.openYoutube"))}${icon("external", 10)}</a></div>`
      : ""}
  </div>`;
}

function renderMedia(skin, info, inModal) {
  if (!info.valid) {
    return `<div class="error-state">
      <div class="error-icon">${icon("x", 22)}</div>
      <h3>${esc(t("video.unavailable"))}</h3>
      <p>${esc(t("validation.required"))}</p>
    </div>`;
  }
  if (info.kind === "youtube") {
    const iframeUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(info.id)}?autoplay=1&playsinline=1`;
    return `<div class="player-loading"><div><div class="spinner"></div>${esc(t("video.loading"))}</div></div>
      <iframe class="media-iframe" src="${esc(iframeUrl)}" title="${esc(t("video.player"))}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  }
  return `<video class="media-video" controls autoplay playsinline preload="metadata" src="${esc(info.url)}"></video>`;
}

function renderLandingPage() {
  const skin = state.draft || state.skins[0];
  const info = inspectSource(skin);
  const compact = state.scenario === "compact";
  return `
    <div class="landing">
      <header class="landing-nav">
        <a class="landing-brand" href="#" aria-label="Dino">
          <span class="logo">D</span><span>DINO</span>
        </a>
        <nav class="landing-links">
          <a href="#features">${esc(t("landing.navPrograms"))}</a>
          <a href="#features">${esc(t("landing.navMethod"))}</a>
          <a class="landing-login" href="#features">${esc(t("landing.navStart"))}</a>
        </nav>
      </header>
      <section class="landing-hero">
        <div class="hero-copy">
          <div class="eyebrow">${icon("spark", 13)}${esc(t("landing.badge"))}</div>
          <h1 class="hero-title">${esc(t("landing.title1"))}<br><span class="gradient">${esc(t("landing.title2"))}</span></h1>
          <p>${esc(t("landing.subtitle"))}</p>
          <div class="hero-cta">
            <a class="btn btn-primary" href="#features">${esc(t("landing.primaryCta"))}</a>
            <a class="btn btn-ghost" href="#features">${esc(t("landing.secondaryCta"))}</a>
          </div>
          <div class="proof-list">
            <div><strong>${esc(t("landing.proof1"))}</strong><span>${esc(t("landing.proof1Label"))}</span></div>
            <div><strong>${esc(t("landing.proof2"))}</strong><span>${esc(t("landing.proof2Label"))}</span></div>
            <div><strong>${esc(t("landing.proof3"))}</strong><span>${esc(t("landing.proof3Label"))}</span></div>
          </div>
        </div>
        <div class="landing-video-panel">
          ${renderVideoCard(skin, info, { context: "landing", compact })}
          <div class="video-note">${esc(t("landing.videoHint"))}</div>
        </div>
      </section>
      <section class="features" id="features">
        <h2>${esc(t("landing.featuresTitle"))}</h2>
        <p>${esc(t("landing.featuresSubtitle"))}</p>
        <div class="feature-grid">
          <article class="feature-card">
            <div class="feature-icon">${icon("target", 19)}</div>
            <h3>${esc(t("landing.feature1Title"))}</h3>
            <p>${esc(t("landing.feature1Body"))}</p>
          </article>
          <article class="feature-card">
            <div class="feature-icon">${icon("volume", 19)}</div>
            <h3>${esc(t("landing.feature2Title"))}</h3>
            <p>${esc(t("landing.feature2Body"))}</p>
          </article>
          <article class="feature-card">
            <div class="feature-icon">${icon("book", 19)}</div>
            <h3>${esc(t("landing.feature3Title"))}</h3>
            <p>${esc(t("landing.feature3Body"))}</p>
          </article>
        </div>
      </section>
    </div>`;
}

function handlePlay(skinId, context) {
  const skin = state.screen === "admin" ? state.draft : (state.draft || state.skins.find((item) => item.id === skinId));
  if (!skin) return;
  const info = inspectSource(skin);
  const effective = effectiveMode(skin, info);
  const isCompact = context === "compact" || state.scenario === "compact";
  if (effective === "lightbox" || isCompact || state.scenario === "blocked") {
    openModal(skin);
    return;
  }
  state.inlinePlaying = `${context}-${skin.id}`;
  rerenderPreservingScroll();
}

function openModal(skin) {
  state.modalSkin = cloneSkin(skin);
  state.blockedRetried = false;
  renderModal();
}

function closeModal() {
  const previousId = state.modalSkin?.id || "";
  state.modalSkin = null;
  state.blockedRetried = false;
  renderModal();
  requestAnimationFrame(() => {
    document.querySelector(`[data-action="play-video"][data-id="${previousId}"]`)?.focus();
  });
}

function renderModal() {
  const root = document.getElementById("modal-root");
  if (!state.modalSkin) {
    root.innerHTML = "";
    document.body.style.overflow = "";
    return;
  }
  const skin = state.modalSkin;
  const info = inspectSource(skin);
  const blocked = state.scenario === "blocked" && !state.blockedRetried;
  const portrait = info.portrait;
  const body = blocked || !info.valid
    ? `<div class="error-state">
        <div class="error-icon">${icon("x", 22)}</div>
        <h3>${esc(t("video.unavailable"))}</h3>
        <p>${esc(t("video.unavailableDesc"))}</p>
        <div class="error-actions">
          <button class="btn btn-primary" data-action="retry-video">${esc(t("video.retry"))}</button>
          ${info.kind === "youtube" ? `<a class="btn btn-ghost" href="${esc(info.watchUrl)}" target="_blank" rel="noopener noreferrer">${esc(t("video.openYoutube"))}</a>` : ""}
        </div>
      </div>`
    : `<div class="modal-media ${portrait ? "portrait" : ""}">${renderMedia(skin, info, true)}</div>`;
  const external = info.kind === "youtube" && info.watchUrl
    ? `<div class="modal-foot"><a href="${esc(info.watchUrl)}" target="_blank" rel="noopener noreferrer">${esc(t("video.openYoutube"))}${icon("external", 11)}</a></div>`
    : "";
  root.innerHTML = `
    <div class="modal-backdrop" data-modal-backdrop>
      <section class="modal" role="dialog" aria-modal="true" aria-labelledby="player-title">
        <header class="modal-head">
          <strong id="player-title">${esc(skinName(skin))}</strong>
          <button class="modal-close" data-action="close-modal" aria-label="${esc(t("video.close"))}">${icon("x", 17)}</button>
        </header>
        <div class="modal-body">${body}${external}</div>
      </section>
    </div>`;
  document.body.style.overflow = "hidden";
  hydrateMedia();
  requestAnimationFrame(() => root.querySelector("[data-action='close-modal']")?.focus());
}

function hydrateMedia() {
  document.querySelectorAll("iframe.media-iframe").forEach((iframe) => {
    if (iframe.dataset.hydrated) return;
    iframe.dataset.hydrated = "true";
    const removeLoading = () => iframe.parentElement?.querySelector(".player-loading")?.remove();
    iframe.addEventListener("load", removeLoading);
    setTimeout(removeLoading, 1800);
  });
}

function showToast(message, isError = false) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = `toast show${isError ? " error" : ""}`;
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => { toast.className = "toast"; }, 2600);
}

function selectSkin(id) {
  const skin = state.skins.find((item) => item.id === id);
  if (!skin) return;
  state.selectedId = id;
  state.draft = cloneSkin(skin);
  state.inlinePlaying = "";
  state.saveError = "";
  renderApp();
}

function newSkin() {
  const id = `skin-new-${Date.now()}`;
  const skin = {
    id,
    nameZh: "",
    nameEn: "",
    sourceType: "link",
    source: "",
    mode: "inline",
    cover: "",
    uploadName: "",
    uploadUrl: "",
    business: "business.japan",
    updated: new Date().toLocaleString("zh-CN", { hour12: false }).replaceAll("/", "-"),
    actorZh: "运营管理员",
    actorEn: "Marketing admin"
  };
  state.skins.unshift(skin);
  state.selectedId = id;
  state.draft = cloneSkin(skin);
  state.saveError = "";
  renderApp();
}

function saveSkin() {
  if (state.role === "viewer" || !state.draft) return;
  const info = inspectSource(state.draft);
  if (!skinName(state.draft) || skinName(state.draft) === t("skin.untitled")) {
    state.saveError = t("editor.nameRequired");
    renderApp();
    return;
  }
  if (!info.valid) {
    state.saveError = t("editor.saveError");
    renderApp();
    return;
  }
  if (info.kind === "youtube" && state.draft.mode === "loop") {
    state.draft.mode = "inline";
  }
  state.draft.updated = new Date().toLocaleString(state.lang === "en" ? "en-GB" : "zh-CN", { hour12: false }).replaceAll("/", "-");
  state.draft.actorZh = "运营管理员";
  state.draft.actorEn = "Marketing admin";
  const index = state.skins.findIndex((skin) => skin.id === state.draft.id);
  if (index >= 0) state.skins[index] = cloneSkin(state.draft);
  safeStorageSet(STORAGE_KEY, JSON.stringify(state.skins));
  state.saveError = "";
  renderApp();
  showToast(t("editor.saveSuccess"));
}

function previewPage() {
  state.inlinePlaying = "";
  state.screen = "page";
  renderApp();
}

function setLanguage(lang) {
  if (lang !== "zh" && lang !== "en") return;
  state.lang = lang;
  safeStorageSet(LANG_KEY, lang);
  renderApp();
  if (state.modalSkin) renderModal();
}

function updateDraftAndSource() {
  if (!state.draft) return;
  const info = inspectSource(state.draft);
  if (info.kind === "youtube" && state.draft.mode === "loop") {
    state.draft.mode = "inline";
  }
  const effective = effectiveMode(state.draft, info);
  const validation = document.getElementById("source-validation");
  if (validation) validation.innerHTML = renderValidation(info);
  const fileLabel = document.getElementById("source-validation-file");
  if (fileLabel) fileLabel.textContent = state.draft.uploadName || t("editor.noVideo");
  const preview = document.getElementById("editor-preview-stage");
  if (preview) preview.innerHTML = renderVideoCard(state.draft, info, { context: "admin", compact: false });
  const compactStage = document.querySelector(".compact-stage");
  if (compactStage) {
    const small = compactStage.querySelector("small");
    compactStage.innerHTML = `${renderVideoCard(state.draft, info, { context: "compact", compact: true })}<small>${esc(t("editor.compactHint"))}</small>`;
    if (small) compactStage.querySelector("small").textContent = t("editor.compactHint");
  }
  document.querySelectorAll(".mode-option[data-mode]").forEach((option) => {
    const active = option.dataset.mode === effective;
    option.classList.toggle("active", active);
    option.setAttribute("aria-checked", String(active));
    if (option.dataset.mode === "loop") {
      option.disabled = state.role === "viewer" || info.kind === "youtube";
    }
  });
  const modeDisplay = document.getElementById("effective-mode-display");
  if (modeDisplay) modeDisplay.textContent = modeLabel(effective);
  const headerMode = document.querySelector(".editor-head .mode-pill");
  if (headerMode) {
    headerMode.className = `mode-pill ${modeClass(effective)}`;
    headerMode.textContent = modeLabel(effective);
  }
  const modeGrid = document.querySelector(".mode-grid");
  const modeCard = modeGrid?.closest(".config-card");
  let note = modeCard?.querySelector(".note");
  if (info.kind === "youtube" && state.draft.mode === "loop") {
    if (!note && modeGrid) {
      note = document.createElement("div");
      note.className = "note";
      note.innerHTML = `${icon("shield", 14)}<span></span>`;
      modeGrid.insertAdjacentElement("afterend", note);
    }
    if (note) note.querySelector("span").textContent = t("editor.youtubeLoopNote");
  } else if (note) {
    note.remove();
  }
  hydrateMedia();
}

document.addEventListener("click", (event) => {
  if (event.target.matches("[data-modal-backdrop]")) {
    closeModal();
    return;
  }
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;

  if (action === "screen") {
    state.screen = target.dataset.screen;
    state.inlinePlaying = "";
    renderApp();
  } else if (action === "lang") {
    setLanguage(target.dataset.lang);
  } else if (action === "select-skin") {
    selectSkin(target.dataset.id);
  } else if (action === "new-skin") {
    newSkin();
  } else if (action === "source-type") {
    if (state.role === "viewer" || !state.draft) return;
    state.draft.sourceType = target.dataset.type;
    state.saveError = "";
    renderApp();
  } else if (action === "pick-mode") {
    if (state.role === "viewer" || !state.draft) return;
    const info = inspectSource(state.draft);
    if (target.dataset.mode === "loop" && info.kind === "youtube") {
      showToast(t("editor.youtubeOnlyClick"), true);
      return;
    }
    state.draft.mode = target.dataset.mode;
    state.saveError = "";
    renderApp();
  } else if (action === "choose-video") {
    if (state.role === "viewer") return;
    document.getElementById("video-file-input")?.click();
  } else if (action === "clear-video") {
    if (state.role === "viewer" || !state.draft) return;
    state.draft.uploadName = "";
    state.draft.uploadUrl = "";
    renderApp();
  } else if (action === "choose-cover") {
    if (state.role === "viewer") return;
    document.getElementById("cover-file-input")?.click();
  } else if (action === "clear-cover") {
    if (state.role === "viewer" || !state.draft) return;
    state.draft.cover = "";
    renderApp();
  } else if (action === "save-skin") {
    saveSkin();
  } else if (action === "preview-page") {
    previewPage();
  } else if (action === "play-video") {
    handlePlay(target.dataset.id, target.dataset.context);
  } else if (action === "close-modal") {
    closeModal();
  } else if (action === "retry-video") {
    state.blockedRetried = true;
    renderModal();
  }
});

document.addEventListener("input", (event) => {
  const target = event.target;
  if (target.id === "skin-search") {
    state.search = target.value;
    const list = document.getElementById("skin-list");
    const count = document.getElementById("skin-count");
    if (list) list.innerHTML = renderSkinList();
    if (count) count.textContent = t("admin.skinCount", { count: filteredSkins().length });
    return;
  }
  if (!state.draft) return;
  if (target.dataset.bind === "name") {
    state.draft.name = target.value;
  } else if (target.dataset.bind === "source") {
    state.draft.source = target.value;
    state.saveError = "";
    updateDraftAndSource();
  }
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (target.dataset.control === "role") {
    state.role = target.value;
    state.saveError = "";
    renderApp();
  } else if (target.dataset.control === "scenario") {
    state.scenario = target.value;
    state.blockedRetried = false;
    state.inlinePlaying = "";
    renderApp();
  } else if (target.id === "video-file-input" && target.files?.[0]) {
    if (!state.draft || state.role === "viewer") return;
    const file = target.files[0];
    state.draft.uploadName = file.name;
    state.draft.uploadUrl = URL.createObjectURL(file);
    renderApp();
  } else if (target.id === "cover-file-input" && target.files?.[0]) {
    if (!state.draft || state.role === "viewer") return;
    const reader = new FileReader();
    reader.onload = () => {
      state.draft.cover = String(reader.result || "");
      renderApp();
    };
    reader.readAsDataURL(target.files[0]);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.modalSkin) {
    event.preventDefault();
    closeModal();
  }
});

document.addEventListener("error", (event) => {
  if (event.target instanceof HTMLImageElement) {
    event.target.style.display = "none";
  }
}, true);

renderApp();
