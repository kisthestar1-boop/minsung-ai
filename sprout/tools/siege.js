// siege: 적 방어탑 옆에 서면 위쪽 가운데에 큰 체력 막대가 뜨고(28회차), 멀어지면 사라지는지 본다.
// 사용: node sprout/tools/siege.js [찍는폴더=/tmp/sprout-siege]
const { open, enterLol } = require('./lib.js');
const DIR = process.argv[2] || '/tmp/sprout-siege';
(async () => {
  require('fs').mkdirSync(DIR, { recursive: true });
  const { browser, page, errors } = await open('landscape');
  await enterLol(page); await page.waitForTimeout(3600);
  const put = inner => page.evaluate(inner => { const G = window.__G, D = G.DU, u = D.H[1].u; if (D.pick) G.duelPick(0); const ts = D.units.filter(o => o.tw && o.side < 0 && o.hp > 0 && !!o.inn === !!inner).sort((a, b) => Math.abs(a.y - u.y) - Math.abs(b.y - u.y)); const t = ts[0]; t.hp = t.hpMax * (inner ? .3 : .6); u.hpMax = u.hp = 1e6; u.x = t.x - 70; u.y = t.y; return { x: t.x, inn: !!t.inn } }, inner);
  const st = () => page.evaluate(() => { const D = window.__G.DU; if (D.pick) window.__G.duelPick(0); return { a: +(D.sga || 0).toFixed(2), v: +(D.sgv || 0).toFixed(2), inn: !!(D.sgo && D.sgo.inn) } });
  const r = {};
  r.t1 = await put(0); await page.waitForTimeout(900); r.near = await st(); await page.screenshot({ path: DIR + '/outer.png' });
  r.t2 = await put(1); await page.waitForTimeout(900); r.inner = await st(); await page.screenshot({ path: DIR + '/inner.png' });
  await page.evaluate(() => { const u = window.__G.DU.H[1].u; u.x = 300 }); await page.waitForTimeout(1200); r.far = await st(); await page.screenshot({ path: DIR + '/far.png' });
  const ok = r.near.a > .9 && r.near.v > .3 && r.near.v < .75 && r.inner.a > .9 && r.inner.inn && r.inner.v < .45 && r.far.a === 0;
  console.log(JSON.stringify(r), errors.length ? 'ERRORS ' + errors.join('|') : '', ok && !errors.length ? 'SIEGE OK' : 'SIEGE FAIL');
  await browser.close(); process.exit(ok && !errors.length ? 0 : 1);
})();
