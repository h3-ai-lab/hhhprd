# 来源与证据

| 来源 | 类型 | 用途 | 优先级 |
|---|---|---|---|
| `https://qjphu5vphyf4.jp.larksuite.com/base/Bi47bGSoOawp8yselZ1jIIhmpIG` | 在线只读飞书多维表格 | 三页看板结构、字段、布局和当前展示值 | 最高 |
| 用户提供的看板页签截图 | 图片 | 确认三页名称和页面选择顺序 | 高 |
| `dashboard-data.json` | 本地聚合快照 | 原型中的只读聚合值 | 高 |
| `source-appointments.ndjson` | 本地只读快照 | 预约、试听、跟进、定金指标核对 | 高 |
| `source-appointments-formula.ndjson` | 本地只读快照 | 团队公式和定金公式核对 | 高 |
| `source-payments.ndjson` | 本地只读快照 | 收入、订单、套餐、来源指标核对 | 高 |
| `source-payments-sales.ndjson` | 本地只读快照 | 回款销售团队归属核对 | 高 |

## 证据边界

- 本文档和原型基于 2026-11-26 的只读数据快照。
- 页面只展示聚合结果，不包含客户手机号、个人备注、支付账号等敏感明细。
- 原看板中的目标值以当前看板配置为准，不根据实际结果反推目标。
- 页面结构以源看板截图和实际浏览器页面为准，未新增源看板之外的业务页签。
