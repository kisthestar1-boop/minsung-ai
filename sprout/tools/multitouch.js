// 여러 손가락: 왼손으로 끌어 이동하는 동안 오른손으로 공격·스킬 버튼을 눌러도 둘 다 되는지 본다.
// 사용: node sprout/tools/multitouch.js
const { open } = require('./lib.js');
(async () => {
  const { browser, page, errors } = await open('landscape');
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
  const vp = page.viewportSize();
  await page.waitForTimeout(600); await page.touchscreen.tap(vp.width / 2, vp.height / 2);
  await page.waitForFunction(() => { const D = window.__G.DU; return window.__G.scene === 'duel' && D && D.mode === 'lol' && !D.wait && D.H[1].u && D.t > 1.5 }, null, { timeout: 40000 });
  const info = () => page.evaluate(() => { const G = window.__G, D = G.DU, u = D.H[1].u, cv = document.getElementById('c'), k = cv.clientWidth / G.W; const b = btns.find(b => b.act === 'hit'); return { x: u.x, sw: u.swN || 0, cd: u.cd, act: u.act, stick: !!D.stick, hit: b ? { x: cv.offsetLeft + (b.x + b.w / 2) * k, y: cv.offsetTop + (b.y + b.h / 2) * k } : null, swT: u.swT || 0 } });
  const a = await info();
  // 왼손: 끌기 시작
  const L0 = { x: 200, y: 300, id: 1 }, L1 = { x: 260, y: 300, id: 1 };
  await touch('touchStart', [L0]); await page.waitForTimeout(40); await touch('touchMove', [L1]); await page.waitForTimeout(400);
  const b = await info();
  // 오른손: 공격 버튼을 같이 누름
  const R = { x: a.hit.x, y: a.hit.y, id: 2 };
  await touch('touchStart', [L1, R]); let swung = 0, sticky = 0; for (let i = 0; i < 8; i++) { await page.waitForTimeout(80); const s = await info(); if (s.swT > 0 || s.act > 0) swung++; if (s.stick) sticky++ }
  const c = await info();
  await touch('touchMove', [L1]); await page.waitForTimeout(300); // 오른손만 뗌(남은 손가락만 보낸다)
  const d = await info(); await page.waitForTimeout(300); const e = await info();
  await touch('touchEnd', []); await page.waitForTimeout(200); const f = await info();
  const res = { 이동만: +(b.x - a.x).toFixed(0), 같이누를때_이동: +(c.x - b.x).toFixed(0), 같이누를때_휘두름: swung, 같이누를때_스틱유지: sticky + '/8', 오른손뗀뒤_이동: +(e.x - d.x).toFixed(0), 다뗀뒤_스틱: f.stick, errors };
  res.ok = res.이동만 > 5 && res.같이누를때_이동 > 5 && swung > 0 && res.오른손뗀뒤_이동 > 2 && !f.stick;
  console.log(JSON.stringify(res)); await browser.close(); process.exit(res.ok ? 0 : 1);
})();
