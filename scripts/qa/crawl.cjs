// 전 페이지 자동 점검: 오류·실패 요청·깨진 링크/앵커·가로 넘침·잘린 내용·겹친 글자·작은 글씨·낮은 대비·빈 구역·본문 속 깨진 표기
require('fs').mkdirSync(process.env.QA_OUT || require('path').join(__dirname, '../../.qa-out'), { recursive: true });
// usage: node crawl.cjs [--only substr] [--vp pc,phone] [--out file.jsonl] [--par N]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../../public/learn');
const BASE = process.env.QA_BASE || 'http://127.0.0.1:8765/';
const OUTDIR = process.env.QA_OUT || path.join(__dirname, '../../.qa-out');
const CDN = path.join(OUTDIR, 'cdn/node_modules');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const only = arg('--only', ''), OUT = arg('--out', path.join(OUTDIR, 'crawl.jsonl')), PAR = +arg('--par', 5);
const VPS = { pc: { w: 1280, h: 900 }, phone: { w: 390, h: 844 }, tab: { w: 820, h: 1100 } };
const vps = arg('--vp', 'pc,phone').split(',');

function walk(d) { let o = []; for (const f of fs.readdirSync(d)) { if (f === 'node_modules') continue; const p = path.join(d, f); const s = fs.statSync(p); if (s.isDirectory()) o = o.concat(walk(p)); else if (f.endsWith('.html')) o.push(path.relative(ROOT, p)); } return o; }
let pages = walk(ROOT).sort();
if (only) pages = pages.filter(p => only.split(',').some(k => p.includes(k)));
const listF = arg('--list', ''); if (listF) { const want = new Set(fs.readFileSync(listF, 'utf8').split('\n').filter(Boolean)); pages = pages.filter(p => want.has(p)); }

const mime = (f) => f.endsWith('.css') ? 'text/css' : /\.m?js$/.test(f) ? 'application/javascript' : f.endsWith('.woff2') ? 'font/woff2' : f.endsWith('.woff') ? 'font/woff' : f.endsWith('.ttf') ? 'font/ttf' : 'application/octet-stream';
async function routes(ctx) {
  const serve = (r, f) => fs.existsSync(f) && fs.statSync(f).isFile() ? r.fulfill({ status: 200, contentType: mime(f), headers: { 'Access-Control-Allow-Origin': '*' }, body: fs.readFileSync(f) }) : r.fulfill({ status: 404, body: '' });
  await ctx.route('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/**', r => serve(r, path.join(CDN, 'three/build', new URL(r.request().url()).pathname.split('/').pop())));
  await ctx.route('https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/**', r => serve(r, path.join(CDN, 'katex/dist', new URL(r.request().url()).pathname.replace('/npm/katex@0.16.11/dist/', ''))));
  await ctx.route('https://cdn.jsdelivr.net/npm/mathjax@3/**', r => serve(r, path.join(CDN, 'mathjax', new URL(r.request().url()).pathname.replace('/npm/mathjax@3/', ''))));
  await ctx.route(/cloudflareinsights\.com|ads-partners\.coupang\.com|translate\.google\.com|googletagmanager|google-analytics/, r => r.fulfill({ status: 200, contentType: 'application/javascript', body: '' }));
}

function analyze() {
  const W = innerWidth, de = document.documentElement, out = {};
  const vis = (el) => { try { return el.checkVisibility({ opacityProperty: true, visibilityProperty: true }); } catch (e) { return true; } };
  const name = (el) => { let s = el.tagName.toLowerCase(); if (el.id) s += '#' + el.id; const c = (el.getAttribute('class') || '').trim().split(/\s+/).filter(Boolean).slice(0, 3).join('.'); if (c) s += '.' + c; return s; };
  const pathOf = (el) => { const a = []; for (let n = el, i = 0; n && n !== document.body && i < 3; n = n.parentElement, i++) a.unshift(name(n)); return a.join(' > '); };
  out.title = document.title; out.lang = de.lang || ''; out.vpMeta = !!document.querySelector('meta[name=viewport]');
  out.textLen = (document.body.innerText || '').length;
  out.over = de.scrollWidth - W; out.docH = de.scrollHeight;
  const SKIP = 'script,style,noscript,template,mjx-assistive-mml,.katex-mathml,annotation,svg title,svg desc,[hidden],.sr-only,.visually-hidden';
  // 1) 화면 밖으로 삐져나온 요소(가로 스크롤 원인)
  const wide = [];
  if (out.over > 2) {
    for (const el of document.body.querySelectorAll('*')) {
      const r = el.getBoundingClientRect(); if (!(r.width > 0 && r.right > W + 2 && r.left < W)) continue;
      let p = el.parentElement, sc = false; while (p && p !== document.body) { const cs = getComputedStyle(p); if (/(auto|scroll|hidden|clip)/.test(cs.overflowX)) { sc = true; break; } p = p.parentElement; }
      if (!sc && getComputedStyle(el).position !== 'fixed') { wide.push(pathOf(el) + ' +' + Math.round(r.right - W)); if (wide.length >= 6) break; }
    }
  }
  out.wide = wide;
  // 2) 잘린 내용: overflow hidden/clip 인데 내용이 더 큼
  const clipX = [], clipY = [];
  for (const el of document.body.querySelectorAll('*')) {
    if (el.closest('svg,mjx-container,.katex') || el.tagName === 'CANVAS') continue;
    const cs = getComputedStyle(el); if (cs.display === 'none' || cs.display === 'inline') continue;
    if (el.clientWidth < 4 || el.clientHeight < 4) continue;
    if (/(hidden|clip)/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 3 && vis(el)) {
      const ell = cs.textOverflow === 'ellipsis';
      // 실제로 잘린 자식이 보이는 글·그림인지
      const r = el.getBoundingClientRect(); let hit = null;
      for (const ch of el.querySelectorAll('*')) { const cr = ch.getBoundingClientRect(); if (cr.width > 0 && cr.height > 0 && cr.right > r.right + 3 && cr.left < r.right && vis(ch) && (ch.children.length === 0 || /^(IMG|SVG|CANVAS|TABLE|PRE|VIDEO|IFRAME)$/i.test(ch.tagName))) { hit = ch; break; } }
      if ((hit || ell) && clipX.length < 8) clipX.push({ el: pathOf(el), by: el.scrollWidth - el.clientWidth, ell, child: hit ? name(hit) + ':' + (hit.textContent || '').trim().slice(0, 30) : '' });
    }
    if (/(hidden|clip)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 3 && vis(el) && el !== document.body && el !== de) {
      if (cs.webkitLineClamp && cs.webkitLineClamp !== 'none') continue;
      const r = el.getBoundingClientRect(); let hit = null;
      for (const ch of el.querySelectorAll('*')) { const cr = ch.getBoundingClientRect(); if (cr.width > 0 && cr.height > 0 && cr.bottom > r.bottom + 3 && cr.top < r.bottom && vis(ch) && ch.children.length === 0 && (ch.textContent || '').trim()) { hit = ch; break; } }
      if (hit && clipY.length < 8) clipY.push({ el: pathOf(el), by: el.scrollHeight - el.clientHeight, child: name(hit) + ':' + (hit.textContent || '').trim().slice(0, 30) });
    }
  }
  out.clipX = clipX; out.clipY = clipY;
  // 3) 글자 줄 상자 모으기(겹침·작은 글씨·대비·본문 표기)
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const items = []; const arts = []; let small = 0; const smallEx = []; let lowC = 0; const lowEx = [];
  const ART = [
    ['undefined', /\bundefined\b/], ['NaN', /\bNaN\b/], ['[object', /\[object \w+\]/], ['null', /(^|[\s:(=])null($|[\s,.)])/], ['${', /\$\{[^}]{0,40}\}/], ['{{', /\{\{|\}\}/], ['U+FFFD', /�/],
    ['latex', /\\(frac|times|cdot|sqrt|left|right|begin|end|alpha|beta|gamma|theta|sum|int|lim|infty|leq|geq|neq|approx|rightarrow|text|mathrm|mathbf|quad|dfrac|overline|vec|hat|bar|pm|div)\b/],
    ['$math$', /(^|[^\\$\w])\$[^$\s][^$\n]{0,80}[^$\s\\]\$(?![\d,])/], ['md**', /\*\*[^*\n]{1,80}\*\*/], ['md#', /(^|\n)#{1,4} \S/], ['md```', /```/], ['md[]()', /\[[^\]\n]{1,60}\]\((https?:|\.{0,2}\/|#)[^)\n]*\)/],
    ['entity', /&(amp|lt|gt|quot|nbsp|apos|#\d{2,5}|#x[0-9a-f]{2,5});/i], ['tag', /<\/?(b|i|strong|em|span|div|p|br|sub|sup|li|ul|ol|h[1-6]|a|table|tr|td|img)(\s[^<>]*)?\/?>/i],
    ['placeholder', /TODO|FIXME|TBD\b|lorem ipsum|placeholder|coming soon|준비 ?중입니다|내용 ?없음|작성 ?예정|추후 ?(추가|작성|보완)/i],
  ];
  const lum = (c) => { const m = c.match(/[\d.]+/g); if (!m) return null; const [r, g, b] = m.slice(0, 3).map(v => { v = +v / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return { l: 0.2126 * r + 0.7152 * g + 0.0722 * b, a: m.length > 3 ? +m[3] : 1 }; };
  const bgOf = (el) => { for (let n = el; n; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.backgroundImage && cs.backgroundImage !== 'none') return null; const L = lum(cs.backgroundColor); if (L && L.a > 0.9) return L.l; if (L && L.a > 0.05) return null; } return 1; };
  let node; const rng = document.createRange(); let nText = 0;
  while ((node = tw.nextNode())) {
    const t = node.nodeValue; if (!t || !t.trim()) continue;
    const el = node.parentElement; if (!el || el.closest(SKIP)) continue;
    if (!vis(el)) continue;
    nText++;
    // 본문 표기
    if (!el.closest('code,pre,kbd,samp,textarea,.code,.codeblock,[class*=code]')) {
      for (const [k, re] of ART) { const m = t.match(re); if (m && arts.length < 40) { const i = m.index || 0; arts.push({ k, s: t.slice(Math.max(0, i - 30), i + 70).replace(/\s+/g, ' '), el: pathOf(el) }); } }
    }
    rng.selectNodeContents(node); const rects = rng.getClientRects(); if (!rects.length) continue;
    if ([...rects].every(r => r.right < 0 || r.left > W + 4)) continue;   // 화면 밖에 접어 둔 메뉴 등
    const cs = getComputedStyle(el), fs_ = parseFloat(cs.fontSize);
    const inSvg = !!el.closest('svg');
    let fixed = false; for (let n = el; n && n !== document.body; n = n.parentElement) { const c2 = getComputedStyle(n); if (c2.position === 'fixed' || c2.position === 'sticky' || c2.transformStyle === 'preserve-3d' || c2.backfaceVisibility === 'hidden') { fixed = true; break; } }
    if (t.trim().length >= 6 && !inSvg) {
      if (fs_ < 11.5) { small++; if (smallEx.length < 4) smallEx.push(fs_ + 'px ' + pathOf(el) + ': ' + t.trim().slice(0, 24)); }
      const fg = lum(cs.color), bg = bgOf(el);
      if (fg && bg != null && fg.a > 0.9) { const a = Math.max(fg.l, bg) + 0.05, b = Math.min(fg.l, bg) + 0.05, cr = a / b; if (cr < 3) { lowC++; if (lowEx.length < 4) lowEx.push(cr.toFixed(2) + ' ' + cs.color + ' ' + pathOf(el) + ': ' + t.trim().slice(0, 24)); } }
    }
    if (fixed) continue;
    for (const r of rects) { if (r.width < 3 || r.height < 3) continue; if (items.length < 6000) items.push({ el, x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height, t: t.trim().slice(0, 20), svg: inSvg }); }
  }
  out.nText = nText; out.arts = arts; out.small = small; out.smallEx = smallEx; out.lowC = lowC; out.lowEx = lowEx;
  // 겹친 글자: 서로 다른 요소의 글자 줄 상자가 많이 겹침
  const grid = new Map(), CELL = 160, ov = []; const seen = new Set();
  items.forEach((it, i) => { for (let gx = Math.floor(it.x / CELL); gx <= Math.floor((it.x + it.w) / CELL); gx++) for (let gy = Math.floor(it.y / CELL); gy <= Math.floor((it.y + it.h) / CELL); gy++) { const k = gx + ':' + gy; (grid.get(k) || grid.set(k, []).get(k)).push(i); } });
  for (const list of grid.values()) {
    if (list.length > 400) continue;
    for (let a = 0; a < list.length; a++) for (let b = a + 1; b < list.length; b++) {
      const A = items[list[a]], B = items[list[b]]; if (A.el === B.el) continue;
      const ix = Math.min(A.x + A.w, B.x + B.w) - Math.max(A.x, B.x), iy = Math.min(A.y + A.h, B.y + B.h) - Math.max(A.y, B.y);
      if (ix < 3 || iy < 3) continue; const area = ix * iy, sm = Math.min(A.w * A.h, B.w * B.h); if (area < 0.3 * sm || area < 24) continue;
      if (A.el.contains(B.el) || B.el.contains(A.el)) continue;
      const key = list[a] + '-' + list[b]; if (seen.has(key)) continue; seen.add(key);
      if (ov.length < 10) ov.push({ a: pathOf(A.el) + ':' + A.t, b: pathOf(B.el) + ':' + B.t, at: Math.round(A.x) + ',' + Math.round(A.y), svg: A.svg || B.svg });
    }
  }
  out.overlap = ov; out.overlapN = seen.size;
  // 4) 빈 제목·내용 없는 구역
  const empties = [];
  for (const h of document.body.querySelectorAll('h1,h2,h3,h4,h5,summary')) {
    if (!vis(h)) continue;
    if (!(h.textContent || '').trim() && !h.querySelector('img,svg')) { empties.push('빈 제목 ' + pathOf(h)); continue; }
    if (h.tagName === 'SUMMARY') continue;
    const lv = +h.tagName[1]; let n = h.nextElementSibling; while (n && (!vis(n) || /^(SCRIPT|STYLE|BR|HR)$/.test(n.tagName))) n = n.nextElementSibling;
    const par = h.parentElement, lastInPar = !n;
    if (n && /^H[1-6]$/.test(n.tagName) && +n.tagName[1] <= lv) empties.push('내용 없는 제목 "' + h.textContent.trim().slice(0, 30) + '" ' + pathOf(h));
    else if (lastInPar && par && par.children.length === 1 && !/^(HEADER|A|BUTTON|LABEL|SUMMARY|LI|TD|TH|FIGCAPTION|NAV|ASIDE)$/.test(par.tagName) && !par.closest('a,button,header,nav,aside,summary') && par.tagName !== 'BODY' && (par.textContent || '').trim() === h.textContent.trim()) {
      let pn = par.nextElementSibling; while (pn && !vis(pn)) pn = pn.nextElementSibling;
      if (!pn && par.parentElement && /^(SECTION|MAIN|ARTICLE)$/.test(par.parentElement.tagName)) empties.push('제목만 있는 상자 "' + h.textContent.trim().slice(0, 30) + '" ' + pathOf(h));
    }
    if (empties.length >= 10) break;
  }
  for (const el of document.body.querySelectorAll('ul,ol,table,tbody,select')) { if (vis(el) && !el.children.length && empties.length < 14) empties.push('빈 ' + el.tagName.toLowerCase() + ' ' + pathOf(el)); }
  for (const el of document.body.querySelectorAll('[data-figure],#nm-game-host,#nm-quiz-host,#practice-root,[data-mount],canvas,iframe')) {
    if (el.tagName === 'CANVAS') { const r = el.getBoundingClientRect(); if (vis(el) && (r.width < 8 || r.height < 8) && empties.length < 14) empties.push('크기 0 canvas ' + pathOf(el)); continue; }
    if (el.tagName === 'IFRAME') { if (!el.getAttribute('src') && !el.getAttribute('srcdoc') && empties.length < 14) empties.push('src 없는 iframe ' + pathOf(el)); continue; }
    if (vis(el) && !el.children.length && !(el.textContent || '').trim() && empties.length < 14) empties.push('비어 있는 자리 ' + pathOf(el));
  }
  out.empties = empties;
  // 5) 겹친 id, 그림
  const ids = {}; for (const el of document.querySelectorAll('[id]')) ids[el.id] = (ids[el.id] || 0) + 1;
  out.dupIds = Object.entries(ids).filter(([k, v]) => v > 1 && k).map(([k, v]) => k + '×' + v).slice(0, 10);
  out.badImgs = [...document.images].filter(i => i.complete && i.naturalWidth === 0 && i.getAttribute('src')).map(i => i.getAttribute('src').slice(-70)).slice(0, 8);
  out.noAlt = [...document.images].filter(i => !i.hasAttribute('alt')).length;
  out.imgs = document.images.length;
  out.links = [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href'));
  out.badAnchors = [...new Set(out.links.filter(h => h.startsWith('#') && h.length > 1).filter(h => { try { return !document.getElementById(decodeURIComponent(h.slice(1))) && !document.getElementsByName(decodeURIComponent(h.slice(1))).length; } catch (e) { return true; } }))].slice(0, 10);
  out.loading = /불러오는 중|로딩 ?중|Loading\.\.\./.test(document.body.innerText || '');
  out.h1 = document.querySelectorAll('h1').length;
  return out;
}

(async () => {
  const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const fd = fs.openSync(OUT, 'w');
  const idCache = {};
  const idsOf = (file) => { if (!(file in idCache)) { try { const s = fs.readFileSync(file, 'utf8'); idCache[file] = new Set([...s.matchAll(/\s(?:id|name)\s*=\s*["']([^"']+)["']/g)].map(m => m[1])); } catch (e) { idCache[file] = null; } } return idCache[file]; };
  for (const vn of vps) {
    const vp = VPS[vn];
    const ctx = await br.newContext({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 1, isMobile: vn === 'phone', hasTouch: vn === 'phone' });
    await routes(ctx);
    let idx = 0, done = 0;
    const worker = async () => {
      while (idx < pages.length) {
        const rel = pages[idx++];
        const pg = await ctx.newPage(); const errs = [], bad = [];
        pg.on('console', m => { if (m.type() === 'error') { const t = m.text(); if (!/Failed to load resource/.test(t)) errs.push(t.slice(0, 240)); } });
        pg.on('pageerror', e => errs.push('PAGEERROR ' + String(e).slice(0, 240)));
        pg.on('response', r => { const u = r.url(); if (r.status() >= 400 && !/\/api\//.test(u)) bad.push(r.status() + ' ' + u.replace(BASE, '/').slice(0, 160)); });
        pg.on('requestfailed', r => { const u = r.url(); if (!/\/api\/|fonts\.gstatic|fonts\.googleapis/.test(u)) bad.push('FAIL ' + u.replace(BASE, '/').slice(0, 160) + ' ' + ((r.failure() || {}).errorText || '')); });
        pg.on('dialog', d => d.dismiss().catch(() => {}));
        const rec = { vp: vn, rel };
        try {
          await pg.goto(BASE + rel, { waitUntil: 'load', timeout: 45000 });
          await pg.waitForTimeout(/practice|motion|daily|quiz/.test(rel) ? 2200 : 1100);
          await pg.evaluate(() => { document.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager'; }); });
          await pg.waitForFunction(() => [...document.images].every(i => i.complete), null, { timeout: 12000 }).catch(() => { rec.imgTimeout = 1; });
          Object.assign(rec, await pg.evaluate(analyze));
          // 링크 점검(파일·다른 쪽 앵커)
          const dead = [], deadA = [];
          for (const h of new Set(rec.links || [])) {
            if (!h || /^(https?:|mailto:|javascript:|tel:|data:|#|\/api\/)/.test(h)) continue;
            const [p0, hash] = h.split('#'); const clean = p0.split('?')[0]; if (!clean) continue;
            let t = clean.startsWith('/') ? path.join(ROOT, clean) : path.join(ROOT, path.dirname(rel), clean);
            if (fs.existsSync(t) && fs.statSync(t).isDirectory()) t = path.join(t, 'index.html');
            if (!fs.existsSync(t)) { dead.push(h); continue; }
            if (hash && t.endsWith('.html')) { const ids = idsOf(t); let hh = hash; try { hh = decodeURIComponent(hash); } catch (e) {} if (ids && !ids.has(hh) && !/^(exam|part|topic|wrong|due|q-|sec-|s\d)/.test(hh)) deadA.push(h); }
          }
          rec.dead = dead.slice(0, 12); rec.deadA = deadA.slice(0, 12); rec.ext = [...new Set((rec.links || []).filter(h => /^https?:/.test(h)))].slice(0, 30); delete rec.links;
        } catch (e) { errs.push('EXC ' + String(e).slice(0, 200)); }
        rec.errs = [...new Set(errs)].slice(0, 8); rec.bad = [...new Set(bad)].slice(0, 8);
        fs.writeSync(fd, JSON.stringify(rec) + '\n');
        await pg.close().catch(() => {});
        if (++done % 50 === 0) console.log(vn, done + '/' + pages.length);
      }
    };
    await Promise.all(Array.from({ length: PAR }, worker));
    await ctx.close();
  }
  fs.closeSync(fd); await br.close(); console.log('done', pages.length, 'pages ×', vps.length);
})();
