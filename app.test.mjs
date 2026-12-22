import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_PRESET_LINKS, CATEGORIES, CHROME_BOOKMARKS, dedupeProjectLinks, filterLinks, LOCAL_LINKS, mergeLinks, normalizeUrl, parseBookmarkHtml, parseJsonLinks, PUBLIC_SITE_LINKS, reconcileSavedLinks, SESSION_LINKS, siteIconSources, previewForUrl, STORAGE_KEY } from './app.js';

test('preset links are deduplicated and grouped by function', () => {
  assert.equal(STORAGE_KEY, 'my-link-hub-v7');
  assert.equal(SESSION_LINKS.length, 7);
  assert.equal(PUBLIC_SITE_LINKS.length, 5);
  assert.equal(LOCAL_LINKS.length, 11);
  assert.equal(CHROME_BOOKMARKS.length, 9);
  assert.equal(ALL_PRESET_LINKS.length, 28);
  const urls = ALL_PRESET_LINKS.map(link => link.url);
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(SESSION_LINKS.every(link => link.source === 'conversation'));
  assert.ok(PUBLIC_SITE_LINKS.every(link => link.source === 'site'));
  assert.ok(LOCAL_LINKS.every(link => link.env === 'local' && new URL(link.url).hostname === '127.0.0.1'));
  assert.ok(CHROME_BOOKMARKS.every(link => link.source === 'chrome' && link.env === 'online' && link.tags.includes('Chrome 书签')));
  assert.ok([...SESSION_LINKS, ...PUBLIC_SITE_LINKS, ...LOCAL_LINKS].every(link => !new URL(link.url).hostname.toLowerCase().includes('github.com')));
  assert.ok(ALL_PRESET_LINKS.every(link => /^功能：/.test(link.note)));
  assert.ok(ALL_PRESET_LINKS.some(link => link.id === 'site-huiliu'));
  assert.ok(ALL_PRESET_LINKS.some(link => link.id === 'site-kezhuyitou'));
  assert.ok(ALL_PRESET_LINKS.some(link => link.id === 'site-link-hub'));
  assert.ok(ALL_PRESET_LINKS.some(link => link.id === 'site-family-menu'));
  assert.ok(!ALL_PRESET_LINKS.some(link => ['local-link-hub', 'local-huiliu', 'local-kezhuyitou', 'local-family-menu'].includes(link.id)));
  assert.deepEqual([...new Set(ALL_PRESET_LINKS.map(link => link.category))].sort(),
    CATEGORIES.map(item => item.name).sort());
  assert.equal(CATEGORIES.length, 8);
  assert.ok(CATEGORIES.every(item => item.description));
});

test('all preset links resolve to a captured image or explicit placeholder', () => {
  assert.ok(ALL_PRESET_LINKS.every(link => previewForUrl(link.url)));
  assert.equal(previewForUrl('https://unknown.example/'), '');
});

test('site icon URLs follow each website origin and have a fallback', () => {
  assert.deepEqual(siteIconSources('http://127.0.0.1:5173/path'), [
    'http://127.0.0.1:5173/favicon.ico',
    'http://127.0.0.1:5173/favicon.svg'
  ]);
  assert.deepEqual(siteIconSources('https://example.com/page'), [
    'https://example.com/favicon.ico',
    'https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fexample.com&sz=64'
  ]);
  assert.deepEqual(siteIconSources('not-a-url'), ['', '']);
});

test('functional categories cover the intended websites and env badges', () => {
  const byCategory = name => filterLinks(ALL_PRESET_LINKS, { category: name }).length;
  assert.equal(byCategory('AI 对话与创作'), 4);
  assert.equal(byCategory('电商素材与编导'), 3);
  assert.equal(byCategory('开发与工具调试'), 7);
  assert.equal(byCategory('办公效率与工具箱'), 2);
  assert.equal(byCategory('网址与书签管理'), 4);
  assert.equal(byCategory('界面与后台设计参考'), 4);
  assert.equal(byCategory('资讯与社区频道'), 2);
  assert.equal(byCategory('生活与兴趣展示'), 2);
  assert.equal(filterLinks(ALL_PRESET_LINKS, { query: 'Chrome 书签' }).length, 9);
  assert.ok(LOCAL_LINKS.every(link => link.env === 'local' && new URL(link.url).hostname === '127.0.0.1'));
  assert.ok([...SESSION_LINKS, ...PUBLIC_SITE_LINKS, ...CHROME_BOOKMARKS].every(link => link.env === 'online' && link.url.startsWith('https://')));
  assert.equal(normalizeUrl('http://127.0.0.1:4173/'), 'http://127.0.0.1:4173/');
  assert.equal(ALL_PRESET_LINKS.find(link => link.id === 'local-ecommerce-ops-5173')?.url, 'http://127.0.0.1:5173/');
  assert.equal(ALL_PRESET_LINKS.find(link => link.id === 'local-github-daily-dashboard-8769')?.url, 'http://127.0.0.1:8769/dashboard/github_daily_dashboard.html');
});

test('deduplicates matching local and public projects in favor of public URLs, including legacy saved IDs', () => {
  const links = dedupeProjectLinks([
    { id: 'local-huiliu', title: 'Huiliu local', url: 'http://127.0.0.1:4317/', env: 'local' },
    { id: 'other', title: 'Other', url: 'https://other.example/', env: 'online' },
    { id: 'site-huiliu', title: 'Huiliu public', url: 'https://example.github.io/huiliu/', env: 'online' },
    { id: 'local-kezhuyitou', projectKey: 'kezhuyitou', title: 'Office local', url: 'http://127.0.0.1:18765/', env: 'local' },
    { id: 'site-kezhuyitou', projectKey: 'kezhuyitou', title: 'Office public', url: 'https://example.github.io/office/', env: 'online' }
  ]);
  assert.deepEqual(links.map(link => link.id), ['site-huiliu', 'other', 'site-kezhuyitou']);
  assert.ok(links.filter(link => link.projectKey || link.id.includes('huiliu') || link.id.includes('kezhuyitou')).every(link => link.env === 'online'));
});

test('migrates existing saved links to include the new 5173 local entry', () => {
  const saved = [
    { id: 'local-huiliu', url: 'http://127.0.0.1:4317/', env: 'local' },
    { id: 'site-huiliu', url: 'https://ming25494.github.io/huiliu-workspace/', env: 'online' }
  ];
  const links = reconcileSavedLinks(saved);
  assert.ok(links.some(link => link.id === 'site-huiliu'));
  assert.ok(!links.some(link => link.id === 'local-huiliu'));
  assert.ok(links.some(link => link.id === 'site-link-hub'));
  assert.ok(links.some(link => link.id === 'site-family-menu'));
  assert.ok(!links.some(link => ['local-link-hub', 'local-family-menu'].includes(link.id)));
  assert.equal(links.find(link => link.id === 'local-ecommerce-ops-5173')?.url, 'http://127.0.0.1:5173/');
  assert.equal(links.find(link => link.id === 'local-github-daily-dashboard-8769')?.url, 'http://127.0.0.1:8769/dashboard/github_daily_dashboard.html');
});

test('normalizes bare domains and preserves valid URL paths', () => {
  assert.equal(normalizeUrl('example.com/path'), 'https://example.com/path');
  assert.equal(normalizeUrl('https://example.com/a?b=1'), 'https://example.com/a?b=1');
});

test('rejects unsupported or malformed URLs', () => {
  assert.throws(() => normalizeUrl('javascript:alert(1)'), /只支持 http 或 https/);
  assert.throws(() => normalizeUrl('not a domain'), /网址格式不正确|完整的网址域名/);
});

test('filters by category, favorites, title, domain, note and tag', () => {
  const links = [
    { title: 'Project Admin', url: 'https://admin.example.com', category: 'Work', note: 'store portal', tags: ['launch'], favorite: true },
    { title: 'Docs', url: 'https://docs.example.com', category: 'Notes', note: '', tags: ['read'], favorite: false }
  ];
  assert.equal(filterLinks(links, { category: 'Work' }).length, 1);
  assert.equal(filterLinks(links, { favoriteOnly: true }).length, 1);
  assert.equal(filterLinks(links, { query: 'launch' })[0].title, 'Project Admin');
  assert.equal(filterLinks(links, { query: 'docs.example' })[0].title, 'Docs');
});

test('imports Netscape bookmark HTML and skips unsafe entries', () => {
  const links = parseBookmarkHtml('<DL><DT><A HREF="https://example.com/?x=1&amp;y=2">Example &amp; Site</A><DT><A HREF="javascript:alert(1)">Unsafe</A></DL>');
  assert.equal(links.length, 1);
  assert.equal(links[0].title, 'Example & Site');
  assert.equal(links[0].url, 'https://example.com/?x=1&y=2');
});

test('imports validated JSON link arrays', () => {
  const links = parseJsonLinks(JSON.stringify([{ title: 'Docs', url: 'docs.example', category: 'Work', tags: ['read'] }]));
  assert.equal(links[0].url, 'https://docs.example/');
  assert.equal(links[0].category, 'Work');
  assert.throws(() => parseJsonLinks('{"oops":true}'), /没有网址列表/);
});

test('sync merge adds new Chrome bookmarks only once and preserves existing entries', () => {
  const existing = [{ id: 'a', title: 'A', url: 'https://2fa.fun/', category: '开发与工具调试', favorite: true, tags: [], note: '' }];
  const incoming = [
    { id: 'chrome-2fa-fun', title: '2FA Auth', url: 'https://2fa.fun/', category: '开发与工具调试', tags: ['Chrome 书签'], note: '功能：Chrome 书签', source: 'chrome' },
    { title: 'New Site', url: 'https://example.org/new', category: '其他书签', tags: ['Chrome 书签'], note: '功能：Chrome 书签', source: 'chrome' }
  ];
  const { links, added } = mergeLinks(existing, incoming);
  assert.equal(links.length, 2);
  assert.equal(added.length, 1);
  assert.equal(links[0].favorite, true);
  assert.equal(added[0].url, 'https://example.org/new');
  assert.ok(added[0].id);
  assert.equal(mergeLinks(links, incoming).added.length, 0);
});
