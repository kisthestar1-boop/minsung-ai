// shopno: 43회차. 장비 창에서 금화가 모자란 장비를 누르면 가운데 알림 대신 그 칸에 '🪙 N 모자라요'가 뜨는지(D.shopNo, 손잡이 sn 1 · 0이면 예전 가운데 알림),
// 못 사는 칸에 금화 모으기 막대가 보이는지(D.shopBar), 금화가 차면 그대로 사지는지 본다.
// 사용: node sprout/tools/shopno.js [찍는폴더] [landscape|portrait]
const { open, enterLol } = require('./lib.js');
const DIR = process.argv[2] || '/tmp/sprout-shots', KIND = process.argv[3] || 'landscape';
(async () => {
  require('fs').mkdirSync(DIR, { recursive: true });
  const { browser, page, errors } = await open(KIND);
  await enterLol(page); await page.waitForTimeout(3700);
  const prep = en => page.evaluate(en => { const G = window.__G, D = G.DU; if (D.pick) G.duelPick(0); D.banner = null; D.en = en; D.shop = true; D.shopT = D.t; D.shopL = D.t; D.shopNo = null; D.bq = []; for (const o of D.units) if (o.side < 0 && !o.tw) { o.x += 900 } }, en);
  // 장비 칸 가운데(화면 좌표)
  const pos = i => page.evaluate(i => { const G = window.__G, cv = document.getElementById('c'), k = cv.clientWidth / G.W, sk = 1.4, x = 140 + (8 + i * 106 + 50) * sk, y = 62 + (8 + 29) * sk; const lx = cv.offsetLeft + x * k, ly = cv.offsetTop + y * k; return (typeof ROT !== 'undefined' && ROT) ? { x: innerWidth - ly, y: lx } : { x: lx, y: ly } }, i);
  const rd = () => page.evaluate(() => { const D = window.__G.DU; return { no: D.shopNo ? D.shopNo.k : null, ban: D.banner ? D.banner.txt : null, bar: D.shopBar || 0, sw: (D.H[1].it || {}).sw || 0, en: Math.floor(D.en) } });
  await prep(3); await page.waitForTimeout(300);
  const P = await pos(0); await page.touchscreen.tap(P.x, P.y); await page.waitForTimeout(250);
  const a = await rd(); await page.screenshot({ path: `${DIR}/shopno-${KIND}.png` });
  await page.waitForTimeout(2200); const a2 = await rd(); // 글은 1.6초 뒤 사라짐
  await prep(99); await page.waitForTimeout(300); await page.touchscreen.tap(P.x, P.y); await page.waitForTimeout(250);
  const b = await rd(); await page.screenshot({ path: `${DIR}/shopno-${KIND}-buy.png` });
  await page.evaluate(() => { window.LOLT.sn = 0 }); await prep(1); await page.waitForTimeout(300);
  const P1 = await pos(1); await page.touchscreen.tap(P1.x, P1.y); await page.waitForTimeout(250); const off = await rd();
  const ok = a.no === 'sw' && !/필요해요/.test(a.ban || '') && a.bar > 0 && a.sw === 0 && !a2.no && b.sw === 1 && !b.no && /필요해요/.test(off.ban || '') && !errors.length;
  console.log(JSON.stringify({ a, a2, b, off, errors }), ok ? 'SHOPNO OK' : 'SHOPNO FAIL');
  await browser.close(); process.exit(ok ? 0 : 1);
})();
