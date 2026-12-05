(function () {
  const now = "2026-12-05T11:20:00";

  const typeMeta = {
    pending_booking: {
      label: { zh: "待预约", en: "To book" },
      tone: "blue"
    },
    waiting_trial: {
      label: { zh: "等待试听课", en: "Trial scheduled" },
      tone: "teal"
    },
    tracking_sales: {
      label: { zh: "追踪销售", en: "Sales follow-up" },
      tone: "violet"
    },
    paid: {
      label: { zh: "已付费", en: "Paid" },
      tone: "green"
    },
    closed: {
      label: { zh: "已关闭", en: "Closed" },
      tone: "gray"
    },
    invalid: {
      label: { zh: "不可触达", en: "Unreachable" },
      tone: "gray"
    }
  };

  const statusMeta = {
    uncalled: {
      type: "pending_booking",
      label: { zh: "今日未联系", en: "Not contacted today" },
      tone: "red"
    },
    multiple_unanswered: {
      type: "pending_booking",
      label: { zh: "多次未接通", en: "Multiple attempts" },
      tone: "amber"
    },
    connected_not_booked: {
      type: "pending_booking",
      label: { zh: "已接通未预约", en: "Connected, unbooked" },
      tone: "blue"
    },
    callback_due: {
      type: "pending_booking",
      label: { zh: "等待回拨", en: "Callback due" },
      tone: "cyan"
    },
    rebook_pending: {
      type: "pending_booking",
      label: { zh: "重约待排期", en: "Rebooking pending" },
      tone: "amber"
    },
    booked: {
      type: "waiting_trial",
      label: { zh: "已预约未到课", en: "Booked" },
      tone: "teal"
    },
    in_trial: {
      type: "waiting_trial",
      label: { zh: "试听中", en: "In trial" },
      tone: "green"
    },
    rescheduled: {
      type: "waiting_trial",
      label: { zh: "改期预约", en: "Rescheduled" },
      tone: "cyan"
    },
    attended_incomplete: {
      type: "waiting_trial",
      label: { zh: "已到课未完成", en: "Attended, unfinished" },
      tone: "violet"
    },
    overdue: {
      type: "waiting_trial",
      label: { zh: "逾期未到课", en: "No-show" },
      tone: "red"
    },
    unknown: {
      type: "tracking_sales",
      label: { zh: "未知", en: "Unknown" },
      tone: "gray"
    },
    high_intent: {
      type: "tracking_sales",
      label: { zh: "高意向", en: "High intent" },
      tone: "violet"
    },
    decision: {
      type: "tracking_sales",
      label: { zh: "待决策", en: "Decision pending" },
      tone: "blue"
    },
    link_sent_unpaid: {
      type: "tracking_sales",
      label: { zh: "已发链接未付费", en: "Link sent, unpaid" },
      tone: "blue"
    },
    deposit_paid_balance_due: {
      type: "tracking_sales",
      label: { zh: "已付首款待尾款", en: "First payment paid" },
      tone: "amber"
    },
    paid: {
      type: "paid",
      label: { zh: "已付费", en: "Paid" },
      tone: "green"
    },
    closed: {
      type: "closed",
      label: { zh: "已关闭", en: "Closed" },
      tone: "gray"
    },
    invalid: {
      type: "invalid",
      label: { zh: "不可触达", en: "Unreachable" },
      tone: "gray"
    }
  };

  const meetingStatusMeta = {
    scheduled: { zh: "待开始", en: "Scheduled", tone: "blue" },
    in_progress: { zh: "进行中", en: "In progress", tone: "green" },
    ended_pending: { zh: "已结束待判断", en: "Ended, pending review", tone: "amber" },
    attended: { zh: "已出勤", en: "Attended", tone: "green" },
    no_show: { zh: "未出勤", en: "No show", tone: "red" },
    cancelled: { zh: "已取消", en: "Cancelled", tone: "gray" },
    deleted: { zh: "已删除", en: "Deleted", tone: "gray" },
    sync_failed: { zh: "同步失败", en: "Sync failed", tone: "red" }
  };

  const trialReport = {
    level: "Level 4 · Trial Lesson",
    lesson: "Magic Shop",
    durationMinutes: 12,
    tasks: 7,
    speakingAttempts: 10,
    mastered: 2,
    needsReview: 2,
    accuracy: 0.8,
    dialogueTurns: 9,
    teacherGrade: "A",
    teacherComment: {
      zh: "建议从 Level 4 开始，已能跟随重复练习并主动开口，购物表达完成得很好。",
      en: "Recommended to start at Level 4. The student followed repetition drills, spoke proactively, and used shopping expressions well."
    }
  };

  const users = [
    {
      id: "L001",
      name: "Trúc Anh",
      parent: "Nguyễn Thu Hà",
      uid: "81992057",
      phone: "+84 81 992 057",
      owner: "Linh",
      source: "TikTok",
      type: "pending_booking",
      status: "uncalled",
      intent: 8,
      nextFollowupAt: "2026-12-05T08:50:00",
      lastTouchAt: null,
      followupDetail: { zh: "完成首次外呼，确认年级和学习目标", en: "Make first call and confirm grade and learning goal" }
    },
    {
      id: "L002",
      name: "Minh Quân",
      parent: "Trần Bảo Châu",
      uid: "088319421",
      phone: "+84 88 319 421",
      owner: "Mai",
      source: "Facebook",
      type: "pending_booking",
      status: "uncalled",
      intent: 7,
      nextFollowupAt: "2026-12-05T09:00:00",
      lastTouchAt: null,
      followupDetail: { zh: "首次外呼；家长晚间更方便", en: "Make first call; parent prefers the evening" }
    },
    {
      id: "L003",
      name: "Gia Bảo",
      parent: "Lê Minh Tâm",
      uid: "081274440",
      phone: "+84 81 274 440",
      owner: "Linh",
      source: "Meta",
      type: "pending_booking",
      status: "connected_not_booked",
      intent: 6,
      nextFollowupAt: "2026-12-05T11:00:00",
      lastTouchAt: "2026-12-05T10:36:00",
      followupDetail: { zh: "确认周三、周五晚间试听时段", en: "Confirm Wednesday or Friday evening trial slot" }
    },
    {
      id: "L004",
      name: "Mai Chi",
      parent: "Phạm Ngọc Lan",
      uid: "090871122",
      phone: "+84 90 871 122",
      owner: "Linh",
      source: "TikTok",
      type: "pending_booking",
      status: "callback_due",
      intent: 7,
      nextFollowupAt: "2026-12-05T11:45:00",
      lastTouchAt: "2026-12-05T10:24:00",
      followupDetail: { zh: "午休后回拨，确认周末体验时间", en: "Call back after lunch to confirm weekend trial" }
    },
    {
      id: "L005",
      name: "Thảo Nhi",
      parent: "Đặng Thu Hương",
      uid: "091736340",
      phone: "+84 91 736 340",
      owner: "Mai",
      source: "TikTok",
      type: "pending_booking",
      status: "rebook_pending",
      intent: 6,
      nextFollowupAt: "2026-12-05T15:00:00",
      lastTouchAt: "2026-12-03T18:40:00",
      followupDetail: { zh: "补录新的试听日期", en: "Capture a new trial date" }
    },
    {
      id: "L006",
      name: "Hà My",
      parent: "Vũ Thanh Mai",
      uid: "096353118",
      phone: "+84 96 353 118",
      owner: "Mai",
      source: "Meta",
      type: "pending_booking",
      status: "multiple_unanswered",
      intent: 5,
      nextFollowupAt: "2026-12-04T19:30:00",
      lastTouchAt: "2026-12-04T19:18:00",
      followupDetail: { zh: "尝试晚间重拨窗口", en: "Try the evening redial window" }
    },
    {
      id: "L007",
      name: "Khánh An",
      parent: "Đỗ Hoàng Yến",
      uid: "098329244",
      phone: "+84 98 329 244",
      owner: "Linh",
      source: "Landing",
      type: "waiting_trial",
      status: "booked",
      intent: 8,
      verbalAppointmentAt: "2026-12-05T13:00:00",
      nextFollowupAt: "2026-12-05T12:45:00",
      lastTouchAt: "2026-12-04T20:10:00",
      followupDetail: { zh: "课前确认设备与课堂入口", en: "Confirm device and classroom access before class" }
    },
    {
      id: "L008",
      name: "Hà An",
      parent: "Trần Ngọc Mai",
      uid: "097351826",
      phone: "+84 97 351 826",
      owner: "Linh",
      source: "TikTok",
      type: "waiting_trial",
      status: "in_trial",
      intent: 8,
      verbalAppointmentAt: "2026-12-05T13:30:00",
      courseEnteredAt: "2026-12-05T11:04:00",
      courseLiveStatus: "in_class",
      courseEndsAt: "2026-12-05T11:40:00",
      nextFollowupAt: "2026-12-05T11:40:00",
      lastTouchAt: "2026-12-05T10:52:00",
      followupDetail: { zh: "等待试听结束并回填课堂结果", en: "Wait for trial to end and record class result" }
    },
    {
      id: "L009",
      name: "Hoàng Yến",
      parent: "Lưu Quỳnh Anh",
      uid: "093512816",
      phone: "+84 93 512 816",
      owner: "Mai",
      source: "Meta",
      type: "waiting_trial",
      status: "rescheduled",
      intent: 7,
      verbalAppointmentAt: "2026-12-06T10:30:00",
      nextFollowupAt: "2026-12-06T10:10:00",
      lastTouchAt: "2026-12-04T20:25:00",
      meeting: {
        id: "MTG-0926",
        calendarEventId: "EVT-0209",
        topic: { zh: "顾问咨询 - Hoàng Yến", en: "Consultation - Hoàng Yến" },
        startAt: "2026-12-06T10:30:00",
        duration: 30,
        owner: "Mai",
        state: "scheduled",
        joinUrl: "https://meetings.larksuite.com/m/0926"
      },
      followupDetail: { zh: "明天课前再次确认", en: "Confirm again before tomorrow's class" }
    },
    {
      id: "L010",
      name: "An Nhiên",
      parent: "Nguyễn Mỹ Duyên",
      uid: "070119820",
      phone: "+84 70 119 820",
      owner: "Mai",
      source: "Landing",
      type: "waiting_trial",
      status: "attended_incomplete",
      intent: 8,
      verbalAppointmentAt: "2026-12-05T10:00:00",
      courseEnteredAt: "2026-12-05T10:02:00",
      nextFollowupAt: "2026-12-05T11:00:00",
      lastTouchAt: "2026-12-05T10:02:00",
      followupDetail: { zh: "回填体验课完成情况和课堂反馈", en: "Complete trial lesson result and feedback" }
    },
    {
      id: "L011",
      name: "Tuấn Kiệt",
      parent: "Huỳnh Ngọc Hà",
      uid: "033902571",
      phone: "+84 33 902 571",
      owner: "Linh",
      source: "Facebook",
      type: "waiting_trial",
      status: "overdue",
      intent: 7,
      verbalAppointmentAt: "2026-12-05T09:00:00",
      nextFollowupAt: "2026-12-05T09:15:00",
      lastTouchAt: "2026-12-05T08:35:00",
      followupDetail: { zh: "确认未到课原因并重约", en: "Confirm no-show reason and rebook" }
    },
    {
      id: "L012",
      name: "Bảo Lam",
      parent: "Phạm Minh Châu",
      uid: "090582741",
      phone: "+84 90 582 741",
      owner: "Mai",
      source: "Facebook",
      type: "tracking_sales",
      status: "unknown",
      intent: 6,
      trialCompletedAt: "2026-12-04T16:12:00",
      nextFollowupAt: "2026-12-05T12:30:00",
      lastTouchAt: "2026-12-05T09:18:00",
      followupDetail: { zh: "", en: "" }
    },
    {
      id: "L013",
      name: "Minh Anh",
      parent: "Lý Phương Thảo",
      uid: "099126118",
      phone: "+84 99 126 118",
      owner: "Linh",
      source: "Referral",
      type: "tracking_sales",
      status: "high_intent",
      intent: 9,
      trialCompletedAt: "2026-12-04T20:00:00",
      nextFollowupAt: "2026-12-05T12:00:00",
      lastTouchAt: "2026-12-04T20:18:00",
      followupDetail: { zh: "已发送 6/12 月方案，等待家长反馈；主要异议为上课时间", en: "6- and 12-month plans sent; waiting for feedback; schedule is the main concern" },
      report: trialReport
    },
    {
      id: "L014",
      name: "Mai Phương",
      parent: "Trương Hải Yến",
      uid: "097218831",
      phone: "+84 97 218 831",
      owner: "Mai",
      source: "Referral",
      type: "tracking_sales",
      status: "decision",
      intent: 8,
      trialCompletedAt: "2026-12-03T19:00:00",
      nextFollowupAt: "2026-12-05T15:00:00",
      lastTouchAt: "2026-12-05T09:10:00",
      followupDetail: { zh: "方案已讲解，客户倾向 6 个月套餐，等待家人确认", en: "Plan presented; customer prefers 6 months; waiting for family approval" }
    },
    {
      id: "L015",
      name: "Hải Nam",
      parent: "Đào Thu Cúc",
      uid: "088201145",
      phone: "+84 88 201 145",
      owner: "Linh",
      source: "Meta",
      type: "tracking_sales",
      status: "link_sent_unpaid",
      intent: 9,
      trialCompletedAt: "2026-12-02T19:12:00",
      nextFollowupAt: "2026-12-05T16:30:00",
      lastTouchAt: "2026-12-05T10:42:00",
      followupDetail: { zh: "客户已确认 12 个月方案，专属链接已发出，等待支付", en: "12-month plan confirmed; payment link sent and unpaid" },
      paymentLink: {
        id: "PAYLINK-0188",
        total: 24900,
        paid: 0,
        currency: "THB",
        expiresAt: "2026-12-08T23:59:00"
      }
    },
    {
      id: "L016",
      name: "Quỳnh Anh",
      parent: "Nguyễn Kim Oanh",
      uid: "090551284",
      phone: "+84 90 551 284",
      owner: "Mai",
      source: "TikTok",
      type: "tracking_sales",
      status: "deposit_paid_balance_due",
      intent: 7,
      trialCompletedAt: "2026-12-03T20:12:00",
      nextFollowupAt: "2026-12-06T11:00:00",
      lastTouchAt: "2026-12-05T09:35:00",
      followupDetail: { zh: "专属链接已收到 2,000 THB 首款，剩余尾款待支付", en: "First payment of THB 2,000 received; balance due" },
      paymentLink: {
        id: "PAYLINK-0163",
        total: 24900,
        paid: 2000,
        currency: "THB",
        expiresAt: "2026-12-08T23:59:00"
      }
    },
    {
      id: "L017",
      name: "Ngọc Mai",
      parent: "Phan Thị Hồng",
      uid: "064381199",
      phone: "+84 64 381 199",
      owner: "Mai",
      source: "Referral",
      type: "paid",
      status: "paid",
      intent: 10,
      nextFollowupAt: null,
      lastTouchAt: "2026-12-05T09:30:00",
      courseEntitlements: {
        courseName: "Level 4",
        remainingHours: 18,
        totalHours: 24,
        records: [
          {
            id: "LEGACY-GRANT-2118",
            type: { zh: "赠送课时", en: "Course hours granted" },
            amount: 2,
            reason: { zh: "迁移前活动赠课", en: "Pre-migration campaign grant" },
            operator: "Mai",
            occurredAt: "2026-11-26T16:20:00",
            source: "migration"
          },
          {
            id: "ORDER-20261118-071",
            type: { zh: "订单开通", en: "Order activated" },
            amount: 22,
            reason: { zh: "12 个月正式课", en: "12-month formal course" },
            operator: "系统",
            occurredAt: "2026-11-18T10:00:00",
            source: "legacy"
          }
        ]
      },
      followupDetail: { zh: "已支付，进入售后服务", en: "Paid; moved to after-sales service" }
    },
    {
      id: "L018",
      name: "Đức Long",
      parent: "Võ Bảo Anh",
      uid: "090671282",
      phone: "+84 90 671 282",
      owner: "Mai",
      source: "TikTok",
      type: "closed",
      status: "closed",
      intent: 3,
      nextFollowupAt: null,
      lastTouchAt: "2026-12-03T16:00:00",
      followupDetail: { zh: "家长明确表示暂不感兴趣", en: "Parent explicitly declined for now" }
    },
    {
      id: "L019",
      name: "Khôi Nguyên",
      parent: "Lê Thanh Bình",
      uid: "089423115",
      phone: "",
      owner: "Linh",
      source: "Facebook",
      type: "invalid",
      status: "invalid",
      intent: 4,
      nextFollowupAt: null,
      lastTouchAt: "2026-12-02T18:00:00",
      followupDetail: { zh: "号码无效，停止自动外呼", en: "Invalid number; automatic calling stopped" }
    },
    {
      id: "L020",
      name: "Lan Nhi",
      parent: "Bùi Thanh Hà",
      uid: "077410522",
      phone: "+84 77 410 522",
      owner: "",
      firstOwner: "",
      source: "Landing",
      type: "pending_booking",
      status: "uncalled",
      intent: 6,
      assignmentState: "pool",
      organization: { zh: "越南业务线 / 胡志明 / A 组", en: "Vietnam / Ho Chi Minh / Team A" },
      poolReason: { zh: "无跟进超时，自动掉库", en: "Automatically returned after no follow-up" },
      enteredPoolAt: "2026-12-05T10:55:00",
      nextFollowupAt: "2026-12-05T10:55:00",
      lastTouchAt: null,
      followupDetail: { zh: "等待重新分配", en: "Waiting for assignment" }
    }
  ];

  window.CRM_DATA = {
    now,
    today: "2026-12-05",
    metrics: {
      calls: 10,
      connected: 5,
      appointments: 7,
      deals: 2,
      gmv: 89999,
      currency: "THB"
    },
    typeMeta,
    statusMeta,
    meetingStatusMeta,
    users: users.map((user, index) => ({
      ...user,
      firstOwner: user.firstOwner || user.owner || null,
      registeredAt:
        user.registeredAt ||
        `2026-11-${String(18 + (index % 12)).padStart(2, "0")}T10:00:00`
    }))
  };
})();
