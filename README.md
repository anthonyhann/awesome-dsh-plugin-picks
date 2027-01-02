# awesome-dsh-plugin-picks

**[→ 打开在线清单（带搜索）](https://anthonyhann.github.io/awesome-dsh-plugin-picks/)**

**只收真装过的 DSH 插件。** 一份「团队实测制」的精选清单——每一条都能答出谁验的、什么版本。

`31` 条 · 🟢 本机实测 `31` 条 · 覆盖 `11/15` 类 · `29` 条有公开安装源 · `22` 条有新版

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Code of Conduct](https://img.shields.io/badge/Contributor%20Covenant-2.1-4baaaa.svg)](CODE_OF_CONDUCT.md)

> 本清单独立维护，与 [beancookie/awesome-dsh-plugin](https://github.com/beancookie/awesome-dsh-plugin) 及 `awesome-dsh-plugin` 组织无隶属关系。

---

## 为什么还要有这一份

插件生态已经有几个很好的清单，但它们各缺一块：

| 现有项目 | 它的强项 | 它给不了的 |
|---|---|---|
| 自动排行榜（抓 topic + 评分） | 覆盖广、更新勤 | 没有人工判断，冷门好东西排不上来 |
| 全量目录（自动发现 + 静态校验） | 条目最多 | 噪音占绝大多数，没法直接用 |
| 人工精选 awesome list | 门类清楚 | 个人单点维护，没有「谁真装过」这层 |

这份清单补的正是最后一块：**每一条都有实测背书**。代价是条目少——但少得有底气，比多到没人看完更有用。

## 快速开始

```sh
dsh plugin --profile web add <包名>   # 装完重启 DSH 生效
```

标「本地包」的条目是私有或本地路径安装，**你机器上装不到**——留在清单里是为了记录我们实际在用，不是提供安装入口。

## 分类索引

| 分类 | 条目 | 实测 | 有新版 |
|---|---:|---:|---:|
| [UI](#ui) | 4 | 4 | 2 |
| [主题](#theme) | 1 | 1 | — |
| [会话](#session) | 1 | 1 | 1 |
| [记忆](#memory) | 2 | 2 | 2 |
| [开发](#dev) | 4 | 4 | 3 |
| [设计](#design) | 3 | 3 | 2 |
| [工具](#tools) | 5 | 5 | 5 |
| [工作流](#workflow) | 3 | 3 | 2 |
| [通知](#notify) | 2 | 2 | 1 |
| [模型接入](#model) | 4 | 4 | 3 |
| [开发运行时](#runtime) | 2 | 2 | 1 |

## 目录

[UI](#ui) · [主题](#theme) · [会话](#session) · [记忆](#memory) · [开发](#dev) · [设计](#design) · [工具](#tools) · [工作流](#workflow) · [通知](#notify) · [模型接入](#model) · [开发运行时](#runtime)

## 分类

### UI

| 状态 | 插件 | 版本 | 最新 | 一句话 |
|---|---|---|---|---|
| 🟢 实测 | [dsh-annotation](https://github.com/omdsh-dev/dsh-annotation) | `1.4.11` | `1.4.11` | 在 Web 里选中回复正文做批注，回车随消息发出，模型按编号逐条回应 |
| 🟢 实测 | [dsh-navbar](https://github.com/vlln/dsh-navbar) | `0.4.0` | `0.4.0` | 对话节点导航条：右缘节点串快速跳转到任意 user 消息 |
| 🟢 实测 | [dsh-visualize](https://github.com/Nagi-ovo/dsh-visualize) | `0.1.10` | `0.1.11` ⬆ | visualize 工具+配套技能：把交互式 HTML 片段渲染成会话内沙箱卡片 |
| 🟢 实测 | [dsh-whale-widget](https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget) | `0.4.2` | `0.5.2` ⬆ | 余额小鲸鱼挂件：余额/今日已用/峰谷定价，可自定义角色动图与音效 |

### 主题

| 状态 | 插件 | 版本 | 最新 | 一句话 |
|---|---|---|---|---|
| 🟢 实测 | [dsh-deepsea-echo](https://github.com/cshengyi023-collab/dsh-deepsea-echo) | `0.3.3` | — | 明日方舟风格启动动画：PRTS 终端+声呐扫描，4.6 秒，4 套原声可选 |

### 会话

| 状态 | 插件 | 版本 | 最新 | 一句话 |
|---|---|---|---|---|
| 🟢 实测 | [dsh-context](https://github.com/bowenliang123/dsh-context) | `0.90.1` | `0.103.0` ⬆ | 上下文透视与管理：dashboard + context 命令，看清上下文由什么构成、怎么变化 |

### 记忆

| 状态 | 插件 | 版本 | 最新 | 一句话 |
|---|---|---|---|---|
| 🟢 实测 | [dsh-memory（灵枢）](https://github.com/FuRongJun-1999/dsh-memory) | `0.11.3` | `0.12.1` ⬆ | 灵枢：长期记忆/知识飞轮/递归反思，对话自动沉淀为 md 认知图 |
| 🟢 实测 | [dsh-mnemon](https://github.com/omdsh-dev/dsh-mnemon) | `0.5.59` | `1.0.13` ⬆ | 可组合视图式上下文：三层记忆（Runtime/Documents/Memory Spaces）+自进化技能 |

### 开发

| 状态 | 插件 | 版本 | 最新 | 一句话 |
|---|---|---|---|---|
| 🟢 实测 | [dsh-android](https://github.com/ZSeven-W/dsh-android) | `0.1.0-rc.13` | `0.1.0-rc.15` ⬆ | Android 模拟器与 USB 真机：纯 adb 驱动，实时流+点按+文字输入 |
| 🟢 实测 | [dsh-ego-browser](https://github.com/omdsh-dev/dsh-ego-browser) | `0.15.3` | `0.18.0` ⬆ | Agent 浏览器：把浏览器自动化封装成 34 个结构化工具，内置 ego-lite 运行时与实时观察窗 |
| 🟢 实测 | [dsh-ios-simulator-helper](https://github.com/zhz8888/dsh-ios-simulator-helper) | `1.3.2` | `1.3.2` | Xcode 项目发现与脚手架、模拟器启停装卸、截图日志与 idb UI 自动化 |
| 🟢 实测 | [dsh-pi-subagent](https://github.com/A1311981684/dsh-pi-subagent) | `0.2.5` | `0.3.0` ⬆ | 把 pi-dev 当子代理：每次委派一个子进程并投影成可查的 DSH 子会话 |

### 设计

| 状态 | 插件 | 版本 | 最新 | 一句话 |
|---|---|---|---|---|
| 🟢 实测 | [dsh-image-gen](https://github.com/shanliuling/dsh-image-gen) | `0.12.5` | `0.16.1` ⬆ | 统一生图入口：Gemini/OpenAI/Seedream/DashScope/本地 ComfyUI |
| 🟢 实测 | [dsh-media-desk](https://github.com/woniuniuniu/dsh-media-desk) | `2.7.2` | `2.7.2` | 一句话记灵感一键成稿：口播脚本/标题/封面/配图/黑白线稿分镜 |
| 🟢 实测 | [dsh-openpencil](https://github.com/ZSeven-W/dsh-openpencil) | `0.1.0-rc.16` | `0.1.0-rc.17` ⬆ | .op 设计稿无头渲染、只读画布预览与受管编辑器 |

### 工具

| 状态 | 插件 | 版本 | 最新 | 一句话 |
|---|---|---|---|---|
| 🟢 实测 | [anysearch-dsh](https://github.com/anysearch-team/anysearch-dsh) | `0.1.8` | `0.2.0` ⬆ | AnySearch 的搜索/抓取 provider 与进阶工具，接进 DSH 的 web 能力层 |
| 🟢 实测 | [dsh-bundle (dfy)](https://github.com/xiaoxiao44443/dfy-dsh-plugins) | `0.1.4` | `0.1.6` ⬆ | 八合一套装：壁纸/外观/归档管理/媒体块/生图/可视化/任务守卫/Codex 桥 |
| 🟢 实测 | [dsh-free-search](https://github.com/DDDMUC/dsh-free-search) | `0.9.96` | `1.8.12` ⬆ | 27 引擎免费搜索：智能路由+中英语言池+平台搜索+域黑名单 |
| 🟢 实测 | [dsh-ops](https://github.com/T-Auto/dsh-ops) | `0.5.7` | `0.5.13` ⬆ | 跨平台原生文件与 PTC 工具集（Windows/Linux/macOS），含 Windows 侧的 Bash/PowerShell 集成 |
| 🟢 实测 | [dsh-see-now](https://github.com/SAOS-3624/dsh-see-now) | `0.3.0` | `0.5.1` ⬆ | 实时看屏幕/摄像头：按画面变化挑帧，只把变了的几帧拼成一张图 |

### 工作流

| 状态 | 插件 | 版本 | 最新 | 一句话 |
|---|---|---|---|---|
| 🟢 实测 | [ds-bot](https://github.com/Fei2411/DS-Bot) *（本地包）* | `0.4.6` | — | 长期驻留 Bot 团队：Main Bot、Bot 间消息与群聊 |
| 🟢 实测 | [dsh-agent-teams](https://github.com/NanmiCoder/dsh-agent-teams) | `0.1.32` | `0.1.34` ⬆ | 多智能体团队协作：队长/成员/带依赖的任务与消息，自然语言驱动，网页端有树状监视 |
| 🟢 实测 | [dsh-bili-scroll](https://github.com/c1overzz/dsh-bili-scroll) | `2.5.4` | `2.5.5` ⬆ | 每天替你刷一轮 B 站：读字幕挑出值得的写成日报，值得的就 @ 你 |

### 通知

| 状态 | 插件 | 版本 | 最新 | 一句话 |
|---|---|---|---|---|
| 🟢 实测 | [dsh-im](https://github.com/xmanrui/dsh-im) | `5.11.0` | `5.16.3` ⬆ | 十通道 IM 桥：微信/飞书/企微/钉钉/QQ/TG/WhatsApp/Slack/Discord/Matrix |
| 🟢 实测 | [dsh-notification](https://github.com/nishit130/dsh-notification) | `0.2.0` | `0.2.0` | 回合完成/出错/待审批的桌面与 webhook 通知 |

### 模型接入

| 状态 | 插件 | 版本 | 最新 | 一句话 |
|---|---|---|---|---|
| 🟢 实测 | [dsh-connect-workbuddy](https://github.com/dingminhua/dsh-connect-workbuddy) | `5.36.1` | `5.43.14` ⬆ | 接入本机 WorkBuddy 模型（国内+国际），积分倍率自动读取、账号池换号 |
| 🟢 实测 | [dsh-oh-my-claude](https://github.com/lcestou/dsh-oh-my-claude) | `1.7.1` | `1.9.0` ⬆ | 已登录 Claude Code CLI 变 provider：实时模型/会话恢复/审批/远程 SSH |
| 🟢 实测 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) *（本地包）* | `2.7.2` | — | 免登录免 Key 用前沿模型，10 个账号渠道+本地 OpenAI 网关+积分看板 |
| 🟢 实测 | [modlens](https://github.com/liustack/modlens) | `3.27.6` | `3.28.1` ⬆ | 给纯文本模型接视觉：经 Antigravity CLI 读图与看屏 |

### 开发运行时

| 状态 | 插件 | 版本 | 最新 | 一句话 |
|---|---|---|---|---|
| 🟢 实测 | [dsh-pocket](https://github.com/shaobeichen/dsh-pocket) | `2.13.2` | `2.16.4` ⬆ | 手机扫码同步访问电脑 DSH：局域网+公网，实时同屏 |
| 🟢 实测 | [dsh-purge-community](https://github.com/kingcharleslzy-ai/dsh-purge) | `1.7.14` | — | 状态自检+提示词与规则管理+本机备份回滚，含 88 patch 指令清洗与红队子插件 |

## 该升级了

以下 22 条本机实测版本落后于 npm 最新版（数据每日自动同步）：

| 插件 | 本机实测 | npm 最新 |
|---|---|---|
| [anysearch-dsh](https://github.com/anysearch-team/anysearch-dsh) | `0.1.8` | `0.2.0` |
| [dsh-agent-teams](https://github.com/NanmiCoder/dsh-agent-teams) | `0.1.32` | `0.1.34` |
| [dsh-android](https://github.com/ZSeven-W/dsh-android) | `0.1.0-rc.13` | `0.1.0-rc.15` |
| [dsh-bili-scroll](https://github.com/c1overzz/dsh-bili-scroll) | `2.5.4` | `2.5.5` |
| [dsh-bundle (dfy)](https://github.com/xiaoxiao44443/dfy-dsh-plugins) | `0.1.4` | `0.1.6` |
| [dsh-connect-workbuddy](https://github.com/dingminhua/dsh-connect-workbuddy) | `5.36.1` | `5.43.14` |
| [dsh-context](https://github.com/bowenliang123/dsh-context) | `0.90.1` | `0.103.0` |
| [dsh-ego-browser](https://github.com/omdsh-dev/dsh-ego-browser) | `0.15.3` | `0.18.0` |
| [dsh-free-search](https://github.com/DDDMUC/dsh-free-search) | `0.9.96` | `1.8.12` |
| [dsh-im](https://github.com/xmanrui/dsh-im) | `5.11.0` | `5.16.3` |
| [dsh-image-gen](https://github.com/shanliuling/dsh-image-gen) | `0.12.5` | `0.16.1` |
| [dsh-memory（灵枢）](https://github.com/FuRongJun-1999/dsh-memory) | `0.11.3` | `0.12.1` |
| [dsh-mnemon](https://github.com/omdsh-dev/dsh-mnemon) | `0.5.59` | `1.0.13` |
| [dsh-oh-my-claude](https://github.com/lcestou/dsh-oh-my-claude) | `1.7.1` | `1.9.0` |
| [dsh-openpencil](https://github.com/ZSeven-W/dsh-openpencil) | `0.1.0-rc.16` | `0.1.0-rc.17` |
| [dsh-ops](https://github.com/T-Auto/dsh-ops) | `0.5.7` | `0.5.13` |
| [dsh-pi-subagent](https://github.com/A1311981684/dsh-pi-subagent) | `0.2.5` | `0.3.0` |
| [dsh-pocket](https://github.com/shaobeichen/dsh-pocket) | `2.13.2` | `2.16.4` |
| [dsh-see-now](https://github.com/SAOS-3624/dsh-see-now) | `0.3.0` | `0.5.1` |
| [dsh-visualize](https://github.com/Nagi-ovo/dsh-visualize) | `0.1.10` | `0.1.11` |
| [dsh-whale-widget](https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget) | `0.4.2` | `0.5.2` |
| [modlens](https://github.com/liustack/modlens) | `3.27.6` | `3.28.1` |

清单记的是**我们实际跑过的版本**，不是最新版——这是它的立身之本。但版本落后会带来已知 bug 与缺失特性，所以单独列出来供升级决策。

## 分类全集与空缺

本清单按 15 类组织。当前空缺 4 类，暂无实测条目：

- 测试（`test`）
- 性能（`perf`）
- 技能（`skill`）
- 插件源（`source`）

空缺不是遗漏。补进来的唯一路径是**装上并实际用过、标 🟢**，不接受只被社区收录就进主表。
候补池见 [`data/backlog.json`](data/backlog.json)。

## 验证状态

| 状态 | 含义 | 门槛 |
|---|---|---|
| 🟢 实测 | 本机装上并实际用过 | 记插件版本 + 日期 |
| 🟡 核过 | 读过源码与 README 确认功能属实 | 记核读日期，install 经语法校验 |
| ⚪ 社区 | 仅见社区清单 | **只进 backlog，不进本表** |

状态只能升级不能降级；降级须写明原因（上游归档、功能失效等）。

## 数据与项目结构

`data/plugins.json` 是**唯一人工维护的真源**，README 由脚本生成——改数据不改 README，避免每次收录都变成 README 冲突。

```text
data/plugins.json          收录条目（唯一真源）
data/backlog.json          ⚪ 候补池，核读通过后再升入主表
schema/plugin.schema.json  条目数据契约
scripts/validate.mjs       校验：分类枚举、必填字段、id 唯一、install 语法
scripts/build-readme.mjs   由 plugins.json 生成本 README
scripts/categories.mjs     15 分类定义
.github/workflows/ci.yml   CI：校验 + README 一致性门禁
```

本地改动后：

```sh
node scripts/validate.mjs && node scripts/build-readme.mjs
```

## 参与贡献

- 收录标准、分类边界、字段规范见 [CONTRIBUTING.md](CONTRIBUTING.md)
- 行为准则见 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
- 想加插件：先开 Issue，或直接改 `data/plugins.json` 提 PR
- 发现条目失效/上游归档：开 Issue 说明，我们会降级或移除

## 免责

收录不代表安全背书。插件是你机器上运行的第三方代码——装之前请看源码、许可与风险声明。本项目只做索引，不拥有、不维护任何被收录插件。

## 许可

本清单以 [MIT](LICENSE) 协议发布。被收录插件各自的许可见其上游仓库。

---

本 README 由 `node scripts/build-readme.mjs` 从 `data/plugins.json` 生成，请勿手改。
