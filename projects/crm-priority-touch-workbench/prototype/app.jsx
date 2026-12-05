const { useState, useEffect, useMemo, useRef } = React;
const DATA = window.CRM_DATA;
const NOW = DATA.now;
const TODAY = DATA.today;
const ACTIVE_TYPES = ["pending_booking", "waiting_trial", "tracking_sales"];
const RESULT_TYPES = ["paid", "closed", "invalid"];
const MANUAL_TRACKING_STATUSES = ["unknown", "high_intent", "decision"];
const MEETING_ELIGIBLE_STATUSES = ["booked", "rescheduled"];
const ACTIVE_MEETING_STATES = ["scheduled", "in_progress", "ended_pending", "sync_failed"];

const statusAction = {
  uncalled: "record_contact",
  multiple_unanswered: "record_contact",
  connected_not_booked: "schedule",
  callback_due: "record_contact",
  rebook_pending: "schedule",
  booked: "meeting",
  in_trial: "view_trial",
  rescheduled: "meeting",
  attended_incomplete: "complete_trial",
  overdue: "reschedule",
  unknown: "followup",
  high_intent: "followup",
  decision: "followup",
  link_sent_unpaid: "followup",
  deposit_paid_balance_due: "followup"
};

const actionLabel = {
  record_contact: { zh: "记录联系", en: "Log contact" },
  schedule: { zh: "预约试听", en: "Book trial" },
  reschedule: { zh: "改期", en: "Reschedule" },
  view_trial: { zh: "查看试听", en: "View trial" },
  complete_trial: { zh: "完成试听", en: "Complete trial" },
  followup: { zh: "更新跟进", en: "Update follow-up" },
  meeting: { zh: "创建 Lark 会议", en: "Create Lark Meeting" },
  call: { zh: "拨打", en: "Call" },
  more: { zh: "更多", en: "More" },
  send_link: { zh: "发送专属链接", en: "Send payment link" },
  not_interested: { zh: "不感兴趣", en: "Not interested" },
  save: { zh: "保存", en: "Save" },
  cancel: { zh: "取消", en: "Cancel" },
  close: { zh: "关闭", en: "Close" },
  copy: { zh: "复制", en: "Copy" }
};

function hasActiveMeeting(user) {
  return user.meeting && ACTIVE_MEETING_STATES.includes(user.meeting.state);
}

function meetingActionLabel(user, L) {
  return hasActiveMeeting(user) ? L("查看 Lark 会议", "View Lark Meeting") : L("创建 Lark 会议", "Create Lark Meeting");
}

function primaryActionLabel(user, L) {
  if (user.assignmentState === "pool") return L("分配客户", "Assign customer");
  const action = statusAction[user.status];
  if (!action) return L("详情", "Details");
  if (action === "meeting") return meetingActionLabel(user, L);
  return tr(actionLabel[action], L("zh", "en"));
}

function tr(value, lang) {
  if (value && typeof value === "object" && "zh" in value) return value[lang] || value.zh;
  return value;
}

function formatDate(value, lang) {
  if (!value) return lang === "zh" ? "未安排" : "Not scheduled";
  const date = new Date(value);
  return new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : "en-US", {
    month: "short",
    day: "numeric"
  }).format(date);
}

function formatTime(value) {
  if (!value) return "—";
  return new Date(value).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
}

function formatDateTime(value, lang) {
  if (!value) return lang === "zh" ? "未安排" : "Not scheduled";
  const date = new Date(value);
  const today = new Date(NOW);
  const sameDay =
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate();
  return `${sameDay ? (lang === "zh" ? "今天" : "Today") : formatDate(value, lang)} ${formatTime(value)}`;
}

function hoursUntil(value) {
  return value ? (new Date(value).getTime() - new Date(NOW).getTime()) / 3600000 : Infinity;
}

function isOverdue(user) {
  return ACTIVE_TYPES.includes(user.type) && user.nextFollowupAt
    ? new Date(user.nextFollowupAt).getTime() < new Date(NOW).getTime()
    : false;
}

function workCluster(user) {
  if (
    user.assignmentState === "pool" ||
    user.meeting?.handoverRequired ||
    user.meeting?.timeSyncState === "pending"
  ) return "handoff";
  if (user.status === "in_trial" || user.status === "overdue") return "now";
  if (user.status === "attended_incomplete") return "result";
  if (user.nextFollowupAt?.slice(0, 10) === TODAY) return "today";
  if (
    ["booked", "rescheduled", "link_sent_unpaid", "deposit_paid_balance_due"].includes(user.status)
  ) return "waiting";
  return "normal";
}

function statusLabel(status, lang) {
  return tr(DATA.statusMeta[status]?.label || { zh: status, en: status }, lang);
}

function typeLabel(type, lang) {
  return tr(DATA.typeMeta[type]?.label || { zh: type, en: type }, lang);
}

function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("dino-crm-lang") || "zh");
  const [records, setRecords] = useState(() => DATA.users);
  const [metrics, setMetrics] = useState(() => ({ ...DATA.metrics }));
  const [queue, setQueue] = useState("pending_booking");
  const [clusterFilter, setClusterFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [timeFilter, setTimeFilter] = useState("all");
  const [ownerFilter, setOwnerFilter] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("next");
  const [advancedFilters, setAdvancedFilters] = useState({
    source: "",
    minIntent: ""
  });
  const [filterOpen, setFilterOpen] = useState(false);
  const [detailId, setDetailId] = useState(null);
  const [detailTab, setDetailTab] = useState("overview");
  const [call, setCall] = useState(null);
  const [dialog, setDialog] = useState(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [langOpen, setLangOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const notifiedLive = useRef(false);
  const toastTimer = useRef(null);

  const L = (zh, en) => (lang === "zh" ? zh : en);

  useEffect(() => {
    localStorage.setItem("dino-crm-lang", lang);
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? "Dino CRM · 高优触达" : "Dino CRM · Priority Outreach";
  }, [lang]);

  useEffect(() => {
    if (notifiedLive.current) return;
    const waiting = records.find((user) => user.status === "in_trial");
    if (!waiting) return;
    const exitTimer = window.setTimeout(() => {
      setRecords((current) =>
        current.map((user) =>
          user.id === waiting.id
            ? {
                ...user,
                courseLiveStatus: "exited",
                courseExitedAt: "2026-12-05T11:28:00"
              }
            : user
        )
      );
      setToast(
        (localStorage.getItem("dino-crm-lang") || "zh") === "zh"
          ? "课程系统：客户已退出课堂，真实到课事实已保留"
          : "Course system: student left class; attendance is retained"
      );
      if (toastTimer.current) clearTimeout(toastTimer.current);
      toastTimer.current = window.setTimeout(() => setToast(""), 3600);
    }, 6000);
    const completionTimer = window.setTimeout(() => {
      notifiedLive.current = true;
      setRecords((current) =>
        current.map((user) =>
          user.id === waiting.id
            ? {
                ...user,
                status: "attended_incomplete",
                courseLiveStatus: "completed",
                courseEndsAt: "2026-12-05T11:40:00",
                nextFollowupAt: "2026-12-05T11:50:00",
                followupDetail: {
                  zh: "试听结束，等待回填课堂结果",
                  en: "Trial ended; waiting for class result"
                }
              }
            : user
        )
      );
      setToast(
        (localStorage.getItem("dino-crm-lang") || "zh") === "zh"
          ? "课程系统：客户已结束试听，状态已自动更新"
          : "Course system: trial ended and status updated automatically"
      );
      if (toastTimer.current) clearTimeout(toastTimer.current);
      toastTimer.current = window.setTimeout(() => setToast(""), 3600);
    }, 15000);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(completionTimer);
    };
  }, []);

  useEffect(() => {
    if (call?.state !== "connected") return;
    const timer = window.setInterval(() => {
      setCall((current) =>
        current?.state === "connected"
          ? { ...current, seconds: current.seconds + 1 }
          : current
      );
    }, 1000);
    return () => clearInterval(timer);
  }, [call?.state]);

  useEffect(() => {
    if (!toast) return;
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 3200);
  }, [toast]);

  const counts = {
    all: records.filter((user) => ACTIVE_TYPES.includes(user.type)).length,
    pending_booking: records.filter((user) => user.type === "pending_booking").length,
    waiting_trial: records.filter((user) => user.type === "waiting_trial").length,
    tracking_sales: records.filter((user) => user.type === "tracking_sales").length,
    paid: records.filter((user) => user.type === "paid").length,
    closed: records.filter((user) => user.type === "closed").length,
    invalid: records.filter((user) => user.type === "invalid").length
  };

  const queueOptions = [
    { key: "pending_booking", zh: "待预约", en: "To book", icon: "phone", tone: "blue" },
    { key: "waiting_trial", zh: "等待试听课", en: "Trial scheduled", icon: "trial", tone: "teal" },
    { key: "tracking_sales", zh: "追踪销售", en: "Sales follow-up", icon: "funnel", tone: "violet" },
    { key: "paid", zh: "已付费", en: "Paid", icon: "check", tone: "green" },
    { key: "closed", zh: "已关闭", en: "Closed", icon: "close", tone: "gray" },
    { key: "invalid", zh: "不可触达", en: "Unreachable", icon: "user", tone: "gray" }
  ];

  const queueRows = records.filter((user) => {
    if (queue === "all") return ACTIVE_TYPES.includes(user.type);
    return user.type === queue;
  });

  const visible = queueRows.filter((user) => {
    const haystack = [user.name, user.uid, user.parent, user.phone, user.owner, user.source]
      .join(" ")
      .toLowerCase();
    if (search && !haystack.includes(search.toLowerCase())) return false;
    if (ownerFilter === "__pool__" && user.assignmentState !== "pool") return false;
    if (ownerFilter && ownerFilter !== "__pool__" && user.owner !== ownerFilter) return false;
    if (advancedFilters.source && user.source !== advancedFilters.source) return false;
    if (advancedFilters.minIntent && user.intent < Number(advancedFilters.minIntent)) return false;
    if (statusFilter !== "all" && user.status !== statusFilter) return false;
    if (clusterFilter !== "all" && workCluster(user) !== clusterFilter) return false;
    if (timeFilter === "overdue" && !isOverdue(user)) return false;
    if (timeFilter === "today") {
      const value =
        user.type === "waiting_trial"
          ? user.verbalAppointmentAt
          : user.nextFollowupAt;
      if (!value || value.slice(0, 10) !== TODAY) return false;
    }
    return true;
  }).sort((a, b) => {
    if (sort === "registered") {
      return new Date(b.registeredAt || 0).getTime() - new Date(a.registeredAt || 0).getTime();
    }
    const aTime = a.nextFollowupAt ? new Date(a.nextFollowupAt).getTime() : Number.MAX_SAFE_INTEGER;
    const bTime = b.nextFollowupAt ? new Date(b.nextFollowupAt).getTime() : Number.MAX_SAFE_INTEGER;
    return aTime - bTime;
  });

  const selected = records.find((user) => user.id === detailId) || null;
  const currentStatuses = Object.entries(DATA.statusMeta)
    .filter(([, meta]) => (queue === "all" ? ACTIVE_TYPES.includes(meta.type) : meta.type === queue))
    .map(([key, meta]) => ({ key, ...meta }));
  const owners = [...new Set(records.map((user) => user.owner).filter(Boolean))].sort();
  const selectableVisible = visible.filter((user) => ACTIVE_TYPES.includes(user.type));
  const selectedVisible = records.filter((user) => selectedIds.includes(user.id) && ACTIVE_TYPES.includes(user.type));
  const allVisibleSelected =
    selectableVisible.length > 0 && selectableVisible.every((user) => selectedIds.includes(user.id));
  const clusterOptions = [
    ["all", "全部", "All"],
    ["now", "需立即处理", "Act now"],
    ["today", "今日待跟进", "Due today"],
    ["waiting", "等待客户", "Waiting"],
    ["result", "待补结果", "Result pending"],
    ["handoff", "待分配/交接", "Assignment/handover"]
  ];
  const clusterCounts = Object.fromEntries(
    clusterOptions.map(([key]) => [
      key,
      key === "all" ? queueRows.length : queueRows.filter((user) => workCluster(user) === key).length
    ])
  );

  const notifications = records
    .filter((user) => ACTIVE_TYPES.includes(user.type) && user.assignmentState !== "pool")
    .map((user) => ({ user, label: notificationLabel(user) }))
    .filter((item) => item.label)
    .sort((a, b) => {
      const aInTrial = a.user.status === "in_trial" ? 0 : 1;
      const bInTrial = b.user.status === "in_trial" ? 0 : 1;
      return aInTrial - bInTrial;
    })
    .slice(0, 6);

  function notificationLabel(user) {
    if (user.assignmentState === "pool") {
      return L("客户已进入待分配池", "Customer moved to the assignment pool");
    }
    if (user.status === "in_trial") {
      return L("客户已提前进入课堂", "Student entered class early");
    }
    if (["uncalled", "callback_due", "multiple_unanswered"].includes(user.status) && isOverdue(user)) {
      return L("触达任务已到期", "Touch task overdue");
    }
    if (user.status === "booked" && hoursUntil(user.verbalAppointmentAt) <= 2) {
      return L("试听将在 2 小时内开始", "Trial starts within 2 hours");
    }
    if (user.status === "attended_incomplete") {
      return L("试听结果待回填", "Trial result pending");
    }
    if (user.meeting?.handoverRequired) {
      return L("客户转派后，会议待交接", "Meeting handover pending after reassignment");
    }
    if (user.status === "deposit_paid_balance_due") {
      return L("尾款待支付", "Balance due");
    }
    if (user.status === "link_sent_unpaid" && hoursUntil(user.nextFollowupAt) < 3) {
      return L("专属链接待支付", "Payment link unpaid");
    }
    return "";
  }

  function showToast(text) {
    setToast(text);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 3200);
  }

  async function copyPhone(user) {
    if (!user.phone) {
      showToast(L("当前客户没有可拨打号码", "This customer has no callable number"));
      return;
    }
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(user.phone);
      else throw new Error("clipboard unavailable");
    } catch (error) {
      const input = document.createElement("textarea");
      input.value = user.phone;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    showToast(L("手机号已复制", "Phone number copied"));
  }

  function exportRows() {
    const header = [
      L("客户", "Customer"),
      L("手机号", "Phone"),
      "UID",
      L("阶段", "Stage"),
      L("状态", "Status"),
      L("跟进明细", "Follow-up detail"),
      L("下次跟进时间", "Next follow-up"),
      L("负责人", "Owner")
    ];
    const rows = visible.map((user) => [
      user.name,
      user.phone,
      user.uid,
      typeLabel(user.type, lang),
      statusLabel(user.status, lang),
      tr(user.followupDetail, lang),
      user.nextFollowupAt || "",
      user.owner
    ]);
    const content =
      "\ufeff" +
      [header, ...rows]
        .map((row) => row.map((value) => String(value ?? "").replace(/\t/g, " ")).join("\t"))
        .join("\n");
    const blob = new Blob([content], { type: "application/vnd.ms-excel;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "priority-outreach.xls";
    link.click();
    URL.revokeObjectURL(url);
    showToast(L("已导出当前筛选结果", "Current results exported"));
  }

  function startCall(user) {
    if (!user.phone) {
      showToast(L("号码无效或缺失，无法拨打", "No valid phone number available"));
      return;
    }
    if (call && call.userId !== user.id) {
      setDialog({ type: "switch_call", user });
      return;
    }
    setNotificationsOpen(false);
    setDetailId(user.id);
    setDetailTab("overview");
    setCall({ userId: user.id, phone: user.phone, state: "dialing", seconds: 0 });
    setMetrics((current) => ({ ...current, calls: current.calls + 1 }));
    window.setTimeout(() => {
      setCall((current) => (current?.userId === user.id ? { ...current, state: "connected" } : current));
      setMetrics((current) => ({ ...current, connected: current.connected + 1 }));
    }, 900);
  }

  function toggleUserSelection(id) {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  }

  function toggleVisibleSelection() {
    if (allVisibleSelected) {
      const visibleIds = new Set(selectableVisible.map((user) => user.id));
      setSelectedIds((current) => current.filter((id) => !visibleIds.has(id)));
    } else {
      setSelectedIds((current) => [
        ...new Set([...current, ...selectableVisible.map((user) => user.id)])
      ]);
    }
  }

  function organizationForOwner(owner) {
    if (owner === "Linh") return { zh: "越南业务线 / 胡志明 / A 组", en: "Vietnam / Ho Chi Minh / Team A" };
    if (owner === "Mai") return { zh: "越南业务线 / 胡志明 / B 组", en: "Vietnam / Ho Chi Minh / Team B" };
    return { zh: "越南业务线 / 待分配池", en: "Vietnam / Unassigned pool" };
  }

  function assignUsers(users, nextOwner, reason) {
    const assignableUsers = users.filter((user) => user.owner !== nextOwner);
    if (!assignableUsers.length) {
      showToast(L("所选客户已归属于该负责人，无需重复分配", "Selected customers already belong to this owner"));
      return;
    }
    const timestamp = Date.now();
    setRecords((current) =>
      current.map((item) => {
        const target = assignableUsers.find((user) => user.id === item.id);
        if (!target) return item;
        const fromPool = item.assignmentState === "pool" || !item.owner;
        return {
          ...item,
          owner: nextOwner,
          firstOwner: item.firstOwner || nextOwner,
          assignmentState: "assigned",
          organization: organizationForOwner(nextOwner),
          poolReason: null,
          enteredPoolAt: null,
          meeting: item.meeting
            ? {
                ...item.meeting,
                owner: ["scheduled", "in_progress"].includes(item.meeting.state) ? nextOwner : item.meeting.owner,
                handoverRequired: false
              }
            : item.meeting,
          nextFollowupAt: fromPool ? "2026-12-05T12:00:00" : item.nextFollowupAt,
          followupDetail: fromPool
            ? { zh: "接手客户，确认上次进度并继续跟进", en: "Take over, confirm prior progress, and continue follow-up" }
            : item.followupDetail,
          assignmentHistory: [
            ...(item.assignmentHistory || []),
            {
              id: `ASSIGN-${timestamp}-${item.id}`,
              fromOwner: item.owner || null,
              toOwner: nextOwner,
              fromOrganization: item.organization || null,
              toOrganization: organizationForOwner(nextOwner),
              source: item.owner ? "reassign" : "assign",
              reason,
              occurredAt: NOW
            }
          ]
        };
      })
    );
    setSelectedIds([]);
    showToast(
      assignableUsers.length > 1
        ? L(`已将 ${assignableUsers.length} 位客户分配给 ${nextOwner}`, `Assigned ${assignableUsers.length} customers to ${nextOwner}`)
        : L(`客户已分配给 ${nextOwner}`, `Customer assigned to ${nextOwner}`)
    );
  }

  function returnUsersToPool(users, reason) {
    const returnableUsers = users.filter((user) => user.owner);
    if (!returnableUsers.length) {
      showToast(L("所选客户已在公海，无需重复退回", "Selected customers are already in the pool"));
      return;
    }
    const timestamp = Date.now();
    setRecords((current) =>
      current.map((item) => {
        const target = returnableUsers.find((user) => user.id === item.id);
        if (!target) return item;
        return {
          ...item,
          owner: "",
          assignmentState: "pool",
          organization: {
            zh: "越南业务线 / 胡志明 / A 组",
            en: "Vietnam / Ho Chi Minh / Team A"
          },
          poolReason: { zh: reason, en: reason },
          enteredPoolAt: NOW,
          nextFollowupAt: null,
          meeting: item.meeting
            ? { ...item.meeting, handoverRequired: true }
            : item.meeting,
          assignmentHistory: [
            ...(item.assignmentHistory || []),
            {
              id: `POOL-${timestamp}-${item.id}`,
              fromOwner: item.owner || null,
              toOwner: null,
              fromOrganization: item.organization || null,
              toOrganization: item.organization || organizationForOwner(""),
              source: "return_pool",
              reason,
              occurredAt: NOW
            }
          ]
        };
      })
    );
    setSelectedIds([]);
    showToast(
      returnableUsers.length > 1
        ? L(`已将 ${returnableUsers.length} 位客户退回公海`, `Returned ${returnableUsers.length} customers to the pool`)
        : L("客户已退回公海", "Customer returned to the pool")
    );
  }

  function hangUp() {
    const user = records.find((item) => item.id === call?.userId);
    if (!user) return;
    setCall(null);
    setDialog({ type: "call_result", user });
  }

  function openAction(user, action) {
    if (action === "call") {
      startCall(user);
      return;
    }
    if (action === "followup") {
      setDetailId(user.id);
      setDetailTab("followup");
      return;
    }
    if (action === "meeting") {
      setDetailId(user.id);
      if (hasActiveMeeting(user)) {
        setDetailTab("meeting");
      } else {
        setDialog({ type: "meeting", user });
      }
      return;
    }
    if (action === "sync_meeting" && user.meeting) {
      saveUser(
        user,
        {
          meeting: {
            ...user.meeting,
            startAt: user.verbalAppointmentAt,
            appointmentAt: user.verbalAppointmentAt,
            timeSyncState: "synced"
          }
        },
        L("Lark 会议时间已同步到最新预约", "Lark Meeting time synced to the latest appointment")
      );
      setDetailTab("meeting");
      return;
    }
    if (action === "view_trial") {
      setDetailId(user.id);
      setDetailTab("activity");
      return;
    }
    if (action === "schedule" || action === "reschedule") {
      setDialog({ type: "schedule", user, reschedule: action === "reschedule" });
      return;
    }
    if (action === "complete_trial") {
      setDialog({ type: "complete_trial", user });
      return;
    }
    if (action === "send_link") {
      setDialog({ type: "payment_link", user });
      return;
    }
    if (action === "grant_course") {
      setDialog({ type: "grant_course", user });
      return;
    }
    if (action === "reassign") {
      if (user.assignmentState === "pool") {
        setDialog({ type: "assign", users: [user] });
      } else {
        setDialog({ type: "reassign", users: [user] });
      }
      return;
    }
    if (action === "return_pool") {
      setDialog({ type: "return_pool", users: [user] });
      return;
    }
    if (action === "not_interested") {
      setDialog({ type: "not_interested", user });
      return;
    }
    if (action === "record_contact") {
      setDialog({ type: "call_result", user });
    }
  }

  function saveUser(user, patch, toastText) {
    setRecords((current) =>
      current.map((item) => (item.id === user.id ? { ...item, ...patch } : item))
    );
    showToast(toastText);
  }

  function completeTrial(user) {
    saveUser(
      user,
      {
        type: "tracking_sales",
        status: "unknown",
        trialCompletedAt: NOW,
        nextFollowupAt: "2026-12-05T12:20:00",
        followupDetail: {
          zh: "查看体验报告并完成首次销售判断",
          en: "Review trial report and complete first sales assessment"
        }
      },
      L("客户已进入追踪销售，初始状态为未知", "Customer moved to sales follow-up with unknown status")
    );
    setDialog(null);
  }

  function submitDialog(payload) {
    const user = dialog?.user || dialog?.users?.[0];
    if (!user) return;
    if (dialog.type === "assign" || dialog.type === "reassign") {
      assignUsers(dialog.users || [user], payload.owner, payload.reason);
      setDialog(null);
      return;
    }
    if (dialog.type === "return_pool") {
      returnUsersToPool(dialog.users || [user], payload.reason);
      setDialog(null);
      return;
    }
    if (dialog.type === "schedule") {
      saveUser(
        user,
        {
          type: "waiting_trial",
          status: "rescheduled",
          verbalAppointmentAt: payload.when,
          nextFollowupAt: payload.when,
          meeting: user.meeting
            ? {
                ...user.meeting,
                appointmentAt: payload.when,
                timeSyncState: "pending"
              }
            : null,
          followupDetail: {
            zh: "课前确认设备、登录和课堂入口",
            en: "Confirm device, login, and classroom access before class"
          }
        },
        L("试听预约已更新", "Trial appointment updated")
      );
      setMetrics((current) => ({ ...current, appointments: current.appointments + 1 }));
    } else if (dialog.type === "complete_trial") {
      completeTrial(user);
      return;
    } else if (dialog.type === "payment_link") {
      saveUser(
        user,
        {
          status: "link_sent_unpaid",
          paymentLink: {
            id: `PAYLINK-${Date.now().toString().slice(-5)}`,
            total: Number(payload.amount) || 24900,
            paid: 0,
            currency: payload.currency,
            expiresAt: "2026-12-08T23:59:00"
          },
          nextFollowupAt: "2026-12-06T12:00:00",
          followupDetail: {
            zh: "专属支付链接已发送，等待客户支付",
            en: "Payment link sent; waiting for payment"
          }
        },
        L("专属支付链接已发送", "Payment link sent")
      );
    } else if (dialog.type === "meeting") {
      const meetingId = `MTG-${Date.now().toString().slice(-5)}`;
      const joinUrl = `https://meetings.larksuite.com/m/${meetingId.slice(-4)}`;
      saveUser(
        user,
        {
          meeting: {
            id: meetingId,
            calendarEventId: `EVT-${Date.now().toString().slice(-5)}`,
            topic: payload.topic,
            startAt: payload.startAt,
            duration: Number(payload.duration),
            owner: payload.owner,
            state: "scheduled",
            joinUrl,
            appointmentAt: user.verbalAppointmentAt,
            timeSyncState: "synced"
          }
        },
        L("Lark 会议已创建，会议链接已复制", "Lark Meeting created and link copied")
      );
      navigator.clipboard?.writeText(joinUrl).catch(() => {});
      setDetailTab("meeting");
    } else if (dialog.type === "grant_course") {
      const amount = Number(payload.hours) || 0;
      const previous = user.courseEntitlements || {
        courseName: "Level 4",
        remainingHours: 0,
        totalHours: 0,
        records: []
      };
      saveUser(
        user,
        {
          courseEntitlements: {
            ...previous,
            remainingHours: previous.remainingHours + amount,
            totalHours: previous.totalHours + amount,
            records: [
              {
                id: `GRANT-${Date.now().toString().slice(-6)}`,
                type: { zh: "赠送课时", en: "Course hours granted" },
                amount,
                reason: { zh: payload.reason, en: payload.reason },
                operator: user.owner,
                occurredAt: NOW,
                source: "current"
              },
              ...previous.records
            ]
          }
        },
        L("赠送课时已到账，权益记录已更新", "Course hours granted and entitlement history updated")
      );
      setDetailTab("course");
    } else if (dialog.type === "not_interested") {
      const note = payload.note || L("客户明确表示不感兴趣", "Customer explicitly declined");
      saveUser(
        user,
        {
          type: "closed",
          status: "closed",
          manualStatus: "not_interested",
          nextFollowupAt: null,
          followupDetail: {
            zh: note,
            en: note
          }
        },
        L("客户已移出追踪销售", "Customer removed from sales follow-up")
      );
      setDetailId(null);
    } else if (dialog.type === "call_result") {
      const patch =
        payload.result === "invalid"
          ? { type: "invalid", status: "invalid", nextFollowupAt: null }
          : payload.result === "connected"
            ? {
                status: ACTIVE_TYPES.includes(user.type) ? "connected_not_booked" : user.status,
                lastTouchAt: NOW,
                nextFollowupAt: payload.next || user.nextFollowupAt,
                followupDetail: { zh: payload.detail, en: payload.detail }
              }
            : {
                status: user.type === "pending_booking" ? "multiple_unanswered" : user.status,
                lastTouchAt: NOW,
                nextFollowupAt: payload.next || user.nextFollowupAt,
                followupDetail: { zh: payload.detail, en: payload.detail }
              };
      saveUser(
        user,
        patch,
        L("本轮联系结果已保存", "Call result saved")
      );
    } else if (dialog.type === "switch_call") {
      setCall(null);
      startCall(user);
    }
    setDialog(null);
  }

  function manualFollowup(user, values) {
    const autoStatus = ["link_sent_unpaid", "deposit_paid_balance_due"].includes(user.status);
    const closes = values.status === "not_interested";
    saveUser(
      user,
      {
        manualStatus: values.status,
        type: closes ? "closed" : "tracking_sales",
        status: closes ? "closed" : autoStatus ? user.status : values.status,
        followupDetail: { zh: values.detail, en: values.detail },
        nextFollowupAt: closes ? null : values.nextFollowupAt,
        lastTouchAt: NOW
      },
      closes
        ? L("客户已移出追踪销售", "Customer removed from sales follow-up")
        : autoStatus
        ? L("判断已保存，支付链接状态优先", "Assessment saved; payment-link status has priority")
        : L("跟进已保存", "Follow-up saved")
    );
    if (closes) setDetailId(null);
  }

  const pageTitle = {
    all: { zh: "高优触达", en: "Priority outreach" },
    pending_booking: { zh: "待预约", en: "To book" },
    waiting_trial: { zh: "等待试听课", en: "Trial scheduled" },
    tracking_sales: { zh: "追踪销售", en: "Sales follow-up" },
    paid: { zh: "已付费", en: "Paid" },
    closed: { zh: "已关闭", en: "Closed" },
    invalid: { zh: "不可触达", en: "Unreachable" }
  }[queue];

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">D</span>
          <div><strong>Dino CRM</strong><small>{L("销售工作台", "Sales workspace")}</small></div>
        </div>
        <div className="work-pulse">
          <span>{L("今日", "Today")}</span>
          <div><small>{L("外呼", "Calls")}</small><b>{metrics.calls}</b></div>
          <div><small>{L("接通", "Connected")}</small><b>{metrics.connected}</b></div>
          <div><small>{L("预约", "Booked")}</small><b>{metrics.appointments}</b></div>
          <div><small>{L("成交", "Deals")}</small><b>{metrics.deals}</b></div>
          <div><small>GMV</small><b>{metrics.currency} {metrics.gmv.toLocaleString()}</b></div>
        </div>
        <div className="top-spacer"></div>
        <select
          className="scope-select"
          value={ownerFilter}
          onChange={(event) => setOwnerFilter(event.target.value)}
          aria-label={L("业务线与负责人范围", "Business line and owner scope")}
        >
          <option value="">{L("越南 · 全部 CC", "Vietnam · All CC")}</option>
          <option value="Linh">{L("越南 · Linh", "Vietnam · Linh")}</option>
          <option value="Mai">{L("越南 · Mai", "Vietnam · Mai")}</option>
        </select>
        <label className="search">
          <Icon name="search" size={17}></Icon>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={L("搜索客户、UID 或手机号", "Search customer, UID, or phone")}
          />
        </label>
        <button
          type="button"
          className="icon-button"
          aria-label={L("通知", "Notifications")}
          onClick={() => setNotificationsOpen((value) => !value)}
        >
          <Icon name="bell"></Icon><span className="count-badge">{notifications.length || ""}</span>
        </button>
        <div className="language-wrap">
          <button
            type="button"
            className="language-button"
            onClick={() => setLangOpen((value) => !value)}
          >
            {lang === "zh" ? "中" : "EN"}
            <Icon name="chevronDown" size={13}></Icon>
          </button>
          {langOpen && (
            <div className="language-menu">
              <button type="button" onClick={() => { setLang("zh"); setLangOpen(false); }}>简体中文</button>
              <button type="button" onClick={() => { setLang("en"); setLangOpen(false); }}>English</button>
            </div>
          )}
        </div>
        <div className="avatar">H</div>
      </header>

      <main>
        <div className="page-heading">
          <div>
            <span className="eyebrow">{L("销售管理", "Sales management")}</span>
            <h1>{tr(pageTitle, lang)}</h1>
            <p>{L("按客户阶段和当前工作聚类处理跟进，原有能力保持不变。", "Work by customer stage and current work cluster while keeping existing workflows.")}</p>
          </div>
          <span className="sync-state"><i></i>{L("实时同步中", "Live sync")} · {formatTime(NOW)}</span>
        </div>

        <section className="queue-grid">
          {queueOptions.map((option) => {
            const details = {
              all: L(
                `${counts.all} 个活跃客户 · ${records.filter((user) => user.status === "in_trial").length} 个试听中`,
                `${counts.all} active · ${records.filter((user) => user.status === "in_trial").length} in trial`
              ),
              pending_booking: L(
                `${counts.pending_booking} 个客户 · ${records.filter((user) => user.type === "pending_booking" && isOverdue(user)).length} 个逾期`,
                `${counts.pending_booking} customers · ${records.filter((user) => user.type === "pending_booking" && isOverdue(user)).length} overdue`
              ),
              waiting_trial: L(
                `${counts.waiting_trial} 个预约 · ${records.filter((user) => user.status === "in_trial").length} 个试听中`,
                `${counts.waiting_trial} scheduled · ${records.filter((user) => user.status === "in_trial").length} in trial`
              ),
              tracking_sales: L(
                `${counts.tracking_sales} 个跟进 · ${records.filter((user) => user.status === "deposit_paid_balance_due").length} 个待尾款`,
                `${counts.tracking_sales} follow-ups · ${records.filter((user) => user.status === "deposit_paid_balance_due").length} balance due`
              ),
              paid: L("已完成支付的客户", "Customers with completed payment"),
              closed: L("已明确关闭或停止联系", "Closed or stopped following up"),
              invalid: L("无效号码或重复客户", "Invalid numbers or duplicate customers")
            }[option.key];
            return (
              <button
                type="button"
                key={option.key}
                className={`queue-card tone-${option.tone} ${queue === option.key ? "active" : ""}`}
                onClick={() => {
                  setQueue(option.key);
                  setStatusFilter("all");
                  setTimeFilter("all");
                  setClusterFilter("all");
                  setDetailId(null);
                  setDetailTab("overview");
                  setSelectedIds([]);
                }}
              >
                <span className="queue-icon"><Icon name={option.icon}></Icon></span>
                <span className="queue-copy">
                  <small>{tr(option, lang)}</small>
                  <strong>{counts[option.key]}</strong>
                  <em>{details}</em>
                </span>
                <Icon name="chevronRight" size={16}></Icon>
              </button>
            );
          })}
        </section>

        <div className="cluster-strip">
          <span>{L("工作聚类", "Work clusters")}</span>
          {clusterOptions.map(([key, zh, en]) => (
            <button
              type="button"
              key={key}
              className={clusterFilter === key ? "active" : ""}
              onClick={() => setClusterFilter(key)}
            >
              {L(zh, en)}<b>{clusterCounts[key]}</b>
            </button>
          ))}
        </div>

        <section className="work-panel">
          <div className="panel-heading">
            <div>
              <small>{tr(pageTitle, lang)}</small>
              <h2>{tr(pageTitle, lang)} <b>{visible.length}</b></h2>
            </div>
            <div className="panel-tools">
              <span>{L("按下次跟进时间排序", "Sorted by next follow-up time")}</span>
              <button type="button" onClick={() => setFilterOpen(true)}>
                <Icon name="filter" size={14}></Icon>{L("更多筛选", "More filters")}
              </button>
              <button type="button" onClick={exportRows}>
                <Icon name="order" size={14}></Icon>{L("导出 .xls", "Export .xls")}
              </button>
            </div>
          </div>

          {selectedVisible.length > 0 && (
            <div className="bulk-toolbar">
              <strong>{L(`已选择 ${selectedVisible.length} 位客户`, `${selectedVisible.length} customers selected`)}</strong>
              <span>{L("操作会逐条校验负责人、状态和权限。", "Each customer is validated for owner, status, and permission.")}</span>
              <button
                type="button"
                className="primary"
                onClick={() => setDialog({ type: "assign", users: selectedVisible })}
              >
                {L("批量分配", "Assign selected")}
              </button>
              <button
                type="button"
                className="secondary"
                onClick={() => setDialog({ type: "return_pool", users: selectedVisible })}
              >
                {L("退回公海", "Return to pool")}
              </button>
              <button type="button" className="link-button" onClick={() => setSelectedIds([])}>
                {L("取消选择", "Clear selection")}
              </button>
            </div>
          )}

          <div className="filters">
            <div className="filter-row">
              <span>{L("状态", "Status")}</span>
              <button className={statusFilter === "all" ? "active" : ""} onClick={() => setStatusFilter("all")}>
                {L("全部", "All")} <b>{queueRows.length}</b>
              </button>
              {currentStatuses.map((status) => (
                <button
                  key={status.key}
                  className={statusFilter === status.key ? "active" : ""}
                  onClick={() => setStatusFilter(status.key)}
                >
                  <i className={`dot tone-${status.tone}`}></i>{tr(status.label, lang)}
                  <b>{queueRows.filter((item) => item.status === status.key).length}</b>
                </button>
              ))}
            </div>
            <div className="filter-row">
              <span>{L("时间", "Time")}</span>
              {[
                ["all", "全部", "All"],
                ["today", queue === "waiting_trial" ? "今日预约" : "今日到期", queue === "waiting_trial" ? "Today's trials" : "Due today"],
                ["overdue", "已逾期", "Overdue"]
              ].map(([key, zh, en]) => (
                <button key={key} className={timeFilter === key ? "active" : ""} onClick={() => setTimeFilter(key)}>
                  {L(zh, en)}
                </button>
              ))}
              <div className="filter-gap"></div>
              <select value={ownerFilter} onChange={(event) => setOwnerFilter(event.target.value)}>
                <option value="">{L("全部负责人", "All owners")}</option>
                <option value="__pool__">{L("待分配池", "Unassigned pool")}</option>
                {owners.map((owner) => <option key={owner}>{owner}</option>)}
              </select>
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="next">{L("按下次跟进时间", "Next follow-up")}</option>
                <option value="registered">{L("按注册时间", "Registration time")}</option>
              </select>
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th className="select-col">
                    <input
                      type="checkbox"
                      checked={allVisibleSelected}
                      disabled={!selectableVisible.length}
                      onChange={toggleVisibleSelection}
                      aria-label={L("选择当前全部客户", "Select all visible customers")}
                    />
                  </th>
                  <th>{L("客户", "Customer")}</th>
                  <th>{L("阶段与状态", "Stage and status")}</th>
                  <th>{L("跟进明细", "Follow-up detail")}</th>
                  <th>{L("最近触达", "Last touch")}</th>
                  <th>{L("负责人", "Owner")}</th>
                  <th>{L("操作", "Actions")}</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((user) => (
                  <tr key={user.id} onClick={() => { setDetailId(user.id); setDetailTab("overview"); }}>
                    <td className="select-col">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(user.id)}
                        disabled={!ACTIVE_TYPES.includes(user.type)}
                        onChange={() => toggleUserSelection(user.id)}
                        onClick={(event) => event.stopPropagation()}
                        aria-label={L(`选择 ${user.name}`, `Select ${user.name}`)}
                      />
                    </td>
                    <td>
                      <div className="customer">
                        <span className="avatar">{user.name[0]}</span>
                        <div>
                          <strong>{user.name}</strong>
                          <div className="phone-row">
                            <span>{user.phone || L("无有效号码", "No valid number")}</span>
                            {user.phone && (
                              <button
                                type="button"
                                onClick={(event) => { event.stopPropagation(); copyPhone(user); }}
                                aria-label={L("复制手机号", "Copy phone")}
                              >
                                <Icon name="copy" size={12}></Icon>{L("复制", "Copy")}
                              </button>
                            )}
                          </div>
                          <small>UID {user.uid} · {user.parent}</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="status-stack">
                        <span className={`type tone-${DATA.typeMeta[user.type].tone}`}>{typeLabel(user.type, lang)}</span>
                        <span className={`status tone-${DATA.statusMeta[user.status].tone}`}>
                          {statusLabel(user.status, lang)}
                        </span>
                        {user.status === "in_trial" && <span className="signal">{L("高意向信号", "High-intent signal")}</span>}
                        {["link_sent_unpaid", "deposit_paid_balance_due"].includes(user.status) && (
                          <span className="auto">{L("自动", "Auto")}</span>
                        )}
                        {user.assignmentState === "pool" && <span className="pool-tag">{L("待分配", "Unassigned")}</span>}
                      </div>
                    </td>
                    <td>
                      <div className="detail-cell">
                        <strong>{tr(user.followupDetail, lang) || L("尚未填写", "Not entered")}</strong>
                        <small>
                          {L("下次跟进", "Next")} {formatDateTime(user.nextFollowupAt, lang)}
                        </small>
                      </div>
                    </td>
                    <td>{user.lastTouchAt ? formatDateTime(user.lastTouchAt, lang) : L("尚无触达", "No contact")}</td>
                    <td>{user.owner || L("待分配", "Unassigned")}</td>
                    <td>
                      <div className="row-actions">
                        <button
                          type="button"
                          className="call-button"
                          disabled={!user.phone}
                          onClick={(event) => { event.stopPropagation(); startCall(user); }}
                        >
                          <Icon name="phone" size={14}></Icon>{L("拨打", "Call")}
                        </button>
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            const nextAction = user.assignmentState === "pool" ? "reassign" : statusAction[user.status];
                            if (nextAction) openAction(user, nextAction);
                            else {
                              setDetailId(user.id);
                              setDetailTab("overview");
                            }
                          }}
                        >
                          {primaryActionLabel(user, L)}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!visible.length && (
              <div className="empty">
                <strong>{L("没有符合条件的客户", "No matching customers")}</strong>
                <span>{L("调整筛选条件后重试。", "Adjust the filters and try again.")}</span>
              </div>
            )}
          </div>
        </section>
      </main>

      {notificationsOpen && (
        <div className="popover notifications">
          <div className="popover-head">
            <strong>{L("需要优先处理", "Needs attention")}</strong>
            <span>{notifications.length}</span>
          </div>
          {notifications.map(({ user, label }) => (
            <button
              type="button"
              key={user.id}
              onClick={() => {
                setDetailId(user.id);
                setNotificationsOpen(false);
              }}
            >
              <i className={`bar tone-${DATA.statusMeta[user.status].tone}`}></i>
              <span><b>{user.name}</b><small>{label}</small></span>
              <time>{formatTime(user.nextFollowupAt)}</time>
            </button>
          ))}
        </div>
      )}

      {selected && (
        <DetailDrawer
          user={selected}
          lang={lang}
          L={L}
          tab={detailTab}
          setTab={setDetailTab}
          onClose={() => setDetailId(null)}
          onCall={() => startCall(selected)}
          onAction={(action) => openAction(selected, action)}
          onManualFollowup={(values) => manualFollowup(selected, values)}
          onLangChange={setLang}
        />
      )}

      {call && <CallDock call={call} user={records.find((user) => user.id === call.userId)} lang={lang} L={L} onHangup={hangUp} />}

      {dialog && (
        <ActionDialog
          dialog={dialog}
          lang={lang}
          L={L}
          onClose={() => setDialog(null)}
          onSubmit={submitDialog}
        />
      )}

      {filterOpen && (
        <FilterDialog
          lang={lang}
          L={L}
          value={advancedFilters}
          onClose={() => setFilterOpen(false)}
          onApply={(next) => {
            setAdvancedFilters(next);
            setFilterOpen(false);
          }}
        />
      )}

      <div className={`toast ${toast ? "show" : ""}`}>{toast}</div>
    </div>
  );
}

function DetailDrawer({ user, lang, L, tab, setTab, onClose, onCall, onAction, onManualFollowup, onLangChange }) {
  const [manualStatus, setManualStatus] = useState(user.manualStatus || "unknown");
  const [detailOverride, setDetailOverride] = useState(null);
  const [nextAt, setNextAt] = useState(user.nextFollowupAt || "");
  const [saveState, setSaveState] = useState("idle");
  const [copied, setCopied] = useState(false);
  const detail = detailOverride ?? (tr(user.followupDetail, lang) || "");
  useEffect(() => {
    setManualStatus(user.manualStatus || "unknown");
    setDetailOverride(null);
    setNextAt(user.nextFollowupAt || "");
    setSaveState("idle");
    setCopied(false);
  }, [user.id]);
  const tabs = [
    ["overview", "概览", "Overview"],
    ["followup", "跟进", "Follow-up"],
    ["activity", "动态", "Activity"],
    ...(user.type === "waiting_trial" || user.meeting ? [["meeting", "会议", "Meeting"]] : []),
    ...(user.type === "paid" || user.courseEntitlements ? [["course", "课程权益", "Course entitlement"]] : []),
    ...(user.report || user.type === "tracking_sales" ? [["report", "体验报告", "Trial report"]] : []),
    ...(user.paymentLink ? [["payment", "支付链接", "Payment link"]] : [])
  ];
  const enteredAt = user.courseEnteredAt;
  const courseLiveStatus =
    user.courseLiveStatus ||
    (user.status === "in_trial" ? "in_class" : user.status === "attended_incomplete" ? "completed" : null);
  const courseLiveLabel = {
    not_entered: L("未进入", "Not entered"),
    in_class: L("课堂中", "In class"),
    exited: L("已退出", "Left class"),
    completed: L("已完课", "Completed")
  }[courseLiveStatus] || L("未进入", "Not entered");
  const earlyMinutes =
    user.status === "in_trial" && enteredAt
      ? Math.max(0, Math.round((new Date(user.verbalAppointmentAt) - new Date(enteredAt)) / 60000))
      : 0;
  const action = user.assignmentState === "pool" ? "reassign" : statusAction[user.status];
  const meetingStatus = user.meeting ? DATA.meetingStatusMeta[user.meeting.state] : null;
  const attendanceLabel =
    user.courseLiveStatus === "completed"
      ? L("已完课", "Completed")
      : user.courseLiveStatus === "exited"
      ? L("已退出", "Left class")
      : user.courseLiveStatus === "in_class"
      ? L("课堂中", "In class")
      : L("尚未到课", "Not attended");
  async function copyMeetingLink() {
    if (!user.meeting?.joinUrl) return;
    try {
      await navigator.clipboard.writeText(user.meeting.joinUrl);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="drawer-layer">
      <button type="button" className="drawer-scrim" onClick={onClose} aria-label={L("关闭", "Close")}></button>
      <aside className="drawer">
        <header className="drawer-head">
          <div>
            <span className="eyebrow">{typeLabel(user.type, lang)}</span>
            <h2>{user.name}</h2>
            <p>UID {user.uid} · {user.parent}</p>
          </div>
          <div className="drawer-head-actions">
            <button
              type="button"
              className="drawer-language"
              onClick={() => onLangChange(lang === "zh" ? "en" : "zh")}
              aria-label={L("切换语言", "Switch language")}
            >
              {lang === "zh" ? "EN" : "中"}
            </button>
            <button type="button" className="icon-button" onClick={onClose}><Icon name="close"></Icon></button>
          </div>
        </header>
        <div className="drawer-status">
          <span className={`status tone-${DATA.statusMeta[user.status].tone}`}>{statusLabel(user.status, lang)}</span>
          <span className="live-dot"></span>{L("实时", "Live")}
        </div>
        {user.status === "in_trial" && (
          <div className="live-banner">
            <span className="pulse-dot"></span>
            <div>
              <strong>
                {courseLiveStatus === "exited"
                  ? L("客户已退出课堂", "Student left class")
                  : L("客户已在课堂中", "Student is in class")}
              </strong>
              <p>
                {L("课程系统进入时间", "Course entry")} {formatTime(enteredAt)}
                {user.courseExitedAt && ` · ${L("退出时间", "Exit")} ${formatTime(user.courseExitedAt)}`}
                {earlyMinutes > 0 && ` · ${L(`比口头预约提前 ${earlyMinutes} 分钟`, `${earlyMinutes} min before verbal appointment`)}`}
              </p>
            </div>
            <b>{L("高意向信号", "High-intent")}</b>
          </div>
        )}
        <nav className="drawer-tabs">
          {tabs.map(([key, zh, en]) => (
            <button type="button" key={key} className={tab === key ? "active" : ""} onClick={() => setTab(key)}>
              {L(zh, en)}
            </button>
          ))}
        </nav>
        <div className="drawer-body">
          {tab === "overview" && (
            <>
              <div className="facts">
                <div><small>{L("手机号", "Phone")}</small><strong>{user.phone || "—"}</strong></div>
                <div><small>{L("负责人", "Owner")}</small><strong>{user.owner || L("待分配", "Unassigned")}</strong></div>
                <div><small>{L("首跟 CC", "First CC")}</small><strong>{user.firstOwner || L("历史未知", "Historical unknown")}</strong></div>
                <div><small>{L("当前业务归属", "Business ownership")}</small><strong>{tr(user.organization || { zh: "越南业务线", en: "Vietnam" }, lang)}</strong></div>
                <div><small>{L("来源", "Source")}</small><strong>{user.source}</strong></div>
                <div><small>{L("最近触达", "Last touch")}</small><strong>{user.lastTouchAt ? formatDateTime(user.lastTouchAt, lang) : "—"}</strong></div>
                <div><small>{L("跟进明细", "Follow-up detail")}</small><strong>{tr(user.followupDetail, lang) || "—"}</strong></div>
                <div><small>{L("下次跟进", "Next follow-up")}</small><strong>{formatDateTime(user.nextFollowupAt, lang)}</strong></div>
                <div><small>{L("口头预约时间", "Verbal appointment")}</small><strong>{formatDateTime(user.verbalAppointmentAt, lang)}</strong></div>
                <div><small>{L("课堂实时状态", "Live class status")}</small><strong>{courseLiveLabel}</strong></div>
                <div><small>{L("试听完成时间", "Trial completed")}</small><strong>{formatDateTime(user.trialCompletedAt, lang)}</strong></div>
                {user.assignmentState === "pool" && (
                  <>
                    <div><small>{L("待分配原因", "Pool reason")}</small><strong>{tr(user.poolReason, lang)}</strong></div>
                    <div><small>{L("进入公海时间", "Entered pool")}</small><strong>{formatDateTime(user.enteredPoolAt, lang)}</strong></div>
                  </>
                )}
              </div>
            </>
          )}
          {tab === "followup" && (
            <section className="drawer-section">
              <h3>{L("更新跟进", "Update follow-up")}</h3>
              {user.type === "tracking_sales" ? (
                <>
                  <label className="field">
                    <span>{L("CC 判断", "CC assessment")}</span>
                    <select value={manualStatus} onChange={(event) => setManualStatus(event.target.value)}>
                      <option value="unknown" disabled>{L("未知（待判断）", "Unknown (pending)")}</option>
                      <option value="high_intent">{L("高意向", "High intent")}</option>
                      <option value="decision">{L("待决策", "Decision pending")}</option>
                      <option value="not_interested">{L("不感兴趣", "Not interested")}</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>{L("跟进明细", "Follow-up detail")}</span>
                    <textarea value={detail} onChange={(event) => setDetailOverride(event.target.value)}></textarea>
                  </label>
                  <label className="field">
                    <span>{L("下次跟进时间", "Next follow-up time")}</span>
                    <input type="datetime-local" value={nextAt.slice(0, 16)} onChange={(event) => setNextAt(event.target.value)} />
                  </label>
                  <button
                    type="button"
                    className="primary full"
                    onClick={() => {
                      onManualFollowup({ status: manualStatus, detail, nextFollowupAt: nextAt || null });
                      setSaveState("saved");
                    }}
                  >
                    {L("记录本轮工作", "Save this follow-up")}
                  </button>
                </>
              ) : (
                <div className="empty-panel">
                  <strong>{L("当前状态不需要人工更新销售判断", "This status does not require a sales assessment")}</strong>
                  <span>{L("请使用当前状态下提供的操作。", "Use the actions available for this status.")}</span>
                </div>
              )}
            </section>
          )}
          {tab === "activity" && (
            <section className="drawer-section">
              <h3>{L("客户动态", "Customer activity")}</h3>
              <div className="timeline">
                <div><i></i><strong>{L("体验课完成", "Trial completed")}</strong><span>{formatDateTime(user.trialCompletedAt, lang)}</span></div>
                <div><i></i><strong>{L("最近触达", "Last contact")}</strong><span>{formatDateTime(user.lastTouchAt, lang)}</span></div>
                {user.courseEnteredAt && <div><i></i><strong>{L("进入课程", "Entered class")}</strong><span>{formatDateTime(user.courseEnteredAt, lang)}</span></div>}
                {user.courseExitedAt && <div><i></i><strong>{L("退出课堂", "Left class")}</strong><span>{formatDateTime(user.courseExitedAt, lang)}</span></div>}
                {(user.assignmentHistory || []).slice().reverse().map((event) => (
                  <div key={event.id}>
                    <i></i>
                    <strong>
                      {event.source === "return_pool"
                        ? L("退回公海", "Returned to pool")
                        : event.fromOwner
                        ? L(`从 ${event.fromOwner} 转给 ${event.toOwner}`, `Transferred from ${event.fromOwner} to ${event.toOwner}`)
                        : L(`分配给 ${event.toOwner}`, `Assigned to ${event.toOwner}`)}
                    </strong>
                    <span>{formatDateTime(event.occurredAt, lang)} · {event.reason}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
          {tab === "meeting" && (
            <section className="drawer-section">
              <h3>{L("Lark 会议", "Lark Meeting")}</h3>
              {user.meeting ? (
                <>
                  <div className="meeting-card">
                    <div className="meeting-card-head">
                      <div>
                        <small>{L("会议主题", "Meeting topic")}</small>
                        <strong>{tr(user.meeting.topic, lang)}</strong>
                      </div>
                      <span className={`status tone-${meetingStatus?.tone || "gray"}`}>
                        {tr(meetingStatus?.zh ? meetingStatus : { zh: user.meeting.state, en: user.meeting.state }, lang)}
                      </span>
                    </div>
                    {user.meeting.timeSyncState === "pending" && (
                      <div className="meeting-sync-warning">
                        <span>{L("预约已改期，会议时间待同步", "Appointment changed; meeting time needs syncing")}</span>
                        <button type="button" onClick={() => onAction("sync_meeting")}>{L("同步会议时间", "Sync meeting time")}</button>
                      </div>
                    )}
                    {user.meeting.handoverRequired && (
                      <div className="meeting-sync-warning">
                        <span>{L("客户已退回公海，会议待交接", "Customer returned to pool; meeting handover required")}</span>
                      </div>
                    )}
                    <div className="meeting-grid">
                      <div><small>{L("开始时间", "Starts")}</small><strong>{formatDateTime(user.meeting.startAt, lang)}</strong></div>
                      <div><small>{L("时长", "Duration")}</small><strong>{user.meeting.duration} {L("分钟", "min")}</strong></div>
                      <div><small>{L("销售 Owner", "Sales owner")}</small><strong>{user.meeting.owner}</strong></div>
                      <div><small>{L("关联预约", "Linked appointment")}</small><strong>{formatDateTime(user.meeting.appointmentAt || user.verbalAppointmentAt, lang)}</strong></div>
                      <div><small>{L("会议参与结果", "Meeting participation")}</small><strong>{tr(meetingStatus || { zh: user.meeting.state, en: user.meeting.state }, lang)}</strong></div>
                      <div><small>{L("真实到课结果", "Course attendance")}</small><strong>{attendanceLabel} · {L("课程系统", "Course system")}</strong></div>
                    </div>
                  </div>
                  <div className="meeting-link">
                    <span>{user.meeting.joinUrl}</span>
                    <button type="button" onClick={copyMeetingLink}>{copied ? L("已复制", "Copied") : L("复制链接", "Copy link")}</button>
                    <a href={user.meeting.joinUrl} target="_blank" rel="noopener">{L("打开 Lark 会议", "Open Lark Meeting")}</a>
                  </div>
                  <p className="form-note">{L("会议参与结果不代表体验课真实到课；真实到课只取课程系统记录。", "Meeting participation does not determine trial attendance. Attendance comes only from the course system.")}</p>
                </>
              ) : (
                <div className="empty-panel">
                  <strong>{L("尚未创建 Lark 会议", "No Lark Meeting yet")}</strong>
                  <span>{L("当前预约可创建会议并由销售复制链接触达客户。", "Create a meeting for this appointment, then copy the link to the customer.")}</span>
                  <button type="button" className="primary" onClick={() => onAction("meeting")}>{L("创建 Lark 会议", "Create Lark Meeting")}</button>
                </div>
              )}
            </section>
          )}
          {tab === "course" && (
            <section className="drawer-section">
              <h3>{L("课程权益", "Course entitlement")}</h3>
              {user.courseEntitlements ? (
                <>
                  <div className="payment-card">
                    <div><small>{L("当前课程", "Current course")}</small><strong>{user.courseEntitlements.courseName}</strong></div>
                    <div><small>{L("剩余课时", "Remaining hours")}</small><strong>{user.courseEntitlements.remainingHours} / {user.courseEntitlements.totalHours}</strong></div>
                  </div>
                  <div className="entitlement-list">
                    {user.courseEntitlements.records.map((record) => (
                      <div key={record.id}>
                        <div>
                          <strong>{tr(record.type, lang)} · {record.amount > 0 ? "+" : ""}{record.amount}</strong>
                          <span>{tr(record.reason, lang)}</span>
                        </div>
                        <div>
                          <small>{formatDateTime(record.occurredAt, lang)} · {record.operator === "系统" ? L("系统", "System") : record.operator}</small>
                          <span className={`source-tag ${record.source === "migration" ? "legacy" : ""}`}>
                            {record.source === "migration"
                              ? L("历史迁移", "Migrated")
                              : record.source === "legacy"
                              ? L("历史记录", "Historical")
                              : L("新工作台", "New workspace")}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="empty-panel">
                  <strong>{L("暂无课程权益记录", "No course entitlement records")}</strong>
                  <span>{L("具备原操作权限时可赠送课程或调整课时。", "Users with the existing permission can grant courses or adjust hours.")}</span>
                </div>
              )}
            </section>
          )}
          {tab === "report" && (
            <section className="drawer-section">
              <h3>{L("体验课报告", "Trial report")}</h3>
              {user.report ? (
                <>
                  <div className="report-grade">{L("试听 A · 强适配", "Trial A · Strong fit")}</div>
                  <div className="report-grid">
                    <div><small>{L("学习时长", "Duration")}</small><strong>12 min</strong></div>
                    <div><small>{L("学习任务", "Tasks")}</small><strong>7</strong></div>
                    <div><small>{L("开口次数", "Speaking attempts")}</small><strong>10</strong></div>
                    <div><small>{L("练习正确率", "Accuracy")}</small><strong>80%</strong></div>
                    <div><small>{L("知识点掌握", "Mastery")}</small><strong>50%</strong></div>
                    <div><small>{L("有效对话", "Dialogue turns")}</small><strong>9</strong></div>
                  </div>
                  <p className="report-copy">{tr(user.report.teacherComment, lang)}</p>
                </>
              ) : (
                <div className="empty-panel">
                  <strong>{L("报告待补录", "Report pending")}</strong>
                  <span>{L("课程系统尚未返回体验课报告。", "The course report has not arrived yet.")}</span>
                </div>
              )}
            </section>
          )}
          {tab === "payment" && user.paymentLink && (
            <section className="drawer-section">
              <h3>{L("专属支付链接", "Personal payment link")}</h3>
              <div className="payment-card">
                <div><small>{L("链接编号", "Link ID")}</small><strong>{user.paymentLink.id}</strong></div>
                <div><small>{L("应收", "Total")}</small><strong>{user.paymentLink.currency} {user.paymentLink.total.toLocaleString()}</strong></div>
                <div><small>{L("已付首款", "First payment")}</small><strong>{user.paymentLink.currency} {user.paymentLink.paid.toLocaleString()}</strong></div>
                <div><small>{L("尾款", "Balance")}</small><strong>{user.paymentLink.currency} {(user.paymentLink.total - user.paymentLink.paid).toLocaleString()}</strong></div>
              </div>
            </section>
          )}
        </div>
        <footer className="drawer-actions">
          <button type="button" className="call wide" disabled={!user.phone} onClick={onCall}>
            <Icon name="phone" size={15}></Icon>{L("拨打", "Call")}
          </button>
          {action && action !== "followup" && (
            <button type="button" className="primary" onClick={() => onAction(action)}>
              {action === "meeting"
                ? meetingActionLabel(user, L)
                : action === "reassign"
                ? L("分配客户", "Assign customer")
                : tr(actionLabel[action], lang)}
            </button>
          )}
          {MEETING_ELIGIBLE_STATUSES.includes(user.status) && (
            <button type="button" className="secondary" onClick={() => onAction("reschedule")}>
              {L("改期预约", "Reschedule")}
            </button>
          )}
          {ACTIVE_TYPES.includes(user.type) && user.assignmentState !== "pool" && (
            <button type="button" className="secondary" onClick={() => onAction("reassign")}>
              {L("重新分配", "Reassign")}
            </button>
          )}
          {ACTIVE_TYPES.includes(user.type) && user.assignmentState !== "pool" && (
            <button type="button" className="secondary danger-button" onClick={() => onAction("return_pool")}>
              {L("退回公海", "Return to pool")}
            </button>
          )}
          {user.type === "paid" && (
            <button type="button" className="secondary" onClick={() => onAction("grant_course")}>
              {L("赠送课程", "Grant course")}
            </button>
          )}
          {user.type === "tracking_sales" && !user.paymentLink && (
            <button type="button" className="secondary" onClick={() => onAction("send_link")}>
              {L("发送专属链接", "Send payment link")}
            </button>
          )}
          {user.type === "tracking_sales" && (
            <button type="button" className="secondary" onClick={() => onAction("not_interested")}>
              {L("不感兴趣", "Not interested")}
            </button>
          )}
        </footer>
      </aside>
    </div>
  );
}

function CallDock({ call, user, lang, L, onHangup }) {
  if (!user) return null;
  return (
    <div className="call-dock">
      <span className="call-icon"><Icon name="phone" size={18}></Icon></span>
      <div>
        <strong>{call.state === "connected" ? L("通话中", "In call") : L("正在呼叫", "Calling")}</strong>
        <span>{user.name} · {call.phone}</span>
      </div>
      <b>{Math.floor(call.seconds / 60).toString().padStart(2, "0")}:{(call.seconds % 60).toString().padStart(2, "0")}</b>
      <button type="button" className="hangup" onClick={onHangup}>{L("挂断", "Hang up")}</button>
    </div>
  );
}

function ActionDialog({ dialog, lang, L, onClose, onSubmit }) {
  const user = dialog.user;
  const targets = dialog.users || (user ? [user] : []);
  const [when, setWhen] = useState("2026-12-06T10:00");
  const [amount, setAmount] = useState("24900");
  const [currency, setCurrency] = useState("THB");
  const [result, setResult] = useState("connected");
  const [detail, setDetail] = useState("");
  const [nextAt, setNextAt] = useState("");
  const [reason, setReason] = useState("");
  const [meetingTopic, setMeetingTopic] = useState(lang === "zh" ? `顾问咨询 - ${user?.name || ""}` : `Consultation - ${user?.name || ""}`);
  const [meetingStart, setMeetingStart] = useState((user?.verbalAppointmentAt || "2026-12-06T10:00").slice(0, 16));
  const [meetingDuration, setMeetingDuration] = useState("30");
  const [grantHours, setGrantHours] = useState("2");
  const [grantReason, setGrantReason] = useState("");
  const [assignmentOwner, setAssignmentOwner] = useState(user?.owner === "Linh" ? "Mai" : "Linh");
  const [assignmentReason, setAssignmentReason] = useState("");

  if (dialog.type === "assign" || dialog.type === "reassign") {
    return (
      <ModalShell
        title={dialog.type === "assign" ? L("分配客户", "Assign customers") : L("重新分配客户", "Reassign customers")}
        subtitle={targets.length > 1 ? L(`${targets.length} 位客户`, `${targets.length} customers`) : user?.name}
        onClose={onClose}
      >
        <div className="assignment-summary">
          {targets.slice(0, 4).map((item) => (
            <span key={item.id}>{item.name} · {item.owner || L("待分配", "Unassigned")}</span>
          ))}
          {targets.length > 4 && <small>{L(`另有 ${targets.length - 4} 位客户`, `${targets.length - 4} more customers`)}</small>}
        </div>
        <label className="field">
          <span>{L("分配给", "Assign to")}</span>
          <select value={assignmentOwner} onChange={(event) => setAssignmentOwner(event.target.value)}>
            <option value="Linh">Linh · {L("胡志明 / A 组", "Ho Chi Minh / Team A")}</option>
            <option value="Mai">Mai · {L("胡志明 / B 组", "Ho Chi Minh / Team B")}</option>
          </select>
        </label>
        <label className="field">
          <span>{L("分配原因", "Assignment reason")}</span>
          <textarea value={assignmentReason} onChange={(event) => setAssignmentReason(event.target.value)} placeholder={L("填写转派或分配原因", "Enter the assignment reason")}></textarea>
        </label>
        <p className="form-note">{L("分配后当前 CC、业务归属、待办和通知同步切换；首跟 CC 和历史成交不改变。", "Current owner, business ownership, tasks, and notifications move together. First CC and historical outcomes remain unchanged.")}</p>
        <footer>
          <button type="button" onClick={onClose}>{L("取消", "Cancel")}</button>
          <button type="button" className="primary" disabled={!assignmentReason.trim()} onClick={() => onSubmit({ owner: assignmentOwner, reason: assignmentReason.trim() })}>
            {L("确认分配", "Confirm assignment")}
          </button>
        </footer>
      </ModalShell>
    );
  }

  if (dialog.type === "return_pool") {
    return (
      <ModalShell
        title={L("退回公海", "Return to pool")}
        subtitle={targets.length > 1 ? L(`${targets.length} 位客户`, `${targets.length} customers`) : user?.name}
        onClose={onClose}
      >
        <div className="assignment-summary">
          {targets.slice(0, 4).map((item) => (
            <span key={item.id}>{item.name} · {item.owner || L("待分配", "Unassigned")}</span>
          ))}
          {targets.length > 4 && <small>{L(`另有 ${targets.length - 4} 位客户`, `${targets.length - 4} more customers`)}</small>}
        </div>
        <label className="field">
          <span>{L("退回原因", "Return reason")}</span>
          <textarea value={assignmentReason} onChange={(event) => setAssignmentReason(event.target.value)} placeholder={L("必填，用于交接和历史追溯", "Required for handover and audit history")}></textarea>
        </label>
        <p className="form-note">{L("客户保留阶段、状态和全部历史事实，当前 CC 清空并回到原组织公海；已付费、关闭和不可触达客户不会执行。", "Stage, status, and history are retained. The current owner is cleared and the lead returns to the original team pool. Paid, closed, and unreachable customers are excluded.")}</p>
        <footer>
          <button type="button" onClick={onClose}>{L("取消", "Cancel")}</button>
          <button type="button" className="primary" disabled={!assignmentReason.trim()} onClick={() => onSubmit({ reason: assignmentReason.trim() })}>
            {L("确认退回", "Confirm return")}
          </button>
        </footer>
      </ModalShell>
    );
  }

  if (dialog.type === "switch_call") {
    return (
      <ModalShell title={L("已有通话进行中", "Call already in progress")} onClose={onClose}>
        <p>{L("结束当前通话并呼叫新客户？", "End the current call and call this customer?")}</p>
        <footer>
          <button type="button" onClick={onClose}>{L("取消", "Cancel")}</button>
          <button type="button" className="primary" onClick={() => onSubmit({})}>{L("结束并拨打", "End and call")}</button>
        </footer>
      </ModalShell>
    );
  }

  if (dialog.type === "schedule") {
    return (
      <ModalShell title={L("安排试听", "Schedule trial")} subtitle={user.name} onClose={onClose}>
        <label className="field">
          <span>{L("口头预约时间", "Verbal appointment")}</span>
          <input type="datetime-local" value={when} onChange={(event) => setWhen(event.target.value)} />
        </label>
        <p className="form-note">{L("该时间仅代表口头约定，真实到课以课程系统记录为准。", "This is a verbal appointment. Actual attendance comes from the course system.")}</p>
        <footer>
          <button type="button" onClick={onClose}>{L("取消", "Cancel")}</button>
          <button type="button" className="primary" onClick={() => onSubmit({ when })}>{L("确认预约", "Confirm")}</button>
        </footer>
      </ModalShell>
    );
  }

  if (dialog.type === "payment_link") {
    return (
      <ModalShell title={L("发送专属销售链接", "Send payment link")} subtitle={user.name} onClose={onClose}>
        <div className="form-grid">
          <label className="field"><span>{L("应收金额", "Amount")}</span><input value={amount} onChange={(event) => setAmount(event.target.value)} /></label>
          <label className="field"><span>{L("币种", "Currency")}</span><select value={currency} onChange={(event) => setCurrency(event.target.value)}><option>THB</option><option>VND</option></select></label>
        </div>
        <p className="form-note">{L("链接生效后，系统自动将客户更新为“已发链接未付费”。", "Once active, the customer automatically moves to Link sent, unpaid.")}</p>
        <footer>
          <button type="button" onClick={onClose}>{L("取消", "Cancel")}</button>
          <button type="button" className="primary" onClick={() => onSubmit({ amount, currency })}>{L("生成并发送", "Generate and send")}</button>
        </footer>
      </ModalShell>
    );
  }

  if (dialog.type === "meeting") {
    return (
      <ModalShell title={L("创建 Lark 会议", "Create Lark Meeting")} subtitle={user.name} onClose={onClose}>
        <label className="field">
          <span>{L("会议主题", "Meeting topic")}</span>
          <input value={meetingTopic} onChange={(event) => setMeetingTopic(event.target.value)} />
        </label>
        <div className="form-grid">
          <label className="field">
            <span>{L("开始时间", "Start time")}</span>
            <input type="datetime-local" value={meetingStart} min={NOW.slice(0, 16)} onChange={(event) => setMeetingStart(event.target.value)} />
          </label>
          <label className="field">
            <span>{L("时长", "Duration")}</span>
            <select value={meetingDuration} onChange={(event) => setMeetingDuration(event.target.value)}>
              <option value="15">15 {L("分钟", "min")}</option>
              <option value="30">30 {L("分钟", "min")}</option>
              <option value="45">45 {L("分钟", "min")}</option>
              <option value="60">60 {L("分钟", "min")}</option>
            </select>
          </label>
        </div>
        <div className="form-grid">
          <label className="field"><span>{L("关联预约", "Linked appointment")}</span><input value={formatDateTime(user.verbalAppointmentAt, lang)} readOnly /></label>
          <label className="field"><span>{L("销售 Owner", "Sales owner")}</span><input value={user.owner} readOnly /></label>
        </div>
        <p className="form-note">{L("会议链接用于邀约沟通；真实到课仍以课程系统进入课堂为准。", "The meeting link supports scheduling and communication. Actual attendance still comes from the course system.")}</p>
        <footer>
          <button type="button" onClick={onClose}>{L("取消", "Cancel")}</button>
          <button
            type="button"
            className="primary"
            disabled={!meetingTopic.trim() || !meetingStart}
            onClick={() => onSubmit({
              topic: meetingTopic.trim(),
              startAt: meetingStart,
              duration: meetingDuration,
              owner: user.owner
            })}
          >
            {L("创建并复制链接", "Create and copy link")}
          </button>
        </footer>
      </ModalShell>
    );
  }

  if (dialog.type === "grant_course") {
    return (
      <ModalShell title={L("赠送课程", "Grant course")} subtitle={`${user.name} · ${user.courseEntitlements?.courseName || "Level 4"}`} onClose={onClose}>
        <div className="form-grid">
          <label className="field"><span>{L("当前课程", "Current course")}</span><input value={user.courseEntitlements?.courseName || "Level 4"} readOnly /></label>
          <label className="field"><span>{L("赠送课时", "Course hours")}</span><input type="number" min="1" max="24" value={grantHours} onChange={(event) => setGrantHours(event.target.value)} /></label>
        </div>
        <label className="field">
          <span>{L("赠送原因", "Grant reason")}</span>
          <textarea value={grantReason} onChange={(event) => setGrantReason(event.target.value)} placeholder={L("填写本次赠送原因", "Enter the reason for this grant")}></textarea>
        </label>
        <p className="form-note">{L("沿用现有课程权益规则、额度和操作权限；提交成功后立即刷新余额与历史记录。", "Existing course rules, limits, and permissions apply. Balance and history refresh after submission.")}</p>
        <footer>
          <button type="button" onClick={onClose}>{L("取消", "Cancel")}</button>
          <button type="button" className="primary" disabled={!grantReason.trim() || Number(grantHours) <= 0} onClick={() => onSubmit({ hours: grantHours, reason: grantReason.trim() })}>
            {L("确认赠送", "Confirm grant")}
          </button>
        </footer>
      </ModalShell>
    );
  }

  if (dialog.type === "complete_trial") {
    return (
      <ModalShell title={L("完成体验课", "Complete trial")} subtitle={user.name} onClose={onClose}>
        <p>{L("确认已完成体验课并进入追踪销售？", "Confirm the trial is complete and move to sales follow-up?")}</p>
        <footer>
          <button type="button" onClick={onClose}>{L("取消", "Cancel")}</button>
          <button type="button" className="primary" onClick={() => onSubmit({})}>{L("确认完成", "Confirm")}</button>
        </footer>
      </ModalShell>
    );
  }

  if (dialog.type === "not_interested") {
    return (
      <ModalShell title={L("标记不感兴趣", "Mark not interested")} subtitle={user.name} onClose={onClose}>
        <label className="field">
          <span>{L("跟进明细", "Follow-up detail")}</span>
          <textarea value={reason} onChange={(event) => setReason(event.target.value)} placeholder={L("记录客户拒绝原因", "Enter the reason")}></textarea>
        </label>
        <p className="form-note">{L("保存后客户将移出追踪销售并进入已关闭。", "The customer will leave sales follow-up and move to Closed.")}</p>
        <footer>
          <button type="button" onClick={onClose}>{L("取消", "Cancel")}</button>
          <button type="button" className="primary" onClick={() => onSubmit({ note: reason })}>{L("确认并移出", "Confirm and remove")}</button>
        </footer>
      </ModalShell>
    );
  }

  return (
    <ModalShell title={L("记录联系结果", "Log call result")} subtitle={user.name} onClose={onClose}>
      <label className="field">
        <span>{L("联系结果", "Result")}</span>
        <select value={result} onChange={(event) => setResult(event.target.value)}>
          <option value="connected">{L("已接通", "Connected")}</option>
          <option value="no_answer">{L("未接通", "No answer")}</option>
          <option value="invalid">{L("号码无效", "Invalid number")}</option>
        </select>
      </label>
      <label className="field">
        <span>{L("跟进明细", "Follow-up detail")}</span>
        <textarea value={detail} onChange={(event) => setDetail(event.target.value)}></textarea>
      </label>
      <label className="field">
        <span>{L("下次跟进时间", "Next follow-up")}</span>
        <input type="datetime-local" value={nextAt} onChange={(event) => setNextAt(event.target.value)} />
      </label>
      <footer>
        <button type="button" onClick={onClose}>{L("取消", "Cancel")}</button>
        <button type="button" className="primary" onClick={() => onSubmit({ result, detail, next: nextAt || null })}>{L("保存结果", "Save result")}</button>
      </footer>
    </ModalShell>
  );
}

function FilterDialog({ lang, L, value, onClose, onApply }) {
  const [source, setSource] = useState(value.source);
  const [minIntent, setMinIntent] = useState(value.minIntent);
  return (
    <ModalShell title={L("更多筛选", "More filters")} onClose={onClose}>
      <div className="form-grid">
        <label className="field">
          <span>{L("来源", "Source")}</span>
          <select value={source} onChange={(event) => setSource(event.target.value)}>
            <option value="">{L("全部来源", "All sources")}</option>
            {["TikTok", "Meta", "Facebook", "Landing", "Referral"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>{L("购买意向", "Purchase intent")}</span>
          <select value={minIntent} onChange={(event) => setMinIntent(event.target.value)}>
            <option value="">{L("不限", "Any")}</option>
            <option value="7">{L("≥ 7/10", "≥ 7/10")}</option>
            <option value="8">{L("≥ 8/10", "≥ 8/10")}</option>
            <option value="9">{L("≥ 9/10", "≥ 9/10")}</option>
          </select>
        </label>
      </div>
      <footer>
        <button type="button" onClick={() => onApply({ source: "", minIntent: "" })}>
          {L("重置", "Reset")}
        </button>
        <button type="button" className="primary" onClick={() => onApply({ source, minIntent })}>
          {L("应用筛选", "Apply")}
        </button>
      </footer>
    </ModalShell>
  );
}

function ModalShell({ title, subtitle, onClose, children }) {
  return (
    <div className="modal-layer">
      <button type="button" className="modal-scrim" onClick={onClose} aria-label="Close"></button>
      <div className="modal">
        <header>
          <div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>
          <button type="button" className="icon-button" onClick={onClose}><Icon name="close"></Icon></button>
        </header>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App></App>);
