// learn: 40회차. 스킬을 배우면 가운데 알림 대신 그 버튼 옆에 'N단계 배움' 알약 + 금빛 테두리(손잡이 lf, 0이면 예전 가운데 알림).
// 특성 알림은 다른 알림이 떠 있으면 안 덮고, 보물 상자 알림은 한 판에 처음 한 번만(화살표 알약이 늘 알려 준다).
// 사용: node sprout/tools/learn.js [찍는폴더]
const { open, enterLol } = require('./lib.js');
(async () => {
  const DIR = process.argv[2] || '/tmp/sprout-learn'; require('fs').mkdirSync(DIR, { recursive: true });
  const { browser, page, errors } = await open('landscape');
  await enterLol(page); await page.waitForTimeout(3700);
  const o = await page.evaluate(() => {
    const G = window.__G, D = G.DU, Hh = D.H[1], u = Hh.u, o = {}; u.hpMax = u.hp = 1e7; D.goHint = 1; D.shopHint = 1;
    Hh.lv = Math.max(Hh.lv, 2); D.pick = null; D.banner = { t: 1.8, txt: '📘 스킬 포인트 +1 · 초록 + 를 눌러 배워요', small: 1 };
    D.learn = 1; panSkill(D, 'pimmo'); D.learn = 0;
    o.lv = (Hh.psk || {}).pimmo; o.banner = D.banner && D.banner.txt; o.lrn = D.lrnF && [D.lrnF.k, D.lrnF.lv];
    return o;
  });
  await page.waitForTimeout(300); await page.screenshot({ path: DIR + '/learn.png' });
  await page.waitForTimeout(1700);
  const o2 = await page.evaluate(() => {
    const G = window.__G, D = G.DU, o = {}; o.gone = !D.lrnF;
    // 보물 상자: 첫 번째는 알림, 두 번째부터는 조용히
    D.pick = null; D.banner = null; D.chest = null; D.chN = 0; D.chT = 0; G.tick(1, 16); o.ch1 = D.banner && D.banner.txt; o.chest1 = !!D.chest;
    D.banner = null; D.chest = null; D.chT = 0; G.tick(1, 16); o.ch2 = D.banner && D.banner.txt; o.chest2 = !!D.chest;
    // 예전 방식(lf 0)
    window.LOLT.lf = 0; D.banner = null; D.chest = null; D.chT = 0; G.tick(1, 16); o.ch3 = D.banner && D.banner.txt; window.LOLT.lf = 1;
    return o;
  });
  await browser.close();
  const ok = o.lv >= 1 && !o.banner && o.lrn && o.lrn[0] === 'pimmo' && o2.gone && /보물 상자/.test(o2.ch1 || '') && o2.chest2 && !o2.ch2 && /보물 상자/.test(o2.ch3 || '') && !errors.length;
  console.log(JSON.stringify({ o, o2, errors }, null, 1)); console.log(ok ? 'LEARN OK' : 'LEARN FAIL'); process.exit(ok ? 0 : 1);
})();
