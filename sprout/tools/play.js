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
  if (process.env.LOLT) await page.evaluate(T => Object.assign(window.LOLT, T), JSON.parse(process.env.LOLT)); // 손잡이 바꿔 보기
  await page.touchscreen.tap(vp.width / 2, vp.height / 2);
  await page.waitForFunction(() => { const D = window.__G.DU; return window.__G.scene === 'duel' && D && D.mode === 'lol' && !D.wait && D.H[1].u }, null, { timeout: 40000 });
  if (process.env.MINION !== '0') await page.evaluate(() => { window.__MINION = 1 });
  if (process.env.CHASE === '1') await page.evaluate(() => { window.__CHASE = 1 }); // CHASE=1: 예전처럼 적 영웅을 방어탑 너머까지 쫓는다(적 성 앞 안내를 볼 때)
  // 프레임 시간 재기
  await page.evaluate(() => { window.__ft = []; let l = performance.now(); const f = n => { window.__ft.push(n - l); l = n; requestAnimationFrame(f) }; requestAnimationFrame(f) });
  // 캔버스 좌표 → 화면 좌표
  const c2s = (x, y) => page.evaluate(([x, y]) => { const cv = document.getElementById('c'), k = cv.clientWidth / window.__G.W, lx = cv.offsetLeft + x * k, ly = cv.offsetTop + y * k; return (typeof ROT !== 'undefined' && ROT) ? { x: innerWidth - ly, y: lx } : { x: lx, y: ly } }, [x, y]);
  const look = () => page.evaluate(() => {
    const G = window.__G, D = G.DU, Hh = D.H[1], u = Hh.u, geo = G.geo();
    const es = u ? D.units.filter(o => o.side < 0 && o.hp > 0 && !o.dead && !(o.spawnT > 0)) : [];
    let near = null, bd = 1e9; for (const o of es) { const d = Math.hypot(o.x - u.x, (o.y - u.y) * 1.4); if (o.neu && d > 150) continue; /* 40회차: 처음 30초는 사람처럼 병사부터 — 가까이(420 안) 병사가 있으면 탑은 두고, 살아 있는 바깥 탑 너머의 병사는 쫓지 않는다(MINION=0이면 끔) */ if (window.__MINION && D.t < 30) { if (o.tw && es.some(w => !w.tw && !w.neu && !w.hero && Math.hypot(w.x - u.x, (w.y - u.y) * 1.4) < 420 && !es.some(q => q.tw && !q.inn && q.x < w.x - 30 && Math.abs(q.y - w.y) < 160))) continue; if (!o.tw && d > 110 && es.some(q => q.tw && !q.inn && q.x < o.x - 30 && Math.abs(q.y - o.y) < 160)) continue; } /* 37회차: '◀ 바깥 방어탑부터' 화살표가 떠 있으면 사람처럼 화면을 읽고, 바깥 탑 너머의 적은(바로 옆에서 덤비는 적 말고) 두고 바깥 탑으로 돌아간다 */ if (D.obF != null && D.t - D.obF < .6 && !o.tw && d > 110 && es.some(w => w.tw && !w.inn && w.x < o.x - 50 && Math.abs(w.y - o.y) < 160)) continue; if (window.LOLT.ib && ((D.ibN || 0) >= 2 || (D.obF != null && D.t - D.obF < .6)) && o.tw && o.inn && D.units.some(q => q.tw && !q.inn && q.side < 0 && q.tr === o.tr && q.hp > 0 && !q.dead)) continue; /* 33회차: '막힘'을 두 번 본 뒤에는 막힌 안쪽 탑을 안 친다 */ if (o.hero && !window.__CHASE && es.some(w => w.tw && w.x < o.x - 40 && Math.abs(w.y - o.y) < 160)) continue; if (d < bd) { bd = d; near = o } }
    const B = (typeof btns !== 'undefined' ? btns : []).map(b => [Math.round(b.x), Math.round(b.y), Math.round(b.w), Math.round(b.h), b.act || b.id || '']);
    const psk = Hh.psk || {}; const q = u && typeof w2s === 'function' ? w2s(u.x, u.y) : null, ks = document.getElementById('c').clientWidth / G.W;
    const edge = !!u && u.x > geo.DW - 140; const cov = !!u && D.units.some(o => o !== u && !o.dead && (o.tw || o.hero) && o.y > u.y && o.y - u.y < 70 && Math.abs(o.x - u.x) < 26), off = !!q && (q[0] < 20 || q[0] > G.W - 20 || q[1] < 40 || q[1] > G.H + 10);
    const dbg = { cam: Math.round(D.cam), camT: D.camT, camY: Math.round(D.camY || 0), intro: D.intro, sel: D.sel, modeSel: D.modeSel, rpg: G.SV.rpg, view: D.view, pz: D.pz, hs: D.hs, ux: u ? Math.round(u.x) : 0, lock: D.lock ? [D.lock.k, Math.round(D.lock.x), Math.round(D.lock.y), !!D.lock.hero, !!D.lock.tw, D.lock.ret] : null, stick: !!D.stick, lun: u ? u.lun : 0, DW: Math.round(geo.DW), Z: geo.DZ };
    const nearK = u ? es.filter(o => Math.hypot(o.x - u.x, (o.y - u.y) * 1.6) < 190).map(o => o.k + (o.hero ? '*' : '')).join(',') + (typeof dRX === 'function' && u.x > dRX() - 260 ? ',castle' : '') : '';
    const tvd = u ? (D.tele || []).find(t => t.tv && !t.hit && Math.hypot(u.x - t.x, (u.y - t.y) * 1.5) < t.r + 14) : null;
    return { tele: tvd ? [Math.round(tvd.x), Math.round(tvd.y)] : null, tvN: D.tvN || 0, tvHt: D.tvHt || 0, tvDg: D.tvDg || 0, ibN: D.ibN || 0, rs: u ? (u.rsN || 0) : 0, nearK, dbg, edge, cov, off, scr: q ? [Math.round(q[0] * ks), Math.round(q[1] * ks)] : null, t: D.t, done: D.done, pick: !!D.pick, shop: !!D.shop, lv: Hh.lv, dead: Hh.dead > 0, hp: u ? u.hp / u.hpMax : 0, mp: u ? u.mp : 0, ux: u ? u.x : 0, uy: u ? u.y : 0, near: near ? { x: near.x, y: near.y, d: bd } : null, pts: Hh.lv - ((psk.pmark || 0) + (psk.pimmo || 0) + (psk.pfist || 0) + (psk.pdash || 0)), psk, cdMark: u ? (u.skT.pmark || 0) : 0, cdDash: u ? (u.skT.pdash || 0) : 0, W: G.W, FB: geo.FB, DW: geo.DW, LY: geo.LY, kills: D.kills || 0, etw: D.units.filter(o => o.tw && o.side < 0 && o.hp > 0).length, mtw: D.units.filter(o => o.tw && o.side > 0 && o.hp > 0).length, bn: D.banner && D.banner.t > 0 ? D.banner.txt : '', en: D.en, me: D.me.hp / D.me.max, foe: D.foe.hp / D.foe.max, B, banner: D.banner && D.banner.txt };
  });
  const log = [], bnLog = []; let tw1 = null, mtw1 = null, lastBn = '', dashN = 0, rT0 = null, rLog = [], lastCov = -9, retreat = false, retreats = 0, buys = 0, shotN = 1, lastShot = -99, stickOn = false, stickO = null, teleShot = 0, t0 = Date.now();
  const tapC = async (x, y) => { const p = await c2s(x, y); await touch('touchStart', [{ x: p.x, y: p.y, id: 5 }]); await page.waitForTimeout(40); await touch('touchEnd', []); if (stickOn) { stickOn = false } };
  while ((Date.now() - t0) / 1000 < SEC) {
    const s = await look();
    if (s.t > 3 && tw1 == null && s.etw < 6) tw1 = +s.t.toFixed(0); if (s.t > 3 && mtw1 == null && s.mtw < 6) mtw1 = +s.t.toFixed(0); // 26회차: 첫 탑 부순 때·잃은 때
    if (s.bn && s.bn !== lastBn) { bnLog.push([+s.t.toFixed(0), s.bn]); if (/지키러/.test(s.bn)) await page.screenshot({ path: DIR + '/defend-t' + Math.round(s.t) + '.png' }) } lastBn = s.bn; // 26회차: 알림 글 기록
    if (s.t - lastShot >= EVERY || s.done) { lastShot = s.t; await page.screenshot({ path: DIR + '/' + String(shotN++).padStart(2, '0') + '-t' + Math.round(s.t) + '.png' }); log.push({ t: +s.t.toFixed(0), lv: s.lv, hp: +s.hp.toFixed(2), mp: Math.round(s.mp), cd: +s.cdMark.toFixed(1), kills: s.kills, en: Math.floor(s.en), me: +s.me.toFixed(2), foe: +s.foe.toFixed(2), banner: s.banner, scr: s.scr, ux: s.dbg.ux, dead: s.dead, nearK: s.nearK }) }
    if (process.env.SHOT_COV && (s.cov || s.off || s.edge) && s.t - lastCov > 3) { lastCov = s.t; await page.screenshot({ path: DIR + '/cov-t' + Math.round(s.t) + (s.off ? '-off' : '') + '.png' }); log.push({ t: +s.t.toFixed(0), cov: s.cov, off: s.off, scr: s.scr, edge: s.edge, dbg: (s.off || s.edge) ? s.dbg : undefined }) }
    if (s.done) break;
    const bc = a => { const b = s.B.find(b => b[4] === a); return b ? [b[0] + b[2] / 2, b[1] + b[3] / 2] : null };
    if (s.pick) { await page.waitForTimeout(1500); await page.screenshot({ path: DIR + '/' + String(shotN++).padStart(2, '0') + '-pick.png' }); const b = s.B.filter(b => b[2] > 100 && b[3] > 100)[0] || s.B[0]; if (b) await tapC(b[0] + b[2] / 2, b[1] + b[3] / 2); await page.waitForTimeout(300); continue }
    // 장비: 창이 열려 있으면 살 수 있는 것을 누르고, 금화가 넉넉하면 장비 버튼을 눌러 연다(사람처럼 가끔)
    if (s.shop) { const ks = ['buy_sw', 'buy_ar', 'buy_bt'].sort(() => Math.random() - .5); let c = null; for (const k of ks) { c = bc(k); if (c) break } const en0 = s.en; if (c) { await tapC(c[0], c[1]); await page.waitForTimeout(350); buys++ } const s2 = await look(); if (s2.en >= en0 - .5 || Math.random() < .5) { if (!s2.dead && s2.shop) { const b = bc('shop'); if (b) await tapC(b[0], b[1]) } if (s2.en >= en0 - .5) buys-- } if (s.dead) await page.waitForTimeout(600); continue }
    if (s.dead) { await page.waitForTimeout(500); continue }
    if (s.en >= 60 && Math.random() < .08) { const b = bc('shop'); if (b) { await tapC(b[0], b[1]); await page.waitForTimeout(250); continue } }
    // 스킬 포인트가 있으면 스킬 버튼을 눌러 배운다(처음 배우는 것은 버튼, 올리는 것은 초록 +)
    if (s.pts > 0 && Math.random() < .3) {
      const k = (s.lv >= 4 && !s.psk.pdash) ? 'pdash' : (s.lv < 4 ? ['pmark', 'pimmo'] : ['pmark', 'pimmo', 'pdash'])[Math.floor(Math.random() * (s.lv < 4 ? 2 : 3))], // 41회차: 잠긴 질주는 안 누른다 // 23회차: 4레벨이면 질주부터 배운다
      c = bc('learn_' + k) || (!s.psk[k] && bc(k));
      if (c) await tapC(c[0], c[1]);
      await page.waitForTimeout(150); continue;
    }
    if (process.env.RETREAT !== '0') { if (s.hp < .3) { if (!retreat) rT0 = s.t; retreat = true } else if (s.hp > .75) { if (retreat && rT0 != null) rLog.push([+rT0.toFixed(0), +s.t.toFixed(0), +s.ux.toFixed(0)]); retreat = false } }
    if (s.tele) { // 31회차: 붉은 원(안쪽 탑의 미리 보이는 한 방) 안에 있으면 사람처럼 0.25초 뒤 바깥쪽으로 끌어서 피한다
      let ax = s.ux - s.tele[0], ay = s.uy - s.tele[1]; const am = Math.hypot(ax, ay); if (am < 6) { ax = -1; ay = 0 } else { ax /= am; ay /= am }
      await page.waitForTimeout(250); const o = await c2s(300, 330), e = await c2s(300 + ax * 60, 330 + ay * 60);
      await touch('touchStart', [{ x: o.x, y: o.y, id: 1 }]); await page.waitForTimeout(30); await touch('touchMove', [{ x: (o.x + e.x) / 2, y: (o.y + e.y) / 2, id: 1 }]); await touch('touchMove', [{ x: e.x, y: e.y, id: 1 }]);
      if (!teleShot) { teleShot = 1; await page.screenshot({ path: DIR + '/tele-t' + Math.round(s.t) + '.png' }) }
      await page.waitForTimeout(600); await touch('touchEnd', []); continue }
    if (retreat && s.rs && !s.nearK) { await page.waitForTimeout(400); continue } // 우리 방어탑 옆이고 적이 없으면 서서 쉰다
    if (retreat) { const o = await c2s(300, 330), e = await c2s(240, 330); await touch('touchStart', [{ x: o.x, y: o.y, id: 1 }]); await page.waitForTimeout(30); await touch('touchMove', [{ x: (o.x + e.x) / 2, y: o.y, id: 1 }]); await touch('touchMove', [{ x: e.x, y: e.y, id: 1 }]); await page.waitForTimeout(450); await touch('touchEnd', []); retreats++; continue }
    if (s.near && s.near.d < 100) {
      // 가까우면 공격 버튼 연타, 가끔 불의 각인
      const cm = bc('pmark'), ch = bc('hit'), cv = bc('pdash');
      if (cv && s.psk.pdash && s.cdDash <= 0 && s.mp >= 110) { await tapC(cv[0], cv[1]); dashN++; for (const w of [120, 260]) { await page.waitForTimeout(w); await page.screenshot({ path: DIR + '/dash' + dashN + '-' + w + '.png' }) } continue } // 23회차: 질주를 쓰고 바로 화면을 찍는다
      if (cm && s.psk.pmark && s.cdMark <= 0 && s.mp >= 60 && Math.random() < .3) { await tapC(cm[0], cm[1]); await page.waitForTimeout(120) }
      else if (ch) { // 공격 버튼을 누르고 있기(연속 공격). 손가락이 살짝 미끄러져도 되는지 같이 본다.
        const p = await c2s(ch[0], ch[1]); await touch('touchStart', [{ x: p.x, y: p.y, id: 7 }]); await page.waitForTimeout(60);
        await touch('touchMove', [{ x: p.x + 9, y: p.y - 7, id: 7 }]); await page.waitForTimeout(500); await touch('touchEnd', []);
      }
    } else {
      // 끌어서 이동: 왼쪽 아래를 누른 채 방향으로 끈다
      let tx, ty; if (s.near && s.near.d < 420) { tx = s.near.x; ty = s.near.y } else { ty = (s.LY ? s.LY[1] : s.uy) + 14; tx = Math.abs(s.uy - ty) > 60 ? s.ux + 40 : s.DW - 120 }
      const dx = tx - s.ux, dy = ty - s.uy, m = Math.hypot(dx, dy) || 1;
      const o = await c2s(300, 330), e = await c2s(300 + dx / m * 60, 330 + dy / m * 60);
      await touch('touchStart', [{ x: o.x, y: o.y, id: 1 }]); await page.waitForTimeout(30);
      await touch('touchMove', [{ x: (o.x + e.x) / 2, y: (o.y + e.y) / 2, id: 1 }]); await touch('touchMove', [{ x: e.x, y: e.y, id: 1 }]);
      await page.waitForTimeout(350); await touch('touchEnd', []);
    }
  }
  const end = await look();
  const ft = await page.evaluate(() => { const a = window.__ft.slice(10).sort((x, y) => x - y); return { n: a.length, avg: +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(1), p95: +a[Math.floor(a.length * .95)].toFixed(1), max: +a[a.length - 1].toFixed(1) } });
  console.log(JSON.stringify({ log, bnLog, end: { tw1, mtw1, t: +end.t.toFixed(0), done: end.done, lv: end.lv, kills: end.kills, buys, tvN: end.tvN, tvHt: end.tvHt, tvDg: end.tvDg, ibN: end.ibN, retreatSteps: retreats, retreatLog: rLog, en: Math.floor(end.en), me: end.me, foe: end.foe }, frame: ft, errors }, null, 1));
  await browser.close();
})();
