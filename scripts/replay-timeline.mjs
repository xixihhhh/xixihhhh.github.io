// Run from a checkout of this hub alongside hotclip, cutbridge and clipforge.
// Node 24 or 26, no install step, network requests, media writes or model calls.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registerHooks, stripTypeScriptTypes } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';

const workspace = resolve(process.argv[2] || dirname(fileURLToPath(import.meta.url)) + '/../..');
const folder = slug => resolve(workspace, slug);
const source = (slug, file) => pathToFileURL(resolve(folder(slug), file)).href;
const names = ['hotclip','cutbridge','clipforge'];
const roots = names.map(name => source(name, 'src') + '/');
const isSource = url => roots.some(prefix => url?.startsWith(prefix));
// Read only the pinned Git objects. Local modifications and newer main commits
// must never silently change the measured version or the samples we publish.
const catalog = JSON.parse(readFileSync(new URL('../catalog/sites.json',import.meta.url),'utf8'));
const git = (slug,...args) => execFileSync('git',['-C',folder(slug),...args],{encoding:'utf8',maxBuffer:8*1024*1024});
const revisions = Object.fromEntries(names.map(name => {
  const { revision:commit, version:tag } = catalog.projects.find(p=>p.slug===name);
  assert.match(commit || '',/^[a-f0-9]{40}$/,name+' needs a release commit');
  const resolved = git(name,'rev-parse','--verify',tag+'^{commit}').trim();
  assert.equal(resolved,commit,'Tag mismatch for '+name);
  const {version} = JSON.parse(git(name,'show',commit+':package.json'));
  assert.equal('v'+version,tag,'Unexpected version for '+name);
  return [name,{version,commit,tagVerified:true}];
}));
const contents = new Map();
function readPinned(url) {
  if(!contents.has(url)) {
    const index=roots.findIndex(prefix=>url.startsWith(prefix));
    const slug=names[index];
    const file='src/'+decodeURIComponent(url.slice(roots[index].length));
    contents.set(url,git(slug,'show',revisions[slug].commit+':'+file));
  }
  return contents.get(url);
}
registerHooks({
  resolve(specifier, context, next) {
    // The CI checkout has Git objects only. Resolve entry points without
    // asking Node to stat a working-tree file before the load hook runs.
    if (isSource(specifier) && specifier.endsWith('.ts')) {
      return { url:specifier, format:'module', shortCircuit:true };
    }
    if (isSource(context.parentURL) && specifier.startsWith('.')) {
      const url = new URL(specifier.replace(/\.js$/, '')+'.ts', context.parentURL);
      if (isSource(url.href)) return { url:url.href, format:'module', shortCircuit:true };
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (isSource(url) && url.endsWith('.ts')) {
      return {
        format:'module',
        // Node 26 removed transform mode. These adapters only need type erasure.
        source:stripTypeScriptTypes(readPinned(url), { mode:'strip' }),
        shortCircuit:true,
      };
    }
    return next(url, context);
  },
});

const hot = await import(source('hotclip','src/core/shot-manifest.ts'));
const clip = await import(source('clipforge','src/lib/shot-manifest.ts'));
const adapter = file => import(source('cutbridge','src/adapters/'+file+'.ts'));
const manifest = await adapter('manifest');
const capcut = await adapter('capcut');
const xml = await adapter('fcpxml');
const fidelity = await import(source('cutbridge','src/core/fidelity.ts'));

const sample = hot.buildHotClipShotManifest([{
  id:'jump', sourceUri:'file:///demo.mp4', sourceInSec:10, sourceOutSec:32,
  segments:[{startSec:10,endSec:12},{startSec:30,endSec:32}],
  subtitles:[{startSec:10.5,endSec:11,text:'One'},{startSec:30.5,endSec:31,text:'Two'}],
}],{fps:30,aspectRatio:'9:16'});
const getTimes = item => item.shots.flatMap(s => (s.subtitles||[]).map(c => [c.start_s,c.end_s,c.text]));
const times = getTimes(sample);
const exchanged = JSON.parse(manifest.serializeShotManifest(manifest.parseShotManifest(sample)));
const accepted = clip.parseUnifiedShotManifest(exchanged);
const draft = clip.importManifestToClipForgeShots(accepted);

const example = file => git('cutbridge','show',revisions.cutbridge.commit+':examples/sample-capcut-draft/'+file);
const original = capcut.parseCapCutDraft(example('draft_content.json'),{metaInfo:example('draft_meta_info.json')});
const stats = ir => ({
  tracks:ir.tracks.length,
  clips:ir.tracks.reduce((n,t)=>n+t.clips.length,0),
  effects:ir.tracks.flatMap(t=>t.clips).reduce((n,c)=>n+(c.effects||[]).length,0),
  markers:ir.markers.length,
  assets:ir.assets.length,
});
let ir = original;
const passes = [stats(ir)];
for (let i=0;i<4;i++) {
  const {draftContent,draftMetaInfo} = capcut.serializeCapCutDraft(ir);
  ir = capcut.parseCapCutDraft(draftContent,{metaInfo:draftMetaInfo});
  passes.push(stats(ir));
}
const report = fidelity.auditConversionFidelity(original,'fcpxml');
const marked = fidelity.applyDowngradeMarkers(original,report);
const back = xml.parseFcpxml(xml.serializeFcpxml(marked));
const fields = ['sourceIn','sourceOut','timelineIn','timelineOut'];
const seconds = t => t.value/t.rate;
const diffs = original.tracks.flatMap((track,ti) => track.clips.flatMap((item,i) => {
  const next = back.tracks[ti].clips[i];
  assert.equal(next.name,item.name);
  return fields.map(key => Math.abs(seconds(item[key])-seconds(next[key])));
}));
const result = {
  revisions,
  jump:{ hotclip:times,cutbridge:getTimes(exchanged),clipforge:getTimes(accepted),shots:draft.shots.length,seconds:draft.totalDurationSec },
  capcut:passes,
  fcpxml:{ before:stats(original),after:stats(back),boundaries:diffs.length,maxErrorSeconds:Math.max(...diffs),
    warnings:report.items.filter(i=>i.level!=='green').map(i=>i.message) },
};
console.log(JSON.stringify(result,null,2));
assert.deepEqual(times,[[0.5,1,'One'],[2.5,3,'Two']]);
assert.deepEqual(getTimes(exchanged),times);
assert.deepEqual(getTimes(accepted),times);
assert.equal(draft.shots.length,2);
assert.equal(draft.totalDurationSec,4);
for (const pass of passes.slice(1)) assert.deepEqual(pass,passes[0]);
assert.equal(diffs.length,56);
assert.equal(Math.max(...diffs),0);
