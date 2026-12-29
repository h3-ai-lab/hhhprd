"use strict";

// Keep the explanations beside the controls and use the current draft values.
function explanations() {
  const x = d,
    val = (k) => (x[k] === "" ? "—" : x[k]);
  const later = (from, length) => {
    const n = from + length;
    return (
      String(Math.floor(n / 60) % 24).padStart(2, "0") +
      ":" +
      String(n % 60).padStart(2, "0")
    );
  };
  const end = later(19 * 60, Math.max(30, Number(x.gap)));
  return {
    limits: [
      "每天还能分给谁？|Which daily limit applies?",
      [
        [
          "个人设置优先|Individual overrides",
          "先看本人的单项和总量，未设置的项目跟随默认值。比如默认 30，个人 50，总量 45，当天最多接 45 条。承接预约仅在新选人策略生效后使用这里的上限。|Overrides replace the default per field. A personal 50 with a total of 45 permits at most 45 even if the default is 30. Handoff limits apply only after new matching is enabled.",
        ],
        [
          fields.c[0],
          `默认每位老 CC 每天最多接 ${val("c")} 条新线索。用完后跳过此人，其他合格 CC 继续接。只要还有总额度，仍可承接预约。|By default, each established CC can take up to ${val("c")} new leads per day. At the limit, the next eligible CC takes over. Bookings can still be assigned within the overall cap.`,
        ],
        [
          "TMK 新线索|New leads for TMKs",
          `默认每位 TMK 每天最多接 ${val("m")} 条新线索。满额后不再派新线索，手上的客户照常跟进。兼任 CC 时，两种岗位的上限分开算。|By default, each TMK can take ${val("m")} new leads per day. Existing work stays with them. A dual-role employee has separate CC and TMK caps.`,
        ],
        [
          "承接 TMK 预约|Bookings handed over by TMKs",
          `默认每位 CC 在同一天最多承接 ${val("a")} 场。今天分配明天的预约，占明天的名额。未开始的预约取消、改期或换人后，原名额释放。|By default, a CC can take ${val("a")} handoffs per service day. A booking for tomorrow uses tomorrow’s allowance. Cancelling, moving or reassigning a future booking releases the old slot.`,
        ],
        [
          "每人总量|Overall cap per person",
          `同一个人的 CC 新线索、TMK 新线索、存量和当天承接的预约，默认合计最多 ${val("total")} 条。每条只算一次。单项和总量谁先用完就按谁停。|CC leads, TMK leads, existing leads and handoffs for the day share a default cap of ${val("total")} per person. Each assignment counts once. The first cap reached applies.`,
        ],
        [
          "举例|Example",
          "若总量为 45，兼岗人员已接 30 条 CC 新线索、10 条 TMK 新线索、3 场预约，就只剩 2 个名额。CC 新线索已满 30 条时，剩下 2 个名额也不能用于 CC 新线索。|With a cap of 45, 30 CC leads, 10 TMK leads and 3 bookings leave 2 slots. If the CC cap is 30, neither slot can be used for more CC leads.",
        ],
        [
          "设为 0 或满额后|Zero or full limits",
          "某项为 0 就不接该项，总量为 0 时全部停接。按业务线当地日期计算。转出线索不退当日额度。两边都接不了的新线索留待分配，预约保留原负责人，未派存量留在公海。|Zero blocks that task. A zero total blocks all tasks. Limits follow the Business Line’s local day. Transferring a lead does not refund capacity. New leads wait, bookings keep their owner and unassigned existing leads stay in the shared pool.",
        ],
      ],
    ],
    time: [
      "这些时间分别管什么？|What do the times control?",
      [
        [
          "CC 停接新线索|CC cutoff for new leads",
          `从当地 ${val("cut")} 起，CC 当天不再接新线索。TMK 能接且允许代接时转给 TMK，否则等待。已有客户、预约和新人存量照常按各自规则处理。|Starting at ${val("cut")} local time, CCs stop receiving new leads. Eligible TMKs can cover if enabled. Otherwise the lead waits. Existing customers, bookings and new CC batches follow their own rules.`,
        ],
        [
          "再查一次当天的预约|Recheck today’s bookings",
          `用户确认预约后就找 CC，不用等到 ${val("check")}。到这个时间，再查当天尚未开始的预约。已确认但没分出去的再找一次，未确认的只提醒原负责人，已安排好的不换人。之后才确认的仍立即处理。|Match as soon as a booking is confirmed. At ${val("check")}, check today’s upcoming bookings again. Retry unmatched confirmed bookings, remind the owner of unconfirmed ones and leave assigned ones alone. Later confirmations are still handled immediately.`,
        ],
        [
          "每场至少预留多久|Minimum time reserved per booking",
          `从预约开始给 CC 至少留 ${val("gap")} 分钟。实际预约更长就按实际时长。比如 19:00 开始、约了 30 分钟，最早 ${end} 才能接下一场。只影响排班冲突判断，不改变用户预约时长。|Reserve at least ${val("gap")} minutes from the start, or the actual duration if longer. For a 30-minute booking at 19:00, the earliest next slot is ${end}. The customer’s booking duration stays unchanged.`,
        ],
        [
          "新线索等多久提醒组长|When to alert a lead’s supervisor",
          `从首次待分配开始计时。等满 ${val("wait")} 分钟仍没人接，就通知组长一次。找不到有效组长则通知业务线管理员。每 5 分钟重试，重试不重新计时。提醒后继续等，不会给 CC 升级或强行分配。|After ${val("wait")} minutes without an owner, notify the team lead once, or the Business Line administrator if unavailable. Retry every 5 minutes without resetting the timer. An alert neither promotes a CC nor forces assignment.`,
        ],
      ],
    ],
    cover: [
      "谁可以代接？全员休假怎么办？|Who can cover when others are unavailable?",
      [
        [
          "允许 CC 代接|Allow CC coverage",
          "TMK 本应接收但无人可接时，打开此项才可以把这部分新线索给合格 CC。关闭则等待。|When TMKs cannot take their share, allow eligible CCs to receive it. Otherwise those leads wait.",
        ],
        [
          "允许 TMK 代接|Allow TMK coverage",
          "CC 已满、休假或过了停接时间时，打开此项才可以让合格 TMK 代接。代接仍扣本人的任务和总额度，不在之后补回比例。|When CCs are full, on leave or past cutoff, eligible TMKs can cover if enabled. Both caps still apply. There is no catch-up allocation.",
        ],
        [
          "所有合格 CC 都请了整天假|All otherwise eligible CCs on full-day leave",
          "默认不派给休假的人。先看 TMK 能否按规则接收。若 TMK 无人可接，且本来符合条件的 CC 至少有一人、全部请整天假，开启后才允许在这些 CC 中选人。只要有符合条件的 TMK，关闭代接也不能借此派给休假 CC。|By default, people on leave receive nothing. Check TMKs first. Only if no TMK is available and every otherwise eligible CC is on full-day leave may this option select one of them. Disabling coverage does not make an available TMK unavailable.",
        ],
        [
          "哪些情况不能放宽|Restrictions that still apply",
          "仅用于普通新线索，CC 占比须大于 0。仍检查分组、身份、禁接、停接时间和容量。午休、下班和休息日仍按正常规则分新线索，跟进计时暂停。整日请假的人通过例外接到线索时，也等上班再计时。无人合格就等待，不用于预约、存量、指定或批量分配。|Only ordinary new leads with a positive CC share qualify. Group, eligibility, blocks, cutoff and caps still apply. Breaks, off-hours and rest days pause follow-up timers but normal new lead rules still apply. Timers also pause for those assigned an exception during leave. No exception for bookings, existing leads, directed or bulk assignments.",
        ],
      ],
    ],
    promotion: [
      "哪些成交算升级？|Which sales qualify?",
      [
        [
          "从何时开始累计|When counting starts",
          `从正式上岗或最近一次降为新 CC 开始，累计 ${val("orders")} 笔归本人、首购且实收扣掉退款后仍大于 0 的订单即可，不限天数。存量客户首购也算。测试、赠送、免费兑换和全额退款都不算。|Count ${val("orders")} first purchases credited to the CC with positive net receipts since starting work or the latest demotion. No time limit applies. Existing leads qualify. Tests, gifts, free redemptions and fully refunded sales do not.`,
        ],
        [
          "达标后|After qualification",
          "当天照常接存量，不重置额度。次日零点新客权重生效后，同步停发存量并开始参与新线索和预约承接。计算失败时沿用存量规则并提醒管理员。|Keep the same stock limits for the day. At the next local midnight, switch from stock to new leads and handoffs when weights take effect. If calculation fails, keep stock routing and alert an administrator.",
        ],
      ],
    ],
    demotion: [
      "什么时候转为新 CC？|When does a CC return to new status?",
      [
        [
          "满足任一条件|Either condition applies",
          `从最近一次合格成交算起，连续 ${val("days")} 个完整工作日未成交，或又接了 ${val("leads")} 条新线索还没成交，次日转为新 CC。休息和请假不增加计数。再次成交后两项都重新计算。|Return to new CC status the next day after ${val("days")} full workdays or ${val("leads")} new leads without another qualifying sale. Rest and leave do not add to either count. A qualifying sale resets both.`,
        ],
        [
          "原来的客户怎么办|What happens to existing work?",
          "原客户和已有预约继续跟进。暂停接新线索和转交预约，符合条件时可从公海接收新人存量。|Keep existing customers and bookings. Stop receiving new leads and handoffs. Eligible existing leads can be assigned from the shared pool.",
        ],
      ],
    ],
    batch: [
      "首批怎么分，何时再发？|How do batches and refills work?",
      [
        [
          "什么时候生效|When changes apply",
          "首次配置默认关闭。审批通过后从业务线当地次日零点生效。|Off by default. Changes take effect at local midnight after approval.",
        ],
        [
          "先找合适的线索|Find eligible leads",
          "上班时从有权限的公海里找无主线索，优先分配最早入池的。只分配允许自动派发、已过冷却期且未受保护的线索。待分配的新线索不参与。|At shift start, take the oldest unowned leads from authorized pools first. Only unprotected leads eligible for automatic assignment with no remaining cooldown qualify. Exclude queued new leads.",
        ],
        [
          "每次发几条|Batch size",
          `个人设置优先，默认每人每批最多 ${val("stockBatch")} 条，每天最多 ${val("stockDaily")} 条，每人所有任务默认合计最多 ${val("total")} 条。按剩余额度最少的那一项发。主动领取也占当天存量和个人总量，不占新线索配额。|Individual limits apply first. Defaults are ${val("stockBatch")} per batch, ${val("stockDaily")} existing leads per day and ${val("total")} total assignments per person. The lowest remaining limit wins. Manual claims use both daily caps, never new-lead quotas.`,
        ],
        [
          "轮流分给新人|Take turns",
          "新入职和降级的新 CC 一人一条轮流接，下一批从上次最后接收人的下一位开始。不看销售业绩。请假、休息、未当班、禁接、已满额或已切换到新线索的跳过。|New and demoted CCs alternate one lead at a time, resuming after the last recipient. Sales scores do not apply. Skip anyone absent, off shift, blocked, full or already switched to new leads.",
        ],
        [
          "先打完再补|Call before refilling",
          "自己手上需要首呼的存量都拨过一次，才发下一批。未接通也算，重复拨同一条不抵其他线索。某人没打完不影响别人。跨日重置额度，但没打完的仍要打。达标当天继续按剩余额度补发，次日切换成功后不再补发。已接客户继续跟进。|Call every existing lead that still needs a first call before the next batch. Unanswered calls count. Repeat calls cannot cover other leads. Each CC progresses independently. Daily limits reset at midnight, pending first calls do not. Refills continue on qualification day within the original limits and stop when next-day routing takes effect. Existing customers stay with the CC.",
        ],
        [
          "举例|Example",
          "两名新人当班，个人设置优先，默认每人每批最多 10 条。15 条轮流分，一人 8 条，另一人 7 条。后来又有 20 条入池，只有第二个人打完首呼，就只给第二个人补 10 条。|Two new CCs split 15 leads into 8 and 7 with a batch cap of 10. When 20 more arrive, only the second CC has called everyone, so only they get 10 more.",
        ],
        [
          "什么时候再检查|When to check again",
          "首呼完成、有线索入池或重新上班时检查，班内每 5 分钟再查一次。没线索就等，有剩余就留在公海。关闭后不再主动派，已分配的客户和跟进任务保留。|Check after calls, pool arrivals and shift starts, and every 5 minutes on shift. Surplus leads stay in the pool. Turning this off stops future batches without taking back leads or tasks.",
        ],
      ],
    ],
    stockCount: [
      "这些数字怎么算？|How are these counts calculated?",
      [
        [
          "当日已收存量 / 其他负载|Received today / Other workload",
          "前者是今天已接到的存量，转出也不退。后者包括当天的新线索和当天要承接的预约。两项加起来就是已用总量。|Existing leads received today still count after transfer. Other workload includes new leads and bookings for today. Add both numbers for total capacity used.",
        ],
        [
          "待首呼 / 合格成交|First calls due / Qualifying orders",
          "待首呼是仍归本人并且本次分配后还没拨过的存量数。合格成交是成为新 CC 后归本人并有实际收入的有效首购数。|Calls due are existing leads still owned and not yet called since assignment. Qualifying orders are credited first purchases with positive net receipts since becoming a new CC.",
        ],
        [
          "本批接收 / 留在公海|This batch / Left in pool",
          "本批接收按本轮成功接收的线索数计算。未分出去的无主线索留在公海。|Count successful assignments only. Unassigned leads stay in the public pool.",
        ],
      ],
    ],
    forecast0: forecastRules(0),
    forecast1: forecastRules(1),
    forecast2: forecastRules(2),
    nextBatch: [
      "下一批怎么估算？|How is the next batch estimated?",
      [[
        "按人轮流分|Rotate equally",
        "取当前授权公海里符合条件的无主线索，每条只算一次。按生效规则从上次接收人的下一位开始，一人一条，不看权重。待首呼未清、未当班或满额就跳过。自动派发关闭、无人可接或没有库存时，本批预计分出 0 条。|Use unique eligible unowned leads in authorized pools. Under the live rule, resume after the last recipient and rotate one at a time, without weights. Skip staff with calls due, off shift or at capacity. If disabled, empty or without recipients, the projection is zero.",
      ]],
    ],
    selection: [
      "怎么选出接收人？|How is the recipient chosen?",
      [
        [
          "加权平滑轮转|Smooth weighted round robin",
          "每来一条，系统按当时可接人员的权重算出每个人应得的份额，谁比应得的数量少得最多，这条就先给谁。比如只有两人，权重为 80 和 50，连续 13 条都能接时，两人分别拿 8 条和 5 条。来一条就分一条，达到预计数仍可继续接。|Each arrival adds a share for every eligible person according to their weight. The person furthest below their running share goes first. With stable weights of 80 and 50, two people receive 8 and 5 of 13 assignments. Routing proceeds immediately and continues beyond estimates.",
        ],
        [
          "单次加权随机|Weighted random",
          "每次按合格人员的分数占比重新抽取。分数越高机会越大，同一人可能连续接到多条。|Draw afresh in proportion to each eligible person’s score. The same person may receive several leads in a row.",
        ],
        ...(task === 2
          ? [
              [
                "承接优先序|Handoff priority",
                "优先选承接分高的 CC。同分时，先选当天预约少的，再选更久没接到预约的，最后选编号小的。|Prefer a higher handoff score, then fewer bookings that day, the longest time since the last handoff, then the lowest ID.",
              ],
            ]
          : []),
      ],
    ],
    quota: [
      "预估和占比会改变什么？|What do forecast and shares change?",
      [
        [
          "每日预估|Daily forecast",
          "保存后，按生效占比和权重更新个人预计获得。未填预估照常分配，实际量少不补发，多了继续分。达到接收上限才停接该项。|Saving updates personal estimates using live shares and weights. Routing continues even without a forecast or above the estimate. Low volume creates no top-up. The task stops at its cap.",
        ],
        [
          "角色池占比|Role shares",
          "两边都能接时按占比轮流分。比如 70% 和 30% 时，10 条大致分成 7 条和 3 条。只剩一边可接时按代接规则处理。存量、指定和预约不占比例。|When both roles are available, a 70/30 split gives about 7 and 3 out of 10. Otherwise use coverage rules. Existing leads, directed assignments and bookings do not count.",
        ],
      ],
    ],
  };
}
function help(k) {
  const [title, rows] = explanations()[k];
  return `<details class="rules" data-rule="${k}"><summary>${t(k.startsWith("forecast") || k==="nextBatch" ? "口径|Definition" : "查看规则|View rules")} · ${t(title)}</summary><div>${rows.map(([h, txt]) => `<p><strong>${t(h)}</strong>${t(txt)}</p>`).join("")}</div></details>`;
}
function syncHelp() {
  const all = explanations();
  document.querySelectorAll("[data-rule]").forEach((el) => {
    const info = all[el.dataset.rule];
    if (!info) return;
    el.querySelectorAll("p").forEach(
      (p, i) => (p.lastChild.textContent = t(info[1][i][1])),
    );
  });
}
