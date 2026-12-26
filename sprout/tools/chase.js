// chase: (23회차) ① 내 영웅이 우리 방어탑 옆에 있으면 서리가 싸움을 안 걸고 안 쫓아오는지 ② 탑에서 멀면 예전처럼 싸움을 거는지 ③ 서리가 물러나는 속도(초당 px)와 내 영웅 걷는 속도
// 사용: node sprout/tools/chase.js
const { open, enterLol } = require('./lib.js');
(async () => {
  const { browser, page, errors } = await open('landscape');
  await enterLol(page); await page.waitForFunction(() => window.__G.DU.twInit && window.__G.DU.units.some(o => o.tw && o.side > 0), null, { timeout: 15000 }); await page.waitForTimeout(500);
  const run = (where) => page.evaluate(async (where) => {
    const G = window.__G, D = G.DU, h = D.H[1].u, e = D.H[-1].u;
    D.units = D.units.filter(o => o.hero || o.tw); // 병사를 치워 둘만 남긴다
    const tw = D.units.filter(o => o.tw && o.side > 0 && o.hp > 0).sort((a, b) => b.x - a.x)[0];
    h.hpMax = h.hp = 1e7; e.hpMax = e.hp = 1e7; e.ret = 0; e.fgT = 0; e.fgE = 0; D.t = Math.max(D.t, 20);
    if (where === 'tower') { h.x = tw.x + 40; h.y = tw.y + 50 } else { h.x = tw.x + 420; h.y = tw.y + 50 }
    e.x = h.x + 125; e.y = h.y; const hp0 = h.hp; let fought = 0, minD = 1e9;
    for (let i = 0; i < 40; i++) { await new Promise(r => setTimeout(r, 100)); D.units = D.units.filter(o => o.hero || o.tw); if (D.t < e.fgE) fought = 1; minD = Math.min(minD, Math.hypot(e.x - h.x, e.y - h.y)) }
    return { where, fought, minD: Math.round(minD), hit: h.hp < hp0 - 1 };
  }, where);
  const a = await run('tower'), b = await run('open');
  const sp = await page.evaluate(async () => {
    const G = window.__G, D = G.DU, h = D.H[1].u, e = D.H[-1].u; D.units = D.units.filter(o => o.hero || o.tw);
    const meas = async (slow) => { e.x = 1100; e.hp = e.hpMax * .2; e.ret = 1; e.slowT = slow; await new Promise(r => setTimeout(r, 300)); const x0 = e.x, t0 = D.t; await new Promise(r => setTimeout(r, 1200)); return (e.x - x0) / (D.t - t0) };
    h.x = 300; const v = await meas(0), vs = await meas(9); const es = e.d.spd;
    return { frostRetreat: Math.round(v), slowed: Math.round(vs), heroWalk: Math.round(h.d.spd * 2.4), frostSpd: es, heroSpd: h.d.spd };
  });
  console.log(JSON.stringify({ a, b, sp }));
  const bad = a.fought || a.hit || !b.fought || !(sp.frostRetreat >= sp.heroWalk) || !(sp.slowed < sp.frostRetreat * .7);
  console.log(errors.length || bad ? 'CHASE FAIL ' + JSON.stringify(errors) : 'CHASE OK');
  await browser.close(); process.exit(errors.length || bad ? 1 : 0);
})();
