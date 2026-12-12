// 공통: 로컬 서버 주소, CDN 라우팅(샌드박스에서 막힌 three.js·KaTeX·MathJax 를 npm 사본으로), 브라우저 열기
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../../public/learn');
const BASE = process.env.QA_BASE || 'http://127.0.0.1:8765/';
const OUTDIR = process.env.QA_OUT || path.join(__dirname, '../../.qa-out');
const CDN = path.join(OUTDIR, 'cdn/node_modules');
const VPS = { pc: { w: 1280, h: 900 }, phone: { w: 390, h: 844 }, tab: { w: 820, h: 1100 } };
const mime = (f) => f.endsWith('.css') ? 'text/css' : /\.m?js$/.test(f) ? 'application/javascript' : f.endsWith('.woff2') ? 'font/woff2' : f.endsWith('.woff') ? 'font/woff' : f.endsWith('.ttf') ? 'font/ttf' : 'application/octet-stream';
async function routes(ctx) {
  const serve = (r, f) => fs.existsSync(f) && fs.statSync(f).isFile() ? r.fulfill({ status: 200, contentType: mime(f), headers: { 'Access-Control-Allow-Origin': '*' }, body: fs.readFileSync(f) }) : r.fulfill({ status: 404, body: '' });
  await ctx.route('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/**', r => serve(r, path.join(CDN, 'three/build', new URL(r.request().url()).pathname.split('/').pop())));
  await ctx.route('https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/**', r => serve(r, path.join(CDN, 'katex/dist', new URL(r.request().url()).pathname.replace('/npm/katex@0.16.11/dist/', ''))));
  await ctx.route('https://cdn.jsdelivr.net/npm/mathjax@3/**', r => serve(r, path.join(CDN, 'mathjax', new URL(r.request().url()).pathname.replace('/npm/mathjax@3/', ''))));
  await ctx.route(/cloudflareinsights\.com|ads-partners\.coupang\.com|translate\.google\.com|googletagmanager|google-analytics/, r => r.fulfill({ status: 200, contentType: 'application/javascript', body: '' }));
}
async function open(vpName, opts = {}) {
  const vp = VPS[vpName] || VPS.pc;
  const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await br.newContext({ viewport: { width: opts.w || vp.w, height: opts.h || vp.h }, deviceScaleFactor: opts.dpr || 1, isMobile: vpName === 'phone', hasTouch: vpName === 'phone' });
  await routes(ctx);
  return { br, ctx };
}
function walk(d) { let o = []; for (const f of fs.readdirSync(d)) { if (f === 'node_modules') continue; const p = path.join(d, f); const s = fs.statSync(p); if (s.isDirectory()) o = o.concat(walk(p)); else if (f.endsWith('.html')) o.push(path.relative(ROOT, p)); } return o; }
module.exports = { ROOT, BASE, VPS, routes, open, walk };
