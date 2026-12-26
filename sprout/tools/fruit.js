// fruit: 회복 열매 표시(바닥 고리·초록 십자·이름표·먹은 뒤 흐리게)와 첫 알림, 서리의 '늦게 물러나는 실수'(LOLT.fm)를 확인한다.
// 사용: node sprout/tools/fruit.js [찍는폴더=/tmp/sprout-fruit]
const { open, enterLol } = require('./lib.js');
const DIR = process.argv[2] || '/tmp/sprout-fruit';
(async () => {
  require('fs').mkdirSync(DIR, { recursive: true });
  const { browser, page, errors } = await open('landscape');
  await enterLol(page);
  await page.waitForTimeout(1500);
  const far = () => page.evaluate(() => { const G = window.__G, D = G.DU, u = D.H[1].u; if (D.pick) G.duelPick(0); for (const o of D.units) if (o.side < 0 && !o.tw && u && Math.abs(o.x - u.x) < 420) o.x = G.geo().DW - 60 });
  // 1) 체력 100%로 열매 옆(표시만 보임) → 2) 체력 50%로 옆(이름표) → 3) 밟아서 먹음(알림·회복) → 4) 먹은 뒤 흐린 열매
  const f0 = await page.evaluate(() => { const G = window.__G, D = G.DU, u = D.H[1].u, f = D.fruits[0]; u.x = f.x - 90; u.y = f.y + 10; u.hp = u.hpMax; return { n: D.fruits.length, x: Math.round(f.x), y: Math.round(f.y) } });
  for (let i = 0; i < 6; i++) { await far(); await page.waitForTimeout(200) }
  await page.screenshot({ path: DIR + '/1-full.png' });
  await page.evaluate(() => { const u = window.__G.DU.H[1].u; u.hp = u.hpMax * .5; u.htT = window.__G.DU.t });
  for (let i = 0; i < 4; i++) { await far(); await page.waitForTimeout(200) }
  await page.screenshot({ path: DIR + '/2-hurt.png' });
  const before = await page.evaluate(() => { const D = window.__G.DU, u = D.H[1].u, f = D.fruits[0]; u.hp = u.hpMax * .5; u.x = f.x; u.y = f.y; return u.hp / u.hpMax });
  await page.waitForTimeout(500);
  const after = await page.evaluate(() => { const D = window.__G.DU, u = D.H[1].u, f = D.fruits[0]; return { hp: +(u.hp / u.hpMax).toFixed(2), t: +f.t.toFixed(1), banner: D.banner && D.banner.txt, frN: D.frN } });
  await page.screenshot({ path: DIR + '/3-eat.png' });
  await page.evaluate(() => { const D = window.__G.DU, u = D.H[1].u, f = D.fruits[0]; u.x = f.x - 90 });
  for (let i = 0; i < 10; i++) { await far(); await page.waitForTimeout(200) }
  await page.screenshot({ path: DIR + '/4-eaten.png' });
  // 5) 서리의 실수: 체력을 25%로 떨어뜨리기를 30번, 물러나기까지 걸린 시간을 잰다(1초 늦는 비율이 fm 근처)
  const mis = await page.evaluate(async () => {
    const G = window.__G, D = G.DU; let late = 0, n = 0; const ts = [];
    for (let i = 0; i < 30; i++) {
      const f = D.H[-1].u; if (!f) { await new Promise(r => setTimeout(r, 300)); continue }
      f.hp = f.hpMax; f.ret = 0; f.rdT = null; await new Promise(r => setTimeout(r, 60));
      f.hp = f.hpMax * .25; const t0 = D.t; let t = null;
      for (let k = 0; k < 40; k++) { await new Promise(r => setTimeout(r, 50)); if (D.H[-1].u !== f) break; if (f.ret) { t = D.t - t0; break } f.hp = Math.max(f.hp, f.hpMax * .2) }
      if (t != null) { n++; ts.push(+t.toFixed(2)); if (t > .6) late++ }
    }
    return { n, late, fmN: D.fmN || 0, ts };
  });
  const ok = Math.abs(after.hp - Math.min(1, before + .3)) < .06 && after.t > 30 && /회복 열매/.test(after.banner || '') && mis.n >= 20 && mis.late >= 2 && mis.late <= mis.n * .7 && !errors.length;
  console.log(JSON.stringify({ f0, before, after, mis, errors }));
  console.log(ok ? 'FRUIT OK' : 'FRUIT FAIL');
  await browser.close(); process.exit(ok ? 0 : 1);
})();
