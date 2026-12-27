import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { topicPages } from './topics.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = name => JSON.parse(readFileSync(join(root, name), 'utf8'));
const { projects, topics, origin } = read('catalog/sites.json');
const releases = read('catalog/releases.json');
const examples = read('catalog/manifest-examples.json');
for (const key of ['hotclip', 'dramake', 'clipforge']) {
  const doc = examples[key];
  assert.equal(doc.source_tool, key);
  assert.equal(doc.schema_version, '1.0');
  assert.ok(doc.tracks.length && doc.shots.length && doc.fps > 0 && doc.aspect_ratio);
  for (const shot of doc.shots) {
    assert.ok(shot.speed > 0 && shot.source_uri && shot.id, 'Incomplete shot in ' + key);
    assert.ok(doc.tracks.some(t => t.id === shot.track_id && t.kind === 'video'));
    const span = shot.timeline_out_s - shot.timeline_in_s;
    assert.ok(span > 0 && Math.abs((shot.source_out_s - shot.source_in_s) / shot.speed - span) < 0.001);
  }
}
const masterLine = examples.dramake.dialogues.cues[0];
const pieces = examples.dramake.shots.flatMap(shot => shot.subtitles || [])
  .filter(line => line.dialogue_id === masterLine.dialogueId);
assert.deepEqual(pieces.map(p => [p.fragment_index, p.start_s, p.end_s]),
  [[0, masterLine.startUs / 1e6, 2.5], [1, 2.5, masterLine.endUs / 1e6]]);
assert.ok(pieces.every(p => p.text === masterLine.text));
const owner = 'https://github.com/xixihhhh';
const repo = p => owner + '/' + p.slug;
const license = p => p.license === 'MIT' ? 'https://opensource.org/licenses/MIT' : 'https://www.gnu.org/licenses/agpl-3.0.html';
const project = slug => projects.find(p => p.slug === slug);
const local = (path, zh) => zh ? (path === '/' ? '/zh.html' : '/zh' + path) : path;
const details = (p, zh) => local('/tools/' + p.slug + '/', zh);
const download = (p, f) => repo(p) + '/releases/download/' + p.version + '/' + f.file;
const release = p => repo(p) + (p.version ? '/releases/tag/' + p.version : '/releases');
const live = (p, zh) => {
  if (!zh && ['clipforge', 'hotclip'].includes(p.slug)) return origin + '/' + p.slug + '/en.html';
  if (zh && p.pages.includes('/' + p.slug + '/zh/')) return origin + '/' + p.slug + '/zh/';
  if (zh && p.slug === 'ai-short-drama-skill') return origin + '/' + p.slug + '/zh.html';
  if (zh && (p.tier === 'labs' || ['revcut','screenforge'].includes(p.slug))) return origin + '/' + p.slug + '/?lang=zh';
  return origin + '/' + p.slug + '/';
};
const artifacts = p => releases[p.slug]?.assets || [];
const packageAsset = p => artifacts(p).find(a => a.file.endsWith('.tgz'));
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const t = (zh, en, cn) => zh ? cn : en;
const image = p => p ? origin + '/' + p.slug + (p.previewPath || '/assets/social-preview.png') : origin + '/assets/og-image.png';
const profile = { '@type': 'Person', '@id': owner + '#author', name: 'xixihhhh', url: owner };
const slugs = new Set(projects.map(p => p.slug));
assert.equal(slugs.size, projects.length);
for (const p of projects) {
  assert.match(p.version || '', /^v\d+\.\d+\.\d+$/);
  assert.equal(releases[p.slug]?.tag, p.version, 'Release mismatch for ' + p.slug);
  assert.match(p.revision, /^[a-f0-9]{40}$/);
  assert.equal(releases[p.slug].revision, p.revision);
  assert.ok(artifacts(p).length, p.slug);
  assert.equal(artifacts(p).length, new Set(artifacts(p).map(a=>a.file)).size);
  for (const locale of [p.en, p.zh]) {
    for (const key of ['title','summary','input','output','try','limits']) assert.ok(locale[key]?.trim(), p.slug+' '+key);
  }
  for (const asset of artifacts(p)) {
    assert.ok(Number.isSafeInteger(asset.bytes) && asset.bytes > 0);
    assert.match(asset.sha256, /^[a-f0-9]{64}$/);
    assert.match(asset.file, /^[A-Za-z0-9._-]+$/);
  }
  if (p.brew === 'formula' && p.slug !== 'muxgate') assert.ok(packageAsset(p), p.slug + ' has no tarball');
}
function write(path, content) {
  const file = join(root, path);
  mkdirSync(dirname(file), { recursive: true });
  const text = content.trim().replace(/[ \t]+$/gm, '') + '\n';
  if (process.argv.includes('--check')) assert.equal(readFileSync(file, 'utf8'), text, 'Rebuild ' + path);
  else writeFileSync(file, text);
}
function schema(p, zh) {
  const url = origin + details(p, zh);
  const en = origin + details(p, false);
  const app = {
    '@type': 'SoftwareApplication', '@id': en + '#app', name: p.name,
    description: (zh ? p.zh : p.en).summary, url, image: image(p),
    softwareVersion: p.version?.slice(1), applicationCategory: p.tier === 'engineering' || ['taskproof','muxgate'].includes(p.slug)
      ? 'DeveloperApplication' : p.tier === 'labs' ? 'UtilitiesApplication' : 'MultimediaApplication',
    operatingSystem: p.tier === 'labs' ? 'Web, Windows, macOS, Linux' : 'Windows, macOS, Linux',
    downloadUrl: release(p), license: license(p), author: profile,
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
  };
  const source = {
    '@type': 'SoftwareSourceCode', '@id': repo(p) + '#source', name: p.name + ' source', codeRepository: repo(p),
    license: license(p), programmingLanguage: p.language, targetProduct: { '@id': app['@id'] },
  };
  return [app, source];
}

function command(p, action = p.action) {
  if (p.slug === 'ai-short-drama-skill') return 'python3 scripts/render_roughcut.py --timeline examples/quick-try/edit-timeline.csv --out-dir ./dramake-preview';
  if (p.slug === 'muxgate') return 'brew install xixihhhh/tap/muxgate\nmuxgate ' + action;
  const file = packageAsset(p);
  if (!file) return '';
  const bin = p.brew === 'cask' ? p.slug + '-mcp' : p.slug;
  return 'npx -y --package ' + download(p, file) + ' ' + bin + (action ? ' ' + action : '');
}

function code(text, zh, id) {
  if (!text) return '';
  return `<div class="codebox"><pre><code id="${id}">${esc(text)}</code></pre>
    <button type="button" class="copy-btn" data-copy-btn data-copy-target="${id}">${t(zh,'Copy','复制')}</button></div>`;
}
const icon = `<svg class="arrow" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 16 16 4M5 4h11v11"/></svg>`;

function shell({ zh, path, title, description, graph, body, product }) {
  const url = origin + local(path, zh);
  const home = local('/', zh);
  const other = local(path, !zh);
  const label = (en, cn) => t(zh, en, cn);
  const lang = zh ? 'zh-CN' : 'en';
  const nav = [
    [home + '#directory', label('Tools','工具目录')],
    [local('/workflows/video-pipeline/', zh),label('Workflow','工作流')],
    [local('/benchmarks/timeline-fidelity/', zh),label('Benchmarks','实测')],
    [home + '#agents', label('Install','安装')],
  ].map(([target, name]) => `<a href="${target}">${name}</a>`).join('');
  const main = path === '/';
  const photo = product ? image(product) : image();
  const data = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replaceAll('<', '\\u003c');
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="en" href="${origin + path}">
  <link rel="alternate" hreflang="zh-CN" href="${origin + local(path, true)}">
  <link rel="alternate" hreflang="x-default" href="${origin + path}">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="describedby" href="/llms.txt" type="text/plain">
  <meta property="og:type" content="${product || main ? 'website' : 'article'}">
  <meta property="og:site_name" content="xixihhhh Studio">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${photo}">
  <meta property="og:image:alt" content="${esc(title)}">
  <meta property="og:image:width" content="1280">
  <meta property="og:image:height" content="${product ? 640 : 630}">
  <meta property="og:locale" content="${zh ? 'zh_CN' : 'en_US'}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${photo}">
  <script>try{const t=localStorage.getItem('oavs-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}</script>
  <link rel="stylesheet" href="/assets/style.css">
  <script type="application/ld+json">${data}</script>
</head>
<body>
<a href="#main" class="skip">${label('Skip to content','跳到正文')}</a>
<header class="top">
  <div class="wrap bar">
    <a class="brand" href="${home}"><img src="/assets/favicon.svg" width="30" height="30" alt="">xixihhhh <span>Studio</span></a>
    <nav class="desktop" aria-label="${label('Main','主导航')}">${nav}</nav>
    <div class="controls">
      <a class="lang" lang="${zh ? 'en' : 'zh-CN'}" href="${other}">${zh ? 'EN' : '中文'}</a>
      <button type="button" class="icon-btn" id="theme-toggle" aria-label="${label('Toggle theme','切换主题')}" aria-pressed="false">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10" cy="10" r="7.8"/><path fill="currentColor" d="M10 2v16A8 8 0 0 0 10 2Z"/></svg>
      </button>
      <a class="desktop github" href="${owner}">GitHub ${icon}</a>
      <button type="button" class="icon-btn mobile" id="menu-toggle" aria-controls="mobile-drawer" aria-expanded="false" aria-label="${label('Navigation menu','导航菜单')}">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 5h16M2 10h16M2 15h16"/></svg>
      </button>
    </div>
  </div>
  <nav id="mobile-drawer" class="wrap mobile" aria-label="${label('Mobile menu','手机导航')}">${nav}<a href="${owner}">GitHub</a></nav>
</header>
<main id="main" class="wrap">${body}</main>
<footer class="wrap footer">
  <a class="brand" href="${home}">xixihhhh <span>Studio</span></a>
  <nav><a href="${home}#directory">${label('All tools','全部工具')}</a><a href="${owner}/homebrew-tap">Homebrew</a><a href="${owner}/scoop-bucket">Scoop</a><a href="/llms.txt">llms.txt</a><a href="/sitemap.xml">Sitemap</a><a href="${owner}">GitHub ${icon}</a></nav>
</footer>
<div class="sr-only" id="copy-live-region" aria-live="polite" aria-atomic="true"></div>
<script src="/assets/app.js" defer></script>
</body>
</html>`;
}


const groups = {
  core: ['Core Ecosystem — Open Video & Agent Verification', '核心生态 · 开放视频与智能体验证'],
  engineering: ['Engineering Tools', '工程工具'],
  labs: ['Labs — Offline Everyday Utilities', 'Labs · 日常离线工具'],
};
function heading(p, zh) {
  const isApp = p.tier === 'labs' || ['taskproof','revcut','nodereel','screenforge'].includes(p.slug);
  return isApp ? t(zh,'Open app','打开应用') : t(zh,'Project site','项目官网');
}
function featureDemo(zh) {
  const a = (en,cn) => t(zh,en,cn);
  const demo = (slug, active, content) => `<section class="example" data-example="${slug}" id="example-${slug}" ${active ? '' : 'hidden'}>
    ${content}
    <a class="demo-link" href="${details(project(slug), zh)}">${slug === 'taskproof' ? a('Explore TaskProof','了解 TaskProof') : a('Explore RevCut','了解 RevCut')} ${icon}</a>
  </section>`;
  const role = (ok) => `<div class="attempt ${ok ? 'accepted' : 'rejected'}">
    <div class="notice"><i>✓</i>${a('Member invited','邀请成功')}</div>
    <div class="result"><span>${a('After reload','刷新后')}</span><b>${ok ? 'viewer' : 'admin'}</b></div>
    <div class="verdict">${ok ? a('Pass · Viewer saved','通过 · 已保存只读权限') : a('Fail · Excess access','失败 · 权限超出预期')}</div>
  </div>`;
  return `<div class="demo">
    <div class="switcher">
      <button type="button" aria-pressed="true" data-example-btn="taskproof" aria-controls="example-taskproof">TaskProof</button>
      <button type="button" aria-pressed="false" data-example-btn="revcut" aria-controls="example-revcut">RevCut</button>
      <small>${a('Worked example','示例对照')}</small>
    </div>
    ${demo('taskproof', true, `<h2>${a('Two success messages. One pass.','两个成功提示，只有一次通过。')}</h2>
      <p>${a('Invite a member with read-only access.','任务是邀请一位只读成员。')}</p>
      <div class="twins">${role(false)}${role(true)}</div>`)}
    ${demo('revcut', false, `<h2>${a('Which lines need a new take?','哪句配音要重新录？')}</h2>
      <p>${a('Compare a shorter intro and an edited discount.','对照片头缩短和折扣变化两种改动。')}</p>
      <div class="change-list">
        <div><b>${a('Intro cut','片头缩短')}</b><s>00:02</s><strong>00:00</strong><em>${a('Retiming','调整时间')}</em></div>
        <div><b>${a('Discount','折扣改动')}</b><s>${a('10% off','九折')}</s><strong>${a('20% off','八折')}</strong><em>${a('Review','重新审核')}</em></div>
      </div>`)}
  </div>`;
}
function directory(zh) {
  const a = (en,cn) => t(zh,en,cn);
  const oldLinks = {core: ['studios','suite'], engineering: ['devtools'], labs: ['everyday']};
  const filters = [['all',a('All','全部')],['core',a('Core','核心生态')],['engineering',a('Engineering','工程')],['labs','Labs']];
  return `<section id="directory">
    <div class="toolbar">
      <div class="pills" role="group" aria-label="${a('Categories','工具分类')}">
        ${filters.map(([id,name])=>`<button type="button" data-filter-pill="${id}" aria-pressed="${id==='all'}">${name}</button>`).join('')}
      </div>
      <label class="search">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="m13 13 5 5"/></svg>
        <input type="search" name="q" id="tool-search" placeholder="${a('Search tools, tasks and formats','搜索工具、任务和文件格式')}" aria-label="${a('Search all tools','搜索全部工具')}">
        <kbd id="tool-search-kbd">/</kbd>
        <button type="button" id="tool-search-clear" aria-label="${a('Clear search','清空搜索')}" hidden>×</button>
      </label>
      <span id="tool-match-count" class="count" role="status">${projects.length} / ${projects.length} ${a('tools','款工具')}</span>
    </div>
    <div id="tool-empty-state" class="empty" hidden><p>${a('No tools found for','没有匹配的工具')} “<span id="tool-empty-query"></span>”</p><button id="tool-reset-btn" type="button" class="button">${a('Reset filters','重置筛选')}</button></div>
    ${Object.entries(groups).map(([tier,title]) => {
      const list = projects.filter(p => p.tier === tier);
      return `<section data-tier-section="${tier}" class="tier" id="${tier}">
      ${oldLinks[tier].map(id=>`<span id="${id}" class="legacy"></span>`).join('')}
      <h2>${a(...title)}</h2>
      <div class="entries">${list.map(p => {
        const copy = zh ? p.zh : p.en;
        return `<article id="${p.slug}" class="tool" data-tool-card data-category="${p.tier}" data-keywords="${esc(p.slug+' '+p.keywords+' '+p.zh.title+' '+p.en.title+' '+p.license)}">
          <h3><a href="${details(p,zh)}">${p.name}</a> <a class="release" href="${release(p)}" aria-label="${p.name} ${p.version}">${p.version}</a></h3>
          <p>${esc(copy.title)}</p>
          <div class="links"><a href="${details(p,zh)}">${a('Guide','使用说明')}</a><a href="${live(p,zh)}">${heading(p,zh)} ${icon}</a><a href="${repo(p)}" aria-label="${p.name} GitHub">GitHub</a></div>
        </article>`;
      }).join('\n')}</div>
    </section>`;
    }).join('\n')}
  </section>`;
}
function install(zh) {
  const a=(en,cn)=>t(zh,en,cn);
  const {name:market,plugins}=read('catalog/plugins.json');
  assert.equal(plugins.length,projects.length);
  const servers=plugins.filter(p=>p.mcp).length;
  const tap = projects.filter(p=>p.brew === 'formula').map(p=>'xixihhhh/tap/'+p.slug).join(' ');
  const mcp = ['taskproof','revcut','cutbridge','uiproof'].map(project).filter(p=>packageAsset(p));
  const commands = mcp.map(p=>[p.slug,command(p,'mcp')]);
  const cursor = Object.fromEntries(commands.map(([key,value])=>[key,{command:'npx',args:value.split(' ').slice(1)}]));
  const panels=[
    ['claude','Claude Code','claude plugin marketplace add xixihhhh/xixihhhh.github.io\nclaude plugin install taskproof@'+market],
    ['codex','OpenAI Codex','codex plugin marketplace add xixihhhh/xixihhhh.github.io\ncodex plugin add taskproof@'+market],
    ['cursor','Cursor',JSON.stringify({mcpServers:cursor},null,2)],
    ['skills','skills.sh','npx skills add xixihhhh/ai-short-drama-skill --skill '+ (zh ? 'dramake' : 'dramake-en')],
  ];
  return `<section class="block" id="agents">
      <h2>${a('Install the tools you use','按需安装工具')}</h2>
      <p>${a('Check the project guide for prerequisites, versioned downloads and SHA-256. Choose a single formula or the full set.','在单品说明中核对依赖、版本和 SHA-256。可单独安装一个工具，也可安装全部命令行工具。')}</p>
      <div class="install-grid">
        <div><h3><a href="${owner}/homebrew-tap">Homebrew ${icon}</a></h3>
          ${code('brew install xixihhhh/tap/taskproof',zh,'brew-try')}
          <details><summary>${a('All eight formulas and desktop casks','全部八个命令行工具与桌面应用')}</summary>
          ${code('brew install '+tap,zh,'brew-set')}
          ${code('brew install --cask xixihhhh/tap/clipforge xixihhhh/tap/hotclip',zh,'brew-apps')}</details>
        </div>
        <div><h3><a href="${owner}/scoop-bucket">Scoop ${icon}</a></h3>
          ${code('scoop bucket add xixihhhh https://github.com/xixihhhh/scoop-bucket\nscoop install xixihhhh/muxgate',zh,'scoop')}
        </div>
      </div>
      <h3>${a('Connect an agent','连接智能体')}</h3>
      <p><a class="inline" href="${owner}/xixihhhh.github.io/tree/main/plugins">${a('Browse '+plugins.length+' plugins','查看 '+plugins.length+' 个插件')}</a> · ${a(servers+' include local MCP servers. The example installs TaskProof. Replace taskproof with the plugin you want and review its launch command first.',servers+' 个插件提供本地 MCP 服务。示例安装 TaskProof，换成需要的插件名即可。启用前请先核对启动命令。')}</p>
      <div class="tabs" role="tablist" aria-label="${a('Agent client','智能体客户端')}">
      ${panels.map(([id,name],i)=>`<button type="button" role="tab" id="tab-${id}" aria-selected="${i===0}" aria-controls="panel-${id}" tabindex="${i===0?0:-1}">${name}</button>`).join('')}
      </div>
      ${panels.map(([id,,text],i)=>`<div role="tabpanel" id="panel-${id}" aria-labelledby="tab-${id}" ${i?'hidden':''}>${code(text,zh,'cmd-'+id)}</div>`).join('\n')}
      <details><summary>${a('Connect MCP without a plugin','直接连接 MCP 服务')}</summary>
        ${['claude','codex'].map(client=>code(client+' mcp add taskproof -- '+command(project('taskproof'),'mcp'),zh,'direct-'+client)).join('')}
      </details>
  </section>`;
}
function pipeline(zh) {
  const a=(en,cn)=>t(zh,en,cn);
  return `<section id="pipeline" class="block">
    <h2>${a('Read a shot manifest','看懂一份镜头清单')}</h2>
    <p>${a('Choose Dramake and follow ep01.promise across the 2.5-second cut. Both shots show part of the same line. The dialogue table keeps the full 1.6–3.4 second cue.','切到 Dramake，查看 ep01.promise 如何跨过 2.5 秒的剪点。两个镜头各保留自己的显示区间，台词表保留 1.6 到 3.4 秒的完整原句。')}</p>
    <script id="manifest-examples" type="application/json">${JSON.stringify(examples).replaceAll('<', '\\u003c')}</script>
    <div class="tabs" role="group" aria-label="${a('Example source','示例来源')}">${['HotClip','Dramake','ClipForge'].map((name,i)=>`<button type="button" class="${i?'':'is-active'}" data-pipe-stage="${name.toLowerCase()}" aria-pressed="${i===0}">${name}</button>`).join('')}</div>
    <div class="codebox manifest"><div><span id="manifest-preview-label">shot-manifest.json</span><pre><code id="manifest-preview-code">${esc(JSON.stringify(examples.hotclip,null,2))}</code></pre></div>
    <button id="manifest-copy-btn" class="copy-btn" type="button" data-copy-btn data-copy-target="manifest-preview-code">${a('Copy','复制')}</button></div>
  </section>`;
}


for (const zh of [false, true]) {
  const a=(en,cn)=>t(zh,en,cn);
  const stories = topicPages({ zh, code: (value, id) => code(value, zh, id), project, command, origin, details: p=>details(p, zh), live: p=>live(p,zh), repo, esc, release });
  assert.deepEqual(stories.map(s=>s.path), topics);
  const links = stories.map(item=>`<a class="story" href="${local('/'+item.path+'/',zh)}"><span>${esc(item.label)}</span><strong>${esc(item.title)} ${icon}</strong></a>`).join('');
  const title = a('xixihhhh Studio — Open video tools and agent verification','xixihhhh Studio · 开源视频工具与智能体验证');
  const description = a('Edit video, review multilingual changes and verify agent actions. Explore 17 open-source projects, from TaskProof and RevCut to offline utilities.','剪辑视频、复核多语版本、验证智能体执行结果。浏览 TaskProof、RevCut 等 17 个开源项目、实测样例与离线工具。');
  const body = `<section class="hero">
    <div>
      <h1>${a('Open video tools and agent verification','开源视频工具与智能体验证')}</h1>
      <p>${a('Check the result behind a success message with TaskProof. Reconcile a new edit with approved voice tracks in RevCut.','用 TaskProof 核对成功提示背后的实际结果，用 RevCut 对照新版剪辑，找出需要重录的多语配音。')}</p>
      <div class="hero-actions">
        <a class="button" href="${live(project('taskproof'),zh)}">${a('Try TaskProof','试用 TaskProof')} ${icon}</a>
        <a class="button outline" href="${live(project('revcut'),zh)}">${a('Try RevCut','试用 RevCut')} ${icon}</a>
      </div>
    </div>
    ${featureDemo(zh)}
  </section>
  ${directory(zh)}
  <section id="principles" class="block"><h2>${a('Examples and field tests','用例与实测')}</h2><div class="topics">${links}</div></section>
  ${pipeline(zh)}
  ${install(zh)}`;
  const graph = [{
    '@type':'CollectionPage', name:title, author:profile, url:origin+local('/',zh), inLanguage: zh ? 'zh-CN':'en',
    mainEntity: { '@type':'ItemList', numberOfItems: projects.length,
      itemListElement: projects.map((p,i)=>({
        '@type':'ListItem',position:i+1,item:{'@type':'SoftwareApplication','@id':origin+details(p,false)+'#app',name:p.name,url:origin+details(p,zh),license:license(p)}
      })) },
  }];
  write(zh?'zh.html':'index.html',shell({zh,path:'/',title,description,graph,body}));

  for (const p of projects) {
    const copy = zh?p.zh:p.en;
    const path = details(p,false);
    const chips = [p.version,p.license,p.language].map(esc).join(' · ');
    const intro = a('Try the sample','先用示例试一次');
    const dest = live(p,zh);
    const how = p.slug === 'ai-short-drama-skill'
      ? a('Run in the checked-out repository with Python 3 and FFmpeg available.','请在已下载的仓库根目录执行，并准备 Python 3 与 FFmpeg。')
      : p.brew === 'cask'
        ? a('The app download is separate. This command starts the MCP server.','桌面应用请在发布页下载。以下命令启动 MCP 服务。')
        : p.slug === 'muxgate'
          ? a('Install with the project tap and start a local dry run.','通过项目的 Homebrew 仓库安装，再启动本地演示。')
          : a('Use the pinned release with Node.js '+(p.node||'20+')+'. Review the source and digest before running.','使用 Node.js '+(p.node||'20+')+' 运行指定版本，请先核对来源和摘要。');
    const sampleLink = {
      taskproof: [origin+'/taskproof/embed.html#'+a('en','zh'),a('Try the payment exercise','打开支付实训卡片')],
      hotclip: [repo(p)+'/tree/'+p.version+'/docs/recipes',a('Compare all four recipes','对照四套官方配方')],
      'ai-short-drama-skill': [repo(p)+'/blob/'+p.version+'/skills/dramake/references/'+(zh?'':'en/')+'episode-continuity.md',a('Run the two-episode example','试跑两集连续性样例')],
      clipforge: [origin+'/clipforge/videos/demo-coffee-film.mp4',a('Play the four-shot coffee example','播放咖啡四镜样片')],
      cutbridge: [origin+'/cutbridge/sync-report.html',a('Inspect the sync evidence','打开音画同步报告')],
      uiproof: [origin+'/uiproof/assets/vitals-report.html',a('Compare light and dark themes','对照亮暗主题报告')],
      cleanscan: [origin+'/cleanscan/?mode=composer',a('Open the worksheet composer','打开错题排版')],
      fapiaodesk: [repo(p)+'/tree/'+p.version+'/tests/fixtures/travel',a('Get the four travel fixtures','下载四份出行样例')],
    }[p.slug];
    const page = `<article class="reading">
      <a class="back" href="${local('/',zh)}#${p.tier}">‹ ${a(...groups[p.tier])}</a>
      <header class="intro"><span class="product">${p.name}</span>
        <h1>${esc(copy.title)}</h1><p>${esc(copy.summary)}</p>
        <div class="hero-actions"><a class="button" href="${dest}">${heading(p,zh)} ${icon}</a><a class="button outline" href="${repo(p)}">GitHub ${icon}</a></div>
      </header>
      <section class="read-section"><h2>${esc(intro)}</h2>
        <p>${esc(copy.try)}</p>
        ${sampleLink ? `<a class="inline" href="${sampleLink[0]}">${sampleLink[1]} ${icon}</a>`:''}
        ${p.slug === 'cutbridge' ? `<a class="inline" href="${origin}/cutbridge/demo-diff.html">${a('Inspect a timeline diff','查看时间线差异')} ${icon}</a>`:''}
        <dl class="facts">
          <div><dt>${a('Input','输入')}</dt><dd>${esc(copy.input)}</dd></div>
          <div><dt>${a('Output','输出')}</dt><dd>${esc(copy.output)}</dd></div>
          <div><dt>${a('Limits','使用边界')}</dt><dd>${esc(copy.limits)}</dd></div>
        </dl>
      </section>
      <section class="read-section"><h2>${a('Run locally','本机运行')}</h2>
        <p>${esc(how)}</p>
        ${code(command(p, !zh && p.slug==='subhunter' ? 'demo cn --lang en' : p.action),zh,'first-run')}
        ${p.brew === 'formula' && p.slug !== 'muxgate' ? code('brew install xixihhhh/tap/'+p.slug,zh,'brew-run'):''}
        ${p.brew === 'cask' ? code('brew install --cask xixihhhh/tap/'+p.slug,zh,'cask-run'):''}
        ${['clipforge','muxgate'].includes(p.slug) ? code('docker pull '+(p.slug==='clipforge' ? '--platform linux/amd64 ' : '')+'ghcr.io/xixihhhh/'+p.slug+':'+p.version.slice(1),zh,'docker-pull') : ''}
        ${p.scoop ? code('scoop bucket add xixihhhh https://github.com/xixihhhh/scoop-bucket\nscoop install xixihhhh/'+p.slug,zh,'scoop-run'):''}
        <p><a class="inline" href="${release(p)}">${p.name} · ${chips} ${icon}</a></p>
        ${artifacts(p).length ? `<details><summary>${a('Release files and SHA-256','发布文件和 SHA-256')}</summary>
          <p>${a('Check the downloaded file before running it. Use shasum -a 256 on macOS or Get-FileHash on Windows.','运行前请先校验下载文件。macOS 使用 shasum -a 256，Windows 使用 Get-FileHash。')}</p>
          <ul class="downloads">${artifacts(p).map(file=>`<li><a class="inline" href="${download(p,file)}">${esc(file.file)}</a><code>${file.sha256}</code></li>`).join('')}</ul>
        </details>`:''}
      </section>
      <nav class="next"><a href="${local('/',zh)}#directory">${a('Browse all tools','返回工具目录')}</a><a href="${repo(p)}/issues">${a('Report a problem','反馈问题')} ${icon}</a></nav>
    </article>`;
    write(local(path,zh)+'index.html',shell({zh,path,title:p.name+' — '+copy.title,description:copy.summary,graph:schema(p,zh),body:page,product:p}));
  }
  for (const story of stories) {
    const path='/'+story.path+'/';
    const url=origin+local(path,zh);
    const title=story.seoTitle || story.title;
    const page=`<article class="reading">
      <a class="back" href="${local('/',zh)}#principles">‹ ${a('Examples and field tests','用例与实测')}</a>
      <header class="intro"><span class="product">${esc(story.label)}</span><h1>${esc(story.title)}</h1><p>${esc(story.desc)}</p></header>
      ${story.body}
      <nav class="next"><a href="${local('/',zh)}#directory">${a('Browse all tools','返回工具目录')}</a><a href="${owner}/xixihhhh.github.io/issues">${a('Suggest a correction','提交纠错')} ${icon}</a></nav>
    </article>`;
    const graph=[{'@type':'TechArticle',headline:story.title,description:story.desc,url,author:profile,inLanguage:zh?'zh-CN':'en',
      about:story.projects.map(name=>({'@id':origin+details(project(name),false)+'#app',name:project(name).name})),
    }];
    write(local(path,zh)+'index.html',shell({zh,path,title,description:story.desc,graph,body:page}));
  }
}
const llms=['# xixihhhh Studio','','> Open-source video tools, agent verification, engineering tools and offline browser utilities. Check the linked release and execution limits for each project.','','## Reproducible examples',''];
for (const [i,title] of ['ScreenForge and Screen Studio','Timeline fidelity','Offline video and task workflow'].entries()) {
  llms.push('- ['+title+']('+origin+'/'+topics[i]+'/)');
}
for (const [key,[name]] of Object.entries(groups)) {
  llms.push('','## '+name,'');
  for (const p of projects.filter(p=>p.tier===key)) {
    llms.push('- ['+p.name+' '+p.version+']('+origin+details(p,false)+'): '+p.en.summary+' '+p.en.limits+' [中文]('+origin+details(p,true)+') · [Source]('+repo(p)+') · [Release]('+release(p)+') · [Project notes]('+origin+'/'+p.slug+'/llms.txt)');
  }
}
llms.push('','## Distribution','','- [Homebrew formulas and macOS casks]('+owner+'/homebrew-tap)','- [Windows Scoop manifests]('+owner+'/scoop-bucket)');
write('llms.txt',llms.join('\n'));
