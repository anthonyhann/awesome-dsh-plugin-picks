# awesome-dsh-plugin-picks

> 本清单独立维护，与 [beancookie/awesome-dsh-plugin](https://github.com/beancookie/awesome-dsh-plugin) 及 `awesome-dsh-plugin` 组织无隶属关系。

**只收真装过的 DSH 插件。** 共 28 条 · 🟢 本机实测 28 条 · 覆盖 12/15 类 · 26 条有公开安装源。

```sh
dsh plugin --profile web add <包名>   # 装完重启 DSH 生效
```

标「本地包」的条目是私有或本地路径安装，**你机器上装不到**——留在清单里是为了记录我们实际在用，不是提供安装入口。

## 目录

[UI](#ui) · [主题](#theme) · [会话](#session) · [记忆](#memory) · [开发](#dev) · [设计](#design) · [工具](#tools) · [工作流](#workflow) · [通知](#notify) · [模型接入](#model) · [开发运行时](#runtime) · [插件源](#source)

## 分类

### UI

| 状态 | 插件 | 版本 | 一句话 |
|---|---|---|---|
| 🟢 实测 | [dsh-navbar](https://github.com/vlln/dsh-navbar) | `0.4.0` | 对话节点导航条：右缘节点串快速跳转到任意 user 消息 |
| 🟢 实测 | [dsh-visualize](https://github.com/Nagi-ovo/dsh-visualize) | `0.1.10` | visualize 工具+配套技能：把交互式 HTML 片段渲染成会话内沙箱卡片 |
| 🟢 实测 | dsh-whale-widget | `0.4.2` | 余额小鲸鱼挂件：余额/今日已用/峰谷定价，可自定义角色动图与音效 |

### 主题

| 状态 | 插件 | 版本 | 一句话 |
|---|---|---|---|
| 🟢 实测 | [dsh-deepsea-echo](https://github.com/cshengyi023-collab/dsh-deepsea-echo) | `0.3.3` | 明日方舟风格启动动画：PRTS 终端+声呐扫描，4.6 秒，4 套原声可选 |

### 会话

| 状态 | 插件 | 版本 | 一句话 |
|---|---|---|---|
| 🟢 实测 | dsh-chat-import | `0.26.7` | 25+ AI 编程 Agent 聊天记录导入为可续聊会话，支持反向导出 |

### 记忆

| 状态 | 插件 | 版本 | 一句话 |
|---|---|---|---|
| 🟢 实测 | dsh-memory（灵枢） | `0.11.1` | 灵枢：长期记忆/知识飞轮/递归反思，对话自动沉淀为 md 认知图 |
| 🟢 实测 | [dsh-mnemon](https://github.com/omdsh-dev/dsh-mnemon) | `0.5.44` | 可组合视图式上下文：三层记忆（Runtime/Documents/Memory Spaces）+自进化技能 |

### 开发

| 状态 | 插件 | 版本 | 一句话 |
|---|---|---|---|
| 🟢 实测 | dsh-android | `0.1.0-rc.12` | Android 模拟器与 USB 真机：纯 adb 驱动，实时流+点按+文字输入 |
| 🟢 实测 | dsh-ios | `0.1.0-rc.10` | iOS 模拟器实时流：构建安装启动，截图/日志/点按都在会话内 |
| 🟢 实测 | dsh-ios-simulator-helper | `1.3.2` | Xcode 项目发现与脚手架、模拟器启停装卸、截图日志与 idb UI 自动化 |
| 🟢 实测 | dsh-pi-subagent | `0.2.5` | 把 pi-dev 当子代理：每次委派一个子进程并投影成可查的 DSH 子会话 |

### 设计

| 状态 | 插件 | 版本 | 一句话 |
|---|---|---|---|
| 🟢 实测 | dsh-image-gen | `0.9.3` | 统一生图入口：Gemini/OpenAI/Seedream/DashScope/本地 ComfyUI |
| 🟢 实测 | dsh-media-desk | `2.7.2` | 一句话记灵感一键成稿：口播脚本/标题/封面/配图/黑白线稿分镜 |
| 🟢 实测 | [dsh-openpencil](https://github.com/ZSeven-W/dsh-openpencil) | `0.1.0-rc.13` | .op 设计稿无头渲染、只读画布预览与受管编辑器 |

### 工具

| 状态 | 插件 | 版本 | 一句话 |
|---|---|---|---|
| 🟢 实测 | dsh-bundle (dfy) | `0.1.4` | 八合一套装：壁纸/外观/归档管理/媒体块/生图/可视化/任务守卫/Codex 桥 |
| 🟢 实测 | dsh-free-search | `0.9.17` | 27 引擎免费搜索：智能路由+中英语言池+平台搜索+域黑名单 |
| 🟢 实测 | dsh-see-now | `0.2.2` | 实时看屏幕/摄像头：按画面变化挑帧，只把变了的几帧拼成一张图 |

### 工作流

| 状态 | 插件 | 版本 | 一句话 |
|---|---|---|---|
| 🟢 实测 | [ds-bot](https://github.com/Fei2411/DS-Bot) *（本地包）* | `0.3.10` | 长期驻留 Bot 团队：Main Bot、Bot 间消息与群聊 |
| 🟢 实测 | dsh-client-auto-continue | `0.20.0` | 断会话自动续跑，可选自主循环 |

### 通知

| 状态 | 插件 | 版本 | 一句话 |
|---|---|---|---|
| 🟢 实测 | dsh-im | `5.7.0` | 十通道 IM 桥：微信/飞书/企微/钉钉/QQ/TG/WhatsApp/Slack/Discord/Matrix |
| 🟢 实测 | dsh-notification | `0.1.2` | 回合完成/出错/待审批的桌面与 webhook 通知 |

### 模型接入

| 状态 | 插件 | 版本 | 一句话 |
|---|---|---|---|
| 🟢 实测 | dsh-connect-workbuddy | `5.17.0` | 接入本机 WorkBuddy 模型（国内+国际），积分倍率自动读取、账号池换号 |
| 🟢 实测 | [dsh-oh-my-claude](https://github.com/lcestou/dsh-oh-my-claude) | `1.7.0` | 已登录 Claude Code CLI 变 provider：实时模型/会话恢复/审批/远程 SSH |
| 🟢 实测 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) *（本地包）* | `2.7.2` | 免登录免 Key 用前沿模型，10 个账号渠道+本地 OpenAI 网关+积分看板 |
| 🟢 实测 | modlens | `3.27.2` | 给纯文本模型接视觉：经 Antigravity CLI 读图与看屏 |

### 开发运行时

| 状态 | 插件 | 版本 | 一句话 |
|---|---|---|---|
| 🟢 实测 | dsh-pocket | `2.12.0` | 手机扫码同步访问电脑 DSH：局域网+公网，实时同屏 |
| 🟢 实测 | [dsh-purge-community](https://github.com/kingcharleslzy-ai/dsh-purge) | `1.7.14` | 状态自检+提示词与规则管理+本机备份回滚，含 88 patch 指令清洗与红队子插件 |

### 插件源

| 状态 | 插件 | 版本 | 一句话 |
|---|---|---|---|
| 🟢 实测 | safer-dsh-market | `0.10.1` | 第三方插件市场，走官方插件管理器安装，并对已装插件做 AI 安全审查 |

## 分类全集与空缺

本清单按 15 类组织。当前空缺 3 类，暂无实测条目：

- 测试（`test`）
- 性能（`perf`）
- 技能（`skill`）

空缺不是遗漏。补进来的唯一路径是**装上并实际用过、标 🟢**，不接受只被社区收录就进主表。
候补池见 [`data/backlog.json`](data/backlog.json)。

## 收录标准

| 状态 | 含义 | 门槛 |
|---|---|---|
| 🟢 实测 | 本机装上并实际用过 | 记插件版本 + 日期 |
| 🟡 核过 | 读过源码与 README 确认功能属实 | 记核读日期，install 经语法校验 |
| ⚪ 社区 | 仅见社区清单 | **只进 backlog，不进本表** |

状态只能升级不能降级；降级须写明原因。

## 免责

收录不代表安全背书。插件是你机器上运行的第三方代码——装之前请看源码、许可与风险声明。

---

本 README 由 `node scripts/build-readme.mjs` 从 `data/plugins.json` 生成，请勿手改。
