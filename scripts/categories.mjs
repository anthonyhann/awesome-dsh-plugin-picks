// 14 个分类的唯一信源：顺序即 README 呈现顺序
export const CATEGORIES = [
  { slug: 'ui',          label: 'UI' },
  { slug: 'theme',       label: '主题' },
  { slug: 'session',     label: '会话' },
  { slug: 'memory',      label: '记忆' },
  { slug: 'dev',         label: '开发' },
  { slug: 'design',      label: '设计' },
  { slug: 'test',        label: '测试' },
  { slug: 'performance', label: '性能' },
  { slug: 'tools',       label: '工具' },
  { slug: 'skill',       label: '技能' },
  { slug: 'workflow',    label: '工作流' },
  { slug: 'notify',      label: '通知' },
  { slug: 'model',       label: '模型接入' },
  { slug: 'runtime',     label: '开发运行时' },
];

export const SLUGS = CATEGORIES.map(c => c.slug);
export const LABELS = Object.fromEntries(CATEGORIES.map(c => [c.slug, c.label]));

export const STATUS = {
  'local-run':       { badge: '🟢', text: '本机跑过' },
  'source-read':     { badge: '🟡', text: '源码核过' },
  'community-cited': { badge: '⚪', text: '社区收录' },
};
