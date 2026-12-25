// smoke: 세 가지 화면 크기에서 협곡 대전 시작까지 들어가고 콘솔 오류·예외가 0인지 본다.
// 사용: node sprout/tools/smoke.js  (저장소 루트에서 python3 -m http.server 8765 를 띄운 뒤)
const { open, enterLol } = require('./lib.js');
(async () => {
  let bad = 0; const out = [];
  for (const kind of ['portrait', 'landscape', 'pc']) {
    const { browser, page, errors } = await open(kind);
    let ok = true, info = {};
    try {
      // 실제 사용자처럼 제목 화면을 눌러서 시작
      const vp = page.viewportSize();
      await page.waitForTimeout(600);
      if (kind === 'pc') await page.mouse.click(vp.width / 2, vp.height / 2); else await page.touchscreen.tap(vp.width / 2, vp.height / 2);
      await page.waitForFunction(() => { const D = window.__G.DU; return window.__G.scene === 'duel' && D && D.mode === 'lol' && !D.wait && D.H[1].u }, null, { timeout: 40000 });
      await page.evaluate(() => window.__G.tick(60 * 20, 1000 / 30)); // 20초쯤 진행
      info = await page.evaluate(() => { const G = window.__G, D = G.DU; return { W: G.W, t: +D.t.toFixed(1), units: D.units.length, hero: !!D.H[1].u, hk: D.H[1].u && D.H[1].u.hk, map: D.map } });
      if (!info.hero || info.hk !== 'panaki' || info.units < 5) ok = false;
      // 멈춤 창: 멈추면 시간이 안 흐르고, 버튼이(PC 6개, 터치 7개) 뜨고, 계속하기로 풀린다
      const pz = await page.evaluate(() => { const G = window.__G, D = G.DU; if (D.pick) { G.duelPick(0); G.tick(3, 1000 / 30) } /* 시작 교전으로 20초 안에 2레벨이 될 수 있다: 특성 창부터 닫는다 */ D.pz = 1; const t0 = D.t; G.tick(30, 1000 / 30); const n = btns.length, same = D.t === t0; btns[0].cb(); G.tick(5, 1000 / 30); return { n, same, off: !D.pz, moved: D.t > t0 } });
      info.pause = pz; if (pz.n !== (kind === 'pc' ? 6 : 7) || !pz.same || !pz.off || !pz.moved) ok = false;
      // 효과음 끄기: 끄면 play()가 소리를 안 내고 true를 돌려준다. 앱이 뒤로 가면(visibilitychange) 저절로 멈춘다
      const snd = await page.evaluate(() => { const G = window.__G, D = G.DU; SV.sfxOff = true; const muted = play('nope', 1, 1) === true; SV.sfxOff = false; Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); const hid = !!D.pz; Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); D.pz = 0; return { muted, hid, vib: typeof vib === 'function' } });
      info.snd = snd; if (!snd.muted || !snd.hid || !snd.vib) ok = false;
      // 영웅은 맵 밖으로 못 나간다(7회차에 본 버그: 영웅이 오른쪽 끝 밖으로 걸어 나가 화면에서 사라짐)
      const ob = await page.evaluate(() => { const G = window.__G, D = G.DU, u = D.H[1].u, DW = G.geo().DW; u.x = DW + 500; u.hp = u.hpMax; G.tick(3, 1000 / 30); const a = u.x; u.x = -400; G.tick(3, 1000 / 30); return { hi: Math.round(a), lo: Math.round(u.x), DW: Math.round(DW) } });
      info.bound = ob; if (!(ob.hi <= ob.DW && ob.lo >= 0)) ok = false;
    } catch (e) { ok = false; errors.push('smoke: ' + e.message.split('\n')[0]) }
    if (errors.length) ok = false;
    if (!ok) bad++;
    out.push({ kind, ok, info, errors });
    await browser.close();
  }
  console.log(JSON.stringify(out, null, 1));
  console.log(bad ? 'SMOKE FAIL ' + bad : 'SMOKE OK');
  process.exit(bad ? 1 : 0);
})();
