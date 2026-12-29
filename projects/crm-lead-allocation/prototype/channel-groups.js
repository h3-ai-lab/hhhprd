"use strict";
// Present just the sales center's group editor inside the allocation workbench.
// Use its channel uniqueness checks, member status, form validation and save flow.
const sendGroups = (action, data = {}) =>
  parent.postMessage(
    { action, ...data },
    location.protocol === "file:" ? "*" : location.origin,
  );
const sampleRegions = {
  VN: ["越南", "Vietnam"],
  ID: ["印度尼西亚", "Indonesia"],
  SG: ["新加坡", "Singapore"],
  SA: ["沙特阿拉伯", "Saudi Arabia"],
};
function loadGroupLine(id) {
  if (LINES.some((l) => l.id === id)) return;
  const [zh, en] = sampleRegions[id];
  LINES.push({ id, zh: zh + "业务线", en: en + " Business Line" });
  const region = (s) => s.replace(/^th_/, id.toLowerCase() + "_");
  GROUPS[id] = GROUPS.TH.map((g, i) => ({
    id: region(g.id),
    nameZh: zh + ["一", "二", "三"][i] + "组",
    nameEn: en + " Group " + (i + 1),
    zh: g.zh.replaceAll("泰国", zh),
    deptZh: g.deptZh.replaceAll("泰国", zh),
    deptEn: g.deptEn.replaceAll("Thailand", en),
    members: [["cc01", "cc02"], ["cc03"], []][i],
  }));
  CHANNELS[id] = CHANNELS.TH.map((c) => ({
    id: region(c.id),
    code: c.code.replace(/^TH-/, id + "-"),
    zh: c.zh.replace(/ TH$/, " " + id),
    en: c.en.replace(/ TH$/, " " + id),
  }));
  current[id] = {
    weights: GROUPS[id].flatMap((group) =>
      group.members.map((name) => ({ name, orgId: group.id, weight: 1 })),
    ),
    rules: persisted.TH.rules.map((rule) => ({
      id: rule.id.replace("_th_", "_" + id.toLowerCase() + "_"),
      enabled: true,
      channelIds: rule.channelIds.map(region),
      groupIds: rule.groupIds.map(region),
    })),
    drop: clone(persisted.TH.drop),
  };
}
let allowGroupEdit = false;
window.addEventListener("message", (e) => {
  if (
    e.source !== parent ||
    e.origin !== (location.protocol === "file:" ? "null" : location.origin) ||
    e.data?.action !== "loadGroups" ||
    document.body.classList.contains("ready")
  )
    return;
  const { line, en, editable, rules } = e.data;
  if (!["TH", "MY", ...Object.keys(sampleRegions)].includes(line)) return;
  loadGroupLine(line);
  lineId = line;
  lang = en ? "en" : "zh";
  allowGroupEdit = !!editable;
  if (Array.isArray(rules)) current[lineId].rules = rules;
  openSettings();
  document.title = copy().groupRules;
  const app = document.getElementById("app");
  if (!allowGroupEdit) {
    document.body.classList.add("view-only");
    app
      .querySelectorAll("[data-rule-toggle]")
      .forEach((el) => (el.disabled = true));
    app.querySelector("[data-action=cancel-settings]").textContent =
      copy().close;
  }
  document.body.classList.add("ready");
  new ResizeObserver(() =>
    sendGroups("groupsResize", { height: app.getBoundingClientRect().height }),
  ).observe(app);
});
document.addEventListener("click", (e) => {
  const action = e.target.closest("button")?.dataset.action;
  if (modalOpen) return;
  if (action === "save-settings" && allowGroupEdit)
    sendGroups("groupsSave", { rules: current[lineId].rules });
  else sendGroups("groupsCancel");
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") sendGroups("groupsCancel");
});
sendGroups("groupsReady");
