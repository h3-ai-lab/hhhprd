# 落地页视频支持 YouTube 与点击原位播放

> 运营可直接在落地页皮肤中配置 YouTube 视频。用户先看到封面，点击后可原位播放或打开现有弹层；视频框过小时自动改用弹层。存量 MP4/CDN 页面保持原有行为。

| 项目编号 | 状态 |
|---|---|
| REQ-LP-VIDEO-001 | 待上传 |

| 入口 | 用途 |
|---|---|
| [PRD](https://h3-ai-lab.github.io/hhhprd/prd-lp-youtube-video-playback.html) | 链接识别、播放方式、尺寸兜底、历史兼容、权限和异常规则 |
| [交互原型](https://h3-ai-lab.github.io/hhhprd/projects/lp-youtube-video-playback/prototype/) | 体验皮肤编辑、全页预览和主要播放状态 |

## 项目边界

- 支持 YouTube 观看页、短链接、Shorts 和播放页四种常见链接。
- 新增“点击原位播放”，并保留现有静音循环和弹层播放。
- YouTube 使用独立嵌播分支，不引入新的通用播放器框架。
- YouTube 首屏只展示封面，用户点击后才加载播放器。
- 存量 MP4/CDN 视频不迁移、不批量替换，原有行为保持不变。
- 不处理播放列表、直播、私密视频和任意第三方网页。

## 交付物

| 目录 | 内容 |
|---|---|
| `prd/` | 单文件功能 PRD |
| `prototype/` | 皮肤编辑、全页预览和中英文交互原型 |
| `memory/` | 已确认事实和产品决策 |
| `rag/` | 需求来源与现有落地页资料 |
