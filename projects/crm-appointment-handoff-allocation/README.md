# 预约承接二次分配

账号含 TMK 身份时，其预约默认需要二次分配；账号含 CC 身份时，自动进入承接候选，双身份同时生效。系统先校验自动回收的 CC 锁定，再按生效权重、同日预约负载和休假更新 `current_cc`；仅含 TMK 的账号不接收，包含 TMK 身份的账号可逐人配置“不接受二次分配”。预约、到课与成交归因独立保留。

| 入口 | 用途 |
|---|---|
| [PRD](prd/PRD.md) | 业务规则、页面、权限、数据和异常 |
| [线上原型](https://h3-ai-lab.github.io/hhhprd/projects/crm-appointment-handoff-allocation/prototype/) | 查看上线后的分配任务、规则设置和操作记录 |

`prd/PRD.md` 是唯一业务决策源；原型只展示上线后的产品界面，不替代 PRD。
