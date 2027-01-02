import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { topicPages } from './topics.mjs';
import { deliveryPage, examples as browserExamples, proofSection, slug as deliverySlug } from './delivery.mjs';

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
  if (zh && p.pages.includes('/' + p.slug + '/zh.html')) return origin + '/' + p.slug + '/zh.html';
  if (p.slug === 'cutbridge') return origin + '/cutbridge/?lang=' + (zh ? 'zh' : 'en');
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
  const flags = p.slug === 'cutbridge' || p.brew === 'cask' ? '--ignore-scripts ' : '';
  return 'npx -y ' + flags + '--package ' + download(p, file) + ' ' + bin + (action ? ' ' + action : '');
}

function code(text, zh, id) {
  if (!text) return '';
  return `<div class="codebox"><pre><code id="${id}">${esc(text)}</code></pre>
    <button type="button" class="copy-btn" data-copy-btn data-copy-target="${id}">${t(zh,'Copy','复制')}</button></div>`;
}
const icon = `<svg class="arrow" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 16 16 4M5 4h11v11"/></svg>`;

function shell({ zh, path, title, description, graph, body, product, photo = product ? image(product) : image() }) {
  const url = origin + local(path, zh);
  const home = local('/', zh);
  const other = local(path, !zh);
  const label = (en, cn) => t(zh, en, cn);
  const lang = zh ? 'zh-CN' : 'en';
  const nav = [
    ...(path==='/' || path==='/'+deliverySlug+'/' ? [[home+'#proofs', label('Demos','互动实测')]] : []),
    [home + '#directory', label('Tools','工具目录')],
    [local('/workflows/video-pipeline/', zh),label('Workflow','工作流')],
    [local('/benchmarks/timeline-fidelity/', zh),label('Benchmarks','实测')],
    [home + '#agents', label('Install','安装')],
  ].map(([target, name]) => `<a href="${target}">${name}</a>`).join('');
  const main = path === '/';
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
  <meta property="og:image:height" content="${path==='/'+deliverySlug+'/' ? 720 : product ? 640 : 630}">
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
  core: ['Video production and delivery', '视频制作与交付'],
  engineering: ['Agent verification', '开发者验证工具'],
  labs: ['Labs — Offline Everyday Utilities', 'Labs · 日常离线工具'],
};
function heading(p, zh) {
  const isApp = p.tier === 'labs' || ['taskproof','revcut','nodereel','screenforge','beatdeck','cutstudio','dubforge','orbitreel'].includes(p.slug);
  return isApp ? t(zh,'Open app','打开应用') : t(zh,'Project site','项目官网');
}
const challenge = origin + '/hotclip/review-challenge.html';
const multicamLive = origin + '/hotclip/multicam-studio.html';
const multicamLiveZh = origin + '/hotclip/zh/multicam-studio.html';
const inspector = origin + '/cutbridge/inspector.html';
const benchmark = origin + '/cutbridge/otio-benchmark.html';
const animaticLab = origin + '/ai-short-drama-skill/animatic-lab.html';
const skillAudit = origin + '/mcptape/skill-audit.html';
const leaderboard = origin + '/mcptape/leaderboard.html';
const cutstudioLive = origin + '/cutstudio/';
const dubforgeLive = origin + '/dubforge/';
const orbitreelLive = origin + '/orbitreel/';
const beatdeckLive = origin + '/beatdeck/';
const coffee = origin + '/clipforge/videos/demo-coffee-film.mp4';
const reviewURL = zh => zh ? challenge : challenge + '?lang=en';
const inspectorURL = zh => zh ? inspector + '?lang=zh' : inspector + '?lang=en';
const otioURL = zh => zh ? benchmark + '?lang=zh' : benchmark + '?lang=en';
const animaticURL = zh => zh ? animaticLab + '?lang=zh' : animaticLab + '?lang=en';
const skillAuditURL = zh => zh ? skillAudit + '?lang=zh' : skillAudit + '?lang=en';
const leaderboardURL = zh => zh ? leaderboard + '?lang=zh' : leaderboard + '?lang=en';
assert.deepEqual(projects.slice(0,3).map(p=>p.slug), ['hotclip','clipforge','cutbridge']);
for (const url of [challenge,multicamLive,multicamLiveZh,inspector,benchmark,animaticLab,skillAudit,leaderboard,cutstudioLive,dubforgeLive,orbitreelLive,beatdeckLive]) {
  const { pathname } = new URL(url);
  assert.ok(project(pathname.split('/')[1]).pages.includes(pathname), 'Missing demo in sitemap: '+pathname);
}

function featureDemo(zh) {
  const a = (en,cn) => t(zh,en,cn);
  const previews = [
    ['hotclip', a('One edit or a new episode?', '校正字幕，还是换一期素材？'),
      a('Keep the cuts for a caption fix. Pick new cuts for a new recording.', '同源校字保留剪点。换一期素材，沿用栏目版式。'),
      ['A → A′', a('Same footage', '同源校字'), a('Keep cuts', '锁定剪点')],
      ['A → B', a('New recording', '换新片源'), a('Reselect clips', '重新选段')]],
    ['clipforge', a('Where is the old price?', '旧价格还在哪里？'),
      a('After a caption change, listen to the original audio and read the text in the picture.', '改完字幕，对照原来的口播和画面里的字，再重导成片。'),
      [a('Draft', '草稿'), a('Caption text', '字幕文字'), a('Updated', '已改字')],
      [a('MP4', '成片'), a('Voice and picture', '口播与画面'), a('Check again', '人工核对')]],
    ['cutbridge', a('Can this timeline play?', '时间线转好了，素材齐了吗？'),
      a('Check the edit points first, then look for missing files on the machine that will play the cut.', '先比对剪点，再到播放工程的电脑上查缺片。两项要分别核对。'),
      [a('Edit', '结构'), a('Clip boundaries', '片段出入点'), a('Compare', '比对时间')],
      [a('Files', '素材'), a('Media paths', '原片路径'), a('Check locally', '本机核查')]],
  ];
  return `<div class="demo">
    <div class="switcher" role="group" aria-label="${a('Delivery examples','交付示例')}">
      ${previews.map(([slug],i)=>`<button type="button" aria-pressed="${i===0}" data-example-btn="${slug}" aria-controls="example-${slug}">${project(slug).name}</button>`).join('')}
    </div>
    ${previews.map(([slug,title,summary,...rows],i)=>`<section class="example" data-example="${slug}" id="example-${slug}"${i?' hidden':''}>
      <h2>${title}</h2>
      <p>${summary}</p>
      <div class="change-list">${rows.map(([key,item,action])=>`<div><b>${key}</b><span>${item}</span><em>${action}</em></div>`).join('')}</div>
      <a class="demo-link" href="${details(project(slug),zh)}">${a('Open the '+project(slug).name+' guide','查看 '+project(slug).name+' 用法')} ${icon}</a>
    </section>`).join('')}
  </div>`;
}
function dramakeChecks(p, zh) {
  const a = (en,cn) => t(zh,en,cn);
  const refs = repo(p)+'/blob/'+p.version+'/skills/dramake/references/'+(zh?'':'en/');
  const validate = 'python3 scripts/validate_plan.py ';
  const input = validate+'--continuity-bible skills/dramake/assets/examples/continuity-conflicts.json';
  return `<h3>${a('Review five changes across two episodes','复核两集里的五处改动')}</h3>
    <p>${a('The CLI uses a different story about a letter. The first check finds five conflicts, including who holds the letter. Expect exit code 1. Review each field in output/repair.json.', '命令行用的是另一份信件样例。首次检查会发现五处冲突，包括信件归属，预期返回 1。请在 output/repair.json 中逐镜核对修改字段。')}</p>
    ${code(input+' --continuity-patch output/repair.json --report-json output/before.json',zh,'patch-preview')}
    <p><a class="inline" href="${refs}episode-continuity.md">${a('Review the patch','查看补丁说明')} ${icon}</a> · ${a('Apply the patch after review. The CLI creates fixed.json only if validation passes. If the file already exists, choose a new name.', '确认后再应用。复验通过后会新建 fixed.json。若文件已存在，请另选文件名。')}</p>
    ${code(input+' --apply-patch output/repair.json --patched-bible output/fixed.json --report-json -',zh,'patch-apply')}
    <h3>${a('Plan shots across 14 2027-01 models with license tiers before generation','生成前按 14 套 2027-01 模型与许可分层检查分镜')}</h3>
    <p><a class="inline" href="${refs}model-storyboards.md">${a('Fourteen offline presets (2027-01)','十四套 2027-01 离线预设')} ${icon}</a> · ${a('Check timing, reference quotas, native resolution, license_tier and provenance_disclosure across Lightricks LTX-2.5 Fast (20s / 1440p / native multi-shot / Audio-to-Video) & LTX-2.5 Pro (10s / DFR fine details), Alibaba HappyWan / Wan 4.0 (45s & 70 refs), Seedance 2.6 / Flash, Sand.ai MAGI-2.5 & MAGI-2, Meta Muse Video 2 (720p upscale alerts), Wan 3.0, Kling 4.5, MiniMax H3, Google Veo 3.1 (4/6/8s), Vidu Q3 and LTX-2. Retired OpenAI Sora API targets (shut down 2026-09-24) are blocked locally.', '覆盖 Lightricks LTX-2.5 Fast（20s / 1440p / 原生多镜头 / Audio-to-Video）与 LTX-2.5 Pro（10s / DFR 精细细节）、阿里 HappyWan / Wan 4.0（45s 与 70 参考）、Seedance 2.6 / Flash、Sand.ai MAGI-2.5 与 MAGI-2、Meta Muse Video 2（原生 720p 超分提示）、Wan 3.0、Kling 4.5、MiniMax H3、Google Veo 3.1（4/6/8s 离散时长）、Vidu Q3 与开源 LTX-2，全量透出 license_tier 与 provenance_disclosure 商用合规信息并拦截已停服 OpenAI Sora API。')}</p>
    ${code(validate+'--model-shots skills/dramake/assets/examples/model-shots.json --report-json -',zh,'model-shots')}
    <h3>${a('Build a zero-CDN animatic and run commercial-safe budget routing','生成零外链动态分镜与商用安全分层预算拆镜')}</h3>
    <p>${a('Turn a shot manifest and dialogue table into a single-file offline HTML5 beatboard, or route shots across 14 models with --commercial-safe-only (restricting to commercial-api and open-weights-apache2) and pass license_tier & provenance_disclosure through to ClipForge, MuxGate and NodeReel packs (built-in prices are configurable reference rates).', '把 shot-manifest.json 与 dialogues.v1.json 生成零外链离线 HTML5 动态故事板，或在 14 套模型间按可配置参考费率分层路由；新增 --commercial-safe-only 仅选商用 API 或 Apache-2.0 模型，并将 license_tier 与 provenance_disclosure 全量透传至 ClipForge/MuxGate/NodeReel 生产包。')}</p>
    ${code('python3 scripts/animatic_builder.py --manifest shot-manifest.json --dialogues dialogues.v1.json --out animatic.html\npython3 scripts/budget_router.py --input skills/dramake/assets/examples/model-shots.json --strategy balanced --commercial-safe-only --out-dir ./budget-pack',zh,'animatic-budget')}
    <h3>${a('Render a local rough cut','在本机生成粗剪')}</h3>`;
}
function localVideo(p, zh) {
  const a = (en,cn) => t(zh,en,cn);
  if (p.slug === 'hotclip') {
    const cli = 'npx -y --ignore-scripts --package ' + download(p,packageAsset(p)) + ' hotclip';
    return `<p>${a('With Node.js 20+ and npm, list the four built-in recipes. The first run downloads the package, prints the list and exits.', '先准备 Node.js 20 以上版本和 npm。首次运行会下载工具，列出四套内置配方后自动退出。')}</p>
      ${code(cli+' list-recipes',zh,'first-run')}
      <p>${a('Try the bundled interview in a new folder with FFmpeg and ffprobe. The second export reuses the first cut list. For word-level edits, keep timed JSON so the original timings and speaker IDs survive reimport.', '在新目录用 FFmpeg 和 ffprobe 试剪内置访谈。第二次导出读取第一次的选段，只校正字幕。逐词校对请保留带时间的 JSON，重新导入时能沿用原词时间和说话人编号。')}</p>
      ${code(cli+' demo-export --out first --json\n'+cli+' demo-export --captions-only --clips first/clips.json --out revised --json',zh,'demo-edit')}
      <p><a class="inline" href="${local('/'+deliverySlug+'/',zh)}#step-4">${a('See the shared brand style on Pier Seven','查看《七号码头》使用的品牌样式')} ${icon}</a></p>
      <p><a class="inline" href="${repo(p)}/blob/${p.version}/docs/recipes/README.md#无需模型的本地复跑">${a('Run the two-episode example','复跑两期交付案例')} ${icon}</a></p>
      <h3>${a('Cut your own recording','剪自己的素材')}</h3>
      <p>${a('Put episode.mp4 (at least 32 seconds), its source-time episode.srt and the linked weekly-cuts.json in an empty folder. Install ffprobe and FFmpeg with libx264 and the subtitles filter. The command exports seconds 2–32 into this-week without transcription.', '在空目录放入至少 32 秒的 episode.mp4、按原片计时的 episode.srt 和下方选段文件。准备 ffprobe 和支持 libx264、subtitles 的 FFmpeg。命令会截取第 2 到 32 秒，输出到 this-week，无需转写。')}</p>
      <a class="inline" href="https://raw.githubusercontent.com/xixihhhh/hotclip/${p.version}/docs/recipes/weekly-cuts.json">${a('Save as weekly-cuts.json','另存为 weekly-cuts.json')} ${icon}</a>
      ${code(cli+' clip episode.mp4 --recipe weekly-recap --clips weekly-cuts.json --subtitles episode.srt --no-jump-cut --out this-week',zh,'local-cut')}
      <p>${a('To share this cut for review, create a separate folder with its video and review page.', '要送审这条周报，可将视频与审片页一起导出到新目录。')}</p>
      ${code(cli+' review this-week --portable --out this-week-review --json',zh,'local-review')}
      <h3>${a('Multi-Cam Auto-Sync, Auto-Director & BeatDeck export','多机位自动对齐导播与 BeatDeck 动效导出')}</h3>
      <p>${a('Auto-sync 2–6 camera angles with frequency-domain GCC-PHAT, run Active-Speaker Auto-Director with J-cut pre-roll and crosstalk wide cuts, ripple-cut fillers across all synced angles, or export transcripts straight into BeatDeck motion recipes.', '使用纯本地频域 GCC-PHAT 自动对齐 2–6 路机位、开启发言人自动导播与文本删词多机位连带裁剪，或一键导出 BeatDeck 卡点动效配方。')}</p>
      ${code(cli+' multicam demo --out ./multicam-demo --json\n'+cli+' export-beatdeck episode.srt --aspect 9:16 --out recipe.beatdeck.json',zh,'local-multicam')}
      <h3>${a('Optical bilingual captions & EBU R128 mastering','双语光学排版与 EBU R128 响度母带')}</h3>
      <p>${a('Wrap primary and translated subtitles with CJK/Latin kinsoku rules and CPS checks into ASS, SRT or WebVTT, or run two-pass linear EBU R128 mastering (−14/−16/−23 LUFS) with voice-envelope BGM auto-ducking.', '使用中英禁则光学断行与 CPS 热力校对导出双样式 ASS/SRT/WebVTT，或执行真两遍 EBU R128 响度母带（−14/−16/−23 LUFS）与人声包络 BGM 自动避让。')}</p>
      ${code(cli+' bilingual episode.srt --secondary episode.en.srt --format all --out ./bilingual --json\n'+cli+' master this-week/clip-1.mp4 --preset bilibili --bgm bgm.mp3 --duck-db 12 --out mastered.mp4 --json',zh,'local-master')}`;
  }
  return `<p>${a('With curl and FFmpeg, run these commands in an empty folder. They download the same coffee ad and save four frames in coffee-grid.jpg. To check your own 15-second video, skip the download and replace coffee.mp4 with its path.', '准备 curl 和 FFmpeg，在空目录运行。下载同一支咖啡广告后，命令会抽取四帧，拼成 coffee-grid.jpg。自有的 15 秒短片可跳过下载，把第二行的 coffee.mp4 换成文件路径。')}</p>
    ${code('curl -fL '+coffee+' -o coffee.mp4\nffmpeg -n -i coffee.mp4 -vf "fps=1/4,scale=240:-2,tile=4x1" -frames:v 1 -update 1 coffee-grid.jpg',zh,'first-run')}
    <h3>${a('CutStudio bundle export, Timeline Patch v1, C2PA provenance & export QC','CutStudio 工程包导出、时间线补丁、C2PA 血统与出片质检')}</h3>
    <p>${a('Start a local ClipForge instance on port 3000. On the export page, click Export CutStudio Bundle to download a zero-host-path cutstudio.project.v1.json (with optional FFmpeg video-qc and C2PA 2.1 provenance), dry-run/apply/undo CutBridge-interoperable Timeline Patch v1 edits, run deterministic FFmpeg video-qc or export zero-drift OTIO/FCPXML/xmeml portable packages. Open Settings → Offline sandbox to preflight 2027-01 providers (including Lightricks LTX-2.5 Fast/Pro and Alibaba HappyWan 45s/70 refs) with IPv6/IPv4-mapped SSRF hardening and local Sora deprecation blocking at zero network calls.', '启动本机 3000 端口的 ClipForge 实例。在导出页可一键打包零本机路径泄漏的标准 CutStudio 制片工程包（cutstudio.project.v1.json，可选实时 FFmpeg 硬质检与 C2PA 2.1 血统），预演/应用/撤销与 CutBridge 互通的 Timeline Patch v1 时间线补丁，运行 FFmpeg 硬质检或直出 OTIO/FCPXML/xmeml 便携工程包；设置页「离线预检」可零外网预检 2027-01 模型目录并内置 IPv6 SSRF 加固与 Sora 停服拦截。')}</p>
    <a class="inline" href="${repo(p)}/blob/${p.version}/install.md">${a('Local setup and requirements','本机实例与环境说明')} ${icon}</a>
    ${code('node bin/clipforge.mjs list\nnode bin/clipforge.mjs video-qc --project PROJECT_ID\nnode bin/clipforge.mjs export-nle --project PROJECT_ID --portable',zh,'local-qc')}
    <h3>${a('Verify a portable revision or NLE relink pack','核验便携修改包或 NLE 回链包')}</h3>
    <p>${a('Listen to the flagged lines before confirming a price change. For an offline handoff, unpack a trusted portable revision or NLE export pack and run its verifier from the extracted folder. A missing file or pending voice check blocks acceptance.', '改价后先试听标出的口播。收到可信来源的便携修改包或 NLE 回链包，在解压目录运行核验命令。缺少文件或口播未确认时，不能按验收通过处理。')}</p>
    ${code('node relink-verify.mjs',zh,'local-relink')}`;
}

function agentSetup(p, zh) {
  const a = (en,cn) => t(zh,en,cn);
  return `<section class="read-section" id="agent">
    <h2>${a('3. Connect an agent','3. 接入 Agent')}</h2>
    <p>${a('Add this command to your MCP client with Node.js 20+ and npm. Running the stdio server directly leaves it waiting for client input. This is expected. Press Ctrl+C to quit.', '准备 Node.js 20 以上版本和 npm，把下方启动命令交给 MCP 客户端。它会启动 stdio 服务。直接运行会等待客户端输入，并没有卡死，按 Ctrl+C 可退出。')}</p>
    ${p.slug==='clipforge'?`<p>${a('Video tasks also need a running ClipForge instance. The default address is http://localhost:3000.', '执行视频任务还需要连接运行中的 ClipForge 实例，默认地址为 http://localhost:3000。')}</p>`:''}
    ${code(command(p),zh,'mcp-run')}
    <a class="inline" href="${local('/',zh)}#agents">${a('Install a Claude Code or Codex plugin','通过 Claude Code 或 Codex 安装插件')} ${icon}</a>
  </section>`;
}

function directory(zh) {
  const a = (en,cn) => t(zh,en,cn);
  const oldLinks = {core: ['studios','suite'], engineering: ['devtools'], labs: ['everyday']};
  const filters = [['all',a('All','全部')],['core',a('Video','视频')],['engineering',a('Developers','开发者')],['labs','Labs']];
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
  const mcp = ['cutbridge','revcut','taskproof','uiproof'].map(project).filter(p=>packageAsset(p));
  const commands = mcp.map(p=>[p.slug,command(p,'mcp')]);
  const cursor = Object.fromEntries(commands.map(([key,value])=>[key,{command:'npx',args:value.split(' ').slice(1)}]));
  const panels=[
    ['claude','Claude Code','claude plugin marketplace add xixihhhh/xixihhhh.github.io\nclaude plugin install hotclip@'+market],
    ['codex','OpenAI Codex','codex plugin marketplace add xixihhhh/xixihhhh.github.io\ncodex plugin add hotclip@'+market],
    ['cursor','Cursor',JSON.stringify({mcpServers:cursor},null,2)],
    ['skills','skills.sh','npx skills add xixihhhh/ai-short-drama-skill --skill '+ (zh ? 'dramake' : 'dramake-en')],
  ];
  return `<section class="block" id="agents">
      <h2>${a('Install the tools you use','按需安装工具')}</h2>
      <p>${a('Check the project guide for prerequisites, versioned downloads and SHA-256. Choose a single formula or the full set.','在单品说明中核对依赖、版本和 SHA-256。可单独安装一个工具，也可安装全部命令行工具。')}</p>
      <div class="install-grid">
        <div><h3><a href="${owner}/homebrew-tap">Homebrew ${icon}</a></h3>
          ${code('brew install xixihhhh/tap/cutbridge',zh,'brew-try')}
          <details><summary>${a('All twelve formulas and desktop casks','全部十二个命令行工具与桌面应用')}</summary>
          ${code('brew install '+tap,zh,'brew-set')}
          ${code('brew install --cask xixihhhh/tap/clipforge xixihhhh/tap/hotclip',zh,'brew-apps')}</details>
        </div>
        <div><h3><a href="${owner}/scoop-bucket">Scoop ${icon}</a></h3>
          ${code('scoop bucket add xixihhhh https://github.com/xixihhhh/scoop-bucket\nscoop install xixihhhh/muxgate xixihhhh/dubforge xixihhhh/orbitreel',zh,'scoop')}
        </div>
      </div>
      <h3>${a('Connect an agent','连接智能体')}</h3>
      <p><a class="inline" href="${owner}/xixihhhh.github.io/tree/main/plugins">${a('Browse '+plugins.length+' plugins','查看 '+plugins.length+' 个插件')}</a> · ${a(servers+' include local MCP servers (191 fully annotated tools). Every plugin ships a 512×512 PNG icon. The example installs HotClip. Replace hotclip with the plugin you want and review its launch command first.',servers+' 个插件提供本地 MCP 服务（共 191 个全标注工具），全部 21 款插件均内置 512×512 品牌图标。示例安装 HotClip，换成需要的插件名即可。启用前请先核对启动命令。')}</p>
      <div class="tabs" role="tablist" aria-label="${a('Agent client','智能体客户端')}">
      ${panels.map(([id,name],i)=>`<button type="button" role="tab" id="tab-${id}" aria-selected="${i===0}" aria-controls="panel-${id}" tabindex="${i===0?0:-1}">${name}</button>`).join('')}
      </div>
      ${panels.map(([id,,text],i)=>`<div role="tabpanel" id="panel-${id}" aria-labelledby="tab-${id}" ${i?'hidden':''}>${code(text,zh,'cmd-'+id)}</div>`).join('\n')}
      <details><summary>${a('Connect MCP without a plugin','直接连接 MCP 服务')}</summary>
        ${['claude','codex'].map(client=>code(client+' mcp add hotclip -- '+command(project('hotclip')),zh,'direct-'+client)).join('')}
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
  const stories = topicPages({ zh, otioURL:otioURL(zh), code: (value, id) => code(value, zh, id), project, command, origin, details: p=>details(p, zh), live: p=>live(p,zh), repo, esc, release });
  assert.deepEqual([...stories.map(s=>s.path), deliverySlug], topics);
  const film = deliveryPage({ origin, zh, releases, project, release, code, profile, local });
  write(local(film.path,zh)+'index.html',shell({ zh, ...film }));
  const links = stories.map(item=>`<a class="story" href="${local('/'+item.path+'/',zh)}"><span>${esc(item.label)}</span><strong>${esc(item.title)} ${icon}</strong></a>`).join('');
  const title = a('Local video delivery & 3D/dubbing/NLE studios · xixihhhh Studio','本地视频制片、3D 发布会、配音与浏览器非编工具集 · xixihhhh Studio');
  const description = a('21 local-first open-source products (15 MCP servers, 191 annotated tools): CutStudio v1.1 WebGPU + WebCodecs sound-on avc1/mp4a 4K browser NLE, DubForge v0.2 loopback local dubbing workstation, OrbitReel v0.2 Beat-Sync 3D launch studio, HotClip v0.44 Multi-Cam auto-director, BeatDeck v0.2.1 12-template motion engine, CullDesk v0.6 RAW preview & multi-catalog sidecars, and MCPTape v0.7 12-rule MCP firewall.','21 款本地优先开源产品（15 个 MCP 服务、191 个全标注工具）：CutStudio v1.1 WebGPU + WebCodecs 双轨声画 4K 浏览器非编、DubForge v0.2 回环本地配音工作站、OrbitReel v0.2 音频卡点 3D 发布台、HotClip v0.44 多机位自动导播、BeatDeck v0.2.1 12 模板卡点动效、CullDesk v0.6 RAW 预览与多图库旁车与 MCPTape v0.7 12 规则安全防火墙。');
  const body = `<section class="hero">
    <div>
      <h1>${a('Local-first 4K NLE, 3D launch, dubbing & multi-cam studios.','浏览器 4K 非编、3D 发布会、<br>本地配音与多机位导播。')}</h1>
      <p>${a('Launch four zero-upload flagship studios right in the browser — CutStudio v1.1 WebGPU WGSL + sound-on WebCodecs NLE, DubForge v0.2 voice-cloning & loopback dubbing studio, OrbitReel v0.2 Audio Beat-Sync 3D camera studio, and HotClip v0.44 GCC-PHAT Multi-Cam Auto-Director — backed by 21 open-source products, 15 MCP servers (191/191 annotated tools) and zero cloud uploads.','免安装直开四大旗舰零上传工作室 —— CutStudio v1.1 WebGPU WGSL + 双轨有声 WebCodecs 4K 非编、DubForge v0.2 本地声纹参考与回环配音工作站、OrbitReel v0.2 音频卡点 3D 运镜发布台、HotClip v0.44 GCC-PHAT 多机位自动导播 —— 覆盖 21 款开源产品、15 个 MCP 服务（191/191 全标注工具），全程零云端上传。')}</p>
      <div class="hero-actions">
        <a class="button" href="${zh ? origin + '/cutstudio/zh/' : cutstudioLive}">${a('CutStudio v1.1 WebGPU NLE','CutStudio v1.1 浏览器非编')} ${icon}</a>
        <a class="button outline" href="${zh ? origin + '/dubforge/zh/' : dubforgeLive}">${a('DubForge v0.2 Dubbing Studio','DubForge v0.2 本地配音')} ${icon}</a>
        <a class="button outline" href="${zh ? origin + '/orbitreel/zh/' : orbitreelLive}">${a('OrbitReel v0.2 3D Studio','OrbitReel v0.2 3D 发布台')} ${icon}</a>
        <a class="button outline" href="${zh ? multicamLiveZh : multicamLive}">${a('HotClip v0.44 Multi-Cam','HotClip v0.44 多机位导播')} ${icon}</a>
      </div>
    </div>
    ${featureDemo(zh)}
  </section>
  ${proofSection({ origin, zh, local, icon })}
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
    const desktop = p.brew === 'cask';
    const intro = desktop ? a('1. Try it in 15 seconds, no install','1. 免安装，在浏览器试 15 秒') : a('Try the sample','先用示例试一次');
    const dest = live(p,zh);
    const how = p.slug === 'ai-short-drama-skill'
      ? a('Run from the tagged repository root with Python 3.10 or later. Rendering also requires FFmpeg and ffprobe.','在对应版本的仓库根目录运行，需 Python 3.10 或更高版本。渲染粗剪还需 FFmpeg 和 ffprobe。')
      : p.slug === 'muxgate'
        ? a('Install with the project tap and start a local dry run.','通过项目的 Homebrew 仓库安装，再启动本地演示。')
        : a('Use the pinned release with Node.js '+(p.node||'20+')+'. Review the source and digest before running.','使用 Node.js '+(p.node||'20+')+' 运行指定版本，请先核对来源和摘要。');
    const sampleLink = {
      taskproof: [origin+'/taskproof/embed.html#'+a('en','zh'),a('Try the payment exercise','打开支付实训卡片')],
      hotclip: [zh ? multicamLiveZh : multicamLive,a('Open the Multi-Cam Studio Playground','打开零上传多机位导播演练台')],
      'ai-short-drama-skill': [animaticURL(zh),a('Open the interactive animatic lab','打开动态分镜故事板实验室')],
      clipforge: [coffee,a('Play the four-shot coffee example','播放咖啡四镜样片')],
      cutbridge: [inspectorURL(zh),a('Multi-track Timeline Patch v1 & C2PA playground','多轨时间线补丁与 C2PA 血统演练台')],
      cutstudio: [zh ? origin+'/cutstudio/zh/' : cutstudioLive,a('Open CutStudio v1.1 WebGPU NLE','打开 CutStudio v1.1 WebGPU 浏览器非编')],
      dubforge: [zh ? origin+'/dubforge/zh/' : dubforgeLive,a('Open DubForge v0.2 Dubbing Review Studio','打开 DubForge v0.2 分屏配音审片台')],
      orbitreel: [zh ? origin+'/orbitreel/zh/' : orbitreelLive,a('Open OrbitReel v0.2 Beat-Sync 3D Studio','打开 OrbitReel v0.2 音频卡点 3D 工作台')],
      beatdeck: [zh ? origin+'/beatdeck/zh/' : beatdeckLive,a('Open the BeatDeck 12-template motion studio','打开 BeatDeck 12 模板音频卡点工作台')],
      mcptape: [leaderboardURL(zh),a('Open the 25-entry SkillGate Security Leaderboard','打开 25 条实测 SkillGate 安全公开榜')],
      revcut: [origin+'/revcut/dub-review-demo.html?lang='+a('en','zh')+'#dub-fit',a('Try dub-fit & CutBridge Timeline Patch export','试听多语拟合与 CutBridge 补丁导出')],
      uiproof: [origin+'/uiproof/assets/vitals-report.html',a('Open the 128 KB report','打开 128 KB 轻量报告')],
      cleanscan: [origin+'/cleanscan/?mode=composer',a('Open the worksheet composer','打开错题排版')],
      fapiaodesk: [repo(p)+'/tree/'+p.version+'/tests/fixtures/travel',a('Get the four travel fixtures','下载四份出行样例')],
    }[p.slug];
    const [primaryURL, primaryText] = p.slug === 'uiproof' ? sampleLink : [dest,heading(p,zh)];
    const facts = `<dl class="facts">
          <div><dt>${a('Input','输入')}</dt><dd>${esc(copy.input)}</dd></div>
          <div><dt>${a('Output','输出')}</dt><dd>${esc(copy.output)}</dd></div>
          <div><dt>${a('Limits','使用边界')}</dt><dd>${esc(copy.limits)}</dd></div>
        </dl>`;
    const page = `<article class="reading">
      <a class="back" href="${local('/',zh)}#${p.tier}">‹ ${a(...groups[p.tier])}</a>
      <header class="intro"><span class="product">${p.name}</span>
        <h1>${esc(copy.title)}</h1><p>${esc(copy.summary)}</p>${desktop?'':`
        <div class="hero-actions"><a class="button" href="${primaryURL}">${primaryText} ${icon}</a><a class="button outline" href="${repo(p)}">GitHub ${icon}</a></div>`}
      </header>
      <section class="read-section"><h2>${esc(intro)}</h2>
        <p>${esc(copy.try)}</p>
        ${p.slug === 'cutbridge' ? `<div class="receipt-links">
          <a class="inline" href="${sampleLink[0]}">${sampleLink[1]} ${icon}</a>
          <a class="inline" href="${otioURL(zh)}">${a('13 ASWF OTIO samples','13 个 ASWF OTIO 样本')} ${icon}</a>
          <a class="inline" href="${origin}/cutbridge/conformance-matrix.html?lang=${a('en','zh')}">${a('88-case matrix','88 例兼容矩阵')} ${icon}</a>
          <a class="inline" href="${origin}/cutbridge/sync-report.html">${a('Audio sync report','音画同步报告')} ${icon}</a>
          <a class="inline" href="${origin}/cutbridge/demo-diff.html?lang=${a('en','zh')}">${a('Timeline diff','时间线差异')} ${icon}</a>
        </div>` : p.slug === 'ai-short-drama-skill' ? `<div class="receipt-links">
          <a class="inline" href="${sampleLink[0]}">${sampleLink[1]} ${icon}</a>
          <a class="inline" href="${origin}/ai-short-drama-skill/continuity-lab.html?lang=${a('en','zh')}">${a('Two-episode continuity lab','两集连续性穿帮靶场')} ${icon}</a>
        </div>` : p.slug === 'revcut' ? `<div class="receipt-links">
          <a class="inline" href="${sampleLink[0]}">${sampleLink[1]} ${icon}</a>
          <a class="inline" href="${origin}/revcut/dub-review-demo.html?lang=${a('en','zh')}">${a('Three-language M&E review demo','三语配音与闪避混音演示')} ${icon}</a>
        </div>` : p.slug === 'mcptape' ? `<div class="receipt-links">
          <a class="inline" href="${leaderboardURL(zh)}">${a('SkillGate Public Security Leaderboard','SkillGate 开源技能安全体检公开榜')} ${icon}</a>
          <a class="inline" href="${skillAuditURL(zh)}">${a('Zero-upload SkillGate audit playground','SkillGate 零上传安全审计台')} ${icon}</a>
        </div>` : p.slug === 'uiproof' ? `<a class="inline" href="${dest}">${heading(p,zh)} ${icon}</a>` :
          sampleLink ? `<a class="${desktop ? 'button try-link' : 'inline'}" href="${sampleLink[0]}">${sampleLink[1]} ${icon}</a>`:''}

        ${desktop?'':facts}
      </section>
      ${desktop ? `<section class="read-section" id="local">
        <h2>${a('2. Work locally with the CLI','2. 用本地 CLI 处理素材')}</h2>
        ${localVideo(p,zh)}
        ${facts}
      </section>
      ${agentSetup(p,zh)}
      <section class="read-section"><h2>${a('Downloads and checksums','下载与校验')}</h2>
        <p><a class="inline" href="${dest}">${heading(p,zh)} ${icon}</a> · <a class="inline" href="${repo(p)}">GitHub ${icon}</a></p>
        <p>${a('Verify the source, SHA-256 and publisher before installing. Stop if your system blocks the app.', '安装前核对来源、SHA-256 和发行者。遇到系统拦截请停止安装。')}</p>
        <details><summary>${a('Installation options','安装选项')}</summary>` : `<section class="read-section"><h2>${a('Run locally','本机运行')}</h2>
        <p>${esc(how)}</p>${p.slug==='ai-short-drama-skill' ? dramakeChecks(p,zh) : ''}
        ${code(command(p, !zh && p.slug==='subhunter' ? 'demo cn --lang en' : p.action),zh,'first-run')}`}
        ${p.slug==='cutbridge' ? `<p>${a('The example writes two clips and two titles to handoff.fcpxml. Now check its source files. The bundled example lacks the recording, so the next command should report missing media and exit 1. Only check paths from trusted projects.', '转换后可在 handoff.fcpxml 里看到两段画面和两条字幕。内置样例没有附原片，下面的命令应报告缺片并返回 1。请只对可信工程检查本机路径。')}</p>
        ${code(command(p,'inspect --example hotclip --to manifest --check-media --fail-on-red --json'),zh,'media-check')}
        <p>${a('Apply reversible non-destructive Timeline Patch v1 edits (with lossless inversePatch undo) or verify ClipForge, NodeReel and C2PA provenance manifests with red/amber/green compliance verdicts.', '使用 cutbridge patch 执行可逆非破坏性 Timeline Patch v1 编辑并生成无损撤销补丁，或用 cutbridge verify-provenance 跨格式验真 ClipForge/NodeReel/C2PA 镜头血统与商用许可合规。')}</p>
        ${code(command(p,'patch input.otio --patch edit.patch.json --to otio --out patched.otio --inverse-out undo.patch.json')+'\n'+command(p,'verify-provenance input.otio --provenance provenance.json --fail-on-red --json'),zh,'patch-provenance-run')}
        <p>${a('Use explicit opt-in repair flags (flatten nests, split overlapping caption lanes, fix A/V sync, disambiguate relinks) while leaving default conversions unchanged.', '需要修补嵌套、重叠字幕轨、音画偏移或回链冲突时，可显式启用 cutbridge repair 开关；默认转换语义保持不变。')}</p>
        ${code(command(p,'repair input.xml --to otio --all-safe --out repaired.otio --report-json repair-report.json'),zh,'repair-run')}
        <p>${a('Exit code 0 means the matrix finished. Check summary.fail for failed cases. These tests run the converters only. Verify the results in your editor.', '退出码 0 表示矩阵执行完毕。请查看 summary.fail 中的失败数，再到目标剪辑软件里验证实际效果。')}</p>
        ${code(command(p,'conformance run --json'),zh,'matrix-run')}
        `:''}${p.slug==='cutstudio' ? `<p>${a('Launch the local RFC-6455 Live AI MCP Bridge & WebGPU 4K sound-on NLE studio, inspect GPU looks & dual-track avc1/mp4a WebCodecs profiles, or start the 14-tool annotated MCP server.', '启动本地 RFC-6455 实时 AI MCP 桥接与 WebGPU 4K 有声浏览器非编、查看内置电影 LUT 与双轨 avc1/mp4a WebCodecs 编码配置，或接入 14 个全标注 MCP 工具。')}</p>
        ${code(command(p,'studio --port 4310')+'\n'+command(p,'looks --json')+'\n'+command(p,'webcodecs-profile --preset 4k-uhd --json')+'\n'+command(p,'mcp'),zh,'cutstudio-run')}
        `:''}${p.slug==='dubforge' ? `<p>${a('Launch the loopback dubforge studio local visual workstation (127.0.0.1 + Bearer token + HTTP 206 streaming), inspect FFmpeg filters & 3-tier hardware capabilities, run the 12-second dual-speaker comparison demo, or start the 10-tool annotated MCP server.', '启动仅监听 127.0.0.1 的本地可视化配音工作站（dubforge studio）、查看本地 FFmpeg 滤镜与三档硬件能力、零密钥运行 12 秒双人端到端分屏配音演示，或启动 10 项全标注 MCP 服务。')}</p>
        ${code(command(p,'studio --port 4320')+'\n'+command(p,'engines --json')+'\n'+command(p,'demo --to zh --out ./dub-demo')+'\n'+command(p,'mcp'),zh,'dubforge-run')}
        `:''}${p.slug==='orbitreel' ? `<p>${a('Launch the loopback orbitreel studio local 3D render server, detect audio beats (analyze-beats), render a sound-on Keynote Pulse 3D MP4 or transparent VP9 Alpha WebM, or start the 11-tool annotated MCP server.', '启动本地回环 3D 渲染工作站（orbitreel studio）、检测音频节拍（analyze-beats）、渲染带 48kHz 立体声配乐的 3D MP4 或真透明 VP9 Alpha WebM，或启动 11 项全标注 MCP 服务。')}</p>
        ${code(command(p,'studio --port 4330')+'\n'+command(p,'analyze-beats --style keynote-pulse --json')+'\n'+command(p,'demo')+'\n'+command(p,'render --preset mobile-app-launch --device iphone-pro --format alpha-webm --out launch.webm')+'\n'+command(p,'mcp'),zh,'orbitreel-run')}
        `:''}${p.slug==='culldesk' ? `<p>${a('Scan a folder of JPEG/HEIC or camera RAW files (.ARW/.CR2/.CR3/.NEF/.RAF/.DNG/.ORF/.RW2/.PEF) and export 1:1 matched Lightroom Classic (.xmp), Darktable (.xmp) or Capture One (.cos) sidecars.', '扫描本地照片或相机 RAW 文件夹（.ARW/.CR2/.CR3/.NEF/.RAF/.DNG/.ORF/.RW2/.PEF），一键导出 1:1 同名匹配的 Lightroom Classic（.xmp）、Darktable（.xmp）或 Capture One（.cos）旁车文件。')}</p>
        ${code(command(p,'scan ./sample-trip --sidecar-format darktable --sidecar-dir ./darktable-xmp')+'\n'+command(p,'scan ./sample-trip --sidecar-format captureone --sidecar-dir ./captureone-cos'),zh,'culldesk-sidecars')}
        `:''}${p.slug==='beatdeck' ? `<p>${a('Import SRT/WebVTT/HotClip captions into beat-snapped multi-scene recipes, render 4K60 MP4 / Apple ProRes 4444 / VP9 Alpha WebM via FFmpeg, or start the 10-tool annotated MCP server.', '导入 SRT/WebVTT/HotClip 字幕生成强拍多场景配方、用本机 FFmpeg 渲染 4K60 MP4 / Apple ProRes 4444 / VP9 透明 WebM，或启动 10 项全标注 MCP 服务。')}</p>
        ${code(command(p,'from-captions captions.srt --audio beat.wav --out recipe.json')+'\n'+command(p,'render --recipe recipe.json --preset 4k60 --out launch-4k60.mp4')+'\n'+command(p,'render --recipe recipe.json --preset prores4444 --out overlay.mov')+'\n'+command(p,'mcp'),zh,'beatdeck-run')}
        `:''}${p.slug==='mcptape' ? `<p>${a('Scaffold one of 5 production security policies (guard-init), enforce all 12 rules at runtime with SHA-256 Rug-Pull schema locking (mcptape guard), audit skills with SARIF 2.1.0 & idempotent GitHub PR comments (pr-comment), and generate SkillGate SVG badges.', '用 guard-init 一键生成 5 套生产安全策略，用 mcptape guard 运行时强制执行 12 条规则（含防工具投毒与 SHA-256 Rug-Pull 锁），并用 audit-skill / pr-comment / badge 产出 SARIF 2.1.0、GitHub PR 评论与零外链 SVG 徽章。')}</p>
        ${code(command(p,'guard-init --preset zero-trust-untrusted --out guard-policy.json')+'\n'+command(p,'guard --policy guard-policy.json --report guard-summary.json -- npx -y @example/mcp')+'\n'+command(p,'audit-skill ./my-skill --format sarif --pr-comment pr-comment.md --fail-on high')+'\n'+command(p,'pr-comment ./guard-summary.json --out comment.md'),zh,'skillgate-run')}
        `:''}${p.slug==='revcut' ? `<p>${a('Evaluate multilingual dub slot ratios (green/amber/red), render pitch-preserving atempo (−16 LUFS) aligned stems without speeding red overruns (>1.25x), and compile green/amber fits deterministically into standard CutBridge Timeline Patch v1 JSON (revcut patch).', '用 revcut fit 按绿/黄/红分级评估多语配音槽位并可选 --apply 执行无变调 atempo 与两遍 −16 LUFS 对齐，再用 revcut patch 将绿黄拟合槽位确定性编译为标准 CutBridge Timeline Patch v1 JSON（红牌句隔离在 needsScriptTrim）。')}</p>
        ${code(command(p,'fit --plan revcut-quickstart/plan.json --lang en --report fit-report.json')+'\n'+command(p,'patch --fit-report fit-report.json --lang en --out dub-fit.timeline-patch.v1.json'),zh,'fit-run')}
        `:''}${p.slug==='screenforge' ? `<p>${a('Configure Smart Click Spotlight vignettes, macOS/browser/9:16 phone bezels, velocity 3D tilt and allowlisted keystroke HUD badges via CLI or MCP, and export CutStudio V2 track bundles (cutstudio.overlay.v1).', '通过 CLI 或 MCP 配置点击聚光灯暗角、macOS/浏览器/手机边框、速度联动 3D 倾斜与白名单快捷键 HUD，并一键导出 CutStudio V2 叠加轨包（cutstudio.overlay.v1）。')}</p>
        ${code(command(p,'present walkthrough.sforge.json --bezel macos-window --spotlight on --spotlight-strength 0.65 --tilt-3d on --keystroke-hud on')+'\n'+command(p,'export-cutstudio walkthrough.sforge.json --out overlay.cutstudio.json'),zh,'present-run')}
        `:''}${p.slug==='nodereel' ? `<p>${a('Trace cascading DAG lineage into C2PA 2.1 compliant nodereel.provenance.v1 bundles (with --include-provenance for .nodereel.zip and verify tamper checks), route 2027-01 models with full licenseTier badges (Lightricks LTX-2.5 Fast/Pro & ComfyUI ltx-2.5-multi-shot-av preset, HappyWan 45s, Seedance 2.6, MAGI-2.5, Muse Video 2), block retired Sora calls locally and run SQLite CAS sweeps.', '支持 DAG 反向级联 C2PA 2.1 血统导出与防篡改验真（nodereel provenance / verify，并可随 --include-provenance 嵌入 .nodereel.zip），全目录补齐 licenseTier 并新增 Lightricks LTX-2.5 Fast/Pro 与 ComfyUI ltx-2.5-multi-shot-av 本地预设，兼容 SQLite CAS 多维扫参与火焰图。')}</p>
        ${code(command(p,'provenance ai-short-drama --dry-run --out provenance.json')+'\n'+command(p,'provenance verify provenance.json --workflow ai-short-drama')+'\n'+command(p,'pack export local-delivery --include-provenance --out local-delivery.nodereel.zip'),zh,'sweep-pack-run')}
        `:''}${p.slug==='muxgate' ? `<p>${a('Inspect all 47 models in the 2027-01 catalog with license_tier (commercial-api / open-weights-apache2 / open-weights-community / local-demo) and active/legacy/deprecated lifecycle status — including Lightricks ltx-2.5-fast, ltx-2.5-pro and local $0.00 comfyui/ltx-2.5 alongside Alibaba HappyWan 45s, Seedance 2.6, MAGI-2.5/2 and Muse Video 2 — plus Sora deprecation migration warnings.', '用 muxgate catalog 查询 2027-01 47 模型目录及其 license_tier 四档商用许可与生命周期状态（新增 Lightricks ltx-2.5-fast、ltx-2.5-pro 与本地免费 comfyui/ltx-2.5，含阿里 HappyWan 45s、Seedance 2.6、MAGI-2.5/2、Muse Video 2 等），支持按许可分层过滤并透出 sora-2 停服迁移提示。')}</p>
        ${code('muxgate catalog --modality video --license-tier commercial-api\nmuxgate estimate --model ltx-2.5-fast --duration 20 --resolution 1440p --audio\nmuxgate estimate --model sora-2',zh,'catalog-run')}
        `:''}${p.brew === 'formula' && p.slug !== 'muxgate' ? code('brew install xixihhhh/tap/'+p.slug,zh,'brew-run'):''}
        ${p.brew === 'cask' ? code('brew install --cask xixihhhh/tap/'+p.slug,zh,'cask-run'):''}
        ${['clipforge','muxgate'].includes(p.slug) ? code('docker pull '+(p.slug==='clipforge' ? '--platform linux/amd64 ' : '')+'ghcr.io/xixihhhh/'+p.slug+':'+p.version.slice(1),zh,'docker-pull') : ''}
        ${p.scoop ? code('scoop bucket add xixihhhh https://github.com/xixihhhh/scoop-bucket\nscoop install xixihhhh/'+p.slug,zh,'scoop-run'):''}
        ${desktop?'</details>\n        ':''}<p><a class="inline" href="${release(p)}">${p.name} · ${chips} ${icon}</a></p>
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
const llms=['# xixihhhh Studio','','> Open-source tools for local video delivery. Check each project’s release and execution limits.','','## Browser examples',''];
for (const { name, links } of browserExamples(origin, false)) {
  for (const [url, label] of links) {
    const parsed = new URL(url);
    assert.ok(project(parsed.pathname.split('/')[1]).pages.includes(parsed.pathname), 'Demo missing from sitemap: ' + parsed.pathname);
    llms.push('- ['+name+' · '+label+']('+origin+parsed.pathname+parsed.hash+')');
  }
}
llms.push('- [Pier Seven · 60-second edit and replay kit]('+origin+'/'+deliverySlug+'/) · [中文]('+origin+'/zh/'+deliverySlug+'/)', '', '## Reproducible examples','');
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
