import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

export function topicPages({ zh, otioURL, code, project, details, live, repo, esc, release }) {
  const a=(en,cn)=>zh?cn:en;
  const link=(url,title)=>`<a class="inline" href="${esc(url)}">${esc(title)}</a>`;
  const docs=slug=>link(details(project(slug)), project(slug).name);
  const sources=slugs=>slugs.map(id=>{const p=project(id);return link(release(p),p.name+' '+(p.version || ''));}).join(' · ');
  const table=(head, rows)=>`<div class="matrix"><table><thead><tr>${head.map(label=>`<th scope="col">${esc(label)}</th>`).join('')}</tr></thead><tbody>${rows.map(([name,...cells])=>`<tr><th scope="row">${esc(name)}</th>${cells.map(value=>`<td>${esc(value)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const block=(title,body)=>`<section class="read-section"><h2>${esc(title)}</h2>${body}</section>`;
  const screen = project('screenforge');
  const benchmark = readFileSync(new URL('../catalog/timeline-results.json',import.meta.url),'utf8');
  const results = JSON.parse(benchmark);
  {
    assert.deepEqual(Object.keys(results.revisions).sort(), ['clipforge','cutbridge','hotclip']);
    for (const [slug, revision] of Object.entries(results.revisions)) {
      assert.ok(revision.tagVerified, slug+' tag was not verified');
      assert.equal('v'+revision.version,project(slug).version);
      assert.equal(revision.commit, project(slug).revision);
    }
    for (const format of ['hotclip','cutbridge','clipforge']) assert.deepEqual(results.jump[format],[[0.5,1,'One'],[2.5,3,'Two']]);
    assert.equal(results.fcpxml.boundaries,56);
    assert.equal(results.fcpxml.maxErrorSeconds,0);
    assert.equal(results.fcpxml.after.markers,3);
    assert.equal(results.fcpxml.after.effects,0);
    assert.equal(results.capcut.length,5);
    for (const pass of results.capcut) assert.deepEqual(pass,{tracks:5,clips:14,effects:2,markers:1,assets:9});
  }
  const clone = Object.entries(results.revisions).map(([slug, rev])=>
    'git clone --depth 1 --branch v'+rev.version+' https://github.com/xixihhhh/'+slug+'.git'
  ).join('\n');
  const replay = 'node xixihhhh.github.io/scripts/replay-timeline.mjs';
  const frame = 'screenforge init-demo walkthrough.sforge.json\nscreenforge export-fcpxml walkthrough.sforge.json -o walkthrough.fcpxml\nscreenforge export-manifest walkthrough.sforge.json -o walkthrough.shot-manifest.json';
  return [
    {
      path:'alternatives/screen-studio',
      label:a('Recording comparison','录屏工具对比'),
      projects:['screenforge'],
      seoTitle:a('Open-source Screen Studio alternative — ScreenForge','开源 Screen Studio 替代方案 · ScreenForge 录屏与自动缩放'),
      title:a('ScreenForge vs Screen Studio','ScreenForge 与 Screen Studio 怎么选'),
      desc:a('Looking for an open-source Screen Studio alternative? Compare recording, automatic zoom and editable exports. Try a sample before recording your own screen.','需要一款开源录屏工具？对比自动缩放、平台和工程导出能力，先用样例核对工作流程。'),
      body:
        `<div class="hero-actions"><a href="${live(screen)}" class="button">${a('Try ScreenForge','打开 ScreenForge')}</a><a class="button outline" href="https://screen.studio/">Screen Studio</a></div>`+
        block(a('Where they differ','功能与使用条件'),
          table([a('Decision','选择依据'),'ScreenForge','Screen Studio'],[
            [a('Environment','平台'),a('Browser preview and local CLI. Capture depends on browser and OS permissions.','浏览器预览与本机命令行。录屏取决于系统和浏览器权限。'),a('macOS application.','macOS 应用。')],
            [a('Zoom','缩放'),a('Review and edit zoom keyframes in a sample project.','可在示例工程中审阅并调整缩放关键帧。'),a('Automatic cursor zoom and smoothing, per the vendor.','官方介绍包含自动跟随鼠标缩放和指针平滑。')],
            [a('Delivery','交付'),a('WebM preview at 30 fps, up to 1280 px on the long side. Local FFmpeg for MP4. Exchange via FCPXML.','网页预览导出 WebM，30 帧每秒，长边最多 1280 像素。本机 FFmpeg 输出 MP4，可导出 FCPXML。'),a('The vendor documents video recording and editing. No third-party project interchange was tested here.','官方介绍了录制和编辑功能。本次没有验证其第三方工程交换能力。')],
            [a('Price','费用'),a('MIT software. Bring your own machine and dependencies.','MIT 许可，自备设备和运行环境。'),a('Personal plan from US$9/month billed yearly, or US$29 billed monthly.','个人方案年付折合每月 9 美元起，按月订阅为每月 29 美元。')],
          ])+
          `<p>${a('Checked 27 December 2026. Screen Studio information comes from the vendor’s','2026 年 12 月 27 日核对。Screen Studio 信息来自官方')} ${link('https://screen.studio/',a('product page','产品页'))} ${a('and','与')} ${link('https://screen.studio/pricing',a('pricing page','定价页'))}. ${a('No head-to-head speed or quality test was conducted.','未进行两款软件的速度或画质对测。')}</p>`)+
        block(a('Check bezels, 3D tilt, keystroke HUD and encoder','核对工作室边框、3D 倾斜、快捷键 HUD 与编码'),
          `<p>${a('In ScreenForge, choose a macOS window, browser chrome or 9:16 phone bezel with 12 wallpapers, tune velocity-driven 3D tilt and place allowlisted keystroke HUD badges. Import click and shortcut events only from an authorized page, and move source masks before previewing a zoom.', '在 ScreenForge 里选择 macOS 窗口、浏览器 Chrome 或 9:16 手机设备边框与 12 套壁纸，调节随弹簧运镜速度联动的轻 3D 透视倾斜与白名单快捷键 HUD 胶囊。只导入已获授权的页面遥测，并在预览缩放前先调整源画面遮罩。')}</p>
           <p>${a('For local H.264 export, --encoder auto tries compatible hardware and can fall back to software. Check the actual encoder in the JSON receipt. The podcast-16lufs preset targets −16 LUFS. Measure the export before delivery.','本机导出 H.264 时，--encoder auto 会探测硬件支持，必要时回退到软件编码。请在 JSON 回执中核对实际编码器。podcast-16lufs 预设以 −16 LUFS 为目标，交付前再测一遍成片。')}</p>`)+
        block(a('Repeat the sample export','复跑示例工程'),
          `<p>${a('Install the CLI, open an empty directory and create the sample first. These commands write project files to the current folder.','安装命令行工具后，进入空目录创建样例。以下命令将工程文件写入当前目录。')} ${docs('screenforge')}</p>`+
          code('brew install xixihhhh/tap/screenforge\n'+frame,'example-screen')+
          `<p>${a('The demo project lasts 16 seconds. Its FCPXML 1.10 sequence runs at 60 fps. The shot manifest keeps one main shot with three zoom intervals in its ScreenForge metadata. Both files reference sample media, so relink your own recordings before rendering.','示例工程时长 16 秒，FCPXML 1.10 序列每秒 60 帧。镜头清单里是一个主镜头，ScreenForge 元数据记录了 3 段缩放。文件引用的是示例素材，渲染前请重新关联自己的录屏。')}</p>
          <p>${a('The separate browser test used a four-second red-to-blue clip with sound. Chrome produced 120 frames and changed color at frame 60, counting from zero. Keep the originals between sessions. Input tracking is limited to the page and audio capture depends on permissions.','网页预览另用 4 秒带声红蓝样片测试。Chrome 导出 120 帧，按零起算在第 60 帧转为蓝色。跨会话请保留原片，输入事件限于页面内，系统声音取决于授权。')}
          ${sources(['screenforge'])} · ${link(repo(screen)+'/blob/'+screen.version+'/tests/chrome/studio.chrome.ts',a('Test scripts','测试脚本'))}</p>`),
    },
    {
      path:'benchmarks/timeline-fidelity',
      label:a('Reproducible benchmark','可复现实测'),
      projects:['cutbridge','hotclip','clipforge'],
      title:a('What survives a timeline conversion?','转换时间线会丢掉什么？'),
      seoTitle:a('CapCut to FCPXML and jump-cut subtitle fidelity benchmark','剪映转 FCPXML 与跳剪字幕保真度实测'),
      desc:a('Follow two captions through a jump cut and 14 clips through a timeline round trip. Compare retained markers with effects that need manual work.','跟踪两句字幕的跳剪时钟，再用含 14 个片段的工程核对往返转换。分开检查时间边界和需要手工恢复的效果。'),
      body:
        block(a('Two cuts, one output clock','两段跳剪，共用成片时间轴'),
          `<p>${docs('hotclip')} → ${docs('cutbridge')} → ${docs('clipforge')}</p>
          <p>${a('Keep [10,12) and [30,32) seconds of the original. The second piece begins at 2 seconds in the four-second edit. Each interval includes its start and excludes its end.','源片保留 [10,12) 和 [30,32) 秒。成片共 4 秒，第二段从第 2 秒开始。区间包含起点，不含终点。')}</p>`+
          table([a('Stage','步骤'),a('Caption one','字幕一'),a('Caption two','字幕二')],[
            [a('Source','源片'),'10.5–11 s','30.5–31 s'],
            ...['hotclip','cutbridge','clipforge'].map(slug=>[project(slug).name,...results.jump[slug].map(([start,end])=>start+'–'+end+' s')]),
          ])+
          `<p>${a('The script builds a real HotClip manifest, reads and writes it with CutBridge, then parses and imports the result into a ClipForge draft in memory. The draft contains two shots totaling four seconds.','脚本调用 HotClip 生成镜头清单，经过 CutBridge 读取并重新导出，再交给 ClipForge 在内存中解析和生成草稿。草稿含两个镜头，共 4 秒。')}</p>`)+
        block(a('CapCut and FCPXML round trips','剪映与 FCPXML 往返'),
          table([a('Path','路径'),a('Measured result','实测结果'),a('Limit','边界')],[
            [a('CapCut × 4','剪映连续转换 4 轮'),a('5 tracks, 14 clips, 9 assets. Both effects and the original marker remain on each pass.','每轮保留 5 轨、14 片段、9 个素材引用、2 个效果和 1 个原始标记。'),a('Counts on the included plaintext sample.','检查随仓明文样本的数量。')],
            ['CapCut → FCPXML 1.10 → CutBridge',a('56 source and edit boundaries checked. Maximum time difference on this sample is 0 seconds.','核对源片和成片 56 个时间边界，本样本最大时间差为 0 秒。'),a('Two effects become markers. Three markers remain in total.','两个效果转成标记，连同原标记共 3 个。')],
          ])+
          `<p>${a('The Soft Glow Pro filter and Viral Arrow Bounce sticker require manual recreation. This is an adapter test. It does not open Resolve or Final Cut, render footage or measure A/V sync.','Soft Glow Pro 滤镜和 Viral Arrow Bounce 贴纸需要手工重做。本次只测格式转换，未打开达芬奇或 Final Cut，未渲染实际素材，也未测量音画同步。')}</p>`)+
        block(a('Independent OpenTimelineIO read-back','用 OpenTimelineIO 独立读回'),
          `<p>${a('The official Python OpenTimelineIO 0.18.1 reader opened the exported file and counted 24 seconds, 14 clips and 3 markers. This check uses the released CLI and its included project.','用 OpenTimelineIO 0.18.1 官方 Python 读取器打开导出文件，得到 24 秒、14 个片段和 3 个标记。这项检查使用正式命令行发布包和内置样例。')}</p>
          <p>${link(otioURL,a('Compare all 13 ASWF OTIO fixtures','对照 13 个 ASWF OTIO 样本'))} ${a('The benchmark checks tracks, clips and duration. Check media separately before delivery.', '该基准核对轨道、片段和时长。交付前还需单独检查素材。')}</p>
          <p>${a('Download the archive from the verified release and compare its SHA-256 before extracting it in a new directory. Install the reader in a separate Python 3.12 environment.','下载正式发布包并对照 SHA-256，再解压到空目录。请在独立的 Python 3.12 环境安装读取器。')} ${docs('cutbridge')}</p>`+
          code('tar -xzf cutbridge-'+results.revisions.cutbridge.version+'.tgz\nnode package/dist/cli.js convert package/examples/sample-capcut-draft --to otio -o sample.otio --json\nnode package/dist/cli.js convert package/examples/hotclip.shot-manifest.json --to manifest -o roundtrip.shot-manifest.json --json\npython3 -m pip install opentimelineio==0.18.1','otio-export')+
          `<p>${a('Run in the Python interpreter from that same directory.','在同一目录下使用 Python 解释器运行以下代码。')}</p>`+
          code(`import opentimelineio as otio
timeline = otio.adapters.read_from_file("sample.otio")
clips = list(timeline.find_clips())
markers = (list(timeline.tracks.markers)
           + [m for track in timeline.tracks for m in track.markers]
           + [m for clip in clips for m in clip.markers])
print(timeline.duration().to_seconds(), len(clips), len(markers))
assert (timeline.duration().to_seconds(), len(clips), len(markers)) == (24, 14, 3)`, 'otio-read'))+
        block(a('Check a rendered audio track separately','单独核对导出的音轨'),
          `<p>${a('Run the CutBridge fixtures from the extracted directory with FFmpeg and ffprobe. The clean sample passes. The late sample detects an 80 ms delay. Duplicate tracks require review. Each result applies to this synthetic recording.', '在解压目录中使用 FFmpeg 和 ffprobe 运行 CutBridge 样例。正常样本通过，延迟样本检出 80 毫秒偏差，重复音轨需要人工复核。结果只适用于这组合成录音。')}</p>`+
          code('node package/examples/verify-sync/create.mjs sync-demo\nnode package/dist/cli.js verify-sync sync-demo/clean.json --json','verify-sync')+
          `<p>${link(repo(project('cutbridge'))+'/tree/'+project('cutbridge').version+'/examples/verify-sync',a('See all nine cases and exit codes','查看九组样例与退出码'))}</p>`)+
        block(a('Repeat it with Node.js 24 or 26','用 Node.js 24 或 26 复跑'),
          `<p>${a('Download the four repositories into an empty folder with Git. Each source checkout stays beside the hub. Only this step needs a network connection. The check reads the tagged Git objects, so later edits on main cannot change the result.','准备一个空目录，用 Git 下载同级的四个仓库。只有下载步骤需要联网。脚本直接读取标签对应的 Git 对象，主分支后续改动不影响本次结果。')}</p>`+
          code('git clone --depth 1 https://github.com/xixihhhh/xixihhhh.github.io.git\n'+clone,'get-sources')+
          `<p>${a('Disconnect, run the script from that folder and compare the JSON output. The checks fail if a timestamp or retained count changes.','断网后在同一目录运行。对比输出的 JSON，时间戳或应保留的数量发生改变时，脚本会报告失败。')}</p>`+
          code(replay,'run-replay')+
          `<p>${link('/catalog/timeline-results.json',a('Measured JSON','实测 JSON'))} · ${link('https://github.com/xixihhhh/xixihhhh.github.io/blob/main/scripts/replay-timeline.mjs',a('Source code','实测脚本'))}</p>
           <p>${sources(['cutbridge','hotclip','clipforge'])}</p>`),
    },
    {
      path:'workflows/video-pipeline',
      label:a('Offline workflow','离线工作流'),
      projects:['hotclip','cutbridge','clipforge','taskproof','revcut','ai-short-drama-skill','screenforge','nodereel','muxgate'],
      title:a('Check a video edit and an agent task offline','断网复核剪辑与智能体任务'),
      desc:a('Make a local rough cut, check the timing and verify what an agent changed. Use the sample projects before adding private footage or connecting services.','先在本机预剪，再核对时间轴和智能体实际修改的状态。可以从样例开始，无需提供私人素材或接入付费服务。'),
      body:
        block(a('Prepare once while connected','联网时先准备环境'),
          `<p>${a('Install Git, Python 3, FFmpeg and Node.js 24. Use the project tap on supported macOS or Linux hosts. Download the repositories listed in the benchmark and clone Dramake alongside them.','安装 Git、Python 3、FFmpeg 与 Node.js 24。以下安装命令适用于支持 Homebrew 的 macOS 或 Linux。先按实测页准备四个仓库，再把 Dramake 下载到同一父目录。')}</p>
          <p>${link(zh?'/zh/benchmarks/timeline-fidelity/':'/benchmarks/timeline-fidelity/',a('Get the timeline fixtures','准备时间线样本'))}</p>`+
          code('brew install xixihhhh/tap/taskproof xixihhhh/tap/revcut xixihhhh/tap/cutbridge xixihhhh/tap/screenforge\ngit clone --depth 1 --branch '+project('ai-short-drama-skill').version+' https://github.com/xixihhhh/ai-short-drama-skill.git','workflow-prepare'))+
        block(a('Render a local rough cut','先在本地生成粗剪'),
          `<p>${docs('ai-short-drama-skill')} · ${a('Disconnect and run the following commands. Open storyboard.html and compare the rough cut with the supplied edit list.','断网后执行以下命令。打开 storyboard.html，对照剪辑表检查粗剪结果。')}</p>`+
          code('cd ai-short-drama-skill\nbible=skills/dramake/assets/examples/continuity-bible.json\npython3 scripts/validate_plan.py --continuity-bible "$bible" --report-json ../continuity.json --report-markdown ../continuity.md\npython3 scripts/render_roughcut.py --timeline examples/quick-try/edit-timeline.csv --continuity-bible "$bible" --episode-id ep01 --out-dir ../rough-cut\ncd ..','workflow-rough'))+
        block(a('Follow one line through a cut','跨镜台词如何保留身份'),
          `<p>${docs('ai-short-drama-skill')} → ${docs('cutbridge')} → ${docs('revcut')} · ${a('The line ep01.promise crosses the cut at 2.5 seconds. Read both fragments in the edit and find the one complete line in dialogues.v1.json. Use the two translations supplied with this site.','台词 ep01.promise 跨过 2.5 秒的剪点。对照两个镜头里的片段和 dialogues.v1.json 中的完整原句，再导入本站附带的中英文字幕。')}</p>`+
          code('cutbridge convert rough-cut/shot-manifest.json -o recut.shot-manifest.json --dialogues recut.dialogues.v1.json --loss loss.json\nrevcut import --base rough-cut/shot-manifest.json --revised recut.dialogues.v1.json --track en=xixihhhh.github.io/catalog/last-letter.en.srt --track zh=xixihhhh.github.io/catalog/last-letter.zh.srt --subtitles-only --project language-project.json\nrevcut plan --project language-project.json --out language-review.json','workflow-dialogue')+
          `<p>${a('The review contains two original lines in two languages. Check all four entries. Matching IDs do not grant translation or voice approval.','两句原文对应两种语言，复核计划里共有四条记录。ID 一致只能确认台词身份，译文和配音仍需人工审定。')}</p>`)+
        block(a('Verify the cuts and language changes','检查跳剪与多语改版'),
          `<p>${docs('hotclip')} → ${docs('cutbridge')} → ${docs('clipforge')} · ${a('Run the shared jump-cut fixture. Separately, use the RevCut example to see how an edited line changes approval status.','用同一跳剪样本检查字幕。另用 RevCut 自带样本观察台词修改如何影响审批。')}</p>`+
          code(replay+'\nrevcut demo --out localized-demo','workflow-jump')+
          `<p>${docs('revcut')} · ${a('Do not reuse a voice track when its text approval has been revoked.','译文审批失效时，先处理待审台词，再决定是否沿用配音。')}</p>`)+
        block(a('Verify state, then export a walkthrough','复核状态，再导出演示工程'),
          `<p>${docs('taskproof')} · ${a('Compare the stored role with the expected viewer role. The demo includes a deliberately incorrect release. Then use the independent ScreenForge sample to export an editable timeline.','核对重新读取的角色是否为只读成员。演示包含一个故意出错的版本。随后使用独立的 ScreenForge 样例导出可编辑时间线。')}</p>`+
          code('taskproof demo\n'+frame,'workflow-task')+
          `<p>${docs('screenforge')} · ${a('These examples use separate fixtures. The exports are local files, not proof of a rendered delivery.','每一步使用各自的样例。导出的工程文件仍需复核后才能交片。')}</p>`)+
        block(a('When you need a larger run','需要扩大批量时'),
          `<p>${docs('nodereel')} · ${a('Sweep parameter grids with single-execution SQLite SHA-256 CAS reuse, inspect critical-path flamegraphs and package verified .nodereel.zip workflows before scaling local media runs.', '批量出片前可用参数矩阵扫参（公共上游节点仅执行一次并命中 SQLite CAS）、查看关键路径火焰图，并导出带 SHA-256 校验的 .nodereel.zip 便携工作流包。')}</p>
          <p>${docs('muxgate')} · ${a('Use dry-run mode for gateway tests. Enabling a provider can send data off the machine and incur charges.','测试网关时使用 dry-run。接入外部服务可能发送数据并产生费用。')}</p>`),
    },
  ];
}
