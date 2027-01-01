// 준비된 수다: 열쇠도 준비도 없이 바로 열린다. 묻고, 받고, 되묻는 대화. 이야기는 topics.js
window.CHAT = function () {
  const X = TOPICS, app = document.querySelector('#app'), IDS = ['claire', 'mina', 'jiho']; let K, me = null, cam = null, asked = [], now = '';
  // 말풍선: 친구 말은 영어와 뜻, 내 말은 오른쪽
  const put = (who, en, ko, cls = '') => { const c = $('.chat'); if (!c || !en && !ko) return null; const b = h('div', { class: 'bub b-' + who + cls }, who === 'me' ? '' : h('b', {}, K.name(who)), en ? h('p', { lang: 'en' }, en) : '', ko ? h('small', {}, ko) : ''); c.append(b); while (c.children.length > 50) c.firstChild.remove(); c.scrollTop = c.scrollHeight; return b; };
  const sub = (who, en, ko) => { const h0 = $('.hintb'); h0 && h0.remove(); if (who === 'me') { if (me) $('p', me).textContent = en; else me = put('me', en, ko); const m = me; clearTimeout(sub.t); sub.t = setTimeout(() => { if (me === m) me = null; }, 300); return; } me = null; const l = $('.chat') && $('.chat').lastElementChild; if (l && l.classList.contains('b-' + who) && $('p', l) && $('p', l).textContent === en) return; put(who, en, ko); };
  K = KIT({ art: '', host: 'claire', who: { claire: '클레어', mina: '미나', jiho: '지호' }, sub, partial: x => { clearTimeout(sub.t); if (me) $('p', me).textContent = x; else me = put('me', x, ''); const c = $('.chat'); c.scrollTop = c.scrollHeight; }, hint: (w, en, ko) => { const a = $('.hintb'); a && a.remove(); put('claire', en, ko, ' hintb'); }, icons: { cam: '<rect x="3" y="6.500" width="12" height="11" rx="2.500"/><path d="m15 10.500 6-3v9l-6-3"/>' } });
  const { $, $$, h, ic, pick, mix, say, turn, wait } = K, [S, save] = K.store('claire-chat-v1', { n: 0, ans: {}, last: [] });

  const off = () => { cam && cam.getTracks().forEach(t => t.stop()); cam = null; };
  async function camera() { if (cam) { off(); return mine(); } const b = $('.camon'); if (b) b.textContent = '카메라를 허용해 주세요'; try { cam = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 640 } }, audio: false }); } catch (e) { K.note(e && e.name === 'NotFoundError' ? '이 기기에서 카메라를 찾지 못했어요. 카메라 없이도 돼요.' : '카메라가 막혀 있어요. 주소 왼쪽 단추를 눌러 허용해 주세요.'); } mine(); }
  function mine() { const e = $('.t-me'); if (!e) return off(); e.replaceChildren(...(cam ? [h('video', { autoplay: true, playsinline: true, muted: true, class: 'mir' }), h('div', { class: 'mine' }, h('button', { 'aria-label': '카메라 끄기', onclick: camera }, ic('x')))] : [h('button', { class: 'face', onclick: camera }, ic('cam'), h('span', { class: 'camon' }, '내 얼굴 켜기'))]), h('span', { class: 'nm' }, '나')); const v = $('video', e); if (v) { v.muted = true; v.srcObject = cam; v.play().catch(() => {}); } }
  const seats = () => h('div', { class: 'seats' }, IDS.map(i => h('div', { class: 'tile t-' + i, 'data-who': i }, h('span', { class: 'nm' }, K.name(i)))), h('div', { class: 'tile t-me', 'data-who': 'me' }));
  const faces = () => { mine(); IDS.reduce((p, i) => p.then(() => { const b = $('.t-' + i); return b && !K.faces[i] && K.wear(i, b).catch(() => {}); }), Promise.resolve()); };
  const nod = but => IDS.forEach(i => { if (i !== but && K.faces[i] && K.faces[i].nod && Math.random() < .5) setTimeout(() => K.faces[i] && K.faces[i].nod(), 500 + Math.random() * 700); });

  function home() {
    K.stop(); off(); const go = h('button', { class: 'big', onclick: () => enter(go) }, '친구들 만나기');
    app.replaceChildren(h('main', { class: 'main' }, h('header', { class: 'top' }, h('b', {}, '수다방'), h('button', { class: 'x', hidden: true, onclick: () => K.ask('수다를 끝낼까요?', '끝낼게요', '더 놀래요', () => end(1)) }, '끝내기')), seats(), h('div', { class: 'foot' }, h('div', { class: 'hello' }, h('h1', {}, S.n ? '또 왔네요, 들어와요' : '친구 셋이 기다려요'), h('p', {}, '친구가 묻고, 내가 답하고, 나도 되물어요. 음식, 주말, 여행 같은 여덟 가지 이야기가 준비돼 있어요.')), go, h('p', { class: 'fine' }, '정해진 이야기로 하는 수다라서, 준비되지 않은 말은 친구가 못 알아들을 수 있어요.')))); faces();
  }
  const plan = () => { const old = new Set(S.last), a = mix(X.T.filter(t => !old.has(t.id))).concat(mix(X.T.filter(t => old.has(t.id)))); return S.n ? a : [X.T.find(t => t.id === 'food'), ...a.filter(t => t.id !== 'food')]; };
  async function enter(go) {
    go.disabled = true; go.textContent = '들어가는 중이에요'; await K.micOK(go); K.heard.length = 0; K.stuck = 0; asked = []; const k = ++K.run; $('.main').classList.add('in'); $('.top .x').hidden = false; $('.foot').replaceChildren(h('div', { class: 'chat', 'aria-live': 'polite' }), h('div', { class: 'dock' })); let wl = null; navigator.wakeLock && navigator.wakeLock.request('screen').then(w => { wl = w; }).catch(() => {});
    try { await K.load('claire'); await wait(300); const P = plan(), a = pick(IDS), b = pick(IDS.filter(x => x !== a)); await say(a, pick(X.SAY.hi[a])); await say(b, pick(X.SAY.hi[b]));
      for (let n = 0; n < P.length; n++) { const t = P[n]; now = t.id; if (n) await say(t.q[0][0], pick(X.SAY.next)); S.last = [...S.last.filter(x => x !== t.id), t.id].slice(-5); let skip = 0; for (let q = 0; q < t.q.length && !skip; q++) skip = await talk(t, q); if (n === 2 && !await more()) break; } await end(); } catch (e) { if (!e || !e.quit) { console.error(e); if (k === K.run) end(1); } } finally { wl && wl.release().catch(() => {}); }
  }
  // 세 이야기 뒤에는 더 할지 묻는다
  const more = () => new Promise(r => { K.dock(h('p', { class: 'ends' }, '이야기 세 가지를 나눴어요.'), h('button', { class: 'big', onclick: () => r(1) }, '더 얘기하기'), h('button', { class: 'txt', onclick: () => r(0) }, '오늘은 여기까지')); });
  async function talk(t, i) {
    const q = t.q[i], who = q[0], id = t.id + i, was = S.ans[id], skip = { extra: ['다른 얘기', () => K.hop && K.hop({ skip: 1 })] };
    let r, known = 0;
    if (was != null && q[3][was] && q[3][was][5]) { const m = q[3][was].slice(5, 7), y = [...X.OLD]; await say(who, m); r = await turn({ ...skip, who, q: m, task: '지난번에 한 얘기예요', chips: y, model: y[0], read: x => x.length && x[0].trim() ? { said: x[0], no: X.NO.test(X.norm(x[0])), you: / (?:you|about) /.test(X.norm(x[0])) } : null }); if (r.skip) return 1; known = !r.no; if (known && !r.you) await say(who, pick(X.SAY.glad)); }
    if (!known) {
      await say(who, [q[1], q[2]]); nod(who); const ch = mix(q[3].map(o => [o[1], o[2]])).slice(0, 3);
      for (;;) { r = await turn({ ...skip, who, q: [q[1], q[2]], task: '편하게 답해 보세요', chips: ch, model: ch[0], hide: S.n > 1, slow: S.n ? 7000 : 5000, read: x => X.read(q, x) }); if (!r.again) break; await say(who, [q[1], q[2]], { rate: .8 }); }
      if (r.skip) return 1; if (r.rescued) await say(who, X.SAY.dunno); else if (r.o != null) { S.ans[id] = r.o; await say(who, q[3][r.o].slice(3, 5)); nod(who); } else await say(who, r.neg ? X.SAY.neg : r.dunno ? X.SAY.dunno : pick(X.SAY.notyet));
    }
    // 되묻기: 대화는 묻고 답하기가 오가야 한다
    const B = mix(X.BACK.map((b, n) => [...b, '', IDS[n]]).filter(b => asked.length < 3 ? 1 : b[3] !== asked[asked.length - 1])), d = r.rescued || r.you ? { to: who } : await turn({ ...skip, task: '이번엔 친구에게 되물어요', chips: B.map(b => b.slice(0, 2)), model: B[0], who, q: null, hide: S.n > 1, slow: 5000, read: x => X.back(x) }); if (d.skip) return 1;
    const to = d.to || (d.rescued ? B[0][3] : who); asked.push(to); await say(to, q[4][to]); nod(to); const z = pick(IDS.filter(x => x !== to)); if (Math.random() < .7) await say(z, Math.random() < .55 ? pick(X.SAY.ha) : q[4][z]); await wait(300);
  }
  async function end(now2) {
    if (!now2) { const a = pick(IDS); await say(a, X.SAY.bye[a]); } K.stop(); off(); const H = [...new Map(K.heard.filter(x => /[a-z]/i.test(x.t)).map(x => [x.t, x])).values()], solo = H.filter(x => !x.helped).length, back = H.filter(x => /about you|and you/i.test(x.t)).length; if (!H.length) return home(); S.n++; save();
    app.replaceChildren(h('main', { class: 'end' }, h('h1', {}, '친구들과', h('br'), `${H.length}마디 나눴어요`), h('p', { class: 'cnt' }, `${solo}마디는 도움 없이 했고, 친구에게 ${back}번 되물었어요.`), h('ul', { class: 'said' }, H.map(x => h('li', { lang: 'en' }, x.t))), h('button', { class: 'big', onclick: home }, '또 놀러 가기'))); scrollTo(0, 0);
  }
  addEventListener('pagehide', off); K.ready(home);
};
LIVE.key() && LIVE.can ? AITALK() : CHAT();
