#!/usr/bin/env node
// 从 npm registry 拉各条目最新版本，写入 data/latest.json（自动维护，勿手改）
// 只查 install 字段里的 npm 包名；github: 源与本地包跳过
import { readFileSync, writeFileSync } from 'node:fs';

const REGISTRY = process.env.NPM_REGISTRY || 'https://registry.npmjs.org';
const TIMEOUT = Number(process.env.FETCH_TIMEOUT_MS || 12000);
const CONCURRENCY = 5;

const readJson = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const plugins = (() => {
  const d = readJson('../data/plugins.json');
  return Array.isArray(d) ? d : d.plugins;
})();

// 从 install 里取出 npm 包名
function pkgName(p) {
  if (!p.install) return null;
  const m = p.install.match(/add\s+(.+)$/);
  if (!m) return null;
  const spec = m[1].trim().replace(/^['"]|['"]$/g, '');
  if (/^(github:|git\+|https?:|file:|link:)/.test(spec)) return null;
  // 去掉版本范围，如 dsh-pocket@^2.12.0 → dsh-pocket；@scope/pkg@1.0 → @scope/pkg
  const at = spec.lastIndexOf('@');
  if (at > 0) return spec.slice(0, at);
  return spec;
}

async function fetchLatest(name) {
  const url = `${REGISTRY}/${encodeURIComponent(name).replace(/^%40/, '@')}`;
  try {
    const r = await fetch(url, {
      signal: AbortSignal.timeout(TIMEOUT),
      headers: { accept: 'application/vnd.npm.install-v1+json, application/json' },
    });
    if (!r.ok) return { error: `HTTP ${r.status}` };
    const j = await r.json();
    const latest = j['dist-tags']?.latest;
    const deposited = j.time?.[latest] || j.modified || null;
    return latest ? { latest, publishedAt: deposited } : { error: 'no dist-tags.latest' };
  } catch (e) {
    return { error: e.name || 'fetch failed' };
  }
}

const targets = plugins.map((p) => ({ id: p.id, name: p.name, pkg: pkgName(p) })).filter((t) => t.pkg);

const out = {};
let i = 0;
async function worker() {
  while (i < targets.length) {
    const t = targets[i++];
    out[t.pkg] = { id: t.id, ...(await fetchLatest(t.pkg)) };
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

const payload = {
  generatedAt: new Date().toISOString(),
  registry: REGISTRY,
  checked: Object.keys(out).length,
  failed: Object.values(out).filter((v) => v.error).length,
  packages: out,
};
writeFileSync(new URL('../data/latest.json', import.meta.url), JSON.stringify(payload, null, 2) + '\n');
console.log(`latest.json 已更新：查了 ${payload.checked} 个包，失败 ${payload.failed} 个`);
for (const [pkg, v] of Object.entries(out)) {
  if (v.error) console.log(`  ⚠ ${pkg}: ${v.error}`);
}
