// 클레어 라이브 교실: 선생님 한 명, 반 친구 두 명, 나. 여기는 교실(화면, 목소리, 차례)만 맡고 수업 내용은 s1.js에 있다
(function () {
  const $ = (s, e = document) => e.querySelector(s), wait = ms => new Promise(r => setTimeout(r, ms));
  const h = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [n, v] of Object.entries(a || {})) n.startsWith('on') ? e[n] = v : n === 'html' ? e.innerHTML = v : v !== false && v != null && e.setAttribute(n, v === true ? '' : v); e.append(...k.flat().filter(x => x != null && x !== false)); return e; };
  const app = $('#app'), KEY = 'claire-class-v1'; let S = { name: '', n: 0 }; try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const WHO = { claire: ['클레어', 'Claire', '선생님'], mina: ['미나', 'Mina', '반 친구'], jiho: ['지호', 'Jiho', '반 친구'] };
  const I = { mic: '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>', cam: '<rect x="3" y="6.5" width="12" height="11" rx="2.5"/><path d="m15 10.5 6-3v9l-6-3"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', vol: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>', send: '<path d="M5 12h13M12.5 6.5 18 12l-5.5 5.5"/>' };
  const ic = n => h('i', { class: 'ic', html: `<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>` });
  // 이름: 한글로 적으면 영어로 부를 소리를 만든다
  const roman = t => t.replace(/[가-힣]+/g, w => { const s = [...w].map(c => { const n = c.charCodeAt(0) - 44032; return ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'][n / 588 | 0] + ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'][(n % 588) / 28 | 0] + ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'l', 'l', 'l', 'p', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 't'][n % 28]; }).join(''); return s[0].toUpperCase() + s.slice(1); });
  const callName = v => { v = v.trim(); if (/^[김이박최정강조윤장임한오서신권황안송류전홍고문양손배백허유남심노하곽성차주우구민진지엄채원천방공현함변염여추도소석선설마길연위표명기반왕금옥육인맹제모][가-힣]{2}$/.test(v)) v = v.slice(1); const n = roman(v).replace(/[^A-Za-z' -]/g, '').trim().slice(0, 16); return n ? n[0].toUpperCase() + n.slice(1) : ''; };

  // ── 소리 효과
  let ax = null; const tone = (f, t, d, v = .12, type = 'sine', to) => { if (!ax) return; const o = ax.createOscillator(), g = ax.createGain(), n = ax.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + d); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.001, n + d); o.connect(g).connect(ax.destination); o.start(n); o.stop(n + d); };
  const fx = { pop: () => tone(260, 0, .14, .16, 'triangle', 120), ding: () => { tone(880, 0, .35, .07); tone(1318, .09, .5, .07); }, yay: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .09, .4, .07, 'triangle')), on: () => tone(660, 0, .09, .05), slip: () => tone(700, 0, .6, .07, 'sine', 140), join: () => { tone(587, 0, .18, .06); tone(880, .12, .3, .06); } };

  // ── 얼굴
  const faces = {}, load = id => new Promise(ok => { const F = window.TFACES || {}; if (F[id]) return ok(F[id]); const s = h('script', { src: `face_${id}.js` }); s.onload = () => ok(window.TFACES[id]); s.onerror = () => ok(null); document.head.append(s); });
  const wear = async id => { const c = tiles[id].c, f = faces[id] = new Face(c); f.setMood('smile'); f.idle = true; const F = await load(id); if (F) { await f.start(F.base, F.atlas, F.L ? F : null, F.M).catch(() => {}); tiles[id].e.classList.add('up'); } };

  // ── 화면
  const tiles = {}; const tile = id => { const me = id === 'me', c = h('canvas'), e = h('div', { class: 'tile t-' + id }, me ? h('div', { class: 'ava' }, (S.name || '나')[0]) : c, h('span', { class: 'nm' }, me ? S.name || '나' : WHO[id][0])); tiles[id] = { e, c }; if (me) { e.append(h('button', { class: 'cam', 'aria-label': '내 카메라 켜기', onclick: camera }, ic('cam'))); } return e; };
  let cam = null; async function camera() { const e = tiles.me.e; if (cam) { cam.getTracks().forEach(t => t.stop()); cam = null; $('video', e)?.remove(); e.classList.remove('seen'); return; } try { cam = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 480 }, audio: false }); const v = h('video', { autoplay: true, playsinline: true, muted: true }); v.muted = true; v.srcObject = cam; e.prepend(v); e.classList.add('seen'); } catch (x) { note('카메라를 켤 수 없어요. 없어도 수업은 그대로예요.'); } }
  let nt = 0; const note = t => { let n = $('.note'); if (!n) { n = h('div', { class: 'note', role: 'status' }); document.body.append(n); } n.textContent = t; n.classList.add('on'); clearTimeout(nt); nt = setTimeout(() => n.classList.remove('on'), 3200); };
  const view = v => { const c = $('.class'); if (!c || c.dataset.v === v) return; const a = Object.values(tiles).map(t => [t.e, t.e.getBoundingClientRect()]); c.dataset.v = v; for (const [e, r] of a) { const q = e.getBoundingClientRect(); if (q.width) e.animate([{ transform: `translate(${r.left - q.left}px,${r.top - q.top}px) scale(${r.width / q.width},${r.height / q.height})`, transformOrigin: '0 0' }, { transform: 'none', transformOrigin: '0 0' }], { duration: 480, easing: 'cubic-bezier(.3,.9,.3,1)' }); } };

  let run = 0, stuck = 0, type = false, room = null, dead = true; const alive = k => { if (k !== run) throw { quit: 1 }; };
  const cap = (who, en, ko) => { const b = $('.cap'); b.replaceChildren(h('b', { class: 'who w-' + who }, who === 'me' ? '나' : WHO[who][0]), en ? h('p', { class: 'en', lang: 'en' }, en) : '', ko ? h('p', { class: en ? 'ko' : 'ko tell' }, ko) : ''); b.className = 'cap ' + (who === 'me' ? 'mine' : ''); };
  const on = who => { for (const k in tiles) tiles[k].e.classList.toggle('on', k === who); };
  const voice = async (who, text, o, k) => {
    for (;;) { const f = faces[who], rate = o.rate || .92; let p = FacePlan.plan(text, 52 / rate); const go = c => { if (c && c.snd) p = FacePlan.fit(p, c.snd, c.amp, c.r || rate); f && f.gl && f.play(p.ev); };
      try { await PF.speak(text, { voice: '#' + who, rate, lang: o.ko ? 'ko' : 'en', start: go }); } catch (e) { alive(k); if (PF.paused) { await PF.awake(); alive(k); await wait(300); continue; } if (e && e.code !== 'stopped') await wait(Math.min(3500, 500 + p.ms)); } finally { f && f.hush(); } alive(k); return; } };
  // 누가 영어로 말한다. 뜻은 아래에 작게
  const say = async (who, en, ko, o = {}) => { const k = run; alive(k); cap(who, en, ko); on(who); talk(who); await voice(who, en, o, k); on(null); await wait(o.gap ?? 220); alive(k); };
  // 선생님이 한국말로 짧게 알려 준다
  const guide = async (ko, o = {}) => { const k = run; alive(k); cap('claire', '', ko); on('claire'); talk('claire'); await voice('claire', o.say || ko, { ko: 1, rate: 1 }, k); on(null); await wait(200); alive(k); };
  const talk = who => dock(h('p', { class: 'hearing', 'aria-hidden': 'true' }, h('i', {}), h('i', {}), h('i', {}), h('span', {}, `${WHO[who][0]}가 말하고 있어요`)));
  // 반 친구의 반응: 얼굴 위로 그림이 떠오른다
  const react = (who, pic) => { const e = tiles[who] && tiles[who].e; if (!e) return; const i = h('img', { class: 'emo', src: KROOT + 'art/' + pic + '.webp', alt: '' }); e.append(i); setTimeout(() => i.remove(), 1700); };
  const nod = who => faces[who] && faces[who].nod && faces[who].nod();

  // ── 내 차례
  const dock = (...k) => $('.dock').replaceChildren(...k.filter(Boolean));
  const heard = []; // 오늘 내가 한 말
  async function turn(o) { // read(들린 말들) → 결과 또는 null. chips: [영어, 뜻, 그림]. model: 막혔을 때 들려줄 문장 [영어, 뜻]
    const k = run; window.__turn = { o, n: (window.__turn ? window.__turn.n : 0) + 1 }; let miss = 0, quiet = 0, helped = 0, shown = 0; on('me'); let sub = o.task || '';
    const chips = () => { if (shown || !o.chips) return; shown = 1; draw(); }, pick = o.chips || [];
    let tap = null; const draw = (live, text) => {
      const row = (shown || type) && pick.length ? h('div', { class: 'chips' }, pick.map(c => h('button', { class: 'chip', onclick: () => { if (type || PF.type) tap && tap(c[0]); else { helped = 1; hear(c[0]); } } }, c[2] ? h('img', { src: KROOT + 'art/' + c[2] + '.webp', alt: '' }) : '', h('span', {}, h('b', { lang: 'en' }, c[0]), h('small', {}, c[1]))))) : '';
      const bar = type ? h('form', { class: 'typ', onsubmit: e => { e.preventDefault(); const v = $('input', e.target).value.trim(); v && tap && tap(v); } }, h('input', { placeholder: '영어로 적거나 위에서 골라요', 'aria-label': '영어로 적기', autocomplete: 'off' }), h('button', { class: 'go', 'aria-label': '보내기' }, ic('send'))) :
        h('button', { class: 'mic' + (live ? ' live' : ''), onclick: () => { if (live) PF.stopListen(); } }, h('span', { class: 'rings' }, ic('mic')), h('span', { class: 'mt' }, h('b', {}, live ? '지금 말하세요' : '잠깐만요'), h('small', {}, live ? '다 말하면 저절로 넘어가요' : '마이크를 켜고 있어요')));
      const side = h('div', { class: 'side' }, !shown && !type && pick.length ? h('button', { class: 'txt', onclick: () => { helped = 1; chips(); } }, '뭐라고 하지?') : '', h('button', { class: 'txt', onclick: () => { type = !type; if (type) PF.cancelListen(); else tap && tap(null); } }, type ? '마이크로 말하기' : '말하기 어려워요'));
      dock(row, bar, side);
    };
    const hear = async t => { PF.cancelListen(); cap('claire', t, (pick.find(c => c[0] === t) || [])[1]); await voice('claire', t, { rate: .8 }, k).catch(() => {}); };
    const ask = () => { const b = $('.cap'); if (sub) { b.append(h('p', { class: 'task' }, sub)); } };
    ask(); let bad = 0;
    for (;;) { alive(k); if (PF.paused) await PF.awake(); alive(k); let got = null, t1 = setTimeout(chips, o.slow || 7000);
      try {
        if (type || !PF.canListen) { type = true; draw(); got = await new Promise(r => { tap = r; }); tap = null; if (got === null) { clearTimeout(t1); continue; } got = [got]; }
        else { draw(false); got = await PF.listen({ long: !!o.long, open: () => { fx.on(); draw(true); }, hear: () => { clearTimeout(t1); }, partial: x => { const b = $('.cap'); let m = $('.try', b); if (!m) { m = h('p', { class: 'try', lang: 'en' }); b.append(m); } m.textContent = x; } }); }
      } catch (e) { clearTimeout(t1); alive(k); const c = e && e.code; if (type) continue; if (c === 'stopped') { if (PF.paused) await PF.awake(); await wait(150); if (PF.hushing) await PF.hushing; continue; } if (c === 'switch') continue; if (c === 'not_granted' || c === 'no_lang' || !PF.canListen) { type = true; note('마이크가 꺼져 있어서, 고르거나 적어서 할 수 있게 바꿨어요.'); continue; } if (c === 'busy' || c === 'network') { if (++bad > 3) { type = true; note('마이크가 잘 안 돼서, 고르거나 적어서 할 수 있게 바꿨어요.'); } await wait(400); continue; }
        quiet++; }
      clearTimeout(t1); alive(k);
      if (got) { const r = o.read(got); if (r) { if (type) helped = 1; const t = r.said || got[0], s = ROOM.neat(t, r) || t[0].toUpperCase() + t.slice(1); on(null); dock(); cap('me', s, ''); heard.push({ t: s, helped }); stuck = 0; await wait(450); alive(k); return { ...r, said: s, helped }; }
        miss++; cap('me', got[0], ''); await wait(500); }
      // 못 알아들었거나 말이 없을 때: 그림 도움 → 선생님이 한 번 들려주기 → 친구가 대신
      if (miss + quiet >= 3) { on(null); dock(); if (++stuck > 1 && !type) { type = true; stuck = 0; note('이제 눌러서 답해도 돼요. 마이크로 돌아가려면 아래를 눌러 주세요.'); } if (o.rescue) return { ...(await o.rescue()), helped: 2, rescued: 1 }; return { said: '', helped: 2, rescued: 1 }; }
      chips(); dock();
      if (miss + quiet >= 2 && o.model) { helped = 1; await say('claire', 'Try this.', '이렇게 해 볼까요?', { gap: 80 }); cap('claire', o.model[0], o.model[1]); await voice('claire', o.model[0], { rate: .8 }, k); }
      else if (got) await say(o.who || 'mina', "Sorry, what was that?", '미안해요, 뭐라고요?'); else cap(o.who || 'mina', o.q ? o.q[0] : "It's your turn!", o.q ? o.q[1] : '말할 차례예요');
      on('me'); ask(); }
  }

  // ── 들어가기 전
  const top = () => h('header', { class: 'top' }, h('span', { class: 'live' }, '수업 중'), h('span', { class: 'clock' }, '00:00'), h('button', { class: 'x', 'aria-label': '나가기', onclick: leave }, ic('x')));
  function leave() { const d = h('div', { class: 'ask', role: 'dialog' }, h('div', {}, h('p', {}, '수업에서 나갈까요?'), h('button', { class: 'big', onclick: () => d.remove() }, '계속할게요'), h('button', { class: 'txt', onclick: () => { d.remove(); stop(); lobby(); } }, '나갈게요'))); document.body.append(d); }
  const stop = () => { run++; dead = true; PF.hush(); PF.cancelListen(); if (cam) { cam.getTracks().forEach(t => t.stop()); cam = null; } };
  function build() { for (const k in tiles) delete tiles[k]; for (const k in faces) { cancelAnimationFrame(faces[k].raf); const g = faces[k].gl && faces[k].gl.getExtension('WEBGL_lose_context'); g && g.loseContext(); delete faces[k]; } }
  function lobby() {
    build(); const again = S.n > 0, inp = h('input', { class: 'name', value: S.name, placeholder: '예: 민수', maxlength: 12, 'aria-label': '이름', autocomplete: 'off', onchange: () => { S.name = inp.value.trim(); save(); } }), go = h('button', { class: 'big', onclick: enter }, '교실 들어가기');
    const stage = h('div', { class: 'peek' }), people = h('div', { class: 'wait' }, ['claire', 'mina', 'jiho'].map(tile));
    app.replaceChildren(h('main', { class: 'lobby' }, h('div', { class: 'lt' }, stage, people), h('div', { class: 'lb' }, h('p', { class: 'now' }, h('i', {}), '미나와 지호가 기다리고 있어요'), h('h1', {}, '미나의 새 방 꾸미기'), h('p', { class: 'sub' }, again ? '오늘은 물건도 자리도 달라요. 지난번보다 길게 말해 봐요.' : '내가 영어로 말하는 대로 방이 바뀌어요. 낱말 하나만 알아도 시작할 수 있어요.'), h('label', {}, h('span', {}, '교실에서 부를 이름'), inp), go, h('p', { class: 'fine' }, '5분쯤 걸려요. 선생님과 반 친구는 AI예요.'))));
    const r = new ROOM.Room(stage); [['cat', 'on', 'bed'], ['plant', 'next', 'sofa'], ['picture', 'on', 'wall'], ['penguin', 'in', 'box'], ['books', 'on', 'table']].forEach((x, i) => setTimeout(() => r.put(...x), 500 + i * 420)); ['claire', 'mina', 'jiho'].reduce((p, id) => p.then(() => wear(id)), Promise.resolve());
    async function enter() {
      if (go.disabled) return; go.disabled = true; go.textContent = '들어가는 중이에요'; S.name = inp.value.trim(); save(); try { ax = ax || new (window.AudioContext || window.webkitAudioContext)(); ax.resume(); } catch (e) {}
      type = false; if (PF.micNew && PF.askMic) { const t = setTimeout(() => { go.textContent = '마이크를 허용해 주세요'; }, 700); await PF.askMic(); clearTimeout(t); } type = !PF.canListen; PF.warm(['Hi, everyone!'], '#claire'); start();
    }
  }
  async function start() {
    const k = ++run; dead = false; heard.length = 0; const t0 = Date.now(); build();
    const stage = h('div', { class: 'stage' }), main = h('main', { class: 'class', 'data-v': 'gallery' }, top(), h('div', { class: 'seats' }, ['claire', 'mina', 'jiho', 'me'].map(tile)), h('div', { class: 'board' }, stage, h('div', { class: 'over' })), h('div', { class: 'cap' }), h('div', { class: 'dock' })); app.replaceChildren(main); scrollTo(0, 0);
    room = new ROOM.Room(stage); room.onland = () => fx.pop(); const tick = setInterval(() => { if (k !== run) return clearInterval(tick); const s = (Date.now() - t0) / 1000 | 0; $('.clock').textContent = String(s / 60 | 0).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }, 1000);
    for (const id of ['claire', 'mina', 'jiho']) { wear(id).then(() => fx.join()); await wait(260); } await wait(500);
    try { const r = await LESSON1({ say, guide, turn, view, room, fx, nod, react, wait: async ms => { await wait(ms); alive(k); }, over: (...x) => $('.over').replaceChildren(...x), h, name: callName(S.name), ko: S.name, n: S.n, heard, tiles, KROOT }); alive(k); clearInterval(tick); S.n++; S.log = [...(S.log || []), { t: Date.now(), ms: Date.now() - t0, first: r.first, last: r.last, n: heard.length }].slice(-60); save(); report(r, Date.now() - t0); }
    catch (e) { if (!e || !e.quit) { console.error(e); note('수업이 끊겼어요. 다시 들어와 주세요.'); stop(); lobby(); } }
  }
  function report(r, ms) {
    fx.yay(); const pic = h('div', { class: 'pic' }); pic.append(room.el); room.look(); const nw = t => (t.match(/[A-Za-z']+/g) || []).length, own = heard.filter(x => !x.helped).length, last = r.last || heard.map(x => x.t).filter(t => /\b(on|under|next|in|behind|front)\b/i.test(t)).sort((a, b) => b.length - a.length)[0] || '', d = h('div', { class: 'conf' }, [...Array(22)].map((_, i) => h('i', { style: `left:${(i * 37) % 100}%;animation-delay:${(i % 7) * .12}s;background:${['#ffc93c', '#2f5bff', '#ff6b57', '#2bb673'][i % 4]}` })));
    app.replaceChildren(h('main', { class: 'done' }, d, pic, h('div', { class: 'db' }, h('h1', {}, '이 방, 영어로 꾸몄어요'), r.first && last && nw(last) > nw(r.first) && h('div', { class: 'ba' }, h('div', {}, h('small', {}, '수업 시작할 때'), h('p', { lang: 'en' }, r.first)), h('div', { class: 'aft' }, h('small', {}, '수업 끝날 때'), h('p', { lang: 'en' }, last))),
      h('ul', { class: 'num' }, h('li', {}, h('b', {}, heard.length + '번'), '영어로 답했어요'), h('li', {}, h('b', {}, own + '번'), '도움 없이 했어요'), h('li', {}, h('b', {}, Math.max(0, ...heard.map(x => nw(x.t))) + '낱말'), '가장 긴 한마디')), r.match != null && h('p', { class: 'sub' }, `사진 보고 설명하기: 3개 중 ${r.match}개를 똑같이 맞혔어요.`), h('button', { class: 'big', onclick: lobby }, '다른 방으로 한 번 더'), h('p', { class: 'fine' }, '다시 하면 물건과 자리가 바뀌어요.'))));
  }
  window.CLASS = { get heard() { return heard; }, get room() { return room; }, lobby, S };
  (async () => { PF.who = 'claire'; await PF.ready; PF.sex && PF.sex('f'); PF.onPause = p => { if (p) { PF.hush(); PF.cancelListen(); } }; lobby(); window.__booted = true; })();
})();
