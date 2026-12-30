(function () {
  const $ = s => document.querySelector(s);
  // 지금 고른 선생님. 화면과 교재의 글은 모두 클레어로 적혀 있고, 보여 주거나 말할 때 이름만 바꾼다
  const TU = window.TUTORS; let W = TU.find(t => t.id === 'claire') || TU[0]; const Nr = s => W.id === 'claire' || typeof s !== 'string' ? s : s.replace(/Claire/g, W.en).replace(/클레어/g, W.ko), N = s => typeof s === 'string' && S.name === 'Claire' && W.id !== 'claire' ? s.replace(/클레어/g, W.ko) : Nr(s); // 배우는 사람 이름도 Claire면 영어 이름은 건드리지 않는다
  const h = (t, p, ...k) => { const e = document.createElement(t); for (const a in p || {}) { const v = p[a]; if (v == null || v === false) continue; if (a.startsWith('on')) e.addEventListener(a.slice(2), v); else if (a === 'class') e.className = v; else e.setAttribute(a, v === true ? '' : N(v)); } for (const c of k.flat(9)) if (c != null && c !== false) e.append(c.nodeType ? c : N(String(c))); return e; };
  const put = (e, ...k) => e.replaceChildren(...k.flat().filter(c => c != null && c !== false && c !== ''));
  const IC = { phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2', mic: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M5 11a7 7 0 0 0 14 0M12 18v3', key: 'M3 7h18v10H3zM7 11h.01M11 11h.01M15 11h.01M8 14h8', cam: 'M3 7h11v10H3zM14 11l7-4v10l-7-4', today: 'M4 5h16v15H4zM4 10h16M8 3v4M16 3v4', path: 'M4 20h4v-5h5v-5h5V5h2', book: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM9 9h6M9 13h4', gear: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5a2 2 0 1 0 0 4a2 2 0 0 0 0-4M9 15a2 2 0 1 0 0 4a2 2 0 0 0 0-4', star: 'M12 4l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z', back: 'M15 5l-7 7 7 7', x: 'M6 6l12 12M18 6L6 18', check: 'M5 13l4 4L19 7', vol: 'M4 9.5v5h3.5L12 18V6L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11', flag: 'M6 21V4h11l-2 4 2 4H6', play: 'M8 5l11 7-11 7z', stop: 'M9 6v12M15 6v12', fwd: 'M9 5l7 7-7 7' };
  const ic = n => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'ic'); s.setAttribute('aria-hidden', 'true'); const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', IC[n]); s.append(p); return s; };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const day = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const GAP = [1, 5, 16, 45]; // 복습 간격(일)
  const fresh = () => ({ v: 1, rev: 0, on: false, level: 1, done: {}, prog: {}, cur: null, name: '', cards: [], days: {}, memo: [], hist: [], weak: {}, hook: null, err: [], marks: [], q2: 1, ms: 112, flags: [], set: { rate: 0, ko: 'auto', cap: 'auto', voice: '', hour: 20, min: 0, remind: false, cam: false } });
  // 한 휴대폰을 가족이 함께 쓴다. S는 지금 쓰는 사람의 기록
  let R = { v: 2, cur: 'p1', people: { p1: { band: 'adult', pic: '🙂', s: null } } };
  const me = () => R.people[R.cur], band = () => me().band, kid = () => band() === 'kid' || band() === 'junior';
  const BAND = { kid: '어린이', junior: '10대 초반', teen: '청소년', adult: '어른' };
  // AI 대화는 어른과 만 14세 이상 청소년만. 웹 체험판은 어른 계정의 AI를 쓰므로 어른만
  const AI = () => PF.canAI && !S.set.noai && (band() === 'adult' || band() === 'teen' && PF.kind === 'android');
  const GROWN = new Set(['1-3', '2-13', '3-1', '3-5', '3-15', '4-13', '4-10', '4-12', '4-1', '4-17', '5-1', '5-9', '5-12', '5-17']); // 운전, 직장처럼 어른에게 맞는 과
  const pool = () => band() === 'adult' ? LESSONS : LESSONS.filter(l => !GROWN.has(l.id) && (band() === 'teen' || l.lv <= 3));
  let S = fresh(), scr = 'today', face = null, faceOK = false, call = null, viewLv = 1;
  const askAI = (path, body, on) => PF.ai(path, { ...body, tutor: W.id }, on);
  // ───────── 선생님 고르기: 얼굴, 이름, 목소리가 함께 바뀐다
  const TDEF = TU[0].id, SITES = [], walk = (o, d = 0) => { for (const k in o) { const v = o[k]; if (typeof v === 'string') { if (/Claire|클레어/.test(v)) SITES.push([o, k, v]); } else if (v && typeof v === 'object' && d < 7) walk(v, d + 1); } };
  walk(LESSONS); walk(MOVES);
  const getFace = id => new Promise(ok => { const F = window.TFACES = window.TFACES || {}; if (F[id]) return ok(F[id]); const s = document.createElement('script'), t = setTimeout(() => ok(null), 15000); s.src = `face_${id}.js`; s.onload = () => { clearTimeout(t); ok(F[id] || null); }; s.onerror = () => { clearTimeout(t); s.remove(); ok(null); }; document.head.append(s); });
  let worn = '', want = '';
  async function wear(id) { want = id; const F = await getFace(id); if (!F) return false; if (want !== id) return true; const first = !worn; worn = id; try { await (first ? face.start(F.base, F.atlas, F.L ? F : null, F.M) : face.swap(F.base, F.atlas, F.L ? F : null, F.M)); return true; } catch (e) { console.warn('face', e); return false; } }
  function named(id) { W = TU.find(t => t.id === id) || TU.find(t => t.id === TDEF); SITES.forEach(([o, k, v]) => { o[k] = Nr(v); }); canvas.setAttribute('aria-label', '화면 속 AI 선생님 ' + W.ko); PF.who = W.id; PF.sex && PF.sex(W.sex); PF.tutor && PF.tutor(W.ko); }
  // 문장 카드에는 원래 이름으로 적어 둔다. 선생님을 바꿔도 새 이름으로 나온다
  const plain = s => W.id === 'claire' || typeof s !== 'string' || S.name === W.en ? s : s.replace(new RegExp(`\\b${W.en}\\b`, 'g'), 'Claire').replace(new RegExp(`(^|[^가-힣])${W.ko}(?!리)`, 'g'), '$1클레어');
  const readKo = en => { const R0 = window.READ || {}, e = plain(en), k = R0[e] || S.name && R0[e.split(S.name).join('Minsu')]; return k ? k.replace('{name}', S.nk || S.name || '민수') : ''; };
  const myT = () => TU.some(t => t.id === S.tutor) ? S.tutor : TDEF;
  async function dress() { const id = myT(); if (W.id !== id) named(id); if (worn === id) { want = id; return; } if (!await wear(id) && worn && want === id) { want = worn; named(worn); } if (!worn) await wear(TDEF); }
  const save = () => { me().s = S; me().t = Date.now(); PF.save(R); };
  const app = $('#app');
  const canvas = h('canvas', { role: 'img', 'aria-label': '화면 속 AI 선생님 클레어' });
  const rate = () => S.set.rate || [0, .88, .92, .96, 1, 1.04][S.level];
  const due = () => S.cards.filter(c => !c.shelf && !c.out && c.due <= day()).sort((a, b) => a.due < b.due ? -1 : 1);
  const since = d => Math.round((new Date(day()) - new Date(d)) / 864e5);
  // 새 문장은 한 과에 셋까지만 복습에 올린다: 내 문장, 고친 문장, 막혔던 문장 순서. 밀린 것이 많으면 덜 올린다
  function shelve() {
    const P = c => c.src === 'me' ? 0 : c.src === 'fix' ? 1 : c.src === 'ask' ? 2 : c.hard ? 3 : 4, t = S.cards.filter(c => c.d === day() && !c.seen).sort((a, b) => P(a) - P(b)), wait = due().filter(c => c.d !== day()).length;
    { const k = t.findIndex(c => c.key); if (k > 2 && wait < 7) t.splice(2, 0, t.splice(k, 1)[0]); } // 그날의 틀이 된 문장은 꼭 한 자리를 준다
    const n = Math.min(6, (wait > 13 ? 0 : wait > 9 ? 1 : wait > 6 ? 2 : 3) * (1 + Math.min(1, (S.days[day()] || {}).c || 0))); t.forEach((c, i) => { c.shelf = i >= n; });
  }
  // 도움 없이 맞히면 간격을 늘리고, 마지막 간격까지 맞히면 다 외운 것으로 둔다. 오래 밀렸는데도 맞혔으면 그만큼 건너뛴다
  function grade(c, clean) {
    const gone = since(c.at || c.d || c.due); c.seen = true; c.at = day(); if (!clean) { c.box = Math.max(0, c.box - 1); c.due = day(1); return; }
    let b = c.box + 1; while (b < GAP.length && GAP[b] <= gone) b++; c.box = Math.min(b, GAP.length); if (c.box >= GAP.length) c.out = true; else c.due = day(GAP[c.box]);
  }
  const CRISIS = /죽고\s?싶|죽을래|죽어\s?버리|자살|자해|사라지고\s?싶|살기\s?싫|kill(ing)? my\s?self|suicid|(want to|wanna) (die|disappear|hurt myself)|end my life|don'?t want to live/i;
  const hooked = () => S.hook && since(S.hook.d) > 0 && since(S.hook.d) < 7 && AI() && band() === 'adult' ? S.hook.ko : '';
  const DAY = d => { const x = new Date(d); return `${['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][x.getUTCDay()]} ${x.getUTCDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][x.getUTCMonth()]}`; };
  // 요즘 두 번 넘게 되풀이한 실수
  const slip = () => { const n = {}; S.err.filter(e => since(e.d) < 21).forEach(e => { n[e.y] = (n[e.y] || 0) + 1; }); const t = Object.entries(n).sort((a, b) => b[1] - a[1])[0]; return t && t[1] > 2 ? t[0] : ''; };
  const SLIP = { tense: '시제', article: 'a, the 쓰기', preposition: '전치사', order: '말 순서', plural: '단수와 복수', verb: '동사 모양 바꾸기', word: '단어 고르기', question: '묻는 말 만들기' };
  const koOn = () => S.set.ko === true || S.set.ko === 'auto' && S.level < 3, later = () => PF.canSpeak && (S.set.cap === 'after' || S.set.cap !== 'now' && S.level >= 3);
  // 먼저 배울 것: 급한 목적이 있으면 단계를 넘나들며 그 수업부터. 내 단계, 쉬운 단계, 한 단계 위 순서
  const GOAL = { trip: ['여행', '1-17 1-14 1-2 1-5 1-9 1-6 1-8 1-12 2-5 2-6 2-1 2-17 2-4 2-11 3-3 3-15 3-17 4-14'], work: ['직장', '1-1 1-8 2-8 2-3 2-13 3-1 3-4 3-12 4-1 4-17 4-12 4-3 4-7 4-8 4-16 5-8 5-15 5-17 5-1 5-2'], folk: ['사람들', '1-1 1-4 1-7 1-11 1-13 1-15 2-2 2-3 2-7 2-12 2-13 2-14 3-9 3-7 3-13 3-14 3-11 3-16 4-5 4-9 4-11 4-4 4-15 5-7 5-10 5-12'], life: ['생활', '1-3 1-6 1-16 1-10 2-4 2-10 2-9 2-17 2-15 2-16 2-11 3-2 3-5 3-10 3-6 3-17 3-12 4-13 4-10 4-2 4-6 5-6 5-9 5-14 5-16'] };
  const goals = () => kid() ? [] : Object.keys(GOAL).filter(k => k !== 'work' || band() === 'adult'), aim = () => {
    if (!S.aim || !goals().includes(S.aim)) return null; const P = pool(), rank = l => l.lv === S.level ? 0 : l.lv < S.level ? S.level - l.lv : l.lv === S.level + 1 ? 9 : 99;
    return GOAL[S.aim][1].split(' ').map(i => P.find(l => l.id === i)).filter(l => l && rank(l) < 99).map((l, i) => [rank(l), i, l]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]); };
  const next = () => { // 어려워한 과는 사흘 뒤 한 번 더. 다 마치면 가장 오래된 과부터 새 상황으로 다시
    const P = pool(), L = P.filter(l => l.lv === S.level), w = P.find(l => S.weak[l.id] && since(S.weak[l.id]) >= 3); if (w && !S.prog[(L.find(l => !S.done[l.id]) || {}).id]) return w;
    const A = (aim() || []).find(l => !S.done[l.id]); if (A) return A;
    return L.find(l => !S.done[l.id]) || P.find(l => l.lv > S.level && !S.done[l.id]) || P.filter(l => l.lv >= S.level - 2).sort((a, b) => (S.done[a.id] || '') < (S.done[b.id] || '') ? -1 : 1)[0] || P[0];
  };
  // 다시 만나는 날: 새 수업 두 번 뒤에는 배운 장면 둘을 새로운 상황으로 다시 해 본다. 같은 말을 며칠 뒤에 다시 꺼내야 입에 붙는다
  const T2 = window.TWIST2 || {}, second = l => { const t = l.lv && T2[l.id]; return t ? { ...l, twist: t.t, goals: t.g, help: t.p, role: t.r, s: t.s || '', tw: 2 } : l; };
  const again2 = () => { if (kid() || !AI() || (S.run || 0) < 2) return null; const B = S.back || {}, L = pool().filter(l => S.done[l.id] && T2[l.id]).sort((a, b) => (B[a.id] || 0) - (B[b.id] || 0) || (S.done[a.id] < S.done[b.id] ? -1 : S.done[a.id] > S.done[b.id] ? 1 : 0)); return L.length > 1 ? L.slice(0, 2) : null; };
  const inOrder = (f, t) => { const W = MATCH.toks(f.replace(/_+|…/g, ' ')), T = MATCH.toks(t); let i = 0; for (const w of T) if (w === W[i]) i++; return W.length > 1 && i === W.length; };
  const gapDays = () => { const l = Object.keys(S.days).sort().pop(); return l ? Math.round((new Date(day()) - new Date(l)) / 864e5) : 0; };
  const streak = () => { let n = 0, miss = 0; for (let i = 0; i < 400; i++) { const d = S.days[day(-i)]; if (d && d.s) { n++; miss = 0; } else if (i && ++miss > 1) break; } return n; };
  const midway = l => S.cur && S.cur.id === l.id && S.cur.d === day() && S.cur.done.length > 0 || S.prog[l.id] > 0;
  // 교재 속 이름은 배우는 사람의 이름으로 바꿔 보여 준다
  // 한글 이름을 영어 글자로 (국립국어원 표기를 줄인 것)
  const roman = t => t.replace(/[가-힣]+/g, w => { const s = [...w].map(c => { const n = c.charCodeAt(0) - 44032; return ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'][n / 588 | 0] + ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'][(n % 588) / 28 | 0] + ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'l', 'l', 'l', 'p', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 't'][n % 28]; }).join(''); return s[0].toUpperCase() + s.slice(1); });
  const given = v => { v = v.trim(); if (FAM.test(v)) v = v.slice(1); return /^[가-힣]{1,6}$/.test(v) ? v : ''; }, FAM = /^[김이박최정강조윤장임한오서신권황안송전홍유고문양손배백허남심노하곽성차주우구민류나진지엄채원천방공현함변염여추도소석선설마길연위표명기반왕금옥육인맹제모탁국은편용][가-힣]{2}$/;
  const callName = v => { v = v.trim(); if (FAM.test(v)) v = v.slice(1); const n = roman(v).replace(/[^A-Za-z' -]/g, '').trim().slice(0, 20); return /[A-Za-z]/.test(n) ? n[0].toUpperCase() + n.slice(1) : ''; };
  const NOTNAME = /뭐|뭘|뭔|무슨|무엇|어떻게|어떡|말해(?!요$)|말하|몰라|모르|모르겠|들려|들리|안 돼|못 |영어|여보세요|잠깐|잠시|이거|이게|그거|저거|왜 |다시|한 ?번|싫|없어|없는|아니|글쎄|괜찮|감사|고마|헬로|^하이$|안녕$|안녕하세요$|선생님|시작|그냥|나중에/;
  const nameIn = t => { if (NOTNAME.test(t.trim())) return ''; let v = t.replace(/[.,!?~]/g, ' ').replace(/^\s*(?:음+|어+|네|저|저는|나는|제|내|이름은|이름이|전|안녕하세요)\s+/g, '').replace(/^\s*(?:저는|나는|제 이름은|내 이름은|이름은)\s*/, '').trim(); v = v.split(/\s+/).length > 1 && /^[가-힣]$/.test(v.split(/\s+/)[0]) ? v.replace(/\s+/, '') : v.split(/\s+/)[0] || ''; v = v.replace(/(?:이라고|라고)(?:해요|합니다|불러.*)?$|(?:입니다|이에요|이예요|예요|에요|이요|요|(?<=[가-힣]{2})이?야)$/, ''); return /^[가-힣]{2,5}$/.test(v) ? v : ''; };
  const setName = v => { const n = callName(v); if (!n) return false; const old = S.name || 'Minsu'; S.name = n; S.nk = given(v); S.cards.forEach(c => { if (c.named) c.en = c.en.split(old).join(S.name); }); MATCH.free(S.name); save(); return true; };
  const nameBox = ok => { const i = h('input', { class: 'year', maxlength: 20, autocomplete: 'off', placeholder: '예: 민수', value: S.nk || S.name || '', 'aria-label': '클레어가 부를 이름' }), show = h('p', { class: 'en', style: 'min-height:1.5em;color:var(--sub)' }), go = () => { if (setName(i.value)) { s.remove(); ok(true); } else { toast('한글이나 영어 글자로 적어 주세요'); i.focus(); } }; i.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) go(); }); i.addEventListener('input', () => { const n = callName(i.value); show.textContent = n ? `Hi, ${n}!` : ''; }); const s = sheet(h('h2', {}, '클레어가 뭐라고 부를까요?'), h('p', { class: 'sub' }, '한글로 적으면 영어로 바꿔 줘요. 별명도 좋아요.'), i, show, h('div', { class: 'duo2' }, h('button', { class: 'btn lite', onclick: () => { s.remove(); ok(false); } }, '나중에'), h('button', { class: 'btn', onclick: go }, '이렇게 불러 주세요'))); s.back = () => ok(false); i.focus({ preventScroll: true }); return s; };
  const mineName = t => S.name ? t.replace(/\bMinsu\b/g, S.name) : t;
  const lines = l => l.turns.map(t => /Minsu/.test(t.en) ? { ...t, en: mineName(t.en), ko: t.ko.replace(' (내 이름으로 말해요)', '').replace('○○예요', S.nk ? S.nk + ((S.nk.charCodeAt(S.nk.length - 1) - 44032) % 28 ? '이에요' : '예요') : S.name ? S.name + (/[aeiouy]$/i.test(S.name) ? '예요' : '이에요') : '민수예요'), named: true } : t);
  // 오래 꾹 눌러도 그냥 누른 것으로 친다. 휴대폰은 반 초 넘게 누르면 누른 것으로 치지 않아서, 천천히 누르는 어르신과 아이에게는 단추가 안 되는 것처럼 보인다
  { let D = null; const on = (n, f) => document.addEventListener(n, f, { capture: true, passive: n !== 'contextmenu' });
    on('touchstart', e => { const t = e.touches[0]; D = e.touches.length === 1 && e.target.closest && e.target.closest('button,a,summary,label,.set') ? { el: e.target, t: Date.now(), x: t.clientX, y: t.clientY } : null; });
    on('touchmove', e => { const t = e.touches[0]; if (D && Math.hypot(t.clientX - D.x, t.clientY - D.y) > 14) D = null; });
    on('touchcancel', () => { D = null; }); on('click', () => { D = null; });
    on('touchend', () => { const d = D; if (!d || Date.now() - d.t < 400) return; setTimeout(() => { if (D !== d) return; D = null; const b = d.el.closest('button'); if (d.el.isConnected && !(b && b.disabled) && !/^(INPUT|SELECT|TEXTAREA)$/.test(d.el.tagName)) d.el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window })); }, 120); });
    on('contextmenu', e => { if (!/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) e.preventDefault(); }); }
  let radio = null; const leave = () => { if (radio) { radio.off(); radio = null; } if (!call || call.dead) { PF.cancelListen && PF.cancelListen(); PF.hush(); } };
  const show = (...k) => { app.replaceChildren(...k.flat().filter(Boolean)); };
  const video = (...k) => { const v = h('div', { class: 'video' }, canvas, ...k); if (PF.owned) { const s = h('div', { class: 'snd' }); v.append(h('div', { class: 'sndw' }, s, h('span', {}, '소리 켜기'))); setTimeout(() => PF.slot(s)); } return v; };
  const badge = extra => h('div', { class: 'badge' }, h('b', {}, '클레어'), h('i', {}, 'AI 선생님'), extra);

  // ───────── 말하기: 소리와 입을 함께
  let cutAt = 0, late0 = 0;
  async function speak(text, o = {}) { text = N(text); // 앱을 벗어나면 멈추고, 돌아오면 그 문장부터 다시 말한다
    for (;;) { await PF.awake(); if (o.alive && !o.alive()) return false; const r = await speakOnce(text, o); if (r !== 'cut') return r; }
  }
  // 클레어가 말하는 동안 자막의 낱말이 하나씩 밝아진다
  const spell = t => { t = N(t); const e = h('p', { class: 'en say', 'data-t': t }); let i = 0; for (const w of t.split(/(\s+)/)) { if (/\S/.test(w)) e.append(h('span', { 'data-i': i }, w)); else e.append(w); i += w.length; } return e; };
  const lit = (e, at) => { if (e) for (const s of e.children) if (+s.dataset.i <= at) s.className = 'on'; };
  async function speakOnce(text, o) {
    const cap = o.lang === 'ko' ? null : [...document.querySelectorAll('.say')].find(e => e.dataset.t === text); if (cap) { cap.className = 'en say wait'; for (const s of cap.children) s.className = ''; }
    let tick = 0; try { return await speakIt(text, o, cap, f => { tick = setInterval(f, 60); }); } finally { clearInterval(tick); lit(cap, 1e9); if (cap) cap.className = 'en say'; }
  }
  async function speakIt(text, o, cap, every) {
    face && face.look(!!o.voice); const r = o.rate || rate(), unit = S.ms / r; let p = FacePlan.plan(text, unit), t0 = 0, worded = false, clip = null;
    const go = c => { if (t0) return; if (c && c.snd) { clip = c; p = FacePlan.fit(p, c.snd, c.amp, c.r || r); } t0 = performance.now(); face && !o.voice && face.play(p.ev); if (cap) every(() => { if (worded) return; const e = performance.now() - t0; let k = -1; for (const [at, i] of p.words) if (at <= e) k = i; lit(cap, k); }); };
    const word = (a, b) => { // 안드로이드는 단어마다 시각을 알려 준다
      lit(cap, a); if (!face || o.voice) return; const w = text.slice(a, b); if (!worded) { worded = true; face.q = []; }
      const n = FacePlan.wordShapes(w).length, ms = Math.max(120, (n * .95 + .35) * unit), now = performance.now();
      face.q = FacePlan.shapeWord(w, 0, ms).map(e => ({ v: e.v, s: e.s, at: now + e.at, d: e.d })); face.q.push({ v: 'rest', s: 1, at: now + ms + 60, d: 120 }); face.speaking = true;
    };
    PF.onWord = word; let fixN = 0; // 웹: 실제로 들리는 시각에 입을 맞춘다. 처음 두 번만 옮긴다
    PF.onPos = ms => { if (!t0 || fixN > 1 || !(ms > 0)) return; fixN++; const lag = Math.max(-500, Math.min(700, performance.now() - t0 - ms)); if (Math.abs(lag) > 40) { t0 += lag; face && face.shift(lag); } };
    if (!PF.canSpeak) { await wait(Math.min(2600, 500 + p.ms * .35)); return false; }
    const guard = setTimeout(go, String(o.voice || S.set.voice || (PF.voices[0] || {}).id || '')[0] === '@' || PF.bank && PF.bank() ? 7000 : PF.kind === 'android' ? 3500 : 1200); let ok = true;
    try {
      PF.me = S.name; const vo = o.voice || PF.bank && PF.bank() && '#' + W.id || S.set.voice || (PF.voices[0] || {}).id, one = v => { let t; return Promise.race([PF.speak(text, { rate: r, voice: v, lang: o.lang, inside: kid(), start: go }), new Promise((ok, no) => { t = setTimeout(() => { late0 = 1; no({ code: 'late' }); }, late0 ? 900 + p.ms * 1.5 : 6000 + p.ms * 2.5); })]).finally(() => clearTimeout(t)); }; // 휴대폰이 다 말했다고 알려 주지 않아도 수업은 이어진다
      try { await one(vo); } catch (e) { if (PF.kind !== 'android' || !vo || PF.paused || !/^tts/.test(e && e.code || '')) throw e; await one(''); } // 고른 목소리가 지워졌으면 기본 목소리로
      if (t0 && !worded && !clip && cutAt < t0) { const real = (performance.now() - t0) * r / p.units; if (real > 55 && real < 260) S.ms += (real - S.ms) * .35; }
    } catch (e) { ok = PF.paused ? 'cut' : false; if (e && e.code === 'replaced') return false; if (e && /^(none|touch)$/.test(e.code)) await wait(Math.min(3500, 600 + p.ms * .6)); }
    clearTimeout(guard); if (PF.onWord === word) { PF.onWord = null; PF.onPos = null; } face && face.hush(); return ok;
  }

  // ───────── 화면: 오늘
  function week() {
    const n = '일월화수목금토', d = new Date(), w = (d.getDay() + 6) % 7;
    return h('button', { class: 'week', onclick: change }, [0, 1, 2, 3, 4, 5, 6].map(i => { const k = day(i - w), on = S.days[k] && S.days[k].s; return h('span', { class: (on ? 'on ' : '') + (i === w ? 'now' : i > w ? 'fut' : '') }, n[(i + 1) % 7], h('i', {}, on ? ic('check') : '')); }), h('span', { class: 'vh' }, '내 변화 보기'));
  }
  // 내 변화: 얼마나 말했고 무엇이 달라졌는지 한 화면에
  function change() { leave();
    scr = 'change'; app.className = ''; const D = Object.entries(S.days).filter(([, d]) => d.s), sum = D.reduce((n, [, d]) => n + d.w, 0), own = S.cards.filter(c => c.out || c.box > 1).length, L = [...Array(14)].map((_, i) => { const k = day(i - 13); return [k, S.days[k] && S.days[k].w || 0]; }), top = Math.max(...L.map(x => x[1]), 1);
    const sp = d => d.fm > 6000 ? Math.round(d.fw / d.fm * 60000) : 0, P = D.filter(([, d]) => sp(d)).sort((a, b) => a[0] < b[0] ? -1 : 1).map(([, d]) => sp(d)), M = S.marks, snd = Object.values(S.snd || {}).filter(x => x.n > 1).length, ear = S.ear && S.ear.n || 0, cap = h('p', { class: 'sub', role: 'status' });
    const tell = ([k, w]) => { cap.textContent = `${+k.slice(5, 7)}월 ${+k.slice(8)}일 · ${w ? w + '단어' : '쉰 날'}`; }, best = [...L].reverse().reduce((a, x) => x[1] > a[1] ? x : a, L[13]); let pick = best; if (L[13][1] && L[13] !== best) { pick = L[13]; tell(pick); } else { tell(best); cap.textContent += best[1] ? ', 가장 많이 말한 날' : ''; }
    show(h('main', { class: 'scr' }, h('div', { class: 'pad stack' }, h('h1', {}, '내 변화'),
      h('div', { class: 'kpi' }, [[sum.toLocaleString('ko-KR'), '말한 단어'], [own, '입에 붙은 문장'], [D.length, '수업한 날']].map(([n, t]) => h('div', {}, h('b', {}, String(n)), h('small', {}, t)))),
      M.length > 1 ? grown(M[0], M[M.length - 1]) : null, album(1),
      sum ? h('div', { class: 'ask' }, h('p', { class: 'k' }, '최근 2주, 하루에 말한 단어'), cap, h('div', { class: 'bars' }, L.map(x => h('button', { 'aria-label': `${+x[0].slice(5, 7)}월 ${+x[0].slice(8)}일 ${x[1]}단어`, onclick: e => { tell(x); e.currentTarget.parentNode.querySelectorAll('.on').forEach(b => b.classList.remove('on')); e.currentTarget.classList.add('on'); }, class: x === pick ? 'on' : '' }, h('i', { style: `height:${x[1] ? Math.max(4, x[1] / top * 100) : 0}%` })))), h('div', { class: 'row', style: 'justify-content:space-between' }, h('small', { class: 'sub' }, '2주 전'), h('small', { class: 'sub' }, '오늘'))) : h('p', { class: 'sub' }, '첫 수업을 하면 여기에 쌓여요.'),
      P.length > 1 || snd || ear ? h('ul', { class: 'tell' }, P.length > 1 && P[P.length - 1] > P[0] ? h('li', {}, h('b', {}, `1분에 ${P[0]}단어 → ${P[P.length - 1]}단어`), h('small', {}, '막힘없이 이어 말하는 빠르기')) : null, ear ? h('li', {}, h('b', {}, `빠른 말 ${ear}개`), h('small', {}, '한 번에 알아들은 진짜 속도의 말')) : null, snd ? h('li', {}, h('b', {}, `헷갈리던 소리 ${snd}가지`), h('small', {}, 'L과 R처럼 이제 구별하는 소리')) : null) : null,
      M.length < 2 && sum ? h('p', { class: 'note' }, '‘길게 말하기’를 두 번 하면 처음의 나와 지금의 나를 나란히 보여 줘요.') : null, h('button', { class: 'txt', onclick: home }, '뒤로'))), nav());
  }
  // 내 목소리: 때가 되면(처음, 그다음은 엿새마다) 남기기를 권하고, 둘이 모이면 첫날과 지금을 나란히 들려준다
  const VSAY = () => kid() ? [['Hello! I can speak English!', '안녕하세요! 저는 영어를 할 수 있어요!']] : [["Hello! I'm learning English. I speak a little every day.", '안녕하세요! 저는 영어를 배우고 있어요. 매일 조금씩 말해요.']];
  function album(always) { const box = h('div', { hidden: true }); if (!window.ALBUM || !ALBUM.can) return box; const p = R.cur, [en, ko] = VSAY()[0]; let got = null, fin = null;
    const nm = x => +x.d.slice(5, 7) + '월 ' + +x.d.slice(8) + '일', b = (t, f, c = '') => h('button', { class: 'btn small ' + c, onclick: f }, t);
    const pair = L => h('div', { class: 'two2' }, [L[0], L[L.length - 1]].map((x, i) => h('button', { class: 'vplay', onclick: async e => { const c = e.currentTarget; PF.hush(); c.classList.add('on'); await ALBUM.play(x); c.classList.remove('on'); } }, ic('vol'), h('b', {}, i ? '지금' : '처음'), h('small', {}, nm(x)))));
    const draw = async why => { const L = await ALBUM.list(p), last = L[L.length - 1], due = !last || last.d <= day(-6); if (!L.length && !due || !always && !due && !why) { box.hidden = true; return; } box.hidden = false;
      if (got) return put(box, h('div', { class: 'ask' }, h('p', { class: 'k' }, '잘 들려요?'), h('div', { class: 'acts', style: 'margin-top:10px' }, h('button', { class: 'go', onclick: async () => { ALBUM.stop(); try { await ALBUM.add(p, day(), got.b, got.type); toast('목소리를 남겼어요'); } catch (e) { toast('이 휴대폰에 자리가 모자라 남기지 못했어요'); } got = null; draw(1); } }, '이대로 남기기'), h('button', { onclick: () => ALBUM.play(got) }, '다시 듣기'), h('button', { onclick: go }, '다시 말하기'))));
      put(box, h('div', { class: 'ask' }, h('p', { class: 'lab' }, L.length > 1 ? '처음 목소리와 지금 목소리' : L.length ? '첫 목소리를 남겼어요' : kid() ? '아이 목소리 남기기' : '내 목소리 남기기'), L.length > 1 ? pair(L) : null, L.length === 1 && !due ? [h('p', { class: 'sub' }, '며칠 뒤 같은 말을 한 번 더 하면, 얼마나 달라졌는지 나란히 들을 수 있어요.'), h('div', { class: 'acts', style: 'margin-top:8px' }, h('button', { onclick: () => ALBUM.play(L[0]) }, '들어 보기'))] : null,
        due ? [L.length ? null : h('p', { class: 'sub' }, '같은 말을 며칠 뒤에 또 남기면 얼마나 달라졌는지 들을 수 있어요. 이 휴대폰에만 저장돼요.'), h('p', { class: 'en k', style: 'margin-top:8px' }, en), h('p', { class: 'sub' }, ko), h('div', { class: 'acts', style: 'margin-top:10px' }, h('button', { class: 'go', onclick: go }, L.length ? '오늘 목소리 남기기' : '말하고 남기기'), h('button', { onclick: () => speak(en) }, '먼저 듣기'))] : null)); };
    const go = async () => { PF.hush(); ALBUM.stop(); try { got = await ALBUM.rec(stop => { fin = stop; put(box, h('div', { class: 'ask' }, h('p', { class: 'lab' }, '녹음하고 있어요. 지금 말하세요'), h('p', { class: 'en k' }, en), h('p', { class: 'sub' }, ko), h('button', { class: 'btn wide', style: 'margin-top:12px', onclick: () => fin() }, '다 말했어요'))); }); if (!box.isConnected) return; draw(1); ALBUM.play(got); } catch (e) { got = null; draw(1); toast('마이크를 켤 수 없어요'); } };
    draw(); return box; }
  function home() { leave(); dress();
    if (kid()) return khome();
    scr = 'today'; app.className = ''; face && (face.eye = .57, face.setMood('smile'));
    const l = next(), n = Math.min(8, due().length), k = S.days[day()], did = k && k.s, mid = midway(l), away = gapDays(), bk = !mid && again2(), few = Object.keys(S.done).length < 2 && Object.keys(S.days).length < 2 && S.level < 3; // 처음 이틀, 두 과까지는 수업 버튼 하나만 크게 보인다
    show(h('main', { class: 'scr home' + (few ? ' few' : '') }, video(badge(), TU.length > 1 ? h('button', { class: 'badge swap', onclick: () => tutors(home, () => { save(); home(); }) }, '선생님 바꾸기') : null, whoami()),
      h('div', { class: 'today' }, h('p', { class: 'sub' }, bk ? '오늘은 다시 만나는 날' : aim() && l.lv ? `${GOAL[S.aim][0]} 수업 · ${l.lv}단계` : `${nth1(Object.keys(S.done).length + 1)} 번째 수업 · ${l.lv}단계 ${LEVELS[l.lv].n}`), h('h1', {}, bk ? '배운 말로 새 상황 넘기' : l.title), h('p', { class: 'sub' }, bk ? bk.map(x => x.title).join(' · ') : l.scene),
        few ? null : week(), epRow(l), S.hw && !S.hw.said && !S.hw.seen && !mid ? h('button', { class: 'hwk', onclick: () => start(window.LESSONS.find(x => x.id === S.hw.id) || l, 'hw') }, h('b', {}, '숙제'), h('span', { class: 'en' }, S.hw.f), h('small', {}, '1분')) : null,
        h('p', { class: 'note', style: 'margin:8px 0 12px' }, mid ? '지난번에 멈춘 곳부터 이어져요.' : S.weak[l.id] && !did ? '지난번에 조금 어려웠던 과예요. 한 번 더 하면 편해져요.' : did ? `오늘 영어로 ${k.s}문장 말했어요. ${streak() > 1 ? streak() + '일째 이어 가고 있어요.' : '한 번 더 해도 좋아요.'}` : away >= 3 ? (n ? `오랜만이에요. 오늘은 ${n}문장만 가볍게 다시 꺼내 볼게요.` : '오랜만이에요. 가볍게 다시 시작해요.') : n ? `${AI() ? '짧게 인사하고, ' : ''}지난번에 배운 ${n}문장을 다시 해 봐요.` : hooked() ? `클레어: “${hooked()}”` : S.aim === undefined && goals().length && (x => x > 1 && x < 6)(Object.keys(S.days).length) ? '급한 영어가 있으면 아래 ‘과정’에서 여행이나 직장 수업부터 고를 수 있어요.'.replace(goals().includes('work') ? '' : '이나 직장', '') : '클레어가 이끄는 대로 말하기만 하면 돼요.'),
        h('button', { class: 'btn wide keep', onclick: () => bk ? start(bk[0], 'back') : start(l, 'full') }, ic('book'), h('span', {}, mid ? '이어서 수업하기' : '수업 시작하기'), mid || kid() ? null : h('small', {}, S.level < 2 && !Object.keys(S.done).length ? '5분' : '10분')),
        few && LV() ? h('button', { class: 'txt', style: 'width:100%', onclick: () => start(l, 'chat') }, 'AI와 아무 이야기나 하기') : null, few ? null : h('div', { class: 'two' }, h('button', { class: 'txt', onclick: () => start(l, 'quick') }, '3분 수업'), kid() ? null : h('button', { class: 'txt', onclick: () => start(l, 'chat') }, '그냥 수다'), h('button', { class: 'txt', onclick: listen }, '귀로 복습')), canAsk() ? h('button', { class: 'need', onclick: ask }, h('span', {}, '이 말, 영어로 뭐라고 하지?'), ic('mic')) : null, canApp() ? h('button', { class: 'need getapp', onclick: appPage }, h('span', {}, '앱으로 받기'), h('small', {}, '바탕화면에 그림이 생겨요')) : null, noVoice())), nav());
  }
  // ───────── 귀로 복습: 뜻을 듣고, 속으로 또는 소리 내어 말해 보고, 영어를 듣는다. 손도 눈도 쓰지 않는다
  const KOR = /[가-힣]/, cardKo = c => c.src === 'fix' ? c.kr || (KOR.test(c.ko) ? c.ko : '') : c.ko;
  function tape() { // 복습할 때가 된 문장, 요즘 배운 문장, 모자라면 배운 과와 오늘 배울 과의 문장
    const L = [], seen = new Set(), add = (ko, en) => { ko = String(ko || '').replace(/\s*\([^)]*\)/g, ''); if (L.length < 12 && KOR.test(ko) && en && !seen.has(en)) { seen.add(en); L.push({ ko, en }); } }, live = S.cards.filter(c => !c.out);
    [...due(), ...live.filter(c => c.src !== 'fix' || c.kr).sort((a, b) => (a.d < b.d ? 1 : -1))].forEach(c => add(cardKo(c), c.en));
    if (L.length < 6) [next(), ...pool().filter(l => S.done[l.id])].forEach(l => lines(l).forEach(t => L.length < 6 && add(t.ko, t.en))); return L; }
  function listen() { leave(); dress(); scr = 'ear'; app.className = 'incall'; face && (face.eye = .5, face.setMood('smile'));
    const L = tape(); let i = 0, dead = false, hold = false, jump = 0, heard = 0, wakeLock = null; const me = radio = { off() { dead = true; wake(); try { wakeLock && wakeLock.release(); } catch (e) {} } };
    let wakes = []; const wake = () => { const w = wakes; wakes = []; w.forEach(f => f()); }, gap = ms => new Promise(ok => { const t = setTimeout(ok, ms); wakes.push(() => { clearTimeout(t); ok(); }); }), go = n => { jump = n; hold = false; pb(); PF.hush(); wake(); };
    try { navigator.wakeLock && navigator.wakeLock.request('screen').then(x => { if (dead) x.release(); else wakeLock = x; }, () => {}); } catch (e) {}
    const cap = h('div', { class: 'cap tape', 'aria-live': 'off' }), bar = h('div', { class: 'steps', 'aria-hidden': 'true' }, L.map(() => h('i'))), st = h('div', { class: 'stage' }, '귀로 복습'), play = h('button', { class: 'mic', onclick: () => { hold = !hold; pb(); if (hold) { PF.hush(); wake(); } else wake(); } }), pb = () => put(play, ic(hold ? 'play' : 'stop'), h('span', {}, hold ? '이어 듣기' : '잠깐 멈춤')); pb();
    show(h('main', { class: 'call' }, h('h1', { class: 'vh' }, '귀로 복습'), video(badge(), st, bar), h('div', { class: 'side' }, h('div', { class: 'panel' }, cap, h('p', { class: 'note' }, PF.canSpeak ? '화면을 켜 둔 채 이어폰으로 들어도 좋아요. 뜻을 듣고 먼저 말해 보세요.' : '여기서는 소리가 나지 않아 글자로 보여 줘요.')),
      h('div', { class: 'ctl' }, h('button', { class: 'rnd end x', 'aria-label': '귀로 복습 끝내기', onclick: home }, ic('x')), h('button', { class: 'rnd', 'aria-label': '앞 문장', onclick: () => go(-1) }, ic('back')), play, h('button', { class: 'rnd', 'aria-label': '다음 문장', onclick: () => go(1) }, ic('fwd'))))));
    const on = () => !dead && !jump, say = async (t, o) => { while (on()) { while (hold && on()) await gap(6e5); if (!on()) return; const ok = await speak(t, { ...o, alive: on }); if (!hold) return ok; } }, rest = async ms => { while (on()) { while (hold && on()) await gap(6e5); if (!on()) return; const t = Date.now(); await gap(ms); if (!hold) return; ms = Math.max(400, ms - (Date.now() - t)); } };
    (async () => { while (!dead) {
      const x = L[i]; jump = 0; [...bar.children].forEach((b, k) => { b.className = k < i ? 'd' : k === i ? 'n' : ''; });
      const en = h('p', { class: 'en', hidden: true }); cap.replaceChildren(h('p', { class: 'sub' }, `${i + 1} / ${L.length}`), h('p', { class: 'k' }, x.ko), en); face && face.look(false);
      await say(x.ko, { lang: 'ko', rate: .95 }); await rest(1400 + MATCH.toks(x.en).length * 420); // 스스로 떠올려 말할 틈
      if (on()) { en.hidden = false; en.replaceWith(spell(x.en)); } await say(x.en, { rate: Math.max(.7, rate() * .9) }); await rest(1000 + MATCH.toks(x.en).length * 380); await say(x.en); await rest(900);
      if (dead) return; if (!jump) heard++; const n = i + (jump || 1); if (n < L.length) { i = Math.max(0, n); continue; }
      if (radio === me) radio = null; me.off(); PF.hush(); S.taped = day(); save(); app.className = ''; const l = next(); // 한 바퀴를 다 들으면 멈춘다
      show(h('main', { class: 'scr home' }, video(badge()), h('div', { class: 'today stack' }, h('h1', {}, `${heard || L.length}문장을 귀로 복습했어요`), h('p', { class: 'sub' }, '이제 수업에서 직접 써 보면 입에 붙어요.'), h('button', { class: 'btn wide', onclick: () => start(l, 'quick') }, ic('phone'), '3분 수업에서 써 보기'), h('div', { class: 'two' }, h('button', { class: 'txt', onclick: listen }, '한 번 더 듣기'), h('button', { class: 'txt', onclick: home }, '마치기')))), nav()); return;
    } })().catch(e => { console.error('tape', e); if (!dead) home(); });
  }
  // ───────── 바로 물어보기: 살다가 필요한 말을 한국말로 물으면 바로 영어로. 물어본 말은 복습에 저절로 들어간다
  const canAsk = () => AI() && !kid();
  function ask() { leave(); scr = 'ask'; app.className = ''; let busy = 0, mic = false, turn = 0;
    const box = h('textarea', { id: 'need', class: 'area', rows: 2, maxlength: 300, placeholder: '예: 계산서 좀 나눠 주세요', 'aria-label': '영어로 하고 싶은 말, 또는 뜻이 궁금한 영어' }), st = h('p', { class: 'note', role: 'status' }), out = h('div', { class: 'stack' }), old = h('div', {});
    const recent = now => { const L = (S.asks || []).filter(m => m !== now); put(old, !L.length && !now ? h('div', { class: 'pick' }, ['화장실이 어디예요?', '조금만 깎아 주세요', '내일로 미뤄도 될까요?', '잘 못 알아들었어요'].map(t => h('button', { onclick: () => { box.value = t; box.dispatchEvent(new Event('input')); go.click(); } }, t))) : L.length ? [h('h2', { style: 'margin:6px 0 10px' }, '전에 물어본 말'), h('div', { class: 'list' }, L.map(m => h('button', { class: 'item', onclick: () => { card(m); PF.hush(); speak(m.en); main.scrollTop = 0; } }, h('span', { class: 'g' }, h('b', { class: 'en' }, m.en), h('small', {}, m.ko)), ic('vol'))))] : []); };
    const card = m => { const heard = h('p', { class: 'heard', hidden: true }), big = h('p', { class: 'en m' }, m.en); let on = 0;
      const again = r => { PF.hush(); speak(m.en, { rate: r }); }, tryIt = async e => { const b = e.currentTarget; if (on) return PF.stopListen(); on = 1; PF.hush(); b.textContent = '듣고 있어요'; heard.hidden = true; try { const a = await PF.listen({}); const x = MATCH.score(m.en, a); if (!big.isConnected) return; put(big, MATCH.words(m.en, x.hit).flatMap(w => [h('span', { class: w.ok ? '' : 'w no' }, w.w), ' '])); heard.hidden = false; put(heard, x.s > .9 ? '또렷하게 들렸어요. 바로 써도 되겠어요!' : '이렇게 들렸어요: ' + a[0]); } catch (z) { heard.hidden = false; heard.textContent = '잘 안 들렸어요. 한 번 더 눌러 주세요.'; } on = 0; b.textContent = '말해 보기'; };
      put(out, h('div', { class: 'ask' }, h('p', { class: 'lab' }, m.back ? '이런 뜻이에요' : '이렇게 말하면 돼요'), m.back ? h('p', { class: 'k' }, m.back) : null, m.back ? h('p', { class: 'sub', style: 'margin-top:8px' }, '이렇게 대답할 수 있어요') : null, big, h('p', { class: 'ko' }, m.ko), m.tip ? h('p', { class: 'sub', style: 'margin-top:4px' }, m.tip) : null, heard,
        h('div', { class: 'acts', style: 'margin-top:10px' }, PF.canSpeak ? [h('button', { onclick: () => again() }, '듣기'), h('button', { onclick: () => again(.72) }, '천천히')] : null, PF.canListen && !PF.micNew ? h('button', { onclick: tryIt }, '말해 보기') : null)),
        m.alt ? h('button', { class: 'item', onclick: () => { PF.hush(); speak(m.alt); } }, h('span', { class: 'g' }, h('small', {}, '더 정중하게'), h('b', { class: 'en' }, m.alt)), ic('vol')) : null, h('p', { class: 'note' }, '이 말은 내 문장에 넣어 두었어요. 며칠 뒤 수업에서 다시 만나요.')); };
    const go = h('button', { class: 'btn wide', disabled: true, onclick: async () => { const q = box.value.trim(); if (busy || q.length < 2) return; if (CRISIS.test(q)) { Call.prototype.care.call({ quiet() {} }); return; }
      const id = R.cur, rec = S, my = ++turn; busy = 1; if (mic) PF.cancelListen(); go.disabled = true; go.textContent = '영어로 바꾸고 있어요'; st.textContent = ''; let m = {};
      try { m = PROMPT.parseNow(await Promise.race([askAI('/how', { now: true, level: S.level, teen: band() === 'teen', ko: q }), wait(15000).then(() => { throw { code: 'slow' }; })])); } catch (e) { m = { no: e.code === 'limit' ? '오늘은 더 물어볼 수 없어요. 내일 다시 해 주세요.' : e.code === 'not_granted' ? 'AI를 허락해야 물어볼 수 있어요.' : '연결이 잠깐 끊겼어요. 다시 눌러 주세요.' }; }
      busy = 0; go.textContent = '영어로 물어보기'; go.disabled = box.value.trim().length < 2; if (R.cur !== id || S !== rec) return; if (!m.en) { if (box.isConnected) st.textContent = m.no || '이번엔 잘 안 됐어요. 조금 더 자세히 적어 주세요.'; return; }
      S.asks = [m, ...(S.asks || []).filter(x => x.en !== m.en)].slice(0, 20); Call.prototype.put.call(null, { ko: m.ko, en: m.en, src: 'ask' }); save(); if (!box.isConnected || my !== turn || call && !call.dead) return; box.value = ''; go.disabled = true; recent(m); card(m); speak(m.en); } }, '영어로 물어보기');
    const say = PF.canListen && PF.koListen !== false && !PF.micNew ? h('button', { class: 'hear', 'aria-label': '한국말로 말하기', onclick: async () => { if (busy) return; if (mic) return PF.stopListen(); mic = true; PF.hush(); st.textContent = '듣고 있어요. 한국말로 말해 주세요.'; try { const a = await PF.listen({ lang: 'ko', long: true, partial: t => { box.value = t; } }); box.value = a[0] || box.value; box.dispatchEvent(new Event('input')); st.textContent = ''; mic = false; if (box.isConnected) go.click(); } catch (e) { st.textContent = e && e.code === 'stopped' ? '' : '잘 못 들었어요. 글자로 적어도 돼요.'; } mic = false; } }, ic('mic')) : null;
    box.addEventListener('input', () => { if (!busy) go.disabled = box.value.trim().length < 2; }); box.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); go.click(); } }); recent();
    const main = h('main', { class: 'scr' }, h('div', { class: 'pad' }, backBtn(home), h('h1', {}, '이 말, 영어로?'), h('p', { class: 'sub', style: 'margin:4px 0 14px' }, '하고 싶은 말을 한국말로 알려 주세요. 받은 영어를 붙여 넣으면 뜻과 대답을 알려 줘요. 이름과 전화번호는 빼 주세요.'), h('div', { class: 'stack' }, h('div', { class: 'boxed' }, box, say), go, st, out, old)));
    show(main, nav()); if (!say) box.focus({ preventScroll: true });
  }
  // ───────── 내 상황으로 배우기: 필요한 상황을 말하면 수업 한 과를 만든다
  const backBtn = f => h('button', { class: 'backb', 'aria-label': '뒤로', onclick: () => f() }, ic('back'));
  const canOwn = () => band() === 'adult' && AI(), OWNEX = [['호텔 늦은 체크인', '호텔에 늦게 도착한다고 전화하기'], ['동료와 점심', '외국인 동료와 점심 먹으며 이야기하기'], ['학교 선생님 면담', '아이 학교 선생님과 면담하기'], ['병원 예약 변경', '병원에 전화해서 예약 시간 바꾸기']];
  function own() { if (locked()) return plan(own); leave();
    scr = 'path'; app.className = ''; PF.hush(); const L = S.own || []; let busy = false, mic = false;
    const box = h('textarea', { id: 'topic', class: 'area', rows: 2, maxlength: 200, placeholder: '어떤 상황에서 영어가 필요해요?', 'aria-label': '영어가 필요한 상황' }), st = h('p', { class: 'note', role: 'status' });
    const go = h('button', { class: 'btn wide', disabled: true, onclick: async () => {
      const topic = box.value.trim(); if (busy) return; if (topic.length < 4) { st.textContent = '상황을 한 문장으로 알려 주세요.'; box.focus(); return; }
      const id = R.cur, rec = S; busy = true; if (mic) PF.cancelListen(); go.disabled = true; go.textContent = '만들고 있어요'; st.textContent = '나에게 맞는 대화를 쓰고 있어요. 잠깐이면 돼요.'; let m;
      try { m = PROMPT.parseMake(await Promise.race([askAI('/make', { topic, level: S.level }), wait(45000).then(() => { throw { code: 'slow' }; })])); } catch (e) { m = { no: e.code === 'limit' ? '오늘은 더 만들 수 없어요. 내일 다시 만들어요.' : e.code === 'not_granted' ? 'AI를 허락해야 수업을 만들 수 있어요.' : '연결이 잠깐 끊겼어요. 다시 눌러 주세요.' }; }
      busy = false; if (m.lesson) { const l = { ...m.lesson, id: 'm' + Date.now().toString(36), lv: 0, sig: m.sig }; rec.own = [l, ...(rec.own || [])].slice(0, 12); if (R.cur !== id) { if (R.people[id]) { R.people[id].s = { ...R.people[id].s, own: rec.own }; save(); } return; } save(); if (box.isConnected && !(call && !call.dead)) ready(l); else toast(`'${l.title}' 수업을 만들었어요`); return; }
      go.disabled = false; go.textContent = '수업 만들기'; st.textContent = m.no || '이번엔 잘 안 만들어졌어요. 조금 더 자세히 적어 주세요.';
    } }, '수업 만들기');
    const say = PF.canListen && PF.koListen !== false ? h('button', { class: 'hear', 'aria-label': '한국말로 말하기', onclick: async () => { if (busy) return; if (mic) return PF.stopListen(); mic = true; st.textContent = '듣고 있어요. 한국말로 말해 주세요.'; try { const a = await PF.listen({ lang: 'ko', long: true, partial: t => { box.value = t; } }); box.value = a[0] || box.value; box.dispatchEvent(new Event('input')); st.textContent = ''; } catch (e) { st.textContent = e && e.code === 'stopped' ? '' : '잘 못 들었어요. 글자로 적어도 돼요.'; } mic = false; } }, ic('mic')) : null;
    box.addEventListener('input', () => { if (!busy) go.disabled = box.value.trim().length < 4; });
    show(h('main', { class: 'scr' }, h('div', { class: 'pad' }, backBtn(path), h('h1', {}, '내 상황으로 배우기'), h('p', { class: 'sub', style: 'margin:4px 0 14px' }, '필요한 상황을 한국말로 알려 주면, 딱 맞는 수업을 만들어요.'),
      h('div', { class: 'stack' }, h('div', { class: 'boxed' }, box, say), h('div', { class: 'pick' }, OWNEX.map(([a, t]) => h('button', { onclick: () => { box.value = t; st.textContent = ''; box.dispatchEvent(new Event('input')); } }, a))), go, st),
      L.length ? [h('h2', { style: 'margin:18px 0 10px' }, '내가 만든 수업'), h('div', { class: 'list' }, L.map(l => h('div', { class: 'item' + (S.done[l.id] ? ' done' : '') }, h('button', { class: 'g', style: 'text-align:left', onclick: () => ready(l) }, h('b', {}, l.title), h('small', {}, l.scene)), h('button', { class: 'rnd', style: 'border:0;background:none', 'aria-label': l.title + ' 지우기', onclick: () => { S.own = S.own.filter(x => x !== l); delete S.done[l.id]; delete S.prog[l.id]; save(); own(); } }, ic('x')))))] : null)), nav());
  }
  function ready(l) { leave(); // 시작 전에 무슨 말을 배울지 보여 준다
    scr = 'path'; app.className = ''; const mid = midway(l), B = window.BOARD && !kid() && BOARD[l.id];
    show(h('main', { class: 'scr' }, h('div', { class: 'pad' }, backBtn(l.lv ? path : own), h('p', { class: 'sub' }, l.lv ? `${l.lv}단계 ${LEVELS[l.lv].n} · ${l.id.split('-')[1]}과` : '내 상황으로 배우기'), h('h1', {}, l.title), h('p', { class: 'sub', style: 'margin:4px 0 14px' }, l.scene),
      B ? h('div', { class: 'note1' }, h('p', { class: 'bs' }, '핵심 문장'), h('div', { class: 'line' }, h('div', { class: 'bc' }, B.en.map((c, i) => h('span', { class: 'ck' }, h('b', { class: 'en' }, c), h('small', {}, B.ko[i])))), h('button', { class: 'hear', 'aria-label': '핵심 문장 듣기', onclick: () => { PF.hush(); speak(B.en.join(' ')); } }, ic('vol'))), h('p', { class: 'be' }, B.say)) : null,
      h('ul', { class: 'tell' }, lines(l).map((t, i) => h('li', {}, h('b', { class: 'en' }, t.en), h('small', {}, t.ko), B && B.tip[i] && !/Minsu/.test(l.turns[i].en) ? h('small', { class: 'nt' }, B.tip[i]) : null))),
      h('p', { class: 'note', style: 'margin:10px 0 12px' }, l.lv ? '칠판으로 배우고 따라 말한 뒤, ' + (AI() ? '이 상황으로 클레어와 자유롭게 이야기해요.' : '배운 말로 클레어와 대화해요.') : 'AI가 만든 수업이라 틀린 말이 있을 수 있어요.'),
      h('button', { class: 'btn wide', onclick: () => kid() && kstop() ? toast('오늘은 많이 놀았어요. 내일 또 만나요!') : start(l, 'full') }, ic('phone'), mid ? '이어서 수업하기' : '이 수업 시작하기'))), nav());
  }
  function nav() {
    if (kid()) return knav();
    const b = (id, i, t, f) => h('button', { 'aria-current': scr === id ? 'page' : null, onclick: f }, ic(i), t);
    return h('nav', {}, b('today', 'today', '오늘', home), b('path', 'path', '과정', () => { viewLv = S.level; path(); }), b('mine', 'book', '내 문장', mine), b('set', 'gear', '설정', settings));
  }
  function path() { leave(); const nx = next().id, A = aim(), tile = (l, i, lv) => h('button', { class: S.done[l.id] ? 'done' : l.id === nx ? 'nx' : '', onclick: () => ready(l) }, h('i', {}, S.done[l.id] ? ic('check') : lv ? `${l.lv}단계` : i + 1), h('span', {}, l.title));
    scr = 'path'; app.className = '';
    show(h('main', { class: 'scr' }, h('div', { class: 'pad' }, h('h1', {}, '과정'), h('p', { class: 'sub', style: 'margin-top:4px' }, kid() ? '세 단계로 나눠 배워요' : band() === 'adult' ? '다섯 단계, 단계마다 17번 수업해요' : '다섯 단계로 나눠 배워요'),
      canOwn() ? h('button', { class: 'item', style: 'margin-top:14px', onclick: own }, h('span', { class: 'num' }, '+'), h('span', { class: 'g' }, h('b', {}, '내 상황으로 배우기'), h('small', {}, '필요한 상황을 말하면 수업을 만들어요'))) : null,
      kid() || !Object.keys(S.days).length ? null : h('button', { class: 'item', style: `margin-top:${canOwn() ? 8 : 14}px`, onclick: change }, h('span', { class: 'num' }, ic('path')), h('span', { class: 'g' }, h('b', {}, '내 변화'), h('small', {}, '처음의 나와 지금의 나를 비교해 봐요'))),
      goals().length ? h('div', {}, h('p', { class: 'k aimh' }, '무엇부터 배울까요?'), h('div', { class: 'aims', role: 'group', 'aria-label': '무엇부터 배울까요?' }, [['', '차례대로'], ...goals().map(k => [k, GOAL[k][0]])].map(([k, t]) => h('button', { 'aria-pressed': String((A ? S.aim : '') === k), onclick: () => { S.aim = k; save(); path(); if (k) toast(`이제 ${t} 수업부터 나와요`); } }, t)))) : null,
      A ? [h('p', { class: 'sub', style: 'margin:12px 0 10px' }, `내 단계에 맞는 것부터 차례로 나와요. ${A.filter(l => S.done[l.id]).length} / ${A.length}`), h('div', { class: 'tiles course' }, A.map((l, i) => tile(l, i, 1)))] : [
      h('div', { class: 'lvs' }, (kid() ? [1, 2, 3] : [1, 2, 3, 4, 5]).map(i => h('button', { 'aria-pressed': String(i === viewLv), onclick: () => { viewLv = i; path(); } }, LEVELS[i].n))),
      h('div', { class: 'row', style: 'justify-content:space-between;margin-bottom:10px' }, h('p', { class: 'sub' }, LEVELS[viewLv].d), viewLv === S.level ? h('b', { style: 'font-size:14px;color:var(--main);flex:none' }, `${pool().filter(l => l.lv === viewLv && S.done[l.id]).length} / ${pool().filter(l => l.lv === viewLv).length}`) : h('button', { class: 'btn lite small', onclick: () => { S.level = viewLv; save(); path(); } }, '이 단계로 바꾸기')),
      h('div', { class: 'tiles course' }, pool().filter(l => l.lv === viewLv).map((l, i) => tile(l, i)))],
      kid() ? null : h('button', { class: 'btn line wide', style: 'margin-top:14px', onclick: () => start(null, 'check') }, '내 수준 다시 확인하기'))), nav());
  }
  const whenDue = c => { if (c.out) return '다 외웠어요'; if (c.shelf) return '들어 보기'; const n = -since(c.due); return n <= 0 ? '다음 수업에 복습' : n === 1 ? '내일 복습' : n + '일 뒤 복습'; };
  function mine() { leave();
    scr = 'mine'; app.className = '';
    const cs = S.cards.filter(c => !c.shelf && !c.out).sort((a, b) => a.due < b.due ? -1 : 1), old = S.cards.filter(c => c.shelf || c.out), M = S.marks;
    show(h('main', { class: 'scr' }, h('div', { class: 'pad' }, h('h1', {}, '내 문장'), h('p', { class: 'sub', style: 'margin:4px 0 14px' }, '누르면 들려줘요. 잊을 만할 때 수업에서 다시 나와요.'),
      M.length > 1 ? grown(M[0], M[M.length - 1]) : null,
      ((n) => n ? h('button', { class: 'ask storyb', onclick: story }, h('span', { class: 'k' }, '영어로 말한 나'), h('span', { class: 'sub' }, `수업에서 내 이야기를 한 문장 ${n}개. 이어서 들으면 자기소개가 돼요.`)) : null)(told().length),
      cs.length || old.length ? [h('button', { class: 'btn lite wide', style: 'margin-bottom:12px', onclick: listen }, ic('vol'), '귀로 복습하기'), h('div', { class: 'sents' }, cs.map(row)), old.length ? h('details', { style: 'margin-top:10px' }, h('summary', {}, `배운 문장 더 보기 ${old.length}개`), h('div', { class: 'sents' }, old.slice(-60).reverse().map(row))) : null]
        : h('div', { class: 'empty' }, '첫 수업을 마치면 여기에 문장이 생겨요.', h('div', { style: 'height:14px' }), h('button', { class: 'btn', style: 'margin:auto', onclick: () => start(next(), 'full') }, '첫 수업 시작하기')))), nav());
  }
  // 영어로 말한 나: 수업에서 물음에 답한 내 이야기. 틀린 곳은 고친 문장으로 보여 준다
  const told = () => Object.entries(S.my || {}).map(([k, v]) => { const [l, i] = k.split(':'), t = CHAT.of(l)[i]; return t && MATCH.toks(v).length > 2 && !/[가-힣]/.test(v) ? { k, t, en: (CHAT.fix(v, 1) || {}).better || neat(v) } : null; }).filter(Boolean);
  function story() { leave(); scr = 'mine'; app.className = ''; const T = told(); let run = 0; if (!T.length) return mine();
    const one = async (x, el) => { el.classList.add('now'); try { await speak(x.en); } finally { el.classList.remove('now'); } };
    const rows = T.map(x => { const el = h('div', { class: 'sent' }, h('button', { onclick: () => { run++; one(x, el); el.parentNode.querySelectorAll('.del').forEach(d => d.remove()); el.append(h('button', { class: 'del', onclick: () => { const v = S.my[x.k]; delete S.my[x.k]; save(); story(); toast('문장을 지웠어요', '되돌리기', () => { S.my[x.k] = v; save(); story(); }); } }, '지우기')); } }, h('small', {}, x.t.qk), h('b', { class: 'en' }, x.en))); return el; });
    show(h('main', { class: 'scr' }, h('div', { class: 'pad' }, backBtn(mine), h('h1', {}, '영어로 말한 나'), h('p', { class: 'sub', style: 'margin:4px 0 14px' }, '수업할 때마다 늘어나요. 다시 대답하면 새 문장으로 바뀌어요.'),
      T.length > 1 ? h('button', { class: 'btn lite wide', style: 'margin-bottom:12px', onclick: async () => { const me = ++run; for (const [i, x] of T.entries()) { if (me !== run || !rows[i].isConnected) return; rows[i].scrollIntoView({ block: 'center', behavior: 'smooth' }); await one(x, rows[i]); await wait(400); } } }, ic('vol'), '이어서 듣기') : null, h('div', { class: 'sents' }, rows))), nav()); }
  const row = c => { const e = h('div', { class: 'sent' }, h('button', { onclick: () => { speak(c.en); document.querySelectorAll('.sent .del').forEach(x => x.remove()); e.append(h('button', { class: 'del', onclick: () => { const i = S.cards.indexOf(c); S.cards.splice(i, 1); save(); mine(); toast('문장을 지웠어요', '되돌리기', () => { S.cards.splice(i, 0, c); save(); mine(); }); } }, '지우기')); } }, h('b', { class: 'en' }, c.en), h('small', {}, c.src === 'fix' ? c.kr || '내가 한 말: ' + c.ko : c.ko), h('small', { class: 'when' }, c.shelf ? ic('vol') : null, whenDue(c)))); return e; };;
  // 처음 한 소개와 지금 한 소개를 나란히
  // 권하는 물음은 사흘에 한 번만, 여러 번 지나치면 그만 묻는다
  const nag = (k, n) => { S.ask = S.ask || {}; const a = S.ask[k] || [0, '']; if (a[0] >= n || a[1] && a[1] > day(-3)) return a[1] === day(); S.ask[k] = [a[0] + 1, day()]; save(); return true; };
  // 교재에 있는 문장을 외워 말한 것인지
  const book = t => window.LESSONS.some(l => [...l.turns, ...((l.vary || {}).v || [])].some(x => x.en && MATCH.score(x.en, [t]).s >= .75));
  const neat = t => { t = CHAT.big(String(t).trim()).replace(/\bi\b/g, 'I'); return t && t[0].toUpperCase() + t.slice(1) + (/[.!?]$/.test(t) ? '' : '.'); };
  const nth = m => m.u || m.n, dg = (a, b) => Math.round((new Date(b.d) - new Date(a.d)) / 864e5) || nth(b) - nth(a); // 실제로 며칠째에 남긴 말인지
  const grown = (a, b) => h('div', {}, h('h2', { style: 'margin-bottom:8px' }, b.w > a.w ? `${dg(a, b) < 2 ? '하루' : dg(a, b) + '일'} 사이 내 말이 이만큼 늘었어요` : '처음의 나와 지금의 나'), h('div', { class: 'grown' }, [[a, nth(a) > 1 ? `${nth(a)}일째` : '첫날'], [b, `${nth(b)}일째`]].map(([m, t]) => h('div', {}, h('small', {}, t), h('b', {}, m.w, h('small', {}, '단어')), h('p', { class: 'en' }, neat(m.t))))));
  // ───────── 설정
  const pick = (label, k, os) => h('div', { class: 'set' }, h('span', {}, label), h('select', { 'aria-label': label, onchange: e => { S.set[k] = os[e.target.selectedIndex][0]; save(); } }, os.map(([v, t]) => h('option', { selected: S.set[k] === v ? '' : null }, t))));
  const sw = (label, on, f) => h('div', { class: 'set', onclick: e => { if (!e.target.closest('.sw')) e.currentTarget.querySelector('.sw').click(); } }, h('span', {}, label), h('button', { class: 'sw', role: 'switch', 'aria-checked': String(!!on), 'aria-label': label, onclick: e => { const v = e.currentTarget.getAttribute('aria-checked') !== 'true'; e.currentTarget.setAttribute('aria-checked', String(v)); f(v); } }));
  let devN = 0;
  function settings() { leave(); dress();
    scr = 'set'; app.className = '';
    const pad = n => String(n).padStart(2, '0');
    show(h('main', { class: 'scr' }, h('div', { class: 'pad' }, h('h1', { style: 'margin-bottom:8px', onclick: () => { if (++devN === 7) settings(); } }, '설정'),
      h('div', { class: 'set' }, h('span', {}, `쓰는 사람: ${me().pic} ${S.nk || S.name || BAND[band()]}`), h('button', { class: 'btn lite small', onclick: people }, Object.keys(R.people).length < 2 ? '가족 추가' : '바꾸기')),
      TU.length > 1 ? h('div', { class: 'set' }, h('span', {}, '선생님: 클레어'), h('button', { class: 'btn lite small', onclick: () => tutors(settings, () => { save(); settings(); }) }, '바꾸기')) : null,
      h('div', { class: 'set' }, h('span', {}, '클레어가 부르는 이름'), h('button', { class: 'btn lite small', onclick: () => nameBox(() => settings()) }, S.nk || S.name || '정하기')),
      PF.setReminder ? [sw('매일 전화 받기', S.set.remind, v => { S.set.remind = v; save(); PF.setReminder(v ? S.set.hour : -1, S.set.min); settings(); }), !S.set.remind ? null : h('div', { class: 'set' }, h('label', { for: 'time' }, '전화 오는 시간'), h('input', { id: 'time', type: 'time', value: pad(S.set.hour) + ':' + pad(S.set.min), onchange: e => { const [a, b] = e.target.value.split(':').map(Number); if (isNaN(a)) return; S.set.hour = a; S.set.min = b; save(); if (S.set.remind) PF.setReminder(a, b); } })), S.set.remind && !PF.notiOK() ? h('div', { class: 'set' }, h('span', { class: 'note' }, '알림이 꺼져 있어 전화가 오지 않아요'), h('button', { class: 'btn lite small', onclick: () => PF.openSettings() }, '알림 켜기')) : null] : null,
      sells() && !kid() ? h('div', { class: 'set' }, h('span', {}, '이용권: ' + (PF.plan.paid ? '이용 중' : locked() ? '하루 3분 무료' : `무료 통화 ${TRY - (R.tr || 0)}번 남음`)), h('button', { class: 'btn lite small', onclick: () => PF.plan.paid ? PF.manage() : plan(settings) }, PF.plan.paid ? '관리하기' : '보기')) : null,
      sw('글자 크게 보기', S.set.big, v => { S.set.big = v; save(); size(); }),
      h('div', { class: 'set' }, h('label', { for: 'rate' }, '클레어 말 속도'), h('select', { id: 'rate', onchange: e => { S.set.rate = +e.target.value; save(); speak('This is how fast I will speak.'); } }, [[0, '알아서 맞추기'], [.75, '천천히'], [.9, '조금 천천히'], [1, '보통'], [1.15, '빠르게']].map(([v, t]) => h('option', { value: v, selected: S.set.rate === v }, t)))),
      PF.voices.length > 1 ? h('div', { class: 'set' }, h('label', { for: 'voice' }, '클레어 목소리'), h('select', { id: 'voice', onchange: e => { S.set.voice = e.target.value; save(); speak('Hi, I\'m Claire. Nice to see you.'); } }, PF.voices.map(v => h('option', { value: v.id, selected: S.set.voice === v.id }, v.n)))) : null,
      pick('한국어 자막', 'ko', [['auto', '알아서 맞추기'], [true, '항상 보기'], [false, '누를 때만']]),
      pick('영어 자막', 'cap', [['auto', '알아서 맞추기'], ['now', '바로 보기'], ['after', '다 듣고 보기']]),
      PF.policy && PF.canAI ? sw('AI와 자유 대화하기', !S.set.noai, v => { S.set.noai = !v; save(); remind(); }) : null,
      window.LIVE && LIVE.on() && LIVE.can && band() === 'adult' ? liveSet() : null,
      h('button', { class: 'txt', style: 'padding:0;margin-top:8px', onclick: () => why(settings, 1) }, '이 앱으로 영어가 어떻게 느나요'),
      h('details', { style: 'margin-top:8px' }, h('summary', {}, 'AI 선생님에 대해'), h('p', {}, '클레어는 AI 선생님이에요. 얼굴은 AI로 만든 가상 인물이고, 실제로 있는 사람이 아니에요. 목소리도 기계가 만들어요.'), h('p', {}, 'AI는 틀릴 수 있어요. 이상한 말을 하면 자유 대화 화면의 깃발을 눌러 알려 주세요.')),
      h('details', {}, h('summary', {}, '내 정보는 어떻게 쓰이나요'), ...(window.PRIVACY || [
        '카메라 화면은 내 화면에만 보이고, 저장하거나 보내지 않아요.',
        '말소리는 브라우저의 음성 인식(크롬은 구글)이 글자로 바꾸고, 그 글자와 적어 넣은 글은 자유 대화, 문장 확인, 물어보기를 할 때만 AI에게 전해져요.',
        '배운 문장과 기록은 내 계정의 이 앱 안에만 저장돼요. 아래에서 언제든 모두 지울 수 있어요.']).map(t => h('p', {}, t)), PF.policy ? h('button', { class: 'txt', style: 'padding:0', onclick: policy }, '개인정보 처리방침 전체 보기') : null),
      PF.server && devN > 6 ? h('details', {}, h('summary', {}, '개발자 설정'), h('p', {}, 'AI 자유 대화를 켜려면 서버 주소가 필요해요.'), h('input', { id: 'srv', type: 'url', placeholder: 'https://', value: PF.server(), style: 'width:100%;height:46px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);padding:0 12px;margin-top:8px', onchange: e => { const v = e.target.value.trim(); if (!v || /^https:\/\/[^\s]+$/.test(v)) { PF.server(v.replace(/\/+$/, '')); toast(v ? '저장했어요' : '지웠어요'); } else toast('https:// 로 시작하는 주소를 넣어 주세요'); } })) : null,
      h('button', { class: 'txt red', style: 'margin-top:12px;width:100%', onclick: wipe }, '내 기록 모두 지우기'))), nav());
  }
  function sheet(...k) { const s = h('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true', onclick: e => { if (e.target === s) { s.remove(); s.back && s.back(); } } }, h('div', { class: 'stack' }, ...k)); { const t = s.querySelector('h2'); if (t) s.setAttribute('aria-label', t.textContent); } app.append(s); { const M = [...app.querySelectorAll('main,nav')], rm = s.remove.bind(s); M.forEach(m => { m.inert = true; }); s.remove = () => { rm(); if (!app.querySelector('.sheet')) M.forEach(m => { m.inert = false; }); }; } // 창이 떠 있는 동안 뒤 화면은 눌리지도 읽히지도 않는다
    const b = s.querySelector('button'); b && b.focus({ preventScroll: true }); return s; }
  function micOff() { if (document.querySelector('.sheet')) return; const s = sheet(h('h2', {}, '마이크가 꺼져 있어요'), h('p', { class: 'sub' }, PF.openApp ? (micOff.n ? '켜면 목소리로 대화할 수 있어요. 권한에서 마이크를 허용해 주세요.' : '켜면 목소리로 대화할 수 있어요. 다시 물으면 ‘허용’을 눌러 주세요.') : window.SITE ? '켜면 선생님이 내 말을 듣고 대답해요. 이렇게 한 번만 해 주세요.' : '주소창 왼쪽의 아이콘을 눌러 마이크를 허용한 뒤 다시 켜 주세요.'), window.SITE ? h('ol', { class: 'howmic' }, (/iPhone|iPad|Mac/.test(navigator.userAgent) ? ['주소창 왼쪽의 작은 아이콘을 눌러요', '웹 사이트 설정에서 마이크를 ‘허용’으로 바꿔요', '여기로 돌아와 아래 단추를 눌러요'] : ['화면 맨 위 주소 왼쪽의 작은 아이콘을 눌러요', '‘권한’에서 마이크를 켜요', '여기로 돌아와 아래 단추를 눌러요']).map(x => h('li', {}, x))) : null, !PF.openApp && PF.retryMic ? h('button', { class: 'btn wide', onclick: () => { s.remove(); PF.retryMic(); if (call && !call.dead && call.res) call.micAgain(); } }, '마이크 다시 켜기') : null, PF.openApp ? h('button', { class: 'btn wide', onclick: () => { s.remove(); if (!micOff.n && call && !call.dead && call.res) { micOff.n = 1; call.typing = false; call.controls(true); call.openMic(); } else PF.openApp(); } }, '마이크 켜기') : null, h('button', { class: 'btn lite wide', onclick: () => { s.remove(); const i = $('#say'); i && i.focus(); } }, '글자로 할게요')); }
  function policy() { sheet(h('h2', {}, '개인정보 처리방침'), h('div', { class: 'pol' }, POLICY.parts.map(([t, L]) => [h('h3', {}, t), L.map(x => h('p', {}, POLICY.text(x)))])), h('button', { class: 'btn lite wide', onclick: e => e.currentTarget.closest('.sheet').remove() }, '닫기')); }
  function wipe() { const s = sheet(h('h2', {}, '정말 모두 지울까요?'), h('p', { class: 'sub' }, `배운 문장 ${S.cards.length}개와 수업 기록, 남긴 목소리가 사라지고, 되돌릴 수 없어요.`), h('button', { class: 'btn wide', style: 'background:var(--end);color:#fff', onclick: async () => { if (window.ALBUM) await ALBUM.clear(R.cur).catch(() => {}); const ids = Object.keys(R.people).filter(i => i !== R.cur); if (!ids.length) { await PF.wipe(); R = { v: 2, cur: 'p1', people: { p1: { band: 'adult', pic: '🙂', s: null } } }; S = fresh(); intro(); return; } R.gone = [...(R.gone || []), R.cur]; delete R.people[R.cur]; to(ids[0]); } }, '모두 지우기'), h('button', { class: 'btn lite wide', onclick: () => s.remove() }, '그대로 두기')); }
  function toast(t, act, f) { document.querySelectorAll('.toast').forEach(x => x.remove()); const e = h('div', { role: 'status', class: 'toast' }, t, act ? h('button', { onclick: () => { e.remove(); f(); } }, act) : null); app.append(e); setTimeout(() => e.remove(), act ? 5000 : 2400); }

  // 인사말은 때와 상황에 맞추고, 같은 말을 이어서 하지 않는다
  const rot = (k, L) => { S.rot = S.rot || {}; const i = S.rot[k] = ((S.rot[k] === undefined ? -1 : S.rot[k]) + 1) % L.length; return L[i]; };
  // 단계를 여는 말. 첫날은 설명을 겸하고, 그 뒤로는 돌아가며 짧고 다르게 말한다
  const LEAD = {
    klass: [['Let\'s start class.', '자, 수업 시작할게요.'], ['Class is starting. Are you ready?', '수업 시작해요. 준비됐나요?'], ['Good to see you in class again.', '수업에서 또 만나 반가워요.']],
    board: [['Look at the board.', '칠판을 보세요.'], ['Here is today\'s key sentence.', '오늘의 핵심 문장이에요.']],
    story: [['Now it\'s story time. I need your help!', '이제 이야기 시간이에요. 도움이 필요해요!'], ['Time for our story. Are you ready?', '우리 이야기 시간이에요. 준비됐나요?'], ['Let\'s go back to our story.', '우리 이야기로 돌아가 봐요.']],
    quiz: [['Quick quiz! Let\'s see what you remember.', '확인 문제예요! 얼마나 기억하는지 볼까요?'], ['Time for a little quiz.', '짧은 확인 문제를 풀어 봐요.']],
    hw: [['Let\'s check your homework first.', '먼저 숙제부터 볼까요?'], ['Did you do your homework? Let\'s see.', '숙제 해 봤어요? 같이 봐요.']],
    real: [['Now it\'s your turn. Let\'s really talk!', '이제 진짜로 이야기해 봐요!'], ['No script now. Just you and me.', '이제 대본 없이 우리 둘이 이야기해요.'], ['Okay, let\'s use it for real.', '좋아요, 이제 진짜로 써 봐요.']],
    warm: [['Let\'s warm up. Can you say these in English?', '몸풀기예요. 영어로 말해 볼까요?'], ['Quick warm-up first.', '가볍게 몸부터 풀어요.'], ['Do you still remember these?', '이 말들, 아직 기억나요?'], ['Let\'s bring back some old ones.', '배운 말을 다시 꺼내 봐요.'], ['First, let\'s see what you remember.', '먼저 얼마나 기억나는지 볼까요?'], ['Easy start. You know these.', '쉽게 시작해요. 다 아는 말이에요.'], ['Let\'s say hello to some old friends.', '배웠던 말들과 다시 인사해요.']],
    too: [['Can you remember this too?', '이 말도 기억나나요?'], ['How about this one?', '이 말은 어때요?'], ['One more from before.', '전에 배운 말도 해 봐요.']],
    long: [['Tell me a little more this time. Take your time.', '이번엔 조금 길게 말해 봐요. 틀려도 괜찮아요.'], ['Tell me a longer story. No rush.', '조금 길게 이야기해 주세요. 천천히요.'], ['I\'ll just listen. Go ahead.', '저는 듣기만 할게요. 편하게 말해요.']],
    more: [['Nice! Tell me again, and add this.', '좋아요! 이 말을 더해서 한 번 더 말해 봐요.'], ['I like it. Now add this and tell me again.', '좋은 이야기예요. 이 말을 넣어 다시 말해 봐요.'], ['Good! Try this line too, one more time.', '좋아요! 이 말도 넣어서 한 번 더 해 봐요.']],
    two: [['Now the whole talk again. No script this time.', '이번엔 영어를 안 보고 처음부터 이어서 말해 봐요.'], ['Same talk, from the top. You can do it.', '같은 대화를 처음부터 해 봐요. 할 수 있어요.'], ['Now let\'s do it for real.', '이제 진짜처럼 이어서 해 봐요.'], ['Okay, let\'s run the whole scene.', '자, 이 장면을 통째로 해 봐요.'], ['You know the lines now. Let\'s talk.', '이제 다 아는 말이에요. 대화해 봐요.'], ['One more time, just you and me.', '한 번 더, 둘이서 이야기하듯이요.']],
    vary: [['Good! Same pattern, new words.', '좋아요! 같은 문장에서 낱말만 바꿔 말해 봐요.'], ['Now let\'s play with that sentence.', '이제 그 문장을 이리저리 바꿔 봐요.'], ['Nice. Let\'s change a few words.', '좋아요. 낱말을 몇 개 바꿔 볼까요?'], ['You\'ve got the pattern. Let\'s use it.', '문장은 익혔어요. 이제 바꿔 써 봐요.'], ['One sentence, many uses. Watch this.', '한 문장으로 여러 말을 해 봐요.'], ['Let\'s make it do more work.', '이 문장을 더 써먹어 봐요.']],
    mine: [['Now make it about you.', '이제 내 이야기로 바꿔 말해 볼까요?'], ['How about you? Tell me your story.', '어때요? 내 이야기도 들려주세요.'], ['Your turn. Make it true for you.', '이번엔 내 차례예요. 나에게 맞게 바꿔 말해 봐요.'], ['I\'m curious. What would you say?', '궁금해요. 나라면 뭐라고 할까요?']],
    back: [['Remember this one? The situation is new.', '이 장면 기억나요? 이번엔 상황이 달라요.'], ['We did this before. Let\'s see how far you can go.', '전에 해 본 장면이에요. 어디까지 되는지 볼까요?'], ['Same place, new problem. Ready?', '아는 장면, 새로운 상황이에요. 준비됐죠?']],
    tale: [['Tell me that story again. I want to hear it.', '전에 들려준 이야기, 한 번 더 듣고 싶어요.'], ['You told me this before. Tell me again, more smoothly.', '전에 해 준 이야기예요. 이번엔 더 술술 말해 봐요.']],
    talk: [['Now, let\'s just talk. I\'ll help you.', '이제 자유롭게 이야기해요. 제가 도와줄게요.'], ['Okay, no script now. Let\'s chat.', '이제 대본 없이 이야기해 봐요.'], ['This is my favorite part. Let\'s talk.', '제가 제일 좋아하는 시간이에요. 이야기해요.'], ['Ready? Let\'s use what you learned.', '준비됐죠? 배운 말을 써 봐요.']],
    open: [['Now I want to hear about you.', '이제 내 이야기를 들려주세요. 한 단어만 말해도 괜찮아요.'], ['Okay, your story now. I\'m listening.', '이제 내 이야기 차례예요. 듣고 있을게요.'], ['No script now. Just you and me.', '이제 대본 없이 이야기해요. 편하게 답해 주세요.'], ['Let\'s talk about you for a minute.', '잠깐 내 이야기를 나눠 봐요.']],
    mend: [['Let\'s fix a few sentences together.', '몇 문장만 같이 고쳐 봐요.'], ['You were so close on these. Let\'s try again.', '거의 다 맞았던 말이에요. 다시 해 봐요.'], ['Let\'s make these sound even better.', '이 말들을 더 자연스럽게 해 봐요.']],
    one: [['Great story! Just one small fix.', '좋은 이야기였어요! 한 군데만 고쳐 볼게요.'], ['I loved that. Let me fix one little thing.', '재미있었어요. 딱 하나만 고쳐 볼까요?']],
    move: [['Now quick reactions. Don\'t translate, just jump in.', '이제 바로 받아쳐 봐요. 번역하지 말고요.'], ['Real talk is fast. Let\'s practice that.', '진짜 대화는 빨라요. 그 연습을 해 봐요.'], ['I\'ll say something. You jump right in.', '제가 한마디 하면 바로 받아 주세요.']],
    ear: [['Now listen to how people really talk.', '이번엔 사람들이 실제로 말하는 속도로 들어 봐요.'], ['Ears ready? This one is fast.', '귀 준비됐나요? 이번엔 빨라요.'], ['Let\'s listen to some real-speed English.', '진짜 속도의 영어를 들어 봐요.'], ['Don\'t worry if it\'s fast. Catch what you can.', '빨라도 괜찮아요. 들리는 만큼만 잡아 봐요.']],
    snd: [['Quick ear check. Which word do you hear?', '귀 풀기예요. 둘 중 어느 말로 들리나요?'], ['These two sound close. Listen carefully.', '비슷하게 들리는 두 소리예요. 잘 들어 봐요.'], ['Let\'s train your ears for a minute.', '1분만 귀를 훈련해 봐요.']],
    swift: [['Good point! Same thing, less time. Go!', '좋은 이야기예요! 같은 이야기를 더 짧은 시간에 해 봐요.'], ['Now tell it again, but faster.', '이제 한 번 더, 조금 더 빠르게요.'], ['One more time. Keep it moving!', '한 번 더, 멈추지 말고 이어 가 봐요.']],
    up: [['Good point! Let me polish one line. Then say it all again, a bit faster.', '좋은 이야기예요! 한 문장만 더 좋게 다듬어 볼게요. 그다음 조금 더 빠르게 다시 말해 봐요.'], ['Nice. One small upgrade, then once more, a bit faster.', '좋아요. 하나만 더 자연스럽게 바꾸고, 조금 더 빠르게 한 번 더요.']],
    again: [['Nice! Now tell me the same story again, a little more smoothly.', '좋아요! 같은 이야기를 한 번 더, 조금 더 술술 말해 봐요.'], ['I like that. Say it once more, a bit faster.', '좋은 이야기예요. 조금 더 빠르게 한 번 더 말해 봐요.']],
    last: [['Last one. Listen and answer me. Ready?', '마지막이에요. 제 말을 듣고 대답해 보세요. 준비됐죠?'], ['Almost done. Just listen and answer.', '거의 다 왔어요. 듣고 대답만 하면 돼요.'], ['Let\'s finish strong. Listen to me.', '마무리도 멋지게 해 봐요. 잘 들어 보세요.'], ['One last thing. Use your ears.', '하나만 더요. 귀로 듣고 해 봐요.'], ['Last part! I talk, you answer.', '마지막이에요! 제가 말하면 대답해 주세요.']]
  };
  const fill = (f, x) => { const m = f.split('___').length === 2 && x.en.match(new RegExp('^' + f.split('___').map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(.+)') + '$')); return m ? m[1] : x.w; }; // 1단계는 배우지 않은 낱말을 혼자 떠올리게 하지 않는다
  const CUT = { '2-1': '저녁 7시, 식당에 도착했어요', '4-13': '정비사가 차를 살펴봤어요' };
  // 길게 말하기 이야깃거리. 쉬운 단계는 문장 틀을 따라 순서대로, 높은 단계는 내 생각까지
  const STORY = [['어제 한 일을 순서대로 말해 보세요', 'First, I ___. Then, I ___.'], ['지난 주말 이야기를 해 보세요', 'Last weekend, I ___. It was ___.'], ['내가 좋아하는 곳을 소개해 보세요', 'I like ___. I go there with ___.'], ['친한 사람 한 명을 소개해 보세요', 'My friend is ___. We ___ together.'], ['요즘 자주 먹는 음식을 말해 보세요', 'I often eat ___ because ___.'], ['이번 주에 할 일을 말해 보세요', 'I\'m going to ___. I want to ___.'], ['우리 동네를 소개해 보세요', 'There is ___ near my home. I like ___.'], ['나의 아침을 순서대로 말해 보세요', 'I get up at ___. Then, I ___.'], ['요즘 재미있게 하는 일을 말해 보세요', 'These days, I ___. It\'s fun because ___.'], ['가 보고 싶은 곳을 말해 보세요', 'I want to go to ___. I want to ___ there.']],
    TALE = ['언제 · 어디서 → 무슨 일 → 어떻게 됐나 → 지금 생각', 'So, this was ___. / All of a sudden, ___. / In the end, ___.'], VIEW = ['내 생각 → 까닭 → 반대쪽 → 정리', 'I\'d say ___. / The main reason is ___. / I get why some people ___, but ___.'],
    STORY3 = [['오늘 배운 상황을 내가 겪은 일처럼 들려주세요', TALE], ['재택근무와 출근 중 하나를 골라 설득해 보세요', VIEW], ['기억에 남는 여행 이야기를 해 보세요', TALE], ['여행은 혼자가 좋은지 함께가 좋은지 말해 보세요', VIEW], ['실수했다가 배운 일을 이야기해 보세요', TALE], ['사람들이 돈을 너무 많이 쓰는 곳에 대해 말해 보세요', VIEW], ['최근에 마음이 바뀐 일을 이야기해 보세요', TALE], ['친구에게 늘 솔직한 게 좋은지 말해 보세요', VIEW], ['최근에 본 영화나 영상을 친구에게 권해 보세요', TALE], ['학교에서 꼭 배워야 할 것 하나를 말해 보세요', VIEW], ['누군가에게 도움받은 이야기를 해 보세요', TALE], ['내가 바꾸고 싶은 규칙 하나를 말해 보세요', VIEW], ['뜻대로 안 됐던 하루를 이야기해 보세요', TALE], ['요즘 고민하는 선택과 그 까닭을 말해 보세요', VIEW]];
  const TEEN3 = [['오늘 배운 상황을 내가 겪은 일처럼 들려주세요', TALE], ['교복을 입는 게 좋은지 말해 보세요', VIEW], ['기억에 남는 학교 행사 이야기를 해 보세요', TALE], ['학교에서 휴대폰을 써도 되는지 말해 보세요', VIEW], ['되고 싶은 사람과 그 까닭을 말해 보세요', VIEW], ['친구와 다퉜다가 풀린 이야기를 해 보세요', TALE], ['숙제가 꼭 필요한지 말해 보세요', VIEW], ['가장 떨렸던 순간을 이야기해 보세요', TALE], ['시험 말고 실력을 보는 좋은 방법을 말해 보세요', VIEW], ['최근에 본 영화나 영상을 친구에게 권해 보세요', TALE], ['공부는 혼자가 좋은지 함께가 좋은지 말해 보세요', VIEW], ['누군가에게 도움받은 이야기를 해 보세요', TALE]];
  const BYE = [['Great job today. See you soon!', '오늘 정말 잘했어요. 또 만나요!'], ['That was fun! Talk to you tomorrow.', '즐거웠어요! 내일 또 이야기해요.'], ['You spoke a lot today. I\'m proud of you!', '오늘 정말 많이 말했어요. 멋져요!'], ['Thanks for the nice chat. Take care!', '이야기 즐거웠어요. 잘 지내요!'], ['Well done! Have a great rest of your day.', '잘했어요! 남은 하루도 잘 보내세요.'], ['Nice work! Your English got a little better today.', '잘했어요! 오늘 영어가 조금 더 늘었어요.'], ['I liked talking with you. Bye for now!', '이야기해서 좋았어요. 다음에 또 봐요!'], ['That\'s it for today. You did really well.', '오늘은 여기까지예요. 정말 잘했어요.'], ['Good job! Try one of these sentences today.', '잘했어요! 오늘 한 문장만 써 보세요.']];
  // 첫인사. 그날에 맞는 말(오랜만, 이어 온 날, 요일)을 먼저 고르고, 요즘 한 인사는 다시 하지 않는다
  function hello() { const D = new Date(), t = D.getHours(), w = D.getDay(), n = S.name ? `, ${S.name}` : '', g = gapDays(), run = streak(), last = (S.days[Object.keys(S.days).sort().pop()] || {}).s || 0, now = t < 5 || t >= 21 ? 'n' : t < 11 ? 'm' : t < 17 ? 'd' : 'e', L = [];
    const add = (k, e, o) => L.push([k, e, o]);
    if (g > 2) { add('b1', `Welcome back${n}! Let's start small.`, '다시 만나 반가워요! 가볍게 시작해요.'); add('b2', `It's good to see you again${n}! No rush today.`, '다시 보니 좋아요! 오늘은 천천히 해요.'); add('b3', `You're back${n}! That's the hard part.`, '다시 왔네요! 제일 어려운 걸 해냈어요.'); }
    else {
      if (run > 1 && run % 5 === 0) add('r5' + run, `${run} days of English${n}! That's amazing.`, `영어 한 지 ${run}일째예요! 정말 대단해요.`);
      if (run > 2) { add('r1', `You keep coming back${n}. I love that!`, '꾸준히 와 줘서 정말 좋아요!'); add('r2', `Day by day${n}, your English is growing.`, '하루하루 영어가 늘고 있어요.'); }
      if (last > 25) add('y1', `You talked a lot last time${n}! Ready for more?`, '지난번에 정말 많이 말했어요! 더 해 볼까요?');
      if (w === 1) add('w1', `Happy Monday${n}! Let's start the week with a chat.`, '월요일이에요! 이야기로 한 주를 열어요.');
      if (w === 3) add('w3', `It's Wednesday${n}! We're halfway there.`, '수요일이에요! 벌써 반이나 왔어요.');
      if (w === 5) add('w5', `It's Friday${n}! Let's talk a little before the weekend.`, '금요일이에요! 주말 전에 잠깐 이야기해요.');
      if (w === 6) add('w6', `Happy Saturday${n}! Thanks for calling me.`, '즐거운 토요일이에요! 전화해 줘서 고마워요.');
      if (w === 0) add('w0', `Happy Sunday${n}! Let's take it easy.`, '즐거운 일요일이에요! 편하게 해요.');
      ({ n: [['n1', `Hi${n}! It's late, so let's keep it easy.`, '안녕하세요! 늦었으니 편하게 해요.'], ['n2', `Good evening${n}! Let's have a relaxed chat.`, '좋은 저녁이에요! 느긋하게 이야기해요.'], ['n3', `Hi${n}! A little English before bed?`, '안녕하세요! 자기 전에 영어 조금 할까요?'], ['n4', `Hi${n}! I hope you had a good day.`, '안녕하세요! 좋은 하루였길 바라요.']],
        m: [['m1', `Good morning${n}! Let's have a quick chat.`, '좋은 아침이에요! 가볍게 이야기해요.'], ['m2', `Morning${n}! Let's wake up our English.`, '좋은 아침! 영어도 깨워 봐요.'], ['m3', `Good morning${n}! You're up early.`, '좋은 아침이에요! 일찍 일어났네요.'], ['m4', `Good morning${n}! Let's start the day together.`, '좋은 아침이에요! 하루를 같이 시작해요.'], ['m5', `Hi${n}! A little English with your morning?`, '안녕하세요! 아침에 영어 조금 어때요?']],
        d: [['d1', `Hi${n}! Good to see you again.`, '안녕하세요! 다시 만나서 좋아요.'], ['d2', `Hi${n}! I was looking forward to our chat.`, '안녕하세요! 이야기하고 싶어서 기다렸어요.'], ['d3', `Hi${n}! Let's talk.`, '안녕하세요! 이야기해 봐요.'], ['d4', `Hi${n}! Time for a little break?`, '안녕하세요! 잠깐 쉬어 갈까요?'], ['d5', `Hi${n}! You picked a good time to call.`, '안녕하세요! 딱 좋은 때 전화했어요.']],
        e: [['e1', `Hi${n}! Good to see you this evening.`, '안녕하세요! 저녁에 만나니 좋아요.'], ['e2', `Hi${n}! Let's end the day with a chat.`, '안녕하세요! 이야기로 하루를 마무리해요.'], ['d2', `Hi${n}! I was looking forward to our chat.`, '안녕하세요! 이야기하고 싶어서 기다렸어요.'], ['e3', `Hi${n}! You made it. Let's talk.`, '안녕하세요! 와 줬네요. 이야기해요.'], ['e4', `Good evening${n}! Ready when you are.`, '좋은 저녁이에요! 준비되면 시작해요.']] })[now].forEach(x => { if (x[0] !== 'm3' || t < 7) add(...x); });
    }
    const used = S.his = S.his || [], age = k => { const i = used.lastIndexOf(k); return i < 0 ? 99 : used.length - i; }; // 가장 오래전에 한 인사부터. 처음 하는 인사끼리는 위에 적은 순서
    const x = L.map((v, i) => [age(v[0]), -i, v]).sort((a, b) => b[0] - a[0] || b[1] - a[1])[0][2]; used.push(x[0]); if (used.length > 24) used.shift(); return [n && !/^Hi,/.test(x[1]) ? `Hi${n}! ` + x[1].replace(n, '') : x[1], x[2]]; } // 이름은 “Hi, 민수!”로 부른다. 그 말만 이름까지 녹음해 두었다
  // ───────── 처음 열 때
  // 얼굴이 화면을 가득 채우고, 아래에 전화 받기 단추만 둔다
  function hero(sub, title, note, on, ...more) { const go = S.on ? '전화 받기' : '시작하기';
    leave(); app.className = 'full'; face && (face.eye = more.length ? .36 : .42, face.setMood('smile')); setTimeout(() => $('.hero') && face && face.nod(.6), 1200);
    show(h('main', { class: 'scr hero' }, video(), h('div', { class: 'shade' }), h('div', { class: 'say1' }, h('p', { class: 'sub' }, sub), h('h1', {}, title), note ? h('p', { class: 'note' }, note) : null,
      h('button', { class: 'pick1', onclick: on }, h('i', {}, ic('phone')), go), more.length ? h('div', { class: 'two' }, more) : null)));
  }
  const HI = 'Hi! I\'m Claire. It\'s so good to see you.';
  // 누르면 바로 그 얼굴과 목소리로 인사한다
  function tutors(back, done) {
    if (S.on) scr = 'tutor'; else undo = back;
    const list = TU, was = W.id; let busy = 0;
    const line = h('p', { class: 'note tline', role: 'status' }), ok = h('button', { class: 'btn wide', onclick: () => { S.tutor = W.id; want = W.id; if (W.id !== was) S.set.voice = ''; done(); } });
    const say = () => { line.textContent = `${W.from} · ${Math.floor(W.age / 10)}0대 · ${W.line}`; ok.textContent = N('클레어 선생님으로 할게요'); [...grid.children].forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === W.id))); };
    const grid = h('div', { class: 'tutors' }, list.map(t => h('button', { 'data-t': t.id, 'aria-pressed': 'false', onclick: async () => { if (busy) return; busy = 1; grid.classList.add('wait'); const good = await wear(t.id); busy = 0; grid.classList.remove('wait'); if (!grid.isConnected) return; if (!good) { toast('지금은 이 선생님을 불러오지 못했어요'); return; } named(t.id); show2(); say(); face.setMood('smile'); face.nod(.6); speak(Nr(HI)); } }, h('img', { src: t.th, alt: '', width: 56, height: 56 }), h('span', {}, document.createTextNode(t.ko)))));
    const vid = video(badge()), show2 = () => { const b = vid.querySelector('.badge b'); if (b) b.textContent = W.ko; };
    app.className = ''; face && (face.eye = .57, face.setMood('smile'));
    show(h('main', { class: 'scr home' }, vid, h('div', { class: 'today stack' }, h('h1', {}, '어느 선생님과 이야기할까요?'), grid, line, ok, h('button', { class: 'txt', onclick: async () => { named(was); await wear(was); back(); } }, '뒤로')))); say();
  }
  const noVoice = () => PF.kind === 'web' && !PF.canListen ? h('button', { class: 'txt', style: 'width:100%', onclick: window.SITE && PF.retryMic ? micOff : where }, window.SITE ? '마이크 켜기' : '목소리로 수업하려면') : null;
  let undo = null; // 처음 시작할 때 뒤로 가기가 돌아갈 화면
  function intro() { undo = null; setTimeout(() => { const p = $('.hero .pick1'); if (canApp() && !S.on && p && !$('.hero .getapp')) p.after(h('button', { class: 'getapp', onclick: appPage }, '앱으로 받기')); }); dress(); hero('AI 영어 선생님', '클레어', '해외에 안 나가도 자연스러운 영어\n하루 10분, 영상 통화로 배워요\n내 얼굴은 안 보여요' + (sells() ? '\n가입 없이 처음 세 번은 무료예요' : ''), () => { why(() => who()); speak(HI); });
    if (TU.length < 2) return; let busy = 0; const mark = () => row.querySelectorAll('[data-t]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === W.id))); // 첫 화면에서 얼굴을 누르면 바로 그 선생님이 인사한다. 고르지 않아도 된다
    const row = h('div', { class: 'faces', role: 'group', 'aria-label': '선생님 고르기' }, TU.slice(0, 4).map(t => h('button', { 'data-t': t.id, 'aria-label': `${t.ko}, ${t.from} ${Math.floor(t.age / 10)}0대`, onclick: async () => { if (busy) return; busy = 1; const good = await wear(t.id); busy = 0; if (!row.isConnected) return; if (!good) return toast('지금은 이 선생님을 불러오지 못했어요'); named(t.id); S.tutor = t.id; mark(); $('.say1 h1').textContent = t.ko; $('.say1 .sub').textContent = `AI 영어 선생님 · ${t.from} ${Math.floor(t.age / 10)}0대`; face.setMood('smile'); face.nod(.6); speak(Nr(HI)); } }, h('img', { src: t.th, alt: '', width: 52, height: 52 }))), TU.length > 4 ? h('button', { class: 'more', 'aria-label': `+${TU.length - 4}, 다른 선생님 더 보기, 모두 ${TU.length}명`, onclick: () => tutors(intro, () => why(() => who())) }, `+${TU.length - 4}`) : null);
    $('.pick1').before(row); mark(); if (face) face.eye = .34;
  }
  // 마이크를 쓸 수 없는 곳(클로드 앱 안 등)에서 열었을 때: 고장처럼 보이지 않게 까닭과 여는 방법을 먼저 알려 준다
  function where() {
    scr = 'where'; undo = null;
    const link = h('input', { class: 'year', readonly: true, value: PF.link, 'aria-label': '앱 주소', style: 'font-size:14px', onclick: e => e.target.select() });
    const copy = async e => { const b = e.currentTarget; let ok = false; link.select(); try { ok = document.execCommand('copy'); } catch (x) {} if (!ok) try { await navigator.clipboard.writeText(PF.link); ok = true; } catch (x) {} b.textContent = ok ? '복사했어요. 크롬에 붙여 넣으세요' : '주소를 길게 눌러 복사해 주세요'; };
    app.className = ''; show(h('main', { class: 'scr home' }, video(badge()), h('div', { class: 'today stack' }, h('h1', {}, '목소리로 수업하려면'), h('p', { class: 'sub' }, `지금 연 곳에서는 ${PF.canSpeak || PF.owned ? '마이크가' : '마이크와 선생님 목소리가'} 막혀 있어요. 휴대폰에 설치한 앱에서는 바로 되고, 이 주소는 크롬에서 열면 돼요.`),
      h('ul', { class: 'tell' }, ['아래 단추로 주소를 복사해요', '휴대폰에서 크롬을 열어요', '맨 위 주소 칸에 붙여 넣고 로그인해요'].map((t, i) => h('li', {}, h('b', {}, i + 1 + '. ' + t)))), link, h('button', { class: 'btn wide', onclick: copy }, '주소 복사하기'), h('button', { class: 'txt', onclick: home }, '뒤로'))));
  }
  // 매일 전화: 받기 전에는 마이크를 켜지 않는다
  function ring() {
    if (call && !call.dead) return; dress(); scr = 'today'; const l = next(), bk = !midway(l) && again2();
    hero('AI 영어 선생님', '클레어', hooked() ? `“${hooked()}”` : bk ? '배운 말로 새 상황을 넘어 봐요' : '오늘 이야기: ' + l.title, () => bk ? start(bk[0], 'back') : start(l, 'full'), h('button', { class: 'txt', onclick: () => start(l, 'quick') }, '3분만 받기'), h('button', { class: 'txt', onclick: home }, '나중에 할게요'));
  }
  function begin(l, mode) {
    const go = () => { S.on = true; if (S.set.voice === undefined) S.set.voice = ''; S.agree = { v: 1, d: day() }; save(); remind(); start(l, mode); };
    if (S.agree) return go();
    const s = sheet(h('h2', {}, '말한 내용은 이렇게 쓰여요'), h('ul', { class: 'tell' }, ((window.CONSENT && !AI() ? [CONSENT[0], ['정해진 교재로 연습해요', '지금은 AI 자유 대화를 쓰지 않아요.'], CONSENT[2]] : window.CONSENT) || [['목소리는 저장하지 않아요', '브라우저의 음성 인식(크롬은 구글)이 글자로 바꿔요.'], band() === 'teen' ? ['정해진 교재로 연습해요', '청소년은 이 체험판에서 AI 자유 대화를 쓰지 않아요.'] : ['AI에는 글자만 보내요', '자유 대화와 문장 확인, 물어보기 때, 내 Claude 계정의 AI에게 전해져요.'], ['기록은 내 계정에만 남아요', '설정에서 모두 지울 수 있어요.']]).concat([['내 카메라는 꺼져 있어요', '켜도 내 화면에만 보여요.']]).map(([t, d]) => h('li', {}, h('b', {}, t), h('small', {}, d)))), h('p', { class: 'note' }, '주민번호, 비밀번호, 자세한 주소는 말하지 마세요. 이름은 별명으로 말해도 돼요.', PF.canListen ? h('span', { style: 'display:block;margin-top:8px;color:var(--ink);font-weight:600' }, '다음에 마이크를 쓸지 물으면 ‘허용’을 눌러 주세요.') : null, PF.policy ? h('button', { class: 'txt', style: 'padding:0;display:block;min-height:36px', onclick: policy }, '개인정보 처리방침 전체 보기') : null), h('button', { class: 'btn wide keep', onclick: () => { s.remove(); go(); } }, '동의하고 시작하기'), h('button', { class: 'btn lite wide', onclick: () => s.remove() }, '나중에 하기'));
  }

  // ───────── 수업
  class End extends Error {}
  // ───────── 이용권: 처음 세 번은 모두 무료, 그 뒤에도 하루 한 번 3분 수업과 어린이 화면은 무료. 파는 것이 없으면(시험판, 웹) 아무것도 잠그지 않는다
  const TRY = 3, sells = () => !!(PF.plan && PF.plan.on), locked = () => sells() && !PF.plan.paid && !kid() && (R.tr || 0) >= TRY, short1 = () => R.qd !== day();
  function plan(then) {
    if (document.querySelector('.sheet')) return; const P = PF.plan, won = n => P.y.c === 'KRW' ? '₩' + Math.floor(n).toLocaleString('ko-KR') : n.toFixed(2); let b = 'yearly';
    const note = h('p', { class: 'note' }), say = () => { note.textContent = `해지하기 전까지 ${b === 'yearly' ? '매년 ' + P.y.p : '매달 ' + P.m.p}이 자동으로 결제돼요. 구글 플레이에서 언제든 해지할 수 있어요.`; };
    const one = (id, t, p, sm) => h('button', { 'aria-pressed': String(id === b), onclick: e => { b = id; e.currentTarget.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === e.currentTarget))); say(); } }, h('b', {}, t + ' ' + p), h('small', {}, sm)); say();
    const s = sheet(h('h2', {}, '클레어와 매일 수업하기'), h('p', { class: 'sub' }, (R.tr || 0) >= TRY ? '무료 통화를 모두 썼어요. 이용권이 있으면 전부 계속 쓸 수 있어요.' : `지금은 무료 통화가 ${TRY - (R.tr || 0)}번 남았어요.`),
      h('ul', { class: 'tell' }, ['매일 하는 10분 수업과 자유 대화', '내 상황으로 만드는 수업', '한 번 결제하면 이 휴대폰을 쓰는 온 가족이 함께'].map(t => h('li', {}, t))),
      h('div', { class: 'pick two2' }, one('monthly', '한 달', P.m.p, '한 달씩 이용'), one('yearly', '일 년', P.y.p, `한 달에 ${won(P.y.a / 12)}꼴`)),
      band() === 'adult' ? null : h('p', { class: 'good' }, '결제는 보호자와 함께 정해 주세요.'),
      h('button', { class: 'btn wide', onclick: () => { const go = () => PF.buy(b); band() === 'adult' ? go() : gate(go); } }, '이용권 시작하기'), note,
      locked() && short1() ? h('button', { class: 'txt', onclick: () => { s.remove(); start(next(), 'quick'); } }, '오늘은 무료로 3분 수업하기') : h('button', { class: 'txt', onclick: () => s.remove() }, locked() ? '내일 무료 3분 수업 하기' : '닫기'));
    PF.onPlan = () => { if (!PF.plan.paid) return; PF.onPlan = null; document.querySelectorAll('.sheet').forEach(x => x.remove()); then ? then() : home(); setTimeout(() => toast('이용권이 시작됐어요. 고마워요!'), 60); };
  }
  const LV = () => window.LIVE && LIVE.on() && band() === 'adult' && !S.set.noai; // 실시간 AI 통화는 어른만
  const talk0 = () => AI();
  const nth1 = n => ['', '첫', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열'][n] || n;
  const tale1 = () => window.DRAMA ? DRAMA.next(S.dr, S.level) : null; // 이제 볼 이야기 한 화
  const epRow = l => { const E = !kid() && S.dr && tale1(); if (!E) return null; const off = S.dr.d === day() && S.dr.n >= 2; return h(off ? 'div' : 'button', { class: 'hwk eprow', ...(off ? {} : { onclick: () => start(l, 'story') }) }, h('b', {}, `이야기 ${E.n}화`), h('span', {}, E.t), h('small', {}, off ? '내일 열려요' : S.dr.at ? '이어서' : '2분')); };
  const TALKY = /이야기 시간|진짜 대화|안부|자유 대화|내 이야기로|듣고 대답/; // 수업의 뒷부분, 대화하기에 드는 것
  let asked = 0;
  let mute = 0; // 휴대폰에 영어 목소리가 없으면 소리 없는 수업이 되기 전에 먼저 받게 한다
  function start(lesson, mode) {
    if (PF.kind === 'android' && !PF.canSpeak && PF.installVoice && !mute) { const on = () => { mute = 1; s.remove(); start(lesson, mode); }, s = sheet(h('h2', {}, '선생님 목소리를 먼저 받아 주세요'), h('p', { class: 'sub' }, '이 휴대폰에는 영어 목소리가 아직 없어요. 무료이고 한 번만 받으면 돼요. 아래를 누르고 ‘영어(미국)’를 골라 받은 뒤 돌아오세요.'), h('button', { class: 'btn wide', onclick: () => PF.installVoice() }, '영어 목소리 받기'), h('button', { class: 'btn lite wide', onclick: on }, '소리 없이 글자로 볼게요')); s.classList.add('getvs'); s.go = on; return; }
    if (PF.micNew && PF.askMic && !kid() && !asked) { asked = 1; const p = PF.askMic(); S.pend = { id: lesson && lesson.id, mode, t: Date.now() }; save(); face && face.setMood('smile'); // 허용하면 화면이 새로 열릴 수 있어 어디로 갈지 적어 둔다
      const skip = h('button', { class: 'txt', hidden: true, style: 'color:#fff;margin-top:10px', onclick: () => PF.skipMic() }, '물음이 안 보여요');
      app.className = 'full'; show(h('main', { class: 'scr hero' }, video(), h('div', { class: 'shade' }), h('div', { class: 'say1', role: 'status' }, h('h1', { style: 'font-size:26px' }, '마이크를 켤게요'), h('p', { class: 'note' }, '화면에 뜨는 물음에 ‘허용’을 눌러 주세요.' + (window.SITE ? '\n목소리는 저장하지 않아요.' : '\n두 번 물을 수도 있어요.\n말소리는 크롬의 음성 인식(구글)이 글자로 바꾸고, 저장하지 않아요.')), skip))); setTimeout(() => { skip.hidden = false; }, 7000); p.then(() => { delete S.pend; save(); start(lesson, mode); }); return; }
    if ((mode === 'full' || mode === 'chat' || mode === 'back') && locked() || mode === 'quick' && locked() && !short1()) return plan(() => start(lesson, mode === 'quick' ? 'full' : mode));
    leave(); PF.hush(); if (call) call.stop(); call = mode === 'kid' ? new KidCall(lesson) : new Call(lesson, mode); call.run().catch(e => { if (!(e instanceof End)) { console.error(e); call && call.stop(); toast('수업이 끊겼어요. 다시 시작해 주세요.'); home(); } }); }
  class Call {
    constructor(l, mode) { this.l = l; this.mode = mode; this.dead = false; this.words = 0; this.sents = 0; this.fixes = []; this.learned = []; this.t0 = Date.now(); this.deaf = mode !== 'kid' && (kid() ? !PF.kidListen : !PF.canListen); this.self = kid() && !PF.kidListen || this.deaf; this.typing = !kid() && !PF.canListen && !this.deaf; this.speak = async (t, o = {}) => { const d = (this.shut || 0) + (o.gap || 280) - Date.now(); if (d > 0) await wait(d); if (this.dead) return false; const r = await speak(t, { ...o, alive: () => !this.dead }); this.shut = Date.now(); return r; }; this.mk = 0; } // 사람처럼 문장과 문장 사이에 숨을 쉰다
    chk() { if (this.dead) throw new End('end'); }
    // 틀
    ui(stages) {
      this.stages = stages; app.className = 'incall'; if (face) face.kid = kid(); face && (face.eye = .5, face.setMood('rest'));
      this.time = h('span', {}, '0:00'); this.steps = h('div', { class: 'steps', 'aria-hidden': 'true' }, stages.map(() => h('i'))); this.stageEl = h('div', { class: 'stage' });
      this.me = h('button', { class: 'me', 'aria-label': '내 카메라 켜고 끄기', onclick: () => this.cam() }, h('div', {}, ic('cam'), h('span', { style: 'display:block' }, '내 모습')));
      this.vid = video(badge(kid() ? null : this.time), kid() ? null : this.me, this.stageEl, kid() ? null : h('button', { class: 'flag', 'aria-label': '이상한 말 알리기', hidden: true, onclick: () => this.flag() }, ic('flag')), this.steps);
      this.cap = h('div', { class: 'cap', 'aria-live': 'polite' }); this.ask = h('div', { class: 'slot' }); this.panel = h('div', { class: 'panel' }, this.cap, this.ask); this.ctl = h('div', { class: 'ctl' });
      // 글이 길어 입을 가리면 얼굴을 그만큼 위로 올린다
      if (window.ResizeObserver) new ResizeObserver(() => { const v = document.querySelector('.call .video'); if (!v || !v.offsetHeight || v.offsetWidth < innerWidth * .9) return v && v.style.setProperty('--up', '0px'); const H = v.offsetHeight, top = this.panel.getBoundingClientRect().top - v.getBoundingClientRect().top + 26; v.style.setProperty('--up', -Math.round(Math.max(0, Math.min(H * .2, H * .665 - top))) + 'px'); }).observe(this.panel);
      show(h('main', { class: 'call' }, h('h1', { class: 'vh' }, this.l && this.l.title || '영어 수업'), this.vid, h('div', { class: 'side' }, this.panel, this.ctl)));
      this.tick = setInterval(() => { const s = Math.floor((Date.now() - this.t0) / 1000); this.time.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }, 1000);
      this.ro = new ResizeObserver(() => this.vid.classList.toggle('short', this.vid.clientHeight < 230)); this.ro.observe(this.vid);
      if (PF.silent && PF.silent()) toast('휴대폰 소리가 꺼져 있어요. 옆 단추로 키워 주세요'); this.controls(false); if (S.set.cam && !kid()) this.cam(true);
    }
    stage(i) { const f = this.vid && this.vid.querySelector('.flag'); if (f) f.hidden = !AI() || !/안부|자유|길게|수다|장면|이야기/.test(this.stages[i]); this.si = i; app.firstChild.classList.remove('low'); this.cls = !kid() && /full|quick|hw/.test(this.mode) && !TALKY.test(this.stages[i]); app.classList.toggle('cls', this.cls); [...this.steps.children].forEach((e, k) => e.className = k < i ? 'd' : k === i ? 'n' : ''); this.stageEl.textContent = (kid() || this.stages.length < 2 || !/full|quick/.test(this.mode) ? '' : TALKY.test(this.stages[i]) ? '대화하기 · ' : '') + this.stages[i]; if (this.l) this.place(this.stages[i]); }
    place(n) { if ((this.cls || kid()) && window.SCENE && window.SCENE.has.class) { face && face.setScene(window.SCENE.has.class); return; } const tw = /^(자유 대화|다시 만난 장면)$/.test(n); if (tw && this.l.tw && window.SCENE) { face && face.setScene(window.SCENE.has[this.l.s] || null); return; } face && face.setScene(this.mode !== 'chat' && (tw || /따라 말|주고받|바꿔|내 이야기|듣고 대답/.test(n)) && window.SCENE ? window.SCENE(this.l.id, tw) || (this.l.lv ? null : (window.SCENE.guess(this.l.title) || window.SCENE.guess(this.l.scene))) : null); } // 카페 수업에서는 카페에, 공항 수업에서는 공항에 있는 것처럼
    async cam(auto) {
      if (this.stream) { this.stream.getTracks().forEach(t => t.stop()); this.stream = null; S.set.cam = false; save(); this.me.replaceChildren(h('div', {}, ic('cam'), h('span', { style: 'display:block' }, '내 모습'))); return; }
      try { const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 320, height: 426 } }); if (this.dead) return s.getTracks().forEach(t => t.stop()); this.stream = s; const v = h('video', { autoplay: true, playsinline: true }); v.muted = true; v.srcObject = s; this.me.replaceChildren(v); S.set.cam = true; save(); }
      catch (e) { if (!auto) toast('여기서는 카메라를 켤 수 없어요'); else S.set.cam = false; }
    }
    controls(on) {
      this.live = on; const end = h('button', { class: 'rnd end', 'aria-label': '수업 끝내기', onclick: () => this.hang() }, ic('phone'));
      if (this.typing) {
        const inp = h('input', { id: 'say', class: 'en', autocomplete: 'off', autocapitalize: 'sentences', enterkeyhint: 'send', 'aria-label': '영어로 말하거나 쓰기', placeholder: this.hold() });
        const send = () => { const v = inp.value.trim(); if (!v || !this.res) return; inp.value = ''; this.give({ type: 'said', alts: [v] }); };
        inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); send(); } });
        const keep = document.activeElement && document.activeElement.id === 'say'; const old = this.ctl.querySelector('#say'); if (old) { if (keep || old.value) { return; } }
        put(this.ctl, end, h('div', { class: 'type' }, inp, h('button', { class: 'btn small', style: 'min-height:48px', onmousedown: e => e.preventDefault(), onclick: send }, '보내기')), (PF.canListen || this.deaf) && !this.once1 ? h('button', { class: 'rnd', 'aria-label': '마이크로 말하기', onclick: () => { this.typing = false; this.controls(!!this.res); if (this.res) this.deaf ? this.micState('idle') : this.openMic(); } }, ic('mic')) : null);
      } else {
        this.mic = h('button', { class: 'mic', disabled: !on, onclick: () => this.tapMic() }, ic('mic'), h('span', {}, on ? '눌러서 말하기' : '들어 보세요'), h('em', { 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('i')));
        if (this.self) this.mic.children[0].replaceWith(ic('check'));
        this.ctl.replaceChildren(end, this.mic, kid() ? '' : h('button', { class: 'rnd', 'aria-label': '글자로 쓰기', onclick: () => { this.quiet(); this.typing = true; this.controls(this.live); const i = $('#say'); i && i.focus(); } }, ic('key')));
      }
    }
    micState(s) { if (!this.mic) return; if (this.noMic) s = 'off'; else if (s === 'off' && this.cut) s = 'cut'; this.mic.className = 'mic ' + (s === 'hear' ? 'hr' : s) + (s === 'off' && (this.noMic || this.busyT) ? ' calm' : ''); this.mic.disabled = /off|got|think/.test(s); if (s === 'on' || s === 'idle' && this.deaf) { const l = this.ask.querySelector('.lab.lsn'); if (l) { l.classList.remove('lsn'); l.textContent = '이제 따라 말해 보세요'; } } this.mic.children[1].textContent = { wait: '잠깐만요', think: N('클레어가 생각하고 있어요'), on: '지금 말하세요', hear: '듣고 있어요', got: this.self ? '좋아요!' : '들었어요', miss: '안 들렸어요', idle: this.self ? '말했어요' : this.lang === 'ko' ? '눌러서 한국말로' : '눌러서 말하기', cut: '바로 말하기', off: this.noMic || (this.busyT ? '잠깐만요' : '들어 보세요') }[s]; if (!/on|hear/.test(s)) this.mic.style.setProperty('--v', '0px'); }
    tapMic() { if (this.cut) return this.cut(); if (this.self) { this.give(!this.deaf ? { type: 'said', alts: [this.want || ''] } : this.said0 ? { type: 'said', alts: [''], blind: 1 } : this.long || this.lang ? { type: 'skip' } : { type: 'said', alts: [this.want || ''], blind: 1 }); return; } if (this.listening) { if (this.mt && Date.now() - this.mt < 900) return; this.finish ? this.finish() : PF.stopListen(); return; } if (this.res) this.openMic(); }
    // 전화처럼, 선생님 말이 끝나기 전에도 끼어들 수 있다. 1단계는 끝까지 듣는 것이 먼저라 켜지 않는다
    sayCut(s) { const t = setTimeout(() => { if (this.dead || this.typing || this.cared || S.level < 2 || !PF.canSpeak || !PF.canListen) return; this.cut = () => { this.cut = null; cutAt = performance.now(); PF.hush(); this.micState('wait'); }; this.micState('off'); }, 900); return this.speak(s).finally(() => { clearTimeout(t); if (this.cut) { this.cut = null; this.micState('off'); } }); }
    hold() { return this.lang === 'ko' ? '한국말로 써 주세요' : '영어로 써 주세요'; }
    quiet() { if (this.listening) { this.listening = false; this.mk++; PF.cancelListen(); } if (this.replaying) PF.hush(); }
    // 말하다 잠깐 멈춘 것인지: 할 말의 앞부분까지만 말했거나, 더 이어질 말(the, my, because…)로 끝났으면 끊지 않고 이어서 듣는다
    halfway(alts) {
      if (this.lang || this.part || kid() || !PF.autoListen || this.self || this.typing) return false; const g = MATCH.toks(alts[0] || ''), n = g.length; if (!n || n > 14) return false;
      const W = !this.long && this.want ? MATCH.toks(this.want) : null, tail = /\b(?:a|an|the|my|your|our|their|and|because|of|um|uh|i|i'm)[.,…]*$/i.test(alts[0].trim());
      if (!W) return tail && (n > 1 || !/^i$/i.test(alts[0].trim())); if (n >= W.length) return false;
      return tail && MATCH.score(W.slice(0, n).join(' '), alts).s >= .6 || n <= W.length - 2 && MATCH.score(W.slice(0, n).join(' '), alts).s >= .85 && !/[.!?]\s/.test(alts[0].trim());
    }
    async openMic() { // 누른 그 순간 듣기를 시작한다
      const res = this.res; if (!res || this.self || this.noMic || this.listening || this.replaying || PF.paused || this.dead) return;
      PF.hush(); const k = ++this.mk, pt = this.part, J = x => pt ? pt[0] + ' ' + x : x; this.listening = true; if (!this.missed) this.micState('wait'); const box = this.ask.querySelector('.live'), t = Date.now(), fl = {}; let up = 0, snd = 0, got = '', gt = t, cutT = 0, ld = 0;
      const open = () => { if (up || k !== this.mk || !this.listening) return; up = 1; this.micState('on'); if (pt) setTimeout(() => { if (k === this.mk && this.listening && !snd) PF.cancelListen(); }, 3200); }, slow = setTimeout(() => ld || open(), PF.kind === 'android' ? 1200 : 4000), hear = () => { if (k !== this.mk || !this.listening) return; open(); snd = 1; if (this.mic && !this.mic.classList.contains('hr')) this.micState('hear'); }; // 정말 듣기 시작한 뒤에만 말하라고 한다
      // 주변이 시끄럽거나 휴대폰이 끝을 알려 주지 않으면, 말이 멈춘 뒤 스스로 마무리한다. 이미 들은 말은 버리지 않는다
      const dog = setInterval(() => { if (k !== this.mk || !this.listening) return clearInterval(dog); const n = Date.now(); if (cutT) { if (n - cutT > 3500) { clearInterval(dog); PF.cancelListen(); } return; } if (got ? n - gt > (this.long ? 6000 : 4500) || !this.long && n - fl.a > 15000 : snd && n - t > 20000) { cutT = n; PF.stopListen(); } }, 500);
      const show = x => { if (!box) return; box.hidden = false; put(box, h('small', {}, '들린 말 '), x); };
      try {
        const alts = await PF.listen({ load: p => { if (k !== this.mk) return; ld = p < 100; if (ld && Date.now() - t > 2000 && p < 85) { this.blind('듣는 귀를 받는 중이에요.'); this.lend = 1; if (kid()) this.deaf = this.mode !== 'kid'; return; } this.tip(ld ? `처음 한 번만 귀를 준비하고 있어요. ${p}%` : '이제 말해 주세요.'); }, long: this.long, lang: this.lang, inside: kid(), partial: x => { if (x.trim() && x !== got) { got = x; gt = Date.now(); } const c = x.trim().split(/\s+/).length; if (!fl.a) { fl.a = Date.now(); fl.c = c; this.t8 = this.t8 || fl.a; hear(); } if (c !== fl.n) { fl.n = c; fl.b = Date.now(); if (c > 4 && Date.now() - (fl.nod || t) > 3500) { fl.nod = Date.now(); face && face.nod(.55); } } if (k === this.mk) { const ko = /[가-힣]/.test(x), m = !ko && this.ask.querySelector('.ask .m:not(.hint),.kask .m'), sc = this.want && !this.long && !this.lang && !ko ? MATCH.score(this.want, [J(x), x]) : null; if (m && this.want && m.textContent !== '?') put(m, MATCH.words(this.want, (sc || MATCH.score(this.want, [J(x)])).hit).flatMap(y => [h('span', { class: y.ok ? 'w in' : 'w' }, y.w), ' '])); show(J(x)); if (sc && sc.s > .985 && !fl.end) { fl.end = 1; setTimeout(() => { if (k === this.mk && this.listening) PF.stopListen(); }, 350); } } }, open, hear, level: v => { if (this.mic) this.mic.style.setProperty('--v', Math.round(v * 9) + 'px'); } }).catch(e => { if (k === this.mk && got.trim() && !(e && e.code === 'stopped' && !cutT)) return [got.trim()]; throw cutT ? { code: 'empty' } : e; }).finally(() => { clearTimeout(slow); clearInterval(dog); });
        if (k !== this.mk) return; if (this.long && !this.lang && fl.n - fl.c >= 2 && fl.b - fl.a > 500) { this.fw = (this.fw || 0) + fl.n - fl.c; this.fm = (this.fm || 0) + fl.b - fl.a; } this.listening = false; this.net = 0;
        if (this.halfway(alts)) { this.part = alts; this.tip('좋아요, 이어서 말해 보세요.'); face && face.nod(.5); this.openMic(); return; }
        if (pt) { this.part = null; const same = MATCH.toks(alts[0])[0] === MATCH.toks(pt[0])[0], L = alts.map(J); return this.give({ type: 'said', alts: same ? [...alts, ...L] : this.long ? L : [...L, ...alts] }); }
        this.give({ type: 'said', alts });
      } catch (e) {
        if (k !== this.mk) return; this.listening = false; if (this.dead || this.res !== res) return; const c = e && e.code;
        if (pt) { this.part = null; return this.give({ type: 'said', alts: pt }); } // 더 할 말이 없었다: 먼저 한 말로 이어 간다
        if (kid() && c !== 'stopped' && c !== 'empty' && c !== 'busy') { this.self = true; this.deaf = this.mode !== 'kid'; this.controls(true); this.micState('idle'); return; } // 어린이 말소리는 밖으로 보내는 길을 쓰지 않는다
        if (c === 'switch') { this.micState('idle'); if (PF.autoListen) { setTimeout(() => { if (this.res === res && !this.listening && !this.typing) this.openMic(); }, 200); return; } return this.tip('이제 단추를 누르고 말해 주세요.'); }
        if (this.lang === 'ko' && (c === 'no_lang' || c === 'none')) { this.once1 = true; return this.toType(''); } // 한국말만 못 듣는 휴대폰: 이 물음만 글자로 받는다
        if (window.SITE && c === 'not_granted' && !kid()) { this.blind('마이크가 꺼져 있어요.'); return micOff(); }
        if (!PF.canListen) return this.blind(window.SITE ? '마이크가 꺼져 있어요.' : '여기서는 마이크가 막혀 있어요.');
        if (c === 'busy' && (this.busy = (this.busy || 0) + 1) < 4) { await wait(350); if (this.res === res && !this.typing) this.openMic(); return; } // 앞의 듣기가 아직 정리되는 중
        this.micState('idle'); if (c === 'stopped') return;
        if (c === 'ear_off') { if (!PF.openEar) return this.blind('휴대폰의 음성 인식이 꺼져 있어요.'); const s = sheet(h('h2', {}, '음성 인식 앱의 마이크가 꺼져 있어요'), h('p', { class: 'sub' }, '클레어의 마이크는 켜져 있어요. 말을 글자로 바꿔 주는 휴대폰 앱의 마이크만 켜면 돼요. 아래를 누르고 권한에서 마이크를 허용해 주세요.'), h('button', { class: 'btn wide', onclick: () => { s.remove(); PF.openEar(); } }, '켜러 가기'), h('button', { class: 'btn lite wide', onclick: () => { s.remove(); if (!this.dead && this.res === res) this.blind('이번 수업은 확인 없이 할게요.'); } }, '이번엔 확인 없이 할게요')); return; }
        if (c === 'not_granted') { this.toType(''); return micOff(); }
        if (c === 'no_lang' || c === 'none') return this.blind('이 휴대폰은 영어 말소리를 글자로 바꾸지 못해요.');
        if (c === 'network') { if ((this.net = (this.net || 0) + 1) > 1) return this.blind('지금은 인터넷이 잘 안 돼요.'); this.tip('인터넷이 잠깐 끊겼어요. 다시 해 볼게요.'); await wait(1500); if (this.res === res && !this.typing && !this.listening) this.openMic(); return; }
        const n = this.missed = (this.missed || 0) + 1, soft = snd ? '잘 안 들렸어요. 조금만 더 크게 말해 주세요.' : '';
        if (snd) { this.micState('miss'); await wait(900); if (k !== this.mk || this.dead || this.res !== res) return; this.micState('idle'); }
        if (PF.autoListen && n < 3) { // 생각하느라 조용한 것은 실패가 아니다. 두 번째에는 할 말을 다시 들려준다
          if (this.helpNow) this.helpNow(); if (soft || !this.helpNow) this.tip(soft || (n < 2 ? '천천히 생각하고 말해도 돼요.' : '괜찮아요. 다시 들려줄게요.'));
          if (n > 1 && !soft && this.want && this.ask.querySelector('.ask .m:not(.hint)')) return this.again(this.want, Math.max(.65, rate() * .8)); return this.openMic(); }
        if (this.mic) this.mic.classList.add('glow'); this.tip(soft || '준비되면 눌러서 말해 주세요.');
      }
    }
    // 말소리를 확인할 길이 없을 때: 소리 내어 말하고 단추를 누르면 본보기와 견주어 보고 넘어간다. 채점한 척하지 않는다
    blind(why) { this.quiet(); this.self = this.deaf = true; this.controls(!!this.res); if (this.res) this.micState('idle'); this.told = 1; if (this.res) this.tip(why + ' 소리 내어 말한 다음 ‘말했어요’를 눌러 주세요.'); this.micBtn(); }
    micBtn() { if (this.res && (this.self || this.deaf) && window.SITE && PF.retryMic && !PF.canListen && !kid()) { if (!this.panel.querySelector('.note')) this.tip(''); this.panel.querySelector('.note').append(h('button', { class: 'micon', onclick: () => this.micAgain() }, '마이크 켜기')); } }
    micAgain() { PF.retryMic(); this.typing = this.self = this.deaf = false; this.told = 0; this.missed = this.busy = 0; const n = this.panel.querySelector('.note'); if (n) n.remove(); this.controls(true); this.openMic(); }
    toType(msg) { if (kid()) { this.quiet(); this.self = true; this.deaf = this.mode !== 'kid'; this.controls(!!this.res); if (this.res) this.micState('idle'); return; } this.quiet(); this.typing = true; this.controls(true); if (msg) toast(msg); }
    pause(on) { if (this.dead) return; if (on) this.p0 = Date.now(); else if (this.p0) { this.t0 += Date.now() - this.p0; this.p0 = 0; } if (on) { this.quiet(); if (this.res) this.micState('idle'); } else if (this.res && !this.typing && PF.autoListen) setTimeout(() => this.openMic(), 300); }
    async again(text, r) { // 다시 듣기: 듣는 동안 마이크를 닫아 클레어 목소리가 내 말로 들어가지 않게 한다
      const res = this.res; if (!res || this.replaying) return; this.quiet(); this.replaying = true; this.micState('off');
      await this.speak(text, { rate: r }); this.replaying = false; if (this.dead || this.res !== res) return; this.micState('idle'); if (PF.autoListen && !this.typing) { await wait(300); if (this.res === res && !this.listening) this.openMic(); }
    }
    hearBtn(text, label) { return h('button', { class: 'hear', 'aria-label': label || '클레어 말 다시 듣기', onclick: () => { const t = text(); this.slow = this.slowT === t ? Math.max(.6, this.slow - .14) : Math.max(.68, rate() * .85); this.slowT = t; this.again(t, this.slow); } }, ic('vol')); }
    capEn(en, hid) { const e = h('div', { class: 'line' + (hid ? ' hid' : '') }, spell(en), this.hearBtn(() => en)); if (hid) e.firstChild.onclick = () => e.classList.remove('hid'); return e; }
    bare() { const e = this.cap && this.cap.querySelector('.hid'); if (e) e.classList.remove('hid'); }
    tip(t) { let n = this.panel.querySelector('.note'); if (!n) this.panel.append(n = h('p', { class: 'note', role: 'status' })); n.textContent = t; }
    give(r) { const f = this.res; if (!f) return; if (!this.cared && !this.replaying && CRISIS.test(r.type === 'said' ? r.alts[0] : r.tx || '')) { this.cared = true; setTimeout(() => this.dead || this.care()); } if (r.type !== 'said' || this.replaying) this.quiet(); this.shut = Date.now() + 120; this.res = null; this.unType(); this.micState('off'); this.panel.querySelectorAll('.note').forEach(n => n.remove()); if (r.type === 'said') { if (this.long && !this.lang && !r.blind) { const n = MATCH.toks(r.alts[0]).length; if (n < 16 && !/[가-힣]|\b(?:good ?bye|bye|see you|(?:have|got|need|gotta) (?:to )?go)\b/i.test(r.alts[0]) && (!this.best || n > this.best.n) && !book(r.alts[0])) this.best = { t: r.alts[0], n }; } if (r.blind) { this.sents++; this.loud = (this.loud || 0) + 1; } else { this.sents++; this.words += MATCH.toks(r.alts[0]).length; face && face.nod(); this.micState('got'); } } f(r); }
    unType() { if (!this.once1) return; this.once1 = this.typing = false; this.controls(!!this.res); } // 이름만 글자로 받은 뒤에는 바로 마이크로 돌아온다
    turn(o = {}) { if (this.lend && PF.earReady && PF.earReady()) { this.lend = 0; this.self = this.deaf = false; this.controls(true); this.heard1 = 1; } this.unType(); if (o.lang === 'ko' && PF.koListen === false && !this.typing && !kid()) this.typing = this.once1 = true; this.busyT = 0; this.chk(); face && face.look(false); this.long = o.long; this.lang = o.lang; this.part = null; this.missed = 0; this.busy = 0; { const i = $('#say'); if (i) i.placeholder = this.hold(); } return new Promise((ok, no) => { this.res = ok; this.rej = no; if (!this.typing) { this.micState('idle'); if (PF.autoListen && PF.canListen && !this.self) { this.micState('wait'); if (!S.tipMic && innerHeight > 640) { S.tipMic = 1; this.tip('마이크는 저절로 켜져요. 초록색 ‘지금 말하세요’가 보이면 말하면 돼요.'); } setTimeout(() => { if (this.res === ok && !this.typing) { this.openMic(); this.mt = this.listening ? Date.now() : 0; } }, 220); } else if (this.deaf) { this.mic.classList.add('glow'); if (!this.told) { this.told = 1; this.tip((PF.kind === 'web' && !kid() ? window.SITE ? '마이크가 꺼져 있어요. ' : '여기서는 마이크가 막혀 있어요. ' : '') + '소리 내어 말한 다음 ‘말했어요’를 눌러 주세요.'); } this.micBtn(); } else if (!PF.autoListen && !this.self) { this.mic.classList.add('glow'); if ((S.tipTap || 0) < 3) { S.tipTap = (S.tipTap || 0) + 1; this.tip('아래 초록색 단추를 누르고 말해 주세요.'); } } } else { this.controls(true); const i = $('#say'); if (i && document.activeElement !== i && this.sents) i.focus({ preventScroll: true }); } }).then(r => { this.chk(); return r; }); }
    async say(en, ko, o = {}) {
      this.busyT = 0; this.chk(); if (!o.keep) this.ask.replaceChildren(); this.micState('off'); this.last = en;
      const k = ko ? (koOn() || o.show ? h('p', { class: 'ko' }, ko) : h('button', { class: 'peek', onclick: e => e.currentTarget.replaceWith(h('p', { class: 'ko' }, ko)) }, '뜻 보기')) : null;
      put(this.cap, o.tag ? h('p', { class: 'sub' }, o.tag) : null, this.capEn(en), k); this.panel.scrollTop = 0;
      await this.speak(en, { rate: o.rate }); this.chk();
    }
    lead(k) { const [e, t] = rot('L' + k, LEAD[k]); return this.say(e, t); }
    marked(en, hit) { return hit ? MATCH.words(en, hit).flatMap(x => [h('span', { class: x.ok ? '' : 'w no' }, x.w), ' ']) : h('mark', {}, en); }
    card(o) { // 내가 말할 차례에 보이는 카드
      this.want = o.en; const rd = (o.model || o.hint) && S.level < 2 && !kid() ? readKo(o.en) : '', rp = rd && h('p', { class: 'rd', hidden: !S.set.read }, rd);
      const big = o.wrong ? (o.ko || '더 자연스럽게 말해 보세요') : o.ko;
      this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'lab' }, o.lab), big ? h('p', { class: 'k' }, big) : null, o.wrong ? h('p', { class: 'heard' }, (o.now ? '아까' : '지난번에') + ' 이렇게 말했어요: ', h('span', { class: 'en' }, o.wrong)) : null, o.why ? h('p', { class: 'sub' }, o.why) : null, o.note && !o.res && !o.why ? h('p', { class: 'nb' }, o.note) : null,
        o.model ? h('p', { class: 'en m' }, this.marked(o.en, o.hit)) : o.hint && !(rd && S.set.read) ? h('p', { class: 'en m hint' }, MATCH.hint(o.en)) : o.frame ? h('p', { class: 'en m hint' }, o.frame) : null, rp || null, o.words && !o.model ? h('p', { class: 'sub' }, '도움 낱말: ', h('b', { class: 'en' }, o.words)) : null, o.res || null, h('p', { class: 'en heard live', hidden: true })),
        h('div', { class: 'acts', style: 'margin-top:8px' }, o.model ? h('button', { onclick: () => this.again(o.en, Math.max(.7, rate() * .85)) }, '다시 듣기') : null, rd ? h('button', { 'aria-pressed': String(!!S.set.read), onclick: e => { S.set.read = !S.set.read; save(); rp.hidden = !S.set.read; e.currentTarget.setAttribute('aria-pressed', String(S.set.read)); e.currentTarget.textContent = S.set.read ? '한글 숨기기' : '한글로 읽기'; } }, S.set.read ? '한글 숨기기' : '한글로 읽기') : null, o.extra || null, !o.model && !o.hint && o.canHint ? h('button', { onclick: () => this.give({ type: 'hint' }) }, '첫 글자 힌트') : null, !o.model ? h('button', { onclick: () => this.give({ type: 'model' }) }, o.frame && !o.canHint ? '문장 만들어 주세요' : '답 보기') : null, h('button', { onclick: () => this.give({ type: 'skip' }) }, '넘어가기')));
    }
    async judge(o, r) { // 본보기와 달라도 뜻이 통하면 맞은 것. 고친 문장은 고친 자리가 들려야 맞은 것
      const pass = S.level < 2 ? .72 : .78, sure = MATCH.neg(o.en) === MATCH.neg(r.said) && (!o.wrong || MATCH.fixed(o.wrong, o.en, r.said)) && (!o.more || MATCH.has(o.more, r.said));
      if (r.s >= pass && sure) return { ok: true, exact: r.s > .97 };
      if (/[가-힣]/.test(r.said) && !/[a-z]/i.test(r.said)) return { ok: false, why: '영어로 말해 볼까요?' };
      if (!AI() && r.s >= .4 && sure && !o.wrong && !o.words && !o.more && !o.frame) return { ok: true, alt: true }; // AI가 없으면 비슷한 말은 맞은 것으로 하고 본보기를 함께 보여 준다
      if (!AI() || r.s < .12 && MATCH.toks(r.said).length < 2) return { ok: false };
      const mode = o.mode || (o.wrong ? 'mend' : ''); this.busyT = 1; this.micState('off'); this.tip('확인하고 있어요');
      try { const j = PROMPT.parseJudge(await Promise.race([askAI('/judge', { mode, ko: o.ko || '', en: o.en, wrong: o.wrong, q: o.q, said: r.said, level: S.level }), wait(9000).then(() => { throw 0; })])); return { ok: j.ok, alt: true, better: j.better, why: j.why, ko: j.ko }; }
      catch (e) { return { ok: false, unsure: true }; } finally { this.panel.querySelectorAll('.note').forEach(n => n.remove()); }
    }
    async cheer(v, r, en) {
      this.busyT = 1; this.micState('got');
      const near = v.alt && en && r.hit && r.s >= .55 && Math.abs(MATCH.toks(en).length - MATCH.toks(r.said).length) < 2;
      if (near) { this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'good' }, '뜻이 잘 통해요'), h('p', { class: 'sub' }, '배운 문장과 다른 말만 색칠했어요'), h('p', { class: 'en m' }, this.marked(en, r.hit)), h('p', { class: 'heard' }, '이렇게 들렸어요: ', h('span', { class: 'en' }, r.said)))); face && face.setMood('smile'); await wait(1900); face && face.setMood('rest'); this.chk(); return; }
      const better = v.alt && v.better && MATCH.score(v.better, r.said).s < .97 ? v.better : null;
      this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'good' }, v.exact ? (v.mem ? rot('exm', ['안 보고 해냈어요', '스스로 다 떠올렸어요', '빠진 말 없이 다 말했어요']) : rot('ex', ['또렷하게 들렸어요', '빠진 말 없이 다 말했어요', '그대로 다 들렸어요'])) : v.alt ? '뜻이 잘 통해요' : '잘 말했어요'), h('p', { class: 'en m' }, better || (v.alt ? r.said : en)), v.alt && en ? h('p', { class: 'heard' }, '이렇게도 말해요: ' + en) : null, better && v.why ? h('p', { class: 'sub' }, v.why) : null));
      face && face.setMood('smile'); await wait(v.alt ? 1700 : 850); face && face.setMood('rest'); this.chk();
    }
    // 듣고 한 번 따라 말하기. 맞을 때까지 붙잡지 않고, 안 들린 단어만 색으로 알려 준다
    // pre: 뜻은 통했는데 몇 마디 빠뜨린 말. 빠진 말을 색으로 짚어 주고 한 번만 더 말하게 한다
    async echo(o, max = 1, pre = null) {
      const heard = r => h('p', { class: 'heard' }, '이렇게 들렸어요: ', h('span', { class: 'en' }, r.said)), SOFT = '뜻은 통했어요. 색칠한 말도 넣어 볼까요?'; let good = pre, hit = pre && pre.hit, lab = pre ? SOFT : kid() ? '듣고 따라 말해 보세요' : '먼저 들어 보세요'; if (pre) o = { ...o, res: heard(pre) };
      for (let i = 0; i < max; i++) {
        const tip = hit && !good && MATCH.tip(o.en, hit); face && face.focus(!!tip); this.micState('off'); this.card({ ...o, lab, model: true, hit, ...(tip && !this.one ? { why: tip.w + ': ' + tip.t } : {}) }); { const l = this.ask.querySelector('.lab'); if (l && l.textContent === '먼저 들어 보세요') l.classList.add('lsn'); } if (i && !kid()) { await this.speak(rot('re', good ? ['Good! Once more.', 'Nice. One more time.', 'That\'s it. Say it again.', 'Good. A little smoother now.'] : ['Almost! Listen again.', 'Let\'s try once more.', 'No problem. One more time.', 'So close! Listen.', 'Take your time. Listen again.', 'It\'s okay. Let\'s do it slowly.', 'Good try. One more.'])); await wait(200); this.chk(); } await this.speak(o.tts || o.en, { gap: 650, rate: o.rate || Math.max(.7, rate() * (i ? .84 : .95)) }); this.chk();
        let a; try { a = await this.turn(); } finally { face && face.focus(false); } if (a.type !== 'said') return good ? { ok: true, clean: true, said: good.said, en: o.en } : { ok: false, skip: true }; if (a.blind) { face && face.nod(); face && face.setMood('smile'); await wait(500); face && face.setMood('rest'); this.chk(); return { ok: true, clean: i === 0, en: o.en }; }
        const en = o.en, r = MATCH.score(en, a.alts);
        if (r.s >= .68 && !good && !kid() && MATCH.missed(en, r.hit).length) { good = r; hit = r.hit; lab = SOFT; o = { ...o, res: heard(r) }; if (i === max - 1) max++; continue; }
        if (r.s >= .68 || good) { if (r.s >= .68) await this.cheer({ exact: r.s > .97 }, r, en); return { ok: true, clean: i === 0 || !!good, said: r.said, en }; }
        hit = r.s >= .2 ? r.hit : null; lab = hit ? '좋아요. 색칠된 단어를 또렷하게 말해 보세요' : /[가-힣]/.test(r.said) ? '괜찮아요. 저를 따라 노란 문장을 말해 보세요' : '한 번 더 듣고 천천히 말해 볼까요?'; o = { ...o, res: heard(r) };
      }
      return { ok: false, hit };
    }
    // 스스로 떠올려 말하게 하는 고리. clean: 도움 없이 한 번에 말했는지
    async drill(o, first) { o = { ...o, ko: N(o.ko), en: N(o.en) };
      let mode = first || 'try', tries = 0, res = null; const lab = o.lab || '영어로 말해 보세요';
      for (;;) {
        this.card({ ...o, lab, hint: mode === 'hint', canHint: true, words: mode === 'hint' ? o.more || o.words : o.words, res, ...(res ? { why: null, wrong: null } : {}) });
        const a = await this.turn(); res = null;
        if (a.type === 'skip') return { ok: false, skip: true };
        if (a.type === 'hint') { mode = 'hint'; continue; }
        if (a.type === 'model') { const e = await this.echo(o, 2); return { ...e, ok: e.ok, clean: false, skip: false }; }
        if (a.blind) return this.own1(o, mode === 'try' && !(o.words && S.level < 2)); const r = MATCH.score(o.en, a.alts), v = await this.judge(o, r); tries++; this.chk();
        if (v.ok) { if (!v.alt && !kid() && r.hit && MATCH.missed(o.en, r.hit).length) await this.echo({ ko: o.ko, en: o.en, named: o.named }, 1, r); else await this.cheer({ ...v, mem: mode === 'try' && !(o.words && S.level < 2) }, r, o.en); if (mode === 'try' && !(o.words && S.level < 2)) this.memo1 = (this.memo1 || 0) + 1; return { ok: true, clean: mode === 'try' && tries === 1, said: r.said }; }
        if (v.unsure) return this.unsure(o, r);
        if (!AI() && !kid() && S.level > 1 && !v.why && !o.wrong && !o.words && !o.more && !o.frame && r.s > .1 && MATCH.toks(r.said).length > 2) return this.own1(o, mode === 'try' && tries === 1, r.said); // 다르게 말했는데 뜻이 맞는지 앱이 알 수 없을 때는 틀렸다고 하지 않고 나란히 보여 준다
        if (tries >= 2) { const e = await this.echo(o, 1); if (!e.ok && !e.skip) await this.later(); return { ok: false, late: e.ok }; }
        res = h('div', {}, h('p', { class: 'heard' }, '이렇게 들렸어요: ' + r.said), v.why && v.why !== '좋아요' ? h('p', { class: 'sub' }, v.why) : null); mode = 'hint';
      }
    }
    async own1(o, alone, said) { // 휴대폰이 말소리를 확인하지 못할 때는 답을 들려주고 스스로 견주어 고르게 한다. 복습 날짜는 이 답으로 정한다
      const show = b => this.ask.replaceChildren(h('div', { class: 'ask' }, said ? [h('p', { class: 'heard', style: 'margin:0 0 6px' }, '내가 한 말: ', h('span', { class: 'en' }, said)), h('p', { class: 'lab' }, '이 말과 뜻이 비슷한가요?')] : h('p', { class: 'lab' }, '이렇게 말했나요?'), h('p', { class: 'en m' }, o.en)), b ? h('div', { class: 'acts pickend' }, b) : ''); show(null); this.noMic = '들어 보세요'; this.micState('off');
      try { await this.speak(o.en); this.chk(); this.noMic = '골라 주세요'; this.micState('off'); show([h('button', { class: 'go', onclick: () => this.give({ type: 'yes' }) }, said ? '네, 비슷해요' : '네, 똑같아요'), h('button', { onclick: () => this.give({ type: 'no' }) }, said ? '다시 해 볼게요' : '조금 달랐어요')]); { const e = this.ask.querySelector('.pickend'); e && e.scrollIntoView({ block: 'nearest' }); }
        const a = await new Promise((ok, no) => { this.res = ok; this.rej = no; }); this.chk(); const y = a.type === 'yes'; if (y) { face && face.setMood('smile'); await wait(350); face && face.setMood('rest'); this.chk(); this.noMic = null; return { ok: true, clean: !!alone, said: o.en }; } }
      finally { this.noMic = null; }
      const e = await this.echo(o, 1); return { ok: !!e.ok, clean: false, skip: false };
    }
    async unsure(o, r) { this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'lab' }, '지금은 확인하지 못했어요. 본보기와 비교해 보세요'), h('p', { class: 'en m' }, o.en), h('p', { class: 'heard' }, '내가 한 말: ' + r.said))); await this.speak(o.en); await wait(900); this.chk(); return { ok: false, unsure: true }; }
    // 물음에 내 생각으로 먼저 답하고, 오늘 배울 말은 그다음에 소리 내어 해 본다
    async reply(t) {
      const ko = h('button', { onclick: () => { const k = this.ask.querySelector('.ask'); ko.remove(); k.append(h('p', { class: 'k' }, t.ko)); } }, '무슨 말을 할지 보기');
      this.card({ ko: '', en: t.en, lab: '내 생각대로 대답해 보세요', extra: ko }); const a = await this.turn({ long: true }); if (a.type === 'skip') return { ok: false, skip: true };
      if (a.type !== 'said') { const e = await this.echo(t, 1); return { ...e, clean: false, skip: false }; }
      const r = MATCH.score(t.en, a.alts), v = await this.judge({ ...t, mode: 'reply', q: t.t }, r); this.chk(); if (v.unsure) return this.unsure(t, r);
      if (v.ok) { await this.cheer(v, r, v.alt && S.level < 5 ? '' : t.en); if (r.s >= .72 || S.level > 4) return { ok: true, clean: true }; }
      const e = await this.echo({ ...t, why: v.ok ? '이렇게도 말해요.' : v.why }, 1); return { ok: v.ok || e.ok, clean: v.ok, skip: false };
    }
    // 받아치기: 상대 말에 바로 반응하는 말을 틀과 함께 한 번, 틀 없이 한 번
    async moves() {
      const has = (m, t) => { const s = ' ' + MATCH.toks(t).join(' ') + ' '; return m.k.some(k => s.includes(' ' + MATCH.toks(k).join(' ') + ' ')); }, more = (m, t) => MATCH.toks(t).length - MATCH.toks(m.c.replace(/_+|…/g, '')).length >= 2;
      const P = MOVES.filter(m => m.lv <= S.level && m.lv >= S.level - (S.level < 5)), B = S.mv = S.mv || { i: 0, miss: [] }, list = MOVES.filter(m => B.miss.includes(m.id)).slice(0, 1); while (list.length < 2) { const m = P[(B.i * 5 + 2) % P.length] ; B.i++; if (!list.includes(m)) list.push(m); }
      this.mv = list.map(m => ({ c: m.c, used: t => has(m, t) })); this.gap = []; await this.lead('move');
      for (const k of [0, 1]) for (const [mi, m0] of list.entries()) { const m = k && m0.q2 ? { ...m0, q: m0.q2, qk: m0.qk2, ex: m0.ex2 } : m0;
        let nudge = ''; for (let n = 0; n < 2; n++) {
          if (!n) { this.last = m.q; const txt = h('button', { class: 'peek', onclick: e => e.currentTarget.replaceWith(h('div', {}, h('p', { class: 'en' }, m.q), h('p', { class: 'ko' }, m.qk))) }, '글자 보기'); this.cap.replaceChildren(h('div', { class: 'line' }, h('div', {}, h('p', { class: 'sub' }, `받아치기 ${k * 2 + mi + 1} / 4`), txt), this.hearBtn(() => m.q))); }
          this.card({ ko: m.g, en: m.ex, why: nudge || (k ? null : m.ck), frame: k && !n ? null : m.c, lab: k ? '이번엔 바로 받아쳐 보세요' : '이 말로 시작해서 내 말을 붙여 보세요' });
          if (!n) { this.micState('off'); await this.speak(m.q); this.chk(); } this.t9 = Date.now(); this.t8 = 0;
          const a = await this.turn({ long: true }); if (a.type === 'skip') break; if (a.type !== 'said') { await this.echo({ en: m.ex }, 1); break; }
          if (this.t8 && k && !n) this.gap.push(this.t8 - this.t9); const t = a.alts[0], hit = has(m, t), good = hit && more(m, t);
          if (!good && !n) { nudge = hit ? '좋아요. 한 문장만 더 붙여 볼까요?' : '이 말을 넣어 보세요'; continue; }
          const r = MATCH.score(m.ex, a.alts), v = AI() ? await this.judge({ mode: 'reply', ko: '연습하는 말하기: ' + m.g, en: m.ex, q: m.q }, r) : { ok: good, alt: true }; this.chk(); if (v.unsure) break;
          B.miss = B.miss.filter(i => i !== m.id); if (!hit || !v.ok) B.miss.push(m.id); save();
          if (v.ok && hit) { await this.cheer(v, r, v.alt ? '' : t); await this.speak(rot('react', ['Good point!', 'Ha, I understand you!', 'I hear you.', 'I loved that.'])); this.chk(); } else await this.echo({ en: m.ex, why: v.ok ? '뜻은 잘 통해요. 이 말로 시작하면 이렇게 돼요.' : v.why }, 1); break;
        }
      }
      const g = this.gap.filter(x => x > 0); if (g.length > 1) { const s = Math.round(g.reduce((a, b) => a + b, 0) / g.length / 100) / 10; this.fast = [s, S.gap0]; if (!S.gap0) S.gap0 = s; save(); }
    }
    async later() { this.busyT = 1; this.micState('off'); this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'k' }, '괜찮아요. 이 말은 다음에 또 해 봐요.'))); await wait(1200); this.chk(); }
    put(c) { c = { ...c, ko: plain(c.ko), en: plain(c.en) }; const e = S.cards.find(x => x.en === c.en); if (e) { if ((c.hard || c.src === 'fix') && (e.out || e.shelf)) { Object.assign(e, { out: false, shelf: false, seen: false, box: 0, due: day(1), d: day(), at: undefined, hard: true }); shelve(); } return e; } const n = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), box: 0, due: day(1), d: day(), ...c }; S.cards.push(n); shelve(); return n; }
    async review(list, more) {
      if (!more) { if (list.length > 1) await this.lead('warm'); else await this.say('Let\'s warm up. Can you say this in English?', '몸풀기예요. 영어로 말해 볼까요?'); }
      for (const c of list) {
        const fix = c.src === 'fix', early = c.due > day(), L0 = !fix && c.box > 1 && window.LESSONS.find(l => l.id === c.src), V = L0 && L0.vary, x = V && L0.turns[V.b].en === N(c.en) && V.v[c.box % 3]; // 오래된 문장은 낱말을 바꿔 꺼낸다
        const LL = !fix && !x && window.LESSONS.find(l => l.id === c.src), q = LL && lines(LL).find(t => t.ko === N(c.ko)); if (q) await this.say(q.t, q.tk, { tag: `지난번 장면 · ${LL.title}` }); // 진짜 대화처럼 상대의 말을 듣고 떠올린다
        else if (fix && !this.fx1) { this.fx1 = 1; await this.say('Now, one you fixed before.', '이번엔 전에 고친 말이에요.'); } else this.cap.replaceChildren(h('p', { class: 'sub' }, fix ? '전에 고친 말' : x ? `지난번 문장 · ${L0.title}` : '전에 내가 한 말'));
        const r = await this.drill(x ? { ko: x.ko, en: x.en, words: x.w, lab: '배운 문장을 바꿔 말해 보세요' } : { ko: fix ? c.kr || '' : c.ko, en: c.en, wrong: fix ? c.ko : null, why: fix ? c.why : null, lab: fix ? '이번엔 자연스럽게 말해 보세요' : q ? '클레어 말에 영어로 대답해 보세요' : '영어로 뭐라고 했죠?' });
        if (r.skip || r.unsure || r.clean && early) continue; // 확인 못 했거나 날짜 전에 미리 맞힌 것은 간격을 늘리지 않는다
        grade(c, r.clean); save(); this.rev = (this.rev || 0) + (r.clean ? 1 : 0);
      }
    }
    async askName() { // 음성 인식은 한국 이름을 자주 틀려서, 이름만은 글자로 받는다
      S.askN = 1; save(); this.micState('off'); const got = await new Promise((ok, no) => { this.rej = no; nameBox(ok); }); this.chk(); return got;
    }
    async ask1(t) { // 한 마디 안에서 장면이 바뀌면 둘로 나누고 사이에 알려 준다
      const a = t.t.split(' ... '), k = t.tk.split(' ... '); if (this.l.id === '2-1' && face && !this.cls) { const T = this.l.turns.map(x => x.t); if (T.indexOf(t.t) <= T.findIndex(x => x.includes(' ... '))) face.setScene(null); } // 전화로 예약하는 동안은 아직 식당이 아니다
      if (a.length < 2 || k.length < 2) return this.say(t.t, t.tk);
      await this.say(a[0], k[0]); await wait(500); this.place(this.stages[this.si]); this.cap.replaceChildren(h('p', { class: 'k' }, CUT[this.l.id] || '잠시 뒤')); await wait(1500); this.chk(); await this.say(a[1], k[1]);
    }
    async guided(from, to) {
      const L = this.l, easy = S.level <= 2 && !S.done[L.id], twice = easy && this.mode === 'full' && !this.one; // 처음 배울 때는 먼저 모두 따라 말하고, 그다음 글자 없이 이어서 한다
      const tally = r => { const u = S.cur && S.cur.id === L.id ? S.cur : null; if (!r.skip && !r.unsure && u) { u.tr = u.tr || [0, 0]; u.tr[0]++; if (r.ok) u.tr[1] += r.clean ? 1 : easy ? .5 : 0; } };
      for (let i = from; i < to; i++) {
        let t = lines(L)[i], got = false; const nb = window.BOARD && BOARD[L.id] && BOARD[L.id].tip[i], own = nb && window.LESSONS.find(x => x.id === L.id); await this.ask1(t);
        if (/Minsu/.test(L.turns[i].en) && !S.name && !S.askN && !kid()) { got = await this.askName(); t = lines(L)[i]; } let r, en = t.en;
        if (easy) {
          r = await this.echo({ ...t, note: own && own.turns[i].t === L.turns[i].t ? nb : '' }, 2); en = r.en || en; if (!r.ok && !r.skip) await this.later();
        } else if (S.level > 2 && AI() && (S.level > 4 || /\?/.test(t.t))) r = await this.reply(t);
        else r = await this.drill(t);
        if (!twice) tally(r);
        if (got && r.ok) await this.say(`Nice to meet you, ${S.name}!`, '만나서 반가워요!');
        this.put({ ko: t.ko, en, src: L.id, named: t.named, ...(L.vary && L.vary.b === i ? { key: 1 } : {}), ...(r.skip || r.unsure || r.ok && r.clean ? {} : { hard: true }) }); S.prog[L.id] = i + 1; save();
      }
      if (!twice) return; await this.lead('two');
      this.stageEl.textContent = '안 보고 말하기'; for (const t of lines(L)) { await this.ask1(t); const r = await this.drill({ ...t, lab: '클레어에게 대답해 보세요' }); tally(r); if (!r.skip && !r.unsure && !r.clean) { const c = this.put({ ko: t.ko, en: t.en, src: L.id, named: t.named }); c.hard = true; shelve(); } save(); }
    }
    async vary() { // 같은 틀에 낱말만 바꿔 스스로 문장을 만든다. 도움은 하나씩 줄어든다
      const V = this.l.vary; await this.lead('vary');
      const B = lines(this.l)[V.b]; for (const [i, x] of V.v.entries()) {
        if (B) put(this.cap, h('p', { class: 'sub' }, `바꿔 말하기 ${i + 1} / ${V.v.length} · 배운 문장`), i ? null : h('p', { class: 'en' }, B.en), h('p', { class: i ? 'k' : 'ko' }, B.ko));
        const r = await this.drill({ ko: x.ko, en: x.en, frame: i ? null : V.f, words: S.level < 2 ? fill(V.f, x) : i < 2 ? x.w : '', more: x.w, lab: ['빈칸에 넣어 말해 보세요', '문장을 통째로 말해 보세요', S.level < 2 ? '낱말을 보고 한 문장으로 말해 보세요' : '이번엔 혼자 말해 보세요'][i] });
        if (!r.skip && !r.unsure && !r.clean) this.put({ ko: x.ko, en: x.en, src: this.l.id, hard: true }); save();
      }
    }
    async mine() { // 배운 문장을 내 이야기로 바꿔 말하기
      const L = this.l, me = L.me || ['이 상황에서 내가 꼭 하고 싶은 말을 해 보세요', 'I want to ___.'], twin = S.level > 2 && L.vary && !/\?|^You\b/.test(L.vary.f) && L.turns.some(t => { const f = MATCH.toks(me[1].replace(/_+/g, ' ')), e = MATCH.toks(t.en); return f.length > 2 && f.every(w => e.includes(w)); }), [task, frame] = twin ? ['방금 연습한 틀로 진짜 내 이야기를 해 보세요', L.vary.f] : me; await this.lead('mine');
      for (let k = 0; k < 2; k++) {
        this.card({ lab: '내 이야기로 말해 보세요', ko: task, frame, en: frame }); const a = await this.turn({ long: true });
        if (a.type === 'skip') return;
        if (a.type === 'model') { const s = await this.how(true); if (s) return; continue; }
        const r = { said: a.alts[0], s: 0 }, v = await this.judge({ mode: 'own', ko: task, en: frame }, { ...r, s: .2 }); this.chk(); if (v.unsure) return;
        if (!v.ok) { this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'lab' }, '조금만 더 말해 볼까요?'), h('p', {}, v.why || '문장 틀에 내 이야기를 넣어 보세요.'))); await wait(2000); this.chk(); continue; }
        const en = v.better || r.said, same = MATCH.score(en, r.said).s >= .97; await this.cheer(v, r); if (!same) await this.echo({ en, ko: v.ko }, 2);
        if (v.ko && !this.cared) { this.put({ ko: v.ko, en, src: 'me' }); save(); } return;
      }
    }
    // AI가 없을 때도 내 말로 답하고, 선생님이 그 말에 맞춰 받아 준다. 짧은 답은 문장으로 늘려 주고, 틀림없는 것만 고쳐 준다
    topics() { const M = S.my || {}; return mix(pool().filter(l => (l.lv === S.level || l.lv === S.level - 1) && CHAT.of(l.id).length)).map(l => ({ id: l.id, n: CHAT.of(l.id).filter((t, i) => M[l.id + ':' + i]).length })).sort((a, b) => a.n - b.n).slice(0, 2).flatMap(l => CHAT.of(l.id).map((t, i) => ({ t, id: l.id + ':' + i, old: M[l.id + ':' + i] })).filter(x => band() === 'adult' || !CHAT.grown(x.t))); }
    async open(max = 3, list = null) {
      const L = this.l, M = S.my = S.my || {}, key = i => L.id + ':' + i, Q = list || CHAT.of(L.id).map((t, i) => ({ t, i, id: key(i), old: M[key(i)] })).filter(x => band() === 'adult' || !CHAT.grown(x.t)).sort((a, b) => (a.old ? 1 : 0) - (b.old ? 1 : 0) || a.i - b.i).slice(0, max), fixes = []; if (!Q.length) return; await this.lead('open'); let dug = 0;
      let topic = ''; for (const { t, id, old } of Q) {
        const tp = id.split(':')[0]; if (topic && tp !== topic) { this.ask.replaceChildren(); await this.say(...rot('next', [["Let's talk about something else.", '다른 이야기를 해 볼까요?'], ['Okay, new topic!', '자, 새로운 이야기예요!'], ['Here comes a different question.', '이번엔 다른 질문이에요.']])); } topic = tp;
        await this.say(t.q, t.qk); let said = '', all = [], asked = t.q, out = false;
        for (let n = 0; n < 2; n++) {
          const slot = h('div', { class: 'helps', hidden: true }, h('p', { class: 'sub' }, '이렇게 말해도 돼요. 누르면 들려줘요'), h('button', { onclick: () => this.again(t.ex, Math.max(.7, rate() * .85)) }, h('b', { class: 'en' }, t.ex), h('span', {}, t.exk))), hb = n ? null : h('button', { onclick: () => this.helpNow && this.helpNow() }, '할 말 보기');
          this.want = null; this.helpNow = n ? null : () => { this.helpNow = null; slot.hidden = false; if (hb) hb.remove(); this.panel.scrollTop = 0; };
          this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'lab' }, n ? '한 문장만 더 붙여 볼까요?' : '내 이야기로 대답해 보세요'), S.level < 3 || this.deaf ? h('p', { class: 'en m hint', style: 'letter-spacing:0' }, n ? 'Because ___.' : t.frame) : null, h('p', { class: 'en heard live', hidden: true })), slot, h('div', { class: 'acts', style: 'margin-top:8px' }, hb, this.deaf && !this.typing ? h('button', { onclick: () => { this.once = this.typing = true; this.controls(true); const i = $('#say'); i && i.focus(); } }, '적어서 대답하기') : null, h('button', { onclick: () => this.give({ type: 'skip' }) }, '넘어가기')));
          const ht = setTimeout(() => { const v = this.ask.querySelector('.live'); if (this.helpNow && v && v.hidden && !($('#say') && $('#say').value)) this.helpNow(); }, S.level < 2 ? 4000 : 7000); let a; this.said0 = 1; try { a = await this.turn({ long: true }); } finally { this.said0 = 0; clearTimeout(ht); this.helpNow = null; if (this.once) { this.once = this.typing = false; this.controls(false); } }
          if (a.type !== 'said') { out = !n; break; } if (a.blind) break;
          const x = a.alts[0].trim(); if (this.cared) { await this.say('Thank you for telling me. You matter. Please talk to someone you trust, or call one-oh-nine.', '말해 줘서 고마워요. 당신은 소중해요. 믿을 수 있는 사람에게 말하거나 109에 전화해 주세요.', { show: true }); return; }
          if (!n && (/[가-힣]/.test(x) || !MATCH.toks(x).length || /^\W*(?:(?:i )?(?:don'?t|do not) (?:know|understand)|no idea|pardon|sorry|what|um+|uh+)\W*$/i.test(x) || CHAT.lost(x) || /^(?:wh|how)/i.test(t.q) && /^\W*(?:yes|yeah|no|ok|okay|good|hello|hi)\W*$/i.test(x) && !/^how (?:is|was|are|do you feel)/i.test(t.q))) { this.sents--; await this.echo({ en: t.ex, ko: t.exk, why: /[가-힣]/.test(x) ? '영어로는 이렇게 말해 볼 수 있어요' : '이렇게 말해 볼 수 있어요' }, 1); break; }
          all.push(x); this.tw = (this.tw || 0) + MATCH.toks(x).length; this.tn = (this.tn || 0) + 1; const f = CHAT.fix(x); if (f && fixes.length < 2) fixes.push(f);
          if (!n) { said = x; const w = S.level < 3 && CHAT.full(t, x); if (w) { await this.echo({ en: w, why: '좋아요! 온전한 문장으로도 말해 볼까요?' }, 1); all[0] = w; break; } }
          if (n || S.level < 3 || dug || MATCH.toks(x).length > 6 || /\bbecause\b/i.test(x)) break; dug = 1; await this.say(rot('why', ['Oh, why is that?', 'Tell me a little more.', 'Interesting. How come?']), ({ 'Oh, why is that?': '오, 왜 그래요?', 'Tell me a little more.': '조금만 더 말해 주세요.', 'Interesting. How come?': '흥미롭네요. 어째서요?' })[this.last] || '');
        }
        if (out) continue; const me = all.join(' '), r = CHAT.reply(t, said), hurt = /마음이 아프|힘드시겠/.test(r.ko);
        if (me && !hurt) { M[id] = me.slice(0, 160); save(); } { const n = MATCH.toks(me).length; if (hurt || CHAT.back(said)) { if (this.best && !this.best.mine && all.includes(this.best.t)) this.best = null; } else if (n > 2 && n < 16 && me !== said && all.length < 2 && !(this.best && this.best.n >= n && (this.best.mine || this.best.n > 4))) this.best = { t: me, n, mine: 1 }; }
        const mine = me ? h('div', { class: 'ask' }, h('p', { class: 'lab' }, '내가 한 말'), h('p', { class: 'en k' }, neat(me)), old && old !== me ? h('p', { class: 'heard' }, '지난번에는: ', h('span', { class: 'en' }, neat(old))) : null) : null; this.ask.replaceChildren(...(mine ? [mine] : []));
        if (/\b(?:and|how about|what about) you\W*$/i.test(me)) { this.asked = true; await this.say("Me? I'm an AI, so I just love hearing your stories.", '저요? 저는 AI라서 이야기 듣는 게 제일 좋아요.', { keep: true }); }
        await this.say(r.en, r.ko, { keep: true }); await wait(500); this.chk();
      }
      if (fixes.length) await this.lead('one'); for (const f of fixes) { this.put({ ko: f.said, kr: '', en: f.better, why: f.why, src: 'fix' }); save(); const r = await this.drill({ ko: '', en: f.better, wrong: f.said, why: f.why, now: true, lab: '아까 한 말을 고쳐 볼게요' }); this.fixes.push({ ...f, ok: r.ok ? 1 : 0 }); if (r.ok) this.mended = (this.mended || 0) + 1; }
    }
    async how(simple) { // 한국말로 물어보면 영어로 알려 주고, 바로 말해 본다
      this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'lab' }, '영어로 바꿔 줄게요'), h('p', { class: 'k' }, PF.koListen === false ? '하고 싶은 말을 한국말로 써 보세요' : '하고 싶은 말을 한국말로 해 보세요'), h('p', { class: 'heard live', hidden: true })),
        h('div', { class: 'acts', style: 'margin-top:8px' }, h('button', { onclick: () => this.give({ type: 'help' }) }, '할 말 추천받기'), h('button', { onclick: () => this.give({ type: 'skip' }) }, '돌아가기')));
      const a = await this.turn({ long: true, lang: 'ko' }); if (a.type === 'skip') return null; if (a.type === 'said') { this.sents--; this.words = Math.max(0, this.words - MATCH.toks(a.alts[0]).length); }
      this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'lab' }, a.type === 'said' ? a.alts[0] : ''), h('p', {}, '영어로 바꾸고 있어요'))); let m;
      try { m = PROMPT.parseHow(await Promise.race([askAI('/how', { lesson: this.l, level: S.level, teen: band() === 'teen', q: simple && this.l.me ? this.l.me[0] : this.last, ko: a.type === 'said' ? a.alts[0] : '' }), wait(12000).then(() => { throw 0; })])); } catch (e) { m = {}; }
      this.chk(); if (!m.en) { toast('지금은 바꾸지 못했어요. 다시 해 볼까요?'); return null; }
      const e = await this.echo({ en: m.en, ko: m.ko, why: m.tip }, 2); if (e.skip) return null; if (m.ko && !this.cared) { this.put({ ko: m.ko, en: m.en, src: 'ask' }); save(); } return m;
    }
    // o.hi: 지난 이야기를 이어 묻는 짧은 안부. o.max: 내가 말할 차례 수
    async talk(o = {}) { // 인터넷은 되는데 말소리만 못 알아듣는 휴대폰이면 자유 대화는 글자로 한다
      if (!this.deaf || this.typing) return this.free(o); this.typing = true; this.controls(false); try { return await this.free(o); } finally { this.typing = false; if (!this.dead) this.controls(false); }
    }
    async free(o = {}) {
      const L = this.l, hist = [], max = o.hi ? 2 : o.max || 11, rc = o.hi ? [] : this.rc || [], used = this.rcUsed = this.rcUsed || new Set(); const soft = S.level < 2 && Object.keys(S.days).filter(k => k !== day()).length < 7, card = L && L.help && S.level < 2 && !o.hi && !o.chat ? h('div', { class: 'helps' }, h('p', { class: 'sub' }, '이렇게 시작해 보세요. 한 단어만 말해도 괜찮아요'), L.help.map(([e, k]) => h('button', { onclick: () => this.again(e.replace(/___/g, '...'), Math.max(.7, rate() * .85)) }, h('b', { class: 'en' }, e), h('span', {}, k)))) : null; const plain = this.f1 && !o.chat, aid = new Set(); let met = [], n = 0, won = null; this.gl = h('div', { class: 'goals' }, (o.chat ? mix(['오늘 먹은 것', '요즘 빠진 것', '이번 주말 계획', '가고 싶은 곳', '재밌게 본 영화', '오늘 웃긴 일', '좋아하는 노래', '어릴 때 이야기', '날씨와 계절']).slice(0, 3) : soft ? L.goals.slice(0, 2) : L.goals).map(g => h('span', {}, g)), this.askEl = h('span', {}, '궁금한 것 물어보기'));
      if (plain) this.gl.hidden = true; if (o.hi) this.gl.hidden = true; else if (!o.chat) { await this.lead(o.back ? 'back' : 'talk');
      this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'lab' }, o.back ? L.title + ' · 새로운 상황' : '새로운 상황'), h('p', { class: 'k' }, L.twist), o.back ? h('p', { class: 'sub' }, '그때 배운 말도 떠올려 보세요: ' + lines(L).filter((t, i) => i === (L.vary ? L.vary.b : 0) || i === (L.vary && L.vary.b === 1 ? 3 : 1)).map(t => `“${t.ko}”`).join(' ')) : null, h('div', { style: 'height:8px' }), this.gl), L.help && S.level < 4 && !plain ? h('div', { class: 'helps' }, h('p', { class: 'sub' }, '이 말이 도움이 돼요'), L.help.map(([e, k]) => h('div', { class: 'hp' }, h('b', { class: 'en' }, e), h('span', {}, k)))) : ''); await wait(L.help && S.level < 3 ? 2200 : 3800); this.chk();
        if (L.help && S.level < 3 && !plain) for (const [i, [e]] of L.help.entries()) { const b = this.ask.querySelectorAll('.hp')[i]; b.classList.add('now'); await this.speak(e.replace(/___/g, '...'), { rate: Math.max(.7, rate() * .88) }); b.classList.remove('now'); this.chk(); await wait(500); } }
      let fixEl = null; const tw = o.hi ? (S.level < 3 ? h('p', { class: 'sub' }, '짧게 인사만 나눠요. 한 단어로 대답해도 돼요.') : '') : h('p', { class: 'sub now' }, o.chat ? '이런 이야기도 좋아요' : L.twist);
      for (;;) {
        if (!n) this.cap.replaceChildren(); face && face.look(true); this.ask.replaceChildren(...(fixEl ? [fixEl] : []), tw, this.gl); this.busyT = 1; this.micState(this.typing ? 'off' : 'think'); if (this.typing) this.cap.replaceChildren(h('p', { class: 'sub' }, '클레어가 생각하고 있어요'));
        let spoken = null, sayP = null; const body = { lesson: { id: L.id, scene: L.scene, twist: L.twist, role: L.role, goals: L.goals, tw: L.tw, turns: L.turns, title: L.title, me: L.me, sig: L.sig, vary: L.vary && { f: L.vary.f } }, level: S.level, history: hist, teen: band() === 'teen', hi: !!o.hi, chat: !!o.chat, back: !!o.back, hook: o.hi || o.chat ? this.hook || '' : '', again: !!S.done[L.id], recall: [...(o.hi ? [] : (this.mv || []).slice(0, 1).map(m => m.c.replace(/_+/g, '…'))), ...rc.map(c => c.en)].slice(0, 3), asked: band() === 'adult' ? (S.qs || []).slice(-12) : [], focus: slip(), memo: band() === 'teen' ? [] : S.memo.map(m => m.t ? DAY(m.d) + ': ' + m.t : m), now: DAY(day()) + ', ' + ['night', 'morning', 'afternoon', 'evening'][Math.floor(new Date().getHours() / 6)], last: !this.cared && n >= (o.chat ? max : Math.min(9, max)), leave: !o.hi && (n === 2 || n === 5 || o.chat && n === 9) && !this.asked };
        let hum = null; const me = n && hist[hist.length - 1].text, th = me && !this.cared && PF.canSpeak && !/\b(die[ds]?|dead|death|sad|sick|ill|hurts?|lost|lose|cancer|hospital|fired|cry|cried|funeral|passed|divorced?|lonely|afraid|scared|worr\w+|sorry|stress\w*|hard|tired|depress\w*)\b/i.test(me) && this.hummed !== n - 1 ? setTimeout(() => { if (spoken || !live || this.dead) return; this.hummed = n; hum = this.speak(MATCH.asks(me) ? rot('hq', ['Let me think.', 'Good question.', 'Hmm, let me see.']) : MATCH.toks(me).length > 5 ? rot('hl', ['I see.', 'Oh, okay.', 'Right.', 'Mm, I see.']) : rot('hs', ['Okay.', 'Mm-hm.', 'Oh, okay.'])).then(() => { if (!spoken && live && !this.dead && face) face.look(true); }); }, 1600) : 0; // 답이 늦으면 사람처럼 짧게 받아 준다. 힘든 이야기에는 하지 않는다
        let live = true; const onText = t => { if (!live) return; const s = PROMPT.sayDone(t); if (s && !spoken && !this.dead) { spoken = s; this.busyT = 0; this.micState('off'); this.cap.replaceChildren(this.capEn(s, later())); this.last = s; clearTimeout(th); sayP = Promise.resolve(hum).then(() => !this.dead && this.sayCut(s)).finally(() => this.bare()); } };
        let raw; try { raw = await Promise.race([askAI('/talk', body, onText), wait(30000).then(() => { throw { code: 'slow' }; })]); } catch (e) { live = false; clearTimeout(th); this.chk(); if (hum) await hum; if (sayP) await sayP; if (o.hi) return; const r = await this.retry(e); if (r === 'open') { await this.open(o.chat ? 6 : 3, o.chat ? this.topics() : null); return; } if (r) continue; return; }
        clearTimeout(th); if (hum && !sayP) await hum; this.chk(); const m = PROMPT.parse(raw); if (!m.say) { if (o.hi) return; const r = await this.retry({}); if (r === 'open') { await this.open(o.chat ? 6 : 3, o.chat ? this.topics() : null); return; } if (r) continue; return; } if ((o.hi || o.chat) && this.hook && !n) { S.hook = null; save(); remind(); }
        const k = m.ko ? (koOn() ? h('p', { class: 'ko' }, m.ko) : h('button', { class: 'peek', onclick: e => e.currentTarget.replaceWith(h('p', { class: 'ko' }, m.ko)) }, '뜻 보기')) : '';
        this.busyT = 0; this.micState('off'); put(this.cap, this.capEn(m.say, later() && !(spoken && !this.cap.querySelector('.hid'))), k); this.last = m.say; hist.push({ who: 'claire', text: m.say }); if (band() === 'adult' && !this.cared && /\?/.test(m.say) && n < 9) { const q = ((m.say.match(/[^.!?]+\?/g) || []).pop() || '').trim(); if (q.length > 12) this.qs = [...(this.qs || []), q.slice(0, 110)]; }
        fixEl = null; if (m.fix && n && !this.cared) { if (this.fixes.length < 6 && !this.fixes.some(f => f.better === m.fix.better)) { this.fixes.push(m.fix); if (m.type && !m.fix.kor) S.err = [...S.err, { d: day(), y: m.type }].slice(-40); this.put(m.fix.kor ? { ko: m.fix.ko || m.fix.said, en: m.fix.better, src: 'ask' } : { ko: m.fix.said, kr: m.fix.ko, en: m.fix.better, why: m.fix.why, src: 'fix' }); save(); } const ans = h('p', { class: 'en' }, m.fix.better); fixEl = S.level < 3 || m.fix.kor || !m.fix.why || !m.type ? h('div', { class: 'fix' }, h('span', {}, m.fix.kor ? '영어로는 이렇게 말해요' : '이렇게 말하면 더 자연스러워요'), ans, m.fix.why ? h('span', {}, m.fix.why) : null) : h('div', { class: 'fix' }, h('span', {}, '스스로 고쳐 볼까요? ' + m.fix.why), h('p', { class: 'en', style: 'font-weight:400' }, m.fix.said), h('button', { class: 'peek', onclick: e => e.currentTarget.replaceWith(ans) }, '고친 문장 보기')); if (plain) fixEl = null; }
        if (!o.chat) met = [...new Set([...met, ...m.goals])]; [...this.gl.children].slice(0, -1).forEach((e, i) => e.className = met.includes(i + 1) ? 'ok' : '');
        if (m.memo && band() === 'adult') { S.memo = [...S.memo.filter(x => (x.t || x) !== m.memo), { d: day(), t: m.memo.slice(0, 120) }].slice(-8); save(); }
        if (m.next && band() === 'adult') { S.hook = { d: day(), ko: m.next.slice(0, 40) }; save(); remind(); }
        this.ask.replaceChildren(...(fixEl ? [fixEl] : []), tw, this.gl);
        if (sayP) await sayP; else await this.sayCut(m.say); this.bare(); this.chk();
        if (m.care && !this.cared) { this.cared = true; this.careN = Math.max(11, n + 6); this.care(); }
        const bye = !o.hi && m.end && n && /\b(?:good ?bye|bye|see you|(?:have|got|need|gotta) (?:to )?go)\b/i.test(hist.filter(x => x.who === 'me').pop().text); if (bye) this.left = 1;
        if (m.end && (bye || n >= Math.min(3, max) && !/\?/.test(m.say)) || n >= (this.cared ? this.careN || 11 : max)) { await wait(700); this.met = met.length; return; }
        let en = null;
        for (;;) {
          const hs = S.level < 3 && !this.cared ? m.help || [] : [], slot = h('div', { class: 'helps', hidden: true }, h('p', { class: 'sub' }, '이렇게 말해도 돼요. 누르면 들려줘요'), hs.map(([e, k]) => h('button', { onclick: () => this.again(e.replace(/\.\.\./g, ''), Math.max(.7, rate() * .85)) }, h('b', { class: 'en' }, e), h('span', {}, k)))), hb = hs.length ? h('button', { onclick: () => this.helpNow() }, '할 말 보기') : null, now = plain && n && hs.length;
          this.helpNow = hs.length ? () => { this.helpNow = null; slot.hidden = false; hb.remove(); this.helped = (this.helped || 0) + 1; this.panel.scrollTop = 0; if (card) card.remove(); } : null; // 막힌 사람에게는 대답 두 가지를 보여 준다. 먼저 스스로 생각할 틈을 준다
          this.ask.replaceChildren(slot, ...(card && !n ? [card] : []), ...(won ? [won] : []), ...(fixEl ? [fixEl] : []), tw, this.gl, h('p', { class: 'en heard live ask', hidden: true, style: 'margin:0' }), h('div', { class: 'acts', style: 'margin-top:2px' }, hb, h('button', { onclick: () => this.give({ type: 'help' }) }, '영어로 어떻게 말해요?'), n >= 3 || o.hi ? h('button', { onclick: () => this.cared ? this.hang() : this.give({ type: 'skip' }) }, this.cared ? '수업 마치기' : o.hi ? '넘어가기' : '그만하기') : null));
          if (now) { this.helpNow(); this.helped--; } const ht = setTimeout(() => { const v = this.ask.querySelector('.live'); if (this.helpNow && v && v.hidden && !($('#say') && $('#say').value)) this.helpNow(); }, S.level < 2 ? 4500 : 7000); let a; try { a = await this.turn({ long: true }); } finally { clearTimeout(ht); this.helpNow = null; } if (a.type === 'skip') { this.met = met.length; return; }
          if (a.type === 'said') { en = a.alts[0]; break; }
          const m2 = await this.how(); if (m2) { en = m2.en; break; }
        }
        const c = rc.find(c => !used.has(c) && MATCH.score(c.en, [en]).s >= .72); won = null; if (c) { used.add(c); grade(c, true); save(); won = h('p', { class: 'good' }, '배운 말을 스스로 썼어요: ', h('span', { class: 'en' }, c.en)); }
        if (!won && o.back) { const u = lines(L).find(t => !aid.has(t.en) && MATCH.score(t.en, [en]).s >= .72) || L.vary && !aid.has('f') && inOrder(L.vary.f, en) && { en: L.vary.f.replace(/_+/g, '…').replace(/…\./g, '…'), f: 1 }; if (u) { aid.add(u.f ? 'f' : u.en); this.reuse = (this.reuse || 0) + 1; won = h('p', { class: 'good' }, '그때 배운 말을 스스로 썼어요: ', h('span', { class: 'en' }, u.en)); } }
        if (!won && !o.hi) { const m = (this.mv || []).find(m => !m.done && m.used(en)); if (m) { m.done = 1; won = h('p', { class: 'good' }, '배운 말을 스스로 썼어요: ', h('span', { class: 'en' }, m.c.replace(/_+/g, '…'))); }
          else { const g = o.chat ? null : (L.help || []).find((p, i) => !aid.has(i) && MATCH.score(p[0].replace(/_+/g, ' '), [en]).s >= .6 && aid.add(i)); if (g) won = h('p', { class: 'good' }, '방금 본 말을 바로 썼어요: ', h('span', { class: 'en' }, g[0].replace(/_+/g, '…'))); } }
        if (!o.hi) { this.tw = (this.tw || 0) + MATCH.toks(en).length; this.tn = (this.tn || 0) + 1; }
        if (MATCH.asks(en)) { this.asked = true; this.askEl.className = 'ok'; }
        hist.push({ who: 'me', text: en }); n++;
      }
    }
    care() { this.quiet(); sheet(h('h2', {}, '지금 도움이 필요하면 전화하세요'), h('p', { class: 'sub' }, '영어보다 내 마음과 안전이 먼저예요. 클레어는 AI라서 위급할 때 직접 도울 수 없어요.'), h('a', { class: 'btn wide', href: 'tel:109' }, '109 자살 예방 상담 전화'), band() === 'teen' ? h('a', { class: 'btn lite wide', href: 'tel:1388' }, '1388 청소년 상담 전화') : null, h('a', { class: 'btn lite wide', href: 'tel:119' }, '119 긴급 신고'), h('button', { class: 'txt', onclick: e => e.currentTarget.closest('.sheet').remove() }, '닫기')); }
    async retry(e) { const msg = e.code === 'rate_limited' ? '지금 쓰는 사람이 많아요. 잠시 뒤에 다시 해 주세요.' : e.code === 'not_granted' ? 'AI 대화를 허락해야 이어 갈 수 있어요.' : e.code === 'limit' ? '오늘 AI 대화를 모두 썼어요. 내일 다시 만나요.' : '연결이 잠깐 끊겼어요.'; const go = e.code !== 'limit' && e.code !== 'not_granted'; if (!go && !kid() && this.l && (this.mode === 'chat' || CHAT.of(this.l.id).length)) { toast(e.code === 'limit' ? '오늘 AI 대화를 모두 썼어요. 준비한 질문으로 이어 갈게요.' : '준비한 질문으로 이어 갈게요.'); return 'open'; } this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'k' }, msg)), h('div', { class: 'acts', style: 'margin-top:8px' }, go ? h('button', { onclick: () => this.give({ type: 'again' }) }, '다시 해 보기') : null, !kid() && this.l && (this.mode === 'chat' || CHAT.of(this.l.id).length) ? h('button', { onclick: () => this.give({ type: 'open' }) }, '준비한 질문으로 이야기하기') : null, h('button', { onclick: () => this.give({ type: 'skip' }) }, '넘어가기'))); this.chk(); this.quiet(); this.noMic = '잠시 멈췄어요'; this.micState('off'); let a; try { a = await new Promise((ok, no) => { this.res = ok; this.rej = no; }); } finally { this.noMic = null; } this.chk(); return a.type === 'open' ? 'open' : go ? a.type !== 'skip' : a.type === 'again'; }
    async long1(T, addKo, lab, add, sec = T.sec, n = 1) { // 길게 한 번 말하기
        const bar = h('i', { style: 'animation-play-state:paused' }), had = h('p', { class: 'en heard' }), live = h('p', { class: 'en heard live', hidden: true }), parts = []; let over = false, tm, tm2, t1 = 0, hold = false; const easy = S.level < 3, fr = T.f ? h('p', { class: 'en m hint', style: 'font-size:17px;line-height:1.5;letter-spacing:0' }, T.f.split(' / ').map((x, i) => [i ? h('br') : null, x])) : null;
        const draw = () => this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'lab' }, lab), h('p', { class: 'k' }, T.k), h('p', { class: 'sub' }, T.cue), add ? [h('p', { class: 'en m' }, h('mark', {}, add)), addKo ? h('p', { class: 'ko' }, addKo) : null, easy ? fr : null] : n < 2 || easy ? fr : null, had, live, h('div', { class: 'tbar', style: `--t:${sec}s` }, bar)),
          h('div', { class: 'acts', style: 'margin-top:8px' }, easy && AI() ? h('button', { onclick: () => this.give({ type: 'help' }) }, '한국말로 물어보기') : null, h('button', { onclick: () => this.give({ type: 'skip' }) }, '넘어가기'))); this.want = null; draw();
        const fin = () => { over = true; if (this.res) this.give({ type: 'done', tx: live.hidden ? '' : live.textContent.trim() }); };
        this.finish = () => live.hidden && !parts.length ? PF.stopListen() : fin(); const go = setInterval(() => { // 말을 꺼낸 순간부터 시간을 잰다. 글자로 쓸 때는 재지 않는다
          if (this.typing) { clearTimeout(tm); bar.parentNode.hidden = true; return clearInterval(go); } if (hold || live.hidden && !parts.length || tm) return; bar.style.animationPlayState = ''; t1 = Date.now();
          tm = setTimeout(() => { if (this.typing) return; over = true; if (!this.listening || live.hidden) fin(); else tm2 = setTimeout(fin, 12000); }, sec * 1000);
        }, 100);
        try { for (;;) {
          const a = await this.turn({ long: true }); if (a.type === 'skip') return null; if (a.type === 'help') { hold = true; clearTimeout(tm); clearTimeout(tm2); tm = 0; const q = this.last; this.last = T.k; const m = await this.how(); this.last = q; if (m && m.en) parts.push(m.en); had.textContent = parts.join(' '); live.hidden = true; live.textContent = ''; this.want = null; draw(); hold = false; continue; } const t = a.type === 'said' ? a.alts[0] : a.tx; if (t) parts.push(t); if (a.type === 'done' && t) { this.sents++; this.words += MATCH.toks(t).length; }
          if (a.type !== 'said' || over || this.typing) break; had.textContent = parts.join(' '); live.hidden = true;
        } } finally { this.finish = null; clearInterval(go); clearTimeout(tm); clearTimeout(tm2); }
        const t = parts.join(' '); const w = MATCH.toks(t).length; return { t, w, v: t1 && w > 7 && Date.now() - t1 > 4000 ? Math.round(w / (Date.now() - t1) * 60000) : 0 };
    }
    // 같은 이야기를 두 번 길게 말하기. 두 번째가 더 길고 매끄러워지는 것을 눈으로 보여 준다
    async longer() {
      const L = this.l, used = Object.keys(S.days).length + (S.days[day()] ? 0 : 1), at = [1, 3, 10, 30, 60, 90, 180, 365].filter(n => n <= used).pop(), mark = !S.marks.some(m => m.n === at), sec = window.__sec || (mark ? 20 : [0, 15, 20, 30, 45, 60][S.level]); // 내 소개는 늘 같은 시간으로 재야 나중에 견줄 수 있다
      const T = mark ? { k: '나를 소개해 보세요', cue: band() === 'teen' ? '이름 · 학교 · 요즘 빠진 것 · 되고 싶은 것' : '이름 · 사는 곳 · 하는 일 · 좋아하는 것', f: S.level > 2 && band() === 'teen' ? 'I go to ___ High School. / I\'ve been into ___ for ___. / These days, I ___.' : S.level > 2 ? 'I work in ___. / I\'ve been ___ing for ___. / These days, I ___.' : 'My name is ___. / I live in ___. / I like ___.' } : (() => { const x = S.level <= 2 ? rot('st', STORY) : rot('st3', band() === 'teen' ? TEEN3 : STORY3); return S.level <= 2 ? { k: x[0], cue: '언제 · 누구와 · 왜 · 내 생각', f: x[1] } : { k: x[0], cue: x[1][0], f: x[1][1] }; })(), swift = S.level > 3; // 높은 단계의 두 번째는 덧붙이지 않고, 같은 이야기를 더 짧은 시간에
      if (mark) await this.say('Tell me about yourself. Take your time.', '이번엔 조금 길게 말해 봐요. 틀려도 괜찮아요.'); else await this.lead('long'); T.sec = sec;
      app.firstChild.classList.add('low'); let addKo = ''; const one = (...a) => this.long1(T, addKo, ...a);
      const a = await one(S.level < 3 ? '한 문장씩 천천히 말해 보세요. 쉬었다 말해도 돼요' : `${sec}초쯤 이어서 말해 보세요`); if (!a || !a.w) return; if (this.cared) { await this.say('Thank you for telling me. You matter. Please talk to someone you trust, or call one-oh-nine.', '말해 줘서 고마워요. 당신은 소중해요. 믿을 수 있는 사람에게 말하거나 109에 전화해 주세요.', { show: true }); return; } let add = '';
      const more = AI() ? Promise.race([askAI('/how', { lesson: L, level: S.level, teen: band() === 'teen', q: T.k, ko: a.t, more: true }), wait(9000).then(() => '')]).then(PROMPT.parseHow).catch(() => ({})) : null;
      let tip = '', mine = null; if (more) { this.tip(swift ? '더 좋게 말할 문장을 고르고 있어요' : '더할 말을 고르고 있어요'); const m = await more; mine = m.fix; this.chk(); this.panel.querySelectorAll('.note').forEach(n => n.remove()); if (m.en) { add = m.en; addKo = m.ko || ''; tip = m.tip || ''; if (m.ko) { this.put({ ko: m.ko, en: m.en, src: 'ask' }); save(); } } } else { mine = a.t.split(/(?<=[.!?])\s+/).map(CHAT.fix).find(Boolean) || null; if (mine && MATCH.toks(mine.better).length > 14) mine = null; }
      if (add) { await this.lead(swift ? 'up' : 'more'); if (swift) { this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'lab' }, '이 문장을 이렇게 바꾸면 더 좋아요'), h('p', { class: 'en m' }, add), tip ? h('p', { class: 'sub' }, tip) : null)); } await this.speak(add); if (swift) await wait(900); this.chk(); } else if (swift) await this.lead('swift'); else await this.lead('again');
      const b = await one(add && swift ? `이 문장을 넣어 ${Math.round(sec * .7)}초 안에 말해 보세요` : add ? '이 말을 더해서 한 번 더 말해 보세요' : swift ? `이번엔 ${Math.round(sec * .7)}초 안에 말해 보세요` : '같은 이야기를 한 번 더 말해 보세요', add, swift ? sec * .7 : sec, 2), z = b && b.w > a.w ? b : a;
      if (mark) { S.marks = [...S.marks, { n: at, u: used, d: day(), t: z.t.slice(0, 500), w: z.w }]; this.mark = true; save(); }
      if (!this.cared) { S.tales = [...(S.tales || []).filter(x => x.k !== T.k), { k: T.k, cue: T.cue, f: T.f || '', sec, w: a.w, v: a.v, fix: mine, d: day(), n: 0 }].slice(-12); save(); }
      if (!b || !b.w) return; if (swift && a.v && b.v > a.v) { this.lv2 = [a.v, b.v]; this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'good' }, '두 번째는 더 술술 말했어요'), h('p', { class: 'k' }, `1분에 ${a.v}단어 → ${b.v}단어`))); face && face.setMood('smile'); await wait(2000); face && face.setMood('rest'); this.chk(); return; } this.lw = [a.w, b.w];
      this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'good' }, b.w > a.w ? `두 번째에 ${b.w - a.w}단어를 더 말했어요` : '두 번 다 끝까지 말했어요'), b.w > a.w ? h('p', { class: 'k' }, `${a.w}단어 → ${b.w}단어`) : null)); face && face.setMood('smile'); await wait(2000); face && face.setMood('rest'); this.chk();
      if (mine && !this.cared) { // 하던 이야기는 끊지 않고, 다 말한 뒤에 한 군데만 고쳐 준다
        await this.lead('one'); const c = this.put({ ko: mine.said, kr: mine.ko, en: mine.better, why: mine.why, src: 'fix' }); save(); const r = await this.drill({ ko: mine.ko, en: mine.better, wrong: mine.said, why: mine.why, now: true, lab: '하려던 말을 자연스럽게 다시 말해 보세요' }); if (r.ok) { this.mended = (this.mended || 0) + 1; this.fixes.push({ said: mine.said, better: mine.better, ko: mine.ko, why: mine.why, ok: 1 }); } }
    }
    // 며칠 전에 한 이야기를 한 번 더. 그때 고친 말은 뜻만 보여 주고 스스로 꺼내게 한다
    async tale(x) {
      const fx = x.fix, T = { k: x.k, cue: fx && fx.ko ? `지난번에 고친 말: “${fx.ko}”` : x.cue, f: S.level < 2 ? x.f : '', sec: window.__sec || x.sec }; await this.lead('tale'); app.firstChild.classList.add('low');
      const a = await this.long1(T, '', '이번엔 더 편하게, 이어서 말해 보세요'); if (!a || !a.w || this.cared) return; const ok = fx && (inOrder(fx.better, a.t) || MATCH.score(fx.better, [a.t]).hit.every(Boolean)), fast = x.v && a.v > x.v + 2, more = a.w > x.w;
      this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'good' }, ok ? '지난번에 고친 말을 제대로 썼어요' : fast ? '지난번보다 술술 말했어요' : more ? '지난번보다 길게 말했어요' : '며칠 뒤에도 끝까지 말했어요'), fast ? h('p', { class: 'k' }, `1분에 ${x.v}단어 → ${a.v}단어`) : more ? h('p', { class: 'k' }, `${x.w}단어 → ${a.w}단어`) : '', fx ? h('p', { class: 'en m' }, fx.better) : ''));
      Object.assign(x, { n: x.n + 1, d: day(), w: a.w, v: a.v || x.v }); if (ok) x.fix = null; save(); face && face.setMood('smile'); if (fx && !ok) await this.speak(fx.better); else await wait(1600); await wait(500); face && face.setMood('rest'); this.chk();
    }
    async mend() {
      const rest = (this.rc || []).filter(c => !(this.rcUsed && this.rcUsed.has(c))); if (!this.fixes.length) { if (rest.length) { await this.lead('too'); await this.review(rest, true); } return; }
      await this.lead('mend');
      for (const f of this.fixes.slice(0, 3)) { const r = await this.drill({ ko: f.ko || (f.kor ? f.said : ''), en: f.better, wrong: f.kor ? null : f.said, why: f.why, now: true, lab: f.kor ? '아까 한국말로 한 말이에요. 영어로 말해 보세요' : '하려던 말을 자연스럽게 다시 말해 보세요' }); if (r.ok) { f.ok = 1; this.mended = (this.mended || 0) + 1; } }
      if (rest.length) { await this.lead('too'); await this.review(rest, true); }
    }
    // 진짜 속도로 듣기: 다른 사람 목소리로 줄여 말하는 소리를 듣고 뜻을 고른 뒤, 그대로 따라 말한다
    async hear() {
      const cuz = t => t.replace("'cause", 'cuz'); // 음성 엔진이 cause(원인)로 읽지 않게
      const E = S.ear = S.ear || { i: [0, 0, 12, 26, 40, 48][S.level], n: 0, miss: [] }, D = S.level > 3 ? window.LESSONS.filter(l => l.lv && l.lv > 2 && l.lv <= S.level && l.id !== this.l.id) : [];
      const item = i => { if (i < EAR.length || !D.length) return EAR[i % EAR.length]; const n = i - EAR.length, L = D[n * 7 % D.length], j = n % 5, t = L.turns[j]; return { id: i, a: t.t, f: { t: t.en }, ko: t.ko, no: [1, 2].map(k => L.turns[(j + k) % 5].ko) }; }; // 줄임말을 다 들으면 두 사람이 빠르게 주고받는 말로
      const old = E.miss.filter(m => m.d < day()).slice(0, 1).map(m => item(m.id)).filter(Boolean), list = [...old]; while (list.length < 3) list.push(item(E.i++));
      const cur = PF.bank && PF.bank() ? '#' + W.id : S.set.voice || (PF.voices[0] || {}).id, vs = mix((PF.others || PF.voices.map(v => v.id)).filter(v => v !== cur)); this.ear = [0, 3];
      await this.lead('ear');
      for (const [i, x] of list.entries()) {
        let miss = 0, got = false; const voice = vs[i % (vs.length || 1)], play = async rt => { const k = this.pl = {}; if (x.a) { await this.speak(x.a, { rate: rt, voice: vs[(i + 1) % (vs.length || 1)] || cur }); if (this.pl !== k || got || this.dead) return; } await this.speak(cuz(x.f.t), { rate: rt, voice: voice || cur }); if (this.pl === k) this.pl = null; };
        this.last = x.f.t; this.cap.replaceChildren(h('p', { class: 'sub' }, `진짜 속도로 듣기 ${i + 1} / 3`), h('p', { class: 'k' }, x.a ? '두 사람이 말해요. 대답은 무슨 뜻일까요?' : voice ? '다른 사람이 말해요. 무슨 뜻일까요?' : '잘 들어 보세요. 무슨 뜻일까요?')); this.noMic = '뜻을 골라 주세요'; this.micState('off'); miss = 0; got = false; let skip = false;
        await new Promise((ok, no) => {
          this.rej = no; const opts = mix([x.ko, ...x.no]).map(t => h('button', { onclick: e => { const b = e.currentTarget; if (got || b.disabled) return; if (t === x.ko) { got = true; b.classList.add('ok'); PF.hush(); setTimeout(ok, 650); } else { b.disabled = true; b.classList.add('no'); if (++miss > 1) { PF.hush(); setTimeout(ok, 500); } else play(.8); } } }, t));
          this.ask.replaceChildren(h('div', { class: 'opts', role: 'group', 'aria-label': '뜻 고르기' }, opts), h('div', { class: 'acts', style: 'margin-top:8px' }, h('button', { onclick: () => play(1.1) }, '다시 듣기'), h('button', { onclick: () => play(.75) }, '천천히 듣기'), h('button', { onclick: () => { skip = true; PF.hush(); ok(); } }, '넘어가기'))); this.panel.scrollTop = 0; play(1.1);
        }); this.noMic = null; this.chk(); E.miss = E.miss.filter(m => m.id !== x.id); if (got && !miss) { this.ear[0]++; E.n++; } else E.miss.push({ id: x.id, d: day() }); save(); if (skip) continue;
        this.cap.replaceChildren(h('p', { class: 'sub' }, `진짜 속도로 듣기 ${i + 1} / 3`), ...(x.a ? [h('p', { class: 'en sub' }, x.a), h('p', { class: 'en' }, x.f.t)] : [h('p', { class: 'en' }, x.e.a, h('mark', {}, x.e.k), x.e.b), h('p', { class: 'ko' }, x.why + '.')]));
        await this.echo({ en: x.f.t, ko: x.ko, tts: cuz(x.f.t), rate: 1 }, 1);
      }
    }
    async sound() { // 소리 구별하기: 비슷한 두 소리를 여러 목소리로 듣고 고른 뒤, 두 번 말해 본다. 아직 덜 익힌 두 소리를 번갈아 하고, 다 익히면 오래된 것부터 다시
      const B = S.snd = S.snd || {}, st = x => B[x.id] || { n: 0, d: '' }, left = PAIRS.filter(x => st(x).n < 2), X = (left.length ? left.slice(0, 2) : [...PAIRS]).sort((a, b) => st(a).d < st(b).d ? -1 : st(a).d > st(b).d ? 1 : a.id - b.id)[0];
      const cur = PF.bank && PF.bank() ? '#' + W.id : S.set.voice || (PF.voices[0] || {}).id, vs = [...mix((PF.others || PF.voices.map(v => v.id)).filter(v => v !== cur)), cur], sides = mix([0, 0, 0, 1, 1, 1]), list = mix(X.p).slice(0, 6), missed = []; let good = 0;
      await this.lead('snd');
      for (const [i, q] of list.entries()) {
        const s = sides[i], voice = vs[i % vs.length], play = (k, r) => this.speak(q[k].w + '.', { rate: r, voice }); this.last = q[s].w; this.noMic = '들린 말을 눌러 주세요'; this.micState('off');
        this.cap.replaceChildren(h('p', { class: 'sub' }, `소리 구별하기 ${i + 1} / ${list.length}`), h('p', { class: 'k' }, i ? '이번엔 어느 말일까요?' : '들리는 말을 골라 보세요'));
        let done = false, skip = false; await new Promise((ok, no) => {
          this.rej = no; const btn = q.map((w, k) => h('button', { onclick: async e => { if (done) return; done = true; PF.hush(); if (k === s) { good++; btn[k].classList.add('ok'); return setTimeout(ok, 600); }
            missed.push(q); btn[k].classList.add('miss'); btn[s].classList.add('ok'); try { await wait(350); for (const z of [s, k]) { btn[z].classList.add('now'); await play(z, .8); btn[z].classList.remove('now'); if (this.dead) return; await wait(200); } } catch (_) {} ok(); } }, h('b', { class: 'en' }, w.w), h('span', { class: 'sub' }, w.ko)));
          this.ask.replaceChildren(h('div', { class: 'opts pair', role: 'group', 'aria-label': '들린 말 고르기' }, btn), missed.length ? h('ul', { class: 'tips' }, X.tip.map(t => h('li', {}, t))) : '', h('div', { class: 'acts', style: 'margin-top:8px' }, h('button', { onclick: () => done || play(s, 1) }, '다시 듣기'), h('button', { onclick: () => done || play(s, .7) }, '천천히 듣기'), h('button', { onclick: () => { if (done) return; done = skip = true; PF.hush(); ok(); } }, '넘어가기'))); this.panel.scrollTop = 0; play(s, 1).catch(() => {});
        }); this.noMic = null; this.chk(); if (skip) break;
        if (i === list.length - 1) { const o = st(X); B[X.id] = { n: good > list.length - 2 ? o.n + 1 : Math.min(o.n, 1), d: day(), a: o.a === undefined ? good : o.a, z: good }; this.snd = { n: X.n, g: good, of: list.length, a: o.a }; save(); }
      }
      if (!this.snd || this.typing || !PF.canListen) return;
      const say = missed[0] || list[0]; for (const k of mix([0, 1])) { // 입으로도 해 본다. 휴대폰이 어느 말로 들었는지 그대로 알려 준다
        const w = say[k], o = say[1 - k], en = `I said "${w.w}."`, had = (t, x) => MATCH.toks(t).some(z => x.same.includes(z)); let res = null; this.cap.replaceChildren(h('p', { class: 'sub' }, X.n + ' 소리 말하기'), h('p', { class: 'k' }, w.ko + ': ', h('span', { class: 'en' }, w.w)));
        for (let n = 0; n < 2; n++) {
          this.card({ en, lab: n ? '한 번 더 말해 보세요' : '듣고 따라 말해 보세요', model: true, why: X.tip[k], res }); face && face.focus(true); await this.speak(en, { rate: .8 }); this.chk(); let a; try { a = await this.turn(); } finally { face && face.focus(false); } if (a.type !== 'said') return; if (a.blind) break;
          if (a.alts.some(t => had(t, w)) && !had(a.alts[0], o)) { await this.cheer({ exact: true }, MATCH.score(en, a.alts), en); break; } res = h('p', { class: 'heard' }, had(a.alts[0], o) ? '제 귀에는 이렇게 들렸어요: ' : '이렇게 들렸어요: ', h('span', { class: 'en' }, a.alts[0]));
        }
      }
    }
    async solo(max = 9, list = null) { // 클레어의 말을 듣고 스스로 대답하기. 글자는 숨겨 두고 듣기를 함께 연습한다
      const all = list || lines(this.l), hard = t => S.cards.some(c => c.hard && N(c.ko) === t.ko) ? 0 : 1, ask = t => /\?/.test(t.t) ? 0 : 1, ts = all.length > max ? [...all].sort((a, b) => hard(a) - hard(b) || ask(a) - ask(b) || Math.random() - .5).slice(0, max).sort((a, b) => all.indexOf(a) - all.indexOf(b)) : all, cue = S.level < 2 || !AI(); await this.lead(this.mode === 'full' && !talk0() && !kid() ? 'real' : 'last'); this.solo1 = 0; this.soloN = 0;
      if (!list && S.level > 2 && AI() && ts.length === 2) { const O = ['3-1', '3-7', '4-4', '4-6', '5-1', '5-2', '5-3', '5-4', '5-5', '5-7', '5-9'].filter(i => +i[0] <= S.level && i !== this.l.id && !S.done[i]); const o = O[Math.random() * O.length | 0]; if (o) ts.splice(0, 2, ts[0], lines(window.LESSONS.find(l => l.id === o))[0]); }
      for (let i = 0; i < ts.length; i++) {
        const t = ts[i]; this.last = t.t; const txt = h('button', { class: 'peek', onclick: e => e.currentTarget.replaceWith(h('p', { class: 'en' }, t.t)) }, '글자 보기');
        this.cap.replaceChildren(h('div', { class: 'line' }, h('div', {}, h('p', { class: 'sub' }, `듣고 대답하기 ${i + 1} / ${ts.length}`), txt), this.hearBtn(() => t.t)));
        const ko = h('button', { onclick: () => { const k = this.ask.querySelector('.ask'); ko.remove(); k.append(h('p', { class: 'k' }, t.ko)); } }, '무슨 말을 할지 보기');
        this.card({ ko: cue ? t.ko : '', en: t.en, lab: cue ? '듣고, 이 뜻으로 대답해 보세요' : '듣고 대답해 보세요. 뜻이 통하면 다 좋아요', extra: cue ? null : ko });
        this.micState('off'); await this.speak(t.t); this.chk(); const a = await this.turn({ long: !cue }); if (a.type === 'skip') continue; this.soloN++;
        if (a.blind) { if ((await this.own1(t, true)).clean) this.solo1++; continue; } if (a.type === 'said') { const r = MATCH.score(t.en, a.alts), v = await this.judge({ ...t, mode: 'reply', q: t.t }, r); this.chk(); if (v.ok) { this.solo1++; await this.cheer(v, r, t.en); continue; } if (v.unsure) { this.soloN--; } }
        await this.echo({ ...t }, 1);
      }
    }
    async check() {
      this.ui(CHECK.map((_, i) => `수준 확인 ${i + 1} / ${CHECK.length}`)); this.stage(0); if (this.newEar()) await this.connect(); await this.say('Hi! Let\'s see where you are. Just say what you can.', '안녕하세요! 지금 실력을 볼게요. 아는 만큼만 말하면 돼요.');
      let lv = 1, miss = 0;
      for (const [i, q] of CHECK.entries()) { this.stage(i); await this.say(q.t, q.tk); this.card({ ko: q.ko, en: q.en, lab: '이 뜻으로, 또는 내 이야기로 말해 보세요' }); const a = await this.turn({ long: true }); let ok = false; if (a.type === 'said') { const r = MATCH.score(q.en, a.alts); ok = r.s >= .6 || !AI() && !/[가-힣]/.test(a.alts[0]) && MATCH.toks(a.alts[0]).length >= [0, 3, 5, 7, 9, 11][q.lv] || (await this.judge({ ...q, mode: 'reply', q: q.t }, r)).ok; } if (ok) { lv = Math.max(lv, q.lv); miss = 0; } else if (++miss >= 2) break; this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: ok ? 'good' : 'lab' }, ok ? '좋아요' : '괜찮아요. 이렇게 말할 수 있어요'), h('p', { class: 'en m' }, ok ? neat(a.alts[0]) : q.en))); await wait(ok ? 800 : 2000); this.chk(); }
      S.level = lv; S.met = lv > 1 ? 1 : 0; this.close(); this.log(); face && face.setMood('smile'); const l = next();
      app.className = ''; show(h('main', { class: 'scr home' }, video(badge()), h('div', { class: 'today stack' }, h('p', { class: 'sub' }, '클레어가 본 지금 단계'), h('h1', {}, `${lv}단계 ${LEVELS[lv].n}`), h('p', { class: 'sub' }, LEVELS[lv].d + '. 간단히 본 결과라, 과정에서 언제든 바꿀 수 있어요.'), h('button', { class: 'btn wide', onclick: () => start(l, 'full') }, ic('phone'), '첫 수업 시작하기'), h('button', { class: 'txt', onclick: home }, '나중에 할게요'))));
    }
    async back() { // 다시 만나는 날
      const [A, B] = again2() || [this.l, null], D = due(), done = pool().filter(l => S.done[l.id] && l !== A && l !== B).sort((a, b) => S.done[a.id] < S.done[b.id] ? 1 : -1).slice(0, 2), tale = [...(S.tales || [])].filter(x => x.d < day()).sort((a, b) => a.n - b.n || (a.d < b.d ? -1 : 1))[0]; this.fixes = [];
      this.rc = D.length > 3 ? D.filter(c => c.src !== 'fix' && MATCH.toks(c.en).length > 2).slice(-1) : []; const d = D.filter(c => !this.rc.includes(c)).slice(0, 5), plan = [], used = Object.keys(S.days).length;
      const scene = L => ['다시 만난 장면', async () => { this.l = second(L); this.place('다시 만난 장면'); await this.talk({ back: true, max: S.level < 2 ? 5 : 6 }); S.back = { ...(S.back || {}), [L.id]: ((S.back || {})[L.id] || 0) + 1 }; save(); }];
      if (used && !S.days[day()]) plan.push(['안부', () => { this.hook = hooked(); return this.talk({ hi: true }); }]);
      if (d.length) plan.push(['지난번 복습', () => this.review(d)]);
      plan.push(scene(A)); if (tale) plan.push(['지난 이야기 다시', () => this.tale(tale)]); if (B) plan.push(scene(B)); plan.push(['고쳐 말하기', () => this.mend()]);
      if (done.length > 1) plan.push(['듣고 대답하기', () => this.solo(6, done.flatMap(l => mix(lines(l).filter(t => /\?/.test(t.t)).concat(lines(l).filter(t => !/\?/.test(t.t))).slice(0, 4)).slice(0, 3)))]);
      this.ui(plan.map(p => p[0])); this.stage(0); { const [e, k] = hello(); await this.say(e, k); }
      for (let i = 0; i < plan.length; i++) { if (i && !this.ten && plan[i][0] === '듣고 대답하기' && Date.now() - this.t0 > (window.__ten || 48e4)) { this.ten = 1; if (await this.enough(false, [plan[i][0]])) break; } this.stage(i); await plan[i][1](); if (this.cared) return this.kindBye(); if (this.left && plan[i][0] === '다시 만난 장면') this.left = 0; }
      S.run = 0; save(); { const [e, k] = rot('bye', BYE); await this.say(e, k); } this.report(true);
    }
    newEar() { return !kid() && !this.typing && !this.deaf && !S.heard; }
    // 전화가 처음 연결된 때처럼 "여보세요?"로 시작한다. 무슨 말이든 들리면 된다. 마이크가 되는지도 여기서 알 수 있다
    async connect(name) { if (!PF.canSpeak) { if (name && !S.name) await this.meet(); return; } // 소리가 없는 수업에서 "들려요?"라고 묻지 않는다
      this.want = null; this.stageEl.textContent = '연결 확인'; await this.say('Hello? Can you hear me?', '여보세요? 제 말 들려요?', { show: true });
      this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'lab' }, '들리면 이렇게 대답해 보세요'), h('p', { class: 'en m hint' }, 'Hello!'), S.level < 2 ? h('p', { class: 'sub' }, '헬로! 하고 말하면 돼요. ‘네’\u2060도 괜찮아요.') : null, h('p', { class: 'en heard live', hidden: true })),
        h('div', { class: 'acts', style: 'margin-top:8px' }, h('button', { onclick: () => { this.tip('휴대폰 옆 단추로 소리를 키워 주세요. 다시 말해 볼게요.'); this.again('Hello? Can you hear me?'); } }, '소리가 안 들려요'), h('button', { onclick: () => this.give({ type: 'pass' }) }, '넘어가기')));
      const a = await this.turn(); if (a.type === 'pass' || a.blind) { S.heard = day(); save(); this.quiet(); return this.say('No problem. Let\'s begin!', '괜찮아요. 바로 시작해요!', { show: true }); } if (a.type !== 'said') { this.controls(false); return; }
      this.sents--; this.words = Math.max(0, this.words - MATCH.toks(a.alts[0]).length); S.heard = day(); save(); face && face.setMood('smile'); await wait(250);
      if (this.typing) return; await this.say('Great! I can hear you well.', '좋아요! 목소리가 잘 들려요.', { show: true });
      if (name && !S.name) await this.meet(); face && face.setMood('rest');
    }
    // 이름은 한국말로 물어 한국말로 듣는다. 잘못 들으면 글자로 고친다
    async meet() {
      S.askN = 1; for (let i = 0; i < 2; i++) {
        await this.say(i ? 'Sorry, one more time? What\'s your name?' : 'What\'s your name?', i ? '미안해요, 이름을 한 번 더 말해 줄래요?' : '이름이 뭐예요?', { show: true });
        this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'lab' }, PF.koListen === false ? '이름을 한글로 써 주세요' : '한국말로 이름만 말해 주세요'), h('p', { class: 'k' }, PF.koListen === false ? '예: 민수' : '예: “민수예요”'), h('p', { class: 'heard live', hidden: true })), h('div', { class: 'acts', style: 'margin-top:8px' }, PF.koListen === false ? null : h('button', { onclick: () => this.give({ type: 'box' }) }, '글자로 쓰기'), h('button', { onclick: () => this.give({ type: 'skip' }) }, '나중에')));
        const a = await this.turn({ lang: 'ko' }); if (a.type === 'skip') return; if (a.type === 'said') { this.sents--; this.words = Math.max(0, this.words - MATCH.toks(a.alts[0]).length); }
        const n = a.type === 'said' ? a.alts.map(nameIn).find(Boolean) : ''; if (a.type === 'box' ? !await this.askName() : !n || !setName(n)) { if (a.type === 'box') return; continue; }
        this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'k' }, `${S.nk || S.name} 님으로 부를게요`)), h('div', { class: 'acts', style: 'margin-top:8px' }, h('button', { onclick: () => { this.redo = 1; } }, '이름 고치기'))); this.redo = 0;
        await this.say(`Hi, ${S.name}! Nice to meet you.`, `${S.nk || S.name} 님, 만나서 반가워요.`, { show: true, keep: true }); await wait(900); this.chk(); if (this.redo) await this.askName(); return;
      }
      await this.askName();
    }
    async run() {
      if (this.mode === 'hw') return this.hwrun(); if (this.mode === 'story') return this.storyrun(); if (this.mode === 'check') return this.check(); if (this.mode === 'chat') return this.chat(); if (this.mode === 'back') return this.back(); if (S.done[this.l.id] && !kid()) this.l = second(this.l); // 두 번째로 하는 과는 상황이 다르다
      const L = this.l, quick = this.mode === 'quick', at = Math.min(5, S.prog[L.id] || 0), D = due(), talk = AI(), to = quick ? Math.min(5, at + 1) : 5;
      this.rc = !quick && talk && D.length > 3 ? D.filter(c => c.src !== 'fix' && MATCH.toks(c.en).length > 2).slice(-2) : []; const d = D.filter(c => !this.rc.includes(c)).slice(0, quick ? 3 : S.level > 4 && talk ? 4 : 8);
      const cur = !quick && S.cur && S.cur.id === L.id && S.cur.d === day() ? S.cur : { id: L.id, d: day(), done: [] }, had = n => cur.done.includes(n);
      if (!quick) { S.cur = cur; this.fixes = cur.fixes || []; cur.fixes = this.fixes; }
      const one = this.one = !quick && !kid() && S.level < 3 && !Object.keys(S.done).length && !Object.keys(S.days).some(k => k < day()); // 첫날은 짧게 끝내고 대화해 냈다는 느낌을 남긴다
      const f1 = this.f1 = one && S.level < 2; // 왕초보의 첫 수업은 인사, 다섯 마디, 짧은 대화가 전부다
      const plan = [], used = Object.keys(S.days).length, met = !quick && S.met, hi = talk && !had('안부') && (met || used && !S.days[day()] && (hooked() || !quick && !at)); S.met = 0;
      if (hi) plan.push(['안부', () => { this.hook = hooked(); return this.talk({ hi: true }); }]);
      if (d.length && !had('지난번 복습')) plan.push(['지난번 복습', () => this.review(d)]);
      const BD = !window.__noboard && !quick && band() !== 'kid' && window.BOARD && BOARD[L.id]; if (!window.__noboard && !quick && !kid() && S.hw && S.hw.d < day() && !S.hw.seen && !had('숙제 검사')) plan.unshift(['숙제 검사', () => this.homework(true)]);
      if (BD && !at && !S.done[L.id] && !had('칠판 수업')) plan.push(['칠판 수업', () => this.klass(BD)]);
      if (at < 5) plan.push([S.level > 2 && talk ? '주고받기' : S.level > 2 || S.done[L.id] ? '하나씩 대답하기' : '따라 말하기', async () => {
        if (!at) { this.cap.replaceChildren(h('p', { class: 'sub' }, '오늘의 상황')); this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'k' }, L.title), h('p', { class: 'sub' }, L.scene))); await wait(1900); this.chk(); }
        await this.guided(at, to);
      }]);
      if (!quick && L.vary && !f1 && (S.level < 5 || S.done[L.id]) && !had('바꿔 말하기')) plan.push(['바꿔 말하기', () => this.vary()]);
      if (BD && !had('확인 문제')) plan.push(['확인 문제', () => this.quiz(BD)]);
      if (!quick && talk && !one && S.level < 5 && !had('내 이야기')) plan.push(['내 이야기', () => this.mine()]);
      if (!quick && !kid() && S.level > 2 && !had('받아치기')) plan.push(['받아치기', () => this.moves()]);
      if (talk && !had('자유 대화')) plan.push(['자유 대화', () => this.talk(quick ? { max: 3 } : one ? { max: 5 } : ease >= 0 ? { max: 6 } : {})]);
      if (!quick && talk && !f1 && !had('고쳐 말하기')) plan.push(['고쳐 말하기', () => this.mend()]);
      if (!talk && !kid() && !had('내 이야기로 대화')) plan.push(['내 이야기로 대화', () => this.open(quick || one ? 2 : 3)]);
      const DR = !quick && !kid() && !window.__nodrama && tale1() && !had('이야기 시간');
      const past = Object.keys(S.days).filter(k => k !== day()).length, ease = S.level < 2 && past && past < 7 ? (past - 1) % 3 : -1; // 1단계 첫 주에는 끝부분 연습을 하루 하나씩만
      if (!quick && !kid() && !one && (ease < 0 || ease === 2) && !had('길게 말하기')) plan.push(['길게 말하기', () => this.longer()]);
      const snd = S.level < 3 || past % 2; // 높은 단계는 하루씩 번갈아
      if (!quick && !kid() && !one && used && PF.canSpeak && snd && (ease < 0 || ease === 0) && !had('소리 구별하기')) plan.push(['소리 구별하기', () => this.sound()]);
      if (!quick && !kid() && !one && used && PF.canSpeak && (S.level < 3 || !snd) && (ease < 0 || ease === 1) && !had('진짜 속도로 듣기')) plan.push(['진짜 속도로 듣기', () => this.hear()]);
      if (!quick && (!one || !talk) || quick && kid()) plan.push(['듣고 대답하기', () => this.solo(quick ? 1 : talk ? 2 : S.level < 3 ? 3 : 9)]);
      if (!quick && !kid() && !talk) { const C = plan.filter(p => TALKY.test(p[0])).sort((a, b) => a[0] === '듣고 대답하기' ? -1 : b[0] === '듣고 대답하기' ? 1 : 0), E = plan.filter(p => !TALKY.test(p[0])); if (LV()) { const i = C.findIndex(p => p[0] === '내 이야기로 대화'); if (i >= 0) C[i] = ['진짜 대화', () => this.real()]; } E.sort((a, b) => (a[0] === '확인 문제') - (b[0] === '확인 문제')); if (C.length && E.length) { const f = C[0][1]; C[0] = [C[0][0], async () => { await this.halfway2(); await f(); }]; plan.splice(0, plan.length, ...E, ...C); } }
      if (DR) { const i = plan.findIndex(p => p[0] === '자유 대화'); plan.splice(i < 0 ? plan.length : i + 1, 0, ['이야기 시간', () => this.drama()]); }
      PF.warm && PF.warm([...lines(L).slice(at).flatMap(t => [t.t, t.en]), ...(!quick && L.vary ? L.vary.v.map(v => v.en) : [])], S.set.voice || (PF.voices[0] || {}).id);
      this.ui(plan.map(p => p[0])); if (f1) app.classList.add('first'); this.stage(0); const again = S.cards.length, hey = this.newEar(); if (hey) { await this.connect(true); this.chk(); this.stage(0); }
      if (again) { const [e, k] = hello(); await this.say(e, k); } else if (plan[0] && plan[0][0] === '칠판 수업') ; else if (!met) await (S.level < 3 ? this.say(...(hey ? L.id === '1-1' ? ['Now let\'s pretend we just met. Say it after me.', '이제 처음 만난 이웃인 척해 봐요. 제 말을 따라 말하면 돼요.'] : ['Now listen, and say it after me.', '이제 제 말을 듣고 따라 말해 봐요.'] : ['Let\'s start! Listen and repeat after me.', '시작해요! 듣고 따라 말하면 돼요.'])) : this.say('Great. Let\'s begin!', '좋아요. 시작해 볼까요?'));
      for (let i = 0; i < plan.length; i++) { if (!quick && i && !this.ten && S.prog[L.id] >= 5 && (talk ? had('자유 대화') : kid() || had('진짜 대화') || had('내 이야기로 대화')) && (this.left || ease >= 0 && (!talk || had('고쳐 말하기')) || Date.now() - this.t0 > (window.__ten || 48e4)) && plan[i][0] !== '이야기 시간') { this.ten = 1; if (await this.enough(this.left, plan.slice(i).map(p => p[0]), ease >= 0)) break; } this.stage(i); await plan[i][1](); if (!quick) { cur.done.push(plan[i][0]); save(); }
        if (this.cared) { return this.kindBye(); } }
      const fresh1 = !S.done[L.id], tr = S.cur && S.cur.tr || [0, 0]; if (quick && at >= 5) { S.done[L.id] = day(); delete S.prog[L.id]; delete S.weak[L.id]; S.cur = null; this.lift(L, fresh1); save(); }
      if (!quick) { if (tr[0] >= 4 && !kid()) { const r = tr[1] / tr[0]; this.scored = true; S.hist = [...S.hist, { id: L.id, l: S.level, d: day(), r: +r.toFixed(2), w: this.tn ? +(this.tw / this.tn).toFixed(1) : 0 }].slice(-30); if (r < .5 && L.lv) S.weak[L.id] = day(); else delete S.weak[L.id]; } else if (!tr[0]) delete S.weak[L.id];
        S.done[L.id] = day(); delete S.prog[L.id]; S.cur = null; S.run = (S.run || 0) + 1; this.lift(L, fresh1); if (BD && !kid() && L.vary && L.vary.f) S.hw = { id: L.id, f: L.vary.f, ex: L.vary.v[0].en, exk: L.vary.v[0].ko, d: day() }; save(); }
      { const f = this.fixes.find(x => x.ok), [e, k] = f && f.better.length < 50 && Math.random() < .5 ? [`You said it so well today: ${neat(f.better)} See you soon!`, '오늘 고친 말, 정말 잘했어요. 또 만나요!'] : rot('bye', BYE); await this.say(e, k); } this.report(true);
    }
    // 설명을 듣는 동안에도 넘길 수 있다. f에 준 say, ko, gap은 넘기면 바로 끝난다
    async lecture(f, label = '설명 넘어가기') { let out = 0, wake = () => {}; const live = () => !out && !this.dead, skip = h('div', { class: 'acts' }, h('button', { onclick: () => { out = 1; PF.hush(); wake(); } }, label));
      const T = { on: live, skip, say: async (t, o) => { if (live()) await this.speak(t, o); this.chk(); }, ko: async t => { if (live()) await this.speak(t, { lang: 'ko', rate: 1 }); this.chk(); }, gap: async ms => { if (live()) await new Promise(ok => { const t = setTimeout(ok, ms); wake = () => { clearTimeout(t); ok(); }; }); this.chk(); } }; await f(T); return !out; }
    // 칠판 수업: 출석과 오늘 목표, 핵심 문장을 덩이로 끊어 쓰고 읽고, 언제 쓰는지 설명한 뒤 함께 말해 본다
    async klass(B) { const L = this.l, D = new Date(), no = Object.keys(S.done).length + 1, bd = h('div', { class: 'ask bd' }), wr = (t, c = '') => h('span', { class: 'wr ' + c, style: `--n:${Math.max(4, t.length)}` }, t); const koV = S.set.kov !== false && PF.canSpeak;
      { const [e, t] = rot('Lklass', LEAD.klass); await this.say(e, t); } this.cap.replaceChildren(); app.firstChild.classList.add('low');
      await this.lecture(async T => { bd.append(h('div', { class: 'bh' }, h('span', {}, `${nth1(no)} 번째 수업`), h('span', {}, `${D.getMonth() + 1}월 ${D.getDate()}일 ${'일월화수목금토'[D.getDay()]}요일`))); this.ask.replaceChildren(bd, T.skip); await T.gap(200);
        bd.append(h('p', { class: 'bt' }, wr(L.title))); koV ? await T.ko(`오늘 배울 것은, ${L.title}.`) : await T.gap(1200); bd.append(h('p', { class: 'bs' }, '오늘 수업이 끝나면')); for (const g of L.g0 || L.goals) { bd.append(h('p', { class: 'bg' }, wr(g))); this.panel.scrollTop = 0; await T.gap(750); } await T.gap(1300); });
      { const [e, t] = rot('Lboard', LEAD.board); this.cap.replaceChildren(h('p', { class: 'sub' }, t)); await this.speak(e); this.chk(); } const en = B.en.join(' ');
      for (let round = 0; ; round++) { let ask = null;
        await this.lecture(async T => { bd.replaceChildren(h('div', { class: 'bh' }, h('span', {}, '핵심 문장'), h('span', {}, L.title))); const row = h('div', { class: 'bc' }); bd.append(row); this.cap.replaceChildren(); this.ask.replaceChildren(bd, T.skip);
          for (const [i, c] of B.en.entries()) { const x = h('span', { class: 'ck' }, h('b', { class: 'en' }, wr(c)), h('small', {}, B.ko[i])); row.append(x); x.classList.add('now'); await T.gap(350); await T.say(c, { rate: Math.max(.7, rate() * .85), gap: 0 }); await T.gap(PF.canSpeak ? 420 : 900); x.classList.remove('now'); }
          await T.say(en, { rate: Math.max(.75, rate() * .92) }); const note = h('p', { class: 'be' }, B.say); bd.append(note); this.last = en; koV ? await T.ko(B.say) : await T.gap(3500); await T.gap(300); await T.say(en); });
        bd.querySelectorAll('.wr').forEach(x => x.classList.add('no')); if (!bd.querySelector('.be')) { bd.querySelector('.bc') && bd.querySelector('.bc').replaceChildren(...B.en.map((c, i) => h('span', { class: 'ck' }, h('b', { class: 'en' }, c), h('small', {}, B.ko[i])))); bd.append(h('p', { class: 'be' }, B.say)); }
        this.noMic = '골라 주세요'; this.micState('off'); this.ask.replaceChildren(bd, h('div', { class: 'acts pickend' }, h('button', { class: 'go', onclick: () => this.give({ type: 'yes' }) }, '이해했어요'), h('button', { onclick: () => this.give({ type: 'no' }) }, '한 번 더 들을래요')));
        ask = await new Promise((ok, no) => { this.res = ok; this.rej = no; const t = setTimeout(() => this.res === ok && this.give({ type: 'yes' }), round ? 7000 : 12000); }); this.noMic = null; this.chk(); if (ask.type === 'yes' || round > 1) break; }
      app.firstChild.classList.remove('low'); this.cap.replaceChildren(); await this.echo({ en, ko: B.en.length > 5 ? '' : B.ko.join(' ').length > 40 ? '' : '', note: '덩이마다 살짝 쉬면서 말해 보세요' }, 2);
    }
    // 확인 문제 세 개: 듣고 뜻 고르기, 차례대로 놓기, 보지 않고 말하기. 선생님이 빨간 동그라미를 쳐 준다
    async quiz(B) { const L = lines(this.l), en = B.en.join(' '), P = mix(L.map((t, i) => i)), mk = [], N0 = this.f1 ? 2 : 3; await this.lead('quiz'); let n = 0;
      const head = q => h('div', { class: 'bh' }, h('span', { class: 'qn' }, `${n + 1}번`), h('span', {}, q)), pickOne = () => new Promise((ok, no) => { this.res = ok; this.rej = no; this.noMic = '골라 주세요'; this.micState('off'); });
      const done = async (ok, bd) => { mk.push(ok ? 1 : 0); this.noMic = null; bd.classList.add(ok ? 'o' : 'x'); face && face.setMood('smile'); if (ok) { face && face.nod(.6); PF.ding && PF.ding(); } await wait(ok ? 1300 : 2300); face && face.setMood('rest'); this.chk(); n++; };
      { const a = L[P[0]], O = mix([a, ...P.slice(1).map(i => L[i]).filter(t => t.ko !== a.ko).slice(0, 2)]), bd = h('div', { class: 'ask bd' }, head('잘 듣고 뜻을 골라 보세요')), op = h('div', { class: 'opts' }, O.map(t => h('button', { onclick: () => this.give({ type: 'pick', t }) }, plain(t.ko)))); bd.append(op); this.last = a.en;
        this.cap.replaceChildren(h('div', { class: 'line' }, h('p', { class: 'sub' }, '선생님 말을 잘 들어 보세요'), h('button', { class: 'hear', 'aria-label': '다시 듣기', onclick: () => { PF.hush(); this.speak(a.en, { rate: Math.max(.7, rate() * .85) }); } }, ic('vol')))); this.ask.replaceChildren(bd); const w = pickOne(); this.speak(a.en); const x = await w; PF.hush(); this.chk(); const ok = x.t === a; [...op.children].forEach((b, i) => { b.disabled = true; if (O[i] === a) b.classList.add('ok'); else if (O[i] === x.t) b.classList.add('no'); }); bd.append(h('p', { class: 'en be' }, a.en)); if (!ok) this.put({ ko: a.ko, en: a.en, src: this.l.id, hard: true }); await done(ok, bd); }
      { const bd = h('div', { class: 'ask bd' }, head('차례대로 눌러 문장을 만들어 보세요')), line = h('p', { class: 'en qs' }), I = B.en.map((c, i) => i); let O = mix(I); if (O.every((x, i) => x === i)) O = [...O.slice(1), O[0]]; let k = 0, bad = 0; const lo = c => c.replace(/[.,!?]+$/, ''); const op = h('div', { class: 'qo' }, O.map(i => h('button', { class: 'en', onclick: e => { if (!this.res) return; const b = e.currentTarget; if (lo(B.en[i]) !== lo(B.en[k])) { bad++; b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); if (bad === 2) [...op.children][O.indexOf(k)].classList.add('now'); return; } b.disabled = true; b.classList.add('used'); k++; line.append(h('span', { class: 'wr no' }, B.en[i] + ' ')); PF.hush(); this.speak(B.en[i], { gap: 0 }); if (k === I.length) this.give({ type: 'ok' }); } }, lo(B.en[i])))); bd.append(h('p', { class: 'k' }, plain(L[this.l.vary ? this.l.vary.b : 0].ko)), line, op); this.cap.replaceChildren(); this.ask.replaceChildren(bd); await pickOne(); await wait(500); this.chk(); await this.speak(en); await done(bad < 2, bd); }
      if (N0 > 2) { const t = L[this.l.vary ? this.l.vary.b : 0]; this.cap.replaceChildren(h('p', { class: 'sub' }, '3번 · 보지 않고 말해 보세요')); const r = await this.drill({ ...t, lab: '칠판을 보지 않고 말해 보세요' }); mk.push(r.ok && r.clean ? 1 : 0); }
      const g = mk.reduce((a, b) => a + b, 0); this.qz = [g, mk.length]; S.qz = [...(S.qz || []), [day(), g, mk.length]].slice(-60); save();
      this.ask.replaceChildren(h('div', { class: 'ask bd score' }, h('p', { class: 'bs' }, '확인 문제'), h('p', { class: 'bt' }, `${mk.length}문제 중 ${g}개`), h('div', { class: 'mks' }, mk.map(x => h('i', { class: x ? 'o' : 'x' }))))); await (g === mk.length ? this.sayKeep('All correct! I\'m proud of you.', '모두 맞았어요! 정말 잘했어요.') : this.sayKeep('Good work. We\'ll see the tricky one again.', '잘했어요. 어려웠던 건 또 만나요.')); await wait(500); this.chk(); }
    async sayKeep(e, k) { this.last = e; put(this.cap, this.capEn(e), h('p', { class: 'ko' }, k)); this.micState('off'); await this.speak(e); this.chk(); }
    // 숙제: 오늘 배운 틀에 내 이야기를 넣어 한 문장. 집에서 먼저 해도 되고, 다음 수업 처음에 함께 해도 된다
    async homework(inClass) { let led = 0; const w = S.hw, F = MATCH.toks(w.f.replace(/_+|…|er than/g, ' ')); if (inClass) await this.lead('hw');
      if (inClass && w.said) { w.seen = 1; save(); this.ask.replaceChildren(h('div', { class: 'ask bd o' }, h('div', { class: 'bh' }, h('span', {}, '숙제 검사')), h('p', { class: 'en m' }, w.said))); await this.sayKeep('You did your homework. Great job!', '숙제를 해 왔네요. 정말 잘했어요!'); await wait(700); this.chk(); return; }
      if (!inClass) await this.say('Make one sentence about yourself.', '내 이야기로 한 문장을 만들어 보세요.');
      for (let i = 0; i < 2; i++) { this.card({ ko: '빈칸에 내 이야기를 넣어 말해 보세요', en: w.ex, frame: w.f, lab: '숙제', why: i ? '이 틀을 넣어서 한 번 더 말해 볼까요?' : null, extra: h('button', { onclick: e => { e.currentTarget.replaceWith(h('p', { class: 'nb' }, '예문: ', h('span', { class: 'en' }, w.ex))); } }, '예문 보기') }); this.want = null; const a = await this.turn({ long: true }); if (a.type === 'skip') break; if (a.type !== 'said' || a.blind) { await this.echo({ en: w.ex, ko: w.exk }, 1); w.said = w.ex; led = 1; break; }
        const g = MATCH.toks(a.alts[0]), hit = F.filter(x => g.includes(x)).length / Math.max(1, F.length); if (hit < .6 && !i) continue; if (hit >= .6) { const f = !AI() && CHAT.fix ? CHAT.fix(a.alts[0], 1) : null, t = neat(f && f.better || a.alts[0]); w.said = t; await this.cheer({ alt: true }, { said: t, s: 1 }, ''); } else { await this.echo({ en: w.ex, ko: w.exk }, 1); w.said = w.ex; led = 1; } break; }
      if (inClass) w.seen = 1; w.ok = w.said ? day() : 0; save(); if (w.said) await (led ? this.sayKeep('Good try!', '좋아요, 같이 해 봤으니 이제 할 수 있어요.') : this.sayKeep('You did your homework. Great job!', '숙제를 해 왔네요. 정말 잘했어요!')); }
    async hwrun() { this.ui(['숙제']); this.stage(0); await this.homework(false); this.close(); this.log(); call = null; app.className = ''; toast(S.hw && S.hw.said ? '숙제를 마쳤어요. 다음 수업에서 만나요!' : '숙제는 다음 수업에서 같이 해요'); home(); }
    // 이야기 시간: 선생님이 겪는 일을 영상통화로 이어 간다. 화면에 보이는 것을 영어로 알려 줘야 다음이 나온다
    async drama() { const E = tale1(); if (!E) return; const st = S.dr = S.dr && S.dr.s === E.s ? S.dr : { s: E.s, e: E.n - 1, at: 0, fin: (S.dr && S.dr.fin) || [], d: S.dr && S.dr.d, n: S.dr && S.dr.n }, box = h('div', { class: 'ask ep' }, h('p', { class: 'lab' }, `이야기 · ${E.name}`), h('p', { class: 'k' }, `${E.n}화 ${N(E.t)}`), h('p', { class: 'sub' }, E.pre));
      if (this.mode !== 'story') await this.lead('story'); face && face.setScene(window.SCENE && window.SCENE.has[E.sc] || null); this.cap.replaceChildren(); await this.lecture(async T => { this.ask.replaceChildren(box, T.skip); await T.gap(500); S.set.kov !== false && PF.canSpeak ? await T.ko(E.pre) : await T.gap(3800); await T.gap(500); }, '바로 시작');
      face && face.setMood('rest'); if (!st.at) await this.say(E.op.en, E.op.ko);
      for (let i = st.at; i < E.b.length; i++) { const b = E.b[i]; await this.say(b.q, b.qk); let x = '', help = 0;
        for (let n = 0; n < 2; n++) {
          this.card({ lab: n ? '이렇게 시작해 보세요' : b.pic ? '나한테만 보여요. 영어로 알려 주세요' : '영어로 대답해 주세요', ko: b.g, en: b.ex, frame: n || S.level < 3 ? b.frame : null }); if (b.pic) this.ask.querySelector('.ask').prepend(h('div', { class: 'scn', 'aria-hidden': 'true' }, b.pic)); if (!b.need) this.want = null; this.panel.scrollTop = 0;
          this.said0 = 1; let a; try { a = await this.turn({ long: true }); } finally { this.said0 = 0; }
          if (this.cared) { await this.say('Thank you for telling me. You matter. Please talk to someone you trust, or call one-oh-nine.', '말해 줘서 고마워요. 당신은 소중해요. 믿을 수 있는 사람에게 말하거나 109에 전화해 주세요.', { show: true }); return; }
          if (a.type === 'skip') { x = ''; break; } if (a.type === 'model') { help = 1; await this.echo({ en: b.ex, ko: b.exk }, 1); break; } if (a.blind) break;
          const t = a.alts.filter(y => !/[가-힣]/.test(y) && MATCH.toks(y).length), thin = t.length && !b.need && t.every(y => DRAMA.thin(b, y)), hit = !thin && t.find(y => DRAMA.hit(b, y) && !CHAT.lost(y)); if (hit) { x = hit.trim(); break; }
          if (!n) await this.say(...thin ? ['Tell me a little more.', '조금만 더 말해 주세요.'] : rot('huh', [['Sorry, I didn\'t get that. Can you say it again?', '미안해요, 못 알아들었어요. 다시 말해 줄래요?'], ['Hmm? One more time, please.', '네? 한 번만 더요.'], ['Wait, what did you say?', '잠깐, 뭐라고 했어요?']])), put(this.cap, this.capEn(b.q), h('p', { class: 'ko' }, b.qk)), this.last = b.q; else { help = 1; await this.echo({ en: b.ex, ko: b.exk, why: '이렇게 말하면 바로 통해요' }, 1); } }
        const w = MATCH.toks(x).length, short = x && w < 3 && MATCH.toks(b.ex).length > w + 1; if (x) { this.tw = (this.tw || 0) + w; this.tn = (this.tn || 0) + 1; face && face.nod && face.nod(); } if (help) { this.put({ ko: b.exk, en: b.ex, src: E.s + E.n }); }
        this.ask.replaceChildren(...(x && !help ? [h('div', { class: 'ask mine' }, h('p', { class: 'lab' }, short ? '문장으로는 이렇게 말해요' : b.need ? '통했어요' : '내가 한 말'), h('p', { class: 'en k' }, short ? b.ex : neat(x)))] : []));
        const r = DRAMA.reply(b, x || b.ex); await this.say(r.en, r.ko, { keep: true }); st.at = i + 1; save(); await wait(350); this.chk(); }
      this.ask.replaceChildren(); await wait(500); if (face) face.raise = [performance.now(), performance.now() + 2600]; await this.say(E.cl.en, E.cl.ko); if (face && st.e + 1 >= DRAMA.all[E.s].length) face.setMood('smile'); st.e = E.n; st.at = 0; st.n = st.d === day() ? (st.n || 0) + 1 : 1; st.d = day(); if (st.e >= DRAMA.all[E.s].length) { st.fin = [...st.fin, E.s]; st.s = null; } save(); this.epn = E;
      this.ask.replaceChildren(h('div', { class: 'ask ep' }, h('p', { class: 'lab' }, st.s ? '다음 이야기' : `${E.name} 끝`), h('p', { class: 'k' }, E.nx))); await wait(PF.canSpeak ? 2600 : 3500); this.chk(); }
    async storyrun() { this.ui(['이야기 시간']); this.stage(0); await this.drama(); this.chk(); if (this.cared) return this.kindBye(); { const [e, k] = rot('bye', BYE); await this.say(e, k); } this.report(false); }
    async halfway2() { // 1부 배우기가 끝나고 2부 대화하기로 넘어가는 자리
      this.micState('off'); this.cap.replaceChildren(h('p', { class: 'sub' }, '여기까지 배웠어요')); this.ask.replaceChildren(h('div', { class: 'ask turnto' }, h('p', { class: 'good' }, '이제 대화하기'), h('p', { class: 'k' }, '방금 배운 말로 이야기해 봐요'), h('p', { class: 'sub' }, '보고 읽지 말고, 생각나는 대로 말하면 돼요.'))); face && face.setMood('smile'); await wait(2300); face && face.setMood('rest'); this.chk(); }
    // 진짜 대화: 선생님(실시간 AI)과 아무 말이나 주고받는다. 끼어들어도 되고, 막히면 한국말로 물어도 된다
    async real(o = {}) {
      const L = this.l, lv = S.level, mins = o.chat ? 8 : lv < 2 ? 3 : 5, learned = L ? lines(L).map(t => t.en).join(' / ') : '', old = told().slice(-6).map(x => x.en).join(' / '), name = S.name ? CHAT.big(S.name) : '';
      const sys = `You are ${W.id[0].toUpperCase() + W.id.slice(1)}, a warm, funny, natural native-level American English speaker and conversation teacher on a video call with a Korean adult learner${name ? ' called ' + name : ''}. You are an AI and say so honestly if asked; never invent a human life, family or meals.
Level ${lv} of 5. ${['', 'Absolute beginner: speak slowly and clearly, one short sentence of at most 8 very common words, then one easy question.', 'Beginner: short clear sentences, at most 12 words, then one easy question.', 'Lower intermediate: natural but simple, one or two sentences.', 'Upper intermediate: natural speed, everyday idioms, one to three sentences.', 'Advanced: fully natural native speed, idioms, gentle disagreement, deeper questions.'][lv]}
Talk like a real person on the phone, not like a textbook: react first to what they actually said, share a small opinion, then ask one follow-up about THEIR life. One question at a time. Let them talk more than you.
${learned && !o.chat ? `Today they practised: "${learned}" (situation: ${L.title}). Start by using this naturally in a real chat about their own life, and make chances for them to reuse those sentences. Do not ask them to repeat after you.` : 'Free chat. Start with a warm, specific question about their day.'}${old ? `
Things they told you before (their words): ${old}. Bring one up if it fits.` : ''}
If they make a mistake, do not lecture: naturally say the correct version back inside your reaction, then go on. If they are stuck, silent, or speak Korean, say one short friendly Korean sentence to help, give the English they need, and invite them to say it. Never switch fully to Korean.
Keep it safe and kind. No medical, legal or money advice. If they mention self-harm or danger, respond with care and tell them to call 109 in Korea. If they say bye, say a short warm goodbye.
You speak first.`;
      this.quiet(); this.micState('off'); this.cap.replaceChildren(h('p', { class: 'sub' }, '선생님을 연결하고 있어요')); this.ask.replaceChildren(); face && face.setMood('smile');
      const log = [], cap = h('p', { class: 'en' }), mine = h('p', { class: 'en k', hidden: true }), lab = h('p', { class: 'lab' }, '아무 말이나 편하게 하세요'); let shape = 0, c, bad = null, bye = 0, last = Date.now(), who = '';
      const SH = ['a', 'e', 'o', 'i', 'a', 'u', 'e'].map(v => FacePlan.wordShapes({ a: 'ah', e: 'yes', o: 'go', i: 'see', u: 'you' }[v]).length ? { a: 'ah', e: 'yes', o: 'go', i: 'see', u: 'you' }[v] : 'ah');
      const on = { state: s => { if (this.dead) return; who = s; last = Date.now(); this.mic && (this.mic.className = 'mic ' + (s === 'me' ? 'on' : 'off'), this.mic.querySelector('span').textContent = s === 'me' ? '편하게 말하세요' : '들어 보세요'); if (s === 'me') { face && face.hush(); face && face.setMood('smile'); } },
        teacher: (t, end) => { last = Date.now(); this.last = t; cap.textContent = t; if (!cap.isConnected) this.cap.replaceChildren(cap); if (end) log.push('TEACHER: ' + t); },
        me: (t, end) => { last = Date.now(); if (CRISIS.test(t) && !this.cared) { this.cared = true; this.care(); } lab.textContent = '내가 한 말'; mine.hidden = false; mine.textContent = t; if (end) { log.push('LEARNER: ' + t); face && face.nod(.6); const n = MATCH.toks(t).length; if (n) { this.sents++; this.words += n; this.tw = (this.tw || 0) + n; this.tn = (this.tn || 0) + 1; if (n > 2 && n < 16 && !/[가-힣]/.test(t) && (!this.best || n > this.best.n)) this.best = { t, n, mine: 1 }; } } },
        cut: () => face && face.hush(), level: v => { if (who === 'me' && this.mic) this.mic.classList.toggle('hr', v > .02); },
        mouth: (E, d) => { if (!face) return; const now = performance.now() + d, q = face.speaking ? face.q : []; let i = 0; while (i < E.length) { if (E[i] < .012) { i++; continue; } let k = i; while (k < E.length && k - i < 7 && E[k] >= .012) k++; const pw = Math.min(1.1, .55 + Math.max(...E.slice(i, k)) * 3); for (const e of FacePlan.shapeWord(SH[shape++ % SH.length], 0, (k - i) * 20)) q.push({ v: e.v, s: Math.min(1.1, (e.s || 1) * pw), at: now + i * 20 + e.at, d: e.d }); i = k; } q.push({ v: 'rest', s: 1, at: now + E.length * 20 + 40, d: 110 }); const F = q.filter((e, n) => !(e.v === 'rest' && n < q.length - 1)); face.q = F; face.speaking = true; } };
      try { c = await LIVE.call({ sys, tutor: W.id, slow: lv < 3 }, on); } catch (e) { bad = e; }
      if (this.dead) return c && c.stop(); if (bad) { toast({ key: 'AI 열쇠가 맞지 않아요. 설정에서 다시 넣어 주세요', quota: '오늘 쓸 수 있는 AI 통화를 다 썼어요', mic: '마이크를 허용하면 진짜 대화를 할 수 있어요', place: '이 나라에서는 AI 통화를 쓸 수 없어요' }[bad.code] || '지금은 AI 통화가 연결되지 않아요'); return this.open(o.chat ? 6 : 3, o.chat ? this.topics() : null); }
      const close0 = this.close.bind(this); this.close = () => { c.stop(); close0(); };
      this.live1 = c; this.ask.replaceChildren(h('div', { class: 'ask' }, lab, mine), h('div', { class: 'acts', style: 'margin-top:8px' }, h('button', { onclick: () => { last = Date.now(); c.tell('(The learner pressed the help button: they do not know what to say. In one short Korean sentence plus one easy English example, help them answer, then wait.)'); } }, '뭐라고 하죠?'), h('button', { onclick: () => c.tell('(The learner did not catch that. Say your last sentence again, slower and simpler.)') }, '천천히 다시'), h('button', { onclick: () => { bye = 2; } }, '그만 말하기')));
      c.tell('(The call just connected. Greet them warmly by name in one short sentence and ask your first question.)'); const t0 = Date.now(); let nudge = 0, gone = false; c.end.then(() => { gone = true; });
      while (!this.dead && !gone && !this.cared) { await wait(250); const t = Date.now() - t0; if (bye === 2) break; if (!bye && t > mins * 6e4) { bye = 1; c.tell('(Time is almost up. React to their last words, praise one specific thing they said well, and say a warm goodbye in one or two short sentences. Do not ask a question.)'); last = Date.now(); } if (bye === 1 && t > mins * 6e4 + 4000 && !c.talking() && Date.now() - last > 2500 || t > mins * 6e4 + 25000) break;
        if (who === 'me' && Date.now() - last > (lv < 3 ? 14000 : 10000)) { last = Date.now(); if (++nudge > 3) break; c.tell('(The learner has been silent. Encourage them with a short, easier either-or question. One short Korean hint is fine.)'); } }
      c.stop(); this.close = close0; this.live1 = null; face && face.hush(); this.chk(); if (this.cared) return; S.livem = (S.livem || 0) + Math.round((Date.now() - t0) / 1000); save();
      if (log.filter(x => /^LEARNER/.test(x)).length > 1) { this.micState('off'); this.cap.replaceChildren(h('p', { class: 'sub' }, '오늘 한 말에서 고칠 말을 찾고 있어요')); this.ask.replaceChildren(); const F = await LIVE.fixes(log.slice(-60).join('\n'), lv); this.chk(); if (F.length) await this.lead('one'); for (const f of F) { this.put({ ko: f.said, kr: f.ko, en: f.better, why: f.why, src: 'fix' }); save(); const r = await this.drill({ ko: f.ko, en: f.better, wrong: f.said, why: f.why, now: true, lab: '아까 한 말을 고쳐 볼게요' }); this.fixes.push({ ...f, ok: r.ok ? 1 : 0 }); if (r.ok) this.mended = (this.mended || 0) + 1; } }
    }
    async kindBye() { // 힘든 이야기를 한 날은 성적표 없이 인사하고, 전화할 곳을 한 번 더 보여 준다
      await this.say('Thank you for talking with me today. Please be kind to yourself. I\'m always happy to see you.', '오늘 이야기해 줘서 고마워요. 스스로를 아껴 주세요. 언제든 또 만나요.', { show: true }); this.close(); this.log(); call = null; home(); this.care();
    }
    async chat() { // 수업 없이 수다만. 고칠 말이 있으면 끝나고 두세 문장만 다시 해 본다
      if (!AI() && LV()) { this.ui(['진짜 대화']); this.stage(0); await this.real({ chat: true }); this.chk(); if (this.cared) return this.kindBye(); { const [e, k] = rot('bye', BYE); await this.say(e, k); } return this.report(false); }
      if (!AI()) { this.ui(['수다']); this.stage(0); const L = this.topics(); // 이야깃거리 둘, 하나에 이어지는 물음 셋
        await this.open(6, L); this.chk(); if (this.cared) return this.kindBye(); { const [e, k] = rot('bye', BYE); await this.say(e, k); } return this.report(false); }
      this.ui(['수다', '고쳐 말하기']); this.stage(0); this.hook = hooked(); this.gap = []; await this.talk({ chat: true, max: 16 }); this.chk();
      if (this.cared) return this.kindBye(); this.stage(1); if (this.fixes.length) await this.mend(); { const [e, k] = rot('bye', BYE); await this.say(e, k); } this.report(false);
    }
    async enough(bye, rest, soft) { // 약속한 시간이 지나면 붙잡지 않는다
      this.cap.replaceChildren(h('p', { class: 'k' }, bye ? '클레어와 인사했어요' : soft ? '오늘 할 일은 다 했어요' : `${Math.max(1, Math.round((Date.now() - this.t0) / 6e4))}분 동안 영어로 수업했어요`)); this.noMic = '골라 주세요'; this.micState('off'); this.ask.replaceChildren(h('div', { class: 'ask' }, h('p', { class: 'k' }, '오늘은 여기까지 할까요?'), h('p', { class: 'sub' }, soft ? '여기서 마쳐도 좋아요. 힘이 남으면 ' + rest.join(', ') + '까지 해 봐요.' : '오늘 수업은 끝났어요. 더 하면 ' + rest.join(', ') + '까지 해 봐요.')), h('div', { class: 'acts pickend' }, h('button', { class: 'go', onclick: () => this.give({ type: 'yes' }) }, '네, 마칠게요'), h('button', { onclick: () => this.give({ type: 'more' }) }, '조금 더 할게요')));
      try { const a = await new Promise((ok, no) => { this.res = ok; this.rej = no; }); this.chk(); return a.type === 'yes'; } finally { this.noMic = null; }
    }
    lift(L, first) { if (first && L.lv === S.level && S.level < (kid() ? 3 : 5) && pool().filter(x => x.lv === S.level).every(x => S.done[x.id])) { this.up = S.level; S.level++; } }
    pace() { // 막힘없이 말한 속도. 처음 잰 날과 견준다
      const w = d => d && d.fm > 6000 ? Math.round(d.fw / d.fm * 60000) : 0, k = day(), now = w(S.days[k]); if (!now) return null;
      const first = Object.keys(S.days).sort().find(x => x < k && w(S.days[x])), was = first && w(S.days[first]);
      return h('p', {}, '1분에 ', h('b', {}, now + '단어'), was && now > was + 2 ? ` 빠르기로 말했어요. 처음엔 ${was}단어였어요.` : ' 빠르기로 말했어요.');
    }
    log() { if (!this.sents) return; if (this.qs && !this.cared) S.qs = [...(S.qs || []), ...this.qs].slice(-14); this.qs = null; if ((this.mode === 'full' || this.mode === 'back') && (this.sents > 14 || this.f1 && this.sents > 7) && R.tk !== day() + this.l.id) { if (R.tk !== day() + 'chat') R.tr = (R.tr || 0) + 1; R.tk = day() + this.l.id; } if (this.mode === 'chat' && this.sents > 7 && String(R.tk).slice(0, 10) !== day()) { R.tk = day() + 'chat'; R.tr = (R.tr || 0) + 1; } if (this.mode === 'quick' && this.sents > 3) R.qd = day(); const k = day(), d = S.days[k] || { s: 0, w: 0, c: 0 }; d.s += this.sents; d.w += this.words; d.c++; if (this.fm) { d.fw = (d.fw || 0) + this.fw; d.fm = (d.fm || 0) + this.fm; } S.days[k] = d; save(); }
    close() { this.dead = true; face && face.focus(false); face && face.setScene(null); clearInterval(this.tick); this.ro && this.ro.disconnect(); this.stream && this.stream.getTracks().forEach(t => t.stop()); PF.hush(); PF.cancelListen(); }
    stop() { if (this.dead) return; this.close(); this.rej && this.rej(new End('end')); }
    hang() { if (S.set.big && !this.cared && this.sents && !this.sure) { this.sure = 1; toast('한 번 더 누르면 수업이 끝나요'); setTimeout(() => { this.sure = 0; }, 3000); return; } const some = this.sents > 0 && this.mode !== 'check'; this.stop(); if (this.cared) { this.log(); call = null; home(); this.care(); return; } some ? this.report(false) : home(); }
    flag() { if (!this.last) return; this.quiet(); if (this.res) this.micState('idle'); const t = this.last, s = sheet(h('h2', {}, '이 말이 이상했나요?'), h('p', { class: 'en' }, t), h('button', { class: 'btn wide', onclick: () => { S.flags = [...(S.flags || []), { t, d: day() }].slice(-30); save(); PF.report({ text: t.slice(0, 500), lesson: this.l && this.l.id }); s.remove(); toast(PF.kind === 'android' && AI() ? '알려 주셔서 고마워요' : '기록해 두었어요'); } }, '이상한 말로 알리기'), h('button', { class: 'btn lite wide', onclick: () => s.remove() }, '괜찮아요')); }
    report(full) {
      this.close(); this.log(); app.className = ''; face && (face.eye = .64, face.setMood('smile')); call = null;
      const l = next(), min = Math.max(1, Math.round((Date.now() - this.t0) / 60000)), chat = this.mode === 'chat', mid = !full && !chat && this.mode !== 'back' && midway(this.l), H = S.hist.filter(x => x.l === S.level), avg = n => H.length >= n ? H.slice(-n).reduce((a, x) => a + x.r, 0) / n : -1, up = full && !this.up && this.scored && avg(3) >= .85 && S.level < 5 && nag('up' + S.level, 4), down = full && !this.up && this.scored && H.length > 1 && avg(2) < .4 && S.level > 1 && nag('dn' + S.level, 4), bell = full && !kid() && PF.setReminder && !S.set.remind && !S.bell && !up && !down && nag('bell', 3), M = S.marks, sl = this.fixes.length && slip();
      const own = S.cards.filter(c => c.src === 'me' && c.d === day()).pop(), best = this.best && (this.best.n > 4 || this.best.mine) && !this.fixes.some(f => this.best.t.toLowerCase().includes(f.said.toLowerCase().replace(/[.!?]+$/, ''))) ? { en: neat(this.best.t) } : own, fx = f => h('div', { class: 'fix' }, f.kor ? h('p', { style: 'font-weight:400' }, f.ko || f.said) : h('s', { class: 'en', style: 'font-weight:400' }, f.said), h('p', { class: 'en' }, f.better), f.why);
      show(h('main', { class: 'scr home rep' }, video(badge()), h('div', { class: 'today stack' }, full && this.one && this.tn ? h('h1', {}, `${S.nk ? S.nk + ' 님, ' : ''}방금 영어로 대화하셨어요!`) : null, h(full && this.one && this.tn ? 'p' : 'h1', full && this.one && this.tn ? { class: 'good', style: 'margin-top:-6px' } : {}, this.words > 9 ? `${chat ? '수다로' : full ? '오늘 영어로' : '여기까지 영어로'} ${this.words}단어를 말했어요` : this.loud > 2 ? `오늘 소리 내어 ${this.loud}번 말했어요` : full ? '오늘 수업을 마쳤어요' : '여기까지도 잘했어요'),
        full && !kid() && this.mode === 'full' ? h('div', { class: 'cert' }, h('div', {}, h('b', {}, `${nth1(Object.keys(S.done).length)} 번째 수업 출석`), h('span', {}, this.l.title), this.qz ? h('span', {}, `확인 문제 ${this.qz[1]}개 중 ${this.qz[0]}개 맞힘`) : null), h('i', { class: 'stamp', role: 'img', 'aria-label': '참 잘했어요 도장' }, '참', h('br'), '잘했어요')) : null,
        full && !kid() && S.hw && S.hw.d === day() && !S.hw.said ? h('div', { class: 'ask' }, h('p', { class: 'lab' }, '오늘 숙제'), h('p', { class: 'k' }, '빈칸에 내 이야기를 넣어 한 문장 말하기'), h('p', { class: 'en m' }, S.hw.f), h('p', { class: 'sub' }, '첫 화면에서 언제든 할 수 있어요. 다음 수업에서 같이 봐요.')) : null,
        !kid() && this.epn ? h('div', { class: 'ask ep' }, h('p', { class: 'lab' }, tale1() ? '다음 이야기' : '이야기 끝'), h('p', { class: 'k' }, this.epn.nx), tale1() ? h('p', { class: 'sub' }, `${tale1().n}화는 ${S.dr.n < 2 ? '첫 화면에서 바로 이어 볼 수 있어요.' : '내일 열려요.'}`) : null) : null,
        this.up ? h('div', { class: 'ask' }, h('p', { class: 'k' }, `${this.up}단계를 마쳤어요`), h('p', { class: 'sub' }, `다음 수업부터 ${S.level}단계(${LEVELS[S.level].n})예요.`)) : null,
        this.mark && M.length > 1 ? grown(M[0], M[M.length - 1]) : null,
        best && !kid() ? h('div', { class: 'ask mine' }, h('p', { class: 'lab' }, '오늘 내가 만든 말'), h('div', { class: 'line' }, h('p', { class: 'en m' }, best.en), h('button', { class: 'hear', 'aria-label': '내 문장 듣기', onclick: () => speak(best.en) }, ic('vol')))) : null,
        this.mark && M.length === 1 ? h('p', { class: 'note' }, '오늘 한 내 소개는 간직했다가, 며칠 뒤 달라진 내 말과 나란히 보여 줄게요.') : null,
        this.fast && this.fast[0] < 8 ? h('p', {}, '상대 말에 ', h('b', {}, this.fast[0] + '초'), this.fast[1] && this.fast[0] < this.fast[1] - .2 ? ` 만에 받아쳤어요. 처음엔 ${this.fast[1]}초였어요.` : ' 만에 받아쳤어요.') : null,
        full && !kid() && streak() > 1 ? h('p', { class: 'good' }, `${streak()}일째 이어서 수업했어요. 하루는 쉬어도 이어져요.`) : null,
        h('p', { class: 'sub' }, [min > 2 ? `${min}분 수업` : '', this.reuse ? `전에 배운 말을 스스로 ${this.reuse}번 씀` : '', (this.solo1 || 0) + (this.memo1 || 0) ? `안 보고 ${(this.solo1 || 0) + (this.memo1 || 0)}번 말함` : '', this.ear && this.ear[0] ? `빠른 말 ${this.ear[1]}개 중 ${this.ear[0]}개 알아들음` : '', this.snd ? `${this.snd.n} 소리 ${this.snd.of}개 중 ${this.snd.g}개 구별${this.snd.a !== undefined && this.snd.g > this.snd.a ? ` (처음엔 ${this.snd.a}개)` : ''}` : '', this.lv2 ? `두 번째 이야기는 1분에 ${this.lv2[1] - this.lv2[0]}단어 더 빠르게` : '', this.lw && this.lw[1] > this.lw[0] ? `두 번째 이야기는 ${this.lw[1] - this.lw[0]}단어 더 길게` : ''].filter(Boolean).join(' · ')),
        full && !kid() ? h('p', { class: 'note' }, again2() && !midway(l) ? '다음 수업은 배운 장면을 새 상황으로 다시 만나는 날이에요' : `다음 수업은 ‘${l.title}’`) : null,
        full && !kid() && !this.one ? album() : null,
        bell ? h('div', { class: 'ask' }, h('p', { class: 'k' }, '매일 이 시간에 전화할까요?'), h('div', { class: 'acts', style: 'margin-top:8px' }, h('button', { onclick: e => { const t = new Date(); S.bell = 1; S.set.remind = true; S.set.hour = t.getHours(); S.set.min = Math.floor(t.getMinutes() / 10) * 10; save(); remind(); e.currentTarget.closest('.ask').replaceWith(h('p', { class: 'good' }, '내일부터 매일 이 시간에 전화할게요')); } }, '네, 전화해 주세요'), h('button', { onclick: e => { S.bell = 1; save(); e.currentTarget.closest('.ask').remove(); } }, '나중에요'))) : null,
        this.fixes.length ? h('div', { class: 'stack', style: 'gap:8px' }, h('h2', {}, this.fixes.every(f => f.kor) ? '이제 영어로 말할 수 있어요' : '이렇게 말하면 더 좋아요'), fx(this.fixes[0]), this.fixes.length > 1 ? h('details', {}, h('summary', {}, `${this.fixes.length - 1}개 더 보기`), h('div', { class: 'stack', style: 'gap:8px' }, this.fixes.slice(1).map(fx))) : null, sl ? h('p', { class: 'note' }, `요즘 자주 고치는 점은 ${SLIP[sl]}예요. 클레어가 대화에서 써 볼 기회를 줄게요.`) : null) : null,
        up ? h('div', { class: 'ask' }, h('p', { class: 'k' }, '이 단계가 쉬워 보여요'), h('p', { class: 'sub', style: 'margin:2px 0 8px' }, `${S.level + 1}단계(${LEVELS[S.level + 1].n})로 올라가 볼까요?`), h('button', { class: 'btn small', onclick: () => { S.level++; save(); home(); } }, '올라가기')) : null,
        down ? h('div', { class: 'ask' }, h('p', { class: 'k' }, '조금 어려웠나요?'), h('p', { class: 'sub', style: 'margin:2px 0 8px' }, `${S.level - 1}단계 ${LEVELS[S.level - 1].n}에서 편하게 다져도 좋아요.`), h('button', { class: 'btn small', onclick: () => { S.level--; pool().filter(x => x.lv === S.level && S.done[x.id]).sort((a, b) => S.done[a.id] < S.done[b.id] ? -1 : 1).slice(0, 3).forEach(x => { S.weak[x.id] = day(-3); }); S.hist = []; save(); home(); } }, '한 단계 쉽게')) : null,
        !full && !chat && !this.fixes.length && !kid() ? h('ul', { class: 'tell' }, S.cards.filter(c => c.d === day()).slice(-3).map(c => h('li', { class: 'en' }, c.en))) : null,
        full && kid() ? h('div', { class: 'stack', style: 'gap:8px' }, h('p', { class: 'sub' }, '붙일 스티커를 골라요.'), stickRow(funs())) : h('div', { class: 'foot' }, mid && !(kid() && kstop()) ? h('button', { class: 'btn wide', onclick: () => start(this.l, 'full') }, ic('phone'), '이어서 수업하기') : null, full && !kid() && AI() && !locked() ? h('button', { class: 'btn wide lite', onclick: () => start(l, 'chat') }, ic('phone'), '클레어와 더 수다 떨기') : null, h('button', { class: 'btn wide' + (mid ? ' lite' : ''), onclick: home }, '마치기')))));
    }
  }
  // ───────── 가족이 함께 쓰기
  const full = s => { const r = { ...fresh(), ...(s || {}), set: { ...fresh().set, ...((s && s.set) || {}) } };
    if (s && s.q2) return r; r.q2 = 1; if (r.set.ko === true) r.set.ko = 'auto'; r.cards.forEach(c => { delete c.used; });
    if (r.cards.some(c => c.box > 3 && !c.out)) r.cards.forEach(c => { if (c.box > 3 && !c.out) { c.box = 3; } }); // 예전 간격으로 쌓인 기록
    const live = r.cards.filter(c => !c.shelf && !c.out); if (live.length > 60) live.sort((a, b) => (/^(me|fix|ask)$/.test(b.src) - /^(me|fix|ask)$/.test(a.src)) || (a.due < b.due ? 1 : -1)).slice(60).forEach(c => { c.shelf = true; });
    return r; };
  const size = () => { document.documentElement.classList.toggle('bigtext', !!S.set.big); const tab = innerWidth >= 700 && innerHeight >= 950 ? 1.3 : innerWidth >= 1100 && innerHeight >= 680 ? 1.2 : 1, z = tab * (S.set.big ? Math.max(1.05, Math.min(PF.fontScale >= 1.3 ? 1.25 : 1.14, Math.min(screen.width, screen.height) / 280, Math.max(screen.width, screen.height) / 498)) : 1); document.documentElement.style.zoom = z > 1 ? z.toFixed(2) : ''; }; // 태블릿과 펼친 휴대폰에서는 통째로 키운다
  addEventListener('resize', () => R && S && size());
  // 쓰는 중에 휴대폰 글자를 키우면 앱도 따라 커진다. 앱에서 따로 끈 것은 휴대폰 설정이 바뀔 때까지 그대로 둔다
  const grew = () => { const f = PF.fontScale || 1; if (S.on && S.set.fs && f > S.set.fs && f >= 1.15) S.set.big = true; S.set.fs = f; };
  function to(id) { leave(); if (me()) me().s = S; R.cur = id; S = full(me().s); MATCH.free(S.name); viewLv = S.level; grew(); save(); size(); dress(); remind(); S.on ? home() : intro(); }
  // 매일 전화는 지금 쓰는 사람의 것 하나만 켠다
  const remind = () => { if (PF.setHook) PF.setHook(!kid() && AI() && S.hook ? S.hook.ko : ''); if (PF.setReminder) PF.setReminder(S.set.remind && !kid() ? S.set.hour : -1, S.set.min); };
  const FACES = ['🙂', '😊', '😎', '🤓', '😄', '🤗'];
  const label = i => R.people[i].s && (R.people[i].s.nk || R.people[i].s.name) || i === R.cur && (S.nk || S.name) || BAND[R.people[i].band];
  // 한 휴대폰을 여럿이 쓰면 열 때 얼굴 그림을 눌러 고른다. 글을 못 읽는 아이도 제 그림으로 들어온다
  const here = () => Object.keys(R.people).filter(i => i === R.cur ? S.on : R.people[i].s && R.people[i].s.on), young = i => /kid|junior/.test(R.people[i].band);
  function whoNow() { leave(); scr = 'pick'; app.className = ''; save(); const ids = here();
    show(h('main', { class: 'scr whopick' }, h('div', { class: 'pad stack' }, h('h1', {}, '누가 할까요?'), h('div', { class: 'whos' }, ids.map(i => h('button', { onclick: () => { if (i === R.cur) return home(); kid() && !young(i) ? gate(() => to(i)) : to(i); } }, h('b', {}, R.people[i].pic), h('span', {}, label(i))))))));
    if (ids.some(i => R.people[i].band === 'kid')) say1('누가 할까요? 내 그림을 눌러요.');
  }
  const whoami = () => here().length > 1 ? h('button', { class: 'badge me1', 'aria-label': '쓰는 사람 바꾸기', onclick: whoNow }, h('b', {}, me().pic), label(R.cur), h('span', { style: 'opacity:.75;font-size:13px' }, '바꾸기')) : null;
  const addOne = () => { save(); const n = Date.now().toString(36), back = R.cur; R.people['p' + n] = { band: 'adult', pic: '🙂', s: null }; R.cur = 'p' + n; S = fresh(); dress(); size(); who(back); };
  function people() { // 어린이 쪽에서는 보호자 확인을 거친 설정에서만 열린다
    if (Object.keys(R.people).length < 2) return addOne();
    const ids = Object.keys(R.people), s = sheet(h('h2', {}, '누가 배우나요?'), h('div', { class: 'who' }, ids.map(i => h('button', { 'aria-pressed': String(i === R.cur), onclick: () => { s.remove(); if (i !== R.cur) to(i); } }, h('b', {}, R.people[i].pic), label(i))),
      ids.length < 6 ? h('button', { onclick: () => { s.remove(); addOne(); } }, h('b', {}, '+'), '가족 추가') : null), h('button', { class: 'btn lite wide', onclick: () => s.remove() }, '닫기'));
  }
  // 나이를 묻는 첫 화면. 어느 답이 무엇을 여는지 미리 알려 주지 않는다
  const AGES = [['🐣', '유치원 ~ 초3', '만 8세까지', 8], ['🎒', '초4 ~ 중2', '만 9~13세', 13], ['📚', '중3 ~ 고3', '만 14~17세', 17], ['🙂', '어른', '만 18세부터', 30], ['🔎', '어른, 큰 글자로', '글자가 크고, 읽는 법이 한글로 나와요', 60]]; // 학년은 생일이 안 지났다고 보고 더 어리게 묶었다. 중학교 2학년까지는 보호자 동의를 받는다
  function who(back) { // 글자를 치지 않고 누르기만 하면 된다
    app.className = ''; face && face.setMood('smile'); back = typeof back === 'string' ? back : null; undo = () => back || window.__nowhy ? intro() : why(() => who());
    const pick = age => { if (!S.on) { S.set.big = age >= 55 || PF.fontScale >= 1.15; S.set.read = age >= 50; size(); }
      me().band = age < 9 ? 'kid' : age < 14 ? 'junior' : age < 18 ? 'teen' : 'adult'; if (!kid()) { const used = Object.keys(R.people).filter(i => i !== R.cur).map(i => R.people[i].pic); if (used.includes(me().pic) || !FACES.includes(me().pic)) me().pic = FACES.find(f => !used.includes(f)) || FACES[0]; } if (kid()) return kwhy(() => guardian(back), () => who(back)); level(back); };
    show(h('main', { class: 'scr home age' }, video(badge()), h('div', { class: 'today stack' }, h('h1', {}, '누가 배우나요?'), h('div', { class: 'ages' }, AGES.map(([p, t, d, a]) => h('button', { onclick: () => pick(a) }, h('i', { 'aria-hidden': 'true' }, p), h('span', {}, h('b', {}, t), h('small', {}, d))))),
      back ? h('button', { class: 'txt', onclick: () => { const c = R.cur; R.cur = back; delete R.people[c]; S = full(me().s); size(); dress(); save(); home(); } }, '그만두기') : null)));
  }
  function level(back) {
    undo = () => who(back); show(h('main', { class: 'scr home age' }, video(badge()), h('div', { class: 'today stack' }, h('h1', {}, '영어, 얼마나 하세요?'), h('div', { class: 'ages' }, [['🌱', '처음부터 천천히', '다 잊었어도 괜찮아요', () => { S.level = 1; begin(LESSONS[0], 'full'); }], ['💬', '조금은 할 줄 알아요', '질문 몇 개로 단계를 찾아요', () => begin(null, 'check')]].map(([p, t, d, f]) => h('button', { onclick: f }, h('i', { 'aria-hidden': 'true' }, p), h('span', {}, h('b', {}, t), h('small', {}, d))))),
      !PF.canSpeak && PF.installVoice ? h('button', { class: 'txt getv', onclick: () => PF.installVoice() }, '소리가 안 나면 여기서 영어 목소리 받기') : null, h('button', { class: 'txt', onclick: () => who(back) }, '뒤로'))));
  }
  const gate = ok => ok(); // 보호자 확인 퀴즈는 쓰지 않는다 (민성 12-27)
  // 처음 여는 사람에게: 왜 필요한지, 어떻게 느는지. 설정에서 다시 볼 수 있다
  function liveSet() { return h('div', { class: 'set' }, h('span', {}, 'AI와 진짜 대화: 켜짐'), h('button', { class: 'btn lite small', onclick: aiPage }, '바꾸기')); }
  // 앱으로 받기: 휴대폰 바탕화면에 그림이 생기고 앱처럼 열린다. 주소 뒤에 ?app 을 붙이면 이 화면부터 나온다
  const canApp = () => !!(window.SITE && PF.alone && !PF.alone() && !PF.gotApp);
  function appPage() { leave(); scr = 'app'; app.className = ''; const back = () => S.on ? home() : intro(); undo = back;
    const u = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(u) || /Mac/.test(u) && navigator.maxTouchPoints > 1, and = /Android/.test(u), sam = /SamsungBrowser/.test(u), pc = !ios && !and, addr = PF.link + '?app';
    const st = h('p', { role: 'status', class: 'sub' }), box = h('div', { class: 'stack' }), head = h('div', { class: 'apphd' }, h('img', { src: 'icon192.png', alt: '', width: 84, height: 84 }), h('h1', {}));
    head.querySelector('h1').textContent = '클레어 영상영어'; const put1 = t => { const p = h('p', {}); p.textContent = t; return p; }; // 앱 이름은 고른 선생님 이름으로 바뀌지 않게 따로 쓴다
    const steps = L => h('ol', { class: 'howapp' }, L.map(x => h('li', {}, x))), here1 = h('button', { class: 'txt', onclick: back }, S.on ? '돌아가기' : '받지 않고 여기서 시작하기');
    const done = () => { head.querySelector('h1').textContent = '앱을 받고 있어요'; box.replaceChildren(put1('조금 기다리면 휴대폰 바탕화면에 ‘클레어 영어’라는 초록색 그림이 생겨요. 다음부터는 그 그림만 누르면 바로 열려요.'), h('button', { class: 'btn wide', onclick: back }, S.on ? '수업하러 가기' : '여기서 먼저 시작하기')); };
    const hand = () => { box.replaceChildren(h('p', {}, '휴대폰이 받기 창을 띄우지 않았어요. 이렇게 하면 똑같이 생겨요.'), steps(sam ? ['화면 맨 아래 오른쪽 줄 세 개(≡)를 눌러요', '‘현재 페이지 추가’를 눌러요', '‘홈 화면’을 골라 ‘추가’를 눌러요'] : ['화면 맨 위 오른쪽 점 세 개(⋮)를 눌러요', '‘홈 화면에 추가’나 ‘앱 설치’를 눌러요', '‘설치’나 ‘추가’를 눌러요']), sam || !/Chrome\//.test(u) ? h('a', { class: 'btn lite wide', href: 'intent://' + addr.replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;end' }, '크롬으로 열어서 받기') : '', here1); };
    const get = async e => { const b = e.currentTarget; if (b.disabled) return; b.disabled = true; st.textContent = '받을 준비를 하고 있어요.'; for (let i = 0; i < 24 && !PF.addHome && !PF.gotApp; i++) await wait(250); if (!b.isConnected) return; st.textContent = ''; b.disabled = false; if (PF.gotApp) return done(); if (!PF.addHome) return hand(); let ok = false; try { ok = await PF.addHome(); } catch (x) { return b.isConnected && hand(); } if (!b.isConnected) return; if (ok) done(); else hand2(); };
    const hand2 = () => { hand(); box.querySelector('p').textContent = '아직 받지 않았어요. 받고 싶으면 이렇게 해 주세요.'; };
    if (PF.alone && PF.alone()) box.append(h('p', {}, '이미 앱으로 열려 있어요.'), h('button', { class: 'btn wide', onclick: back }, '시작하기'));
    else if (ios) box.append(h('p', {}, '아이폰은 이렇게 세 번만 누르면 바탕화면에 그림이 생겨요.'), steps(['화면 아래 가운데 ‘공유’(네모에서 위로 나온 화살표)를 눌러요', '아래로 내려 ‘홈 화면에 추가’를 눌러요', '오른쪽 위 ‘추가’를 눌러요']), here1);
    else if (pc) box.append(h('p', {}, '휴대폰 카메라로 이 네모를 비추고, 뜨는 주소를 누르세요. 휴대폰에서 바로 받을 수 있어요.'), h('img', { class: 'qr', src: 'qr.png', alt: '휴대폰으로 여는 그림', width: 220, height: 220 }), here1);
    else box.append(h('p', {}, '한 번 누르면 바탕화면에 그림이 생기고, 앱처럼 바로 열려요.'), h('button', { class: 'btn wide keep', onclick: get }, '앱으로 받기'), st, here1);
    show(h('main', { class: 'scr' }, h('div', { class: 'pad stack' }, head, box))); }
  // 실시간 AI 통화 열쇠 넣기: 주소 뒤에 ?ai 를 붙여 연 사람에게만 보인다
  function aiPage() { leave(); scr = 'ai'; app.className = ''; undo = S.on ? home : intro; const done = () => S.on ? home() : intro();
    if (!window.LIVE || !LIVE.can || S.on && kid()) { show(h('main', { class: 'scr' }, h('div', { class: 'pad stack' }, h('h1', {}, 'AI와 진짜 대화하기'), h('p', {}, S.on && kid() ? '이 기능은 만 18세부터 쓸 수 있어요. 어른 사용자로 바꾼 뒤 다시 열어 주세요.' : '이 화면에서는 쓸 수 없어요. 크롬이나 삼성 인터넷에서 열어 주세요.'), h('button', { class: 'btn wide', onclick: done }, '돌아가기')))); return; }
    const inp = h('input', { id: 'livekey', type: 'password', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: LIVE.on() ? '열쇠가 들어 있어요' : '여기를 길게 눌러 붙여 넣기', 'aria-label': '구글 AI 열쇠', style: 'width:100%;height:54px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);padding:0 14px;font-size:17px' }), st = h('p', { role: 'status', style: 'min-height:24px' }), ok = h('div', { hidden: true, class: 'stack' }, h('p', { class: 'good' }, '연결됐어요!'), h('button', { class: 'btn wide', onclick: () => S.on ? start(next(), 'chat') : intro() }, ic('phone'), S.on ? '지금 AI와 대화하기' : '시작하기'));
    const test = async b => { const v = inp.value.replace(/\s+/g, ''), old = LIVE.key(); if (!v && !old) { st.textContent = '열쇠를 먼저 붙여 넣어 주세요.'; return inp.focus(); } b.disabled = true; ok.hidden = true; st.textContent = '연결해 보고 있어요. 10초쯤 걸려요.'; if (v) LIVE.key(v); let bad = null; try { await LIVE.test(); } catch (x) { bad = x; if (v) LIVE.key(old); } if (!inp.isConnected) return; b.disabled = false;
      if (!bad) { st.textContent = ''; inp.value = ''; inp.placeholder = '열쇠가 들어 있어요'; ok.hidden = false; ok.scrollIntoView({ block: 'center' }); return; }
      st.replaceChildren(({ key: '열쇠가 맞지 않아요. 구글 화면의 복사 단추로 다시 복사해 주세요.', quota: '이 열쇠로는 지금 무료로 쓸 수 있는 양이 없어요. 내일 다시 해 보세요.', place: '이 나라에서는 쓸 수 없다고 해요.' })[bad.code] || '지금은 연결되지 않아요. 인터넷을 확인하고 다시 눌러 주세요.', bad.why ? h('small', { class: 'sub', style: 'display:block;margin-top:4px' }, '구글의 답: ' + String(bad.why).slice(0, 160)) : ''); };
    const step = (n, t, ...k) => h('div', { class: 'ask' }, h('p', { class: 'k' }, `${n}. ${t}`), ...k);
    show(h('main', { class: 'scr' }, h('div', { class: 'pad stack' }, h('h1', {}, 'AI와 진짜 대화하기'), h('p', {}, '정해진 말이 아니라 아무 이야기나 영어로 주고받아요. 처음 한 번만 준비하면 돼요.'),
      step(1, '구글에서 무료 열쇠 받기', h('p', { class: 'sub', style: 'margin:4px 0 10px' }, '구글 계정으로 들어가서 약관에 동의하고, 열쇠(API key) 옆의 복사 단추를 눌러요. 결제 카드는 넣지 마세요. 카드를 넣지 않으면 요금이 나오지 않아요.'), h('a', { class: 'btn wide', href: 'https://aistudio.google.com/apikey', target: '_blank', rel: 'noopener' }, '구글 열쇠 화면 열기')),
      step(2, '돌아와서 붙여 넣기', h('p', { class: 'sub', style: 'margin:4px 0 10px' }, '열쇠는 이 휴대폰에만 저장돼요. 다른 사람에게 보내지 마세요.'), inp, navigator.clipboard && navigator.clipboard.readText ? h('button', { class: 'btn lite wide', style: 'margin-top:8px', onclick: async () => { try { inp.value = (await navigator.clipboard.readText()).trim(); st.textContent = inp.value ? '붙여 넣었어요. 이제 연결해 보기를 눌러 주세요.' : '복사한 것이 없어요.'; } catch (e) { inp.focus(); st.textContent = '칸을 길게 눌러 붙여 넣어 주세요.'; } } }, '복사한 열쇠 붙여 넣기') : null),
      h('button', { class: 'btn wide', onclick: e => test(e.currentTarget) }, '연결해 보기'), st, ok,
      h('p', { class: 'note' }, '만 18세부터 쓸 수 있어요. 대화하는 동안 내 목소리가 구글로 가고, 무료로 쓰는 동안은 구글이 그 내용을 제품 개선에 쓸 수 있어요. 이름, 주소, 비밀번호 같은 개인 정보는 말하지 마세요.'),
      LIVE.on() ? h('button', { class: 'txt red', onclick: () => { LIVE.key(''); toast('AI 대화를 껐어요'); done(); } }, '열쇠 지우고 끄기') : null, h('button', { class: 'txt', onclick: done }, '뒤로')))); }
  const WHY = [['선생님이 칠판에 쓰며 설명해요', '핵심 문장을 끊어 읽고, 언제 쓰는 말인지 배운 다음 소리 내어 따라 해요.'], ['배운 말로 바로 대화해요', '확인 문제를 풀고 나면, 방금 배운 말로 선생님과 이야기해요.'], ['숙제와 복습으로 오래 남아요', '내 이야기로 한 문장 숙제를 하고, 배운 말은 며칠 뒤 수업에서 다시 물어봐요.']];
  const ROAD = [['오늘', '인사하고 이름을 말해요'], ['1주', '문장 35개를 소리 내어 말해 봐요'], ['1달', '주문, 길 묻기, 물건 사기 같은 17가지 상황을 해 봐요'], ['3달', '병원, 공항, 전화까지 34가지 상황을 해 봐요']];
  const road = R => h('div', { class: 'road' }, R.map(([a, b]) => h('div', {}, h('b', {}, a), h('span', {}, b))));
  function why(next, back) { const again = !!back; if (window.__nowhy && !again) return next(); if (!again) undo = intro; app.className = '';
    show(h('main', { class: 'scr why' }, h('div', { class: 'pad stack' }, h('h1', {}, '1대1 영어 수업,\n이렇게 영어가 늘어요'), h('ul', { class: 'tell' }, WHY.map(([a, b]) => h('li', {}, h('b', {}, a), h('small', {}, b)))), h('h2', {}, '하루 한 번, 10분 수업이면'), road(ROAD), h('p', { class: 'sub' }, '느는 속도는 사람마다 달라요. 얼마나 늘었는지는 기록에서 바로 볼 수 있어요.'), h('div', { class: 'foot1' }, h('button', { class: 'btn wide', onclick: next }, again ? '알겠어요' : '시작할게요')))));
  }
  const KWHY = [['매일 집에서 입을 열어요', '원어민 수업에 다니지 않아도, 하루 5분씩 영어를 듣고 소리 내어 말하는 시간이 생겨요.'], ['틀려도 부끄럽지 않아요', '몇 번이고 천천히 다시 들려주고, 어려웠던 낱말은 며칠 뒤에 다시 물어봐요.'], ['배우고 나서 바로 대화해요', '낱말을 배우면 그 말로 묻고 답하고, 나중에는 아이가 선생님이 돼요.'], ['무엇을 배웠는지 보여요', '보호자 화면에서 배운 낱말과, 저녁에 아이에게 물어볼 영어 한마디를 알려 드려요.']];
  function kwhy(next, back) { if (window.__nowhy) return next(); undo = back; app.className = '';
    show(h('main', { class: 'scr why' }, h('div', { class: 'pad stack' }, h('p', { class: 'sub' }, '보호자님께'), h('h1', {}, '집에서도 영어로 말하는 아이'), h('ul', { class: 'tell' }, KWHY.map(([a, b]) => h('li', {}, h('b', {}, a), h('small', {}, b)))), h('p', { class: 'sub' }, '옆에서 같이 소리 내어 말해 주시면 가장 잘 늘어요.'), h('div', { class: 'foot1' }, h('button', { class: 'btn wide', onclick: next }, '다음')))));
  }
  function guardian(back) {
    undo = () => kwhy(() => guardian(back), () => who(back));    const pics = ['🐰', '🐻', '🦊', '🐥', '🐱', '🐶']; let pic = pics[0];
    const row = h('div', { class: 'who' }, pics.map((p, i) => h('button', { 'aria-label': p, 'aria-pressed': String(!i), onclick: e => { pic = p; row.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', 'false')); e.currentTarget.setAttribute('aria-pressed', 'true'); } }, h('b', {}, p))));
    let kst = 1; const ago = h('div', { class: 'lvs' }, ['처음이에요', '낱말은 조금 알아요'].map((t, i) => h('button', { 'aria-pressed': String(!i), onclick: e => { kst = i + 1; [...ago.children].forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); } }, t)));
    const go = () => gate(() => { me().pic = pic; S = fresh(); S.on = true; S.agree = { v: 1, d: day(), by: 'guardian' }; S.kst = band() === 'kid' ? kst : 2; save(); remind(); home(); });
    show(h('main', { class: 'scr' }, h('div', { class: 'pad stack' }, h('h1', {}, '보호자와 함께 시작해요'), h('ul', { class: 'tell' }, ['정해진 교재로만 이야기해요. AI와 나누는 자유 대화는 없어요.', PF.kidListen ? '말소리는 휴대폰 안에서만 글자로 바꿔요. 어디에도 보내거나 저장하지 않아요. 놀이할 때 마이크를 물으면 ‘허용’을 눌러 주세요.' : '말소리를 듣거나 저장하지 않아요. 따라 말한 뒤 버튼을 눌러요.', '카메라를 쓰지 않고, 이름도 묻지 않아요.', '스티커와 기록은 이 앱 안에만 남고, 언제든 지울 수 있어요.'].map(t => h('li', {}, t))),
      h('p', { class: 'sub' }, '아이가 쓸 그림을 골라 주세요.'), row, band() === 'kid' ? h('p', { class: 'sub' }, '영어를 배운 적이 있나요?') : null, band() === 'kid' ? ago : null, h('button', { class: 'btn wide keep', onclick: go }, '보호자가 동의하고 시작하기'), h('button', { class: 'txt', onclick: () => who(back) }, '뒤로'))));
  }

  // ───────── 어린이 화면
  const KN = () => { // 새싹을 다 하면 꿈나무 새 놀이와 새싹 다시 하기를 번갈아
    const up = (S.kst || 1) === 1 && KIDS.every(u => u.st > 1 || S.done[u.id]) && Object.keys(S.days).length % 2 && KIDS.find(u => u.st === 2 && !S.done[u.id]); if (up) return up;
    const L = KIDS.every(u => S.done[u.id]) ? [...KIDS] : KIDS.filter(u => u.st === (S.kst || 1)); return L.find(u => !S.done[u.id]) || L.sort((a, b) => S.done[a.id] < S.done[b.id] ? -1 : 1)[0]; };
  const kcount = () => (S.days[day()] || {}).c || 0, kmax = () => S.set.kmax === undefined ? 3 : S.set.kmax, kstop = () => kmax() > 0 && kcount() >= kmax();
  function knav() {
    const b = (id, i, t, f) => h('button', { 'aria-current': scr === id ? 'page' : null, onclick: f }, ic(i), t);
    return h('nav', {}, b('today', 'today', '오늘', khome), b('path', 'path', band() === 'junior' ? '연습' : '놀이', kpath), b('mine', 'star', '스티커', stickers), b('set', 'gear', '보호자', () => gate(kset)));
  }
  function khome() { leave(); dress(); kview = 0;
    scr = 'today'; app.className = ''; face && (face.eye = .57, face.setMood('smile')); const u = KN(), stop = kstop(), jr = band() === 'junior', nl = jr && next();
    show(h('main', { class: 'scr home kidh' }, video(badge(), whoami()), h('div', { class: 'today stack' }, h('div', { class: 'row' }, h('b', { style: 'font-size:34px;line-height:1' }, me().pic), h('div', { style: 'flex:1' }, h('p', { class: 'sub' }, stop ? jr ? '오늘 연습 끝!' : '오늘 놀이 끝!' : jr ? '오늘의 회화' : '오늘의 놀이'), h('h1', {}, stop ? '내일 또 만나요' : jr ? nl.title : u.t))),
      stop ? h('p', { class: 'sub' }, '오늘 정말 잘했어요. 눈을 쉬게 해 주세요.') : jr ? h('p', { class: 'sub' }, nl.scene) : h('div', { class: 'peekrow' }, u.w.slice(0, 6).map(w => h('span', {}, w.pic))),
      stop ? h('button', { class: 'btn lite wide', onclick: stickers }, '내 스티커 보기') : jr ? h('button', { class: 'btn wide keep', onclick: () => start(next(), 'full') }, ic('phone'), '수업 시작하기') : h('button', { class: 'btn wide keep', onclick: () => start(u, 'kid') }, ic('phone'), '클레어와 놀기'), stop || !jr ? null : h('button', { class: 'btn lite wide', onclick: () => start(u, 'kid') }, '낱말 연습: ' + u.t))), knav());
    if (!stop && band() === 'kid' && !khome.told) { khome.told = 1; say1(`오늘은 ${u.t.replace(/ 놀이$/, '')} 놀이! 아래 큰 버튼을 눌러요.`); }
  }
  let kview = 0; const say1 = t => S.set.kov !== false && speak(t, { lang: 'ko', rate: .95 });
  function kpath() { leave();
    const st = kview || S.kst || 1; scr = 'path'; app.className = '';
    show(h('main', { class: 'scr' }, h('div', { class: 'pad' }, h('h1', {}, band() === 'junior' ? '무엇을 연습할까요?' : '무슨 놀이 할까요?'), h('div', { class: 'lvs' }, [1, 2].map(i => h('button', { 'aria-pressed': String(i === st), onclick: () => { kview = i; kpath(); } }, KSTAGE[i].n)), band() === 'junior' ? h('button', { onclick: () => { viewLv = Math.min(3, S.level); path(); } }, '문장 회화') : null), h('p', { class: 'sub', style: 'margin:-4px 0 10px' }, KSTAGE[st].d),
      h('div', { class: 'tiles kt' }, KIDS.filter(u => u.st === st).map(u => h('button', { class: S.done[u.id] ? 'done' : '', onclick: () => { if (!kstop()) return start(u, 'kid'); toast('오늘은 많이 놀았어요. 내일 또 만나요!'); say1('오늘은 많이 놀았어요. 내일 또 만나요!'); } }, h('b', {}, u.ic || u.w[0].pic), u.t)))), ), knav());
  }
  const KW1 = KIDS.flatMap(u => u.w.map(w => ({ en: w.en, ko: w.ko, pic: w.pic }))), kopen = () => Math.min(7, 4 + Math.floor((S.stick || []).length / 5)); // 스티커 다섯 개마다 선생님께 시킬 수 있는 동작이 하나씩 늘어난다
  const stickRow = c => h('div', { class: 'stick' }, c.map(x => h('button', { 'aria-label': `${(KW1.find(w => `${w.pic}|${w.en}` === x) || {}).ko || ''} 스티커`.trim(), onclick: () => { S.stick = [...(S.stick || []), x]; save(); stickers(true); say1(S.stick.length % 5 || S.stick.length > 15 ? '스티커를 붙였어요! 내일 또 만나요!' : '선물이에요! 다음에는 선생님한테 새로운 걸 시켜 봐요!'); } }, String(x).split('|')[0])));
  const FUN = KIDS.filter(u => /과일|동물|장난감|음식|탈것|놀이|생일|여행/.test(u.t)).flatMap(u => u.w).filter(w => typeof w.pic === 'string').map(w => w.pic + '|' + w.en), funs = () => { const own = new Set(S.stick || []), a = mix(FUN); return [...a.filter(x => !own.has(x)), ...a].slice(0, 5); }; // 수업을 마친 초등 고학년이 고를 스티커
  function stickers(fresh) { leave();
    scr = 'mine'; app.className = ''; const L = S.stick || [];
    show(h('main', { class: 'scr' }, h('div', { class: 'pad' }, h('h1', {}, '내 스티커'), h('p', { class: 'sub', style: 'margin:4px 0 14px' }, L.length ? `모두 ${L.length}개 모았어요. 스티커를 누르면 말해요.` : band() === 'junior' ? '수업이나 연습을 마치면 하나씩 붙여요.' : '놀이를 마치면 하나씩 붙여요.'), h('div', { class: 'stick' }, L.map(z => { const [x, en] = String(z).split('|'), w = KW1.find(w => w.pic === x && (!en || w.en === en)); return h(w ? 'button' : 'span', w ? { 'aria-label': w.ko, onclick: async e => { const b = e.currentTarget; b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); await speak(w.en, { rate: .8 }); if (b.isConnected && scr === 'mine') toast(`${w.en} · ${w.ko}`); } } : {}, x); }), Array.from({ length: Math.max(0, 20 - L.length) }, (_, i) => { const n = L.length + i + 1; return h('span', { class: 'e' }, n % 5 || n > 15 ? n : '🎁'); })), L.length ? fresh === true ? h('button', { class: 'btn wide', style: 'margin-top:16px', onclick: khome }, '🏠 처음으로') : null : h('button', { class: 'btn wide', style: 'margin-top:16px', onclick: khome }, band() === 'junior' ? '수업하고 첫 스티커 받기' : '놀이하고 첫 스티커 받기'), kbook())), knav());
  }
  // 내 책: 놀이에서 아이가 고르고 말한 문장이 한 쪽씩 모인다. 누르면 읽어 주고, 처음부터 끝까지 이어 읽는다
  function kbook() { const B = Object.values(S.book || {}).filter(b => b.p && b.p.every(x => typeof x === 'string')); if (!B.length) return null; let run = 0;
    const one = async (b, el) => { el.classList.add('now'); try { await speak(b.en, { rate: .8 }); } finally { el.classList.remove('now'); } }, cards = B.map(b => { const el = h('button', { class: 'pg', onclick: () => { run++; one(b, el); } }, h('span', { class: 'pp' }, b.p.join('')), h('b', { class: 'en' }, b.en), h('span', { class: 'sub' }, b.ko)); return el; });
    return h('section', { class: 'mybook' }, h('h1', {}, '내가 만든 책'), h('p', { class: 'sub' }, '놀이에서 내가 말한 문장이에요. 누르면 읽어 줘요.'), B.length > 1 ? h('button', { class: 'btn lite wide', onclick: async () => { const me = ++run; for (const [i, b] of B.entries()) { if (me !== run || !cards[i].isConnected) return; cards[i].scrollIntoView({ block: 'center', behavior: 'smooth' }); await one(b, cards[i]); await wait(450); } } }, ic('vol'), '처음부터 읽어 주기') : null, h('div', { class: 'pgs' }, cards)); }
  function krep() { // 보호자에게: 얼마나 했고, 무엇을 물어보면 되는지
    const n = Object.keys(S.kw || {}).length; if (!n) return null; const wk = Object.keys(S.days).filter(d => d > day(-7)).length, bad = Object.entries(S.miss || {}).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]), u = KIDS.filter(u => S.done[u.id]).sort((a, b) => S.done[a.id] < S.done[b.id] ? 1 : -1)[0];
    return h('div', { class: 'ask', style: 'margin-bottom:10px' }, h('p', { class: 'k' }, `이번 주 ${wk}일 · 지금까지 만난 낱말 ${n}개`), bad.length ? h('p', { class: 'sub' }, '아직 헷갈리는 낱말: ', h('b', { class: 'en' }, bad.join(', '))) : null, u ? h('p', { class: 'sub' }, '오늘 이렇게 물어봐 주세요: ', h('b', { class: 'en' }, u.q), h('br'), '아이 대답: ', h('b', { class: 'en' }, KFILL.en(u.f, u.w[0]))) : null);
  }
  function kset() { leave(); dress();
    scr = 'set'; app.className = '';
    show(h('main', { class: 'scr' }, h('div', { class: 'pad' }, h('h1', { style: 'margin-bottom:8px' }, '보호자 설정'), krep(), Object.keys(S.kw || {}).length ? album(1) : null,
      h('div', { class: 'set' }, h('label', { for: 'kst' }, '배우는 단계'), h('select', { id: 'kst', onchange: e => { S.kst = +e.target.value; save(); } }, [1, 2].map(i => h('option', { value: i, selected: (S.kst || 1) === i }, `${KSTAGE[i].n}: ${KSTAGE[i].d}`)))),
      TU.length > 1 ? h('div', { class: 'set' }, h('span', {}, '선생님: 클레어'), h('button', { class: 'btn lite small', onclick: () => { tutors(kset, () => { save(); kset(); }); } }, '바꾸기')) : null,
      h('div', { class: 'set' }, h('span', {}, `쓰는 사람: ${me().pic} ${BAND[band()]}`), h('button', { class: 'btn lite small', onclick: people }, Object.keys(R.people).length < 2 ? '가족 추가' : '바꾸기')),
      h('div', { class: 'set' }, h('label', { for: 'kmax' }, '하루에 놀 수 있는 횟수'), h('select', { id: 'kmax', onchange: e => { S.set.kmax = +e.target.value; save(); } }, [[1, '1번'], [2, '2번'], [3, '3번'], [5, '5번'], [0, '제한 없음']].map(([v, t]) => h('option', { value: v, selected: kmax() === v }, t)))),
      sw('한국말로도 읽어 주기', S.set.kov !== false, v => { S.set.kov = v; save(); }), sw('글자 크게 보기', S.set.big, v => { S.set.big = v; save(); size(); }),
      PF.voices.length > 1 ? h('div', { class: 'set' }, h('label', { for: 'voice' }, '클레어 목소리'), h('select', { id: 'voice', onchange: e => { S.set.voice = e.target.value; save(); speak('Hi! I\'m Claire. Let\'s play!'); } }, PF.voices.map(v => h('option', { value: v.id, selected: S.set.voice === v.id }, v.n)))) : null,
      h('details', { style: 'margin-top:8px' }, h('summary', {}, '아이 정보는 어떻게 다루나요'), h('p', {}, '어린이 화면은 정해진 교재만 쓰고, 말이나 기록을 AI나 서버로 보내지 않아요.'), h('p', {}, PF.kidListen ? '말소리는 휴대폰 안의 음성 인식으로만 글자로 바꾸고 바로 버려요.' : '마이크를 쓰지 않아요. 아이가 소리 내어 말한 뒤 버튼을 눌러 넘어가요.'), h('p', {}, '이름, 사진, 태어난 해는 저장하지 않아요. 고른 그림과 스티커, 배운 놀이만 이 앱 안에 남아요.'), PF.policy ? h('button', { class: 'txt', style: 'padding:0', onclick: policy }, '개인정보 처리방침 전체 보기') : null),
      h('details', {}, h('summary', {}, '아이와 이렇게 써 보세요'), h('p', {}, '옆에서 같이 소리 내어 말해 주시면 가장 많이 늘어요. 하루 한두 번, 5분이면 충분해요.'), h('p', {}, '낮에 배운 낱말을 만나면 "이거 영어로 뭐였지?" 하고 한 번 물어봐 주세요.')),
      h('button', { class: 'txt red', style: 'margin-top:12px;width:100%', onclick: wipe }, '이 아이 기록 지우기'))), knav());
  }
  // 그림 하나. 고양이가 숨은 자리는 두 그림을 겹쳐 보여 준다
  const kp = w => w.cat ? h('span', { class: 'kcat ' + w.cat }, h('i', {}, '🐱'), h('span', {}, w.pic)) : w.pic;
  const mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  class KidCall extends Call {
    constructor(u) { super({ id: u.id }, 'kid'); this.u = u; this.typing = false; this.got = new Set(); this.weak = new Map(); }
    get young() { return S.set.kov !== false; } // 글을 못 읽어도 되게 한국말도 들려준다. 꿈나무는 놀이 방법만 들려준다
    async ko(t, must) { if (this.young && t && (must || (S.kst || 1) === 1)) { await this.speak(t, { lang: 'ko', rate: .95 }); this.chk(); } }
    async turn(o) { // 8초 동안 조용하면 본보기를 다시 들려주고 버튼을 비춘다. 두 번 뒤에는 다음으로 넘어가고, 계속 조용하면 놀이를 마친다
      let n = 0, held = 0, t; const p = super.turn(o), my = this.res, go = () => { t = setTimeout(async () => {
        const gone = () => this.dead || this.res !== my; if (gone()) return; if (this.replaying || PF.paused || this.listening && ++held < 3) return go(); held = 0;
        if (++n > 2) return this.idle(gone); this.ask.classList.add('late');
        if (this.want) await this.again(this.want, .75); if (gone()) return; if (this.mic) this.mic.classList.add('glow');
        if (this.young) { this.quiet(); await this.speak(this.self ? '소리 내어 말하고, 반짝이는 버튼을 눌러요.' : '괜찮아요. 반짝이는 버튼을 누르고 말해요.', { lang: 'ko', rate: .95 }); } if (!gone()) go(); }, 8000); };
      this.late0(); go(); try { const a = await p; if (a.type === 'said') this.sil = 0; return a; } finally { clearTimeout(t); }
    }
    late0() { this.ask.classList.remove('late'); if (face && !this.u.calm && !this.dead) face.to('smile', .45, 380, performance.now()); } // 처음부터 넘어가지 않게, 잠시 뒤에 넘어가기를 보여 준다
    async idle(gone) {
      this.quiet(); this.sil = (this.sil || 0) + 1; const end = this.sil > 2; if (this.young) await this.speak(end ? '오늘은 여기까지 해요. 내일 또 놀아요!' : '괜찮아요. 다음 거 해 봐요!', { lang: 'ko', rate: .95 }); if (gone()) return;
      if (!end) return this.give({ type: 'skip', idle: true }); if (this.most()) return; this.stop(); if (this.si > 0) this.log(); khome();
    }
    async once(k, t) { if ((this.told = this.told || {})[k]) return; this.told[k] = 1; await this.ko(t, true); }
    async both(en, ko, o = {}) { await this.say(en, ko, o); if (o.ko !== false) await this.ko(ko); }
    pic(o) { // 큰 그림 카드
      app.firstChild.classList.remove('low');
      this.want = o.en; this.ask.replaceChildren(h('div', { class: 'kask' }, h('div', { class: 'kpic' + (o.blur ? o.hide ? ' blur' : ' clear' : '') }, kp(o)), h('div', {}, h('p', { class: 'en m' }, o.hide ? '?' : h('mark', {}, o.en)), h('p', { class: 'sub' }, o.blur && o.hide ? '' : o.ko), h('p', { class: 'en heard live', hidden: true }))),
        h('div', { class: 'acts' }, h('button', { onclick: () => this.again(o.en, .8) }, ic('vol'), o.hide ? '힌트 듣기' : '다시 듣기'), h('button', { class: 'soft', onclick: () => this.give({ type: 'skip' }) }, '⏭ 넘어가기')));
    }
    async good(calm) { // 두 번에 한 번만 말로 칭찬하고, 나머지는 웃으며 끄덕인다
      this.gi = (this.gi || 0) + 1; const c = this.ask.querySelector('.kask'); c && c.classList.add('yay'); if (calm) { face && face.nod(.6); await wait(450); this.chk(); return; }
      face && face.setMood('smile'); if (this.gi % 2) { const T = ['Great job!', 'Wonderful!', 'You did it!', 'Awesome!', 'Nice!']; await this.speak(T[(this.gi >> 1) % T.length], { rate: .95 }); } else { face && face.nod(.8); await wait(650); } face && face.setMood('rest'); this.chk();
    }
    miss(w) { this.bad = (this.bad || 0) + 1; if (!w.key) return; S.miss = S.miss || {}; S.miss[w.key] = Math.min(5, (S.miss[w.key] || 0) + 1); this.weak.set(w.key, w); }
    keep(w) { this.got.add(w.key || w.en); if (w.key) { S.kw[w.key] = day(); save(); } }
    async tell(w) { // 듣고 따라 말하기. 두 번까지만
      this.pic(w); await this.ko(w.ko);
      for (let i = 0; i < 2; i++) {
        if (i) this.pic(w); await this.speak(w.en, { rate: .8 }); this.chk(); await this.once('say', this.self ? '큰 소리로 따라 말하고, 아래 커다란 버튼을 눌러요.' : '큰 소리로 따라 말해요.');
        const a = await this.turn(); if (a.type !== 'said') return false; const ok = this.self || MATCH.score(w.en, a.alts).s >= .5;
        if (ok || i) { if (ok) { this.keep(w); await this.good(w.calm); return true; } this.miss(w); if (w.key) { S.kw[w.key] = day(); save(); } await this.speak('Good try!', { rate: .95 }); this.chk(); return 'try'; }
        this.tip('한 번만 더 들어 봐요'); await this.once('again', '한 번만 더 들어 봐요.');
      }
    }
    async oops(w, W, right) { // 클레어가 엉뚱하게 말하면 아이가 고쳐 준다. 가끔은 맞게 말한다
      const x = right ? w : mix(W.filter(o => o.en !== w.en))[0], N = w.en[0].toUpperCase() + w.en.slice(1); this.cap.replaceChildren(h('p', { class: 'en' }, x.en + '?'));
      this.pic({ ...w, hide: true, en: (right ? 'Yes! ' : 'No! ') + N + '!' }); this.noMic = '잘 들어요'; this.micState('off'); await this.speak(`Hmm... ${x.en}?`, { rate: .85 }); this.chk(); await this.once('oops', '클레어 말이 맞아요? 맞으면 예스, 틀리면 노 하고 바르게 말해 줘요.'); this.noMic = null;
      const a = await this.turn(); if (a.type !== 'said') return; const half = !this.self && a.alts.some(t => (right ? /\b(?:yes|yeah|yep)\b/i : /\b(?:no|nope)\b/i).test(t)), ok = this.self || MATCH.score(w.en, a.alts).s >= .5; this.cap.replaceChildren(); this.pic(w); face && face.setMood('smile');
      await this.speak(right ? `Yes! ${N}! Good listening!` : `Oops! Silly me! ${N}! Thank you!`, { rate: .88 }); await wait(500); face && face.setMood('rest'); this.chk(); if (ok) this.keep(w); else if (!half) { this.miss(w); await this.tell(w); }
    }
    async recall(w) { // 그림만 보고 떠올려 말하기
      this.pic({ ...w, hide: true }); if (!w.key) await this.ko(w.ko); await this.speak(w.blur ? 'What is it? Can you guess?' : w.key ? 'What\'s this one?' : 'Can you say it?', { rate: .85 }); this.chk(); await (w.blur ? this.once('guess', '숨은 그림이에요. 뭔지 영어로 맞혀 봐요!') : this.once('recall', '이번엔 혼자 영어로 말해 봐요.'));
      const a = await this.turn(); if (a.type !== 'said') return false; const ok = this.self || MATCH.score(w.en, a.alts).s >= .5;
      this.pic(w); await this.speak(w.en, { rate: .8 }); this.chk();
      if (ok) { this.keep(w); if (w.key && S.miss && S.miss[w.key] && !this.self) { S.miss[w.key]--; if (!S.miss[w.key]) delete S.miss[w.key]; this.weak.delete(w.key); } await this.good(w.calm); return true; }
      this.miss(w); if (this.bad > 4) { if (w.key) { S.kw[w.key] = day(); save(); } await this.speak('Good try! Let\'s go on.', { rate: .95 }); this.chk(); return 'try'; } return this.tell(w);
    }
    async boss() { // 이번엔 아이가 시키고 클레어가 따라 한다
      const L = [['Smile!', '웃어요!', '😀', () => face.setMood('smile')], ['Blink!', '눈을 깜빡여요!', '😉', () => { face.blinkAt = performance.now(); setTimeout(() => { face.blinkAt = performance.now(); }, 500); }], ['Nod!', '고개를 끄덕여요!', '↕️', () => face.nod(1.6)], ['Come here!', '이리 와요!', '👋', () => face.focus(true)], ['Open your mouth!', '입을 벌려요!', '😮', () => face.play([{ v: 'ah', s: 1, at: 0, d: 200 }, { v: 'rest', s: 1, at: 1100, d: 200 }])], ['Close your eyes!', '눈을 감아요!', '😌', () => { face.shut = performance.now() + 1300; }], ['Look surprised!', '깜짝 놀란 얼굴을 해요!', '😲', () => { face.play([{ v: 'oh', s: 1, at: 0, d: 200 }, { v: 'rest', s: 1, at: 1100, d: 200 }]); face.raise = [performance.now(), performance.now() + 1200]; }]], m = kopen(), was = S.kopen || 4, n = Object.keys(S.days).length * 2, two = m > was ? [L[m - 1], L[n % was]] : [L[n % m], L[(n + 1) % m]]; S.kopen = m; S.cmd = S.cmd || {};
      await this.both('Now you tell me what to do!', '이번엔 선생님한테 시켜 봐요! 클레어가 따라 할게요.');
      for (const [en, ko, pic, act] of two) { const w = { en, ko, pic, calm: true }; if (!await (S.cmd[en] ? this.recall(w) : this.tell(w))) break; S.cmd[en] = 1; if (face) { act(); await wait(1500); face.speaking = false; face.setMood('rest'); face.focus(false); } this.chk(); }
      await this.speak('That was fun! Thank you, teacher!', { rate: .95 }); this.chk();
    }
    grid(ws, names) { const g = h('div', { class: 'kgrid' }, ws.map(w => h('button', { 'data-w': w.en, onclick: () => this.give({ type: 'pick', w }) }, h('b', {}, kp(w)), names ? h('span', { class: 'en' }, w.en) : null))); this.ask.replaceChildren(g, h('p', { class: 'en heard live', hidden: true, style: 'margin:0' }), h('div', { class: 'acts' }, h('button', { class: 'soft', onclick: () => this.give({ type: 'skip' }) }, '⏭ 넘어가기'))); app.firstChild.classList.toggle('low', ws.length > 3); return g; }
    async chant(L) { // 박자에 맞춰 이어 말하기. 천천히 한 번, 빠르게 한 번
      const en = L.map(w => w.en).join(', ') + '!', b = L.map(w => h('div', {}, kp(w))); this.cap.replaceChildren(); app.firstChild.classList.remove('low');
      this.ask.replaceChildren(h('div', { class: 'kgrid' }, b), h('div', { class: 'acts' }, h('button', { onclick: () => this.again(en, .85) }, ic('vol'), '다시 듣기'), h('button', { class: 'soft', onclick: () => this.give({ type: 'skip' }) }, '⏭ 넘어가기')));
      for (const [r, s] of [[.85, 'Let\'s chant!'], [1.1, 'Faster!']]) {
        this.want = null; await this.speak(s, { rate: .95 }); this.chk();
        for (const [i, w] of L.entries()) { b.forEach((x, k) => x.classList.toggle('ok', k === i)); await this.speak(w.en, { rate: r }); this.chk(); } b.forEach(x => x.classList.remove('ok'));
        await this.once('chant', L.length === 2 ? '그림을 보면서 둘을 이어서 말해요.' : '그림을 보면서 셋을 이어서 말해요.'); this.want = en; if ((await this.turn()).type !== 'said') return; b.forEach(x => x.classList.add('ok')); await this.good(true);
      }
    }
    async tap(label, nudge) { // 누르기만 기다린다. 이때는 마이크를 열지 않는다
      this.chk(); this.noMic = label || '그림을 눌러요'; this.micState('off'); const grid = this.ask.querySelector('.kgrid'); let t;
      let n = 0, my; const go = () => { t = setTimeout(() => { const gone = () => this.dead || this.res !== my; if (gone()) return; if (PF.paused) return go(); if (++n > 2) return this.idle(gone); this.ask.classList.add('late'); if (grid && grid.isConnected) { grid.classList.add('pulse'); setTimeout(() => grid.classList.remove('pulse'), 2600); } nudge(); go(); }, 8000); };
      try { const r = await new Promise((ok, no) => { this.res = my = ok; this.rej = no; this.ask.classList.toggle('late', !nudge); if (nudge) go(); }); this.chk(); if (r.type === 'pick') this.sil = 0; return r; } finally { clearTimeout(t); this.noMic = null; this.want = null; if (!this.dead) this.micState('off'); }
    }
    async run() {
      const u = this.u, again = !!S.done[u.id]; S.kw = S.kw || {}; const W = u.w.map(w => ({ ...w, key: w.en, calm: u.calm })), all = KIDS.flatMap(k => k.w.map(w => ({ ...w, key: w.en, calm: k.calm, blur: k.st === 1 }))), ms = k => (S.miss || {})[k] || 0;
      const old = Object.keys(S.kw).filter(k => S.kw[k] < day() && !W.some(w => w.key === k)).sort((a, b) => ms(b) - ms(a) || (S.kw[a] < S.kw[b] ? -1 : 1)).map(k => all.find(w => w.key === k)).filter(Boolean).slice(0, again ? 6 : 4), days = Object.keys(S.days).length, pro = days > 3, fast = !this.self && !S.kbad && Object.keys(S.done).length > 2;
      const st = [...(old.length ? ['기억나요?'] : []), '낱말', '몸으로', '낱말 더', '찾기', '이야기']; this.ui(st); let i = 0; this.stage(0); const next = () => this.stage(++i), half = Math.ceil(W.length / 2);
      await this.both('Hi! Let\'s play together!', '안녕하세요! 같이 놀아요!');
      if (old.length) { for (const [i, w] of old.entries()) { const U = KIDS.find(k => k.w.some(x => x.en === w.key)); if (i < old.length - 1 || U.calm || Object.keys(S.done).length < 2) { await this.recall(w); continue; }
        await this.both(U.q, U.qk); if (await this.recall({ ...w, key: null, blur: false, en: KFILL.en(U.f, w), ko: KFILL.ko(U.fk, w) })) { S.kw[w.key] = day(); save(); } } next(); }
      const words = async (L, sing) => { this.cap.replaceChildren(h('p', { class: 'sub' }, u.t)); if (!again && !fast) for (const w of L) await this.tell(w); for (const w of mix(L)) await this.recall(w); if (sing) await this.chant(L); };
      await words(W.slice(0, half), true); next();
      // 몸으로 하기: 그림을 먼저 보여 주고, 안 눌러도 넘어간다
      for (const [i, m] of [u.m, ...mix(KIDS.filter(k => k !== u && S.done[k.id])).slice(0, 1).map(k => k.m)].entries()) { // 배운 동작도 하나 더. 그때는 한국말 없이 듣는다
      this.ask.replaceChildren(h('div', { class: 'kask' }, h('div', { class: 'kpic' }, m[2]), h('p', { class: 'k' }, m[1])), h('div', { class: 'acts' }, h('button', { class: 'go', onclick: () => this.give({ type: 'pick' }) }, '했어요!')));
      await this.both(m[0], m[1], { keep: true, ko: i ? false : undefined }); const t = setTimeout(() => this.noMic && !PF.paused && this.give({ type: 'pick' }), 10000); try { await this.tap('몸으로 해 봐요'); } finally { clearTimeout(t); } await this.good(); }
      await this.boss(); next();
      await words(W.slice(half), !pro || days % 2); next();
      // 찾기: 두 번은 듣고 찾고, 두 번은 아이가 선생님이 된다
      const seq = mix(W).slice(0, 4), three = w => mix([w, ...mix(W.filter(x => x !== w)).slice(0, 2)]), mark = (w, c) => { const b = [...this.ask.querySelectorAll('.kgrid button')].find(b => b.dataset.w === w.en); if (b) c ? b.classList.add(c) : b.disabled = true; };
      const head = (t, say) => this.cap.replaceChildren(h('div', { class: 'line' }, h('p', { class: 'en' }, t), say ? this.hearBtn(() => say) : null));
      const G = { find: async () => { for (const w of seq.slice(0, 2)) {
        head('잘 듣고 찾아보세요', w.en); this.grid(three(w)); this.noMic = '잘 들어요'; this.micState('off'); await this.once('find', '잘 듣고 그림을 눌러요.'); await this.speak(`Which one is it? ${w.en}!`, { rate: .82 }); this.chk();
        for (let k = 0; ; k++) { const a = await this.tap(null, () => this.speak(w.en, { rate: .8 })); if (a.type !== 'pick' || !a.w) { if (a.idle) { mark(w, 'ok'); await this.speak(w.en, { rate: .8 }); this.chk(); } break; } if (a.w.en === w.en) { mark(w, 'ok'); await this.good(); break; } mark(a.w); await this.speak(k ? w.en : `Listen again. ${w.en}!`, { rate: .75 }); this.chk(); }
      } }, teach: async () => { for (const w of seq.slice(2, 3)) {
        const L = three(w); head('이번엔 내가 선생님!'); this.grid(L); this.want = null; await this.speak('Now you are the teacher! Say one in English!', { rate: .85 }); this.chk(); await this.once('teach', this.self ? '이번엔 선생님이 돼 봐요! 하나를 영어로 말하고, 그 그림을 눌러요.' : '이번엔 선생님이 돼 봐요! 하나를 영어로 말해 주세요.');
        const a = this.self ? await this.tap('말하고 눌러요', () => this.speak('Say one in English!', { rate: .85 })) : await this.turn(); if (a.type === 'skip') break; let x = a.w;
        if (!x && a.alts) { const r = L.map(o => [MATCH.score(o.en, a.alts).s, o]).sort((p, q) => q[0] - p[0])[0]; x = r[0] >= .5 ? r[1] : null; }
        if (x) { mark(x, 'ok'); this.keep(x); await this.speak(`You said ${x.en}! You're a good teacher!`, { rate: .9 }); await wait(400); this.chk(); } else await this.tell(w);
      }
      }, ears: async () => { // 귀 쫑긋: 비슷하게 들리는 두 낱말을 듣고 고른다
        const n = days * 2; for (const [r, q] of [KPAIRS[n % KPAIRS.length], KPAIRS[(n + 1) % KPAIRS.length]].entries()) {
          head('귀 쫑긋! 잘 들어 봐요'); const g = this.grid(q); g.classList.add('two'); this.noMic = '잘 들어요'; this.micState('off'); await this.speak(r ? 'And these two!' : 'Listen carefully!', { rate: .9 }); this.chk(); await this.once('ears', '비슷한 말이 두 개 나와요. 귀를 쫑긋하고 들어 봐요.');
          for (const [k, w] of q.entries()) { g.children[k].classList.add('ok'); await this.speak(w.en + '.', { rate: .75 }); this.chk(); if (r < 1 || !S.kall) await this.ko(w.ko); g.children[k].classList.remove('ok'); }
          for (const w of [mix(q)[0], ...(r ? [] : [mix(q)[0]])]) { this.grid(q).classList.add('two'); head('어느 그림일까요?', w.en); this.noMic = '잘 들어요'; this.micState('off'); await this.speak(`Which one? ${w.en}!`, { rate: .8 }); this.chk(); const a = await this.tap(null, () => this.speak(w.en, { rate: .75 })); if (a.type === 'skip' && !a.idle) return; const hit = a.w && a.w.en === w.en; mark(w, 'ok'); if (hit) await this.good(); else { await this.speak(`It's ${w.en}. ${w.en}!`, { rate: .75 }); await wait(400); } this.chk(); }
        }
      }, oops: async () => { await this.oops(seq[3], W); await this.oops(seq[0], W, Math.random() < .5); } }; // 익숙해지면 날마다 다른 두 놀이를 다른 차례로
      for (const k of pro ? (days % 3 === 1 ? [mix(['find', 'teach', 'oops'])[0], 'ears'] : mix(['find', 'teach', 'oops']).slice(0, 2)) : ['find', 'teach', 'oops']) await G[k](); next();
      // 이야기: 처음엔 따라 하고, 다음부터는 스스로 말한다
      const used = new Set();
      for (let n = 0; n < 3; n++) {
        const left = W.filter(w => !used.has(w.en)); if (!left.length) break;
        await this.both(n ? 'Let\'s do one more! ' + u.q.replace(/^Oh no, w/, 'W') : u.q, u.qk, { ko: n ? false : undefined }); this.grid(left, true); await this.once('pick', '마음에 드는 그림을 눌러요.');
        const a = await this.tap(null, () => this.speak(u.q, { rate: .85 })); if (!a.w) break; let w = a.w, two = false; used.add(w.en);
        if (n === 2 && !u.calm && !/^동물$|숫자|학교|고양이|계절|날씨|탈것/.test(u.t)) { // 셋째 판은 둘을 이어 긴 문장으로
          await this.both('And one more!', '하나 더 골라요!'); this.grid(mix(W.filter(x => x.en !== w.en)).slice(0, 3), true); const b = (await this.tap(null, () => this.speak('And one more!', { rate: .85 }))).w;
          if (b) { two = true; w = { ...w, x: w.x + ' and ' + b.x.replace(/^A(n?) /, 'a$1 '), kx: w.kx + (u.fk === '{x}.' ? '. 그리고 ' : /\{x\}(\{(을|이|은|이에요)\}|에 가| 주세요| 먹어| 타고)/.test(u.fk) ? '하고 ' : ', ') + b.kx, pp: [w.pic, b.pic], pic: h('span', { style: 'display:block;width:1.3em;font-size:.55em' }, w.pic, b.pic), re: ['Wow! What a long sentence! Good job!', '와! 긴 문장을 말했어요! 잘했어요!'] }; }
        }
        this.cap.replaceChildren(h('p', { class: 'sub' }, u.qk));
        const line = { ...w, key: null, en: KFILL.en(u.f, w), ko: KFILL.ko(u.fk, w) }; const did = await (n && !two ? this.recall(line) : this.tell(line)); if (did && !u.calm) { const pg = { p: two ? w.pp : [w.pic], en: line.en, ko: line.ko }; S.book = { ...S.book, [u.id]: pg }; save(); } await this.both(...(two && did !== true ? ['Good try! That was a long one!', '잘해 봤어요! 긴 문장이었어요!'] : w.re || [KFILL.en(u.r, w), KFILL.ko(u.rk, w)])); await wait(400); this.chk();
      }
      const [q, qk, r, rk] = u.a; this.cap.replaceChildren(h('p', { class: 'sub' }, '이번엔 클레어에게 말해 봐요')); if (await this.tell({ en: q, ko: qk, pic: '💬' })) { await this.both(r, rk); await wait(500); this.chk(); }
      await this.tale();
      if (!(this.bad > 4)) for (const w of [...this.weak.values()].slice(0, 2)) await this.recall(w); // 헷갈린 낱말은 끝나기 전에 한 번 더
      await this.both('You were great today! Bye-bye!', '오늘 정말 잘했어요! 안녕!'); S.done[u.id] = day(); S.kbad = this.bad || 0; if (!S.kall && KIDS.every(k => S.done[k.id])) { S.kall = day(); this.all = true; } save(); this.end();
    }
    async tale() { // 사흘에 한 번, 배운 낱말로 짧은 이야기. 아이가 고른 대로 이어진다. 세 가지가 돌아가며 나온다
      const P = t => KIDS.find(k => k.t === t).w.filter(w => S.kw[w.en]), n = Object.keys(S.days).filter(d => d < day()).length; if (band() !== 'kid' || this.u.calm || n % 3) return;
      const ko = t => KFILL.ko(t, { kx: '' }), duo = (...p) => h('span', { style: 'display:block;width:1.3em;font-size:.55em' }, p), ask = async (en, k, L) => { await this.both(en, ko(k)); this.grid(mix(L).slice(0, 3)); return (await this.tap(null, () => this.speak(en, { rate: .85 }))).w; };
      const A = P('동물'), F = [...P('과일'), ...P('맛있는 음식')], V = P('탈것'), W = P('날씨'), C = P('옷 입기'), T = P('장난감'), K = P('색깔'), N = P('숫자').slice(1);
      const play = async () => { const a = await ask('Story time! Who came to play?', '이야기 시간이에요! 누가 놀러 왔을까요?', A); if (!a || !await this.tell({ en: `Hello, ${a.en}!`, ko: `안녕, ${a.ko}!`, pic: a.pic })) return;
        const f = await ask(`The ${a.en} is hungry! What does the ${a.en} want?`, `${a.ko}{이} 배고파요! 뭐 먹고 싶을까요?`, F); if (!f || !await this.tell({ en: `The ${a.en} wants ${f.x}!`, ko: ko(`${a.ko}{은} ${f.ko}{을} 먹고 싶대요!`), pic: duo(a.pic, f.pic) })) return;
        await this.both(`Yum, yum, yum! Now the ${a.en} is happy!`, ko(`냠냠냠! 이제 ${a.ko}{은} 기뻐요!`));
        const v = V.length > 2 && await ask(`Time to go home! How does the ${a.en} go?`, `집에 갈 시간이에요! ${a.ko}{은} 뭐 타고 갈까요?`, V); if (v) await this.tell({ en: `The ${a.en} goes by ${v.en}!`, ko: ko(`${a.ko}{은} ${v.ko} 타고 가요!`), pic: duo(a.pic, v.pic) });
        await this.tell({ en: `Bye-bye, ${a.en}!`, ko: `잘 가, ${a.ko}!`, pic: a.pic }); };
      const out = async () => { const w = await ask('Story time! Let\'s look outside! How\'s the weather?', '이야기 시간이에요! 밖을 봐요! 날씨가 어때요?', W); if (!w || !await this.tell({ en: `It's ${w.en}.`, ko: w.ko + '.', pic: w.pic })) return;
        const c = await ask('Let\'s go out! What do you need?', '밖에 나가요! 뭐가 필요해요?', /hot|sunny/.test(w.en) && C.filter(c => /hat|shoes|socks/.test(c.en)).length > 1 ? C.filter(c => /hat|shoes|socks/.test(c.en)) : C); if (!c || !await this.tell({ en: `I need ${c.x}.`, ko: ko(`${c.ko}{이} 필요해요.`), pic: c.pic })) return;
        const v = await ask('How do you want to go?', '뭐 타고 갈래요?', V); if (!v || !await this.tell({ en: `Let's go by ${v.en}!`, ko: `${v.ko} 타고 가요!`, pic: v.pic })) return; await this.both('Here we go! That was fun!', '출발! 정말 재미있었어요!'); };
      const shop = async () => { const t = await ask('Welcome to my toy shop! What do you want?', '장난감 가게예요! 뭐 갖고 싶어요?', T); if (!t || !await this.tell({ en: `I want ${t.x}, please.`, ko: ko(`${t.ko} 주세요.`), pic: t.pic })) return;
        const c = await ask('What color?', '무슨 색으로 줄까요?', K); if (!c || !await this.tell({ en: `The ${c.en} one, please.`, ko: `${c.ko}으로 주세요.`, pic: duo(t.pic, c.pic) })) return;
        const m = N.length > 2 && await ask('How many?', '몇 개 줄까요?', N); if (m) await this.tell({ en: `${m.en[0].toUpperCase() + m.en.slice(1)}, please.`, ko: `${{ 둘: '두', 셋: '세', 넷: '네' }[m.ko] || m.ko} 개 주세요.`, pic: duo(t.pic, m.pic) });
        await this.both('Here you are!', '여기 있어요!'); await this.tell({ en: 'Thank you!', ko: '고맙습니다!', pic: t.pic }); };
      const S3 = [[play, A.length > 2 && F.length > 2], [out, W.length > 2 && C.length > 2 && V.length > 2], [shop, T.length > 2 && K.length > 2]], k = Math.floor(n / 3) % 3, x = [0, 1, 2].map(i => S3[(k + i) % 3]).find(x => x[1]); if (x) await x[0]();
    }
    log() { if (this.logged) return; this.logged = true; const k = day(), d = S.days[k] || { s: 0, w: 0, c: 0 }; d.s += this.sents; d.w += this.words; d.c++; S.days[k] = d; save(); } // 한 번 논 것은 다 마치지 않아도 센다
    most() { if (this.si < this.stages.indexOf('찾기')) return false; S.done[this.u.id] = day(); S.kbad = this.bad || 0; save(); this.stop(); this.end(); return true; } // 절반을 넘겼으면 한 놀이로 치고 스티커를 준다
    hang() { if (!this.sure) { this.sure = 1; toast('한 번 더 누르면 놀이가 끝나요'); if (this.res && !this.listening) say1('한 번 더 누르면 놀이가 끝나요.'); setTimeout(() => { this.sure = 0; }, 2500); return; } if (this.most()) return; this.stop(); if (this.si > 0) this.log(); home(); }
    end() {
      this.close(); this.log(); app.className = ''; call = null; face && (face.eye = .57, face.setMood('smile')); const n = this.u.w.filter(w => this.got.has(w.en)).length;
      const c = mix(this.u.w.map(w => typeof w.pic === 'string' ? w.pic + '|' + w.en : w.pic).concat(['⭐', '🌈', '🌻'])).slice(0, 5); if (this.young) speak(this.all ? '스물네 가지 놀이를 모두 했어요! 정말 대단해요! 스티커를 하나 골라요.' : '오늘 정말 잘했어요! 스티커를 하나 골라요.', { lang: 'ko', rate: .95 });
      show(h('main', { class: 'scr home' }, video(badge()), h('div', { class: 'today stack' }, h('h1', {}, this.all ? '스물네 가지 놀이를 모두 했어요!' : '잘했어요!'), h('p', { class: 'sub' }, (this.all ? '이제 배운 말을 섞어서 다시 놀아요. ' : n ? this.self ? `오늘 만난 낱말 ${n}개. ` : `오늘 스스로 말한 낱말 ${n}개. ` : '') + '붙일 스티커를 골라요.'), stickRow(c),
        h('div', { class: 'line' }, h('p', { class: 'sub' }, '가족이 물어봐 주세요: ', h('b', { class: 'en' }, this.u.q), h('br'), '아이 대답: ', h('b', { class: 'en' }, KFILL.en(this.u.f, this.u.w.find(w => this.got.has(w.en)) || this.u.w[0]))), h('button', { class: 'hear', 'aria-label': '질문 듣기', onclick: () => speak(this.u.q, { rate: .85 }) }, ic('vol'))))));
    }
  }
  window.App = { note: t => toast(t), next: () => next(), again: () => again2(), back() { const s = $('.sheet'); if (s) { s.remove(); s.back && s.back(); return true; } if (call && !call.dead) { call.hang(); return true; } if (!S.on) { if (!undo) return false; const f = undo; undo = null; PF.hush(); f(); return true; } if (scr !== 'today') { home(); return true; } return false; }, get state() { return S; }, get call() { return call; }, get face() { return face; }, start, home, answer() { if (!S.on) return; if (kid()) { if (!call || call.dead) khome(); return; } ring(); } };

  // ───────── 시작
  (async () => {
    if (PF.kind === 'android' && window.CSS && !CSS.supports('color', 'light-dark(#000,#fff)')) { // 오래된 휴대폰: 화면 부품이 낡으면 색이 깨진다
      show(h('main', { class: 'scr', style: 'padding:40px 22px;background:#fff;color:#121314' }, h('h1', {}, '화면 부품을 새로 받아 주세요'), h('p', { style: 'margin:14px 0' }, '이 휴대폰의 Android System WebView가 오래되어 클레어가 제대로 보이지 않아요. 업데이트한 뒤 다시 열어 주세요.'), h('a', { href: 'https://play.google.com/store/apps/details?id=com.google.android.webview', style: 'display:block;padding:14px;border-radius:14px;background:#0a7d45;color:#fff;text-align:center' }, '업데이트하기'))); window.__booted = true; return;
    }
    face = new Face(canvas); face.setMood('smile');
    PF.onPause = on => { if (call && !call.dead) call.pause(on); else if (on) PF.cancelListen && PF.cancelListen(); if (on) PF.hush(); }; PF.onDenied = w => { if (w === 'mic') { if (call && !call.dead) { call.toType(''); if (!kid()) micOff(); } else { PF.cancelListen(); toast('마이크가 꺼져 있어요. 글자로 적어 주세요'); } } if (w === 'noti') { S.set.remind = false; save(); PF.setReminder && PF.setReminder(-1, 0); if (scr === 'set') settings(); toast('알림을 허락해야 전화가 와요'); } };
    addEventListener('click', e => { const b = e.target.closest && e.target.closest('button'); if (b && !PF.canSpeak && /듣기$/.test(b.getAttribute('aria-label') || b.textContent)) toast(PF.owned ? '위의 ‘소리 켜기’를 누르면 들려요' : PF.kind === 'web' ? '여기서는 소리가 나지 않아요' : '선생님 목소리를 받으면 들을 수 있어요'); }, true);
    PF.changed = () => { if (PF.canSpeak && $('.getv')) $('.getv').remove(); { const g = $('.getvs'); if (g && PF.canSpeak) { g.go(); mute = 0; } } if (scr === 'set' && !(call && !call.dead) && !kid()) settings(); };
    await PF.ready; let st = await PF.load();
    const had = !!st; if (st && st.v === 2 && st.people && st.people[st.cur]) R = st; else if (st && st.v === 1) R.people.p1.s = st; S = full(me().s); MATCH.free(S.name); remind(); if (!S.on && PF.fontScale >= 1.15) S.set.big = true; grew(); size(); await Promise.race([dress(), wait(4000)]);
    if (PF.awakeOn) { let k = null; setInterval(() => { const on = !!(call && !call.dead || radio); if (on !== k) PF.awakeOn(k = on); }, 1000); }
    window.__booted = true;
    const go = () => { const P0 = S.pend; delete S.pend; if (P0 && S.on && Date.now() - P0.t < 6e5) { const l = P0.id ? [...window.LESSONS, ...(S.own || [])].find(x => x.id === P0.id) || next() : null; hero(N('클레어'), '마이크가 준비됐어요', '전화를 받고 편하게 말해 보세요', () => start(l, P0.mode), h('button', { class: 'txt', onclick: home }, '나중에 할게요')); return; } if (window.SITE && /^\?ai\b/.test(location.search)) return aiPage(); if (window.SITE && /^\?app\b/.test(location.search) && !(PF.alone && PF.alone())) return appPage(); if (/^\?call$/.test(location.search) && S.on) App.answer(); else S.on ? here().length > 1 ? whoNow() : home() : intro(); };
    go();
    // 계정에 둔 기록이 오면 합친다. 수업하는 중이면 끝난 뒤에
    PF.cloud && PF.cloud(function got(d, done) {
      if (call && !call.dead || radio || $('.sheet')) return setTimeout(() => got(d, done), 1500);
      if (d && d.v === 2 && d.people && d.people[d.cur]) {
        if (had) R = PF.merge(R, d); else { const s0 = S; R = d; if (s0.on) { const s1 = me().s = full(me().s); Object.assign(s1.done, { ...s0.done, ...s1.done }); for (const k in s0.days) if (!s1.days[k]) s1.days[k] = s0.days[k]; const en = new Set(s1.cards.map(c => c.en)); s0.cards.forEach(c => en.has(c.en) || s1.cards.push(c)); s1.name = s1.name || s0.name; s1.nk = s1.nk || s0.nk; s1.on = true; } }
        const on = S.on; S = full(me().s); MATCH.free(S.name); grew(); size(); done(); if (S.on && (!on || scr === 'today')) home();
      } else done();
      if (S.on) save();
    });
  })();
})();
