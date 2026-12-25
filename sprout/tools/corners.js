// corners: 영웅을 맵 구석구석에 세워 놓고 화면을 찍는다(버튼·정보 줄·판 밑에 깔리는지 눈으로 확인). 멈춤 창도 찍는다.
// 사용: node sprout/tools/corners.js [찍는폴더=/tmp/sprout-corners] [landscape|pc]
// 결과: 자리마다 영웅의 화면 좌표(px)와, 영웅이 어떤 버튼 네모 안에 들어갔는지(under)를 적는다.
const { open } = require('./lib.js');
const fs = require('fs');
const DIR = process.argv[2] || '/tmp/sprout-corners', KIND = process.argv[3] || 'landscape';
(async () => {
  fs.mkdirSync(DIR, { recursive: true });
  const { browser, page, errors } = await open(KIND);
  const vp = page.viewportSize();
  await page.waitForTimeout(600);
  if (KIND === 'pc') await page.mouse.click(vp.width / 2, vp.height / 2); else await page.touchscreen.tap(vp.width / 2, vp.height / 2);
  await page.waitForFunction(() => { const D = window.__G.DU; return window.__G.scene === 'duel' && D && D.mode === 'lol' && !D.wait && D.H[1].u }, null, { timeout: 40000 });
  await page.waitForTimeout(11000); // 조작 방법 판이 사라진 뒤
  const spots = { 왼쪽아래: [.03, .97], 아래가운데: [.5, .97], 오른쪽아래: [.97, .97], 왼쪽위: [.03, .03], 위가운데: [.5, .03], 오른쪽위: [.97, .03], 왼쪽가운데: [.03, .5], 시작자리: null };
  const out = {};
  for (const name in spots) {
    const r = await page.evaluate(async (f) => {
      const G = window.__G, D = G.DU, geo = G.geo(), u = D.H[1].u; if (!u) return null;
      const ys = D.units.filter(o => !o.dead).map(o => o.y), y0 = Math.min(...ys), y1 = Math.max(...ys);
      if (f) { u.x = geo.DW * f[0]; u.y = y0 + (y1 - y0) * f[1] } u.hpMax = 1e7; u.hp = 1e7; D.stick = null;
      await new Promise(r => setTimeout(r, 2500));
      const q = w2s(u.x, u.y), ks = document.getElementById('c').clientWidth / G.W;
      const under = btns.filter(b => q[0] > b.x && q[0] < b.x + b.w && q[1] - 30 > b.y && q[1] - 30 < b.y + b.h).map(b => b.act || b.id || (Math.round(b.x) + ',' + Math.round(b.y)));
      return { scr: [Math.round(q[0] * ks), Math.round(q[1] * ks)], under };
    }, spots[name]);
    out[name] = r; await page.screenshot({ path: DIR + '/' + KIND + '-' + name + '.png' });
  }
  await page.evaluate(() => { window.__G.DU.pz = 1 }); await page.waitForTimeout(400); await page.screenshot({ path: DIR + '/' + KIND + '-멈춤창.png' });
  console.log(JSON.stringify({ kind: KIND, out, errors }, null, 1));
  await browser.close();
})();
