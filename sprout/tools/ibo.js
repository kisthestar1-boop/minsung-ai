// ibo: 42회차. '🛡 막힘' 알약이 내 영웅 몸(또는 체력이 낮을 때 옆의 '탑에서 쉬어요'·'열매' 알약)을 가리면 옅어지는지(D.ibO, 손잡이 ibo 1 · 0이면 예전) 본다.
// 사용: node sprout/tools/ibo.js [찍는폴더]
const { open, enterLol } = require('./lib.js');
const DIR = process.argv[2] || '/tmp/sprout-shots';
(async () => {
  require('fs').mkdirSync(DIR, { recursive: true });
  const { browser, page, errors } = await open('landscape');
  await enterLol(page); await page.waitForTimeout(3700);
  const put = (dx, dy, hp) => page.evaluate(([dx, dy, hp]) => { const G = window.__G, D = G.DU, u = D.H[1].u; if (D.pick) G.duelPick(0); D.banner = null;
    const t = D.units.filter(o => o.tw && o.side < 0 && o.inn && o.hp > 0).sort((a, b) => Math.abs(a.y - u.y) - Math.abs(b.y - u.y))[0];
    for (const o of D.units) if (o.side < 0 && !o.tw) { o.x = t.x + 900; o.hp = o.hpMax }
    u.hpMax = 1e6; u.hp = 1e6 * hp; u.x = t.x + dx; u.y = t.y + dy; D.ibO = 0; D.ibS = 0 }, [dx, dy, hp]);
  const rd = () => page.evaluate(() => { const D = window.__G.DU; return [D.ibO || 0, D.ibS || 0] });
  const run = async (dx, dy, hp, shot) => { let r; for (let i = 0; i < 6; i++) { await put(dx, dy, hp); await page.waitForTimeout(120); r = await rd(); if (i === 4 && shot) await page.screenshot({ path: DIR + '/' + shot }) } return r };
  const over = await run(0, -70, 1, 'ibo-over.png');   // 탑 바로 위: 알약이 영웅 몸 위
  const far = await run(-200, 6, 1, 'ibo-far.png');   // 멀리: 그대로
  const lowS = await run(110, -70, .2, 'ibo-low.png'); // 체력 낮음: 옆 안내 알약 자리까지 비킴
  await page.evaluate(() => { window.LOLT.ibo = 0 }); const off = await run(0, -70, 1);
  const ok = over[0] > 0 && far[0] === 0 && far[1] > 0 && lowS[0] > 0 && off[0] === 0 && off[1] > 0 && !errors.length;
  console.log(JSON.stringify({ over, far, lowS, off, errors }), ok ? 'IBO OK' : 'IBO FAIL');
  await browser.close(); process.exit(ok ? 0 : 1);
})();
