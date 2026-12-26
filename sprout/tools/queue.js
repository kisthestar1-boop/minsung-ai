// queue: 35회차. 협곡 대전 알림 줄 세우기(손잡이 bq = 한 알림이 적어도 보이는 초, 0이면 끔).
// 긴 알림(1.3초 넘는 것)이 방금 뜬 알림을 1초 안에 덮으면 뒤로 미뤘다가 보여 준다. 짧은 답(마나 부족·쿨·배움)과 ❗는 바로 뜬다.
// 사용: node sprout/tools/queue.js
const { open, enterLol } = require('./lib.js');
(async () => {
  const { browser, page, errors } = await open('landscape');
  await enterLol(page); await page.waitForTimeout(3700);
  const r = await page.evaluate(() => {
    const G = window.__G, D = G.DU, u = D.H[1].u; u.hpMax = u.hp = 1e7; D.goHint = 1; D.shopHint = 1;
    const step = n => { for (let i = 0; i < n; i++) { if (D.pick) G.duelPick(0); G.tick(1, 1000 / 60) } }, cur = () => D.banner && D.banner.txt;
    const o = {}; step(240); D.banner = null; D.bnQ = []; step(2);
    // 1) A가 뜬 지 0.2초 뒤 B·C가 연달아 → A 1초, B 1초 이상, C 순서로
    D.banner = { t: 2, txt: 'A', small: 1 }; step(12); D.banner = { t: 2, txt: 'B', small: 1 }; step(6); o.a1 = cur(); D.banner = { t: 1.6, txt: 'C', small: 1 }; step(6); o.a2 = cur();
    step(40); o.b = cur(); step(62); o.c = cur(); step(110); o.end = cur();
    // 2) 짧은 답(0.9초)은 바로 덮는다
    D.banner = { t: 2, txt: 'A', small: 1 }; step(6); D.banner = { t: .9, txt: 'S', small: 1 }; step(2); o.short = cur(); step(70);
    // 3) ❗는 바로 덮는다
    D.banner = { t: 2, txt: 'A', small: 1 }; step(6); D.banner = { t: 2, txt: '❗ X', small: 1 }; step(2); o.warn = cur(); step(130);
    // 4) 1초 넘게 보인 알림은 예전처럼 바로 바뀐다
    D.banner = { t: 3, txt: 'A', small: 1 }; step(70); D.banner = { t: 2, txt: 'B', small: 1 }; step(2); o.old = cur(); step(130);
    // 5) 끄면(bq 0) 예전처럼
    const k = LOLT.bq; LOLT.bq = 0; D.banner = { t: 2, txt: 'A', small: 1 }; step(6); D.banner = { t: 2, txt: 'B', small: 1 }; step(2); o.off = cur(); LOLT.bq = k; o.bq = k;
    return o;
  });
  const ok = r.a1 === 'A' && r.a2 === 'A' && r.b === 'B' && r.c === 'C' && !r.end && r.short === 'S' && r.warn === '❗ X' && r.old === 'B' && r.off === 'B' && !errors.length;
  console.log(JSON.stringify({ r, errors }), ok ? 'QUEUE OK' : 'QUEUE FAIL');
  await browser.close(); process.exit(ok ? 0 : 1);
})();
