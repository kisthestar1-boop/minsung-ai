// skill: 스킬을 누를 수 있는 시간이 충분한가(마나 회복·때리면 마나·각인 준비 고리)를 잰다.
// 사용: node sprout/tools/skill.js [찍는폴더=/tmp/sprout-skill]
const { open, enterLol } = require('./lib.js');
const DIR = process.argv[2] || '/tmp/sprout-skill';
(async () => {
  require('fs').mkdirSync(DIR, { recursive: true });
  const { browser, page, errors } = await open('landscape');
  await enterLol(page);
  if (process.env.LOLT) await page.evaluate(T => Object.assign(window.LOLT, T), JSON.parse(process.env.LOLT));
  const out = await page.evaluate(() => {
    const G = window.__G, D = G.DU, Hh = D.H[1], u = Hh.u, R = {};
    window.requestAnimationFrame = () => 0; // 실시간 루프를 멈추고 tick만 쓴다
    const run = s => { for (let i = 0; i < s * 30; i++) { if (D.pick) G.duelPick(0); u.hp = u.hpMax; G.tick(1, 1000 / 30) } };
    // ① 가만히 서 있을 때 10초 동안 차는 마나(적이 없는 우리 성 옆)
    u.mp = 0; const x0 = u.x; run(10); R.regen10 = +u.mp.toFixed(1);
    // ② 각인을 배우고, 적 옆에서 20초 동안 공격만 할 때 차는 마나(때리면 마나)
    Hh.psk.pmark = 1; const foe = D.units.find(o => o.side < 0 && !o.tw && !o.hero && o.hp > 0);
    if (foe) { u.x = foe.x - 40; u.y = foe.y } u.mp = 0; G.K.hit = 1; run(20); G.K.hit = 0; R.fight20 = +u.mp.toFixed(1);
    // ③ 20초 싸우는 동안 각인을 준비될 때마다 누르면 몇 번 쓰나(처음 마나는 가득)
    u.mp = u.mpMax; let casts = 0, prev = 0; G.K.hit = 1;
    for (let i = 0; i < 40 * 30; i++) { if (D.pick) G.duelPick(0); u.hp = u.hpMax; if (foe && foe.hp <= 0) { const f2 = D.units.find(o => o.side < 0 && !o.tw && o.hp > 0 && !(o.spawnT > 0)); if (f2 && Math.hypot(f2.x - u.x, f2.y - u.y) > 60) { u.x = f2.x - 40; u.y = f2.y } } if ((u.skT.pmark || 0) <= 0 && u.mp >= 60) G.P.hx = 1; G.tick(1, 1000 / 30); const a = u.skT.pmark || 0; if (a > prev + 1) casts++; prev = a }
    G.K.hit = 0; R.casts40 = casts; R.mpEnd = +u.mp.toFixed(0); R.mpMax = u.mpMax; R.lv = Hh.lv;
    return R;
  });
  // ④ 준비 고리: 적이 사거리 안이고 마나가 있으면 켜지고, 마나가 없으면 꺼진다
  const ring = async mp => { await page.evaluate(mp => { const G = window.__G, D = G.DU, u = D.H[1].u; u.hp = u.hpMax; u.mp = mp; u.skT.pmark = 0; if (D.pick) G.duelPick(0); G.tick(1, 16) }, mp); return page.evaluate(() => window.__G.DU.mkRdy) };
  out.ringOn = await ring(200); await page.screenshot({ path: DIR + '/ring-on.png' });
  out.ringOff = await ring(10); await page.screenshot({ path: DIR + '/ring-off.png' });
  // ⑤ 질주(22회차): 3레벨에는 잠겨 있고 'Lv4' 글이 보인다 → 4레벨에 배울 수 있다 → 쓰면 쿨이 dc(30)에서 줄어든다. 각인 숫자는 스킬 숫자(sk)로 뜨고 머리 위 🔥이 대상을 따라간다.
  out.dash = await page.evaluate(() => { const G = window.__G, D = G.DU, Hh = D.H[1], u = Hh.u, R = {}; Hh.psk.pdash = 0; Hh.lv = 3; R.can3 = pCanLearn(Hh, 'pdash'); if (D.pick) G.duelPick(0); G.tick(1, 16); return R });
  await page.screenshot({ path: DIR + '/dash-locked.png' });
  Object.assign(out.dash, await page.evaluate(() => { const G = window.__G, D = G.DU, Hh = D.H[1], u = Hh.u, R = {}; Hh.lv = 4; R.can4 = pCanLearn(Hh, 'pdash'); Hh.psk.pdash = 1; u.mp = u.mpMax; u.skT.pdash = 0; G.P.hv = 1; G.tick(1, 33); R.cd0 = +(u.skT.pdash || 0).toFixed(1); for (let i = 0; i < 90; i++) { if (D.pick) G.duelPick(0); u.hp = u.hpMax; G.tick(1, 1000 / 30) } R.cd3 = +(u.skT.pdash || 0).toFixed(1);
    const f = D.units.filter(o => o.side < 0 && !o.tw && o.hp > 0 && !(o.spawnT > 0)).sort((a, b) => Math.hypot(a.x - u.x, a.y - u.y) - Math.hypot(b.x - u.x, b.y - u.y))[0]; if (f) { for (const o of D.units) if (o.side < 0 && !o.tw && o.hp > 0 && Math.hypot(o.x - f.x, o.y - f.y) < 320) o.hp = o.hpMax = 99999; /* 28회차: 게임이 고른 대상이 한 방에 죽어 표시가 지워지지 않게 둘레 적을 모두 튼튼하게 */ f.hp = f.hpMax = 99999; u.x = f.x - 60; u.y = f.y; u.mp = u.mpMax; u.skT.pmark = 0; G.P.hx = 1; for (let i = 0; i < 20; i++) { u.hp = u.hpMax; G.tick(1, 1000 / 30) } R.skNum = D.fx.filter(q => q.mp && q.sk).length; R.mark = D.fx.some(q => q.fo && q.fo.hp > 0) ? 1 : 0 } return R }));
  await page.screenshot({ path: DIR + '/brand.png' });
  out.dashOk = out.dash.can3 === false && out.dash.can4 === true && out.dash.cd0 > 25 && out.dash.cd0 <= 30 && out.dash.cd3 < out.dash.cd0 - 2 && out.dash.skNum >= 1 && out.dash.mark === 1;
  out.ok = out.ringOn === 1 && out.ringOff === 0 && out.casts40 >= 4 && out.dashOk;
  console.log(JSON.stringify(out), errors.length ? 'ERRORS ' + errors.join('|') : '', out.ok ? 'SKILL OK' : 'SKILL FAIL');
  await browser.close();
})();
