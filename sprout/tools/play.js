// 직접 플레이: 휴대폰 가로 화면(844x390)에서 터치(탭·끌기)로만, 실제 속도로 플레이하며 화면을 찍는다.
// 사용: node sprout/tools/play.js [초=130] [찍는폴더=/tmp/sprout-shots] [간격초=12] [portrait|landscape]
const { open } = require('./lib.js');
const fs = require('fs');
const SEC = +(process.argv[2] || 130), DIR = process.argv[3] || '/tmp/sprout-shots', EVERY = +(process.argv[4] || 12), KIND = process.argv[5] || 'landscape';
(async () => {
  fs.mkdirSync(DIR, { recursive: true });
  const { browser, page, errors } = await open(KIND);
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(p => ({ x: p.x, y: p.y, id: p.id || 0 })) });
  const vp = page.viewportSize();
  await page.waitForTimeout(800); await page.screenshot({ path: DIR + '/00-title.png' });
  await page.touchscreen.tap(vp.width / 2, vp.height / 2);
  await page.waitForFunction(() => { const D = window.__G.DU; return window.__G.scene === 'duel' && D && D.mode === 'lol' && !D.wait && D.H[1].u }, null, { timeout: 40000 });
  // 프레임 시간 재기
  await page.evaluate(() => { window.__ft = []; let l = performance.now(); const f = n => { window.__ft.push(n - l); l = n; requestAnimationFrame(f) }; requestAnimationFrame(f) });
  // 캔버스 좌표 → 화면 좌표
  const c2s = (x, y) => page.evaluate(([x, y]) => { const cv = document.getElementById('c'), k = cv.clientWidth / window.__G.W, lx = cv.offsetLeft + x * k, ly = cv.offsetTop + y * k; return (typeof ROT !== 'undefined' && ROT) ? { x: innerWidth - ly, y: lx } : { x: lx, y: ly } }, [x, y]);
  const look = () => page.evaluate(() => {
    const G = window.__G, D = G.DU, Hh = D.H[1], u = Hh.u, geo = G.geo();
    const es = u ? D.units.filter(o => o.side < 0 && o.hp > 0 && !o.dead && !(o.spawnT > 0)) : [];
    let near = null, bd = 1e9; for (const o of es) { const d = Math.hypot(o.x - u.x, (o.y - u.y) * 1.4); if (d < bd) { bd = d; near = o } }
    const B = (typeof btns !== 'undefined' ? btns : []).map(b => [Math.round(b.x), Math.round(b.y), Math.round(b.w), Math.round(b.h)]);
    const psk = Hh.psk || {};
    return { t: D.t, done: D.done, pick: !!D.pick, shop: !!D.shop, lv: Hh.lv, dead: Hh.dead > 0, hp: u ? u.hp / u.hpMax : 0, mp: u ? u.mp : 0, ux: u ? u.x : 0, uy: u ? u.y : 0, near: near ? { x: near.x, y: near.y, d: bd } : null, pts: Hh.lv - ((psk.pmark || 0) + (psk.pimmo || 0) + (psk.pfist || 0) + (psk.pdash || 0)), psk, cdMark: u ? (u.skT.pmark || 0) : 0, W: G.W, FB: geo.FB, DW: geo.DW, LY: geo.LY, kills: D.kills || 0, en: D.en, me: D.me.hp / D.me.max, foe: D.foe.hp / D.foe.max, B, banner: D.banner && D.banner.txt };
  });
  const log = []; let shotN = 1, lastShot = -99, stickOn = false, stickO = null, t0 = Date.now();
  const tapC = async (x, y) => { const p = await c2s(x, y); await touch('touchStart', [{ x: p.x, y: p.y, id: 5 }]); await page.waitForTimeout(40); await touch('touchEnd', []); if (stickOn) { stickOn = false } };
  while ((Date.now() - t0) / 1000 < SEC) {
    const s = await look();
    if (s.t - lastShot >= EVERY || s.done) { lastShot = s.t; await page.screenshot({ path: DIR + '/' + String(shotN++).padStart(2, '0') + '-t' + Math.round(s.t) + '.png' }); log.push({ t: +s.t.toFixed(0), lv: s.lv, hp: +s.hp.toFixed(2), kills: s.kills, en: Math.floor(s.en), me: +s.me.toFixed(2), foe: +s.foe.toFixed(2), banner: s.banner }) }
    if (s.done) break;
    const mx = s.W - 50, my = s.FB - 48;
    if (s.pick) { await page.waitForTimeout(1500); await page.screenshot({ path: DIR + '/' + String(shotN++).padStart(2, '0') + '-pick.png' }); const b = s.B.filter(b => b[2] > 100 && b[3] > 100)[0] || s.B[0]; if (b) await tapC(b[0] + b[2] / 2, b[1] + b[3] / 2); await page.waitForTimeout(300); continue }
    if (s.dead) { await page.waitForTimeout(500); continue }
    // 스킬 포인트가 있으면 스킬 버튼을 눌러 배운다(처음 배우는 것은 버튼, 올리는 것은 초록 +)
    if (s.pts > 0 && Math.random() < .3) {
      const i = [1, 2, 3][Math.floor(Math.random() * 3)], ag = [0, 3.1416, 3.927, 4.7124][i], cx = mx + Math.cos(ag) * 84, cy = my + Math.sin(ag) * 84, k = ['', 'pmark', 'pimmo', 'pdash'][i];
      if (s.psk[k]) await tapC(cx + 28 - 4, cy - 28 + 4); else await tapC(cx, cy);
      await page.waitForTimeout(150); continue;
    }
    if (s.near && s.near.d < 100) {
      // 가까우면 공격 버튼 연타, 가끔 불의 각인
      if (s.psk.pmark && s.cdMark <= 0 && s.mp >= 80 && Math.random() < .3) await tapC(mx + Math.cos(3.1416) * 84, my + Math.sin(3.1416) * 84);
      else await tapC(mx, my);
      await page.waitForTimeout(170);
    } else {
      // 끌어서 이동: 왼쪽 아래를 누른 채 방향으로 끈다
      let tx, ty; if (s.near && s.near.d < 420) { tx = s.near.x; ty = s.near.y } else { tx = s.DW - 120; ty = (s.LY ? s.LY[1] : s.uy) + 14 }
      const dx = tx - s.ux, dy = ty - s.uy, m = Math.hypot(dx, dy) || 1;
      const o = await c2s(300, 330), e = await c2s(300 + dx / m * 60, 330 + dy / m * 60);
      await touch('touchStart', [{ x: o.x, y: o.y, id: 1 }]); await page.waitForTimeout(30);
      await touch('touchMove', [{ x: (o.x + e.x) / 2, y: (o.y + e.y) / 2, id: 1 }]); await touch('touchMove', [{ x: e.x, y: e.y, id: 1 }]);
      await page.waitForTimeout(350); await touch('touchEnd', []);
    }
  }
  const end = await look();
  const ft = await page.evaluate(() => { const a = window.__ft.slice(10).sort((x, y) => x - y); return { n: a.length, avg: +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(1), p95: +a[Math.floor(a.length * .95)].toFixed(1), max: +a[a.length - 1].toFixed(1) } });
  console.log(JSON.stringify({ log, end: { t: +end.t.toFixed(0), done: end.done, lv: end.lv, kills: end.kills, me: end.me, foe: end.foe }, frame: ft, errors }, null, 1));
  await browser.close();
})();
