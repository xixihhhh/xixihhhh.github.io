// Build both marketplaces from the same release receipts. No network or install step.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = path => JSON.parse(readFileSync(join(root, path), 'utf8'));
const { projects, origin } = read('catalog/sites.json');
const releases = read('catalog/releases.json');
const check = process.argv.includes('--check');
const owner = { name: 'xixihhhh', url: 'https://github.com/xixihhhh' };
const market = 'xixihhhh-studio';
const codex = { name: market, interface: { displayName: 'xixihhhh Studio' }, plugins: [] };
const claude = { name: market, owner, metadata: {
  description: 'Local video production, agent checks and everyday offline tools. Install one tool at a time.',
}, plugins: [] };
const index = [];
const esc = s => JSON.stringify(s);
const sha256 = path => createHash('sha256').update(readFileSync(path)).digest('hex');

function emit(path, data) {
  const file = join(root, path);
  const contents = (typeof data === 'string' ? data.trimEnd() : JSON.stringify(data, null, 2)) + '\n';
  if (check) assert.equal(readFileSync(file, 'utf8'), contents, 'Regenerate ' + path);
  else {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, contents);
  }
}

// A proxy or CLI is not automatically a standalone MCP server.
const npmServers = new Set(['taskproof', 'revcut', 'clipforge', 'hotclip', 'cutbridge',
  'cutstudio', 'dubforge', 'orbitreel', 'beatdeck', 'nodereel', 'screenforge', 'uiproof', 'thumblab']);
const instructions = {
  cutstudio: 'Run inspect_studio_engines first to check installed runtimes and companion video engines. Use list_gpu_looks, validate_shader_pipeline and inspect_webcodecs_profile for WebGPU WGSL color grading, YCbCr chroma key and dual-track avc1 + mp4a AAC-LC WebCodecs ISO-BMFF 4K sound-on MP4 export, apply_live_patch to send loopback-only patches to a running cutstudio studio session, run_director_command for deterministic EN/ZH Timeline Patch v1 edits, undo_last_patch for frame-exact undo, audit_suite_provenance for C2PA 2.1 compliance, and export_nle_bundle for OTIO/FCPXML/Premiere XML/provenance delivery (14 annotated tools).',
  dubforge: 'Use dubforge_list_engines and dubforge_probe_media first to inspect FFmpeg filters, hardware tiers and source EBU R128 loudness. Launch dubforge studio for the loopback 127.0.0.1 visual workstation (Bearer token + HTTP 206 Range streaming), or run dubforge_plan_dub, dubforge_extract_stems (Demucs or built-in Mid-Side M&E), dubforge_extract_voice_refs (−16 LUFS 24kHz mono zero-shot refs for CosyVoice/F5-TTS/Fish-Speech), dubforge_fit_isochronous (8-language tempo guard rails), dubforge_render_dub (−14 LUFS auto-ducked M&E + honest audio-dub-only/MuseTalk/LatentSync/RunPod lip-sync dispatch), dubforge_render_comparison, dubforge_export_bundle (CutBridge/RevCut/CutStudio/C2PA) and dubforge_run_demo (10 annotated tools).',
  orbitreel: 'Use orbitreel_list_devices (5 procedural rigs: macbook-pro, iphone-pro, browser-glass, dual-stage, isometric-deck) and orbitreel_list_presets (8 launch presets) first. Run orbitreel_analyze_beats for pure-TS FFT multi-band BPM/downbeat choreography, orbitreel_create_project, orbitreel_validate_project, orbitreel_add_keyframe and orbitreel_evaluate_camera for beat-synced cubic-bezier & spring camera choreography, orbitreel_render_video or orbitreel_render_demo for sound-on 48kHz stereo Keynote Pulse H.264 MP4 and transparent VP9 Alpha WebM output (or launch loopback orbitreel studio), orbitreel_export_cutstudio for CutStudio/CutBridge/C2PA interop, and orbitreel_inspect_rig_metrics (11 annotated tools).',
  beatdeck: 'Call list_templates to inspect all 12 commercial motion templates, detect_audio_beats to extract local BPM, downbeats and pauses, import_captions_to_recipe to convert SRT/WebVTT/HotClip word-timed JSON into beat-snapped recipes, compose_multi_scene_recipe to chain heterogeneous templates with 6 spring transitions, render_motion_video (1080p30/1080p60/4k60 MP4 or ProRes 4444 MOV) or render_alpha_overlay (true yuva420p VP9 alpha WebM) via local FFmpeg, and inspect_rendered_media (10 annotated tools).',
  taskproof: 'Start with a built-in role, payment or tenant task. Compare the stored result and expected state. Use build --embed for a practice card or --walkthrough for a camera plan. Only run reviewed adapters. Keep unverified cases separate from passes.',
  revcut: 'Compare two edits using cue IDs and source ranges. Preserve original takes, list ambiguous matches and ask a reviewer to confirm changed lines. Never sign a decision for the reviewer. Use plan_isochronous_dub or revcut fit to evaluate dub slot ratios (green/amber/red) with pitch-preserving atempo and two-pass -16 LUFS without speeding red overruns (>1.25x), and export_timeline_patch (revcut patch) to compile green/amber fits into standard CutBridge Timeline Patch v1 JSON while isolating red needs_script_trim cues (5 annotated tools).',
  clipforge: 'Check the local storyboard first. Caption edits leave the original voice and burnt-in text intact. Flag mismatched speech for redubbing. Never confirm a voice check for the reviewer. Use clipforge_export_cutstudio_bundle to export zero-host-path cutstudio.project.v1 bundles, clipforge_apply_timeline_patch for reversible Timeline Patch v1 edits interoperable with CutBridge, clipforge_export_provenance for shot-level C2PA 2.1 provenance bundles, clipforge_run_video_qc for FFmpeg export QC, clipforge_export_nle_package for OTIO/FCPXML/xmeml packages, and preflight 2027-01 providers (LTX-2.5, HappyWan, Seedance 2.6, MAGI-2.5/2, Muse Video 2, Wan 3.0, Veo 3.1, Vidu Q3) in the offline sandbox before live submission (47 annotated tools).',
  hotclip: 'Preview the episode recipe and brand-style.v1 title. Remove private inputs before sharing. For multi-cam podcasts use sync_multicam_angles (GCC-PHAT 2-6 angle auto-sync), plan_multicam_director_cut (Active-Speaker Auto-Director with J-cut pre-roll, crosstalk wide cuts & anti-whiplash guardrails) and export_multicam_timeline (CutStudio/CutBridge ripple edit with 25ms crossfades). Use export_beatdeck_recipe for beat-synced motion recipes, captionsOnly with approved cuts, format_bilingual_subtitles for optical bilingual wrapping, and master_audio_track for two-pass EBU R128 mastering. Remote URL downloads enforce IPv6/IPv4-mapped SSRF validation (20 annotated tools).',
  dramake: 'Use validate_plan with model_shots across 14 active 2027-01 video presets (Lightricks LTX-2.5 Fast 20s/1440p/multi-shot/A2V & LTX-2.5 Pro 10s/DFR, Alibaba HappyWan / Wan 4.0 45s continuous shots & 70 refs, Seedance 2.6/Flash, Sand.ai MAGI-2.5 & MAGI-2, Meta Muse Video 2 native 720p, Wan 3.0, Kling 4.5, MiniMax H3, Veo 3.1 discrete 4/6/8s, Vidu Q3, LTX-2) with license_tier & provenance_disclosure metadata and deprecated Sora API blocking, plus standalone sub-skills dramake-wan3, dramake-magi2 and dramake-muse2. Use build_animatic_preview for zero-CDN playable HTML5 animatic beatboards, optimize_episode_budget (with optional commercial_safe_only=true to restrict routing to commercial-api and open-weights-apache2) for tiered packs to ClipForge/MuxGate/NodeReel, continuity_patch for two-episode conflicts, and render_roughcut with episode_id for dialogues.v1.json.',
  cutbridge: 'Inspect the source and work on a copy. Use preview_timeline_patch and apply_timeline_patch for frame-exact reversible Timeline Patch v1 edits (ripple_delete, split_at, replace_shot, attach_dub_track, apply_qc_fix) with lossless inversePatch undo interoperable with ClipForge, and verify_provenance to cross-check ClipForge, NodeReel and C2PA provenance manifests with red/amber/green compliance verdicts. Use repair_timeline or cutbridge repair with explicit flags (--flatten-nests, --split-caption-lanes, --fix-sync, --disambiguate-relink) while keeping default conversion semantics intact. Use conformance run --json and check summary.fail. Run inspect --check-media --fail-on-red only on trusted inputs. For audio handoffs, run verify-sync with the export and reference tracks.',
  nodereel: 'Validate the graph before running it. Use export_provenance_bundle (or nodereel provenance / verify) to generate and verify C2PA 2.1 compliant DAG cascading provenance bundles (nodereel.provenance.v1) and embed them into .nodereel.zip with export_workflow_pack (includeProvenance: true). Route 2027-01 models with full licenseTier metadata (Lightricks LTX-2.5 Fast/Pro & ComfyUI ltx-2.5-multi-shot-av preset, Alibaba HappyWan 45s/70 refs, Seedance 2.6, MAGI-2.5/2, Muse Video 2, Wan 3.0, Veo 3.1, Vidu Q3, GPT Image 2, DeepSeek-V4-Flash), block deprecated Sora nodes locally, run run_parameter_sweep with SQLite SHA-256 CAS reuse and profile flamegraphs with nodereel profile.',
  screenforge: 'Use an authorized capture. Configure Smart Click Spotlight vignettes, macOS/browser/phone device bezels, velocity-driven 3D tilt and allowlisted keystroke HUD overlays via set_studio_presentation or screenforge present, and export CutStudio V2 track bundles via export_cutstudio_overlay. Preview each mask through the full zoom and trim. Keep the source recording and editable project private (10 annotated tools).',
  muxgate: 'Keep the gateway in dry-run mode. Use list_media_models (with optional license_tier filter: commercial-api / open-weights-apache2 / open-weights-community / local-demo) and estimate_media_cost across the 47-model 2027-01 catalog (Lightricks ltx-2.5-fast, ltx-2.5-pro & local $0.00 comfyui/ltx-2.5, Alibaba HappyWan & HappyWan Prime up to 45s/70 refs, Seedance 2.6, MAGI-2.5/2, Muse Video 2, wan3.0-video, Kling 4.5, MiniMax H3, Vidu Q3, Luma Ray 3, LTX-2) with active/legacy/deprecated metadata and Sora 2026-09-24 shutdown warnings. Reuse the same project and order key for equivalent retries and reconcile unknown outcomes before authorizing another request.',
  mcptape: 'Use mcptape guard-init to scaffold one of 5 production security policies and mcptape guard --policy policy.json -- <upstream-mcp> to enforce all 12 rules at runtime (blocking Tool Poisoning, mid-session Rug-Pull schema mutations via SHA-256 locking, obfuscated payloads, annotations mismatches, path traversal & 128-bit IPv6 SSRF with -32003). Use audit-skill <dir|file> [--baseline lock.json] [--pr-comment out.md] for 12-rule SARIF 2.1.0 audits, pr-comment for idempotent GitHub PR comments, badge for SVG badges and eval-skill for regression checks.',
  uiproof: 'Check authorized pages with synthetic data in an isolated browser. Compare issues across viewports and themes. Keep detailed reports local. Review each screenshot and URL before sharing anything.',
  cleanscan: 'Work on a copy of the page. Compare the original and cleaned worksheet at readable scale. Preserve question text, symbols and diagrams. Flag ambiguous marks before exporting a fresh PDF.',
  subhunter: 'Use a local, redacted statement. Group recurring transactions by merchant, currency and billing interval. Separate likely duplicates and upcoming renewals from confirmed charges. Never cancel or change a subscription.',
  fapiaodesk: 'Review local copies of invoices for unreadable fields, mismatched buyers and duplicates. Keep originals intact. Check the export against the expense policy and ask before sharing any documents.',
  culldesk: 'Extract embedded JPEG previews from .ARW/.CR2/.CR3/.NEF/.RAF/.DNG/.ORF/.RW2/.PEF RAW bursts locally in RAM, group similar images and compare focus and exposure on the same crop. Keep originals untouched and confirm chosen frames before exporting Lightroom Classic .xmp, Darktable .xmp or Capture One .cos sidecars.',
  loopdeck: 'Use an authorized local track. Mark an A/B range, reduce speed and check the loop point before exporting a practice copy. Report estimated tempo and identify which stems are actually available.',
  thumblab: 'Compare candidate covers at small sizes and check platform overlays, crop boundaries and contrast. Treat the scores as layout diagnostics. Actual click-through rates require audience data.',
};

function launch(name, bin, url, client) {
  const prefix = client === 'claude' ? 'CLAUDE_PLUGIN_' : 'PLUGIN_';
  const dir = key => '$' + '{' + prefix + key + '}';
  if (name === 'dramake') return {
    type: 'stdio', command: 'python3', args: ['-I', '-B', dir('ROOT') + '/mcp/dramake_mcp.py'],
  };
  if (name === 'muxgate') return {
    type: 'stdio', command: 'muxgate', args: ['mcp', '--mode', 'dry-run', '--data-dir', dir('DATA') + '/mcp'],
  };
  if (!npmServers.has(name)) return null;
  const args = ['-y', '--package', url, bin];
  if (!bin.endsWith('-mcp')) args.push('mcp');
  if (name === 'nodereel') args.push('--workspace', dir('DATA') + '/workspace');
  return { type: 'stdio', command: 'npx', args, env: {
    npm_config_ignore_scripts: 'true', npm_config_audit: 'false', npm_config_fund: 'false',
  } };
}

for (const p of projects) {
  const name = p.slug === 'ai-short-drama-skill' ? 'dramake' : p.slug;
  assert.match(name, /^[a-z][a-z0-9-]+$/);
  assert.ok(instructions[name] && !index.some(item => item.name === name), name);
  const directory = 'plugins/' + name;
  const prefix = './' + directory;
  const release = releases[p.slug];
  assert.equal(release.tag, p.version);
  assert.equal(release.revision, p.revision);
  assert.match(p.version, /^v\d+\.\d+\.\d+$/);
  const version = p.version.slice(1);
  const repository = owner.url + '/' + p.slug;
  const homepage = origin + '/tools/' + p.slug + '/';
  const category = p.tier === 'engineering' || ['taskproof', 'muxgate'].includes(name) ? 'Developer Tools'
    : p.tier === 'labs' ? 'Productivity' : 'Media';
  const tarball = release.assets.find(a => a.file.endsWith('.tgz'));
  const bin = p.brew === 'cask' ? name + '-mcp' : name;
  let url;
  if (tarball) {
    assert.match(tarball.file, /^[a-z-]+[0-9]+\.[0-9]+\.[0-9]+\.tgz$/);
    assert.match(tarball.sha256, /^[a-f0-9]{64}$/);
    url = repository + '/releases/download/' + p.version + '/' + tarball.file;
  }
  if (npmServers.has(name)) assert.ok(url && tarball.file.startsWith(bin + '-'), name);
  const server = launch(name, bin, url, 'portable');
  const requirements = name === 'dramake' ? 'Python 3.10+. FFmpeg and ffprobe are needed for media checks.'
    : name === 'hotclip' ? 'Node.js 20+ and npm. Keep ffprobe and FFmpeg with libx264 and the subtitles filter on PATH. Check hotclip-mcp --doctor before rendering. The first download needs a network connection.'
    : name === 'clipforge' ? 'Node.js 20+ and npm. First download requires a network connection. Video tasks need a running ClipForge instance at http://localhost:3000 or CLIPFORGE_BASE_URL.'
    : name === 'muxgate' ? 'Install MuxGate ' + p.version + ' on PATH using the Studio tap or Scoop bucket. MCP starts in dry-run mode.'
    : 'Node.js ' + (p.node || '20+') + ' and npm. The first download requires a network connection.';
  const iconPath = join(root, directory, '.claude-plugin/icon.png');
  assert.ok(existsSync(iconPath), 'Missing 512x512 plugin icon for ' + name);
  const iconBytes = readFileSync(iconPath);
  assert.equal(iconBytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'Invalid PNG icon for ' + name);
  assert.equal(iconBytes.readUInt32BE(16), 512, 'Icon width must be 512 for ' + name);
  assert.equal(iconBytes.readUInt32BE(20), 512, 'Icon height must be 512 for ' + name);
  const meta = { name, version, description: p.en.summary, author: owner, homepage, repository, license: p.license, icon: './.claude-plugin/icon.png' };
  const ui = { displayName: p.name, shortDescription: p.en.title, longDescription: p.en.summary,
    developerName: owner.name, category, websiteURL: homepage };
  const content = (file, value) => emit(directory + '/' + file, value);
  const licenseText = readFileSync(join(root, directory, 'LICENSE'), 'utf8');
  assert.ok(licenseText.includes(p.license === 'MIT' ? 'MIT' : 'GNU AFFERO GENERAL PUBLIC LICENSE'));
  if (name === 'dramake') {
    const sources = read(directory + '/sources.json');
    assert.equal(sources.revision, p.revision, 'Refresh the Dramake runtime snapshot');
    const examples = ['continuity-bible', 'continuity-conflicts', 'model-shots']
      .map(name => 'skills/dramake/assets/examples/' + name + '.json');
    for (const file of [...examples, 'skills/dramake/scripts/continuity_bible.py', 'mcp/dramake_mcp.py',
      'skills/dramake/scripts/validate_plan.py', 'skills/dramake/scripts/model_shots.py',
      'skills/dramake/scripts/animatic_builder.py', 'skills/dramake/scripts/budget_router.py',
      'skills/dramake/assets/templates/storyboard-profiles.json',
      'skills/dramake-magi2/SKILL.md', 'skills/dramake-muse2/SKILL.md', 'skills/dramake-wan3/SKILL.md']) {
      assert.ok(Object.hasOwn(sources.sha256, file), 'Missing source receipt for ' + file);
    }
    for (const [file, digest] of Object.entries(sources.sha256)) {
      assert.ok(examples.includes(file) || (/^(mcp|skills\/dramake\/(assets\/templates|scripts)|skills\/dramake-[a-z0-9-]+)\//.test(file) && !file.includes('..')));
      assert.equal(sha256(join(root, directory, file)), digest, file);
    }
  }
  content('plugin.json', { $schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',
    ...meta, extensions: { 'com.openai': { interface: ui } } });
  content('.claude-plugin/plugin.json', meta);
  content('.codex-plugin/plugin.json', { ...meta, skills: './skills',
    ...(server ? { mcpServers: './mcp.json' } : {}), interface: ui });
  if (server) {
    content('mcp.json', { $schema: 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json',
      mcpServers: { [name]: server } });
    content('.mcp.json', { mcpServers: { [name]: launch(name, bin, url, 'claude') } });
  } else {
    for (const file of ['mcp.json', '.mcp.json']) assert.ok(!existsSync(join(root, directory, file)), name);
  }
  const receipt = '[Release ' + p.version + '](' + repository + '/releases/tag/' + p.version + ') · ' +
    '[Source](' + repository + '/tree/' + p.revision + ') · [License](LICENSE)';
  const checksum = tarball ? '\n\n[' + tarball.file + '](' + url + ') · SHA-256 ' + tarball.sha256 : '';
  const setup = [
    '### Claude Code', '', '~~~text', '/plugin install ' + name + ' --marketplace xixihhhh/xixihhhh.github.io', '~~~',
    '', '### OpenAI Codex', '', '~~~sh', 'codex plugin marketplace add xixihhhh/xixihhhh.github.io',
    'codex plugin add ' + name + '@' + market, '~~~',
  ].join('\n');
  content('README.md', ['# ' + p.name, p.en.summary, p.zh.summary, requirements, p.en.limits,
    (server ? 'Includes a local stdio MCP server configuration. Review the command before enabling it.'
      : 'This plugin provides a skill for the local CLI.'),
    setup, '[Guide](' + homepage + ') · [中文说明](' + origin + '/zh/tools/' + p.slug + '/)', receipt + checksum].join('\n\n'));
  const skill = ['---', 'name: ' + name, 'description: ' + esc('Use ' + p.name + ' to ' +
    p.en.title.charAt(0).toLowerCase() + p.en.title.slice(1) + '. ' + p.zh.title + '。'),
    'metadata:', '  version: ' + version, '---', '', '# ' + p.name, '', instructions[name], '',
    '## Inputs and results', '', p.en.input, '', p.en.output, '', p.en.limits,
    '', '## Local setup', '', requirements];
  if (server) {
    skill.push('', 'Use the ' + name + ' server after checking that the client is connected. Inspect the available tools before calling one.');
  } else {
    assert.ok(tarball);
    const action = p.action;
    skill.push('', 'Check the release hash and run in an empty working directory. Use sample data first.', '',
      '~~~sh', 'npx -y --ignore-scripts --package ' + url + ' ' + bin + ' ' + action, '~~~');
  }
  skill.push('', 'Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.',
    '', '[Guide](' + homepage + ') · [Release and checksums](' + repository + '/releases/tag/' + p.version + ')');
  content('skills/' + name + '/SKILL.md', skill.join('\n'));
  claude.plugins.push({ name, source: prefix, version, description: p.en.summary, category });
  codex.plugins.push({ name, version, source: { source: 'local', path: prefix },
    policy: { installation: 'AVAILABLE', authentication: 'ON_INSTALL' }, category });
  index.push({ name, project: p.slug, version, source: prefix, revision: p.revision,
    mcp: Boolean(server), ...(tarball ? { file: tarball.file, url, sha256: tarball.sha256 } : {}) });
}

assert.deepEqual(readdirSync(join(root, 'plugins')).sort(), index.map(item => item.name).sort());
emit('.claude-plugin/marketplace.json', claude);
emit('.agents/plugins/marketplace.json', codex);
emit('catalog/plugins.json', { name: market, plugins: index });
console.log('Checked ' + index.length + ' plugins, including ' + index.filter(item => item.mcp).length + ' local MCP configurations.');
