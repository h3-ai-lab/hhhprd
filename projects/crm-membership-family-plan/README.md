# CRM 添加会员时长支持家庭套餐与 Pro/Max

用户中心和销售中心共用一个“添加会员时长”弹窗，支持添加体验天数或家庭套餐，并选择 Pro/Max 会员等级。

| 项 | 内容 |
|---|---|
| 状态 | 待评审 |
| 需求编号 | REQ-MEMBER-001 |
| 正式 PRD | [PRD](prd/PRD.md) |
| 线上原型 | [打开线上原型](https://h3-ai-lab.github.io/hhhprd/projects/crm-membership-family-plan/prototype/) |
| 需求类型 | 表单、字段与列表；补充规则状态与数据、权限与审计 |

## 本版边界

- 移除“手动银行转账”。
- “添加体验天数”和“添加家庭套餐”都展示 Pro/Max，默认 Pro。
- 体验天数继续传 `manual`；家庭套餐传 `manual_2`，两种类型都传会员等级。
- 会员时长允许 1～1095 天。
- 选中 Pro/Max 时展示对应当前课程到期时间和剩余天数；没有有效课程时不展示。
- 原有开通类型说明和天数说明保留在原位置；Landing Page 同时兼容 `manual` 与 `manual_2`。
