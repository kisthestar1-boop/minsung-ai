// castle: 32회차. ① 서리 성을 칠 때의 붉은 원(손잡이 tvc = 간격 초, 기본 0 = 끔) ② 특성 창을 닫은 직후 붉은 원에 피할 틈(tvg초)이 남는지 본다.
// 사용: node sprout/tools/castle.js [찍는폴더]
const { open, enterLol } = require('./lib.js');
const DIR = process.argv[2] || '/tmp/sprout-shots';
(async () => {
  require('fs').mkdirSync(DIR, { recursive: true });
  const { browser, page, errors } = await open('landscape');
  await enterLol(page); await page.waitForTimeout(3700);
  // 적 방어탑을 모두 없애고 성 앞에 세운다
  await page.evaluate(() => { const G = window.__G, D = G.DU, u = D.H[1].u; if (D.pick) G.duelPick(0); Object.assign(window.LOLT, { tvc: 5, tv0: 1, tv: 0 }); u.hpMax = u.hp = 1e5; D.foe.hpMax = D.foe.hp = 1e9; for (const o of D.units) if (o.side < 0) o.hp = 0; u.x = dRX() - 90; u.y = MIDY() + 40; G.K.hit = 1 });
  const st = () => page.evaluate(() => { const G = window.__G, D = G.DU, u = D.H[1].u; if (D.pick) G.duelPick(0); G.K.hit = 1; for (const o of D.units) if (o.side < 0 && !o.tw) o.hp = 0; if (u && !D.stick && Math.abs(u.x - (dRX() - 90)) > 60) { u.x = dRX() - 90; u.y = MIDY() + 40 } const t = (D.tele || []).find(t => t.tv && !t.hit); return { n: D.czN || 0, ht: D.tvHt || 0, dg: D.tvDg || 0, hp: u ? +(u.hp / u.hpMax).toFixed(3) : 0, tele: t ? +t.t.toFixed(2) : null, cz: D.czT != null } });
  let a, shot = 0;
  for (let i = 0; i < 80; i++) { await page.waitForTimeout(100); a = await st(); if (a.tele != null && !shot && a.tele < .7) { shot = 1; await page.screenshot({ path: DIR + '/castle-warn.png' }) } if (a.ht >= 1) break }
  // 끄면 더 안 나온다
  await page.evaluate(() => { window.LOLT.tvc = 0 }); const n0 = (await st()).n; await page.waitForTimeout(6500); const c = await st();
  // 특성 창을 닫으면 터지기 직전인 원에 tvg초가 남는다
  const g = await page.evaluate(() => { const G = window.__G, D = G.DU, u = D.H[1].u; const t = { x: u.x, y: u.y, r: 62, t: .05, T: 1.2, dm: 1, side: -1, sh: 2, tv: 1 }; D.tele.push(t); D.pick = { tr: 1, ks: [Object.keys(TRT)[0]] }; G.duelPick(0); return [+t.t.toFixed(2), window.LOLT.tvg, !D.pick] });
  const ok = a.ht >= 1 && a.n >= 1 && a.hp < .9 && a.hp > .7 && c.n === n0 && g[0] === g[1] && g[2] && !errors.length;
  console.log(JSON.stringify({ hit: a, off: [n0, c.n], grace: g, errors }), ok ? 'CASTLE OK' : 'CASTLE FAIL');
  await browser.close(); process.exit(ok ? 0 : 1);
})();
