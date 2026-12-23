const STORAGE_KEY = "lp-exit-retention-config-v1";
const LANG_KEY = "lp-exit-retention-lang-v1";

const I18N = {
  zh: {
    "surface.brand": "DINO Marketing",
    "a11y.viewDevice": "切换设备视图",
    "a11y.previewDevice": "切换预览设备",
    "a11y.workspace": "工作区",
    "a11y.language": "语言",
    "tab.consumer": "C 端体验",
    "tab.config": "离场挽留配置",
    "scenario.label": "预览场景",
    "scenario.price": "价格犹豫 · 支付页",
    "scenario.browse": "浏览离场 · 支付页",
    "scenario.acquisition": "浏览离场 · 获客页",
    "scenario.unavailable": "周包不可售 · 支付页",
    "scenario.member": "现役会员 · 不展示",
    "scenario.paying": "支付中 · 不展示",
    "device.desktop": "桌面",
    "device.mobile": "手机",
    "action.trigger": "触发离场",
    "action.reset": "重置",
    "status.shown": "弹窗已展示",
    "status.eligible": "可展示",
    "status.closed": "本会话已关闭",
    "status.member": "已抑制：有效会员",
    "status.paying": "已抑制：支付流程",
    "status.disabled": "离场挽留未启用",
    "status.sceneDisabled": "当前场景未启用",
    "status.noActions": "无可用动作",
    "status.previewDraft": "当前使用草稿预览",
    "toast.suppressedMember": "有效会员不展示离场弹窗",
    "toast.suppressedPaying": "支付流程中不展示离场弹窗",
    "toast.disabled": "离场挽留未启用",
    "toast.sceneDisabled": "当前场景未启用",
    "toast.noActions": "当前没有可用动作，不展示弹窗",
    "toast.resetted": "预览状态已重置",
    "toast.copied": "账号 ID 已复制",
    "toast.saveError": "请补全已启用场景的标题、说明和已展示动作文案",
    "toast.saved": "离场挽留配置已保存",
    "toast.restored": "已恢复默认配置，保存后生效",
    "toast.openFailed": "无法打开，请复制信息后重试",

    "landing.navPlans": "学习方案",
    "landing.navMethod": "课程特点",
    "landing.navCta": "查看方案",
    "landing.eyebrow": "AI 英语陪练 · 每天 15 分钟",
    "landing.titleA": "让孩子从“敢开口”，到",
    "landing.titleJoin": "",
    "landing.titleEm": "每天想说",
    "landing.body": "短时高频的互动练习，加上即时发音反馈和家长可见的进度，让英语真正进入孩子的日常。",
    "landing.primaryPayment": "选一个学习方案",
    "landing.primaryAcquisition": "了解学习方式",
    "landing.secondary": "看看怎么学",
    "landing.proof1": "AI 即时反馈",
    "landing.proof2": "每天 15 分钟",
    "landing.proof3": "家长进度可见",
    "landing.lessonTag": "今天 · 第 3 课",
    "landing.lessonTime": "15 分钟",
    "landing.lessonQuestion": "你在大树后面看到了什么？",
    "landing.teacher": "Dino AI 陪练",
    "landing.feedback": "发音很自然",
    "landing.trust1Title": "短时高频",
    "landing.trust1Body": "每天 15 分钟，不靠硬背",
    "landing.trust2Title": "开口优先",
    "landing.trust2Body": "AI 陪练即时给出发音反馈",
    "landing.trust3Title": "家长可见",
    "landing.trust3Body": "学习进度与薄弱点更清楚",
    "landing.plansKicker": "学习方案",
    "landing.plansTitle": "选一个适合孩子的学习节奏",
    "landing.plansNote": "本地币种 · 以结算页报价为准",
    "landing.acquisitionKicker": "学习方式",
    "landing.acquisitionTitle": "先了解 Dino 怎么陪孩子学",
    "landing.acquisitionNote": "每天一小步，持续开口",
    "landing.feature1Title": "AI 即时陪练",
    "landing.feature1Body": "围绕真实生活场景练口语，每一次回答都得到即时反馈。",
    "landing.feature2Title": "每天 15 分钟",
    "landing.feature2Body": "短时、高频、易坚持，把碎片时间变成稳定练习。",
    "landing.feature3Title": "家长看得见",
    "landing.feature3Body": "学习进度和薄弱点清楚可见，下一步更有方向。",
    "plan.month.name": "月度计划",
    "plan.month.desc": "灵活开始，先适应学习节奏",
    "plan.month.unit": "/ 月",
    "plan.month.action": "选择月度",
    "plan.half.name": "半年计划",
    "plan.half.desc": "阶段目标更完整，适合持续练习",
    "plan.half.unit": "/ 6 个月",
    "plan.half.badge": "推荐",
    "plan.half.action": "选择半年",
    "plan.year.name": "年度计划",
    "plan.year.desc": "建立稳定习惯，长期系统陪练",
    "plan.year.unit": "/ 年",
    "plan.year.badge": "更省",
    "plan.year.action": "选择年度",
    "plan.current": "当前方案",

    "modal.kicker.price": "再考虑一下？",
    "modal.kicker.browse": "先不急着离开",
    "modal.close": "关闭弹窗",
    "modal.dismiss": "暂时不用，返回页面",
    "modal.primaryBadge.sku": "更轻的开始",
    "modal.primaryBadge.app": "随时继续学",
    "modal.primaryBadge.account": "低门槛保留联系",
    "modal.choose": "推荐",
    "modal.passTop": "学习体验包",
    "modal.passFoot": "Dino 轻量体验",
    "modal.qr.sku": "扫码购买",
    "modal.qr.app": "扫码下载",
    "modal.qr.account": "扫码关注",
    "action.sku.name": "体验周包",
    "action.sku.twoWeekName": "双周体验包",
    "action.app.name": "下载 Dino App",
    "action.account.name": "加 Dino 官方账号",
    "sku.week.name": "体验周包",
    "sku.twoWeek.name": "双周体验包",
    "sku.days": "{days} 天",

    "common.back": "返回",
    "common.close": "关闭",
    "common.payment": "支付型落地页",
    "common.acquisition": "获客型落地页",
    "common.zh": "中文",
    "common.en": "English",
    "common.thb": "THB",
    "common.off": "关闭",
    "common.on": "开启",

    "checkout.kicker": "订单确认",
    "checkout.title": "确认周包并继续支付",
    "checkout.desc": "套餐、语言、活动参数和原落地页归因将继续保留在本次结算中。",
    "checkout.product": "学习方案",
    "checkout.duration": "学习周期",
    "checkout.currency": "结算币种",
    "checkout.source": "活动状态",
    "checkout.sourceValue": "已保留当前页面优惠与来源",
    "checkout.total": "应付金额",
    "checkout.pay": "确认并继续支付",
    "checkout.artTitle": "7 天轻量体验",
    "checkout.artBody": "进入现有订单与支付流程",
    "success.title": "支付已提交",
    "success.desc": "支付成功后，周包权益会由现有订单与会员服务自动开通。你可以返回落地页查看后续学习内容。",
    "success.back": "返回落地页",

    "app.title": "下载 Dino App",
    "app.desc": "手机扫码，或在当前设备打开应用商店。下载参数会保留原落地页和离场动作信息。",
    "app.qrTitle": "扫码下载",
    "app.qrBody": "使用当前设备继续学习并同步进度",
    "app.ios": "App Store",
    "app.iosSub": "iPhone / iPad",
    "app.android": "Google Play",
    "app.androidSub": "Android",
    "app.opening": "正在打开 {store}…",

    "account.title": "加 Dino 官方账号",
    "account.desc": "课程提醒、内容更新和活动消息都可以在这里接收。无法唤起时还可以复制账号 ID。",
    "account.qrTitle": "扫码关注",
    "account.qrBody": "接收课程提醒、内容更新与活动消息",
    "account.open": "在官方账号中打开",
    "account.copy": "复制账号 ID",
    "account.opening": "正在唤起官方账号…",
    "account.hint": "关注账号不等同于同意营销消息；营销授权会单独取得。",

    "cfg.breadcrumb": "营销中心 / 落地页管理 / 离场挽留",
    "cfg.title": "离场挽留配置",
    "cfg.subtitle": "只配置当前落地页的展示策略、动作顺序、周包 SKU 和文案；价格与可售状态取自商品和渠道价格方案。",
    "cfg.preview": "预览",
    "cfg.resetDefault": "恢复默认",
    "cfg.save": "保存",
    "cfg.lpName": "落地页",
    "cfg.lpNameValue": "Dino Max · 泰国常规页",
    "cfg.lpId": "LP ID",
    "cfg.businessLine": "业务线",
    "cfg.businessValue": "泰国",
    "cfg.channel": "渠道",
    "cfg.channelValue": "Meta · TH",
    "cfg.pageType": "页面类型",
    "cfg.masterTitle": "离场挽留",
    "cfg.masterDesc": "关闭后保留现有动作和文案，但 C 端不会读取或展示。",
    "cfg.scenes": "启用场景",
    "cfg.scene.enabled": "启用“{name}”场景",
    "cfg.scene.enabledDesc": "只影响当前场景，动作和文案继续保留。",
    "cfg.scene.price": "价格犹豫",
    "cfg.scene.browse": "浏览离场",
    "cfg.triggerTitle": "平台触发规则",
    "cfg.triggerDesc": "阈值由平台统一控制，落地页只选择启用场景。",
    "cfg.rule.price1": "支付型页面已查看或选择套餐，尚未进入结算。",
    "cfg.rule.price2": "选过套餐后约 25 秒无操作，或在此状态下出现离场信号。",
    "cfg.rule.browse1": "停留不少于约 20 秒，且滚动约 50% 或与套餐区域发生交互。",
    "cfg.rule.browse2": "桌面端指针明显向上离开，或移动端第一次返回。",
    "cfg.rule.member": "有效会员、会员状态未知时不展示。",
    "cfg.rule.payment": "建单、支付中、已支付时不展示，进入支付立即取消待触发弹窗。",
    "cfg.rule.cooldown": "同一会话最多一次；关闭后冷却 7 天；移动端只拦第一次返回。",
    "cfg.actionsTitle": "动作顺序与周包 SKU",
    "cfg.actionsDesc": "顺序第一且当前可用的动作成为主推荐，后续最多两个成为次级动作；不可用动作自动隐藏。",
    "cfg.action.sku": "周包 SKU",
    "cfg.action.skuDesc": "仅支付型落地页可用，价格与周期由服务端报价",
    "cfg.action.app": "下载 App",
    "cfg.action.appDesc": "使用当前业务线的商店地址或下载二维码",
    "cfg.action.account": "加官方账号",
    "cfg.action.accountDesc": "使用当前业务线的官方账号配置",
    "cfg.primary": "主推荐",
    "cfg.secondary": "次级动作",
    "cfg.moveUp": "上移",
    "cfg.moveDown": "下移",
    "cfg.skuSelect": "选择周包 SKU",
    "cfg.skuHint": "当前渠道仅“周包”类型 SKU 可进入弹窗；价格不在配置页手写。",
    "cfg.copyTitle": "弹窗文案",
    "cfg.copyDesc": "文案按落地页语言分别保存；周包名称、周期、价格和币种自动带入，不在此处填写。",
    "cfg.copy.title": "弹窗标题",
    "cfg.copy.subtitle": "标题说明",
    "cfg.copy.skuDesc": "周包卡片说明",
    "cfg.copy.skuCta": "周包按钮文字",
    "cfg.copy.appDesc": "下载 App 卡片说明",
    "cfg.copy.appCta": "下载 App 按钮文字",
    "cfg.copy.accountDesc": "官方账号卡片说明",
    "cfg.copy.accountCta": "官方账号按钮文字",
    "cfg.previewTitle": "实时预览",
    "cfg.previewDesc": "使用当前草稿，不写入线上配置",
    "cfg.previewOpen": "进入 C 端完整预览",
    "cfg.previewStatus": "可展示",
    "cfg.previewOff": "已关闭",
    "cfg.previewEmptyTitle": "当前场景不会展示弹窗",
    "cfg.previewEmptyDesc": "请检查总开关、场景开关或可用动作。",
    "cfg.previewReopen": "重新打开预览",
    "cfg.previewNoActions": "没有可用动作",
    "cfg.previewScene.price": "价格犹豫",
    "cfg.previewScene.browse": "浏览离场",
    "cfg.saveError": "请补全已启用场景的标题、说明和已展示动作文案",
    "cfg.saved": "离场挽留配置已保存",
    "cfg.restored": "已恢复默认配置，保存后生效",
    "cfg.currentLangHint": "当前正在编辑：{lang}"
  },

  en: {
    "surface.brand": "DINO Marketing",
    "a11y.viewDevice": "View device",
    "a11y.previewDevice": "Preview device",
    "a11y.workspace": "Workspace",
    "a11y.language": "Language",
    "tab.consumer": "C-end preview",
    "tab.config": "Exit retention setup",
    "scenario.label": "Preview scenario",
    "scenario.price": "Price hesitation · Payment",
    "scenario.browse": "Browse exit · Payment",
    "scenario.acquisition": "Browse exit · Acquisition",
    "scenario.unavailable": "Pack unavailable · Payment",
    "scenario.member": "Active member · Hidden",
    "scenario.paying": "In payment · Hidden",
    "device.desktop": "Desktop",
    "device.mobile": "Mobile",
    "action.trigger": "Trigger exit",
    "action.reset": "Reset",
    "status.shown": "Modal shown",
    "status.eligible": "Eligible",
    "status.closed": "Closed for this session",
    "status.member": "Suppressed: active member",
    "status.paying": "Suppressed: payment in progress",
    "status.disabled": "Retention is off",
    "status.sceneDisabled": "Current scene is off",
    "status.noActions": "No eligible action",
    "status.previewDraft": "Previewing draft",
    "toast.suppressedMember": "The exit modal is not shown to active members",
    "toast.suppressedPaying": "The exit modal is not shown during payment",
    "toast.disabled": "Exit retention is off",
    "toast.sceneDisabled": "The current scene is off",
    "toast.noActions": "No eligible action is available, so no modal is shown",
    "toast.resetted": "Preview state reset",
    "toast.copied": "Account ID copied",
    "toast.saveError": "Complete the title, description, and visible action copy for every enabled scene",
    "toast.saved": "Exit retention settings saved",
    "toast.restored": "Default settings restored. Save to apply.",
    "toast.openFailed": "Could not open. Copy the information and try again.",

    "landing.navPlans": "Plans",
    "landing.navMethod": "How it works",
    "landing.navCta": "View plans",
    "landing.eyebrow": "AI English practice · 15 minutes a day",
    "landing.titleA": "From “I can try” to",
    "landing.titleJoin": " ",
    "landing.titleEm": "wanting to speak",
    "landing.body": "Short, frequent practice, instant pronunciation feedback, and visible progress for parents bring English into everyday life.",
    "landing.primaryPayment": "Choose a plan",
    "landing.primaryAcquisition": "See how it works",
    "landing.secondary": "Explore the lessons",
    "landing.proof1": "Instant AI feedback",
    "landing.proof2": "15 minutes a day",
    "landing.proof3": "Visible parent progress",
    "landing.lessonTag": "Today · Lesson 3",
    "landing.lessonTime": "15 min",
    "landing.lessonQuestion": "What can you see behind the tree?",
    "landing.teacher": "Dino AI coach",
    "landing.feedback": "Natural pronunciation",
    "landing.trust1Title": "Short and frequent",
    "landing.trust1Body": "15 minutes a day, built for consistency",
    "landing.trust2Title": "Speaking first",
    "landing.trust2Body": "Instant pronunciation feedback from AI",
    "landing.trust3Title": "Parents can see",
    "landing.trust3Body": "Clear progress and areas to improve",
    "landing.plansKicker": "Plans",
    "landing.plansTitle": "Choose a learning rhythm that fits",
    "landing.plansNote": "Local currency · final price shown at checkout",
    "landing.acquisitionKicker": "How it works",
    "landing.acquisitionTitle": "See how Dino helps your child learn",
    "landing.acquisitionNote": "One small step every day",
    "landing.feature1Title": "Instant AI practice",
    "landing.feature1Body": "Practice speaking in real-life scenes and get instant feedback on every answer.",
    "landing.feature2Title": "15 minutes a day",
    "landing.feature2Body": "Short, frequent, and easy to keep up with, even on busy days.",
    "landing.feature3Title": "Visible to parents",
    "landing.feature3Body": "See progress and weak spots clearly, with a next step that makes sense.",
    "plan.month.name": "Monthly plan",
    "plan.month.desc": "Start flexibly and get used to the rhythm",
    "plan.month.unit": "/ month",
    "plan.month.action": "Choose monthly",
    "plan.half.name": "6-month plan",
    "plan.half.desc": "A fuller learning cycle for steady practice",
    "plan.half.unit": "/ 6 months",
    "plan.half.badge": "Recommended",
    "plan.half.action": "Choose 6 months",
    "plan.year.name": "Annual plan",
    "plan.year.desc": "Build a lasting habit with long-term practice",
    "plan.year.unit": "/ year",
    "plan.year.badge": "Best value",
    "plan.year.action": "Choose annual",
    "plan.current": "Current plan",

    "modal.kicker.price": "Before you go?",
    "modal.kicker.browse": "One quick option",
    "modal.close": "Close modal",
    "modal.dismiss": "Not now, back to page",
    "modal.primaryBadge.sku": "A lighter start",
    "modal.primaryBadge.app": "Keep learning anywhere",
    "modal.primaryBadge.account": "A simple way to stay in touch",
    "modal.choose": "Recommended",
    "modal.passTop": "Learning pass",
    "modal.passFoot": "Dino light experience",
    "modal.qr.sku": "Scan to buy",
    "modal.qr.app": "Scan to download",
    "modal.qr.account": "Scan to follow",
    "action.sku.name": "7-day pack",
    "action.sku.twoWeekName": "14-day pack",
    "action.app.name": "Download the Dino App",
    "action.account.name": "Add Dino official account",
    "sku.week.name": "7-day pack",
    "sku.twoWeek.name": "14-day pack",
    "sku.days": "{days} days",

    "common.back": "Back",
    "common.close": "Close",
    "common.payment": "Payment landing page",
    "common.acquisition": "Acquisition landing page",
    "common.zh": "Chinese",
    "common.en": "English",
    "common.thb": "THB",
    "common.off": "Off",
    "common.on": "On",

    "checkout.kicker": "Order summary",
    "checkout.title": "Confirm the pack and continue",
    "checkout.desc": "The plan, language, campaign context, and original landing-page attribution stay with this checkout.",
    "checkout.product": "Plan",
    "checkout.duration": "Duration",
    "checkout.currency": "Currency",
    "checkout.source": "Offer status",
    "checkout.sourceValue": "Page offer and source preserved",
    "checkout.total": "Amount due",
    "checkout.pay": "Confirm and continue to payment",
    "checkout.artTitle": "A light 7-day experience",
    "checkout.artBody": "Continues through the existing order and payment flow",
    "success.title": "Payment submitted",
    "success.desc": "After payment succeeds, the existing order and membership services activate the pack benefits automatically. Return to the landing page to continue exploring.",
    "success.back": "Back to landing page",

    "app.title": "Download the Dino App",
    "app.desc": "Scan on desktop or open the app store on this device. The original landing page and exit action are carried into the destination.",
    "app.qrTitle": "Scan to download",
    "app.qrBody": "Continue learning on this device with progress kept in sync",
    "app.ios": "App Store",
    "app.iosSub": "iPhone / iPad",
    "app.android": "Google Play",
    "app.androidSub": "Android",
    "app.opening": "Opening {store}…",

    "account.title": "Add the Dino official account",
    "account.desc": "Receive course reminders, content updates, and campaign messages. If opening the account fails, you can copy its ID.",
    "account.qrTitle": "Scan to follow",
    "account.qrBody": "Receive course reminders, new content, and campaign messages",
    "account.open": "Open in official account",
    "account.copy": "Copy account ID",
    "account.opening": "Opening the official account…",
    "account.hint": "Following the account is not the same as consenting to marketing messages; consent is collected separately.",

    "cfg.breadcrumb": "Marketing Center / Landing pages / Exit retention",
    "cfg.title": "Exit retention setup",
    "cfg.subtitle": "Configure display rules, action order, weekly-pack SKU, and copy for this landing page. Price and availability come from the product and channel price plan.",
    "cfg.preview": "Preview",
    "cfg.resetDefault": "Restore defaults",
    "cfg.save": "Save",
    "cfg.lpName": "Landing page",
    "cfg.lpNameValue": "Dino Max · Thailand regular",
    "cfg.lpId": "LP ID",
    "cfg.businessLine": "Business Line",
    "cfg.businessValue": "Thailand",
    "cfg.channel": "Channel",
    "cfg.channelValue": "Meta · TH",
    "cfg.pageType": "Page type",
    "cfg.masterTitle": "Exit retention",
    "cfg.masterDesc": "When off, actions and copy remain saved, but the C-end page will not read or display them.",
    "cfg.scenes": "Enabled scenes",
    "cfg.scene.enabled": "Enable “{name}”",
    "cfg.scene.enabledDesc": "Only this scene changes; its actions and copy stay saved.",
    "cfg.scene.price": "Price hesitation",
    "cfg.scene.browse": "Browse exit",
    "cfg.triggerTitle": "Platform trigger rules",
    "cfg.triggerDesc": "Thresholds are controlled by the platform. Each landing page only chooses which scenes are enabled.",
    "cfg.rule.price1": "A payment-page visitor has viewed or selected a plan but has not entered checkout.",
    "cfg.rule.price2": "About 25 seconds of inactivity after selecting a plan, or an exit signal in that state.",
    "cfg.rule.browse1": "At least about 20 seconds on page, with about 50% scroll or meaningful plan interaction.",
    "cfg.rule.browse2": "Clear upward exit intent on desktop, or the first back action on mobile.",
    "cfg.rule.member": "Never shown to active members or when membership status is unknown.",
    "cfg.rule.payment": "Never shown after order creation, during payment, or after payment; pending triggers are cancelled immediately.",
    "cfg.rule.cooldown": "Once per session; 7-day cooldown after close; mobile intercepts only the first back action.",
    "cfg.actionsTitle": "Action order and weekly-pack SKU",
    "cfg.actionsDesc": "The first eligible action becomes the primary recommendation; up to two more become secondary actions. Unavailable actions are hidden automatically.",
    "cfg.action.sku": "Weekly-pack SKU",
    "cfg.action.skuDesc": "Payment pages only; price and duration come from the server quote",
    "cfg.action.app": "Download App",
    "cfg.action.appDesc": "Uses the store link or download QR code for this business line",
    "cfg.action.account": "Official account",
    "cfg.action.accountDesc": "Uses the official account configured for this business line",
    "cfg.primary": "Primary",
    "cfg.secondary": "Secondary",
    "cfg.moveUp": "Move up",
    "cfg.moveDown": "Move down",
    "cfg.skuSelect": "Choose a weekly-pack SKU",
    "cfg.skuHint": "Only weekly-pack SKUs from the current channel can enter the modal. Price is never typed into copy.",
    "cfg.copyTitle": "Modal copy",
    "cfg.copyDesc": "Copy is saved per landing-page language. Pack name, duration, price, and currency are inserted automatically.",
    "cfg.copy.title": "Modal title",
    "cfg.copy.subtitle": "Title description",
    "cfg.copy.skuDesc": "Pack card description",
    "cfg.copy.skuCta": "Pack button label",
    "cfg.copy.appDesc": "Download App description",
    "cfg.copy.appCta": "Download App button label",
    "cfg.copy.accountDesc": "Official account description",
    "cfg.copy.accountCta": "Official account button label",
    "cfg.previewTitle": "Live preview",
    "cfg.previewDesc": "Uses the current draft and does not write production settings",
    "cfg.previewOpen": "Open full C-end preview",
    "cfg.previewStatus": "Eligible",
    "cfg.previewOff": "Off",
    "cfg.previewEmptyTitle": "This scene will not show a modal",
    "cfg.previewEmptyDesc": "Check the master switch, scene switch, or available actions.",
    "cfg.previewReopen": "Reopen preview",
    "cfg.previewNoActions": "No eligible action",
    "cfg.previewScene.price": "Price hesitation",
    "cfg.previewScene.browse": "Browse exit",
    "cfg.saveError": "Complete the title, description, and visible action copy for every enabled scene",
    "cfg.saved": "Exit retention settings saved",
    "cfg.restored": "Default settings restored. Save to apply.",
    "cfg.currentLangHint": "Editing: {lang}"
  }
};

const ICONS = {
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  smartphone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  sparkles: '<path d="m12 3-1.8 4.2L6 9l4.2 1.8L12 15l1.8-4.2L18 9l-4.2-1.8L12 3ZM5 16l-.8 1.8L2.5 19l1.7.8L5 21.5l.8-1.7 1.7-.8-1.7-1.2L5 16Z"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  logOut: '<path d="M10 17l5-5-5-5M15 12H3M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  arrowDownRight: '<path d="m7 7 10 10M17 8v9H8"/>',
  chevronUp: '<path d="m18 15-6-6-6 6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  circleCheck: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.3 2.3 4.7-5"/>',
  playCircle: '<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4V8Z"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6"/>',
  chart: '<path d="M4 19V5M4 19h16M8 15l3-4 3 2 4-6"/>',
  messageMore: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H5l-3 2 1-5a8.5 8.5 0 1 1 18-3Z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/>',
  messageCircle: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H5l-3 2 1-5a8.5 8.5 0 1 1 18-3Z"/>',
  shieldCheck: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  externalLink: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM19 14h2M14 19h3v3h-3zM19 19h2v2h-2z"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8"/>',
  badgeCheck: '<path d="m12 2 2.2 2.2 3.1-.4.9 3 2.7 1.6-1.2 2.9 1.2 2.9-2.7 1.6-.9 3-3.1-.4L12 22l-2.2-2.2-3.1.4-.9-3-2.7-1.6 1.2-2.9-1.2-2.9 2.7-1.6.9-3 3.1.4L12 2Z"/><path d="m8.5 12 2.3 2.3 4.7-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  timerReset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 8v5l3 2"/>',
  audio: '<path d="M3 10v4M7 7v10M11 4v16M15 8v8M19 10v4M23 11v2"/>',
  eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
  save: '<path d="M5 3h12l3 3v15H4V3h1Z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  apple: '<path d="M16.4 13.5c0-2.1 1.7-3.1 1.8-3.2-1-1.5-2.6-1.7-3.1-1.7-1.3-.1-2.6.8-3.2.8-.7 0-1.7-.8-2.8-.8-1.4 0-2.8.9-3.5 2.2-1.5 2.6-.4 6.4 1.1 8.5.7 1 1.6 2.1 2.7 2 1.1 0 1.5-.7 2.9-.7 1.3 0 1.7.7 2.9.7 1.2 0 2-1.1 2.7-2.1.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.7-1-2.7-3.2ZM14.3 6.4c.6-.7 1-1.7.9-2.7-.9 0-2 .6-2.7 1.3-.6.7-1.1 1.7-.9 2.7 1 .1 2-.6 2.7-1.3Z"/>',
  play: '<path d="m6 3 14 9-14 9V3Z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'
};

const PLANS = [
  { id: "month", price: 3900 },
  { id: "half", price: 9900 },
  { id: "year", price: 15900 }
];

const SKUS = {
  week: { id: "week", price: 1900, days: 7 },
  twoWeek: { id: "twoWeek", price: 3200, days: 14 }
};

const DEFAULT_CONFIG = {
  enabled: true,
  scenes: {
    price: {
      enabled: true,
      actions: { sku: true, app: true, account: true },
      order: ["sku", "account", "app"],
      skuId: "week"
    },
    browse: {
      enabled: true,
      actions: { sku: true, app: true, account: true },
      order: ["account", "app", "sku"],
      skuId: "week"
    }
  },
  copy: {
    zh: {
      price: {
        title: "这次投入有点大？先用 7 天试试",
        subtitle: "先体验核心课程，再决定要不要长期学。",
        skuDesc: "先体验完整学习内容，再决定是否长期学习。",
        skuCta: "用周包继续体验",
        appDesc: "随时上课 · 学习进度同步",
        appCta: "下载 App",
        accountDesc: "课程提醒 · 新内容通知",
        accountCta: "加官方账号"
      },
      browse: {
        title: "把课程提醒和开课消息，留在身边",
        subtitle: "关注官方账号，后续有新内容或活动时不错过。",
        skuDesc: "先体验一周，看看孩子是否喜欢。",
        skuCta: "查看体验周包",
        appDesc: "随时上课 · 学习进度同步",
        appCta: "下载 App",
        accountDesc: "课程提醒 · 新内容通知",
        accountCta: "加官方账号"
      }
    },
    en: {
      price: {
        title: "Not sure about a longer plan? Try 7 days first",
        subtitle: "Experience the core lessons before choosing a longer plan.",
        skuDesc: "Try the full learning experience before committing to a longer plan.",
        skuCta: "Continue with the pack",
        appDesc: "Learn anytime · progress stays in sync",
        appCta: "Download App",
        accountDesc: "Course reminders · new content alerts",
        accountCta: "Add official account"
      },
      browse: {
        title: "Keep course reminders and new lessons close",
        subtitle: "Follow the official account so you do not miss new content or offers.",
        skuDesc: "Try one week and see whether your child enjoys it.",
        skuCta: "View the pack",
        appDesc: "Learn anytime · progress stays in sync",
        appCta: "Download App",
        accountDesc: "Course reminders · new content alerts",
        accountCta: "Add official account"
      }
    }
  }
};

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function mergeConfig(base, saved) {
  if (!saved || typeof saved !== "object") return deepClone(base);
  const out = deepClone(base);
  out.enabled = typeof saved.enabled === "boolean" ? saved.enabled : out.enabled;
  ["price", "browse"].forEach((scene) => {
    const srcScene = saved.scenes && saved.scenes[scene];
    if (!srcScene) return;
    out.scenes[scene].enabled = typeof srcScene.enabled === "boolean" ? srcScene.enabled : out.scenes[scene].enabled;
    if (srcScene.actions && typeof srcScene.actions === "object") {
      ["sku", "app", "account"].forEach((type) => {
        if (typeof srcScene.actions[type] === "boolean") out.scenes[scene].actions[type] = srcScene.actions[type];
      });
    }
    if (Array.isArray(srcScene.order)) {
      const valid = srcScene.order.filter((type, index, arr) => ["sku", "app", "account"].includes(type) && arr.indexOf(type) === index);
      ["sku", "app", "account"].forEach((type) => {
        if (!valid.includes(type)) valid.push(type);
      });
      out.scenes[scene].order = valid;
    }
    if (srcScene.skuId && SKUS[srcScene.skuId]) out.scenes[scene].skuId = srcScene.skuId;
  });
  ["zh", "en"].forEach((lang) => {
    ["price", "browse"].forEach((scene) => {
      const srcCopy = saved.copy && saved.copy[lang] && saved.copy[lang][scene];
      if (!srcCopy) return;
      Object.keys(out.copy[lang][scene]).forEach((key) => {
        if (typeof srcCopy[key] === "string") out.copy[lang][scene][key] = srcCopy[key];
      });
    });
  });
  return out;
}

function loadConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return mergeConfig(DEFAULT_CONFIG, raw ? JSON.parse(raw) : null);
  } catch (error) {
    return deepClone(DEFAULT_CONFIG);
  }
}

const state = {
  lang: localStorage.getItem(LANG_KEY) === "en" ? "en" : "zh",
  tab: "consumer",
  scenario: "price",
  device: "desktop",
  selectedPlan: "year",
  modalOpen: false,
  dismissed: false,
  consumerPage: "landing",
  paymentStarted: false,
  actionTaken: {},
  checkoutSkuId: "week",
  appFeedback: "",
  accountFeedback: "",
  config: loadConfig(),
  draft: null,
  configScene: "price",
  previewDraft: false,
  previewHidden: false
};
state.draft = deepClone(state.config);

let toastTimer = null;

function t(key, vars = {}) {
  const table = I18N[state.lang] || I18N.zh;
  let value = table[key] || I18N.zh[key] || key;
  Object.keys(vars).forEach((name) => {
    value = value.replaceAll(`{${name}}`, String(vars[name]));
  });
  return value;
}

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function icon(name, size = 16) {
  const paths = ICONS[name] || ICONS.info;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

function money(amount) {
  return `฿${Number(amount).toLocaleString("en-US")}`;
}

function daysLabel(days) {
  return t("sku.days", { days });
}

function showToast(message, type = "success") {
  const node = document.getElementById("toast");
  node.textContent = message;
  node.className = `toast show${type === "error" ? " error" : ""}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    node.className = "toast";
  }, 2600);
}

function scenarioMeta(scenario = state.scenario) {
  const map = {
    price: { pageType: "payment", scene: "price", suppressed: null, skuAvailable: true, initialPlan: "year" },
    browse: { pageType: "payment", scene: "browse", suppressed: null, skuAvailable: true, initialPlan: null },
    acquisition: { pageType: "acquisition", scene: "browse", suppressed: null, skuAvailable: false, initialPlan: null },
    unavailable: { pageType: "payment", scene: "price", suppressed: null, skuAvailable: false, initialPlan: "year" },
    member: { pageType: "payment", scene: "price", suppressed: "member", skuAvailable: true, initialPlan: "year" },
    paying: { pageType: "payment", scene: "price", suppressed: "payment", skuAvailable: true, initialPlan: "year" }
  };
  return map[scenario] || map.price;
}

function resetRuntime(keepPlan = false) {
  const meta = scenarioMeta();
  if (!keepPlan) state.selectedPlan = meta.initialPlan;
  state.modalOpen = false;
  state.dismissed = false;
  state.consumerPage = "landing";
  state.paymentStarted = false;
  state.actionTaken = {};
  state.appFeedback = "";
  state.accountFeedback = "";
  state.previewHidden = false;
}

function activeConfig() {
  return state.previewDraft ? state.draft : state.config;
}

function sceneCopy(config, scene) {
  const copy = config.copy[state.lang] && config.copy[state.lang][scene];
  if (copy) return copy;
  return config.copy.zh[scene] || DEFAULT_CONFIG.copy.zh[scene];
}

function eligibleActionTypes(config, meta, ignoreTaken = false) {
  if (!config.enabled) return [];
  const scene = config.scenes[meta.scene];
  if (!scene || !scene.enabled) return [];
  return scene.order.filter((type) => {
    if (!scene.actions[type]) return false;
    if (!ignoreTaken && state.actionTaken[type]) return false;
    if (type === "sku") {
      if (meta.pageType !== "payment" || !meta.skuAvailable) return false;
      if (!scene.skuId || !SKUS[scene.skuId]) return false;
    }
    return true;
  }).slice(0, 3);
}

function statusInfo() {
  if (state.tab === "config") return { key: "status.previewDraft", cls: "" };
  if (state.modalOpen) return { key: "status.shown", cls: "" };
  if (state.dismissed) return { key: "status.closed", cls: " is-muted" };
  const meta = scenarioMeta();
  if (meta.suppressed === "member") return { key: "status.member", cls: " is-muted" };
  if (meta.suppressed === "payment") return { key: "status.paying", cls: " is-muted" };
  const config = activeConfig();
  if (!config.enabled) return { key: "status.disabled", cls: " is-warn" };
  const actions = eligibleActionTypes(config, meta);
  if (!actions.length) {
    const scene = config.scenes[meta.scene];
    return scene && !scene.enabled
      ? { key: "status.sceneDisabled", cls: " is-warn" }
      : { key: "status.noActions", cls: " is-warn" };
  }
  return { key: "status.eligible", cls: "" };
}

function renderSurfaceBar() {
  const status = statusInfo();
  const context = state.tab === "consumer"
    ? `
      <div class="surface-context">
        <span>${esc(t("scenario.label"))}</span>
        <select class="surface-select" data-role="scenario" aria-label="${esc(t("scenario.label"))}">
          ${["price", "browse", "acquisition", "unavailable", "member", "paying"].map((value) =>
            `<option value="${value}" ${state.scenario === value ? "selected" : ""}>${esc(t(`scenario.${value}`))}</option>`
          ).join("")}
        </select>
      </div>
      <div class="device-toggle" aria-label="${esc(t("a11y.viewDevice"))}">
        ${["desktop", "mobile"].map((value) =>
          `<button type="button" class="device-btn ${state.device === value ? "active" : ""}" data-action="set-device" data-value="${value}">
            ${icon(value === "desktop" ? "monitor" : "smartphone", 14)}
            ${esc(t(`device.${value}`))}
          </button>`
        ).join("")}
      </div>
      <span class="status-pill${status.cls}">${esc(t(status.key))}</span>
      <button type="button" class="surface-btn primary" data-action="trigger-exit">
        ${icon("logOut", 14)}
        ${esc(t("action.trigger"))}
      </button>
      <button type="button" class="surface-btn" data-action="reset-preview">
        ${icon("reset", 14)}
        ${esc(t("action.reset"))}
      </button>`
    : `
      <div class="device-toggle" aria-label="${esc(t("a11y.previewDevice"))}">
        ${["desktop", "mobile"].map((value) =>
          `<button type="button" class="device-btn ${state.device === value ? "active" : ""}" data-action="set-device" data-value="${value}">
            ${icon(value === "desktop" ? "monitor" : "smartphone", 14)}
            ${esc(t(`device.${value}`))}
          </button>`
        ).join("")}
      </div>
      <span class="status-pill${status.cls}">${esc(t(status.key))}</span>`;

  document.getElementById("surface-bar").innerHTML = `
    <div class="surface-left">
      <div class="surface-brand">
        <span class="surface-brand-mark">${icon("sparkles", 15)}</span>
        <span>${esc(t("surface.brand"))}</span>
      </div>
      <nav class="surface-tabs" aria-label="${esc(t("a11y.workspace"))}">
        <button type="button" class="surface-tab ${state.tab === "consumer" ? "active" : ""}" data-action="switch-tab" data-value="consumer">
          ${icon("eye", 15)}
          <span>${esc(t("tab.consumer"))}</span>
        </button>
        <button type="button" class="surface-tab ${state.tab === "config" ? "active" : ""}" data-action="switch-tab" data-value="config">
          ${icon("save", 15)}
          <span>${esc(t("tab.config"))}</span>
        </button>
      </nav>
    </div>
    <div class="surface-right">
      ${context}
      <div class="lang-switch" aria-label="${esc(t("a11y.language"))}">
        <button type="button" class="lang-btn ${state.lang === "zh" ? "active" : ""}" data-action="set-lang" data-value="zh">中</button>
        <button type="button" class="lang-btn ${state.lang === "en" ? "active" : ""}" data-action="set-lang" data-value="en">EN</button>
      </div>
    </div>
  `;
}

function renderDino() {
  return `
    <div class="dino" aria-hidden="true">
      <div class="dino-spikes"><span></span><span></span><span></span></div>
      <div class="dino-body"></div>
      <div class="dino-face">
        <span class="dino-eye left"></span>
        <span class="dino-eye right"></span>
        <span class="dino-cheek left"></span>
        <span class="dino-cheek right"></span>
        <span class="dino-smile"></span>
      </div>
    </div>
  `;
}

function renderLanding(meta) {
  const payment = meta.pageType === "payment";
  const primaryAction = payment ? "choose-plan" : "scroll-to";
  const primaryTarget = payment ? "half" : "section-features";
  const primaryText = payment ? t("landing.primaryPayment") : t("landing.primaryAcquisition");
  const secondaryTarget = payment ? "section-benefits" : "section-benefits";
  const plansMarkup = PLANS.map((plan, index) => {
    const selected = state.selectedPlan === plan.id;
    const badgeKey = plan.id === "half" ? "plan.half.badge" : plan.id === "year" ? "plan.year.badge" : "";
    return `
      <button type="button" class="plan-card${selected ? " is-selected" : ""}" data-action="select-plan" data-plan="${plan.id}" aria-pressed="${selected}">
        ${badgeKey ? `<span class="plan-badge">${esc(t(badgeKey))}</span>` : ""}
        <span class="plan-name">${esc(t(`plan.${plan.id}.name`))}</span>
        <span class="plan-desc">${esc(t(`plan.${plan.id}.desc`))}</span>
        <span class="plan-price">${money(plan.price)}<small>${esc(t(`plan.${plan.id}.unit`))}</small></span>
        <span class="plan-action">
          <span>${esc(selected ? t("plan.current") : t(`plan.${plan.id}.action`))}</span>
          ${icon(selected ? "circleCheck" : "arrowRight", 15)}
        </span>
      </button>
    `;
  }).join("");

  const bodySection = payment ? `
    <section class="plans-section" id="section-plans" aria-labelledby="plans-title">
      <div class="section-head">
        <div>
          <div class="section-kicker">${esc(t("landing.plansKicker"))}</div>
          <h2 id="plans-title">${esc(t("landing.plansTitle"))}</h2>
        </div>
        <span class="section-note">${icon("shieldCheck", 13)} ${esc(t("landing.plansNote"))}</span>
      </div>
      <div class="plan-grid">${plansMarkup}</div>
    </section>` : `
    <section class="features-section" id="section-features" aria-labelledby="features-title">
      <div class="section-head">
        <div>
          <div class="section-kicker">${esc(t("landing.acquisitionKicker"))}</div>
          <h2 id="features-title">${esc(t("landing.acquisitionTitle"))}</h2>
        </div>
        <span class="section-note">${icon("sparkles", 13)} ${esc(t("landing.acquisitionNote"))}</span>
      </div>
      <div class="feature-grid">
        ${[1, 2, 3].map((n) => `
          <article class="feature-card">
            <span class="feature-icon">${icon(n === 1 ? "sparkles" : n === 2 ? "timer" : "chart", 19)}</span>
            <h3>${esc(t(`landing.feature${n}Title`))}</h3>
            <p>${esc(t(`landing.feature${n}Body`))}</p>
          </article>`).join("")}
      </div>
    </section>`;

  return `
    <div class="landing-page">
      <header class="landing-nav">
        <div class="landing-logo">
          <span class="landing-logo-mark">${icon("sparkles", 18)}</span>
          dino
        </div>
        <div class="landing-links">
          <button type="button" class="nav-text-btn" data-action="scroll-to" data-target="${payment ? "section-plans" : "section-features"}">${esc(t(payment ? "landing.navPlans" : "landing.navMethod"))}</button>
          <button type="button" class="nav-text-btn" data-action="scroll-to" data-target="section-benefits">${esc(t("landing.navMethod"))}</button>
        </div>
        <button type="button" class="landing-nav-cta" data-action="${primaryAction}" ${payment ? `data-plan="half"` : `data-target="${primaryTarget}"`}>
          ${esc(t("landing.navCta"))}
          ${icon("arrowDownRight", 14)}
        </button>
      </header>

      <section class="hero">
        <div class="hero-copy">
          <span class="eyebrow">${icon("sparkles", 14)} ${esc(t("landing.eyebrow"))}</span>
          <h1>${esc(t("landing.titleA"))}${esc(t("landing.titleJoin"))}<em>${esc(t("landing.titleEm"))}</em></h1>
          <p>${esc(t("landing.body"))}</p>
          <div class="hero-actions">
            <button type="button" class="hero-primary" data-action="${primaryAction}" ${payment ? `data-plan="half"` : `data-target="${primaryTarget}"`}>
              ${esc(primaryText)}
              ${icon(payment ? "arrowDownRight" : "arrowRight", 16)}
            </button>
            <button type="button" class="hero-secondary" data-action="scroll-to" data-target="${secondaryTarget}">
              ${icon("playCircle", 16)}
              ${esc(t("landing.secondary"))}
            </button>
          </div>
          <div class="proof-row">
            <span>${icon("messageMore", 14)} ${esc(t("landing.proof1"))}</span>
            <span>${icon("timer", 14)} ${esc(t("landing.proof2"))}</span>
            <span>${icon("chart", 14)} ${esc(t("landing.proof3"))}</span>
          </div>
        </div>
        <div class="lesson-wrap" aria-label="${esc(t("landing.teacher"))}">
          <div class="lesson-card">
            <div class="lesson-top">
              <span class="lesson-tag">${esc(t("landing.lessonTag"))}</span>
              <span class="lesson-time">${icon("clock", 13)} ${esc(t("landing.lessonTime"))}</span>
            </div>
            <div class="lesson-scene">
              <div class="teacher">
                <div class="speech">${esc(t("landing.lessonQuestion"))}</div>
                <div class="teacher-name">${icon("sparkles", 13)} ${esc(t("landing.teacher"))}</div>
              </div>
              ${renderDino()}
            </div>
            <div class="voice-row">
              <span class="mic">${icon("mic", 16)}</span>
              <span class="wave" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></span>
              <span class="feedback">${icon("badgeCheck", 14)} ${esc(t("landing.feedback"))}</span>
            </div>
          </div>
        </div>
      </section>

      <section class="trust-grid" id="section-benefits" aria-label="${esc(t("landing.navMethod"))}">
        ${[1, 2, 3].map((n) => `
          <div class="trust-item">
            <span class="trust-icon">${icon(n === 1 ? "timerReset" : n === 2 ? "audio" : "chart", 17)}</span>
            <span class="trust-copy">
              <strong>${esc(t(`landing.trust${n}Title`))}</strong>
              <span>${esc(t(`landing.trust${n}Body`))}</span>
            </span>
          </div>`).join("")}
      </section>
      ${bodySection}
    </div>
  `;
}

function skuName(skuId) {
  return t(skuId === "twoWeek" ? "sku.twoWeek.name" : "sku.week.name");
}

function renderSkuPass(skuId, compact = false) {
  const sku = SKUS[skuId] || SKUS.week;
  return `
    <div class="offer-art" aria-hidden="true">
      <div class="week-pass">
        <div class="week-pass-top">
          <span>${esc(t("modal.passTop"))}</span>
          ${icon("calendar", 16)}
        </div>
        <div class="week-days">
          ${[1, 2, 3, 4, 5, 6, 7].map((n) => `<span class="${n === 3 || n === 7 ? "hot" : ""}">${n}</span>`).join("")}
        </div>
        <div class="week-pass-foot">${esc(sku.days > 7 ? `${sku.days} ${t("modal.passFoot")}` : t("modal.passFoot"))}</div>
      </div>
    </div>
  `;
}

function renderQrArt(type, compact = false) {
  return `
    <div class="qr-art" aria-hidden="true">
      <div class="qr-art-card">${icon("qr", 68)}</div>
    </div>
  `;
}

function primaryActionMarkup(type, config, meta, copy, preview = false) {
  const scene = config.scenes[meta.scene];
  const skuId = scene.skuId || "week";
  const sku = SKUS[skuId] || SKUS.week;
  const title = type === "sku" ? skuName(skuId) : type === "app" ? t("action.app.name") : t("action.account.name");
  const desc = type === "sku" ? copy.skuDesc : type === "app" ? copy.appDesc : copy.accountDesc;
  const cta = type === "sku" ? copy.skuCta : type === "app" ? copy.appCta : copy.accountCta;
  const actionName = preview ? "preview-action" : "modal-action";
  return `
    <div class="primary-offer is-${type}">
      <div class="offer-copy">
        <span class="offer-pill">${icon(type === "sku" ? "sparkles" : type === "app" ? "smartphone" : "messageCircle", 13)} ${esc(t(`modal.primaryBadge.${type}`))}</span>
        <h3>${esc(title)}</h3>
        <p>${esc(desc)}</p>
        ${type === "sku" ? `<div class="offer-price">${money(sku.price)}<small>/ ${esc(daysLabel(sku.days))}</small></div>` : ""}
        <button type="button" class="offer-cta" data-action="${actionName}" data-type="${type}">
          ${esc(cta)}
          ${icon("arrowRight", 15)}
        </button>
      </div>
      ${type === "sku" ? renderSkuPass(skuId) : renderQrArt(type)}
    </div>
  `;
}

function secondaryActionMarkup(type, config, meta, copy, preview = false) {
  const actionName = preview ? "preview-action" : "modal-action";
  const title = type === "sku" ? skuName(config.scenes[meta.scene].skuId || "week") : type === "app" ? t("action.app.name") : t("action.account.name");
  const desc = type === "sku" ? copy.skuDesc : type === "app" ? copy.appDesc : copy.accountDesc;
  return `
    <button type="button" class="secondary-card" data-action="${actionName}" data-type="${type}">
      <span class="secondary-icon ${type === "sku" ? "is-coral" : type === "app" ? "is-blue" : ""}">
        ${icon(type === "sku" ? "calendar" : type === "app" ? "smartphone" : "messageCircle", 19)}
      </span>
      <span class="secondary-copy">
        <strong>${esc(title)}</strong>
        <span>${esc(desc)}</span>
      </span>
      <span class="secondary-arrow">${icon("chevronRight", 16)}</span>
    </button>
  `;
}

function renderModalMarkup(config, meta, preview = false) {
  const copy = sceneCopy(config, meta.scene);
  const actions = eligibleActionTypes(config, meta, preview);
  if (!actions.length) return "";
  const primary = actions[0];
  const secondary = actions.slice(1);
  return `
    <button type="button" class="modal-close" data-action="${preview ? "preview-close" : "close-modal"}" aria-label="${esc(t("modal.close"))}">
      ${icon("x", 17)}
    </button>
    <div class="modal-inner">
      <div class="modal-head">
        <span class="modal-kicker">${icon("messageCircle", 14)} ${esc(t(`modal.kicker.${meta.scene}`))}</span>
        <h2 id="${preview ? "preview-modal-title" : "modal-title"}">${esc(copy.title)}</h2>
        <p class="modal-sub">${esc(copy.subtitle)}</p>
      </div>
      <div class="modal-body">
        ${primaryActionMarkup(primary, config, meta, copy, preview)}
        ${secondary.length ? `<div class="secondary-grid">${secondary.map((type) => secondaryActionMarkup(type, config, meta, copy, preview)).join("")}</div>` : ""}
      </div>
      <button type="button" class="modal-dismiss" data-action="${preview ? "preview-close" : "close-modal"}">${esc(t("modal.dismiss"))}</button>
    </div>
  `;
}

function renderConsumer() {
  const meta = scenarioMeta();
  let pageHtml = "";

  if (state.consumerPage === "landing") {
    pageHtml = renderLanding(meta);
  } else if (state.consumerPage === "checkout") {
    const sku = SKUS[state.checkoutSkuId] || SKUS.week;
    pageHtml = `
      <div class="destination-page">
        <div class="destination-top">
          <button type="button" class="back-btn" data-action="back-landing">${icon("arrowLeft", 15)} ${esc(t("common.back"))}</button>
          <div class="destination-logo"><span class="destination-logo-mark">${icon("sparkles", 15)}</span> dino</div>
        </div>
        <div class="destination-card">
          <div class="destination-grid">
            <div class="destination-copy">
              <div class="section-kicker">${esc(t("checkout.kicker"))}</div>
              <h1>${esc(t("checkout.title"))}</h1>
              <p>${esc(t("checkout.desc"))}</p>
              <div class="summary-box">
                <div class="summary-row"><span>${esc(t("checkout.product"))}</span><strong>${esc(skuName(sku.id))}</strong></div>
                <div class="summary-row"><span>${esc(t("checkout.duration"))}</span><strong>${esc(daysLabel(sku.days))}</strong></div>
                <div class="summary-row"><span>${esc(t("checkout.currency"))}</span><strong>${esc(t("common.thb"))}</strong></div>
                <div class="summary-row"><span>${esc(t("checkout.source"))}</span><strong>${esc(t("checkout.sourceValue"))}</strong></div>
                <div class="summary-total"><span>${esc(t("checkout.total"))}</span><strong>${money(sku.price)}</strong></div>
              </div>
              <div class="destination-actions">
                <button type="button" class="primary-btn" data-action="confirm-payment">
                  ${esc(t("checkout.pay"))}
                  ${icon("arrowRight", 15)}
                </button>
                <button type="button" class="secondary-btn" data-action="back-landing">${esc(t("common.back"))}</button>
              </div>
            </div>
            <div class="destination-art is-coral">
              <div class="destination-art-icon">${icon("calendar", 46)}</div>
              <strong>${esc(t("checkout.artTitle"))}</strong>
              <span>${esc(t("checkout.artBody"))}</span>
            </div>
          </div>
        </div>
      </div>`;
  } else if (state.consumerPage === "app") {
    pageHtml = `
      <div class="destination-page">
        <div class="destination-top">
          <button type="button" class="back-btn" data-action="back-landing">${icon("arrowLeft", 15)} ${esc(t("common.back"))}</button>
          <div class="destination-logo"><span class="destination-logo-mark">${icon("sparkles", 15)}</span> dino</div>
        </div>
        <div class="destination-card">
          <div class="destination-grid">
            <div class="destination-copy">
              <div class="section-kicker">${esc(t("action.app.name"))}</div>
              <h1>${esc(t("app.title"))}</h1>
              <p>${esc(t("app.desc"))}</p>
              <div class="store-grid">
                <button type="button" class="store-btn" data-action="open-store" data-store="App Store">
                  ${icon("apple", 20)}
                  <span><strong>${esc(t("app.ios"))}</strong><span>${esc(t("app.iosSub"))}</span></span>
                </button>
                <button type="button" class="store-btn" data-action="open-store" data-store="Google Play">
                  ${icon("play", 20)}
                  <span><strong>${esc(t("app.android"))}</strong><span>${esc(t("app.androidSub"))}</span></span>
                </button>
              </div>
              <div class="inline-feedback">${esc(state.appFeedback)}</div>
            </div>
            <div class="destination-art is-blue">
              <div class="destination-art-icon">${icon("qr", 46)}</div>
              <strong>${esc(t("app.qrTitle"))}</strong>
              <span>${esc(t("app.qrBody"))}</span>
            </div>
          </div>
        </div>
      </div>`;
  } else if (state.consumerPage === "account") {
    pageHtml = `
      <div class="destination-page">
        <div class="destination-top">
          <button type="button" class="back-btn" data-action="back-landing">${icon("arrowLeft", 15)} ${esc(t("common.back"))}</button>
          <div class="destination-logo"><span class="destination-logo-mark">${icon("sparkles", 15)}</span> dino</div>
        </div>
        <div class="destination-card">
          <div class="destination-grid">
            <div class="destination-copy">
              <div class="section-kicker">${esc(t("action.account.name"))}</div>
              <h1>${esc(t("account.title"))}</h1>
              <p>${esc(t("account.desc"))}</p>
              <div class="account-id"><span>@dinoai_official</span>${icon("messageCircle", 16)}</div>
              <div class="destination-actions">
                <button type="button" class="primary-btn green" data-action="open-account">${icon("externalLink", 15)} ${esc(t("account.open"))}</button>
                <button type="button" class="secondary-btn" data-action="copy-account">${icon("copy", 15)} ${esc(t("account.copy"))}</button>
              </div>
              <div class="inline-feedback">${esc(state.accountFeedback)}</div>
              <p class="field-hint">${esc(t("account.hint"))}</p>
            </div>
            <div class="destination-art">
              <div class="destination-art-icon">${icon("qr", 46)}</div>
              <strong>${esc(t("account.qrTitle"))}</strong>
              <span>${esc(t("account.qrBody"))}</span>
            </div>
          </div>
        </div>
      </div>`;
  } else {
    pageHtml = `
      <div class="destination-page">
        <div class="destination-top">
          <div></div>
          <div class="destination-logo"><span class="destination-logo-mark">${icon("sparkles", 15)}</span> dino</div>
        </div>
        <div class="destination-card">
          <div class="success-wrap">
            <span class="success-icon">${icon("check", 36)}</span>
            <h1>${esc(t("success.title"))}</h1>
            <p>${esc(t("success.desc"))}</p>
            <button type="button" class="primary-btn" data-action="success-back">${esc(t("success.back"))}</button>
          </div>
        </div>
      </div>`;
  }

  const overlay = state.consumerPage === "landing" && state.modalOpen && eligibleActionTypes(activeConfig(), meta).length
    ? `<div class="retention-overlay" data-backdrop="true"><div class="retention-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">${renderModalMarkup(activeConfig(), meta, false)}</div></div>`
    : "";

  const classes = ["consumer-stage"];
  if (state.device === "mobile") classes.push("is-mobile");
  if (state.modalOpen) classes.push("is-modal-open");
  return `<div class="${classes.join(" ")}" data-role="consumer-stage"><div class="consumer-shell">${pageHtml}${overlay}</div></div>`;
}

function previewMeta() {
  return { pageType: "payment", scene: state.configScene, suppressed: null, skuAvailable: true };
}

function renderPreviewPanel() {
  const config = state.draft;
  const meta = previewMeta();
  const actions = eligibleActionTypes(config, meta, true);
  let canvas = "";
  if (!config.enabled || !config.scenes[meta.scene].enabled) {
    canvas = `
      <div class="preview-empty">
        <span class="preview-empty-icon">${icon("eye", 26)}</span>
        <strong>${esc(t("cfg.previewEmptyTitle"))}</strong>
        <p>${esc(t("cfg.previewEmptyDesc"))}</p>
      </div>`;
  } else if (!actions.length) {
    canvas = `
      <div class="preview-empty">
        <span class="preview-empty-icon">${icon("info", 26)}</span>
        <strong>${esc(t("cfg.previewNoActions"))}</strong>
        <p>${esc(t("cfg.previewEmptyDesc"))}</p>
      </div>`;
  } else if (state.previewHidden) {
    canvas = `
      <div class="preview-empty">
        <span class="preview-empty-icon">${icon("eye", 26)}</span>
        <strong>${esc(t("cfg.previewOff"))}</strong>
        <p>${esc(t("cfg.previewDesc"))}</p>
        <button type="button" class="admin-btn" data-action="preview-reopen">${icon("eye", 15)} ${esc(t("cfg.previewReopen"))}</button>
      </div>`;
  } else {
    canvas = `
      <div class="preview-browser${state.device === "mobile" ? " is-mobile" : ""}">
        <div class="preview-bg" aria-hidden="true">
          <div class="preview-bg-top"><span>dino</span><span>${esc(t("landing.navCta"))}</span></div>
          <div class="preview-bg-line"></div>
          <div class="preview-bg-line short"></div>
          <div class="preview-bg-cards"><span></span><span></span><span></span></div>
        </div>
        <div class="preview-overlay">
          <div class="preview-modal" role="dialog" aria-modal="true" aria-labelledby="preview-modal-title">
            ${renderModalMarkup(config, meta, true)}
          </div>
        </div>
      </div>`;
  }
  const status = !config.enabled || !config.scenes[meta.scene].enabled ? t("cfg.previewOff") : actions.length ? t("cfg.previewStatus") : t("cfg.previewNoActions");
  return `
    <div class="preview-panel">
      <div class="preview-head">
        <div>
          <strong>${esc(t("cfg.previewTitle"))}</strong>
          <span>${esc(t("cfg.previewDesc"))} · ${esc(t(`cfg.previewScene.${meta.scene}`))}</span>
        </div>
        <div style="display:flex;align-items:center;gap:7px">
          <span class="preview-status">${esc(status)}</span>
          <button type="button" class="admin-btn" data-action="open-c-end-preview">${icon("eye", 15)} ${esc(t("cfg.previewOpen"))}</button>
        </div>
      </div>
      <div class="preview-canvas">${canvas}</div>
    </div>
  `;
}

function actionConfigMeta(type) {
  return {
    sku: { name: t("cfg.action.sku"), desc: t("cfg.action.skuDesc") },
    app: { name: t("cfg.action.app"), desc: t("cfg.action.appDesc") },
    account: { name: t("cfg.action.account"), desc: t("cfg.action.accountDesc") }
  }[type];
}

function renderConfig() {
  const config = state.draft;
  const sceneKey = state.configScene;
  const scene = config.scenes[sceneKey];
  const copy = sceneCopy(config, sceneKey);
  const included = scene.order.filter((type) => scene.actions[type]);
  const actionRows = scene.order.map((type, index) => {
    const info = actionConfigMeta(type);
    const enabled = !!scene.actions[type];
    const primary = included[0] === type;
    return `
      <div class="action-row${enabled ? "" : " is-disabled"}">
        <input class="action-check" type="checkbox" ${enabled ? "checked" : ""} data-action="toggle-action" data-type="${type}" aria-label="${esc(info.name)}">
        <div class="action-main">
          <div class="action-title">
            <span>${esc(info.name)}</span>
            ${enabled ? `<span class="primary-label">${esc(t(primary ? "cfg.primary" : "cfg.secondary"))}</span>` : ""}
          </div>
          <div class="action-desc">${esc(info.desc)}</div>
          ${type === "sku" ? `
            <select class="field admin-select action-select" data-role="config-sku" aria-label="${esc(t("cfg.skuSelect"))}" ${enabled ? "" : "disabled"}>
              <option value="week" ${scene.skuId === "week" ? "selected" : ""}>${esc(t("sku.week.name"))} · ${money(SKUS.week.price)} / ${esc(daysLabel(SKUS.week.days))}</option>
              <option value="twoWeek" ${scene.skuId === "twoWeek" ? "selected" : ""}>${esc(t("sku.twoWeek.name"))} · ${money(SKUS.twoWeek.price)} / ${esc(daysLabel(SKUS.twoWeek.days))}</option>
            </select>` : ""}
        </div>
        <div class="order-btns">
          <button type="button" class="order-btn" data-action="move-action" data-type="${type}" data-direction="-1" aria-label="${esc(t("cfg.moveUp"))}" ${index === 0 ? "disabled" : ""}>${icon("chevronUp", 14)}</button>
          <button type="button" class="order-btn" data-action="move-action" data-type="${type}" data-direction="1" aria-label="${esc(t("cfg.moveDown"))}" ${index === scene.order.length - 1 ? "disabled" : ""}>${icon("chevronDown", 14)}</button>
        </div>
      </div>`;
  }).join("");

  const field = (key, multiline = false, full = false) => `
    <div class="field${full ? " full" : ""}">
      <label for="copy-${key}">${esc(t(`cfg.copy.${key}`))}</label>
      ${multiline
        ? `<textarea id="copy-${key}" data-copy-field="${key}">${esc(copy[key] || "")}</textarea>`
        : `<input id="copy-${key}" type="text" data-copy-field="${key}" value="${esc(copy[key] || "")}">`}
    </div>`;

  return `
    <div class="config-page">
      <div class="config-wrap">
        <div class="config-header">
          <div>
            <div class="breadcrumb">${esc(t("cfg.breadcrumb"))}</div>
            <h1>${esc(t("cfg.title"))}</h1>
            <p>${esc(t("cfg.subtitle"))}</p>
          </div>
          <div class="header-actions">
            <button type="button" class="admin-btn ghost" data-action="restore-default">${icon("reset", 15)} ${esc(t("cfg.resetDefault"))}</button>
            <button type="button" class="admin-btn" data-action="open-c-end-preview">${icon("eye", 15)} ${esc(t("cfg.preview"))}</button>
            <button type="button" class="admin-btn primary" data-action="save-config">${icon("save", 15)} ${esc(t("cfg.save"))}</button>
          </div>
        </div>

        <div class="config-grid">
          <div class="config-column">
            <section class="config-card">
              <div class="config-card-head">
                <div>
                  <h2>${esc(t("cfg.lpName"))}</h2>
                </div>
                <div class="lp-meta">
                  <span class="meta-chip"><strong>${esc(t("cfg.lpId"))}</strong> LP-EXIT8A2K</span>
                  <span class="meta-chip"><strong>${esc(t("cfg.pageType"))}</strong> ${esc(t("common.payment"))}</span>
                </div>
              </div>
              <div class="lp-meta">
                <span class="meta-chip"><strong>${esc(t("cfg.lpName"))}</strong> ${esc(t("cfg.lpNameValue"))}</span>
                <span class="meta-chip"><strong>${esc(t("cfg.businessLine"))}</strong> ${esc(t("cfg.businessValue"))}</span>
                <span class="meta-chip"><strong>${esc(t("cfg.channel"))}</strong> ${esc(t("cfg.channelValue"))}</span>
              </div>
            </section>

            <section class="config-card">
              <div class="switch-line">
                <div class="switch-copy">
                  <strong>${esc(t("cfg.masterTitle"))}</strong>
                  <span>${esc(t("cfg.masterDesc"))}</span>
                </div>
                <button type="button" class="switch${config.enabled ? " on" : ""}" data-action="toggle-master" role="switch" aria-checked="${config.enabled}" aria-label="${esc(t("cfg.masterTitle"))}"></button>
              </div>
            </section>

            <section class="config-card">
              <div class="config-card-head">
                <div>
                  <h2>${esc(t("cfg.scenes"))}</h2>
                </div>
                <div class="scene-tabs" role="tablist" aria-label="${esc(t("cfg.scenes"))}">
                  ${["price", "browse"].map((key) => `
                    <button type="button" class="scene-tab ${sceneKey === key ? "active" : ""}" data-action="select-config-scene" data-value="${key}" role="tab" aria-selected="${sceneKey === key}">
                      ${esc(t(`cfg.scene.${key}`))}
                    </button>`).join("")}
                </div>
              </div>
              <div class="switch-line">
                <div class="switch-copy">
                  <strong>${esc(t("cfg.scene.enabled", { name: t(`cfg.scene.${sceneKey}`) }))}</strong>
                  <span>${esc(t("cfg.scene.enabledDesc"))}</span>
                </div>
                <button type="button" class="switch${scene.enabled ? " on" : ""}" data-action="toggle-scene" role="switch" aria-checked="${scene.enabled}" aria-label="${esc(t("cfg.scene.enabled", { name: t(`cfg.scene.${sceneKey}`) }))}"></button>
              </div>
            </section>

            <section class="config-card">
              <div class="config-card-head">
                <div>
                  <h2>${esc(t("cfg.triggerTitle"))}</h2>
                  <p>${esc(t("cfg.triggerDesc"))}</p>
                </div>
              </div>
              <ul class="rule-list">
                ${sceneKey === "price"
                  ? `<li class="rule-item">${icon("clock", 14)}<span>${esc(t("cfg.rule.price1"))}</span></li><li class="rule-item">${icon("timer", 14)}<span>${esc(t("cfg.rule.price2"))}</span></li>`
                  : `<li class="rule-item">${icon("clock", 14)}<span>${esc(t("cfg.rule.browse1"))}</span></li><li class="rule-item">${icon("logOut", 14)}<span>${esc(t("cfg.rule.browse2"))}</span></li>`}
                <li class="rule-item">${icon("shieldCheck", 14)}<span>${esc(t("cfg.rule.member"))}</span></li>
                <li class="rule-item">${icon("shieldCheck", 14)}<span>${esc(t("cfg.rule.payment"))}</span></li>
                <li class="rule-item">${icon("timerReset", 14)}<span>${esc(t("cfg.rule.cooldown"))}</span></li>
              </ul>
            </section>

            <section class="config-card">
              <div class="config-card-head">
                <div>
                  <h2>${esc(t("cfg.actionsTitle"))}</h2>
                  <p>${esc(t("cfg.actionsDesc"))}</p>
                </div>
              </div>
              <div class="action-list">${actionRows}</div>
              <p class="field-hint" style="margin:10px 0 0">${esc(t("cfg.skuHint"))}</p>
            </section>

            <section class="config-card">
              <div class="config-card-head">
                <div>
                  <h2>${esc(t("cfg.copyTitle"))}</h2>
                  <p>${esc(t("cfg.copyDesc"))}</p>
                </div>
                <span class="meta-chip">${esc(t("cfg.currentLangHint", { lang: t(state.lang === "zh" ? "common.zh" : "common.en") }))}</span>
              </div>
              <div class="form-grid">
                ${field("title", false, true)}
                ${field("subtitle", true, true)}
                ${field("skuDesc", true)}
                ${field("skuCta")}
                ${field("appDesc", true)}
                ${field("appCta")}
                ${field("accountDesc", true)}
                ${field("accountCta")}
              </div>
            </section>
          </div>

          <div class="preview-column">
            <div id="config-preview-panel">${renderPreviewPanel()}</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function render() {
  renderSurfaceBar();
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.getElementById("app").innerHTML = state.tab === "consumer" ? renderConsumer() : renderConfig();
}

function updateConfigPreview() {
  const wrap = document.getElementById("config-preview-panel");
  if (wrap) wrap.innerHTML = renderPreviewPanel();
}

function triggerExit(configOverride = null) {
  const config = configOverride || activeConfig();
  const meta = scenarioMeta();
  if (meta.suppressed === "member") {
    showToast(t("toast.suppressedMember"));
    renderSurfaceBar();
    return false;
  }
  if (meta.suppressed === "payment" || state.paymentStarted) {
    showToast(t("toast.suppressedPaying"));
    renderSurfaceBar();
    return false;
  }
  if (!config.enabled) {
    showToast(t("toast.disabled"));
    renderSurfaceBar();
    return false;
  }
  if (!config.scenes[meta.scene].enabled) {
    showToast(t("toast.sceneDisabled"));
    renderSurfaceBar();
    return false;
  }
  const actions = eligibleActionTypes(config, meta);
  if (!actions.length) {
    showToast(t("toast.noActions"));
    renderSurfaceBar();
    return false;
  }
  state.modalOpen = true;
  state.consumerPage = "landing";
  state.dismissed = false;
  render();
  return true;
}

function openDraftPreview(triggerModal = true) {
  state.previewDraft = true;
  state.tab = "consumer";
  state.scenario = state.configScene === "price" ? "price" : "browse";
  resetRuntime(false);
  if (triggerModal) {
    const meta = scenarioMeta();
    state.modalOpen = eligibleActionTypes(state.draft, meta).length > 0 && state.draft.enabled && state.draft.scenes[meta.scene].enabled;
  }
  render();
}

function previewAction(type) {
  state.previewDraft = true;
  state.tab = "consumer";
  state.scenario = state.configScene === "price" ? "price" : "browse";
  resetRuntime(false);
  const meta = scenarioMeta();
  if (!eligibleActionTypes(state.draft, meta).includes(type)) {
    render();
    return;
  }
  state.actionTaken[type] = true;
  if (type === "sku") {
    state.checkoutSkuId = state.draft.scenes[meta.scene].skuId || "week";
    state.consumerPage = "checkout";
  } else {
    state.consumerPage = type;
  }
  render();
}

function validateDraft() {
  const config = state.draft;
  if (!config.enabled) return true;
  for (const sceneKey of ["price", "browse"]) {
    const scene = config.scenes[sceneKey];
    if (!scene.enabled) continue;
    if (!scene.skuId || !SKUS[scene.skuId]) return false;
    for (const lang of ["zh", "en"]) {
      const copy = config.copy[lang][sceneKey];
      if (!copy.title.trim() || !copy.subtitle.trim()) return false;
      if (scene.actions.sku && (!copy.skuDesc.trim() || !copy.skuCta.trim())) return false;
      if (scene.actions.app && (!copy.appDesc.trim() || !copy.appCta.trim())) return false;
      if (scene.actions.account && (!copy.accountDesc.trim() || !copy.accountCta.trim())) return false;
    }
  }
  return true;
}

function moveAction(type, direction) {
  const scene = state.draft.scenes[state.configScene];
  const index = scene.order.indexOf(type);
  const next = index + direction;
  if (index < 0 || next < 0 || next >= scene.order.length) return;
  [scene.order[index], scene.order[next]] = [scene.order[next], scene.order[index]];
  state.previewHidden = false;
  render();
}

function nextScenarioAfterChange(value) {
  state.scenario = value;
  const meta = scenarioMeta();
  resetRuntime(false);
  state.previewDraft = false;
  state.selectedPlan = meta.initialPlan;
}

document.addEventListener("click", (event) => {
  if (event.target.matches && event.target.matches(".retention-overlay[data-backdrop]")) {
    state.modalOpen = false;
    state.dismissed = true;
    render();
    return;
  }

  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.action;
  if (!action) return;

  if (action === "switch-tab") {
    state.tab = button.dataset.value;
    state.modalOpen = false;
    if (state.tab === "consumer") state.previewDraft = false;
    if (state.tab === "config") {
      state.previewHidden = false;
      state.draft = deepClone(state.config);
    }
    render();
    return;
  }

  if (action === "set-lang") {
    state.lang = button.dataset.value === "en" ? "en" : "zh";
    localStorage.setItem(LANG_KEY, state.lang);
    render();
    return;
  }

  if (action === "set-device") {
    state.device = button.dataset.value === "mobile" ? "mobile" : "desktop";
    render();
    return;
  }

  if (action === "trigger-exit") {
    triggerExit();
    return;
  }

  if (action === "reset-preview") {
    if (state.tab === "config") {
      state.draft = deepClone(state.config);
    } else {
      const currentScenario = state.scenario;
      state.previewDraft = false;
      resetRuntime(false);
      state.scenario = currentScenario;
      state.selectedPlan = scenarioMeta().initialPlan;
    }
    render();
    showToast(t("toast.resetted"));
    return;
  }

  if (action === "select-plan" || action === "choose-plan") {
    state.selectedPlan = button.dataset.plan || "half";
    state.scenario = "price";
    state.modalOpen = false;
    state.dismissed = false;
    state.previewDraft = false;
    render();
    return;
  }

  if (action === "scroll-to") {
    const target = document.getElementById(button.dataset.target || "");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  if (action === "close-modal") {
    state.modalOpen = false;
    state.dismissed = true;
    render();
    return;
  }

  if (action === "modal-action") {
    const type = button.dataset.type;
    const meta = scenarioMeta();
    if (!eligibleActionTypes(activeConfig(), meta).includes(type)) return;
    state.actionTaken[type] = true;
    state.modalOpen = false;
    state.dismissed = false;
    if (type === "sku") {
      state.checkoutSkuId = activeConfig().scenes[meta.scene].skuId || "week";
      state.consumerPage = "checkout";
    } else {
      state.consumerPage = type;
    }
    render();
    return;
  }

  if (action === "back-landing") {
    state.consumerPage = "landing";
    state.appFeedback = "";
    state.accountFeedback = "";
    render();
    return;
  }

  if (action === "confirm-payment") {
    state.paymentStarted = true;
    state.consumerPage = "success";
    render();
    return;
  }

  if (action === "success-back") {
    state.scenario = "member";
    state.selectedPlan = "year";
    state.paymentStarted = false;
    state.modalOpen = false;
    state.dismissed = false;
    state.consumerPage = "landing";
    state.actionTaken = {};
    render();
    return;
  }

  if (action === "open-store") {
    state.appFeedback = t("app.opening", { store: button.dataset.store || t("action.app.name") });
    render();
    return;
  }

  if (action === "open-account") {
    state.accountFeedback = t("account.opening");
    render();
    return;
  }

  if (action === "copy-account") {
    state.accountFeedback = t("toast.copied");
    showToast(t("toast.copied"));
    render();
    return;
  }

  if (action === "toggle-master") {
    state.draft.enabled = !state.draft.enabled;
    state.previewHidden = false;
    render();
    return;
  }

  if (action === "select-config-scene") {
    state.configScene = button.dataset.value === "browse" ? "browse" : "price";
    state.previewHidden = false;
    render();
    return;
  }

  if (action === "toggle-scene") {
    state.draft.scenes[state.configScene].enabled = !state.draft.scenes[state.configScene].enabled;
    state.previewHidden = false;
    render();
    return;
  }

  if (action === "toggle-action") {
    const type = button.dataset.type;
    const scene = state.draft.scenes[state.configScene];
    if (scene.actions[type] && Object.values(scene.actions).filter(Boolean).length === 1) {
      showToast(t("cfg.previewNoActions"), "error");
      return;
    }
    scene.actions[type] = !scene.actions[type];
    state.previewHidden = false;
    render();
    return;
  }

  if (action === "move-action") {
    moveAction(button.dataset.type, Number(button.dataset.direction));
    return;
  }

  if (action === "restore-default") {
    state.draft = deepClone(DEFAULT_CONFIG);
    state.draft.enabled = false;
    state.configScene = "price";
    state.previewHidden = false;
    render();
    showToast(t("cfg.restored"));
    return;
  }

  if (action === "save-config") {
    if (!validateDraft()) {
      showToast(t("toast.saveError"), "error");
      return;
    }
    state.config = deepClone(state.draft);
    state.previewDraft = false;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.config));
    showToast(t("toast.saved"));
    render();
    return;
  }

  if (action === "open-c-end-preview") {
    openDraftPreview(true);
    return;
  }

  if (action === "preview-close") {
    state.previewHidden = true;
    updateConfigPreview();
    return;
  }

  if (action === "preview-reopen") {
    state.previewHidden = false;
    updateConfigPreview();
    return;
  }

  if (action === "preview-action") {
    previewAction(button.dataset.type);
  }
});

document.addEventListener("input", (event) => {
  const field = event.target.dataset.copyField;
  if (!field) return;
  const copy = state.draft.copy[state.lang][state.configScene];
  if (Object.prototype.hasOwnProperty.call(copy, field)) {
    copy[field] = event.target.value;
    updateConfigPreview();
  }
});

document.addEventListener("change", (event) => {
  if (event.target.matches && event.target.matches('select[data-role="scenario"]')) {
    nextScenarioAfterChange(event.target.value);
    render();
    return;
  }
  if (event.target.matches && event.target.matches('select[data-role="config-sku"]')) {
    state.draft.scenes[state.configScene].skuId = event.target.value === "twoWeek" ? "twoWeek" : "week";
    state.previewHidden = false;
    render();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (state.modalOpen) {
    state.modalOpen = false;
    state.dismissed = true;
    render();
  } else if (state.tab === "consumer" && state.consumerPage !== "landing") {
    state.consumerPage = "landing";
    render();
  }
});

document.addEventListener("mouseout", (event) => {
  if (event.relatedTarget) return;
  if (state.tab !== "consumer" || state.device !== "desktop") return;
  if (state.consumerPage !== "landing" || state.modalOpen || state.dismissed) return;
  if (!state.selectedPlan || scenarioMeta().suppressed) return;
  triggerExit();
});

render();
