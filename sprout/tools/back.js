// back: 휴대폰 '뒤로' 버튼을 누르면 게임에서 나가지 않고 멈춤 창이 뜨는지, 다시 누르면 계속되는지 본다(LOLT.bk).
// 사용: node sprout/tools/back.js   → BACK OK / BACK FAIL
const { open } = require('./lib.js');
(async () => {
  const { browser, page, errors } = await open('landscape');
  const vp = page.viewportSize(); await page.waitForTimeout(600);
  await page.touchscreen.tap(vp.width / 2, vp.height / 2);
  await page.waitForFunction(() => { const D = window.__G.DU; return window.__G.scene === 'duel' && D && D.mode === 'lol' && !D.wait && D.H[1].u }, null, { timeout: 40000 });
  await page.waitForTimeout(500); await page.touchscreen.tap(vp.width / 2, vp.height * .6); await page.waitForTimeout(300); // 한 번 만지면 '뒤로' 받침이 생긴다
  const st = () => page.evaluate(() => ({ scene: window.__G && window.__G.scene, pz: window.__G && window.__G.DU ? (window.__G.DU.pz ? 1 : 0) : -1, t: window.__G && window.__G.DU ? window.__G.DU.t : -1 }));
  const url0 = page.url(); const a = await st();
  await page.goBack().catch(() => { }); await page.waitForTimeout(400); const b = await st();
  await page.waitForTimeout(600); const b2 = await st();
  await page.goBack().catch(() => { }); await page.waitForTimeout(400); const c = await st();
  await page.waitForTimeout(600); const c2 = await st();
  const ok = page.url() === url0 && a.pz === 0 && b.scene === 'duel' && b.pz === 1 && Math.abs(b2.t - b.t) < .05 && c.pz === 0 && c2.t > c.t && !errors.length;
  console.log(JSON.stringify({ 처음: a, 뒤로1: b, 뒤로2: c, 멈춘동안흐른초: +(b2.t - b.t).toFixed(2), 다시흐른초: +(c2.t - c.t).toFixed(2), 주소그대로: page.url() === url0, errors }), ok ? 'BACK OK' : 'BACK FAIL');
  await browser.close(); process.exit(ok ? 0 : 1);
})();
