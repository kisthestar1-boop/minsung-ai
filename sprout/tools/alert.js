// alert: 36회차. ① 내 영웅이 멀리 있을 때 우리 방어탑(체력 60% 아래)이 맞으면 '⚠ 우리 ○○ 방어탑이 공격받아요'(손잡이 ua 450 = 거리, uag 25 = 쉬는 초, ua 0이면 끔)
// ② 아래 경고 글이 떠 있는 동안에는 장비 알림을 미룬다(D.bwT) ③ 체력이 lwm(35%) 아래면 공격을 누른 채(u.lun)로도 왼쪽(우리 편)으로는 걸어 나간다.
// 사용: node sprout/tools/alert.js
const { open, enterLol } = require('./lib.js');
(async () => {
  const { browser, page, errors } = await open('landscape');
  await enterLol(page); await page.waitForTimeout(3700);
  const r = await page.evaluate(() => {
    const G = window.__G, D = G.DU, u = D.H[1].u; D.goHint = 1; D.shopHint = 1;
    const step = n => { for (let i = 0; i < n; i++) { if (D.pick) G.duelPick(0); G.tick(1, 1000 / 60) } }, cur = () => D.banner && D.banner.txt;
    const o = {}; step(30);
    const tws = D.units.filter(q => q.tw && q.side > 0 && !q.inn).sort((a, b) => a.y - b.y); o.tr = tws.map(q => q.tr); // 위→아래 순서가 0,1,2 여야 이름이 맞다
    const tw = tws[0]; u.hpMax = u.hp = 1e7;
    // 1) 영웅이 멀리, 탑 체력 50% → 알림
    u.x = tw.x + 900; D.banner = null; D.bnQ = []; tw.hp = tw.hpMax * .5; duelHit(tw, 1, -1); o.far = cur(); o.n1 = D.uaN || 0;
    // 2) 쉬는 시간 안에는 다시 안 뜸
    D.banner = null; duelHit(tw, 1, -1); o.again = cur();
    // 3) 영웅이 탑 옆이면 안 뜸
    D.uaT = 0; u.x = tw.x + 60; u.y = tw.y; D.banner = null; duelHit(tw, 1, -1); o.near = cur();
    // 4) 탑 체력이 넉넉하면 안 뜸
    u.x = tw.x + 900; tw.hp = tw.hpMax * .9; D.banner = null; duelHit(tw, 1, -1); o.full = cur();
    // 4-2) 44회차: 탑 체력 70%에서도 알림(손잡이 uah .75 — 돌아갈 시간을 더 준다). uah .6이면 예전처럼 안 뜸
    D.uaT = 0; tw.hp = tw.hpMax * .7; D.banner = null; duelHit(tw, 1, -1); o.h70 = cur(); D.uaT = 0; { const kh = LOLT.uah; LOLT.uah = .6; D.banner = null; tw.hp = tw.hpMax * .7; duelHit(tw, 1, -1); o.h70old = cur(); LOLT.uah = kh; D.uaT = 0 }
    // 5) 끄면 안 뜸
    const k = LOLT.ua; LOLT.ua = 0; tw.hp = tw.hpMax * .5; duelHit(tw, 1, -1); o.off = cur(); LOLT.ua = k; tw.hp = tw.hpMax;
    // 6) 공격을 누른 채 걷기: 체력 20%·왼쪽 → 움직임, 체력 100% → 제자리, 체력 20%·오른쪽 → 제자리
    const walk = (hp, dx) => { u.x = 900; u.hpMax = 1e7; u.hp = 1e7 * hp; const x0 = u.x; for (let i = 0; i < 30; i++) { u.lun = 1; D.stick = { dx, dy: 0 }; G.tick(1, 1000 / 60) } D.stick = null; u.lun = 0; return Math.round(u.x - x0) };
    o.lowL = walk(.2, -1); o.fullL = walk(1, -1); o.lowR = walk(.2, 1);
    return o;
  });
  // 7) 41회차: 탑 알림이 뜬 지 8초 안에는 '서리가 우리 진영에…'가 안 뜨고, 침입 알림이 뜨면 탑 알림을 8초 쉰다
  const inv = async ago => { await page.evaluate(ago => { const D = window.__G.DU, e = D.H[-1].u; e.x = 300; e.hp = e.hpMax; e.dead = 0; D.frInT = 0; D.uaT = 0; D.uaL = D.t - ago; D.banner = null; D.bnQ = [] }, ago); await page.waitForTimeout(250); return page.evaluate(() => { const D = window.__G.DU; return { bn: D.banner && D.banner.txt, hold: Math.round((D.uaT || 0) - D.t) } }) };
  r.inv2 = await inv(2); r.inv20 = await inv(20);
  const ok = r.tr.join() === '0,1,2' && /우리 위쪽 방어탑이 공격받아요/.test(r.far || '') && r.n1 === 1 && !r.again && !r.near && !r.full && /공격받아요/.test(r.h70 || '') && !r.h70old && !r.off && r.lowL < -20 && r.fullL === 0 && r.lowR === 0 && !/진영에 들어왔어요/.test(r.inv2.bn || '') && /진영에 들어왔어요/.test(r.inv20.bn || '') && r.inv20.hold >= 6 && !errors.length;
  console.log(JSON.stringify({ r, errors }), ok ? 'ALERT OK' : 'ALERT FAIL');
  await browser.close(); process.exit(ok ? 0 : 1);
})();
