// 폰에서 화면보다 넓어지는 쪽 찾기(모바일 에뮬레이션은 넘치면 배치 폭이 늘어나므로 innerWidth 로 본다)
require('fs').mkdirSync(process.env.QA_OUT || require('path').join(__dirname, '../../.qa-out'), { recursive: true });
const { BASE, open, walk, ROOT } = require('./lib.cjs');
const fs = require('fs');
(async () => {
  const pages = walk(ROOT);
  const { br, ctx } = await open('phone'); let i = 0; const bad = [];
  const work = async () => { const pg = await ctx.newPage(); pg.on('dialog', d => d.dismiss().catch(() => {}));
    while (i < pages.length) { const p = pages[i++];
      try { await pg.goto(BASE + p, { waitUntil: 'load', timeout: 45000 }); await pg.waitForTimeout(700);
        const r = await pg.evaluate(() => ({ iw: innerWidth, sw: document.documentElement.scrollWidth }));
        if (r.iw > 392 || r.sw > 392) { bad.push([p, r.iw, r.sw]); console.log('WIDE', p, r.iw, r.sw); } } catch (e) { console.log('ERR', p, String(e).slice(0, 80)); }
      if (i % 100 === 0) console.log('..', i, '/', pages.length); }
    await pg.close(); };
  await Promise.all(Array.from({ length: 5 }, work));
  fs.writeFileSync((process.env.QA_OUT || __dirname + '/../../.qa-out') + '/phonew.json', JSON.stringify(bad)); console.log('done', pages.length, 'wide', bad.length); await br.close();
})();
