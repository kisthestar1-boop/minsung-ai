// sbdim: 38회차. 영웅(나·서리)이 오른쪽 위 점수판·미니맵 밑에 서면 그 판이 흐려진다(D.sbA·D.mmA .45). 멀리 있으면 1.
// 사용: node sprout/tools/sbdim.js [찍을 파일]
const { open, enterLol } = require('./lib.js');
(async () => {
  const { browser, page, errors } = await open('landscape');
  await enterLol(page); await page.waitForTimeout(3700);
  const r = await page.evaluate(async () => {
    const G = window.__G, D = G.DU, u = D.H[1].u, e = D.H[-1].u; D.goHint = 1; D.shopHint = 1;
    const raf = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    const o = {}; for (let i = 0; i < 30; i++) G.tick(1, 1000 / 60); u.hpMax = u.hp = 1e7; e.hpMax = e.hp = 1e7;
    await raf(); o.far = [D.sbA, D.mmA];
    // 서리를 화면 오른쪽 위(점수판 밑)로 옮긴다: 화면 좌표를 거꾸로 풀어 찾는다
    const W = G.W; let best = null;
    for (let x = u.x; x < u.x + 900; x += 10) for (let y = e.y - 400; y < e.y + 400; y += 10) { const q = w2s(x, y); if (q[0] > W - 120 && q[0] < W - 80 && q[1] > 60 && q[1] < 110) best = [x, y] }
    o.best = best; if (best) { e.x = best[0]; e.y = best[1]; e.vx = e.vy = 0 }
    await raf(); o.near = [D.sbA, D.mmA]; o.q = w2s(e.x, e.y);
    return o;
  });
  if (process.argv[2]) await page.screenshot({ path: process.argv[2] });
  const ok = r.far[0] === 1 && r.far[1] === 1 && r.near[0] === .45 && !errors.length;
  console.log(JSON.stringify({ r, errors }), ok ? 'SBDIM OK' : 'SBDIM FAIL');
  await browser.close(); process.exit(ok ? 0 : 1);
})();
