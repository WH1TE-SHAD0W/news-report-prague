// Takes the finished pictures of the drawing for public/stills: the first picture everyone sees, and every beat for a page
// without JavaScript or with reduced motion. Run after a change in components/scene:  node scripts/stills.mjs
// Needs Playwright with a browser on the machine (not a dependency) and python3 with Pillow.
import { execFileSync, execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { createReadStream, existsSync, mkdirSync, rmSync } from 'node:fs';
import { extname, join } from 'node:path';
import { stateAt } from '../components/scene/shots.js';
import { CRASH, HERO, WHATIF } from '../lib/content.ts';

const root = process.cwd(), out = 'public/stills', tmp = join(root, 'public/stills/tmp');
const { chromium } = createRequire(`${execSync('npm root -g').toString().trim()}/`)('playwright');
const TYPES = { '.js': 'text/javascript', '.woff2': 'font/woff2' };
const PAGE = `<!doctype html><style>@font-face{font-family:O;src:url(/node_modules/@fontsource-variable/overpass/files/overpass-latin-wght-normal.woff2);font-weight:100 900}body{margin:0;overflow:hidden;background:#d3dbce}canvas{position:fixed;inset:0;width:100%;height:100%}h1{position:fixed;left:56px;top:44px;margin:0;font:850 92px/.98 O;letter-spacing:-.025em;color:#1c2622}h1 span{display:block}.l{position:fixed;left:0;top:0;padding:7px 10px 4px;background:#f1f4ec;color:#1c2622;font:750 var(--fs)/1.1 O;white-space:nowrap}.l i{position:absolute;top:100%;width:2px;background:#f1f4ec}.l.dark,.l.dark i{background:#1c2622;color:#f1f4ec}.n{background:#d3dbce;font-weight:650}</style><canvas></canvas>
<script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.min.js"}}</script>
<script type="module">import {createWorld} from '/components/scene/world.js';import {stateAt} from '/components/scene/shots.js';
const w=await createWorld(document.querySelector('canvas'));w.resize(innerWidth,innerHeight,devicePixelRatio);
window.shot=(act,u,extra,centre,down=0,names=[],note='')=>{w.resize(innerWidth,innerHeight,devicePixelRatio);const s=stateAt(act,u,innerWidth,innerHeight,extra);if(centre)s.cam={...s.cam,sx:centre===2?s.cam.sx:0,sy:centre===3?s.cam.sy:0};s.cam={...s.cam,sy:s.cam.sy+down};w.render(s);
document.querySelectorAll('.l').forEach((e)=>e.remove());const taken=[];const lamp=act==='whatif'?w.where('signal'):null;
const add=(text,cls)=>{const e=document.createElement('span');e.className='l '+cls;e.textContent=text;document.body.append(e);return e};
if(note){const e=add(note,'n');e.style.transform='translate('+(innerWidth-e.offsetWidth-10)+'px,'+(innerHeight-e.offsetHeight-10)+'px)'}
for(const [at,text,dark] of names){const p=w.where(at);if(!p||p.x<-40||p.x>innerWidth+40||p.y<20||p.y>innerHeight+40)continue;const e=add(text,dark?'dark':''),b=e.offsetWidth,h=e.offsetHeight;let x=Math.min(innerWidth-b-8,Math.max(8,p.x-b/2)),y=Math.max(8,p.y-h-26);
if(lamp&&Math.abs(lamp.y+30-y)<70&&x<lamp.x+40&&x+b>lamp.x-40)x=Math.max(8,lamp.x-46-b);for(const t of taken)if(x<t.x+t.b&&x+b>t.x&&y<t.y+h&&y+h>t.y)y=t.y+h+8;taken.push({x,y,b});e.style.transform='translate('+x+'px,'+y+'px)';const i=document.createElement('i');i.style.left=Math.min(b-8,Math.max(6,p.x-x))+'px';i.style.height=Math.max(0,Math.min(26,p.y-y-h))+'px';e.append(i)}}</script>`;
const server = createServer((q, r) => {
  if (q.url === '/') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end(PAGE); }
  const f = join(root, q.url.split('?')[0]);
  if (!existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' }); createReadStream(f).pipe(r);
}).listen(8812);

const AT = { stopA: 'a', stopB: 'b' }, WORDS = { ...CRASH.labels, ...WHATIF.labels };
const names = (ids) => ids.map((id) => [AT[id] ?? id, WORDS[id], id.startsWith('stop')]);
const WHAT = { 'was-1': ['contact'], 'consent-0': ['person'], 'consent-1': ['stay', 'leave'], 'etcs-0': ['kit', 'kitTrain'], 'etcs-1': ['kitTrain'] };
const shots = [
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((u) => [`crash-${u}`, 'crash', u, {}, names(CRASH.beats.find((b) => b.at === u)?.labels ?? [])]),
  ...[1, 2, 3].map((u) => [`field-${u}`, 'field', u, {}, []]),
  ...['was', 'consent', 'etcs'].flatMap((mode) => [0, 1].map((t) => [`whatif-${mode}-${t}`, 'whatif', 0, { mode, t: t && mode === 'etcs' ? 0.8 : t }, names(WHAT[`${mode}-${t}`] ?? [])])),
  ['end', 'field', 5, {}, []],
];
mkdirSync(tmp, { recursive: true });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const files = [];
for (const [kind, width, height, scale] of [['tall', 390, 500, 2], ['wide', 1440, 810, 1]]) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
  await page.goto('http://localhost:8812/');
  await page.waitForFunction(() => window.shot);
  await page.evaluate((px) => document.documentElement.style.setProperty('--fs', px), kind === 'tall' ? '15.5px' : '24px');
  await page.evaluate(() => document.fonts.load('750 20px O'));
  for (const [name, act, u, extra, labels] of shots) {
    await page.evaluate(([a, b, c, l, n]) => window.shot(a, b, c, innerWidth < innerHeight ? 1 : 2, 0, l, n), [act, u, extra, labels, HERO.note]);
    await page.screenshot({ path: `${tmp}/${name}-${kind}.png` }); files.push([`${name}-${kind}`, 'webp']);
  }
  await page.close();
}
// The first picture, composed as the live page composes it, and the preview for social media
// What the live page shows until the drawing is ready. The drawing fills the height of the screen and shows more to the sides on a wider
// one, so these are wide enough for most screens, and globals.css lays them where the drawing will be. Taken with the camera's axis in the middle.
const waits = [['first', 'crash', 0], ...[1, 2, 3, 4, 5, 6, 7].map((u) => [`wait-crash-${u}`, 'crash', u]), ['wait-whatif-0', 'whatif', 0], ...[1, 2, 3, 5].map((u) => [`wait-field-${u}`, 'field', u])];
for (const [kind, width, height, scale] of [['tall', 633, 844, 2], ['wide', 2250, 900, 1]]) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
  await page.goto('http://localhost:8812/'); await page.waitForFunction(() => window.shot);
  for (const [name, act, u] of waits) {
    if (kind === 'wide') await page.setViewportSize({ width: 20 * Math.round(99 * (1 + 2 * Math.max(act === 'whatif' ? 0.14 : 0, Math.abs(stateAt(act, u, 1440, 900).cam.sx)))), height }); // up to 2.2 : 1, and what it is moved sideways
    await page.evaluate(([a, b]) => window.shot(a, b, {}, 3), [act, u]); await page.screenshot({ path: `${tmp}/${name}-${kind}.png` }); files.push([`${name}-${kind}`, 'webp']);
  }
  await page.close();
}
{ // the moment of contact is laid out like the photograph
  const page = await browser.newPage({ viewport: { width: 1024, height: 768 }, deviceScaleFactor: 2 });
  await page.goto('http://localhost:8812/'); await page.waitForFunction(() => window.shot); await page.evaluate(() => window.shot('crash', 8, {}));
  for (const kind of ['tall', 'wide']) { await page.screenshot({ path: `${tmp}/wait-crash-8-${kind}.png` }); files.push([`wait-crash-8-${kind}`, 'webp']); }
  await page.close();
}
for (const [name, width, height, scale] of [['preview', 1200, 630, 1]]) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
  await page.goto('http://localhost:8812/'); await page.waitForFunction(() => window.shot);
  if (name === 'preview') await page.evaluate(async () => { document.body.insertAdjacentHTML('beforeend', '<h1><span>The signal was red.</span><span>The train left.</span></h1>'); await document.fonts.load('850 92px O'); window.shot('crash', 1, {}, 0, 0.36); });
  else await page.evaluate(() => window.shot('crash', 0, {}));
  await page.screenshot({ path: `${tmp}/${name}.png` }); files.push([name, name === 'preview' ? 'jpg' : 'webp']);
  await page.close();
}
await browser.close(); server.close();
execFileSync('python3', ['-c', `
import sys
from PIL import Image
for a in sys.argv[1:]:
    n, t = a.split(':'); im = Image.open('${tmp}/' + n + '.png').convert('RGB')
    im.save('public/media/preview.jpg', quality=82, optimize=True) if t == 'jpg' else im.save('${out}/' + n + '.webp', quality=66, method=6)
`, ...files.map((f) => f.join(':'))]);
rmSync(tmp, { recursive: true });
console.log(`${files.length} pictures`);
