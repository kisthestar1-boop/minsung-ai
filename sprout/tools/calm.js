// calm: 39회차. ① 장비 알림('금화가 모였어요')은 다른 알림이 뜬 뒤 4초(LOLT.sq)는 기다린다 ② 체력 30% 아래일 때 가까운 우리 방어탑이 있으면
// '◀ 🛡 탑에서 쉬어요'(D.raS 1), 탑 옆(LOLT.tr 안)이면 화살표 없음(2), 살아 있는 우리 탑이 없으면 예전처럼 '◀ 성'(0).
// 사용: node sprout/tools/calm.js [찍을 파일]
const { open, enterLol } = require('./lib.js');
(async () => {
  const { browser, page, errors } = await open('landscape');
  await enterLol(page); await page.waitForTimeout(3700);
  const raf = 'new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))';
  const r = await page.evaluate(async (rafS) => {
    const G = window.__G, D = G.DU, u = D.H[1].u, o = {}; const raf = () => eval(rafS);
    const step = n => { for (let i = 0; i < n; i++) G.tick(1, 1000 / 60) };
    D.goHint = 1; u.hpMax = u.hp = 1e7; step(360); // 6초 지나게
    // ① 금화를 넉넉히 주고 방금 알림을 띄운다 → 4초 동안은 장비 알림이 안 떠야 한다
    D.shopHint = 0; D.banner = { t: 1.8, txt: '📘 시험 알림', small: 1 }; step(2); await raf();
    D.gold = 999; if (D.H[1].gold != null) D.H[1].gold = 999; G.SV && (G.gold = 999);
    let first = null; const t0 = D.t;
    for (let i = 0; i < 80 && first == null; i++) { step(6); await raf(); if (D.shopHint) first = +(D.t - t0).toFixed(1) }
    o.shopWait = first; o.bnL = D.bnL != null;
    // ② 체력 낮게: 탑에서 멀리(오른쪽으로 300)
    const tw = D.units.filter(q => q.tw && q.side > 0 && q.hp > 0 && !q.dead).sort((a, b) => b.x - a.x)[0];
    u.hpMax = 1000; u.hp = 200; u.x = tw.x + 300; u.y = tw.y + 30; D.cam = null; step(3); u.hp = 200; await raf(); o.far = D.raS;
    return o;
  }, raf);
  await page.waitForTimeout(500);
  if (process.argv[2]) await page.screenshot({ path: process.argv[2] });
  const r2 = await page.evaluate(async (rafS) => {
    const G = window.__G, D = G.DU, u = D.H[1].u, o = {}; const raf = () => eval(rafS);
    const tw = D.units.filter(q => q.tw && q.side > 0 && q.hp > 0 && !q.dead).sort((a, b) => b.x - a.x)[0];
    u.hp = 200; u.x = tw.x + 40; u.y = tw.y + 30; G.tick(1, 16); u.hp = 200; await raf(); o.near = D.raS;
    for (const q of D.units) if (q.tw && q.side > 0) { q.hp = 0; q.dead = true }
    u.hp = 200; u.x = tw.x + 300; G.tick(1, 16); u.hp = 200; await raf(); o.none = D.raS;
    return o;
  }, raf);
  if (process.argv[2]) await page.screenshot({ path: process.argv[2].replace('.png', '-none.png') });
  const ok = r.shopWait >= 3.8 && r.shopWait < 8 && r.far === 1 && r2.near === 2 && r2.none === 0 && !errors.length;
  console.log(JSON.stringify({ r, r2, errors }), ok ? 'CALM OK' : 'CALM FAIL');
  await browser.close(); process.exit(ok ? 0 : 1);
})();
