// 화면 찍기: node shots.cjs <쪽 경로(learn 기준)> [--vp pc|phone|tab] [--out 폴더] [--max N] [--from px] [--seg px] [--sel 'css'] [--view sum|full] [--open] [--click 'css'] [--wait ms] [--dark]
//   쪽을 위에서부터 seg(기본: pc 1300 · phone 1700)px 씩 잘라 <out>/<이름>-<vp>-NN.png 로 저장하고 파일 목록을 찍는다.
//   --sel: 그 요소만 찍는다(여러 개면 처음 것, --nth 로 고름). --open: details 를 모두 펼친다. --view: 요약/전체 보기(nm:view) 지정.
//   --click: 찍기 전에 그 요소를 누른다(쉼표로 여러 개, 차례로). --hash '#id': 주소 뒤에 붙인다.
const { BASE, open } = require('./lib.cjs');
const fs = require('fs'), path = require('path');
const a = process.argv.slice(2); const rel = a[0];
const opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? (a[i + 1] === undefined || a[i + 1].startsWith('--') ? true : a[i + 1]) : d; };
(async () => {
  const vp = opt('--vp', 'pc'), out = opt('--out', path.join(process.env.QA_OUT || path.join(__dirname, '../../.qa-out'), 'shots')), max = +opt('--max', 6), from = +opt('--from', 0);
  const seg = +opt('--seg', vp === 'phone' ? 1700 : 1300), sel = opt('--sel', ''), view = opt('--view', ''), nth = +opt('--nth', 0);
  fs.mkdirSync(out, { recursive: true });
  const { br, ctx } = await open(vp);
  if (view) await ctx.addInitScript((v) => { try { localStorage.setItem('nm:view', v); } catch (e) {} }, view);
  const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  pg.on('dialog', d => d.dismiss().catch(() => {}));
  await pg.goto(BASE + rel + (opt('--hash', '') || ''), { waitUntil: 'load', timeout: 60000 });
  await pg.waitForTimeout(+opt('--wait', 1500));
  if (opt('--open', false)) await pg.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; }));
  const clicks = opt('--click', ''); if (clicks && clicks !== true) for (const c of clicks.split(',')) { await pg.click(c.trim(), { timeout: 5000 }).catch(e => errs.push('click ' + c + ': ' + String(e).slice(0, 80))); await pg.waitForTimeout(600); }
  await pg.evaluate(() => document.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager'; }));
  await pg.waitForFunction(() => [...document.images].every(i => i.complete), null, { timeout: 15000 }).catch(() => {});
  const slug = rel.replace(/\.html$/, '').replace(/[\/]/g, '_') + (view ? '-' + view : '');
  const files = [];
  if (sel && sel !== true) {
    const loc = pg.locator(sel).nth(nth); await loc.scrollIntoViewIfNeeded().catch(() => {}); await pg.waitForTimeout(400);
    const f = path.join(out, `${slug}-${vp}-sel${nth}.png`); await loc.screenshot({ path: f }); files.push(f);
  } else {
    const H = await pg.evaluate(() => document.documentElement.scrollHeight), W = pg.viewportSize().width;
    await pg.setViewportSize({ width: W, height: seg });
    await pg.waitForTimeout(300);
    const H2 = await pg.evaluate(() => document.documentElement.scrollHeight);
    for (let i = 0, y = from; i < max && y < H2; i++, y += seg) {
      await pg.evaluate((yy) => window.scrollTo(0, yy), y); await pg.waitForTimeout(350);
      const f = path.join(out, `${slug}-${vp}-${String(i).padStart(2, '0')}.png`); await pg.screenshot({ path: f }); files.push(f);
    }
    console.log('page height', H2, 'px;', 'segments shown from', from, 'step', seg);
  }
  for (const f of files) console.log(f);
  if (errs.length) console.log('ERRORS', JSON.stringify(errs));
  await br.close();
})().catch(e => { console.error(String(e)); process.exit(1); });
