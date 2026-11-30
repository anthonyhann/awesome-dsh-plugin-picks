# 贡献指南

参与本项目即表示你同意遵守 [行为准则](CODE_OF_CONDUCT.md)。

本清单的卖点不是「全」，是**每条都能答出谁验的、什么版本**。所以收录门槛比一般 awesome list 硬。

## 一、三条硬规则

1. **无实测不精选**。只有 `local-run`（本机装上并实际用过）和 `source-read`（读过源码核过功能）能进主表。仅被社区清单收录的，只进 `data/backlog.json`。
2. **总量上限 200 条**。超了就淘汰，不扩表。宁少勿滥。
3. **只改 `data/plugins.json`**。README 由 `node scripts/build-readme.mjs` 生成，手改 README 会被 CI 拒绝。

## 二、三档验证状态

| 状态 | 徽章 | 门槛 | 谁能标 |
|---|---|---|---|
| `local-run` | 🟢 实测 | 本机 `dsh plugin add` 装上并实际用过；记 `pluginVersion` + `date` | 维护者 |
| `source-read` | 🟡 核过 | 读过 README 与关键源码，确认描述属实；记核读日期 | 提交者自证 |
| `community-cited` | ⚪ 社区 | 仅见社区清单，未核读 | 只能进 backlog |

**只能升级不能降级**。要降级必须写明原因（上游归档、功能失效等）。

## 三、15 分类边界

分类按「用户想干什么」切，不按技术栈切。每类的**不收什么**是判定依据。

| slug | 分类 | 收什么 | 不收什么（归哪里） |
|---|---|---|---|
| `ui` | UI | 对话界面与工作区布局：导航条、分屏、侧栏骨架、命令面板、渲染增强、挂件、生成式卡片 | 只改配色壁纸 → `theme` |
| `theme` | 主题 | 皮肤、配色、壁纸、字体、启动动画、主题切换/导入 | 功能性 UI → `ui` |
| `session` | 会话 | 历史浏览、回退/rewind、归档恢复、导入导出、标题、分享、置顶、输入历史 | 跨会话记忆 → `memory` |
| `memory` | 记忆 | 长期记忆、RAG 知识库、上下文洞察、压缩守卫、对话蒸馏 | 附件管理 → `tools` |
| `dev` | 开发 | LSP、diff/评审、Git、CI 集成、IDE 集成、编码子代理、移动端开发 | 会话回退 → `session` |
| `design` | 设计 | 设计稿预览编辑、生图路由、画布白板、元素标注、预览批注、design-to-code、内容成稿 | 纯展示图片 → `ui` |
| `test` | 测试 | eval 框架、单测运行器、插件完整性体检、插件冲突检查、CI 门禁、安全审计 | 宿主环境体检 → `perf` |
| `perf` | 性能 | 宿主/会话的性能与资源：性能诊断、环境体检、缓存膨胀、内存磁盘、token 效率、加载耗时 | 插件质量体检 → `test` |
| `tools` | 工具 | 不进其他类的效率件：搜索、文件管理、@引用、便签、PDF、语音输入、看图/看屏、天气 | 有明确开发/设计目的 → 对应类 |
| `skill` | 技能 | 技能包本体与技能管理：技能库移植、技能市场、发现/激活、@技能、中文技能名 | 带单个功能的插件 → 各自类 |
| `workflow` | 工作流 | 定时任务、cron、DAG、循环、Agent 团队、多代理编排、流程可视化、规格驱动 | 单 Bot 通知 → `notify` |
| `notify` | 通知 | 桌面/toast/提示音、IM 桥、审批卡片外推、状态岛 | 定时触发 → `workflow` |
| `model` | 模型接入 | provider 与账号：免费模型、登录态复用、本地 Ollama、路由/熔断/降级、参数翻译、成本治理 | 视觉/看图能力 → `tools` |
| `runtime` | 开发运行时 | 桌面壳/TUI、远程访问与鉴权、更新器、可观测性、沙箱后端、自愈运维、移动端同屏、配置清洗 | 插件体检 → `test`；性能诊断 → `perf` |
| `source` | 插件源 | 市场、注册表、插件管理器、一键装/卸/升级、插件审计 | 单个插件 → 各自类 |

**三条易混的，钉死：**
- `test` vs `perf`：验证插件/代码对不对 → `test`；验证环境跑得顺不顺 → `perf`
- `tools` vs `model`：模型本身/账号/路由 → `model`；给模型补一个感知能力（看图、看屏）→ `tools`
- `source` vs `runtime`：装插件这件事 → `source`；宿主本身怎么跑 → `runtime`

分类有争议时，以「不收什么」一栏为准。

## 四、空类规则

15 类是完整分类体系，但**不是每类都必须有内容**。

- README 主表只显示有内容的类，不出现空标题
- 底部「分类全集与空缺」固定列出空缺类与原因
- `category` 枚举**始终**是完整 15 类，不因空缺而缩窄
- 补空缺的唯一路径：装了 → 标 🟢。**不许用 🟡 填**

## 五、字段填写

```json
{
  "id": "owner/repo",
  "name": "插件名",
  "category": "dev",
  "summary": "一句话（≤40 字，说清治什么）",
  "install": "dsh plugin --profile web add <包名>",
  "verified": {
    "status": "source-read",
    "dshVersion": null,
    "pluginVersion": "1.2.3",
    "date": "2026-11-30",
    "note": ""
  },
  "upstream": "https://github.com/owner/repo",
  "sources": ["beancookie"],
  "tags": ["lsp"],
  "risk": "low"
}
```

- `id`：`owner/repo`，monorepo 子包写 `owner/repo#subpath`，**全局唯一**。改名视为新条目。
- `category`：15 个 slug 之一，**单选**。
- `install`：必须是官方 `dsh plugin --profile <p> add <spec>` 形式。npm 包写包名，GitHub 源写 `github:owner/repo`。
- `upstream` / `install` **允许为空**（私有包、本地路径安装），但必须在 `verified.note` 写明原因。README 会标「本地包」。
- `risk`：`low` 前端/只读；`medium` 写文件或调外部 API；`high` 提权/关沙箱/全盘读写——**high 必须写 `riskNote`**，否则 CI 拒绝。

## 六、提交流程

1. 开 Issue（或用 `submit-plugin.yml` 表单）：插件地址 / 建议分类 / 一句话 / 你达到的验证状态 / 风险声明
2. 改 `data/plugins.json` 或 `data/backlog.json`
3. 本地跑通再提交：

```sh
node scripts/validate.mjs
node scripts/build-readme.mjs
git add -A && git commit -m "add: <插件名>"
```

4. 提 PR。CI 会检查 schema、分类合法性、id 唯一、install 语法，以及 README 是否与数据一致

## 七、不接受什么

- 只贴了个 GitHub 链接、没读过 README 的（→ 请先进 backlog）
- 空壳/占位/无描述仓库
- fork 后无实质改动的
- 要求关闭沙箱、提权、全盘读写且**不写风险说明**的
- 同功能重复提交（同功能只留最好的一条，其余进 backlog）

---

## 八、维护者须知（运维三坑）

以下三条是 2026-11-30 建站与首发时实际踩到的，不看会重踩。

### 1. Pages 必须先启用，再跑 `configure-pages`

`pages` workflow 用 `actions/configure-pages@v5`。**如果仓库 Settings → Pages 的 Source 还没设成「GitHub Actions」，这一步必挂在第 4 步**，前 3 步（checkout / setup-node / 组装站点）都会显示成功，很容易误判成 workflow 写错了。

判定方法：查 `GET /repos/{owner}/{repo}/pages`，返回 `404 Not Found` 就是没启用。

正确顺序：**先网页启用 Pages → 再 push 或手动 Run workflow**。启用后重跑一次就过（本次 `pages #2` 失败、`pages #3` 成功，代码没改）。

### 2. fine-grained token 的仓库角色 admin ≠ 有 Administration API 权限

仓库页显示你在该项目里是 `admin`（`permissions.admin: true`），**不代表**手上的 fine-grained PAT 能调仓库设置类 API。

实测：同一个 token 下
- `GET /repos/{owner}/{repo}` → 200，`permissions` 全 true
- `PATCH /repos/{owner}/{repo}`（设描述）→ `Resource not accessible by personal access token`
- `POST /repos/{owner}/{repo}/pages`（启 Pages）→ 同上

要能做这些，得去 https://github.com/settings/personal-access-tokens 给 token **显式勾选** `Administration: Read and write`（改设置）和 `Pages: Read and write`（启 Pages）。

还有个连带坑：fine-grained token 绑定仓库范围。如果它选的是 **Only select repositories**，新建的仓库不在授权列表里，权限给满也动不了。先看顶部 **Repository access** 是 All 还是 Only select。

**这些设置类操作做不了时，别反复重试**——权限不会因为重试变好，直接交给网页操作更快。

### 3. SSH 与 `api.github.com` 是两条独立通道

一个通不代表另一个通。本次实测同一时刻：`ssh git@github.com` 认证成功（`Hi <user>! You've successfully authenticated`），而 `curl https://api.github.com` 间歇性 `SSL_ERROR_SYSCALL`。

所以：
- **推送走 SSH**（`git@github.com:owner/repo.git`），别用 HTTPS
- **元数据/设置走 API**，失败就重试一两次，仍失败按上一条处理
- **探测连通性不要打 `github.com` 主站**——主站返回 200 不代表 git 协议能通，也不代表 API 能通；要测哪条通道就测哪条

### 顺手一条：`raw.githubusercontent.com` 有 CDN 缓存

push 成功后立刻 curl raw 拿到的**可能是旧内容**。判断是否真推上去，用这两条之一：
- `git rev-parse HEAD` 与 `git ls-remote origin refs/heads/main` 相同
- 走 API 查 `GET /repos/{owner}/{repo}/commits?per_page=1`

不要用 raw 的即时内容做判断，否则会误以为 push 失败而重复推送。
