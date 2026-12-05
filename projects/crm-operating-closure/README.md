# CC 快捷工作队列

> 在现有销售中心列表增加 5 个面向 CC 的快捷工作队列，默认收起复杂筛选，并按队列展示贴合当前工作的默认字段。

| 项目编号 | 状态 |
|---|---|
| PROG-CRM-001 | 评审后修订 |

| 入口 | 用途 |
|---|---|
| [PRD](https://h3-ai-lab.github.io/hhhprd/prd-crm-operating-closure.html) | 5 个快筛、默认字段、报告、权限和数据规则 |
| [交互原型](https://h3-ai-lab.github.io/hhhprd/projects/crm-operating-closure/prototype/) | 体验快筛、收起筛选、动态字段和体验课报告 |
| [CRM经营闭环规划](https://h3-ai-lab.github.io/hhhprd/crm-operating-closure.html) | 独立规划文档，包含管理层汇报、阶段路线和经营闭环说明 |
| [CRM能力现状及规划](https://h3-ai-lab.github.io/hhhprd/projects/crm-operating-closure/dashboard/) | 按售前、售中、售后拆解管理指标、销售功能、字段缺口与智能能力 |

## 项目定位

本项目聚焦 CC 在销售中心内的快捷筛选：系统根据现有跟进、外呼、预约、体验课、咨询、PL 和订单数据，计算每个线索的唯一主工作队列。今日新注册高意向待接通与历史未联系待接通是两个独立队列，不做合并。本期不新增页面、菜单、持久化队列字段或独立任务中心。

更高层的 CRM 经营闭环规划已拆分为独立规划项目，不再作为本项目下的附属汇报入口。

## 交付物

| 目录 | 内容 |
|---|---|
| `prd/` | 单文件功能 PRD |
| `prototype/` | 销售中心快捷队列原型 |
| `briefing/` | 旧汇报地址兼容文件；正式入口见独立“CRM经营闭环规划” |
| `dashboard/` | 面向领导与业务的 CRM 能力现状及规划手册 |
| `memory/` | 已确认事实、决策和术语 |
| `rag/` | 资料来源 |
