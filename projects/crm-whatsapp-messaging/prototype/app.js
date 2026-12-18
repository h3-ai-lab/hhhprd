(() => {
  "use strict";

  const BI = (zh, en) => ({ zh, en });
  const MESSAGES = {
    appSub: ["WhatsApp 渠道", "WhatsApp Channel"],
    navGroup: ["客户沟通", "Customer Messaging"],
    navInbox: ["对话", "Inbox"],
    navContacts: ["客户", "Contacts"],
    navTemplates: ["模板", "Templates"],
    navAutomations: ["自动化", "Automations"],
    navChannels: ["渠道管理", "Channels"],
    navAnalytics: ["数据看板", "Analytics"],
    customerComm: ["客户沟通", "Customer Messaging"],
    roleName: ["运营管理员", "Operations Admin"],
    roleSub: ["WhatsApp 渠道", "WhatsApp Channels"],
    allNumbers: ["全部号码", "All Numbers"],
    channelHealthy: ["渠道正常", "Channels healthy"],
    channelAttention: ["渠道需处理", "Channel attention"],
    pageInbox: ["对话", "Inbox"],
    pageInboxSub: ["集中接待客户咨询，处理分配、回复与跟进", "Handle customer conversations, assignment, replies, and follow-up"],
    pageContacts: ["客户", "Contacts"],
    pageContactsSub: ["管理 WhatsApp 客户、负责人、来源与授权状态", "Manage WhatsApp contacts, owners, sources, and consent"],
    pageTemplates: ["模板", "Templates"],
    pageTemplatesSub: ["管理审批模板，确保窗口外消息符合资格", "Manage approved templates for compliant outbound messages"],
    pageAutomations: ["自动化", "Automations"],
    pageAutomationsSub: ["配置新会话分配、关键词路由和服务提示", "Configure routing, keyword handling, and service messages"],
    pageChannels: ["渠道管理", "Channel Management"],
    pageChannelsSub: ["查看官方号码的连接、授权、支付和回调状态", "Monitor official number connections, authorization, billing, and webhooks"],
    pageAnalytics: ["数据看板", "Analytics"],
    pageAnalyticsSub: ["查看会话承接和首次响应表现", "Review conversation volume and first-response performance"],
    cancel: ["取消", "Cancel"],
    close: ["关闭", "Close"],
    back: ["上一步", "Back"],
    next: ["下一步", "Next"],
    confirm: ["确认", "Confirm"],
    reset: ["重置", "Reset"],
    view: ["查看", "View"],
    all: ["全部", "All"],
    search: ["搜索", "Search"],
    loading: ["处理中…", "Working…"],
    noData: ["暂无数据", "No data"],
    copied: ["已复制", "Copied"],
    copyFailed: ["复制失败，请手动复制", "Copy failed. Please copy manually."],
    queueAll: ["全部", "All"],
    queueMine: ["我的", "Mine"],
    queueUnassigned: ["未分配", "Unassigned"],
    queueNeedsReply: ["待回复", "Needs reply"],
    queueOverdue: ["已超时", "Overdue"],
    queueTitle: ["会话队列", "Queues"],
    searchConversations: ["搜索客户、号码或消息", "Search customer, number, or message"],
    noConversationsTitle: ["没有符合条件的会话", "No matching conversations"],
    noConversationsText: ["调整队列或搜索条件后重试。", "Adjust the queue or search and try again."],
    conversationsCount: ["{count} 个会话", "{count} conversations"],
    linkCardTitle: ["让客户主动开启会话", "Invite customers to start"],
    linkCardText: ["生成官方二维码或链接，客户发来消息后自动进入 CRM。", "Create an official QR code or link. New messages enter CRM automatically."],
    newCustomerLink: ["客户链接", "Customer Link"],
    windowLeft: ["窗口开放 · 剩余 {time}", "Window open · {time} left"],
    windowClosed: ["服务窗口已关闭", "Service window closed"],
    assignedTo: ["负责人：{name}", "Owner: {name}"],
    unassigned: ["未分配", "Unassigned"],
    claim: ["认领会话", "Claim"],
    claimed: ["已认领会话", "Conversation claimed"],
    customerDetails: ["客户资料", "Customer Details"],
    viewCustomer: ["查看客户", "View Customer"],
    channelDisconnectedNotice: ["当前号码连接已断开，恢复连接后才能发送消息。", "This number is disconnected. Reconnect it before sending messages."],
    reconnect: ["重新连接", "Reconnect"],
    unassignedNotice: ["认领会话后才能回复客户。", "Claim this conversation before replying."],
    optoutNotice: ["客户已退订，营销与自动触达已禁用，人工服务回复不得包含营销内容。", "The customer opted out. Marketing and automation are disabled; manual service replies must not contain marketing."],
    closedNotice: ["服务窗口已关闭，请选择已批准且适用于当前客户的模板。", "The service window is closed. Choose an approved template that applies to this customer."],
    composerPlaceholder: ["输入回复内容…", "Write a reply…"],
    composerDisabledPlaceholder: ["当前状态不可输入消息", "Messaging is unavailable"],
    attachFile: ["添加附件", "Attach file"],
    chooseTemplate: ["选择模板", "Choose template"],
    send: ["发送", "Send"],
    sendTemplate: ["发送模板", "Send template"],
    templateSelectLabel: ["已批准模板", "Approved template"],
    selectTemplateOption: ["请选择模板", "Select a template"],
    removeFile: ["移除附件", "Remove attachment"],
    fileReady: ["待发送文件", "File ready"],
    messageSent: ["消息已提交发送", "Message submitted"],
    templateSent: ["模板已提交发送", "Template submitted"],
    messageEmpty: ["请输入消息内容或添加附件。", "Enter a message or attach a file."],
    templateRequired: ["请选择可用模板。", "Choose an available template."],
    noEligibleTemplates: ["当前客户没有可发送的已批准模板。", "No approved template is available for this customer."],
    statusPending: ["发送中", "Sending"],
    statusSent: ["已发送", "Sent"],
    statusDelivered: ["已送达", "Delivered"],
    statusRead: ["已读", "Read"],
    statusFailed: ["失败", "Failed"],
    templateKicker: ["模板消息", "Template message"],
    imageMessage: ["图片", "Image"],
    fileMessage: ["文档", "Document"],
    customerProfile: ["客户资料", "Customer Profile"],
    customerProfileSub: ["身份、归属、授权与最近互动", "Identity, ownership, consent, and recent activity"],
    customerName: ["客户名称", "Customer name"],
    whatsappNumber: ["WhatsApp 号码", "WhatsApp number"],
    sourceLabel: ["来源", "Source"],
    ownerLabel: ["负责人", "Owner"],
    lifecycleLabel: ["生命周期", "Lifecycle"],
    consentLabel: ["授权状态", "Consent"],
    createdLabel: ["创建时间", "Created"],
    lastInteraction: ["最近互动", "Last interaction"],
    consentSection: ["授权与退订", "Consent and Opt-out"],
    serviceConsent: ["服务授权", "Service consent"],
    marketingConsent: ["营销授权", "Marketing consent"],
    consentUnknownDesc: ["暂无可验证授权，仅可回复客户主动发起的服务咨询。", "No verifiable consent. Only customer-initiated service replies are allowed."],
    consentAuthorizedDesc: ["存在可验证的授权记录。", "Verifiable consent is on record."],
    consentOptoutDesc: ["客户已退订，营销与自动触达已停止。", "The customer opted out. Marketing and automation are stopped."],
    granted: ["已获得", "Granted"],
    notGranted: ["未获得", "Not granted"],
    recordOptOut: ["登记退订", "Record Opt-out"],
    consentHistory: ["授权记录", "Consent History"],
    consentEventCreated: ["首次授权记录", "Initial consent record"],
    consentEventOptOut: ["客户退订", "Customer opt-out"],
    confirmOptoutTitle: ["登记退订", "Record Opt-out"],
    confirmOptoutHeading: ["停止营销与自动触达", "Stop marketing and automation"],
    confirmOptoutText: ["确认后将立即阻止营销模板和自动化，并保留退订记录。", "Marketing templates and automation will be blocked immediately, and the opt-out record will be retained."],
    optoutRecorded: ["已登记退订", "Opt-out recorded"],
    ownerUpdated: ["客户负责人已更新", "Customer owner updated"],
    sourceQr: ["二维码", "QR code"],
    sourceLink: ["邀请链接", "Invite link"],
    sourceAd: ["广告", "Ad"],
    sourceManual: ["手工创建", "Manual"],
    lifecycleNew: ["新客户", "New"],
    lifecycleFollowing: ["跟进中", "Following up"],
    lifecycleOpportunity: ["商机", "Opportunity"],
    lifecycleCustomer: ["已成交", "Customer"],
    consentUnknown: ["未授权", "No consent"],
    consentAuthorized: ["已授权", "Authorized"],
    consentOptedOut: ["已退订", "Opted out"],
    consentScopeService: ["服务", "Service"],
    consentScopeMarketing: ["营销", "Marketing"],
    consentScopeBoth: ["服务、营销", "Service, Marketing"],
    contactsSummaryTitle: ["WhatsApp 客户", "WhatsApp Contacts"],
    contactsCount: ["共 {count} 位客户", "{count} contacts"],
    addContact: ["新增联系人", "Add Contact"],
    exportContacts: ["导出 .xls", "Export .xls"],
    searchContacts: ["搜索客户名称或号码", "Search name or number"],
    consentFilter: ["授权状态", "Consent"],
    lifecycleFilter: ["生命周期", "Lifecycle"],
    allConsent: ["全部授权", "All consent"],
    allLifecycle: ["全部生命周期", "All lifecycles"],
    colCustomer: ["客户", "Customer"],
    colSource: ["来源", "Source"],
    colOwner: ["负责人", "Owner"],
    colLifecycle: ["生命周期", "Lifecycle"],
    colConsent: ["授权状态", "Consent"],
    colLastInteraction: ["最近互动", "Last interaction"],
    colActions: ["操作", "Action"],
    noContactsTitle: ["没有符合条件的客户", "No matching contacts"],
    noContactsText: ["调整搜索或筛选条件后重试。", "Adjust the search or filters and try again."],
    newContactTitle: ["新增联系人", "Add Contact"],
    newContactSub: ["手工录入只保存资料，不视为 WhatsApp 授权。", "Manual entry saves the record and does not count as WhatsApp consent."],
    contactNameLabel: ["客户名称", "Contact name"],
    contactNamePlaceholder: ["输入客户名称", "Enter contact name"],
    phoneLabel: ["WhatsApp 号码", "WhatsApp number"],
    phonePlaceholder: ["例如 +65 8123 0000", "e.g. +65 8123 0000"],
    manualConsentNote: ["创建后授权状态为“未授权”，只有客户主动咨询或补充可验证授权后才能扩大发送范围。", "New contacts start with no consent. Only customer-initiated service replies or verifiable consent can expand sending."],
    saveContact: ["保存联系人", "Save Contact"],
    validationContact: ["请填写客户名称和有效电话号码。", "Enter a customer name and a valid phone number."],
    contactCreated: ["联系人已创建", "Contact created"],
    exportEmpty: ["当前筛选没有可导出的客户。", "There are no contacts to export for the current filters."],
    exportSuccess: ["已生成联系人 .xls 文件", "Contacts .xls generated"],
    newTemplate: ["新建模板", "New Template"],
    templatesCount: ["共 {count} 个模板", "{count} templates"],
    searchTemplates: ["搜索模板名称", "Search template name"],
    categoryFilter: ["模板分类", "Category"],
    statusFilter: ["审核状态", "Status"],
    languageFilter: ["模板语言", "Language"],
    allCategory: ["全部分类", "All categories"],
    allStatus: ["全部状态", "All statuses"],
    allLanguage: ["全部语言", "All languages"],
    catUtility: ["服务通知", "Utility"],
    catAuth: ["身份验证", "Authentication"],
    catMarketing: ["营销", "Marketing"],
    templateStatusDraft: ["草稿", "Draft"],
    templateStatusPending: ["审核中", "In review"],
    templateStatusApproved: ["已批准", "Approved"],
    templateStatusRejected: ["被拒绝", "Rejected"],
    templateStatusPaused: ["已暂停", "Paused"],
    templateStatusDeleted: ["已删除", "Deleted"],
    colTemplate: ["模板", "Template"],
    colCategory: ["分类", "Category"],
    colLanguage: ["语言", "Language"],
    colStatus: ["状态", "Status"],
    colUpdated: ["最近更新", "Updated"],
    noTemplatesTitle: ["没有符合条件的模板", "No matching templates"],
    noTemplatesText: ["调整搜索、分类或状态后重试。", "Adjust the search, category, or status and try again."],
    templateDetail: ["模板详情", "Template Details"],
    templateBody: ["模板正文", "Template body"],
    templateVariables: ["变量与示例", "Variables and samples"],
    templateRejection: ["拒绝原因", "Rejection reason"],
    templateStatusHint: ["状态说明", "Status note"],
    templateButtons: ["互动按钮", "Interactive buttons"],
    noneLabel: ["无", "None"],
    newTemplateTitle: ["新建消息模板", "Create Message Template"],
    newTemplateSub: ["提交后同步到官方审核，审核中不可修改当前版本。", "Submission is sent for official review. The submitted version is locked while in review."],
    templateNameLabel: ["模板名称", "Template name"],
    templateNamePlaceholder: ["小写字母、数字和下划线", "Lowercase letters, numbers, and underscores"],
    templateCategoryLabel: ["模板分类", "Category"],
    templateLanguageLabel: ["语言", "Language"],
    templateBodyLabel: ["正文内容", "Body"],
    templateBodyPlaceholder: ["输入模板正文，可使用 {{1}}、{{2}} 变量", "Enter body text. Use {{1}}, {{2}} variables."],
    templateSamplesLabel: ["变量示例", "Variable samples"],
    templateSamplesPlaceholder: ["按顺序以逗号分隔，例如 Sarah, 12 月 21 日 10:00", "Comma-separated in order, e.g. Sarah, 21 December 10:00"],
    submitTemplate: ["提交审核", "Submit for Review"],
    validationTemplateName: ["模板名称需为 3–64 位小写字母、数字或下划线。", "Template name must be 3–64 lowercase letters, numbers, or underscores."],
    validationTemplateBody: ["请输入模板正文。", "Enter template body text."],
    validationTemplateSamples: ["正文含变量时，请为每个变量提供示例值。", "Provide a sample value for every variable used in the body."],
    templateCreated: ["模板已提交审核", "Template submitted for review"],
    autoRulesTitle: ["自动化规则", "Automation Rules"],
    autoRulesCount: ["共 {count} 条规则，按优先级匹配", "{count} rules, evaluated by priority"],
    newRule: ["新建规则", "New Rule"],
    ruleTypeRouting: ["新会话分配", "Conversation routing"],
    ruleTypeKeyword: ["关键词路由", "Keyword routing"],
    ruleTypeWelcome: ["欢迎语", "Welcome message"],
    ruleTypeHours: ["工作时段提示", "Working-hours notice"],
    ruleCondition: ["触发条件", "Condition"],
    ruleAction: ["执行动作", "Action"],
    ruleStatus: ["规则状态", "Rule status"],
    ruleActive: ["已启用", "Active"],
    rulePaused: ["已暂停", "Paused"],
    ruleEnabledToast: ["规则已启用", "Rule enabled"],
    rulePausedToast: ["规则已暂停", "Rule paused"],
    newRuleTitle: ["新建自动化规则", "Create Automation Rule"],
    newRuleSub: ["退订判断永远先于其他规则；首个命中后停止后续匹配。", "Opt-out checks always run first. Evaluation stops after the first match."],
    ruleNameLabel: ["规则名称", "Rule name"],
    ruleNamePlaceholder: ["例如 订单关键词路由", "e.g. Order keyword routing"],
    ruleTypeLabel: ["规则类型", "Rule type"],
    ruleConditionLabel: ["触发条件", "Condition"],
    ruleConditionPlaceholder: ["描述消息或客户需要满足的条件", "Describe the message or customer condition"],
    ruleActionLabel: ["执行动作", "Action"],
    ruleActionPlaceholder: ["描述命中后的动作", "Describe the action after a match"],
    saveRule: ["保存并启用", "Save and Enable"],
    validationRule: ["请完整填写规则名称、条件和动作。", "Complete the rule name, condition, and action."],
    ruleCreated: ["规则已创建并启用", "Rule created and enabled"],
    channelsTitle: ["企业官方号码", "Official Numbers"],
    channelsCount: ["共 {count} 个号码", "{count} numbers"],
    addNumber: ["添加企业号码", "Add Number"],
    defaultNumber: ["默认号码", "Default"],
    connected: ["正常", "Connected"],
    disconnected: ["未连接", "Disconnected"],
    healthCheck: ["健康检查", "Health Check"],
    checking: ["检查中…", "Checking…"],
    disconnect: ["解除连接", "Disconnect"],
    authCheck: ["企业授权", "Authorization"],
    webhookCheck: ["消息回调", "Webhook"],
    paymentCheck: ["支付状态", "Billing"],
    qualityCheck: ["渠道质量", "Channel quality"],
    checkOk: ["正常", "OK"],
    checkGood: ["良好", "Good"],
    checkAbnormal: ["异常", "Attention"],
    lastCheck: ["最后检查", "Last checked"],
    wabaLabel: ["WABA", "WABA"],
    phoneIdLabel: ["号码 ID", "Phone Number ID"],
    qualityHealthy: ["良好", "Good"],
    healthSuccess: ["渠道健康检查已完成", "Channel health check completed"],
    disconnectTitle: ["解除渠道连接", "Disconnect Channel"],
    disconnectHeading: ["停止该号码的新消息收发", "Stop new messages for this number"],
    disconnectText: ["解除后历史会话保留只读，客户链接和自动发送将停止。请填写原因。", "History stays read-only. Customer links and outbound sending stop. Enter a reason."],
    disconnectReasonLabel: ["解除原因", "Reason"],
    disconnectReasonPlaceholder: ["说明解除连接的原因", "Explain why the channel is being disconnected"],
    validationReason: ["请填写解除原因。", "Enter a reason."],
    confirmDisconnect: ["确认解除", "Disconnect"],
    disconnectedToast: ["渠道已解除连接", "Channel disconnected"],
    reconnectedToast: ["渠道已重新连接", "Channel reconnected"],
    channelAddedToast: ["企业号码已连接", "Official number connected"],
    wizardTitle: ["连接企业号码", "Connect Official Number"],
    wizardSub: ["选择已有企业资产并完成连接检查", "Choose a business asset and complete connection checks"],
    wizardChoose: ["选择号码", "Choose number"],
    wizardVerify: ["确认能力", "Verify"],
    wizardDone: ["完成", "Done"],
    wizardChooseTitle: ["选择 WABA 与电话号码", "Choose a WABA and phone number"],
    wizardChooseSub: ["以下资产已由企业管理员授权给当前 CRM。", "These assets are authorized for this CRM by the business admin."],
    wizardNoOptions: ["当前没有可新增的号码。", "No additional numbers are available."],
    wizardVerifyTitle: ["连接前检查", "Pre-connection checks"],
    wizardVerifySub: ["CRM 将订阅消息状态，并保存可用于发送的官方号码。", "CRM will subscribe to message events and save the official number for sending."],
    wizardAuthOk: ["企业主体与 WABA 授权有效", "Business and WABA authorization valid"],
    wizardWebhookOk: ["HTTPS 消息回调验证通过", "HTTPS message webhook verified"],
    wizardPaymentOk: ["支付状态正常", "Billing status is OK"],
    wizardConnect: ["完成连接", "Connect"],
    wizardResultTitle: ["渠道连接成功", "Channel Connected"],
    wizardResultText: ["号码已可用于接收和发送消息，历史会话不会被重复写入。", "The number can now send and receive messages. Existing messages will not be duplicated."],
    wizardFinish: ["完成", "Done"],
    wizardSelectRequired: ["请选择一个号码。", "Choose a number."],
    analyticsRange7: ["最近 7 天", "Last 7 days"],
    analyticsRange30: ["最近 30 天", "Last 30 days"],
    metricActive: ["活跃会话数", "Active Conversations"],
    metricNew: ["新进入客户数", "New Contacts"],
    metricResponseRate: ["十分钟首次响应率", "10-minute First Response Rate"],
    metricAvgResponse: ["平均首次响应时长", "Avg First Response Time"],
    metricActiveDetail: ["按会话去重，统计期内有客户消息", "Deduplicated by conversation with an inbound customer message"],
    metricNewDetail: ["按客户去重，首次客户消息发生在统计期内", "Deduplicated by customer whose first inbound message is in range"],
    metricRateDetail: ["{num} / {den} 个活跃会话", "{num} / {den} active conversations"],
    metricAvgDetail: ["{num} 个有有效人工响应的会话", "{num} conversations with a valid human response"],
    analyticsNote: ["统计范围：当前账号获授权且已连接官方号码产生的会话", "Scope: conversations from authorized, connected official numbers"],
    metricDefTitle: ["指标口径", "Metric Definition"],
    metricDefSub: ["与 PRD 保持相同分子、分母和时间范围", "Same numerator, denominator, and time scope as the PRD"],
    metricDefinition: ["业务定义", "Definition"],
    numerator: ["分子", "Numerator"],
    denominator: ["分母", "Denominator"],
    timeScope: ["时间与范围", "Time and scope"],
    zeroRule: ["零值规则", "Zero rule"],
    unitMinutes: ["分钟", "minutes"],
    linkModalTitle: ["客户邀请链接", "Customer Invitation Link"],
    linkModalSub: ["客户主动发起后自动进入对话队列", "Customers enter the queue after they start a conversation"],
    linkInstruction: ["客户扫码或打开链接，在 WhatsApp 中发送消息后自动创建客户与会话。", "The customer scans or opens the link and sends a message in WhatsApp. CRM then creates the contact and conversation automatically."],
    copyLink: ["复制链接", "Copy Link"],
    linkCopied: ["链接已复制", "Link copied"],
    linkPreviewLabel: ["客户邀请链接", "Customer invitation link"],
    templatePickerTitle: ["选择消息模板", "Choose Message Template"],
    templatePickerSub: ["仅展示已批准且当前客户可用的模板", "Only approved templates available to this customer are shown"],
    eligibleTemplates: ["{count} 个可用模板", "{count} available templates"],
    pickerMarketingHint: ["该客户没有营销授权，营销模板已隐藏。", "This customer has no marketing consent, so marketing templates are hidden."],
    useTemplate: ["发送所选模板", "Send Selected Template"],
    templateSelectedToast: ["已选择模板，可继续编辑后发送", "Template selected and ready to send"],
    messageFile: ["文件", "File"],
    closeModal: ["关闭弹窗", "Close dialog"],
    closeDrawer: ["关闭抽屉", "Close details"]
  };

  const METRIC_DEFS = {
    active: {
      definition: BI("至少收到一条客户消息的会话数。", "Number of conversations with at least one inbound customer message."),
      numerator: BI("所选期间内收到至少一条客户消息的去重会话数。", "Distinct conversations with at least one inbound customer message during the selected period."),
      denominator: BI("不适用。", "Not applicable."),
      time: BI("按所选期间内符合条件的客户消息归集，按会话 ID 去重。", "Grouped by qualifying inbound messages in the selected period; deduplicated by conversation ID."),
      zero: BI("无会话显示 0。", "Show 0 when there are no conversations.")
    },
    newContacts: {
      definition: BI("首次客户消息发生在所选期间的客户数。", "Number of customers whose first inbound message occurred during the selected period."),
      numerator: BI("客户历史上首次客户消息时间落在所选期间的客户数。", "Customers whose historical first inbound message time falls in the selected period."),
      denominator: BI("不适用。", "Not applicable."),
      time: BI("按客户 ID 去重，使用客户历史首次客户消息时间。", "Deduplicated by customer ID using the customer's historical first inbound message time."),
      zero: BI("无客户显示 0。", "Show 0 when there are no customers.")
    },
    responseRate: {
      definition: BI("活跃会话在客户首条消息后十分钟内获得首次人工外发的比例。", "Share of active conversations receiving a first human outbound message within 10 minutes of the first customer message."),
      numerator: BI("首次人工外发在客户首条消息后 10 分钟内已发送的活跃会话数。", "Active conversations whose first human outbound message was sent within 10 minutes of the first customer message."),
      denominator: BI("所选期间的活跃会话数。", "Active conversations in the selected period."),
      time: BI("系统自动回复不算人工响应；每个会话只取所选期间首组客户消息与后续首条人工外发。", "Automated messages do not count as human responses. Each conversation uses the first inbound message in range and the first subsequent human outbound message."),
      zero: BI("分母为 0 时显示“—”。", "Show “—” when the denominator is 0.")
    },
    avgResponse: {
      definition: BI("有有效人工首次响应的会话，其首次响应时长的平均值。", "Average time to first human response among conversations with a valid first human response."),
      numerator: BI("每个有有效人工首次响应的活跃会话，首条客户消息到首条人工外发的时间差之和。", "Sum of elapsed time from the first customer message to the first human outbound message for each qualifying active conversation."),
      denominator: BI("有有效人工首次响应的活跃会话数。", "Active conversations with a valid first human response."),
      time: BI("单位为分钟；无人工响应的会话不计入平均；同一会话只计一次。", "Unit is minutes. Conversations without a human response are excluded. Each conversation counts once."),
      zero: BI("分母为 0 时显示“—”。", "Show “—” when the denominator is 0.")
    }
  };

  const SEED = {
    agents: [
      { id: "me", name: "林晓", initials: "LX" },
      { id: "a2", name: "陈默", initials: "CM" },
      { id: "a3", name: "周宁", initials: "ZN" },
      { id: "a4", name: "许安", initials: "XA" }
    ],
    channels: [
      {
        id: "ch1",
        name: BI("国际课程咨询主号", "Global Course Main"),
        number: "+65 6123 8890",
        status: "connected",
        defaultNumber: true,
        waba: "WABA •••• 8K2P",
        phoneId: "PN •••• 7821",
        auth: "ok",
        webhook: "ok",
        payment: "ok",
        quality: "good",
        lastCheck: BI("今天 13:45", "Today 13:45"),
        reason: ""
      }
    ],
    channelCandidate: {
      id: "ch2",
      name: BI("马来西亚课程顾问号", "Malaysia Course Advisory"),
      number: "+60 11 2048 6621",
      status: "connected",
      defaultNumber: false,
      waba: "WABA •••• 4M8Q",
      phoneId: "PN •••• 4932",
      auth: "ok",
      webhook: "ok",
      payment: "ok",
      quality: "good",
      lastCheck: BI("今天 14:02", "Today 14:02"),
      reason: ""
    },
    contacts: [
      {
        id: "ct1",
        name: "Sarah Lim",
        phone: "+65 8123 4410",
        ownerId: "me",
        source: "qr",
        lifecycle: "opportunity",
        consent: "authorized",
        scopes: ["service", "marketing"],
        createdTs: 202612160930,
        createdLabel: BI("2026-12-16 09:30", "16 Dec 2026 09:30"),
        lastTs: 202612181352,
        lastLabel: BI("今天 13:52", "Today 13:52"),
        consentHistory: [
          { label: BI("官网课程咨询表单授权", "Website course inquiry consent"), time: BI("2026-12-16 09:28", "16 Dec 2026 09:28") }
        ]
      },
      {
        id: "ct2",
        name: "Daniel Tan",
        phone: "+65 9021 7783",
        ownerId: "",
        source: "link",
        lifecycle: "new",
        consent: "authorized",
        scopes: ["service"],
        createdTs: 202612181318,
        createdLabel: BI("今天 13:18", "Today 13:18"),
        lastTs: 202612181318,
        lastLabel: BI("今天 13:18", "Today 13:18"),
        consentHistory: [
          { label: BI("通过邀请链接主动咨询并同意服务消息", "Started inquiry via invite link and consented to service messages"), time: BI("今天 13:18", "Today 13:18") }
        ]
      },
      {
        id: "ct3",
        name: "Nur Aisyah",
        phone: "+60 12 337 9021",
        ownerId: "me",
        source: "ad",
        lifecycle: "following",
        consent: "authorized",
        scopes: ["service", "marketing"],
        createdTs: 202612141405,
        createdLabel: BI("2026-12-14 14:05", "14 Dec 2026 14:05"),
        lastTs: 202612181025,
        lastLabel: BI("今天 10:25", "Today 10:25"),
        consentHistory: [
          { label: BI("Click-to-WhatsApp 广告咨询授权", "Click-to-WhatsApp ad inquiry consent"), time: BI("2026-12-14 14:02", "14 Dec 2026 14:02") }
        ]
      },
      {
        id: "ct4",
        name: "Jason Wong",
        phone: "+852 9128 4406",
        ownerId: "a2",
        source: "link",
        lifecycle: "customer",
        consent: "authorized",
        scopes: ["service", "marketing"],
        createdTs: 202612091130,
        createdLabel: BI("2026-12-09 11:30", "9 Dec 2026 11:30"),
        lastTs: 202612180941,
        lastLabel: BI("今天 09:41", "Today 09:41"),
        consentHistory: [
          { label: BI("报名确认时同意服务与活动消息", "Consented to service and campaign messages at enrollment"), time: BI("2026-12-09 11:25", "9 Dec 2026 11:25") }
        ]
      },
      {
        id: "ct5",
        name: "Grace Lee",
        phone: "+65 8842 1906",
        ownerId: "me",
        source: "qr",
        lifecycle: "following",
        consent: "opted_out",
        scopes: [],
        createdTs: 202612051610,
        createdLabel: BI("2026-12-05 16:10", "5 Dec 2026 16:10"),
        lastTs: 202612171820,
        lastLabel: BI("昨天 18:20", "Yesterday 18:20"),
        consentHistory: [
          { label: BI("扫码咨询时同意服务消息", "Consented to service messages after QR inquiry"), time: BI("2026-12-05 16:05", "5 Dec 2026 16:05") },
          { label: BI("客户发送 STOP", "Customer sent STOP"), time: BI("昨天 18:18", "Yesterday 18:18") }
        ]
      },
      {
        id: "ct6",
        name: "Marcus Lim",
        phone: "+65 9871 2043",
        ownerId: "",
        source: "ad",
        lifecycle: "new",
        consent: "unknown",
        scopes: [],
        createdTs: 202612181230,
        createdLabel: BI("今天 12:30", "Today 12:30"),
        lastTs: 202612181230,
        lastLabel: BI("今天 12:30", "Today 12:30"),
        consentHistory: []
      },
      {
        id: "ct7",
        name: "Amelia Koh",
        phone: "+65 8120 6639",
        ownerId: "a3",
        source: "manual",
        lifecycle: "new",
        consent: "unknown",
        scopes: [],
        createdTs: 202612171215,
        createdLabel: BI("昨天 12:15", "Yesterday 12:15"),
        lastTs: 0,
        lastLabel: BI("—", "—"),
        consentHistory: []
      }
    ],
    conversations: [
      {
        id: "c1",
        contactId: "ct1",
        channelId: "ch1",
        assigneeId: "me",
        windowOpen: true,
        windowTime: BI("22 小时 18 分", "22h 18m"),
        unread: 1,
        overdue: false,
        lastTs: 202612181352,
        messages: [
          { id: "m1", dir: "in", type: "text", time: BI("11:28", "11:28"), text: BI("你好，我想了解周末的英语课程。", "Hi, I'd like to learn more about the weekend English course.") },
          { id: "m2", dir: "out", type: "text", time: BI("11:31", "11:31"), text: BI("您好 Sarah，我是课程顾问林晓。周末班适合有一定基础、希望提升口语表达的学习者。", "Hi Sarah, this is Lin Xiao, your course adviser. The weekend class helps learners with some foundation improve speaking confidence."), status: "read" },
          { id: "m3", dir: "in", type: "image", time: BI("13:50", "13:50"), caption: BI("这是我目前的学习时间安排：", "Here is my current study schedule:") },
          { id: "m4", dir: "in", type: "text", time: BI("13:52", "13:52"), text: BI("周六上午方便上课吗？", "Is Saturday morning available for class?") }
        ]
      },
      {
        id: "c2",
        contactId: "ct2",
        channelId: "ch1",
        assigneeId: "",
        windowOpen: true,
        windowTime: BI("23 小时 40 分", "23h 40m"),
        unread: 1,
        overdue: false,
        lastTs: 202612181318,
        messages: [
          { id: "m1", type: "text", dir: "in", time: BI("13:18", "13:18"), text: BI("您好，我看到你们的课程海报，可以发详细大纲吗？", "Hi, I saw your course poster. Could you send the detailed syllabus?") }
        ]
      },
      {
        id: "c6",
        contactId: "ct6",
        channelId: "ch1",
        assigneeId: "",
        windowOpen: true,
        windowTime: BI("23 小时 12 分", "23h 12m"),
        unread: 2,
        overdue: true,
        lastTs: 202612181230,
        messages: [
          { id: "m1", type: "text", dir: "in", time: BI("12:27", "12:27"), text: BI("你好，想了解企业英语培训报价。", "Hello, I'd like pricing for corporate English training.") },
          { id: "m2", type: "text", dir: "in", time: BI("12:30", "12:30"), text: BI("我们大约有 25 位员工参加。", "About 25 employees would attend.") }
        ]
      },
      {
        id: "c3",
        contactId: "ct3",
        channelId: "ch1",
        assigneeId: "me",
        windowOpen: false,
        windowTime: BI("", ""),
        unread: 0,
        overdue: false,
        lastTs: 202612181025,
        messages: [
          { id: "m1", type: "text", dir: "in", time: BI("昨天 10:22", "Yesterday 10:22"), text: BI("下周一可以安排试听吗？", "Could we arrange a trial class next Monday?") },
          { id: "m2", type: "template", dir: "out", templateId: "tpl_trial", time: BI("昨天 10:25", "Yesterday 10:25"), text: BI("您好 Nur，您的试听已安排在 12 月 21 日 10:00，请提前 5 分钟进入。", "Hi Nur, your trial class is booked for 21 December at 10:00. Please join 5 minutes early."), status: "read" }
        ]
      },
      {
        id: "c4",
        contactId: "ct4",
        channelId: "ch1",
        assigneeId: "a2",
        windowOpen: true,
        windowTime: BI("20 小时 04 分", "20h 04m"),
        unread: 0,
        overdue: false,
        lastTs: 202612180941,
        messages: [
          { id: "m1", type: "text", dir: "in", time: BI("09:38", "09:38"), text: BI("下周开始的新班还能加入吗？", "Can I still join the new class starting next week?") },
          { id: "m2", type: "text", dir: "out", time: BI("09:41", "09:41"), text: BI("可以，我已为您保留名额。稍后把入学指南发给您。", "Yes, I've reserved a seat for you. I'll send the onboarding guide shortly."), status: "delivered" }
        ]
      },
      {
        id: "c5",
        contactId: "ct5",
        channelId: "ch1",
        assigneeId: "me",
        windowOpen: true,
        windowTime: BI("18 小时 52 分", "18h 52m"),
        unread: 0,
        overdue: false,
        lastTs: 202612171820,
        messages: [
          { id: "m1", type: "text", dir: "in", time: BI("昨天 18:20", "Yesterday 18:20"), text: BI("请不要再给我发活动消息，退订。", "Please stop sending me campaign messages. Unsubscribe.") },
          { id: "system", type: "system", dir: "in", time: BI("昨天 18:20", "Yesterday 18:20"), text: BI("系统识别到退订，已停止营销与自动触达。", "Opt-out detected. Marketing and automation have been stopped.") }
        ]
      }
    ],
    templates: [
      {
        id: "tpl_trial",
        name: "trial_confirmation",
        display: BI("试听确认提醒", "Trial confirmation"),
        category: "utility",
        language: "zh_CN",
        status: "approved",
        body: BI("您好 {{1}}，您的试听已安排在 {{2}}，请提前 5 分钟进入。", "Hi {{1}}, your trial class is booked for {{2}}. Please join 5 minutes early."),
        samples: ["Nur", "12 月 21 日 10:00"],
        updatedTs: 202612171010,
        updatedLabel: BI("昨天 10:10", "Yesterday 10:10"),
        rejection: ""
      },
      {
        id: "tpl_appt",
        name: "appointment_reminder",
        display: BI("预约上课提醒", "Appointment reminder"),
        category: "utility",
        language: "zh_CN",
        status: "approved",
        body: BI("您好 {{1}}，提醒您预约的课程将在 {{2}} 开始。", "Hi {{1}}, this is a reminder that your class starts at {{2}}."),
        samples: ["Sarah", "明天 10:00"],
        updatedTs: 202612151125,
        updatedLabel: BI("12 月 15 日 11:25", "15 Dec 11:25"),
        rejection: ""
      },
      {
        id: "tpl_open_day",
        name: "open_day_invite",
        display: BI("开放日邀请", "Open day invitation"),
        category: "marketing",
        language: "en_US",
        status: "approved",
        body: BI("Hi {{1}}, join our open day on {{2}} and meet the teaching team. Reply STOP to opt out.", "Hi {{1}}, join our open day on {{2}} and meet the teaching team. Reply STOP to opt out."),
        samples: ["Sarah", "28 December"],
        updatedTs: 202612141710,
        updatedLabel: BI("12 月 14 日 17:10", "14 Dec 17:10"),
        rejection: ""
      },
      {
        id: "tpl_code",
        name: "login_verification_code",
        display: BI("登录验证码", "Login verification code"),
        category: "authentication",
        language: "zh_CN",
        status: "approved",
        body: BI("您的验证码是 {{1}}，{{2}} 分钟内有效。", "Your verification code is {{1}}. It expires in {{2}} minutes."),
        samples: ["482913", "10"],
        updatedTs: 202612121220,
        updatedLabel: BI("12 月 12 日 12:20", "12 Dec 12:20"),
        rejection: ""
      },
      {
        id: "tpl_renewal",
        name: "renewal_reminder",
        display: BI("续期提醒", "Renewal reminder"),
        category: "utility",
        language: "zh_CN",
        status: "pending",
        body: BI("您好 {{1}}，您的课程权益将在 {{2}} 到期，可回复本消息咨询续期。", "Hi {{1}}, your course access expires on {{2}}. Reply to ask about renewal."),
        samples: ["Jason", "31 December"],
        updatedTs: 202612181045,
        updatedLabel: BI("今天 10:45", "Today 10:45"),
        rejection: ""
      },
      {
        id: "tpl_flash",
        name: "flash_sale_2026",
        display: BI("限时优惠通知", "Flash sale alert"),
        category: "marketing",
        language: "zh_CN",
        status: "rejected",
        body: BI("最后机会，立即抢购全年最大折扣！", "Last chance. Grab our biggest discount of the year now."),
        samples: [],
        updatedTs: 202612171440,
        updatedLabel: BI("昨天 14:40", "Yesterday 14:40"),
        rejection: BI("夸大紧迫感且未明确说明营销内容。", "Uses exaggerated urgency and does not clearly identify marketing content.")
      },
      {
        id: "tpl_survey",
        name: "feedback_survey",
        display: BI("课程反馈问卷", "Course feedback survey"),
        category: "utility",
        language: "zh_CN",
        status: "paused",
        body: BI("您好 {{1}}，感谢参加课程，请花 1 分钟完成反馈问卷。", "Hi {{1}}, thank you for attending. Please take one minute to complete the feedback survey."),
        samples: ["Nur"],
        updatedTs: 202612161030,
        updatedLabel: BI("12 月 16 日 10:30", "16 Dec 10:30"),
        rejection: ""
      },
      {
        id: "tpl_brochure",
        name: "course_brochure",
        display: BI("课程大纲说明", "Course brochure"),
        category: "utility",
        language: "zh_CN",
        status: "draft",
        body: BI("您好 {{1}}，这是我们为您整理的课程大纲，请查看。", "Hi {{1}}, here is the course syllabus we prepared for you."),
        samples: ["Daniel"],
        updatedTs: 202612181115,
        updatedLabel: BI("今天 11:15", "Today 11:15"),
        rejection: ""
      },
      {
        id: "tpl_holiday",
        name: "holiday_promo",
        display: BI("节日活动通知", "Holiday promotion"),
        category: "marketing",
        language: "zh_CN",
        status: "deleted",
        body: BI("节日专属优惠已开启。", "Our holiday offer is now available."),
        samples: [],
        updatedTs: 202612011100,
        updatedLabel: BI("12 月 1 日 11:00", "1 Dec 11:00"),
        rejection: ""
      }
    ],
    automations: [
      {
        id: "rule1",
        name: BI("新会话自动分配", "Auto-assign new conversations"),
        type: "routing",
        condition: BI("新客户首次发消息，且当前没有负责人", "First message from a customer with no owner"),
        action: BI("按在线状态轮询分配给有号码权限的课程顾问", "Round-robin assign to an online adviser with number access"),
        status: "active",
        priority: 1
      },
      {
        id: "rule2",
        name: BI("订单关键词路由", "Order keyword routing"),
        type: "keyword",
        condition: BI("消息包含“订单”“支付”“order”", "Message contains “order”, “payment”, or “支付”"),
        action: BI("转交订单支持组，并添加“订单咨询”标签", "Route to Order Support and tag as Order inquiry"),
        status: "active",
        priority: 2
      },
      {
        id: "rule3",
        name: BI("首次咨询欢迎语", "First-contact welcome"),
        type: "welcome",
        condition: BI("客户首次发消息、未退订且没有命中关键词", "First customer message, not opted out, no keyword match"),
        action: BI("发送欢迎语，并保留待人工回复状态", "Send welcome text and keep the conversation awaiting a human reply"),
        status: "paused",
        priority: 3
      },
      {
        id: "rule4",
        name: BI("非工作时段提示", "After-hours notice"),
        type: "hours",
        condition: BI("工作日 20:00 至次日 09:00 的首次消息", "First message on weekdays from 20:00 to 09:00"),
        action: BI("发送服务时间说明，下一工作日自动分配", "Send service-hours notice and assign on the next working day"),
        status: "active",
        priority: 4
      }
    ],
    analytics: {
      "7d": { active: 128, newContacts: 46, responded: 109, avg: 3.6 },
      "30d": { active: 542, newContacts: 188, responded: 418, avg: 5.2 }
    },
    inviteBase: "https://wa.me/6561238890?text="
  };

  const STORAGE_KEY = "dino_whatsapp_crm_lang";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const state = {
    lang: readLanguage(),
    page: "inbox",
    data: clone(SEED),
    filters: {
      inboxQueue: "all",
      inboxSearch: "",
      contactSearch: "",
      contactConsent: "all",
      contactLifecycle: "all",
      templateSearch: "",
      templateCategory: "all",
      templateStatus: "all",
      templateLanguage: "all"
    },
    activeConversationId: "c1",
    composerDrafts: {},
    modal: null,
    drawer: null,
    wizard: null,
    analyticsRange: "7d",
    checkingChannelId: "",
    toastTimer: null
  };

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function readLanguage() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "zh";
    } catch (_error) {
      return "zh";
    }
  }

  function saveLanguage() {
    try {
      localStorage.setItem(STORAGE_KEY, state.lang);
    } catch (_error) {
      // The prototype remains usable when storage is blocked.
    }
  }

  function t(key, vars = {}) {
    const entry = MESSAGES[key];
    let value = entry ? entry[state.lang === "zh" ? 0 : 1] : key;
    Object.entries(vars).forEach(([name, replacement]) => {
      value = value.replaceAll(`{${name}}`, String(replacement));
    });
    return value;
  }

  function tx(value) {
    if (typeof value === "string") return value;
    if (!value) return "";
    return value[state.lang] || value.zh || "";
  }

  function esc(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function icon(name, className = "") {
    return `<svg class="${className}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  }

  function agent(id) {
    return state.data.agents.find((item) => item.id === id) || null;
  }

  function channel(id) {
    return state.data.channels.find((item) => item.id === id) || null;
  }

  function contact(id) {
    return state.data.contacts.find((item) => item.id === id) || null;
  }

  function conversation(id) {
    return state.data.conversations.find((item) => item.id === id) || null;
  }

  function template(id) {
    return state.data.templates.find((item) => item.id === id) || null;
  }

  function activeConversation() {
    return conversation(state.activeConversationId) || filteredConversations()[0] || null;
  }

  function contactName(id) {
    return contact(id)?.name || "—";
  }

  function ownerLabel(id) {
    return agent(id)?.name || t("unassigned");
  }

  function avatarClass(index) {
    return ["", "alt-1", "alt-2", "alt-3", "alt-4"][index % 5];
  }

  function initials(name) {
    const parts = String(name || "?").trim().split(/\s+/);
    return parts.length > 1
      ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
      : String(name || "?").slice(0, 2).toUpperCase();
  }

  function draftFor(conversationId) {
    if (!state.composerDrafts[conversationId]) {
      state.composerDrafts[conversationId] = { text: "", file: null, templateId: "" };
    }
    return state.composerDrafts[conversationId];
  }

  function allVisibleConversations() {
    return state.data.conversations.filter((item) => channel(item.channelId)?.status === "connected" || true);
  }

  function conversationNeedsReply(item) {
    const lastReal = [...item.messages].reverse().find((entry) => entry.type !== "system");
    return Boolean(lastReal && lastReal.dir === "in");
  }

  function filteredConversations() {
    const query = state.filters.inboxSearch.trim().toLowerCase();
    return state.data.conversations
      .filter((item) => {
        const queue = state.filters.inboxQueue;
        if (queue === "mine" && item.assigneeId !== "me") return false;
        if (queue === "unassigned" && item.assigneeId) return false;
        if (queue === "needs_reply" && !conversationNeedsReply(item)) return false;
        if (queue === "overdue" && (!item.overdue || !conversationNeedsReply(item))) return false;
        if (query) {
          const c = contact(item.contactId);
          const haystack = [
            c?.name,
            c?.phone,
            ...item.messages.flatMap((message) => [message.text?.zh, message.text?.en, message.caption?.zh, message.caption?.en])
          ].filter(Boolean).join(" ").toLowerCase();
          if (!haystack.includes(query)) return false;
        }
        return true;
      })
      .sort((a, b) => b.lastTs - a.lastTs);
  }

  function queueCount(queue) {
    const previous = state.filters.inboxQueue;
    state.filters.inboxQueue = queue;
    const count = filteredConversations().length;
    state.filters.inboxQueue = previous;
    return count;
  }

  function unreadTotal() {
    return state.data.conversations.reduce((sum, item) => sum + item.unread, 0);
  }

  function visibleContacts() {
    const query = state.filters.contactSearch.trim().toLowerCase();
    return state.data.contacts
      .filter((item) => {
        if (state.filters.contactConsent !== "all" && item.consent !== state.filters.contactConsent) return false;
        if (state.filters.contactLifecycle !== "all" && item.lifecycle !== state.filters.contactLifecycle) return false;
        if (query && !`${item.name} ${item.phone}`.toLowerCase().includes(query)) return false;
        return true;
      })
      .sort((a, b) => b.lastTs - a.lastTs || b.createdTs - a.createdTs);
  }

  function visibleTemplates() {
    const query = state.filters.templateSearch.trim().toLowerCase();
    return state.data.templates
      .filter((item) => {
        if (state.filters.templateCategory !== "all" && item.category !== state.filters.templateCategory) return false;
        if (state.filters.templateStatus !== "all" && item.status !== state.filters.templateStatus) return false;
        if (state.filters.templateLanguage !== "all" && item.language !== state.filters.templateLanguage) return false;
        if (query && !`${item.name} ${tx(item.display)}`.toLowerCase().includes(query)) return false;
        return true;
      })
      .sort((a, b) => b.updatedTs - a.updatedTs);
  }

  function eligibleTemplates(cv) {
    const c = cv ? contact(cv.contactId) : null;
    if (!c || c.consent === "opted_out") return [];
    const marketingAllowed = c.consent === "authorized" && c.scopes.includes("marketing");
    return state.data.templates.filter((item) => {
      if (item.status !== "approved") return false;
      if (item.category === "marketing" && !marketingAllowed) return false;
      if (!cv.windowOpen && c.consent !== "authorized") return false;
      return true;
    });
  }

  function templateBodyFor(tpl, c) {
    let body = tx(tpl.body);
    const values = [c?.name || "", ...(tpl.samples || [])];
    body = body.replace(/\{\{(\d+)\}\}/g, (_match, index) => values[Number(index) - 1] || `{{${index}}}`);
    return body;
  }

  function showToast(message, isError = false) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.toggle("error", isError);
    toast.classList.add("show");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function pageTitleKey() {
    return {
      inbox: "pageInbox",
      contacts: "pageContacts",
      templates: "pageTemplates",
      automations: "pageAutomations",
      channels: "pageChannels",
      analytics: "pageAnalytics"
    }[state.page];
  }

  function allChannelsHealthy() {
    return state.data.channels.length > 0 && state.data.channels.every((item) => item.status === "connected");
  }

  function navMarkup() {
    const items = [
      { page: "inbox", icon: "chat", label: "navInbox", count: unreadTotal() || "" },
      { page: "contacts", icon: "users", label: "navContacts" },
      { page: "templates", icon: "template", label: "navTemplates" },
      { page: "automations", icon: "flow", label: "navAutomations" },
      { page: "channels", icon: "plug", label: "navChannels" },
      { page: "analytics", icon: "chart", label: "navAnalytics" }
    ];
    return items.map((item) => `
      <button class="nav-item ${state.page === item.page ? "is-active" : ""}" type="button"
        data-action="navigate" data-page="${item.page}" aria-current="${state.page === item.page ? "page" : "false"}">
        ${icon(item.icon)}
        <span>${t(item.label)}</span>
        ${item.count ? `<span class="nav-count">${item.count}</span>` : ""}
      </button>
    `).join("");
  }

  function renderShell() {
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = `Dino CRM · ${t(pageTitleKey())}`;
    const healthy = allChannelsHealthy();
    $("#app").innerHTML = `
      <div class="app-shell">
        <aside class="sidebar">
          <div class="brand">
            <div class="brand-mark">D</div>
            <div class="brand-copy">
              <strong>Dino CRM</strong>
              <span>${t("appSub")}</span>
            </div>
          </div>
          <nav class="side-nav" aria-label="${esc(t("navGroup"))}">
            <div class="nav-label">${t("navGroup")}</div>
            ${navMarkup()}
          </nav>
          <div class="sidebar-foot">
            <i></i>
            <span>${healthy ? t("channelHealthy") : t("channelAttention")}</span>
          </div>
        </aside>
        <div class="workspace">
          <header class="topbar">
            <div>
              <div class="crumb"><span>Dino CRM</span><b>/</b><span>${t("customerComm")}</span></div>
              <h1>${t(pageTitleKey())}</h1>
            </div>
            <div class="top-actions">
              <div class="health-pill ${healthy ? "" : "is-warn"}"><i></i><span>${healthy ? t("channelHealthy") : t("channelAttention")}</span></div>
              <div class="lang-switch" role="group" aria-label="Language">
                <button type="button" class="${state.lang === "zh" ? "is-active" : ""}" data-action="set-lang" data-lang="zh">中</button>
                <button type="button" class="${state.lang === "en" ? "is-active" : ""}" data-action="set-lang" data-lang="en">EN</button>
              </div>
              <div class="account">
                <div class="avatar">${state.lang === "zh" ? "管" : "OP"}</div>
                <div><strong>${t("roleName")}</strong><span>${t("roleSub")}</span></div>
              </div>
            </div>
          </header>
          <main class="content" id="content" tabindex="-1"></main>
        </div>
      </div>
    `;
    renderContent();
  }

  function renderContent() {
    const content = $("#content");
    if (!content) return;
    const views = {
      inbox: renderInbox,
      contacts: renderContacts,
      templates: renderTemplates,
      automations: renderAutomations,
      channels: renderChannels,
      analytics: renderAnalytics
    };
    content.innerHTML = `<div class="page-enter">${(views[state.page] || renderInbox)()}</div>`;
  }

  function refreshLanguage() {
    renderShell();
    renderOverlays();
  }

  function pageHead(titleKey, subKey, actions = "") {
    return `
      <div class="page-head">
        <div class="page-head-copy">
          <h2>${t(titleKey)}</h2>
          <p>${t(subKey)}</p>
        </div>
        ${actions ? `<div class="page-actions">${actions}</div>` : ""}
      </div>
    `;
  }

  function choice(value, current, labelKey) {
    return `<option value="${esc(value)}" ${value === current ? "selected" : ""}>${esc(t(labelKey))}</option>`;
  }

  function sourceLabel(source) {
    return t({ qr: "sourceQr", link: "sourceLink", ad: "sourceAd", manual: "sourceManual" }[source] || source);
  }

  function lifecycleLabel(value) {
    return t({
      new: "lifecycleNew",
      following: "lifecycleFollowing",
      opportunity: "lifecycleOpportunity",
      customer: "lifecycleCustomer"
    }[value] || value);
  }

  function consentLabel(consent) {
    return t({
      unknown: "consentUnknown",
      authorized: "consentAuthorized",
      opted_out: "consentOptedOut"
    }[consent] || consent);
  }

  function consentScopesLabel(c) {
    const service = c.scopes.includes("service");
    const marketing = c.scopes.includes("marketing");
    if (service && marketing) return t("consentScopeBoth");
    if (service) return t("consentScopeService");
    if (marketing) return t("consentScopeMarketing");
    return "—";
  }

  function templateStatusLabel(status) {
    return t({
      draft: "templateStatusDraft",
      pending: "templateStatusPending",
      approved: "templateStatusApproved",
      rejected: "templateStatusRejected",
      paused: "templateStatusPaused",
      deleted: "templateStatusDeleted"
    }[status] || status);
  }

  function templateCategoryLabel(category) {
    return t({
      utility: "catUtility",
      authentication: "catAuth",
      marketing: "catMarketing"
    }[category] || category);
  }

  function lifecycleBadge(value) {
    const tone = { new: "blue", following: "", opportunity: "purple", customer: "success" }[value] || "";
    return `<span class="badge ${tone ? `badge-${tone}` : ""}">${esc(lifecycleLabel(value))}</span>`;
  }

  function consentBadge(value) {
    const tone = { unknown: "warning", authorized: "success", opted_out: "danger" }[value] || "";
    return `<span class="badge ${tone ? `badge-${tone}` : ""}">${esc(consentLabel(value))}</span>`;
  }

  function templateStatusBadge(status) {
    const tone = {
      draft: "",
      pending: "warning",
      approved: "success",
      rejected: "danger",
      paused: "warning",
      deleted: ""
    }[status] || "";
    return `<span class="badge ${tone ? `badge-${tone}` : ""}">${esc(templateStatusLabel(status))}</span>`;
  }

  function renderInbox() {
    const list = filteredConversations();
    if (list.length && !list.some((item) => item.id === state.activeConversationId)) {
      state.activeConversationId = list[0].id;
    }
    return `
      ${pageHead("pageInbox", "pageInboxSub", `
        <button class="btn btn-primary" type="button" data-action="open-link-modal">${icon("qr")}${t("newCustomerLink")}</button>
      `)}
      <section class="inbox-layout">
        ${renderQueuePane()}
        ${renderConversationPane(list)}
        ${renderChatPane(list)}
      </section>
    `;
  }

  function renderQueuePane() {
    const queues = [
      ["all", "queueAll", "chat"],
      ["mine", "queueMine", "users"],
      ["unassigned", "queueUnassigned", "user-plus"],
      ["needs_reply", "queueNeedsReply", "clock"],
      ["overdue", "queueOverdue", "alert"]
    ];
    return `
      <aside class="queue-pane">
        <div class="queue-head"><h2>${t("queueTitle")}</h2></div>
        <div class="queue-list">
          ${queues.map(([key, label, iconName]) => `
            <button class="queue-item ${state.filters.inboxQueue === key ? "is-active" : ""}" type="button"
              data-action="set-queue" data-queue="${key}">
              ${icon(iconName)}
              <span>${t(label)}</span>
              <span>${queueCount(key)}</span>
            </button>
          `).join("")}
          <div class="queue-divider"></div>
        </div>
        <div class="queue-link-card">
          <strong>${t("linkCardTitle")}</strong>
          <p>${t("linkCardText")}</p>
          <button class="btn btn-primary btn-sm" type="button" data-action="open-link-modal">${icon("qr")}${t("newCustomerLink")}</button>
        </div>
      </aside>
    `;
  }

  function conversationSnippet(cv) {
    const message = [...cv.messages].reverse().find((item) => item.type !== "system");
    if (!message) return t("noData");
    if (message.type === "image") return `${t("imageMessage")} · ${tx(message.caption || BI("", ""))}`;
    if (message.type === "file") return `${t("fileMessage")} · ${message.fileName || ""}`;
    if (message.type === "template") return `${t("templateKicker")} · ${tx(message.text)}`;
    return tx(message.text);
  }

  function renderConversationPane(list) {
    return `
      <section class="conversation-pane">
        <div class="conversation-toolbar">
          <div class="search">
            ${icon("search")}
            <input class="control" type="search" data-filter="inboxSearch" value="${esc(state.filters.inboxSearch)}"
              placeholder="${esc(t("searchConversations"))}" aria-label="${esc(t("searchConversations"))}">
          </div>
        </div>
        <div class="conversation-list">
          ${list.length ? list.map((cv, index) => {
            const c = contact(cv.contactId);
            const lastMessage = [...cv.messages].reverse().find((item) => item.type !== "system") || cv.messages[0];
            const needsReply = conversationNeedsReply(cv);
            return `
              <button class="conversation-item ${cv.id === state.activeConversationId ? "is-active" : ""}" type="button"
                data-action="select-conversation" data-id="${cv.id}">
                <div class="person-avatar ${avatarClass(index)}">${esc(initials(c?.name))}</div>
                <div class="conv-main">
                  <div class="conv-top">
                    <span class="conv-name">${esc(c?.name || "—")}</span>
                    <span class="conv-time">${esc(tx(lastMessage?.time))}</span>
                  </div>
                  <div class="conv-snippet">${esc(conversationSnippet(cv))}</div>
                  <div class="conv-meta">
                    ${cv.overdue && needsReply ? `<span class="badge badge-danger"><i></i>${t("queueOverdue")}</span>` : ""}
                    ${!cv.assigneeId ? `<span class="badge badge-warning">${t("unassigned")}</span>` : ""}
                    ${needsReply && !cv.overdue ? `<span class="badge badge-blue">${t("queueNeedsReply")}</span>` : ""}
                    <span style="flex:1"></span>
                    ${cv.unread ? `<span class="unread">${cv.unread}</span>` : ""}
                  </div>
                </div>
              </button>
            `;
          }).join("") : `
            <div class="empty">
              <div class="empty-icon">${icon("chat")}</div>
              <strong>${t("noConversationsTitle")}</strong>
              <p>${t("noConversationsText")}</p>
              <button class="btn btn-sm" type="button" data-action="reset-inbox-filters">${t("reset")}</button>
            </div>
          `}
        </div>
        <div class="pagination"><span>${t("conversationsCount", { count: list.length })}</span></div>
      </section>
    `;
  }

  function statusIcon(status) {
    if (status === "pending") return "clock";
    if (status === "failed") return "alert";
    if (status === "delivered" || status === "read") return "check-circle";
    return "check";
  }

  function messageStatusText(status) {
    return t({
      pending: "statusPending",
      sent: "statusSent",
      delivered: "statusDelivered",
      read: "statusRead",
      failed: "statusFailed"
    }[status] || "statusSent");
  }

  function renderMessage(message, contactItem) {
    if (message.type === "system") {
      return `<div class="system-note">${esc(tx(message.text))}</div>`;
    }
    const outgoing = message.dir === "out";
    const status = outgoing
      ? `<span class="${message.status === "read" ? "is-read" : message.status === "failed" ? "is-failed" : ""}">
          ${icon(statusIcon(message.status))}${esc(messageStatusText(message.status || "sent"))}
        </span>`
      : `<span>${esc(tx(message.time))}</span>`;
    let body = "";
    if (message.type === "image") {
      body = `
        <div class="msg-image">${icon("image")}</div>
        ${message.caption ? `<div class="msg-caption">${esc(tx(message.caption))}</div>` : ""}
      `;
    } else if (message.type === "file") {
      body = `
        <div class="msg-file">
          <div class="file-icon image">${icon(message.mimeImage ? "image" : "file")}</div>
          <div><strong>${esc(message.fileName || t("messageFile"))}</strong><span>${esc(message.fileSize || "")}</span></div>
        </div>
        ${message.caption ? `<div class="msg-caption">${esc(tx(message.caption))}</div>` : ""}
      `;
    } else if (message.type === "template") {
      body = `
        <div class="template-kicker">${icon("template")}${t("templateKicker")}${message.templateName ? ` · ${esc(message.templateName)}` : ""}</div>
        <div class="bubble-text">${esc(tx(message.text))}</div>
      `;
    } else {
      body = `<div class="bubble-text">${esc(tx(message.text))}</div>`;
    }
    return `
      <div class="msg-row ${outgoing ? "out" : "in"}">
        <div class="bubble ${message.type === "template" ? "template-bubble" : ""}">
          ${body}
          <div class="bubble-meta">${outgoing ? `<span>${esc(tx(message.time))}</span>` : ""}${status}</div>
        </div>
      </div>
    `;
  }

  function renderChatPane(list) {
    const cv = list.find((item) => item.id === state.activeConversationId) || list[0] || null;
    if (!cv) {
      return `
        <section class="chat-pane">
          <div class="empty" style="margin:auto">
            <div class="empty-icon">${icon("chat")}</div>
            <strong>${t("noConversationsTitle")}</strong>
            <p>${t("noConversationsText")}</p>
          </div>
        </section>
      `;
    }
    const c = contact(cv.contactId);
    const ch = channel(cv.channelId);
    const connected = ch?.status === "connected";
    const draft = draftFor(cv.id);
    return `
      <section class="chat-pane">
        <div class="chat-head">
          <div class="person-avatar">${esc(initials(c.name))}</div>
          <div class="chat-title">
            <strong>${esc(c.name)}</strong>
            <span>${esc(c.phone)} · ${esc(t("assignedTo", { name: ownerLabel(cv.assigneeId) }))}</span>
          </div>
          <div class="chat-head-actions">
            <span class="window-pill ${cv.windowOpen ? "" : "closed"}">
              ${icon(cv.windowOpen ? "clock" : "info")}
              ${cv.windowOpen ? esc(t("windowLeft", { time: tx(cv.windowTime) })) : esc(t("windowClosed"))}
            </span>
            ${!cv.assigneeId ? `<button class="btn btn-sm" type="button" data-action="claim-conversation" data-id="${cv.id}">${t("claim")}</button>` : ""}
            <button class="btn btn-sm btn-icon" type="button" data-action="open-customer" data-id="${c.id}" aria-label="${esc(t("viewCustomer"))}" data-tooltip="${esc(t("viewCustomer"))}">${icon("users")}</button>
          </div>
        </div>
        <div class="messages" id="messages-scroll">
          <div class="date-sep">${esc(tx(cv.messages[0]?.time))}</div>
          ${cv.messages.map((message) => renderMessage(message, c)).join("")}
        </div>
        ${renderComposer(cv, c, connected, draft)}
      </section>
    `;
  }

  function renderComposer(cv, c, connected, draft) {
    if (!connected) {
      return `
        <div class="composer-wrap">
          <div class="composer-notice danger">${icon("alert")}<span>${t("channelDisconnectedNotice")}</span>
            <button class="btn btn-sm" type="button" data-action="open-channel-wizard" data-channel-id="${cv.channelId}">${t("reconnect")}</button>
          </div>
        </div>
      `;
    }
    if (!cv.assigneeId) {
      return `
        <div class="composer-wrap">
          <div class="composer-notice info">${icon("info")}<span>${t("unassignedNotice")}</span>
            <button class="btn btn-sm btn-primary" type="button" data-action="claim-conversation" data-id="${cv.id}">${t("claim")}</button>
          </div>
        </div>
      `;
    }
    if (c.consent === "opted_out") {
      return `
        <div class="composer-wrap">
          <div class="composer-notice danger">${icon("alert")}<span>${t("optoutNotice")}</span></div>
        </div>
      `;
    }
    if (!cv.windowOpen) {
      const options = eligibleTemplates(cv);
      return `
        <div class="composer-wrap">
          <div class="composer-notice">${icon("clock")}<span>${t("closedNotice")}</span></div>
          ${options.length ? `
            <div class="template-composer">
              <div class="field">
                <label for="template-composer-select">${t("templateSelectLabel")}</label>
                <select class="control" id="template-composer-select" data-composer-template="${cv.id}">
                  <option value="">${t("selectTemplateOption")}</option>
                  ${options.map((item) => `<option value="${item.id}" ${draft.templateId === item.id ? "selected" : ""}>${esc(tx(item.display))} · ${esc(templateCategoryLabel(item.category))}</option>`).join("")}
                </select>
              </div>
              <button class="btn btn-primary" type="button" data-action="send-template" data-id="${cv.id}" ${draft.templateId ? "" : "disabled"}>${icon("send")}${t("sendTemplate")}</button>
            </div>
          ` : `<div class="composer-notice danger">${icon("alert")}<span>${t("noEligibleTemplates")}</span></div>`}
        </div>
      `;
    }
    return `
      <div class="composer-wrap">
        ${draft.file ? `
          <div class="composer-file">
            ${icon(draft.file.mimeImage ? "image" : "file")}
            <span>${t("fileReady")}: ${esc(draft.file.name)}</span>
            <button type="button" data-action="remove-file" aria-label="${esc(t("removeFile"))}">${icon("close")}</button>
          </div>
        ` : ""}
        <div class="composer">
          <textarea class="control" rows="1" data-composer-text="${cv.id}" placeholder="${esc(t("composerPlaceholder"))}" aria-label="${esc(t("composerPlaceholder"))}">${esc(draft.text)}</textarea>
          <div class="composer-actions">
            <span class="char-count" id="composer-count">${draft.text.length}/4096</span>
            <button class="btn btn-icon btn-ghost" type="button" data-action="attach-file" aria-label="${esc(t("attachFile"))}" data-tooltip="${esc(t("attachFile"))}">${icon("paperclip")}</button>
            <button class="btn btn-ghost" type="button" data-action="open-template-picker" data-id="${cv.id}">${icon("template")}${t("chooseTemplate")}</button>
            <button class="btn btn-primary" type="button" data-action="send-message" data-id="${cv.id}" ${draft.text.trim() || draft.file ? "" : "disabled"}>${icon("send")}${t("send")}</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderContacts() {
    const rows = visibleContacts();
    return `
      ${pageHead("pageContacts", "pageContactsSub", `
        <button class="btn" type="button" data-action="open-new-contact">${icon("user-plus")}${t("addContact")}</button>
        <button class="btn btn-primary" type="button" data-action="export-contacts" ${rows.length ? "" : "disabled"}>${icon("download")}${t("exportContacts")}</button>
      `)}
      <section class="panel">
        <div class="toolbar">
          <div class="field field-grow">
            <label>${t("search")}</label>
            <div class="search" style="min-width:0">
              ${icon("search")}
              <input class="control" type="search" data-filter="contactSearch" value="${esc(state.filters.contactSearch)}"
                placeholder="${esc(t("searchContacts"))}" aria-label="${esc(t("searchContacts"))}">
            </div>
          </div>
          <div class="field field-sm">
            <label>${t("consentFilter")}</label>
            <select class="control" data-filter="contactConsent">
              ${choice("all", state.filters.contactConsent, "allConsent")}
              ${choice("authorized", state.filters.contactConsent, "consentAuthorized")}
              ${choice("unknown", state.filters.contactConsent, "consentUnknown")}
              ${choice("opted_out", state.filters.contactConsent, "consentOptedOut")}
            </select>
          </div>
          <div class="field field-sm">
            <label>${t("lifecycleFilter")}</label>
            <select class="control" data-filter="contactLifecycle">
              ${choice("all", state.filters.contactLifecycle, "allLifecycle")}
              ${choice("new", state.filters.contactLifecycle, "lifecycleNew")}
              ${choice("following", state.filters.contactLifecycle, "lifecycleFollowing")}
              ${choice("opportunity", state.filters.contactLifecycle, "lifecycleOpportunity")}
              ${choice("customer", state.filters.contactLifecycle, "lifecycleCustomer")}
            </select>
          </div>
          <button class="btn btn-ghost btn-sm" type="button" data-action="reset-contact-filters">${t("reset")}</button>
          <span class="filter-summary">${t("contactsCount", { count: rows.length })}</span>
        </div>
        ${rows.length ? `
          <div class="table-wrap">
            <table>
              <thead><tr>
                <th>${t("colCustomer")}</th><th>${t("colSource")}</th><th>${t("colOwner")}</th>
                <th>${t("colLifecycle")}</th><th>${t("colConsent")}</th><th>${t("colLastInteraction")}</th><th>${t("colActions")}</th>
              </tr></thead>
              <tbody>
                ${rows.map((c, index) => `
                  <tr>
                    <td>
                      <div class="cell-person">
                        <div class="person-avatar ${avatarClass(index)}">${esc(initials(c.name))}</div>
                        <div><div class="cell-main">${esc(c.name)}</div><div class="cell-sub">${esc(c.phone)}</div></div>
                      </div>
                    </td>
                    <td>${esc(sourceLabel(c.source))}</td>
                    <td>${esc(ownerLabel(c.ownerId))}</td>
                    <td>${lifecycleBadge(c.lifecycle)}</td>
                    <td>${consentBadge(c.consent)}${c.consent === "authorized" ? `<div class="cell-sub">${esc(consentScopesLabel(c))}</div>` : ""}</td>
                    <td>${esc(tx(c.lastLabel))}</td>
                    <td><button class="btn-link" type="button" data-action="open-customer" data-id="${c.id}">${t("view")}</button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        ` : `
          <div class="empty">
            <div class="empty-icon">${icon("users")}</div>
            <strong>${t("noContactsTitle")}</strong>
            <p>${t("noContactsText")}</p>
            <button class="btn btn-sm" type="button" data-action="reset-contact-filters">${t("reset")}</button>
          </div>
        `}
      </section>
    `;
  }

  function renderTemplates() {
    const rows = visibleTemplates();
    return `
      ${pageHead("pageTemplates", "pageTemplatesSub", `
        <button class="btn btn-primary" type="button" data-action="open-new-template">${icon("plus")}${t("newTemplate")}</button>
      `)}
      <section class="panel">
        <div class="toolbar">
          <div class="field field-grow">
            <label>${t("search")}</label>
            <div class="search" style="min-width:0">
              ${icon("search")}
              <input class="control" type="search" data-filter="templateSearch" value="${esc(state.filters.templateSearch)}"
                placeholder="${esc(t("searchTemplates"))}" aria-label="${esc(t("searchTemplates"))}">
            </div>
          </div>
          <div class="field field-sm">
            <label>${t("categoryFilter")}</label>
            <select class="control" data-filter="templateCategory">
              ${choice("all", state.filters.templateCategory, "allCategory")}
              ${choice("utility", state.filters.templateCategory, "catUtility")}
              ${choice("authentication", state.filters.templateCategory, "catAuth")}
              ${choice("marketing", state.filters.templateCategory, "catMarketing")}
            </select>
          </div>
          <div class="field field-sm">
            <label>${t("statusFilter")}</label>
            <select class="control" data-filter="templateStatus">
              ${choice("all", state.filters.templateStatus, "allStatus")}
              ${choice("draft", state.filters.templateStatus, "templateStatusDraft")}
              ${choice("pending", state.filters.templateStatus, "templateStatusPending")}
              ${choice("approved", state.filters.templateStatus, "templateStatusApproved")}
              ${choice("rejected", state.filters.templateStatus, "templateStatusRejected")}
              ${choice("paused", state.filters.templateStatus, "templateStatusPaused")}
              ${choice("deleted", state.filters.templateStatus, "templateStatusDeleted")}
            </select>
          </div>
          <div class="field field-sm">
            <label>${t("languageFilter")}</label>
            <select class="control" data-filter="templateLanguage">
              ${choice("all", state.filters.templateLanguage, "allLanguage")}
              <option value="zh_CN" ${state.filters.templateLanguage === "zh_CN" ? "selected" : ""}>zh_CN</option>
              <option value="en_US" ${state.filters.templateLanguage === "en_US" ? "selected" : ""}>en_US</option>
              <option value="vi_VN" ${state.filters.templateLanguage === "vi_VN" ? "selected" : ""}>vi_VN</option>
            </select>
          </div>
          <button class="btn btn-ghost btn-sm" type="button" data-action="reset-template-filters">${t("reset")}</button>
          <span class="filter-summary">${t("templatesCount", { count: rows.length })}</span>
        </div>
        ${rows.length ? `
          <div class="table-wrap">
            <table>
              <thead><tr>
                <th>${t("colTemplate")}</th><th>${t("colCategory")}</th><th>${t("colLanguage")}</th>
                <th>${t("colStatus")}</th><th>${t("colUpdated")}</th><th>${t("colActions")}</th>
              </tr></thead>
              <tbody>
                ${rows.map((item) => `
                  <tr>
                    <td>
                      <div class="cell-main">${esc(tx(item.display))}</div>
                      <div class="cell-sub">${esc(item.name)}</div>
                    </td>
                    <td>${esc(templateCategoryLabel(item.category))}</td>
                    <td>${esc(item.language)}</td>
                    <td>${templateStatusBadge(item.status)}</td>
                    <td>${esc(tx(item.updatedLabel))}</td>
                    <td><button class="btn-link" type="button" data-action="open-template" data-id="${item.id}">${t("view")}</button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        ` : `
          <div class="empty">
            <div class="empty-icon">${icon("template")}</div>
            <strong>${t("noTemplatesTitle")}</strong>
            <p>${t("noTemplatesText")}</p>
            <button class="btn btn-sm" type="button" data-action="reset-template-filters">${t("reset")}</button>
          </div>
        `}
      </section>
    `;
  }

  function renderAutomations() {
    const rules = [...state.data.automations].sort((a, b) => a.priority - b.priority);
    return `
      ${pageHead("pageAutomations", "pageAutomationsSub", `
        <button class="btn btn-primary" type="button" data-action="open-new-rule">${icon("plus")}${t("newRule")}</button>
      `)}
      <div class="page-head">
        <div class="page-head-copy"><h2>${t("autoRulesTitle")}</h2><p>${t("autoRulesCount", { count: rules.length })}</p></div>
      </div>
      <section class="automation-list">
        ${rules.map((rule) => `
          <article class="automation-card">
            <div class="automation-icon">${icon(rule.type === "routing" ? "flow" : rule.type === "keyword" ? "search" : rule.type === "welcome" ? "chat" : "clock")}</div>
            <div>
              <div class="automation-title">
                <strong>${esc(tx(rule.name))}</strong>
                <span class="badge badge-blue">${esc(t(`ruleType${rule.type.charAt(0).toUpperCase()}${rule.type.slice(1)}`))}</span>
                <span class="badge ${rule.status === "active" ? "badge-success" : ""}">${esc(t(rule.status === "active" ? "ruleActive" : "rulePaused"))}</span>
                <span class="cell-sub">#${rule.priority}</span>
              </div>
              <div class="automation-desc">
                <div><b>${t("ruleCondition")}</b>${esc(tx(rule.condition))}</div>
                <div class="automation-arrow">${icon("chevron")}</div>
                <div><b>${t("ruleAction")}</b>${esc(tx(rule.action))}</div>
              </div>
            </div>
            <label class="switch" aria-label="${esc(t("ruleStatus"))}: ${esc(tx(rule.name))}">
              <input type="checkbox" data-rule-toggle="${rule.id}" ${rule.status === "active" ? "checked" : ""}>
              <span></span>
            </label>
          </article>
        `).join("")}
      </section>
    `;
  }

  function checkCard(labelKey, stateValue) {
    const kind = stateValue === "ok" || stateValue === "good" ? "" : "fail";
    const text = stateValue === "ok" ? t("checkOk") : stateValue === "good" ? t("checkGood") : t("checkAbnormal");
    return `<div class="check-card ${kind}"><span>${t(labelKey)}</span><strong>${text}</strong></div>`;
  }

  function renderChannels() {
    const channels = state.data.channels;
    return `
      ${pageHead("pageChannels", "pageChannelsSub", `
        <button class="btn btn-primary" type="button" data-action="open-channel-wizard">${icon("plus")}${t("addNumber")}</button>
      `)}
      <div class="page-head">
        <div class="page-head-copy"><h2>${t("channelsTitle")}</h2><p>${t("channelsCount", { count: channels.length })}</p></div>
      </div>
      ${channels.map((ch) => {
        const ok = ch.status === "connected";
        const checking = state.checkingChannelId === ch.id;
        return `
          <article class="channel-card ${ok ? "" : "is-disconnected"}">
            <div class="channel-head">
              <div class="channel-id">
                <div class="channel-logo">WA</div>
                <div>
                  <h3 class="channel-name">${esc(tx(ch.name))}
                    <span class="badge ${ok ? "badge-success" : "badge-danger"}">${esc(t(ok ? "connected" : "disconnected"))}</span>
                    ${ch.defaultNumber ? `<span class="badge badge-blue">${t("defaultNumber")}</span>` : ""}
                  </h3>
                  <div class="channel-number">${esc(ch.number)}</div>
                </div>
              </div>
              <div class="channel-actions">
                ${ok ? `
                  <button class="btn" type="button" data-action="health-check" data-id="${ch.id}" ${checking ? "disabled" : ""}>${icon("refresh")}${checking ? t("checking") : t("healthCheck")}</button>
                  <button class="btn btn-danger" type="button" data-action="open-disconnect" data-id="${ch.id}">${icon("trash")}${t("disconnect")}</button>
                ` : `
                  <button class="btn btn-primary" type="button" data-action="open-channel-wizard" data-channel-id="${ch.id}">${icon("plug")}${t("reconnect")}</button>
                `}
              </div>
            </div>
            <div class="channel-checks">
              ${checkCard("authCheck", ok ? ch.auth : "error")}
              ${checkCard("webhookCheck", ok ? ch.webhook : "error")}
              ${checkCard("paymentCheck", ok ? ch.payment : "error")}
              ${checkCard("qualityCheck", ok ? ch.quality : "error")}
            </div>
            <div class="channel-meta">
              <span><b>${t("lastCheck")}</b> ${esc(tx(ch.lastCheck))}</span>
              <span><b>${t("wabaLabel")}</b> ${esc(ch.waba)}</span>
              <span><b>${t("phoneIdLabel")}</b> ${esc(ch.phoneId)}</span>
              ${!ok && ch.reason ? `<span><b>${t("disconnectReasonLabel")}</b> ${esc(ch.reason)}</span>` : ""}
            </div>
          </article>
        `;
      }).join("")}
    `;
  }

  function renderAnalytics() {
    const data = state.data.analytics[state.analyticsRange];
    const rate = data.active ? (data.responded / data.active) * 100 : null;
    const rateText = rate === null ? "—" : `${rate.toFixed(1)}<small>%</small>`;
    return `
      ${pageHead("pageAnalytics", "pageAnalyticsSub")}
      <section class="panel analytics-toolbar">
        <div class="segmented" role="group" aria-label="${esc(t("pageAnalytics"))}">
          <button type="button" class="${state.analyticsRange === "7d" ? "is-active" : ""}" data-action="set-analytics-range" data-range="7d">${t("analyticsRange7")}</button>
          <button type="button" class="${state.analyticsRange === "30d" ? "is-active" : ""}" data-action="set-analytics-range" data-range="30d">${t("analyticsRange30")}</button>
        </div>
        <div class="analytics-note">${t("analyticsNote")}</div>
      </section>
      <section class="stat-grid">
        <article class="stat-card">
          <div class="stat-top"><span class="stat-label">${t("metricActive")}</span><button class="info-btn" type="button" data-action="open-metric" data-metric="active" aria-label="${esc(t("metricDefTitle"))}">${icon("info")}</button></div>
          <div class="stat-value">${data.active}</div>
          <div class="stat-detail">${t("metricActiveDetail")}</div>
        </article>
        <article class="stat-card">
          <div class="stat-top"><span class="stat-label">${t("metricNew")}</span><button class="info-btn" type="button" data-action="open-metric" data-metric="newContacts" aria-label="${esc(t("metricDefTitle"))}">${icon("info")}</button></div>
          <div class="stat-value">${data.newContacts}</div>
          <div class="stat-detail">${t("metricNewDetail")}</div>
        </article>
        <article class="stat-card">
          <div class="stat-top"><span class="stat-label">${t("metricResponseRate")}</span><button class="info-btn" type="button" data-action="open-metric" data-metric="responseRate" aria-label="${esc(t("metricDefTitle"))}">${icon("info")}</button></div>
          <div class="stat-value">${rateText}</div>
          <div class="stat-detail">${t("metricRateDetail", { num: data.responded, den: data.active })}</div>
          <div class="stat-bar"><i style="width:${rate === null ? 0 : Math.min(rate, 100)}%"></i></div>
        </article>
        <article class="stat-card">
          <div class="stat-top"><span class="stat-label">${t("metricAvgResponse")}</span><button class="info-btn" type="button" data-action="open-metric" data-metric="avgResponse" aria-label="${esc(t("metricDefTitle"))}">${icon("info")}</button></div>
          <div class="stat-value">${data.avg.toFixed(1)}<small>${t("unitMinutes")}</small></div>
          <div class="stat-detail">${t("metricAvgDetail", { num: data.responded })}</div>
        </article>
      </section>
    `;
  }

  function renderOverlays() {
    const modalRoot = $("#modal-root");
    const drawerRoot = $("#drawer-root");
    modalRoot.innerHTML = state.modal ? `<div class="layer is-open">${renderModal()}</div>` : "";
    drawerRoot.innerHTML = state.drawer ? `<div class="drawer-layer is-open">${renderDrawer()}</div>` : "";
  }

  function modalShell({ title, subtitle = "", body, footer = "", wide = false }) {
    return `
      <button class="layer-scrim" type="button" data-action="close-modal" aria-label="${esc(t("closeModal"))}"></button>
      <section class="modal ${wide ? "modal-wide" : ""}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
        <header class="modal-head">
          <div class="modal-head-copy"><h2>${esc(title)}</h2>${subtitle ? `<p>${esc(subtitle)}</p>` : ""}</div>
          <button class="modal-close" type="button" data-action="close-modal" aria-label="${esc(t("close"))}">${icon("close")}</button>
        </header>
        <div class="modal-body">${body}</div>
        ${footer ? `<footer class="modal-foot">${footer}</footer>` : ""}
      </section>
    `;
  }

  function qrMarkup(seedText) {
    const size = 21;
    const cells = [];
    const finder = (x, y, ox, oy) => {
      const dx = x - ox;
      const dy = y - oy;
      if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return null;
      if (dx === 0 || dx === 6 || dy === 0 || dy === 6) return true;
      if (dx === 1 || dx === 5 || dy === 1 || dy === 5) return false;
      return true;
    };
    const seed = [...seedText].reduce((total, char, index) => (total * 31 + char.charCodeAt(0) + index) % 100003, 7);
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        let dark = finder(x, y, 0, 0);
        if (dark === null) dark = finder(x, y, 14, 0);
        if (dark === null) dark = finder(x, y, 0, 14);
        if (dark === null) {
          const reserved = (x <= 7 && y <= 7) || (x >= 13 && y <= 7) || (x <= 7 && y >= 13);
          if (reserved) dark = false;
          else if (x === 6 || y === 6) dark = (x + y) % 2 === 0;
          else {
            const mixed = (seed ^ (x * 977 + y * 131 + x * y * 17));
            dark = ((mixed >>> 0) % 11) < 5;
          }
        }
        cells.push(`<i class="${dark ? "on" : ""}"></i>`);
      }
    }
    return `<div class="qr-grid">${cells.join("")}</div>`;
  }

  function inviteLink() {
    return `${state.data.inviteBase}${encodeURIComponent("Hello Dino")}`;
  }

  function renderModal() {
    const modal = state.modal;
    if (modal.type === "new_link") {
      const link = inviteLink();
      return modalShell({
        title: t("linkModalTitle"),
        subtitle: t("linkModalSub"),
        wide: true,
        body: `
          <div class="qr-wrap">
            <div class="qr-box">${qrMarkup(link)}</div>
            <div class="qr-copy">
              <strong>${t("newCustomerLink")}</strong>
              <p>${t("linkInstruction")}</p>
              <div class="copy-box">
                <input type="text" readonly value="${esc(link)}" aria-label="${esc(t("linkPreviewLabel"))}">
                <button class="btn btn-primary btn-sm" type="button" data-action="copy-link" data-link="${esc(link)}">${icon("link")}${t("copyLink")}</button>
              </div>
            </div>
          </div>
        `,
        footer: `<button class="btn" type="button" data-action="close-modal">${t("close")}</button>`
      });
    }

    if (modal.type === "new_contact") {
      const form = modal.form;
      return modalShell({
        title: t("newContactTitle"),
        subtitle: t("newContactSub"),
        body: `
          ${modal.error ? `<div class="form-error-box">${esc(modal.error)}</div>` : ""}
          <div class="form-grid">
            <div class="full field">
              <label class="form-label required" for="new-contact-name">${t("contactNameLabel")}</label>
              <input class="input" id="new-contact-name" type="text" data-modal-field="name" value="${esc(form.name)}" placeholder="${esc(t("contactNamePlaceholder"))}">
            </div>
            <div class="full field">
              <label class="form-label required" for="new-contact-phone">${t("phoneLabel")}</label>
              <input class="input" id="new-contact-phone" type="tel" data-modal-field="phone" value="${esc(form.phone)}" placeholder="${esc(t("phonePlaceholder"))}">
              <div class="form-help">${t("manualConsentNote")}</div>
            </div>
          </div>
        `,
        footer: `
          <button class="btn" type="button" data-action="close-modal">${t("cancel")}</button>
          <button class="btn btn-primary" type="button" data-action="submit-contact">${t("saveContact")}</button>
        `
      });
    }

    if (modal.type === "confirm_optout") {
      const c = contact(modal.contactId);
      return modalShell({
        title: t("confirmOptoutTitle"),
        body: `
          <div style="display:flex;align-items:flex-start">
            <div class="confirm-icon">${icon("alert")}</div>
            <div class="confirm-copy">
              <strong>${t("confirmOptoutHeading")}</strong>
              <p>${esc(c?.name || "")} · ${t("confirmOptoutText")}</p>
            </div>
          </div>
        `,
        footer: `
          <button class="btn" type="button" data-action="close-modal">${t("cancel")}</button>
          <button class="btn btn-danger" type="button" data-action="confirm-optout" data-id="${esc(modal.contactId)}">${t("recordOptOut")}</button>
        `
      });
    }

    if (modal.type === "new_template") {
      const form = modal.form;
      return modalShell({
        title: t("newTemplateTitle"),
        subtitle: t("newTemplateSub"),
        wide: true,
        body: `
          ${modal.error ? `<div class="form-error-box">${esc(modal.error)}</div>` : ""}
          <div class="form-grid">
            <div class="field">
              <label class="form-label required" for="template-name">${t("templateNameLabel")}</label>
              <input class="input" id="template-name" type="text" data-modal-field="name" value="${esc(form.name)}" placeholder="${esc(t("templateNamePlaceholder"))}">
            </div>
            <div class="field">
              <label class="form-label required" for="template-language">${t("templateLanguageLabel")}</label>
              <select class="control" id="template-language" data-modal-field="language">
                <option value="zh_CN" ${form.language === "zh_CN" ? "selected" : ""}>zh_CN</option>
                <option value="en_US" ${form.language === "en_US" ? "selected" : ""}>en_US</option>
                <option value="vi_VN" ${form.language === "vi_VN" ? "selected" : ""}>vi_VN</option>
              </select>
            </div>
            <div class="field full">
              <label class="form-label required" for="template-category">${t("templateCategoryLabel")}</label>
              <select class="control" id="template-category" data-modal-field="category">
                <option value="utility" ${form.category === "utility" ? "selected" : ""}>${t("catUtility")}</option>
                <option value="authentication" ${form.category === "authentication" ? "selected" : ""}>${t("catAuth")}</option>
                <option value="marketing" ${form.category === "marketing" ? "selected" : ""}>${t("catMarketing")}</option>
              </select>
            </div>
            <div class="field full">
              <label class="form-label required" for="template-body">${t("templateBodyLabel")}</label>
              <textarea class="input" id="template-body" rows="5" data-modal-field="body" placeholder="${esc(t("templateBodyPlaceholder"))}">${esc(form.body)}</textarea>
            </div>
            <div class="field full">
              <label class="form-label" for="template-samples">${t("templateSamplesLabel")}</label>
              <input class="input" id="template-samples" type="text" data-modal-field="samples" value="${esc(form.samples)}" placeholder="${esc(t("templateSamplesPlaceholder"))}">
              <div class="form-help">${t("templateBodyPlaceholder")}</div>
            </div>
          </div>
        `,
        footer: `
          <button class="btn" type="button" data-action="close-modal">${t("cancel")}</button>
          <button class="btn btn-primary" type="button" data-action="submit-template">${t("submitTemplate")}</button>
        `
      });
    }

    if (modal.type === "new_rule") {
      const form = modal.form;
      return modalShell({
        title: t("newRuleTitle"),
        subtitle: t("newRuleSub"),
        wide: true,
        body: `
          ${modal.error ? `<div class="form-error-box">${esc(modal.error)}</div>` : ""}
          <div class="form-grid">
            <div class="field">
              <label class="form-label required" for="rule-name">${t("ruleNameLabel")}</label>
              <input class="input" id="rule-name" type="text" data-modal-field="name" value="${esc(form.name)}" placeholder="${esc(t("ruleNamePlaceholder"))}">
            </div>
            <div class="field">
              <label class="form-label required" for="rule-type">${t("ruleTypeLabel")}</label>
              <select class="control" id="rule-type" data-modal-field="type">
                <option value="routing" ${form.type === "routing" ? "selected" : ""}>${t("ruleTypeRouting")}</option>
                <option value="keyword" ${form.type === "keyword" ? "selected" : ""}>${t("ruleTypeKeyword")}</option>
                <option value="welcome" ${form.type === "welcome" ? "selected" : ""}>${t("ruleTypeWelcome")}</option>
                <option value="hours" ${form.type === "hours" ? "selected" : ""}>${t("ruleTypeHours")}</option>
              </select>
            </div>
            <div class="field full">
              <label class="form-label required" for="rule-condition">${t("ruleConditionLabel")}</label>
              <textarea class="input" id="rule-condition" rows="3" data-modal-field="condition" placeholder="${esc(t("ruleConditionPlaceholder"))}">${esc(form.condition)}</textarea>
            </div>
            <div class="field full">
              <label class="form-label required" for="rule-action">${t("ruleActionLabel")}</label>
              <textarea class="input" id="rule-action" rows="3" data-modal-field="action" placeholder="${esc(t("ruleActionPlaceholder"))}">${esc(form.action)}</textarea>
            </div>
          </div>
        `,
        footer: `
          <button class="btn" type="button" data-action="close-modal">${t("cancel")}</button>
          <button class="btn btn-primary" type="button" data-action="submit-rule">${t("saveRule")}</button>
        `
      });
    }

    if (modal.type === "metric_info") {
      const data = state.data.analytics[state.analyticsRange];
      const names = {
        active: "metricActive",
        newContacts: "metricNew",
        responseRate: "metricResponseRate",
        avgResponse: "metricAvgResponse"
      };
      const def = METRIC_DEFS[modal.metric];
      let display = "";
      if (modal.metric === "responseRate") {
        const rate = data.active ? (data.responded / data.active) * 100 : null;
        display = rate === null ? "—" : `${rate.toFixed(1)}% · ${data.responded} / ${data.active}`;
      } else if (modal.metric === "avgResponse") {
        display = `${data.avg.toFixed(1)} ${t("unitMinutes")} · ${data.responded} ${t("metricAvgDetail", { num: "" }).trim()}`;
      } else if (modal.metric === "active") {
        display = String(data.active);
      } else {
        display = String(data.newContacts);
      }
      return modalShell({
        title: t(names[modal.metric]),
        subtitle: t("metricDefSub"),
        body: `
          <div class="metric-def">
            <div class="metric-def-row"><strong>${state.lang === "zh" ? "当前值" : "Current value"}</strong><span>${esc(display)}</span></div>
            <div class="metric-def-row"><strong>${t("metricDefinition")}</strong><span>${esc(tx(def.definition))}</span></div>
            <div class="metric-def-row"><strong>${t("numerator")}</strong><span>${esc(tx(def.numerator))}</span></div>
            <div class="metric-def-row"><strong>${t("denominator")}</strong><span>${esc(tx(def.denominator))}</span></div>
            <div class="metric-def-row"><strong>${t("timeScope")}</strong><span>${esc(tx(def.time))}</span></div>
            <div class="metric-def-row"><strong>${t("zeroRule")}</strong><span>${esc(tx(def.zero))}</span></div>
          </div>
        `,
        footer: `<button class="btn btn-primary" type="button" data-action="close-modal">${t("close")}</button>`
      });
    }

    if (modal.type === "disconnect") {
      const ch = channel(modal.channelId);
      return modalShell({
        title: t("disconnectTitle"),
        body: `
          <div style="display:flex;align-items:flex-start;margin-bottom:16px">
            <div class="confirm-icon">${icon("alert")}</div>
            <div class="confirm-copy">
              <strong>${t("disconnectHeading")}</strong>
              <p>${esc(tx(ch?.name))} · ${esc(ch?.number || "")}<br>${t("disconnectText")}</p>
            </div>
          </div>
          ${modal.error ? `<div class="form-error-box">${esc(modal.error)}</div>` : ""}
          <div class="field">
            <label class="form-label required" for="disconnect-reason">${t("disconnectReasonLabel")}</label>
            <textarea class="input" id="disconnect-reason" rows="3" data-modal-field="reason" placeholder="${esc(t("disconnectReasonPlaceholder"))}">${esc(modal.form.reason)}</textarea>
          </div>
        `,
        footer: `
          <button class="btn" type="button" data-action="close-modal">${t("cancel")}</button>
          <button class="btn btn-danger" type="button" data-action="confirm-disconnect" data-id="${esc(modal.channelId)}">${t("confirmDisconnect")}</button>
        `
      });
    }

    if (modal.type === "channel_wizard" && state.wizard) {
      return renderChannelWizard();
    }

    if (modal.type === "template_picker") {
      const cv = conversation(modal.conversationId);
      const c = cv ? contact(cv.contactId) : null;
      const options = eligibleTemplates(cv);
      const selectedId = options.some((item) => item.id === modal.selectedId) ? modal.selectedId : "";
      const marketingBlocked = c && (c.consent !== "authorized" || !c.scopes.includes("marketing"));
      return modalShell({
        title: t("templatePickerTitle"),
        subtitle: t("templatePickerSub"),
        wide: true,
        body: `
          ${marketingBlocked && c?.consent !== "opted_out" ? `<div class="composer-notice info" style="margin-bottom:13px">${icon("info")}<span>${t("pickerMarketingHint")}</span></div>` : ""}
          ${options.length ? `
            <div class="cell-sub" style="margin-bottom:9px">${t("eligibleTemplates", { count: options.length })}</div>
            <div class="selection-list">
              ${options.map((item) => `
                <button class="selection-card ${selectedId === item.id ? "is-selected" : ""}" type="button" data-action="pick-template" data-id="${item.id}">
                  <span class="radio"></span>
                  <span class="selection-main">
                    <strong>${esc(tx(item.display))}</strong>
                    <span>${esc(item.name)} · ${esc(templateCategoryLabel(item.category))} · ${esc(item.language)}</span>
                  </span>
                  ${templateStatusBadge(item.status)}
                </button>
              `).join("")}
            </div>
          ` : `<div class="empty"><div class="empty-icon">${icon("template")}</div><strong>${t("noEligibleTemplates")}</strong></div>`}
        `,
        footer: `
          <button class="btn" type="button" data-action="close-modal">${t("cancel")}</button>
          <button class="btn btn-primary" type="button" data-action="use-picked-template" ${selectedId ? "" : "disabled"}>${t("useTemplate")}</button>
        `
      });
    }

    return "";
  }

  function wizardOptions() {
    const disconnected = state.data.channels.filter((item) => item.status !== "connected");
    const candidateExists = state.data.channels.some((item) => item.id === state.data.channelCandidate.id);
    return [...disconnected, ...(candidateExists ? [] : [state.data.channelCandidate])];
  }

  function renderChannelWizard() {
    const wizard = state.wizard;
    const steps = [
      ["wizardChoose", 1],
      ["wizardVerify", 2],
      ["wizardDone", 3]
    ];
    const stepMarkup = steps.map(([label, number], index) => `
      ${index ? `<span class="wizard-line"></span>` : ""}
      <span class="wizard-step ${wizard.step === number ? "is-active" : ""} ${wizard.step > number ? "is-done" : ""}">
        <b>${wizard.step > number ? "✓" : number}</b>${t(label)}
      </span>
    `).join("");
    const options = wizardOptions();
    let body = "";
    let footer = "";
    if (wizard.step === 1) {
      body = `
        <div class="wizard-steps">${stepMarkup}</div>
        <h3 style="margin:0 0 4px;font-size:15px">${t("wizardChooseTitle")}</h3>
        <p style="margin:0 0 13px;color:var(--muted);font-size:12px">${t("wizardChooseSub")}</p>
        ${wizard.error ? `<div class="form-error-box">${esc(wizard.error)}</div>` : ""}
        ${options.length ? `
          <div class="selection-list">
            ${options.map((item) => `
              <button class="selection-card ${wizard.selectedId === item.id ? "is-selected" : ""}" type="button" data-action="wizard-select" data-id="${item.id}">
                <span class="radio"></span>
                <span class="selection-main"><strong>${esc(tx(item.name))}</strong><span>${esc(item.number)} · ${esc(item.waba)}</span></span>
                ${item.status !== "connected" ? `<span class="badge badge-danger">${t("disconnected")}</span>` : `<span class="badge badge-blue">${t("defaultNumber") === "" ? "" : "WABA"}</span>`}
              </button>
            `).join("")}
          </div>
        ` : `<div class="empty"><div class="empty-icon">${icon("plug")}</div><strong>${t("wizardNoOptions")}</strong></div>`}
      `;
      footer = `<button class="btn" type="button" data-action="close-modal">${t("cancel")}</button><button class="btn btn-primary" type="button" data-action="wizard-next">${t("next")}</button>`;
    } else if (wizard.step === 2) {
      const chosen = options.find((item) => item.id === wizard.selectedId);
      body = `
        <div class="wizard-steps">${stepMarkup}</div>
        <h3 style="margin:0 0 4px;font-size:15px">${t("wizardVerifyTitle")}</h3>
        <p style="margin:0 0 13px;color:var(--muted);font-size:12px">${t("wizardVerifySub")}</p>
        <div class="wizard-check">
          <div class="wizard-check-row">${icon("check-circle")}<span>${esc(tx(chosen?.name))} · ${esc(chosen?.number || "")}</span></div>
          <div class="wizard-check-row">${icon("check-circle")}<span>${t("wizardAuthOk")}</span></div>
          <div class="wizard-check-row">${icon("check-circle")}<span>${t("wizardWebhookOk")}</span></div>
          <div class="wizard-check-row">${icon("check-circle")}<span>${t("wizardPaymentOk")}</span></div>
        </div>
      `;
      footer = `<button class="btn" type="button" data-action="wizard-back">${t("back")}</button><button class="btn btn-primary" type="button" data-action="wizard-connect">${t("wizardConnect")}</button>`;
    } else {
      body = `
        <div class="wizard-steps">${stepMarkup}</div>
        <div class="wizard-result">
          <div class="success-mark">${icon("check")}</div>
          <h3>${t("wizardResultTitle")}</h3>
          <p>${t("wizardResultText")}</p>
        </div>
      `;
      footer = `<button class="btn btn-primary" type="button" data-action="wizard-finish">${t("wizardFinish")}</button>`;
    }
    return modalShell({
      title: t("wizardTitle"),
      subtitle: t("wizardSub"),
      wide: true,
      body,
      footer
    });
  }

  function renderDrawer() {
    if (state.drawer.type === "customer") {
      return renderCustomerDrawer(state.drawer.id);
    }
    if (state.drawer.type === "template") {
      return renderTemplateDrawer(state.drawer.id);
    }
    return "";
  }

  function renderCustomerDrawer(id) {
    const c = contact(id);
    if (!c) return "";
    const consentTone = c.consent === "authorized" ? "good" : c.consent === "opted_out" ? "danger" : "warn";
    const consentDescription = t({
      authorized: "consentAuthorizedDesc",
      opted_out: "consentOptoutDesc",
      unknown: "consentUnknownDesc"
    }[c.consent]);
    const service = c.scopes.includes("service");
    const marketing = c.scopes.includes("marketing");
    return `
      <button class="drawer-scrim" type="button" data-action="close-drawer" aria-label="${esc(t("closeDrawer"))}"></button>
      <aside class="drawer" aria-label="${esc(t("customerDetails"))}">
        <header class="drawer-head">
          <div class="person-avatar">${esc(initials(c.name))}</div>
          <div class="drawer-head-copy"><strong>${esc(c.name)}</strong><span>${esc(c.phone)}</span></div>
          <button class="modal-close" type="button" data-action="close-drawer" aria-label="${esc(t("close"))}">${icon("close")}</button>
        </header>
        <div class="drawer-body">
          <section class="drawer-section">
            <h3>${t("customerProfile")}</h3>
            <dl class="detail-list">
              <dt>${t("sourceLabel")}</dt><dd>${esc(sourceLabel(c.source))}</dd>
              <dt>${t("lifecycleLabel")}</dt><dd>${lifecycleBadge(c.lifecycle)}</dd>
              <dt>${t("ownerLabel")}</dt><dd>
                <select class="control" data-owner-select="${c.id}" aria-label="${esc(t("ownerLabel"))}">
                  <option value="" ${c.ownerId ? "" : "selected"}>${t("unassigned")}</option>
                  ${state.data.agents.map((item) => `<option value="${item.id}" ${c.ownerId === item.id ? "selected" : ""}>${esc(item.name)}</option>`).join("")}
                </select>
              </dd>
              <dt>${t("createdLabel")}</dt><dd>${esc(tx(c.createdLabel))}</dd>
              <dt>${t("lastInteraction")}</dt><dd>${esc(tx(c.lastLabel))}</dd>
            </dl>
          </section>
          <section class="drawer-section">
            <h3>${t("consentSection")}</h3>
            <div class="consent-card ${consentTone}">
              ${icon(c.consent === "authorized" ? "check-circle" : c.consent === "opted_out" ? "alert" : "info")}
              <div class="consent-copy"><strong>${esc(consentLabel(c.consent))}${c.consent === "authorized" ? ` · ${esc(consentScopesLabel(c))}` : ""}</strong><span>${esc(consentDescription)}</span></div>
            </div>
            ${c.consent === "authorized" ? `
              <dl class="detail-list" style="margin-top:12px">
                <dt>${t("serviceConsent")}</dt><dd>${service ? t("granted") : t("notGranted")}</dd>
                <dt>${t("marketingConsent")}</dt><dd>${marketing ? t("granted") : t("notGranted")}</dd>
              </dl>
            ` : ""}
            ${c.consent !== "opted_out" ? `<button class="btn btn-danger btn-sm" style="margin-top:13px" type="button" data-action="open-optout" data-id="${c.id}">${t("recordOptOut")}</button>` : ""}
          </section>
          <section class="drawer-section">
            <h3>${t("consentHistory")}</h3>
            ${c.consentHistory.length ? `
              <div class="timeline">
                ${c.consentHistory.map((event) => `<div class="timeline-item"><strong>${esc(tx(event.label))}</strong><span>${esc(tx(event.time))}</span></div>`).join("")}
              </div>
            ` : `<div class="cell-sub">${t("noData")}</div>`}
          </section>
        </div>
      </aside>
    `;
  }

  function renderTemplateDrawer(id) {
    const tpl = template(id);
    if (!tpl) return "";
    const vars = [...new Set([...tx(tpl.body).matchAll(/\{\{(\d+)\}\}/g)].map((match) => Number(match[1])))].sort((a, b) => a - b);
    return `
      <button class="drawer-scrim" type="button" data-action="close-drawer" aria-label="${esc(t("closeDrawer"))}"></button>
      <aside class="drawer" aria-label="${esc(t("templateDetail"))}">
        <header class="drawer-head">
          <div class="automation-icon">${icon("template")}</div>
          <div class="drawer-head-copy"><strong>${esc(tx(tpl.display))}</strong><span>${esc(tpl.name)}</span></div>
          <button class="modal-close" type="button" data-action="close-drawer" aria-label="${esc(t("close"))}">${icon("close")}</button>
        </header>
        <div class="drawer-body">
          <section class="drawer-section">
            <dl class="detail-list">
              <dt>${t("colCategory")}</dt><dd>${esc(templateCategoryLabel(tpl.category))}</dd>
              <dt>${t("colLanguage")}</dt><dd>${esc(tpl.language)}</dd>
              <dt>${t("colStatus")}</dt><dd>${templateStatusBadge(tpl.status)}</dd>
              <dt>${t("colUpdated")}</dt><dd>${esc(tx(tpl.updatedLabel))}</dd>
              <dt>${t("templateButtons")}</dt><dd>${t("noneLabel")}</dd>
            </dl>
          </section>
          <section class="drawer-section">
            <h3>${t("templateBody")}</h3>
            <div class="template-preview"><div class="bubble"><div class="bubble-text">${esc(tx(tpl.body))}</div></div></div>
          </section>
          ${vars.length ? `
            <section class="drawer-section">
              <h3>${t("templateVariables")}</h3>
              <div class="variable-row">
                ${vars.map((num) => `<span class="variable-chip">{{${num}}} = ${esc(tpl.samples?.[num - 1] || "—")}</span>`).join("")}
              </div>
            </section>
          ` : ""}
          ${tpl.rejection ? `
            <section class="drawer-section">
              <h3>${t("templateRejection")}</h3>
              <div class="composer-notice danger">${icon("alert")}<span>${esc(tx(tpl.rejection))}</span></div>
            </section>
          ` : ""}
        </div>
      </aside>
    `;
  }

  function syncActiveConversation() {
    const list = filteredConversations();
    if (!list.some((item) => item.id === state.activeConversationId)) {
      state.activeConversationId = list[0]?.id || "";
    }
  }

  function openModal(modal) {
    state.modal = modal;
    renderOverlays();
  }

  function closeModal() {
    state.modal = null;
    state.wizard = null;
    renderOverlays();
  }

  function closeDrawer() {
    state.drawer = null;
    renderOverlays();
  }

  function openCustomer(id) {
    state.drawer = { type: "customer", id };
    renderOverlays();
  }

  function openTemplateDetail(id) {
    state.drawer = { type: "template", id };
    renderOverlays();
  }

  function copyText(text) {
    const fallback = () => {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (_error) {
        ok = false;
      }
      area.remove();
      showToast(t(ok ? "linkCopied" : "copyFailed"), !ok);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(t("linkCopied"))).catch(fallback);
    } else {
      fallback();
    }
  }

  function claimConversation(id) {
    const cv = conversation(id);
    if (!cv) return;
    cv.assigneeId = "me";
    const c = contact(cv.contactId);
    if (c && !c.ownerId) c.ownerId = "me";
    renderContent();
    showToast(t("claimed"));
  }

  function renderTemplateText(tpl, c, lang) {
    const raw = tpl.body[lang] || tpl.body.zh || "";
    const values = [c?.name || "", ...(tpl.samples || [])];
    return raw.replace(/\{\{(\d+)\}\}/g, (_match, index) => values[Number(index) - 1] || `{{${index}}}`);
  }

  function sendMessage(conversationId) {
    const cv = conversation(conversationId);
    const c = cv ? contact(cv.contactId) : null;
    const draft = draftFor(conversationId);
    if (!cv || !c) return;
    if (!channel(cv.channelId) || channel(cv.channelId).status !== "connected" || !cv.assigneeId || c.consent === "opted_out" || !cv.windowOpen) return;
    const text = draft.text.trim();
    if (!text && !draft.file) {
      showToast(t("messageEmpty"), true);
      return;
    }
    const nowLabel = BI("刚刚", "Just now");
    let message;
    if (draft.file) {
      message = {
        id: `local_${Date.now()}`,
        type: "file",
        dir: "out",
        fileName: draft.file.name,
        fileSize: draft.file.sizeLabel,
        mimeImage: draft.file.mimeImage,
        caption: text ? BI(text, text) : null,
        time: nowLabel,
        status: "sent"
      };
    } else {
      message = {
        id: `local_${Date.now()}`,
        type: "text",
        dir: "out",
        text: BI(text, text),
        time: nowLabel,
        status: "sent"
      };
    }
    cv.messages.push(message);
    cv.lastTs = Date.now();
    cv.overdue = false;
    cv.unread = 0;
    state.composerDrafts[conversationId] = { text: "", file: null, templateId: "" };
    renderContent();
    showToast(t("messageSent"));
    const messageId = message.id;
    setTimeout(() => {
      const target = conversation(conversationId)?.messages.find((item) => item.id === messageId);
      if (target && target.status === "sent") {
        target.status = "delivered";
        if (state.page === "inbox") renderContent();
      }
    }, 720);
  }

  function sendTemplate(conversationId, templateId) {
    const cv = conversation(conversationId);
    const c = cv ? contact(cv.contactId) : null;
    if (!cv || !c) return;
    const eligible = eligibleTemplates(cv);
    const tpl = eligible.find((item) => item.id === templateId);
    if (!tpl) {
      showToast(t("templateRequired"), true);
      return;
    }
    const zhText = renderTemplateText(tpl, c, "zh");
    const enText = renderTemplateText(tpl, c, "en");
    const message = {
      id: `local_tpl_${Date.now()}`,
      type: "template",
      dir: "out",
      templateId: tpl.id,
      templateName: tpl.name,
      text: BI(zhText, enText),
      time: BI("刚刚", "Just now"),
      status: "sent"
    };
    cv.messages.push(message);
    cv.lastTs = Date.now();
    cv.overdue = false;
    cv.unread = 0;
    const draft = draftFor(conversationId);
    draft.templateId = "";
    renderContent();
    showToast(t("templateSent"));
    setTimeout(() => {
      const target = conversation(conversationId)?.messages.find((item) => item.id === message.id);
      if (target && target.status === "sent") {
        target.status = "delivered";
        if (state.page === "inbox") renderContent();
      }
    }, 720);
  }

  function submitContact() {
    if (!state.modal || state.modal.type !== "new_contact") return;
    const form = state.modal.form;
    const name = form.name.trim();
    const phone = form.phone.trim();
    const validPhone = /^\+?[0-9][0-9\s-]{6,}$/.test(phone);
    if (!name || !validPhone) {
      state.modal.error = t("validationContact");
      renderOverlays();
      return;
    }
    const id = `ct_new_${Date.now()}`;
    state.data.contacts.push({
      id,
      name,
      phone,
      ownerId: "me",
      source: "manual",
      lifecycle: "new",
      consent: "unknown",
      scopes: [],
      createdTs: Date.now(),
      createdLabel: BI("刚刚", "Just now"),
      lastTs: 0,
      lastLabel: BI("—", "—"),
      consentHistory: []
    });
    closeModal();
    state.page = "contacts";
    renderShell();
    showToast(t("contactCreated"));
  }

  function submitTemplate() {
    if (!state.modal || state.modal.type !== "new_template") return;
    const form = state.modal.form;
    const name = form.name.trim();
    const body = form.body.trim();
    if (!/^[a-z0-9_]{3,64}$/.test(name)) {
      state.modal.error = t("validationTemplateName");
      renderOverlays();
      return;
    }
    if (!body) {
      state.modal.error = t("validationTemplateBody");
      renderOverlays();
      return;
    }
    const variables = [...new Set([...body.matchAll(/\{\{(\d+)\}\}/g)].map((match) => Number(match[1])))].sort((a, b) => a - b);
    const samples = form.samples.split(/[,\n，]/).map((item) => item.trim()).filter(Boolean);
    if (variables.length && variables.some((index) => !samples[index - 1])) {
      state.modal.error = t("validationTemplateSamples");
      renderOverlays();
      return;
    }
    if (state.data.templates.some((item) => item.name === name)) {
      state.modal.error = state.lang === "zh" ? "模板名称已存在，请更换名称。" : "A template with this name already exists.";
      renderOverlays();
      return;
    }
    state.data.templates.push({
      id: `tpl_new_${Date.now()}`,
      name,
      display: BI(name, name),
      category: form.category,
      language: form.language,
      status: "pending",
      body: BI(body, body),
      samples,
      updatedTs: Date.now(),
      updatedLabel: BI("刚刚", "Just now"),
      rejection: ""
    });
    closeModal();
    renderContent();
    showToast(t("templateCreated"));
  }

  function submitRule() {
    if (!state.modal || state.modal.type !== "new_rule") return;
    const form = state.modal.form;
    const name = form.name.trim();
    const condition = form.condition.trim();
    const action = form.action.trim();
    if (!name || !condition || !action) {
      state.modal.error = t("validationRule");
      renderOverlays();
      return;
    }
    const minPriority = Math.max(0, ...state.data.automations.map((item) => item.priority));
    state.data.automations.push({
      id: `rule_new_${Date.now()}`,
      name: BI(name, name),
      type: form.type,
      condition: BI(condition, condition),
      action: BI(action, action),
      status: "active",
      priority: minPriority + 1
    });
    closeModal();
    renderContent();
    showToast(t("ruleCreated"));
  }

  function confirmOptout(id) {
    const c = contact(id);
    if (!c) return;
    c.consent = "opted_out";
    c.scopes = [];
    c.consentHistory.push({
      label: BI("人工登记退订", "Manual opt-out recorded"),
      time: BI("刚刚", "Just now")
    });
    closeModal();
    renderContent();
    if (state.drawer?.type === "customer" && state.drawer.id === id) renderOverlays();
    showToast(t("optoutRecorded"));
  }

  function confirmDisconnect(id) {
    if (!state.modal || state.modal.type !== "disconnect") return;
    const reason = state.modal.form.reason.trim();
    if (!reason) {
      state.modal.error = t("validationReason");
      renderOverlays();
      return;
    }
    const ch = channel(id);
    if (ch) {
      ch.status = "disconnected";
      ch.reason = reason;
      ch.lastCheck = BI("刚刚", "Just now");
      if (ch.defaultNumber) ch.defaultNumber = false;
      const another = state.data.channels.find((item) => item.id !== ch.id && item.status === "connected");
      if (another) another.defaultNumber = true;
    }
    closeModal();
    renderShell();
    showToast(t("disconnectedToast"));
  }

  function healthCheck(id) {
    if (state.checkingChannelId) return;
    state.checkingChannelId = id;
    renderContent();
    setTimeout(() => {
      const ch = channel(id);
      if (ch && ch.status === "connected") {
        ch.lastCheck = BI("刚刚", "Just now");
        ch.auth = "ok";
        ch.webhook = "ok";
        ch.payment = "ok";
        ch.quality = "good";
      }
      state.checkingChannelId = "";
      renderContent();
      showToast(t("healthSuccess"));
    }, 650);
  }

  function openChannelWizard(channelId = "") {
    const options = wizardOptions();
    const selectedId = channelId && options.some((item) => item.id === channelId)
      ? channelId
      : options[0]?.id || "";
    state.wizard = { step: 1, selectedId, error: "", toastKey: "" };
    state.modal = { type: "channel_wizard" };
    renderOverlays();
  }

  function wizardConnect() {
    const wizard = state.wizard;
    if (!wizard) return;
    const selected = wizardOptions().find((item) => item.id === wizard.selectedId);
    if (!selected) return;
    const existing = channel(selected.id);
    if (existing) {
      existing.status = "connected";
      existing.reason = "";
      existing.auth = "ok";
      existing.webhook = "ok";
      existing.payment = "ok";
      existing.quality = "good";
      existing.lastCheck = BI("刚刚", "Just now");
      wizard.toastKey = "reconnectedToast";
    } else {
      const created = clone(state.data.channelCandidate);
      created.status = "connected";
      created.defaultNumber = !state.data.channels.some((item) => item.status === "connected");
      created.lastCheck = BI("刚刚", "Just now");
      state.data.channels.push(created);
      wizard.toastKey = "channelAddedToast";
    }
    wizard.step = 3;
    renderShell();
    renderOverlays();
  }

  function exportContacts() {
    const rows = visibleContacts();
    if (!rows.length) {
      showToast(t("exportEmpty"), true);
      return;
    }
    const headers = [
      "contact_id",
      "name",
      "whatsapp_number",
      "source",
      "owner",
      "lifecycle",
      "consent",
      "created_at",
      "last_interaction_at"
    ];
    const bodyRows = rows.map((c) => [
      c.id,
      c.name,
      c.phone,
      sourceLabel(c.source),
      ownerLabel(c.ownerId),
      lifecycleLabel(c.lifecycle),
      consentLabel(c.consent),
      tx(c.createdLabel),
      tx(c.lastLabel)
    ]);
    const table = `<table border="1"><thead><tr>${headers.map((item) => `<th>${esc(item)}</th>`).join("")}</tr></thead><tbody>${bodyRows.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    const xls = `<!doctype html><html><head><meta charset="utf-8"></head><body>${table}</body></html>`;
    const blob = new Blob([xls], { type: "application/vnd.ms-excel;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "whatsapp-contacts-2026-12-18.xls";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(t("exportSuccess"));
  }

  function restoreFilterFocus(key, start, end) {
    const next = document.querySelector(`[data-filter="${key}"]`);
    if (!next) return;
    next.focus();
    if (typeof next.setSelectionRange === "function") {
      try {
        next.setSelectionRange(start, end);
      } catch (_error) {
        // Select controls do not support text selection.
      }
    }
  }

  function handleInput(event) {
    const target = event.target;
    if (target.matches("[data-filter]")) {
      const key = target.dataset.filter;
      state.filters[key] = target.value;
      const start = target.selectionStart || target.value.length;
      const end = target.selectionEnd || target.value.length;
      if (key === "inboxSearch") syncActiveConversation();
      target.blur();
      renderContent();
      restoreFilterFocus(key, start, end);
      return;
    }
    if (target.matches("[data-composer-text]")) {
      const cvId = target.dataset.composerText;
      const draft = draftFor(cvId);
      draft.text = target.value;
      const count = $("#composer-count");
      if (count) count.textContent = `${target.value.length}/4096`;
      const send = document.querySelector(`[data-action="send-message"][data-id="${cvId}"]`);
      if (send) send.disabled = !(target.value.trim() || draft.file);
      return;
    }
    if (target.matches("[data-modal-field]") && state.modal?.form) {
      state.modal.form[target.dataset.modalField] = target.value;
    }
  }

  function handleChange(event) {
    const target = event.target;
    if (target.matches("[data-filter]")) {
      const key = target.dataset.filter;
      state.filters[key] = target.value;
      if (key === "inboxSearch") syncActiveConversation();
      renderContent();
      return;
    }
    if (target.matches("[data-composer-template]")) {
      const cvId = target.dataset.composerTemplate;
      draftFor(cvId).templateId = target.value;
      const send = document.querySelector(`[data-action="send-template"][data-id="${cvId}"]`);
      if (send) send.disabled = !target.value;
      return;
    }
    if (target.matches("[data-rule-toggle]")) {
      const rule = state.data.automations.find((item) => item.id === target.dataset.ruleToggle);
      if (!rule) return;
      rule.status = target.checked ? "active" : "paused";
      renderContent();
      showToast(t(rule.status === "active" ? "ruleEnabledToast" : "rulePausedToast"));
      return;
    }
    if (target.matches("[data-owner-select]")) {
      const c = contact(target.dataset.ownerSelect);
      if (!c) return;
      c.ownerId = target.value;
      renderContent();
      renderOverlays();
      showToast(t("ownerUpdated"));
      return;
    }
    if (target.matches("[data-modal-field]") && state.modal?.form) {
      state.modal.form[target.dataset.modalField] = target.value;
    }
  }

  function handleFile(event) {
    const file = event.target.files?.[0];
    const cv = activeConversation();
    if (!file || !cv) return;
    const draft = draftFor(cv.id);
    const size = file.size >= 1024 * 1024
      ? `${(file.size / 1024 / 1024).toFixed(1)} MB`
      : `${Math.max(1, Math.round(file.size / 1024))} KB`;
    draft.file = {
      name: file.name,
      sizeLabel: size,
      mimeImage: file.type.startsWith("image/")
    };
    event.target.value = "";
    renderContent();
  }

  function handleClick(event) {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;
    switch (action) {
      case "set-lang":
        if (state.lang !== target.dataset.lang) {
          state.lang = target.dataset.lang;
          saveLanguage();
          refreshLanguage();
        }
        break;
      case "navigate":
        state.page = target.dataset.page;
        state.modal = null;
        state.drawer = null;
        renderShell();
        renderOverlays();
        break;
      case "set-queue":
        state.filters.inboxQueue = target.dataset.queue;
        syncActiveConversation();
        renderContent();
        break;
      case "select-conversation": {
        const cv = conversation(target.dataset.id);
        if (cv) {
          state.activeConversationId = cv.id;
          cv.unread = 0;
          renderContent();
        }
        break;
      }
      case "reset-inbox-filters":
        state.filters.inboxQueue = "all";
        state.filters.inboxSearch = "";
        syncActiveConversation();
        renderContent();
        break;
      case "open-link-modal":
        openModal({ type: "new_link" });
        break;
      case "copy-link":
        copyText(target.dataset.link || inviteLink());
        break;
      case "claim-conversation":
        claimConversation(target.dataset.id);
        break;
      case "open-customer":
        openCustomer(target.dataset.id);
        break;
      case "open-template":
        openTemplateDetail(target.dataset.id);
        break;
      case "close-modal":
        closeModal();
        break;
      case "close-drawer":
        closeDrawer();
        break;
      case "attach-file":
        $("#media-input").click();
        break;
      case "remove-file": {
        const cv = activeConversation();
        if (cv) {
          draftFor(cv.id).file = null;
          renderContent();
        }
        break;
      }
      case "send-message":
        sendMessage(target.dataset.id);
        break;
      case "send-template":
        sendTemplate(target.dataset.id, draftFor(target.dataset.id).templateId);
        break;
      case "open-template-picker": {
        const cvId = target.dataset.id;
        const draft = draftFor(cvId);
        openModal({ type: "template_picker", conversationId: cvId, selectedId: draft.templateId || "" });
        break;
      }
      case "pick-template":
        if (state.modal?.type === "template_picker") {
          state.modal.selectedId = target.dataset.id;
          renderOverlays();
        }
        break;
      case "use-picked-template": {
        if (state.modal?.type !== "template_picker" || !state.modal.selectedId) return;
        const cvId = state.modal.conversationId;
        const tplId = state.modal.selectedId;
        closeModal();
        sendTemplate(cvId, tplId);
        break;
      }
      case "open-new-contact":
        openModal({ type: "new_contact", form: { name: "", phone: "" }, error: "" });
        break;
      case "submit-contact":
        submitContact();
        break;
      case "reset-contact-filters":
        state.filters.contactSearch = "";
        state.filters.contactConsent = "all";
        state.filters.contactLifecycle = "all";
        renderContent();
        break;
      case "export-contacts":
        exportContacts();
        break;
      case "open-optout":
        openModal({ type: "confirm_optout", contactId: target.dataset.id });
        break;
      case "confirm-optout":
        confirmOptout(target.dataset.id);
        break;
      case "open-new-template":
        openModal({ type: "new_template", form: { name: "", category: "utility", language: "zh_CN", body: "", samples: "" }, error: "" });
        break;
      case "submit-template":
        submitTemplate();
        break;
      case "reset-template-filters":
        state.filters.templateSearch = "";
        state.filters.templateCategory = "all";
        state.filters.templateStatus = "all";
        state.filters.templateLanguage = "all";
        renderContent();
        break;
      case "open-new-rule":
        openModal({ type: "new_rule", form: { name: "", type: "routing", condition: "", action: "" }, error: "" });
        break;
      case "submit-rule":
        submitRule();
        break;
      case "open-channel-wizard":
        openChannelWizard(target.dataset.channelId || "");
        break;
      case "wizard-select":
        if (state.wizard) {
          state.wizard.selectedId = target.dataset.id;
          state.wizard.error = "";
          renderOverlays();
        }
        break;
      case "wizard-next":
        if (state.wizard) {
          if (!state.wizard.selectedId) {
            state.wizard.error = t("wizardSelectRequired");
            renderOverlays();
          } else {
            state.wizard.step = 2;
            renderOverlays();
          }
        }
        break;
      case "wizard-back":
        if (state.wizard) {
          state.wizard.step = 1;
          renderOverlays();
        }
        break;
      case "wizard-connect":
        wizardConnect();
        break;
      case "wizard-finish": {
        const toastKey = state.wizard?.toastKey || "reconnectedToast";
        state.modal = null;
        state.wizard = null;
        renderOverlays();
        renderShell();
        showToast(t(toastKey));
        break;
      }
      case "health-check":
        healthCheck(target.dataset.id);
        break;
      case "open-disconnect":
        openModal({ type: "disconnect", channelId: target.dataset.id, form: { reason: "" }, error: "" });
        break;
      case "confirm-disconnect":
        confirmDisconnect(target.dataset.id);
        break;
      case "set-analytics-range":
        state.analyticsRange = target.dataset.range;
        renderContent();
        break;
      case "open-metric":
        openModal({ type: "metric_info", metric: target.dataset.metric });
        break;
      default:
        break;
    }
  }

  document.addEventListener("click", handleClick);
  document.addEventListener("input", handleInput);
  document.addEventListener("change", handleChange);
  $("#media-input").addEventListener("change", handleFile);
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (state.modal) closeModal();
    else if (state.drawer) closeDrawer();
  });

  renderShell();
  renderOverlays();
})();

