// deep: 살아 있는 적 방어탑을 지나 적 성 앞까지 들어갔을 때의 안내(아래 글 + '방어탑부터' 화살표)와, 서리가 자기 성 옆에서 회복할 때의 초록 ✚ 를 확인한다.
// 사용: node sprout/tools/deep.js [찍는폴더=/tmp/sprout-deep]
const { open, enterLol } = require('./lib.js');
const DIR = process.argv[2] || '/tmp/sprout-deep';
(async () => {
  require('fs').mkdirSync(DIR, { recursive: true });
  const { browser, page, errors } = await open('landscape');
  await enterLol(page);
  await page.waitForTimeout(1500);
  const hold = (dx, hp) => page.evaluate(([dx, hp]) => { const G = window.__G, D = G.DU, u = D.H[1].u, r = D.H[-1].u; if (D.pick) G.duelPick(0); if (u) { u.x = dRX() - dx; u.y = MIDY() + 30; u.hp = u.hpMax * hp } if (r) { r.x = dRX() - 44; r.hp = Math.min(r.hp, r.hpMax * .5) } }, [dx, hp]);
  const st = () => page.evaluate(() => { const D = window.__G.DU; return { dzN: D.dzN || 0, plus: D.fx.filter(f => f.txt === '✚').length, open: castleOpen(1) } });
  const out = {};
  // 1) 성 앞 150: 안내가 떠야 한다
  for (let i = 0; i < 8; i++) { await hold(150, .9); await page.waitForTimeout(200) }
  out.deep = await st(); await page.screenshot({ path: DIR + '/1-deep.png' });
  // 1-1) 41회차: 서리가 알약 자리(영웅 옆 92)에 서면 알약이 서리 머리를 비켜야 한다(D.dzMv)
  const cover = sg => page.evaluate(sg => { const G = window.__G, D = G.DU, u = D.H[1].u, r = D.H[-1].u; if (D.pick) G.duelPick(0); u.x = dRX() - 150; u.y = MIDY() + 30; u.hp = u.hpMax * .9; r.x = u.x + sg * 92; r.y = u.y + 30; r.hp = r.hpMax; return D.dzMv || 0 }, sg);
  let mv = 0; for (const sg of [-1, 1]) { const a0 = await cover(sg); for (let i = 0; i < 5; i++) { await cover(sg); await page.waitForTimeout(120) } const a1 = await cover(sg); if (a1 - a0 > mv) { mv = a1 - a0; await page.screenshot({ path: DIR + '/1b-cover.png' }) } }
  out.pillMoves = mv;
  // 2) 성에서 600 떨어진 곳: 안내가 꺼져야 한다
  await hold(600, .9); await page.waitForTimeout(100); const n0 = (await st()).dzN; for (let i = 0; i < 6; i++) { await hold(600, .9); await page.waitForTimeout(200) }
  const s2 = await st(); out.farOff = s2.dzN === n0; await page.screenshot({ path: DIR + '/2-far.png' });
  // 3) 한 길의 방어탑을 모두 없애면(성이 열리면) 안내가 꺼져야 한다
  await page.evaluate(() => { const D = window.__G.DU; for (const o of D.units) if (o.tw && o.side < 0 && o.tr === 1) o.hp = 0 });
  await page.waitForTimeout(600); const n1 = (await st()).dzN; for (let i = 0; i < 6; i++) { await hold(150, .9); await page.waitForTimeout(200) }
  const s3 = await st(); out.openOff = s3.open && s3.dzN - n1 < 2; await page.screenshot({ path: DIR + '/3-open.png' });
  // 4) 체력 20%로 회복 열매에서 200 떨어진 곳: '🍑 열매' 화살표가 떠야 한다(우리 방어탑이 더 가까우면 안 뜸)
  const fpos = () => page.evaluate(() => { const G = window.__G, D = G.DU, u = D.H[1].u, f = D.fruits[0]; if (D.pick) G.duelPick(0); f.t = 0; u.x = f.x + 200; u.y = f.y - 40; u.hp = u.hpMax * .2; for (const o of D.units) if (o.side < 0 && !o.tw && Math.abs(o.x - u.x) < 420) o.x = G.geo().DW - 60; return D.fpN || 0 });
  for (let i = 0; i < 6; i++) { await fpos(); await page.waitForTimeout(200) }
  out.fruitArrow = await fpos(); await page.screenshot({ path: DIR + '/4-fruit.png' });
  out.ok = out.deep.dzN > 10 && out.pillMoves > 3 && out.deep.plus > 0 && out.farOff && out.openOff && out.fruitArrow > 5 && !errors.length;
  console.log(JSON.stringify({ out, errors })); console.log(out.ok ? 'DEEP OK' : 'DEEP FAIL');
  await browser.close();
})();
