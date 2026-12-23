# LP 离场挽留弹窗 Memory

## Confirmed Facts

- 当前落地页分为获客型和支付型。获客型只完成注册；支付型注册完成后继续进入当前 LP 已关联 SKU 的套餐选择、结算和支付。
- 2026-12-23 核对的韩国测试模板 `KR_SKIN_J` 返回 `pageType=pay`、`lpType=104`、`afterRegisterAction=sku_promo_pay`。
- 该模板注册页由场景图和原位视频、Dino AI 注册卡、标题说明、+82 手机号、SMS 验证码、渐变主按钮、必填和选填条款、Kakao 登录和注册后场景图组成。
- 该模板配置 `loginOrder=[phone,kakao]`、`thirdPartyLogins=[kakao]`、`ctaStyle=#ffd56a→#ff7a18`、`requiredTermsDefaultChecked=true`。
- 当前落地页的 SKU 以 LP 已关联 SKU 为准；渠道或商品库中存在但未关联当前 LP 的 SKU 不进入当前页面弹窗。
- 渠道码到 LP ID 再到注册/支付和订单是现有获客归因链路。

## Decisions

- 项目编号为 `LP-RETENTION-001`，公开 slug 为 `lp-exit-retention-modal`。
- Lark 文档：`https://qjphu5vphyf4.jp.larksuite.com/docx/WsA8dRqxCo5XdQxhMknjtB2gp6f`，位于知识库节点“Landing Page 十期需求文档”下。
- 弹窗内容按状态优先级判定：未注册提醒注册；已选 SKU 未支付提醒当前 SKU；未选 SKU 时按 LP 配置展示下载 App 弹窗或 Kakao 加好友弹窗之一；结算和已付费不展示。
- 注册提醒不展示 SKU 或价格。
- 已选 SKU 提醒直接使用当前选择，不新增候选、不重新推荐、不从渠道额外取 SKU。
- 下载 App 和 Kakao 加好友是两个独立弹窗，分别保存开关、文案和样式，不合并成一个弹窗。
- 两个独立弹窗都开启时，按 LP 配置优先级只展示一个；同一会话不连续弹两个。
- 配置包含四类内容：注册提醒、SKU 提醒、下载 App 弹窗、Kakao 加好友弹窗；每类可配置开关和本地化标题、说明、按钮。
- 注册页不使用输入空闲触发；键盘或输入框聚焦时第一次返回只收起键盘。
- 移动端最多拦截第一次返回；关闭后冷却 7 天；同会话最多展示一次。
- 弹窗沿用现有皮肤，不修改注册卡、条款、第三方登录、套餐页和支付页。
- 弹窗只做提醒入口；继续注册聚焦首个未完成项，继续 SKU 进入该 SKU 原有结算。
- 每次点击生成 `click_id`；继续注册结果与 SKU 订单分别关联该标识。
- 历史落地页默认关闭，不批量回填。

## Glossary

- 注册提醒：未完成注册时出现离场意图，提醒用户继续当前注册。
- SKU 提醒：用户已经选择当前 LP 已关联 SKU 但尚未进入支付，提醒继续完成该 SKU。
- 下载 App 弹窗 / Kakao 加好友弹窗：两个独立配置的离场弹窗，仅在已注册且未选 SKU 时按优先级使用其中一个。
- 离场点击标识：动作点击时生成并传递到注册结果或订单的唯一归因标识。
