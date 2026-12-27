import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { origin, projects, topics } = JSON.parse(readFileSync(join(root, 'catalog/sites.json'), 'utf8'));
const candidates = new Set();
const htmlFiles = [];
const languages = new Map();
const titles = new Set();
const descriptions = new Set();
const absolute = path => new URL(path, origin).href;

function add(path) {
  assert.match(path, /^\/[a-z0-9./-]*$/);
  assert.equal(new URL(path, origin).origin, origin);
  assert.equal(new URL(path, origin).pathname, path);
  assert.ok(!/(?:404|index)\.html$/.test(path) && !candidates.has(path), path);
  candidates.add(path);
}
function scan(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) scan(path);
    else if (entry.name.endsWith('.html')) htmlFiles.push(path);
  }
}
function inspect(source, path, local) {
  const head = source.split(/<\/head>/i)[0];
  const meta = [...head.matchAll(/<meta\b[^>]*>/gi)].map(m => m[0]);
  const noindex = meta.some(tag =>
    /\bname\s*=\s*["'](?:robots|googlebot|bingbot|baiduspider)["']/i.test(tag) &&
    /\bcontent\s*=\s*["'][^"']*\b(?:noindex|none)\b/i.test(tag));
  if (noindex && local) return;
  assert.ok(!noindex, 'Unexpected noindex ' + path);
  const canonical = [...head.matchAll(/<link\b[^>]*>/gi)]
    .filter(([tag])=>/\brel\s*=\s*["']canonical["']/i.test(tag))
    .map(([tag])=>tag.match(/\bhref\s*=\s*["']([^"']+)/i)?.[1]);
  if (canonical.length || local || languages.has(absolute(path))) {
    assert.deepEqual(canonical, [absolute(path)], 'Wrong canonical ' + path);
  }
  if (local) {
    assert.equal((source.match(/<h1\b/gi) || []).length, 1, path);
    assert.match(source, /<h2\b/i);
    const title = head.match(/<title>([^<>]+)<\/title>/)?.[1];
    const description = head.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title && !titles.has(title), 'Missing or duplicate title ' + path);
    assert.ok(description && !descriptions.has(description), 'Missing or duplicate description ' + path);
    titles.add(title);
    descriptions.add(description);
    const alt = [...head.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
    assert.equal(alt.length, 3, 'Language cluster incomplete ' + path);
    const map = Object.fromEntries(alt.map(([, key, value]) => [key, value]));
    assert.ok([map.en, map['zh-CN']].includes(absolute(path)), 'Missing self link ' + path);
    assert.equal(map['x-default'], map.en);
    languages.set(absolute(path), map);
    const schema = head.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/);
    assert.ok(schema, 'Missing graph ' + path);
    const data = JSON.parse(schema[1]);
    if (path.includes('/tools/')) {
      for (const type of ['SoftwareApplication', 'SoftwareSourceCode']) {
        assert.ok(data['@graph'].some(x => x['@type'] === type), type + ' missing on ' + path);
      }
    }
    add(path);
  }
}

scan(root);
for (const file of htmlFiles) {
  const path = '/' + relative(root, file).replaceAll('\\', '/').replace(/index\.html$/, '');
  inspect(readFileSync(file, 'utf8'), path, true);
}
for (const [url, pair] of languages) {
  for (const peer of [pair.en, pair['zh-CN']]) assert.deepEqual(languages.get(peer), pair, 'Missing return link to ' + url);
}
for (const project of projects) {
  for (const path of project.pages) {
    assert.ok(path.startsWith('/' + project.slug + '/'), path);
    assert.doesNotMatch(path, /\/(?:404|demo-report)\.html$/);
    assert.ok(path.endsWith('/') || path.endsWith('.html'), path);
    add(path);
  }
  for (const locale of ['/', '/zh/']) assert.ok(candidates.has(locale + 'tools/' + project.slug + '/'), project.slug);
}
for (const topic of topics) {
  for (const locale of ['/', '/zh/']) assert.ok(candidates.has(locale + topic + '/'), topic);
}

if (process.argv.includes('--live')) {
  const todo = [...candidates];
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (todo.length) {
      const path = todo.shift();
      let source;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const response = await fetch(absolute(path), { redirect: 'manual', signal: AbortSignal.timeout(20000) });
          assert.equal(response.status, 200, path);
          assert.match(response.headers.get('content-type') || '', /text\/html/);
          assert.doesNotMatch(response.headers.get('x-robots-tag') || '', /noindex/i);
          source = await response.text();
          break;
        } catch (err) {
          if (attempt === 2) throw new Error(path + ' could not be validated', { cause: err });
        }
      }
      inspect(source, path, false);
    }
  }));
}
const urls = [...candidates].sort().map(p => '  <url><loc>' + absolute(p) + '</loc></url>');
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls, '</urlset>', ''
].join('\n');
const output = join(root, 'sitemap.xml');
if (process.argv.includes('--check')) assert.equal(readFileSync(output, 'utf8'), sitemap, 'Run node scripts/build-sitemap.mjs');
else writeFileSync(output, sitemap);
console.log('Validated ' + candidates.size + ' HTML URLs including ' + languages.size + ' localized hub pages.');
