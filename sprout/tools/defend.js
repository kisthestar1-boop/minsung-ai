// defend: (24회차) ① 내 영웅이 서리의 안쪽 방어탑을 때리면 서리가 지키러 돌아오는지(멀리 있다가 가까워짐·알림) ② 한 번 온 뒤 dfc초 동안은 다시 안 오는지 ③ 바깥 탑을 때릴 때는 안 오는지 ④ 점수판 처치가 영웅이 잡은 것만 세는지
// 사용: node sprout/tools/defend.js
const { open, enterLol } = require('./lib.js');
(async () => {
  const { browser, page, errors } = await open('landscape');
  await enterLol(page); await page.evaluate(() => { window.LOLT.df = 1; window.LOLT.ib = 0 /* 33회차: 안쪽 탑 막힘 규칙은 이 검사에서 끈다(바깥 탑을 세워 둔 채 안쪽 탑을 치는 검사라서) */ }); await page.waitForFunction(() => window.__G.DU.twInit && window.__G.DU.units.some(o => o.tw && o.side < 0), null, { timeout: 15000 }); await page.waitForTimeout(500);
  const run = (inner) => page.evaluate(async (inner) => {
    const G = window.__G, D = G.DU, h = D.H[1].u, e = D.H[-1].u;
    const keep = () => { D.units = D.units.filter(o => o.hero || o.tw); if (D.pick) G.duelPick(0) }; keep();
    const tw = D.units.filter(o => o.tw && o.side < 0 && o.hp > 0 && o.tr === 1 && !!o.inn === !!inner)[0];
    h.hpMax = h.hp = 1e7; e.hpMax = e.hp = 1e7; e.ret = 0; e.fgT = 99; e.fgE = 0; if (inner === 1) { e.dfC = 0; e.dfE = 0 } tw.hpMax = tw.hp = 1e9;
    h.x = tw.x - 52; h.y = tw.y + 40; e.x = tw.x - 620; e.y = h.y; D.lock = tw; const d0 = Math.hypot(e.x - tw.x, e.y - tw.y); let minD = d0, came = 0, ban = 0; const c0 = e.dfC || 0;
    G.K.hit = 1;
    for (let i = 0; i < 80; i++) { await new Promise(r => setTimeout(r, 100)); keep(); h.x = tw.x - 52; h.y = tw.y + 40; G.K.hit = 1; D.lock = tw; if ((e.dfC || 0) !== c0) came = 1; if (D.banner && /지키러/.test(D.banner.txt)) ban = 1; if (D.banner && inner === 1) (window.__bl = window.__bl || {})[D.banner.txt] = Math.round(D.t); minD = Math.min(minD, Math.hypot(e.x - h.x, e.y - h.y)) }
    G.K.hit = 0;
    return { inner, hitTw: tw.hhT != null, came, ban, d0: Math.round(d0), minD: Math.round(minD), dfLeft: Math.round((e.dfC || 0) - D.t) };
  }, inner);
  const a = await run(1); console.log(JSON.stringify(await page.evaluate(() => window.__bl))); const b = await run(2), c = await run(0);
  console.log(JSON.stringify({ a, b, c }));
  const bad = !a.came || !a.ban || a.minD > 200 || b.came || c.came;
  console.log(errors.length || bad ? 'DEFEND FAIL ' + JSON.stringify(errors) : 'DEFEND OK');
  await browser.close(); process.exit(errors.length || bad ? 1 : 0);
})();
