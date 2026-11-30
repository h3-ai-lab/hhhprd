const CURRENT_USER = { id: "cc_vn_1024", name: "Linh Nguyen", initials: "LN" };

const STRINGS = {
  zh: {
    brandSub: "响应工作台",
    navWork: "响应工作台",
    navTasks: "我的待办",
    navQueue: "团队响应",
    navStalled: "高意向停滞",
    navCc: "抄送我的",
    navManage: "管理",
    navRules: "响应规则",
    syncOnline: "自动计时运行中",
    scopeHint: "当前数据范围：销售一部",
    roleSupervisor: "销售主管",
    close: "关闭",
    tasksTitle: "我的待办",
    queueTitle: "团队响应",
    stalledTitle: "高意向停滞",
    ccTitle: "抄送我的",
    rulesTitle: "响应规则",
    tasksCrumb: "响应工作台",
    tasksIntro: "优先处理升级、超时和高意向线索，所有任务以有效触达结果闭环。",
    queueIntro: "查看团队新线索首联与三小时三触达进度，及时介入异常。",
    stalledIntro: "聚焦高意向机会的停滞风险，主管可直接催办、转派或接管。",
    ccIntro: "由时效事件抄送给你的线索，只用于关注和知情，不产生处理责任。",
    rulesIntro: "维护新线索的首联、触达、通知次数和升级规则；版本变更只影响之后创建的 SLA。",
    ruleStrip: "默认规则：<strong>5 分钟首联</strong><span> · </span><strong>3 次有效触达 / 180 分钟</strong><span> · 通知 3 次：3 / 60 / 180 分钟</span>",
    refresh: "刷新",
    query: "查询",
    reset: "重置",
    exportXls: "导出 .xls",
    editRule: "编辑规则",
    searchPlaceholder: "搜索姓名、Lead ID 或用户 ID",
    allBusinessLines: "全部业务线",
    allTaskTypes: "全部任务类型",
    allTaskStatuses: "全部任务状态",
    allResponseStatuses: "全部响应状态",
    allIntent: "全部购买意向",
    allOwners: "全部负责人",
    allStallReasons: "全部停滞原因",
    allEvents: "全部关注事件",
    allDelivery: "全部投递状态",
    businessLine: "业务线",
    taskType: "任务类型",
    taskStatus: "任务状态",
    responseStatus: "响应状态",
    purchaseIntent: "购买意向",
    owner: "负责人",
    assignDate: "分配日期",
    stalledReason: "停滞原因",
    eventType: "关注事件",
    deliveryStatus: "投递状态",
    taskPanel: "待处理任务",
    queuePanel: "响应中线索",
    stalledPanel: "高意向风险线索",
    ccPanel: "关注记录",
    resultCount: "共 {count} 条",
    pageInfo: "第 1 / 1 页",
    colRisk: "风险",
    colTask: "任务",
    colLead: "线索",
    colIntent: "购买意向",
    colTaskDue: "任务截止",
    colTouches: "有效触达",
    colEscalation: "升级",
    colActions: "操作",
    colFirstStatus: "首联状态",
    colFirstDue: "首联截止",
    colFirstContact: "首联完成",
    colNextDue: "下一次触达",
    colFinalDue: "最终截止",
    colLastAction: "最近动作",
    colStallReason: "停滞原因",
    colStallDuration: "停滞时长",
    time: "时间",
    colEvent: "关注事件",
    colTaskStatus: "任务状态",
    colDelivery: "投递状态",
    process: "处理",
    recordTouch: "记录触达",
    urge: "催办",
    reassign: "重新分配",
    takeover: "接管处理",
    invalid: "标记无效",
    viewLead: "查看线索",
    cancelFollow: "取消关注",
    observeOnly: "仅关注",
    noTasks: "当前没有待处理任务",
    noTasksSub: "新任务到达后会出现在这里",
    noQueue: "当前筛选下没有响应线索",
    noStalled: "当前没有高意向停滞线索",
    noCc: "当前没有抄送记录",
    resetFilters: "重置筛选",
    firstProgress: "{count} / 3",
    taskCount: "{count} 项待处理",
    highIntentCount: "{count} 条风险",
    metricFirst: "首联及时率",
    metricTouch: "三小时三触达完成率",
    metricOverdue: "五分钟超时待处理线索数",
    metricStalled: "高意向停滞线索数",
    metricLeads: "条",
    metricRatioSub: "{numerator} / {denominator} 条线索",
    metricCountSub: "当前状态快照",
    metricInfo: "指标口径",
    metricFirstFormula: "分子：首联截止前完成首次有效联系的去重 Lead 数。分母：筛选范围内创建首联 SLA 的有效去重 Lead 数。",
    metricTouchFormula: "分子：180 分钟截止前完成至少三次有效触达的去重 Lead 数。分母：筛选范围内创建三触达任务的去重 Lead 数。",
    metricOverdueFormula: "当前首联状态为“已超时”且 SLA 未关闭的去重 Lead 数；单位：条；按分配日期筛选。",
    metricStalledFormula: "当前购买意向为“有意向”且处于高意向停滞队列的去重 Lead 数；单位：条；按分配日期筛选。",
    touchModalTitle: "记录触达",
    touchModalSub: "保存本次动作，系统按业务结果判断是否计入有效触达。",
    touchCurrent: "当前有效触达 {count} / 3，本次任务：{task}",
    channel: "触达渠道",
    result: "触达结果",
    duration: "通话时长（秒）",
    note: "沟通摘要",
    notePlaceholder: "填写客户反馈、下一步和必要说明",
    nextAction: "下一步时间",
    save: "保存",
    cancel: "取消",
    requiredNote: "请填写沟通摘要",
    selectResult: "请选择触达结果",
    durationRequired: "电话已接通时必须填写通话时长",
    saveAttempt: "触达尝试已保存，未计入有效触达",
    touchSaved: "有效触达已保存，进度更新为 {count} / 3",
    touchCompleted: "三次有效触达已完成，任务已闭环",
    urgeTitle: "催办线索",
    urgeSub: "提醒原负责人，并保留任务和截止时间。",
    reason: "原因",
    reasonPlaceholder: "说明本次催办原因",
    requiredReason: "请填写原因",
    urgeSent: "已完成催办并记录处理人",
    reassignTitle: "重新分配线索",
    reassignSub: "负责人和剩余任务一起转交，原截止时间不变。",
    targetOwner: "新负责人",
    selectOwner: "请选择新负责人",
    reassigned: "线索已转给 {owner}，截止时间保持不变",
    takeoverTitle: "接管处理",
    takeoverSub: "接管后，你将成为线索当前负责人，原负责人进入历史记录。",
    takeoverWarning: "接管不会重置首联或触达时限，也不会清除已发生的超时。",
    takeoverDone: "已接管线索，剩余任务已转给你",
    invalidTitle: "标记无效",
    invalidSub: "关闭线索并取消未完成任务，历史记录会保留。",
    invalidReason: "无效原因",
    invalidDetail: "补充说明",
    invalidDone: "线索已标记无效，未完成任务已取消",
    selectInvalidReason: "请选择无效原因",
    duplicateLead: "重复线索",
    testLead: "测试线索",
    noNeed: "客户明确无需求",
    wrongContact: "联系方式错误",
    otherReason: "其他",
    leadDetail: "线索详情",
    leadPaused: "未启用响应时效",
    viewNotice: "查看通知",
    notifications: "通知中心",
    notificationsSub: "通知用于提醒，不替代待办闭环",
    markAllRead: "全部已读",
    unread: "未读",
    read: "已读",
    ended: "已结束",
    retry: "重试",
    retrySent: "通知已重新发送",
    allRead: "通知已全部标记为已读",
    notificationDetail: "通知详情",
    taskDetail: "任务时效",
    leadInfo: "线索信息",
    leadId: "Lead ID",
    userId: "用户 ID",
    assignedAt: "分配时间",
    firstDue: "首联截止",
    firstContact: "首次有效联系",
    nextTouch: "下一次触达",
    finalTouch: "最终截止",
    currentOwner: "当前负责人",
    escalationStatus: "升级状态",
    slaTimeline: "SLA 时间线",
    touchHistory: "触达记录",
    ruleVersion: "规则版本",
    noTouch: "暂无有效触达",
    valid: "有效",
    attempt: "尝试",
    callConnected: "电话接通 ≥ 30 秒",
    messageReplied: "客户消息回复",
    appointment: "客户确认预约",
    callNoAnswer: "电话未接通",
    messageNoReply: "客户未回复",
    ruleBase: "新线索默认响应规则",
    effective: "生效中",
    scope: "适用业务线",
    firstLimit: "首联时限",
    notificationCount: "通知次数",
    notificationNodes: "通知节点",
    notificationMode1: "1 次",
    notificationMode3: "3 次",
    notificationNodesOne: "3 分钟",
    notificationNodesThree: "3 / 60 / 180 分钟",
    notificationNodesHint: "选择通知次数后自动带出，不单独编辑",
    touchTarget: "有效触达要求",
    totalWindow: "触达总周期",
    touchNodes: "任务节点",
    taskNodesSummary: "5 / 60 / 180 分钟",
    taskNodesHint: "由首联时限、有效触达次数和总周期自动生成",
    clockMode: "计时方式",
    naturalClock: "自然时间连续计时",
    workCalendar: "工作时间日历",
    escalationPolicy: "升级策略",
    ccPolicy: "主管 CC 时机",
    ccFirstTimeout: "首联超时",
    ccFirstContact: "首次有效联系",
    highIntent: "高意向",
    normalLead: "普通线索",
    minutes: "{count} 分钟",
    timesMinutes: "{count} 次 / {window} 分钟",
    versionHistory: "规则版本",
    versionLive: "生效中",
    versionArchived: "历史",
    versionInfo: "{date} · {operator}",
    ruleModalTitle: "发布新规则版本",
    ruleModalSub: "新版本只影响保存后创建的新线索 SLA。",
    ruleName: "规则名称",
    touchCount: "有效触达次数",
    totalMinutes: "总周期（分钟）",
    ccMoment: "主管 CC 时机",
    highEscalate: "高意向升级（分钟）",
    normalEscalate: "普通升级（分钟）",
    invalidRule: "请检查必填项，首联时限必须小于总周期",
    selectBusinessLine: "请至少选择一个业务线",
    ruleSaved: "新规则版本 {version} 已生效",
    updated: "更新于 {time}",
    operatorLinh: "Linh Nguyen",
    justNow: "刚刚",
    loading: "正在刷新响应数据…",
    dataRefreshed: "响应数据已刷新",
    exportSuccess: "已按当前筛选生成 .xls",
    exportEmpty: "当前筛选没有可导出的线索",
    failed: "发送失败",
    delivered: "已送达",
    queued: "待发送",
    firstTimeoutEvent: "五分钟首联超时",
    escalationEvent: "主管升级",
    touchReminderEvent: "触达即将到期",
    positiveEvent: "客户正向回复",
    finalTimeoutEvent: "三小时触达超时",
    due: "截止 {time}",
    remaining: "剩余 {time}",
    overdueBy: "已超时 {time}",
    none: "—",
    noOwner: "未分配",
    closedTask: "已闭环",
    completedAt: "完成于 {time}",
    info: "口径"
  },
  en: {
    brandSub: "Response workspace",
    navWork: "Response workspace",
    navTasks: "My To-dos",
    navQueue: "Team Response",
    navStalled: "High-Intent Stalled",
    navCc: "CC to Me",
    navManage: "Management",
    navRules: "Response Rules",
    syncOnline: "SLA timers are running",
    scopeHint: "Data scope: Sales Division 1",
    roleSupervisor: "Sales Supervisor",
    close: "Close",
    tasksTitle: "My To-dos",
    queueTitle: "Team Response",
    stalledTitle: "High-Intent Stalled",
    ccTitle: "CC to Me",
    rulesTitle: "Response Rules",
    tasksCrumb: "Response workspace",
    tasksIntro: "Work escalations, overdue items, and high-intent leads first. Every task closes with a valid touch outcome.",
    queueIntro: "Monitor first response and three-touch progress across the team and intervene early.",
    stalledIntro: "Focus on stalled high-intent opportunities and urge, reassign, or take over directly.",
    ccIntro: "Leads copied to you for awareness only. CC does not create an ownership responsibility.",
    rulesIntro: "Maintain first-response, touch, notification-count, and escalation rules. Rule changes apply only to new SLAs.",
    ruleStrip: "Default: <strong>5-minute first response</strong><span> · </span><strong>3 valid touches / 180 minutes</strong><span> · 3 notifications: 3 / 60 / 180 min</span>",
    refresh: "Refresh",
    query: "Search",
    reset: "Reset",
    exportXls: "Export .xls",
    editRule: "Edit Rule",
    searchPlaceholder: "Search name, Lead ID, or user ID",
    allBusinessLines: "All business lines",
    allTaskTypes: "All task types",
    allTaskStatuses: "All task statuses",
    allResponseStatuses: "All response statuses",
    allIntent: "All purchase intents",
    allOwners: "All owners",
    allStallReasons: "All stall reasons",
    allEvents: "All CC events",
    allDelivery: "All delivery statuses",
    businessLine: "Business Line",
    taskType: "Task Type",
    taskStatus: "Task Status",
    responseStatus: "Response Status",
    purchaseIntent: "Purchase Intent",
    owner: "Owner",
    assignDate: "Assignment Date",
    stalledReason: "Stall Reason",
    eventType: "CC Event",
    deliveryStatus: "Delivery Status",
    taskPanel: "Pending Tasks",
    queuePanel: "Leads in Response",
    stalledPanel: "High-Intent Risks",
    ccPanel: "CC Records",
    resultCount: "{count} results",
    pageInfo: "Page 1 of 1",
    colRisk: "Risk",
    colTask: "Task",
    colLead: "Lead",
    colIntent: "Purchase Intent",
    colTaskDue: "Task Due",
    colTouches: "Valid Touches",
    colEscalation: "Escalation",
    colActions: "Actions",
    colFirstStatus: "First Response",
    colFirstDue: "First Due",
    colFirstContact: "First Contact",
    colNextDue: "Next Touch",
    colFinalDue: "Final Due",
    colLastAction: "Last Action",
    colStallReason: "Stall Reason",
    colStallDuration: "Stalled For",
    time: "Time",
    colEvent: "CC Event",
    colTaskStatus: "Task Status",
    colDelivery: "Delivery",
    process: "Open",
    recordTouch: "Log Touch",
    urge: "Urge",
    reassign: "Reassign",
    takeover: "Take Over",
    invalid: "Mark Invalid",
    viewLead: "View Lead",
    cancelFollow: "Unfollow",
    observeOnly: "Observe only",
    noTasks: "No pending tasks",
    noTasksSub: "New tasks will appear here when assigned",
    noQueue: "No leads match these filters",
    noStalled: "No high-intent stalled leads",
    noCc: "No CC records",
    resetFilters: "Reset Filters",
    firstProgress: "{count} / 3",
    taskCount: "{count} pending",
    highIntentCount: "{count} risks",
    metricFirst: "First-Response Timeliness",
    metricTouch: "3-Hour 3-Touch Completion",
    metricOverdue: "Open 5-Minute First-Response Overdue Leads",
    metricStalled: "High-Intent Stalled Leads",
    metricLeads: "leads",
    metricRatioSub: "{numerator} / {denominator} leads",
    metricCountSub: "Current-state snapshot",
    metricInfo: "Metric definition",
    metricFirstFormula: "Numerator: distinct leads with a valid first contact before the first-response deadline. Denominator: valid distinct leads whose first-response SLA started in the filtered range.",
    metricTouchFormula: "Numerator: distinct leads with at least three valid touches no later than 180 minutes. Denominator: distinct leads whose three-touch sequence started in the filtered range.",
    metricOverdueFormula: "Distinct leads currently in first-response overdue status whose SLA is not closed. Unit: leads. Filtered by assignment date.",
    metricStalledFormula: "Distinct leads currently marked High intent and active in the high-intent stalled queue. Unit: leads. Filtered by assignment date.",
    touchModalTitle: "Log a Touch",
    touchModalSub: "Save the action. The system determines whether the outcome counts as a valid touch.",
    touchCurrent: "Current valid touches: {count} / 3. Current task: {task}",
    channel: "Channel",
    result: "Outcome",
    duration: "Call duration (seconds)",
    note: "Conversation summary",
    notePlaceholder: "Enter customer feedback, next step, and relevant notes",
    nextAction: "Next action time",
    save: "Save",
    cancel: "Cancel",
    requiredNote: "Enter a conversation summary",
    selectResult: "Select an outcome",
    durationRequired: "Call duration is required when the call is connected",
    saveAttempt: "Touch attempt saved. It does not count as a valid touch",
    touchSaved: "Valid touch saved. Progress is now {count} / 3",
    touchCompleted: "Three valid touches completed. The task is now closed",
    urgeTitle: "Urge Lead Owner",
    urgeSub: "Remind the current owner while keeping the task and deadline unchanged.",
    reason: "Reason",
    reasonPlaceholder: "Explain why the lead needs attention",
    requiredReason: "Enter a reason",
    urgeSent: "Urge sent and recorded",
    reassignTitle: "Reassign Lead",
    reassignSub: "Transfer the lead and remaining tasks without changing the deadline.",
    targetOwner: "New owner",
    selectOwner: "Select a new owner",
    reassigned: "Lead reassigned to {owner}; deadlines are unchanged",
    takeoverTitle: "Take Over Lead",
    takeoverSub: "You become the current owner and the previous owner remains in history.",
    takeoverWarning: "Taking over does not reset first-response or touch deadlines and does not clear past overdues.",
    takeoverDone: "Lead taken over and remaining tasks transferred to you",
    invalidTitle: "Mark Lead Invalid",
    invalidSub: "Close the lead and cancel open tasks while preserving history.",
    invalidReason: "Invalid reason",
    invalidDetail: "Additional notes",
    invalidDone: "Lead marked invalid and open tasks canceled",
    selectInvalidReason: "Select an invalid reason",
    duplicateLead: "Duplicate lead",
    testLead: "Test lead",
    noNeed: "Customer has no need",
    wrongContact: "Invalid contact details",
    otherReason: "Other",
    leadDetail: "Lead Details",
    leadPaused: "Response SLA not enabled",
    viewNotice: "View Notification",
    notifications: "Notifications",
    notificationsSub: "Notifications remind; they do not close tasks",
    markAllRead: "Mark All Read",
    unread: "Unread",
    read: "Read",
    ended: "Ended",
    retry: "Retry",
    retrySent: "Notification sent again",
    allRead: "All notifications marked as read",
    notificationDetail: "Notification Details",
    taskDetail: "SLA Status",
    leadInfo: "Lead Information",
    leadId: "Lead ID",
    userId: "User ID",
    assignedAt: "Assigned At",
    firstDue: "First Due",
    firstContact: "First Valid Contact",
    nextTouch: "Next Touch",
    finalTouch: "Final Due",
    currentOwner: "Current Owner",
    escalationStatus: "Escalation",
    slaTimeline: "SLA Timeline",
    touchHistory: "Touch History",
    ruleVersion: "Rule Version",
    noTouch: "No valid touches yet",
    valid: "Valid",
    attempt: "Attempt",
    callConnected: "Connected call ≥ 30 seconds",
    messageReplied: "Customer replied in messaging",
    appointment: "Appointment confirmed",
    callNoAnswer: "Call not connected",
    messageNoReply: "No customer reply",
    ruleBase: "New lead default response rule",
    effective: "Active",
    scope: "Business Lines",
    firstLimit: "First-Response Limit",
    notificationCount: "Notification Count",
    notificationNodes: "Notification Nodes",
    notificationMode1: "1 time",
    notificationMode3: "3 times",
    notificationNodesOne: "3 minutes",
    notificationNodesThree: "3 / 60 / 180 minutes",
    notificationNodesHint: "Automatically derived from notification count; not edited separately",
    touchTarget: "Valid-Touch Requirement",
    totalWindow: "Touch Window",
    touchNodes: "Task Nodes",
    taskNodesSummary: "5 / 60 / 180 minutes",
    taskNodesHint: "Generated from the first-response limit, valid-touch count, and total window",
    clockMode: "Clock Mode",
    naturalClock: "Continuous natural time",
    workCalendar: "Business-hours calendar",
    escalationPolicy: "Escalation Policy",
    ccPolicy: "Supervisor CC Timing",
    ccFirstTimeout: "First response overdue",
    ccFirstContact: "After first valid contact",
    highIntent: "High intent",
    normalLead: "Standard leads",
    minutes: "{count} minutes",
    timesMinutes: "{count} touches / {window} minutes",
    versionHistory: "Rule Versions",
    versionLive: "Active",
    versionArchived: "History",
    versionInfo: "{date} · {operator}",
    ruleModalTitle: "Publish New Rule Version",
    ruleModalSub: "The new version applies only to new lead SLAs created after saving.",
    ruleName: "Rule Name",
    touchCount: "Valid Touch Count",
    totalMinutes: "Total Window (minutes)",
    ccMoment: "Supervisor CC Timing",
    highEscalate: "High-Intent Escalation (minutes)",
    normalEscalate: "Standard Escalation (minutes)",
    invalidRule: "Check required fields. The first-response limit must be shorter than the total window",
    selectBusinessLine: "Select at least one business line",
    ruleSaved: "Rule version {version} is now active",
    updated: "Updated {time}",
    operatorLinh: "Linh Nguyen",
    justNow: "just now",
    loading: "Refreshing response data…",
    dataRefreshed: "Response data refreshed",
    exportSuccess: "Current filtered results exported as .xls",
    exportEmpty: "No leads are available to export",
    failed: "Failed",
    delivered: "Delivered",
    queued: "Queued",
    firstTimeoutEvent: "5-minute first response overdue",
    escalationEvent: "Supervisor escalation",
    touchReminderEvent: "Touch deadline approaching",
    positiveEvent: "Positive customer reply",
    finalTimeoutEvent: "3-hour touch deadline missed",
    due: "Due {time}",
    remaining: "{time} left",
    overdueBy: "{time} overdue",
    none: "—",
    noOwner: "Unassigned",
    closedTask: "Closed",
    completedAt: "Completed at {time}",
    info: "Definition"
  }
};

const ENUMS = {
  businessLine: {
    vietnam: { zh: "越南", en: "Vietnam" },
    thailand: { zh: "泰国", en: "Thailand" },
    malaysia: { zh: "马来西亚", en: "Malaysia" }
  },
  intent: {
    high: { zh: "有意向", en: "High intent" },
    medium: { zh: "待判断", en: "Undetermined" },
    low: { zh: "无意向", en: "Low intent" },
    unfilled: { zh: "未填写", en: "Not filled" }
  },
  responseStatus: {
    firstPending: { zh: "首联处理中", en: "First response pending" },
    firstOverdue: { zh: "首联已超时", en: "First response overdue" },
    touchProcessing: { zh: "三触达处理中", en: "Three-touch in progress" },
    completed: { zh: "已达标", en: "Completed" },
    finalOverdue: { zh: "已超时", en: "Overdue" },
    unassigned: { zh: "待分配", en: "Unassigned" },
    canceled: { zh: "已取消", en: "Canceled" }
  },
  taskType: {
    first: { zh: "首次联系", en: "First response" },
    touch2: { zh: "第二次触达", en: "Second touch" },
    touch3: { zh: "第三次触达", en: "Third touch" },
    escalation: { zh: "主管升级", en: "Supervisor escalation" },
    allocation: { zh: "未分配处理", en: "Assignment task" }
  },
  taskStatus: {
    pending: { zh: "待处理", en: "Pending" },
    overdue: { zh: "已超时", en: "Overdue" },
    completed: { zh: "已完成", en: "Completed" },
    canceled: { zh: "已取消", en: "Canceled" }
  },
  escalation: {
    none: { zh: "未升级", en: "None" },
    open: { zh: "待主管处理", en: "Supervisor action needed" },
    handling: { zh: "主管处理中", en: "Supervisor handling" },
    resolved: { zh: "已解除", en: "Resolved" }
  },
  stallReason: {
    firstOverdue: { zh: "首联超时", en: "First response overdue" },
    threeTouchOverdue: { zh: "三触达超时", en: "Three-touch overdue" },
    nextTouchOverdue: { zh: "下一次触达超时", en: "Next touch overdue" },
    positiveFollowup: { zh: "正向回复后未跟进", en: "No follow-up after positive reply" }
  },
  delivery: {
    delivered: { zh: "已送达", en: "Delivered" },
    read: { zh: "已读", en: "Read" },
    queued: { zh: "待发送", en: "Queued" },
    failed: { zh: "发送失败", en: "Failed" }
  },
  channel: {
    phone: { zh: "电话", en: "Phone" },
    message: { zh: "消息", en: "Messaging" },
    email: { zh: "邮件", en: "Email" },
    appointment: { zh: "预约", en: "Appointment" }
  },
  result: {
    connected: { zh: "已接通", en: "Connected" },
    noAnswer: { zh: "无人接听", en: "No answer" },
    busy: { zh: "占线", en: "Busy" },
    invalidNumber: { zh: "号码无效", en: "Invalid number" },
    customerReplied: { zh: "客户已回复", en: "Customer replied" },
    customerNoReply: { zh: "客户未回复", en: "No customer reply" },
    appointment: { zh: "已预约", en: "Appointment confirmed" }
  },
  invalidReason: {
    duplicateLead: { zh: "重复线索", en: "Duplicate lead" },
    testLead: { zh: "测试线索", en: "Test lead" },
    noNeed: { zh: "客户明确无需求", en: "Customer has no need" },
    wrongContact: { zh: "联系方式错误", en: "Invalid contact details" },
    otherReason: { zh: "其他", en: "Other" }
  },
  notificationChannel: {
    in_app: { zh: "站内", en: "In-app" },
    feishu: { zh: "飞书", en: "Feishu" },
    wecom: { zh: "企微", en: "WeCom" }
  }
};

const OWNERS = [
  { id: "cc_vn_1024", name: "Linh Nguyen" },
  { id: "cc_vn_1031", name: "Minh Tran" },
  { id: "cc_vn_1042", name: "Hà Nguyễn" },
  { id: "cc_vn_1039", name: "Quyen Do" }
];

const LEADS = [
  {
    id: "LD-261130-1012", userId: "2119933744832167937", name: "Mai Lê",
    businessLine: "vietnam", intent: "high", ownerId: "cc_vn_1024", owner: "Linh Nguyen",
    assignedDate: "2026-11-30", assignedAt: "10:00", firstDue: "10:05", firstContact: "10:04",
    touchCount: 2, nextDue: "11:00", finalDue: "13:00", lastAction: "10:46 · Messaging: customer replied",
    status: "touchProcessing", escalation: "open", stallReason: "nextTouchOverdue", stallMinutes: 12, risk: 2,
    touches: [
      { time: "10:04", channel: "phone", result: "connected", valid: true, note: "Introduce trial course" },
      { time: "10:46", channel: "message", result: "customerReplied", valid: true, note: "Customer asked for schedule" }
    ]
  },
  {
    id: "LD-261130-1015", userId: "211993114542575618", name: "Bảo Nguyễn",
    businessLine: "thailand", intent: "high", ownerId: "cc_vn_1031", owner: "Minh Tran",
    assignedDate: "2026-11-30", assignedAt: "10:12", firstDue: "10:17", firstContact: null,
    touchCount: 0, nextDue: "10:17", finalDue: "13:12", lastAction: "10:15 · Reminder delivered",
    status: "firstOverdue", escalation: "open", stallReason: "firstOverdue", stallMinutes: 31, risk: 1,
    touches: []
  },
  {
    id: "LD-261130-1021", userId: "211993582872029762", name: "Chi Phạm",
    businessLine: "malaysia", intent: "unfilled", ownerId: "cc_vn_1042", owner: "Hà Nguyễn",
    assignedDate: "2026-11-30", assignedAt: "10:30", firstDue: "10:35", firstContact: "10:33",
    touchCount: 1, nextDue: "11:30", finalDue: "13:30", lastAction: "10:33 · Phone connected 48 sec",
    status: "touchProcessing", escalation: "none", stallReason: null, stallMinutes: 0, risk: 4,
    touches: [
      { time: "10:33", channel: "phone", result: "connected", valid: true, note: "Confirmed course level and budget" }
    ]
  },
  {
    id: "LD-261130-1018", userId: "211993778120431105", name: "Dung Trần",
    businessLine: "vietnam", intent: "high", ownerId: "cc_vn_1024", owner: "Linh Nguyen",
    assignedDate: "2026-11-30", assignedAt: "10:06", firstDue: "10:11", firstContact: "10:09",
    touchCount: 3, nextDue: "—", finalDue: "13:06", lastAction: "12:32 · Appointment confirmed",
    status: "completed", escalation: "resolved", stallReason: null, stallMinutes: 0, risk: 0,
    touches: [
      { time: "10:09", channel: "phone", result: "connected", valid: true, note: "Course consultation" },
      { time: "11:14", channel: "message", result: "customerReplied", valid: true, note: "Shared class schedule" },
      { time: "12:32", channel: "appointment", result: "appointment", valid: true, note: "Trial class confirmed" }
    ]
  },
  {
    id: "LD-261130-0930", userId: "211993519107422668", name: "Giang Võ",
    businessLine: "thailand", intent: "high", ownerId: "cc_vn_1039", owner: "Quyen Do",
    assignedDate: "2026-11-30", assignedAt: "09:30", firstDue: "09:35", firstContact: null,
    touchCount: 0, nextDue: "12:30", finalDue: "12:30", lastAction: "12:30 · Supervisor escalation created",
    status: "finalOverdue", escalation: "handling", stallReason: "threeTouchOverdue", stallMinutes: 132, risk: 1,
    touches: []
  },
  {
    id: "LD-261130-1004", userId: "211993011548763924", name: "Hạnh Đỗ",
    businessLine: "vietnam", intent: "high", ownerId: "cc_vn_1024", owner: "Linh Nguyen",
    assignedDate: "2026-11-30", assignedAt: "10:04", firstDue: "10:09", firstContact: "10:08",
    touchCount: 2, nextDue: "10:43", finalDue: "13:04", lastAction: "10:39 · Customer asked about discount",
    status: "touchProcessing", escalation: "open", stallReason: "positiveFollowup", stallMinutes: 29, risk: 2,
    touches: [
      { time: "10:08", channel: "phone", result: "connected", valid: true, note: "Customer interested" },
      { time: "10:39", channel: "message", result: "customerReplied", valid: true, note: "Asked for discount details" }
    ]
  },
  {
    id: "LD-261130-1038", userId: "211993690918140527", name: "Khanh Lâm",
    businessLine: "malaysia", intent: "unfilled", ownerId: null, owner: null,
    assignedDate: "2026-11-30", assignedAt: "10:38", firstDue: "10:43", firstContact: null,
    touchCount: 0, nextDue: "10:43", finalDue: "13:38", lastAction: "10:43 · Assignment task created",
    status: "unassigned", escalation: "open", stallReason: "firstOverdue", stallMinutes: 5, risk: 1,
    touches: []
  },
  {
    id: "LD-261130-1044", userId: "211993207845610980", name: "Oanh Nguyễn",
    businessLine: "thailand", intent: "medium", ownerId: "cc_vn_1024", owner: "Linh Nguyen",
    assignedDate: "2026-11-30", assignedAt: "10:44", firstDue: "10:49", firstContact: "10:47",
    touchCount: 1, nextDue: "11:44", finalDue: "13:44", lastAction: "10:47 · Messaging: customer replied",
    status: "touchProcessing", escalation: "none", stallReason: null, stallMinutes: 0, risk: 3,
    touches: [
      { time: "10:47", channel: "message", result: "customerReplied", valid: true, note: "Customer requested course details" }
    ]
  }
];

const TASKS = [
  { id: "TASK-001", leadId: "LD-261130-1012", type: "touch3", ownerId: "cc_vn_1024", due: "11:00", status: "overdue", risk: 2 },
  { id: "TASK-002", leadId: "LD-261130-1015", type: "escalation", ownerId: "cc_vn_1024", due: "10:17", status: "pending", risk: 1 },
  { id: "TASK-003", leadId: "LD-261130-1004", type: "touch3", ownerId: "cc_vn_1024", due: "10:43", status: "overdue", risk: 2 },
  { id: "TASK-004", leadId: "LD-261130-1044", type: "touch2", ownerId: "cc_vn_1024", due: "11:44", status: "pending", risk: 3 },
  { id: "TASK-005", leadId: "LD-261130-0930", type: "escalation", ownerId: "cc_vn_1024", due: "12:30", status: "pending", risk: 1 },
  { id: "TASK-006", leadId: "LD-261130-1018", type: "touch3", ownerId: "cc_vn_1024", due: "13:06", status: "completed", risk: 0 },
  { id: "TASK-007", leadId: "LD-261130-1038", type: "allocation", ownerId: "sales_ops", due: "10:43", status: "overdue", risk: 1 }
];

const NOTIFICATIONS = [
  {
    id: "N-001", leadId: "LD-261130-1015", event: "firstTimeoutEvent", channel: "in_app",
    delivery: "delivered", read: false, time: "10:17", recipient: "Minh Tran · Linh Nguyen"
  },
  {
    id: "N-002", leadId: "LD-261130-0930", event: "escalationEvent", channel: "feishu",
    delivery: "failed", read: false, time: "12:30", recipient: "Linh Nguyen"
  },
  {
    id: "N-003", leadId: "LD-261130-1004", event: "touchReminderEvent", channel: "in_app",
    delivery: "delivered", read: false, time: "10:41", recipient: "Linh Nguyen"
  },
  {
    id: "N-004", leadId: "LD-261130-1044", event: "positiveEvent", channel: "in_app",
    delivery: "read", read: true, time: "10:47", recipient: "Linh Nguyen"
  }
];

const CC_RECORDS = [
  { id: "CC-001", leadId: "LD-261130-1015", event: "firstTimeoutEvent", time: "10:17", delivery: "delivered", active: true },
  { id: "CC-002", leadId: "LD-261130-0930", event: "finalTimeoutEvent", time: "12:30", delivery: "failed", active: true },
  { id: "CC-003", leadId: "LD-261130-1004", event: "touchReminderEvent", time: "10:41", delivery: "delivered", active: true },
  { id: "CC-004", leadId: "LD-261130-1038", event: "firstTimeoutEvent", time: "10:43", delivery: "delivered", active: true }
];

const RULE_VERSIONS = [
  { version: "v1.2", status: "active", updated: "2026-11-30 09:00", operator: "Linh Nguyen" },
  { version: "v1.1", status: "archived", updated: "2026-11-28 16:20", operator: "Sales Ops" },
  { version: "v1.0", status: "archived", updated: "2026-11-25 10:30", operator: "System Admin" }
];

const INITIAL_RULE = {
  name: "新线索默认响应规则",
  businessLines: ["vietnam", "thailand", "malaysia"],
  firstLimit: 5,
  notificationCount: 3,
  touchCount: 3,
  totalWindow: 180,
  clockMode: "naturalClock",
  ccMoment: "ccFirstTimeout",
  highEscalate: 5,
  normalEscalate: 15,
  version: "v1.2",
  updated: "2026-11-30 09:00"
};

function initialFilters() {
  return {
    tasks: { query: "", businessLine: "all", type: "all", status: "all" },
    queue: { query: "", businessLine: "all", status: "all", intent: "all", owner: "all", from: "", to: "" },
    stalled: { query: "", businessLine: "all", reason: "all", owner: "all", from: "", to: "" },
    cc: { query: "", event: "all", delivery: "all" }
  };
}

const state = {
  lang: safeStorageGet("dino-sla-lang") || "zh",
  route: routeFromHash(),
  filters: initialFilters(),
  rule: structuredClone(INITIAL_RULE),
  tasks: structuredClone(TASKS),
  leads: structuredClone(LEADS),
  notifications: structuredClone(NOTIFICATIONS),
  ccRecords: structuredClone(CC_RECORDS),
  versions: structuredClone(RULE_VERSIONS),
  panel: null,
  modal: null,
  loading: false,
  page: 1
};

const content = document.querySelector("#content");
const sideLayer = document.querySelector("#side-layer");
const sidePanel = document.querySelector("#side-panel");
const modalLayer = document.querySelector("#modal-layer");
const modal = document.querySelector("#modal");
const toast = document.querySelector("#toast");

function routeFromHash() {
  const route = location.hash.replace(/^#\/?/, "");
  return ["tasks", "queue", "stalled", "cc", "rules"].includes(route) ? route : "tasks";
}

function safeStorageGet(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function safeStorageSet(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Language still works for this session. */ }
}

function t(key, vars = {}) {
  let text = STRINGS[state.lang]?.[key] ?? STRINGS.zh[key] ?? key;
  for (const [name, value] of Object.entries(vars)) {
    text = text.replaceAll(`{${name}}`, String(value));
  }
  return text;
}

function et(group, key) {
  return ENUMS[group]?.[key]?.[state.lang] ?? ENUMS[group]?.[key]?.zh ?? key ?? "—";
}

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function icon(name) {
  return `<svg aria-hidden="true"><use href="#i-${name}"></use></svg>`;
}

function leadById(leadId) {
  return state.leads.find((lead) => lead.id === leadId);
}

function taskByLead(leadId) {
  return state.tasks
    .filter((task) => task.leadId === leadId && task.status !== "canceled")
    .sort((a, b) => {
      if (a.status === "completed" && b.status !== "completed") return 1;
      if (b.status === "completed" && a.status !== "completed") return -1;
      return a.due.localeCompare(b.due);
    })[0];
}

function initials(name) {
  if (!name) return "?";
  return name.split(/\s+/).slice(-2).map((part) => part[0]).join("").toUpperCase();
}

function tag(text, kind = "slate", dot = false) {
  return `<span class="tag tag-${kind}">${dot ? "<i></i>" : ""}${esc(text)}</span>`;
}

function businessTag(value) {
  return tag(et("businessLine", value), "blue");
}

function intentTag(value) {
  const kind = value === "high" ? "amber" : value === "low" ? "slate" : value === "medium" ? "violet" : "slate";
  return tag(et("intent", value), kind, value === "high");
}

function responseStatusTag(value) {
  const kinds = {
    firstPending: "blue",
    firstOverdue: "red",
    touchProcessing: "blue",
    completed: "green",
    finalOverdue: "red",
    unassigned: "amber",
    canceled: "slate"
  };
  return tag(et("responseStatus", value), kinds[value] || "slate", value !== "completed" && value !== "canceled");
}

function taskStatusTag(value) {
  const kinds = { pending: "blue", overdue: "red", completed: "green", canceled: "slate" };
  return tag(et("taskStatus", value), kinds[value] || "slate", true);
}

function escalationTag(value) {
  if (!value || value === "none") return `<span class="muted">${t("none")}</span>`;
  const kinds = { open: "red", handling: "violet", resolved: "green" };
  return tag(et("escalation", value), kinds[value] || "slate", true);
}

function deliveryTag(value) {
  const kinds = { delivered: "green", read: "blue", queued: "amber", failed: "red" };
  return tag(et("delivery", value), kinds[value] || "slate", true);
}

function riskTag(risk) {
  if (risk <= 0) return tag(state.lang === "zh" ? "完成" : "Done", "green");
  if (risk <= 1) return tag(state.lang === "zh" ? "高" : "High", "red");
  if (risk === 2) return tag(state.lang === "zh" ? "较高" : "Elevated", "amber");
  if (risk === 3) return tag(state.lang === "zh" ? "中" : "Medium", "violet");
  if (risk === 4) return tag(state.lang === "zh" ? "低" : "Low", "slate");
  return tag(state.lang === "zh" ? "低" : "Low", "slate");
}

function durationText(minutes) {
  const value = Number(minutes) || 0;
  if (value < 60) return state.lang === "zh" ? `${value} 分钟` : `${value} min`;
  const hours = Math.floor(value / 60);
  const rest = value % 60;
  if (state.lang === "zh") return rest ? `${hours} 小时 ${rest} 分钟` : `${hours} 小时`;
  return rest ? `${hours}h ${rest}m` : `${hours}h`;
}

function ownerCell(lead) {
  if (!lead.owner) return `<span class="unassigned">${t("noOwner")}</span>`;
  return `<span class="owner"><span class="mini-avatar">${esc(initials(lead.owner))}</span>${esc(lead.owner)}</span>`;
}

function leadCell(lead) {
  return `<div class="lead-cell">
    <button class="lead-link" data-action="open-lead" data-lead="${esc(lead.id)}">${esc(lead.name)}</button>
    <div class="sub-id">${esc(lead.id)}</div>
  </div>`;
}

function progressCell(lead) {
  const count = Math.min(lead.touchCount, 3);
  const kind = lead.status === "completed" ? "is-done" : lead.status === "finalOverdue" || lead.stallReason === "nextTouchOverdue" ? "is-overdue" : "";
  return `<div class="progress ${kind}">
    <div class="progress-top"><span>${t("firstProgress", { count })}</span><span>${Math.round(count / 3 * 100)}%</span></div>
    <div class="progress-bar"><span style="width:${count / 3 * 100}%"></span></div>
  </div>`;
}

function taskDueCell(task) {
  if (task.status === "completed") return `<span class="ok-text">${t("completedAt", { time: task.due })}</span>`;
  if (task.status === "overdue") return `<span class="danger-text">${esc(task.due)}</span><div class="sub-id">${t("overdueBy", { time: task.type === "escalation" ? "31 分钟" : "12 分钟" })}</div>`;
  return `<strong>${esc(task.due)}</strong>`;
}

function optionHtml(value, label, selected) {
  return `<option value="${esc(value)}"${value === selected ? " selected" : ""}>${esc(label)}</option>`;
}

function enumOptions(group, selected, allLabel) {
  return `<option value="all">${esc(allLabel)}</option>` +
    Object.entries(ENUMS[group]).map(([key, labels]) => optionHtml(key, labels[state.lang], selected)).join("");
}

function ownerOptions(selected, allLabel = null) {
  const first = allLabel ? optionHtml("all", allLabel, selected) : `<option value="">${esc(t("selectOwner"))}</option>`;
  const unassigned = selected === "unassigned" ? optionHtml("unassigned", t("noOwner"), selected) : "";
  return first + unassigned + OWNERS.map((owner) => optionHtml(owner.id, owner.name, selected)).join("");
}

function setPageMeta(pageKey, crumbKey, introKey) {
  document.querySelector("#page-title").textContent = t(pageKey);
  document.querySelector("#breadcrumb").textContent = `Dino CRM / ${t(crumbKey)} / ${t(pageKey)}`;
  document.title = `Dino CRM · ${t(pageKey)}`;
  return `<div class="page-heading">
    <div><h2>${esc(t(pageKey))}</h2><p>${esc(t(introKey))}</p></div>
  </div>`;
}

function render() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (key && STRINGS[state.lang]?.[key]) node.textContent = t(key);
  });
  document.querySelectorAll(".lang-btn").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === state.lang);
  });
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.route === state.route);
  });
  const activeTasks = state.tasks.filter((task) => task.ownerId === CURRENT_USER.id && ["pending", "overdue"].includes(task.status)).length;
  const stalledCount = getBaseStalledRows().length;
  document.querySelector("#task-count").textContent = activeTasks;
  document.querySelector("#stalled-count").textContent = stalledCount;
  const unread = state.notifications.filter((item) => !item.read).length;
  const notificationCount = document.querySelector("#notification-count");
  notificationCount.textContent = unread;
  notificationCount.hidden = unread === 0;
  const notificationButton = document.querySelector("#notification-btn");
  notificationButton.setAttribute("aria-label", t("notifications"));

  if (state.loading) {
    content.innerHTML = renderHeading() + `<div class="panel loading-shell"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div></div>`;
    return;
  }

  if (state.route === "tasks") content.innerHTML = renderTasksPage();
  if (state.route === "queue") content.innerHTML = renderQueuePage();
  if (state.route === "stalled") content.innerHTML = renderStalledPage();
  if (state.route === "cc") content.innerHTML = renderCcPage();
  if (state.route === "rules") content.innerHTML = renderRulesPage();
  content.classList.remove("page-enter");
  void content.offsetWidth;
  content.classList.add("page-enter");
  renderSidePanel();
  renderModal();
}

function renderHeading() {
  const map = {
    tasks: ["tasksTitle", "tasksCrumb", "tasksIntro"],
    queue: ["queueTitle", "tasksCrumb", "queueIntro"],
    stalled: ["stalledTitle", "tasksCrumb", "stalledIntro"],
    cc: ["ccTitle", "tasksCrumb", "ccIntro"],
    rules: ["rulesTitle", "navManage", "rulesIntro"]
  };
  return setPageMeta(...map[state.route]);
}

function renderTasksPage() {
  const filters = state.filters.tasks;
  const rows = taskRows();
  return `${renderHeading()}
    <div class="rule-strip">${icon("clock")}<div>${t("ruleStrip")}</div></div>
    <section class="filter-panel">
      <div class="filter-grid">
        <label><span class="field-label">${esc(t("colLead"))}</span><input class="input" data-filter="tasks.query" value="${esc(filters.query)}" placeholder="${esc(t("searchPlaceholder"))}"></label>
        <label><span class="field-label">${esc(t("businessLine"))}</span><select class="select" data-filter="tasks.businessLine">
          <option value="all">${esc(t("allBusinessLines"))}</option>${Object.entries(ENUMS.businessLine).map(([key, value]) => optionHtml(key, value[state.lang], filters.businessLine)).join("")}
        </select></label>
        <label><span class="field-label">${esc(t("taskType"))}</span><select class="select" data-filter="tasks.type">${enumOptions("taskType", filters.type, t("allTaskTypes"))}</select></label>
        <label><span class="field-label">${esc(t("taskStatus"))}</span><select class="select" data-filter="tasks.status">${enumOptions("taskStatus", filters.status, t("allTaskStatuses"))}</select></label>
        <div class="filter-actions">
          <button class="btn btn-primary" data-action="query">${esc(t("query"))}</button>
          <button class="btn" data-action="reset-tasks">${esc(t("reset"))}</button>
        </div>
      </div>
      <div class="result-hint"><span>${esc(t("taskCount", { count: rows.length }))}</span><span>${esc(t("pageInfo"))}</span></div>
    </section>
    <section class="panel">
      <div class="panel-head">
        <div class="panel-title">${esc(t("taskPanel"))}<span>${esc(t("taskCount", { count: rows.length }))}</span></div>
        <div class="panel-actions"><button class="btn btn-small" data-action="refresh">${icon("refresh")}${esc(t("refresh"))}</button></div>
      </div>
      ${rows.length ? renderTaskTable(rows) : emptyState("check-square", t("noTasks"), t("noTasksSub"), "reset-tasks")}
    </section>`;
}

function renderTaskTable(rows) {
  return `<div class="table-wrap"><table>
    <thead><tr>
      <th>${esc(t("colRisk"))}</th><th>${esc(t("colTask"))}</th><th>${esc(t("colLead"))}</th>
      <th>${esc(t("businessLine"))}</th><th>${esc(t("colIntent"))}</th><th>${esc(t("colTaskDue"))}</th>
      <th>${esc(t("colTouches"))}</th><th>${esc(t("colEscalation"))}</th><th>${esc(t("colActions"))}</th>
    </tr></thead>
    <tbody>${rows.map((task) => {
      const lead = leadById(task.leadId);
      return `<tr class="${task.risk <= 2 ? "is-risk" : ""}">
        <td>${riskTag(task.risk)}</td>
        <td>${tag(et("taskType", task.type), task.type === "escalation" ? "violet" : "blue")}</td>
        <td>${leadCell(lead)}</td>
        <td>${businessTag(lead.businessLine)}</td>
        <td>${intentTag(lead.intent)}</td>
        <td>${taskDueCell(task)}</td>
        <td>${progressCell(lead)}</td>
        <td>${escalationTag(lead.escalation)}</td>
        <td><div class="row-actions">
          <button class="text-btn" data-action="open-lead" data-lead="${esc(lead.id)}">${esc(t("process"))}</button>
          ${task.status !== "completed" && lead.ownerId === CURRENT_USER.id ? `<button class="text-btn" data-action="record-touch" data-lead="${esc(lead.id)}">${esc(t("recordTouch"))}</button>` : ""}
        </div></td>
      </tr>`;
    }).join("")}</tbody>
  </table></div>
  <div class="pagination"><span>${esc(t("resultCount", { count: rows.length }))}</span><span>${esc(t("pageInfo"))}</span></div>`;
}

function renderQueuePage() {
  const filters = state.filters.queue;
  const rows = queueRows();
  const metrics = calculateMetrics(rows);
  return `${renderHeading()}
    ${metricGrid(metrics)}
    <section class="filter-panel">
      <div class="filter-grid queue">
        <label><span class="field-label">${esc(t("colLead"))}</span><input class="input" data-filter="queue.query" value="${esc(filters.query)}" placeholder="${esc(t("searchPlaceholder"))}"></label>
        <label><span class="field-label">${esc(t("businessLine"))}</span><select class="select" data-filter="queue.businessLine">
          <option value="all">${esc(t("allBusinessLines"))}</option>${Object.entries(ENUMS.businessLine).map(([key, value]) => optionHtml(key, value[state.lang], filters.businessLine)).join("")}
        </select></label>
        <label><span class="field-label">${esc(t("responseStatus"))}</span><select class="select" data-filter="queue.status">${enumOptions("responseStatus", filters.status, t("allResponseStatuses"))}</select></label>
        <label><span class="field-label">${esc(t("purchaseIntent"))}</span><select class="select" data-filter="queue.intent">${enumOptions("intent", filters.intent, t("allIntent"))}</select></label>
        <label><span class="field-label">${esc(t("owner"))}</span><select class="select" data-filter="queue.owner">${ownerOptions(filters.owner, t("allOwners"))}</select></label>
        <label><span class="field-label">${esc(t("assignDate"))}</span><div class="date-pair"><input type="date" class="input" data-filter="queue.from" value="${esc(filters.from)}" aria-label="Start date"><input type="date" class="input" data-filter="queue.to" value="${esc(filters.to)}" aria-label="End date"></div></label>
        <div class="filter-actions">
          <button class="btn btn-primary" data-action="query">${esc(t("query"))}</button>
          <button class="btn" data-action="reset-queue">${esc(t("reset"))}</button>
        </div>
      </div>
      <div class="result-hint"><span>${esc(t("resultCount", { count: rows.length }))}</span><span>${esc(t("pageInfo"))}</span></div>
    </section>
    <section class="panel">
      <div class="panel-head">
        <div class="panel-title">${esc(t("queuePanel"))}<span>${esc(t("resultCount", { count: rows.length }))}</span></div>
        <div class="panel-actions">
          <button class="btn btn-small" data-action="refresh">${icon("refresh")}${esc(t("refresh"))}</button>
          <button class="btn btn-small btn-soft" data-action="export" data-source="queue">${icon("download")}${esc(t("exportXls"))}</button>
        </div>
      </div>
      ${rows.length ? renderQueueTable(rows) : emptyState("users", t("noQueue"), t("resetFilters"), "reset-queue")}
    </section>`;
}

function renderQueueTable(rows) {
  return `<div class="table-wrap"><table>
    <thead><tr>
      <th>${esc(t("colRisk"))}</th><th>${esc(t("colLead"))}</th><th>${esc(t("businessLine"))}</th><th>${esc(t("colIntent"))}</th>
      <th>${esc(t("owner"))}</th><th>${esc(t("colFirstStatus"))}</th><th>${esc(t("colFirstDue"))}</th><th>${esc(t("colFirstContact"))}</th>
      <th>${esc(t("colTouches"))}</th><th>${esc(t("colNextDue"))}</th><th>${esc(t("colFinalDue"))}</th>
      <th>${esc(t("colLastAction"))}</th><th>${esc(t("colEscalation"))}</th><th>${esc(t("colActions"))}</th>
    </tr></thead>
    <tbody>${rows.map((lead) => `<tr class="${lead.risk <= 2 ? "is-risk" : ""}">
      <td>${riskTag(lead.risk)}</td>
      <td>${leadCell(lead)}</td>
      <td>${businessTag(lead.businessLine)}</td>
      <td>${intentTag(lead.intent)}</td>
      <td>${ownerCell(lead)}</td>
      <td>${responseStatusTag(lead.status)}</td>
      <td>${statusTime(lead, lead.firstDue, "firstOverdue")}</td>
      <td>${lead.firstContact || `<span class="danger-text">${t("none")}</span>`}</td>
      <td>${progressCell(lead)}</td>
      <td>${statusTime(lead, lead.nextDue, "nextTouchOverdue")}</td>
      <td>${statusTime(lead, lead.finalDue, "finalOverdue")}</td>
      <td><div class="cell-stack"><strong>${esc(lead.lastAction)}</strong><span>${esc(lead.assignedAt)} · ${esc(t("assignedAt"))}</span></div></td>
      <td>${escalationTag(lead.escalation)}</td>
      <td><div class="action-group">
        <button class="text-btn" data-action="open-lead" data-lead="${esc(lead.id)}">${esc(t("process"))}</button>
        <button class="text-btn" data-action="urge" data-lead="${esc(lead.id)}">${esc(t("urge"))}</button>
        <button class="text-btn" data-action="reassign" data-lead="${esc(lead.id)}">${esc(t("reassign"))}</button>
      </div></td>
    </tr>`).join("")}</tbody>
  </table></div>
  <div class="pagination"><span>${esc(t("resultCount", { count: rows.length }))}</span><span>${esc(t("pageInfo"))}</span></div>`;
}

function statusTime(lead, time, overdueReason) {
  if (!time || time === "—") return `<span class="muted">${t("none")}</span>`;
  if (lead.stallReason === overdueReason || (overdueReason === "finalOverdue" && lead.status === "finalOverdue")) {
    return `<span class="danger-text">${esc(time)}</span><div class="sub-id">${esc(t("overdueBy", { time: durationText(lead.stallMinutes) }))}</div>`;
  }
  return `<span>${esc(time)}</span>`;
}

function renderStalledPage() {
  const filters = state.filters.stalled;
  const rows = stalledRows();
  return `${renderHeading()}
    <section class="filter-panel">
      <div class="filter-grid stalled">
        <label><span class="field-label">${esc(t("colLead"))}</span><input class="input" data-filter="stalled.query" value="${esc(filters.query)}" placeholder="${esc(t("searchPlaceholder"))}"></label>
        <label><span class="field-label">${esc(t("businessLine"))}</span><select class="select" data-filter="stalled.businessLine">
          <option value="all">${esc(t("allBusinessLines"))}</option>${Object.entries(ENUMS.businessLine).map(([key, value]) => optionHtml(key, value[state.lang], filters.businessLine)).join("")}
        </select></label>
        <label><span class="field-label">${esc(t("stalledReason"))}</span><select class="select" data-filter="stalled.reason">${enumOptions("stallReason", filters.reason, t("allStallReasons"))}</select></label>
        <label><span class="field-label">${esc(t("owner"))}</span><select class="select" data-filter="stalled.owner">${ownerOptions(filters.owner, t("allOwners"))}</select></label>
        <label><span class="field-label">${esc(t("assignDate"))}</span><div class="date-pair"><input type="date" class="input" data-filter="stalled.from" value="${esc(filters.from)}" aria-label="Start date"><input type="date" class="input" data-filter="stalled.to" value="${esc(filters.to)}" aria-label="End date"></div></label>
        <div class="filter-actions">
          <button class="btn btn-primary" data-action="query">${esc(t("query"))}</button>
          <button class="btn" data-action="reset-stalled">${esc(t("reset"))}</button>
        </div>
      </div>
      <div class="result-hint"><span>${esc(t("resultCount", { count: rows.length }))}</span><span>${esc(t("pageInfo"))}</span></div>
    </section>
    <section class="panel">
      <div class="panel-head">
        <div class="panel-title">${esc(t("stalledPanel"))}<span>${esc(t("highIntentCount", { count: rows.length }))}</span></div>
        <div class="panel-actions">
          <button class="btn btn-small" data-action="refresh">${icon("refresh")}${esc(t("refresh"))}</button>
          <button class="btn btn-small btn-soft" data-action="export" data-source="stalled">${icon("download")}${esc(t("exportXls"))}</button>
        </div>
      </div>
      ${rows.length ? renderStalledTable(rows) : emptyState("alert", t("noStalled"), t("resetFilters"), "reset-stalled")}
    </section>`;
}

function renderStalledTable(rows) {
  return `<div class="table-wrap"><table>
    <thead><tr>
      <th>${esc(t("colLead"))}</th><th>${esc(t("businessLine"))}</th><th>${esc(t("colStallReason"))}</th><th>${esc(t("colStallDuration"))}</th>
      <th>${esc(t("owner"))}</th><th>${esc(t("colFirstStatus"))}</th><th>${esc(t("colTouches"))}</th>
      <th>${esc(t("colFinalDue"))}</th><th>${esc(t("colLastAction"))}</th><th>${esc(t("colActions"))}</th>
    </tr></thead>
    <tbody>${rows.map((lead) => `<tr class="is-risk">
      <td>${leadCell(lead)}</td>
      <td>${businessTag(lead.businessLine)}</td>
      <td>${tag(et("stallReason", lead.stallReason), "red", true)}</td>
      <td><span class="danger-text">${esc(durationText(lead.stallMinutes))}</span></td>
      <td>${ownerCell(lead)}</td>
      <td>${responseStatusTag(lead.status)}</td>
      <td>${progressCell(lead)}</td>
      <td>${statusTime(lead, lead.finalDue, "finalOverdue")}</td>
      <td><div class="cell-stack"><strong>${esc(lead.lastAction)}</strong><span>${esc(lead.assignedAt)} · ${esc(t("assignedAt"))}</span></div></td>
      <td><div class="action-group">
        <button class="text-btn" data-action="open-lead" data-lead="${esc(lead.id)}">${esc(t("process"))}</button>
        <button class="text-btn" data-action="takeover" data-lead="${esc(lead.id)}">${esc(t("takeover"))}</button>
        <button class="text-btn danger" data-action="invalid" data-lead="${esc(lead.id)}">${esc(t("invalid"))}</button>
      </div></td>
    </tr>`).join("")}</tbody>
  </table></div>
  <div class="pagination"><span>${esc(t("resultCount", { count: rows.length }))}</span><span>${esc(t("pageInfo"))}</span></div>`;
}

function renderCcPage() {
  const filters = state.filters.cc;
  const rows = ccRows();
  return `${renderHeading()}
    <div class="rule-strip">${icon("eye")}<div>${esc(t("ccIntro"))}</div></div>
    <section class="filter-panel">
      <div class="filter-grid cc">
        <label><span class="field-label">${esc(t("colLead"))}</span><input class="input" data-filter="cc.query" value="${esc(filters.query)}" placeholder="${esc(t("searchPlaceholder"))}"></label>
        <label><span class="field-label">${esc(t("eventType"))}</span><select class="select" data-filter="cc.event">
          <option value="all">${esc(t("allEvents"))}</option>
          ${["firstTimeoutEvent", "finalTimeoutEvent", "touchReminderEvent", "escalationEvent"].map((key) => optionHtml(key, t(key), filters.event)).join("")}
        </select></label>
        <label><span class="field-label">${esc(t("deliveryStatus"))}</span><select class="select" data-filter="cc.delivery">${enumOptions("delivery", filters.delivery, t("allDelivery"))}</select></label>
        <div class="filter-actions">
          <button class="btn btn-primary" data-action="query">${esc(t("query"))}</button>
          <button class="btn" data-action="reset-cc">${esc(t("reset"))}</button>
        </div>
      </div>
      <div class="result-hint"><span>${esc(t("resultCount", { count: rows.length }))}</span><span>${esc(t("pageInfo"))}</span></div>
    </section>
    <section class="panel">
      <div class="panel-head">
        <div class="panel-title">${esc(t("ccPanel"))}<span>${esc(t("observeOnly"))}</span></div>
        <div class="panel-actions"><button class="btn btn-small" data-action="refresh">${icon("refresh")}${esc(t("refresh"))}</button></div>
      </div>
      ${rows.length ? renderCcTable(rows) : emptyState("eye", t("noCc"), t("resetFilters"), "reset-cc")}
    </section>`;
}

function renderCcTable(rows) {
  return `<div class="table-wrap"><table>
    <thead><tr>
      <th>${esc(t("colLead"))}</th><th>${esc(t("colEvent"))}</th><th>${esc(t("time"))}</th><th>${esc(t("owner"))}</th>
      <th>${esc(t("colFirstStatus"))}</th><th>${esc(t("colTaskStatus"))}</th><th>${esc(t("colDelivery"))}</th><th>${esc(t("colActions"))}</th>
    </tr></thead>
    <tbody>${rows.map((record) => {
      const lead = leadById(record.leadId);
      const task = taskByLead(record.leadId);
      return `<tr>
        <td>${leadCell(lead)}</td>
        <td>${tag(t(record.event), record.event === "finalTimeoutEvent" ? "red" : "amber", true)}</td>
        <td>${esc(record.time)}</td>
        <td>${ownerCell(lead)}</td>
        <td>${responseStatusTag(lead.status)}</td>
        <td>${task ? taskStatusTag(task.status) : tag(t("closedTask"), "green")}</td>
        <td>${deliveryTag(record.delivery)}</td>
        <td><div class="action-group">
          <button class="text-btn" data-action="open-lead" data-lead="${esc(lead.id)}">${esc(t("viewLead"))}</button>
          <button class="text-btn danger" data-action="cancel-follow" data-cc="${esc(record.id)}">${esc(t("cancelFollow"))}</button>
        </div></td>
      </tr>`;
    }).join("")}</tbody>
  </table></div>
  <div class="pagination"><span>${esc(t("resultCount", { count: rows.length }))}</span><span>${esc(t("observeOnly"))}</span></div>`;
}

function renderRulesPage() {
  return `${renderHeading()}
    <div class="rules-layout">
      <section class="rule-card">
        <div class="rule-card-head">
          <div><h3>${esc(state.rule.name)}</h3><p>${esc(t("ruleVersion"))} ${esc(state.rule.version)} · ${esc(t("updated", { time: state.rule.updated }))}</p></div>
          <div style="display:flex;gap:12px;align-items:center">
            <span class="rule-status"><i></i>${esc(t("effective"))}</span>
            <button class="btn btn-small btn-primary" data-action="edit-rule">${icon("sliders")}${esc(t("editRule"))}</button>
          </div>
        </div>
        <dl class="rule-body">
          ${ruleRow("scope", state.rule.businessLines.map((line) => et("businessLine", line)).join(" · "))}
          ${ruleRow("firstLimit", t("minutes", { count: state.rule.firstLimit }))}
          ${ruleRow("notificationCount", t(state.rule.notificationCount === 1 ? "notificationMode1" : "notificationMode3"))}
          ${ruleRow("notificationNodes", Number(state.rule.notificationCount) === 1 ? t("notificationNodesOne") : t("notificationNodesThree"), "notificationNodesHint")}
          ${ruleRow("touchTarget", t("timesMinutes", { count: state.rule.touchCount, window: state.rule.totalWindow }))}
          ${ruleRow("touchNodes", t("taskNodesSummary"), "taskNodesHint")}
          ${ruleRow("clockMode", t(state.rule.clockMode))}
          ${ruleRow("ccPolicy", t(state.rule.ccMoment))}
          ${ruleRow("escalationPolicy", `${t("highIntent")} ${t("minutes", { count: state.rule.highEscalate })} · ${t("normalLead")} ${t("minutes", { count: state.rule.normalEscalate })}`)}
        </dl>
      </section>
      <section class="rule-card">
        <div class="rule-card-head"><div><h3>${esc(t("versionHistory"))}</h3><p>${esc(t("updated", { time: state.rule.updated }))}</p></div></div>
        <div class="version-list">${state.versions.map((version) => `<div class="version-item">
          <div><strong>${esc(version.version)}</strong><span>${esc(t("versionInfo", { date: version.updated, operator: version.operator }))}</span></div>
          ${version.status === "active" ? tag(t("versionLive"), "green", true) : tag(t("versionArchived"), "slate")}
        </div>`).join("")}</div>
      </section>
    </div>`;
}

function ruleRow(labelKey, value, noteKey = "") {
  return `<div class="rule-row"><dt>${esc(t(labelKey))}</dt><dd>${esc(value)}${noteKey ? `<small>${esc(t(noteKey))}</small>` : ""}</dd></div>`;
}

function metricGrid(metrics) {
  return `<section class="metric-grid">
    ${metricCard("metricFirst", "good", `${metrics.timelyRate === null ? "—" : metrics.timelyRate.toFixed(1) + "%"}`, t("metricRatioSub", { numerator: metrics.timelyNumerator, denominator: metrics.denominator }), "first")}
    ${metricCard("metricTouch", "", `${metrics.touchRate === null ? "—" : metrics.touchRate.toFixed(1) + "%"}`, t("metricRatioSub", { numerator: metrics.touchNumerator, denominator: metrics.touchDenominator }), "touch")}
    ${metricCard("metricOverdue", "risk", String(metrics.overdueCount), t("metricCountSub"), "overdue")}
    ${metricCard("metricStalled", "warn", String(metrics.stalledCount), t("metricCountSub"), "stalled")}
  </section>`;
}

function metricCard(labelKey, kind, value, sub, metric) {
  const extra = !value.endsWith("%") && labelKey !== "metricFirst" && labelKey !== "metricTouch" ? `<small>${esc(t("metricLeads"))}</small>` : "";
  return `<article class="metric-card ${kind}">
    <div class="metric-top"><span class="metric-label">${esc(t(labelKey))}</span><button class="metric-info" data-action="metric-info" data-metric="${metric}" aria-label="${esc(t("metricInfo"))}">${icon("info")}</button></div>
    <div class="metric-value">${esc(value)}${extra}</div>
    <div class="metric-sub">${esc(sub)}</div>
  </article>`;
}

function calculateMetrics(rows) {
  const active = rows.filter((lead) => lead.status !== "canceled");
  const denominator = active.length;
  const timelyNumerator = active.filter((lead) => Boolean(lead.firstContact)).length;
  const touchDenominator = active.length;
  const touchNumerator = active.filter((lead) => lead.touchCount >= 3 && lead.status === "completed").length;
  const overdueCount = active.filter((lead) => lead.status === "firstOverdue" || lead.status === "unassigned").length;
  const stalledCount = active.filter((lead) => lead.intent === "high" && Boolean(lead.stallReason)).length;
  return {
    denominator,
    timelyNumerator,
    timelyRate: denominator ? timelyNumerator / denominator * 100 : null,
    touchDenominator,
    touchNumerator,
    touchRate: touchDenominator ? touchNumerator / touchDenominator * 100 : null,
    overdueCount,
    stalledCount
  };
}

function matchesQuery(lead, query) {
  if (!query) return true;
  const needle = query.trim().toLowerCase();
  return [lead.name, lead.id, lead.userId, lead.owner].filter(Boolean).some((value) => String(value).toLowerCase().includes(needle));
}

function inDateRange(lead, from, to) {
  if (from && lead.assignedDate < from) return false;
  if (to && lead.assignedDate > to) return false;
  return true;
}

function getBaseStalledRows() {
  return state.leads.filter((lead) => lead.intent === "high" && lead.stallReason && !["completed", "canceled"].includes(lead.status));
}

function queueRows() {
  const f = state.filters.queue;
  return state.leads
    .filter((lead) => lead.status !== "canceled")
    .filter((lead) => f.businessLine === "all" || lead.businessLine === f.businessLine)
    .filter((lead) => f.status === "all" || lead.status === f.status)
    .filter((lead) => f.intent === "all" || lead.intent === f.intent)
    .filter((lead) => f.owner === "all" || (f.owner === "unassigned" ? !lead.ownerId : lead.ownerId === f.owner))
    .filter((lead) => matchesQuery(lead, f.query))
    .filter((lead) => inDateRange(lead, f.from, f.to))
    .sort((a, b) => a.risk - b.risk || a.finalDue.localeCompare(b.finalDue));
}

function stalledRows() {
  const f = state.filters.stalled;
  return getBaseStalledRows()
    .filter((lead) => f.businessLine === "all" || lead.businessLine === f.businessLine)
    .filter((lead) => f.reason === "all" || lead.stallReason === f.reason)
    .filter((lead) => f.owner === "all" || (f.owner === "unassigned" ? !lead.ownerId : lead.ownerId === f.owner))
    .filter((lead) => matchesQuery(lead, f.query))
    .filter((lead) => inDateRange(lead, f.from, f.to))
    .sort((a, b) => a.risk - b.risk || b.stallMinutes - a.stallMinutes);
}

function taskRows() {
  const f = state.filters.tasks;
  return state.tasks
    .filter((task) => task.ownerId === CURRENT_USER.id)
    .filter((task) => f.status === "all" ? ["pending", "overdue"].includes(task.status) : task.status === f.status)
    .filter((task) => f.type === "all" || task.type === f.type)
    .filter((task) => {
      if (f.businessLine === "all") return true;
      return leadById(task.leadId)?.businessLine === f.businessLine;
    })
    .filter((task) => matchesQuery(leadById(task.leadId), f.query))
    .sort((a, b) => {
      const aCompleted = a.status === "completed" ? 1 : 0;
      const bCompleted = b.status === "completed" ? 1 : 0;
      return aCompleted - bCompleted || a.risk - b.risk || a.due.localeCompare(b.due);
    });
}

function ccRows() {
  const f = state.filters.cc;
  return state.ccRecords
    .filter((record) => record.active)
    .filter((record) => f.event === "all" || record.event === f.event)
    .filter((record) => f.delivery === "all" || record.delivery === f.delivery)
    .filter((record) => matchesQuery(leadById(record.leadId), f.query));
}

function emptyState(iconName, title, subtitle, actionKey) {
  return `<div class="empty">
    <div class="empty-icon">${icon(iconName)}</div>
    <h3>${esc(title)}</h3><p>${esc(subtitle)}</p>
    <button class="btn btn-small" data-action="${esc(actionKey)}">${esc(t("resetFilters"))}</button>
  </div>`;
}

function openLead(leadId) {
  state.panel = { type: "lead", leadId };
  sideLayer.classList.add("is-open");
  sideLayer.setAttribute("aria-hidden", "false");
  renderSidePanel();
}

function openNotifications() {
  state.panel = { type: "notifications" };
  sideLayer.classList.add("is-open");
  sideLayer.setAttribute("aria-hidden", "false");
  renderSidePanel();
}

function closePanel() {
  state.panel = null;
  sideLayer.classList.remove("is-open");
  sideLayer.setAttribute("aria-hidden", "true");
  sidePanel.innerHTML = "";
}

function renderSidePanel() {
  if (!state.panel) return;
  if (state.panel.type === "notifications") {
    sidePanel.innerHTML = renderNotificationPanel();
  } else {
    const lead = leadById(state.panel.leadId);
    if (lead) sidePanel.innerHTML = renderLeadDrawer(lead);
  }
}

function renderLeadDrawer(lead) {
  const task = taskByLead(lead.id);
  const canRecord = lead.ownerId === CURRENT_USER.id && !["completed", "canceled"].includes(lead.status);
  return `<div class="side-head">
    <div><h2>${esc(t("leadDetail"))}</h2><p>${esc(lead.id)}</p></div>
    <button class="icon-btn" data-action="close-panel" aria-label="${esc(t("close"))}">${icon("close")}</button>
  </div>
  <div class="side-body">
    <div class="drawer-hero">
      <div><h2>${esc(lead.name)}</h2><p>${esc(lead.userId)}</p>
        <div class="hero-tags">${businessTag(lead.businessLine)}${intentTag(lead.intent)}${responseStatusTag(lead.status)}</div>
      </div>
      ${riskTag(lead.risk)}
    </div>
    <div class="drawer-section">
      <div class="drawer-section-title">${esc(t("taskDetail"))}<span>${task ? et("taskType", task.type) : t("closedTask")}</span></div>
      <div class="info-grid">
        ${infoCell("currentOwner", lead.owner || t("noOwner"))}
        ${infoCell("escalationStatus", et("escalation", lead.escalation))}
        ${infoCell("assignedAt", lead.assignedAt)}
        ${infoCell("firstDue", lead.firstDue)}
        ${infoCell("firstContact", lead.firstContact || t("none"))}
        ${infoCell("nextTouch", lead.nextDue || t("none"))}
        ${infoCell("finalTouch", lead.finalDue)}
        ${infoCell("ruleVersion", state.rule.version)}
      </div>
    </div>
    <div class="drawer-section">
      <div class="drawer-section-title">${esc(t("slaTimeline"))}<span>${task ? taskStatusTag(task.status) : tag(t("closedTask"), "green")}</span></div>
      <div class="timeline">
        ${timelineItem("done", lead.assignedAt, t("assignedAt"), `${t("owner")}: ${lead.owner || t("noOwner")}`)}
        ${timelineItem(lead.firstContact ? "done" : "overdue", lead.firstDue, t("firstDue"), lead.firstContact ? `${t("firstContact")}: ${lead.firstContact}` : t("firstTimeoutEvent"))}
        ${timelineItem(lead.touchCount >= 2 ? "done" : lead.stallReason === "nextTouchOverdue" ? "overdue" : "current", lead.touchCount >= 2 ? lead.touches[1]?.time || "—" : t("minutes", { count: 60 }), t("touchNodes"), t("firstProgress", { count: lead.touchCount }))}
        ${timelineItem(lead.status === "completed" ? "done" : lead.status === "finalOverdue" ? "overdue" : "current", lead.finalDue, t("finalTouch"), lead.status === "completed" ? t("touchCompleted").replace("。", "") : t("firstProgress", { count: lead.touchCount }))}
      </div>
    </div>
    <div class="drawer-section">
      <div class="drawer-section-title">${esc(t("touchHistory"))}<span>${esc(t("firstProgress", { count: lead.touchCount }))}</span></div>
      ${lead.touches.length ? `<div class="touch-list">${lead.touches.map((touch) => `<div class="touch-row">
        <div class="touch-icon">${icon(touch.channel === "phone" ? "phone" : touch.channel === "message" ? "message" : touch.channel === "email" ? "mail" : "calendar")}</div>
        <div class="touch-main"><strong>${esc(et("channel", touch.channel))} · ${esc(et("result", touch.result))}</strong><span>${esc(touch.time)} · ${esc(touch.note)}</span></div>
        <div class="touch-valid">${tag(touch.valid ? t("valid") : t("attempt"), touch.valid ? "green" : "slate")}</div>
      </div>`).join("")}</div>` : `<div class="empty"><p>${esc(t("noTouch"))}</p></div>`}
    </div>
    <div class="drawer-actions">
      ${canRecord && task && task.type !== "escalation" ? `<button class="btn btn-primary" data-action="record-touch" data-lead="${esc(lead.id)}">${icon("phone")}${esc(t("recordTouch"))}</button>` : ""}
      ${lead.ownerId !== CURRENT_USER.id ? `<button class="btn" data-action="takeover" data-lead="${esc(lead.id)}">${icon("user-check")}${esc(t("takeover"))}</button>` : ""}
      <button class="btn" data-action="urge" data-lead="${esc(lead.id)}">${icon("bell")}${esc(t("urge"))}</button>
      <button class="btn" data-action="reassign" data-lead="${esc(lead.id)}">${icon("user-plus")}${esc(t("reassign"))}</button>
      ${!["completed", "canceled"].includes(lead.status) ? `<button class="btn btn-danger" data-action="invalid" data-lead="${esc(lead.id)}">${icon("ban")}${esc(t("invalid"))}</button>` : ""}
    </div>
  </div>`;
}

function infoCell(labelKey, value) {
  return `<div class="info-cell"><small>${esc(t(labelKey))}</small><strong>${esc(value)}</strong></div>`;
}

function timelineItem(kind, time, title, note) {
  return `<div class="timeline-item ${kind}"><div class="timeline-time">${esc(time)}</div><div class="timeline-title">${esc(title)}</div><div class="timeline-note">${esc(note)}</div></div>`;
}

function renderNotificationPanel() {
  const unread = state.notifications.filter((item) => !item.read).length;
  return `<div class="side-head">
    <div><h2>${esc(t("notifications"))}</h2><p>${esc(t("notificationsSub"))}</p></div>
    <div style="display:flex;gap:8px;align-items:center">
      ${unread ? `<button class="btn btn-small" data-action="mark-all-read">${esc(t("markAllRead"))}</button>` : ""}
      <button class="icon-btn" data-action="close-panel" aria-label="${esc(t("close"))}">${icon("close")}</button>
    </div>
  </div>
  <div class="notification-list">
    ${state.notifications.map((notice) => {
      const lead = leadById(notice.leadId);
      return `<article class="notification-item ${notice.read ? "" : "unread"}">
        <div class="notification-symbol ${notice.delivery === "failed" ? "failed" : ""}">${icon(notice.delivery === "failed" ? "alert" : notice.event === "touchReminderEvent" ? "clock" : "bell")}</div>
        <div class="notification-main">
          <strong>${esc(t(notice.event))}</strong>
          <p>${esc(lead.name)} · ${esc(lead.id)}</p>
          <div class="notification-meta">${tag(notice.read ? t("read") : t("unread"), notice.read ? "slate" : "blue")}${deliveryTag(notice.delivery)}${tag(et("notificationChannel", notice.channel), "slate")}<span class="muted">${esc(notice.time)}</span></div>
        </div>
        <div class="notification-actions">
          <button class="text-btn" data-action="open-lead" data-lead="${esc(lead.id)}">${esc(t("viewLead"))}</button>
          ${notice.delivery === "failed" ? `<button class="text-btn danger" data-action="retry-notification" data-notification="${esc(notice.id)}">${esc(t("retry"))}</button>` : ""}
        </div>
      </article>`;
    }).join("")}
  </div>`;
}

function openModal(type, options = {}) {
  state.modal = { type, leadId: options.leadId || "", metric: options.metric || "", error: "", form: {} };
  if (type === "touch") {
    state.modal.form = { channel: "phone", result: "", duration: "", note: "", next: "" };
  }
  if (type === "reassign") state.modal.form = { ownerId: "", reason: "" };
  if (type === "urge") state.modal.form = { reason: "" };
  if (type === "takeover") state.modal.form = { reason: "" };
  if (type === "invalid") state.modal.form = { reason: "", detail: "" };
  if (type === "rule") {
    state.modal.form = {
      name: state.rule.name,
      businessLines: [...state.rule.businessLines],
      firstLimit: state.rule.firstLimit,
      notificationCount: state.rule.notificationCount,
      touchCount: state.rule.touchCount,
      totalWindow: state.rule.totalWindow,
      clockMode: state.rule.clockMode,
      ccMoment: state.rule.ccMoment,
      highEscalate: state.rule.highEscalate,
      normalEscalate: state.rule.normalEscalate
    };
  }
  modalLayer.classList.add("is-open");
  modalLayer.setAttribute("aria-hidden", "false");
  renderModal();
  setTimeout(() => modal.querySelector("input:not([type=checkbox]), select, textarea")?.focus(), 20);
}

function closeModal() {
  state.modal = null;
  modalLayer.classList.remove("is-open");
  modalLayer.setAttribute("aria-hidden", "true");
  modal.innerHTML = "";
}

function modalShell(title, subtitle, body, footer = true, action = "") {
  return `<div class="modal-head">
    <div><h2 id="modal-title">${esc(title)}</h2><p>${esc(subtitle)}</p></div>
    <button class="icon-btn" data-action="close-modal" aria-label="${esc(t("close"))}">${icon("close")}</button>
  </div>
  <div class="modal-body">${body}</div>
  ${footer ? `<div class="modal-foot"><button class="btn" data-action="close-modal">${esc(t("cancel"))}</button>${action}</div>` : ""}`;
}

function renderModal() {
  if (!state.modal) return;
  const type = state.modal.type;
  const form = state.modal.form;
  const lead = state.modal.leadId ? leadById(state.modal.leadId) : null;
  if (type === "metric-info") {
    const metric = state.modal.metric;
    const key = metric === "first" ? "metricFirstFormula" : metric === "touch" ? "metricTouchFormula" : metric === "overdue" ? "metricOverdueFormula" : "metricStalledFormula";
    const name = metric === "first" ? "metricFirst" : metric === "touch" ? "metricTouch" : metric === "overdue" ? "metricOverdue" : "metricStalled";
    modal.innerHTML = modalShell(t("metricInfo"), t(name), `<div class="metric-detail">
      <div><small>${esc(t("info"))}</small><strong>${esc(t(key))}</strong></div>
      <div><small>${esc(t("metricLeads"))}</small><strong>${esc(t("pageInfo"))}</strong></div>
    </div>`, false);
    return;
  }
  if (type === "touch") {
    const task = taskByLead(lead.id);
    modal.innerHTML = modalShell(t("touchModalTitle"), t("touchModalSub"), `
      <div class="notice-box"><strong>${esc(lead.name)}</strong><br>${esc(t("touchCurrent", { count: lead.touchCount, task: task ? et("taskType", task.type) : t("closedTask") }))}</div>
      <div class="form-grid">
        <label class="form-field"><span class="field-label">${esc(t("channel"))} <b class="required">*</b></span>
          <select class="select" data-modal-field="channel">${Object.entries(ENUMS.channel).map(([key, value]) => optionHtml(key, value[state.lang], form.channel)).join("")}</select>
        </label>
        <label class="form-field"><span class="field-label">${esc(t("result"))} <b class="required">*</b></span>
          <select class="select" data-modal-field="result"><option value="">${esc(t("selectResult"))}</option>${Object.entries(ENUMS.result).map(([key, value]) => optionHtml(key, value[state.lang], form.result)).join("")}</select>
        </label>
        <label class="form-field"><span class="field-label">${esc(t("duration"))} ${form.result === "connected" ? `<b class="required">*</b>` : ""}</span>
          <input class="input" type="number" min="0" data-modal-field="duration" value="${esc(form.duration)}" placeholder="≥ 30">
          <div class="help">${esc(t("callConnected"))}</div>
        </label>
        <label class="form-field"><span class="field-label">${esc(t("nextAction"))}</span><input class="input" type="datetime-local" data-modal-field="next" value="${esc(form.next)}"></label>
        <label class="form-field full"><span class="field-label">${esc(t("note"))} <b class="required">*</b></span><textarea class="textarea" data-modal-field="note" placeholder="${esc(t("notePlaceholder"))}">${esc(form.note)}</textarea></label>
        ${state.modal.error ? `<div class="error">${esc(state.modal.error)}</div>` : ""}
      </div>`, true, `<button class="btn btn-primary" data-action="save-touch">${esc(t("save"))}</button>`);
    return;
  }
  if (type === "urge") {
    modal.innerHTML = modalShell(t("urgeTitle"), t("urgeSub"), `
      <div class="notice-box"><strong>${esc(lead.name)}</strong> · ${esc(lead.owner || t("noOwner"))} · ${esc(lead.nextDue)}</div>
      <div class="form-grid"><label class="form-field full"><span class="field-label">${esc(t("reason"))} <b class="required">*</b></span><textarea class="textarea" data-modal-field="reason" placeholder="${esc(t("reasonPlaceholder"))}">${esc(form.reason)}</textarea></label>
      ${state.modal.error ? `<div class="error">${esc(state.modal.error)}</div>` : ""}</div>`,
      true, `<button class="btn btn-primary" data-action="save-urge">${esc(t("urge"))}</button>`);
    return;
  }
  if (type === "reassign") {
    modal.innerHTML = modalShell(t("reassignTitle"), t("reassignSub"), `
      <div class="notice-box"><strong>${esc(lead.name)}</strong> · ${esc(lead.owner || t("noOwner"))} · ${esc(t("finalTouch"))}: ${esc(lead.finalDue)}</div>
      <div class="form-grid">
        <label class="form-field full"><span class="field-label">${esc(t("targetOwner"))} <b class="required">*</b></span><select class="select" data-modal-field="ownerId">${ownerOptions(form.ownerId)}</select></label>
        <label class="form-field full"><span class="field-label">${esc(t("reason"))} <b class="required">*</b></span><textarea class="textarea" data-modal-field="reason" placeholder="${esc(t("reasonPlaceholder"))}">${esc(form.reason)}</textarea></label>
        ${state.modal.error ? `<div class="error">${esc(state.modal.error)}</div>` : ""}
      </div>`, true, `<button class="btn btn-primary" data-action="save-reassign">${esc(t("save"))}</button>`);
    return;
  }
  if (type === "takeover") {
    modal.innerHTML = modalShell(t("takeoverTitle"), t("takeoverSub"), `
      <div class="notice-box"><strong>${esc(t("takeoverWarning"))}</strong></div>
      <div class="form-grid"><label class="form-field full"><span class="field-label">${esc(t("reason"))} <b class="required">*</b></span><textarea class="textarea" data-modal-field="reason" placeholder="${esc(t("reasonPlaceholder"))}">${esc(form.reason)}</textarea></label>
      ${state.modal.error ? `<div class="error">${esc(state.modal.error)}</div>` : ""}</div>`,
      true, `<button class="btn btn-primary" data-action="save-takeover">${esc(t("takeover"))}</button>`);
    return;
  }
  if (type === "invalid") {
    modal.innerHTML = modalShell(t("invalidTitle"), t("invalidSub"), `
      <div class="notice-box"><strong>${esc(lead.name)}</strong> · ${esc(lead.id)}</div>
      <div class="form-grid">
        <label class="form-field full"><span class="field-label">${esc(t("invalidReason"))} <b class="required">*</b></span><select class="select" data-modal-field="reason"><option value="">${esc(t("selectInvalidReason"))}</option>${Object.entries(ENUMS.invalidReason).map(([key, value]) => optionHtml(key, value[state.lang], form.reason)).join("")}</select></label>
        <label class="form-field full"><span class="field-label">${esc(t("invalidDetail"))}</span><textarea class="textarea" data-modal-field="detail" placeholder="${esc(t("reasonPlaceholder"))}">${esc(form.detail)}</textarea></label>
        ${state.modal.error ? `<div class="error">${esc(state.modal.error)}</div>` : ""}
      </div>`, true, `<button class="btn btn-danger" data-action="save-invalid">${esc(t("invalid"))}</button>`);
    return;
  }
  if (type === "rule") {
    modal.innerHTML = modalShell(t("ruleModalTitle"), t("ruleModalSub"), `
      <div class="form-grid">
        <label class="form-field full"><span class="field-label">${esc(t("ruleName"))} <b class="required">*</b></span><input class="input" data-modal-field="name" value="${esc(form.name)}"></label>
        <div class="form-section-title">${esc(t("scope"))}</div>
        <div class="channel-choice">${Object.entries(ENUMS.businessLine).map(([key, value]) => `<label class="choice-chip"><input type="checkbox" data-modal-array="businessLines" value="${esc(key)}"${form.businessLines.includes(key) ? " checked" : ""}><span>${esc(value[state.lang])}</span></label>`).join("")}</div>
        <label class="form-field"><span class="field-label">${esc(t("firstLimit"))}</span><input class="input" type="number" min="1" data-modal-field="firstLimit" value="${esc(form.firstLimit)}"></label>
        <label class="form-field"><span class="field-label">${esc(t("notificationCount"))}</span><select class="select" data-modal-field="notificationCount">
          ${optionHtml("1", t("notificationMode1"), String(form.notificationCount))}${optionHtml("3", t("notificationMode3"), String(form.notificationCount))}
        </select></label>
        <label class="form-field full"><span class="field-label">${esc(t("notificationNodes"))}</span><div class="notice-box"><strong>${esc(Number(form.notificationCount) === 1 ? t("notificationNodesOne") : t("notificationNodesThree"))}</strong><br>${esc(t("notificationNodesHint"))}</div></label>
        <label class="form-field"><span class="field-label">${esc(t("touchCount"))}</span><input class="input" type="number" min="1" data-modal-field="touchCount" value="${esc(form.touchCount)}"></label>
        <label class="form-field"><span class="field-label">${esc(t("totalMinutes"))}</span><input class="input" type="number" min="1" data-modal-field="totalWindow" value="${esc(form.totalWindow)}"></label>
        <label class="form-field"><span class="field-label">${esc(t("clockMode"))}</span><select class="select" data-modal-field="clockMode">
          ${optionHtml("naturalClock", t("naturalClock"), form.clockMode)}${optionHtml("workCalendar", t("workCalendar"), form.clockMode)}
        </select></label>
        <label class="form-field"><span class="field-label">${esc(t("ccPolicy"))}</span><select class="select" data-modal-field="ccMoment">
          ${optionHtml("ccFirstTimeout", t("ccFirstTimeout"), form.ccMoment)}${optionHtml("ccFirstContact", t("ccFirstContact"), form.ccMoment)}
        </select></label>
        <label class="form-field"><span class="field-label">${esc(t("highEscalate"))}</span><input class="input" type="number" min="1" data-modal-field="highEscalate" value="${esc(form.highEscalate)}"></label>
        <label class="form-field"><span class="field-label">${esc(t("normalEscalate"))}</span><input class="input" type="number" min="1" data-modal-field="normalEscalate" value="${esc(form.normalEscalate)}"></label>
        ${state.modal.error ? `<div class="error">${esc(state.modal.error)}</div>` : ""}
      </div>`, true, `<button class="btn btn-primary" data-action="save-rule">${esc(t("save"))}</button>`);
  }
}

function modalLeadFromTarget(target) {
  return target.dataset.lead || state.panel?.leadId || "";
}

function updateModalField(target) {
  if (!state.modal) return;
  const key = target.dataset.modalField;
  if (!key) return;
  state.modal.form[key] = target.value;
  if (state.modal.type === "touch" && key === "channel") renderModal();
  if (state.modal.type === "rule" && key === "notificationCount") renderModal();
}

function saveTouch() {
  const lead = leadById(state.modal.leadId);
  const form = state.modal.form;
  if (!form.note.trim()) {
    state.modal.error = t("requiredNote");
    renderModal();
    return;
  }
  if (!form.result) {
    state.modal.error = t("selectResult");
    renderModal();
    return;
  }
  if (form.result === "connected" && !form.duration) {
    state.modal.error = t("durationRequired");
    renderModal();
    return;
  }
  const valid = (form.channel === "phone" && form.result === "connected" && Number(form.duration) >= 30) ||
    form.result === "customerReplied" || form.result === "appointment";
  const now = new Date();
  const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  lead.touches.push({ time, channel: form.channel, result: form.result, valid, note: form.note.trim() });
  lead.lastAction = `${time} · ${et("channel", form.channel)}: ${et("result", form.result)}`;
  if (valid) {
    lead.firstContact = lead.firstContact || time;
    lead.touchCount = Math.min(3, lead.touchCount + 1);
    const task = taskByLead(lead.id);
    if (task && task.type !== "escalation") task.status = "completed";
    if (lead.touchCount >= 3) {
      lead.status = "completed";
      lead.stallReason = null;
      lead.stallMinutes = 0;
      lead.escalation = "resolved";
      state.tasks.filter((item) => item.leadId === lead.id).forEach((item) => {
        if (item.status !== "completed") item.status = "canceled";
      });
      state.notifications.filter((notice) => notice.leadId === lead.id).forEach((notice) => { notice.read = true; });
      closePanel();
      closeModal();
      showToast("touchCompleted");
    } else {
      lead.status = lead.stallReason && ["firstOverdue", "finalOverdue"].includes(lead.status) ? lead.status : "touchProcessing";
      lead.escalation = lead.escalation === "open" ? "handling" : lead.escalation;
      if (lead.touchCount === 2 && ["nextTouchOverdue", "positiveFollowup"].includes(lead.stallReason)) {
        lead.stallReason = "nextTouchOverdue";
      }
      closeModal();
      showToast("touchSaved", { count: lead.touchCount });
    }
  } else {
    closeModal();
    showToast("saveAttempt");
  }
  render();
}

function saveWithReason(action, successKey, extra = {}) {
  const reason = state.modal.form.reason?.trim();
  if (!reason && state.modal.type !== "invalid") {
    state.modal.error = t("requiredReason");
    renderModal();
    return;
  }
  action();
  closeModal();
  closePanel();
  showToast(successKey, extra);
  render();
}

function reassignLead() {
  const lead = leadById(state.modal.leadId);
  const target = OWNERS.find((owner) => owner.id === state.modal.form.ownerId);
  if (!target) {
    state.modal.error = t("selectOwner");
    renderModal();
    return;
  }
  lead.ownerId = target.id;
  lead.owner = target.name;
  state.tasks.filter((task) => task.leadId === lead.id && task.status !== "completed").forEach((task) => {
    task.ownerId = target.id;
  });
  closeModal();
  closePanel();
  showToast("reassigned", { owner: target.name });
  render();
}

function takeOverLead() {
  saveWithReason(() => {
    const lead = leadById(state.modal.leadId);
    lead.ownerId = CURRENT_USER.id;
    lead.owner = CURRENT_USER.name;
    state.tasks.filter((task) => task.leadId === lead.id && ["pending", "overdue"].includes(task.status)).forEach((task) => {
      task.ownerId = CURRENT_USER.id;
    });
  }, "takeoverDone");
}

function invalidLead() {
  if (!state.modal.form.reason) {
    state.modal.error = t("selectInvalidReason");
    renderModal();
    return;
  }
  const lead = leadById(state.modal.leadId);
  lead.status = "canceled";
  lead.stallReason = null;
  lead.stallMinutes = 0;
  lead.escalation = "resolved";
  state.tasks.filter((task) => task.leadId === lead.id).forEach((task) => {
    if (task.status !== "completed") task.status = "canceled";
  });
  closeModal();
  closePanel();
  showToast("invalidDone");
  render();
}

function saveRule() {
  const form = state.modal.form;
  if (!form.name.trim() || !form.businessLines.length || Number(form.firstLimit) >= Number(form.totalWindow) || Number(form.touchCount) < 1) {
    state.modal.error = !form.businessLines.length ? t("selectBusinessLine") : t("invalidRule");
    renderModal();
    return;
  }
  const lastVersion = Number(state.rule.version.replace("v", "").split(".")[1] || 2);
  const version = `v1.${lastVersion + 1}`;
  const updated = "2026-11-30 14:20";
  state.rule = {
    ...state.rule,
    name: form.name.trim(),
    businessLines: [...form.businessLines],
    firstLimit: Number(form.firstLimit),
    notificationCount: Number(form.notificationCount) === 1 ? 1 : 3,
    touchCount: Number(form.touchCount),
    totalWindow: Number(form.totalWindow),
    clockMode: form.clockMode,
    ccMoment: form.ccMoment,
    highEscalate: Number(form.highEscalate),
    normalEscalate: Number(form.normalEscalate),
    version,
    updated
  };
  state.versions.forEach((item) => { if (item.status === "active") item.status = "archived"; });
  state.versions.unshift({ version, status: "active", updated, operator: CURRENT_USER.name });
  closeModal();
  showToast("ruleSaved", { version });
  render();
}

function showToast(key, vars = {}) {
  showToast.payload = { key, vars };
  toast.textContent = t(key, vars);
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function refresh() {
  state.loading = true;
  render();
  setTimeout(() => {
    state.loading = false;
    render();
    showToast("dataRefreshed");
  }, 520);
}

function exportRows(source) {
  const rows = source === "stalled" ? stalledRows() : queueRows();
  if (!rows.length) {
    showToast("exportEmpty");
    return;
  }
  const headers = ["lead_id", "user_id", "lead_name", "business_line", "purchase_intent", "owner_id", "owner_name", "assigned_at", "first_contact_due_at", "first_valid_contact_at", "valid_touch_count", "next_touch_due_at", "final_touch_due_at", "last_touch_at", "escalation_status", "stall_reason", "sla_rule_version"];
  const body = rows.map((lead) => [
    lead.id, lead.userId, lead.name, et("businessLine", lead.businessLine), et("intent", lead.intent),
    lead.ownerId || "", lead.owner || "", `${lead.assignedDate} ${lead.assignedAt}`, lead.firstDue,
    lead.firstContact || "", lead.touchCount, lead.nextDue || "", lead.finalDue,
    lead.touches.at(-1)?.time || "", et("escalation", lead.escalation), lead.stallReason ? et("stallReason", lead.stallReason) : "",
    state.rule.version
  ]);
  const table = `<table><thead><tr>${headers.map((header) => `<th>${esc(header)}</th>`).join("")}</tr></thead><tbody>${body.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const workbook = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"></head><body>${table}</body></html>`;
  const blob = new Blob(["\ufeff", workbook], { type: "application/vnd.ms-excel;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `lead_response_${source}_20261130.xls`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
  showToast("exportSuccess");
}

function openRuleModal() {
  openModal("rule");
}

function markAllRead() {
  state.notifications.forEach((notice) => { notice.read = true; });
  showToast("allRead");
  render();
}

function resetFilter(route) {
  if (route === "tasks") state.filters.tasks = initialFilters().tasks;
  if (route === "queue") state.filters.queue = initialFilters().queue;
  if (route === "stalled") state.filters.stalled = initialFilters().stalled;
  if (route === "cc") state.filters.cc = initialFilters().cc;
  render();
}

document.addEventListener("click", (event) => {
  const routeButton = event.target.closest("[data-route]");
  if (routeButton) {
    state.route = routeButton.dataset.route;
    state.page = 1;
    history.replaceState(null, "", `#${state.route}`);
    closePanel();
    render();
    content.focus({ preventScroll: true });
    return;
  }
  const langButton = event.target.closest("[data-lang]");
  if (langButton) {
    state.lang = langButton.dataset.lang;
    safeStorageSet("dino-sla-lang", state.lang);
    if (showToast.payload && toast.classList.contains("show")) {
      toast.textContent = t(showToast.payload.key, showToast.payload.vars);
    }
    render();
    return;
  }
  const actionTarget = event.target.closest("[data-action]");
  if (!actionTarget) return;
  const action = actionTarget.dataset.action;
  if (action === "open-lead") openLead(actionTarget.dataset.lead);
  if (action === "close-panel") closePanel();
  if (action === "close-modal") closeModal();
  if (action === "query") render();
  if (action === "refresh") refresh();
  if (action === "reset-tasks") resetFilter("tasks");
  if (action === "reset-queue") resetFilter("queue");
  if (action === "reset-stalled") resetFilter("stalled");
  if (action === "reset-cc") resetFilter("cc");
  if (action === "export") exportRows(actionTarget.dataset.source);
  if (action === "metric-info") openModal("metric-info", { metric: actionTarget.dataset.metric });
  if (action === "record-touch") openModal("touch", { leadId: modalLeadFromTarget(actionTarget) });
  if (action === "urge") openModal("urge", { leadId: modalLeadFromTarget(actionTarget) });
  if (action === "reassign") openModal("reassign", { leadId: modalLeadFromTarget(actionTarget) });
  if (action === "takeover") openModal("takeover", { leadId: modalLeadFromTarget(actionTarget) });
  if (action === "invalid") openModal("invalid", { leadId: modalLeadFromTarget(actionTarget) });
  if (action === "edit-rule") openRuleModal();
  if (action === "save-touch") saveTouch();
  if (action === "save-urge") {
    saveWithReason(() => {
      const lead = leadById(state.modal.leadId);
      lead.lastAction = `${new Date().toTimeString().slice(0, 5)} · ${t("urge")}`;
    }, "urgeSent");
  }
  if (action === "save-reassign") reassignLead();
  if (action === "save-takeover") takeOverLead();
  if (action === "save-invalid") invalidLead();
  if (action === "save-rule") saveRule();
  if (action === "retry-notification") {
    const notice = state.notifications.find((item) => item.id === actionTarget.dataset.notification);
    if (notice) notice.delivery = "delivered";
    showToast("retrySent");
    render();
  }
  if (action === "cancel-follow") {
    const record = state.ccRecords.find((item) => item.id === actionTarget.dataset.cc);
    if (record) record.active = false;
    showToast("cancelFollow");
    render();
  }
});

document.addEventListener("input", (event) => {
  if (event.target.matches("[data-filter]")) {
    const [group, key] = event.target.dataset.filter.split(".");
    state.filters[group][key] = event.target.value;
  }
  if (event.target.matches("[data-modal-field]")) updateModalField(event.target);
});

document.addEventListener("change", (event) => {
  if (event.target.matches("[data-filter]")) {
    const [group, key] = event.target.dataset.filter.split(".");
    state.filters[group][key] = event.target.value;
  }
  if (event.target.matches("[data-modal-field]")) updateModalField(event.target);
  if (event.target.matches("[data-modal-array]")) {
    const key = event.target.dataset.modalArray;
    const values = new Set(state.modal.form[key] || []);
    if (event.target.checked) values.add(event.target.value);
    else values.delete(event.target.value);
    state.modal.form[key] = [...values];
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target.matches("[data-filter]") && event.target.tagName === "INPUT") {
    event.preventDefault();
    render();
  }
  if (event.key === "Escape") {
    if (state.modal) closeModal();
    else if (state.panel) closePanel();
  }
});

document.querySelector("#notification-btn").addEventListener("click", openNotifications);
window.addEventListener("hashchange", () => {
  state.route = routeFromHash();
  render();
});

render();
