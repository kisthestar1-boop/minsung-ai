// mmflash: 37회차. ① 우리 방어탑이 맞으면 미니맵의 그 탑에 2.5초 노란 테두리(o.uaF, 그린 때 D.mmF) — 체력·거리와 상관없이
// ② '🛡 바깥 방어탑을 먼저…' 알림은 18초에 한 번(세 번째부터 45초에 한 번). 전에는 6초마다 떠서 25초에 3번 나왔다.
// 사용: node sprout/tools/mmflash.js
const { open, enterLol } = require('./lib.js');
(async () => {
  const { browser, page, errors } = await open('landscape');
  await enterLol(page); await page.waitForTimeout(3700);
  const r = await page.evaluate(async () => {
    const G = window.__G, D = G.DU, u = D.H[1].u; D.goHint = 1; D.shopHint = 1;
    const step = n => { for (let i = 0; i < n; i++) { if (D.pick) G.duelPick(0); G.tick(1, 1000 / 60) } }, cur = () => D.banner && D.banner.txt;
    const raf = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    const o = {}; step(30); u.hpMax = u.hp = 1e7;
    const tw = D.units.find(q => q.tw && q.side > 0 && !q.inn);
    o.before = D.mmF == null; duelHit(tw, 1, -1); o.set = tw.uaF > D.t; await raf(); o.drawn = D.mmF != null && D.t - D.mmF < .3;
    step(200); await raf(); o.gone = !(tw.uaF > D.t);
    // 막힘 알림 간격
    const it = D.units.find(q => q.tw && q.side < 0 && q.inn); u.x = it.x - 60; u.y = it.y;
    const hit = () => { D.banner = null; D.bnQ = []; it.ibT = 0; duelHit(it, 1, 1); return /바깥 방어탑을 먼저/.test(cur() || '') };
    o.t1 = D.t; o.b1 = hit(); o.ib1 = D.ibB; step(60 * 7); u.x = it.x - 60; u.y = it.y; o.b7 = hit(); step(60 * 15); u.x = it.x - 60; u.y = it.y; o.t19 = D.t; o.ib19 = D.ibB; o.n = D.ibBn; o.b19 = hit();
    return o;
  });
  const ok = r.before && r.set && r.drawn && r.gone && r.b1 && !r.b7 && (r.b19 || r.n === 2) && // 41회차: 기다리는 동안 이미 두 번째가 떴으면(n 2) 그것도 맞다
     !errors.length;
  console.log(JSON.stringify({ r, errors }), ok ? 'MMFLASH OK' : 'MMFLASH FAIL');
  await browser.close(); process.exit(ok ? 0 : 1);
})();
