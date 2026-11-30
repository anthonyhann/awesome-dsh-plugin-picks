#!/usr/bin/env node
// 校验 data/plugins.json：分类枚举、必填字段、id 唯一、空值须有说明
import { readFileSync } from 'node:fs';

export const CATEGORIES = [
  'ui', 'theme', 'session', 'memory', 'dev', 'design', 'test', 'perf',
  'tools', 'skill', 'workflow', 'notify', 'model', 'runtime', 'source',
];
const STATUSES = ['local-run', 'source-read', 'community-cited'];
const RISKS = ['low', 'medium', 'high'];
const REQUIRED = ['id', 'name', 'category', 'summary', 'verified', 'risk'];

const raw = readFileSync(new URL('../data/plugins.json', import.meta.url), 'utf8');
const data = JSON.parse(raw);
const list = Array.isArray(data) ? data : data.plugins;
const errors = [];

if (!Array.isArray(list) || list.length === 0) errors.push('plugins.json 必须是非空数组');

const seen = new Set();
list.forEach((p, i) => {
  const at = `#${i + 1} ${p.name || p.id || '(无名)'}`;
  for (const k of REQUIRED) {
    if (p[k] === undefined || p[k] === null || p[k] === '') errors.push(`${at}: 缺字段 ${k}`);
  }
  if (p.category && !CATEGORIES.includes(p.category)) {
    errors.push(`${at}: 非法 category "${p.category}"，允许 ${CATEGORIES.join('/')}`);
  }
  if (p.risk && !RISKS.includes(p.risk)) errors.push(`${at}: 非法 risk "${p.risk}"`);
  if (p.risk === 'high' && !p.riskNote) errors.push(`${at}: risk=high 必须写 riskNote 风险说明`);
  if (p.verified?.status && !STATUSES.includes(p.verified.status)) {
    errors.push(`${at}: 非法 verified.status "${p.verified.status}"`);
  }
  if (p.verified?.status === 'local-run' && !p.verified.pluginVersion) {
    errors.push(`${at}: local-run 必须记 pluginVersion`);
  }
  // install / upstream 允许为空（私有包、本地包），但必须留下原因
  if (!p.install && !p.verified?.note) errors.push(`${at}: install 为空时必须在 verified.note 写明原因`);
  if (!p.upstream && !p.verified?.note) errors.push(`${at}: upstream 为空时必须在 verified.note 写明原因`);
  if (p.install && !/^dsh plugin\b/.test(p.install)) errors.push(`${at}: install 必须以 "dsh plugin" 开头`);
  if (p.id) {
    if (seen.has(p.id)) errors.push(`${at}: id 重复 "${p.id}"`);
    seen.add(p.id);
  }
});

if (errors.length) {
  console.error(`校验失败 ${errors.length} 项：\n` + errors.map((e) => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log(`校验通过：${list.length} 条，覆盖 ${new Set(list.map((p) => p.category)).size}/${CATEGORIES.length} 类`);
