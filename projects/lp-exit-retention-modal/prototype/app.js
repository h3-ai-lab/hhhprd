const STORAGE_KEY = "lp-exit-retention-config-v3";
const LANG_KEY = "lp-exit-retention-lang-v3";

const I18N = {
  zh: {
    "surface.brand": "DINO Marketing",
    "a11y.viewDevice": "切换设备视图",
    "a11y.previewDevice": "切换预览设备",
    "a11y.workspace": "工作区",
    "a11y.language": "语言",
    "tab.consumer": "C 端体验",
    "tab.config": "落地页配置",
    "scenario.label": "预览场景",
    "scenario.acq_register": "获客型 · 未完成注册",
    "scenario.acq_done": "获客型 · 注册完成",
    "scenario.pay_register": "支付型 · 未完成注册",
    "scenario.pay_plan": "支付型 · 未选 SKU",
    "scenario.pay_sku": "支付型 · 已选 SKU",
    "scenario.pay_checkout": "支付型 · 结算页",
    "scenario.member": "已支付会员",
    "device.desktop": "桌面",
    "device.mobile": "手机",
    "action.trigger": "触发离场",
    "action.reset": "重置",
    "status.shown": "弹窗已展示",
    "status.eligible": "符合触发",
    "status.closed": "本会话已关闭",
    "status.disabled": "离场挽留未启用",
    "status.noConfig": "当前无配置弹窗",
    "status.previewDraft": "当前使用草稿预览",
    "status.acqDone": "已抑制：注册完成",
    "status.payCheckout": "已抑制：支付流程",
    "status.member": "已抑制：已支付会员",
    "toast.suppressedAcqDone": "注册完成后不展示离场弹窗",
    "toast.suppressedCheckout": "结算与支付过程中不展示离场弹窗",
    "toast.suppressedMember": "已支付会员不展示离场弹窗",
    "toast.disabled": "离场挽留未启用",
    "toast.noConfig": "当前没有已配置且适用的弹窗内容",
    "toast.resetted": "预览状态已重置",
    "toast.saved": "离场挽留配置已保存",
    "toast.restored": "已恢复默认配置，保存后生效",
    "toast.saveError": "请补全已启用弹窗的标题、说明和按钮文案",
    "toast.codeSent": "验证码已发送",
    "toast.copied": "官方账号名称已复制",
    "toast.registrationDone": "注册已完成",

    "lp.title": "每天和 AI 用英语对话",
    "lp.subtitle": "学习进度与测评报告清晰可见",
    "lp.smsCode": "SMS 验证码：",
    "lp.getCode": "获取验证码",
    "lp.codeSent": "已发送",
    "lp.login": "登录",
    "lp.required": "[必填]",
    "lp.optional": "[选填]",
    "lp.agreePrefix": "同意",
    "lp.and": "及",
    "lp.terms": "服务条款",
    "lp.privacy": "隐私政策",
    "lp.optionalText": "接收营销活动及服务相关信息",
    "lp.view": "查看",
    "lp.phonePlaceholder": "1012345678",
    "lp.codePlaceholder": "输入验证码",
    "lp.videoAria": "播放视频",
    "lp.kakaoAria": "使用 Kakao 登录",
    "lp.errPhone": "请输入正确的手机号",
    "lp.errCode": "请输入短信验证码",
    "lp.errTerms": "请先同意服务条款及隐私政策",
    "lp.errCodeSend": "请先输入正确的手机号再获取验证码",
    "lp.acqDoneTitle": "注册完成",
    "lp.acqDoneBody": "账号已经创建成功，下载 Dino AI App 开始学习。",
    "lp.downloadApp": "下载 Dino AI App",
    "lp.loginSuccess": "注册成功",

    "plan.title": "选择适合的学习方案",
    "plan.subtitle": "以下仅展示当前落地页已关联的 SKU，价格与优惠以实时报价为准。",
    "plan.benefit1": "716 节英语课程内容",
    "plan.benefit2": "每天和 AI 进行英语对话",
    "plan.benefit3": "学习进度与测评报告",
    "plan.benefit4": "自由选择想学的内容",
    "plan.week.name": "体验周包",
    "plan.week.desc": "7 天轻量体验，先试试学习节奏",
    "plan.week.price": "₩9,900",
    "plan.week.period": "7 天",
    "plan.week.badge": "轻量体验",
    "plan.month.name": "月度方案",
    "plan.month.desc": "灵活开始，先适应学习节奏",
    "plan.month.price": "₩39,900",
    "plan.month.period": "30 天",
    "plan.year.name": "年度方案",
    "plan.year.desc": "完整学习周期，建立稳定习惯",
    "plan.year.price": "₩359,000",
    "plan.year.period": "365 天",
    "plan.year.badge": "推荐",
    "plan.continue": "继续",
    "plan.policy": "可随时取消 · 服务条款 · 隐私政策",
    "plan.back": "返回",
    "plan.registered": "注册已完成",

    "checkout.title": "确认订单并支付",
    "checkout.subtitle": "进入当前 SKU 原有支付流程，支付方式与订单状态保持不变。",
    "checkout.product": "已选 SKU",
    "checkout.duration": "学习周期",
    "checkout.currency": "结算币种",
    "checkout.source": "来源信息",
    "checkout.sourceValue": "已保留当前渠道、落地页与已选 SKU",
    "checkout.total": "应付金额",
    "checkout.pay": "确认支付",
    "checkout.note": "选择支付方式并完成支付；支付结果以现有订单与权益服务为准。",
    "checkout.back": "返回套餐",
    "checkout.krw": "KRW",
    "member.title": "支付成功",
    "member.body": "学习权益已由现有订单与会员服务开通。",
    "member.button": "下载 Dino AI App",

    "popup.kicker.registration": "离场前提醒",
    "popup.kicker.sku": "推荐方案",
    "popup.kicker.download": "下载 Dino AI App",
    "popup.kicker.kakao": "添加 Kakao 官方账号",
    "popup.resumeBadge": "继续当前流程",
    "popup.skuBadge": "配置的 SKU",
    "popup.downloadBadge": "下载 App",
    "popup.kakaoBadge": "Kakao 官方账号",
    "popup.resumeKeeping": "已填写的手机号、验证码和条款状态会保留",
    "popup.registrationCard": "继续完成当前注册",
    "popup.skuKeeping": "该 SKU 来自当前 LP 可用 SKU 配置，点击后将选中它并继续原结算流程",
    "popup.downloadBody": "使用当前设备继续学习并同步学习进度",
    "popup.kakaoBody": "接收课程更新、学习提醒和活动信息",
    "modal.close": "关闭弹窗",
    "modal.dismiss": "暂时不用，返回页面",

    "app.title": "下载 Dino AI App",
    "app.desc": "桌面端展示下载二维码，移动端打开当前系统的应用商店。",
    "app.qrTitle": "扫码下载",
    "app.qrDesc": "使用当前设备继续学习并同步进度",
    "app.ios": "App Store",
    "app.iosSub": "iPhone / iPad",
    "app.android": "Google Play",
    "app.androidSub": "Android",
    "app.opening": "正在打开 {store}…",
    "account.title": "加 Dino AI 官方账号",
    "account.desc": "接收课程更新、学习提醒和活动信息，无法唤起时可复制账号名称。",
    "account.name": "Dino AI 官方账号",
    "account.handle": "Kakao 官方频道",
    "account.open": "在 Kakao 中打开",
    "account.copy": "复制账号名称",
    "account.opening": "正在唤起 Kakao…",
    "account.note": "关注官方账号不等同于同意营销消息，营销授权会单独取得。",
    "legal.termsTitle": "服务条款",
    "legal.termsBody": "使用 Dino AI 服务即表示你同意遵守平台服务条款。账号、支付与学习权益继续沿用现有规则。",
    "legal.privacyTitle": "隐私政策",
    "legal.privacyBody": "Dino AI 按现有隐私政策处理账号、注册、学习与订单信息；手机号和验证码不会进入离场埋点。",
    "legal.marketingTitle": "营销信息接收同意",
    "legal.marketingBody": "选填同意后，可通过已授权渠道接收课程、活动和服务信息；可随时撤回，不影响正常注册与学习。",

    "cfg.breadcrumb": "营销中心 / 落地页管理 / 编辑落地页",
    "cfg.title": "离场挽留配置",
    "cfg.subtitle": "在现有落地页编辑弹窗中配置四类独立弹窗，并随落地页一起保存。",
    "cfg.listTitle": "落地页管理",
    "cfg.addLanding": "新增落地页",
    "cfg.editLanding": "编辑落地页",
    "cfg.editSubtitle": "现有业务、渠道、皮肤、SKU 和优惠配置保持不变；离场挽留作为可折叠区域追加在下方。",
    "cfg.cancel": "取消",
    "cfg.saveChanges": "保存修改",
    "cfg.close": "关闭",
    "cfg.basicSection": "基础与商品配置",
    "cfg.basicHint": "沿用现有落地页配置，本区域字段顺序和逻辑不变。",
    "cfg.channelType": "渠道类型",
    "cfg.channelTypeValue": "KOL",
    "cfg.skin": "页面样式",
    "cfg.skinValue": "KR_SKIN_J",
    "cfg.skuConfig": "关联 SKU",
    "cfg.skuConfigValue": "体验周包、月度方案、年度方案",
    "cfg.discountConfig": "使用优惠",
    "cfg.discountValue": "DINOU860",
    "cfg.retentionSection": "离场挽留",
    "cfg.retentionSummaryOff": "未开启",
    "cfg.retentionSummaryOn": "已开启 {count} 项：{items}",
    "cfg.expand": "展开",
    "cfg.collapse": "收起",
    "cfg.pageTypePayment": "支付型",
    "cfg.pageTypeAcquisition": "获客型",
    "cfg.pageTypeHint": "获客型隐藏并停用 SKU 提醒，已保存文案保留。",
    "cfg.preview": "预览",
    "cfg.save": "保存",
    "cfg.resetDefault": "恢复默认",
    "cfg.lpName": "落地页",
    "cfg.lpNameValue": "韩国-test",
    "cfg.template": "模板",
    "cfg.templateValue": "KR_SKIN_J",
    "cfg.lpId": "LP ID",
    "cfg.businessLine": "业务线",
    "cfg.businessValue": "韩国",
    "cfg.channel": "渠道",
    "cfg.channelValue": "KR-KOL-66WX53",
    "cfg.pageType": "页面类型",
    "cfg.pageTypeValue": "支付型",
    "cfg.linkedSkus": "当前 LP 已关联 SKU",
    "cfg.masterTitle": "离场挽留",
    "cfg.masterDesc": "关闭后保留现有配置，但 C 端不会展示任何离场弹窗。",
    "cfg.registrationTitle": "未完成注册提醒",
    "cfg.registrationDesc": "获客型和支付型注册页通用，提示继续完成注册。",
    "cfg.skuTitle": "SKU 提醒",
    "cfg.skuDesc": "离场时提醒运营配置的 SKU；候选枚举只来自当前 LP 可用 SKU，用户未选时也展示该配置值。",
    "cfg.skuReminderSelect": "提醒 SKU",
    "cfg.skuReminderHint": "候选只来自当前 LP 可用 SKU；不可新增、自动推断或跨 LP 引用。",
    "cfg.downloadTitle": "下载 App 弹窗",
    "cfg.downloadDesc": "独立的 App 下载弹窗，用于已完成注册且尚未选择 SKU 的用户。",
    "cfg.kakaoTitle": "Kakao 加好友弹窗",
    "cfg.kakaoDesc": "独立的 Kakao 官方账号弹窗，不合并到下载 App 弹窗。",
    "cfg.priorityTitle": "两个弹窗都开启时",
    "cfg.priorityDesc": "同一时刻只展示一个，按以下优先级决定。",
    "cfg.priority.download": "优先展示下载 App 弹窗",
    "cfg.priority.kakao": "优先展示 Kakao 加好友弹窗",
    "cfg.copy.title": "标题",
    "cfg.copy.subtitle": "说明",
    "cfg.copy.cta": "按钮文字",
    "cfg.currentLangHint": "当前编辑：{lang}",
    "cfg.previewTitle": "实时预览",
    "cfg.previewDesc": "使用当前草稿，不写入线上配置",
    "cfg.preview.registration": "注册提醒",
    "cfg.preview.sku": "SKU 提醒",
    "cfg.preview.download": "下载 App",
    "cfg.preview.kakao": "Kakao 加好友",
    "cfg.previewOpen": "进入 C 端完整预览",
    "cfg.previewStatus": "可展示",
    "cfg.previewOff": "已关闭",
    "cfg.previewEmptyTitle": "当前不会展示弹窗",
    "cfg.previewEmptyDesc": "请检查总开关、对应内容开关或弹窗类型。",
    "cfg.previewReopen": "重新打开预览",
    "common.zh": "中文",
    "common.en": "English"
  },

  en: {
    "surface.brand": "DINO Marketing",
    "a11y.viewDevice": "View device",
    "a11y.previewDevice": "Preview device",
    "a11y.workspace": "Workspace",
    "a11y.language": "Language",
    "tab.consumer": "C-end preview",
    "tab.config": "Landing page setup",
    "scenario.label": "Preview scenario",
    "scenario.acq_register": "Acquisition · Registration incomplete",
    "scenario.acq_done": "Acquisition · Registered",
    "scenario.pay_register": "Payment · Registration incomplete",
    "scenario.pay_plan": "Payment · No SKU selected",
    "scenario.pay_sku": "Payment · SKU selected",
    "scenario.pay_checkout": "Payment · Checkout",
    "scenario.member": "Paid member",
    "device.desktop": "Desktop",
    "device.mobile": "Mobile",
    "action.trigger": "Trigger exit",
    "action.reset": "Reset",
    "status.shown": "Modal shown",
    "status.eligible": "Eligible",
    "status.closed": "Closed for this session",
    "status.disabled": "Retention is off",
    "status.noConfig": "No configured popup",
    "status.previewDraft": "Previewing draft",
    "status.acqDone": "Suppressed: registration complete",
    "status.payCheckout": "Suppressed: payment flow",
    "status.member": "Suppressed: paid member",
    "toast.suppressedAcqDone": "The exit modal is not shown after registration",
    "toast.suppressedCheckout": "The exit modal is not shown during checkout or payment",
    "toast.suppressedMember": "The exit modal is not shown to paid members",
    "toast.disabled": "Exit retention is off",
    "toast.noConfig": "No enabled and applicable popup content is configured",
    "toast.resetted": "Preview state reset",
    "toast.saved": "Exit retention settings saved",
    "toast.restored": "Default settings restored. Save to apply.",
    "toast.saveError": "Complete the title, description, and button copy for every enabled popup",
    "toast.codeSent": "Verification code sent",
    "toast.copied": "Official account name copied",
    "toast.registrationDone": "Registration complete",

    "lp.title": "Talk with AI in English every day",
    "lp.subtitle": "See learning progress and assessment reports clearly",
    "lp.smsCode": "SMS code:",
    "lp.getCode": "Get code",
    "lp.codeSent": "Sent",
    "lp.login": "Log in",
    "lp.required": "[Required]",
    "lp.optional": "[Optional]",
    "lp.agreePrefix": "Agree to the",
    "lp.and": "and",
    "lp.terms": "Terms of Service",
    "lp.privacy": "Privacy Policy",
    "lp.optionalText": "Receive marketing and service-related information",
    "lp.view": "View",
    "lp.phonePlaceholder": "1012345678",
    "lp.codePlaceholder": "Enter code",
    "lp.videoAria": "Play video",
    "lp.kakaoAria": "Continue with Kakao",
    "lp.errPhone": "Enter a valid phone number",
    "lp.errCode": "Enter the SMS verification code",
    "lp.errTerms": "Agree to the Terms of Service and Privacy Policy first",
    "lp.errCodeSend": "Enter a valid phone number before requesting a code",
    "lp.acqDoneTitle": "Registration complete",
    "lp.acqDoneBody": "Your account is ready. Download the Dino AI App to start learning.",
    "lp.downloadApp": "Download the Dino AI App",
    "lp.loginSuccess": "Registered successfully",

    "plan.title": "Choose your learning plan",
    "plan.subtitle": "Only SKUs already linked to this landing page are shown. Prices and offers follow the live quote.",
    "plan.benefit1": "716 English lessons",
    "plan.benefit2": "Daily English conversation with AI",
    "plan.benefit3": "Learning progress and assessment reports",
    "plan.benefit4": "Choose the lessons you want to study",
    "plan.week.name": "7-day pack",
    "plan.week.desc": "A light 7-day experience to try the learning rhythm",
    "plan.week.price": "₩9,900",
    "plan.week.period": "7 days",
    "plan.week.badge": "Light trial",
    "plan.month.name": "Monthly plan",
    "plan.month.desc": "Start flexibly and get used to the rhythm",
    "plan.month.price": "₩39,900",
    "plan.month.period": "30 days",
    "plan.year.name": "Annual plan",
    "plan.year.desc": "A complete cycle for building a steady habit",
    "plan.year.price": "₩359,000",
    "plan.year.period": "365 days",
    "plan.year.badge": "Recommended",
    "plan.continue": "Continue",
    "plan.policy": "Cancel anytime · Terms of Service · Privacy Policy",
    "plan.back": "Back",
    "plan.registered": "Registration complete",

    "checkout.title": "Confirm order and pay",
    "checkout.subtitle": "Continues through the existing payment flow for the selected SKU. Payment methods and order status are unchanged.",
    "checkout.product": "Selected SKU",
    "checkout.duration": "Duration",
    "checkout.currency": "Currency",
    "checkout.source": "Source",
    "checkout.sourceValue": "Current channel, landing page, and selected SKU preserved",
    "checkout.total": "Total due",
    "checkout.pay": "Confirm payment",
    "checkout.note": "Choose a payment method and complete payment. The existing order and entitlement services remain the source of truth.",
    "checkout.back": "Back to plans",
    "checkout.krw": "KRW",
    "member.title": "Payment successful",
    "member.body": "Learning benefits have been activated by the existing order and membership services.",
    "member.button": "Download the Dino AI App",

    "popup.kicker.registration": "Before you leave",
    "popup.kicker.sku": "Recommended plan",
    "popup.kicker.download": "Download the Dino AI App",
    "popup.kicker.kakao": "Add the Kakao official account",
    "popup.resumeBadge": "Continue the current flow",
    "popup.skuBadge": "Configured SKU",
    "popup.downloadBadge": "Download App",
    "popup.kakaoBadge": "Kakao official account",
    "popup.resumeKeeping": "Your phone number, code, and consent choices stay in place",
    "popup.registrationCard": "Finish the current registration",
    "popup.skuKeeping": "This SKU comes from the current LP configuration. Clicking selects it and continues through its existing checkout.",
    "popup.downloadBody": "Continue learning on this device with progress kept in sync",
    "popup.kakaoBody": "Receive course updates, learning reminders, and campaign information",
    "modal.close": "Close modal",
    "modal.dismiss": "Not now, back to page",

    "app.title": "Download the Dino AI App",
    "app.desc": "Desktop shows a download QR code; mobile opens the app store for the current system.",
    "app.qrTitle": "Scan to download",
    "app.qrDesc": "Continue learning on this device with progress kept in sync",
    "app.ios": "App Store",
    "app.iosSub": "iPhone / iPad",
    "app.android": "Google Play",
    "app.androidSub": "Android",
    "app.opening": "Opening {store}…",
    "account.title": "Add the Dino AI official account",
    "account.desc": "Receive course updates, learning reminders, and campaign information. Copy the account name if opening Kakao fails.",
    "account.name": "Dino AI official account",
    "account.handle": "Kakao official channel",
    "account.open": "Open in Kakao",
    "account.copy": "Copy account name",
    "account.opening": "Opening Kakao…",
    "account.note": "Following the official account is not the same as consenting to marketing messages; consent is collected separately.",
    "legal.termsTitle": "Terms of Service",
    "legal.termsBody": "Using Dino AI means agreeing to the platform Terms of Service. Accounts, payments, and learning benefits continue under existing rules.",
    "legal.privacyTitle": "Privacy Policy",
    "legal.privacyBody": "Dino AI handles account, registration, learning, and order data under the existing Privacy Policy. Phone numbers and codes are excluded from exit-retention analytics.",
    "legal.marketingTitle": "Marketing consent",
    "legal.marketingBody": "Optional consent allows course, campaign, and service messages through authorized channels. It can be withdrawn at any time without affecting registration or learning.",

    "cfg.breadcrumb": "Marketing Center / Landing pages / Edit landing page",
    "cfg.title": "Exit retention setup",
    "cfg.subtitle": "Configure four separate popups inside the existing landing-page edit modal and save them with the landing page.",
    "cfg.listTitle": "Landing page management",
    "cfg.addLanding": "New landing page",
    "cfg.editLanding": "Edit landing page",
    "cfg.editSubtitle": "Existing business, channel, skin, SKU, and offer settings stay unchanged. Exit retention is added as a collapsible section below.",
    "cfg.cancel": "Cancel",
    "cfg.saveChanges": "Save changes",
    "cfg.close": "Close",
    "cfg.basicSection": "Basic and product settings",
    "cfg.basicHint": "Existing landing-page settings, field order, and behavior remain unchanged.",
    "cfg.channelType": "Channel type",
    "cfg.channelTypeValue": "KOL",
    "cfg.skin": "Page skin",
    "cfg.skinValue": "KR_SKIN_J",
    "cfg.skuConfig": "Linked SKUs",
    "cfg.skuConfigValue": "7-day pack, Monthly plan, Annual plan",
    "cfg.discountConfig": "Use offer",
    "cfg.discountValue": "DINOU860",
    "cfg.retentionSection": "Exit retention",
    "cfg.retentionSummaryOff": "Off",
    "cfg.retentionSummaryOn": "{count} enabled: {items}",
    "cfg.expand": "Expand",
    "cfg.collapse": "Collapse",
    "cfg.pageTypePayment": "Payment",
    "cfg.pageTypeAcquisition": "Acquisition",
    "cfg.pageTypeHint": "SKU reminder is hidden and disabled for acquisition pages; saved copy is kept.",
    "cfg.preview": "Preview",
    "cfg.save": "Save",
    "cfg.resetDefault": "Restore defaults",
    "cfg.lpName": "Landing page",
    "cfg.lpNameValue": "Korea-test",
    "cfg.template": "Template",
    "cfg.templateValue": "KR_SKIN_J",
    "cfg.lpId": "LP ID",
    "cfg.businessLine": "Business Line",
    "cfg.businessValue": "Korea",
    "cfg.channel": "Channel",
    "cfg.channelValue": "KR-KOL-66WX53",
    "cfg.pageType": "Page type",
    "cfg.pageTypeValue": "Payment",
    "cfg.linkedSkus": "SKUs linked to this LP",
    "cfg.masterTitle": "Exit retention",
    "cfg.masterDesc": "When off, settings remain saved but no exit popup is shown on the C-end page.",
    "cfg.registrationTitle": "Incomplete-registration reminder",
    "cfg.registrationDesc": "Used by both acquisition and payment registration pages to remind the user to finish registration.",
    "cfg.skuTitle": "SKU reminder",
    "cfg.skuDesc": "Shows the SKU configured by operations on exit. Candidates come only from SKUs available on this LP, even when the user has not selected one.",
    "cfg.skuReminderSelect": "Reminder SKU",
    "cfg.skuReminderHint": "Candidates come only from SKUs available on this LP. No new, inferred, or cross-LP SKU can be added.",
    "cfg.downloadTitle": "Download App popup",
    "cfg.downloadDesc": "A separate App download popup for registered users who have not selected a SKU.",
    "cfg.kakaoTitle": "Kakao add-friend popup",
    "cfg.kakaoDesc": "A separate Kakao official-account popup, never combined with the Download App popup.",
    "cfg.priorityTitle": "When both popups are enabled",
    "cfg.priorityDesc": "Only one is shown at a time, using this priority.",
    "cfg.priority.download": "Show Download App popup first",
    "cfg.priority.kakao": "Show Kakao add-friend popup first",
    "cfg.copy.title": "Title",
    "cfg.copy.subtitle": "Description",
    "cfg.copy.cta": "Button label",
    "cfg.currentLangHint": "Editing: {lang}",
    "cfg.previewTitle": "Live preview",
    "cfg.previewDesc": "Uses the current draft and does not write production settings",
    "cfg.preview.registration": "Registration reminder",
    "cfg.preview.sku": "SKU reminder",
    "cfg.preview.download": "Download App",
    "cfg.preview.kakao": "Kakao",
    "cfg.previewOpen": "Open full C-end preview",
    "cfg.previewStatus": "Eligible",
    "cfg.previewOff": "Off",
    "cfg.previewEmptyTitle": "No popup will be shown",
    "cfg.previewEmptyDesc": "Check the master switch, content switch, or popup type.",
    "cfg.previewReopen": "Reopen preview",
    "common.zh": "Chinese",
    "common.en": "English"
  }
};

const ICONS = {
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  smartphone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
  save: '<path d="M5 3h12l3 3v15H4V3h1Z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  logOut: '<path d="M10 17l5-5-5-5M15 12H3M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronUp: '<path d="m18 15-6-6-6 6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  circleCheck: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.3 2.3 4.7-5"/>',
  play: '<path d="m8 5 11 7-11 7V5Z"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM19 14h2M14 19h3v3h-3zM19 19h2v2h-2z"/>',
  calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  message: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H5l-3 2 1-5a8.5 8.5 0 1 1 18-3Z"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  externalLink: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 1.9Z"/>',
  apple: '<path d="M16.4 13.5c0-2.1 1.7-3.1 1.8-3.2-1-1.5-2.6-1.7-3.1-1.7-1.3-.1-2.6.8-3.2.8-.7 0-1.7-.8-2.8-.8-1.4 0-2.8.9-3.5 2.2-1.5 2.6-.4 6.4 1.1 8.5.7 1 1.6 2.1 2.7 2 1.1 0 1.5-.7 2.9-.7 1.3 0 1.7.7 2.9.7 1.2 0 2-1.1 2.7-2.1.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.7-1-2.7-3.2ZM14.3 6.4c.6-.7 1-1.7.9-2.7-.9 0-2 .6-2.7 1.3-.6.7-1.1 1.7-.9 2.7 1 .1 2-.6 2.7-1.3Z"/>',
  android: '<path d="m5 10 12-7M19 10H5l2 10h10l2-10Z"/><circle cx="9" cy="14" r="1"/><circle cx="15" cy="14" r="1"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'
};

const LP_ASSOCIATED_SKUS = ["week", "month", "year"];

const PLANS = {
  week: { id: "week", price: 9900, days: 7 },
  month: { id: "month", price: 39900, days: 30 },
  year: { id: "year", price: 359000, days: 365 }
};

const DEFAULT_CONFIG = {
  enabled: true,
  registration: {
    enabled: true,
    copy: {
      zh: {
        title: "还差一步，完成后就能开始学习",
        subtitle: "继续完成手机号、验证码和必填条款，我们会保留你已经填写的内容。",
        cta: "继续注册"
      },
      en: {
        title: "One step left to start learning",
        subtitle: "Finish your phone number, verification code, and required consent. Everything already entered stays in place.",
        cta: "Continue registration"
      }
    }
  },
  skuReminder: {
    enabled: true,
    skuId: "year",
    copy: {
      zh: {
        title: "还没决定？看看这个学习方案",
        subtitle: "方案、价格和优惠以当前实时报价为准，可以继续完成购买。",
        cta: "选择并继续"
      },
      en: {
        title: "Still deciding? Take a look at this plan",
        subtitle: "The plan, price, and offer follow the live quote. Continue when ready.",
        cta: "Choose and continue"
      }
    }
  },
  download: {
    enabled: true,
    copy: {
      zh: {
        title: "下载 Dino AI App，随时继续学",
        subtitle: "在 App 中继续当前学习进度，接收学习提醒和课程更新。",
        cta: "下载 Dino AI App"
      },
      en: {
        title: "Download the Dino AI App",
        subtitle: "Continue your learning progress, receive reminders, and see course updates in the App.",
        cta: "Download Dino AI App"
      }
    }
  },
  kakao: {
    enabled: true,
    copy: {
      zh: {
        title: "添加 Kakao 官方账号，课程消息不错过",
        subtitle: "接收课程更新、学习提醒和活动信息，也可以随时在 Kakao 中咨询。",
        cta: "加 Kakao 官方账号"
      },
      en: {
        title: "Add the Kakao official account",
        subtitle: "Receive course updates, learning reminders, and campaign information, and ask questions in Kakao anytime.",
        cta: "Add Kakao official account"
      }
    }
  },
  otherPopupPriority: "kakao"
};

const SCENARIO_META = {
  acq_register: { pageType: "acquisition", stage: "register", suppressed: null },
  acq_done: { pageType: "acquisition", stage: "done", suppressed: "acq_done" },
  pay_register: { pageType: "payment", stage: "register", suppressed: null },
  pay_plan: { pageType: "payment", stage: "plan", suppressed: null },
  pay_sku: { pageType: "payment", stage: "plan", suppressed: null },
  pay_checkout: { pageType: "payment", stage: "checkout", suppressed: "checkout" },
  member: { pageType: "payment", stage: "member", suppressed: "member" }
};

const state = {
  lang: localStorage.getItem(LANG_KEY) === "en" ? "en" : "zh",
  tab: "consumer",
  scenario: "pay_register",
  device: "desktop",
  overlayOpen: false,
  modalKind: "retention",
  modalView: "home",
  dismissed: false,
  engaged: false,
  seenRegister: false,
  phone: "",
  code: "",
  codeSent: false,
  requiredTerms: true,
  optionalTerms: false,
  formError: "",
  videoPlaying: false,
  selectedPlan: null,
  appFeedback: "",
  accountFeedback: "",
  config: null,
  draft: null,
  configPreviewScene: "registration",
  forcedPopupType: null,
  previewDraft: false,
  previewHidden: false,
  accountModalOpen: true,
  accountPageType: "payment",
  retentionExpanded: true
};

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function normalizeCopy(target, source) {
  ["zh", "en"].forEach((lang) => {
    const src = source && source[lang];
    if (!src) return;
    ["title", "subtitle", "cta"].forEach((key) => {
      if (typeof src[key] === "string") target[lang][key] = src[key];
    });
  });
}

function normalizeConfig(saved) {
  const out = deepClone(DEFAULT_CONFIG);
  if (!saved || typeof saved !== "object") return out;
  out.enabled = typeof saved.enabled === "boolean" ? saved.enabled : out.enabled;
  if (saved.registration) {
    out.registration.enabled = typeof saved.registration.enabled === "boolean" ? saved.registration.enabled : out.registration.enabled;
    normalizeCopy(out.registration.copy, saved.registration.copy);
  }
  if (saved.skuReminder) {
    out.skuReminder.enabled = typeof saved.skuReminder.enabled === "boolean" ? saved.skuReminder.enabled : out.skuReminder.enabled;
    if (LP_ASSOCIATED_SKUS.includes(saved.skuReminder.skuId)) out.skuReminder.skuId = saved.skuReminder.skuId;
    normalizeCopy(out.skuReminder.copy, saved.skuReminder.copy);
  }
  ["download", "kakao"].forEach((type) => {
    if (!saved[type]) return;
    out[type].enabled = typeof saved[type].enabled === "boolean" ? saved[type].enabled : out[type].enabled;
    normalizeCopy(out[type].copy, saved[type].copy);
  });
  if (["download", "kakao"].includes(saved.otherPopupPriority)) {
    out.otherPopupPriority = saved.otherPopupPriority;
  }
  return out;
}

function loadConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return normalizeConfig(raw ? JSON.parse(raw) : null);
  } catch (error) {
    return deepClone(DEFAULT_CONFIG);
  }
}

state.config = loadConfig();
state.draft = deepClone(state.config);

let toastTimer = null;

function t(key, vars = {}) {
  let value = (I18N[state.lang] && I18N[state.lang][key]) || I18N.zh[key] || key;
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
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.info}</svg>`;
}

function money(amount) {
  return `₩${Number(amount).toLocaleString("en-US")}`;
}

function showToast(message, type = "success") {
  const node = document.getElementById("toast");
  node.textContent = message;
  node.className = `toast show${type === "error" ? " error" : ""}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    node.className = "toast";
  }, 2400);
}

function scenarioMeta() {
  return SCENARIO_META[state.scenario] || SCENARIO_META.pay_register;
}

function activeConfig() {
  return state.previewDraft ? state.draft : state.config;
}

function copyFor(config, group, lang = state.lang) {
  return (config[group].copy[lang] || config[group].copy.zh || DEFAULT_CONFIG[group].copy.zh);
}

function planInfo(id) {
  return {
    name: t(`plan.${id}.name`),
    period: t(`plan.${id}.period`),
    price: t(`plan.${id}.price`)
  };
}

function selectedSkuIsValid(selectedPlan = state.selectedPlan) {
  return Boolean(selectedPlan && LP_ASSOCIATED_SKUS.includes(selectedPlan));
}

function resolvePopup(config, meta, selectedPlan = state.selectedPlan, forcedType = state.forcedPopupType) {
  if (!config.enabled || meta.suppressed) return null;
  if (meta.stage === "register" && config.registration.enabled) {
    return { type: "registration", copy: copyFor(config, "registration") };
  }
  if (meta.stage === "plan" && forcedType && ["download", "kakao"].includes(forcedType)) {
    return config[forcedType].enabled
      ? { type: forcedType, copy: copyFor(config, forcedType) }
      : null;
  }
  if (meta.stage === "plan" && config.skuReminder.enabled) {
    const skuId = config.skuReminder.skuId;
    if (!LP_ASSOCIATED_SKUS.includes(skuId)) return null;
    return { type: "sku", skuId, sku: planInfo(skuId), copy: copyFor(config, "skuReminder") };
  }
  if (meta.stage === "plan") {
    const enabled = ["download", "kakao"].filter((type) => config[type].enabled);
    if (!enabled.length) return null;
    const type = enabled.length === 1 ? enabled[0] : config.otherPopupPriority;
    return { type, copy: copyFor(config, type) };
  }
  return null;
}

function statusInfo() {
  if (state.tab === "config") return { key: "status.previewDraft", cls: "" };
  if (state.overlayOpen && state.modalKind === "retention") return { key: "status.shown", cls: "" };
  if (state.dismissed) return { key: "status.closed", cls: " is-muted" };
  const meta = scenarioMeta();
  if (meta.suppressed === "acq_done") return { key: "status.acqDone", cls: " is-muted" };
  if (meta.suppressed === "checkout") return { key: "status.payCheckout", cls: " is-muted" };
  if (meta.suppressed === "member") return { key: "status.member", cls: " is-muted" };
  const config = activeConfig();
  if (!config.enabled) return { key: "status.disabled", cls: " is-warn" };
  return resolvePopup(config, meta)
    ? { key: "status.eligible", cls: "" }
    : { key: "status.noConfig", cls: " is-warn" };
}

function renderSurfaceBar() {
  const status = statusInfo();
  const controls = state.tab === "consumer"
    ? `
      <div class="surface-context">
        <span>${esc(t("scenario.label"))}</span>
        <select class="surface-select" data-role="scenario" aria-label="${esc(t("scenario.label"))}">
          ${Object.keys(SCENARIO_META).map((value) =>
            `<option value="${value}" ${state.scenario === value ? "selected" : ""}>${esc(t(`scenario.${value}`))}</option>`
          ).join("")}
        </select>
      </div>
      <div class="device-toggle" aria-label="${esc(t("a11y.viewDevice"))}">
        ${["desktop", "mobile"].map((value) =>
          `<button type="button" class="device-btn ${state.device === value ? "active" : ""}" data-action="set-device" data-value="${value}">${icon(value === "desktop" ? "monitor" : "smartphone", 14)} ${esc(t(`device.${value}`))}</button>`
        ).join("")}
      </div>
      <span class="status-pill${status.cls}">${esc(t(status.key))}</span>
      <button type="button" class="surface-btn primary" data-action="trigger-exit">${icon("logOut", 14)} ${esc(t("action.trigger"))}</button>
      <button type="button" class="surface-btn" data-action="reset-preview">${icon("reset", 14)} ${esc(t("action.reset"))}</button>`
    : `
      <div class="device-toggle" aria-label="${esc(t("a11y.previewDevice"))}">
        ${["desktop", "mobile"].map((value) =>
          `<button type="button" class="device-btn ${state.device === value ? "active" : ""}" data-action="set-device" data-value="${value}">${icon(value === "desktop" ? "monitor" : "smartphone", 14)} ${esc(t(`device.${value}`))}</button>`
        ).join("")}
      </div>
      <span class="status-pill${status.cls}">${esc(t(status.key))}</span>`;

  document.getElementById("surface-bar").innerHTML = `
    <div class="surface-left">
      <div class="surface-brand"><span class="surface-brand-mark">D</span><span>${esc(t("surface.brand"))}</span></div>
      <nav class="surface-tabs" aria-label="${esc(t("a11y.workspace"))}">
        <button type="button" class="surface-tab ${state.tab === "consumer" ? "active" : ""}" data-action="switch-tab" data-value="consumer">${icon("eye", 15)}<span>${esc(t("tab.consumer"))}</span></button>
        <button type="button" class="surface-tab ${state.tab === "config" ? "active" : ""}" data-action="switch-tab" data-value="config">${icon("save", 15)}<span>${esc(t("tab.config"))}</span></button>
      </nav>
    </div>
    <div class="surface-right">
      ${controls}
      <div class="lang-switch" aria-label="${esc(t("a11y.language"))}">
        <button type="button" class="lang-btn ${state.lang === "zh" ? "active" : ""}" data-action="set-lang" data-value="zh">中</button>
        <button type="button" class="lang-btn ${state.lang === "en" ? "active" : ""}" data-action="set-lang" data-value="en">EN</button>
      </div>
    </div>
  `;
}

function sceneMedia(kind) {
  const src = kind === "hero" ? "./assets/kr-hero.jpg" : "./assets/kr-after.jpg";
  const video = kind === "hero"
    ? `<div class="scene-video-slot">
        ${state.videoPlaying
          ? `<iframe src="https://www.youtube.com/embed/JNyql2ujC38?autoplay=1&playsinline=1" title="${esc(t("lp.videoAria"))}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`
          : `<button type="button" class="video-cover" data-action="play-video" aria-label="${esc(t("lp.videoAria"))}"><span class="video-cover__play">${icon("play", 18)}</span></button>`}
      </div>`
    : "";
  return `<div class="scene-media ${kind === "hero" ? "scene-hero" : "scene-after"}"><img class="scene-media__img" src="${src}" alt="">${video}</div>`;
}

function renderRegisterPage() {
  const phoneDigits = state.phone.replace(/\D/g, "");
  return `
    <div class="skin-page">
      ${sceneMedia("hero")}
      <section class="register-area">
        <div class="register-card">
          <img class="brand-logo" src="./assets/dino-ai-logo.svg" alt="Dino AI">
          <div class="register-card__titles">
            <h1>${esc(t("lp.title"))}</h1>
            <p>${esc(t("lp.subtitle"))}</p>
          </div>
          ${state.formError ? `<div class="register-error" role="alert">${esc(state.formError)}</div>` : ""}
          <div class="lp-field">
            <span class="country-code"><span class="country-code__flag">🇰🇷</span><span>+82</span></span>
            <input id="lp-phone" type="tel" inputmode="numeric" autocomplete="tel" data-input="phone" value="${esc(state.phone)}" placeholder="${esc(t("lp.phonePlaceholder"))}" aria-label="${esc(t("lp.phonePlaceholder"))}">
          </div>
          <div class="lp-field">
            <span class="sms-label">${esc(t("lp.smsCode"))}</span>
            <input id="lp-code" type="tel" inputmode="numeric" autocomplete="one-time-code" data-input="code" value="${esc(state.code)}" placeholder="${esc(t("lp.codePlaceholder"))}" aria-label="${esc(t("lp.codePlaceholder"))}">
            <button type="button" class="code-btn${phoneDigits.length >= 8 ? " is-ready" : ""}" data-action="send-code" ${state.codeSent ? "disabled" : ""}>${esc(t(state.codeSent ? "lp.codeSent" : "lp.getCode"))}</button>
          </div>
          <button type="button" class="lp-cta" data-action="register-submit">${esc(t("lp.login"))}</button>
          <div class="consent-list">
            <div class="consent-row">
              <input id="lp-required" type="checkbox" data-input="required-terms" ${state.requiredTerms ? "checked" : ""}>
              <span>
                <label for="lp-required"><strong>${esc(t("lp.required"))}</strong> ${esc(t("lp.agreePrefix"))}</label>
                <button type="button" class="consent-link" data-action="open-legal" data-legal="terms">${esc(t("lp.terms"))}</button>
                ${esc(t("lp.and"))}
                <button type="button" class="consent-link" data-action="open-legal" data-legal="privacy">${esc(t("lp.privacy"))}</button>
              </span>
            </div>
            <div class="consent-row">
              <input type="checkbox" data-input="optional-terms" aria-label="${esc(t("lp.optionalText"))}" ${state.optionalTerms ? "checked" : ""}>
              <span><strong>${esc(t("lp.optional"))}</strong> ${esc(t("lp.optionalText"))} <button type="button" class="consent-link" data-action="open-legal" data-legal="marketing">${esc(t("lp.view"))}</button></span>
            </div>
          </div>
        </div>
        <div class="social-row">
          <button type="button" class="kakao-btn" data-action="kakao-login" aria-label="${esc(t("lp.kakaoAria"))}"><span class="kakao-sprite" aria-hidden="true"></span></button>
        </div>
      </section>
      ${sceneMedia("after")}
    </div>
  `;
}

function renderPlanPage() {
  return `
    <div class="flow-page">
      <div class="flow-top">
        <span class="meta-chip">${icon("circleCheck", 14)} ${esc(t("plan.registered"))}</span>
        <img class="brand-logo" src="./assets/dino-ai-logo.svg" alt="Dino AI">
      </div>
      <div class="flow-head">
        <h1>${esc(t("plan.title"))}</h1>
        <p>${esc(t("plan.subtitle"))}</p>
      </div>
      <div class="benefit-grid">
        ${[1, 2, 3, 4].map((n) => `<div class="benefit-item">${icon("circleCheck", 14)}<span>${esc(t(`plan.benefit${n}`))}</span></div>`).join("")}
      </div>
      <div class="plan-list">
        ${LP_ASSOCIATED_SKUS.map((id) => {
          const selected = state.selectedPlan === id;
          const badge = t(`plan.${id}.badge`);
          return `
            <button type="button" class="plan-card${selected ? " is-selected" : ""}" data-action="select-plan" data-plan="${id}" aria-pressed="${selected}">
              <span class="plan-card__copy">
                <span class="plan-card__title">${esc(t(`plan.${id}.name`))}${badge !== `plan.${id}.badge` ? `<span class="plan-badge">${esc(badge)}</span>` : ""}</span>
                <span class="plan-card__desc">${esc(t(`plan.${id}.desc`))}</span>
              </span>
              <span class="plan-card__price">${esc(t(`plan.${id}.price`))}<small>${esc(t(`plan.${id}.period`))}</small></span>
            </button>`;
        }).join("")}
      </div>
      <div class="plan-cta-wrap">
        <button type="button" class="lp-cta" data-action="plan-continue" ${state.selectedPlan ? "" : "disabled"}>${esc(t("plan.continue"))}</button>
        <p class="plan-policy">${esc(t("plan.policy"))}</p>
      </div>
    </div>
  `;
}

function renderCheckoutPage() {
  const info = planInfo(selectedSkuIsValid() ? state.selectedPlan : "year");
  return `
    <div class="flow-page">
      <div class="flow-top">
        <button type="button" class="flow-back" data-action="back-plans">${icon("arrowLeft", 14)} ${esc(t("checkout.back"))}</button>
        <img class="brand-logo" src="./assets/dino-ai-logo.svg" alt="Dino AI">
      </div>
      <div class="flow-head"><h1>${esc(t("checkout.title"))}</h1><p>${esc(t("checkout.subtitle"))}</p></div>
      <div class="checkout-card">
        <div class="checkout-row"><span>${esc(t("checkout.product"))}</span><strong>${esc(info.name)}</strong></div>
        <div class="checkout-row"><span>${esc(t("checkout.duration"))}</span><strong>${esc(info.period)}</strong></div>
        <div class="checkout-row"><span>${esc(t("checkout.currency"))}</span><strong>${esc(t("checkout.krw"))}</strong></div>
        <div class="checkout-row"><span>${esc(t("checkout.source"))}</span><strong>${esc(t("checkout.sourceValue"))}</strong></div>
        <div class="checkout-total"><span>${esc(t("checkout.total"))}</span><strong>${esc(info.price)}</strong></div>
        <div class="checkout-note">${esc(t("checkout.note"))}</div>
        <button type="button" class="lp-cta" data-action="pay-now">${esc(t("checkout.pay"))}</button>
      </div>
    </div>
  `;
}

function renderDonePage(kind) {
  const isMember = kind === "member";
  return `
    <div class="flow-page">
      <div class="flow-top"><span></span><img class="brand-logo" src="./assets/dino-ai-logo.svg" alt="Dino AI"></div>
      <div class="done-card">
        <span class="done-icon">${icon("check", 32)}</span>
        <h1>${esc(t(isMember ? "member.title" : "lp.acqDoneTitle"))}</h1>
        <p>${esc(t(isMember ? "member.body" : "lp.acqDoneBody"))}</p>
        <button type="button" class="lp-cta" data-action="done-download">${esc(t(isMember ? "member.button" : "lp.downloadApp"))}</button>
      </div>
      <div class="done-after-image"><img src="./assets/kr-after.jpg" alt=""></div>
    </div>
  `;
}

function renderPopupHome(config, popup, preview) {
  if (!popup) return "";
  const actionName = preview ? "preview-action" : "retention-action";
  const copy = popup.copy;
  let card = "";
  if (popup.type === "registration") {
    card = `
      <div class="sheet-primary is-resume">
        <span class="sheet-primary__pill">${icon("phone", 12)} ${esc(t("popup.resumeBadge"))}</span>
        <h3>${esc(t("popup.registrationCard"))}</h3>
        <p>${esc(t("popup.resumeKeeping"))}</p>
        <button type="button" class="sheet-primary__btn" data-action="${actionName}" data-type="registration">${esc(copy.cta)} ${icon("arrowRight", 15)}</button>
      </div>`;
  } else if (popup.type === "sku") {
    card = `
      <div class="sheet-primary is-sku">
        <span class="sheet-primary__pill">${icon("calendar", 12)} ${esc(t("popup.skuBadge"))}</span>
        <h3>${esc(popup.sku.name)}</h3>
        <p>${esc(t("popup.skuKeeping"))}</p>
        <div class="sheet-primary__price">${esc(popup.sku.price)}<small>/ ${esc(popup.sku.period)}</small></div>
        <button type="button" class="sheet-primary__btn" data-action="${actionName}" data-type="sku">${esc(copy.cta)} ${icon("arrowRight", 15)}</button>
        <span class="sheet-primary__art" aria-hidden="true">${icon("calendar", 38)}</span>
      </div>`;
  } else if (popup.type === "download") {
    card = `
      <div class="sheet-primary is-download">
        <span class="sheet-primary__pill">${icon("smartphone", 12)} ${esc(t("popup.downloadBadge"))}</span>
        <h3>${esc(t("app.title"))}</h3>
        <p>${esc(t("popup.downloadBody"))}</p>
        <button type="button" class="sheet-primary__btn" data-action="${actionName}" data-type="download">${esc(copy.cta)} ${icon("arrowRight", 15)}</button>
        <span class="sheet-primary__art" aria-hidden="true">${icon("smartphone", 38)}</span>
      </div>`;
  } else {
    card = `
      <div class="sheet-primary is-kakao">
        <span class="sheet-primary__pill">${icon("message", 12)} ${esc(t("popup.kakaoBadge"))}</span>
        <h3>${esc(t("account.name"))}</h3>
        <p>${esc(t("popup.kakaoBody"))}</p>
        <button type="button" class="sheet-primary__btn" data-action="${actionName}" data-type="kakao">${esc(copy.cta)} ${icon("arrowRight", 15)}</button>
        <span class="sheet-primary__art sheet-primary__talk" aria-hidden="true">TALK</span>
      </div>`;
  }
  return `
    <button type="button" class="sheet-close" data-action="${preview ? "preview-close" : "close-overlay"}" aria-label="${esc(t("modal.close"))}">${icon("x", 16)}</button>
    <div class="sheet-head">
      <span class="sheet-kicker">${icon("message", 14)} ${esc(t(`popup.kicker.${popup.type}`))}</span>
      <h2 id="sheet-title">${esc(copy.title)}</h2>
      <p>${esc(copy.subtitle)}</p>
    </div>
    <div class="sheet-body">${card}</div>
    <button type="button" class="sheet-dismiss" data-action="${preview ? "preview-close" : "close-overlay"}">${esc(t("modal.dismiss"))}</button>
  `;
}

function renderAppDetail() {
  return `
    <button type="button" class="sheet-close" data-action="close-support" aria-label="${esc(t("modal.close"))}">${icon("x", 16)}</button>
    <div class="sheet-detail-top"><button type="button" class="sheet-back" data-action="modal-back">${icon("arrowLeft", 15)} ${esc(t("plan.back"))}</button></div>
    <div class="sheet-head"><span class="sheet-kicker">${icon("smartphone", 14)} ${esc(t("popup.kicker.download"))}</span><h2 id="sheet-title">${esc(t("app.title"))}</h2><p>${esc(t("app.desc"))}</p></div>
    <div class="sheet-detail">
      <div class="sheet-detail-card">
        <div class="qr-placeholder">${icon("qr", 68)}</div>
        <h3 style="text-align:center">${esc(t("app.qrTitle"))}</h3>
        <p style="text-align:center">${esc(t("app.qrDesc"))}</p>
        <div class="store-grid">
          <button type="button" class="store-btn" data-action="open-store" data-store="App Store">${icon("apple", 19)}<span><strong>${esc(t("app.ios"))}</strong><span>${esc(t("app.iosSub"))}</span></span></button>
          <button type="button" class="store-btn" data-action="open-store" data-store="Google Play">${icon("android", 19)}<span><strong>${esc(t("app.android"))}</strong><span>${esc(t("app.androidSub"))}</span></span></button>
        </div>
        <div class="detail-feedback">${esc(state.appFeedback)}</div>
      </div>
    </div>`;
}

function renderAccountDetail() {
  return `
    <button type="button" class="sheet-close" data-action="close-support" aria-label="${esc(t("modal.close"))}">${icon("x", 16)}</button>
    <div class="sheet-detail-top"><button type="button" class="sheet-back" data-action="modal-back">${icon("arrowLeft", 15)} ${esc(t("plan.back"))}</button></div>
    <div class="sheet-head"><span class="sheet-kicker">${icon("message", 14)} ${esc(t("popup.kicker.kakao"))}</span><h2 id="sheet-title">${esc(t("account.title"))}</h2><p>${esc(t("account.desc"))}</p></div>
    <div class="sheet-detail">
      <div class="sheet-detail-card">
        <div class="account-card"><span class="account-avatar">TALK</span><span><strong>${esc(t("account.name"))}</strong><span>${esc(t("account.handle"))}</span></span></div>
        <div class="qr-placeholder">${icon("qr", 68)}</div>
        <div class="store-grid">
          <button type="button" class="store-btn" data-action="open-account">${icon("externalLink", 19)}<span><strong>${esc(t("account.open"))}</strong><span>Kakao</span></span></button>
          <button type="button" class="store-btn" data-action="copy-account">${icon("copy", 19)}<span><strong>${esc(t("account.copy"))}</strong><span>${esc(t("account.name"))}</span></span></button>
        </div>
        <div class="detail-feedback">${esc(state.accountFeedback)}</div>
        <p class="field-hint" style="margin:9px 0 0;text-align:center">${esc(t("account.note"))}</p>
      </div>
    </div>`;
}

function renderLegalDetail(type) {
  return `
    <button type="button" class="sheet-close" data-action="close-support" aria-label="${esc(t("modal.close"))}">${icon("x", 16)}</button>
    <div class="sheet-head"><h2 id="sheet-title">${esc(t(`legal.${type}Title`))}</h2></div>
    <div class="legal-copy"><section><p>${esc(t(`legal.${type}Body`))}</p></section></div>
    <button type="button" class="lp-cta" data-action="close-support">${esc(t("plan.back"))}</button>
  `;
}

function renderOverlay() {
  if (!state.overlayOpen) return "";
  let inner = "";
  if (state.modalKind === "legal") inner = renderLegalDetail(state.modalView);
  else if (state.modalKind === "support") inner = state.modalView === "account" ? renderAccountDetail() : renderAppDetail();
  else if (state.modalView === "app") inner = renderAppDetail();
  else if (state.modalView === "account") inner = renderAccountDetail();
  else inner = renderPopupHome(activeConfig(), resolvePopup(activeConfig(), scenarioMeta()), false);
  if (!inner) return "";
  return `<div class="lp-overlay" data-backdrop="true"><section class="lp-sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title">${inner}</section></div>`;
}

function renderConsumer() {
  const meta = scenarioMeta();
  let page = "";
  if (meta.stage === "register") page = renderRegisterPage();
  else if (meta.stage === "plan") page = renderPlanPage();
  else if (meta.stage === "checkout") page = renderCheckoutPage();
  else if (meta.stage === "done") page = renderDonePage("acquisition");
  else page = renderDonePage("member");
  const stageClass = `lp-stage${state.device === "mobile" ? " is-mobile" : ""}${state.overlayOpen ? " is-overlay-open" : ""}`;
  return `<div class="${stageClass}" data-role="lp-stage"><div class="lp-shell">${page}${renderOverlay()}</div></div>`;
}

function previewMeta() {
  if (state.configPreviewScene === "registration") {
    return { meta: { stage: "register", suppressed: null }, selectedPlan: null, forcedType: null };
  }
  if (state.configPreviewScene === "sku") {
    return { meta: { stage: "plan", suppressed: null }, selectedPlan: "year", forcedType: null };
  }
  return {
    meta: { stage: "plan", suppressed: null },
    selectedPlan: null,
    forcedType: ["download", "kakao"].includes(state.configPreviewScene) ? state.configPreviewScene : null
  };
}

function renderPreviewPanel() {
  const config = state.draft;
  const preview = previewMeta();
  const popup = resolvePopup(config, preview.meta, preview.selectedPlan, preview.forcedType);
  let body = "";
  if (!config.enabled || !popup) {
    body = `
      <div class="preview-empty">
        <span class="preview-empty-icon">${icon("eye", 25)}</span>
        <strong>${esc(t("cfg.previewEmptyTitle"))}</strong>
        <p>${esc(t("cfg.previewEmptyDesc"))}</p>
      </div>`;
  } else if (state.previewHidden) {
    body = `
      <div class="preview-empty">
        <span class="preview-empty-icon">${icon("eye", 25)}</span>
        <strong>${esc(t("cfg.previewOff"))}</strong>
        <p>${esc(t("cfg.previewDesc"))}</p>
        <button type="button" class="admin-btn" data-action="preview-reopen">${icon("eye", 15)} ${esc(t("cfg.previewReopen"))}</button>
      </div>`;
  } else {
    const background = state.configPreviewScene === "registration"
      ? `<div class="preview-page-bg"><div class="preview-page-bg__hero"><div class="preview-page-bg__video"></div></div><div class="preview-page-bg__card"><div class="preview-bg-logo"></div><div class="preview-bg-line"></div><div class="preview-bg-line short"></div><div class="preview-bg-field"></div><div class="preview-bg-field"></div><div class="preview-bg-cta"></div></div></div>`
      : `<div class="preview-page-bg" style="padding:18px;background:linear-gradient(180deg,#fff7ed,#fff)"><div class="preview-bg-line" style="margin-top:20px"></div><div class="preview-bg-line short"></div><div class="preview-bg-field" style="height:48px;border-radius:13px;margin-top:18px"></div><div class="preview-bg-field" style="height:48px;border-radius:13px"></div><div class="preview-bg-cta" style="height:36px;margin-top:16px"></div></div>`;
    body = `
      <div class="preview-browser${state.device === "mobile" ? " is-mobile" : ""}">
        ${background}
        <div class="preview-overlay"><div class="preview-sheet">${renderPopupHome(config, popup, true)}</div></div>
      </div>`;
  }
  const status = config.enabled && popup ? t("cfg.previewStatus") : t("cfg.previewOff");
  return `
    <div class="preview-panel">
      <div class="preview-head">
        <div><strong>${esc(t("cfg.previewTitle"))}</strong><span>${esc(t("cfg.previewDesc"))}</span></div>
        <div style="display:flex;align-items:center;gap:7px">
          <span class="preview-status">${esc(status)}</span>
          <button type="button" class="admin-btn" data-action="open-c-end-preview">${icon("eye", 15)} ${esc(t("cfg.previewOpen"))}</button>
        </div>
      </div>
      <div style="padding:9px 12px;border-bottom:1px solid var(--admin-line)">
        <div class="scene-tabs" role="tablist" aria-label="${esc(t("cfg.previewTitle"))}">
          ${["registration", ...(state.accountPageType === "payment" ? ["sku"] : []), "download", "kakao"].map((id) => `<button type="button" class="scene-tab ${state.configPreviewScene === id ? "active" : ""}" data-action="select-preview-scene" data-value="${id}" role="tab" aria-selected="${state.configPreviewScene === id}">${esc(t(`cfg.preview.${id}`))}</button>`).join("")}
        </div>
      </div>
      <div class="preview-canvas">${body}</div>
    </div>`;
}

function copyFormHtml(group) {
  const copy = copyFor(state.draft, group);
  return `
    <div class="form-grid">
      <div class="field full"><label for="${group}-title">${esc(t("cfg.copy.title"))}</label><input id="${group}-title" data-copy-group="${group}" data-copy-field="title" type="text" value="${esc(copy.title)}"></div>
      <div class="field full"><label for="${group}-subtitle">${esc(t("cfg.copy.subtitle"))}</label><textarea id="${group}-subtitle" data-copy-group="${group}" data-copy-field="subtitle">${esc(copy.subtitle)}</textarea></div>
      <div class="field"><label for="${group}-cta">${esc(t("cfg.copy.cta"))}</label><input id="${group}-cta" data-copy-group="${group}" data-copy-field="cta" type="text" value="${esc(copy.cta)}"></div>
    </div>`;
}

function renderConfigLegacy() {
  const config = state.draft;
  const bothPopupsEnabled = config.download.enabled && config.kakao.enabled;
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
                <div><h2>${esc(t("cfg.lpName"))}</h2></div>
                <div class="lp-meta">
                  <span class="meta-chip"><strong>${esc(t("cfg.template"))}</strong> ${esc(t("cfg.templateValue"))}</span>
                  <span class="meta-chip"><strong>${esc(t("cfg.lpId"))}</strong> LP-5KSUF2A2GL</span>
                  <span class="meta-chip"><strong>${esc(t("cfg.pageType"))}</strong> ${esc(t("cfg.pageTypeValue"))}</span>
                </div>
              </div>
              <div class="lp-meta">
                <span class="meta-chip"><strong>${esc(t("cfg.lpName"))}</strong> ${esc(t("cfg.lpNameValue"))}</span>
                <span class="meta-chip"><strong>${esc(t("cfg.businessLine"))}</strong> ${esc(t("cfg.businessValue"))}</span>
                <span class="meta-chip"><strong>${esc(t("cfg.channel"))}</strong> ${esc(t("cfg.channelValue"))}</span>
                <span class="meta-chip"><strong>${esc(t("cfg.linkedSkus"))}</strong> ${esc(LP_ASSOCIATED_SKUS.map((id) => t(`plan.${id}.name`)).join(state.lang === "zh" ? "、" : ", "))}</span>
              </div>
            </section>

            <section class="config-card">
              <div class="switch-line">
                <div class="switch-copy"><strong>${esc(t("cfg.masterTitle"))}</strong><span>${esc(t("cfg.masterDesc"))}</span></div>
                <button type="button" class="switch${config.enabled ? " on" : ""}" data-action="toggle-master" role="switch" aria-checked="${config.enabled}" aria-label="${esc(t("cfg.masterTitle"))}"></button>
              </div>
            </section>

            <section class="config-card">
              <div class="config-card-head">
                <div><h2>${esc(t("cfg.registrationTitle"))}</h2><p>${esc(t("cfg.registrationDesc"))}</p></div>
                <button type="button" class="switch${config.registration.enabled ? " on" : ""}" data-action="toggle-registration" role="switch" aria-checked="${config.registration.enabled}" aria-label="${esc(t("cfg.registrationTitle"))}"></button>
              </div>
              ${copyFormHtml("registration")}
              <span class="meta-chip" style="margin-top:10px">${esc(t("cfg.currentLangHint", { lang: t(state.lang === "zh" ? "common.zh" : "common.en") }))}</span>
            </section>

            <section class="config-card">
              <div class="config-card-head">
                <div><h2>${esc(t("cfg.skuTitle"))}</h2><p>${esc(t("cfg.skuDesc"))}</p></div>
                <button type="button" class="switch${config.skuReminder.enabled ? " on" : ""}" data-action="toggle-sku-reminder" role="switch" aria-checked="${config.skuReminder.enabled}" aria-label="${esc(t("cfg.skuTitle"))}"></button>
              </div>
              <div class="rule-list">
                <div class="rule-item">${icon("shield", 14)}<span>${esc(t("cfg.linkedSkus"))}：${esc(LP_ASSOCIATED_SKUS.map((id) => t(`plan.${id}.name`)).join(state.lang === "zh" ? "、" : ", "))}。${esc(t("cfg.skuDesc"))}</span></div>
              </div>
              ${copyFormHtml("skuReminder")}
            </section>

            ${bothPopupsEnabled ? `
              <section class="config-card">
                <div class="config-card-head"><div><h2>${esc(t("cfg.priorityTitle"))}</h2><p>${esc(t("cfg.priorityDesc"))}</p></div></div>
                <div class="field">
                  <label for="other-priority">${esc(t("cfg.priorityTitle"))}</label>
                  <select id="other-priority" data-role="other-priority" class="action-select" style="max-width:100%;min-height:36px">
                    <option value="download" ${config.otherPopupPriority === "download" ? "selected" : ""}>${esc(t("cfg.priority.download"))}</option>
                    <option value="kakao" ${config.otherPopupPriority === "kakao" ? "selected" : ""}>${esc(t("cfg.priority.kakao"))}</option>
                  </select>
                </div>
              </section>` : ""}

            <section class="config-card">
              <div class="config-card-head">
                <div><h2>${esc(t("cfg.downloadTitle"))}</h2><p>${esc(t("cfg.downloadDesc"))}</p></div>
                <button type="button" class="switch${config.download.enabled ? " on" : ""}" data-action="toggle-download" role="switch" aria-checked="${config.download.enabled}" aria-label="${esc(t("cfg.downloadTitle"))}"></button>
              </div>
              ${copyFormHtml("download")}
            </section>

            <section class="config-card">
              <div class="config-card-head">
                <div><h2>${esc(t("cfg.kakaoTitle"))}</h2><p>${esc(t("cfg.kakaoDesc"))}</p></div>
                <button type="button" class="switch${config.kakao.enabled ? " on" : ""}" data-action="toggle-kakao" role="switch" aria-checked="${config.kakao.enabled}" aria-label="${esc(t("cfg.kakaoTitle"))}"></button>
              </div>
              ${copyFormHtml("kakao")}
            </section>
          </div>

          <div class="preview-column"><div id="config-preview-panel">${renderPreviewPanel()}</div></div>
        </div>
      </div>
    </div>
  `;
}

function renderLpListPage() {
  const rows = [
    { name: t("cfg.lpNameValue"), type: t("cfg.pageTypePayment"), channel: t("cfg.channelValue"), skin: t("cfg.templateValue") },
    { name: "Dino Max · 获客页", type: t("cfg.pageTypeAcquisition"), channel: "KR-META-82A1", skin: "KR_SKIN_A" }
  ];
  return `
    <div class="lp-admin-list-page">
      <div class="lp-admin-list-head">
        <div><div class="breadcrumb">${esc(t("cfg.breadcrumb"))}</div><h1>${esc(t("cfg.listTitle"))}</h1></div>
        <button type="button" class="admin-btn primary" data-action="open-account-modal">${icon("save", 15)} ${esc(t("cfg.addLanding"))}</button>
      </div>
      <div class="lp-admin-table">
        <div class="lp-admin-table-head"><span>${esc(t("cfg.lpName"))}</span><span>${esc(t("cfg.pageType"))}</span><span>${esc(t("cfg.channel"))}</span><span>${esc(t("cfg.skin"))}</span><span></span></div>
        ${rows.map((row) => `<div class="lp-admin-table-row"><strong>${esc(row.name)}</strong><span>${esc(row.type)}</span><span>${esc(row.channel)}</span><span>${esc(row.skin)}</span><button type="button" class="admin-btn" data-action="open-account-modal">${esc(t("cfg.editLanding"))}</button></div>`).join("")}
      </div>
    </div>`;
}

function renderConfig() {
  if (!state.accountModalOpen) return renderLpListPage();
  const config = state.draft;
  const bothPopupsEnabled = config.download.enabled && config.kakao.enabled;
  const isPayment = state.accountPageType === "payment";
  const enabledItems = [];
  if (config.registration.enabled) enabledItems.push(t("cfg.registrationTitle"));
  if (isPayment && config.skuReminder.enabled) enabledItems.push(t("cfg.skuTitle"));
  if (config.download.enabled) enabledItems.push(t("cfg.downloadTitle"));
  if (config.kakao.enabled) enabledItems.push(t("cfg.kakaoTitle"));
  const summary = config.enabled && enabledItems.length
    ? t("cfg.retentionSummaryOn", { count: enabledItems.length, items: enabledItems.join(state.lang === "zh" ? "、" : ", ") })
    : t("cfg.retentionSummaryOff");
  const skuOptions = LP_ASSOCIATED_SKUS.map((id) =>
    `<option value="${id}" ${config.skuReminder.skuId === id ? "selected" : ""}>${esc(t(`plan.${id}.name`))} · ${esc(t(`plan.${id}.price`))} / ${esc(t(`plan.${id}.period`))}</option>`
  ).join("");

  const retentionCards = `
    <div class="config-card">
      <div class="switch-line">
        <div class="switch-copy"><strong>${esc(t("cfg.masterTitle"))}</strong><span>${esc(t("cfg.masterDesc"))}</span></div>
        <button type="button" class="switch${config.enabled ? " on" : ""}" data-action="toggle-master" role="switch" aria-checked="${config.enabled}" aria-label="${esc(t("cfg.masterTitle"))}"></button>
      </div>
    </div>
    <div class="config-card">
      <div class="config-card-head"><div><h2>${esc(t("cfg.registrationTitle"))}</h2><p>${esc(t("cfg.registrationDesc"))}</p></div><button type="button" class="switch${config.registration.enabled ? " on" : ""}" data-action="toggle-registration" role="switch" aria-checked="${config.registration.enabled}" aria-label="${esc(t("cfg.registrationTitle"))}"></button></div>
      ${copyFormHtml("registration")}
    </div>
    ${isPayment ? `
      <div class="config-card">
        <div class="config-card-head"><div><h2>${esc(t("cfg.skuTitle"))}</h2><p>${esc(t("cfg.skuDesc"))}</p></div><button type="button" class="switch${config.skuReminder.enabled ? " on" : ""}" data-action="toggle-sku-reminder" role="switch" aria-checked="${config.skuReminder.enabled}" aria-label="${esc(t("cfg.skuTitle"))}"></button></div>
        <div class="field">
          <label for="sku-reminder-select">${esc(t("cfg.skuReminderSelect"))}</label>
          <select id="sku-reminder-select" class="action-select" data-role="config-sku-reminder" style="max-width:100%;min-height:36px">${skuOptions}</select>
          <span class="field-hint">${esc(t("cfg.skuReminderHint"))}</span>
        </div>
        <div style="height:12px"></div>
        ${copyFormHtml("skuReminder")}
      </div>` : ""}
    ${bothPopupsEnabled ? `
      <div class="config-card">
        <div class="config-card-head"><div><h2>${esc(t("cfg.priorityTitle"))}</h2><p>${esc(t("cfg.priorityDesc"))}</p></div></div>
        <div class="field"><label for="other-priority">${esc(t("cfg.priorityTitle"))}</label><select id="other-priority" data-role="other-priority" class="action-select" style="max-width:100%;min-height:36px"><option value="download" ${config.otherPopupPriority === "download" ? "selected" : ""}>${esc(t("cfg.priority.download"))}</option><option value="kakao" ${config.otherPopupPriority === "kakao" ? "selected" : ""}>${esc(t("cfg.priority.kakao"))}</option></select></div>
      </div>` : ""}
    <div class="config-card">
      <div class="config-card-head"><div><h2>${esc(t("cfg.downloadTitle"))}</h2><p>${esc(t("cfg.downloadDesc"))}</p></div><button type="button" class="switch${config.download.enabled ? " on" : ""}" data-action="toggle-download" role="switch" aria-checked="${config.download.enabled}" aria-label="${esc(t("cfg.downloadTitle"))}"></button></div>
      ${copyFormHtml("download")}
    </div>
    <div class="config-card">
      <div class="config-card-head"><div><h2>${esc(t("cfg.kakaoTitle"))}</h2><p>${esc(t("cfg.kakaoDesc"))}</p></div><button type="button" class="switch${config.kakao.enabled ? " on" : ""}" data-action="toggle-kakao" role="switch" aria-checked="${config.kakao.enabled}" aria-label="${esc(t("cfg.kakaoTitle"))}"></button></div>
      ${copyFormHtml("kakao")}
    </div>`;

  return `
    <div class="lp-edit-stage">
      <section class="lp-edit-dialog" role="dialog" aria-modal="true" aria-labelledby="lp-edit-title">
        <div class="lp-edit-head">
          <div>
            <div class="breadcrumb">${esc(t("cfg.breadcrumb"))}</div>
            <h1 id="lp-edit-title">${esc(t("cfg.editLanding"))}</h1>
            <p>${esc(t("cfg.editSubtitle"))}</p>
          </div>
          <button type="button" class="sheet-close" style="position:static" data-action="close-account-modal" aria-label="${esc(t("cfg.close"))}">${icon("x", 16)}</button>
        </div>

        <div class="lp-edit-body">
          <section class="lp-existing-section">
            <div class="lp-section-head"><div><h2>${esc(t("cfg.basicSection"))}</h2><p>${esc(t("cfg.basicHint"))}</p></div><span class="meta-chip">LP-5KSUF2A2GL</span></div>
            <div class="lp-edit-grid">
              <div class="lp-edit-field"><label>${esc(t("cfg.lpName"))}</label><input disabled value="${esc(t("cfg.lpNameValue"))}"></div>
              <div class="lp-edit-field"><label>${esc(t("cfg.businessLine"))}</label><input disabled value="${esc(t("cfg.businessValue"))}"></div>
              <div class="lp-edit-field"><label>${esc(t("cfg.channelType"))}</label><input disabled value="${esc(t("cfg.channelTypeValue"))}"></div>
              <div class="lp-edit-field"><label>${esc(t("cfg.channel"))}</label><input disabled value="${esc(t("cfg.channelValue"))}"></div>
              <div class="lp-edit-field"><label>${esc(t("cfg.pageType"))}</label><select data-role="account-page-type"><option value="payment" ${isPayment ? "selected" : ""}>${esc(t("cfg.pageTypePayment"))}</option><option value="acquisition" ${!isPayment ? "selected" : ""}>${esc(t("cfg.pageTypeAcquisition"))}</option></select></div>
              <div class="lp-edit-field"><label>${esc(t("cfg.skin"))}</label><input disabled value="${esc(t("cfg.skinValue"))}"></div>
              <div class="lp-edit-field"><label>${esc(t("cfg.skuConfig"))}</label><input disabled value="${esc(t("cfg.skuConfigValue"))}"></div>
              <div class="lp-edit-field"><label>${esc(t("cfg.discountConfig"))}</label><input disabled value="${esc(t("cfg.discountValue"))}"></div>
            </div>
            <p class="field-hint" style="margin:10px 0 0">${esc(t("cfg.pageTypeHint"))}</p>
          </section>

          <section class="lp-retention-section">
            <button type="button" class="lp-retention-toggle" data-action="toggle-retention-section" aria-expanded="${state.retentionExpanded}">
              <span class="lp-retention-icon">${icon(state.retentionExpanded ? "chevronUp" : "chevronDown", 17)}</span>
              <span><strong>${esc(t("cfg.retentionSection"))}</strong><small>${esc(summary)}</small></span>
              <span class="meta-chip">${esc(t(state.retentionExpanded ? "cfg.collapse" : "cfg.expand"))}</span>
            </button>
            ${state.retentionExpanded ? `<div class="lp-retention-body"><div class="config-column">${retentionCards}</div><div class="preview-column"><div id="config-preview-panel">${renderPreviewPanel()}</div></div></div>` : ""}
          </section>
        </div>

        <div class="lp-modal-footer">
          <button type="button" class="admin-btn ghost" data-action="restore-default">${icon("reset", 15)} ${esc(t("cfg.resetDefault"))}</button>
          <div style="display:flex;gap:8px"><button type="button" class="admin-btn" data-action="close-account-modal">${esc(t("cfg.cancel"))}</button><button type="button" class="admin-btn primary" data-action="save-config">${icon("save", 15)} ${esc(t("cfg.saveChanges"))}</button></div>
        </div>
      </section>
    </div>`;
}

function render() {
  renderSurfaceBar();
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.getElementById("app").innerHTML = state.tab === "consumer" ? renderConsumer() : renderConfig();
}

function updateConfigPreview() {
  const node = document.getElementById("config-preview-panel");
  if (node) node.innerHTML = renderPreviewPanel();
}

function resetRuntime(showMessage = false) {
  state.overlayOpen = false;
  state.modalKind = "retention";
  state.modalView = "home";
  state.dismissed = false;
  state.engaged = scenarioMeta().stage === "plan";
  state.seenRegister = false;
  state.phone = "";
  state.code = "";
  state.codeSent = false;
  state.requiredTerms = true;
  state.optionalTerms = false;
  state.formError = "";
  state.videoPlaying = false;
  state.selectedPlan = state.scenario === "pay_sku" || state.scenario === "pay_checkout" ? "year" : null;
  state.appFeedback = "";
  state.accountFeedback = "";
  state.forcedPopupType = null;
  state.previewHidden = false;
  if (showMessage) showToast(t("toast.resetted"));
}

function focusFirstMissing() {
  const phone = state.phone.replace(/\D/g, "");
  const code = state.code.replace(/\D/g, "");
  const id = phone.length < 8 ? "lp-phone" : !state.codeSent || code.length < 4 ? "lp-code" : !state.requiredTerms ? "lp-required" : null;
  if (id) document.getElementById(id)?.focus();
}

function triggerExit() {
  const meta = scenarioMeta();
  if (meta.suppressed === "acq_done") return showToast(t("toast.suppressedAcqDone"));
  if (meta.suppressed === "checkout") return showToast(t("toast.suppressedCheckout"));
  if (meta.suppressed === "member") return showToast(t("toast.suppressedMember"));
  const config = activeConfig();
  if (!config.enabled) return showToast(t("toast.disabled"));
  const popup = resolvePopup(config, meta);
  if (!popup) return showToast(t("toast.noConfig"));
  state.overlayOpen = true;
  state.modalKind = "retention";
  state.modalView = "home";
  state.dismissed = false;
  render();
}

function finishRegistration() {
  if (state.scenario === "acq_register") state.scenario = "acq_done";
  else if (state.scenario === "pay_register") state.scenario = "pay_plan";
  else return;
  resetRuntime(false);
  render();
  showToast(t("lp.loginSuccess"));
}

function openDraftPreview(actionType = null) {
  state.previewDraft = true;
  state.tab = "consumer";
  if (state.configPreviewScene === "registration") state.scenario = "pay_register";
  else if (state.configPreviewScene === "sku") state.scenario = "pay_sku";
  else state.scenario = "pay_plan";
  resetRuntime(false);
  if (state.configPreviewScene === "sku") state.selectedPlan = state.draft.skuReminder.skuId || "year";
  if (["download", "kakao"].includes(state.configPreviewScene)) {
    state.selectedPlan = null;
    state.forcedPopupType = state.configPreviewScene;
  } else {
    state.forcedPopupType = null;
  }
  render();
  if (actionType) {
    if (actionType === "registration") {
      state.overlayOpen = false;
      render();
      setTimeout(focusFirstMissing, 0);
    } else if (actionType === "sku") {
      state.scenario = "pay_checkout";
      state.selectedPlan = state.draft.skuReminder.skuId || state.selectedPlan || "year";
      state.overlayOpen = false;
      render();
    } else {
      state.overlayOpen = true;
      state.modalKind = "retention";
      state.modalView = actionType === "download" ? "app" : "account";
      render();
    }
  } else {
    const popup = resolvePopup(state.draft, scenarioMeta(), state.selectedPlan);
    state.overlayOpen = Boolean(popup);
    render();
  }
}

function validateCopy(group) {
  const source = state.draft[group].copy;
  for (const lang of ["zh", "en"]) {
    const copy = source[lang];
    if (!copy.title.trim() || !copy.subtitle.trim() || !copy.cta.trim()) return false;
  }
  return true;
}

function validateDraft() {
  const config = state.draft;
  if (!config.enabled) return true;
  if (config.registration.enabled && !validateCopy("registration")) return false;
  if (state.accountPageType === "payment" && config.skuReminder.enabled) {
    if (!LP_ASSOCIATED_SKUS.includes(config.skuReminder.skuId)) return false;
    if (!validateCopy("skuReminder")) return false;
  }
  if (config.download.enabled && !validateCopy("download")) return false;
  if (config.kakao.enabled && !validateCopy("kakao")) return false;
  return true;
}

document.addEventListener("click", (event) => {
  if (event.target.matches && event.target.matches(".lp-overlay[data-backdrop]")) {
    if (state.modalKind === "retention") state.dismissed = true;
    state.overlayOpen = false;
    state.modalKind = "retention";
    state.modalView = "home";
    render();
    return;
  }
  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.action;
  if (!action) return;

  if (action === "switch-tab") {
    state.tab = button.dataset.value;
    state.overlayOpen = false;
    if (state.tab === "consumer") state.previewDraft = false;
    if (state.tab === "config") {
      state.draft = deepClone(state.config);
      state.configPreviewScene = "registration";
      state.previewHidden = false;
      state.accountModalOpen = true;
      state.accountPageType = ["acq_register", "acq_done"].includes(state.scenario) ? "acquisition" : "payment";
      state.retentionExpanded = true;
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
  if (action === "trigger-exit") return triggerExit();
  if (action === "reset-preview") {
    if (state.tab === "config") state.draft = deepClone(state.config);
    else {
      state.previewDraft = false;
      const current = state.scenario;
      resetRuntime(false);
      state.scenario = current;
      state.selectedPlan = current === "pay_sku" || current === "pay_checkout" ? "year" : null;
    }
    render();
    showToast(t("toast.resetted"));
    return;
  }
  if (action === "play-video") {
    state.videoPlaying = true;
    render();
    return;
  }
  if (action === "send-code") {
    if (state.phone.replace(/\D/g, "").length < 8) {
      state.formError = t("lp.errCodeSend");
      render();
      setTimeout(() => document.getElementById("lp-phone")?.focus(), 0);
      return;
    }
    state.codeSent = true;
    state.formError = "";
    render();
    showToast(t("toast.codeSent"));
    return;
  }
  if (action === "register-submit") {
    const phone = state.phone.replace(/\D/g, "");
    const code = state.code.replace(/\D/g, "");
    if (phone.length < 8) state.formError = t("lp.errPhone");
    else if (!state.codeSent || code.length < 4) state.formError = t("lp.errCode");
    else if (!state.requiredTerms) state.formError = t("lp.errTerms");
    else state.formError = "";
    if (state.formError) {
      render();
      setTimeout(focusFirstMissing, 0);
      return;
    }
    finishRegistration();
    return;
  }
  if (action === "kakao-login") return finishRegistration();
  if (action === "open-legal") {
    state.overlayOpen = true;
    state.modalKind = "legal";
    state.modalView = button.dataset.legal;
    render();
    return;
  }
  if (action === "close-support") {
    state.overlayOpen = false;
    state.modalKind = "retention";
    state.modalView = "home";
    render();
    return;
  }
  if (action === "close-overlay") {
    if (state.modalKind === "retention") state.dismissed = true;
    state.overlayOpen = false;
    state.modalKind = "retention";
    state.modalView = "home";
    render();
    return;
  }
  if (action === "modal-back") {
    state.modalView = "home";
    state.modalKind = "retention";
    render();
    return;
  }
  if (action === "retention-action") {
    const type = button.dataset.type;
    if (type === "registration") {
      state.overlayOpen = false;
      state.modalView = "home";
      render();
      setTimeout(focusFirstMissing, 0);
    } else if (type === "sku") {
      state.overlayOpen = false;
      state.scenario = "pay_checkout";
      state.selectedPlan = activeConfig().skuReminder.skuId || "year";
      render();
    } else if (type === "download") {
      state.modalView = "app";
      render();
    } else {
      state.modalView = "account";
      render();
    }
    return;
  }
  if (action === "open-store") {
    state.appFeedback = t("app.opening", { store: button.dataset.store || t("app.ios") });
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
  if (action === "select-plan") {
    state.selectedPlan = LP_ASSOCIATED_SKUS.includes(button.dataset.plan) ? button.dataset.plan : "year";
    if (state.scenario === "pay_plan") state.scenario = "pay_sku";
    render();
    return;
  }
  if (action === "plan-continue") {
    if (!selectedSkuIsValid()) {
      showToast(t("toast.noConfig"), "error");
      return;
    }
    state.scenario = "pay_checkout";
    state.overlayOpen = false;
    render();
    return;
  }
  if (action === "back-plans") {
    state.scenario = "pay_sku";
    state.overlayOpen = false;
    render();
    return;
  }
  if (action === "pay-now") {
    state.scenario = "member";
    state.overlayOpen = false;
    render();
    return;
  }
  if (action === "done-download") {
    state.overlayOpen = true;
    state.modalKind = "support";
    state.modalView = "app";
    state.appFeedback = "";
    render();
    return;
  }
  if (action === "toggle-master") {
    state.draft.enabled = !state.draft.enabled;
    state.previewHidden = false;
    render();
    return;
  }
  if (action === "toggle-registration") {
    state.draft.registration.enabled = !state.draft.registration.enabled;
    state.previewHidden = false;
    render();
    return;
  }
  if (action === "toggle-sku-reminder") {
    state.draft.skuReminder.enabled = !state.draft.skuReminder.enabled;
    state.previewHidden = false;
    render();
    return;
  }
  if (action === "toggle-download") {
    state.draft.download.enabled = !state.draft.download.enabled;
    state.previewHidden = false;
    render();
    return;
  }
  if (action === "toggle-kakao") {
    state.draft.kakao.enabled = !state.draft.kakao.enabled;
    state.previewHidden = false;
    render();
    return;
  }
  if (action === "select-preview-scene") {
    state.configPreviewScene = button.dataset.value;
    state.previewHidden = false;
    render();
    return;
  }
  if (action === "open-account-modal") {
    state.draft = deepClone(state.config);
    state.accountModalOpen = true;
    state.retentionExpanded = true;
    state.previewHidden = false;
    render();
    return;
  }
  if (action === "close-account-modal") {
    state.draft = deepClone(state.config);
    state.accountModalOpen = false;
    render();
    return;
  }
  if (action === "toggle-retention-section") {
    state.retentionExpanded = !state.retentionExpanded;
    render();
    return;
  }
  if (action === "restore-default") {
    state.draft = deepClone(DEFAULT_CONFIG);
    state.draft.enabled = false;
    state.configPreviewScene = "registration";
    state.previewHidden = false;
    state.retentionExpanded = true;
    render();
    showToast(t("toast.restored"));
    return;
  }
  if (action === "save-config") {
    if (!validateDraft()) {
      showToast(t("toast.saveError"), "error");
      return;
    }
    state.config = deepClone(state.draft);
    state.previewDraft = false;
    state.accountModalOpen = false;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.config));
    showToast(t("toast.saved"));
    render();
    return;
  }
  if (action === "open-c-end-preview") return openDraftPreview(null);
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
  if (action === "preview-action") return openDraftPreview(button.dataset.type);
});

document.addEventListener("input", (event) => {
  const el = event.target;
  if (el.dataset.copyField && el.dataset.copyGroup) {
    const group = el.dataset.copyGroup;
    const target = state.draft[group].copy[state.lang];
    if (Object.prototype.hasOwnProperty.call(target, el.dataset.copyField)) {
      target[el.dataset.copyField] = el.value;
      updateConfigPreview();
    }
    return;
  }
  if (el.dataset.input === "phone") {
    state.phone = el.value;
    state.formError = "";
    state.engaged = true;
    state.seenRegister = true;
    const ready = state.phone.replace(/\D/g, "").length >= 8;
    const btn = el.closest(".register-card")?.querySelector(".code-btn");
    if (btn && !state.codeSent) btn.classList.toggle("is-ready", ready);
  } else if (el.dataset.input === "code") {
    state.code = el.value;
    state.formError = "";
  } else if (el.dataset.input === "required-terms") {
    state.requiredTerms = el.checked;
  } else if (el.dataset.input === "optional-terms") {
    state.optionalTerms = el.checked;
  }
});

document.addEventListener("change", (event) => {
  const el = event.target;
  if (el.matches && el.matches('select[data-role="scenario"]')) {
    state.scenario = el.value;
    state.previewDraft = false;
    resetRuntime(false);
    render();
    return;
  }
  if (el.matches && el.matches('select[data-role="other-priority"]')) {
    state.draft.otherPopupPriority = el.value === "download" ? "download" : "kakao";
    state.previewHidden = false;
    render();
    return;
  }
  if (el.matches && el.matches('select[data-role="account-page-type"]')) {
    state.accountPageType = el.value === "acquisition" ? "acquisition" : "payment";
    if (state.accountPageType === "acquisition" && state.configPreviewScene === "sku") {
      state.configPreviewScene = "registration";
    }
    render();
    return;
  }
  if (el.matches && el.matches('select[data-role="config-sku-reminder"]')) {
    state.draft.skuReminder.skuId = LP_ASSOCIATED_SKUS.includes(el.value) ? el.value : state.draft.skuReminder.skuId;
    state.previewHidden = false;
    render();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !state.overlayOpen) return;
  if (state.modalKind === "retention" && state.modalView === "home") state.dismissed = true;
  state.overlayOpen = false;
  state.modalKind = "retention";
  state.modalView = "home";
  render();
});

document.addEventListener("mouseout", (event) => {
  if (event.relatedTarget) return;
  if (state.tab !== "consumer" || state.overlayOpen || state.dismissed) return;
  const meta = scenarioMeta();
  if (meta.suppressed) return;
  if (meta.stage === "register" && !state.engaged) return;
  if (meta.stage !== "register" && meta.stage !== "plan") return;
  triggerExit();
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 120 && state.tab === "consumer") state.engaged = true;
}, { passive: true });

resetRuntime(false);
render();
