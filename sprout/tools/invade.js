// 26회차: 서리가 우리 진영(맵 왼쪽 40%)에 들어오면 미니맵 테두리가 붉어지고 알림이 한 번 뜨는지 본다.
// 사용: node sprout/tools/invade.js [찍는폴더=/tmp/sprout-shots]
const { open, enterLol } = require('./lib.js');
const DIR = process.argv[2] || '/tmp/sprout-shots';
(async () => {
  require('fs').mkdirSync(DIR, { recursive: true });
  const { browser, page, errors } = await open('landscape'); await enterLol(page);
  await page.waitForTimeout(2500);
  const st = () => page.evaluate(() => { const D = window.__G.DU; if (D.pick) window.__G.duelPick(0); const e = D.H[-1].u; return { t: +D.t.toFixed(1), ex: e ? Math.round(e.x) : null, bn: D.banner && D.banner.t > 0 ? D.banner.txt : '', inT: D.frInT || 0 } });
  const a = await st();
  await page.evaluate(() => { const D = window.__G.DU, e = D.H[-1].u; D.banner = null; e.x = 520; e.hp = e.hpMax = 1e6 });
  await page.waitForTimeout(700); const b = await st(); await page.screenshot({ path: DIR + '/invade.png' });
  await page.evaluate(() => { const D = window.__G.DU, e = D.H[-1].u; D.banner = null; e.x = 520 }); await page.waitForTimeout(700); const c = await st(); // 45초 안에는 다시 안 뜸
  await page.evaluate(() => { const D = window.__G.DU, e = D.H[-1].u; e.x = 1900; D.banner = null }); await page.waitForTimeout(500); const d = await st();
  const ok = !a.inT && /우리 진영/.test(b.bn) && b.inT > 0 && !/우리 진영/.test(c.bn) && !/우리 진영/.test(d.bn) && !errors.length;
  console.log(JSON.stringify({ a, b, c, d, errors }), ok ? 'INVADE OK' : 'INVADE FAIL');
  await browser.close();
})();
