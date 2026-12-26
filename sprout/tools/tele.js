// tele: 31회차. 안쪽 방어탑의 '미리 보이는 한 방'(붉은 원이 tvw초 보이고 터짐, 손잡이 tv = 간격 초, 0이면 끔)과
// 잠긴 스킬 알림('질주 4레벨에 열려요')이 한 판에 2번까지만 뜨는지 본다.
// 사용: node sprout/tools/tele.js [찍는폴더]
const { open, enterLol } = require('./lib.js');
const DIR = process.argv[2] || '/tmp/sprout-shots';
(async () => {
  require('fs').mkdirSync(DIR, { recursive: true });
  const { browser, page, errors } = await open('landscape');
  await enterLol(page); await page.waitForTimeout(3700);
  const pick = () => page.evaluate(() => { const G = window.__G; if (G.DU.pick) G.duelPick(0) });
  // 잠긴 질주 버튼을 6번 누른다 → 알림은 2번만
  let lk = 0;
  for (let i = 0; i < 6; i++) { await pick(); await page.evaluate(() => { window.__G.DU.banner = null; window.__G.P.hv = 1 }); await page.waitForTimeout(350); if (await page.evaluate(() => { const b = window.__G.DU.banner; return !!(b && /열려요/.test(b.txt)) })) lk++; await page.waitForTimeout(1300) }
  // 안쪽 탑 옆에 세우고 친다(가만히 서 있음 → 맞는다)
  await page.evaluate(() => { const G = window.__G, D = G.DU, u = D.H[1].u; if (D.pick) G.duelPick(0); Object.assign(window.LOLT, { tv: 5, tv0: 1 }); u.hpMax = u.hp = 1e5; D.banner = null;
    const t = D.units.filter(o => o.tw && o.side < 0 && o.inn && o.hp > 0).sort((a, b) => Math.abs(a.y - u.y) - Math.abs(b.y - u.y))[0]; t.hpMax = t.hp = 1e7; window.__tw = t; for (const o of D.units) if (o.tw && !o.inn && o.side < 0 && o.tr === t.tr) o.hp = 0; /* 33회차: 바깥 탑이 서 있으면 안쪽 탑은 막힘 */ for (const o of D.units) if (o.side < 0 && !o.tw) o.hp = 0; u.x = t.x - 60; u.y = t.y + 6; G.K.hit = 1 });
  const st = () => page.evaluate(() => { const G = window.__G, D = G.DU, u = D.H[1].u; if (D.pick) G.duelPick(0); G.K.hit = 1; const t = (D.tele || []).find(t => t.tv && !t.hit); return { n: D.tvN || 0, ht: D.tvHt || 0, dg: D.tvDg || 0, hp: u ? +(u.hp / u.hpMax).toFixed(3) : 0, tele: t ? [Math.round(t.x), Math.round(t.y), +t.t.toFixed(2)] : null, ux: u ? Math.round(u.x) : 0, bn: D.banner && D.banner.txt } });
  let a, shot = 0, bn = '';
  for (let i = 0; i < 60; i++) { await page.waitForTimeout(100); a = await st(); if (a.bn && /붉은 원/.test(a.bn)) bn = a.bn; if (a.tele && !shot && a.tele[2] < .7) { shot = 1; await page.screenshot({ path: DIR + '/tele-warn.png' }) } if (a.ht >= 1) break }
  const hit = a;
  // 다음 원은 걸어서 피한다(조이스틱 왼쪽)
  let b, dodged = 0;
  for (let i = 0; i < 90; i++) { await page.waitForTimeout(100); b = await st(); if (b.bn && /붉은 원/.test(b.bn)) bn = b.bn; if (b.tele) await page.evaluate(() => { window.__G.DU.stick = { ox: 200, oy: 300, dx: -1, dy: 0 }; window.__G.K.hit = 1 /* 35회차: 공격 버튼을 누른 채로도 붉은 원에서는 걸어 나갈 수 있어야 한다(tvm) */ }); else await page.evaluate(() => { window.__G.DU.stick = null }); if (b.dg >= 1) { if (!dodged) { dodged = 1; await page.screenshot({ path: DIR + '/tele-dodge.png' }) } break } }
  // 끄면(tv 0) 더 안 나온다
  await page.evaluate(() => { window.LOLT.tv = 0; const D = window.__G.DU, u = D.H[1].u; D.stick = null; u.x = window.__tw.x - 60; u.y = window.__tw.y + 6 });
  const n0 = (await st()).n; await page.waitForTimeout(7000); const c = await st();
  const ok = lk === 2 && hit.ht >= 1 && hit.hp < .9 && hit.hp > .7 && b.dg >= 1 && b.ht === hit.ht && c.n === n0 && /붉은 원/.test(bn) && !errors.length;
  console.log(JSON.stringify({ lockBanners: lk, hit, dodge: b, off: [n0, c.n], bn, errors }), ok ? 'TELE OK' : 'TELE FAIL');
  await browser.close(); process.exit(ok ? 0 : 1);
})();
