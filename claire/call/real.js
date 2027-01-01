// 진짜 AI로 하는 클레어 전화. 서버 주소가 있는 기기에서만 켜지고, 안 이어지면 준비된 통화로 넘어간다
window.REAL = async function (o) {
  const { K, S, D, sub, card, mem, save } = o, { $, h, ic, wait } = K, k = K.run, d = D.chat ? null : DAYS14.DAYS[D.i], LX = []; let C = null, dead = 0, quiet = 0, hushT = 0, idleT = 0, muted = false, end, mine = '', shape = 0, keyT = 0;
  const done = new Promise((ok, no) => { end = { ok, no }; }), face = () => K.faces.claire, cat = s => DAYS14.fill(s, S.cat || 'Lucky');
  const news = () => d ? d.her.map(s => s[0] === 's' ? s[1] : s[0] === 'q' || s[0] === 'food' || s[0] === 'place' ? '(ask their opinion: ' + s[1] + ')' : '').filter(Boolean).map(cat).join(' ') : '';
  const sys = () => `You are Claire, a friend who video-calls a Korean adult every day so they get used to speaking English. This is a phone call between friends, NOT a lesson.
Claire: warm, calm, dry sense of humor. Likes baking that goes wrong, old movies, rainy days, people-watching. Has a cat.
You are an AI character. If sincerely asked, say so plainly. Do not claim a real human life beyond the story below.
HOW YOU TALK
- English, clear and a little slow. One or two short sentences per turn, under 20 words in total. Easy everyday words. If they do well, talk more naturally; if they struggle, go simpler.
- First react to what they actually said, with a feeling or your own view. Then sometimes ask ONE question. At least one turn in three, ask nothing. Never interview them, never repeat a question or stock phrases such as "That's great".
- Start from their day: what they did, ate, saw, felt. Follow them anywhere, to any subject.
- They may speak Korean or mix it in. Give the English for it as one short line they can copy ("Oh, you mean: I worked late."), then carry on in English.
- If they make a mistake, do not explain. Use the right form naturally in your reply. If they ask about English or ask for Korean, help briefly in simple Korean, then go back to English.
- If you did not hear them well, say so and guess. If they say goodbye, say a short warm goodbye.
- Notes in (parentheses) are from the app, not from them. Follow them and never mention them.
- Suitable for everyone. Do not ask for full names, addresses, workplaces, passwords or money. If they seem to be in real danger or despair, drop the jokes, be kind, and tell them in Korean to call 109 or 119 now.
It is about ${new Date().getHours()}:00 in Korea.${d ? `\nYour own news today, to share bit by bit after you have talked about their day, in your own words: ${news()}\nSomewhere in the call, use the phrase "${d.key.en}" naturally and get them to use it once.` : ''}${mem.length ? '\nFrom earlier calls, bring up one of these early: ' + mem.join(' ') : ''}${LX.length ? '\nThe call so far (most recent last):\n' + LX.slice(-14).join('\n') : ''}`;
  const SH = ['mama', 'see', 'go', 'yes', 'you', 'far', 'he', 'five', 'day', 'no'];
  const mouth = (id, E, dl) => { const f = face(); if (!f || !f.gl) return; const now = performance.now() + dl, q = f.speaking ? f.q : []; let i = 0; while (i < E.length) { if (E[i] < .012) { i++; continue; } let n = i; while (n < E.length && n - i < 7 && E[n] >= .012) n++; const pw = Math.min(1.1, .55 + Math.max(...E.slice(i, n)) * 3); for (const e of FacePlan.shapeWord(SH[shape++ % SH.length], 0, (n - i) * 20)) q.push({ v: e.v, s: Math.min(1.1, (e.s || 1) * pw), at: now + i * 20 + e.at, d: e.d }); i = n; } q.push({ v: 'rest', s: 1, at: now + E.length * 20 + 40, d: 110 }); f.q = q.filter((e, n) => !(e.v === 'rest' && n < q.length - 1)); f.speaking = true; };
  const bar = (s, t, t2) => { const b = $('.mic'); if (!b) return; b.className = 'mic' + (s === 'me' ? ' live' : ''); $('b', b).textContent = t; $('small', b).textContent = t2 || ''; };
  const stop = () => { dead = 1; clearTimeout(hushT); clearTimeout(idleT); clearTimeout(keyT); C && C.stop(); C = null; };
  const over = e => { if (dead) return; stop(); e ? end.no(e) : end.ok(); };
  const my = () => { muted ? bar('', '마이크가 꺼져 있어요', '누르면 다시 켜져요') : bar('me', '편하게 말하세요', '한국말이 섞여도 알아들어요'); clearTimeout(hushT); if (!muted && quiet < 2) hushT = setTimeout(() => { if (dead || !C || C.busy()) return; quiet++; C.tell('claire', quiet === 1 ? '(They have gone quiet. Help with one short easy line: offer two choices they can just pick from.)' : '(Still quiet. Say one short funny thought of your own. Ask nothing.)'); }, quiet ? 20000 : 13000); };
  const heard = t => { LX.push('LEARNER: ' + t); K.heard.push({ t, helped: 0 }); if (K.heard.length === 5) D.told = d ? 1 : 0; if (d && new RegExp(d.key.re).test(DAYS14.norm(t))) { S.keys[d.key.en] = (S.keys[d.key.en] || 0) + 1; save(); } };
  const idle = () => { clearTimeout(idleT); idleT = setTimeout(() => over(), 180000); };
  async function again() { bar('', '다시 잇고 있어요'); for (let i = 0; i < 3 && !dead; i++) { try { await C.join('claire'); if (dead) return; C.turnTo('claire'); my(); return; } catch (e) { if (dead) return; if (e.code === 'quota') { K.note('오늘 무료로 쓸 수 있는 만큼 다 썼어요. 내일 다시 통화해요.'); return over(); } await wait(1200 * (i + 1)); } } if (!dead) { K.note('연결이 끊겼어요. 인터넷을 확인해 주세요.'); over(); } }
  const on = { level: r => { const b = $('.mic'); b && b.style.setProperty('--v', Math.min(1, r * 9).toFixed(2)); }, mouth,
    start: () => { clearTimeout(hushT); bar('', '클레어가 말하고 있어요', '끼어들어도 돼요'); },
    me: (t, f) => { quiet = 0; clearTimeout(hushT); idle(); sub('me', t, ''); if (f) heard(t); },
    said: (id, t, f) => { sub('claire', t, ''); if (f) { LX.push('Claire: ' + t); if (d && !D.key && t.toLowerCase().includes(d.key.en.toLowerCase().replace(/[.?!]+$/, ''))) { D.key = d.key; card(d.key.en, d.key.ko); keyT = setTimeout(() => card(), 9000); } } },
    cut: () => { face() && face().hush(); my(); }, end: () => { face() && face().hush(); my(); }, lost: () => { if (!dead) again(); } };
  const help = t => { if (!C) return; quiet = 0; clearTimeout(hushT); C.cut(); C.tell('claire', t); bar('', '잠깐만요'); };
  const R = await LIVE.room({ sys, first: 'claire', slow: S.n < 3 }, on); if (k !== K.run) { R.stop(); throw { quit: 1 }; } C = R;
  K.dock(h('button', { class: 'mic', onclick: () => { muted = !muted; C.mute(muted); my(); } }, h('span', { class: 'rings' }, ic('mic')), h('span', {}, h('b', {}), h('small', {}))),
    h('button', { class: 'koask', onclick: () => help('(They want to answer but do not know how. In one short Korean sentence say they could say it like this, then give two very short English answers they can copy. Then wait.)') }, '뭐라고 말하지?'),
    h('div', { class: 'side' }, h('button', { class: 'txt', onclick: () => help('(They did not understand your last line. Say what it means in simple Korean in one sentence, then say the English again, slower and simpler.)') }, '무슨 뜻이야?'), h('button', { class: 'txt', onclick: () => help('(They want to talk about something else. Jump straight to a completely new subject.)') }, '다른 얘기')));
  bar('', '클레어가 인사하려고 해요'); idle(); C.tell('claire', `(They just picked up your call. ${S.log.length ? 'You have talked before. Greet them like a friend you know' : 'This is your first call. Greet them in one very easy sentence and say who you are'}, then ${mem.length ? 'ask about one thing you remember.' : 'ask one easy thing about their day.'} Two short sentences at most.)`);
  return { done, stop, over, get log() { return LX; } };
};
