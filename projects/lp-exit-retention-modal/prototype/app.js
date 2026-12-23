const STORAGE_KEY = "lp-exit-retention-config-v2";
const LANG_KEY = "lp-exit-retention-lang-v2";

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
    "scenario.acq_register": "获客型 · 注册页",
    "scenario.acq_done": "获客型 · 注册完成",
    "scenario.pay_register": "支付型 · 注册页",
    "scenario.pay_plan": "支付型 · 选套餐",
    "scenario.pay_checkout": "支付型 · 结算页",
    "scenario.member": "已支付会员",
    "device.desktop": "桌面",
    "device.mobile": "手机",
    "action.trigger": "触发离场",
    "action.reset": "重置",
    "status.shown": "弹窗已展示",
    "status.eligible": "可展示",
    "status.closed": "本会话已关闭",
    "status.disabled": "离场挽留未启用",
    "status.sceneDisabled": "当前场景未启用",
    "status.noActions": "无可用动作",
    "status.previewDraft": "当前使用草稿预览",
    "status.acqDone": "已抑制：注册完成",
    "status.payCheckout": "已抑制：支付流程",
    "status.member": "已抑制：已支付会员",
    "toast.suppressedAcqDone": "注册完成后不展示离场弹窗",
    "toast.suppressedCheckout": "结算与支付过程中不展示离场弹窗",
    "toast.suppressedMember": "已支付会员不展示离场弹窗",
    "toast.disabled": "离场挽留未启用",
    "toast.sceneDisabled": "当前场景未启用",
    "toast.noActions": "当前没有可用动作，不展示弹窗",
    "toast.resetted": "预览状态已重置",
    "toast.saved": "离场挽留配置已保存",
    "toast.restored": "已恢复默认配置，保存后生效",
    "toast.saveError": "请补全已启用场景的标题、说明和已展示动作文案",
    "toast.codeRequired": "请先输入正确的手机号",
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
    "lp.payDoneTitle": "注册完成，查看学习方案",
    "lp.payDoneBody": "账号已经创建成功，正在继续进入当前渠道的套餐选择。",
    "lp.downloadApp": "下载 Dino AI App",
    "lp.loginSuccess": "注册成功",

    "plan.title": "选择适合的学习方案",
    "plan.subtitle": "注册已完成，套餐价格与优惠以当前渠道实时报价为准。",
    "plan.benefit1": "716 节英语课程内容",
    "plan.benefit2": "每天和 AI 进行英语对话",
    "plan.benefit3": "学习进度与测评报告",
    "plan.benefit4": "自由选择想学的内容",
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
    "checkout.subtitle": "进入现有支付流程，支付方式与订单状态保持不变。",
    "checkout.product": "学习方案",
    "checkout.duration": "学习周期",
    "checkout.currency": "结算币种",
    "checkout.source": "来源信息",
    "checkout.sourceValue": "已保留当前渠道与落地页",
    "checkout.total": "应付金额",
    "checkout.pay": "确认支付",
    "checkout.note": "选择支付方式并完成支付；支付结果以现有订单与权益服务为准。",
    "checkout.back": "返回套餐",
    "checkout.weeklyName": "体验周包",
    "checkout.weeklyPeriod": "7 天",
    "checkout.krw": "KRW",
    "member.title": "支付成功",
    "member.body": "学习权益已由现有订单与会员服务开通。",
    "member.button": "下载 Dino AI App",

    "modal.kicker.acq_register": "还差一步完成注册",
    "modal.kicker.pay_register": "注册后继续查看方案",
    "modal.kicker.pay_plan": "先看看更轻的选择",
    "modal.close": "关闭弹窗",
    "modal.dismiss": "暂时不用，返回页面",
    "modal.primaryBadge.resume": "继续当前流程",
    "modal.primaryBadge.sku": "更轻的开始",
    "modal.primaryBadge.app": "随时继续学",
    "modal.primaryBadge.account": "低门槛保留联系",
    "modal.resumeKeeping": "已填写的手机号和条款状态会保留",
    "action.resume.name": "继续注册",
    "action.resume.desc": "回到注册卡，继续完成手机号和验证码",
    "action.sku.name": "周包 SKU",
    "action.app.name": "下载 Dino AI App",
    "action.account.name": "加 Kakao 官方账号",
    "sku.week.name": "体验周包",
    "sku.twoWeek.name": "双周体验包",
    "sku.days": "{days} 天",
    "modal.passTop": "WEEK PASS",
    "modal.passFoot": "Dino AI 轻量体验",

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

    "cfg.breadcrumb": "营销中心 / 落地页管理 / 离场挽留",
    "cfg.title": "离场挽留配置",
    "cfg.subtitle": "按页面阶段配置动作、周包 SKU 和多语言文案；页面本身继续使用现有落地页皮肤。",
    "cfg.preview": "预览",
    "cfg.resetDefault": "恢复默认",
    "cfg.save": "保存",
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
    "cfg.masterTitle": "离场挽留",
    "cfg.masterDesc": "关闭后保留现有动作和文案，但 C 端不会展示。",
    "cfg.scenes": "场景配置",
    "cfg.scene.enabled": "启用“{name}”场景",
    "cfg.scene.enabledDesc": "只影响当前场景，动作和文案继续保留。",
    "cfg.scene.acq_register": "获客注册",
    "cfg.scene.pay_register": "支付注册",
    "cfg.scene.pay_plan": "支付选套餐",
    "cfg.triggerTitle": "平台触发规则",
    "cfg.triggerDesc": "阈值由平台统一控制，配置页只选择启用场景和动作。",
    "cfg.rule.acq1": "获客型注册卡展示中，停留约 15 秒并已看到注册区或与字段交互。",
    "cfg.rule.acq2": "输入框聚焦或手机键盘打开时，第一次返回只收起键盘；再次离开才判断。",
    "cfg.rule.payReg1": "支付型注册卡展示中，停留约 15 秒且注册尚未完成。",
    "cfg.rule.payReg2": "不因输入空闲触发；注册成功并跳转套餐后立即取消注册场景弹窗。",
    "cfg.rule.plan1": "注册完成后的选套餐页，套餐列表和报价已就绪并停留约 15 秒。",
    "cfg.rule.plan2": "出现离场意图，或选过套餐后约 25 秒无操作；进入结算立即抑制。",
    "cfg.rule.suppress": "已注册完成、结算中、已支付、有效会员或会员未知时不展示。",
    "cfg.rule.cooldown": "同一会话最多一次；关闭后冷却 7 天；移动端只拦第一次返回。",
    "cfg.actionsTitle": "动作顺序",
    "cfg.actionsDesc": "首个可用动作为主推荐，后续最多两个为次级动作；不适用于当前场景的动作不可配置。",
    "cfg.action.resume": "继续注册",
    "cfg.action.resumeDesc": "关闭弹窗并聚焦注册卡首个未完成字段",
    "cfg.action.sku": "周包 SKU",
    "cfg.action.skuDesc": "仅支付选套餐场景可用，价格来自渠道 SKU 列表",
    "cfg.action.app": "下载 App",
    "cfg.action.appDesc": "使用当前业务线的商店地址或下载二维码",
    "cfg.action.account": "加官方账号",
    "cfg.action.accountDesc": "使用当前业务线的 Kakao 官方账号配置",
    "cfg.primary": "主推荐",
    "cfg.secondary": "次级动作",
    "cfg.moveUp": "上移",
    "cfg.moveDown": "下移",
    "cfg.skuSelect": "选择周包 SKU",
    "cfg.skuHint": "仅周包类型 SKU 可进入支付选套餐弹窗；价格不在配置页手写。",
    "cfg.copyTitle": "弹窗文案",
    "cfg.copyDesc": "文案按落地页语言分别保存；周包名称、周期、价格和币种自动带入。",
    "cfg.copy.title": "弹窗标题",
    "cfg.copy.subtitle": "标题说明",
    "cfg.copy.resumeCta": "继续注册按钮",
    "cfg.copy.skuDesc": "周包卡片说明",
    "cfg.copy.skuCta": "周包按钮文字",
    "cfg.copy.appDesc": "下载 App 卡片说明",
    "cfg.copy.appCta": "下载 App 按钮文字",
    "cfg.copy.accountDesc": "官方账号卡片说明",
    "cfg.copy.accountCta": "官方账号按钮文字",
    "cfg.currentLangHint": "当前编辑：{lang}",
    "cfg.previewTitle": "实时预览",
    "cfg.previewDesc": "使用当前草稿，不写入线上配置",
    "cfg.previewOpen": "进入 C 端完整预览",
    "cfg.previewStatus": "可展示",
    "cfg.previewOff": "已关闭",
    "cfg.previewNoActions": "没有可用动作",
    "cfg.previewEmptyTitle": "当前场景不会展示弹窗",
    "cfg.previewEmptyDesc": "请检查总开关、场景开关或可用动作。",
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
    "tab.config": "Exit retention setup",
    "scenario.label": "Preview scenario",
    "scenario.acq_register": "Acquisition · Registration",
    "scenario.acq_done": "Acquisition · Registered",
    "scenario.pay_register": "Payment · Registration",
    "scenario.pay_plan": "Payment · Plan selection",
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
    "status.sceneDisabled": "Current scene is off",
    "status.noActions": "No eligible action",
    "status.previewDraft": "Previewing draft",
    "status.acqDone": "Suppressed: registration complete",
    "status.payCheckout": "Suppressed: payment flow",
    "status.member": "Suppressed: paid member",
    "toast.suppressedAcqDone": "The exit modal is not shown after registration",
    "toast.suppressedCheckout": "The exit modal is not shown during checkout or payment",
    "toast.suppressedMember": "The exit modal is not shown to paid members",
    "toast.disabled": "Exit retention is off",
    "toast.sceneDisabled": "The current scene is off",
    "toast.noActions": "No eligible action is available, so no modal is shown",
    "toast.resetted": "Preview state reset",
    "toast.saved": "Exit retention settings saved",
    "toast.restored": "Default settings restored. Save to apply.",
    "toast.saveError": "Complete the title, description, and visible action copy for every enabled scene",
    "toast.codeRequired": "Enter a valid phone number first",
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
    "lp.payDoneTitle": "Registration complete",
    "lp.payDoneBody": "Your account is ready. Continue to the plan selection for this channel.",
    "lp.downloadApp": "Download the Dino AI App",
    "lp.loginSuccess": "Registered successfully",

    "plan.title": "Choose your learning plan",
    "plan.subtitle": "Registration is complete. Prices and offers follow the live quote for this channel.",
    "plan.benefit1": "716 English lessons",
    "plan.benefit2": "Daily English conversation with AI",
    "plan.benefit3": "Learning progress and assessment reports",
    "plan.benefit4": "Choose the lessons you want to study",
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
    "checkout.subtitle": "Continues through the existing payment flow. Payment methods and order status are unchanged.",
    "checkout.product": "Plan",
    "checkout.duration": "Duration",
    "checkout.currency": "Currency",
    "checkout.source": "Source",
    "checkout.sourceValue": "Current channel and landing page preserved",
    "checkout.total": "Total due",
    "checkout.pay": "Confirm payment",
    "checkout.note": "Choose a payment method and complete payment. The existing order and entitlement services remain the source of truth.",
    "checkout.back": "Back to plans",
    "checkout.weeklyName": "7-day pack",
    "checkout.weeklyPeriod": "7 days",
    "checkout.krw": "KRW",
    "member.title": "Payment successful",
    "member.body": "Learning benefits have been activated by the existing order and membership services.",
    "member.button": "Download the Dino AI App",

    "modal.kicker.acq_register": "One step to finish registration",
    "modal.kicker.pay_register": "Register to see your plans",
    "modal.kicker.pay_plan": "A lighter option before you go",
    "modal.close": "Close modal",
    "modal.dismiss": "Not now, back to page",
    "modal.primaryBadge.resume": "Continue the current flow",
    "modal.primaryBadge.sku": "A lighter start",
    "modal.primaryBadge.app": "Learn anywhere",
    "modal.primaryBadge.account": "A simple way to stay in touch",
    "modal.resumeKeeping": "Your phone number and consent choices stay in place",
    "action.resume.name": "Continue registration",
    "action.resume.desc": "Return to the registration card and finish your phone and code",
    "action.sku.name": "Weekly-pack SKU",
    "action.app.name": "Download the Dino AI App",
    "action.account.name": "Add Kakao official account",
    "sku.week.name": "7-day pack",
    "sku.twoWeek.name": "14-day pack",
    "sku.days": "{days} days",
    "modal.passTop": "WEEK PASS",
    "modal.passFoot": "Dino AI light experience",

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

    "cfg.breadcrumb": "Marketing Center / Landing pages / Exit retention",
    "cfg.title": "Exit retention setup",
    "cfg.subtitle": "Configure actions, weekly-pack SKU, and copy by page stage. The landing page itself keeps the current skin.",
    "cfg.preview": "Preview",
    "cfg.resetDefault": "Restore defaults",
    "cfg.save": "Save",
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
    "cfg.masterTitle": "Exit retention",
    "cfg.masterDesc": "When off, actions and copy remain saved but are not shown on the C-end page.",
    "cfg.scenes": "Scenes",
    "cfg.scene.enabled": "Enable “{name}”",
    "cfg.scene.enabledDesc": "Only this scene changes; its actions and copy remain saved.",
    "cfg.scene.acq_register": "Acquisition registration",
    "cfg.scene.pay_register": "Payment registration",
    "cfg.scene.pay_plan": "Payment plan selection",
    "cfg.triggerTitle": "Platform trigger rules",
    "cfg.triggerDesc": "Thresholds are controlled by the platform. The setup page only chooses scenes and actions.",
    "cfg.rule.acq1": "The acquisition registration card is visible; about 15 seconds on page and the card was seen or used.",
    "cfg.rule.acq2": "When an input is focused or the keyboard is open, the first back action dismisses the keyboard.",
    "cfg.rule.payReg1": "The payment registration card is visible for about 15 seconds and registration is still incomplete.",
    "cfg.rule.payReg2": "No idle trigger while typing. Once registration succeeds and moves to plans, the registration scene is suppressed.",
    "cfg.rule.plan1": "The post-registration plan page is ready with plans and quotes for about 15 seconds.",
    "cfg.rule.plan2": "Exit intent, or about 25 seconds of inactivity after selecting a plan. Suppressed immediately at checkout.",
    "cfg.rule.suppress": "Never shown after registration, during checkout, after payment, for active members, or when membership is unknown.",
    "cfg.rule.cooldown": "Once per session; 7-day cooldown after close; mobile intercepts only the first back action.",
    "cfg.actionsTitle": "Action order",
    "cfg.actionsDesc": "The first eligible action is primary and up to two more are secondary. Actions that do not apply to this scene cannot be configured.",
    "cfg.action.resume": "Continue registration",
    "cfg.action.resumeDesc": "Closes the modal and focuses the first incomplete registration field",
    "cfg.action.sku": "Weekly-pack SKU",
    "cfg.action.skuDesc": "Available only on plan selection; price comes from the channel SKU list",
    "cfg.action.app": "Download App",
    "cfg.action.appDesc": "Uses the store link or download QR code for this business line",
    "cfg.action.account": "Official account",
    "cfg.action.accountDesc": "Uses the Kakao official account configured for this business line",
    "cfg.primary": "Primary",
    "cfg.secondary": "Secondary",
    "cfg.moveUp": "Move up",
    "cfg.moveDown": "Move down",
    "cfg.skuSelect": "Choose a weekly-pack SKU",
    "cfg.skuHint": "Only weekly-pack SKUs can enter the plan-selection modal. Price is never typed into copy.",
    "cfg.copyTitle": "Modal copy",
    "cfg.copyDesc": "Copy is saved per landing-page language. Pack name, duration, price, and currency are inserted automatically.",
    "cfg.copy.title": "Modal title",
    "cfg.copy.subtitle": "Title description",
    "cfg.copy.resumeCta": "Continue registration button",
    "cfg.copy.skuDesc": "Pack card description",
    "cfg.copy.skuCta": "Pack button label",
    "cfg.copy.appDesc": "Download App description",
    "cfg.copy.appCta": "Download App button label",
    "cfg.copy.accountDesc": "Official account description",
    "cfg.copy.accountCta": "Official account button label",
    "cfg.currentLangHint": "Editing: {lang}",
    "cfg.previewTitle": "Live preview",
    "cfg.previewDesc": "Uses the current draft and does not write production settings",
    "cfg.previewOpen": "Open full C-end preview",
    "cfg.previewStatus": "Eligible",
    "cfg.previewOff": "Off",
    "cfg.previewNoActions": "No eligible action",
    "cfg.previewEmptyTitle": "This scene will not show a modal",
    "cfg.previewEmptyDesc": "Check the master switch, scene switch, or available actions.",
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
  chevronUp: '<path d="m18 15-6-6-6 6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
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

const SCENE_IDS = ["acq_register", "pay_register", "pay_plan"];
const ALLOWED_ACTIONS = {
  acq_register: ["resume", "app", "account"],
  pay_register: ["resume", "app", "account"],
  pay_plan: ["sku", "app", "account"]
};

const SKUS = {
  week: { id: "week", price: 9900, days: 7 },
  twoWeek: { id: "twoWeek", price: 16900, days: 14 }
};

const PLANS = {
  month: { id: "month", price: 39900, days: 30 },
  year: { id: "year", price: 359000, days: 365 },
  week: { id: "week", price: 9900, days: 7 }
};

const DEFAULT_CONFIG = {
  enabled: true,
  scenes: {
    acq_register: {
      enabled: true,
      actions: { resume: true, app: true, account: true },
      order: ["resume", "account", "app"],
      skuId: null
    },
    pay_register: {
      enabled: true,
      actions: { resume: true, app: true, account: true },
      order: ["resume", "account", "app"],
      skuId: null
    },
    pay_plan: {
      enabled: true,
      actions: { sku: true, app: true, account: true },
      order: ["sku", "account", "app"],
      skuId: "week"
    }
  },
  copy: {
    zh: {
      acq_register: {
        title: "还差一步，完成后就能开始学习",
        subtitle: "继续完成手机号、验证码和必填条款，我们会保留你已经填写的内容。",
        resumeCta: "继续注册",
        skuDesc: "",
        skuCta: "",
        appDesc: "下载 App，随时开始学习",
        appCta: "下载 Dino AI App",
        accountDesc: "关注 Kakao 官方账号，接收课程提醒",
        accountCta: "加 Kakao 官方账号"
      },
      pay_register: {
        title: "先完成注册，查看适合孩子的学习方案",
        subtitle: "注册完成后会继续展示当前渠道的套餐与优惠，不会跳过注册步骤。",
        resumeCta: "继续注册",
        skuDesc: "",
        skuCta: "",
        appDesc: "下载 App，随时开始学习",
        appCta: "下载 Dino AI App",
        accountDesc: "关注 Kakao 官方账号，接收课程提醒",
        accountCta: "加 Kakao 官方账号"
      },
      pay_plan: {
        title: "还没决定长期方案？先用 7 天试试",
        subtitle: "先体验 7 天核心课程，再决定是否长期学习。",
        resumeCta: "",
        skuDesc: "7 天核心课程体验，适合先试再决定",
        skuCta: "查看体验周包",
        appDesc: "下载 App，随时开始学习",
        appCta: "下载 Dino AI App",
        accountDesc: "关注 Kakao 官方账号，接收课程提醒",
        accountCta: "加 Kakao 官方账号"
      }
    },
    en: {
      acq_register: {
        title: "One step left to start learning",
        subtitle: "Finish your phone number, verification code, and required consent. Everything already entered stays in place.",
        resumeCta: "Continue registration",
        skuDesc: "",
        skuCta: "",
        appDesc: "Download the App and start learning anytime",
        appCta: "Download Dino AI App",
        accountDesc: "Follow the Kakao official account for course reminders",
        accountCta: "Add Kakao official account"
      },
      pay_register: {
        title: "Register first to view the plans",
        subtitle: "After registration, you will continue to the plans and offers available for this channel.",
        resumeCta: "Continue registration",
        skuDesc: "",
        skuCta: "",
        appDesc: "Download the App and start learning anytime",
        appCta: "Download Dino AI App",
        accountDesc: "Follow the Kakao official account for course reminders",
        accountCta: "Add Kakao official account"
      },
      pay_plan: {
        title: "Not sure about a long plan? Try 7 days first",
        subtitle: "Experience the core lessons for 7 days before choosing a longer plan.",
        resumeCta: "",
        skuDesc: "A 7-day core learning experience before committing long term",
        skuCta: "View 7-day pack",
        appDesc: "Download the App and start learning anytime",
        appCta: "Download Dino AI App",
        accountDesc: "Follow the Kakao official account for course reminders",
        accountCta: "Add Kakao official account"
      }
    }
  }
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
  actionTaken: {},
  engaged: false,
  seenRegister: false,
  phone: "",
  code: "",
  codeSent: false,
  requiredTerms: true,
  optionalTerms: false,
  formError: "",
  videoPlaying: false,
  selectedPlan: "year",
  appFeedback: "",
  accountFeedback: "",
  config: null,
  draft: null,
  configScene: "pay_register",
  previewDraft: false,
  previewHidden: false
};

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function normalizeConfig(saved) {
  const out = deepClone(DEFAULT_CONFIG);
  if (!saved || typeof saved !== "object") return out;
  out.enabled = typeof saved.enabled === "boolean" ? saved.enabled : out.enabled;
  SCENE_IDS.forEach((sceneId) => {
    const src = saved.scenes && saved.scenes[sceneId];
    if (!src) return;
    out.scenes[sceneId].enabled = typeof src.enabled === "boolean" ? src.enabled : out.scenes[sceneId].enabled;
    const allowed = ALLOWED_ACTIONS[sceneId];
    if (src.actions && typeof src.actions === "object") {
      Object.keys(out.scenes[sceneId].actions).forEach((type) => {
        out.scenes[sceneId].actions[type] = allowed.includes(type)
          ? typeof src.actions[type] === "boolean" ? src.actions[type] : out.scenes[sceneId].actions[type]
          : false;
      });
    }
    if (Array.isArray(src.order)) {
      const order = src.order.filter((type, index, arr) => allowed.includes(type) && arr.indexOf(type) === index);
      allowed.forEach((type) => {
        if (!order.includes(type)) order.push(type);
      });
      out.scenes[sceneId].order = order;
    }
    if (sceneId === "pay_plan" && src.skuId && SKUS[src.skuId]) out.scenes[sceneId].skuId = src.skuId;
  });
  ["zh", "en"].forEach((lang) => {
    SCENE_IDS.forEach((sceneId) => {
      const src = saved.copy && saved.copy[lang] && saved.copy[lang][sceneId];
      if (!src) return;
      Object.keys(out.copy[lang][sceneId]).forEach((key) => {
        if (typeof src[key] === "string") out.copy[lang][sceneId][key] = src[key];
      });
    });
  });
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

function daysLabel(days) {
  return t("sku.days", { days });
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

const SCENARIO_META = {
  acq_register: { pageType: "acquisition", scene: "acq_register", stage: "register", suppressed: null },
  acq_done: { pageType: "acquisition", scene: "acq_register", stage: "done", suppressed: "acq_done" },
  pay_register: { pageType: "payment", scene: "pay_register", stage: "register", suppressed: null },
  pay_plan: { pageType: "payment", scene: "pay_plan", stage: "plan", suppressed: null },
  pay_checkout: { pageType: "payment", scene: "pay_plan", stage: "checkout", suppressed: "checkout" },
  member: { pageType: "payment", scene: "pay_plan", stage: "member", suppressed: "member" }
};

function scenarioMeta() {
  return SCENARIO_META[state.scenario] || SCENARIO_META.pay_register;
}

function activeConfig() {
  return state.previewDraft ? state.draft : state.config;
}

function sceneCopy(config, sceneId) {
  const current = config.copy[state.lang] && config.copy[state.lang][sceneId];
  return current || config.copy.zh[sceneId] || DEFAULT_CONFIG.copy.zh[sceneId];
}

function eligibleActions(config, meta, ignoreTaken = false) {
  if (!config.enabled) return [];
  const scene = config.scenes[meta.scene];
  if (!scene || !scene.enabled) return [];
  const allowed = ALLOWED_ACTIONS[meta.scene];
  return scene.order.filter((type) => {
    if (!allowed.includes(type) || !scene.actions[type]) return false;
    if (!ignoreTaken && state.actionTaken[type]) return false;
    if (type === "sku") {
      if (meta.stage !== "plan") return false;
      if (!scene.skuId || !SKUS[scene.skuId]) return false;
    }
    if (type === "resume" && meta.stage !== "register") return false;
    return true;
  }).slice(0, 3);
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
  const scene = config.scenes[meta.scene];
  if (!scene.enabled) return { key: "status.sceneDisabled", cls: " is-warn" };
  return eligibleActions(config, meta).length
    ? { key: "status.eligible", cls: "" }
    : { key: "status.noActions", cls: " is-warn" };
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
          `<button type="button" class="device-btn ${state.device === value ? "active" : ""}" data-action="set-device" data-value="${value}">
            ${icon(value === "desktop" ? "monitor" : "smartphone", 14)}
            ${esc(t(`device.${value}`))}
          </button>`
        ).join("")}
      </div>
      <span class="status-pill${status.cls}">${esc(t(status.key))}</span>
      <button type="button" class="surface-btn primary" data-action="trigger-exit">${icon("logOut", 14)} ${esc(t("action.trigger"))}</button>
      <button type="button" class="surface-btn" data-action="reset-preview">${icon("reset", 14)} ${esc(t("action.reset"))}</button>`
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
        <span class="surface-brand-mark">D</span>
        <span>${esc(t("surface.brand"))}</span>
      </div>
      <nav class="surface-tabs" aria-label="${esc(t("a11y.workspace"))}">
        <button type="button" class="surface-tab ${state.tab === "consumer" ? "active" : ""}" data-action="switch-tab" data-value="consumer">
          ${icon("eye", 15)}<span>${esc(t("tab.consumer"))}</span>
        </button>
        <button type="button" class="surface-tab ${state.tab === "config" ? "active" : ""}" data-action="switch-tab" data-value="config">
          ${icon("save", 15)}<span>${esc(t("tab.config"))}</span>
        </button>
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

function sceneMedia(kind, extraClass = "") {
  const src = kind === "hero" ? "./assets/kr-hero.jpg" : "./assets/kr-after.jpg";
  const video = kind === "hero"
    ? `<div class="scene-video-slot">
        ${state.videoPlaying
          ? `<iframe src="https://www.youtube.com/embed/JNyql2ujC38?autoplay=1&playsinline=1" title="${esc(t("lp.videoAria"))}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`
          : `<button type="button" class="video-cover" data-action="play-video" aria-label="${esc(t("lp.videoAria"))}"><span class="video-cover__play">${icon("play", 18)}</span></button>`}
      </div>`
    : "";
  return `
    <div class="scene-media ${kind === "hero" ? "scene-hero" : "scene-after"} ${extraClass}">
      <img class="scene-media__img" src="${src}" alt="">
      ${video}
    </div>
  `;
}

function renderRegisterPage() {
  const phoneDigits = state.phone.replace(/\D/g, "");
  const codeReady = phoneDigits.length >= 8;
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
            <button type="button" class="code-btn${codeReady ? " is-ready" : ""}" data-action="send-code" ${state.codeSent ? "disabled" : ""}>${esc(t(state.codeSent ? "lp.codeSent" : "lp.getCode"))}</button>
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
              <span>
                <strong>${esc(t("lp.optional"))}</strong>
                ${esc(t("lp.optionalText"))}
                <button type="button" class="consent-link" data-action="open-legal" data-legal="marketing">${esc(t("lp.view"))}</button>
              </span>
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
  const planIds = ["month", "year"];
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
        ${planIds.map((id) => {
          const selected = state.selectedPlan === id;
          const plan = PLANS[id];
          return `
            <button type="button" class="plan-card${selected ? " is-selected" : ""}" data-action="select-plan" data-plan="${id}" aria-pressed="${selected}">
              <span class="plan-card__copy">
                <span class="plan-card__title">${esc(t(`plan.${id}.name`))}${id === "year" ? `<span class="plan-badge">${esc(t("plan.year.badge"))}</span>` : ""}</span>
                <span class="plan-card__desc">${esc(t(`plan.${id}.desc`))}</span>
              </span>
              <span class="plan-card__price">${esc(t(`plan.${id}.price`))}<small>${esc(t(`plan.${id}.period`))}</small></span>
            </button>`;
        }).join("")}
      </div>
      <div class="plan-cta-wrap">
        <button type="button" class="lp-cta" data-action="plan-continue">${esc(t("plan.continue"))}</button>
        <p class="plan-policy">${esc(t("plan.policy"))}</p>
      </div>
    </div>
  `;
}

function planInfo(id) {
  if (id === "week") return { name: t("checkout.weeklyName"), period: t("checkout.weeklyPeriod"), price: money(PLANS.week.price) };
  return { name: t(`plan.${id}.name`), period: t(`plan.${id}.period`), price: t(`plan.${id}.price`) };
}

function renderCheckoutPage() {
  const info = planInfo(state.selectedPlan);
  return `
    <div class="flow-page">
      <div class="flow-top">
        <button type="button" class="flow-back" data-action="back-plans">${icon("arrowLeft", 14)} ${esc(t("checkout.back"))}</button>
        <img class="brand-logo" src="./assets/dino-ai-logo.svg" alt="Dino AI">
      </div>
      <div class="flow-head">
        <h1>${esc(t("checkout.title"))}</h1>
        <p>${esc(t("checkout.subtitle"))}</p>
      </div>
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
      <div class="flow-top">
        <span></span>
        <img class="brand-logo" src="./assets/dino-ai-logo.svg" alt="Dino AI">
      </div>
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

function skuName(skuId) {
  return t(skuId === "twoWeek" ? "sku.twoWeek.name" : "sku.week.name");
}

function primaryActionMarkup(type, config, meta, copy, preview) {
  const actionName = preview ? "preview-action" : "retention-action";
  if (type === "resume") {
    return `
      <div class="sheet-primary is-resume">
        <span class="sheet-primary__pill">${icon("phone", 12)} ${esc(t("modal.primaryBadge.resume"))}</span>
        <h3>${esc(t("action.resume.name"))}</h3>
        <p>${esc(t("modal.resumeKeeping"))}</p>
        <button type="button" class="sheet-primary__btn" data-action="${actionName}" data-type="resume">
          ${esc(copy.resumeCta)} ${icon("arrowRight", 15)}
        </button>
      </div>`;
  }
  if (type === "sku") {
    const skuId = config.scenes[meta.scene].skuId || "week";
    const sku = SKUS[skuId] || SKUS.week;
    return `
      <div class="sheet-primary is-sku">
        <span class="sheet-primary__pill">${icon("calendar", 12)} ${esc(t("modal.primaryBadge.sku"))}</span>
        <h3>${esc(skuName(skuId))}</h3>
        <p>${esc(copy.skuDesc)}</p>
        <div class="sheet-primary__price">${money(sku.price)}<small>/ ${esc(daysLabel(sku.days))}</small></div>
        <button type="button" class="sheet-primary__btn" data-action="${actionName}" data-type="sku">
          ${esc(copy.skuCta)} ${icon("arrowRight", 15)}
        </button>
        <span class="sheet-primary__art" aria-hidden="true">${icon("calendar", 38)}</span>
      </div>`;
  }
  const title = type === "app" ? t("action.app.name") : t("action.account.name");
  const desc = type === "app" ? copy.appDesc : copy.accountDesc;
  const cta = type === "app" ? copy.appCta : copy.accountCta;
  return `
    <div class="sheet-primary ${type === "app" ? "is-resume" : ""}">
      <span class="sheet-primary__pill">${icon(type === "app" ? "smartphone" : "message", 12)} ${esc(t(`modal.primaryBadge.${type}`))}</span>
      <h3>${esc(title)}</h3>
      <p>${esc(desc)}</p>
      <button type="button" class="sheet-primary__btn" data-action="${actionName}" data-type="${type}">
        ${esc(cta)} ${icon("arrowRight", 15)}
      </button>
    </div>`;
}

function secondaryActionMarkup(type, config, meta, copy, preview) {
  const actionName = preview ? "preview-action" : "retention-action";
  const isApp = type === "app";
  const title = isApp ? t("action.app.name") : t("action.account.name");
  const desc = isApp ? copy.appDesc : copy.accountDesc;
  const iconClass = isApp ? "is-blue" : "is-warm";
  return `
    <button type="button" class="sheet-secondary-btn" data-action="${actionName}" data-type="${type}">
      <span class="sheet-secondary-icon ${iconClass}">${icon(isApp ? "smartphone" : "message", 19)}</span>
      <span class="sheet-secondary-copy"><strong>${esc(title)}</strong><span>${esc(desc)}</span></span>
      <span class="sheet-secondary-chevron">${icon("chevronRight", 16)}</span>
    </button>`;
}

function renderSheetHome(config, meta, preview) {
  const copy = sceneCopy(config, meta.scene);
  const actions = eligibleActions(config, meta, preview);
  if (!actions.length) return "";
  const primary = actions[0];
  const secondary = actions.slice(1);
  return `
    <button type="button" class="sheet-close" data-action="${preview ? "preview-close" : "close-overlay"}" aria-label="${esc(t("modal.close"))}">${icon("x", 16)}</button>
    <div class="sheet-head">
      <span class="sheet-kicker">${icon("message", 14)} ${esc(t(`modal.kicker.${meta.scene}`))}</span>
      <h2 id="sheet-title">${esc(copy.title)}</h2>
      <p>${esc(copy.subtitle)}</p>
    </div>
    <div class="sheet-body">
      ${primaryActionMarkup(primary, config, meta, copy, preview)}
      ${secondary.length ? `<div class="sheet-secondary-list">${secondary.map((type) => secondaryActionMarkup(type, config, meta, copy, preview)).join("")}</div>` : ""}
    </div>
    <button type="button" class="sheet-dismiss" data-action="${preview ? "preview-close" : "close-overlay"}">${esc(t("modal.dismiss"))}</button>
  `;
}

function renderAppDetail() {
  return `
    <button type="button" class="sheet-close" data-action="close-support" aria-label="${esc(t("modal.close"))}">${icon("x", 16)}</button>
    <div class="sheet-detail-top">
      <button type="button" class="sheet-back" data-action="modal-back">${icon("arrowLeft", 15)} ${esc(t("plan.back"))}</button>
    </div>
    <div class="sheet-head">
      <span class="sheet-kicker">${icon("smartphone", 14)} ${esc(t("action.app.name"))}</span>
      <h2 id="sheet-title">${esc(t("app.title"))}</h2>
      <p>${esc(t("app.desc"))}</p>
    </div>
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
    </div>
  `;
}

function renderAccountDetail() {
  return `
    <button type="button" class="sheet-close" data-action="close-support" aria-label="${esc(t("modal.close"))}">${icon("x", 16)}</button>
    <div class="sheet-detail-top">
      <button type="button" class="sheet-back" data-action="modal-back">${icon("arrowLeft", 15)} ${esc(t("plan.back"))}</button>
    </div>
    <div class="sheet-head">
      <span class="sheet-kicker">${icon("message", 14)} ${esc(t("action.account.name"))}</span>
      <h2 id="sheet-title">${esc(t("account.title"))}</h2>
      <p>${esc(t("account.desc"))}</p>
    </div>
    <div class="sheet-detail">
      <div class="sheet-detail-card">
        <div class="account-card">
          <span class="account-avatar">TALK</span>
          <span><strong>${esc(t("account.name"))}</strong><span>${esc(t("account.handle"))}</span></span>
        </div>
        <div class="qr-placeholder">${icon("qr", 68)}</div>
        <div class="store-grid">
          <button type="button" class="store-btn" data-action="open-account">${icon("externalLink", 19)}<span><strong>${esc(t("account.open"))}</strong><span>Kakao</span></span></button>
          <button type="button" class="store-btn" data-action="copy-account">${icon("copy", 19)}<span><strong>${esc(t("account.copy"))}</strong><span>${esc(t("account.name"))}</span></span></button>
        </div>
        <div class="detail-feedback">${esc(state.accountFeedback)}</div>
        <p class="field-hint" style="margin:9px 0 0;text-align:center">${esc(t("account.note"))}</p>
      </div>
    </div>
  `;
}

function renderLegalDetail(type) {
  return `
    <button type="button" class="sheet-close" data-action="close-support" aria-label="${esc(t("modal.close"))}">${icon("x", 16)}</button>
    <div class="sheet-head">
      <h2 id="sheet-title">${esc(t(`legal.${type}Title`))}</h2>
    </div>
    <div class="legal-copy">
      <section><p>${esc(t(`legal.${type}Body`))}</p></section>
    </div>
    <button type="button" class="lp-cta" data-action="close-support">${esc(t("plan.back"))}</button>
  `;
}

function renderOverlay() {
  if (!state.overlayOpen) return "";
  let inner = "";
  if (state.modalKind === "legal") {
    inner = renderLegalDetail(state.modalView);
  } else if (state.modalKind === "support") {
    inner = state.modalView === "account" ? renderAccountDetail() : renderAppDetail();
  } else if (state.modalView === "app") {
    inner = renderAppDetail();
  } else if (state.modalView === "account") {
    inner = renderAccountDetail();
  } else {
    inner = renderSheetHome(activeConfig(), scenarioMeta(), false);
  }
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

function actionLabel(type) {
  return t(`cfg.action.${type}`);
}

function actionDesc(type) {
  return t(`cfg.action.${type}Desc`);
}

function configPreviewMeta() {
  const map = {
    acq_register: { pageType: "acquisition", scene: "acq_register", stage: "register" },
    pay_register: { pageType: "payment", scene: "pay_register", stage: "register" },
    pay_plan: { pageType: "payment", scene: "pay_plan", stage: "plan" }
  };
  return map[state.configScene];
}

function renderPreviewPanel() {
  const config = state.draft;
  const meta = configPreviewMeta();
  const actions = eligibleActions(config, meta, true);
  let previewBody = "";
  if (!config.enabled || !config.scenes[meta.scene].enabled) {
    previewBody = `
      <div class="preview-empty">
        <span class="preview-empty-icon">${icon("eye", 25)}</span>
        <strong>${esc(t("cfg.previewEmptyTitle"))}</strong>
        <p>${esc(t("cfg.previewEmptyDesc"))}</p>
      </div>`;
  } else if (!actions.length) {
    previewBody = `
      <div class="preview-empty">
        <span class="preview-empty-icon">${icon("info", 25)}</span>
        <strong>${esc(t("cfg.previewNoActions"))}</strong>
        <p>${esc(t("cfg.previewEmptyDesc"))}</p>
      </div>`;
  } else if (state.previewHidden) {
    previewBody = `
      <div class="preview-empty">
        <span class="preview-empty-icon">${icon("eye", 25)}</span>
        <strong>${esc(t("cfg.previewOff"))}</strong>
        <p>${esc(t("cfg.previewDesc"))}</p>
        <button type="button" class="admin-btn" data-action="preview-reopen">${icon("eye", 15)} ${esc(t("cfg.previewReopen"))}</button>
      </div>`;
  } else {
    const planBackdrop = meta.stage === "plan"
      ? `<div class="preview-page-bg" style="padding:18px;background:linear-gradient(180deg,#fff7ed,#fff)">
          <div class="preview-bg-line" style="margin-top:20px"></div>
          <div class="preview-bg-line short"></div>
          <div class="preview-bg-field" style="height:48px;border-radius:13px;margin-top:18px"></div>
          <div class="preview-bg-field" style="height:48px;border-radius:13px"></div>
          <div class="preview-bg-cta" style="height:36px;margin-top:16px"></div>
        </div>`
      : `<div class="preview-page-bg">
          <div class="preview-page-bg__hero"><div class="preview-page-bg__video"></div></div>
          <div class="preview-page-bg__card">
            <div class="preview-bg-logo"></div>
            <div class="preview-bg-line"></div>
            <div class="preview-bg-line short"></div>
            <div class="preview-bg-field"></div>
            <div class="preview-bg-field"></div>
            <div class="preview-bg-cta"></div>
          </div>
        </div>`;
    previewBody = `
      <div class="preview-browser${state.device === "mobile" ? " is-mobile" : ""}">
        ${planBackdrop}
        <div class="preview-overlay">
          <div class="preview-sheet">${renderSheetHome(config, meta, true)}</div>
        </div>
      </div>`;
  }
  const status = !config.enabled || !config.scenes[meta.scene].enabled ? t("cfg.previewOff") : actions.length ? t("cfg.previewStatus") : t("cfg.previewNoActions");
  return `
    <div class="preview-panel">
      <div class="preview-head">
        <div>
          <strong>${esc(t("cfg.previewTitle"))}</strong>
          <span>${esc(t("cfg.previewDesc"))} · ${esc(t(`cfg.scene.${meta.scene}`))}</span>
        </div>
        <div style="display:flex;align-items:center;gap:7px">
          <span class="preview-status">${esc(status)}</span>
          <button type="button" class="admin-btn" data-action="open-c-end-preview">${icon("eye", 15)} ${esc(t("cfg.previewOpen"))}</button>
        </div>
      </div>
      <div class="preview-canvas">${previewBody}</div>
    </div>
  `;
}

function renderConfig() {
  const config = state.draft;
  const sceneId = state.configScene;
  const scene = config.scenes[sceneId];
  const copy = sceneCopy(config, sceneId);
  const allowed = ALLOWED_ACTIONS[sceneId];
  const included = scene.order.filter((type) => scene.actions[type]);

  const actionRows = scene.order.map((type, index) => {
    const enabled = !!scene.actions[type];
    const primary = included[0] === type;
    return `
      <div class="action-row${enabled ? "" : " is-disabled"}">
        <input class="action-check" type="checkbox" ${enabled ? "checked" : ""} data-action="toggle-action" data-type="${type}" aria-label="${esc(actionLabel(type))}">
        <div class="action-main">
          <div class="action-title">
            <span>${esc(actionLabel(type))}</span>
            ${enabled ? `<span class="primary-label">${esc(t(primary ? "cfg.primary" : "cfg.secondary"))}</span>` : ""}
          </div>
          <div class="action-desc">${esc(actionDesc(type))}</div>
          ${type === "sku" ? `
            <select class="action-select" data-role="config-sku" aria-label="${esc(t("cfg.skuSelect"))}" ${enabled ? "" : "disabled"}>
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

  const copyFields = ["title", "subtitle"];
  if (allowed.includes("resume")) copyFields.push("resumeCta");
  if (allowed.includes("sku")) copyFields.push("skuDesc", "skuCta");
  copyFields.push("appDesc", "appCta", "accountDesc", "accountCta");

  const fieldHtml = (key) => {
    const multiline = ["subtitle", "skuDesc", "appDesc", "accountDesc"].includes(key);
    const full = ["title", "subtitle"].includes(key);
    return `
      <div class="field${full ? " full" : ""}">
        <label for="copy-${key}">${esc(t(`cfg.copy.${key}`))}</label>
        ${multiline
          ? `<textarea id="copy-${key}" data-copy-field="${key}">${esc(copy[key] || "")}</textarea>`
          : `<input id="copy-${key}" type="text" data-copy-field="${key}" value="${esc(copy[key] || "")}">`}
      </div>`;
  };

  const ruleItems = sceneId === "acq_register"
    ? ["cfg.rule.acq1", "cfg.rule.acq2"]
    : sceneId === "pay_register"
      ? ["cfg.rule.payReg1", "cfg.rule.payReg2"]
      : ["cfg.rule.plan1", "cfg.rule.plan2"];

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
                <div><h2>${esc(t("cfg.scenes"))}</h2></div>
                <div class="scene-tabs" role="tablist" aria-label="${esc(t("cfg.scenes"))}">
                  ${SCENE_IDS.map((id) => `
                    <button type="button" class="scene-tab ${sceneId === id ? "active" : ""}" data-action="select-config-scene" data-value="${id}" role="tab" aria-selected="${sceneId === id}">
                      ${esc(t(`cfg.scene.${id}`))}
                    </button>`).join("")}
                </div>
              </div>
              <div class="switch-line">
                <div class="switch-copy"><strong>${esc(t("cfg.scene.enabled", { name: t(`cfg.scene.${sceneId}`) }))}</strong><span>${esc(t("cfg.scene.enabledDesc"))}</span></div>
                <button type="button" class="switch${scene.enabled ? " on" : ""}" data-action="toggle-scene" role="switch" aria-checked="${scene.enabled}" aria-label="${esc(t("cfg.scene.enabled", { name: t(`cfg.scene.${sceneId}`) }))}"></button>
              </div>
            </section>

            <section class="config-card">
              <div class="config-card-head"><div><h2>${esc(t("cfg.triggerTitle"))}</h2><p>${esc(t("cfg.triggerDesc"))}</p></div></div>
              <ul class="rule-list">
                ${ruleItems.map((key) => `<li class="rule-item">${icon("clock", 14)}<span>${esc(t(key))}</span></li>`).join("")}
                <li class="rule-item">${icon("shield", 14)}<span>${esc(t("cfg.rule.suppress"))}</span></li>
                <li class="rule-item">${icon("timer", 14)}<span>${esc(t("cfg.rule.cooldown"))}</span></li>
              </ul>
            </section>

            <section class="config-card">
              <div class="config-card-head"><div><h2>${esc(t("cfg.actionsTitle"))}</h2><p>${esc(t("cfg.actionsDesc"))}</p></div></div>
              <div class="action-list">${actionRows}</div>
              ${allowed.includes("sku") ? `<p class="field-hint" style="margin:10px 0 0">${esc(t("cfg.skuHint"))}</p>` : ""}
            </section>

            <section class="config-card">
              <div class="config-card-head">
                <div><h2>${esc(t("cfg.copyTitle"))}</h2><p>${esc(t("cfg.copyDesc"))}</p></div>
                <span class="meta-chip">${esc(t("cfg.currentLangHint", { lang: t(state.lang === "zh" ? "common.zh" : "common.en") }))}</span>
              </div>
              <div class="form-grid">${copyFields.map(fieldHtml).join("")}</div>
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
  const node = document.getElementById("config-preview-panel");
  if (node) node.innerHTML = renderPreviewPanel();
}

function resetRuntime(message = false) {
  state.overlayOpen = false;
  state.modalKind = "retention";
  state.modalView = "home";
  state.dismissed = false;
  state.actionTaken = {};
  state.engaged = scenarioMeta().stage === "plan";
  state.seenRegister = false;
  state.phone = "";
  state.code = "";
  state.codeSent = false;
  state.requiredTerms = true;
  state.optionalTerms = false;
  state.formError = "";
  state.videoPlaying = false;
  state.selectedPlan = scenarioMeta().stage === "plan" ? "year" : "year";
  state.appFeedback = "";
  state.accountFeedback = "";
  state.previewHidden = false;
  if (message) showToast(t("toast.resetted"));
}

function triggerExit() {
  const meta = scenarioMeta();
  if (meta.suppressed === "acq_done") {
    showToast(t("toast.suppressedAcqDone"));
    renderSurfaceBar();
    return;
  }
  if (meta.suppressed === "checkout") {
    showToast(t("toast.suppressedCheckout"));
    renderSurfaceBar();
    return;
  }
  if (meta.suppressed === "member") {
    showToast(t("toast.suppressedMember"));
    renderSurfaceBar();
    return;
  }
  const config = activeConfig();
  if (!config.enabled) {
    showToast(t("toast.disabled"));
    renderSurfaceBar();
    return;
  }
  if (!config.scenes[meta.scene].enabled) {
    showToast(t("toast.sceneDisabled"));
    renderSurfaceBar();
    return;
  }
  if (!eligibleActions(config, meta).length) {
    showToast(t("toast.noActions"));
    renderSurfaceBar();
    return;
  }
  state.overlayOpen = true;
  state.modalKind = "retention";
  state.modalView = "home";
  state.dismissed = false;
  render();
}

function focusFirstMissing() {
  const phoneDigits = state.phone.replace(/\D/g, "");
  const targetId = phoneDigits.length < 8
    ? "lp-phone"
    : !state.codeSent || state.code.replace(/\D/g, "").length < 4
      ? "lp-code"
      : !state.requiredTerms
        ? "lp-required"
        : null;
  if (!targetId) return;
  const target = document.getElementById(targetId);
  if (target) target.focus();
}

function finishRegistration() {
  if (state.scenario === "acq_register") {
    state.scenario = "acq_done";
  } else if (state.scenario === "pay_register") {
    state.scenario = "pay_plan";
  } else {
    return;
  }
  const keepVideo = false;
  resetRuntime(false);
  state.videoPlaying = keepVideo;
  render();
  showToast(t("lp.loginSuccess"));
}

function openDraftPreview(actionType = null) {
  state.previewDraft = true;
  state.tab = "consumer";
  state.scenario = state.configScene;
  resetRuntime(false);
  if (actionType) {
    const meta = scenarioMeta();
    if (eligibleActions(state.draft, meta, true).includes(actionType)) {
      if (actionType === "sku") {
        state.selectedPlan = state.draft.scenes.pay_plan.skuId || "week";
        state.scenario = "pay_checkout";
      } else if (actionType === "app" || actionType === "account") {
        state.overlayOpen = true;
        state.modalView = actionType;
        state.modalKind = "retention";
      } else if (actionType === "resume") {
        state.overlayOpen = false;
      }
    }
    render();
    if (actionType === "resume") setTimeout(focusFirstMissing, 0);
    return;
  }
  const meta = scenarioMeta();
  state.overlayOpen = state.draft.enabled && state.draft.scenes[meta.scene].enabled && eligibleActions(state.draft, meta, true).length > 0;
  render();
}

function validateDraft() {
  const config = state.draft;
  if (!config.enabled) return true;
  for (const sceneId of SCENE_IDS) {
    const scene = config.scenes[sceneId];
    if (!scene.enabled) continue;
    if (sceneId === "pay_plan" && (!scene.skuId || !SKUS[scene.skuId])) return false;
    for (const lang of ["zh", "en"]) {
      const copy = config.copy[lang][sceneId];
      if (!copy.title.trim() || !copy.subtitle.trim()) return false;
      if (scene.actions.resume && !copy.resumeCta.trim()) return false;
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

document.addEventListener("click", (event) => {
  if (event.target.matches && event.target.matches(".lp-overlay[data-backdrop]")) {
    if (state.modalKind === "retention") {
      state.dismissed = true;
    }
    state.overlayOpen = false;
    state.modalView = "home";
    state.modalKind = "retention";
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
      state.previewHidden = false;
      state.configScene = state.scenario === "acq_register" || state.scenario === "acq_done"
        ? "acq_register"
        : state.scenario === "pay_plan" || state.scenario === "pay_checkout" || state.scenario === "member"
          ? "pay_plan"
          : "pay_register";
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
      state.previewDraft = false;
      resetRuntime(false);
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
    const phone = state.phone.replace(/\D/g, "");
    if (phone.length < 8) {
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

  if (action === "kakao-login") {
    finishRegistration();
    return;
  }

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
    const meta = scenarioMeta();
    if (!eligibleActions(activeConfig(), meta).includes(type)) return;
    state.actionTaken[type] = true;
    if (type === "resume") {
      state.overlayOpen = false;
      state.modalView = "home";
      state.modalKind = "retention";
      render();
      setTimeout(focusFirstMissing, 0);
      return;
    }
    if (type === "sku") {
      state.selectedPlan = activeConfig().scenes.pay_plan.skuId || "week";
      state.overlayOpen = false;
      state.modalView = "home";
      state.scenario = "pay_checkout";
      state.dismissed = false;
      render();
      return;
    }
    state.modalView = type;
    state.modalKind = "retention";
    render();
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
    state.selectedPlan = button.dataset.plan === "month" ? "month" : "year";
    render();
    return;
  }

  if (action === "plan-continue") {
    state.scenario = "pay_checkout";
    state.overlayOpen = false;
    state.dismissed = false;
    render();
    return;
  }

  if (action === "back-plans") {
    state.scenario = "pay_plan";
    state.selectedPlan = "year";
    state.overlayOpen = false;
    state.dismissed = false;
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

  if (action === "select-config-scene") {
    state.configScene = button.dataset.value;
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
    state.configScene = "pay_register";
    state.previewHidden = false;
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
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.config));
    showToast(t("toast.saved"));
    render();
    return;
  }

  if (action === "open-c-end-preview") {
    openDraftPreview(null);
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
    openDraftPreview(button.dataset.type);
  }
});

document.addEventListener("input", (event) => {
  const input = event.target;
  if (input.dataset.copyField) {
    const sceneId = state.configScene;
    const key = input.dataset.copyField;
    const copy = state.draft.copy[state.lang][sceneId];
    if (Object.prototype.hasOwnProperty.call(copy, key)) {
      copy[key] = input.value;
      updateConfigPreview();
    }
    return;
  }
  if (input.dataset.input === "phone") {
    state.phone = input.value;
    state.formError = "";
    const ready = state.phone.replace(/\D/g, "").length >= 8;
    const btn = input.closest(".register-card")?.querySelector(".code-btn");
    if (btn && !state.codeSent) btn.classList.toggle("is-ready", ready);
    if (state.seenRegister !== true) {
      state.seenRegister = true;
      state.engaged = true;
    }
  } else if (input.dataset.input === "code") {
    state.code = input.value;
    state.formError = "";
  } else if (input.dataset.input === "required-terms") {
    state.requiredTerms = input.checked;
  } else if (input.dataset.input === "optional-terms") {
    state.optionalTerms = input.checked;
  }
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (target.matches && target.matches('select[data-role="scenario"]')) {
    state.scenario = target.value;
    state.previewDraft = false;
    resetRuntime(false);
    render();
    return;
  }
  if (target.matches && target.matches('select[data-role="config-sku"]')) {
    state.draft.scenes.pay_plan.skuId = target.value === "twoWeek" ? "twoWeek" : "week";
    state.previewHidden = false;
    render();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (state.overlayOpen) {
    if (state.modalKind === "retention" && state.modalView === "home") state.dismissed = true;
    state.overlayOpen = false;
    state.modalKind = "retention";
    state.modalView = "home";
    render();
  }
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
  if (window.scrollY > 120 && state.tab === "consumer") {
    state.engaged = true;
  }
}, { passive: true });

resetRuntime(false);
render();
