// 글자 대비 점검(배경을 조상까지 알파 합성해 계산): node contrast.cjs [--only substr] [--out file] [--par N] [--min 3.0]
require('fs').mkdirSync(process.env.QA_OUT || require('path').join(__dirname, '../../.qa-out'), { recursive: true });
// 쪽마다 대비 < min 인 (글자색·배경색·요소 경로) 묶음과 예시를 남긴다. 배경 그림(url)이 낀 요소는 건너뛴다. 그라디언트는 색 평균으로 본다.
const { ROOT, BASE, open, walk } = require('./lib.cjs');
const fs = require('fs'), path = require('path');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const only = arg('--only', ''), OUT = arg('--out', path.join(process.env.QA_OUT || path.join(__dirname, '../../.qa-out'), 'contrast.jsonl')), PAR = +arg('--par', 6), MIN = +arg('--min', 3);
function analyze(MIN) {
  const parse = (c) => { const m = (c || '').match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[,\s/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const over = (top, bot) => ({ r: top.r * top.a + bot.r * (1 - top.a), g: top.g * top.a + bot.g * (1 - top.a), b: top.b * top.a + bot.b * (1 - top.a), a: 1 });
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
  const gradAvg = (bi) => { const cs = [...bi.matchAll(/rgba?\([^)]+\)/g)].map(m => parse(m[0])).filter(Boolean); if (!cs.length) return null; const a = cs.reduce((s, c) => s + c.a, 0) / cs.length; if (a === 0) return { r: 0, g: 0, b: 0, a: 0 }; const w = cs.reduce((s, c) => s + c.a, 0); return { r: cs.reduce((s, c) => s + c.r * c.a, 0) / w, g: cs.reduce((s, c) => s + c.g * c.a, 0) / w, b: cs.reduce((s, c) => s + c.b * c.a, 0) / w, a }; };
  const cache = new Map();
  const bgOf = (el) => {   // 요소 뒤에 실제로 보이는 배경색(불투명), 모르면 null
    if (!el) return { r: 255, g: 255, b: 255, a: 1 };
    if (cache.has(el)) return cache.get(el);
    const cs = getComputedStyle(el); let base = bgOf(el.parentElement), res;
    if (base === null) res = null;
    else {
      let layer = parse(cs.backgroundColor) || { r: 0, g: 0, b: 0, a: 0 };
      res = over(layer, base);
      const bi = cs.backgroundImage;
      if (bi && bi !== 'none') { if (/url\(/.test(bi)) res = null; else { const g = gradAvg(bi); if (g) res = over(g, res); } }
      if (res && el.tagName === 'CANVAS' || el.tagName === 'VIDEO' || el.tagName === 'IMG') res = null;
    }
    // 불투명 배경을 가진 절대/고정 위치 요소는 부모와 무관
    cache.set(el, res); return res;
  };
  const vis = (el) => { try { return el.checkVisibility({ opacityProperty: true, visibilityProperty: true }); } catch (e) { return true; } };
  const name = (el) => { let s = el.tagName.toLowerCase(); const c = (el.getAttribute('class') || '').trim().split(/\s+/).filter(Boolean).slice(0, 2).join('.'); if (c) s += '.' + c; return s; };
  const pathOf = (el) => { const a = []; for (let n = el, i = 0; n && n !== document.body && i < 3; n = n.parentElement, i++) a.unshift(name(n)); return a.join(' > '); };
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const groups = new Map(); let node, n = 0;
  const W = innerWidth, rng = document.createRange();
  while ((node = tw.nextNode())) {
    const t = (node.nodeValue || '').trim(); if (t.length < 2) continue;
    const el = node.parentElement; if (!el || el.closest('script,style,noscript,svg,canvas,mjx-assistive-mml,.katex-mathml,select,option') || !vis(el)) continue;
    rng.selectNodeContents(node); const rs = rng.getClientRects(); if (!rs.length || [...rs].every(r => r.right < 0 || r.left > W + 4 || r.width < 2)) continue;
    const cs = getComputedStyle(el); let fg = parse(cs.color); if (!fg) continue;
    if (cs.webkitTextFillColor && cs.webkitTextFillColor !== cs.color) { const f2 = parse(cs.webkitTextFillColor); if (f2) { if (f2.a === 0) continue; fg = f2; } }
    if (cs.backgroundClip === 'text' || cs.webkitBackgroundClip === 'text') continue;
    // 글자 뒤 그림·캔버스 위에 떠 있는 요소(절대 위치)는 조상 배경으로 알 수 없다
    let floating = false; for (let p = el; p && p !== document.body; p = p.parentElement) { const ps = getComputedStyle(p); if ((ps.position === 'absolute' || ps.position === 'fixed') && parse(ps.backgroundColor) && parse(ps.backgroundColor).a < 0.5 && (!ps.backgroundImage || ps.backgroundImage === 'none')) { floating = true; break; } }
    if (floating) continue;
    const bg = bgOf(el); if (!bg) continue;
    let op = 1; for (let p = el; p; p = p.parentElement) op *= +getComputedStyle(p).opacity;
    const col = over({ ...fg, a: fg.a * op }, bg);
    const a = Math.max(lum(col), lum(bg)) + 0.05, b = Math.min(lum(col), lum(bg)) + 0.05, cr = a / b; n++;
    const size = parseFloat(cs.fontSize), bold = +cs.fontWeight >= 700, large = size >= 24 || (size >= 18.66 && bold);
    if (cr >= (large ? Math.min(MIN, 3) : MIN)) continue;
    const rgb = (c) => 'rgb(' + [c.r, c.g, c.b].map(v => Math.round(v)).join(',') + ')';
    const key = rgb(col) + ' on ' + rgb(bg) + ' | ' + pathOf(el).replace(/\d+/g, 'N');
    const g = groups.get(key) || { cr: +cr.toFixed(2), n: 0, chars: 0, size, ex: t.slice(0, 40) }; g.n++; g.chars += t.length; groups.set(key, g);
  }
  return { n, low: [...groups.entries()].map(([k, v]) => ({ k, ...v })).sort((a, b) => b.chars - a.chars).slice(0, 25) };
}
(async () => {
  let pages = walk(ROOT).sort(); if (only) pages = pages.filter(p => only.split(',').some(k => p.includes(k)));
  const { br, ctx } = await open('pc'); const fd = fs.openSync(OUT, 'w'); let idx = 0, done = 0;
  const worker = async () => { while (idx < pages.length) { const rel = pages[idx++]; const pg = await ctx.newPage(); pg.on('dialog', d => d.dismiss().catch(() => {}));
    try { await pg.goto(BASE + rel, { waitUntil: 'load', timeout: 45000 }); await pg.waitForTimeout(/practice|motion|daily|quiz/.test(rel) ? 1800 : 900); const r = await pg.evaluate(analyze, MIN); fs.writeSync(fd, JSON.stringify({ rel, ...r }) + '\n'); }
    catch (e) { fs.writeSync(fd, JSON.stringify({ rel, err: String(e).slice(0, 150) }) + '\n'); }
    await pg.close().catch(() => {}); if (++done % 100 === 0) console.log(done + '/' + pages.length); } };
  await Promise.all(Array.from({ length: PAR }, worker)); fs.closeSync(fd); await br.close(); console.log('done', pages.length);
})();
