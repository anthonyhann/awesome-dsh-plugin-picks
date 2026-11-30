// 数据驱动渲染：零依赖，直接吃 data/plugins.json + data/latest.json
const CAT_LABEL = {
  ui:'UI', theme:'主题', session:'会话', memory:'记忆', dev:'开发',
  design:'设计', test:'测试', perf:'性能', tools:'工具', skill:'技能',
  workflow:'工作流', notify:'通知', model:'模型接入',
  runtime:'开发运行时', source:'插件源',
};
const CAT_ORDER = Object.keys(CAT_LABEL);
const STATUS = { 'local-run':'🟢 实测', 'source-read':'🟡 核过', 'community-cited':'⚪ 社区' };

const $ = (s) => document.querySelector(s);
const el = (t, c) => { const n = document.createElement(t); if (c) n.className = c; return n; };

const state = { all: [], latest: {}, q: '', cat: '', sort: 'cat', onlyUp: false };

const pkgOf = (p) => {
  if (!p.install) return null;
  const m = p.install.match(/add\s+(.+)$/);
  if (!m) return null;
  const spec = m[1].trim().replace(/^['"]|['"]$/g, '');
  if (/^(github:|git\+|https?:|file:|link:)/.test(spec)) return null;
  const at = spec.lastIndexOf('@');
  return at > 0 ? spec.slice(0, at) : spec;
};

const cmpVer = (a, b) => {
  const pa = String(a).replace(/^v/,'').split(/[.+-]/), pb = String(b).replace(/^v/,'').split(/[.+-]/);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const x = pa[i], y = pb[i];
    if (x === undefined) return -1;
    if (y === undefined) return 1;
    const nx = parseInt(x,10), ny = parseInt(y,10);
    if (!isNaN(nx) && !isNaN(ny)) { if (nx !== ny) return nx - ny; continue; }
    if (x === y) continue;
    const xn = /^\d/.test(x), yn = /^\d/.test(y);
    if (xn !== yn) return xn ? 1 : -1;
    return x < y ? -1 : 1;
  }
  return 0;
};

const latestOf = (p) => { const k = pkgOf(p); return k ? state.latest[k]?.latest || null : null; };
const isStale = (p) => {
  const lv = latestOf(p), mv = p.verified?.pluginVersion;
  return !!(lv && mv && cmpVer(mv, lv) < 0);
};

function copy(text, btn) {
  const done = () => { btn.textContent = '✓ 已复制'; btn.classList.add('done'); setTimeout(() => { btn.textContent = '复制命令'; btn.classList.remove('done'); }, 1400); };
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done).catch(() => fallback());
  else fallback();
  function fallback() {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch { btn.textContent = '复制失败'; }
    document.body.removeChild(ta);
  }
}

function makeRow(p) {
  const li = el('li', 'row' + (isStale(p) ? ' is-stale' : ''));
  li.appendChild(el('div', 'edge'));

  const left = el('div');
  const name = el('div', 'name');
  const a = el('a');
  a.textContent = p.name;
  a.href = p.upstream || '#';
  if (p.upstream) { a.target = '_blank'; a.rel = 'noopener'; }
  name.appendChild(a);
  const sub = el('small');
  sub.textContent = p.id;
  name.appendChild(sub);
  left.appendChild(name);
  li.appendChild(left);

  const mid = el('div');
  const desc = el('p', 'desc');
  desc.textContent = p.summary || '';
  mid.appendChild(desc);
  const tags = el('div', 'tags');
  const st = el('span');
  st.textContent = STATUS[p.verified?.status] || p.verified?.status || '';
  tags.appendChild(st);
  if (!p.install) { const t = el('span','local'); t.textContent = '本地包'; tags.appendChild(t); }
  (p.tags || []).slice(0, 4).forEach((t) => { const s = el('span'); s.textContent = t; tags.appendChild(s); });
  mid.appendChild(tags);
  li.appendChild(mid);

  const meta = el('div', 'meta');
  const ver = el('div', 'ver');
  const mv = p.verified?.pluginVersion || '—';
  const lv = latestOf(p);
  ver.innerHTML = `<b>${mv}</b>`;
  if (lv && mv !== '—' && cmpVer(mv, lv) < 0) {
    const up = el('span', 'up');
    up.textContent = ` → ${lv}`;
    ver.appendChild(up);
  }
  meta.appendChild(ver);
  if (p.install) {
    const btn = el('button', 'copy');
    btn.type = 'button';
    btn.textContent = '复制命令';
    btn.addEventListener('click', () => copy(p.install, btn));
    meta.appendChild(btn);
  }
  li.appendChild(meta);
  return li;
}

function render() {
  const q = state.q.trim().toLowerCase();
  let list = state.all.filter((p) => {
    if (state.cat && p.category !== state.cat) return false;
    if (state.onlyUp && !isStale(p)) return false;
    if (!q) return true;
    return [p.name, p.id, p.summary, ...(p.tags || [])].join(' ').toLowerCase().includes(q);
  });

  if (state.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'zh'));
  else if (state.sort === 'stale') {
    list.sort((a, b) => {
      const sa = isStale(a), sb = isStale(b);
      if (sa !== sb) return sa ? -1 : 1;
      return a.name.localeCompare(b.name, 'zh');
    });
  } else {
    list.sort((a, b) => (CAT_ORDER.indexOf(a.category) - CAT_ORDER.indexOf(b.category)) || a.name.localeCompare(b.name, 'zh'));
  }

  const rows = $('#rows');
  rows.textContent = '';
  let lastCat = null;
  for (const p of list) {
    if (state.sort === 'cat' && p.category !== lastCat) {
      lastCat = p.category;
      const head = el('li', 'cat-head');
      head.textContent = CAT_LABEL[p.category] || p.category;
      const cnt = el('span');
      cnt.textContent = `${list.filter((x) => x.category === p.category).length} 条`;
      head.appendChild(cnt);
      rows.appendChild(head);
    }
    rows.appendChild(makeRow(p));
  }

  $('#count').textContent = `显示 ${list.length} / ${state.all.length} 条`;
  $('#empty').hidden = list.length > 0;
}

function buildCats() {
  const have = CAT_ORDER.filter((c) => state.all.some((p) => p.category === c));
  const box = $('#cats');
  box.textContent = '';
  const mk = (val, label) => {
    const b = el('button');
    b.type = 'button';
    b.textContent = label;
    b.setAttribute('aria-pressed', String(state.cat === val));
    b.addEventListener('click', () => {
      state.cat = state.cat === val ? '' : val;
      box.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', 'false'));
      if (state.cat) b.setAttribute('aria-pressed', 'true');
      render();
    });
    return b;
  };
  box.appendChild(mk('', '全部'));
  have.forEach((c) => box.appendChild(mk(c, CAT_LABEL[c])));
}

async function boot() {
  try {
    const [pd, ld] = await Promise.all([
      fetch('./data/plugins.json').then((r) => { if (!r.ok) throw new Error('plugins.json ' + r.status); return r.json(); }),
      fetch('./data/latest.json').then((r) => (r.ok ? r.json() : { packages: {} })).catch(() => ({ packages: {} })),
    ]);
    state.all = Array.isArray(pd) ? pd : (pd.plugins || []);
    state.latest = ld.packages || {};

    const upN = state.all.filter(isStale).length;
    $('#s-total').textContent = state.all.length;
    $('#s-local').textContent = state.all.filter((p) => p.verified?.status === 'local-run').length;
    $('#s-up').textContent = upN;
    $('#s-cat').textContent = new Set(state.all.map((p) => p.category)).size + '/15';
    const setN = (id, v) => { const n = document.getElementById(id); if (n) n.textContent = v; };
    setN('s-inst', state.all.filter((p) => p.install).length);
    setN('s-lpkg', state.all.filter((p) => !p.install).length);

    buildCats();
    render();

    let t;
    $('#q').addEventListener('input', (e) => {
      clearTimeout(t);
      t = setTimeout(() => { state.q = e.target.value; render(); }, 120);
    });
    $('#sort').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
    $('#onlyUp').addEventListener('click', (e) => {
      state.onlyUp = !state.onlyUp;
      e.currentTarget.setAttribute('aria-pressed', String(state.onlyUp));
      render();
    });
  } catch (err) {
    $('#count').textContent = '数据加载失败：' + err.message;
    $('#empty').hidden = false;
    $('#empty').textContent = '无法读取 data/plugins.json —— 站点需与 data/ 一起部署。';
  }
}
boot();
