// 게임 방: 클레어, 미나, 지호와 영어로 하는 세 가지 게임. 카드와 알아듣기는 deck.js, 얼굴과 내 차례는 kit.js
(function () {
  const D = DECK, K = KIT({ art: KROOT + 'art/', host: 'claire', who: { claire: '클레어', mina: '미나', jiho: '지호' }, icons: { cam: '<path d="M4 7.500h3l1.500-2h7l1.500 2h3v11H4z"/><circle cx="12" cy="12.700" r="3.300"/>' } }), { $, $$, h, ic, pic, pick, mix, fx, say, guide, sub, dock, turn, wait } = K, app = $('#app');
  const [S, save] = K.store('claire-play-v1', { n: 0, won: 0, words: [] }); let pts, on = [], all = [], hid = null, cam = null;
  const P = ['me', 'mina', 'jiho'], FR = ['mina', 'jiho'], L = D.SAY;

  // ── 자리
  const seat = id => h('div', { class: 'seat', 'data-who': id }, h('div', { class: 'pic', style: id === 'me' ? '' : `background-image:url(${KROOT}art/p_${id}.webp)` }, id === 'me' ? h('button', { class: 'cam', 'aria-label': '내 얼굴 켜기', onclick: camera }, ic('cam'), h('small', {}, '내 얼굴')) : ''), h('div', { class: 'tag' }, h('span', {}, K.name(id)), id === 'claire' ? '' : h('b', { class: 'pt' }, String(pts[id]))));
  async function camera() { const b = $('[data-who=me] .pic'); if (cam) { cam.getTracks().forEach(t => t.stop()); cam = null; const v = $('video', b); v && v.remove(); return; } try { cam = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 320, height: 320 } }); face(); } catch (e) { K.note('카메라를 켤 수 없어요. 카메라 없이도 게임은 똑같이 돼요.'); } }
  const face = () => { const b = $('[data-who=me] .pic'); if (!cam || !b) return; const v = h('video', { autoplay: true, muted: true, playsinline: true }); v.muted = true; v.srcObject = cam; b.prepend(v); v.play().catch(() => {}); };
  const give = (id, n) => { pts[id] += n; const e = $(`[data-who=${id}] .pt`); if (e) { e.textContent = pts[id]; e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); } fx.ding(); };
  const view = v => { $('.play').dataset.v = v; };

  // ── 카드
  const card = i => h('button', { class: 'card', 'data-i': i, 'aria-label': D.C[i][1], onclick: () => { if (K.hear && !$(`[data-i=${i}]`).classList.contains('off') && i !== hid) K.hear(D.it(i)[0], D.it(i)[1]); } }, h('span', { class: 'in' }, h('span', { class: 'front' }, pic(i), h('small', { lang: 'en' }, D.C[i][0])), h('span', { class: 'back' })));
  async function deal(list) { all = list; on = list.slice(); const t = $('.table'); t.replaceChildren(h('div', { class: 'cards' }, list.map(card))); const cs = $$('.card'); cs.forEach((c, i) => { c.style.animationDelay = i * 45 + 'ms'; }); fx.flip(); await wait(700); }
  async function drop(out) { for (const i of out) { const c = $(`[data-i=${i}]`); c && c.classList.add('off'); on = on.filter(x => x !== i); fx.flip(); await wait(85); } if (out.length) await wait(250); }
  const star = i => { $$('.card').forEach(c => c.classList.toggle('star', c.dataset.i === i)); };
  // 서로 잘 갈리는 열두 장. 지난번에 나온 것은 되도록 뺀다
  function twelve() { const old = new Set(S.last || []), a = mix(D.ids.filter(i => !old.has(i))).concat(mix([...old])).slice(0, 12); S.last = a; return mix(a); }
  async function banner(n, t, s) { view('title'); fx.pop(); $('.table').replaceChildren(h('div', { class: 'banner' }, h('span', {}, `게임 ${n}`), h('h2', {}, t), h('p', {}, s))); sub('', '', ''); dock(); }

  // ── 게임 1: 질문해서 카드 찾기
  const whole = t => /^(?:is|can|does|do|has|are|was)\b/i.test(t), ans = (a, v) => v === 2 ? L.some : (q => q.startsWith('Is') ? L.is : q.startsWith('Can it') ? L.can : q.startsWith('Can you') ? L.you : q.startsWith('Does') ? L.does : L.do)(D.A[a][1])[v ? 0 : 1];
  async function seek(first) {
    await deal(twelve()); view('cards'); const t = pick(all), used = new Set(); window.__secret = t; await say('claire', pick(L.picked)); let order = first, i = 0, go = false;
    if (S.n < 1 && first[0] !== 'me') await guide('질문을 하나씩 해서, 내가 고른 카드를 찾아보세요.');
    for (let guard = 0; guard < 24; guard++) {
      const who = go || order[i++ % order.length]; go = false; let r; const as = D.asks(on, used);
      if (who === 'me') {
        const few = on.length < 4 || !as.length, c = few ? mix(on).slice(0, 3).map(x => [...D.isit(x), x]) : mix(as.slice(0, 5)).slice(0, 3).map(a => [D.A[a][1], D.A[a][2]]);
        sub('claire', ...(few ? L.what : L.ask)); r = await turn({ task: few ? '카드 이름을 맞혀 보세요' : '영어로 질문하세요', chips: c, model: c[0], q: few ? L.what : L.ask, hide: S.n > 0 && !few, open: S.n < 1 && guard < 3, read: x => D.read(x, all) });
        if (r.rescued) { const a = D.read([c[0][0]], all); r = { ...a, said: c[0][0] }; sub('me', c[0][0], c[0][1]); await wait(700); }
      } else { r = as.length && on.length > (S.n > 2 ? 2 : 1) ? { a: pick(as.slice(0, 3)) } : { i: pick(on) }; await say(who, r.a ? D.A[r.a].slice(1, 3) : D.isit(r.i), { gap: 100 }); }
      if (r.a) { used.add(r.a); const v = D.is(t, r.a); if (who === 'me' && !whole(r.said)) await say('claire', D.A[r.a].slice(1, 3), { gap: 120 }); await say('claire', ans(r.a, v), { gap: 60 }); const out = v === 2 ? [] : on.filter(x => { const k = D.is(x, r.a); return k !== 2 && k !== v; }); if (!out.length && v !== 2 && who === 'me') K.note('이번 질문으로는 넘어간 카드가 없어요. 다른 걸 물어보세요.'); await drop(out); if (on.length === 1) go = who; }
      else if (r.i === t) { star(t); fx.win(); await say('claire', L.yes); await say('claire', D.it(t)); give(who, 3); await say(who === 'me' ? 'claire' : who, who === 'me' ? pick(L.good) : pick(L.mine)); return; }
      else { await say('claire', L.nope, { gap: 60 }); if (on.includes(r.i)) await drop([r.i]); if (on.length === 1) go = who; }
    }
    star(t); await say('claire', D.it(t));
  }

  // ── 게임 2: 설명을 듣고 맞히기, 내가 설명하기
  const fits = (x, a, no) => no ? D.is(x, a) !== 1 : D.is(x, a) !== 0;
  const tells = (t, used) => Object.keys(D.A).filter(a => a !== 'thing' && !used.has(a) && D.is(t, a) === 1).sort((p, q) => on.filter(x => fits(x, p)).length - on.filter(x => fits(x, q)).length);
  async function hear2(who) { // 친구가 설명하고 내가 맞힌다
    await deal(twelve()); view('cards'); const ok = all.filter(x => tells(x, new Set()).length > 2), t = pick(ok), used = new Set(); window.__secret = t; await say(who, L.listen);
    for (let n = 0; n < 6; n++) { const as = tells(t, used), a = n ? as[0] : as[Math.min(as.length - 1, 2)]; if (a) { used.add(a); await say(who, D.A[a].slice(3, 5), { gap: 60 }); }
      if (n < 1) { continue; } const can = on.filter(x => [...used].every(a => fits(x, a))), c = mix([t, ...mix(can.filter(x => x !== t)).concat(mix(on.filter(x => x !== t && !can.includes(x)))).slice(0, 2)]).map(x => [...D.isit(x), x]), clue = [...used].slice(-2).map(a => D.A[a]);
      sub(who, clue.map(a => a[3]).join(' '), clue.map(a => a[4]).join(' ')); const r = await turn({ task: '무슨 카드일까요?', chips: c, model: [...D.isit(t)], q: [clue[clue.length - 1][3], clue[clue.length - 1][4]], who, hide: S.n > 1, read: x => { const r = D.read(x, all); return r && r.i ? r : null; } });
      if (r.rescued || r.i === t) { star(t); fx.win(); await say(who, L.yes); await say(who, D.it(t)); if (!r.rescued) { give('me', n < 2 ? 3 : 2); await say('claire', pick(L.good)); } return; } await say(who, L.nope, { gap: 60 }); await drop([r.i].filter(x => on.includes(x))); }
    star(t); await say(who, D.it(t));
  }
  async function tell2() { // 내가 설명하고 친구들이 맞힌다
    await deal(twelve()); view('mine'); const ok = all.filter(x => tells(x, new Set()).length > 2), t = hid = pick(ok), used = new Set(); window.__secret = t; let g = 0; star(t); await guide('반짝이는 카드는 나만 알아요. 이름은 말하지 말고, 영어로 설명해 주세요.');
    for (let n = 0; n < 7; n++) { const as = tells(t, used); if (!as.length) break; const c = mix(as.slice(0, 3)).map(a => D.A[a].slice(3, 5)), w = FR[g++ % 2]; sub(w, ...(n ? L.more : L.tell));
      const r = await turn({ task: '이름 빼고 설명하세요', chips: c, model: c[0], who: w, q: n ? L.more : L.tell, hide: S.n > 1, open: S.n < 1 && n < 2, read: x => { const r = D.read(x, [t]); return r; } });
      if (r.i) { fx.buzz(); await say('claire', L.taboo); g--; continue; } let a = r.a, no = r.no; if (r.rescued) { a = D.read([c[0][0]], [])?.a; no = 0; sub('me', ...c[0]); await wait(700); }
      if (!fits(t, a, no)) { await say('claire', L.look); g--; continue; } used.add(a); if (!r.rescued && !/^(?:it|you|this|they|its|that|i)\b/i.test(r.said) && !no) await say('claire', D.A[a].slice(3, 5), { gap: 80 });
      await drop(on.filter(x => x !== t && !fits(x, a, no))); const q = n < 1 && on.length > 1 ? pick(on.filter(x => x !== t)) : pick(on); await say(w, D.isit(q), { gap: 80 });
      if (q === t) { hid = null; fx.win(); await say('claire', L.yes); give('me', 3); give(w, 1); await say(w, pick(L.hint)); return; } await say('claire', L.nope, { gap: 60 }); await drop([q]); }
    hid = null; await say('claire', D.it(t));
  }

  // ── 게임 3: 가려진 그림, 먼저 말하기
  let peel = 0; async function race() {
    const ids = mix(Object.keys(D.DO).filter(x => !(S.acts || []).includes(x))).slice(0, 6); S.acts = ids.length < 6 ? [] : [...(S.acts || []), ...ids].slice(-9); if (ids.length < 6) ids.push(...mix(Object.keys(D.DO).filter(x => !ids.includes(x))).slice(0, 6 - ids.length)); view('race');
    for (let n = 0; n < 6; n++) { const id = ids[n], l = D.DO[id], demo = !n, lim = Math.max(6500, 12500 - n * 700 - S.n * 800); window.__secret = id; $('.table').replaceChildren(h('div', { class: 'photo' }, pic(id), h('div', { class: 'tiles' }, Array.from({ length: 16 }, () => h('i', {}))), h('b', { class: 'cnt' }, `${n + 1} / 6`))); const ts = mix($$('.tiles i')); clearInterval(peel);
      const open = ms => { clearInterval(peel); peel = setInterval(() => { const t = ts.pop(); if (!t) return clearInterval(peel); t.classList.add('gone'); fx.tick(); }, ms); }, bare = () => { clearInterval(peel); $$('.tiles i').forEach(t => t.classList.add('gone')); };
      const c = mix([id, ...mix(Object.keys(D.DO).filter(x => x !== id)).slice(0, 2)]).map(x => D.DO[x].slice(0, 2)), base = { task: '먼저 말하면 이겨요', chips: c, model: l, q: L.doing, hide: true, quick: true, read: x => D.act(x, id) };
      await say('claire', L.doing, { gap: 40 });
      if (demo) { open(150); await wait(1700); bare(); await say('jiho', l); fx.ding(); await say('claire', L.yes); give('jiho', 1); continue; }
      open(lim / 20); let r = await turn({ ...base, limit: lim, slow: lim * .55 });
      if (r.late) { const w = pick(FR), miss = Math.random() < .5; bare(); await say(w, miss ? D.DO[pick(Object.keys(D.DO).filter(x => x !== id))] : l, { gap: 60 }); if (miss) { fx.buzz(); await say('claire', L.nope, { gap: 40 }); r = await turn({ ...base, task: '지금이 기회예요', open: 1 }); } else { fx.ding(); await say('claire', L.yes); give(w, 1); continue; } }
      bare(); if (r.rescued) { await say('claire', l); continue; } fx.ding(); give('me', r.full ? 2 : 1); await say('claire', l); if (n === 3) await say('claire', pick(L.good)); }
    clearInterval(peel);
  }

  // ── 시작과 끝
  const quit = () => { K.stop(); clearInterval(peel); off(); home(); }, off = () => { cam && cam.getTracks().forEach(t => t.stop()); cam = null; };
  function home() {
    K.stop(); clearInterval(peel); hid = null; const go = h('button', { class: 'big', onclick: () => start(go) }, '게임 시작');
    const fan = mix(D.ids).slice(0, 5); app.replaceChildren(h('main', { class: 'home' }, h('div', { class: 'fan' }, fan.map((i, n) => h('span', { class: 'fc', style: `--n:${n - 2}` }, pic(i)))), h('div', { class: 'hb' }, h('h1', {}, '말하면 이기는', h('br'), '게임 방'), h('p', { class: 'lead' }, S.n ? `${S.n}번 했고, ${S.won}번 1등 했어요. 이번에는 카드가 달라요.` : '미나와 지호를 영어로 이겨 보세요.'), h('div', { class: 'vs' }, ['mina', 'jiho'].map(i => h('span', { style: `background-image:url(${KROOT}art/p_${i}.webp)` })), h('p', {}, h('b', {}, '게임 세 가지, 5분쯤'), h('small', {}, '카드 찾기, 말로 설명하기, 먼저 말하기'))), go, h('p', { class: 'fine' }, '같이 하는 사람은 모두 AI예요.')))); K.load('claire');
  }
  async function start(btn) {
    btn.disabled = true; await K.micOK(btn); pts = { me: 0, mina: 0, jiho: 0 }; K.heard.length = 0; K.stuck = 0; const k = ++K.run;
    app.replaceChildren(h('main', { class: 'play', 'data-v': 'title' }, h('header', {}, h('b', {}, '게임 방'), h('button', { class: 'x', 'aria-label': '나가기', onclick: () => K.ask('게임을 그만할까요?', '그만하기', '계속하기', quit) }, ic('x'))), h('div', { class: 'seats' }, seat('claire'), ...FR.map(seat), seat('me')), h('div', { class: 'table' }), h('div', { class: 'subs' }), h('div', { class: 'dock' }))); face();
    try { await banner(1, '무슨 카드일까?', '질문해서 카드를 찾아요'); for (const i of ['claire', ...FR]) K.wear(i, $(`[data-who=${i}] .pic`)).catch(() => {}); await K.wait(900); await say('claire', S.n ? L.back : L.hi); await seek(['mina', 'me', 'jiho', 'me']); await seek(['me', 'jiho', 'me', 'mina']);
      await banner(2, '말로 설명하기', '이름을 말하지 않고 알려 줘요'); await say('claire', L.g2); await hear2(pick(FR)); await tell2(); await tell2();
      await banner(3, '먼저 말하기', '가려진 그림이 뭐 하는 그림일까요?'); await say('claire', L.g3); await race(); await end(); } catch (e) { if (!e || !e.quit) { console.error(e); if (k === K.run) quit(); } }
  }
  async function end() {
    const top = P.slice().sort((a, b) => pts[b] - pts[a] || (a === 'me' ? -1 : 1)), me = top[0] === 'me'; S.n++; if (me) S.won++; save(); view('end'); fx.win(); $('.table').replaceChildren(h('div', { class: 'podium' }, [top[1], top[0], top[2]].map((i, n) => h('div', { class: 'pd p' + [2, 1, 3][n] }, n === 1 ? pic('trophy', 'tro') : '', h('b', {}, K.name(i)), h('span', {}, pts[i] + '점'))))); await say('claire', me ? L.win : L.lose); await say(me ? pick(FR) : 'claire', me ? L.again : L.bye); K.stop(); off();
    const H = [...new Map(K.heard.map(x => [x.t, x])).values()], solo = H.filter(x => !x.helped).length;
    app.replaceChildren(h('main', { class: 'done' }, pic(me ? 'trophy' : 'clap', 'cup'), h('h2', {}, me ? '오늘 1등이에요' : `${K.name(top[0])} 1등, 나는 ${pts.me}점`), h('p', { class: 'lead' }, `영어로 ${H.length}번 말했고, ${solo}번은 도움 없이 했어요.`), H.length ? h('ul', { class: 'mine' }, H.map(x => h('li', { lang: 'en' }, x.t, x.helped ? '' : h('i', { lang: 'ko' }, '혼자')))) : '', h('button', { class: 'big', onclick: home }, '한 판 더'), window.BACK ? h('a', { class: 'txt', href: BACK }, '학원으로 돌아가기') : ''));
  }
  addEventListener('pagehide', off); K.ready(home);
})();
