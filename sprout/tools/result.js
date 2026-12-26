// result: 협곡 대전 결과 화면(승리·패배·시간 끝)을 강제로 띄워 찍고, '한 판 더'가 눌리는지 본다.
// 사용: node sprout/tools/result.js [찍는폴더=/tmp/sprout-result] [portrait|landscape|pc]
const { open, enterLol } = require('./lib.js');
const DIR = process.argv[2] || '/tmp/sprout-result', KIND = process.argv[3] || 'landscape';
(async () => {
  require('fs').mkdirSync(DIR, { recursive: true });
  const { browser, page, errors } = await open(KIND);
  let bad = 0;
  for (const how of ['win', 'lose', 'time']) {
    await enterLol(page);
    await page.waitForTimeout(1500);
    await page.evaluate(h => { const D = window.__G.DU; if (h === 'win') window.__G.SV.lolRec = { k: 20, h: 0 }; if (h === 'lose') D.hk = 2; D.kills = 87; D.kH = 31; D.twK = 3; D.dth = h === 'lose' ? 4 : 1; if (h === 'win') D.foe.hp = 0; else if (h === 'lose') D.me.hp = 0; else { D.me.hp = D.me.max * .41; D.foe.hp = D.foe.max * .16; D.t = D.tl - .2 } }, how);
    await page.waitForFunction(() => window.__G.DU.done && window.__G.DU.T > 1.8, null, { timeout: 15000 });
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${DIR}/${KIND}-${how}.png` });
    const r = await page.evaluate(() => { const D = window.__G.DU; return { win: D.done.win, tm: D.done.tm, mp: D.done.mp, fp: D.done.fp, rc: D.done.rc } });
    // '한 판 더' 버튼 가운데를 눌러 새 판이 시작되는지
    const P = await page.evaluate(() => { const G = window.__G, cv = document.getElementById('c'), k = cv.clientWidth / G.W; const py = Math.max(24, Math.min(84, (G.H - 340) / 2)), x = G.W / 2, y = py + 258 + 32; const lx = cv.offsetLeft + x * k, ly = cv.offsetTop + y * k; return (typeof ROT !== 'undefined' && ROT) ? { x: innerWidth - ly, y: lx } : { x: lx, y: ly } });
    const sx = P.x, sy = P.y;
    if (KIND === 'pc') await page.mouse.click(sx, sy); else await page.touchscreen.tap(sx, sy);
    await page.waitForTimeout(700);
    const again = await page.evaluate(() => { const D = window.__G.DU; return !D.done && D.mode === 'lol' });
    console.log(how, JSON.stringify(r), 'again:', again);
    if (how === 'win' && !(r.rc && r.rc[1])) bad++; if (how === 'lose' && !(r.rc && r.rc[4] && !r.rc[1])) bad++; // 28회차: 내 최고 기록(처치·서리 잡음)을 넘으면 칸에 별
    if (!again || (how === 'win') !== r.win && how !== 'time') bad++;
  }
  console.log(errors.length || bad ? 'RESULT FAIL ' + JSON.stringify(errors) : 'RESULT OK');
  await browser.close(); process.exit(errors.length || bad ? 1 : 0);
})();
