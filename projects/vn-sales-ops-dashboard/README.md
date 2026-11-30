# VN 销售与营销经营看板指标口径治理

| 项 | 内容 |
|---|---|
| 需求编号 | REQ-DASH-009 |
| 状态 | 待评审 |
| 正式 PRD | [PRD 阅读页](https://h3-ai-lab.github.io/hhhprd/prd-vn-sales-ops-dashboard.html)（源稿：[PRD.md](prd/PRD.md)） |
| 交互原型 | [线上原型](https://h3-ai-lab.github.io/hhhprd/projects/vn-sales-ops-dashboard/prototype/) |
| 项目管理计划 | [PROJECT-PLAN.md](PROJECT-PLAN.md) |
| 需求类型 | 看板与指标；规则状态与数据、权限与审计 |

## 本版范围

- 复刻原看板“本月经营”“本月累计 - 预约到场”“每日报告 - 今日报告”三页。
- 为全部指标提供口径入口，明确来源、公式、分子、分母、单位、范围、时间、去重和空值规则。
- 原型支持中英文切换、业务线/团队筛选、当前范围 `.xls` 导出和完整页面导航。
- 本轮按用户要求只生成本地文件，不发布到线上。

## 项目结构

| 目录 | 内容 |
|---|---|
| `prd/` | 单文件 PRD 源稿及本地 HTML 阅读页 |
| `prototype/` | 三页看板及指标口径抽屉的中英文交互原型 |
| `workflow/` | 指标口径阶段的项目补充检查 |
| `skills/` | 公共 Skill 继承说明 |
| `rag/` | 看板、数据快照与字段来源清单 |
| `memory/` | 已确认事实、决策、术语和数据边界 |
