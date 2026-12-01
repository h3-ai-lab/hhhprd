const STORAGE_KEY = "lp-promo-entry-prototype-v1";
const LANG_KEY = "lp-promo-entry-lang-v1";

const I18N = {
  zh: {
    "surface.admin": "营销中心",
    "surface.desktop": "电脑购买页",
    "surface.mobile": "手机购买页",
    "surface.paylink": "通用支付链接",
    "surface.current": "当前页面：{name}",
    "lang.label": "语言",
    "identity.label": "预览身份",
    "identity.guest": "未登录",
    "identity.nonmember": "非会员",
    "identity.member": "会员",
    "common.close": "关闭",
    "common.cancel": "取消",
    "common.save": "保存",
    "common.preview": "预览",
    "common.copy": "复制",
    "common.copyLink": "复制链接",
    "common.detail": "详情",
    "common.history": "历史记录",
    "common.edit": "编辑",
    "common.back": "返回",
    "common.search": "查询",
    "common.all": "全部",
    "common.none": "无",
    "common.optional": "可选",
    "common.yes": "是",
    "common.no": "否",
    "common.on": "开启",
    "common.off": "关闭",
    "common.active": "生效中",
    "common.payment": "支付落地页",
    "common.acquisition": "获客落地页",
    "common.channelType.sales": "销售",
    "admin.menu.marketing": "营销中心",
    "admin.menu.channel": "渠道管理",
    "admin.menu.sku": "渠道 SKU 价格方案",
    "admin.menu.landing": "落地页管理",
    "admin.menu.skin": "落地页皮肤管理",
    "admin.menu.link": "短链管理",
    "admin.section.growth": "增长配置",
    "admin.section.traffic": "投放与转化",
    "admin.footer.status": "营销中心运行正常",
    "admin.footer.account": "运营管理员",
    "admin.footer.language": "中文简体",
    "admin.footer.accountEmail": "huhaihao@dinoai.ai",
    "admin.breadcrumb": "营销中心 / 落地页管理",
    "admin.title": "落地页管理",
    "admin.pageDesc": "先选择页面类型：获客落地页仅关联渠道；支付落地页再关联 SKU，并可选择是否使用优惠。",
    "admin.ruleTitle": "创建规则：",
    "admin.new": "新增落地页",
    "admin.notice": "获客落地页只写入渠道、LP ID 和页面配置；支付落地页才写入所选 SKU，且仅在选择“使用优惠”时携带 Promo Code。",
    "admin.search.placeholder": "落地页名称 / LP ID",
    "admin.filter.business": "业务线",
    "admin.filter.channelType": "渠道类型",
    "admin.filter.channel": "渠道",
    "admin.filter.pageType": "页面类型",
    "admin.filter.promo": "优惠配置",
    "admin.filter.more": "更多筛选",
    "admin.filter.less": "收起筛选",
    "admin.filter.reset": "重置筛选",
    "admin.export": "导出",
    "admin.filter.count": "共 {count} 条",
    "admin.table.title": "落地页",
    "admin.table.name": "落地页名称",
    "admin.table.business": "业务线",
    "admin.table.channelType": "渠道类型",
    "admin.table.channel": "渠道",
    "admin.table.promo": "Promo Code",
    "admin.table.pageType": "页面类型",
    "admin.table.skin": "页面样式",
    "admin.table.id": "LP ID",
    "admin.table.creator": "创建人",
    "admin.table.updated": "更新时间",
    "admin.table.action": "操作",
    "admin.empty": "没有符合条件的落地页",
    "admin.promo.used": "使用优惠",
    "admin.promo.unused": "未使用优惠",
    "admin.form.new": "新增落地页",
    "admin.form.edit": "编辑落地页",
    "admin.form.guideTitle": "先选择页面类型，再按页面类型补充配置。",
    "admin.form.guideDesc": "获客落地页仅需渠道与页面配置；支付落地页会平铺展示当前渠道已关联的全部 SKU，并统一决定是否使用优惠。",
    "admin.form.desc": "配置页面归属、商品、活动价身份和购买页优惠码入口。",
    "admin.form.basic": "基础信息",
    "admin.form.basicDesc": "页面保存后会生成或沿用 LP ID。",
    "admin.form.name": "落地页名称",
    "admin.form.namePlaceholder": "例如：Dino Max – VN regular",
    "admin.form.business": "业务线",
    "admin.form.channel": "渠道",
    "admin.form.channelType": "渠道类型",
    "admin.form.pageType": "页面类型",
    "admin.form.skin": "页面样式",
    "admin.form.id": "LP ID",
    "admin.form.required": "请填写此项",
    "admin.form.offer": "优惠设置",
    "admin.form.offerDesc": "活动价适用身份与手动输入入口是两个独立配置。",
    "admin.form.skuHelp": "SKU 来自所选渠道当前生效的价格方案；保存后，购买页按该页面配置读取价格和优惠。",
    "admin.form.usePromoOption": "使用优惠 - {code}",
    "admin.form.noPromoOption": "不使用优惠，全部原价售卖",
    "admin.form.lpIdHelp": "保存后由系统生成；每个落地页唯一，可复制使用。",
    "admin.form.lpIdHelpEdit": "LP ID 创建后固定，不可修改。",
    "admin.form.confirmCreate": "确认创建",
    "admin.form.confirmSave": "保存修改",
    "admin.form.usePromo": "使用优惠",
    "admin.form.usePromoHint": "选择后，页面承载本页活动优惠；是否显示优惠码输入入口由下方开关单独控制。",
    "admin.form.noPromo": "不使用优惠",
    "admin.form.audience": "仅当前非会员享本页活动价",
    "admin.form.audienceHint": "开启后，未登录用户需先登录；当前有效会员看到普通价格，其他用户看到活动价格。",
    "admin.form.audienceUnavailable": "当前页面没有本页活动价，活动价适用人群为全部登录用户。",
    "admin.form.showEntry": "展示优惠码输入入口",
    "admin.form.showEntryHint": "仅控制手动输入入口；关闭后页面或链接已带入的优惠码仍会自动校验和计价。",
    "admin.form.locked": "不适用",
    "admin.form.skus": "关联套餐",
    "admin.form.skusDesc": "购买页沿用渠道价格方案中的可售套餐。",
    "admin.form.sku": "套餐",
    "admin.form.saleRule": "售卖规则",
    "admin.form.price": "应付金额",
    "admin.form.addSku": "添加套餐",
    "admin.form.saved": "落地页配置已保存",
    "admin.form.saveError": "请补全必填信息",
    "admin.sku.six": "Dino Max · 6 个月",
    "admin.sku.year": "Dino Max · 1 年",
    "admin.sku.channel": "渠道价格",
    "admin.sku.price6": "₫ 5.999.000",
    "admin.sku.priceYear": "₫ 9.999.000",
    "detail.title": "落地页详情",
    "detail.name": "落地页名称",
    "detail.id": "LP ID",
    "detail.business": "业务线",
    "detail.channel": "渠道",
    "detail.type": "页面类型",
    "detail.skin": "页面样式",
    "detail.usePromo": "使用优惠",
    "detail.audience": "活动价适用人群",
    "detail.showEntry": "展示优惠码输入入口",
    "detail.effective": "最终展示结果",
    "detail.updated": "最近修改",
    "detail.show": "展示",
    "detail.hide": "隐藏",
    "detail.legacy": "按历史规则展示",
    "history.title": "历史记录",
    "history.subtitle": "历史配置无需逐条回填；缺少展示字段时继续展示入口。",
    "history.version": "版本 {no}",
    "history.missing": "未配置展示开关",
    "history.show": "展示入口",
    "history.hide": "隐藏入口",
    "history.memberOnly": "仅非会员享活动价",
    "history.allUsers": "全部用户适用活动价",
    "history.preview": "查看此版本购买页",
    "history.current": "当前配置",
    "history.actor": "修改人：{name}",
    "copy.title": "复制投放链接",
    "copy.desc": "链接打开后按当前落地页配置读取优惠码入口。",
    "copy.link": "投放链接",
    "copy.done": "链接已复制",
    "copy.failed": "复制失败，请手动复制",
    "checkout.brand": "DINO",
    "checkout.brandAi": "AI",
    "checkout.title": "确认订单并支付",
    "checkout.paymentTitle": "选择支付方式",
    "checkout.paymentDesc": "选择您常用的支付方式。",
    "checkout.method.vietqr": "VietQR",
    "checkout.method.bank": "银行转账",
    "checkout.method.card": "Visa / Mastercard",
    "checkout.method.zalo": "ZaloPay",
    "checkout.method.atm": "本地 ATM 卡",
    "checkout.method.onepay": "OnePay 分期",
    "checkout.coupon.title": "您有优惠码吗？",
    "checkout.coupon.desc": "输入优惠码以抵扣本单金额",
    "checkout.coupon.placeholder": "输入优惠码",
    "checkout.coupon.apply": "使用",
    "checkout.coupon.checking": "校验中…",
    "checkout.coupon.applied": "优惠码 {code} 已应用",
    "checkout.coupon.remove": "移除",
    "checkout.coupon.invalid": "优惠码 {code} 无效或已过期。",
    "checkout.coupon.notApplicable": "优惠码 {code} 不适用于当前套餐。",
    "checkout.coupon.hiddenApplied": "链接优惠码 {code} 已应用，折扣将计入本单。",
    "checkout.coupon.hiddenInvalid": "链接优惠码 {code} 无法使用，本单未应用折扣。",
    "checkout.loginTitle": "登录后查看活动价",
    "checkout.loginDesc": "本页活动价仅对当前非会员开放。登录后，我们会重新读取你的会员身份和当前套餐价格。",
    "checkout.loginButton": "登录并查看价格",
    "checkout.memberTitle": "本页活动价不适用于当前账户",
    "checkout.memberDesc": "你的会员身份仍然有效，本单按当前套餐的普通应付金额结算。",
    "checkout.nonmemberPromo": "已享本页活动优惠",
    "checkout.identityGuest": "未登录",
    "checkout.identityNonmember": "非会员",
    "checkout.identityMember": "有效会员",
    "checkout.missingPromo": "本页没有可应用的有效优惠码，当前显示普通应付金额。",
    "checkout.summary": "订单摘要",
    "checkout.plan": "Dino Max",
    "checkout.plan.6m": "6 个月",
    "checkout.plan.1y": "1 年",
    "checkout.original": "套餐原价",
    "checkout.discount": "优惠码折扣",
    "checkout.total": "应付金额",
    "checkout.pay": "立即支付",
    "checkout.legal": "可随时取消 ·",
    "checkout.terms": "服务条款",
    "checkout.privacy": "隐私政策",
    "checkout.benefit1": "每周 5 节 AI 课程",
    "checkout.benefit2": "学习速度提升最高 1.7 倍",
    "checkout.benefit3": "全年 21 次 AI 能力评估",
    "checkout.benefit4": "按水平自动调整学习路径",
    "checkout.benefit5": "随时学习、练习与复习",
    "order.title": "订单已准备完成",
    "order.desc": "本单应付 {amount}，请继续完成支付。",
    "order.continue": "继续支付",
    "order.done": "支付请求已提交",
    "loginModal.title": "登录并重新报价",
    "loginModal.desc": "登录后会保留当前落地页、套餐和支付方式，并重新读取会员身份。",
    "loginModal.nonmember": "以非会员登录",
    "loginModal.member": "以会员登录",
    "legal.termsTitle": "服务条款",
    "legal.termsBody": "支付即表示您同意 Dino AI 服务条款。本期原型沿用现有支付与订阅规则。",
    "legal.privacyTitle": "隐私政策",
    "legal.privacyBody": "Dino AI 按现有隐私政策处理账户、订单与学习数据。",
    "mobile.title": "选择套餐",
    "mobile.desc": "购买后立即解锁 {name} 学习权益。",
    "mobile.six": "6 个月",
    "mobile.sixDesc": "适合持续练习与阶段提升",
    "mobile.year": "1 年",
    "mobile.yearDesc": "完整学习周期，更优惠",
    "mobile.coupon": "优惠码",
    "mobile.couponDesc": "输入优惠码抵扣本单",
    "mobile.couponApplied": "已使用 {code}",
    "mobile.continue": "继续",
    "mobile.checkout": "确认支付",
    "mobile.checkoutDesc": "核对待支付金额和支付方式。",
    "mobile.summary": "订单金额",
    "mobile.payment": "支付方式",
    "mobile.couponSheet": "使用优惠码",
    "mobile.couponSheetDesc": "输入当前套餐可用的优惠码。",
    "mobile.emptyCode": "请输入优惠码",
    "mobile.notConfigured": "当前页面不提供手动输入优惠码入口。"
    ,"mobile.loginTitle": "登录后查看活动价"
    ,"mobile.memberTitle": "本页活动价不适用于当前账户"
  },
  en: {
    "surface.admin": "Marketing Center",
    "surface.desktop": "Desktop checkout",
    "surface.mobile": "Mobile purchase",
    "surface.paylink": "Payment link",
    "surface.current": "Current page: {name}",
    "lang.label": "Language",
    "identity.label": "Preview identity",
    "identity.guest": "Signed out",
    "identity.nonmember": "Non-member",
    "identity.member": "Member",
    "common.close": "Close",
    "common.cancel": "Cancel",
    "common.save": "Save",
    "common.preview": "Preview",
    "common.copy": "Copy",
    "common.copyLink": "Copy link",
    "common.detail": "Details",
    "common.history": "History",
    "common.edit": "Edit",
    "common.back": "Back",
    "common.search": "Search",
    "common.all": "All",
    "common.none": "None",
    "common.optional": "Optional",
    "common.yes": "Yes",
    "common.no": "No",
    "common.on": "On",
    "common.off": "Off",
    "common.active": "Active",
    "common.payment": "Payment landing page",
    "common.acquisition": "Acquisition landing page",
    "common.channelType.sales": "Sales",
    "admin.menu.marketing": "Marketing Center",
    "admin.menu.channel": "Channels",
    "admin.menu.sku": "Channel SKU pricing",
    "admin.menu.landing": "Landing pages",
    "admin.menu.skin": "Landing page skins",
    "admin.menu.link": "Short links",
    "admin.section.growth": "Growth setup",
    "admin.section.traffic": "Traffic & conversion",
    "admin.footer.status": "Marketing Center operational",
    "admin.footer.account": "Operations admin",
    "admin.footer.language": "English",
    "admin.footer.accountEmail": "huhaihao@dinoai.ai",
    "admin.breadcrumb": "Marketing Center / Landing pages",
    "admin.title": "Landing Page Management",
    "admin.pageDesc": "Choose the page type first: acquisition pages link to a channel only; payment pages also link to SKUs and configure the promotion.",
    "admin.ruleTitle": "Creation rules:",
    "admin.new": "New landing page",
    "admin.notice": "Acquisition pages store only the channel, LP ID, and page settings. Payment pages also store the selected SKUs and carry a Promo Code only when “Use promo” is selected.",
    "admin.search.placeholder": "Landing page name / LP ID",
    "admin.filter.business": "Business line",
    "admin.filter.channelType": "Channel type",
    "admin.filter.channel": "Channel",
    "admin.filter.pageType": "Page type",
    "admin.filter.promo": "Promo setting",
    "admin.filter.more": "More filters",
    "admin.filter.less": "Fewer filters",
    "admin.filter.reset": "Reset filters",
    "admin.export": "Export",
    "admin.filter.count": "{count} pages",
    "admin.table.title": "Landing pages",
    "admin.table.name": "Landing page",
    "admin.table.business": "Business line",
    "admin.table.channelType": "Channel type",
    "admin.table.channel": "Channel",
    "admin.table.promo": "Promo Code",
    "admin.table.pageType": "Page type",
    "admin.table.skin": "Page style",
    "admin.table.id": "LP ID",
    "admin.table.creator": "Created by",
    "admin.table.updated": "Last updated",
    "admin.table.action": "Actions",
    "admin.empty": "No landing pages match the filters",
    "admin.promo.used": "Promo used",
    "admin.promo.unused": "No promo",
    "admin.form.new": "New landing page",
    "admin.form.edit": "Edit landing page",
    "admin.form.guideTitle": "Choose the page type before completing its settings.",
    "admin.form.guideDesc": "Acquisition pages only need a channel and page settings. Payment pages list every SKU in the channel plan and configure the promotion for the page.",
    "admin.form.desc": "Configure page ownership, products, the activity-price audience, and promo-code entry.",
    "admin.form.basic": "Basic information",
    "admin.form.basicDesc": "Saving keeps the existing LP ID or creates a new one.",
    "admin.form.name": "Landing page name",
    "admin.form.namePlaceholder": "e.g. Dino Max – VN regular",
    "admin.form.business": "Business line",
    "admin.form.channel": "Channel",
    "admin.form.channelType": "Channel type",
    "admin.form.pageType": "Page type",
    "admin.form.skin": "Page style",
    "admin.form.id": "LP ID",
    "admin.form.required": "This field is required",
    "admin.form.offer": "Promo settings",
    "admin.form.offerDesc": "The activity-price audience and manual entry are separate settings.",
    "admin.form.skuHelp": "SKUs come from the active pricing plan of the selected channel. Checkout reads prices and promotions from this page setting.",
    "admin.form.usePromoOption": "Use promo - {code}",
    "admin.form.noPromoOption": "No promo; sell at the full price",
    "admin.form.lpIdHelp": "Generated after saving. Each landing page has one immutable ID.",
    "admin.form.lpIdHelpEdit": "The LP ID is fixed after creation and cannot be changed.",
    "admin.form.confirmCreate": "Create",
    "admin.form.confirmSave": "Save changes",
    "admin.form.usePromo": "Use promo",
    "admin.form.usePromoHint": "The page carries its activity promotion. Whether buyers see the code input is controlled independently below.",
    "admin.form.noPromo": "No promo",
    "admin.form.audience": "Current non-members only",
    "admin.form.audienceHint": "When on, signed-out users must log in. Current members see the normal price while eligible non-members see the activity price.",
    "admin.form.audienceUnavailable": "This page has no page-level activity price, so the audience is all signed-in users.",
    "admin.form.showEntry": "Show promo-code entry",
    "admin.form.showEntryHint": "Controls manual entry only. Codes already supplied by the page or link are still validated and priced when this is off.",
    "admin.form.locked": "Not applicable",
    "admin.form.skus": "Products",
    "admin.form.skusDesc": "Checkout uses products available in the channel pricing plan.",
    "admin.form.sku": "Product",
    "admin.form.saleRule": "Sale rule",
    "admin.form.price": "Payable amount",
    "admin.form.addSku": "Add product",
    "admin.form.saved": "Landing page saved",
    "admin.form.saveError": "Complete the required fields",
    "admin.sku.six": "Dino Max · 6 months",
    "admin.sku.year": "Dino Max · 1 year",
    "admin.sku.channel": "Channel price",
    "admin.sku.price6": "₫ 5,999,000",
    "admin.sku.priceYear": "₫ 9,999,000",
    "detail.title": "Landing page details",
    "detail.name": "Landing page name",
    "detail.id": "LP ID",
    "detail.business": "Business line",
    "detail.channel": "Channel",
    "detail.type": "Page type",
    "detail.skin": "Page style",
    "detail.usePromo": "Use promo",
    "detail.audience": "Activity-price audience",
    "detail.showEntry": "Promo-code entry setting",
    "detail.effective": "Effective result",
    "detail.updated": "Last updated",
    "detail.show": "Shown",
    "detail.hide": "Hidden",
    "detail.legacy": "Shown by legacy rule",
    "history.title": "History",
    "history.subtitle": "Legacy records do not need backfilling; versions without the setting keep showing the entry.",
    "history.version": "Version {no}",
    "history.missing": "Promo-code entry setting not configured",
    "history.show": "Entry shown",
    "history.hide": "Entry hidden",
    "history.memberOnly": "Non-members only",
    "history.allUsers": "All users",
    "history.preview": "View this version at checkout",
    "history.current": "Current setting",
    "history.actor": "Changed by {name}",
    "copy.title": "Copy campaign link",
    "copy.desc": "The link reads the promo-code entry setting from this landing page.",
    "copy.link": "Campaign link",
    "copy.done": "Link copied",
    "copy.failed": "Copy failed. Select and copy the link.",
    "checkout.brand": "DINO",
    "checkout.brandAi": "AI",
    "checkout.title": "Confirm your order and pay",
    "checkout.paymentTitle": "Choose a payment method",
    "checkout.paymentDesc": "Choose the payment method you use most often.",
    "checkout.method.vietqr": "VietQR",
    "checkout.method.bank": "Bank transfer",
    "checkout.method.card": "Visa / Mastercard",
    "checkout.method.zalo": "ZaloPay",
    "checkout.method.atm": "Local ATM card",
    "checkout.method.onepay": "OnePay installments",
    "checkout.coupon.title": "Have a promo code?",
    "checkout.coupon.desc": "Enter a code to apply a discount to this order",
    "checkout.coupon.placeholder": "Enter promo code",
    "checkout.coupon.apply": "Apply",
    "checkout.coupon.checking": "Checking…",
    "checkout.coupon.applied": "Promo code {code} applied",
    "checkout.coupon.remove": "Remove",
    "checkout.coupon.invalid": "Promo code {code} is invalid or expired.",
    "checkout.coupon.notApplicable": "Promo code {code} does not apply to this product.",
    "checkout.coupon.hiddenApplied": "Link promo {code} is applied and included in this order.",
    "checkout.coupon.hiddenInvalid": "Link promo {code} cannot be used. No discount was applied.",
    "checkout.loginTitle": "Log in to view the activity price",
    "checkout.loginDesc": "This page's activity price is available to current non-members only. After login, we will recheck your membership and current product price.",
    "checkout.loginButton": "Log in and view price",
    "checkout.memberTitle": "This page's activity price does not apply to this account",
    "checkout.memberDesc": "Your membership is active, so this order uses the normal payable amount for the selected product.",
    "checkout.nonmemberPromo": "Page activity discount applied",
    "checkout.identityGuest": "Signed out",
    "checkout.identityNonmember": "Non-member",
    "checkout.identityMember": "Active member",
    "checkout.missingPromo": "No valid page promo is applied. The normal payable amount is shown.",
    "checkout.summary": "Order summary",
    "checkout.plan": "Dino Max",
    "checkout.plan.6m": "6 months",
    "checkout.plan.1y": "1 year",
    "checkout.original": "Original price",
    "checkout.discount": "Promo discount",
    "checkout.total": "Payable amount",
    "checkout.pay": "Pay now",
    "checkout.legal": "Cancel anytime ·",
    "checkout.terms": "Terms of Service",
    "checkout.privacy": "Privacy Policy",
    "checkout.benefit1": "5 AI lessons every week",
    "checkout.benefit2": "Up to 1.7× faster learning",
    "checkout.benefit3": "21 AI ability assessments per year",
    "checkout.benefit4": "Learning path adapts to your level",
    "checkout.benefit5": "Learn, practice, and review anytime",
    "order.title": "Order ready",
    "order.desc": "The payable amount is {amount}. Continue to complete payment.",
    "order.continue": "Continue to pay",
    "order.done": "Payment request submitted",
    "loginModal.title": "Log in and reprice",
    "loginModal.desc": "Login keeps the current landing page, product, and payment method, then rechecks membership.",
    "loginModal.nonmember": "Log in as non-member",
    "loginModal.member": "Log in as member",
    "legal.termsTitle": "Terms of Service",
    "legal.termsBody": "By paying, you agree to the Dino AI Terms of Service. This prototype follows the existing payment and subscription rules.",
    "legal.privacyTitle": "Privacy Policy",
    "legal.privacyBody": "Dino AI handles account, order, and learning data under the existing privacy policy.",
    "mobile.title": "Choose a plan",
    "mobile.desc": "Unlock {name} learning benefits immediately after purchase.",
    "mobile.six": "6 months",
    "mobile.sixDesc": "For steady practice and stage-by-stage progress",
    "mobile.year": "1 year",
    "mobile.yearDesc": "A complete learning cycle with better value",
    "mobile.coupon": "Promo code",
    "mobile.couponDesc": "Enter a code to apply a discount",
    "mobile.couponApplied": "{code} applied",
    "mobile.continue": "Continue",
    "mobile.checkout": "Confirm payment",
    "mobile.checkoutDesc": "Review the payable amount and payment method.",
    "mobile.summary": "Order amount",
    "mobile.payment": "Payment method",
    "mobile.couponSheet": "Apply promo code",
    "mobile.couponSheetDesc": "Enter a code available for this product.",
    "mobile.emptyCode": "Enter a promo code",
    "mobile.notConfigured": "This page does not provide manual promo-code entry.",
    "mobile.loginTitle": "Log in to view the activity price",
    "mobile.memberTitle": "The activity price does not apply to this account"
  }
};

function freshRows() {
  return [
    {
      id: "LP-VNMAX-SHOW",
      name: "Dino Max – VN regular",
      businessLine: "VN",
      channelType: "销售",
      channel: "Dino VN",
      pageType: "payment",
      skin: "VN_SKIN_MAX",
      usePromo: false,
      showPromo: true,
      audience: "all",
      presetCode: "",
      updated: "2026-12-01 10:20",
      history: [
        { version: "v3", date: "2026-12-01 10:20", actor: "Linh Nguyen", usePromo: false, showPromo: true, audience: "all", current: true },
        { version: "v2", date: "2026-11-26 16:42", actor: "Linh Nguyen", usePromo: false, showPromo: null, audience: null, current: false },
        { version: "v1", date: "2026-11-08 09:15", actor: "Minh Tran", usePromo: false, showPromo: null, audience: null, current: false }
      ]
    },
    {
      id: "LP-VNMAX-HIDE",
      name: "Dino Max – VN clean",
      businessLine: "VN",
      channelType: "销售",
      channel: "Dino VN",
      pageType: "payment",
      skin: "VN_SKIN_MAX",
      usePromo: true,
      showPromo: false,
      audience: "all",
      presetCode: "DINO10",
      updated: "2026-12-01 09:48",
      history: [
        { version: "v2", date: "2026-12-01 09:48", actor: "Linh Nguyen", usePromo: true, showPromo: false, audience: "all", current: true },
        { version: "v1", date: "2026-11-10 11:18", actor: "Linh Nguyen", usePromo: false, showPromo: null, audience: null, current: false }
      ]
    },
    {
      id: "LP-VNMAX-LEGACY",
      name: "Dino Max – VN legacy",
      businessLine: "VN",
      channelType: "销售",
      channel: "Dino VN",
      pageType: "payment",
      skin: "VN_SKIN_MAX",
      usePromo: false,
      showPromo: null,
      audience: null,
      presetCode: "",
      updated: "2026-10-18 14:03",
      history: [
        { version: "v1", date: "2026-10-18 14:03", actor: "Minh Tran", usePromo: false, showPromo: null, audience: null, current: true }
      ]
    },
    {
      id: "LP-KRMAX-PROMO",
      name: "Dino Max – KR campaign",
      businessLine: "KR",
      channelType: "销售",
      channel: "Edu Fair",
      pageType: "payment",
      skin: "KR_SKIN_A",
      usePromo: true,
      showPromo: false,
      audience: "all",
      presetCode: "DINO10",
      updated: "2026-11-29 17:35",
      history: [
        { version: "v2", date: "2026-11-29 17:35", actor: "Jiyoon Park", usePromo: true, showPromo: false, audience: "all", current: true },
        { version: "v1", date: "2026-11-12 10:04", actor: "Jiyoon Park", usePromo: false, showPromo: false, audience: null, current: false }
      ]
    },
    {
      id: "LP-TCZQVXL535",
      name: "Dino Pro – SA member test",
      businessLine: "SA",
      channelType: "销售",
      channel: "Dino SA",
      pageType: "payment",
      skin: "SA_SKIN_B",
      usePromo: true,
      showPromo: true,
      audience: "nonMembers",
      presetCode: "DINOU835",
      updated: "2026-12-01 11:05",
      history: [
        { version: "v2", date: "2026-12-01 11:05", actor: "Linh Nguyen", usePromo: true, showPromo: true, audience: "nonMembers", current: true },
        { version: "v1", date: "2026-11-28 15:20", actor: "Linh Nguyen", usePromo: true, showPromo: true, audience: "all", current: false }
      ]
    }
  ];
}

function loadState() {
  let rows = freshRows();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (Array.isArray(saved) && saved.length) rows = saved;
  } catch {}

  const params = new URLSearchParams(location.search);
  const requestedSurface = params.get("surface");
  const requestedLp = params.get("lp");
  const requestedPromo = params.get("promo");
  const requestedViewer = params.get("viewer");
  const surface = ["admin", "checkout", "mobile", "paylink"].includes(requestedSurface) ? requestedSurface : "admin";
  const activeLp = rows.some((row) => row.id === requestedLp) ? requestedLp : "LP-VNMAX-SHOW";
  const identity = ["guest", "nonmember", "member"].includes(requestedViewer) ? requestedViewer : "nonmember";

  return {
    lang: localStorage.getItem(LANG_KEY) === "en" ? "en" : "zh",
    rows,
    surface,
    identity,
    adminView: "list",
    crmMenuOpen: false,
    activeLp,
    filters: { q: "", business: "", channelType: "", channel: "", pageType: "", promo: "" },
    advanced: false,
    draft: null,
    previewOverride: null,
    overlay: null,
    couponOpen: false,
    couponInput: requestedPromo || "",
    appliedCode: "",
    couponError: "",
    couponChecking: false,
    paymentMethod: "bank",
    mobileStage: "plans",
    mobilePlan: "6m",
    mobilePayment: "bank",
    checkoutPlan: "",
    legalModal: null
  };
}

let state = loadState();

function t(key, vars = {}) {
  let value = I18N[state.lang][key] || key;
  Object.entries(vars).forEach(([name, replacement]) => {
    value = value.replaceAll(`{${name}}`, String(replacement));
  });
  return value;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function effectiveShow(row) {
  if (!row) return true;
  return row.showPromo !== false;
}

function findRow(id) {
  return state.rows.find((row) => row.id === id);
}

function activeConfig() {
  if (state.adminView === "form" && state.draft) {
    return { ...state.draft, showPromo: state.draft.showPromo };
  }
  if (state.previewOverride) return state.previewOverride;
  return findRow(state.activeLp) || state.rows[0] || { id: "LP-VNMAX-SHOW", name: "Dino Max", usePromo: false, showPromo: true };
}

function persistRows() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.rows));
}

function formatVnd(amount, language = state.lang) {
  return new Intl.NumberFormat(language === "en" ? "en-US" : "vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0
  }).format(amount);
}

function syncUrl() {
  const params = new URLSearchParams();
  params.set("surface", state.surface);
  params.set("lp", activeConfig().id);
  params.set("viewer", state.identity);
  if (state.appliedCode) params.set("promo", state.appliedCode);
  history.replaceState(null, "", `${location.pathname}?${params.toString()}`);
}

function icon(name, size = 17) {
  const paths = {
    admin: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    desktop: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    mobile: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
    megaphone: '<path d="m3 11 18-5v12L3 14v-3Z"/><path d="M11.6 16.8 10 21H7l-1.5-6"/>',
    channel: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
    price: '<path d="M20 12V7a2 2 0 0 0-2-2H7l-4 4v6l5 5h7l5-5Z"/><circle cx="15" cy="9" r="1.5"/>',
    page: '<path d="M6 2h8l5 5v15H6z"/><path d="M14 2v6h6M9 13h7M9 17h7"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.2 1.2"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.2-1.2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    alert: '<path d="M12 3 2.5 20h19Z"/><path d="M12 9v5M12 17.4v.1"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    check: '<path d="m5 12 4 4L19 6"/>'
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ""}</svg>`;
}

function renderSurfaceBar() {
  const config = activeConfig();
  document.getElementById("surface-bar").innerHTML = `
    <div class="surface-brand">
      <span class="brand-dot">D</span>
      <span class="brand-name">Dino Growth</span>
    </div>
    <nav class="surface-tabs" aria-label="${t("lang.label")}">
      <button class="surface-tab ${state.surface === "admin" ? "active" : ""}" data-action="surface" data-value="admin" title="${t("surface.admin")}" aria-label="${t("surface.admin")}">
        ${icon("admin")}<span>${t("surface.admin")}</span>
      </button>
      <button class="surface-tab ${state.surface === "checkout" ? "active" : ""}" data-action="surface" data-value="checkout" title="${t("surface.desktop")}" aria-label="${t("surface.desktop")}">
        ${icon("desktop")}<span>${t("surface.desktop")}</span>
      </button>
      <button class="surface-tab ${state.surface === "mobile" ? "active" : ""}" data-action="surface" data-value="mobile" title="${t("surface.mobile")}" aria-label="${t("surface.mobile")}">
        ${icon("mobile")}<span>${t("surface.mobile")}</span>
      </button>
      <button class="surface-tab ${state.surface === "paylink" ? "active" : ""}" data-action="surface" data-value="paylink" title="${t("surface.paylink")}" aria-label="${t("surface.paylink")}">
        ${icon("link")}<span>${t("surface.paylink")}</span>
      </button>
    </nav>
    <div class="surface-meta">
      <div class="surface-page">${t("surface.current", { name: escapeHtml(config.name) })}</div>
      <label class="identity-picker" title="${t("identity.label")}">
        <span>${t("identity.label")}</span>
        <select id="identity-selector" aria-label="${t("identity.label")}">
          <option value="guest" ${state.identity === "guest" ? "selected" : ""}>${t("identity.guest")}</option>
          <option value="nonmember" ${state.identity === "nonmember" ? "selected" : ""}>${t("identity.nonmember")}</option>
          <option value="member" ${state.identity === "member" ? "selected" : ""}>${t("identity.member")}</option>
        </select>
      </label>
      <div class="lang-switch" aria-label="${t("lang.label")}">
        <button class="lang-btn ${state.lang === "zh" ? "active" : ""}" data-action="lang" data-value="zh">中</button>
        <button class="lang-btn ${state.lang === "en" ? "active" : ""}" data-action="lang" data-value="en">EN</button>
      </div>
    </div>
  `;
}

function renderAdmin() {
  document.getElementById("app").innerHTML = `
    <div class="crm-shell">
      <header class="crm-topbar">
        <button class="crm-menu-btn" data-action="toggle-crm-menu" aria-label="${t("admin.menu.marketing")}">
          <span></span><span></span><span></span>
        </button>
        <div class="crm-topbar-right">
          <div class="crm-lang">${t("admin.footer.language")}</div>
          <div class="crm-account">${t("admin.footer.accountEmail")}</div>
        </div>
      </header>
      <main class="crm-main">
        ${renderLandingList()}
      </main>
      ${state.crmMenuOpen ? `
        <div class="crm-menu-layer" data-action="close-crm-menu" data-backdrop="true">
          <aside class="crm-menu-panel" data-overlay-panel>
            <div class="crm-menu-brand">Dino <b>CRM</b></div>
            <div class="crm-menu-group">
              <strong>${t("admin.menu.marketing")}</strong>
              <button class="active">${t("admin.menu.landing")}</button>
            </div>
          </aside>
        </div>
      ` : ""}
    </div>
  `;
}

function renderLandingList() {
  const rows = filteredRows();
  return `
    <div class="lp-page-heading">
      <div>
        <h1>${t("admin.title")}</h1>
        <p>${t("admin.pageDesc")}</p>
      </div>
      <button class="btn btn-primary" data-action="new-lp">${icon("plus", 15)}${t("admin.new")}</button>
    </div>
    <div class="lp-rule-banner"><strong>${t("admin.ruleTitle")}</strong><span>${t("admin.notice")}</span></div>
    <section class="panel filter-panel">
      <div class="filters">
        <label class="search-wrap">
          ${icon("search", 15)}
          <input class="input" id="filter-q" data-filter="q" value="${escapeHtml(state.filters.q)}" placeholder="${t("admin.search.placeholder")}" aria-label="${t("admin.search.placeholder")}">
        </label>
        <select class="select" data-filter="business" aria-label="${t("admin.filter.business")}">
          <option value="">${t("admin.filter.business")}</option>
          ${uniqueValues("businessLine").map((value) => `<option value="${escapeHtml(value)}" ${state.filters.business === value ? "selected" : ""}>${businessLineLabel(value)}</option>`).join("")}
        </select>
        <select class="select" data-filter="channelType" aria-label="${t("admin.filter.channelType")}">
          <option value="">${t("admin.filter.channelType")}</option>
          ${uniqueValues("channelType").map((value) => `<option value="${escapeHtml(value)}" ${state.filters.channelType === value ? "selected" : ""}>${channelTypeLabel(value)}</option>`).join("")}
        </select>
        <select class="select" data-filter="channel" aria-label="${t("admin.filter.channel")}">
          <option value="">${t("admin.filter.channel")}</option>
          ${uniqueValues("channel").map((value) => `<option value="${escapeHtml(value)}" ${state.filters.channel === value ? "selected" : ""}>${escapeHtml(value)}</option>`).join("")}
        </select>
        <select class="select" data-filter="pageType" aria-label="${t("admin.filter.pageType")}">
          <option value="">${t("admin.filter.pageType")}</option>
          <option value="payment" ${state.filters.pageType === "payment" ? "selected" : ""}>${t("common.payment")}</option>
        </select>
        <button class="btn" data-action="toggle-advanced">${state.advanced ? t("admin.filter.less") : t("admin.filter.more")}</button>
      </div>
      <div class="advanced-filters ${state.advanced ? "open" : ""}">
        <select class="select" data-filter="promo" aria-label="${t("admin.filter.promo")}">
          <option value="">${t("admin.filter.promo")}</option>
          <option value="used" ${state.filters.promo === "used" ? "selected" : ""}>${t("admin.promo.used")}</option>
          <option value="unused" ${state.filters.promo === "unused" ? "selected" : ""}>${t("admin.promo.unused")}</option>
        </select>
      </div>
      <div class="filter-foot">
        <div class="filter-left">
          <button class="text-btn" data-action="reset-filters">${t("admin.filter.reset")}</button>
          <button class="btn btn-small" data-action="export-lp">${t("admin.export")}</button>
        </div>
        <span class="filter-count">${t("admin.filter.count", { count: rows.length })}</span>
      </div>
    </section>
    <section class="panel table-panel">
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>${t("admin.table.name")}</th>
              <th>${t("admin.table.business")}</th>
              <th>${t("admin.table.channelType")}</th>
              <th>${t("admin.table.channel")}</th>
              <th>${t("admin.table.promo")}</th>
              <th>${t("admin.table.pageType")}</th>
              <th>${t("admin.table.skin")}</th>
              <th>${t("admin.table.id")}</th>
              <th>${t("admin.table.creator")}</th>
              <th>${t("admin.table.updated")}</th>
              <th>${t("admin.table.action")}</th>
            </tr>
          </thead>
          <tbody>
            ${rows.length ? rows.map(renderRow).join("") : `<tr><td colspan="11" class="empty-row">${t("admin.empty")}</td></tr>`}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderRow(row) {
  return `
    <tr>
      <td><span class="lp-name">${escapeHtml(row.name)}</span><span class="lp-sub">${t("common.active")}</span></td>
      <td>${businessLineLabel(row.businessLine)}</td>
      <td><span class="channel-tag">${channelTypeLabel(row.channelType)}</span></td>
      <td>${escapeHtml(row.channel)}</td>
      <td><span class="promo-tag ${row.usePromo ? "on" : "off"}">${row.usePromo ? t("admin.promo.used") : t("admin.promo.unused")}</span></td>
      <td><span class="page-tag">${row.pageType === "payment" ? t("common.payment") : t("common.acquisition")}</span></td>
      <td>${escapeHtml(row.skin)}</td>
      <td><span class="mono">${escapeHtml(row.id)}</span></td>
      <td>${escapeHtml(row.createdBy || "qa246-all")}</td>
      <td><span class="cell-time">${escapeHtml(row.updated || "—")}</span><span class="lp-sub">${escapeHtml(row.updatedBy || "qa246-all")}</span></td>
      <td>
        <div class="row-actions">
          <button class="row-link" data-action="detail-lp" data-id="${row.id}">${t("common.detail")}</button>
          <button class="row-link" data-action="history-lp" data-id="${row.id}">${t("common.history")}</button>
          <button class="row-link" data-action="edit-lp" data-id="${row.id}">${t("common.edit")}</button>
          <button class="row-link" data-action="copy-lp" data-id="${row.id}">${t("common.copyLink")}</button>
        </div>
      </td>
    </tr>
  `;
}

function uniqueValues(key) {
  return [...new Set(state.rows.map((row) => row[key]).filter(Boolean))];
}

function channelTypeLabel(value) {
  return value === "销售" ? t("common.channelType.sales") : escapeHtml(value);
}

function businessLineLabel(value) {
  const labels = {
    VN: state.lang === "en" ? "Vietnam" : "越南",
    KR: state.lang === "en" ? "Korea" : "韩国",
    TH: state.lang === "en" ? "Thailand" : "泰国",
    MY: state.lang === "en" ? "Malaysia" : "马来",
    SA: state.lang === "en" ? "Saudi Arabia" : "沙特",
    HK: state.lang === "en" ? "Hong Kong" : "香港",
    JP: state.lang === "en" ? "Japan" : "日本",
    SG: state.lang === "en" ? "Singapore" : "新加坡",
    ID: state.lang === "en" ? "Indonesia" : "印尼"
  };
  return labels[value] || escapeHtml(value);
}

function filteredRows() {
  const q = state.filters.q.trim().toLowerCase();
  return state.rows.filter((row) => {
    if (q && !`${row.name} ${row.id}`.toLowerCase().includes(q)) return false;
    if (state.filters.business && row.businessLine !== state.filters.business) return false;
    if (state.filters.channelType && row.channelType !== state.filters.channelType) return false;
    if (state.filters.channel && row.channel !== state.filters.channel) return false;
    if (state.filters.pageType && row.pageType !== state.filters.pageType) return false;
    if (state.filters.promo === "used" && !row.usePromo) return false;
    if (state.filters.promo === "unused" && row.usePromo) return false;
    return true;
  });
}

function renderLandingForm() {
  const draft = state.draft || createDraft();
  const showEntry = draft.showPromo !== false;
  const audienceRestricted = draft.usePromo && draft.audience === "nonMembers";
  const product = productFor(draft);
  return `
    <div class="lp-config-backdrop" data-action="close-lp-form" data-backdrop="true">
      <section class="lp-config-dialog" role="dialog" aria-modal="true" aria-labelledby="lp-config-title" data-overlay-panel>
        <header class="lp-config-head">
          <h2 id="lp-config-title">${draft.isNew ? t("admin.form.new") : t("admin.form.edit")}</h2>
          <button class="icon-btn" data-action="close-lp-form" aria-label="${t("common.close")}">${icon("close", 16)}</button>
        </header>
        <div class="lp-config-body">
          <div class="lp-form-guide">
            <b>${t("admin.form.guideTitle")}</b>
            <span>${t("admin.form.guideDesc")}</span>
          </div>
          <div class="lp-form-grid">
            <div class="lp-form-field" id="field-business">
              <label for="form-business"><span class="required">*</span> 1. ${t("admin.form.business")}</label>
              <select class="select" id="form-business" data-form="businessLine">
                <option value="VN" ${draft.businessLine === "VN" ? "selected" : ""}>越南</option>
                <option value="KR" ${draft.businessLine === "KR" ? "selected" : ""}>韩国</option>
                <option value="TH" ${draft.businessLine === "TH" ? "selected" : ""}>泰国</option>
                <option value="MY" ${draft.businessLine === "MY" ? "selected" : ""}>马来</option>
                <option value="SA" ${draft.businessLine === "SA" ? "selected" : ""}>沙特</option>
              </select>
              <p class="field-error">${t("admin.form.required")}</p>
            </div>
            <div class="lp-form-field">
              <label><span class="required">*</span> 2. ${t("admin.form.channelType")}</label>
              <select class="select" disabled><option>${t("common.channelType.sales")}</option></select>
            </div>
            <div class="lp-form-field span2" id="field-channel">
              <label for="form-channel"><span class="required">*</span> 3. ${t("admin.form.channel")}</label>
              <select class="select" id="form-channel" data-form="channel">
                <option value="Dino VN" ${draft.channel === "Dino VN" ? "selected" : ""}>Dino VN</option>
                <option value="Edu Fair" ${draft.channel === "Edu Fair" ? "selected" : ""}>Edu Fair</option>
                <option value="KOL Thailand" ${draft.channel === "KOL Thailand" ? "selected" : ""}>KOL Thailand</option>
                <option value="KOL Malaysia" ${draft.channel === "KOL Malaysia" ? "selected" : ""}>KOL Malaysia</option>
                <option value="Dino SA" ${draft.channel === "Dino SA" ? "selected" : ""}>Dino SA</option>
              </select>
              <p class="field-error">${t("admin.form.required")}</p>
            </div>
            <div class="lp-form-field">
              <label for="form-page-type"><span class="required">*</span> 4. ${t("admin.form.pageType")}</label>
              <select class="select" id="form-page-type" data-page-type>
                <option value="acquisition" ${draft.pageType !== "payment" ? "selected" : ""}>${t("common.acquisition")}</option>
                <option value="payment" ${draft.pageType === "payment" ? "selected" : ""}>${t("common.payment")}</option>
              </select>
            </div>
            <div class="lp-form-field">
              <label for="form-skin"><span class="required">*</span> 5. ${t("admin.form.skin")}</label>
              <select class="select" id="form-skin" data-form="skin">
                <option value="VN_SKIN_MAX" ${draft.skin === "VN_SKIN_MAX" ? "selected" : ""}>开发测试 ---- 越南基本配置</option>
                <option value="KR_SKIN_A" ${draft.skin === "KR_SKIN_A" ? "selected" : ""}>开发测试 ---- 韩国基本配置</option>
                <option value="TH_SKIN_B" ${draft.skin === "TH_SKIN_B" ? "selected" : ""}>开发测试 ---- 泰国基本配置</option>
                <option value="MY_SKIN_A" ${draft.skin === "MY_SKIN_A" ? "selected" : ""}>开发测试 ---- 马来基本配置</option>
                <option value="SA_SKIN_B" ${draft.skin === "SA_SKIN_B" ? "selected" : ""}>开发测试 ---- 沙特基本配置</option>
              </select>
            </div>
            ${draft.pageType === "payment" ? `
              <div class="lp-form-field span2">
                <label>6. ${t("admin.form.skus")}</label>
                <div class="lp-sku-grid">
                  ${product.plans.map((plan) => `
                    <article class="lp-sku-card">
                      <div class="lp-sku-title">${product.name} · ${planLabel(plan)}</div>
                      <code>${escapeHtml(product.name.toLowerCase().replaceAll(" ", "-"))}-${plan.id}</code>
                      <div class="lp-sku-meta">
                        <span><i>${t("admin.form.saleRule")}</i>${t("admin.sku.channel")}</span>
                        <span><i>${t("admin.form.price")}</i><b>${formatMoney(draft.usePromo ? plan.activity : plan.normal, product.currency)}</b></span>
                      </div>
                    </article>
                  `).join("")}
                </div>
                <p class="field-help">${t("admin.form.skuHelp")}</p>
              </div>
              <div class="lp-form-field span2">
                <label for="form-use-promo">7. ${t("admin.form.usePromo")}</label>
                <select class="select" id="form-use-promo" data-use-promo-select>
                  <option value="true" ${draft.usePromo ? "selected" : ""}>${t("admin.form.usePromoOption", { code: draft.presetCode || product.presetCode || "—" })}</option>
                  <option value="false" ${!draft.usePromo ? "selected" : ""}>${t("admin.form.noPromoOption")}</option>
                </select>
                <p class="field-help">${t("admin.form.usePromoHint")}</p>
              </div>
              <div class="lp-form-field span2">
                <label>8. ${t("admin.form.audience")}</label>
                <div class="lp-switch-row ${draft.usePromo ? "" : "is-disabled"}">
                  <div>
                    <strong>${audienceRestricted ? t("history.memberOnly") : t("history.allUsers")}</strong>
                    <p>${draft.usePromo ? t("admin.form.audienceHint") : t("admin.form.audienceUnavailable")}</p>
                  </div>
                  <button class="switch ${audienceRestricted ? "on" : ""}" ${draft.usePromo ? "" : "disabled"} data-action="toggle-audience" role="switch" aria-checked="${audienceRestricted}" aria-label="${t("admin.form.audience")}"></button>
                </div>
              </div>
              <div class="lp-form-field span2">
                <label>9. ${t("admin.form.showEntry")}</label>
                <div class="lp-switch-row">
                  <div>
                    <strong>${showEntry ? t("common.on") : t("common.off")}</strong>
                    <p>${t("admin.form.showEntryHint")}</p>
                  </div>
                  <button class="switch ${showEntry ? "on" : ""}" data-action="toggle-show-entry" role="switch" aria-checked="${showEntry}" aria-label="${t("admin.form.showEntry")}"></button>
                </div>
              </div>
            ` : ""}
            <div class="lp-form-field span2">
              <label>${t("admin.form.id")}</label>
              <div class="lp-code-row">
                <input class="input mono" value="${draft.isNew ? "—" : escapeHtml(draft.id)}" readonly>
                <button class="btn" data-action="copy-lp-id" ${draft.isNew ? "disabled" : ""}>${t("common.copy")}</button>
              </div>
              <p class="field-help">${draft.isNew ? t("admin.form.lpIdHelp") : t("admin.form.lpIdHelpEdit")}</p>
            </div>
            <div class="lp-form-field span2" id="field-name">
              <label for="form-name"><span class="required">*</span> ${t("admin.form.name")}</label>
              <input class="input" id="form-name" data-form="name" value="${escapeHtml(draft.name)}" placeholder="${t("admin.form.namePlaceholder")}" maxlength="80">
              <p class="field-error">${t("admin.form.required")}</p>
            </div>
          </div>
        </div>
        <footer class="lp-config-foot">
          <button class="btn" data-action="cancel-form">${t("common.cancel")}</button>
          <button class="btn btn-primary" data-action="save-form">${draft.isNew ? t("admin.form.confirmCreate") : t("admin.form.confirmSave")}</button>
        </footer>
      </section>
    </div>
  `;
}

function createDraft() {
  return {
    id: `LP-NEW${String(state.rows.length + 1).padStart(3, "0")}`,
    name: "",
    businessLine: "VN",
    channelType: "销售",
    channel: "Dino VN",
    pageType: "acquisition",
    skin: "VN_SKIN_MAX",
    usePromo: false,
    showPromo: true,
    audience: "all",
    presetCode: "",
    updated: "",
    history: [],
    isNew: true
  };
}

const PROMOS = {
  DINO10: { type: "percent", value: 0.1 },
  SAVE500: { type: "fixed", value: 500000 },
  DINOU835: { type: "activity", value: 0 },
  KR20: { type: "notApplicable", value: 0 },
  EXPIRED: { type: "invalid", value: 0 }
};

function evaluatePromo(code, row) {
  const normalized = String(code || "").trim().toUpperCase();
  if (!normalized) return { code: "", discount: 0, valid: false, error: "" };
  const promo = PROMOS[normalized];
  if (!promo || promo.type === "invalid") {
    return { code: normalized, discount: 0, valid: false, error: "invalid" };
  }
  if (promo.type === "notApplicable" || (row.businessLine === "VN" && normalized === "KR20")) {
    return { code: normalized, discount: 0, valid: false, error: "notApplicable" };
  }
  return { code: normalized, promo, discount: 0, valid: true, error: "" };
}

function productFor(row) {
  if (row.businessLine === "SA") {
    return {
      name: "Dino Pro",
      currency: "SAR",
      defaultPlan: "1y",
      presetCode: "DINOU835",
      plans: [
        { id: "1m", label: "1 个月", labelEn: "1 month", normal: 17999, activity: 16199 },
        { id: "3m", label: "3 个月", labelEn: "3 months", normal: 42999, activity: 38699 },
        { id: "1y", label: "1 年", labelEn: "1 year", normal: 79900, activity: 63920 }
      ],
      benefits: ["checkout.benefit1", "checkout.benefit2", "checkout.benefit3", "checkout.benefit4", "checkout.benefit5"]
    };
  }
  return {
    name: "Dino Max",
    currency: "VND",
    defaultPlan: "6m",
    presetCode: row.presetCode || "DINO10",
    plans: [
      { id: "6m", label: "6 个月", labelEn: "6 months", normal: 5999000, activity: 5399100 },
      { id: "1y", label: "1 年", labelEn: "1 year", normal: 9999000, activity: 8999100 }
    ],
    benefits: ["checkout.benefit1", "checkout.benefit2", "checkout.benefit3", "checkout.benefit4", "checkout.benefit5"]
  };
}

function planLabel(plan) {
  return state.lang === "en" ? plan.labelEn : plan.label;
}

function formatMoney(amount, currency) {
  if (currency === "SAR") {
    const value = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount / 100);
    return `${value} SAR`;
  }
  return formatVnd(amount);
}

function activePlan(product) {
  const preferred = state.surface === "mobile" ? state.mobilePlan : state.checkoutPlan;
  return product.plans.find((plan) => plan.id === preferred)
    || product.plans.find((plan) => plan.id === product.defaultPlan)
    || product.plans[0];
}

function promoCodeFor(row, product) {
  if (state.couponInput && state.couponError) return "";
  return state.appliedCode || (row.usePromo ? product.presetCode : "") || "";
}

function quoteFor(row, product, plan, platform = state.surface) {
  const guarded = Boolean(row.usePromo && row.audience === "nonMembers");
  const loginRequired = state.identity === "guest" && (guarded || platform !== "paylink");
  if (loginRequired) {
    return { access: "login", guarded, plan, normal: plan.normal, activity: plan.activity, total: null, code: "", codeValid: false };
  }
  const eligible = !guarded || state.identity === "nonmember";
  const rawCode = promoCodeFor(row, product);
  const promo = evaluatePromo(rawCode, row);
  const codeValid = eligible && promo.valid;
  const total = codeValid ? plan.activity : plan.normal;
  return {
    access: eligible ? "priced" : "memberBlocked",
    guarded,
    plan,
    normal: plan.normal,
    activity: plan.activity,
    total,
    code: promoCodeFor(row, product),
    codeValid,
    codeVisible: eligible && effectiveShow(row),
    discount: codeValid ? Math.max(0, plan.normal - plan.activity) : 0
  };
}

function applyPromo(rawCode, options = {}) {
  const code = String(rawCode || "").trim().toUpperCase();
  if (!code) {
    state.couponError = "empty";
    state.couponOpen = true;
    render();
    renderOverlay();
    return;
  }
  state.couponChecking = true;
  state.couponError = "";
  state.couponInput = code;
  render();
  renderOverlay();
  window.setTimeout(() => {
    const result = evaluatePromo(code, activeConfig());
    state.couponChecking = false;
    state.couponInput = code;
    if (result.valid) {
      state.appliedCode = code;
      state.couponError = "";
      state.couponOpen = false;
      if (options.closeSheet) state.overlay = null;
      showToast(t("checkout.coupon.applied", { code }));
    } else {
      state.appliedCode = "";
      state.couponError = result.error;
      state.couponOpen = true;
    }
    render();
    renderOverlay();
  }, 320);
}

function couponErrorText(code = state.couponInput) {
  if (state.couponError === "notApplicable") {
    return t("checkout.coupon.notApplicable", { code: escapeHtml(code || "—") });
  }
  if (state.couponError === "empty") return t("mobile.emptyCode");
  return t("checkout.coupon.invalid", { code: escapeHtml(code || "—") });
}

function renderCheckout() {
  const row = activeConfig();
  const product = productFor(row);
  const plan = activePlan(product);
  const quote = quoteFor(row, product, plan);
  state.currentTotal = quote.total || plan.normal;
  state.currentCurrency = product.currency;
  if (quote.access === "login") {
    document.getElementById("app").innerHTML = renderLoginGate(row, product, plan);
    return;
  }
  const hasApplied = quote.codeValid;
  const couponOpen = state.couponOpen || hasApplied || Boolean(state.couponError && quote.codeVisible);
  document.getElementById("app").innerHTML = `
    <section class="checkout-page">
      <div class="checkout-shell">
        <div class="checkout-brand">${t("checkout.brand")} <span>${t("checkout.brandAi")}</span></div>
        <h1 class="checkout-title">${t("checkout.title")}</h1>
        <div class="checkout-grid">
          <div>
            <section class="checkout-card">
              <h2>${t("checkout.paymentTitle")}</h2>
              <p class="card-desc">${t("checkout.paymentDesc")}</p>
              <div class="payment-grid">
                ${renderPaymentMethods("desktop")}
              </div>
              ${quote.access === "memberBlocked" ? `
                <div class="coupon-error-standalone member-notice">
                  <strong>${t("checkout.memberTitle")}</strong>
                  <span>${t("checkout.memberDesc")}</span>
                </div>
              ` : ""}
              ${quote.codeVisible ? renderDesktopCoupon(couponOpen, quote) : ""}
              ${!quote.codeVisible && hasApplied ? `
                <div class="coupon-applied">
                  <span><strong>${t("checkout.nonmemberPromo")}</strong><br>${t("checkout.coupon.hiddenApplied", { code: escapeHtml(quote.code) })}</span>
                </div>
              ` : ""}
              ${!quote.codeVisible && !hasApplied && row.usePromo && quote.access !== "memberBlocked" ? `<div class="coupon-error-standalone">${t("checkout.missingPromo")}</div>` : ""}
              ${!quote.codeVisible && state.couponError ? `<div class="coupon-error-standalone">${couponErrorText()}</div>` : ""}
              <button class="pay-button" data-action="desktop-pay">${t("checkout.pay")}</button>
            </section>
            <div class="legal">
              ${t("checkout.legal")}
              <button data-action="legal" data-value="terms">${t("checkout.terms")}</button>
              ·
              <button data-action="legal" data-value="privacy">${t("checkout.privacy")}</button>
            </div>
          </div>
          <aside class="summary-card">
            <h2>${t("checkout.summary")}</h2>
            ${product.plans.length > 1 ? `
              <div class="checkout-plan-switch">
                ${product.plans.map((option) => `<button class="${option.id === plan.id ? "active" : ""}" data-action="select-checkout-plan" data-value="${option.id}">${planLabel(option)}</button>`).join("")}
              </div>
            ` : ""}
            <div class="plan-card" style="margin-top:18px">
              <h3>${product.name}</h3>
              <ul class="benefits">
                ${product.benefits.map((key) => `<li>${t(key)}</li>`).join("")}
              </ul>
            </div>
            <div class="price-lines">
              <div class="price-row"><span>${planLabel(plan)}</span><span class="amount">${formatMoney(plan.normal, product.currency)}</span></div>
              ${quote.discount > 0 ? `<div class="price-row discount"><span>${t("checkout.discount")}</span><span class="amount">−${formatMoney(quote.discount, product.currency)}</span></div>` : ""}
              <div class="price-row total"><span>${t("checkout.total")}</span><span class="amount">${formatMoney(quote.total, product.currency)}</span></div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  `;
}

function renderLoginGate(row, product, plan) {
  return `
    <section class="checkout-page login-gate-page">
      <div class="checkout-shell">
        <div class="checkout-brand">${t("checkout.brand")} <span>${t("checkout.brandAi")}</span></div>
        <div class="login-gate-card">
          <div class="login-gate-icon">${icon("desktop", 28)}</div>
          <div>
            <h1>${t("checkout.loginTitle")}</h1>
            <p>${t("checkout.loginDesc")}</p>
            <div class="login-product-line">${product.name} · ${planLabel(plan)}</div>
          </div>
          <button class="btn btn-primary" data-action="login-gate">${t("checkout.loginButton")}</button>
        </div>
      </div>
    </section>
  `;
}

function renderDesktopCoupon(open, quote) {
  return `
    <div class="coupon-card ${open ? "open" : ""}">
      <button class="coupon-toggle" data-action="toggle-coupon" aria-expanded="${open}">
        <span>
          <strong>${quote.codeValid ? t("checkout.nonmemberPromo") : t("checkout.coupon.title")}</strong>
          <span>${quote.codeValid ? t("checkout.coupon.hiddenApplied", { code: escapeHtml(quote.code) }) : t("checkout.coupon.desc")}</span>
        </span>
        <span class="coupon-plus">${open ? "−" : "+"}</span>
      </button>
      <div class="coupon-body">
        ${quote.codeValid ? `
          <div class="coupon-applied">
            <strong>${t("checkout.coupon.applied", { code: escapeHtml(quote.code) })}</strong>
          </div>
        ` : `
          <div class="coupon-input-row">
            <input class="input" id="desktop-coupon-input" value="${escapeHtml(state.couponInput)}" placeholder="${t("checkout.coupon.placeholder")}" aria-label="${t("checkout.coupon.placeholder")}">
            <button class="btn btn-primary" data-action="apply-coupon" ${state.couponChecking ? "disabled" : ""}>${state.couponChecking ? t("checkout.coupon.checking") : t("checkout.coupon.apply")}</button>
          </div>
          ${state.couponError ? `<div class="coupon-alert">${couponErrorText()}</div>` : ""}
        `}
      </div>
    </div>
  `;
}

function paymentMethods() {
  return [
    { id: "vietqr", label: t("checkout.method.vietqr"), text: "VietQR", soft: true },
    { id: "bank", label: t("checkout.method.bank"), text: "BANK", soft: false },
    { id: "card", label: t("checkout.method.card"), text: "VISA", soft: true },
    { id: "zalo", label: t("checkout.method.zalo"), text: "Zalo", soft: true },
    { id: "atm", label: t("checkout.method.atm"), text: "ATM", soft: true },
    { id: "onepay", label: t("checkout.method.onepay"), text: "Pay", soft: false }
  ];
}

function renderPaymentMethods(platform) {
  return paymentMethods().map((method) => {
    const active = platform === "desktop" ? state.paymentMethod === method.id : state.mobilePayment === method.id;
    if (platform === "mobile") {
      return `
        <button class="mobile-pay-option ${active ? "active" : ""}" data-action="select-mobile-payment" data-value="${method.id}">
          <span class="pay-logo ${method.soft ? "soft" : ""}">${method.text}</span>
          <strong>${method.label}</strong>
          <span class="radio-dot"></span>
        </button>
      `;
    }
    return `
      <button class="payment-option ${active ? "active" : ""}" data-action="select-payment" data-value="${method.id}">
        <span class="pay-logo ${method.soft ? "soft" : ""}">${method.text}</span>
        <strong>${method.label}</strong>
        <span class="radio-dot"></span>
      </button>
    `;
  }).join("");
}

function renderMobile() {
  const row = activeConfig();
  const product = productFor(row);
  const plan = activePlan(product);
  const quote = quoteFor(row, product, plan, "mobile");
  const checkoutStage = state.mobileStage === "checkout";
  state.currentTotal = quote.total || plan.normal;
  state.currentCurrency = product.currency;
  document.getElementById("app").innerHTML = `
    <section class="mobile-page">
      <div class="phone">
        <header class="mobile-header">
          <div class="mobile-nav">
            <button class="back-btn" data-action="${checkoutStage ? "mobile-back" : "surface"}" data-value="admin" aria-label="${t("common.back")}">${checkoutStage ? "‹" : "‹"}</button>
            <span class="mobile-brand">DINO AI</span>
            <span style="width:30px"></span>
          </div>
          <h1>${checkoutStage ? t("mobile.checkout") : t("mobile.title")}</h1>
          <p>${checkoutStage ? t("mobile.checkoutDesc") : t("mobile.desc", { name: product.name })}</p>
        </header>
        <div class="mobile-content">
          ${quote.access === "login" ? renderMobileLoginGate(product, plan) : `
            ${quote.access === "memberBlocked" ? `<div class="mobile-notice error"><strong>${t("mobile.memberTitle")}</strong><br>${t("checkout.memberDesc")}</div>` : ""}
            ${!quote.codeVisible && quote.codeValid ? `<div class="mobile-notice success">${t("checkout.coupon.hiddenApplied", { code: escapeHtml(quote.code) })}</div>` : ""}
            ${!quote.codeVisible && state.couponError ? `<div class="mobile-notice error">${couponErrorText()}</div>` : ""}
            ${checkoutStage ? renderMobileCheckout(quote, product, plan) : renderMobilePlans(quote, product, plan)}
          `}
        </div>
      </div>
    </section>
  `;
}

function renderMobileLoginGate(product, plan) {
  return `
    <div class="mobile-login-gate">
      <div class="login-gate-icon">${icon("mobile", 25)}</div>
      <h2>${t("mobile.loginTitle")}</h2>
      <p>${t("checkout.loginDesc")}</p>
      <div class="login-product-line">${product.name} · ${planLabel(plan)}</div>
      <button class="mobile-cta" data-action="login-gate">${t("checkout.loginButton")}</button>
    </div>
  `;
}

function renderMobilePlans(quote, product, plan) {
  return `
    <h2 class="mobile-section-title">${product.name}</h2>
    ${product.plans.map((option) => `
      <button class="mobile-plan ${option.id === plan.id ? "active" : ""}" data-action="mobile-plan" data-value="${option.id}">
        <span><strong>${planLabel(option)}</strong><span>${option.id === "1y" ? t("mobile.yearDesc") : t("mobile.sixDesc")}</span></span>
        <span class="mobile-price">${formatMoney(option.normal, product.currency)}</span>
      </button>
    `).join("")}
    ${quote.codeVisible ? `
      <button class="mobile-coupon" data-action="mobile-coupon">
        <span><strong>${quote.codeValid ? t("checkout.nonmemberPromo") : t("mobile.coupon")}</strong><span>${quote.codeValid ? t("checkout.coupon.hiddenApplied", { code: escapeHtml(quote.code) }) : t("mobile.couponDesc")}</span></span>
        <span class="chevron">›</span>
      </button>
    ` : ""}
    <div class="mobile-summary">
      <div class="mobile-summary-row"><span>${t("checkout.original")}</span><span>${formatMoney(plan.normal, product.currency)}</span></div>
      ${quote.discount > 0 ? `<div class="mobile-summary-row" style="color:var(--green)"><span>${t("checkout.discount")}</span><span>−${formatMoney(quote.discount, product.currency)}</span></div>` : ""}
      <div class="mobile-summary-row total"><span>${t("checkout.total")}</span><span>${formatMoney(quote.total, product.currency)}</span></div>
    </div>
    <button class="mobile-cta" data-action="mobile-continue">${t("mobile.continue")}</button>
  `;
}

function renderMobileCheckout(quote, product, plan) {
  return `
    <div class="mobile-summary" style="margin-top:0">
      <div class="mobile-summary-row"><span>${product.name} · ${planLabel(plan)}</span><span>${formatMoney(plan.normal, product.currency)}</span></div>
      ${quote.discount > 0 ? `<div class="mobile-summary-row" style="color:var(--green)"><span>${t("checkout.discount")}</span><span>−${formatMoney(quote.discount, product.currency)}</span></div>` : ""}
      <div class="mobile-summary-row total"><span>${t("checkout.total")}</span><span>${formatMoney(quote.total, product.currency)}</span></div>
    </div>
    <h2 class="mobile-section-title" style="margin-top:18px">${t("mobile.payment")}</h2>
    ${renderPaymentMethods("mobile")}
    <button class="mobile-cta" data-action="mobile-pay">${t("checkout.pay")}</button>
  `;
}

function renderOverlay() {
  const root = document.getElementById("modal-root");
  if (!state.overlay) {
    root.innerHTML = "";
    return;
  }
  const overlay = state.overlay;
  if (overlay.type === "landing-form") {
    root.innerHTML = renderLandingForm();
    return;
  }
  if (overlay.type === "detail") {
    const row = findRow(overlay.id);
    if (!row) {
      state.overlay = null;
      root.innerHTML = "";
      return;
    }
    const showText = row.showPromo == null
      ? t("detail.legacy")
      : effectiveShow(row) ? t("detail.show") : t("detail.hide");
    root.innerHTML = `
      <div class="drawer-backdrop" data-action="close-overlay" data-backdrop="true">
        <aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="detail-title" data-overlay-panel>
          <div class="drawer-head">
            <div><h2 id="detail-title">${t("detail.title")}</h2><span class="mono">${escapeHtml(row.id)}</span></div>
            <button class="icon-btn" data-action="close-overlay" aria-label="${t("common.close")}">${icon("close", 15)}</button>
          </div>
          <dl class="detail-list">
            ${detailRow("detail.name", escapeHtml(row.name))}
            ${detailRow("detail.id", escapeHtml(row.id))}
            ${detailRow("detail.business", businessLineLabel(row.businessLine))}
            ${detailRow("detail.channel", escapeHtml(row.channel))}
            ${detailRow("detail.type", t(row.pageType === "payment" ? "common.payment" : "common.acquisition"))}
            ${detailRow("detail.skin", escapeHtml(row.skin))}
            ${detailRow("detail.usePromo", row.usePromo ? t("common.yes") : t("common.no"))}
            ${detailRow("detail.audience", row.usePromo && row.audience === "nonMembers" ? t("history.memberOnly") : t("history.allUsers"))}
            ${detailRow("detail.showEntry", row.showPromo === false ? t("common.no") : t("common.yes"))}
            ${detailRow("detail.effective", `<span class="status-tag">${showText}</span>`)}
            ${detailRow("detail.updated", escapeHtml(row.updated || "—"))}
          </dl>
          <div class="drawer-actions">
            <button class="btn" data-action="history-lp" data-id="${row.id}">${t("common.history")}</button>
            <button class="btn btn-ghost" data-action="edit-lp" data-id="${row.id}">${t("common.edit")}</button>
            <button class="btn btn-primary" data-action="preview-lp" data-id="${row.id}">${t("common.preview")}</button>
          </div>
        </aside>
      </div>
    `;
    return;
  }
  if (overlay.type === "history") {
    const row = findRow(overlay.id);
    if (!row) {
      state.overlay = null;
      root.innerHTML = "";
      return;
    }
    root.innerHTML = `
      <div class="drawer-backdrop" data-action="close-overlay" data-backdrop="true">
        <aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="history-title" data-overlay-panel>
          <div class="drawer-head">
            <div><h2 id="history-title">${t("history.title")}</h2><span class="mono">${escapeHtml(row.id)}</span></div>
            <button class="icon-btn" data-action="close-overlay" aria-label="${t("common.close")}">${icon("close", 15)}</button>
          </div>
          <p style="margin:0 0 16px;color:#738094;font-size:11px">${t("history.subtitle")}</p>
          <div class="history-list">
            ${row.history.map((entry) => `
              <article class="history-item">
                <div class="history-top">
                  <span class="history-version">${t("history.version", { no: escapeHtml(entry.version.replace("v", "")) })}</span>
                  <span class="history-date">${escapeHtml(entry.date)}</span>
                </div>
                <div class="history-values">
                  <span class="chip">${entry.usePromo ? t("admin.promo.used") : t("admin.promo.unused")}</span>
                  <span class="chip ${entry.showPromo == null ? "amber" : entry.showPromo === false ? "" : "green"}">${entry.showPromo == null ? t("history.missing") : entry.showPromo === false ? t("history.hide") : t("history.show")}</span>
                  <span class="chip ${entry.usePromo && entry.audience === "nonMembers" ? "amber" : ""}">${entry.usePromo && entry.audience === "nonMembers" ? t("history.memberOnly") : t("history.allUsers")}</span>
                  ${entry.current ? `<span class="chip green">${t("history.current")}</span>` : ""}
                </div>
                <p class="history-note">${t("history.actor", { name: escapeHtml(entry.actor) })}</p>
                <button class="btn btn-small" style="margin-top:10px" data-action="preview-version" data-id="${row.id}" data-version="${entry.version}">${t("history.preview")}</button>
              </article>
            `).join("")}
          </div>
        </aside>
      </div>
    `;
    return;
  }
  if (overlay.type === "copy") {
    const row = findRow(overlay.id);
    const link = `${location.origin}${location.pathname}?surface=checkout&lp=${encodeURIComponent(row.id)}`;
    root.innerHTML = `
      <div class="modal-backdrop" data-action="close-overlay" data-backdrop="true">
        <section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="copy-title" data-overlay-panel>
          <h2 id="copy-title">${t("copy.title")}</h2>
          <p>${t("copy.desc")}</p>
          <label class="field">
            <span style="display:block;margin-bottom:6px;color:#475467;font-size:11px;font-weight:650">${t("copy.link")}</span>
            <div class="copy-box">
              <input class="input mono" id="copy-link-input" value="${escapeHtml(link)}" readonly>
              <button class="btn btn-primary" data-action="copy-link">${t("common.copy")}</button>
            </div>
          </label>
          <div class="modal-actions"><button class="btn" data-action="close-overlay">${t("common.close")}</button></div>
        </section>
      </div>
    `;
    return;
  }
  if (overlay.type === "order") {
    root.innerHTML = `
      <div class="modal-backdrop" data-action="close-overlay" data-backdrop="true">
        <section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="order-title" data-overlay-panel>
          <h2 id="order-title">${t("order.title")}</h2>
          <p>${t("order.desc", { amount: formatMoney(state.currentTotal || 0, state.currentCurrency || "VND") })}</p>
          <div class="modal-actions">
            <button class="btn" data-action="close-overlay">${t("common.cancel")}</button>
            <button class="btn btn-primary" data-action="order-continue">${t("order.continue")}</button>
          </div>
        </section>
      </div>
    `;
    return;
  }
  if (overlay.type === "legal") {
    const term = overlay.value === "terms";
    root.innerHTML = `
      <div class="modal-backdrop" data-action="close-overlay" data-backdrop="true">
        <section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="legal-title" data-overlay-panel>
          <h2 id="legal-title">${term ? t("legal.termsTitle") : t("legal.privacyTitle")}</h2>
          <p>${term ? t("legal.termsBody") : t("legal.privacyBody")}</p>
          <div class="modal-actions"><button class="btn btn-primary" data-action="close-overlay">${t("common.close")}</button></div>
        </section>
      </div>
    `;
    return;
  }
  if (overlay.type === "login") {
    root.innerHTML = `
      <div class="modal-backdrop" data-action="close-overlay" data-backdrop="true">
        <section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="login-title" data-overlay-panel>
          <h2 id="login-title">${t("loginModal.title")}</h2>
          <p>${t("loginModal.desc")}</p>
          <div class="login-choice-list">
            <button class="btn" data-action="login-as" data-value="nonmember">${t("loginModal.nonmember")}</button>
            <button class="btn" data-action="login-as" data-value="member">${t("loginModal.member")}</button>
          </div>
          <div class="modal-actions"><button class="btn" data-action="close-overlay">${t("common.cancel")}</button></div>
        </section>
      </div>
    `;
    return;
  }
  if (overlay.type === "coupon-sheet") {
    root.innerHTML = `
      <div class="modal-backdrop" data-action="close-overlay" data-backdrop="true">
        <section class="sheet-card" role="dialog" aria-modal="true" aria-labelledby="sheet-title" data-overlay-panel>
          <div class="sheet-grabber"></div>
          <h2 id="sheet-title">${t("mobile.couponSheet")}</h2>
          <p>${t("mobile.couponSheetDesc")}</p>
          <div class="coupon-input-row">
            <input class="input" id="mobile-coupon-input" value="${escapeHtml(state.couponInput)}" placeholder="${t("checkout.coupon.placeholder")}" aria-label="${t("checkout.coupon.placeholder")}">
            <button class="btn btn-primary" data-action="apply-coupon" ${state.couponChecking ? "disabled" : ""}>${state.couponChecking ? t("checkout.coupon.checking") : t("checkout.coupon.apply")}</button>
          </div>
          ${state.couponError ? `<div class="coupon-alert">${couponErrorText()}</div>` : ""}
          <div class="modal-actions"><button class="btn" data-action="close-overlay">${t("common.cancel")}</button></div>
        </section>
      </div>
    `;
  }
}

function detailRow(labelKey, value) {
  return `<div class="detail-row"><dt>${t(labelKey)}</dt><dd>${value}</dd></div>`;
}

function showToast(message, kind = "") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = `toast show ${kind}`;
  clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.className = "toast";
  }, 2400);
}

function render() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  renderSurfaceBar();
  if (state.surface === "admin") renderAdmin();
  else if (state.surface === "checkout" || state.surface === "paylink") renderCheckout();
  else renderMobile();
  renderOverlay();
  syncUrl();
}

function setSurface(surface) {
  if (!["admin", "checkout", "mobile", "paylink"].includes(surface)) return;
  state.surface = surface;
  if (surface === "mobile") state.mobileStage = "plans";
  render();
}

function editLanding(id) {
  const row = findRow(id);
  if (!row) return;
  state.activeLp = row.id;
  state.draft = { ...row, history: [...row.history], usePromo: Boolean(row.usePromo), showPromo: effectiveShow(row) };
  state.adminView = "form";
  state.surface = "admin";
  state.previewOverride = null;
  state.overlay = { type: "landing-form" };
  render();
}

function saveForm() {
  const draft = state.draft;
  if (!draft) return;
  let valid = true;
  [["field-name", draft.name], ["field-business", draft.businessLine], ["field-channel", draft.channel]].forEach(([id, value]) => {
    const field = document.getElementById(id);
    const isInvalid = !String(value || "").trim();
    field?.classList.toggle("invalid", isInvalid);
    if (isInvalid) valid = false;
  });
  if (!valid) {
    showToast(t("admin.form.saveError"), "error");
    return;
  }
  const now = new Date();
  const updated = now.toISOString().slice(0, 16).replace("T", " ");
  const saved = {
    ...draft,
    usePromo: Boolean(draft.usePromo),
    showPromo: draft.showPromo !== false,
    audience: draft.usePromo && draft.audience === "nonMembers" ? "nonMembers" : "all",
    updated,
    history: Array.isArray(draft.history) ? [...draft.history] : []
  };
  delete saved.isNew;
  const nextVersion = `v${saved.history.length + 1}`;
  saved.history.forEach((entry) => { entry.current = false; });
  saved.history.push({
    version: nextVersion,
    date: updated,
    actor: "Linh Nguyen",
    usePromo: saved.usePromo,
    showPromo: saved.showPromo,
    audience: saved.audience,
    current: true
  });
  const index = state.rows.findIndex((row) => row.id === saved.id);
  if (index >= 0) state.rows[index] = saved;
  else state.rows.unshift(saved);
  state.activeLp = saved.id;
  state.draft = null;
  state.previewOverride = null;
  state.adminView = "list";
  state.overlay = null;
  persistRows();
  showToast(t("admin.form.saved"));
  render();
}

function openOverlay(type, payload = {}) {
  state.overlay = { type, ...payload };
  renderOverlay();
}

function closeOverlay() {
  state.overlay = null;
  renderOverlay();
}

function copyCurrentLink() {
  const input = document.getElementById("copy-link-input");
  if (!input) return;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(input.value);
      showToast(t("copy.done"));
    } catch {
      input.focus();
      input.select();
      const ok = document.execCommand && document.execCommand("copy");
      showToast(ok ? t("copy.done") : t("copy.failed"), ok ? "" : "error");
    }
  };
  copy();
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  if (target.dataset.backdrop === "true" && event.target !== target) return;
  const action = target.dataset.action;
  if (action === "surface") setSurface(target.dataset.value);
  if (action === "lang") {
    state.lang = target.dataset.value === "en" ? "en" : "zh";
    localStorage.setItem(LANG_KEY, state.lang);
    render();
  }
  if (action === "toggle-advanced") {
    state.advanced = !state.advanced;
    render();
  }
  if (action === "toggle-crm-menu") {
    state.crmMenuOpen = !state.crmMenuOpen;
    render();
  }
  if (action === "close-crm-menu") {
    state.crmMenuOpen = false;
    render();
  }
  if (action === "reset-filters") {
    state.filters = { q: "", business: "", channelType: "", channel: "", pageType: "", promo: "" };
    render();
  }
  if (action === "export-lp") {
    const rows = filteredRows();
    const header = [t("admin.table.name"), t("admin.table.business"), t("admin.table.channelType"), t("admin.table.channel"), t("admin.table.promo"), t("admin.table.pageType"), t("admin.table.skin"), t("admin.table.id")];
    const lines = rows.map((row) => [
      row.name,
      businessLineLabel(row.businessLine).replace(/<[^>]+>/g, ""),
      state.lang === "en" ? "Sales" : "销售",
      row.channel,
      row.usePromo ? t("admin.promo.used") : t("admin.promo.unused"),
      t(row.pageType === "payment" ? "common.payment" : "common.acquisition"),
      row.skin,
      row.id
    ]);
    const body = [header, ...lines].map((line) => line.join("\t")).join("\n");
    const url = URL.createObjectURL(new Blob([body], { type: "application/vnd.ms-excel;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "landing-pages.xls";
    link.click();
    URL.revokeObjectURL(url);
  }
  if (action === "new-lp") {
    state.draft = createDraft();
    state.adminView = "form";
    state.surface = "admin";
    state.previewOverride = null;
    state.overlay = { type: "landing-form" };
    render();
  }
  if (action === "edit-lp") editLanding(target.dataset.id);
  if (action === "detail-lp") openOverlay("detail", { id: target.dataset.id });
  if (action === "history-lp") openOverlay("history", { id: target.dataset.id });
  if (action === "copy-lp") openOverlay("copy", { id: target.dataset.id });
  if (action === "close-overlay") closeOverlay();
  if (action === "copy-link") copyCurrentLink();
  if (action === "cancel-form") {
    state.adminView = "list";
    state.draft = null;
    state.previewOverride = null;
    state.overlay = null;
    render();
  }
  if (action === "close-lp-form") {
    state.adminView = "list";
    state.draft = null;
    state.previewOverride = null;
    state.overlay = null;
    render();
  }
  if (action === "save-form") saveForm();
  if (action === "preview-form") {
    if (!state.draft) return;
    state.previewOverride = { ...state.draft, showPromo: state.draft.showPromo };
    state.activeLp = state.draft.id;
    state.overlay = null;
    setSurface("checkout");
  }
  if (action === "set-use-promo" && state.draft) {
    state.draft.usePromo = target.dataset.value === "true";
    if (!state.draft.usePromo) state.draft.audience = "all";
    render();
  }
  if (action === "toggle-show-entry" && state.draft) {
    state.draft.showPromo = state.draft.showPromo === false;
    render();
  }
  if (action === "toggle-audience" && state.draft && state.draft.usePromo) {
    state.draft.audience = state.draft.audience === "nonMembers" ? "all" : "nonMembers";
    render();
  }
  if (action === "copy-lp-id" && state.draft) {
    navigator.clipboard?.writeText(state.draft.id).then(() => showToast(t("copy.done"))).catch(() => showToast(t("copy.failed"), "error"));
  }
  if (action === "add-sku") showToast(state.lang === "zh" ? "当前渠道已包含全部可售套餐" : "All available products are already included");
  if (action === "preview-lp") {
    const row = findRow(target.dataset.id);
    if (row) {
      state.activeLp = row.id;
      state.previewOverride = { ...row, showPromo: effectiveShow(row) };
      state.overlay = null;
      setSurface("checkout");
    }
  }
  if (action === "preview-version") {
    const row = findRow(target.dataset.id);
    const version = row?.history.find((entry) => entry.version === target.dataset.version);
    if (row && version) {
      state.activeLp = row.id;
      state.previewOverride = { ...row, usePromo: version.usePromo, showPromo: version.showPromo };
      state.appliedCode = "";
      state.couponError = "";
      state.couponInput = "";
      state.overlay = null;
      setSurface("checkout");
    }
  }
  if (action === "select-payment") {
    state.paymentMethod = target.dataset.value;
    render();
  }
  if (action === "select-checkout-plan") {
    state.checkoutPlan = target.dataset.value;
    state.appliedCode = "";
    state.couponInput = "";
    state.couponError = "";
    render();
  }
  if (action === "toggle-coupon") {
    state.couponOpen = !state.couponOpen;
    render();
  }
  if (action === "apply-coupon") {
    const input = document.getElementById("mobile-coupon-input") || document.getElementById("desktop-coupon-input");
    applyPromo(input?.value || "", { closeSheet: Boolean(document.getElementById("mobile-coupon-input")) });
  }
  if (action === "remove-coupon") {
    state.appliedCode = "";
    state.couponInput = "";
    state.couponError = "";
    state.couponOpen = false;
    render();
  }
  if (action === "desktop-pay" || action === "mobile-pay") openOverlay("order");
  if (action === "order-continue") {
    closeOverlay();
    showToast(t("order.done"));
  }
  if (action === "legal") openOverlay("legal", { value: target.dataset.value });
  if (action === "login-gate") openOverlay("login");
  if (action === "login-as") {
    state.identity = target.dataset.value === "member" ? "member" : "nonmember";
    state.overlay = null;
    render();
  }
  if (action === "mobile-back") {
    state.mobileStage = "plans";
    render();
  }
  if (action === "mobile-plan") {
    state.mobilePlan = target.dataset.value;
    state.appliedCode = "";
    state.couponInput = "";
    state.couponError = "";
    render();
  }
  if (action === "mobile-coupon") openOverlay("coupon-sheet");
  if (action === "mobile-continue") {
    state.mobileStage = "checkout";
    render();
  }
  if (action === "select-mobile-payment") {
    state.mobilePayment = target.dataset.value;
    render();
  }
});

document.addEventListener("input", (event) => {
  const target = event.target;
  if (target.dataset.filter === "q") {
    state.filters.q = target.value;
    const position = target.selectionStart;
    render();
    const next = document.getElementById("filter-q");
    if (next) {
      next.focus();
      next.setSelectionRange(position, position);
    }
  }
  if (target.dataset.form && state.draft) {
    state.draft[target.dataset.form] = target.value;
  }
  if (target.id === "desktop-coupon-input" || target.id === "mobile-coupon-input") {
    state.couponInput = target.value;
  }
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (target.id === "identity-selector") {
    state.identity = ["guest", "nonmember", "member"].includes(target.value) ? target.value : "guest";
    state.appliedCode = "";
    state.couponInput = "";
    state.couponError = "";
    render();
  }
  if (target.id === "form-use-promo" && state.draft) {
    state.draft.usePromo = target.value === "true";
    if (!state.draft.usePromo) state.draft.audience = "all";
    render();
    return;
  }
  if (target.id === "form-page-type" && state.draft) {
    state.draft.pageType = target.value === "payment" ? "payment" : "acquisition";
    if (state.draft.pageType !== "payment") {
      state.draft.usePromo = false;
      state.draft.audience = "all";
    }
    render();
    return;
  }
  if (target.dataset.filter && target.dataset.filter !== "q") {
    state.filters[target.dataset.filter] = target.value;
    render();
  }
  if (target.dataset.form && state.draft) {
    state.draft[target.dataset.form] = target.value;
    if (target.dataset.form === "businessLine") render();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.overlay) closeOverlay();
  if (event.key === "Enter" && (event.target.id === "desktop-coupon-input" || event.target.id === "mobile-coupon-input")) {
    applyPromo(event.target.value, { closeSheet: event.target.id === "mobile-coupon-input" });
  }
});

if (state.couponInput) {
  window.setTimeout(() => {
    const result = evaluatePromo(state.couponInput, activeConfig());
    if (result.valid) {
      state.appliedCode = result.code;
      state.couponError = "";
    } else {
      state.appliedCode = "";
      state.couponError = result.error;
      state.couponOpen = true;
    }
    render();
  }, 0);
} else {
  render();
}
