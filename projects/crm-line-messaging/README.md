# CRM 多渠道消息发送（LINE 首发）

> 在销售中心复用现有业务线和客户数据范围完成消息选择；底层建立通用发送任务与通道适配器，一期只接入 LINE Multicast。

| 项 | 内容 |
|---|---|
| 状态 | 评审后修订 |
| 需求编号 | REQ-LINE-001 |
| 正式 PRD | [PRD](prd/PRD.md) |
| 线上原型 | [打开线上原型](https://h3-ai-lab.github.io/hhhprd/projects/crm-line-messaging/prototype/) |
| 原型源码 | [prototype/index.html](prototype/index.html) |
| 需求类型 | 集成与自动化；规则、状态与数据；权限与审计 |

## 页面策略

- 不新增独立 LINE 消息页面。
- 在 `销售管理 → 销售中心 → 我的跟进` 增加客户多选、业务线范围展示和消息发送入口。
- 客户列表只增加“可发送状态”字段，筛选区只增加“可发送状态”条件；绑定、关注和营销授权不在列表及筛选中展示。
- 发送任务、批次、接收人快照、结果和重试保持通道无关。
- 一期只显示 LINE 通道；后续新通道必须声明能力并完成校验后才能上线。

## 最小客户端信息

绑定客户和发送消息至少需要：

```text
user_id
provider_id
line_user_id
friend_status
marketing_consent
```

另需 `event_id`、`event_type`、`consent_version`、`consent_at` 和 `event_at` 保证幂等、授权追溯与乱序处理。

客户端不需要向 CRM 提供 LINE Channel Access Token、Channel Secret、用户 Access Token 或 Refresh Token。官方账号凭证只由服务端消息集成保存。

## 本版边界

- 不包含客户端 LINE 登录、关注引导和授权界面。
- 不支持手工创建绑定；管理员只能解除错误绑定。
- 支持单一业务线、1–100 位客户的 LINE Multicast 文本消息；超过 100 位必须拆分，系统不自动拆批。
- 消息正文由发送人直接填写，不提供快捷模板或模板配置。
- 不支持定时、自动化或富消息。
- LINE 返回成功只表示“已受理”，不表示已送达或已读。

## 项目结构

| 目录 | 内容 |
|---|---|
| `workflow/` | 集成事件、状态和一致性检查扩展 |
| `skills/` | 公共 Skill 继承说明 |
| `rag/` | CRM 现状与 LINE 官方能力来源 |
| `memory/` | 已确认范围和关键决策 |
| `prd/` | 单文件 PRD |
| `prototype/` | 中英文可切换的 CRM 工作台原型 |
