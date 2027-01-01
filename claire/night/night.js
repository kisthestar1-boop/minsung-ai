// 어젯밤 아홉 시: 화면, 목소리, 차례. 사건과 말 알아듣기는 mystery.js
(function () {
  const X = CASE, $ = (s, e = document) => e.querySelector(s), wait = ms => new Promise(r => setTimeout(r, ms)), ART = KROOT + 'art/';
  const h = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [n, v] of Object.entries(a || {})) n.startsWith('on') ? e[n] = v : n === 'html' ? e.innerHTML = v : v !== false && v != null && e.setAttribute(n, v === true ? '' : v); e.append(...k.flat().filter(x => x != null && x !== false)); return e; };
  const app = $('#app'), KEY = 'claire-night-v1'; let S = { n: 0, log: [] }; try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) {} const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const nameKo = id => id === 'claire' ? '클레어' : id === 'me' ? '나' : X.WHO[id][1];
  const I = { mic: '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', send: '<path d="M5 12h13M12.5 6.5 18 12l-5.5 5.5"/>', call: '<path d="M5 4h3.5l1.7 4.3-2.1 1.5a11 11 0 0 0 6.1 6.1l1.5-2.1L20 15.500V19a1.500 1.500 0 0 1-1.600 1.500A15.500 15.500 0 0 1 3.500 5.600 1.500 1.500 0 0 1 5 4Z"/>' }, ic = n => h('i', { class: 'ic', html: `<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>` });
  const pic = (n, c = '', alt = '') => h('img', { src: ART + n + '.webp', alt, class: c });

  // ── 소리
  let ax = null, bed = null; const tone = (f, t, d, v = .1, type = 'sine', to) => { if (!ax) return; const o = ax.createOscillator(), g = ax.createGain(), n = ax.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + d); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.001, n + d); o.connect(g).connect(ax.destination); o.start(n); o.stop(n + d); };
  const fx = { click: () => { tone(1900, 0, .03, .09, 'square'); tone(420, .02, .07, .1, 'triangle'); }, ring: () => [0, .16, .32].forEach(t => { tone(988, t, .12, .05, 'triangle'); tone(1319, t + .06, .12, .05, 'triangle'); }), on: () => tone(660, 0, .09, .05), sting: () => { tone(98, 0, 1.3, .2, 'sawtooth', 92); tone(146.800, 0, 1.3, .08, 'sawtooth', 138); tone(207, .05, 1.1, .05, 'triangle'); }, turn: () => tone(180, 0, .22, .1, 'sine', 90), win: () => [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, i * .11, .6, .08, 'triangle')), tick: () => { tone(2400, 0, .02, .03, 'square'); tone(1800, .5, .02, .025, 'square'); } };

  // ── 얼굴
  let face = null, run = 0, type = false, stuck = 0, hop = null, on = ''; const alive = k => { if (k !== run) throw { quit: 1 }; };
  const load = id => new Promise(ok => { const F = window.TFACES || {}; if (F[id]) return ok(F[id]); const s = h('script', { src: `face_${id}.js` }); s.onload = () => ok(window.TFACES[id]); s.onerror = () => ok(null); document.head.append(s); });
  const drop = () => { if (!face) return; cancelAnimationFrame(face.raf); const g = face.gl && face.gl.getExtension('WEBGL_lose_context'); g && g.loseContext(); face = null; };
  async function show(id, mood = 'rest') { const box = $('.man'); if (!box || on === id) { face && face.setMood(mood); return; } const k = run; on = id; box.classList.remove('up'); fx.turn(); await wait(240); alive(k); drop(); const c = h('canvas'), f = new Face(c); box.replaceChildren(h('div', { class: 'still', style: `background-image:url(${ART}p_${id}.webp)` }), c); face = f; f.setMood(mood); const F = await load(id); alive(k); if (F && face === f) await f.start(F.base, F.atlas, F.L ? F : null, F.M).catch(() => {}); alive(k); box.classList.add('up'); document.querySelectorAll('.sus').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id)); await wait(200); alive(k); }

  // ── 말
  const sub = (who, en, ko, cls = '') => { const b = $('.subs'); if (!b) return; b.className = 'subs ' + cls + (who === 'me' ? ' mine' : ''); b.replaceChildren(h('b', { class: 'who' }, nameKo(who)), en ? h('p', { class: 'en', lang: 'en' }, en) : '', ko ? h('p', { class: en ? 'ko' : 'ko tell' }, ko) : ''); };
  async function voice(who, text, o, k) { for (;;) { const f = on === who ? face : null, rate = o.rate || .94; let p = FacePlan.plan(text, 52 / rate); const go = c => { if (c && c.snd) p = FacePlan.fit(p, c.snd, c.amp, c.r || rate); f && f.gl && f.play(p.ev); };
    try { await PF.speak(text, { voice: '#' + who, rate, lang: o.ko ? 'ko' : 'en', start: go }); } catch (e) { alive(k); if (PF.paused) { await PF.awake(); alive(k); await wait(300); continue; } if (e && e.code !== 'stopped') await wait(Math.min(3500, 500 + p.ms)); } finally { f && f.hush(); } alive(k); return; } }
  const say = async (who, l, o = {}) => { const k = run; alive(k); sub(who, l[0], l[1]); busy(who); await voice(who, l[0], o, k); await wait(o.gap ?? 260); alive(k); };
  const guide = async (ko, o = {}) => { const k = run; alive(k); sub('claire', '', ko); busy('claire'); await voice('claire', ko, { ko: 1, rate: 1 }, k); await wait(200); alive(k); };
  const dock = (...k) => { const d = $('.dock'); d && d.replaceChildren(...k.filter(Boolean)); };
  const busy = who => dock(h('p', { class: 'talking' }, h('i', {}), h('i', {}), h('i', {}), h('span', {}, `${X.iga(nameKo(who))} 말하고 있어요`)));
  let nt = 0; const note = t => { let n = $('.note'); if (!n) { n = h('div', { class: 'note', role: 'status' }); document.body.append(n); } n.textContent = t; n.classList.add('on'); clearTimeout(nt); nt = setTimeout(() => n.classList.remove('on'), 3400); };

  // ── 내 차례. hop: 얼굴이나 단추를 누르면 듣기를 멈추고 그리로 간다
  const heard = [];
  async function turn(o) {
    const k = run; window.__turn = { o, n: (window.__turn ? window.__turn.n : 0) + 1 }; let miss = 0, quiet = 0, helped = 0, shown = !!o.open, out = null, tap = null, bad = 0; const pick = o.chips || [], seen = new Set(), hide = !!o.hide;
    hop = r => { out = r; PF.cancelListen(); tap && tap(null); };
    const chips = () => { if (shown) return; shown = 1; draw(live); }; let live = false;
    const draw = v => { live = v;
      const row = (shown || type) && pick.length ? h('div', { class: 'chips' }, pick.map(c => h('button', { class: 'chip', 'data-en': c[0], onclick: () => { if (type) tap && tap(c[0]); else { helped = 1; seen.add(c[0]); hear(c[0], c[1]); } } }, hide && !seen.has(c[0]) && !type ? h('b', {}, c[1]) : [h('b', { lang: 'en' }, c[0]), h('small', {}, c[1])]))) : '';
      const bar = type ? h('form', { class: 'typ', onsubmit: e => { e.preventDefault(); const t = $('input', e.target).value.trim(); t && tap && tap(t); } }, h('input', { placeholder: '영어로 적거나 위에서 골라요', 'aria-label': '영어로 적기', autocomplete: 'off' }), h('button', { class: 'go', 'aria-label': '보내기' }, ic('send')))
        : h('button', { class: 'mic' + (v ? ' live' : ''), onclick: () => { if (v) PF.stopListen(); } }, h('span', { class: 'rings' }, ic('mic')), h('span', {}, h('b', {}, v ? o.task || '영어로 물어보세요' : '잠깐만요'), h('small', {}, v ? '다 말하면 저절로 넘어가요' : '마이크를 켜고 있어요')));
      dock(row, bar, h('div', { class: 'side' }, !shown && !type && pick.length ? h('button', { class: 'txt', onclick: () => { helped = 1; chips(); } }, '뭐라고 하지?') : '', h('button', { class: 'txt', onclick: () => { type = !type; if (type) PF.cancelListen(); else tap && tap(null); } }, type ? '마이크로 말하기' : '말하기 어려워요'), o.accuse && h('button', { class: 'txt hot', onclick: () => hop({ accuse: 1 }) }, '범인을 알겠어요'))); };
    const hear = async (t, ko) => { PF.cancelListen(); sub('claire', t, ko); await voice('claire', t, { rate: .8 }, k).catch(() => {}); };
    const end = r => { hop = null; return r; };
    for (;;) { alive(k); if (PF.paused) await PF.awake(); alive(k); let got = null, t1 = setTimeout(chips, o.slow || 7000);
      try {
        if (type || !PF.canListen) { type = true; draw(false); got = await new Promise(r => { tap = r; }); tap = null; if (out) { clearTimeout(t1); return end(out); } if (got === null) { clearTimeout(t1); continue; } got = [got]; }
        else { draw(false); got = await PF.listen({ open: () => { fx.on(); draw(true); }, hear: () => clearTimeout(t1), partial: x => { const b = $('.subs'); let m = $('.try', b); if (!m) { m = h('p', { class: 'try', lang: 'en' }); b.append(m); } m.textContent = x; } }); }
      } catch (e) { clearTimeout(t1); alive(k); if (out) return end(out); const c = e && e.code; if (type) continue; if (c === 'stopped') { if (PF.paused) await PF.awake(); await wait(150); if (PF.hushing) await PF.hushing; continue; } if (c === 'switch') continue;
        if (c === 'not_granted' || c === 'no_lang' || !PF.canListen) { type = true; note('마이크가 꺼져 있어서, 고르거나 적어서 할 수 있게 바꿨어요.'); continue; } if (c === 'busy' || c === 'network') { if (++bad > 3) { type = true; note('마이크가 잘 안 돼서, 고르거나 적어서 할 수 있게 바꿨어요.'); } await wait(400); continue; } quiet++; }
      clearTimeout(t1); alive(k); if (out) return end(out);
      if (got) { const r = o.read(got); if (r) { if (type) helped = 1; const t = r.said || got[0], s = pretty(t, r, pick); dock(); sub('me', s, ''); if (!o.small) heard.push({ t: s, helped }); stuck = 0; hop = null; await wait(480); alive(k); return { ...r, said: s, helped }; } miss++; sub('me', pretty(got[0]), ''); await wait(550); }
      if (miss + quiet >= 3) { dock(); hop = null; if (++stuck > 1 && !type) { type = true; stuck = 0; note('이제 눌러서 물어도 돼요. 마이크로 돌아가려면 아래를 눌러 주세요.'); } return { rescued: 1, helped: 2 }; }
      shown = 1; dock();
      if (miss + quiet >= 2 && o.model) { helped = 1; await say('claire', X.TELL[o.you ? 'you' : 'try'], { gap: 60 }); sub('claire', o.model[0], o.model[1]); await voice('claire', o.model[0], { rate: .8 }, k); } else if (got && on !== 'claire' && X.WHO[on]) await say(on, X.ETC.what); else if (o.q) sub(on, o.q[0], o.q[1]);
    }
  }
  const pretty = (t, r, pick = []) => { const same = pick.find(c => X.norm(c[0]) === X.norm(t)); if (same) return same[0]; t = t.trim().replace(/[.?!]+$/, ''); for (const i in X.WHO) t = t.replace(new RegExp('\\b' + i + '\\b', 'ig'), X.WHO[i][0]); t = t.replace(/\bi\b/g, 'I').replace(/^(?:wear|we're|ware|where's) (were|was|you)/i, 'Where $1').replace(/\bwhere where\b/i, 'Where were').replace(/^(who|what|where) where\b/i, '$1 were'); return t[0].toUpperCase() + t.slice(1) + (/^(?:who|what|where|did|do|are|were|was|can|how)\b/i.test(t) ? '?' : '.'); };

  // ── 밤의 집: 말한 방에 불이 켜지고 얼굴이 붙는다
  const DECO = { library: ['books'], bathroom: ['bath'], garage: ['car'], living: ['sofa'], kitchen: ['teapot'], garden: ['tree'] }; let pins = [], lone = new Set(), known = false;
  const house = C => h('section', { class: 'house', 'aria-label': '할머니 집 단면도' }, pic('moon', 'moon'), h('div', { class: 'roof', html: '<svg viewBox="0 0 600 70" preserveAspectRatio="none"><path d="M0 70 L44 14 Q50 6 62 6 L538 6 Q550 6 556 14 L600 70Z"/></svg>' }), X.rooms.map(r => h('div', { class: 'rm r-' + r, 'data-r': r }, DECO[r].map(d => pic(d, 'deco')), r === 'living' && C ? pic(C.item, 'loot') : '', h('span', { class: 'rn', lang: 'en' }, X.ROOM[r][0]), h('div', { class: 'pins' }))));
  function pin(list, alone) { let fresh = 0; for (const [p, r, by] of list) { const f = pins.find(x => x.p === p && x.r === r); if (f) { if (!by) f.by = null; continue; } pins.push({ p, r, by }); fresh++; } if (alone) lone.add(alone); if (fresh) fx.click(); drawPins(); return fresh; }
  const twice = p => new Set(pins.filter(x => x.p === p).map(x => x.r)).size > 1, clash = () => pins.some(x => twice(x.p)) ? 1 : X.rooms.some(r => { const a = pins.filter(x => x.r === r && !x.by); return a.length > 1 && a.some(x => lone.has(x.p)); }) ? 2 : 0;
  function drawPins() { const same = clash() === 2; for (const r of X.rooms) { const e = $('.rm.r-' + r); if (!e) return; const a = pins.filter(x => x.r === r); e.classList.toggle('lit', a.length > 0); const b = $('.pins', e), crowd = same && a.filter(x => !x.by).length > 1; for (const x of a) { let i = $(`[data-p=${x.p}]`, b); if (!i) { i = h('span', { class: 'pin', 'data-p': x.p, style: `background-image:url(${ART}p_${x.p}.webp)` }); b.append(i); } i.classList.toggle('said', !!x.by); i.classList.toggle('odd', twice(x.p) || crowd); i.title = nameKo(x.p); } } }

  // ── 들어가기 전: 클레어에게서 전화가 온다
  let rt = 0; const stop = () => { run++; clearInterval(rt); hop = null; PF.hush(); PF.cancelListen(); drop(); on = ''; };
  function title() {
    stop(); pins = []; lone = new Set(); const done = S.log.filter(x => x.ok).length, go = h('button', { class: 'big', onclick: enter }, ic('call'), h('span', {}, '전화 받기'));
    app.replaceChildren(h('main', { class: 'title' }, h('div', { class: 'hill' }, house()), h('div', { class: 'tb' }, h('h1', {}, '어젯밤', h('br'), '아홉 시'), h('p', { class: 'lead' }, done ? `해결한 사건 ${done}개. 이번에는 다른 물건, 다른 범인이에요.` : '영어로 물어서, 거짓말하는 한 사람을 찾으세요.'), h('div', { class: 'ringing' }, h('span', { class: 'cal', style: `background-image:url(${ART}p_claire.webp)` }), h('p', {}, h('b', {}, '클레어'), h('small', {}, '사건이 생겼대요'))), go, h('p', { class: 'fine' }, '5분쯤 걸려요. 나오는 사람은 모두 AI예요.'))));
    const k = run, seq = X.mix(X.rooms); let i = 0; const lamp = () => { if (k !== run) return clearInterval(rt); document.querySelectorAll('.title .rm').forEach(e => e.classList.toggle('lit', e.dataset.r === seq[i % 6])); i++; }; lamp(); rt = setInterval(lamp, 1500); load('claire');
    async function enter() { if (go.disabled) return; go.disabled = true; $('span', go).textContent = '연결하고 있어요'; try { ax = ax || new (window.AudioContext || window.webkitAudioContext)(); ax.resume(); } catch (e) {} fx.ring(); type = false; if (PF.micNew && PF.askMic) { const t = setTimeout(() => { $('span', go).textContent = '마이크를 허용해 주세요'; }, 700); await PF.askMic(); clearTimeout(t); } type = !PF.canListen; PF.warm(['Hello, detective.'], '#claire'); start(); }
  }
  const leave = () => { const d = h('div', { class: 'ask', role: 'dialog' }, h('div', {}, h('p', {}, '수사를 그만둘까요?'), h('button', { class: 'big', onclick: () => d.remove() }, '계속할게요'), h('button', { class: 'txt', onclick: () => { d.remove(); title(); } }, '나갈게요'))); document.body.append(d); };

  async function start() {
    stop(); const k = run; heard.length = 0; pins = []; lone = new Set(); stuck = 0; const first = S.n === 0, C = X.make(S.n, S.prev || {}), t0 = Date.now(); window.__case = C; const IT = X.ITEM[C.item]; C.cast.forEach(load);
    const sus = h('nav', { class: 'cast', 'aria-label': '용의자' }, C.cast.map(id => h('button', { class: 'sus', 'data-id': id, 'aria-pressed': 'false', onclick: () => { if (hop) hop({ to: id }); } }, h('i', { style: `background-image:url(${ART}p_${id}.webp)` }), h('span', {}, X.WHO[id][1]))));
    const left = h('p', { class: 'left' }); app.replaceChildren(h('main', { class: 'night', 'data-v': 'brief' }, h('div', { class: 'stage' }, h('div', { class: 'man' }), h('div', { class: 'shade' }), h('header', {}, left, h('button', { class: 'x', 'aria-label': '나가기', onclick: leave }, ic('x'))), sus, h('div', { class: 'subs' })), house(C), h('div', { class: 'dock' }))); scrollTo(0, 0);
    const N = $('.night'), view = v => N.dataset.v = v, alive2 = async ms => { await wait(ms); alive(k); };
    try {
      // 전화: 무슨 일이 있었나
      await show('claire', 'rest'); const open = X.TELL.open(C.item); $('.loot').classList.add('here'); await say('claire', open[0]); $('.r-living').classList.add('lit'); await say('claire', open[1]); fx.sting(); $('.loot').classList.remove('here'); await alive2(700); $('.r-living').classList.remove('lit'); view('cast'); await say('claire', open[2]); await say('claire', open[3]);
      if (first) await guide('영어로 물어서, 누가 거짓말을 하는지 찾아 주세요.');
      // 한 사람씩 묻는다
      const clear = new Set(), sure = () => C.cast.filter(x => !clear.has(x)); let q = first ? 10 : 9, tries = 0, again = 0, cur = null, cl = 0, asked = 0, step = first ? 0 : 9, who = null, used = 0; const told = new Set(), met = {}, M = id => met[id] = met[id] || { q: new Set(), n: 0 }, his = X.mix(['hi1', 'hi2', 'hi3', 'hi4']);
      const count = () => { left.replaceChildren('남은 질문 ', h('b', {}, String(q))); };
      const choose = async () => { view('pick'); sub('claire', '', '누구부터 만나 볼까요? 얼굴을 눌러 주세요.'); dock(h('p', { class: 'talking' }, h('span', {}, '위의 세 얼굴 가운데 하나를 누르세요'))); const id = await new Promise(r => { hop = x => r(x.to); setTimeout(() => r(C.cast[0]), 15000); }); hop = null; alive(k); return id; };
      cur = await choose(); count();
      for (;;) {
        who = null;
        if (q > 0) {
          const m = M(cur); view('ask'); if (on !== cur) { dock(); sub(cur, '', ''); await show(cur); if (!m.hi) { m.hi = 1; await say(cur, X.ETC[his.pop() || 'hello']); } else await say(cur, X.ETC.back); }
          // 첫 사건은 물을 말을 하나씩 배운다
          let want = null; const guide1 = async t => { if (!told.has(step)) { told.add(step); await guide(t); } }; if (step === 0) { want = 'where'; await guide1('아홉 시에 어디 있었는지 물어보세요.'); } else if (step === 1) { want = 'with'; await guide1('이번에는 누구와 있었는지 물어보세요.'); } else if (step === 2 && m.n === 0) { await guide1('이 사람에게도 어디 있었는지 물어보세요.'); want = 'where'; } else if (step === 3) { want = 'see'; await guide1('누구를 봤는지도 물어보세요.'); } else if (step === 4) { await guide1('이제 묻고 싶은 걸 마음대로 물어보세요.'); step = 9; }
          const A = want ? X.ASK.filter(a => a[2] === want) : X.ASK.filter(a => !m.q.has(a[2])), L = A.length ? A : X.ASK, hot = m.n > 1 ? [[`Did you take it?`, '당신이 가져갔어요?', 'take']] : [];
          const r = await turn({ read: t => X.best(t, cur, C.cast), chips: [...L, ...(want ? [] : hot)], model: L[0], hide: !first, accuse: asked >= 4, slow: want ? 6000 : 9000 });
          if (r.to) { cur = r.to; document.querySelectorAll('.sus').forEach(b => b.classList.remove('call')); if (step === 1 || step === 2) step = 2; else if (step === 3) step = 9; continue; }
          if (r.accuse) who = '?'; else if (r.k === 'accuse') who = r.who; else if (r.k === 'call') { if (r.p) { cur = r.p; continue; } await say(cur, X.ETC.hello); continue; }
          else {
            let a = r; if (r.rescued) { a = { k: L[0][2], full: 1 }; await say('claire', [L[0][0], L[0][1]], { rate: .88 }); }
            const key = a.k + (a.p || '') + (a.r || ''), rep = m.q.has(key) && !a.free, ans = X.answer(C, cur, a, rep); m.q.add(key); face && face.setMood(ans.mood); if (ans.hot && cur === C.guilty) await alive2(700);
            for (let i = 0; i < ans.lines.length; i++) { if (i === ans.lines.length - 1) { pin(ans.put, ans.alone ? cur : 0); } await say(cur, ans.lines[i]); }
            if (!a.free) { m.n++; asked++; if (!rep || ++again > 1) { q--; used++; } count(); }
            if (step === 0 && a.k === 'where') { step = 1; await guide('말한 방에 불이 켜졌어요.'); } else if (step === 1 && a.k === 'with') { step = 2; await guide('위에 있는 다른 얼굴을 눌러서, 다른 사람도 만나 보세요.'); const id = await next(cur); cur = id; continue; } else if (step === 2) step = 3; else if (step === 3) step = 4;
            if (rep || X.ASK.every(z => m.q.has(z[2]))) { m.full = rep ? 2 : 1; if (rep) note('이건 벌써 들었어요. 다른 얼굴을 눌러 보세요.'); document.querySelectorAll('.sus').forEach(b => b.classList.toggle('call', b.dataset.id !== cur && !(met[b.dataset.id] || {}).full)); }
            const c = clash(); if (c && !cl) { cl = c; fx.sting(); N.classList.add('jolt'); await alive2(900); N.classList.remove('jolt'); if (c === 1) await guide('같은 얼굴이 두 방에 있어요. 누군가 거짓말을 했어요.'); else await guide('두 사람이 같은 방에 혼자 있었대요. 이상하네요.'); }
            // 용의자도 나에게 묻는다
            if (m.n === 2 && !m.back && C.ask.length && !a.free) { m.back = 1; const B = C.ask.pop(); await say(cur, B[0]); const b = await turn({ read: t => ({ y: X.yes(t[0]), said: t[0] }), chips: B[3], model: B[3][0], you: 1, q: B[0], task: '대답해 주세요', small: 1, hide: false }); if (b.to) { cur = b.to; continue; } await say(cur, b.rescued || b.y === -1 ? X.ODD : b.y ? B[1] : B[2]); }
            continue;
          }
        } else who = '?';
        // 범인 지목
        if (who === '?') { view('cast'); document.querySelectorAll('.sus').forEach(b => b.setAttribute('aria-pressed', 'false')); await show('claire'); await say('claire', X.TELL.who); view('pick'); const r = await turn({ read: t => X.name(t, sure()), chips: sure().map(X.TELL.took), model: null, open: 1, q: X.TELL.who, task: '누가 가져갔는지 말하세요' }); who = r.to || r.who; if (clear.has(who)) who = null; if (!who) { sub('claire', '', '얼굴을 눌러서 골라 주세요.'); dock(h('p', { class: 'talking' }, h('span', {}, '누가 가져갔는지 얼굴을 누르세요'))); who = await new Promise(f => { hop = x => x.to && !clear.has(x.to) && f(x.to); }); hop = null; alive(k); } }
        view('ask'); await show(who, 'rest'); tries++;
        if (who !== C.guilty) { await say(who, X.ETC.wrong); cur = who; clear.add(who); $(`.sus[data-id=${who}]`).classList.add('safe'); if (tries < 2) { q = Math.max(q, 0) + 3; count(); step = 9; await guide('이 사람은 사실을 말했어요. 세 번 더 물어볼 수 있어요.'); continue; } await show(C.guilty); await say(C.guilty, X.ETC.self); break; }
        await say(who, X.ETC.deny); await say(who, X.ETC.proof); const P = X.proofs(C), r = await turn({ read: t => X.proofOK(C, t), chips: X.mix(P), model: P[0], you: 1, q: X.ETC.proof, task: '증거를 말하세요', slow: 8000, hide: !first }); if (r.rescued || r.to) await say('claire', P[0], { rate: .9 }); fx.sting(); await alive2(900); break;
      }
      // 자백
      const ok = who === C.guilty; view('end'); pins = []; X.rooms.forEach(x => { const e = $('.r-' + x); e.classList.remove('lit'); $('.pins', e).replaceChildren(); }); pin([[C.guilty, 'living', null]]); await say(C.guilty, IT[2][0]); $('.loot').classList.add('here'); face && face.setMood('smile'); await say(C.guilty, IT[2][1]); await say(C.guilty, X.ETC.sorry); await show('claire', 'smile'); const F = X.TELL.found(C.item); fx.win(); await say('claire', F[0]); await say('claire', F[1]);
      S.n++; S.prev = { item: C.item, cast: C.cast }; S.log = [...S.log, { t: Date.now(), ok, item: C.item, own: heard.filter(x => !x.helped).length, all: heard.length, used, ms: Date.now() - t0 }].slice(-80); save(); report(C, ok, used);
    } catch (e) { if (!e || !e.quit) { console.error(e); note('이야기가 끊겼어요. 다시 시작해 주세요.'); title(); } }
    async function next(now) { document.querySelectorAll('.sus').forEach(b => b.classList.toggle('call', b.dataset.id !== now)); dock(h('p', { class: 'talking' }, h('span', {}, '다른 얼굴을 누르세요'))); const id = await new Promise(r => { hop = x => x.to !== now && r(x.to); setTimeout(() => r(C.cast.find(x => x !== now)), 15000); }); hop = null; alive(k); document.querySelectorAll('.sus').forEach(b => b.classList.remove('call')); return id; }
  }
  function report(C, ok, used) {
    drop(); on = ''; const nw = t => (t.match(/[A-Za-z']+/g) || []).length, mine = heard.filter(x => !x.helped), best = (mine.length ? mine : heard).map(x => x.t).sort((a, b) => nw(b) - nw(a))[0], fst = heard[0] && heard[0].t, L = S.log, prev = L[L.length - 2], now = L[L.length - 1], G = X.WHO[C.guilty], own = mine.length;
    app.replaceChildren(h('main', { class: 'done' }, h('div', { class: 'poster' }, h('span', { class: 'ph', style: (window.TFACES || {})[C.guilty] ? `background-image:url(${TFACES[C.guilty].base});background-size:158%;background-position:50% 33%` : `background-image:url(${ART}p_${C.guilty}.webp)` }), pic(C.item, 'it')), h('div', { class: 'db' }, h('h1', {}, ok ? '사건 해결' : '범인이 자백했어요'), h('p', { class: 'lead' }, ok ? `질문 ${used}개로 거짓말을 찾아냈어요. ${X.iga(G[1])} ${X.eul(X.ITEM[C.item][1])} 가져갔어요.` : `${X.iga(G[1])} ${X.eul(X.ITEM[C.item][1])} 가져갔어요. 다음에는 같은 얼굴이 두 방에 있는지 보세요.`),
      fst && h('dl', {}, h('div', {}, h('dt', {}, '처음 한 말'), h('dd', { lang: 'en' }, fst)), best && best !== fst && nw(best) > nw(fst) && h('div', { class: 'hi' }, h('dt', {}, '가장 길게 한 말'), h('dd', { lang: 'en' }, best))),
      h('p', { class: 'own' }, h('b', {}, `${own}마디`), prev ? ` 도움 없이 말했어요. 지난 사건에서는 ${prev.own}마디였어요.` : ' 도움 없이 영어로 말했어요.'), h('button', { class: 'big', onclick: title }, h('span', {}, '다음 사건 맡기')), h('p', { class: 'fine' }, S.n === 1 ? '다음 사건부터는 도움말이 한국말로만 나와요.' : '물건, 사람, 거짓말이 매번 달라져요.'))));
  }
  window.NIGHT = { heard, title, S, get pins() { return pins; }, hop: x => hop && hop(x) };
  (async () => { PF.who = 'claire'; await PF.ready; PF.sex && PF.sex('f'); PF.onPause = p => { if (p) { PF.hush(); PF.cancelListen(); } }; title(); window.__booted = true; })();
})();
