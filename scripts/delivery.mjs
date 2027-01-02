import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

export const slug = 'workflows/e2e-delivery';
const media = '/assets/pier-seven/';
const order = ['dramake', 'cutbridge', 'revcut', 'hotclip', 'screenforge'];
const keys = ['ai-short-drama-skill', ...order.slice(1)];
const outputs = ['dialogues.v1.json', 'handoff.json', 'verification.json', 'revision.json', 'pier-seven.mp4'];
const read = file => readFileSync(new URL('..' + file, import.meta.url));
const json = file => JSON.parse(read(media + file));
const hash = data => createHash('sha256').update(data).digest('hex');

export function examples(origin, zh) {
  const a = (en, cn) => zh ? cn : en;
  const url = route => {
    const [path, hash] = route.split('#');
    return origin + '/' + path + '?lang=' + (zh ? 'zh' : 'en') + (hash ? '#' + hash : '');
  };
  return [
    ['CutStudio', [[zh ? 'cutstudio/zh/' : 'cutstudio/', a('v1.1 WebGPU WGSL + sound-on avc1/mp4a WebCodecs 4K NLE, OPFS & Live AI Bridge', 'v1.1 WebGPU WGSL + 双轨有声 WebCodecs 4K 浏览器非编、OPFS 与实时 AI 桥接')]]],
    ['DubForge', [[zh ? 'dubforge/zh/' : 'dubforge/', a('v0.2 Split-Screen Wipe Studio, loopback dubforge studio, 3-stem mixer & voice refs', 'v0.2 分屏卷帘审片台、回环 dubforge studio 工作站、三轨混音与声纹参考')]]],
    ['OrbitReel', [[zh ? 'orbitreel/zh/' : 'orbitreel/', a('v0.2 Audio Beat-Sync 3D launch studio, Keynote Pulse soundtrack & loopback render server', 'v0.2 音频卡点 3D 发布台、内置立体声配乐与回环本地渲染工作站')]]],
    ['HotClip', [
      [zh ? 'hotclip/zh/multicam-studio.html' : 'hotclip/multicam-studio.html', a('v0.44 Multi-Cam Studio: GCC-PHAT auto-sync, Auto-Director & ripple filler cut', 'v0.44 多机位导播演练台：GCC-PHAT 对齐、自动导播与文本联动删词')],
      ['hotclip/review-challenge.html', a('Try an old approval on a corrected cut', '把旧批准用在修正版上')],
    ]],
    ['BeatDeck', [[zh ? 'beatdeck/zh/' : 'beatdeck/', a('v0.2.1 Caption import, multi-scene 6 transitions, 12 templates & browser WebM export', 'v0.2.1 字幕导入卡点、多场景 6 转场、12 套模板与浏览器真 WebM 导出')]]],
    ['CutBridge', [
      ['cutbridge/inspector.html', a('Multi-track Timeline Patch v1 & C2PA provenance playground', '多轨 Timeline Patch v1 与 C2PA 血统演练台')],
      ['cutbridge/otio-benchmark.html', a('13 ASWF samples', '13 个 ASWF 样本')],
      ['cutbridge/conformance-matrix.html', a('88 NLE cases', '88 项兼容测试')],
    ]],
    ['MCPTape', [
      ['mcptape/leaderboard.html', a('v0.7 25-entry SkillGate security leaderboard (12 rules)', 'v0.7 25 条实测 SkillGate 公开榜（12 条安全规则）')],
      ['mcptape/skill-audit.html', a('Zero-upload 12-rule audit (Tool Poisoning, Rug-Pull) & PR comment', '零上传 12 规则审计台（防投毒/Rug-Pull）与 PR 评论导出')],
    ]],
    ['ScreenForge', [['screenforge/redaction-playground.html', a('Smart Click Spotlight, source masks & recorded event inspector', '点击聚光灯、源图层遮罩与记录事件检查')]]],
    ['RevCut', [
      ['revcut/dub-review-demo.html#dub-fit', a('Isochronous dub-fit audition & CutBridge Timeline Patch v1 export', '多语配音时长拟合试听与 CutBridge Timeline Patch v1 导出')],
      ['revcut/dub-review-demo.html', a('Hear the background dip under three voices', '试听三语配音和底轨闪避')],
    ]],
    ['Dramake', [
      ['ai-short-drama-skill/animatic-lab.html', a('Interactive animatic lab (14 2027-01 models, LTX-2.5 & HappyWan)', '动态分镜实验室（2027-01 14 模型，含 LTX-2.5 与 HappyWan）')],
      ['ai-short-drama-skill/continuity-lab.html', a('Find a continuity slip between episodes', '找出两集之间的穿帮镜头')],
    ]],
    ['NodeReel', [['nodereel/preflight-demo.html', a('Preflight ComfyUI LTX-2.5 / LTX-2 and compare runs', '预检 ComfyUI LTX-2.5 / LTX-2，对比两次运行')]]],
    ['MuxGate', [['muxgate/budget-sandbox.html', a('Compare 47 models (LTX-2.5, license_tier), Sora guard & retries', '47 模型比价（LTX-2.5 与许可分层）、Sora 退役提示与熔断')]]],
  ].map(([name, items]) => ({
    name,
    links: items.map(([path, label]) => [
      path.endsWith('/') || path.includes('multicam-studio.html') ? origin + '/' + path : url(path),
      label,
    ]),
  }));
}

export function proofSection({ origin, zh, local, icon }) {
  const a = (en, cn) => zh ? cn : en;
  const rows = examples(origin, zh).map(({name, links}) =>
    `<li data-proof="${name}"><strong>${name}</strong><div>${links.map(([url, label]) =>
      `<a href="${url}">${label} ${icon}</a>`).join('')}</div></li>`).join('');
  return `<section id="proofs" class="proofs" aria-labelledby="proof-title">
    <h2 id="proof-title">${a('Thirteen studios & demos. No installation.', '13 个免安装 Web Studio 与实测')}</h2>
    <p>${a('Launch the four heavyweight zero-upload studios — CutStudio v1.1 WebGPU sound-on NLE, DubForge v0.2, OrbitReel v0.2 Beat-Sync 3D & HotClip v0.44 Multi-Cam — or jump to any step in the one-minute film.',
           '免安装直开四大旗舰零上传工作室 —— CutStudio v1.1 WebGPU 有声非编、DubForge v0.2 本地配音、OrbitReel v0.2 音频卡点 3D 发布台与 HotClip v0.44 多机位导播，或跳到一分钟短片里的任一步。')}</p>
    <div class="proof-layout">
      <ul class="proof-list">${rows}</ul>
      <a class="proof-film" data-proof="Pier Seven" href="${local('/'+slug+'/',zh)}">
        <img src="${media}poster.jpg" width="1280" height="720" alt="" loading="lazy">
        <strong>${a('Pier Seven · Watch all 60 seconds', '《七号码头》· 看 60 秒成片')} ${icon}</strong>
        <span>${a('Follow the same line through five tools and check the files.', '跟着一句台词走过五款工具，逐步核验输出。')}</span>
      </a>
    </div>
  </section>`;
}

function evidence(releases) {
  const bundle = JSON.parse(read('/catalog/delivery.json'));
  const proof = json('receipts.json');
  const report = json('render-check.json');
  assert.deepEqual(Object.keys(proof.tools), order);
  const names = new Set();
  for (const file of bundle.assets) {
    assert.match(file.name, /^[\w.-]+$/);
    assert.ok(!names.has(file.name));
    names.add(file.name);
    const bytes = read(media + file.name);
    assert.equal(bytes.length, file.bytes);
    assert.equal(hash(bytes), file.sha256, file.name);
  }
  for (const name of [...outputs, 'receipts.json', 'render-check.json', 'poster.jpg', 'replay.zip',
    'accepted.json', 'rejected.json', 'blocked.json', 'duck.json', 'edit.sforge.json', 'first.png', 'corrected.png', 'corrected.srt', 'matrix.json', 'pier.fcpxml', 'brand-style.v1.json', 'README.md',
    ...['en','es','zh'].flatMap(lang => [lang+'.vtt',lang+'.m4a'])]) assert.ok(names.has(name),name);
  order.forEach((name,i) => {
    const release = releases[keys[i]];
    const tool = proof.tools[name];
    assert.equal(tool.revision, release.revision);
    assert.equal(tool.tag, release.tag);
    const asset = release.assets.find(f => f.file === tool.url.split('/').at(-1));
    assert.equal(tool.url, `https://github.com/xixihhhh/${keys[i]}/releases/download/${release.tag}/${asset.file}`);
    assert.equal(asset.sha256, tool.sha256);
    const path = i === 2 ? 'delivery/verification.json' : outputs[i];
    assert.equal(proof.outputs[name][path], hash(read(media + outputs[i])));
  });
  assert.equal(report.bytes, read(media + outputs[4]).length);
  assert.ok(report.bytes >= 2000000 && report.bytes <= 5000000);
  assert.equal(report.sha256, proof.outputs.screenforge[outputs[4]]);
  assert.equal(report.frames, report.fps * 60);
  assert.equal(report.source.markedFrames, report.frames);
  assert.equal(report.export.markedFrames, 0);
  assert.equal(json('accepted.json').summary.conflicts, 0);
  assert.equal(json('rejected.json').summary.conflicts, 2);
  const handoff = json('handoff.json');
  assert.equal(handoff.dialogues.cues.length, 10);
  const matrix = json('matrix.json');
  assert.equal('v' + matrix.version, proof.tools.cutbridge.tag);
  assert.equal(matrix.summary.total, 88);
  assert.deepEqual(handoff.matrix, matrix.summary);
  const tracks = json('verification.json').tracks;
  assert.deepEqual(tracks.map(t => t.lang).sort(), ['en','es','zh']);
  assert.ok(tracks.every(t => t.mix.duckDb === -12 && !t.mix.clippedSamples));
  const { first, corrected, rejection } = json('revision.json');
  assert.deepEqual(first.cutLock, corrected.cutLock);
  assert.equal(first.cutLock.frameCount, report.frames);
  assert.deepEqual(first.timing, corrected.timing);
  assert.notEqual(first.deliveryId, corrected.deliveryId);
  assert.match(rejection, /Wrong delivery/);
  return { bundle, report, handoff };
}

export function deliveryPage({ origin, zh, releases, local, project, release, code, profile }) {
  const a = (en, cn) => zh ? cn : en;
  const { bundle, report, handoff } = evidence(releases);
  const record = file => bundle.assets.find(x => x.name === file);
  const size = file => (record(file).bytes / 1e6).toFixed(2) + ' MB';
  const route = '/'+slug+'/';
  const path = local(route,zh);
  const source = media + outputs[4];
  const url = origin + path;
  const title = a('Pier Seven · A 60-second edit in five local tools', '《七号码头》· 五款本地工具交付一部 60 秒短片');
  const description = a('Follow a line across two shots. Hear three dubs, correct a caption without moving the edit and check the masked master. Download each receipt or replay offline.',
    '同一句台词跨过两个镜头，能否完整保留？试听三语配音，查看锁剪点校字和遮罩成片。五步实测回执和离线复跑包均可下载。');
  const intro = a('A courier arrives on Pier Seven. The caption says Four. Follow the correction from the script to the masked master.',
    '信使登上七号码头，字幕却写成了四号。从查剧本到遮住取件码，看看这处错误如何被纠正。');
  const stages = [
    [a('Find two continuity errors', '找出两处穿帮'),
     a('Episode two opens with a red coat and a broken seal. Dramake proposes two field changes. Applying the reviewed patch to a copy restores the yellow coat and sealed letter. Both conflicts clear and all ten lines survive.',
       '第二集开场，雨衣变红，信封被拆。Dramake 给出两处修改建议。在副本上应用已核对的补丁，雨衣恢复黄色，信封恢复密封。复验后冲突归零，10 句台词完整保留。'),
     [['rejected.json',a('Conflicts and patch','冲突与补丁')],['accepted.json',a('Recheck','复验结果')]]],
    [a('Keep a line across the cut', '保留跨镜原句'),
     a(`The line from 18.5 to 23.5 seconds spans the 21-second cut. The manifest keeps both fragments and one whole cue. FCPXML read-back flags ${handoff.conversion.summary.yellow} warnings. Check the media paths before opening the edit. Adapter results for ${handoff.matrix.total} cases include ${handoff.matrix.pass} passes, ${handoff.matrix.degraded} degradations, ${handoff.matrix.rejected} rejected inputs and ${handoff.matrix.fail} failures. Commercial editors were not tested.`,
       `18.5 至 23.5 秒的台词跨过第 21 秒的剪点。镜头清单保留两段显示区间与一条原句。FCPXML 回读有 ${handoff.conversion.summary.yellow} 项黄色提示，交片前请核对媒体路径。格式转换矩阵共 ${handoff.matrix.total} 例，${handoff.matrix.pass} 例通过、${handoff.matrix.degraded} 例降级、${handoff.matrix.rejected} 例拒读、${handoff.matrix.fail} 例失败。未在商业剪辑软件中实机导入。`),
     [['matrix.json',a('Full matrix','完整矩阵')],['pier.fcpxml','FCPXML']]],
    [a('Listen for the waves', '听海浪如何退到人声后面'),
     a('RevCut blocks the sixth Spanish take while it is unconfirmed. After confirmation, the bed drops 12 dB under speech and returns between lines. All three 48 kHz mixes passed sample checks with no clipping.',
       '第 6 句西语配音未确认时，RevCut 拦下导出。确认后，人声响起时海浪声降低 12 dB，句间恢复原音量。三条 48 kHz 混音均通过逐采样核验，没有削波。'),
     [['blocked.json',a('Blocked take','拦截记录')],['duck.json',a('Measured levels','实测电平')]]],
    [a('Fix Four to Seven', '把四号改成七号'),
     a(`Both exports use brand-style.v1. HotClip reuses the first edit with --captions-only. All seven segments, ${report.frames} frame times and the decoded audio match. The old approval is rejected on the corrected edit.`,
       `两版都套用 brand-style.v1。HotClip 用 --captions-only 读取初版剪点，只改错字。7 段剪点、${report.frames} 帧的时间戳和解码后的音频完全一致。修正版拒绝了旧批准。`),
     [['brand-style.v1.json',a('Brand style','品牌样式')],['corrected.srt',a('Corrected captions','修正版字幕')]]],
    [a('Mask before zooming', '先遮挡，再推镜'),
     a(`ScreenForge masks the source before zoom and motion blur. A magenta test patch appears in all ${report.frames} source frames and none of the published frames. This checks the rendered picture only. Keep source files private and review speech and captions separately.`,
       `ScreenForge 在推镜和运动模糊前先遮挡源画面。原片 ${report.frames} 帧均检测到洋红测试色块，网页成片检出 0 帧。遮罩只保护渲染后的画面。请保管好原片，另查音轨和字幕。`),
     [['render-check.json',a('Frame scan','逐帧检查')],['edit.sforge.json',a('Mask project','遮罩工程')]]],
  ];
  const tracks = [['en','English'],['es','Español'],['zh','中文']];
  const listen = `<div class="takes">${tracks.map(([lang,name]) => `<div><span>${name}</span>
    <audio controls preload="none" src="${media}${lang}.m4a" aria-label="${name} · 00:24–00:36"></audio></div>`).join('')}</div>`;
  const compare = `<div class="caption-pair">
    <figure><figcaption>A · 00:03.500</figcaption><img src="${media}first.png" width="1024" height="104" loading="lazy" alt="Pier Four in a yellow coat."></figure>
    <figure><figcaption>A′ · 00:03.500</figcaption><img src="${media}corrected.png" width="1024" height="104" loading="lazy" alt="Pier Seven in a yellow coat."></figure>
  </div>`;
  const time = i => '00:'+String(i*12).padStart(2,'0');
  const chapterButtons = stages.map(([heading],i) =>
    `<a href="#step-${i+1}" data-seek="${i*12}"><time datetime="PT${i*12}S">${time(i)}</time>
      <span><strong>${project(keys[i]).name}</strong>${heading}</span></a>`).join('');
  const rows = stages.map(([heading,body,extras],i) => {
    const p = project(keys[i]);
    const file = outputs[i];
    return `<section class="receipt" id="step-${i+1}">
      <div><a class="inline" href="${release(p)}">${p.name} ${p.version}</a><h3>${heading}</h3></div>
      <div>
        <p>${body}</p>
        ${i===2?listen:i===3?compare:''}
        <div class="receipt-links">
          <a class="inline" href="${media}${file}" download>${file}</a>
          ${extras.map(([name,label])=>`<a class="inline" href="${media}${name}">${label}</a>`).join('')}
        </div>
        <code class="checksum">SHA-256 ${record(file).sha256}</code>
      </div>
    </section>`;
  }).join('');
  const replay = `(
  set -eu
  cd "$(mktemp -d ./pier-seven.XXXXXX)"
  curl -fLsS --retry 3 -o replay.zip ${origin}${media}replay.zip
  echo '${record('replay.zip').sha256}  replay.zip' | shasum -a 256 -c -
  unzip -q replay.zip
  python3.12 replay.py --prepare
  python3.12 replay.py
)`;
  const body = `<article class="delivery">
    <a class="back" href="${local('/',zh)}#proofs">‹ ${a('All thirteen studios & demos','全部 13 个 Web Studio 与实测')}</a>
    <header class="intro">
      <h1>${a('Pier Seven · A 60-second short in five steps','《七号码头》60 秒交片实测')}</h1>
      <p>${intro}</p>
    </header>
    <div class="screening">
      <video id="master" playsinline controls preload="none" width="1280" height="720" aria-label="${title}"
        poster="${media}poster.jpg" src="${source}" data-sha="${report.sha256}">
        ${tracks.map(([lang,name])=>`<track kind="subtitles" srclang="${lang}" label="${name}" src="${media}${lang}.vtt"${zh&&lang==='zh'?' default':''}>`).join('')}
        <a href="${source}">${a('Download MP4','下载 MP4')}</a>
      </video>
      <nav class="chapters" aria-label="${a('Play a chapter','选择片段播放')}">${chapterButtons}</nav>
    </div>
    <div class="film-actions">
      <a class="button" href="${media}replay.zip" download>${a('Download replay kit','下载复跑包')} · ${size('replay.zip')}</a>
      <a class="button outline" href="${source}" download>MP4 · ${size(outputs[4])}</a>
      <button type="button" class="inline" data-copy-btn data-copy-target="replay-command">${a('Copy replay command','复制复跑命令')}</button>
      <a class="inline" href="#replay">${a('Requirements','复跑环境')}</a>
      <button class="inline verify" type="button" hidden id="verify-master">${a('Verify video SHA-256','核验成片 SHA-256')}</button>
      <span id="verify-result" role="status"></span>
    </div>
    <section class="proof-record" id="receipts">
      <div class="receipt-heading"><h2>${a('Five steps, five files','五步交片，逐项核验')}</h2>
        <a class="inline" href="${media}receipts.json">${a('All hashes and tool versions','全部摘要与工具版本')}</a>
      </div>
      ${rows}
    </section>
    <section id="replay" class="read-section">
      <h2>${a('Replay on your machine','在本机复跑')}</h2>
      <p>${a('Use a POSIX shell with Python 3.12, Node.js 24 or 26, npm, curl, shasum, unzip, tar, FFmpeg and ffprobe. FFmpeg needs libx264 and the subtitles filter. This creates a new folder, verifies the kit and downloads the pinned releases.',
        '使用 macOS 或 Linux 终端，准备 Python 3.12、Node.js 24 或 26、npm、curl、shasum、unzip、tar、FFmpeg 和 ffprobe。FFmpeg 需支持 libx264 和字幕滤镜。命令会新建目录，核对复跑包并下载指定版本。')}</p>
      ${code(replay,zh,'replay-command')}
      <p>${a('Once --prepare finishes, disconnect and run the last Python command as often as you like. Every run writes a fresh folder. Compare cue IDs, cuts and rejection results. New review IDs, fonts and encoders can change hashes.',
        '首次准备完成后即可断网。在解压目录重复执行最后一条 Python 命令，每次都会生成新目录。请对比台词编号、剪点和拒收结果。新的审片编号、字体和编码器都可能改变文件摘要。')}</p>
      <p>${a('The illustrations, script, synthetic narration and surf were made for this example. The approval records exercise test cases. They carry no client authorization.',
        '图画、剧本、合成解说和海浪声均为本例自制。批准记录仅用于测试，不代表客户确认。')}
        <a class="inline" href="${media}README.md">${a('Source and reproduction notes','素材与复跑说明')}</a> ·
        <a class="inline" href="https://github.com/xixihhhh/xixihhhh.github.io/tree/main/scripts/pier-seven">${a('Review the scripts','查看复跑脚本')}</a></p>
    </section>
  </article>`;
  const graph = [{
    '@type':'VideoObject', name:title, description, url, contentUrl:origin+source,
    thumbnailUrl:origin+media+'poster.jpg', duration:'PT1M', uploadDate:bundle.uploadDate,
    author:profile, inLanguage:'en', subtitleLanguage:['en','es','zh'],
    hasPart:stages.map(([heading],i)=>({'@type':'Clip',name:heading,startOffset:12*i,endOffset:12*i+12,url:url+'?t='+12*i})),
  }];
  return { path:route, title, description, body, graph, photo:origin+media+'poster.jpg' };
}
