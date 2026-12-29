"use strict";

// The saved plan is independent of the draft configuration and the routing ledger.
const isPlan = (v) => Number.isInteger(v) && v >= 0 && v <= 999999;
const estimateText = (n) =>
  n == null
    ? "—"
    : n.toLocaleString(db.en ? "en-US" : "zh-CN") +
      " " +
      (db.en && n === 1 ? "lead" : t("条|leads"));
// The team lead in the sample roster manages group B. Filter after calculating shares.
const canSeeEstimate = (name) =>
  operator() ||
  (db.user === 2 && memberOf(name).group === memberOf("Linh").group);
const forecastLabel = "预计获得|Expected";
function forecastForm() {
  const view = btn(
    "task:" + (task === 1 ? 1 : 0),
    "查看预计获得 →|View estimates →",
    "link",
  );
  const label = t("今日新线索预估|Today’s lead forecast");
  if (!operator())
    return box(
      label,
      `<small>${t("可查看授权小组的个人预计获得。业务线总预估由运营或管理员维护。|View individual estimates for your group. Operations and administrators manage the full forecast.")}</small>` +
        view,
    );
  return box(
    label,
    `<div class="row"><span class="unit"><input data-input="plan" aria-label="${label}" type="number" min="0" max="999999" step="1" placeholder="${t("选填|Optional")}" value="${esc(plan)}">${t("条|leads")}</span>${btn("plan", "保存预估|Save forecast", "primary")}</div>
  <small>${t("填写今天预计自动分配的新线索数。可留空，不影响派发。|Enter today’s expected new leads for automatic routing. Leaving this blank does not affect routing.")}</small>
  <div class="row"><div id="savedForecast" aria-live="polite"></div>${view}</div>`,
    tag("仅供规划|Planning only", "soft"),
  );
}
function poolPlan(total, cc) {
  if (!isPlan(total) || !Number.isInteger(cc) || cc < 0 || cc > 100)
    return [null, null];
  const a = Math.round((total * cc) / 100);
  return [a, total - a];
}
function showSavedForecast() {
  if (!operator()) return;
  const changed = plan !== book.plan;
  const [cc, tmk] = poolPlan(book.plan, live().rule.cc);
  $("#savedForecast").innerHTML =
    `<small>${t("按生效占比|Live split")} · CC ${live().rule.cc}% / TMK ${100 - live().rule.cc}%</small>
    <b>CC ${estimateText(cc)} · TMK ${estimateText(tmk)}</b>` +
    (changed
      ? `<small class="plan-pending">${t("预估有改动，保存后更新排名中的预计数量。|Save to update the estimates in the ranking.")}</small>`
      : "");
}

// Integer largest-remainder apportionment. Ties use the stable staff or task index.
function apportion(n, weights, ids) {
  const total = sum(weights);
  if (!total || !n) return weights.map(() => 0);
  const parts = weights.map((w) => (w * n) / total);
  const whole = parts.map(Math.floor);
  const order = parts
    .map((_, i) => ({ i, frac: (weights[i] * n) % total }))
    .sort((a, b) => b.frac - a.frac || ids[a.i] - ids[b.i]);
  const extra = n - sum(whole);
  for (let j = 0; j < extra; j++) whole[order[j].i]++;
  return whole;
}
function dailyForecast() {
  const x = live().rule;
  const volumes = poolPlan(book.plan, x.cc);
  const shared = new Map();
  const tasksToday = volumes.map((volume, p) => {
    const item = rankSnapshot(p);
    item.line = db.line;
    item.date = asDay();
    item.volume = volume;
    item.left = volume;
    item.rows.forEach((a) => {
      a.task = p;
      a.id = memberOf(a.name).index;
      a.cap = capFor(x, a.name, limitKeys[p]);
      a.total = capFor(x, a.name, "total");
      a.weight =
        a.cap > 0 && a.total > 0 && !(p === 0 && x.cut === "00:00")
          ? Math.max(0, Math.round(100 * a.s))
          : 0;
      a.expected = volume == null ? null : 0;
      a.offer = 0;
      if (!shared.has(a.id)) shared.set(a.id, { free: a.total, rows: [] });
      shared.get(a.id).rows.push(a);
    });
    item.weightSum = sum(item.rows.map((a) => a.weight));
    const first = apportion(
      volume,
      item.rows.map((a) => a.weight),
      item.rows.map((a) => a.id),
    );
    item.rows.forEach((a, i) => (a.raw = volume == null ? null : first[i]));
    return item;
  });
  // Share constrained capacity across concurrent tasks, then redistribute each pool's remainder.
  while (true) {
    for (const s of tasksToday) {
      const open = s.rows.filter(
        (a) => a.weight && a.expected < a.cap && shared.get(a.id).free > 0,
      );
      const offers = apportion(
        s.left,
        open.map((a) => a.weight),
        open.map((a) => a.id),
      );
      open.forEach(
        (a, i) => (a.offer = Math.min(offers[i], a.cap - a.expected)),
      );
    }
    for (const person of shared.values()) {
      const rows = person.rows,
        pending = rows.map((a) => a.offer);
      if (sum(pending) > person.free) {
        const allowed = apportion(
          person.free,
          pending,
          rows.map((a) => a.task),
        );
        rows.forEach((a, i) => (a.offer = allowed[i]));
      }
      person.free -= sum(rows.map((a) => a.offer));
    }
    let placed = 0;
    for (const s of tasksToday)
      for (const a of s.rows) {
        if (!a.offer) continue;
        a.expected += a.offer;
        s.left -= a.offer;
        placed += a.offer;
        a.offer = 0;
      }
    if (!placed) break;
  }
  for (const person of shared.values()) {
    for (const a of person.rows)
      a.other = a.total - person.free - (a.expected || 0);
  }
  return tasksToday;
}
function forecastHeading(s) {
  const { p, volume, left } = s;
  if (!operator())
    return `<div class="planBand">${t("仅展示授权小组成员的预计获得|Estimates for your authorized group")}${help("forecast" + p)}</div>`;
  const role = p === 0 ? "CC" : "TMK";
  const pct = p === 0 ? live().rule.cc : 100 - live().rule.cc;
  const basis =
    t("新线索预估 |Lead forecast ") +
    estimateText(isPlan(book.plan) ? book.plan : null) +
    " × " +
    role +
    " " +
    pct +
    "%";
  const message =
    volume === null
      ? t("未填今日预估，照常分配。|No forecast. Routing continues.")
      : !s.weightSum
        ? t("本池暂无可接人员。|No eligible recipients.") +
          (left ? t("剩余 |Remaining ") + estimateText(left) : "")
        : left
          ? t("本池容量不足，剩余 |Over capacity by ") + estimateText(left)
          : "";
  return `<div class="planBand">
    <div class="row"><span>${t("今日入池预估|Today’s pool forecast")}　<b>${estimateText(volume)}</b></span>
    ${operator() ? btn("forecast:" + p, "修改预估 →|Edit forecast →", "link") : ""}</div>
    <small>${basis} · ${t("权重合计 |Total weight ")}${s.weightSum / 100}</small>${message ? `<small class="plan-pending">${message}</small>` : ""}
    ${help("forecast" + p)}</div>`;
}
function estimateRow(a) {
  const reason = !a.s
    ? t("零权重|Zero weight")
    : !a.cap || !a.total
      ? t("禁接|Blocked")
      : !a.weight
        ? t("停接|Closed")
        : "";
  const detail =
    reason ||
    (a.raw == null
      ? t("未填预估|No forecast")
      : t("按权重 |By weight ") +
        estimateText(a.raw) +
        " · " +
        t("单项上限 |Task limit ") +
        (a.cap === Infinity ? t("不限|Unlimited") : estimateText(a.cap)));
  return `<div class="row planRow"><div class="flex"><span>${t(forecastLabel)}</span><strong>${estimateText(a.expected)}</strong></div><small>${detail}</small>${a.other && a.expected != null && a.expected + a.other === a.total ? `<small class="sharedInfo">${t("其他任务预计占用 |Other tasks use ")}${a.other} · ${t("每人总量 |Overall limit ")}${a.total}</small>` : ""}</div>`;
}

function forecastRules() {
  return [
    "预计获得怎么算？|How are estimates calculated?",
    [
      [
        "按今天的生效配置计算|Today’s live settings",
        "按业务线当地今天预计自动分配的新线索数乘以生效占比。CC 四舍五入，余下给 TMK。每条首分线索只算一次，指定导入、预约和存量另算。|Use today’s local forecast of unique new leads for automatic assignment. Round the live CC share to the nearest lead and give TMK the rest. Exclude directed imports, handoffs and existing leads.",
      ],
      [
        "每人能得多少|Individual share",
        "本池预估量乘以个人生效权重，再除以池内合格人员的权重合计。每个账号在同一池只算一次，禁接和零权重不参与。按小数部分从大到小补齐整数。无人可接时预计分出 0。|Multiply the pool forecast by the person’s live weight and divide by all eligible weights in that pool. Count each account once per pool. Exclude blocked and zero-weight members. Allocate leftover units by largest fractional share. With no eligible staff the estimate is zero.",
      ],

      [
        "有人会超上限怎么办？|What if a limit is reached?",
        "先算每人按权重可得的数量，再看单项和每人总量。多个任务一起超出总量时，按它们各自预计的数量分摊总量。多出的部分在本池按权重分给仍有额度的人。缺口单列，实际进线时再判断能否代接。|Apply task and shared personal caps to the weighted shares. If tasks exceed the overall limit, scale their estimates proportionally. Redistribute excess by weight within the same pool while capacity remains. Uncovered volume is shown separately. Coverage is checked at routing time.",
      ],
      [
        "达到预计数还会继续分吗？|Can I receive more than my estimate?",
        "会。预估只供安排人手，不占名额。没填显示横线，填 0 显示 0。实际量少时不补足预估，多时继续按生效规则分。保存预估不会重置轮转顺序。|Yes. This forecast reserves no capacity. Blank shows a dash. Zero shows zero. Low demand creates no top-up. Higher demand continues under live rules. Saving a forecast does not restart rotation.",
      ],
    ],
  ];
}

// Example of a read-only stock snapshot. The same batch rules handle previews and decisions.
function upcomingStock() {
  const x = live().rule;
  const roster = members
    .filter((u) => u.role.includes("CC") && ccIdentity(u.name, x) !== "old")
    .map((u) => u.name);
  const q = { ...stockArgs(), roster, amount: 15 };
  roster.forEach((name, i) => {
    const today = ccIdentity(name, x) === "promote";
    q["received" + i] = today ? 21 : 0;
    q["orders" + i] = today ? 1 : 0;
    q["due" + i] = today ? 1 : 0;
    q["load" + i] = 0;
  });
  const r = stockRun(x, q);
  return box(
    "下一批预计获得|Next batch estimate",
    `<div class="planBand">${operator() ? `<div class="row"><b>${t("公海可派 |Eligible stock ")}${estimateText(q.amount)}</b> <span>${t("预计分出 |Expected assignments ")}${estimateText(r.order.length)}</span></div>` : ""}${help("nextBatch")}</div>` +
      (r.blocked ? note(r.blocked, "soft") : "") +
      (r.people
        .filter((a) => canSeeEstimate(a.name))
        .map(
          (a) =>
            `<div class="line row"><div><b>${a.name}</b><small>${t(a.reason || "可参与本轮|Eligible for this batch")}</small></div><div class="flex"><span>${t(forecastLabel)}</span><strong class="num">${estimateText(a.got)}</strong></div></div>`,
        )
        .join("") || note("暂无可接收存量的人员|No eligible staff", "soft")) +
      (r.left && operator()
        ? `<small>${t("预计留在公海 |Expected to remain in pool ")}${estimateText(r.left)}</small>`
        : ""),
    tag(
      x.stockAuto ? "均匀轮转|Equal rotation" : "自动派发已关闭|Batches off",
      x.stockAuto ? "good" : "warn",
    ),
  );
}
