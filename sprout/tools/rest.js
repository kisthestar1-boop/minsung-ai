// rest: 우리 방어탑 옆 휴식 회복(LOLT.th)과 '서리가 우리 탑 뒤에 서면 탑이 비친다'를 확인한다.
// 사용: node sprout/tools/rest.js [찍는폴더=/tmp/sprout-rest]
const { open, enterLol } = require('./lib.js');
const DIR = process.argv[2] || '/tmp/sprout-rest';
(async () => {
  require('fs').mkdirSync(DIR, { recursive: true });
  const { browser, page, errors } = await open('landscape');
  await enterLol(page);
  await page.waitForTimeout(1500);
  // 1) 영웅을 우리 바깥 방어탑 옆에 체력 30%로 세우고, 적을 멀리 치운 뒤 체력을 1초마다 본다
  const pos = await page.evaluate(() => {
    const G = window.__G, D = G.DU, u = D.H[1].u; if (D.pick) G.duelPick(0);
    const tws = D.units.filter(o => o.tw && o.side > 0 && o.hp > 0).sort((a, b) => b.x - a.x), t = tws.find(o => Math.abs(o.y - u.y) < 80) || tws[0];
    for (const o of D.units) if (o.side < 0 && !o.tw) { o.x = G.geo().DW - 60 }
    u.x = t.x - 50; u.y = t.y + 20; u.hp = u.hpMax * .3; window.__tw = t; return { tx: Math.round(t.x), ty: Math.round(t.y) };
  });
  const hp = [];
  for (let i = 0; i <= 10; i++) {
    hp.push(await page.evaluate(() => { const G = window.__G, D = G.DU, u = D.H[1].u; if (D.pick) G.duelPick(0); for (const o of D.units) if (o.side < 0 && !o.tw && Math.abs(o.x - u.x) < 500) o.x = G.geo().DW - 60; return [+D.t.toFixed(1), +(u.hp / u.hpMax).toFixed(2), u.rsN] }));
    if (i === 4) await page.screenshot({ path: DIR + '/rest.png' });
    await page.waitForTimeout(1000);
  }
  // 2) 맞는 동안에는 안 찬다: 체력을 조금씩 깎으면서 3초
  const hit = await page.evaluate(async () => { const G = window.__G, D = G.DU, u = D.H[1].u; u.hp = u.hpMax * .4; const a = []; for (let i = 0; i < 6; i++) { u.hp -= 1; await new Promise(r => setTimeout(r, 500)); a.push(+(u.hp / u.hpMax).toFixed(3)) } return a });
  // 3) 서리를 우리 탑 바로 뒤에 세운다
  await page.evaluate(() => { const G = window.__G, D = G.DU, t = window.__tw, f = D.H[-1].u, u = D.H[1].u; u.x = t.x - 120; u.y = t.y + 30; if (f) { f.x = t.x; f.y = t.y - 30; f.hp = f.hpMax; window.__f = f } });
  for (let i = 0; i < 14; i++) { await page.evaluate(() => { const t = window.__tw, f = window.__f; if (f) { f.x = t.x; f.y = t.y - 30 } }); await page.waitForTimeout(120) }
  const fd = await page.evaluate(() => +(window.__tw.fd || 1).toFixed(2));
  await page.screenshot({ path: DIR + '/frost-behind.png' });
  const gain = hp[hp.length - 1][1] - hp[0][1], still = Math.abs(hit[hit.length - 1] - hit[0]) < .02 || hit[hit.length - 1] < hit[0];
  const ok = gain > .25 && still && fd < .97 && !errors.length;
  console.log(JSON.stringify({ pos, hp, gain: +gain.toFixed(2), hit, fd, errors }));
  console.log(ok ? 'REST OK' : 'REST FAIL');
  await browser.close(); process.exit(ok ? 0 : 1);
})();
