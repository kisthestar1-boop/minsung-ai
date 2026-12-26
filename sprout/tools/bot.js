// bot: 규칙 봇이 협곡 대전을 여러 판 한다. 게임 시간을 빠르게 돌린다(__G.tick).
// 사용: node sprout/tools/bot.js [판수=20] [수준=idle,novice,skilled]
// 수준: idle(가만히) / novice(초보: 느리게 반응, 후퇴 안 함, 스킬 가끔) / skilled(능숙: 스킬 바로 배우고 쿨마다 사용, 피 적으면 후퇴)
const { open, enterLol } = require('./lib.js');
const N = +(process.argv[2] || 20), LEVELS = (process.argv[3] || 'idle,novice,skilled').split(',');

function botInPage(level, seed) {
  const G = window.__G; const DT = 1000 / 30;
  const M = { level, firstKill: null, deaths: 0, casts: 0, learns: 0, lvAt: {}, ev2: { kills: 0, lv: 1, casts: 0, gold: 0, picks: 0 }, ms: [] };
  let prevDead = false, prevMark = 0, prevDash = 0, think = 0, mode = 'go', pickT = 0, goldMax = 0, steps = 0;
  const D0 = G.DU;
  while (!G.DU.done && steps < 30 * 520) {
    const D = G.DU, Hh = D.H[1], u = Hh.u; steps++;
    // --- 봇 판단 ---
    if (level === 'idle' && D.pick) { pickT += 1 / 30; if (pickT > 3) { G.duelPick(0); pickT = 0 } }
    if (level !== 'idle') {
      if (D.pick) { pickT += 1 / 30; if (pickT > (level === 'skilled' ? .5 : 2.5)) { G.duelPick(level === 'skilled' ? 0 : Math.floor(Math.random() * D.pick.ks.length)); pickT = 0; M.picks = (M.picks || 0) + 1 } }
      if (u) {
        const IB = window.LOLT && window.LOLT.ib; // 33회차: 막힌 안쪽 탑('🛡 막힘')은 사람이라면 안 친다
        const es = D.units.filter(o => o.side < 0 && o.hp > 0 && !o.dead && !(o.spawnT > 0) && !(IB && o.tw && o.inn && D.units.some(q => q.tw && !q.inn && q.side < 0 && q.tr === o.tr && q.hp > 0 && !q.dead)));
        let near = null, bd = 1e9; for (const o of es) { const d = Math.hypot(o.x - u.x, (o.y - u.y) * 1.4); if (d < bd) { bd = d; near = o } }
        const geo = G.geo(); const hpP = u.hp / u.hpMax;
        think -= 1 / 30;
        // 스킬 배우기
        const psk = Hh.psk || {}; const pts = Hh.lv - ((psk.pmark || 0) + (psk.pimmo || 0) + (psk.pfist || 0) + (psk.pdash || 0));
        if (pts > 0 && (level === 'skilled' || Math.random() < .01)) {
          const order = level === 'skilled' ? ['hv', 'hx', 'hc'] : ['hx', 'hc', 'hv'];
          // 능숙(21회차): 배울 수 있는 것 중 질주 > 각인 > 두르기 순으로 고른다(전에는 아무거나 눌러 못 배우는 판이 많았다)
          const KK = { hv: 'pdash', hx: 'pmark', hc: 'pimmo' }, can = order.filter(k => typeof pCanLearn !== 'function' || pCanLearn(Hh, KK[k]));
          window.SHF = 1; G.P[level === 'skilled' && can.length ? can[0] : order[Math.floor(Math.random() * order.length)]] = 1;
        } else {
          window.SHF = 0;
          // 스킬 쓰기
          if (near && bd < 300 && psk.pmark && (u.skT.pmark || 0) <= 0 && u.mp >= 60 && (level === 'skilled' || Math.random() < .02)) G.P.hx = 1;
          if (level === 'skilled' && psk.pimmo) { const c = es.filter(o => Math.hypot(o.x - u.x, (o.y - u.y) * 1.5) < 90).length; if ((c >= 2 && !u.immo && u.mp > 130) || ((c === 0 || u.mp < 70) && u.immo)) { G.P.hc = 1; if (!u.immo) M.immoN = (M.immoN || 0) + 1 } } // 각인 쓸 마나(60)는 남긴다
          if (u.mp < 60 && psk.pmark) M.dry = (M.dry || 0) + 1 / 30;
          if (level === 'skilled' && psk.pdash && (u.skT.pdash || 0) <= 0 && u.mp >= ((window.LOLT && window.LOLT.dm) || 150) && near && bd < 200 && Math.abs(near.y - u.y) < 40) G.P.hv = 1;
        }
        // 이동
        if (level === 'skilled') { if (hpP < .25) mode = 'back'; else if (hpP > .6) mode = 'go' } else mode = 'go';
        // 장비 사기: 능숙은 살 수 있으면 바로, 초보는 가끔
        if (steps % 30 === 0 && (level === 'skilled' || Math.random() < .12)) { const ks = level === 'skilled' ? ['sw', 'ar', 'bt'] : ['ar', 'sw', 'bt'].sort(() => Math.random() - .5); for (const k of ks) { const b = D.banner; if (G.heroBuy(k)) { M.buys = (M.buys || 0) + 1; break } else D.banner = b } }
        let tx, ty;
        if (mode === 'back') { tx = geo.hx; ty = geo.hy }
        else if (near && bd < (level === 'skilled' ? 300 : 260)) { tx = near.x - Math.sign(near.x - u.x) * 40; ty = near.y }
        else { tx = geo.DW - 120; ty = geo.LY ? geo.LY[1] + 14 : u.y }
        const dx = tx - u.x, dy = ty - u.y, m = Math.hypot(dx, dy);
        if (level === 'novice' && think <= 0) { think = .4 + Math.random() * .5; M._stick = m > 24 ? { dx: dx / m, dy: dy / m } : null }
        const st = level === 'novice' ? M._stick : (m > 20 ? { dx: dx / m, dy: dy / m } : null);
        D.stick = st ? { ox: 200, oy: 300, dx: st.dx, dy: st.dy } : null;
        G.K.hit = (near && bd < 95 && mode !== 'back' && (level === 'skilled' || Math.random() < .75)) ? 1 : 0;
        // 31회차: 능숙 봇은 안쪽 탑의 붉은 원(미리 보이는 한 방)을 85% 확률로 걸어서 피한다. 초보는 안 피한다.
        if (level === 'skilled') { const tl = (D.tele || []).find(t => t.tv && !t.hit && Math.hypot(u.x - t.x, (u.y - t.y) * 1.5) < t.r + 14); if (tl) { if (tl._dg == null) tl._dg = Math.random() < .85; if (tl._dg) { let ax = u.x - tl.x, ay = u.y - tl.y; const am = Math.hypot(ax, ay); if (am < 4) { ax = -1; ay = 0 } else { ax /= am; ay /= am } D.stick = { ox: 200, oy: 300, dx: ax, dy: ay }; G.K.hit = 0 } } }
      } else { D.stick = null; G.K.hit = 0 }
    }
    const t0 = performance.now(); G.tick(1, DT); M.ms.push(performance.now() - t0);
    if (G.DU !== D0) break;
    // --- 재기 ---
    const D2 = G.DU, H2 = D2.H[1], u2 = H2.u;
    if (u2 && u2.hp > 0) { const f = u2.hp / u2.hpMax; if (f < .3) M.low30 = (M.low30 || 0) + 1 / 30; if (f < .6) M.low60 = (M.low60 || 0) + 1 / 30; if (D2.t > 20 && (M.hpMin == null || f < M.hpMin)) M.hpMin = f } // 26회차: 영웅 체력이 낮았던 시간
    if (M.firstKill == null && (D2.kills || 0) > 0) M.firstKill = +D2.t.toFixed(1);
    if (D2.twInit) { const et = D2.units.filter(o => o.tw && o.side < 0 && o.hp > 0).length, mt = D2.units.filter(o => o.tw && o.side > 0 && o.hp > 0).length; if (M.tw1 == null && et < 6) M.tw1 = +D2.t.toFixed(1); if (M.mtw1 == null && mt < 6) M.mtw1 = +D2.t.toFixed(1) }
    const dead = H2.dead > 0; if (dead && !prevDead) M.deaths++; prevDead = dead;
    if (u2) { const a = u2.skT.pmark || 0, b = u2.skT.pdash || 0; if (a > prevMark + 1) { M.casts++; M.cMark = (M.cMark || 0) + 1 } if (b > prevDash + 1) { M.casts++; M.cDash = (M.cDash || 0) + 1 } prevMark = a; prevDash = b }
    // 23회차: 서리가 쓰러진 자리와 그때 둘레(우리 병사 수·자기 병사 수·우리 탑 근처인지·자기 탑 근처인지)
    { const hkN = D2.hk || 0; if (hkN > (M._hk || 0) && M._pe) { (M.fk = M.fk || []).push(Object.assign({ t: +D2.t.toFixed(0) }, M._pe)) } M._hk = hkN;
      const e = D2.H[-1].u; if (e && e.hp > 0) { const us = D2.units, near = (o, r) => Math.hypot(o.x - e.x, (o.y - e.y) * 1.4) < r;
        M._pe = { x: Math.round(e.x), al: us.filter(o => o.side > 0 && !o.tw && o.hp > 0 && o !== u2 && near(o, 170)).length, fo: us.filter(o => o.side < 0 && !o.tw && o.hp > 0 && o !== e && near(o, 170)).length, mt: us.some(o => o.tw && o.side > 0 && o.hp > 0 && near(o, 230)) ? 1 : 0, et: us.some(o => o.tw && o.side < 0 && o.hp > 0 && near(o, 230)) ? 1 : 0, lv: D2.H[-1].lv, mlv: H2.lv, hd: u2 ? Math.round(Math.hypot(u2.x - e.x, u2.y - e.y)) : -1 } } }
    for (const s of [30, 60, 120, 180, 240, 300]) if (M.lvAt[s] == null && D2.t >= s) M.lvAt[s] = H2.lv;
    if (D2.t <= 120) M.dry2 = M.dry || 0;
    if (D2.t <= 120) { M.ev2 = { kills: D2.kills || 0, lv: H2.lv, casts: M.casts, gold: Math.floor(D2.en), picks: M.picks || 0 } }
  }
  const D = G.DU; G.K.hit = 0; D.stick = null;
  const ms = M.ms.sort((a, b) => a - b);
  return { low30: +(M.low30 || 0).toFixed(1), low60: +(M.low60 || 0).toFixed(1), hpMin: +(M.hpMin == null ? 1 : M.hpMin).toFixed(2), tw1: M.tw1, mtw1: M.mtw1, level, win: !!(D.done && D.done.win), t: +D.t.toFixed(1), firstKill: M.firstKill, deaths: M.deaths, hk: D.hk || 0, tvN: D.tvN || 0, tvHt: D.tvHt || 0, tvDg: D.tvDg || 0, adN: D.adN || 0, fmN: D.fmN || 0, frN: D.frN || 0, buys: M.buys || 0, casts: M.casts, cMark: M.cMark || 0, cDash: M.cDash || 0, fk: M.fk || [], immoN: M.immoN || 0, dry2: +(M.dry2 || 0).toFixed(1), kills: D.kills || 0, lost: D.lost || 0, lv: D.H[1].lv, elv: D.H[-1].lv, done: JSON.stringify(D.done), steps, lvAt: M.lvAt, ev2: M.ev2, me: +(D.me.hp / D.me.max).toFixed(2), foe: +(D.foe.hp / D.foe.max).toFixed(2), msAvg: +(ms.reduce((a, b) => a + b, 0) / ms.length).toFixed(2), msP95: +ms[Math.floor(ms.length * .95)].toFixed(2), timeout: !D.done };
}
const avg = a => a.length ? +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(1) : null;
(async () => {
  const summary = {}; let errors = [];
  for (const level of LEVELS) {
    const rs = []; let o = await open('landscape'), page = o.page, crash = 0;
    for (let i = 0; i < N; i++) {
     try {
      await page.evaluate(([lg, T]) => { const G = window.__G; if (!G.ST) G.newRun('village'); G.SV.duel = { win: lg, lose: 0 }; if (window.LOLT && T) Object.assign(window.LOLT, T); G.startDuel() }, [+(process.env.LG || 0), process.env.LOLT ? JSON.parse(process.env.LOLT) : null]); // LG=단계(이긴 횟수) 고정
      await page.waitForFunction(() => { const D = window.__G.DU; return D && D.mode === 'lol' && !D.wait && !D.done && D.H[1].u && D.t < 1 }, null, { timeout: 40000 });
      // 실시간 루프를 멈추고(시간이 두 번 흐르지 않게) 그리기를 비워 빠르게 돌린다. 프레임 시간은 play.js에서 잰다.
      await page.evaluate(() => { if (!window.__noRaf) { window.__noRaf = 1; window.requestAnimationFrame = () => 0; const c = document.getElementById('c').getContext('2d'); for (const k of ['drawImage', 'fill', 'stroke', 'fillRect', 'fillText', 'strokeText', 'clip', 'clearRect', 'strokeRect']) c[k] = () => { }; c.createLinearGradient = c.createRadialGradient = () => ({ addColorStop() { } }) } });
      rs.push(await page.evaluate(botInPage, level));
     } catch (e) { // 브라우저가 죽으면 새로 열고 그 판을 다시 한다(최대 5번)
        if (++crash > 5) throw e; try { await o.browser.close() } catch (_) { } o = await open('landscape'); page = o.page; i--;
     }
    }
    errors = errors.concat(o.errors); await o.browser.close();
    const fk = rs.filter(r => r.firstKill != null).map(r => r.firstKill);
    summary[level] = {
      판수: rs.length, 승률: Math.round(100 * rs.filter(r => r.win).length / rs.length), 판길이초: avg(rs.map(r => r.t)), 시간초과판: rs.filter(r => r.timeout || /time/.test(r.done) || r.t >= 479).length,
      첫처치초: avg(fk), 사망: avg(rs.map(r => r.deaths)), '체력30아래초': avg(rs.map(r => r.low30)), '체력60아래초': avg(rs.map(r => r.low60)), 가장낮은체력: avg(rs.map(r => r.hpMin * 100)), 서리잡음: avg(rs.map(r => r.hk)), 앞섬싸움: avg(rs.map(r => r.adN)), 붉은원: avg(rs.map(r => r.tvN)), 붉은원맞음: avg(rs.map(r => r.tvHt)), 붉은원피함: avg(rs.map(r => r.tvDg)), 서리늦은후퇴: avg(rs.map(r => r.fmN)), 열매먹음: avg(rs.map(r => r.frN)), 장비구매: avg(rs.map(r => r.buys)), 스킬사용: avg(rs.map(r => r.casts)), 두르기켬: avg(rs.map(r => r.immoN)), 각인: avg(rs.map(r => r.cMark)), 질주: avg(rs.map(r => r.cDash)), '2분_마나모자란초': avg(rs.map(r => r.dry2)), 처치: avg(rs.map(r => r.kills)), 최종레벨: avg(rs.map(r => r.lv)), 적레벨: avg(rs.map(r => r.elv)),
      첫탑부숨초: avg(rs.filter(r => r.tw1 != null).map(r => r.tw1)), 첫탑잃음초: avg(rs.filter(r => r.mtw1 != null).map(r => r.mtw1)), '2분_처치': avg(rs.map(r => r.ev2.kills)), '2분_레벨': avg(rs.map(r => r.ev2.lv)), '2분_스킬사용': avg(rs.map(r => r.ev2.casts)), '2분_금화': avg(rs.map(r => r.ev2.gold)),
      레벨곡선: [30, 60, 120, 180, 240, 300].map(s => avg(rs.filter(r => r.lvAt[s] != null).map(r => r.lvAt[s]))).join('/'),
      내성: avg(rs.map(r => r.me * 100)), 적성: avg(rs.map(r => r.foe * 100)), 프레임ms평균: avg(rs.map(r => r.msAvg)), 프레임msP95: avg(rs.map(r => r.msP95)),
    };
    { const f = [].concat(...rs.map(r => r.fk)); if (f.length) summary[level].서리쓰러진곳 = { 횟수: f.length, 평균x: avg(f.map(o => o.x)), 우리병사: avg(f.map(o => o.al)), 서리병사: avg(f.map(o => o.fo)), 우리탑옆: Math.round(100 * f.filter(o => o.mt).length / f.length) + '%', 자기탑옆: Math.round(100 * f.filter(o => o.et).length / f.length) + '%', 서리레벨: avg(f.map(o => o.lv)), 내레벨: avg(f.map(o => o.mlv)), 시각: avg(f.map(o => o.t)), x분포: [0, 600, 1000, 1400, 1800, 2400].map((x, i, a) => i < a.length - 1 ? f.filter(o => o.x >= x && o.x < a[i + 1]).length : null).filter(v => v != null).join('/') } }
    if (process.env.RAW) console.log(JSON.stringify(rs.map(r => [r.win, r.t, r.done, r.steps, r.deaths, r.me, r.foe])));
    console.log(level, JSON.stringify(summary[level]));
  }
  if (errors.length) console.log('ERRORS', errors.slice(0, 5));
  require('fs').writeFileSync(__dirname + '/last-bot.json', JSON.stringify(summary, null, 1));
})();
