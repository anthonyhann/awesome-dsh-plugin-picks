#!/usr/bin/env node
// 由 data/plugins.json 生成 README.md（勿手改 README）
import { readFileSync, writeFileSync } from 'node:fs';
import { CATEGORIES } from './validate.mjs';

const LABEL = {
  ui: 'UI', theme: '主题', session: '会话', memory: '记忆', dev: '开发',
  design: '设计', test: '测试', perf: '性能', tools: '工具', skill: '技能',
  workflow: '工作流', notify: '通知', model: '模型接入',
  runtime: '开发运行时', source: '插件源',
};
const BADGE = { 'local-run': '🟢 实测', 'source-read': '🟡 核过', 'community-cited': '⚪ 社区' };

const data = JSON.parse(readFileSync(new URL('../data/plugins.json', import.meta.url), 'utf8'));

// 最新版本数据（CI 每日同步，可能不存在）
let latest = {};
try {
  const l = JSON.parse(readFileSync(new URL('../data/latest.json', import.meta.url), 'utf8'));
  latest = l.packages || {};
} catch { /* 首次运行时还没生成，忽略 */ }

const pkgOf = (p) => {
  if (!p.install) return null;
  const m = p.install.match(/add\s+(.+)$/);
  if (!m) return null;
  const spec = m[1].trim().replace(/^['"]|['"]$/g, '');
  if (/^(github:|git\+|https?:|file:|link:)/.test(spec)) return null;
  const at = spec.lastIndexOf('@');
  return at > 0 ? spec.slice(0, at) : spec;
};

// 朴素 semver 比较：返回 <0 表示 a 旧于 b
const cmpVer = (a, b) => {
  const pa = String(a).replace(/^v/, '').split(/[.+-]/);
  const pb = String(b).replace(/^v/, '').split(/[.+-]/);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const x = pa[i], y = pb[i];
    if (x === undefined) return -1;
    if (y === undefined) return 1;
    const nx = parseInt(x, 10), ny = parseInt(y, 10);
    if (!isNaN(nx) && !isNaN(ny)) { if (nx !== ny) return nx - ny; continue; }
    if (x === y) continue;
    const xNum = /^\d/.test(x), yNum = /^\d/.test(y);
    if (xNum !== yNum) return xNum ? 1 : -1;
    return x < y ? -1 : 1;
  }
  return 0;
};
const list = (Array.isArray(data) ? data : data.plugins).slice().sort((a, b) => {
  const rank = (x) => ['local-run', 'source-read', 'community-cited'].indexOf(x.verified?.status ?? '');
  return rank(a) - rank(b) || a.name.localeCompare(b.name);
});

const byCat = {};
for (const p of list) (byCat[p.category] ||= []).push(p);
const filled = CATEGORIES.filter((c) => byCat[c]);
const empty = CATEGORIES.filter((c) => !byCat[c]);
const localCount = list.filter((p) => p.verified?.status === 'local-run').length;
const hasInstall = list.filter((p) => p.install).length;
const upgradable = list.filter((p) => {
  const k = pkgOf(p);
  const l = k && latest[k]?.latest;
  return l && p.verified?.pluginVersion && cmpVer(p.verified.pluginVersion, l) < 0;
});

const out = [];
out.push('# awesome-dsh-plugin-picks');
out.push('');
out.push('**[→ 打开在线清单（带搜索）](https://anthonyhann.github.io/awesome-dsh-plugin-picks/)**');
out.push('');
out.push('**只收真装过的 DSH 插件。** 一份「团队实测制」的精选清单——每一条都能答出谁验的、什么版本。');
out.push('');
out.push(`\`${list.length}\` 条 · 🟢 本机实测 \`${localCount}\` 条 · 覆盖 \`${filled.length}/${CATEGORIES.length}\` 类 · \`${hasInstall}\` 条有公开安装源${upgradable.length ? ` · \`${upgradable.length}\` 条有新版` : ''}`);
out.push('');
out.push('[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)');
out.push('[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)');
out.push('[![Code of Conduct](https://img.shields.io/badge/Contributor%20Covenant-2.1-4baaaa.svg)](CODE_OF_CONDUCT.md)');
out.push('');
out.push('> 本清单独立维护，与 [beancookie/awesome-dsh-plugin](https://github.com/beancookie/awesome-dsh-plugin) 及 `awesome-dsh-plugin` 组织无隶属关系。');
out.push('');
out.push('---');
out.push('');
out.push('## 为什么还要有这一份');
out.push('');
out.push('插件生态已经有几个很好的清单，但它们各缺一块：');
out.push('');
out.push('| 现有项目 | 它的强项 | 它给不了的 |');
out.push('|---|---|---|');
out.push('| 自动排行榜（抓 topic + 评分） | 覆盖广、更新勤 | 没有人工判断，冷门好东西排不上来 |');
out.push('| 全量目录（自动发现 + 静态校验） | 条目最多 | 噪音占绝大多数，没法直接用 |');
out.push('| 人工精选 awesome list | 门类清楚 | 个人单点维护，没有「谁真装过」这层 |');
out.push('');
out.push('这份清单补的正是最后一块：**每一条都有实测背书**。代价是条目少——但少得有底气，比多到没人看完更有用。');
out.push('');
out.push('## 快速开始');
out.push('');
out.push('```sh');
out.push('dsh plugin --profile web add <包名>   # 装完重启 DSH 生效');
out.push('```');
out.push('');
out.push('标「本地包」的条目是私有或本地路径安装，**你机器上装不到**——留在清单里是为了记录我们实际在用，不是提供安装入口。');
out.push('');
out.push('## 分类索引');
out.push('');
out.push('| 分类 | 条目 | 实测 | 有新版 |');
out.push('|---|---:|---:|---:|');
for (const cat of filled) {
  const items = byCat[cat];
  const loc = items.filter((x) => x.verified?.status === 'local-run').length;
  const up = items.filter((x) => {
    const k = pkgOf(x); const l = k && latest[k]?.latest;
    return l && x.verified?.pluginVersion && cmpVer(x.verified.pluginVersion, l) < 0;
  }).length;
  out.push(`| [${LABEL[cat]}](#${cat}) | ${items.length} | ${loc} | ${up || '—'} |`);
}
out.push('');
out.push('## 目录');
out.push('');
out.push(filled.map((c) => `[${LABEL[c]}](#${c})`).join(' · '));
out.push('');
out.push('## 分类');
out.push('');

for (const cat of filled) {
  out.push(`### ${LABEL[cat]}`);
  out.push('');
  out.push('| 状态 | 插件 | 版本 | 最新 | 一句话 |');
  out.push('|---|---|---|---|---|');
  for (const p of byCat[cat]) {
    const v = p.verified?.pluginVersion || '—';
    const name = p.upstream ? `[${p.name}](${p.upstream})` : `${p.name}`;
    const tag = p.install ? '' : ' *（本地包）*';
    const k = pkgOf(p);
    const lv = k && latest[k]?.latest;
    let cell = '—';
    if (lv && v !== '—') {
      cell = cmpVer(v, lv) < 0 ? `\`${lv}\` ⬆` : `\`${lv}\``;
    }
    out.push(`| ${BADGE[p.verified?.status] || '—'} | ${name}${tag} | \`${v}\` | ${cell} | ${p.summary} |`);
  }
  out.push('');
}

if (upgradable.length) {
  out.push('## 该升级了');
  out.push('');
  out.push(`以下 ${upgradable.length} 条本机实测版本落后于 npm 最新版（数据每日自动同步）：`);
  out.push('');
  out.push('| 插件 | 本机实测 | npm 最新 |');
  out.push('|---|---|---|');
  for (const p of upgradable.sort((a, b) => a.name.localeCompare(b.name))) {
    const lv = latest[pkgOf(p)].latest;
    const nm = p.upstream ? `[${p.name}](${p.upstream})` : p.name;
    out.push(`| ${nm} | \`${p.verified.pluginVersion}\` | \`${lv}\` |`);
  }
  out.push('');
  out.push('清单记的是**我们实际跑过的版本**，不是最新版——这是它的立身之本。但版本落后会带来已知 bug 与缺失特性，所以单独列出来供升级决策。');
  out.push('');
}

out.push('## 分类全集与空缺');
out.push('');
out.push(`本清单按 ${CATEGORIES.length} 类组织。当前空缺 ${empty.length} 类，暂无实测条目：`);
out.push('');
out.push(empty.map((c) => `- ${LABEL[c]}（\`${c}\`）`).join('\n'));
out.push('');
out.push('空缺不是遗漏。补进来的唯一路径是**装上并实际用过、标 🟢**，不接受只被社区收录就进主表。');
out.push('候补池见 [`data/backlog.json`](data/backlog.json)。');
out.push('');
out.push('## 验证状态');
out.push('');
out.push('| 状态 | 含义 | 门槛 |');
out.push('|---|---|---|');
out.push('| 🟢 实测 | 本机装上并实际用过 | 记插件版本 + 日期 |');
out.push('| 🟡 核过 | 读过源码与 README 确认功能属实 | 记核读日期，install 经语法校验 |');
out.push('| ⚪ 社区 | 仅见社区清单 | **只进 backlog，不进本表** |');
out.push('');
out.push('状态只能升级不能降级；降级须写明原因（上游归档、功能失效等）。');
out.push('');
out.push('## 数据与项目结构');
out.push('');
out.push('`data/plugins.json` 是**唯一人工维护的真源**，README 由脚本生成——改数据不改 README，避免每次收录都变成 README 冲突。');
out.push('');
out.push('```text');
out.push('data/plugins.json          收录条目（唯一真源）');
out.push('data/backlog.json          ⚪ 候补池，核读通过后再升入主表');
out.push('schema/plugin.schema.json  条目数据契约');
out.push('scripts/validate.mjs       校验：分类枚举、必填字段、id 唯一、install 语法');
out.push('scripts/build-readme.mjs   由 plugins.json 生成本 README');
out.push('scripts/categories.mjs     15 分类定义');
out.push('.github/workflows/ci.yml   CI：校验 + README 一致性门禁');
out.push('```');
out.push('');
out.push('本地改动后：');
out.push('');
out.push('```sh');
out.push('node scripts/validate.mjs && node scripts/build-readme.mjs');
out.push('```');
out.push('');
out.push('## 参与贡献');
out.push('');
out.push('- 收录标准、分类边界、字段规范见 [CONTRIBUTING.md](CONTRIBUTING.md)');
out.push('- 行为准则见 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)');
out.push('- 想加插件：先开 Issue，或直接改 `data/plugins.json` 提 PR');
out.push('- 发现条目失效/上游归档：开 Issue 说明，我们会降级或移除');
out.push('');
out.push('## 免责');
out.push('');
out.push('收录不代表安全背书。插件是你机器上运行的第三方代码——装之前请看源码、许可与风险声明。本项目只做索引，不拥有、不维护任何被收录插件。');
out.push('');
out.push('## 许可');
out.push('');
out.push('本清单以 [MIT](LICENSE) 协议发布。被收录插件各自的许可见其上游仓库。');
out.push('');
out.push('---');
out.push('');
out.push('本 README 由 `node scripts/build-readme.mjs` 从 `data/plugins.json` 生成，请勿手改。');
out.push('');

writeFileSync(new URL('../README.md', import.meta.url), out.join('\n'), 'utf8');
console.log(`README.md 已生成：${list.length} 条 / ${filled.length} 类有内容 / ${empty.length} 类空缺 / ${hasInstall} 条可安装`);
