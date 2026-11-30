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

const out = [];
out.push('# awesome-dsh-plugin-picks');
out.push('');
out.push('> 本清单独立维护，与 [beancookie/awesome-dsh-plugin](https://github.com/beancookie/awesome-dsh-plugin) 及 `awesome-dsh-plugin` 组织无隶属关系。');
out.push('');
out.push(`**只收真装过的 DSH 插件。** 共 ${list.length} 条 · 🟢 本机实测 ${localCount} 条 · 覆盖 ${filled.length}/${CATEGORIES.length} 类 · ${hasInstall} 条有公开安装源。`);
out.push('');
out.push('```sh');
out.push('dsh plugin --profile web add <包名>   # 装完重启 DSH 生效');
out.push('```');
out.push('');
out.push('标「本地包」的条目是私有或本地路径安装，**你机器上装不到**——留在清单里是为了记录我们实际在用，不是提供安装入口。');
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
  out.push('| 状态 | 插件 | 版本 | 一句话 |');
  out.push('|---|---|---|---|');
  for (const p of byCat[cat]) {
    const v = p.verified?.pluginVersion || '—';
    const name = p.upstream ? `[${p.name}](${p.upstream})` : `${p.name}`;
    const tag = p.install ? '' : ' *（本地包）*';
    out.push(`| ${BADGE[p.verified?.status] || '—'} | ${name}${tag} | \`${v}\` | ${p.summary} |`);
  }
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
out.push('## 收录标准');
out.push('');
out.push('| 状态 | 含义 | 门槛 |');
out.push('|---|---|---|');
out.push('| 🟢 实测 | 本机装上并实际用过 | 记插件版本 + 日期 |');
out.push('| 🟡 核过 | 读过源码与 README 确认功能属实 | 记核读日期，install 经语法校验 |');
out.push('| ⚪ 社区 | 仅见社区清单 | **只进 backlog，不进本表** |');
out.push('');
out.push('状态只能升级不能降级；降级须写明原因。');
out.push('');
out.push('## 免责');
out.push('');
out.push('收录不代表安全背书。插件是你机器上运行的第三方代码——装之前请看源码、许可与风险声明。');
out.push('');
out.push('---');
out.push('');
out.push('本 README 由 `node scripts/build-readme.mjs` 从 `data/plugins.json` 生成，请勿手改。');
out.push('');

writeFileSync(new URL('../README.md', import.meta.url), out.join('\n'), 'utf8');
console.log(`README.md 已生成：${list.length} 条 / ${filled.length} 类有内容 / ${empty.length} 类空缺 / ${hasInstall} 条可安装`);
