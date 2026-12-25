// tower: 영웅을 적 방어탑 바로 뒤(위쪽)에 세워 놓고 화면을 찍는다. 탑과 영웅이 둘 다 보이는지, 탑을 때릴 때 숫자가 얼마로 뜨는지 본다.
// 사용: node sprout/tools/tower.js [찍는폴더=/tmp/sprout-tower]
const { open, enterLol } = require('./lib.js');
const fs = require('fs');
const DIR = process.argv[2] || '/tmp/sprout-tower';
(async () => {
  fs.mkdirSync(DIR, { recursive: true });
  const { browser, page, errors } = await open('landscape');
  await enterLol(page); await page.waitForTimeout(1500);
  const out = [];
  for (const dy of [-30, -60, 30]) {
    const r = await page.evaluate(async (dy) => {
      const G = window.__G, D = G.DU, u = D.H[1].u; if (D.pick) G.duelPick(0);
      const tw = D.units.filter(o => o.tw && o.side < 0 && o.hp > 0).sort((a, b) => a.x - b.x)[0];
      u.hpMax = 1e7; u.hp = 1e7; u.x = tw.x + 6; u.y = tw.y + dy; D.stick = null; D.lock = tw;
      await new Promise(r => setTimeout(r, 900)); G.K.hit = 1; await new Promise(r => setTimeout(r, 700));
      const nums = D.fx.filter(f => f.txt != null && Math.abs(f.x - tw.x) < 60).map(f => f.txt);
      const q = w2s(tw.x, tw.y), ks = document.getElementById('c').clientWidth / G.W;
      return { dy, fd: +(tw.fd || 0).toFixed(2), nums, scr: [Math.round(q[0] * ks), Math.round(q[1] * ks)], twHp: Math.round(tw.hp) + '/' + Math.round(tw.hpMax) };
    }, dy);
    out.push(r);
    const c = { x: Math.max(0, r.scr[0] - 130), y: Math.max(0, r.scr[1] - 150), width: 260, height: 200 };
    await page.screenshot({ path: DIR + '/tower' + dy + '.png', clip: c, scale: 'css' });
  }
  console.log(JSON.stringify({ out, errors }));
  await browser.close();
})();
