// Create the share image with a local Chrome binary. No web fonts or network.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const {projects} = JSON.parse(readFileSync(join(root,'catalog/sites.json'),'utf8'));
const chrome = process.env.CHROME_BIN || (process.platform === 'darwin'
  ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'google-chrome');
const temp = mkdtempSync(join(tmpdir(),'studio-card-'));
const count = tier => projects.filter(p=>p.tier===tier).length;
const content = `<!doctype html><html lang="en"><meta charset="utf-8">
<style>
*{box-sizing:border-box}
body{width:1280px;height:630px;background:#fbfcfe;color:#12213f;margin:0;padding:58px 66px 48px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
header,main,footer,.line,footer div{display:flex;align-items:center}
header{font-size:32px;font-weight:720;letter-spacing:-1.2px;gap:14px}
header img{height:44px}header span{font-weight:500;color:#566782}
main{height:392px;justify-content:space-between}
h1{margin:0;font-size:74px;line-height:1.02;letter-spacing:-2.1px;font-weight:685;max-width:635px}
p{font-size:26px;margin:24px 0 0;color:#3c5480;font-weight:500}
aside{width:472px;padding:30px 31px;background:#152e60;border-radius:18px;color:#fff}
.line{gap:16px;padding:20px 0;font-size:20px;color:#dce7fd}
.line + .line{border-top:1px solid #49608d}
.line b{min-width:126px;font-size:24px;color:#fff;letter-spacing:-.6px}
footer{height:84px;justify-content:space-between;gap:24px;border-top:2px solid #dae2ee;align-items:flex-end}
footer div{gap:13px;font-size:23px;font-weight:560;letter-spacing:-.4px}
strong{color:#2452bd;font-size:39px;letter-spacing:-1.3px}
</style>
<header><img src="${pathToFileURL(join(root,'assets/favicon.svg'))}"><div>xixihhhh <span>Studio</span></div></header>
<main>
<section><h1>Which cut did<br>you approve?</h1><p>Local video delivery tools</p></section>
<aside>
  <div class="line"><b>HotClip</b>Review a caption change</div>
  <div class="line"><b>ClipForge</b>Check the new price</div>
  <div class="line"><b>CutBridge</b>Compare 13 OTIO samples</div>
</aside>
</main>
<footer><div><strong>${count('core')}</strong> Video tools</div><div><strong>${count('engineering')}</strong> Agent checks</div><div><strong>${count('labs')}</strong> Offline utilities</div></footer>
</html>`;
try {
  const html = join(temp,'card.html');
  const output = join(root,'assets/og-image.png');
  writeFileSync(html,content);
  execFileSync(chrome,['--headless=new','--use-mock-keychain','--no-first-run','--no-default-browser-check',
    '--disable-background-networking','--hide-scrollbars','--force-device-scale-factor=1',
    '--window-size=1280,630','--user-data-dir='+join(temp,'profile'),'--screenshot='+output,
    pathToFileURL(html).href], {timeout:30000,stdio:'pipe'});
  const png=readFileSync(output);
  if (png.readUInt32BE(16)!==1280 || png.readUInt32BE(20)!==630) throw new Error('Unexpected OG size');
} finally {
  rmSync(temp,{recursive:true,force:true,maxRetries:3});
}
