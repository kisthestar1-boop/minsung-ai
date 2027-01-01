// 발표 무대: 무대 뒤에서 이야기 다섯 조각을 모으고, 막이 오르면 한 문장씩 말하고, 친구들의 질문에 답한다
(function () {
  const X = STORY, K = KIT({ art: KROOT + 'art/', host: 'claire', who: { claire: '클레어', mina: '미나', jiho: '지호' }, icons: { cam: '<path d="M4 7.500h3l1.500-2h7l1.500 2h3v11H4z"/><circle cx="12" cy="12.700" r="3.300"/>' } }), { $, $$, h, ic, pic, pick, mix, fx, say, guide, sub, turn, wait, tone } = K, app = $('#app'), [S, save] = K.store('claire-show-v1', { n: 0, log: [] }), PS = ['hi', 'did', 'how', 'best', 'next'];
  let cam = null, ac = null;
  const off = () => { cam && cam.getTracks().forEach(t => t.stop()); cam = null; }, day = t => { const d = new Date(t); return `${d.getMonth() + 1}월 ${d.getDate()}일`; };
  // 박수: 짧은 잡음을 흩뿌린다
  const clap = (sec = 2.2, v = .22) => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); const r = ac.sampleRate, b = ac.createBuffer(1, r * sec, r), d = b.getChannelData(0); for (let i = 0, n = sec * 95; i < n; i++) { const t = Math.random() ** .8 * sec, p = t * r | 0, a = (.35 + Math.random() * .65) * Math.min(1, (sec - t) * 1.4); for (let j = 0; j < r * .012 && p + j < d.length; j++) d[p + j] += (Math.random() * 2 - 1) * a * Math.exp(-j / (r * .0026)); } const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = .6; g.gain.value = v; s.buffer = b; s.connect(f).connect(g).connect(ac.destination); s.start(); } catch (e) {} const c = $('.crowd'); if (c) { c.classList.add('cheer'); setTimeout(() => c.classList.remove('cheer'), sec * 1000); } };
  const curtain = () => [h('div', { class: 'cur l' }), h('div', { class: 'cur r' }), h('div', { class: 'val' })];
  function home() {
    K.stop(); off(); const go = h('button', { class: 'big', onclick: () => start(go) }, S.n ? '이번 이야기 시작' : '무대 뒤로 들어가기');
    app.replaceChildren(h('main', { class: 'home' }, h('div', { class: 'hall' }, curtain(), h('h1', {}, h('span', {}, '오늘 밤은'), h('b', {}, '내 이야기'))), h('div', { class: 'hb' }, h('p', { class: 'lead' }, '클레어와 이야기를 만들고, 친구들 앞에서 영어로 발표해요.'), go, S.log.length ? h('div', { class: 'past' }, h('h2', {}, '지난 무대'), S.log.slice(-3).reverse().map(x => h('details', {}, h('summary', {}, day(x.t), h('small', {}, `${x.L.length}문장`)), h('ul', {}, x.L.map(t => h('li', { lang: 'en' }, t)))))) : h('p', { class: 'fine' }, '5분쯤 걸려요. 친구들은 모두 AI예요.')))); K.load('claire');
  }
  async function camera() { const b = $('.me'); if (cam) { off(); const v = $('video', b); v && v.remove(); b.classList.remove('on'); return; } try { cam = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 480, height: 480 } }); const v = h('video', { autoplay: true, playsinline: true }); v.muted = true; v.srcObject = cam; b.prepend(v); b.classList.add('on'); v.play().catch(() => {}); } catch (e) { K.note('카메라를 켤 수 없어요. 카메라 없이도 발표는 똑같이 돼요.'); } }
  const shell = (cls, ...top) => app.replaceChildren(h('main', { class: 'play ' + cls }, h('header', {}, h('b', {}, cls === 'back' ? '무대 뒤' : '무대 위'), h('button', { class: 'x', 'aria-label': '나가기', onclick: () => K.ask('발표를 그만할까요?', '그만하기', '계속하기', home) }, ic('x'))), ...top, h('div', { class: 'subs' }), h('div', { class: 'dock' })));
  const slots = T => h('div', { class: 'slots' }, PS.map((p, i) => h('span', { class: T[p] ? 'got' : '' }, T[p] ? pic(T[p][2]) : String(i + 1))));
  async function start(btn) {
    btn.disabled = true; await K.micOK(btn); K.heard.length = 0; K.stuck = 0; const k = ++K.run, T = {}, C = {}, old = S.log[S.log.length - 1];
    try {
      shell('back', h('section', { class: 'mirror' }, h('div', { class: 'glass' })), slots(T)); K.wear('claire', $('.glass')).catch(() => {}); await wait(500); await say('claire', X.SAY.claire.star[S.n ? 1 : 0]);
      if (old && X.NEXT[old.next]) { const q = X.last(old.next); await say('claire', q); const r = await turn({ task: '대답해 보세요', q, chips: X.DONE, model: X.DONE[0], open: 1, read: X.ans(X.DONE) }); await say('claire', r.i ? X.SAY.claire.no : X.SAY.claire.yes); } else await guide('먼저 이야기를 만들어요. 물어보는 말에 영어로 대답하면 발표 카드가 돼요.');
      for (const p of PS) { const q = X.PART[p][1], A = Object.keys(X.PART[p][0]), used = old && old.C ? old.C[p] : '', ch = mix(A.filter(x => x !== used)).slice(0, 3); await say('claire', q); const r = await turn({ task: p === 'hi' ? '인사를 골라 말하세요' : '내 이야기를 말하세요', q, chips: ch.map(c => X.said(p, c)), model: X.said(p, ch[0]), open: S.n < 2, read: X.read(p) }); C[p] = r.k || ch[0]; T[p] = X.line(p, C[p]); sub('me', T[p][0], T[p][1]); $('.slots').replaceWith(slots(T)); fx.ding(); await wait(1300); if (p !== 'next') await say('claire', pick(X.SAY.claire.ok)); }
      await say('claire', X.SAY.claire.go); await stage(T, C);
    } catch (e) { if (!e || !e.quit) { console.error(e); if (k === K.run) home(); } }
  }
  const clue = (l, i, n, on) => h('div', { class: 'cue' }, pic(l[2]), h('p', {}, h('b', { lang: 'en' }, on ? l[0] : l[0].split(' ').slice(0, 2).join(' ') + ' ...'), h('span', {}, l[1])), h('small', {}, `${i} / ${n}`));
  async function stage(T, C) {
    K.bare(); const L = [...PS.map(p => T[p]), X.BYE], seat = id => h('div', { class: 'seat', 'data-who': id }, h('div', { class: 'pic', style: `background-image:url(${KROOT}art/p_${id}.webp)` }), h('span', {}, K.name(id)));
    shell('stage', h('section', { class: 'hall' }, h('div', { class: 'beam' }), h('div', { class: 'me' }, h('button', { class: 'cam', 'aria-label': '내 얼굴 켜기', onclick: camera }, ic('cam'), h('small', {}, '내 얼굴 켜기'))), h('div', { class: 'spot' }), curtain()), h('section', { class: 'crowd' }, ['mina', 'claire', 'jiho'].map(seat)));
    for (const i of ['claire', 'mina', 'jiho']) K.wear(i, $(`[data-who=${i}] .pic`)).catch(() => {}); await wait(600); if (!S.n) await guide('카드를 보고 한 문장씩 말해 보세요. 친구들이 들어요.'); await say('claire', X.SAY.claire.intro); $('.hall').classList.add('open'); clap(2.6); [392, 523, 659].forEach((f, i) => tone(f, i * .12, .5, .07, 'triangle')); await wait(1700);
    const R = { did: ['mina', X.SAY.mina.did], how: ['jiho', X.SAY.jiho[X.HOW[C.how][4]]], best: ['mina', X.SAY.mina.best], next: ['jiho', X.SAY.jiho.next] };
    for (let i = 0; i < L.length; i++) { const l = L[i], p = PS[i], full = S.n < 1; const c = $('.cue'); c && c.remove(); $('.hall').append(clue(l, i + 1, L.length, full)); sub('', '', ''); const r = await turn({ task: '무대에서 말하세요', chips: [[l[0], l[1]]], model: l, slow: 5500, read: X.hit(l[0]) }); $('.cue').classList.add('fly'); if (r.rescued) sub('me', l[0], l[1]); const m = R[p]; if (m) { clap(.9, .1); if (i % 2 || Math.random() < .5) await say(m[0], pick(m[1])); else await wait(700); } else if (i) { clap(3, .26); await wait(1600); } else { clap(1.4, .16); await wait(900); } }
    const c = $('.cue'); c && c.remove(); await say('claire', X.SAY.claire.qs);
    const D = X.DID[C.did], Q = async (w, q, A) => { await say(w, q); return turn({ who: w, task: '대답해 보세요', q, chips: A, model: A[0], open: S.n < 2, read: X.ans(A) }); };
    await Q('mina', D[4], D[5]); await say('mina', pick(X.SAY.mina.ok)); await Q('claire', X.SAY.claire.why, X.WHY); const j = await Q('jiho', X.SAY.jiho.join, X.JOIN); await say('jiho', j.i ? X.SAY.jiho.no : X.SAY.jiho.yes);
    clap(3.4, .28); $('.hall').append(h('div', { class: 'gift' }, Array.from({ length: 9 }, (_, i) => h('i', { style: `--x:${8 + i * 10.5}%;--d:${(i * 37) % 9 / 10}s` }, pic(i % 3 ? 'flowers' : 'star'))))); fx.win(); await say('claire', pick(X.SAY.claire.end)); await wait(900); end(L, C);
  }
  function end(L, C) {
    K.stop(); off(); S.n++; S.log.push({ t: Date.now(), L: L.map(l => l[0]), next: C.next, C }); S.log = S.log.slice(-30); save(); const solo = new Set(K.heard.filter(x => !x.helped).map(x => x.t)).size;
    app.replaceChildren(h('main', { class: 'done' }, h('div', { class: 'poster' }, h('small', {}, `${S.n}번째 무대 · ${day(Date.now())}`), h('h2', {}, '내 이야기'), h('ol', {}, L.map(l => h('li', {}, pic(l[2]), h('p', {}, h('b', { lang: 'en' }, l[0]), h('span', {}, l[1])))))), h('p', { class: 'lead' }, `영어 여섯 문장으로 발표하고, 질문 세 개에 답했어요.${solo ? ` ${solo}번은 도움 없이 말했어요.` : ''}`), h('button', { class: 'big', onclick: home }, '공연장으로 돌아가기'), window.BACK ? h('a', { class: 'txt', href: BACK }, '학원으로 돌아가기') : '')); scrollTo(0, 0);
  }
  K.ready(home);
})();
