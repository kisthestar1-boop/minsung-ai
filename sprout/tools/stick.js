// stick: 터치 조이스틱 죽은 구간·감도 시험(27회차). 손가락을 끈 거리(캔버스 px)마다 DU.stick 세기를 잰다.
// 기대: 8px 아래 0, 그 뒤 0부터 매끄럽게 커지고, 30px(LOLT.sf .68)부터 1(최고 속도). 사용: node sprout/tools/stick.js
const { open } = require('./lib.js');
(async () => {
  const { browser, page, errors } = await open('landscape');
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(p => ({ x: p.x, y: p.y, id: 0 })) });
  const vp = page.viewportSize();
  await page.touchscreen.tap(vp.width / 2, vp.height / 2);
  await page.waitForFunction(() => { const D = window.__G.DU; return window.__G.scene === 'duel' && D && D.mode === 'lol' && !D.wait && D.H[1].u }, null, { timeout: 40000 });
  const k = await page.evaluate(() => document.getElementById('c').clientWidth / window.__G.W);
  const out = {};
  for (const d of [5, 9, 14, 20, 30, 44, 70]) {
    const x0 = 200, y0 = 250;
    await touch('touchStart', [{ x: x0, y: y0 }]); await page.waitForTimeout(40);
    await touch('touchMove', [{ x: x0 + d * k * .8, y: y0 + d * k * .6 }]); await page.waitForTimeout(60);
    out[d] = await page.evaluate(() => { const s = window.__G.DU.stick; return s ? +Math.hypot(s.dx, s.dy).toFixed(2) : 0 });
    await touch('touchEnd', []); await page.waitForTimeout(60);
  }
  const ok = out[5] === 0 && out[9] < .15 && out[14] > .15 && out[14] < .5 && out[20] > out[14] && out[30] >= .99 && out[44] >= .99 && out[70] <= 1.001 && !errors.length;
  console.log(JSON.stringify({ k, out, errors }), ok ? 'STICK OK' : 'STICK FAIL');
  await browser.close(); process.exit(ok ? 0 : 1);
})();
