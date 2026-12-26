// sizes: 휴대폰 가로 화면(844x390)에서 누르는 범위(버튼)의 실제 화면 크기를 잰다. 구글 기준 48dp보다 작은 것을 찾는다.
// 사용: node sprout/tools/sizes.js [찍는폴더]   → 상태(제목·플레이·스킬 포인트·특성·장비·멈춤·결과)마다 버튼 목록과 48px 미만 표시
const { open } = require('./lib.js');
const DIR = process.argv[2] || '';
(async () => {
  const { browser, page, errors } = await open('landscape');
  if (DIR) require('fs').mkdirSync(DIR, { recursive: true });
  const grab = (name) => page.evaluate((name) => {
    const G = window.__G, cv = document.getElementById('c'), k = cv.clientWidth / G.W;
    const L = (typeof btnsP !== 'undefined' && btnsP.length ? btnsP : btns).filter(b => !(b.w >= G.W * .9 && b.h >= G.H * .9) && (b.act || b.id || b.t)); // 이름 없는 네모(병사 누르기)는 뺀다
    return { name, k: +k.toFixed(3), list: L.map(b => ({ id: b.act || b.id || b.t || '', w: Math.round(b.w * k), h: Math.round(b.h * k), x: Math.round(b.x * k), y: Math.round(b.y * k) })) };
  }, name);
  const out = [];
  const snap = async (name) => { await page.waitForTimeout(350); const g = await grab(name); out.push(g); if (DIR) await page.screenshot({ path: DIR + '/size-' + name + '.png' }) };
  await page.waitForTimeout(700); await snap('title');
  const vp = page.viewportSize(); await page.touchscreen.tap(vp.width / 2, vp.height / 2);
  await page.waitForFunction(() => { const D = window.__G.DU; return window.__G.scene === 'duel' && D && D.mode === 'lol' && !D.wait && D.H[1].u }, null, { timeout: 40000 });
  await page.waitForTimeout(1500); await snap('play');
  // 레벨을 올려 특성 창과 스킬 포인트(초록 +)를 띄운다
  await page.evaluate(() => { const D = window.__G.DU, Hh = D.H[1]; Hh.u.hp = Hh.u.hpMax = 99999; D.en = 500 });
  await page.waitForFunction(() => { const G = window.__G, D = G.DU; if (!D.pick && D.H[1].lv < 2) { D.H[1].xp = (D.H[1].xp || 0) + 50 } return !!D.pick }, null, { timeout: 30000, polling: 200 }).catch(() => { });
  await snap('pick');
  await page.evaluate(() => { const G = window.__G; if (G.DU.pick) G.duelPick(0) });
  await page.evaluate(() => { window.SHF = 0; const G = window.__G; G.P.hx = 1 }); await page.waitForTimeout(300); // 스킬 하나 배우기
  await page.evaluate(() => { const D = window.__G.DU; D.H[1].lv += 2 }); await snap('learn');
  await page.evaluate(() => { const b = btns.find(b => b.act === 'shop' || b.id === 'shop'); if (b) b.cb() }); await snap('shop');
  await page.evaluate(() => { const b = btns.find(b => b.act === 'shop' || b.id === 'shop'); if (b && window.__G.DU.shop) b.cb(); window.__G.DU.pz = 1 }); await snap('pause');
  await page.evaluate(() => { const D = window.__G.DU; D.pz = 0; D.foe.hp = 0 });
  await page.waitForFunction(() => window.__G.DU.done && window.__G.DU.T > 2, null, { timeout: 15000 }).catch(() => { });
  await snap('result');
  let small = 0;
  for (const g of out) { console.log('== ' + g.name + ' (k=' + g.k + ')'); for (const b of g.list) { const s = Math.min(b.w, b.h) < 44; if (s) small++; console.log((s ? '  ! ' : '    ') + b.w + 'x' + b.h + ' @' + b.x + ',' + b.y + ' ' + b.id) } }
  console.log('44px 미만:', small, errors.length ? 'ERRORS ' + JSON.stringify(errors) : '');
  await browser.close();
})();
