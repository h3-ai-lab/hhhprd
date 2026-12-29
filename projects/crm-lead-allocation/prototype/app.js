"use strict";
const $ = (s) => document.querySelector(s),
  copy = (x) => JSON.parse(JSON.stringify(x)),
  esc = (x) =>
    String(x)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
const key = "dino.allocation.v1";
let db = JSON.parse(localStorage.getItem(key) || "null") || {
  en: false,
  line: 0,
  user: 0,
  books: {},
};
const t = (x) => String(x).split("|")[db.en ? 1 : 0] ?? String(x).split("|")[0],
  store = () => localStorage.setItem(key, JSON.stringify(db));
const lines = [
    "越南|Vietnam",
    "泰国|Thailand",
    "马来西亚|Malaysia",
    "印度尼西亚|Indonesia",
    "新加坡|Singapore",
    "沙特阿拉伯|Saudi Arabia",
  ],
  zones = [7, 7, 8, 7, 8, 3];
const users = [
  "An · 运营|An · Operations",
  "Mai · 业务线管理员|Mai · Administrator",
  "Linh · 销售组长|Linh · Team lead",
  "Hà · CC",
  "Thu · 业务线管理员|Thu · Administrator",
];
const admin = () => [1, 4].includes(db.user),
  operator = () => db.user === 0 || admin();
const tabs = [
  "总量与配额|Volume & quotas",
  "CC 身份|CC eligibility",
  "分配策略|Allocation strategies",
  "进线试算|Simulator",
  "分配记录|Decisions",
  "版本审批|Approvals",
];
const icons = [
  "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  "M4 21a8 7 0 0 1 16 0M12 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8",
  "M3 6h9m4 0h5M3 12h4m4 0h10M3 18h10m4 0h4M12 4v4m-5 2v4m6 2v4",
  "M4 4h16v16H4zM10 8l6 4-6 4z",
  "M3 12a9 9 0 1 0 3-7L3 8m0-5v5h5m4-1v5l4 2",
  "M5 3h14v18H5zM8 12l3 3 5-6",
];
const tasks = [
    "CC 新线索|CC leads",
    "TMK 新线索|TMK leads",
    "CC 承接 TMK 预约|TMK handoff to CC",
  ],
  modes = [
    "加权平滑轮转|Smooth weighted round robin",
    "单次加权随机|Weighted random",
    "承接优先序|Handoff priority",
  ];
const strategyNames = [...tasks, "新 CC 存量线索|Existing leads for new CCs"];
const stockTask = tasks.length;
const stockHash = "#new-cc-stock";
const metrics = [
  [
    "近 7 天本人跟进并约课的净成交额|7-day net sales from own follow-ups and bookings",
    "只算这位 CC 自己跟进、自己约课、成交也记在本人名下的订单。TMK 约好再转给 CC 的客户不算。看过去 7 个完整自然日内付款的订单，每单只算一次，扣掉退款，最低按 0 算。比如收款 7,000，退款 1,000，净收 6,000。同业务线符合条件的 CC 最高净收 10,000，这项就得 60 分。最高为 0 时每人 50 分。|Count payments in the last 7 complete days only if this CC followed up, booked the session and received credit for the sale. Exclude TMK handoffs. Count each order once after refunds, with a minimum total of zero. Net sales of 6,000 against the Business Line high of 10,000 earn 60 points. If the high is zero, everyone gets 50.",
  ],
  [
    "14 天新线索转化率|14-day lead conversion",
    "看首次分给这位 CC 的新线索，给每条完整 7 天时间。只统计这 7 天在最近 14 天内结束的线索。比如 20 条中有 3 条在这 7 天内由本人促成首购，转化率就是 15%。不含公海存量和 TMK 转交预约。|Take new leads first assigned to this CC whose 7-day window ended in the past 14 days. If the CC closed 3 first purchases out of 20 within those windows, the rate is 15%. Exclude existing leads and TMK handoffs.",
  ],
  [
    "服务过程质量|Service quality",
    "看近 14 天的三件事。该打的客户里，有多少在分配后 2 个工作小时内拨过，占 40%。拨过的客户里，有多少接通过，占 30%。自己约的课里，到时间后有多少人来上课，占 30%。|14 days. First call within two working hours × 40% + connected leads per dialed lead × 30% + attendance per due self-booking × 30%.",
  ],
  [
    "线索转确认预约率|Confirmed booking rate",
    "7 天内确认预约的线索数 ÷ 近 14 天观察期已满的所获新线索数。|Leads confirmed within 7 days / assigned leads whose window ended in the last 14 days.",
  ],
  [
    "确认预约到课率|Confirmed booking attendance",
    "近 14 天本人转交预约的实际到课数 ÷ 已到计划结束的确认预约数。|Attended handoffs / confirmed handoffs due in the last 14 days.",
  ],
  [
    "排班时段利用率|Shift utilization",
    "近 14 天约课和跟进的去重分钟数 ÷ 扣除休假和休息的排班分钟数。|Unique booking and follow-up minutes / available shift minutes excluding breaks and leave over 14 days.",
  ],
  [
    "TMK 预约到课率|TMK booking attendance",
    "近 14 天本人承接的转交预约到课数 ÷ 已到期的转交确认预约数。|Attended bookings / due confirmed bookings received from TMK over 14 days.",
  ],
  [
    "承接预约成交率|Handoff conversion",
    "到课后 7 天内成交的转交预约数 ÷ 近 14 天归因期已满的到课转交预约数。|Handoffs converted within 7 days of attendance / attended handoffs whose window ended in the last 14 days.",
  ],
  [
    "可用承接余量|Free slot share",
    "服务日剩余完整时段数 ÷ 当日可用完整时段数，按每场至少预留的时间划分。|Remaining full service slots / available full slots on the service date, using the minimum service length.",
  ],
];
const fields = {
  cc: ["CC 占比|CC share", 0, 100, "%"],
  c: ["CC 新线索|CC leads", 0, 999],
  m: ["TMK 新线索|TMK leads", 0, 999],
  a: ["承接 TMK 预约|TMK handoffs", 0, 999, "场|bookings"],
  total: ["每人总量|Total per person", 0, 999],
  cut: ["CC 停接新线索|CC new lead cutoff"],
  check: ["当天预约复查时间|Booking recheck time"],
  gap: ["每场预约至少预留|Minimum time per booking", 1, 240, "分钟|min"],
  wait: ["新线索等待多久提醒组长|Notify supervisor after", 1, 1440, "分钟|min"],
  toC: ["TMK 接不了时，允许 CC 代接|Allow CCs to cover for TMKs"],
  toT: ["CC 接不了时，允许 TMK 代接|Allow TMKs to cover for CCs"],
  leave: [
    "全部合格 CC 整日请假且无 TMK 可接时，允许分给休假 CC|Allow CCs on full-day leave to cover if all eligible CCs are on leave and no TMK is available",
  ],
  orders: ["转为老 CC 所需成交|Orders needed to qualify", 1, 100, "单|orders"],
  age: [
    "用户注册已超过|Days since registration must exceed",
    0,
    3650,
    "天|days",
  ],
  stockAuto: [
    "自动给新 CC 分配公海存量|Automatically assign existing leads to new CCs",
  ],
  stockDaily: ["每日存量上限|Existing leads per day", 1, 999, "条|leads"],
  stockBatch: ["每批上限|Leads per batch", 1, 999, "条|leads"],
  days: ["连续有效工作日无单|No orders for", 1, 365, "天|workdays"],
  leads: [
    "上次成交后获新线索仍无单|New leads without an order",
    1,
    9999,
    "条|leads",
  ],
};
const initial = {
  cc: 70,
  c: 30,
  m: 40,
  a: 8,
  total: 45,
  cut: "17:00",
  check: "16:30",
  gap: 60,
  wait: 15,
  toC: true,
  toT: true,
  leave: false,
  orders: 1,
  age: 30,
  stockAuto: false,
  stockDaily: 30,
  stockBatch: 10,
  days: 7,
  leads: 60,
};
[45, 35, 20, 50, 30, 20, 40, 45, 15].forEach((v, i) => {
  initial["w" + i] = v;
  fields["w" + i] = [metrics[i][0], 0, 100, "%"];
});
[0, 0, 2].forEach((v, i) => {
  initial["mode" + i] = v;
  fields["mode" + i] = [tasks[i]];
});
fields.handoffNew = [
  "预约二次分配采用新选人策略|Use new matching rules for handoffs",
];
initial.handoffNew = false;
setupMembers();
const events = [
  "普通新线索|New lead",
  "指定导入|Directed import",
  "回收存量|Recycled lead",
  "暂定预约|Tentative booking",
  "确认预约|Confirmed booking",
  "预约改期|Reschedule",
  "重复进线|Duplicate",
  "首呼超时|First call overdue",
  "预约取消|Booking cancellation",
  "新 CC 存量分配|New CC batches",
];
const guards = [
  "无保护|None",
  "转介绍|Referral",
  "已付费|Paid",
  "已关闭|Closed",
  "专属保护|Exclusive follow-up",
  "CC 锁定|CC lock",
  "有效支付链接|Active payment link",
  "有效预约|Active booking",
  "状态未同步|Status unavailable",
];
const availability = [
  "正常|Available",
  "首位请假|First on leave",
  "CC 全员休假|All CCs on leave",
  "全员休假|Everyone on leave",
  "CC 满额|CC full",
  "TMK 满额|TMK full",
  "双池满额|Both full",
  "首位停用|First disabled",
  "首位零权重|First weight zero",
  "首位近 5 天无单且共同额度已满|First has reached the 5-day no-sale cap",
];
const channels = [
  "业务线范围|Business line",
  "指定小组 A|Group A only",
  "指定小组 B|Group B only",
  "指定小组无人|Empty group",
];
const meeting = [
  "未创建会议|No meeting",
  "取消成功|Cancellation succeeds",
  "取消失败|Cancellation fails",
  "已有出勤|Attendance recorded",
  "模拟 TMK 免转移|Simulate exemption",
  "会议状态未同步|Meeting status unknown",
];
const outcomes = [
  "已分配|Assigned",
  "待分配|Queued",
  "需处理|Action needed",
  "保留归属|Retained",
  "留在公海|Left in pool",
];
const states = [
  "生效中|Live",
  "历史|Archived",
  "审批中|In review",
  "待生效|Scheduled",
  "已驳回|Rejected",
  "已撤回|Withdrawn",
];
const names = [
  ["Ngọc", "Mai", "Linh", "Hà"],
  ["Trang", "Bình", "Linh", "Duy"],
  ["Ngọc", "Mai", "Linh", "Hà"],
];
const matrix = [
  [
    [90, 84, 88],
    [80, 92, 70],
    [70, 65, 90],
    [61, 62, 73],
  ],
  [
    [94, 78, 82],
    [86, 91, 74],
    [73, 88, 90],
    [71, 75, 67],
  ],
  [
    [88, 92, 75],
    [95, 76, 70],
    [78, 84, 96],
    [70, 64, 78],
  ],
];
const fresh = () => ({
  event: 0,
  guard: 0,
  staff: 0,
  channel: 0,
  n: 10,
  time: "15:30",
  stock: 35,
  meeting: 0,
  tmk: 0,
  holder: 0,
  window: 0,
  attempt: 1,
  compareHandoff: 0,
  start: "19:30",
  seed: 87,
  at: 0,
});
const now = (plus = 0) =>
  new Date(Date.now() + zones[db.line] * 3600000 + plus * 86400000)
    .toISOString()
    .slice(0, 16)
    .replace("T", " ");
let replay = false;
let comparison = 0,
  drawSeed = 90;
let tab = 0,
  task = 0,
  sim = fresh(),
  pick = 0,
  filter = 0,
  search = "",
  page = 0,
  dialog = "",
  memo = "",
  book,
  d,
  plan,
  focusRecord = null;
const sessions = {},
  sum = (a) => a.reduce((a, b) => a + b, 0),
  fmt = (v) => Number(v.toFixed(3)),
  clock = (s) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3));
const live = () => book.versions.find((v) => v.status === 0),
  pending = () => book.versions.find((v) => [2, 3].includes(v.status)),
  edit = () => operator() && !pending();
function openLine() {
  const day = now().slice(0, 10);
  if (!db.books[db.line]) {
    const carried =
      db.line === 0 ? { u_cc02_c: 18, u_cc02_wc: 85, u_cc04_c: unlimited } : {};
    const rule = { ...initial, ...carried, cc: 75, stockAuto: db.line === 0 },
      vers = [
        {
          id: 3,
          status: 0,
          rule,
          by: 0,
          reviewer: 1,
          date: now(-1).slice(0, 10),
          reason: "配额更新|Quota update",
        },
        {
          id: 2,
          status: 1,
          rule: { ...rule, cc: 80, stockAuto: false },
          by: 0,
          reviewer: 1,
          date: now(-2).slice(0, 10),
          reason: "启用分配|Enable routing",
        },
      ];
    db.books[db.line] = {
      versions: vers,
      day,
      plan: 120,
      draft: { ...initial, ...carried, stockAuto: rule.stockAuto },
      records: [],
    };
    seedRecords(db.books[db.line], rule);
  }
  book = db.books[db.line];
  for (const rule of [book.draft, ...book.versions.map((v) => v.rule)]) {
    rule.handoffNew ??= false;
    for (const key of Object.keys(memberFields)) rule[key] ??= inherit;
    rule.stockAuto ??= false;
    rule.stockDaily ??= 30;
    rule.stockBatch ??= 10;
  }
  if (book.day !== day) {
    book.day = day;
    book.plan = "";
    delete sessions[db.line];
  }
  const next = pending();
  if (next?.status === 3 && next.date <= day) {
    live().status = 1;
    next.status = 0;
    book.draft = copy(next.rule);
    delete sessions[db.line];
  }
  d = sessions[db.line] ??= copy(book.draft);
  plan = book.plan;
  store();
}
function status(i, x) {
  if (i > 3) return "new";
  if (i === 3) return x.orders <= 1 ? "promote" : "new";
  return [2, 4, 6][i] >= x.days || [18, 36, 52][i] >= x.leads
    ? "demote"
    : "old";
}
const score = (p, i, x) =>
  Number(
    (sum(matrix[p][i].map((v, j) => v * x["w" + (p * 3 + j)])) / 100).toFixed(
      2,
    ),
  );
const weightSum = (p, x) =>
  sum([0, 1, 2].map((i) => Number(x["w" + (p * 3 + i)])));
function issues(x, stockOnly = false) {
  const keys = stockOnly
    ? ["age", "stockBatch", "stockDaily", "orders", "total"]
    : Object.keys(x);
  const bad = keys.filter((k) => {
    if (memberFields[k]) return !validSetting(memberFields[k], x[k]);
    const [label, min, max] = fields[k];
    return min != null
      ? !Number.isInteger(x[k]) || x[k] < min || x[k] > max
      : x[k] === "";
  });
  const out = bad.map((k) => t(fields[k][0]) + " " + t("输入无效|invalid"));
  if (x.stockBatch > x.stockDaily)
    out.push(
      t(
        "每批上限不能超过每日存量上限|Batch size cannot exceed the daily limit",
      ),
    );
  if (stockOnly) return out;
  for (let p = 0; p < 3; p++)
    if (weightSum(p, x) !== 100)
      out.push(
        t(tasks[p]) + " " + t("权重合计须为 100%|weights must total 100%"),
      );
  if (!hasLeadRoute(x, 0) && !hasLeadRoute(x, 1))
    out.push(t("没有可用的新线索路径|No eligible lead route"));
  return out;
}
function simulate(x, q) {
  if (q.event === 9) return [stockRun(x, q)];
  const who = names[1][q.tmk ?? 0],
    keptCC = q.event === 5 && !q.holder,
    prior = keptCC ? "Mai" : who;
  const exempt = q.exemptAtTrigger ?? !!book?.exempt?.[q.tmk ?? 0];
  const originalHandoff =
    [4, 5].includes(q.event) &&
    (q.compareHandoff === 1 || (!q.compareHandoff && !x.handoffNew));
  const handoffGap = originalHandoff ? 30 : Math.max(30, x.gap);
  const out = [],
    credit = [0, 0],
    ledger = [{}, {}, {}],
    used = {},
    byTask = [{}, {}, {}];
  let seed = q.seed;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const tie = Number(q.day ?? now().slice(8, 10));
  function pool(p, relax = false) {
    return names[p].map((name, i) => {
      const ci = names[0].indexOf(name),
        points =
          originalHandoff && p === 2 ? previousHandoff[i] : weightFor(x, p, i),
        count = byTask[p][name] || 0,
        limit =
          originalHandoff && p === 2 ? Infinity : capFor(x, name, limitKeys[p]),
        totalCap =
          originalHandoff && p === 2 ? Infinity : capFor(x, name, "total");
      let reason = "";
      if (
        q.channel === 3 ||
        (q.channel === 1 && i > 1) ||
        (q.channel === 2 && i < 2)
      )
        reason = "小组不匹配|Outside group";
      else if (q.staff === 7 && !i) reason = "停用|Disabled";
      else if (q.staff === 9 && p !== 1 && !i)
        reason =
          "新线索与预约共用的 5 条额度已满|Shared cap of 5 leads and handoffs reached";
      else if ((q.staff === 8 && !i) || !points) reason = "零权重|Zero weight";
      else if (
        !(p === 2 && originalHandoff) &&
        ci !== -1 &&
        status(ci, x) !== "old"
      )
        reason = "新 CC 或次日生效|New or not yet eligible";
      else if (p === 0 && q.time >= x.cut) reason = "已过停接时间|Past cutoff";
      else if (
        (used[name] || 0) >= totalCap ||
        count >= limit ||
        q.staff === 6 ||
        (q.staff === 4 && p !== 1) ||
        (q.staff === 5 && p === 1)
      )
        reason = "已满额|At capacity";
      else if (
        !relax &&
        ((q.staff === 1 && !i) || (q.staff === 2 && ci !== -1) || q.staff === 3)
      )
        reason = "整日休假|On leave";
      else if (
        p === 2 &&
        i === 0 &&
        clock(q.start) < 1140 + handoffGap &&
        clock(q.start) + handoffGap > 1140
      )
        reason = "19:00 档期冲突|19:00 conflict";
      else if (q.event === 7 && i === 0) reason = "原负责人|Original owner";
      return {
        name,
        i,
        points,
        reason,
        count,
        source:
          originalHandoff && p === 2
            ? "原承接规则|Original"
            : x[personalKey(memberOf(name), weightKeys[p])] >= 0
              ? "手动|Manual"
              : "自动|Auto",
        room:
          q.staff === 9 && p !== 1 && !i
            ? 0
            : originalHandoff && p === 2
              ? "—"
              : Math.max(
                  0,
                  Math.min(limit - count, totalCap - (used[name] || 0)),
                ),
      };
    });
  }
  function select(p, rows) {
    const eligible = rows.filter((a) => !a.reason),
      mode = originalHandoff && p === 2 ? 2 : x["mode" + p],
      total = sum(eligible.map((a) => a.points));
    if (!eligible.length) return {};
    let winner, detail;
    if (mode === 2) {
      winner = eligible
        .slice()
        .sort(
          (a, b) => b.points - a.points || a.count - b.count || a.i - b.i,
        )[0];
      detail =
        "承接分优先，同分依次看当日预约数、上次承接时间和编号|Score, then fewer bookings, earliest previous handoff and ID";
    } else if (mode === 1) {
      const r = rand();
      let b = 0;
      for (const a of eligible) {
        const end = b + a.points / total;
        if (r < end || a === eligible.at(-1)) {
          winner = a;
          detail =
            "抽取点 " +
            fmt(r) +
            " ∈ [" +
            fmt(b) +
            ", " +
            fmt(end) +
            ")|Draw " +
            fmt(r) +
            " ∈ [" +
            fmt(b) +
            ", " +
            fmt(end) +
            ")";
          break;
        }
        b = end;
      }
    } else {
      for (const a of eligible) {
        a.balance = (ledger[p][a.name] || 0) + a.points / total;
        ledger[p][a.name] = a.balance;
      }
      const ordered = eligible
        .slice(tie % eligible.length)
        .concat(eligible.slice(0, tie % eligible.length));
      winner = ordered.reduce((a, b) => (b.balance > a.balance + 1e-9 ? b : a));
      ledger[p][winner.name]--;
      const line = eligible
        .map((a) => a.name + " " + fmt(a.balance))
        .join(" / ");
      detail =
        "累计值 " +
        line +
        "，选中后扣 1|Credits " +
        line +
        ", deduct 1 from winner";
    }
    return { winner, detail };
  }
  for (let j = 0; j < (q.event === 0 ? q.n : 1); j++) {
    const steps = [],
      e = q.event,
      g = q.guard;
    const add = (title, value) => steps.push([title, value]);
    const done = (state, owner = "—", p = -1, rows = [], overflow = false) =>
      out.push({ steps, state, owner, p, rows, overflow });
    add(events[e], guards[g]);
    if (e === 8) {
      add(
        "预约取消|Booking cancellation",
        "释放预约时段，不重新派发|Release the booking slot without reassigning",
      );
      done(3, "Mai");
      continue;
    }
    if (e === 6) {
      add(
        "去重|Deduplication",
        "原分配已完成，不重复扣量|Already assigned, no extra capacity used",
      );
      done(3, "Ngọc");
      continue;
    }
    if ([4, 5].includes(e) && g === 5) {
      add(
        "无需转移|No transfer",
        "CC 锁定，保留当前负责人。禁止自动和人工改派，解锁后再判断。|CC lock blocks both automated and manual moves. Recheck after release.",
      );
      done(3, prior);
      continue;
    }
    if (g === 8) {
      add(
        "暂停|Paused",
        "状态未同步，保留原归属|Status unavailable, retain owner",
      );
      add(
        "后续处理|Next step",
        "待状态同步后复核，禁止猜测归属或重复派发。|Recheck after sync. Do not assign again.",
      );
      done(2, [4, 5].includes(e) ? prior : "—");
      continue;
    }
    if ((g >= 1 && g <= 5) || (e === 7 && [6, 7].includes(g))) {
      add(
        "保护命中|Protected",
        g === 1
          ? "沿用推荐归属，冲突时走推荐审批|Keep referral ownership and resolve conflicts by approval"
          : "不参与本次自动流转|No automatic transfer",
      );
      done(3, [4, 5].includes(e) ? prior : "—");
      continue;
    }
    if ([6, 7].includes(g) && [0, 2].includes(e)) {
      add(
        "回收保护|Recovery protection",
        "保留既有业务关系|Keep existing relationship",
      );
      done(3);
      continue;
    }
    if (e === 2) {
      add(
        "存量准入|Stock eligibility",
        q.stock > x.age
          ? x.stockAuto
            ? "回到公海后，允许自动派发的线索进入新人分配范围|After return, eligible leads enter new CC batch selection"
            : "按原公海规则处理，未开新人自动分配|Apply pool rules. New CC batches are off"
          : "注册天数不够，不派给新 CC|Too recently registered for new CCs",
      );
      done(4);
      continue;
    }
    if ([4, 5].includes(e) && [2, 3].includes(q.window)) {
      add(
        "停止自动匹配|Stop matching",
        q.window === 2
          ? "缺少预约时间，补齐后重算。|Complete the booking time before retrying."
          : "已开课或结束，原负责人核实履约结果，不自动换人。|Started or ended. Keep the owner and verify attendance.",
      );
      done(2, prior);
      continue;
    }
    if (
      e === 3 ||
      ([4, 5].includes(e) && !keptCC && (exempt || q.meeting === 4))
    ) {
      add(
        e === 3 ? "原 TMK 持有|TMK retains" : "无需转移|No transfer",
        e === 3
          ? `等待用户确认，${x.check} 仍未确认且尚未开始时提醒原负责人|Await confirmation. Remind the owner at ${x.check} if still unconfirmed and upcoming`
          : "TMK 免转移，保留原负责人。停止自动重试，授权人员可在原任务人工分配。|Exempt TMK. Keep the owner and stop automatic retries. Authorized manual assignment is available.",
      );
      done(3, prior);
      continue;
    }
    let p = 0,
      overflow = false,
      rows = pool(0),
      choice;
    add("候选范围|Scope", channels[q.channel]);
    if (e === 0) {
      const pools = [rows, pool(1)],
        can = pools.map((a) => a.some((v) => !v.reason));
      const weights = [x.cc / 100, 1 - x.cc / 100];
      const both = can.every(Boolean) && weights.every((v) => v > 0);
      if (both) {
        weights.forEach((v, k) => (credit[k] += v));
        p =
          Math.abs(credit[0] - credit[1]) < 1e-9
            ? tie % 2
            : credit[0] > credit[1]
              ? 0
              : 1;
        const msg =
          "CC " +
          fmt(credit[0]) +
          " / TMK " +
          fmt(credit[1]) +
          " → " +
          ["CC", "TMK"][p];
        add("双池轮转|Pool rotation", msg);
        credit[p]--;
      } else {
        const desc = can.map((v, k) =>
          v
            ? "✓"
            : pools[k].find((a) => !a.reason.startsWith("小组"))?.reason ||
              pools[k][0].reason,
        );
        const render = (v, l) => v.split("|")[l] || v;
        add(
          "两池资格|Pool eligibility",
          [0, 1]
            .map(
              (l) =>
                "CC " + render(desc[0], l) + " / TMK " + render(desc[1], l),
            )
            .join("|"),
        );
        p = can.findIndex((v, k) => v && weights[k] === 1);
        if (p === -1) {
          p = can.findIndex((v, k) => v && [x.toC, x.toT][k]);
          overflow = p !== -1;
        }
        if (
          p === -1 &&
          x.leave &&
          !can[1] &&
          !can[0] &&
          x.cc > 0 &&
          rows.some((a) => a.reason.startsWith("整日"))
        ) {
          pools[0] = pool(0, true);
          p = 0;
          add(
            "全员整日请假例外|Leave exception",
            "仅放宽整日休假条件|Only leave restriction relaxed",
          );
        }
        if (p < 0) {
          add(
            "原范围等待|Queue within scope",
            x.wait +
              " 分钟后提醒组长|Notify team lead after " +
              x.wait +
              " min",
          );
          add(
            "业务线待分配池|Business Line queue",
            "保留原小组范围，不进公海。每 5 分钟及容量恢复时重试，按首次等待时间排序。|Stay within the original scope, outside the public pool. Retry every 5 minutes and on recovery, oldest first.",
          );
          add(
            "责任人|Escalation",
            "组长跟进，无组长时由业务线管理员接管。等待不占额度，跨日保留首次入队时间。|Team lead, then administrator if absent. No quota used. Preserve queue age overnight.",
          );
          done(1, "—", -1, pools.flat());
          continue;
        }
        add(overflow ? "代接|Coverage" : "单池接收|Single pool", tasks[p]);
      }
      rows = pools[p];
    } else if ([4, 5].includes(e)) {
      p = 2;
      rows = pool(2);
      add(
        "选人规则|Matching",
        originalHandoff
          ? "原二次分配 · 生效权重|Original handoff weights"
          : "新策略 · 个人权重与容量|New weights and limits",
      );
      add("确认预约|Confirmed", q.start + " · " + handoffGap + " min");
      if (keptCC && !rows[1].reason) {
        add(
          "改期|Reschedule",
          "原 CC 仍有档期，保留原人|Original CC is available",
        );
        done(3, "Mai", 2, rows);
        continue;
      }
    }
    if (e === 1) {
      choice = {
        winner: rows[0].reason ? null : rows[0],
        detail: "导入指定 Ngọc|Directed to Ngọc",
      };
      add("直派|Direct assignment", rows[0].reason || choice.detail);
    } else choice = select(p, rows);
    if (!choice.winner) {
      if (p === 2) {
        const attempt = q.attempt || 1,
          stop = attempt >= 6 || q.window === 1;
        add(
          "无可用 CC|No eligible CC",
          "保留原负责人和会议，不占新额度，不进入新线索队列。|Keep the owner and meeting. No new capacity is used. Stay outside the new lead queue.",
        );
        add(
          "预约承接分配 · " + attempt + "/6|Handoff · " + attempt + "/6",
          stop
            ? "到达重试上限或即将开课。停止自动重试，立即提醒原负责人和组长人工处理，无组长转管理员。|Limit reached or class imminent. Stop retries and alert the owner and team lead, or administrator if absent."
            : "保留原预约任务，5 分钟后重试。首轮计入 6 轮上限，临近开课转人工。|Retry the same task in 5 minutes. Up to 6 rounds including the first. Escalate before class.",
        );
        done(stop ? 2 : 1, prior, p, rows);
      } else if (e === 7) {
        add(
          "首呼改派无人|No reassignment",
          "复核保护后按原回收规则退回公海，保留原跟进与待办记录。|Recheck protections and return to the pool under existing recovery rules. Preserve history.",
        );
        done(4, "—", p, rows);
      } else {
        add(
          "指定人员不可接|Directed recipient unavailable",
          "保留指定关系转人工，复核后再分配，不静默换人。|Keep the requested recipient. Review before reassignment.",
        );
        done(2, "—", p, rows);
      }
      continue;
    }
    add(
      e === 1 ? tasks[0] : modes[originalHandoff ? 2 : x["mode" + p]],
      choice.detail,
    );
    if (p === 2 && choice.winner.name === prior) {
      add(
        "原人承接|Same owner",
        "负责人未变，保留会议，不重复扣量。|Same owner. Keep the meeting and avoid duplicate charges.",
      );
      done(3, prior, p, rows);
      continue;
    }
    if (p === 2 && [2, 3, 5].includes(q.meeting)) {
      add("Lark 会议|Lark meeting", meeting[q.meeting]);
      add(
        "处理路径|Next step",
        q.meeting === 3
          ? "已有出勤，禁止自动换人，核实结果。|Attendance exists. Verify the outcome without automatic transfer."
          : "保留原负责人，不扣额度。待会议状态核实后由授权人员重新匹配。|Retain owner and capacity. Confirm meeting status before authorized retry.",
      );
      done(2, prior, p, rows);
      continue;
    }
    if (p === 2) add("Lark 会议|Lark meeting", meeting[q.meeting]);
    const name = choice.winner.name;
    used[name] = (used[name] || 0) + 1;
    byTask[p][name] = (byTask[p][name] || 0) + 1;
    add("接收人|Owner", name + " · " + choice.winner.points);
    done(0, name, p, rows, overflow);
  }
  return out;
}
function seedRecords(b, x) {
  const cases = [
    { staff: 6 },
    { event: 4, meeting: 2 },
    { event: 4, staff: 4 },
    { event: 4, staff: 4, attempt: 6 },
    ...(x.stockAuto
      ? [
          { ...stockArgs(), amount: 1, received0: 10, due0: 1 },
          { ...stockArgs(), amount: 1, due0: 1, orders1: 1 },
        ]
      : []),
    { guard: 1 },
    { time: "17:25" },
    { event: 4 },
    { event: 6 },
    { event: 7 },
    {},
    { event: 1 },
    { event: 2 },
    { event: 3 },
    { channel: 3 },
  ];
  b.records = cases
    .map((obj, i) => {
      const q = {
        ...fresh(),
        day: Number(now(-1).slice(8, 10)),
        n: 1,
        time: "15:" + String(59 - i).padStart(2, "0"),
        exemptAtTrigger: false,
        ...obj,
      };
      return {
        id: "LD-" + (2048 - i),
        time: now(-1).slice(0, 11) + q.time,
        q,
        result: simulate(x, q)[0],
        v: 3,
      };
    })
    .sort((a, b) => b.time.localeCompare(a.time));
}
const btn = (action, label, cls = "", disabled = false) =>
  `<button data-act="${action}" class="${cls}" ${disabled ? "disabled" : ""}>${t(label)}</button>`;
const tag = (label, cls = "") => `<span class="tag ${cls}">${t(label)}</span>`;
const options = (list, val) =>
  list
    .map(
      (o, i) =>
        `<option value="${i}" ${i === val ? "selected" : ""}>${t(o)}</option>`,
    )
    .join("");
const choose = (k, list, val, label, disabled = false) =>
  `<select aria-label="${t(label)}" data-change="${k}" ${disabled ? "disabled" : ""}>${options(list, val)}</select>`;
const num = (k, v, min, max, label, disabled = false, type = "number") =>
  `<input data-input="${k}" aria-label="${t(label)}" type="${type}" ${type === "time" ? "" : `min="${min}" max="${max}"`} value="${v}" required ${disabled ? "disabled" : ""}>`;
function field(k, inline = false) {
  const [label, min, max, unit = "条|items"] = fields[k];
  if (typeof d[k] === "boolean")
    return `<label class="flex"><input type="checkbox" data-change="${k}" ${d[k] ? "checked" : ""} ${edit() ? "" : "disabled"}>${t(label)}</label>`;
  return `<label class="${inline ? "row" : "field"}">${t(label)}<span class="unit">${num(k, d[k], min, max, label, !edit(), min == null ? "time" : "number")}${min == null ? "" : t(unit)}</span></label>`;
}
const box = (title, body, right = "") =>
  `<section class="card stack"><div class="row"><h2>${t(title)}</h2>${right}</div>${body}</section>`;
const table = (columns, rows) =>
  `<div class="tablebox"><table><thead><tr>${columns.map((c) => "<th>" + t(c) + "</th>").join("")}</tr></thead><tbody>${rows.map((r) => "<tr>" + r.map((v) => "<td>" + v + "</td>").join("") + "</tr>").join("")}</tbody></table></div>`;
const note = (text, cls = "warn") => `<div class="msg ${cls}">${t(text)}</div>`;
const vtag = (v) =>
  tag(
    "V" + v.id + " · " + t(states[v.status]),
    ["good", "", "warn", "good", "bad", ""][v.status],
  );
const diff = (a, b) => Object.keys(a).filter((k) => a[k] !== b[k]);
const saved = () => !diff(d, book.draft).length;
const asText = (k, v) =>
  memberFields[k]
    ? personalText(memberFields[k], v)
    : typeof v === "boolean"
      ? t(v ? "开启|On" : "关闭|Off")
      : k.startsWith("mode")
        ? t(modes[v])
        : v + (k === "cc" || /^w[0-9]/.test(k) ? "%" : "");
function delta(a, b, all = false) {
  const keys = all
    ? Object.keys(b).filter((k) => !memberFields[k] || b[k] !== inherit)
    : diff(a, b);
  return keys.length
    ? keys
        .map(
          (k) =>
            `<div class="row line"><span>${t(fields[k][0])}</span><b>${all ? "" : asText(k, a[k]) + " → "}${asText(k, b[k])}</b></div>`,
        )
        .join("")
    : `<small>${t("与生效版本一致|Same as live version")}</small>`;
}
function quota() {
  return `<div class="row policyInfo"><span>${t("销售中心 → 分配与掉库设置 → 分组规则|Sales Center → Assignment & Auto-release → Group rules")}</span>${groupRoute()}</div>
  <div class="actions">${btn("stockLimits", "新 CC 存量配额 ↓|New CC limits ↓")}${btn("people:0", "个人接收上限 ↓|Individual limits ↓")}${btn("people:1", "个人分配权重 ↓|Individual weights ↓")}</div><div class="split"><div class="stack">${box("今日新线索预估|Today’s lead forecast", `<div class="row"><span class="unit">${num("plan", plan, 0, 999999, "今日预估|Forecast", !operator())} ${t("条 / 日|leads per day")}</span>${operator() ? btn("plan", "保存预估|Save forecast") : ""}</div><small>${t("仅用于容量规划。实际进线超过预估后继续分配。|Planning only. Leads above forecast are still assigned.")}</small>`, tag("人工填写|Manual"))}
 ${box(
   "角色池占比|Pool shares",
   `<div class="row"><div class="flex"><b class="num">CC</b>${num("cc", d.cc, 0, 100, "CC %", !edit())}%</div><div class="flex"><b style="color:var(--green)">TMK</b>${num("inverse", 100 - d.cc, 0, 100, "TMK %", !edit())}%</div></div>
 ${num("slide", d.cc, 0, 100, "CC %", !edit(), "range")}<div id="targets" class="half"></div>${help("quota")}`,
   tag("100%", "good"),
 )}
 ${box("每日接收默认上限|Default daily limits", `<div class="half">${["c", "m", "a", "total"].map((k) => field(k)).join("")}</div><div class="row line"><small>${t("未单独设置的人员使用以上默认值。|These defaults apply unless individually overridden.")}</small>${btn("people:0", "设置个人上限 →|Individual limits →", "link")}</div>${help("limits")}`)}

 <div id="stockLimits">${box("新 CC 存量配额|New CC stock limits", `<div class="half">${field("stockDaily")}${field("stockBatch")}</div><small>${t("每人每日按剩余额度分批派发。每批上限不能超过默认每日上限。|Each batch uses remaining daily capacity. The batch cap cannot exceed the default daily limit.")}</small><div id="stockError"></div>`, btn("task:3", "查看派发规则 →|Batch rules →", "link"))}</div>
 </div><div class="sticky stack" id="preview"></div></div>${personalPanel()} ${box("截点与例外|Cutoffs & exceptions", `<div class="half">${["cut", "check", "gap", "wait"].map((k) => field(k)).join("")}</div>${help("time")}<div class="stack line">${["toC", "toT", "leave"].map((k) => field(k)).join("")}</div>${help("cover")}`)}`;
}
function trace(r) {
  return `<div>${r.steps.map(([a, b], i) => `<div class="trace"><b class="idx">${i + 1}</b><h3>${t(a)}</h3><small>${t(b)}</small></div>`).join("")}</div>`;
}
function candidates(r) {
  if (r.people) return stockTable(r);
  return r.rows.length
    ? table(
        [
          "候选人|Candidate",
          "选人权重|Weight",
          "可接余量|Room",
          "判断结果|Decision",
        ],
        r.rows.map((a) => [
          a.name,
          a.points.toFixed(2) +
            (a.source ? "<small>" + t(a.source) + "</small>" : ""),
          a.room ?? "—",
          a.reason
            ? t(a.reason)
            : a.name === r.owner && r.state === 0
              ? tag("选中|Selected", "good")
              : t("合格|Eligible"),
        ]),
      )
    : "";
}
function strip(list, index, action) {
  return `<div class="strip">${list.map((r, i) => `<button data-act="${action}:${i}" aria-pressed="${index === i}" class="${r.state ? "warn" : r.p === 1 ? "tmk" : "cc"}"><span>${String(i + 1).padStart(2, "0")} · ${r.state ? "—" : r.p === 1 ? "TMK" : "CC"}</span><b>${r.state ? t(outcomes[r.state]) : r.owner}</b></button>`).join("")}</div>`;
}
function updateQuota() {
  refreshMembers();
  $("#stockError").innerHTML =
    d.stockDaily < d.stockBatch
      ? note("每批上限不能超过每日存量上限|Batch cap exceeds daily cap", "bad")
      : "";
  const f = plan === "" ? null : Number(plan),
    c = Math.round((f * d.cc) / 100);
  $("#targets").innerHTML = [c, f - c]
    .map(
      (v, i) =>
        `<div class="segment ${i ? "tmk" : "cc"}"><b>${["CC", "TMK"][i]} ${t("目标|target")}</b><span class="big">${f === null ? "—" : v}</span></div>`,
    )
    .join("");
  const error = issues(d);
  if (error.length) {
    $("#preview").innerHTML = note(error.join(" · "), "bad");
    return;
  }
  const list = simulate(d, { ...fresh(), time: "10:00" }),
    r = list[pick];
  const counts = [0, 1].map((p) => list.filter((v) => v.p === p).length);
  $("#preview").innerHTML =
    box(
      "分配预览|Allocation preview",
      `<div class="row"><b>${t("上午 10:00 · 前 10 条|10:00 · First 10 leads")}</b><div class="flex">${tag("CC " + counts[0], "cc")}${tag("TMK " + counts[1], "tmk")}</div></div>
 <div class="meter"><b style="width:${counts[0] * 10}%"></b><i style="width:${counts[1] * 10}%"></i></div>
 ${strip(list, pick, "pick")}<div class="line row"><h3>${t("第 " + (pick + 1) + " 条的分配依据|Decision for lead " + (pick + 1))}</h3>${btn("detail", "完整试算 →|Inspect →", "link")}</div>${trace(r)}`,
      tag("实时试算|Live preview", "good"),
    ) +
    box(
      "版本差异|Changes vs live",
      `<div class="row"><span>${t("角色池占比|Pool shares")}</span><b>${live().rule.cc} / ${100 - live().rule.cc} → ${d.cc} / ${100 - d.cc}</b></div><div class="row"><small>${diff(live().rule, d).length} ${t("项变化|changes")}</small>${btn("tab:5", "查看差异 →|Compare →", "link")}</div>`,
      vtag(live()),
    );
}
function identity() {
  return `<div class="half">${box(
    "新 CC → 老 CC|New → Established",
    field("orders", true) +
      help("promotion") +
      '<div class="line">' +
      field("age", true) +
      "</div>" +
      help("age") +
      btn(
        "task:" + stockTask,
        "新 CC 存量线索 →|Existing leads for new CCs →",
        "link",
      ),
  )}
  ${box("老 CC → 新 CC|Established → New", field("days", true) + "<div>" + tag("或者|OR", "warn") + "</div>" + field("leads", true) + help("demotion"))}
  </div><div id="ident"></div>`;
}
function showIdentity() {
  $("#ident").innerHTML = box(
    "日切资格变化|Eligibility at day-end",
    table(
      [
        "人员|Member",
        "当前身份|Current",
        "合格成交|Orders",
        "无单工作日|Workdays",
        "无单新线索|Leads since sale",
        "次日资格|Next day",
      ],
      [...names[0], ...stockNames].map((n, i) => [
        n,
        i === 3 && d.orders <= 1
          ? t("老 CC · 今日达标|Qualified today")
          : i >= 3
            ? t("新 CC|New CC")
            : t("老 CC|Established CC"),
        [8, 6, 5, 1, 0, 0][i],
        [2, 4, 6, "—", "—", "—"][i],
        [18, 36, 52, "—", "—", "—"][i],
        tag(
          {
            old: "保持老 CC|Remains eligible",
            new: "保持新 CC|Remains new",
            promote: "转老 · 可接|Promoted · eligible",
            demote: "转新 · 停接|Demoted · paused",
          }[status(i, d)],
          ["promote", "old"].includes(status(i, d)) ? "good" : "warn",
        ),
      ]),
    ),
    tag("00:00"),
  );
}
function strategies() {
  const buttons = strategyNames
    .map(
      (name, i) =>
        `<button data-act="task:${i}" aria-pressed="${task === i}">${t(name)}</button>`,
    )
    .join("");
  return (
    `<div class="choice strategies" role="group" aria-label="${t("分配任务|Assignment type")}">${buttons}</div>` +
    policyBanner() +
    (task === stockTask ? stockPage() : weights())
  );
}
function weights() {
  const p = task;
  return `${p === 2 ? handoffPanel() : ""}<div class="split"><div class="stack">
 ${box(
   "评分指标|Score components",
   metrics
     .slice(p * 3, p * 3 + 3)
     .map(
       ([name, text], i) =>
         `<div class="stack line">${field("w" + (p * 3 + i), true)}<details class="metric-help" data-rule="metric-${p}-${i}"><summary>${t("查看规则 · 怎么算？|View rules · Calculation")}</summary><div class="hint">${t(text)}</div></details></div>`,
     )
     .join(""),
   '<div id="sum"></div>',
 )}
 ${box("池内选人方式|Selection within pool", choose("mode" + p, modes.slice(0, p === 2 ? 3 : 2), d["mode" + p], "执行方式|Selection", !edit()) + help("selection"))}
 </div><div class="stack" id="ranks"></div></div>`;
}
function compareMethods(p) {
  const weights =
    comparison === 0
      ? [1, 1, 1]
      : comparison === 1
        ? [5, 3, 2]
        : names[p].slice(0, 3).map((_, i) => score(p, i, d));
  const labels = comparison === 2 ? names[p].slice(0, 3) : ["A", "B", "C"];
  const total = sum(weights),
    credits = [0, 0, 0],
    counts = [
      [0, 0, 0],
      [0, 0, 0],
    ];
  let seed = drawSeed;
  for (let n = 0; n < 10; n++) {
    weights.forEach((v, i) => (credits[i] += v));
    const winner = credits.indexOf(Math.max(...credits));
    credits[winner] -= total;
    counts[0][winner]++;
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const r = (seed / 4294967296) * total;
    counts[1][r < weights[0] ? 0 : r < weights[0] + weights[1] ? 1 : 2]++;
  }
  return box(
    "10 条任务的分配对比|Compare 10 assignments",
    choose(
      "compare",
      [
        "同权重|Equal weights",
        "5 ∶ 3 ∶ 2",
        "前三人原始评分|First three raw scores",
      ],
      comparison,
      "对比样本|Comparison",
    ) +
      table(
        ["人员|Person", "权重|Weight", "轮转|Rotation", "随机|Random"],
        labels.map((l, i) => [l, weights[i], counts[0][i], counts[1][i]]),
      ) +
      "<small>" +
      t(
        "固定三人且容量充足，仅比较执行方式。|Three eligible people with capacity. Selection methods only.",
      ) +
      "</small>",
    btn("redraw", "重新抽样|Resample", "link"),
  );
}
function showWeights() {
  const p = task,
    ok = weightSum(p, d) === 100;
  $("#sum").innerHTML = tag(weightSum(p, d) + "%", ok ? "good" : "bad");
  $("#ranks").innerHTML = rankCard(p) + (ok ? compareMethods(p) : "");
}
function picker(k, label, list) {
  return `<label class="field">${t(label)}${choose("q-" + k, list, sim[k], label)}</label>`;
}
function sample(k, label, min, max, type = "number") {
  return `<label class="field">${t(label)}${num("q-" + k, sim[k], min, max, label, false, type)}</label>`;
}
function simulator() {
  const e = sim.event;
  if (e === 9) return stockInputs();
  return `<div class="split" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr))">${box(
    "进线条件|Input conditions",
    `${picker("event", "事件|Event", events)}${picker("guard", "客户状态|Customer status", guards)}
 ${[0, 1, 4, 5, 7].includes(e) ? picker("channel", "渠道范围|Channel scope", channels) + picker("staff", "人员状态|Staff availability", availability) : ""}
 ${[0, 1, 7].includes(e) ? sample("time", "当地时间|Local time", 0, 0, "time") : ""}
 ${e === 0 ? sample("n", "连续进线条数|Batch size", 1, 100) : ""}
 ${e === 2 ? sample("stock", "注册天数|Days since registration", 0, 9999) : ""}
 ${[4, 5].includes(e) ? handoffInputs() + sample("start", "预约开始 · 30 分钟|Start · 30-minute booking", 0, 0, "time") + picker("meeting", "会议与转派|Meeting & handoff", meeting) + picker("compareHandoff", "选人规则 · 仅试算|Matching · simulation only", ["跟随草稿|Follow draft", "原二次分配|Original handoff", "新选人策略|New matching"]) + btn("task:2", "返回承接设置|Handoff settings", "link") : ""}
 <div class="row line">${btn("reset", "恢复条件|Reset")}${btn("reroll", "重新试算|Run again", "primary")}</div>${exceptions()}`,
  )}
 <div id="result" class="stack"></div></div>`;
}
function showResult() {
  const errors = issues(d, sim.event === 9);
  if (errors.length || $(".workspace input:invalid")) {
    $("#result").innerHTML = note(
      errors.join(" · ") || "请检查输入范围|Check the input range",
      "bad",
    );
    return;
  }
  if (sim.event === 9) return stockResult();
  const list = simulate(d, sim);
  sim.at = Math.min(list.length - 1, sim.at);
  const r = list[sim.at],
    offset = Math.floor(sim.at / 10) * 10;
  const count = (p) => list.filter((a) => a.p === p && a.state === 0).length;
  const compare = [4, 5].includes(sim.event)
    ? box(
        "同一预约 · 自动匹配对比|Same booking · matching comparison",
        `<div class="half">${[1, 2]
          .map((j) => {
            const res = simulate(d, { ...sim, compareHandoff: j })[0];
            return `<div class="segment ${j === 1 ? "cc" : "tmk"}"><b>${t(j === 1 ? "原二次分配|Original" : "新选人策略|New matching")}</b><h2>${res.owner}</h2><small>${t(outcomes[res.state])}</small></div>`;
          })
          .join("")}</div>`,
      )
    : "";
  $("#result").innerHTML =
    compare +
    box(
      "试算结果|Simulation result",
      `${
        list.length > 1
          ? `<div class="flex">${tag("CC " + count(0))}${tag("TMK " + count(1), "good")}${tag(t("代接 |Covered ") + list.filter((a) => a.overflow).length, "warn")}${tag(t("待分配 |Queued ") + list.filter((a) => a.state === 1).length, "warn")}</div>
 <div class="row">${btn("prev", "上一条|Previous", "", !sim.at)}<b>${sim.at + 1} / ${list.length}</b>${btn("next", "下一条|Next", "", sim.at === list.length - 1)}</div>${strip(list.slice(offset, offset + 10), sim.at - offset, "item")}`
          : ""
      }
 <div class="event row"><b>${r.owner}</b>${tag(outcomes[r.state], r.state === 0 ? "good" : "warn")}</div>${trace(r)}${candidates(r)}`,
      tag("不写入分配记录|No changes applied"),
    );
}
function records() {
  return box(
    "分配记录|Decision log",
    `<div class="actions"><input type="search" data-input="search" aria-label="${t("线索编号|Lead ID")}" placeholder="${t("搜索线索编号|Search lead ID")}" value="${esc(search)}">${choose("filter", ["全部结果|All results", ...outcomes], filter, "结果|Outcome")}${btn("clear", "清除筛选|Clear")}</div><div id="records" class="stack"></div>`,
  );
}
function showRecords() {
  const rows = book.records
    .map((a, i) => ({ ...a, i }))
    .filter(
      (a) =>
        (!filter || filter === a.result.state + 1) &&
        a.id.toLowerCase().includes(search.trim().toLowerCase()),
    );
  const pages = Math.max(1, Math.ceil(rows.length / 6));
  page = Math.min(page, pages - 1);
  $("#records").innerHTML = rows.length
    ? table(
        [
          "时间|Time",
          "线索编号|Lead ID",
          "任务|Task",
          "接收人|Owner",
          "结果|Outcome",
          "操作|Action",
        ],
        rows
          .slice(page * 6, page * 6 + 6)
          .map((a) => [
            a.time,
            a.id,
            t(a.result.p >= 0 ? tasks[a.result.p] : events[a.q.event]),
            a.result.owner,
            tag(
              outcomes[a.result.state],
              ["good", "warn", "bad", "", "warn"][a.result.state],
            ),
            btn("record:" + a.i, "查看详情|Details", "link"),
          ]),
      ) +
      `<div class="row"><small>${rows.length} ${t("条记录|records")}</small><div class="actions">${btn("back", "上一页|Previous", "", page === 0)}${page + 1} / ${pages}${btn("more", "下一页|Next", "", page + 1 >= pages)}</div></div>`
    : `<div class="empty">${t("没有符合条件的记录|No matching records")}</div>`;
}
function review() {
  const v = pending(),
    errors = issues(d),
    changes = diff(live().rule, d);
  return `<div class="split"><div class="stack">
 ${box(
   "版本差异|Version comparison",
   `<div class="flex">${vtag(live())} → ${v ? vtag(v) : tag("草稿|Draft")}</div>${delta(live().rule, d)}
 ${errors.length ? note(errors.join(" · "), "bad") : note("配额、个人设置、存量上限与三组权重校验通过|Quotas, overrides, batch limits and scoring weights validated", "good")}
 ${v ? `<div class="soft wrap">${esc(t(users[v.by]))} · ${esc(v.reason)}</div>` : ""}
 ${
   v?.status === 3
     ? note(t("计划生效 |Scheduled for ") + v.date + " 00:00", "good")
     : v
       ? `<div class="flex">${db.user === v.by ? btn("withdraw", "撤回申请|Withdraw") : admin() ? btn("reject", "驳回|Reject") + btn("approve", "审批通过|Approve", "primary") : tag("审批中|In review")}</div>`
       : edit()
         ? btn(
             "submit",
             "提交审批|Submit for approval",
             "primary",
             errors.length || !changes.length,
           )
         : ""
 }`,
 )}
 </div>
 ${box("版本记录|Version history", book.versions.map((v) => `<div class="stack line"><div class="row">${vtag(v)}<small>${v.date}</small></div><div class="hint wrap">${esc(t(users[v.by]))} · ${esc(v.id < 4 ? t(v.reason) : v.reason)}${v.reviewer != null ? "<small>" + t("处理人 |Reviewed by ") + esc(t(users[v.reviewer])) + " " + esc(v.comment || "") + "</small>" : ""}</div><div class="row">${btn("version:" + v.id, "查看参数|View settings", "link")}${edit() && v.status === 1 ? btn("restore:" + v.id, "恢复为草稿|Restore to draft") : ""}</div></div>`).join(""))}
 </div>`;
}
function render() {
  if (location.protocol !== "file:" && db.user !== 3) {
    const hash =
      tab === 2
        ? taskHashes[task]
        : tab === 3
          ? "#simulator"
          : tab === 0 && location.hash === "#stockLimits"
            ? "#stockLimits"
            : tab === 0 && location.hash === personalHash
              ? personalHash
              : "";
    if (
      location.hash !== hash &&
      (hash ||
        [...taskHashes, personalHash, "#simulator", "#stockLimits"].includes(
          location.hash,
        ))
    )
      history.replaceState(
        null,
        "",
        location.pathname + location.search + hash,
      );
  }
  const pageChanged =
    $("nav .active") && $("nav .active").dataset.act !== "tab:" + tab;
  const expanded = !pageChanged
    ? [...document.querySelectorAll("details[open][data-rule]")].map(
        (el) => el.dataset.rule,
      )
    : [];
  document.documentElement.lang = db.en ? "en" : "zh-CN";
  document.title = t("线索自动分配策略|Lead routing") + " · Dino CRM";
  const access = db.user !== 3,
    waiting = pending();
  const simulateAction =
    tab !== 2 ? "tab:3" : task === stockTask ? "stockTest" : "testtask";
  $("#app").innerHTML =
    `<aside><div class="brand"><b>D</b>Dino CRM</div><div class="caption">${t("销售管理|Sales management")}</div><nav>${access ? tabs.map((label, i) => `<button data-act="tab:${i}" class="${tab === i ? "active" : ""}"><svg width="18" height="18" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" fill="none"><path d="${icons[i]}"/></svg>${t(label)}</button>`).join("") : ""}</nav>
 <div class="foot">${access ? vtag(live()) + '<small style="margin-top:8px">' + t("当地日切生效|Local midnight activation") + "</small>" : ""}</div></aside>
 <div class="workspace"><header><div class="flex">${access ? `<b>${t("业务线|Business Line")}</b>${choose("line", lines, db.line, "业务线|Business Line")}<span class="muted">${now()}　UTC+${zones[db.line]}</span>` : ""}</div><div class="actions">${btn("lang", db.en ? "简体中文" : "English")}${choose("user", users, db.user, "切换账号|Switch account")}</div></header>
 <main>${
   access
     ? `<div class="row page"><div><div class="flex"><h1>${t(tab === 0 ? "线索自动分配策略|Lead routing" : tabs[tab])}</h1>${tab === 4 ? vtag(live()) : waiting ? vtag(waiting) : tag(db.user === 2 ? "只读|Read only" : "草稿|Draft")}</div><small id="save-state"></small></div>
 <div class="actions">${tab < 4 && edit() ? btn("save", "保存草稿|Save draft") : ""}${tab < 3 ? btn(simulateAction, "进线试算|Simulate") : ""}${tab < 4 ? btn("tab:5", waiting ? "查看审批|View review" : "检查与提交|Review changes", "primary") : ""}</div></div>
 <div class="stack">${[quota, identity, strategies, simulator, records, review][tab]()}</div>`
     : note(
         "当前账号没有工作台访问权限。|This account cannot access the routing workspace.",
         "bad",
       )
 }</main></div>`;
  if (access) update();
  if (pageChanged) document.documentElement.scrollTop = 0;
  for (const id of expanded) {
    const el = $('[data-rule="' + id + '"]');
    if (el) el.open = true;
  }
  if (dialog) showModal();
}
function update() {
  syncHelp();
  $("#save-state").textContent =
    tab === 4
      ? t(
          "按执行时的人员与规则快照展示|Based on the original decision snapshot",
        )
      : pending()
        ? t(
            "审批期间参数只读，可试算或查看审批|Read only during approval. Simulate or view review.",
          )
        : db.user === 2
          ? t("仅可查看和试算，不能修改策略|View and simulate only")
          : saved()
            ? t("草稿已保存|Draft saved")
            : t("有未保存的策略修改|Unsaved strategy changes");
  [
    updateQuota,
    showIdentity,
    task === stockTask ? showStock : showWeights,
    showResult,
    showRecords,
    null,
  ][tab]?.();
}
let toastTimer;
function notify(x) {
  clearTimeout(toastTimer);
  $("#notice").textContent = t(x);
  toastTimer = setTimeout(() => ($("#notice").textContent = ""), 3300);
}
function closeModal() {
  dialog = "";
  memo = "";
  $("#modal").close();
}
function showModal() {
  if (dialog === "exemptions") return showExemptions();
  if (["person", "importPeople"].includes(dialog)) return showPersonal();
  const [type, n] = dialog.split(":"),
    version = book.versions.find((v) => v.id === +n),
    rec = book.records[+n];
  let title,
    content = "",
    confirm = "",
    needsReason = false;
  if (type === "record") {
    title = rec.id;
    const r = replay ? simulate(d, rec.q)[0] : rec.result;
    content = `<div class="row">${replay ? tag("草稿回放|Draft replay", "warn") : tag("V" + rec.v)} <small>${rec.time} · ${t(channels[rec.q.channel])}</small>${tag(outcomes[r.state])}</div>${trace(r)}${candidates(r)}`;
    content += btn(
      "replay",
      replay
        ? "返回原始记录|Back to original"
        : "用当前草稿回放|Replay with draft",
      "",
      issues(d, rec.q.event === 9).length > 0 && !replay,
    );
    if (replay)
      content += note(
        t("原结果 |Original ") +
          t(outcomes[rec.result.state]) +
          " · " +
          rec.result.owner +
          " → " +
          t(outcomes[r.state]) +
          " · " +
          r.owner,
        "soft",
      );
    if (
      !replay &&
      [1, 2].includes(r.state) &&
      !rec.retried &&
      [1, 2, 4].includes(db.user) &&
      ![3, 5].includes(rec.q.meeting) &&
      ![2, 3].includes(rec.q.window) &&
      ![4, 5].includes(rec.q.event) &&
      rec.q.guard !== 8
    )
      confirm = "重新匹配|Retry routing";
    if ([4, 5].includes(rec.q.event) && [1, 2].includes(r.state))
      content += note(
        "请在「预约承接分配 → 分配任务」处理原任务，避免重复改派。|Handle this task in Booking handoff → Tasks to avoid duplicate reassignment.",
        "soft",
      );
    if (rec.retried)
      content += note("已有后续匹配记录|A newer retry exists", "good");
  } else if (type === "version") {
    title = "V" + n + " · " + t("策略参数|Policy settings");
    content = delta({}, version.rule, true);
  } else {
    [title, confirm, needsReason] = {
      restore: [
        "恢复 V" + n + " 为草稿|Restore V" + n + " to draft",
        "确认覆盖|Overwrite",
        true,
      ],
      withdraw: [
        "撤回此次申请？|Withdraw this request?",
        "撤回|Withdraw",
        false,
      ],
      submit: ["提交审批|Submit for approval", "确认提交|Submit", true],
      approve: ["通过审批？|Approve changes?", "确认通过|Approve", false],
      reject: ["驳回申请|Reject request", "确认驳回|Reject", true],
    }[type];
    content =
      note(
        type === "restore"
          ? "将覆盖当前草稿，需重新审批后生效。|The draft will be replaced. Approval is required."
          : type === "withdraw"
            ? "将保留草稿，生效版本不变。|The draft will be retained. Live settings stay unchanged."
            : "审批通过后于当地次日 00:00 生效。|Approved changes take effect at the next local midnight.",
        "soft",
      ) + delta(live().rule, version?.rule || d);
    if (needsReason)
      content += `<label class="field">${t("原因|Reason")}<textarea required rows="3" maxlength="200" id="reason">${esc(memo)}</textarea></label>`;
  }
  $("#modal").innerHTML =
    `<div class="stack"><div class="row"><h2>${t(title)}</h2>${btn("cancel", "关闭|Close", "link")}</div>${content}<div id="modal-error" role="alert"></div>${confirm ? `<div class="actions">${btn("cancel", "取消|Cancel")}${btn("confirm", confirm, "primary")}</div>` : ""}</div>`;
  if (!$("#modal").open) $("#modal").showModal();
}
function finish() {
  const [type, n] = dialog.split(":"),
    v = pending(),
    comment = memo.trim();
  const fail = (x) => ($("#modal-error").innerHTML = note(x, "bad"));
  if ($("#reason") && !comment) return fail("请填写原因|Enter a reason");
  if (type === "record") {
    const rec = book.records[+n];
    if (![1, 2, 4].includes(db.user) || rec.retried)
      return fail("无权操作|Not permitted");
    const q = {
      ...rec.q,
      day: Number(now().slice(8, 10)),
      staff: 0,
      meeting: rec.q.meeting === 2 ? 1 : rec.q.meeting,
      time: now().slice(11),
    };
    const result = simulate(live().rule, q)[0];
    rec.retried = true;
    book.records.unshift({ id: rec.id, time: now(), q, result, v: live().id });
    filter = 0;
    page = 0;
    notify(
      result.state === 0
        ? "匹配成功，已追加记录|Assigned. Record added."
        : "仍无可用人员，已追加记录|Still unavailable. Record added.",
    );
  } else if (
    type === "submit" &&
    edit() &&
    !issues(d).length &&
    diff(live().rule, d).length
  ) {
    book.draft = copy(d);
    book.versions.unshift({
      id: book.versions[0].id + 1,
      by: db.user,
      status: 2,
      rule: copy(d),
      date: now().slice(0, 10),
      reason: (book.restored || "") + comment,
    });
    delete book.restored;
    notify("已提交，等待独立审批|Submitted for independent review");
  } else if (type === "restore" && edit()) {
    const old = book.versions.find((v) => v.id === +n && v.status === 1);
    if (!old) return fail("历史版本不可用|Version unavailable");
    book.draft = copy(old.rule);
    sessions[db.line] = d = copy(old.rule);
    book.restored = "V" + n + " · " + comment + " / ";
    notify("已恢复为草稿|Restored to draft");
  } else if (type === "withdraw" && v?.status === 2 && v.by === db.user) {
    v.status = 5;
    notify("已撤回|Withdrawn");
  } else if (
    ["approve", "reject"].includes(type) &&
    v?.status === 2 &&
    v.by !== db.user &&
    admin()
  ) {
    v.status = type === "approve" ? 3 : 4;
    v.reviewer = db.user;
    v.comment = comment;
    if (v.status === 3) {
      v.date = now(1).slice(0, 10);
      v.approvedAt = stamp();
    }
    notify(
      v.status === 3
        ? "已通过，等待日切生效|Approved and scheduled"
        : "已驳回|Rejected",
    );
  } else
    return fail(
      "状态或权限已变化，请刷新|State or permissions changed. Reload.",
    );
  closeModal();
  store();
  render();
}
function resetView() {
  rankLive = false;
  resetMembers();
  sim = fresh();
  task = pick = page = filter = 0;
  search = "";
  tab = 0;
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]");
  if (!b || b.disabled) return;
  const [a, n] = b.dataset.act.split(":");
  if (operationsAction(a, n)) return;
  if (a === "task") rankLive = false;
  if (personalAction(a, n)) return;
  if (a === "replay") {
    replay = !replay;
    showModal();
    return;
  }
  if (a === "cancel") {
    closeModal();
    return;
  }
  if (a === "confirm") {
    finish();
    return;
  }
  if (a === "lang") {
    db.en = !db.en;
    $("#notice").textContent = "";
    store();
  }
  if (a === "tab") {
    if (tab === 0 && +n === 0) {
      document.documentElement.scrollTop = 0;
      if (
        location.protocol !== "file:" &&
        [personalHash, "#stockLimits"].includes(location.hash)
      )
        history.replaceState(null, "", location.pathname + location.search);
    }
    tab = +n;
  }
  if (a === "task") {
    tab = 2;
    task = +n;
  }
  if (a === "pick") {
    pick = +n;
    updateQuota();
    return;
  }
  if (a === "plan") {
    if (!$("#app [data-input=plan]").reportValidity()) return;
    book.plan = plan;
    store();
    notify("今日预估已保存|Forecast saved");
  }
  if (a === "save" && edit()) {
    if (
      Object.keys(d).some((k) => {
        let [, lo, hi] = fields[k];
        return (
          d[k] === "" ||
          (lo != null && (d[k] < lo || d[k] > hi || !Number.isInteger(d[k])))
        );
      })
    )
      return notify("请检查输入范围|Check input ranges");
    book.draft = copy(d);
    store();
    notify("草稿已保存|Draft saved");
  }
  if (a === "detail") {
    tab = 3;
    sim = { ...fresh(), time: "10:00", at: pick };
  }
  if (a === "testtask") {
    tab = 3;
    sim = {
      ...fresh(),
      compareHandoff: task === 2 ? 2 : 0,
      event: task === 2 ? 4 : 0,
      staff: task === 1 ? 4 : 0,
    };
  }
  if (a === "stockTest") {
    tab = 3;
    sim = { ...fresh(), ...stockArgs(), stock: d.age + 1 };
  }
  if (a === "stockNext") nextStock();
  if (a === "calls") sim["due" + n] = 0;
  if (a === "reset")
    sim =
      sim.event === 9
        ? { ...fresh(), ...stockArgs(), stock: d.age + 1 }
        : fresh();
  if (a === "redraw") {
    drawSeed = Math.floor(Math.random() * 1e8);
    showWeights();
    return;
  }
  if (a === "reroll") {
    if ($(".workspace input:invalid"))
      return $(".workspace input:invalid").reportValidity();
    sim.seed = Math.floor(Math.random() * 1e8);
    sim.at = 0;
  }
  if (a === "prev") sim.at--;
  if (a === "next") sim.at++;
  if (a === "item") sim.at = Math.floor(sim.at / 10) * 10 + Number(n);
  if (a === "clear") {
    filter = 0;
    search = "";
    page = 0;
  }
  if (a === "back") page--;
  if (a === "more") page++;
  if (
    [
      "submit",
      "restore",
      "withdraw",
      "reject",
      "approve",
      "record",
      "version",
    ].includes(a)
  ) {
    replay = false;
    dialog = b.dataset.act;
    memo = "";
    showModal();
    return;
  }
  render();
  if (a === "task")
    $('.strategies [aria-pressed="true"]').focus({ preventScroll: true });
});
document.addEventListener("input", (e) => {
  const el = e.target,
    k = el.dataset.input;
  if (el.id === "reason") {
    memo = el.value;
    return;
  }
  if (!k) return;
  if (/^w\d$/.test(k)) rankLive = false;
  const val =
    el.type === "time" || el.type === "search" || el.value === ""
      ? el.value
      : el.valueAsNumber;
  if (k === "plan") plan = val;
  else if (k === "search") {
    search = val;
    page = 0;
  } else if (k.startsWith("q-")) {
    sim[k.slice(2)] = val;
    sim.at = 0;
  } else if (edit()) {
    if (["cc", "inverse", "slide"].includes(k)) {
      d.cc = val === "" ? "" : k === "inverse" ? 100 - val : val;
      for (const id of ["cc", "inverse", "slide"])
        if (id !== k)
          $("[data-input=" + id + "]").value =
            d.cc === "" ? "" : id === "inverse" ? 100 - d.cc : d.cc;
    } else d[k] = val;
  }
  update();
});
document.addEventListener("change", (e) => {
  const el = e.target,
    k = el.dataset.change;
  if (!k) return;
  const v = el.type === "checkbox" ? el.checked : Number(el.value);
  if (k.startsWith("use_")) return;
  if (k === "handoffNew") rankLive = false;
  if (k === "org" || k === "personalFilter") {
    if (k === "org") orgFilter = v;
    else personFilter = v;
    refreshMembers();
    $("#stockError").innerHTML =
      d.stockDaily < d.stockBatch
        ? note(
            "每批上限不能超过每日存量上限|Batch cap exceeds daily cap",
            "bad",
          )
        : "";
    return;
  }
  if (k === "line" || k === "user") {
    $("#notice").textContent = "";
    if (k === "user") {
      Object.keys(sessions).forEach((k) => delete sessions[k]);
    }
    db[k] = v;
    resetView();
    openLine();
  } else if (k === "compare") {
    comparison = v;
    showWeights();
    return;
  } else if (k === "filter") {
    page = 0;
    filter = v;
  } else if (k.startsWith("q-")) {
    if (k === "q-event") sim.compareHandoff = 0;
    if (k === "q-event" && v === 9)
      sim = { ...fresh(), ...stockArgs(), stock: d.age + 1 };
    else if (k === "q-event" && sim.event === 9) sim = { ...fresh(), event: v };
    else sim[k.slice(2)] = v;
    sim.at = 0;
  } else if (edit()) d[k] = v;
  render();
});
$("#modal").addEventListener("cancel", () => {
  dialog = "";
  memo = "";
});
window.addEventListener("storage", (e) => {
  if (e.key === key) {
    closeModal();
    db = JSON.parse(e.newValue);
    Object.keys(sessions).forEach((k) => delete sessions[k]);
    resetView();
    openLine();
    render();
    notify("其他窗口已更新，已刷新|Changes refreshed from another window");
  }
});
function openStockLink() {
  if (location.hash === "#simulator") {
    tab = 3;
    return;
  }
  if (location.hash === "#stockLimits") {
    tab = 0;
    setTimeout(() => $("#stockLimits")?.scrollIntoView({ block: "center" }), 0);
    return;
  }
  if (location.hash === personalHash) {
    tab = 0;
    setTimeout(jumpPeople, 0);
    return;
  }
  if (!taskHashes.includes(location.hash)) return;
  tab = 2;
  task = taskHashes.indexOf(location.hash);
}
window.addEventListener("hashchange", () => {
  openStockLink();
  render();
});
openLine();
openStockLink();
render();
setInterval(() => {
  if (book.day !== now().slice(0, 10)) {
    closeModal();
    openLine();
    render();
  } else if ($("header .muted"))
    $("header .muted").textContent = now() + "　UTC+" + zones[db.line];
}, 30000);
