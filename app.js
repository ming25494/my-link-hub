import { PAGE_PREVIEWS } from './previews.js';
import { CHROME_BOOKMARKS } from './chrome-bookmarks.js';

export const STORAGE_KEY = 'my-link-hub-v7';
export const CATEGORIES = [
  { name: 'AI 对话与创作', description: '多模型对话、AI API 网关与创作控制台' },
  { name: '电商素材与编导', description: '千川素材拆解、视频逆向与爆款编导' },
  { name: '开发与工具调试', description: '目标拆解评分、复刻生成、开源页与在线工具' },
  { name: '办公效率与工具箱', description: '文档处理、OCR、会议与日常办公' },
  { name: '网址与书签管理', description: '个人网址入口、书签收藏与导航面板' },
  { name: '界面与后台设计参考', description: '产品界面、命令面板与后台导航样式' },
  { name: '资讯与社区频道', description: 'Telegram 公开频道与公告订阅' },
  { name: '生活与兴趣展示', description: '家庭菜单与互动动画展示页' }
];

export const SESSION_LINKS = [
  { id: 'session-linear', title: 'Linear · Design Refresh', url: 'https://linear.app/now/behind-the-latest-design-refresh', category: '界面与后台设计参考', tags: ['Linear', '深色界面'], note: '功能：线性项目管理产品的界面改版案例，参考深色主题与列表布局', favorite: true, env: 'online', source: 'conversation' },
  { id: 'session-raycast', title: 'Raycast', url: 'https://www.raycast.com/', category: '界面与后台设计参考', tags: ['搜索', '命令面板'], note: '功能：命令面板与快捷启动器，参考全局搜索和操作入口设计', favorite: true, env: 'online', source: 'conversation' },
  { id: 'session-vercel-redesign', title: 'Vercel · Dashboard Navigation', url: 'https://vercel.com/changelog/dashboard-navigation-redesign-rollout', category: '界面与后台设计参考', tags: ['Vercel', 'Dashboard'], note: '功能：云平台后台导航改版说明，参考侧栏与多项目切换结构', favorite: false, env: 'online', source: 'conversation' },
  { id: 'session-shadcn-admin', title: 'Shadcn Admin 在线演示', url: 'https://shadcn-admin.netlify.app/', category: '界面与后台设计参考', tags: ['在线演示', 'shadcn'], note: '功能：可直接体验的后台管理模板，参考表格、筛选与权限页样式', favorite: true, env: 'online', source: 'conversation' },
  { id: 'session-homepage', title: 'Homepage 官方网站', url: 'https://gethomepage.dev/', category: '网址与书签管理', tags: ['官网', 'Dashboard'], note: '功能：自托管服务导航面板，聚合各系统入口与状态卡片；需自行部署', favorite: false, env: 'online', source: 'conversation' },
  { id: 'session-linkding', title: 'Linkding 官方网站', url: 'https://linkding.link/', category: '网址与书签管理', tags: ['官网', '书签'], note: '功能：自托管书签管理，支持标签、归档与搜索；需自行部署', favorite: false, env: 'online', source: 'conversation' },
  { id: 'session-linkwarden', title: 'Linkwarden 官方网站', url: 'https://linkwarden.app/', category: '网址与书签管理', tags: ['官网', '书签存档'], note: '功能：书签收藏与网页存档，支持协作与全文检索', favorite: false, env: 'online', source: 'conversation' }
];

export const PUBLIC_SITE_LINKS = [
  { id: 'site-link-hub', projectKey: 'my-link-hub', title: '网址入口 · 我的工作台（公网）', url: 'https://ming25494.github.io/my-link-hub/', category: '网址与书签管理', tags: ['公网', '网址入口'], note: '功能：个人网址聚合页公网入口，支持搜索、分类、收藏与本机浏览器保存', favorite: true, env: 'online', source: 'site' },
  { id: 'site-huiliu', projectKey: 'huiliu-workspace', title: '汇流 · 猫咪 AI 工作台（公网）', url: 'https://ming25494.github.io/huiliu-workspace/', category: 'AI 对话与创作', tags: ['公网', 'AI 工作台'], note: '功能：多模型 AI 对话工作区，可接入 WorkBuddy / Antigravity，按模型独立保存对话', favorite: true, env: 'online', source: 'site' },
  { id: 'site-kezhuyitou', projectKey: 'kezhuyitou', title: '可猪一头 · 办公百宝箱（公网）', url: 'https://ming25494.github.io/kezhuyitou/', category: '办公效率与工具箱', tags: ['公网', '办公'], note: '功能：公开展示版办公工具箱，含文档处理、会议助手、语音转文字、表格与票据台账', favorite: false, env: 'online', source: 'site' },
  { id: 'site-family-menu', projectKey: 'family-menu', title: '小家厨房 · 家庭菜单（公网）', url: 'https://ming25494.github.io/family-menu/', category: '生活与兴趣展示', tags: ['公网', '家庭菜单'], note: '功能：家庭共同点菜与菜单排期公网入口', favorite: false, env: 'online', source: 'site' },
  { id: 'site-slowride', title: '慌啥子嘛，慢慢来', url: 'https://ming25494.github.io/slow-ride/', category: '生活与兴趣展示', tags: ['公网', 'SVG 动画'], note: '功能：SVG 海岸骑行互动展示页，可调骑行速度并联动副歌音频循环', favorite: false, env: 'online', source: 'site' }
];

export const LOCAL_LINKS = [
  { id: 'local-link-hub', projectKey: 'my-link-hub', title: '网址入口 · 我的工作台', url: 'http://127.0.0.1:4173/', category: '网址与书签管理', tags: ['本地', '网址入口'], note: '功能：个人网址聚合页，支持搜索、分类、收藏、书签导入与 JSON 备份 · 4173 端口', favorite: true, env: 'local', source: 'local' },
  { id: 'local-ecommerce-ops-5173', title: '电商经营工作台 · Gentelella Ops', url: 'http://127.0.0.1:5173/', category: '办公效率与工具箱', tags: ['本地', '电商', '经营工作台'], note: '功能：本地电商经营工作台入口 · 5173 端口', favorite: false, env: 'local', source: 'local' },
  { id: 'local-huiliu', projectKey: 'huiliu-workspace', title: '汇流 · 猫咪 AI 工作区（本地）', url: 'http://127.0.0.1:4317/', category: 'AI 对话与创作', tags: ['本地', 'AI 工作台'], note: '功能：本地多模型 AI 对话，网页内直连 WorkBuddy / Antigravity，API Key 暂存本机内存 · 4317 端口', favorite: true, env: 'local', source: 'local' },
  { id: 'local-qianchuan', title: '千川素材 · 爆款拆解（起号工作台）', url: 'http://127.0.0.1:8765/', category: '电商素材与编导', tags: ['本地', '千川', '电商'], note: '功能：按千川账户 ID 只读抓取近 7 天消耗 Top10，下载视频抽帧、八类自动归类并出报告入库 · 8765 端口', favorite: true, env: 'local', source: 'local' },
  { id: 'local-rea-video', title: 'rea-video · 视频逆向拆解', url: 'http://127.0.0.1:8766/', category: '电商素材与编导', tags: ['本地', '视频拆解'], note: '功能：逐镜头逆向拆解视频，识别实拍/AI/3D，含字幕 OCR、剪辑包装、声音分离与复刻方案 · 8766 端口', favorite: false, env: 'local', source: 'local' },
  { id: 'local-director', title: '编导工作台 · Director Workbench', url: 'http://127.0.0.1:8767/', category: '电商素材与编导', tags: ['本地', '编导', '混剪'], note: '功能：四阶段编导流程，含热点榜、拆片反推、爆款升级、AI 创作画布、千川一键混剪与合规查重 · 8767 端口', favorite: false, env: 'local', source: 'local' },
  { id: 'local-github-daily-dashboard-8769', title: 'GitHub Daily Dashboard', url: 'http://127.0.0.1:8769/dashboard/github_daily_dashboard.html', category: '开发与工具调试', tags: ['本地', 'GitHub', '仪表盘'], note: '功能：本地 GitHub 日报仪表盘入口 · 8769 端口', favorite: false, env: 'local', source: 'local' },
  { id: 'local-rea-workbench', title: '一键拆解复刻工作台', url: 'http://127.0.0.1:3847/', category: '开发与工具调试', tags: ['本地', '复刻'], note: '功能：关键词发现软件/网址 → 独立拆解 → 执行难度评分 → 生成可运行复刻项目 · 3847 端口', favorite: false, env: 'local', source: 'local' },
  { id: 'local-craft-studio', title: 'Craft Anything Studio', url: 'http://127.0.0.1:8901/', category: '开发与工具调试', tags: ['本地', '工具调试'], note: '功能：334 个工具按 toolset 分组的运行调试台，选择工具并执行查看输出 · 8901 端口', favorite: false, env: 'local', source: 'local' },
  { id: 'local-kezhuyitou', projectKey: 'kezhuyitou', title: '可猪一头 · 办公百宝箱（本地）', url: 'http://127.0.0.1:18765/', category: '办公效率与工具箱', tags: ['本地', '办公'], note: '功能：本地优先的办公处理台，支持格式转换、OCR、PDF 合并拆分、会议助手、文件搜索与票据台账 · 18765 端口', favorite: false, env: 'local', source: 'local' },
  { id: 'local-family-menu', projectKey: 'family-menu', title: '小家厨房 · 家庭菜单', url: 'http://127.0.0.1:18766/', category: '生活与兴趣展示', tags: ['本地', '家庭菜单'], note: '功能：家庭共同点菜、中晚餐日历排期、今日买菜清单与成员实时同步 · 18766 端口', favorite: false, env: 'local', source: 'local' }
];

export { CHROME_BOOKMARKS };
const LEGACY_PROJECT_KEYS = { 'site-link-hub': 'my-link-hub', 'local-link-hub': 'my-link-hub', 'site-huiliu': 'huiliu-workspace', 'local-huiliu': 'huiliu-workspace', 'site-kezhuyitou': 'kezhuyitou', 'local-kezhuyitou': 'kezhuyitou', 'site-family-menu': 'family-menu', 'local-family-menu': 'family-menu' };
export function dedupeProjectLinks(links) {
  const result = [];
  const positions = new Map();
  for (const link of links) {
    const key = link.projectKey || LEGACY_PROJECT_KEYS[link.id];
    if (!key || !positions.has(key)) {
      if (key) positions.set(key, result.length);
      result.push(link);
      continue;
    }
    const position = positions.get(key);
    if (result[position].env !== 'online' && link.env === 'online') result[position] = link;
  }
  return result;
}
export function reconcileSavedLinks(links) {
  const deduped = dedupeProjectLinks(links);
  const ids = new Set(deduped.map(link => link.id));
  const newPresetIds = new Set(['site-link-hub', 'site-family-menu', 'local-ecommerce-ops-5173', 'local-github-daily-dashboard-8769']);
  const missing = [...PUBLIC_SITE_LINKS, ...LOCAL_LINKS].filter(link => newPresetIds.has(link.id) && !ids.has(link.id));
  return dedupeProjectLinks([...deduped, ...missing]);
}
export const ALL_PRESET_LINKS = dedupeProjectLinks([...SESSION_LINKS, ...PUBLIC_SITE_LINKS, ...LOCAL_LINKS, ...CHROME_BOOKMARKS]);

export function normalizeUrl(value) {
  let input = String(value || '').trim();
  if (!input) throw new Error('请输入网址');
  if (/^[a-z][a-z\d+.-]*:/i.test(input) && !/^https?:\/\//i.test(input)) throw new Error('只支持 http 或 https 网址');
  if (!/^[a-z][a-z\d+.-]*:\/\//i.test(input)) input = 'https://' + input;
  let url;
  try { url = new URL(input); } catch { throw new Error('网址格式不正确'); }
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('只支持 http 或 https 网址');
  if (!url.hostname || !url.hostname.includes('.')) throw new Error('请输入完整的网址域名');
  return url.href;
}

export function mergeLinks(existing, incoming) {
  const known = new Set(existing.map(link => normalizeUrl(link.url)));
  const added = [];
  for (const item of incoming) {
    const url = normalizeUrl(item.url);
    if (known.has(url)) continue;
    known.add(url);
    added.push({ ...item, url, id: item.id || makeId(), tags: [...(item.tags || [])] });
  }
  return { links: [...existing, ...added], added };
}

export function filterLinks(links, { query = '', category = '', favoriteOnly = false } = {}) {
  const q = String(query).trim().toLocaleLowerCase();
  return links.filter(link => {
    if (category && link.category !== category) return false;
    if (favoriteOnly && !link.favorite) return false;
    if (!q) return true;
    const haystack = [link.title, link.url, link.category, link.note, ...(link.tags || [])].join(' ').toLocaleLowerCase();
    return haystack.includes(q);
  });
}

function decodeHtml(value) {
  return String(value).replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (m, entity) => {
    const key = entity.toLowerCase();
    if (key === 'amp') return '&'; if (key === 'lt') return '<'; if (key === 'gt') return '>';
    if (key === 'quot') return '"'; if (key === 'apos') return "'"; if (key === 'nbsp') return ' ';
    const n = key.startsWith('#x') ? parseInt(key.slice(2), 16) : Number(key.slice(1));
    return Number.isFinite(n) ? String.fromCodePoint(n) : m;
  });
}

export function parseBookmarkHtml(source) {
  const out = [];
  const pattern = /<A\b[^>]*\bHREF\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))[^>]*>([\s\S]*?)<\/A\s*>/gi;
  for (const match of String(source).matchAll(pattern)) {
    const rawUrl = decodeHtml(match[1] ?? match[2] ?? match[3] ?? '').trim();
    const title = decodeHtml((match[4] || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')).trim();
    try {
      const url = normalizeUrl(rawUrl);
      if (title) out.push({ id: '', title, url, category: '导入书签', tags: [], note: '', favorite: false, demo: false });
    } catch { /* skip unsupported bookmark URLs */ }
  }
  return out;
}

export function parseJsonLinks(source) {
  const data = JSON.parse(source);
  const list = Array.isArray(data) ? data : data.links;
  if (!Array.isArray(list)) throw new Error('JSON 文件中没有网址列表');
  return list.map(item => {
    const url = normalizeUrl(item.url);
    return { id: '', title: String(item.title || item.name || new URL(url).hostname).trim(), url,
      category: String(item.category || '导入书签').trim(), tags: Array.isArray(item.tags) ? item.tags.map(String) : [],
      note: String(item.note || '').trim(), favorite: Boolean(item.favorite), demo: false };
  });
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
}
function makeId() { return (globalThis.crypto?.randomUUID?.() || 'link-' + Date.now() + '-' + Math.random().toString(36).slice(2)); }
function getDomain(value) { try { return new URL(value).hostname.replace(/^www\./, ''); } catch { return value; } }
export function previewForUrl(value) {
  const preview = PAGE_PREVIEWS[value];
  return preview?.file || '';
}
function previewMarkup(link) {
  const file = previewForUrl(link.url);
  return '<div class="site-preview">' + (file
    ? '<img src="' + escapeHtml(file) + '" alt="' + escapeHtml(link.title) + ' 网页预览" loading="lazy" decoding="async" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="preview-unavailable" hidden>预览暂不可用</span>'
    : '<span class="preview-unavailable">' + escapeHtml(link.title) + '<small>预览暂不可用</small></span>') + '</div>';
}
export function siteIconSources(value) {
  try {
    const origin = new URL(value).origin;
    return [origin + '/favicon.ico', new URL(value).hostname === '127.0.0.1' ? origin + '/favicon.svg' : 'https://www.google.com/s2/favicons?domain_url=' + encodeURIComponent(origin) + '&sz=64'];
  } catch { return ['', '']; }
}

if (typeof document !== 'undefined') {
  const $ = id => document.getElementById(id);
  const state = { links: loadLinks(), scope: 'all', category: '', query: '', listView: false, toastTimer: null };

  function loadLinks() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved !== null) {
        const data = JSON.parse(saved);
        if (Array.isArray(data)) {
          const reconciled = reconcileSavedLinks(data);
          if (JSON.stringify(reconciled) !== JSON.stringify(data)) localStorage.setItem(STORAGE_KEY, JSON.stringify(reconciled));
          return reconciled;
        }
      }
    } catch { /* ignore corrupt local data and show the demo */ }
    let personal = [];
    try {
      const previous = JSON.parse(localStorage.getItem('my-link-hub-v6') || localStorage.getItem('my-link-hub-v5') || localStorage.getItem('my-link-hub-v4') || localStorage.getItem('my-link-hub-v3') || localStorage.getItem('my-link-hub-v2') || localStorage.getItem('my-link-hub-v1') || '[]');
      if (Array.isArray(previous)) personal = previous.filter(link => !link.demo && !['conversation', 'site', 'local', 'chrome'].includes(link.source));
    } catch { /* ignore old malformed data */ }
    const seeded = ALL_PRESET_LINKS.map(link => ({ ...link, tags: [...link.tags] }));
    const seen = new Set(seeded.map(link => link.url));
    return [...seeded, ...personal.filter(link => !seen.has(link.url))];
  }
  function persist() { state.links = dedupeProjectLinks(state.links); localStorage.setItem(STORAGE_KEY, JSON.stringify(state.links)); render(); }
  function toast(message) {
    const box = $('toast'); box.textContent = message; box.classList.add('show');
    clearTimeout(state.toastTimer); state.toastTimer = setTimeout(() => box.classList.remove('show'), 2100);
  }
  function renderCategories() {
    const used = new Set(state.links.map(link => link.category).filter(Boolean));
    const preset = CATEGORIES.filter(item => used.has(item.name)).map(item => item.name);
    const extra = [...used].filter(name => !preset.includes(name)).sort((a, b) => a.localeCompare(b, 'zh-CN'));
    const categories = [...preset, ...extra];
    $('categoryNav').innerHTML = categories.map(name => {
      const count = state.links.filter(link => link.category === name).length;
      const info = CATEGORIES.find(item => item.name === name);
      return '<button class="nav-item ' + (state.category === name ? 'active' : '') + '" data-category="' + escapeHtml(name) + '"' + (info ? ' title="' + escapeHtml(info.description) + '"' : '') + '><span class="nav-icon">◦</span>' + escapeHtml(name) + '<span class="nav-count">' + count + '</span></button>';
    }).join('');
    $('statCategories').textContent = categories.length;
  }
  function render() {
    renderCategories();
    const favoriteOnly = state.scope === 'favorite';
    let items = filterLinks(state.links, { query: state.query, category: state.category, favoriteOnly });
    items = [...items].sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'));
    $('allCount').textContent = state.links.length;
    $('favCount').textContent = state.links.filter(link => link.favorite).length;
    $('statTotal').textContent = state.links.length;
    $('statFavorites').textContent = state.links.filter(link => link.favorite).length;
    const title = state.category || (favoriteOnly ? '常用收藏' : '全部网址');
    $('crumb').textContent = title; $('listTitle').textContent = title;
    $('resultCount').textContent = items.length + ' 个网址';
    document.querySelectorAll('#mainNav [data-scope]').forEach(button => button.classList.toggle('active', !state.category && button.dataset.scope === state.scope));
    $('linkGrid').classList.toggle('list-view', state.listView);
    $('linkGrid').innerHTML = items.map(link => {
      const initials = escapeHtml((link.title || '↗').trim().slice(0, 1).toUpperCase());
      const tags = (link.tags || []).slice(0, 3).map(tag => '<span class="tag">' + escapeHtml(tag) + '</span>').join('');
      const [iconUrl, fallbackIconUrl] = siteIconSources(link.url);
      const icon = '<img class="site-icon" src="' + escapeHtml(iconUrl) + '" alt="" loading="lazy" data-fallback="' + escapeHtml(fallbackIconUrl) + '" onerror="if(this.dataset.fallback){this.src=this.dataset.fallback;this.dataset.fallback=\'\';}else{this.hidden=true;this.nextElementSibling.hidden=false}"><span class="avatar-fallback" hidden>' + initials + '</span>';
      return '<article class="link-card">' + previewMarkup(link) + '<a class="card-link" href="' + escapeHtml(link.url) + '" target="_blank" rel="noopener noreferrer" aria-label="打开 ' + escapeHtml(link.title) + '"></a><div class="card-top"><span class="site-avatar">' + icon + '</span><div class="site-main"><strong class="site-title">' + escapeHtml(link.title) + '</strong><div class="site-domain">' + escapeHtml(getDomain(link.url)) + '</div></div><div class="card-menu"><button class="card-action favorite ' + (link.favorite ? 'on' : '') + '" data-action="favorite" data-id="' + escapeHtml(link.id) + '" title="' + (link.favorite ? '取消收藏' : '收藏') + '" aria-label="' + (link.favorite ? '取消收藏' : '收藏') + '">' + (link.favorite ? '★' : '☆') + '</button><button class="card-action" data-action="edit" data-id="' + escapeHtml(link.id) + '" title="编辑" aria-label="编辑">✎</button><button class="card-action" data-action="delete" data-id="' + escapeHtml(link.id) + '" title="删除" aria-label="删除">×</button></div></div><p class="site-note">' + escapeHtml(link.note || '添加一条备注') + '</p><div class="card-bottom"><span class="tag category-tag">' + escapeHtml(link.category || '未分类') + '</span>' + tags + '<span class="env-badge ' + (link.env === 'local' ? 'local' : 'online') + '">' + (link.env === 'local' ? '本地' : '公网') + '</span><span class="open-mark">↗</span></div></article>';
    }).join('');
    const empty = items.length === 0;
    $('emptyState').hidden = !empty; $('linkGrid').hidden = empty;
    $('emptyTitle').textContent = state.query ? '没有找到匹配的网址' : '还没有网址';
    $('emptyText').textContent = state.query ? '换个关键词试试，或清空搜索。' : '先导入浏览器书签，或者添加一个常用网址。';
  }
  function openModal(link) {
    $('linkForm').reset(); $('formError').textContent = '';
    $('linkId').value = link?.id || '';
    $('modalTitle').textContent = link ? '编辑网址' : '添加网址';
    $('linkTitle').value = link?.title || '';
    $('linkUrl').value = link?.url || '';
    $('linkCategory').value = link?.category || state.category || '';
    $('linkTags').value = (link?.tags || []).join(', ');
    $('linkNote').value = link?.note || '';
    $('modalBackdrop').hidden = false; $('linkTitle').focus();
  }
  function closeModal() { $('modalBackdrop').hidden = true; }
  function importFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = /\.json$/i.test(file.name) ? parseJsonLinks(String(reader.result)) : parseBookmarkHtml(String(reader.result));
        const known = new Set(state.links.map(link => normalizeUrl(link.url)));
        const fresh = parsed.filter(link => !known.has(link.url)).map(link => ({ ...link, id: makeId() }));
        state.links = [...state.links, ...fresh]; persist();
        toast(fresh.length ? '已导入 ' + fresh.length + ' 个网址' : '文件中没有新的有效网址');
      } catch (error) { toast(error.message || '导入失败'); }
      $('fileInput').value = '';
    };
    reader.onerror = () => toast('文件读取失败');
    reader.readAsText(file);
  }

  $('mainNav').addEventListener('click', event => {
    const button = event.target.closest('[data-scope]'); if (!button) return;
    state.scope = button.dataset.scope; state.category = ''; render();
  });
  $('categoryNav').addEventListener('click', event => {
    const button = event.target.closest('[data-category]'); if (!button) return;
    state.category = button.dataset.category; state.scope = 'all'; render();
  });
  $('linkGrid').addEventListener('click', event => {
    const button = event.target.closest('[data-action]'); if (!button) return;
    const link = state.links.find(item => item.id === button.dataset.id); if (!link) return;
    if (button.dataset.action === 'favorite') { link.favorite = !link.favorite; persist(); }
    if (button.dataset.action === 'edit') openModal(link);
    if (button.dataset.action === 'delete' && window.confirm('删除“' + link.title + '”？')) {
      state.links = state.links.filter(item => item.id !== link.id); persist(); toast('网址已删除');
    }
  });
  $('searchInput').addEventListener('input', event => { state.query = event.target.value; render(); });
  $('addBtn').addEventListener('click', () => openModal());
  $('emptyAdd').addEventListener('click', () => openModal());
  $('newCategory').addEventListener('click', () => {
    const name = window.prompt('输入分类名称'); if (!name?.trim()) return;
    state.category = name.trim(); state.scope = 'all'; openModal(); $('linkCategory').value = name.trim();
  });
  $('viewToggle').addEventListener('click', () => { state.listView = !state.listView; render(); });
  $('importBtn').addEventListener('click', () => $('fileInput').click());
  $('emptyImport').addEventListener('click', () => $('fileInput').click());
  $('fileInput').addEventListener('change', event => importFile(event.target.files?.[0]));
  $('exportBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ version: 1, links: state.links }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob); const anchor = document.createElement('a');
    anchor.href = url; anchor.download = 'my-link-hub-backup.json'; anchor.click(); URL.revokeObjectURL(url); toast('备份文件已导出');
  });
  $('clearSessionLinks').addEventListener('click', () => {
    if (!state.links.some(link => link.source === 'conversation')) { toast('当前没有会话收集网址'); return; }
    state.links = state.links.filter(link => link.source !== 'conversation'); persist(); toast('本批会话网址已清除');
  });
  $('syncChromeBtn').addEventListener('click', async event => {
    const button = event.currentTarget;
    const label = button.textContent;
    button.disabled = true; button.textContent = '↻ 同步中…';
    try {
      const response = await fetch('/api/sync-chrome-bookmarks', { method: 'POST' });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || '同步失败');
      const merged = mergeLinks(state.links, data.links || []);
      state.links = merged.links; persist();
      toast(merged.added.length ? '已同步 ' + data.count + ' 条 Chrome 书签，新增 ' + merged.added.length + ' 条并保存' : '已同步 ' + data.count + ' 条 Chrome 书签，已是最新');
    } catch (error) {
      toast(location.hostname.endsWith('github.io') ? '公网版不能直接读取本机 Chrome；请用「导入书签」导入导出文件' : '同步失败：' + (error.message || '请通过本地服务打开'));
    } finally {
      button.disabled = false; button.textContent = label;
    }
  });
  $('closeModal').addEventListener('click', closeModal); $('cancelModal').addEventListener('click', closeModal);
  $('modalBackdrop').addEventListener('click', event => { if (event.target === $('modalBackdrop')) closeModal(); });
  $('linkForm').addEventListener('submit', event => {
    event.preventDefault(); $('formError').textContent = '';
    let url;
    try { url = normalizeUrl($('linkUrl').value); } catch (error) { $('formError').textContent = error.message; return; }
    const existing = state.links.find(item => item.url === url && item.id !== $('linkId').value);
    if (existing) { $('formError').textContent = '这个网址已经添加过了'; return; }
    const id = $('linkId').value || makeId();
    const record = { id, title: $('linkTitle').value.trim(), url, category: $('linkCategory').value.trim() || '未分类', tags: $('linkTags').value.split(/[,，]/).map(value => value.trim()).filter(Boolean), note: $('linkNote').value.trim(), favorite: state.links.find(item => item.id === id)?.favorite || false, demo: false };
    const index = state.links.findIndex(item => item.id === id);
    if (index >= 0) state.links[index] = record; else state.links.unshift(record);
    persist(); closeModal(); toast(index >= 0 ? '网址已更新' : '网址已添加');
  });
  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); $('searchInput').focus(); }
    if (event.key === 'Escape' && !$('modalBackdrop').hidden) closeModal();
  });
  render();
}
