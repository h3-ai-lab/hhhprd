# 预约承接二次分配

TMK 确认有效预约后，系统先校验自动回收的 CC 锁定和业务线免转移 CC，再在指定的可承接人员中按生效权重、同日预约负载和休假自动更新 `current_cc`，把已预约线索交给 CC 完成 show-up，并独立保留分配、到课与成交归因。

| 入口 | 用途 |
|---|---|
| [PRD](prd/PRD.md) | 业务规则、页面、权限、数据和异常 |
| [线上原型](https://h3-ai-lab.github.io/hhhprd/projects/crm-appointment-handoff-allocation/prototype/) | 查看上线后的分配任务、CC 承接情况、规则设置和操作记录 |

`prd/PRD.md` 是唯一业务决策源；原型只展示上线后的产品界面，不替代 PRD。
