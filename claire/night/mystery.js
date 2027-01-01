// 어젯밤 아홉 시: 사건 만들기, 질문 알아듣기, 대답 고르기. 화면은 night.js
(function (root) {
  const WHO = { emma: ['Emma', '엠마', 'emma ema emmer anna emily'], henry: ['Henry', '헨리', 'henry henri hendry hungry harry'], noah: ['Noah', '노아', 'noah noa nora noel'], jiho: ['Jiho', '지호', 'jiho gio geo g jio joe jeho zeho jihoo'], yuna: ['Yuna', '유나', 'yuna una luna junior eunah unah yuma eunice yunah'], mina: ['Mina', '미나', 'mina meena nina minna mena amina'] };
  const ROOM = { living: ['living room', '거실', 'living leaving'], kitchen: ['kitchen', '부엌', 'kitchen chicken'], garden: ['garden', '정원', 'garden gardens guard'], library: ['library', '서재', 'library liberty'], bathroom: ['bathroom', '욕실', 'bathroom bath bathrooms'], garage: ['garage', '차고', 'garage garbage'] };
  // 물건: 이름, 뜻, 들어 있는 자리 말, 자백
  const ITEM = {
    cake: ['cake', '케이크', [['Okay, okay! I took the cake.', '알았어요, 알았어요! 케이크는 제가 가져갔어요.'], ["I was so hungry!", '너무 배가 고팠어요!']]],
    ring: ['ring', '반지', [['Okay. I took the ring.', '그래요. 반지는 제가 가져갔어요.'], ["It was so pretty, and now it won't come off!", '너무 예뻐서 껴 봤는데, 이제 안 빠져요!']]],
    guitar: ['guitar', '기타', [['All right. I took the guitar.', '좋아요. 기타는 제가 가져갔어요.'], ["Grandma plays it every night, and I can't sleep!", '할머니가 밤마다 치셔서 잠을 못 자겠어요!']]],
    bear: ['teddy bear', '곰 인형', [["Okay. I took the teddy bear.", '네, 곰 인형은 제가 가져갔어요.'], ["I can't sleep without a teddy bear!", '저는 곰 인형이 없으면 잠을 못 자요!']]],
    camera: ['camera', '카메라', [['Okay, okay! I took the camera.', '알았어요! 카메라는 제가 가져갔어요.'], ["There is a very funny picture of me in it!", '그 안에 제 웃긴 사진이 있단 말이에요!']]]
  };
  const DO = { kitchen: [['I was making tea.', '차를 끓이고 있었어요.'], ['I was washing the dishes.', '설거지를 하고 있었어요.']], garden: [['I was watering the flowers.', '꽃에 물을 주고 있었어요.'], ['I was looking at the moon.', '달을 보고 있었어요.']], library: [['I was reading a book.', '책을 읽고 있었어요.'], ['I was writing a letter.', '편지를 쓰고 있었어요.']], bathroom: [['I was taking a bath.', '목욕을 하고 있었어요.'], ['I was brushing my teeth.', '이를 닦고 있었어요.']], garage: [['I was washing the car.', '세차를 하고 있었어요.'], ['I was fixing my bike.', '자전거를 고치고 있었어요.']] };
  const ids = Object.keys(WHO), rooms = Object.keys(ROOM), ALIBI = rooms.filter(r => r !== 'living');
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }, pick = a => a[Math.random() * a.length | 0];
  const last = s => { const c = s.charCodeAt(s.length - 1) - 44032; return c >= 0 && c % 28; }, jo = (s, a, b) => s + (last(s) ? a : b), eun = s => jo(s, '은', '는'), iga = s => jo(s, '이', '가'), wa = s => jo(s, '과', '와'), eul = s => jo(s, '을', '를');

  // ── 사건 만들기. type 1: 누가 범인을 봤다. 2: 범인이 댄 사람은 다른 데 있었다. 3: 범인이 말한 방에는 다른 사람이 있었다
  function make(n = 0, prev = {}) {
    const item = pick(Object.keys(ITEM).filter(x => x !== prev.item)); let cast; do cast = mix(ids).slice(0, 3); while (prev.cast && cast.every(x => prev.cast.includes(x)));
    const type = n === 0 ? 1 : n === 1 ? 2 : pick([1, 2, 3]), [C, A, B] = cast, [r1, r2] = mix(ALIBI.filter(r => r !== 'bathroom')), r3 = pick(ALIBI.filter(r => r !== r1 && r !== r2)), F = {}, act = r => pick(DO[r]);
    if (type === 3) { F[C] = { room: r1, with: null, see: null }; F[A] = { room: r1, with: null, see: null }; F[B] = { room: r2, with: null, see: [A, r1] }; }
    else { F[A] = { room: r1, with: B, see: type === 1 ? [C, 'living'] : [B, r1] }; F[B] = { room: r1, with: A, see: [A, r1] }; F[C] = type === 1 ? { room: pick([r2, r3]), with: null, see: null } : { room: r2, with: A, see: [A, r2] }; }
    for (const c of cast) { let a; do a = act(F[c].room); while (cast.some(x => x !== c && F[x].act && F[x].act[0] === a[0])); F[c].act = a; }
    return { item, type, cast: mix(cast), guilty: C, witness: type === 3 ? B : A, F, ask: mix(BACK).slice(0, 3) };
  }

  // ── 용의자의 말 [영어, 뜻]
  const say = { room: r => [`I was in the ${ROOM[r][0]}.`, `${ROOM[r][1]}에 있었어요.`], umroom: r => [`Um, I was in the ${ROOM[r][0]}.`, `음, ${ROOM[r][1]}에 있었어요.`], with: p => [`I was with ${WHO[p][0]}.`, `${wa(WHO[p][1])} 같이 있었어요.`], alone: ['I was alone.', '혼자 있었어요.'], saw: (p, r) => [`I saw ${WHO[p][0]} in the ${ROOM[r][0]}.`, `${ROOM[r][1]}에서 ${eul(WHO[p][1])} 봤어요.`], none: ["I didn't see anyone.", '아무도 못 봤어요.'] };
  const ECHO = { where: ['Where was I?', '제가 어디 있었냐고요?'], with: ['Who was I with?', '누구랑 있었냐고요?'], see: ['Who did I see?', '누구를 봤냐고요?'], doing: ['What was I doing?', '뭘 하고 있었냐고요?'] };
  const TAG = { yesw: ['Yes, I was.', '네, 있었어요.'], now: ["No, I wasn't.", '아니요, 아니었어요.'], yesd: ['Yes, I did.', '네, 봤어요.'], nod: ["No, I didn't.", '아니요.'] };
  const ETC = { no1: ["No! It wasn't me.", '아니요! 저 아니에요.'], no2: ["I didn't take it, I promise.", '정말 안 가져갔어요.'], nerv: ['Me? No! Why me?', '저요? 아니요! 왜 저예요?'], lie: ["I'm not lying!", '거짓말 아니에요!'], hello: ['Hello, detective.', '안녕하세요, 탐정님.'], hi1: ['Good evening, detective.', '안녕하세요, 탐정님.'], hi2: ['Is this about last night?', '어젯밤 일 때문인가요?'], hi3: ['You want to talk to me?', '저랑 얘기하고 싶으세요?'], hi4: ['Okay. Ask me anything.', '네. 뭐든 물어보세요.'], back: ["You're back!", '또 오셨네요!'], thanks: ["You're welcome.", '천만에요.'], fine: ["I'm a little nervous.", '조금 떨려요.'], friend: ['Yes, we are good friends.', '네, 좋은 친구예요.'], tell: ['I already told you!', '아까 말했잖아요!'], what: ["Sorry? Ask me again, please.", '네? 다시 물어봐 주세요.'], dunno: ["I don't know.", '모르겠어요.'], wrong: ["No! It wasn't me! Look at the house again.", '아니에요! 집을 다시 보세요.'], deny: ['Me? You are wrong, detective.', '저요? 틀리셨어요, 탐정님.'], proof: ['How do you know?', '어떻게 아세요?'], sorry: ["I'm sorry, Grandma.", '할머니, 죄송해요.'], self: ['Wait. It was me!', '잠깐만요. 사실은 저예요!'], off: ['That is not true!', '그건 사실이 아니에요!'], nine: ['At nine?', '아홉 시에요?'], hmm: ['Let me think.', '생각 좀 해 볼게요.'] };
  // 용의자가 나에게 묻는 말: [물음, 뜻, 그렇다고 하면, 아니라고 하면, 고를 말]
  const BACK = [
    [['Do you think I took it?', '제가 가져갔다고 생각하세요?'], ['What? Not me!', '네? 저 아니에요!'], ['Thank you, detective.', '고마워요, 탐정님.'], [['Yes, I do.', '네, 그래요.'], ["No, I don't.", '아니요.'], ["I don't know.", '모르겠어요.']]],
    [['Are you a real detective?', '진짜 탐정이세요?'], ['Wow. Now I am nervous.', '와, 갑자기 떨리네요.'], ['I knew it!', '그럴 줄 알았어요!'], [['Yes, I am.', '네, 맞아요.'], ["No, I'm not.", '아니요.']]],
    [['Can I go home now?', '이제 집에 가도 돼요?'], ['Really? Thank you!', '정말요? 고마워요!'], ['Oh, come on!', '아, 너무해요!'], [['No, not now.', '아니요, 지금은 안 돼요.'], ['Yes, you can.', '네, 가도 돼요.'], ['Wait, please.', '기다려 주세요.']]],
    [['Are you tired, detective?', '피곤하세요, 탐정님?'], ['Me too. It was a long night.', '저도요. 긴 밤이었어요.'], ['Good. Find it quickly, please.', '좋아요. 빨리 찾아 주세요.'], [["Yes, I'm tired.", '네, 피곤해요.'], ["No, I'm okay.", '아니요, 괜찮아요.']]]
  ];
  const ODD = ['Okay. I see.', '네, 그렇군요.'];

  // ── 알아듣기
  const norm = t => ' ' + String(t).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z' ]/g, ' ').replace(/\b(?:we're|wear|were's|where's|ware)\b/g, 'where').replace(/\b(?:hoo|whom|whose|who's|hu)\b/g, 'who').replace(/\s+/g, ' ').trim() + ' ';
  const has = (n, w) => w.split(' ').some(x => n.includes(' ' + x + ' ') || n.includes(' ' + x + "'s "));
  const person = (n, among = ids) => { if (/ g ho /.test(n) || / ji ho /.test(n)) if (among.includes('jiho')) return 'jiho'; if (/ you na /.test(n) && among.includes('yuna')) return 'yuna'; if (/ no ah /.test(n) && among.includes('noah')) return 'noah'; if (/ me na /.test(n) && among.includes('mina')) return 'mina'; return among.find(i => has(n, WHO[i][2])); };
  const place = n => rooms.find(r => has(n, ROOM[r][2]));
  // 내 말 → {k: 무엇을 물었나, p: 사람, r: 방, full: 문장이었나}
  function parse(t, me, cast = ids) {
    const n = norm(t), W = n.trim().split(' '), p = person(n, cast.filter(x => x !== me)), r = place(n), q = (k, o = {}) => ({ k, p, r, full: W.length > 2, ...o }); if (!n.trim()) return null;
    const take = / (?:take|took|taken|steal|stole|stolen|stealing|eat|ate|thief|did it|do it|done it|have it) /.test(n);
    if (/ (?:lie|lying|liar|lies|lied) /.test(n)) return p ? q('accuse', { who: p }) : q('lie');
    if (p && take && !/ (?:who|did|do|what|where|see|saw) .*/.test(n)) return q('accuse', { who: p });
    if (/ (?:it was|it's|is it) you | you (?:took|stole|ate) | you did it | you're the /.test(n) && !/ did you (?:take|see) /.test(n)) return q('accuse', { who: me });
    if (p && / (?:it was|it's|its|it is) /.test(n) && W.length < 6) return q('accuse', { who: p });
    if (/ (?:see|saw|seen|sea|sees|seeing|look|watch|notice) /.test(n)) return q(p || r && / (?:in|at) /.test(n) && !/ who /.test(n) && p ? 'sawp' : 'see');
    if (take) return q('take');
    if (/ (?:doing|making|busy) | what (?:did|do) you do | what (?:where|were|was|are|did|do) (?:you|u) (?:do|doing|did|to)? ?| what you /.test(n) && !/ (?:think|name|like|say|mean) /.test(n)) return q('doing');
    if (/ (?:with|alone|together|width|friend) /.test(n)) return / know | friends? /.test(n) && !/ with /.test(n) ? q('friend') : q(p ? 'withp' : 'with');
    if (r && !/ where .*where /.test(n) && / (?:in|at|the|were|was|are|where you) /.test(n) && !/ who /.test(n)) return q('roomq');
    if (/ (?:who) (?:else )?(?:where|were|was|are|is|you) /.test(n) || / who did you /.test(n)) return q(/ did /.test(n) ? 'see' : 'with');
    if (/ where /.test(n) || !/ (?:how|who) /.test(n) && / (?:were|was|are) you (?:(?:at )?(?:nine|last night) )?$/.test(n)) return q('where');
    if (/ do you know /.test(n) || p && / (?:like|know) /.test(n)) return q('friend');
    if (/ how are you | are you (?:ok|okay|fine|nervous|scared|all right|tired) /.test(n)) return q('fine', { free: 1 });
    if (/ (?:thank|thanks) /.test(n)) return q('thanks', { free: 1 });
    if (/ (?:hello|hi|hey|good evening|good morning|nice to meet) /.test(n) && !p) return q('hello', { free: 1 });
    if (p && W.length <= 7) return q('call', { free: 1 });
    if (/ (?:nine|last night) /.test(n) && W.length < 4) return q('where', { full: false }); if (W[0] === 'who') return q('with', { full: false }); if (W[0] === 'what' && W.length < 3) return q('doing', { full: false }); if (r && W.length <= 3) return q('roomq', { full: false });
    return null;
  }
  const best = (list, me, cast) => { for (const t of list || []) { const r = parse(t, me, cast); if (r) return { ...r, said: t }; } return null; };
  // 범인을 대는 말에서 이름만
  const name = (list, cast) => { for (const t of list || []) { const p = person(norm(t), cast); if (p) return { who: p, said: t }; } return null; };
  const yes = t => { const n = norm(t); if (/ (?:no|not|don't|can't|never|nope|wait|later|know) /.test(n)) return 0; if (/ (?:yes|yeah|yep|yup|sure|of course|okay|ok|i do|i am|i'm|you can|maybe|right) /.test(n)) return 1; return n.trim().split(' ').length > 0 ? -1 : null; };

  // ── 대답: {lines: [[영어, 뜻]…], put: [[사람, 방, 본 사람 또는 null]…], mood}
  function answer(S, me, q, asked) {
    const f = S.F[me], g = me === S.guilty, o = { lines: [], put: [], mood: g ? 'rest' : 'smile' }, L = (...x) => o.lines.push(...x), here = () => o.put.push([me, f.room, null]), echo = k => { if (!q.full) L(ECHO[k]); };
    const withq = () => { if (f.with) { L(say.with(f.with)); o.put.push([f.with, f.room, me]); } else L(say.alone); here(); if (!f.with) o.alone = 1; };
    const see = () => { if (f.see) { L(say.saw(...f.see)); o.put.push([f.see[0], f.see[1], me]); } else L(say.none); };
    switch (q.k) {
      case 'where': echo('where'); L(g ? say.umroom(f.room) : say.room(f.room)); here(); break;
      case 'roomq': if (q.r === f.room) { L(TAG.yesw); } else { L(TAG.now, say.room(f.room)); } here(); break;
      case 'with': echo('with'); withq(); break;
      case 'withp': if (f.with === q.p) { L(TAG.yesw); o.put.push([q.p, f.room, me]); here(); } else { L(TAG.now); withq(); } break;
      case 'see': echo('see'); see(); break;
      case 'sawp': if (f.see && f.see[0] === q.p) { L(TAG.yesd); see(); } else L(TAG.nod, f.see ? say.saw(...f.see) : say.none), f.see && o.put.push([f.see[0], f.see[1], me]); break;
      case 'doing': echo('doing'); L(f.act); break;
      case 'take': L(g ? ETC.nerv : pick([ETC.no1, ETC.no2])); o.hot = 1; break;
      case 'lie': L(ETC.lie); o.hot = 1; break;
      case 'friend': L(ETC.friend); break; case 'hello': L(ETC.hello); break; case 'fine': L(ETC.fine); break; case 'thanks': L(ETC.thanks); break;
      default: L(ETC.what);
    }
    if (asked) { o.lines = o.lines.filter(x => !Object.values(ECHO).includes(x)); o.lines.unshift(ETC.tell); } return o;
  }
  // 물을 말 고르개 [영어, 뜻, 종류]
  const ASK = [['Where were you at nine?', '아홉 시에 어디 있었어요?', 'where'], ['Who were you with?', '누구와 같이 있었어요?', 'with'], ['Who did you see?', '누구를 봤어요?', 'see'], ['What were you doing?', '뭐 하고 있었어요?', 'doing']];
  // 근거 고르개
  function proofs(S) { const N = x => WHO[x][0], K = x => WHO[x][1], G = S.guilty, w = S.witness, f = S.F, no = (p, r) => [`You were not in the ${ROOM[r][0]}.`, `${ROOM[r][1]}에 없었잖아요.`], a = [];
    if (S.type === 1) a.push([`${N(w)} saw you in the living room.`, `${iga(K(w))} 거실에서 당신을 봤어요.`]); else if (S.type === 2) a.push([`You were not with ${N(f[G].with)}.`, `${wa(K(f[G].with))} 같이 있지 않았잖아요.`]); else { const v = S.cast.find(x => x !== G && x !== w); a.push([`${N(v)} was in the ${ROOM[f[G].room][0]}.`, `${ROOM[f[G].room][1]}에는 ${iga(K(v))} 있었어요.`]); }
    a.push(no(0, f[G].room)); return a; }
  const proofOK = (S, list) => { for (const t of list) { const n = norm(t), p = person(n, S.cast.filter(x => x !== S.guilty)), r = place(n); if (p || r || / (?:lie|lied|lying|not|weren't|saw|alone) /.test(n)) return { said: t }; } return null; };
  const TELL = { open: it => [[`Detective! Grandma's ${ITEM[it][0]} is gone!`, `탐정님! 할머니의 ${iga(ITEM[it][1])} 사라졌어요!`], ['It was in the living room last night, at nine.', '어젯밤 아홉 시에 거실에서 없어졌어요.'], ['Three people were in the house.', '집에는 세 사람이 있었어요.'], ['One of them is lying.', '그중 한 명은 거짓말을 하고 있어요.']], found: it => [[`You found the ${ITEM[it][0]}!`, `${eul(ITEM[it][1])} 찾았네요!`], ['Great work, detective.', '정말 잘했어요, 탐정님.']], took: p => [`${WHO[p][0]} took it.`, `${iga(WHO[p][1])} 가져갔어요.`], who: ['So, who took it?', '자, 누가 가져갔을까요?'], try: ['Ask like this.', '이렇게 물어보세요.'], sure: ['Hmm. Look at the house again.', '음. 집을 다시 보세요.'], you: ['Say it like this.', '이렇게 말해 보세요.'] };
  function lines() { const L = { claire: [] }; for (const i of ids) { const a = L[i] = []; for (const r of rooms) { if (r !== 'living') a.push(say.room(r)[0], say.umroom(r)[0]); for (const p of ids) if (p !== i) a.push(say.saw(p, r)[0]); } for (const p of ids) if (p !== i) a.push(say.with(p)[0]); a.push(say.alone[0], say.none[0], ODD[0]); for (const o of [ECHO, TAG, ETC]) for (const k in o) a.push(o[k][0]); for (const r in DO) a.push(...DO[r].map(x => x[0])); for (const b of BACK) a.push(b[0][0], b[1][0], b[2][0]); for (const k in ITEM) a.push(...ITEM[k][2].map(x => x[0])); }
    const c = L.claire; for (const k in ITEM) c.push(...TELL.open(k).map(x => x[0]), ...TELL.found(k).map(x => x[0])); for (const p of ids) c.push(TELL.took(p)[0], `${WHO[p][0]} saw you in the living room.`, `You were not with ${WHO[p][0]}.`, ...ALIBI.map(r => `${WHO[p][0]} was in the ${ROOM[r][0]}.`)); for (const r of ALIBI) c.push(`You were not in the ${ROOM[r][0]}.`); for (const k of ['who', 'try', 'sure', 'you']) c.push(TELL[k][0]); c.push(...ASK.map(a => a[0]), 'Did you take it?'); for (const b of BACK) c.push(...b[3].map(x => x[0])); return L; }
  const api = { WHO, ROOM, ITEM, ids, rooms, make, parse, best, name, yes, answer, ASK, BACK, ODD, ETC, proofs, proofOK, TELL, say, lines, pick, mix, eun, iga, wa, eul, norm };
  if (typeof module !== 'undefined') module.exports = api; root.CASE = api;
})(typeof window === 'undefined' ? globalThis : window);
