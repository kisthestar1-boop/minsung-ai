// inner: 33회차. 같은 길 바깥 방어탑이 살아 있으면 안쪽 탑은 '🛡 막힘'(피해 0, 손잡이 ib 1 · 0이면 끔)인지,
// 바깥 탑이 무너지면 맞는지, 막힌 동안에는 붉은 원이 안 나오는지 본다.
// 사용: node sprout/tools/inner.js [찍는폴더]
const { open, enterLol } = require('./lib.js');
const DIR = process.argv[2] || '/tmp/sprout-shots';
(async () => {
  require('fs').mkdirSync(DIR, { recursive: true });
  const { browser, page, errors } = await open('landscape');
  await enterLol(page); await page.waitForTimeout(3700);
  await page.evaluate(() => { const G = window.__G, D = G.DU, u = D.H[1].u; if (D.pick) G.duelPick(0); Object.assign(window.LOLT, { ib: 1, tv0: 1, tv: 3 }); u.hpMax = u.hp = 1e6; D.banner = null;
    const t = D.units.filter(o => o.tw && o.side < 0 && o.inn && o.hp > 0).sort((a, b) => Math.abs(a.y - u.y) - Math.abs(b.y - u.y))[0]; window.__tw = t; window.__ot = D.units.find(o => o.tw && !o.inn && o.side < 0 && o.tr === t.tr); window.__ot.hpMax = window.__ot.hp = 1e7;
    for (const o of D.units) if (o.side < 0 && !o.tw && !o.hero) o.hp = 0; u.x = t.x - 60; u.y = t.y + 6; G.K.hit = 1 });
  const st = () => page.evaluate(() => { const G = window.__G, D = G.DU, u = D.H[1].u, t = window.__tw; if (D.pick) G.duelPick(0); G.K.hit = 1; u.x = t.x - 60; u.y = t.y + 6; u.hp = u.hpMax; return { hp: +(t.hp / t.hpMax).toFixed(3), ibN: D.ibN || 0, tvN: D.tvN || 0, bn: D.banner && D.banner.txt } });
  let a, bn = '';
  for (let i = 0; i < 40; i++) { await page.waitForTimeout(100); a = await st(); if (a.bn && /바깥 방어탑을 먼저/.test(a.bn)) bn = a.bn; if (i === 12) await page.screenshot({ path: DIR + '/inner-block.png' }) }
  const blocked = a;
  await page.evaluate(() => { window.__ot.hp = 0 });
  let b; for (let i = 0; i < 40; i++) { await page.waitForTimeout(100); b = await st() }
  const ok = blocked.hp === 1 && blocked.ibN >= 2 && blocked.tvN === 0 && !!bn && b.hp < 1 && b.tvN >= 1 && !errors.length;
  console.log(JSON.stringify({ blocked, open: b, bn, errors }), ok ? 'INNER OK' : 'INNER FAIL');
  await browser.close(); process.exit(ok ? 0 : 1);
})();
