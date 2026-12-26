// hint: 29회차에 넣은 세 가지를 본다. ① 바깥 탑이 살아 있는데 안쪽 탑 옆에 서면 '바깥 방어탑부터' 화살표 ② 공성 막대가 눈금을 지날 때 '+3 🪙' ③ 보물 금화(cg)·오래된 보물 화살표 흐림
// 사용: node sprout/tools/hint.js [찍는폴더=/tmp/sprout-hint]
const { open, enterLol } = require('./lib.js');
const DIR = process.argv[2] || '/tmp/sprout-hint';
(async () => {
  require('fs').mkdirSync(DIR, { recursive: true });
  const { browser, page, errors } = await open('landscape');
  await enterLol(page); await page.waitForTimeout(3600);
  const r = {};
  const ob = () => page.evaluate(() => { const D = window.__G.DU; if (D.pick) window.__G.duelPick(0); return D.obN || 0 });
  // ① 안쪽 탑 옆, 바깥 탑 살아 있음
  await page.evaluate(() => { const G = window.__G, D = G.DU, u = D.H[1].u; if (D.pick) G.duelPick(0); u.hpMax = u.hp = 1e6; const t = D.units.filter(o => o.tw && o.side < 0 && o.inn && o.hp > 0).sort((a, b) => Math.abs(a.y - u.y) - Math.abs(b.y - u.y))[0]; window.__it = t; u.x = t.x - 80; u.y = t.y; window.__ot = D.units.find(o => o.tw && o.side < 0 && !o.inn && o.hp > 0 && o.tr === t.tr) });
  // 30회차: 바깥 탑이 더 가까운 자리(바깥 탑을 치는 중)에서는 화살표가 안 뜬다
  await page.evaluate(() => { const u = window.__G.DU.H[1].u, o = window.__ot; u.x = o.x + 30; u.y = o.y }); await page.waitForTimeout(200); { const z = await ob(); await page.waitForTimeout(700); r.obAtOuter = (await ob()) - z }
  await page.evaluate(() => { const u = window.__G.DU.H[1].u, t = window.__it; u.x = t.x + 50; u.y = t.y });
  const a0 = await ob(); await page.waitForTimeout(900); r.obOn = (await ob()) - a0; await page.screenshot({ path: DIR + '/outer-first.png' });
  // 바깥 탑이 무너지면 꺼짐
  await page.evaluate(() => { const D = window.__G.DU, t = window.__it; for (const o of D.units) if (o.tw && o.side < 0 && !o.inn && o.tr === t.tr) { o.hp = 0; o.dead = 1 } });
  await page.waitForTimeout(300); const a1 = await ob(); await page.waitForTimeout(700); r.obOff = (await ob()) - a1;
  // ② 눈금 지날 때
  r.sg = await page.evaluate(() => { const D = window.__G.DU, t = window.__it, u = D.H[1].u; u.x = t.x - 70; t.hp = t.hpMax * 2 / 3 + 2; const e0 = D.en; duelHit(t, 400, 1); return { e0, e1: D.en, pst: t.pst } });
  await page.waitForTimeout(350); r.sgf = await page.evaluate(() => +(window.__G.DU.sgf || 0).toFixed(2)); await page.screenshot({ path: DIR + '/notch.png' });
  await page.waitForTimeout(1600); r.sgfEnd = await page.evaluate(() => +(window.__G.DU.sgf || 0).toFixed(2));
  // ③ 보물
  r.ch = await page.evaluate(() => { const D = window.__G.DU, u = D.H[1].u; D.chest = null; D.chT = 0; return 1 });
  await page.waitForTimeout(300);
  await page.evaluate(() => { const D = window.__G.DU, u = D.H[1].u; D.chest.age = 25; u.x = 300; u.y = D.chest.y });
  await page.waitForTimeout(700); await page.screenshot({ path: DIR + '/chest-old.png' });
  r.gold = await page.evaluate(() => { const D = window.__G.DU, u = D.H[1].u; D.en = 100; u.x = D.chest.x; u.y = D.chest.y; return 1 });
  await page.waitForTimeout(400); r.gold = await page.evaluate(() => window.__G.DU.en - 100); r.chestGone = await page.evaluate(() => !window.__G.DU.chest);
  const ok = r.obOn > 20 && r.obAtOuter === 0 && r.obOff === 0 && r.sg.pst === 1 && r.sg.e1 - r.sg.e0 === 3 && r.sgf > .5 && r.sgfEnd <= 0 && r.gold >= 14 && r.gold <= 20 && r.chestGone;
  console.log(JSON.stringify(r), errors.length ? 'ERRORS ' + errors.join('|') : '', ok && !errors.length ? 'HINT OK' : 'HINT FAIL');
  await browser.close(); process.exit(ok && !errors.length ? 0 : 1);
})();
