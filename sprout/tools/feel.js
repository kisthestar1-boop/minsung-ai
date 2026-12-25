// 느낌 확인: ① 적 방어탑 사거리 고리(가까이·노리는 중) ② 공격 버튼 눌림 표시 ③ 터치에서 손을 뗄 때 전체 화면 시도
// 사용: node sprout/tools/feel.js [찍는폴더=/tmp/sprout-feel]
const { open } = require('./lib.js');
const fs = require('fs');
const DIR = process.argv[2] || '/tmp/sprout-feel';
(async () => {
  fs.mkdirSync(DIR, { recursive: true });
  const { browser, page, errors } = await open('landscape');
  await page.evaluate(() => { window.__fs = 0; document.documentElement.requestFullscreen = () => { window.__fs++; return Promise.reject(new Error('test')) } });
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(p => ({ x: p.x, y: p.y, id: p.id || 0 })) });
  const vp = page.viewportSize();
  await page.waitForTimeout(600); await page.touchscreen.tap(vp.width / 2, vp.height / 2);
  await page.waitForFunction(() => { const D = window.__G.DU; return window.__G.scene === 'duel' && D && D.mode === 'lol' && !D.wait && D.H[1].u }, null, { timeout: 40000 });
  await page.waitForTimeout(2500);
  const out = { fsCalls: await page.evaluate(() => window.__fs) };
  const put = (off) => page.evaluate((off) => { const D = window.__G.DU, u = D.H[1].u, tw = D.units.filter(o => o.tw && o.side < 0 && o.hp > 0 && o.tr === 1).sort((a, b) => a.x - b.x)[0]; u.hpMax = u.hp = 9e5; u.x = tw.x - off; u.y = tw.y + 30; D.lock = null; return { R: tw.d.range * .72, heat: tw.heat || 0 } }, off);
  out.near = await put(230); await page.waitForTimeout(900); await page.screenshot({ path: DIR + '/ring-near.png' });
  await put(120); await page.waitForTimeout(2600); out.aim = await put(120); await page.waitForTimeout(300); await page.screenshot({ path: DIR + '/ring-aim.png' });
  await put(420); await page.waitForTimeout(900); await page.screenshot({ path: DIR + '/ring-far.png' });
  // 공격 버튼을 누르고 있는 동안 화면
  const b = await page.evaluate(() => { const cv = document.getElementById('c'), k = cv.clientWidth / window.__G.W; const f = a => { const b = btns.find(b => b.act === a); return b ? { x: cv.offsetLeft + (b.x + b.w / 2) * k, y: cv.offsetTop + (b.y + b.h / 2) * k } : null }; return { hit: f('hit'), pmark: f('pmark') } });
  await touch('touchStart', [{ x: b.hit.x, y: b.hit.y, id: 3 }]); await page.waitForTimeout(120); await page.screenshot({ path: DIR + '/press-hit.png' }); await touch('touchEnd', []);
  await page.waitForTimeout(200);
  await touch('touchStart', [{ x: b.pmark.x, y: b.pmark.y, id: 4 }]); await page.waitForTimeout(50); await page.screenshot({ path: DIR + '/press-skill.png' }); await touch('touchEnd', []);
  out.fsCallsAfter = await page.evaluate(() => window.__fs);
  out.ok = out.fsCallsAfter >= 1 && out.fsCallsAfter <= 3 && errors.length === 0;
  console.log(JSON.stringify({ out, errors }, null, 1)); console.log(out.ok ? 'FEEL OK' : 'FEEL FAIL');
  await browser.close(); process.exit(out.ok ? 0 : 1);
})();
