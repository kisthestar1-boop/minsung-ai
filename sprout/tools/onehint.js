// onehint: 30회차. 적 방어탑이 내 영웅을 노리는 동안에는 '금화가 모였어요 · 장비' 알림을 미룬다(한 번에 안내 하나). 손잡이 oh(초, 0이면 예전처럼 바로).
// 사용: node sprout/tools/onehint.js
const { open, enterLol } = require('./lib.js');
(async () => {
  const { browser, page, errors } = await open('landscape');
  await enterLol(page); await page.waitForTimeout(3600);
  const st = () => page.evaluate(() => { const G = window.__G, D = G.DU; if (D.pick) G.duelPick(0); return { t: +D.t.toFixed(1), hint: D.shopHint || 0, aim: +((D.twAim || 0) - D.t).toFixed(2) } });
  // 금화를 넉넉히 주고 적 바깥 방어탑 바로 옆에 세운다
  await page.evaluate(() => { const G = window.__G, D = G.DU, u = D.H[1].u; if (D.pick) G.duelPick(0); u.hpMax = u.hp = 1e6; D.en = 60; D.banner = null; const t = D.units.filter(o => o.tw && o.side < 0 && !o.inn && o.hp > 0).sort((a, b) => Math.abs(a.y - u.y) - Math.abs(b.y - u.y))[0]; t.hpMax = t.hp = 1e7; for (const o of D.units) if (o.side > 0 && !o.tw && o !== u) o.hp = 0; u.x = t.x - 70; u.y = t.y });
  let a; for (let i = 0; i < 12; i++) { await page.waitForTimeout(500); a = await st() }
  // 탑에서 물러난다
  await page.evaluate(() => { const D = window.__G.DU, u = D.H[1].u; u.x = 320; D.banner = null });
  let b; for (let i = 0; i < 12; i++) { await page.waitForTimeout(500); b = await st() }
  const ok = a.hint === 0 && a.aim > 0 && b.hint === 1 && !errors.length;
  console.log(JSON.stringify({ underTower: a, away: b, errors }), ok ? 'ONEHINT OK' : 'ONEHINT FAIL');
  await browser.close(); process.exit(ok ? 0 : 1);
})();
