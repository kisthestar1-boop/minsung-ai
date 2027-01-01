// 기기와 만나는 부분만 모아 둔다: 말하기, 듣기, AI, 저장, 알림. 화면 코드는 여기만 부른다.
(function () {
  const N = window.NativeApp || null; // 안드로이드 앱이 넣어 주는 다리
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const P = { kind: N ? 'android' : 'web', canListen: false, canSpeak: false, canAI: false, autoListen: !!N, onWord: null, ready: null, voices: [], paused: false, onPause: null, onDenied: null };
  // 앱을 벗어났다 돌아오는 때를 화면 코드에 알린다
  let wake = [];
  P.awake = () => P.paused ? new Promise(r => wake.push(r)) : Promise.resolve();
  P.pause = on => { if (P.paused === !!on) return; P.paused = !!on; P.onPause && P.onPause(P.paused); if (!P.paused) { const w = wake; wake = []; w.forEach(f => f()); } };

  // ── 저장
  const KEY = 'claire-state-v1';
  let doc = null;
  P.load = async () => {
    let local = null; try { local = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (N && N.loadState) try { const d = JSON.parse(N.loadState() || 'null'); if (d && (!local || (d.rev || 0) > (local.rev || 0))) local = d; } catch (e) {}
    return local;
  };
  // 계정에 둔 기록 읽기. 없으면 null, 못 읽었으면 undefined (이때는 덮어쓰지 않는다)
  // 화면은 이 기기의 기록으로 바로 열고, 계정의 기록은 뒤에서 읽어 와 합친다. 못 읽어도 막지 않는다
  const far = async (D = doc) => { try { const s = await Promise.race([D.get(), wait(8000).then(() => 0)]); return s ? s.exists ? JSON.parse(s.data().json || 'null') : null : undefined; } catch (e) { return undefined; } };
  // 두 기기에서 쓴 기록 합치기: 사람마다 나중에 쓴 쪽을 남기고, 지운 사람은 되살리지 않는다
  const merge = (a, b, keep) => {
    if (!a || !b) return a || b; if (a.v !== 2 || b.v !== 2) return (b.rev || 0) > (a.rev || 0) && !keep ? b : a;
    const gone = a.gone = [...new Set([...(a.gone || []), ...(b.gone || [])])].slice(-30);
    for (const i in b.people) { if (gone.includes(i) || i === keep) continue; const x = a.people[i], y = b.people[i]; if (!x || (y.t || 0) > (x.t || 0)) a.people[i] = y; }
    for (const i of gone) if (i !== keep && i !== a.cur) delete a.people[i];
    return a;
  };
  P.merge = merge; let found = null, tell = null; const hand = () => { if (found && tell) { const f = tell; tell = null; f(found.d, () => { doc = found.D; }); } };
  P.cloud = f => { tell = f; hand(); };
  const link = async D => { for (let i = 1; i < 8; i++) { const d = await far(D); if (d !== undefined) { found = { D, d }; return hand(); } await wait(4000 * i); } };
  let saving = null, again = null;
  P.save = st => {
    st.rev = Date.now(); const json = JSON.stringify(st);
    try { localStorage.setItem(KEY, json); } catch (e) {}
    if (N && N.saveState) try { N.saveState(json); } catch (e) {}
    if (!doc) return; again = json; if (saving) return;
    saving = (async () => { while (again) { again = null; const d = await far(); if (d === undefined) { again = 1; await wait(4000); continue; } try { merge(st, d, st.cur); await doc.set({ json: JSON.stringify(st) }); } catch (e) { await wait(1500); } } saving = null; })();
  };
  P.wipe = async () => { again = null; try { localStorage.removeItem(KEY); } catch (e) {} if (doc) try { await doc.delete(); } catch (e) {} if (N) try { N.setHook && N.setHook(''); N.setReminder(-1, 0); N.saveState && N.saveState(''); } catch (e) {} };

  // 선생님이 남성이면 남성 목소리만, 여성이면 여성 목소리만 고를 수 있게 한다. 맞는 목소리가 없으면 있는 목소리의 높낮이를 바꿔 쓴다
  let sx = 'f', own = ''; P.all = [];
  P.sex = s => { if (s) sx = s; const a = P.all, web = P.kind === 'web', fit = web ? (sx === 'm' ? [...a].reverse() : a) : a.filter(v => (v.s || '') === sx), rest = a.filter(v => !v.s); P.voices = web ? fit : fit.length ? (sx === 'f' ? [...fit, ...rest] : fit) : rest.length ? rest : a; const d = P.voices.find(v => v.id[0] !== '@'); own = d ? d.id : ''; if (N && N.pitch) N.pitch(sx === 'm' && a.length && !a.some(v => v.s === 'm' && v.id[0] !== '@') ? .78 : 1); };
  const joinUp = () => { const once = P.listen, stop0 = P.stopListen; let tapped = false; P.stopListen = () => { tapped = true; stop0(); };
    P.listen = async (o = {}) => { tapped = false; let pre = '';
      for (let n = 0; ; n++) try {
        const a = (await once({ ...o, partial: x => o.partial && o.partial(pre + x) })).map(x => pre + x);
        if (!P.autoListen || !o.long || o.lang === 'ko' || tapped || n > 1 || !/(?:^|\s)(?:and|but|because|to|the|a|an|my|your|um|uh|i|i'm)(?:,|…|\.\.\.)?$/i.test(a[0].trim())) return a;
        pre = a[0].trim().replace(/[.…]+$/, '') + ' ';
      } catch (e) { if (pre && e.code !== 'stopped') return [pre.trim()]; throw e; }
    }; };
  // ── 안드로이드
  if (N) {
    let sp = null, li = null, seq = 0; const ai = {}; let aiN = 0, infoWait = null;
    const take = i => { P.canListen = i.listen; P.kidListen = !!i.inside; P.koListen = i.ko !== false; P.canSpeak = i.speak; P.voices = i.voices || []; P.others = i.others; P.plan = i.plan; P.info = i; if (i.voice && i.server) { P.canSpeak = true; P.voices = [{ id: '@Aoede', n: '클레어 목소리', s: 'f' }, { id: '@Kore', n: '차분한 목소리', s: 'f' }, { id: '@Charon', n: '클레어 목소리', s: 'm' }, { id: '@Puck', n: '밝은 목소리', s: 'm' }, ...P.voices.map(v => ({ ...v, n: '휴대폰 ' + v.n }))]; P.others = ['@Leda', '@Zephyr', '@Puck', '@Charon']; } P.all = P.voices; P.sex(); };
    // 사람 같은 목소리(서버): 글자로 받은 소리를 풀어 재생한다. 한 번 받은 문장은 다시 받지 않고, 안 되면 휴대폰 목소리로 바로 바꾼다
    let down = 0; const clips = new Map(), RATE = 16000;
    const fetchClip = (text, v) => { const k = v + text; let c = clips.get(k); if (c) { clips.delete(k); clips.set(k, c); return c; }
      c = P.ai('/voice', { t: text, v: v.slice(1) }).then(async b => { const u = Uint8Array.from(atob(b), x => x.charCodeAt(0)), url = URL.createObjectURL(new Blob([u], { type: 'audio/mpeg' })), a = { url, snd: [], amp: null };
        try { const d = await new OfflineAudioContext(1, 1, RATE).decodeAudioData(u.buffer), x = d.getChannelData(0), n = RATE / 100, e = []; for (let i = 0; i + n <= x.length; i += n) { let s = 0; for (let j = i; j < i + n; j++) s += x[j] * x[j]; e.push(Math.sqrt(s / n)); }
          const top = [...e].sort((p, q) => p - q)[Math.floor(e.length * .95)] || 1; let on = -1, off = 0; e.forEach((q, i) => { if (q > top * .07) { if (on < 0) on = i; off = i; } else if (on >= 0 && i - off > 9) { a.snd.push([on * 10, off * 10 + 10]); on = -1; } }); if (on >= 0) a.snd.push([on * 10, off * 10 + 10]); a.amp = t => Math.min(1, (e[Math.round(t / 10)] || 0) / top);
        } catch (e) { /* 소리는 나오고 입은 어림으로 */ } return a; });
      clips.set(k, c); c.catch(() => clips.delete(k)); while (clips.size > 60) { const [x, y] = clips.entries().next().value; clips.delete(x); y.then(a => URL.revokeObjectURL(a.url), () => {}); } return c; };
    P.warm = async (list, v) => { if (!v || v[0] !== '@' || Date.now() < down) return; for (const t of list) try { await fetchClip(t, v); } catch (e) { return; } }; // 다음에 말할 문장을 미리 받아 둔다
    const cloud = async (text, o) => { const id = 's' + (++seq), old = sp; let me; const p = new Promise((ok, no) => { me = sp = { id, ok, no, start: o.start }; }); p.catch(() => {}); if (old) { old.au ? old.au.pause() : N.hush(); old.no({ code: 'replaced' }); }
      let c; try { c = await Promise.race([fetchClip(text, o.voice), wait(6000).then(() => { throw 0; })]); } catch (e) { down = Date.now() + 60000; if (sp !== me) return p; sp = null; return own ? device(text, { ...o, voice: own }) : Promise.reject({ code: 'error' }); }
      if (sp !== me) return p; const a = me.au = new Audio(c.url); a.playbackRate = a.defaultPlaybackRate = o.rate || 1; const end = (f, x) => { if (sp === me) { sp = null; f(x); } };
      a.onplaying = () => { a.onplaying = null; me.start && me.start(c); }; a.onended = () => end(me.ok); a.onerror = () => end(me.no, { code: 'error' }); a.play().catch(() => end(me.no, { code: 'error' })); return p; };
    window.__native = {
      spk(id, ev, a, b) { if (!sp || sp.id !== id) return; if (ev === 'word') { if (P.onWord) P.onWord(a, b); } else if (ev === 'start') { sp.start && sp.start(); } else { const s = sp; sp = null; ev === 'done' ? s.ok() : s.no({ code: a || 'error' }); } },
      lis(id, ev, data) { if (!li || li.id !== id) return; if (ev === 'partial') li.partial && li.partial(data); else if (ev === 'ready') li.open && li.open(); else if (ev === 'hear') li.hear && li.hear(); else if (ev === 'level') li.level && li.level(+data); else { const l = li; li = null; if (ev === 'final') l.ok(JSON.parse(data)); else l.no({ code: data }); } },
      ai(id, ev, data) { const c = ai[id]; if (!c) return; if (ev === 'text') { c.t += data; c.on && c.on(c.t); } else { delete ai[id]; ev === 'done' ? c.ok(c.t) : c.no({ code: data }); } },
      info(j) { take(typeof j === 'string' ? JSON.parse(j) : j); infoWait && infoWait(); P.wear && P.wear(), P.changed && P.changed(); },
      pause(on) { P.pause(on); },
      denied(what) { P.onDenied && P.onDenied(what); },
      plan(j) { P.plan = typeof j === 'string' ? JSON.parse(j) : j; P.onPlan && P.onPlan(); },
      ring() { window.App && App.answer && App.answer(); },
      back() { return window.App && App.back ? !!App.back() : false; }
    };
    P.ready = (async () => { const i = JSON.parse(N.info()); take(i); P.canAI = !!i.server; if (i.ttsReady === false) await Promise.race([new Promise(r => { infoWait = r; }), wait(4000)]); })(); // 목소리가 준비될 때까지 잠깐 기다린다
    const device = (text, o = {}) => new Promise((ok, no) => { const s = sp; const id = 's' + (++seq); sp = { id, ok, no, start: o.start }; if (s) { s.au && s.au.pause(); s.no({ code: 'replaced' }); } N.speak(id, text, o.rate || 1, o.lang === 'ko' ? '' : o.voice || '', o.lang === 'ko' ? 'ko' : 'en'); });
    P.speak = (text, o = {}) => { const v = o.voice || ''; if (v[0] !== '@') return device(text, o); return o.lang === 'ko' || o.inside || Date.now() < down ? device(text, { ...o, voice: own }) : cloud(text, o); }; // 어린이 화면의 말은 밖으로 보내지 않는다
    P.hush = () => { const s = sp; sp = null; if (s && s.au) s.au.pause(); N.hush(); s && s.no({ code: 'stopped' }); };
    P.listen = (o = {}) => new Promise((ok, no) => { const l = li; const id = 'l' + (++seq); li = { id, ok, no, partial: o.partial, level: o.level, open: o.open, hear: o.hear }; l && l.no({ code: 'stopped' }); N.listen(id, o.long ? 1 : 0, o.lang === 'ko' ? 'ko-KR' : 'en-US', !!o.inside); });
    P.buy = b => N.planBuy && N.planBuy(b); P.manage = () => N.planManage && N.planManage();
    P.stopListen = () => N.stopListen();
    P.cancelListen = () => { const l = li; li = null; N.cancelListen(); l && l.no({ code: 'stopped' }); };
    // 천천히 말하는 사람: 휴대폰이 문장 중간에 듣기를 끝내면, 이어지는 말까지 들어서 붙인다
    joinUp();
    try { P.fontScale = N.fontScale ? +N.fontScale() || 1 : 1; } catch (e) { P.fontScale = 1; } // 휴대폰 글자를 키워 쓰는 분께는 처음부터 크게
    P.installVoice = N.installVoice ? () => N.installVoice() : null; P.silent = () => { try { return !!(N.silent && N.silent()); } catch (e) { return false; } };
    P.ai = (path, body, on) => new Promise((ok, no) => { const id = 'a' + (++aiN); ai[id] = { ok, no, on, t: '' }; N.ai(id, path, JSON.stringify(body)); });
    P.policy = true;
    P.report = b => { if (P.canAI) try { N.ai('r', '/report', JSON.stringify(b)); } catch (e) {} };
    P.setReminder = (h, m) => N.setReminder(h, m);
    P.tutor = t => N.tutor && N.tutor(t); P.focus = () => N.focus && N.focus(); P.awakeOn = on => N.awake && N.awake(on);
    // 휴대폰 맨 위와 맨 아래 띠를 지금 화면 색에 맞춘다
    if (N.bars) { let was = ''; const tint = () => { const e = document.querySelector('.incall .ctl') || document.querySelector('.hero') || document.body, c = [e, document.body, document.documentElement].map(x => getComputedStyle(x).backgroundColor).find(x => !/^rgba\(.*, 0\)$|transparent/.test(x)), m = (c || '').match(/\d+/g); if (!m) return; const k = '#' + m.slice(0, 3).map(x => (+x).toString(16).padStart(2, '0')).join(''); if (k !== was) N.bars(was = k); }; matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => setTimeout(() => { was = ''; tint(); }, 200)); new MutationObserver(() => requestAnimationFrame(tint)).observe(document.getElementById('app'), { attributes: true, childList: true }); }
    P.setHook = t => N.setHook && N.setHook(t);
    P.openEar = N.openEarSettings ? () => N.openEarSettings() : null;
    P.openApp = N.openAppSettings ? () => N.openAppSettings() : null;
    P.openSettings = () => N.openSettings && N.openSettings();
    P.notiOK = () => { try { return JSON.parse(N.info()).noti !== false; } catch (e) { return true; } };
    if (JSON.parse(N.info()).dev) P.server = v => { if (v === undefined) return JSON.parse(N.info()).server || ''; N.setServer(v); P.canAI = !!v; };
    window.CONSENT = [['목소리는 저장하지 않아요', '휴대폰의 음성 인식(보통 구글)이 글자로 바꿔요.'], ['AI에는 글자만 보내요', '자유 대화와 문장 확인, 물어보기 때, 우리 서버를 거쳐 AI 회사 Anthropic(미국)에 전해져요. 보통 30일 안에 지워져요.'], ['기록은 이 휴대폰에만 남아요', '설정에서 모두 지울 수 있어요.']];
    window.PRIVACY = ['카메라 화면은 이 휴대폰 화면에만 보이고, 저장하거나 보내지 않아요.', '말소리는 휴대폰에 설정된 음성 인식 서비스(대부분 구글)가 글자로 바꿔요. 이 앱은 목소리를 녹음하거나 저장하지 않아요.', '자유 대화, 문장 확인, 물어보기를 할 때만, 글자로 바뀐 말이나 적어 넣은 글이 우리 서버를 거쳐 AI 회사 Anthropic(미국)에 전해져요.', '배운 문장과 수업 기록은 이 휴대폰에만 저장돼요. 아래에서 언제든 모두 지울 수 있어요.'];
    if (P.info && P.info.voice || JSON.parse(N.info()).voice) { const t = '클레어의 목소리는 구글 음성 합성(미국)으로 만들어요. 클레어가 할 말만 글자로 보내고, 내 목소리는 보내지 않아요.'; CONSENT[1][1] += ' 클레어가 할 말은 구글로 보내 소리로 바꿔요.'; PRIVACY.splice(3, 0, t); if (window.POLICY) POLICY.voice(t); }
    window.PF = P; return;
  }

  // ── 웹(아티팩트)
  const C = window.claude && window.claude.use ? n => window.claude.use(n).catch(() => null) : async () => null;
  let tts = null, dic = null, sample = null;
  if (window.SITE) { window.CONSENT = [['수업에서 말한 목소리는 저장하지 않아요', '브라우저의 음성 인식(크롬은 구글)이나 이 기기 안에서 글자로 바꿔요.'], ['정해진 교재로 연습해요', 'AI 자유 대화는 직접 켜지 않으면 쓰지 않아요.'], ['기록은 이 기기에만 남아요', '설정에서 모두 지울 수 있어요.']]; window.PRIVACY = ['카메라 화면은 이 화면에만 보이고, 저장하거나 보내지 않아요.', '말소리는 브라우저의 음성 인식(크롬은 구글)이나 이 기기 안의 받아쓰기가 글자로 바꿔요. 수업에서 말한 목소리는 저장하지 않아요.', '‘목소리 남기기’를 직접 누를 때만 그 목소리를 이 기기 안에 두고, 어디로도 보내지 않아요.', '‘AI와 진짜 대화’는 직접 켠 어른만 쓰고, 그때는 통화하는 목소리가 구글로 가요. 무료로 쓰면 구글이 제품 개선에 쓸 수 있어요.', '배운 문장과 수업 기록은 이 기기에만 남아요. 아래에서 언제든 모두 지울 수 있어요.'];
    P.alone = () => !!(navigator.standalone || window.matchMedia && matchMedia('(display-mode: standalone)').matches);
    addEventListener('beforeinstallprompt', e => { e.preventDefault(); P.addHome = async () => { P.addHome = null; e.prompt(); try { const ok = (await e.userChoice).outcome === 'accepted'; if (ok) P.gotApp = true; return ok; } catch (x) { return false; } }; P.changed && P.changed(); }); addEventListener('appinstalled', () => { P.addHome = null; P.gotApp = true; P.changed && P.changed(); }); }
  P.link = window.SITE ? location.href.split(/[?#]/)[0] : 'https://claude.ai/artifact/7GAJx6GHCSSuYmdnGkCWtL';
  // 소리 단추를 바깥 화면이 맡는 곳(휴대폰 앱 등): 사람이 켜기 전에는 소리가 없는 것으로 보고 멈추지 않는다
  const own1 = async t => { try { t.onSound && t.onSound(e => { if (!P.owned) return; P.canSpeak = !!e.on; P.wear && P.wear(), P.changed && P.changed(); }); if (await t.soundButton(null, { tone: 'light' })) { P.owned = true; P.canSpeak = false; } } catch (e) {} };
  P.slot = el => { if (P.owned) try { tts.soundButton(el, { tone: 'light' }).catch(() => {}); } catch (e) {} };
  // 듣는 길 둘. 하나는 브라우저의 음성 인식(sr): 한 번 허락하면 차례마다 저절로 켜져서 통화하듯 말할 수 있다. 안 되는 곳에서는 받아쓰기(dic): 차례마다 단추를 눌러야 한다
  const SR = !/; wv\)/.test(navigator.userAgent) && (window.SpeechRecognition || window.webkitSpeechRecognition) || null, MK = 'claire-mic', note = v => { try { v === undefined ? 0 : localStorage.setItem(MK, v); return localStorage.getItem(MK); } catch (e) { return note.v = v || note.v; } };
  let sr = SR ? { ok: 'ok', no: '', ask: 'maybe' }[note()] ?? 'new' : '';
  // 브라우저의 음성 인식이 없거나 안 되면 우리 받아쓰기(ear)로 듣는다. 이때도 차례마다 저절로 켜진다
  const EAR = window.WebEar && WebEar.can ? WebEar : null; let er = !EAR ? '' : note() === 'ok' || note() === 'no' && SR ? 'ok' : 'new'; const viaEar = () => !sr && !!er;
  if (EAR) P.earReady = () => EAR.ready;
  const route = v => { if (v !== undefined) { sr = v; note(v === 'ok' ? 'ok' : 'no'); } P.autoListen = !!(sr || er); P.micNew = (sr || er) === 'new'; P.canListen = !!(sr || er || dic); if (EAR) P.koListen = !!sr; if (EAR && window.SITE) { P.kidListen = !!er; const n = navigator.connection; if (er && (!sr || !(n && (n.saveData || n.type === 'cellular')))) EAR.warm().catch(() => {}); } }; route();
  // 처음 한 번 마이크를 묻는다. 누른 그 순간에 불러야 한다. 허용하면 화면이 새로 열릴 수 있어서, 물었다는 것을 먼저 적어 둔다
  P.askMic = () => EAR ? new Promise(done => { note('ask'); let end = 0; const fin = ok => { if (end) return; end = 1; if (ok) { er = 'ok'; if (sr) sr = 'ok'; route(); note('ok'); } else { er = ''; route(''); } done(P.canListen); }; P.skipMic = () => fin(false); EAR.ask().then(fin); }) : new Promise(done => { note('ask'); let end = 0; const fin = ok => { if (end) return; end = 1; route(ok ? 'ok' : ''); try { r.abort(); } catch (e) {} done(P.canListen); }; P.skipMic = () => fin(false);
    let r; try { r = new SR(); r.lang = 'en-US'; r.onaudiostart = () => fin(true); r.onstart = () => setTimeout(() => fin(true), 500); r.onerror = e => /not-allowed|service|capture|lang/.test(e.error) ? setTimeout(() => fin(false), 1500) : fin(true); r.start(); } catch (e) { fin(false); } });
  P.ready = (async () => {
    const lim = (p, ms) => Promise.race([p, wait(ms).then(() => null)]);
    const u = C('user'), d = C('db');
    const later = [
      C('tts').then(t => { tts = t; P.canSpeak = !!t; P.voices = t ? [{ id: 'airy', n: '목소리 1' }, { id: 'glassy', n: '목소리 2' }, { id: 'buttery', n: '목소리 3' }, { id: 'rounded', n: '목소리 4' }] : []; P.all = P.voices; P.sex(); P.dev0 = !!t; if (t && t.soundButton && !P.bank) return own1(t).then(() => { P.wear && P.wear(), P.changed && P.changed(); }); P.wear && P.wear(), P.changed && P.changed(); }),
      C('dictation').then(x => { dic = x; route(); P.wear && P.wear(), P.changed && P.changed(); }),
      C('sample').then(s => { sample = s; P.canAI = !!s; P.wear && P.wear(), P.changed && P.changed(); })
    ];
    Promise.all([u, d]).then(async ([user, db]) => { if (user && db) try { const id = await user.id(); if (id) link(db.doc('data/users/' + id + '/state')); } catch (e) {} });
    await lim(Promise.all(later), 700);
  })();
  // 녹음해 둔 목소리에 없는 말(AI의 답, 드문 이름)만 기기의 목소리로 한다
  const SY = !(window.claude && window.claude.use) && window.speechSynthesis || null; let U = null; if (SY) { SY.getVoices(); P.dev0 = true; }
  P.speak = async (text, o = {}) => {
    if (!tts && SY) return new Promise((ok, no) => { SY.cancel(); const u = U = new SpeechSynthesisUtterance(text), ko = o.lang === 'ko', V = SY.getVoices().filter(v => v.lang.replace('_', '-').startsWith(ko ? 'ko' : 'en-US')); u.lang = ko ? 'ko-KR' : 'en-US'; if (V[0]) u.voice = V[0]; u.rate = o.rate || 1; let g = setTimeout(() => { SY.cancel(); no({ code: 'none' }); }, 3000); u.onstart = () => { clearTimeout(g); g = setTimeout(() => ok(), 4000 + text.length * 130); o.start && o.start(); }; u.onend = () => { clearTimeout(g); ok(); }; u.onerror = e => { clearTimeout(g); no({ code: /cancel|interrupt/.test(e.error) ? 'stopped' : 'none' }); }; SY.speak(u); });
    if (!tts) throw { code: 'none' };
    let off = null;
    if (o.start) { let fired = false; const f = () => { if (!fired) { fired = true; o.start(); } }; const a = tts.onState(e => { if (e.state === 'speaking') f(); }), b = tts.onPosition && P.onPos ? tts.onPosition(e => P.onPos && P.onPos(e.ms)) : null; off = () => { a && a(); typeof b === 'function' && b(); }; }
    try { await tts.speak(text, { voice: o.voice || 'airy', rate: Math.min(1.5, Math.max(.7, o.rate || 1)), language: o.lang === 'ko' ? 'ko' : 'en' }); } finally { off && off(); }
  };
  P.hush = () => { try { tts ? tts.stop() : SY && SY.cancel(); } catch (e) {} };
  let L = null, sick = 0, dumb = 0, heard = 0;
  // 안드로이드 크롬은 같은 말을 조금씩 늘려 여러 칸으로 주기도 한다(I / I like / I like tea). 앞 칸을 품은 칸이 오면 앞 칸을 버린다
  const joined = a => { const o = [], k = x => x.toLowerCase().replace(/[^a-z0-9가-힣 ]/g, '').trim(); for (const x of a) { if (!x) continue; const l = o[o.length - 1]; if (l && (k(x) + ' ').startsWith(k(l) + ' ')) o[o.length - 1] = x; else o.push(x); } return o.join(' '); };
  const viaSR = o => new Promise((ok, no) => {
    const r = new SR(); let alts = null, part = '', err = '', open = 0, over = 0, still = 0; r.lang = o.lang === 'ko' ? 'ko-KR' : 'en-US'; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
    const fin = (f, v) => { if (over) return; over = 1; clearTimeout(dog); clearTimeout(still); if (L === me) L = null; f(v); }, me = { no: e => { fin(no, e); try { r.abort(); } catch (x) {} }, stop: () => { try { r.stop(); } catch (x) {} setTimeout(end, 1500); } };
    const end = () => { if (alts && alts.length) return fin(ok, alts); if (part) return fin(ok, [part]);
      if (/not-allowed|service|capture/.test(err)) { route(''); if (dic || er) return fin(no, { code: 'switch' }); return fin(no, { code: 'not_granted' }); }
      // 켜지기는 하는데 말해도 글자가 안 오는 휴대폰: 두 번(들린 적이 있으면 네 번) 이어지면 이 기기 안의 받아쓰기로 바꾼다. 기억해 두지는 않는다
      if (open && er && o.lang !== 'ko' && /^(no-speech)?$/.test(err) && ++dumb >= (heard ? 4 : 2) && (EAR.ready || !(navigator.connection && (navigator.connection.saveData || navigator.connection.type === 'cellular')))) { sr = ''; dumb = 0; route(); return fin(no, { code: 'switch' }); }
      if (!open && err !== 'no-speech' && ++sick > (er ? 1 : 2)) { route(''); return fin(no, { code: 'switch' }); } fin(no, { code: { network: 'network', 'language-not-supported': 'no_lang', aborted: 'busy' }[err] || (open ? 'empty' : 'busy') }); };
    const up = () => { if (open) return; open = 1; sick = 0; if (sr !== 'ok') route('ok'); clearTimeout(dog); dog = setTimeout(me.stop, o.long ? 60000 : 25000); still = setTimeout(me.stop, o.long ? 15000 : 10000); o.open && o.open(); };
    let dog = setTimeout(() => { err = err || 'stuck'; try { r.abort(); } catch (x) {} setTimeout(end, 300); }, sr === 'ok' ? 6000 : 30000);
    r.onaudiostart = up; r.onspeechstart = () => { clearTimeout(still); o.hear && o.hear(); }; r.onresult = e => { up(); const x = e.results[e.results.length - 1], t = joined([...e.results].map(y => y[0].transcript.trim())); if (x.isFinal && e.results.length === 1) alts = [...x].map(y => y.transcript.trim()).filter(Boolean); if (t) { dumb = 0; heard = 1; clearTimeout(still); part = t; o.partial && o.partial(t); } };
    r.onerror = e => { err = e.error; }; r.onend = () => end(); L = me; try { r.start(); } catch (e) { fin(no, { code: 'busy' }); }
  });
  P.listen = (o = {}) => { // 누르는 순간 바로 불러야 한다
    if (er && o.lang !== 'ko' && (!sr || o.inside)) { const me = L = { no: () => EAR.cancel(), stop: () => EAR.stop() }; return EAR.listen({ ...o, open: () => { if (er !== 'ok') { er = 'ok'; route(); note('ok'); } o.open && o.open(); } }).catch(e => { if (e.code === 'not_granted') { er = ''; route(''); } throw e; }).finally(() => { if (L === me) L = null; }); }
    if (sr) return viaSR(o);
    if (!dic) return Promise.reject({ code: 'not_granted' });
    const p = dic.start({ language: o.lang === 'ko' ? 'ko' : 'en' }); let fin = '', part = '', timer = null, up = 0; const none = () => { clearTimeout(timer); timer = setTimeout(() => { if (!(fin + part).trim()) dic.stop().catch(() => {}); }, o.long ? 14000 : 9000); }; // 아무 말도 안 들어오면 끝없이 기다리지 않는다
    return new Promise((ok, no) => {
      const offs = []; const end = (f, v) => { clearTimeout(timer); offs.forEach(x => x && x()); L = null; f(v); };
      const quiet = () => { clearTimeout(timer); timer = setTimeout(() => { if ((fin + part).trim()) dic.stop().catch(() => {}); }, o.long ? 2300 : 1500); };
      offs.push(dic.onPartial(e => { part = e.text; o.partial && o.partial((fin + ' ' + part).trim()); if (part) quiet(); }));
      offs.push(dic.onFinal(e => { fin += e.text; part = ''; o.partial && o.partial(fin.trim()); quiet(); }));
      offs.push(dic.onState(e => { if (e.state === 'listening' && !up) { up = 1; o.open && o.open(); none(); } if (e.state === 'idle') { const t = (fin + ' ' + part).trim(); t ? end(ok, [t]) : end(no, { code: e.reason === 'stopped' || e.reason === 'viewer_stopped' ? 'empty' : e.reason || 'empty' }); } }));
      L = { no: e => end(no, e) };
      p.catch(e => { if (L) { if (e.code === 'unavailable') { P.canListen = false; P.wear && P.wear(), P.changed && P.changed(); } end(no, e); } });
    });
  };
  P.stopListen = () => { if (L && L.stop) return L.stop(); dic && dic.stop().catch(() => {}); };
  P.cancelListen = () => { const s = L && L.stop; if (L) L.no({ code: 'stopped' }); if (!s) dic && dic.stop().catch(() => {}); };
  joinUp();
  P.ai = async (path, body, on) => {
    if (!sample) throw { code: 'none' };
    const msgs = PROMPT.messages(path, body);
    const r = await sample(msgs, { cache: false, modelTier: 'default', onText: on ? e => { if (!/^Thinking/.test(e.text)) on(e.text); } : undefined });
    return r.text;
  };
  P.retryMic = SR || EAR ? () => { sr = SR ? 'new' : ''; er = EAR ? 'new' : ''; P.autoListen = P.micNew = P.canListen = true; } : null;
  P.report = () => {};
  P.setReminder = null;
  document.addEventListener('visibilitychange', () => { if (document.hidden) P.hush(); P.pause(document.hidden); });
  window.PF = P;
})();
