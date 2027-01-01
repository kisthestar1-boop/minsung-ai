// 1회: 미나의 새 방 꾸미기. 해 보기 → 칠판 → 마음대로 → 나만 보는 사진 → 마무리
(function (root) {
  const R = root.ROOM, mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const KEYS = ['on bed', 'under bed', 'next bed', 'front bed', 'behind bed', 'on sofa', 'under sofa', 'next sofa', 'front sofa', 'behind sofa', 'on table', 'under table', 'next table', 'front table', 'behind table', 'in box', 'on box', 'next box', 'next window', 'on wall', 'on floor'];
  const sp = k => k.split(' '), OK = (a, b) => KEYS.includes(a + ' ' + b);
  const lines = () => { const L = { claire: [], mina: [], jiho: [] }; for (const o in R.OBJ) for (const k of KEYS) { const [p, q] = sp(k); L.claire.push(R.put(o, p, q)); L.jiho.push(R.put(o, p, q)); L.mina.push(R.is(o, p, q)); } for (const k of KEYS) { const f = R.phrase(...sp(k)); L.claire.push(f[0].toUpperCase() + f.slice(1) + '.'); } L.mina.push('Oh!', 'Wait!'); for (const o in R.OBJ) L.mina.push(`Where is my ${R.OBJ[o][0]}?`, `Um, put the ${R.OBJ[o][0]}, bed?`, R.put(o, 'under', 'bed'), `Where do I put the ${R.OBJ[o][0]}?`, `Okay, but where do I put the ${R.OBJ[o][0]}?`); return L; };

  async function lesson(C) {
    const { say, guide, turn, view, room, fx, nod, react, wait, over, h } = C, me = C.name, O = R.OBJ, P = R.PLACE, again = C.n > 0;
    const hi = me ? `Hi, ${me}!` : 'Hi there!', img = (k, c = '') => h('img', { src: C.KROOT + 'art/' + k + '.webp', alt: '', class: c });
    const chip = (o, p, q, full) => [full ? R.put(o, p, q) : cap(R.phrase(p, q)), full ? R.ko(o, p, q) : `${P[q][1]} ${R.PREP[p]}`, q === 'table' || q === 'wall' || q === 'floor' ? '' : q], cap = s => s[0].toUpperCase() + s.slice(1);
    const any = a => ({ said: a[0] }), jo2 = w => R.jo(w);
    // 들은 대로 놓고, 미나가 바른 문장으로 되받아 준다
    const place = async (r, who = 'mina') => { let { obj, prep, place: q } = r; if (!OK(prep, q)) prep = KEYS.find(k => sp(k)[1] === q).split(' ')[0]; const s = await room.put(obj, prep, q); room.look(); if (s === 'fell') { fx.slip(); react('jiho', 'joy'); await say('mina', 'Oops! It fell down!', '어머! 떨어졌어요!'); return { obj, prep, place: q, fell: 1 }; } await say(who, R.is(obj, prep, q), `${O[obj][1]}${ga(O[obj][1])} ${P[q][1]} ${R.PREP[prep]} 있어요.`); return { obj, prep, place: q }; };
    const ga = w => { const n = w.charCodeAt(w.length - 1) - 44032; return n >= 0 && n % 28 ? '이' : '가'; };
    const extra = async r => { if (r.paint) { room.paint(r.paint); fx.ding(); await say('mina', 'Wow, a new color! I like it!', '와, 새 색이에요! 마음에 들어요!'); return true; } if (r.light) { room.light(r.light); fx.pop(); await say('mina', r.light === 'off' ? "Hey, it's dark in here!" : "That's better!", r.light === 'off' ? '앗, 깜깜해요!' : '훨씬 낫네요!'); if (r.light === 'off') { await wait(600); room.light('on'); } return true; } return false; };
    const hand = (k, t) => over(h('div', { class: 'hand' }, img(k), h('span', {}, h('b', { lang: 'en' }, O[k][0]), h('small', {}, O[k][1])))), clear = () => over();
    const LIVE = ['cat', 'dog', 'penguin'], THING = ['clock', 'plant', 'books', 'guitar', 'ball', 'tv', 'picture', 'bear', 'cake', 'computer', 'umbrella', 'hat', 'parrot'];
    const pet = again ? mix(LIVE)[0] : 'cat', stuff = mix(THING.filter(x => again || x !== 'umbrella'));

    // ── 1 인사
    view('gallery'); await say('claire', 'Hi, everyone!', '안녕하세요, 여러분!'); await say('mina', 'Hi, Claire!', '안녕하세요, 클레어!'); await say('jiho', 'Good to see you!', '반가워요!');
    if (again) { await say('claire', 'Look who is back!', '누가 다시 왔는지 봐요!'); } else await say('claire', 'We have a new friend today.', '오늘 새 친구가 왔어요.');
    await say('claire', hi, `안녕하세요${C.ko ? ', ' + C.ko : ''}!`);
    await turn({ who: 'claire', read: any, task: '반 친구들에게 인사해 보세요', chips: [['Hi, everyone!', '안녕하세요, 여러분!', ''], ['Hello!', '안녕하세요!', '']], model: ['Hi, everyone!', '안녕하세요, 여러분!'] });
    nod('mina'); nod('jiho'); react('mina', 'heart'); react('jiho', 'wave'); await say('mina', again ? "Yay, you're here!" : 'Nice to meet you!', again ? '와, 왔네요!' : '만나서 반가워요!'); await say('jiho', again ? 'Good to see you again!' : 'Welcome to our class!', again ? '또 봐서 반가워요!' : '우리 반에 온 걸 환영해요!');

    // ── 2 바로 해 보기
    await say('mina', again ? 'Guess what? I have more boxes!' : 'Guess what? I just moved!', again ? '있잖아요, 짐이 더 왔어요!' : '있잖아요, 저 방금 이사했어요!'); view('stage'); fx.join(); await wait(500);
    await say('mina', 'This is my new room.', '여기가 제 새 방이에요.'); await say('jiho', "Wow! But it's empty!", '와! 그런데 텅 비었네요!'); await say('mina', 'Can you help me, please?', '좀 도와줄래요?');
    const y = await turn({ read: any, task: '도와준다고 말해 보세요', chips: [['Sure!', '그럼요!', ''], ['Of course!', '물론이죠!', '']], model: ['Sure!', '그럼요!'] });
    if (/\bno\b|can't|don't/i.test(y.said)) await say('mina', 'Aw, come on! Just a little!', '에이, 조금만요!'); else await say('mina', "Thank you! You're the best!", '고마워요! 최고예요!');
    await guide('미나에게 영어로 말해 주세요. 낱말 하나만 말해도 돼요.');
    const pq = L => L.map(k => sp(k)), ask = async (k, chips, task, o = {}) => { hand(k); const q = [`Where do I put the ${O[k][0]}?`, `${O[k][1]}${jo2(O[k][1])} 어디에 둘까요?`]; await say('mina', ...q); const [p0, q0] = chips[0];
      const r = await turn({ q, task, slow: o.slow, read: a => { const x = R.best(a, { obj: k }); return x && (x.place || x.paint || x.light) ? { ...x, obj: x.obj || k } : null; }, chips: chips.map(c => chip(k, c[0], c[1], o.full)), model: o.full ? [R.put(k, p0, q0), R.ko(k, p0, q0)] : [cap(R.phrase(p0, q0)) + '.', `${P[q0][1]} ${R.PREP[p0]}`], rescue: async () => { const t = R.put(k, p0, q0); await say('jiho', t, R.ko(k, p0, q0)); return { obj: k, prep: p0, place: q0 }; } });
      clear(); if (r.paint || r.light) { await extra(r); return ask(k, chips, task, o); } const d = await place(r); return { ...r, ...d }; };
    const A = await ask(pet, pq(['on bed', 'in box', 'under table']), `${O[pet][1]}${jo2(O[pet][1])} 어디에 둘지 말해 보세요`); const first = A.rescued ? '' : A.said;
    react('jiho', 'joy'); await say('jiho', pet === 'cat' ? 'Haha! So cute!' : 'Haha! I love it!', pet === 'cat' ? '하하! 정말 귀여워요!' : '하하! 마음에 들어요!');
    const B = await ask(stuff[0], pq(['on table', 'next sofa', 'on sofa']), `${O[stuff[0]][1]}도 놓아 주세요`);

    // ── 3 칠판: 고양이가 움직이며 보여 준다
    await say('claire', 'Great start!', '출발이 좋아요!'); const bd = (sel, full) => over(h('div', { class: 'chalk' }, full ? h('p', { lang: 'en' }, h('i', {}, 'Put the ' + O[pet][0] + ' '), h('b', {}, full)) : ['on', 'under', 'next'].map(p => h('span', { class: p === sel ? 'on' : '' }, h('b', { lang: 'en' }, R.EN[p]), h('small', {}, R.PREP[p])))));
    bd(''); await guide('이제 낱말 세 개만 배우면, 원하는 자리에 딱 놓을 수 있어요. 잘 보세요.'); room.look(pet);
    for (const p of ['on', 'under', 'next']) { bd(p); room.put(pet, p, 'bed'); await wait(420); await say('claire', cap(R.phrase(p, 'bed')) + '.', `침대 ${R.PREP[p]}`, { rate: .85, gap: 350 }); }
    bd(''); await guide('이번에는 말로 움직여 보세요. 흐린 그림이 있는 자리로 보내면 돼요.');
    const ghost = (o, p, q) => { room.el.querySelector('.ghost')?.remove(); if (!o) return; const [, [x, y, s, z]] = room.spot(p + ' ' + q, o), g = h('div', { class: 'it ghost' }, img(o)); room.css(g, x, y, O[o][2] * s, Math.max(z, 23)); room.el.append(g); };
    const send = async (o, p, q, full) => { ghost(o, p, q); let r, ok = false; for (let i = 0; i < 2 && !ok; i++) { r = await turn({ who: 'claire', slow: 5000, task: `${O[o][1]}${jo2(O[o][1])} ${P[q][1]} ${R.PREP[p]} 보내 보세요`, read: a => { const x = R.best(a, { obj: o }); return x && x.place ? { ...x, obj: o } : null; }, chips: [chip(o, p, q, full)], model: full ? [R.put(o, p, q), R.ko(o, p, q)] : [cap(R.phrase(p, q)) + '.', `${P[q][1]} ${R.PREP[p]}`], rescue: async () => { await say('jiho', R.put(o, p, q), R.ko(o, p, q)); return { obj: o, prep: p, place: q }; } });
        ok = r.prep === p && r.place === q; if (ok) ghost(); await room.put(o, OK(r.prep, r.place) ? r.prep : 'on', r.place); if (ok) { fx.ding(); react(Math.random() < .5 ? 'mina' : 'jiho', 'clap'); } else { await say('mina', R.is(o, OK(r.prep, r.place) ? r.prep : 'on', r.place), '거기로 갔어요!'); if (!i) await say('claire', 'Almost! Look again.', '거의 다 됐어요! 다시 봐요.'); } } ghost(); return r; };
    for (const [p, q] of mix([['under', 'table'], ['next', 'sofa'], ['on', 'table']])) { bd(p); await send(pet, p, q); await say('claire', ['Yes!', 'Nice!', 'Perfect!'][['under', 'next', 'on'].indexOf(p)], ['맞아요!', '좋아요!', '완벽해요!'][['under', 'next', 'on'].indexOf(p)], { gap: 120 }); }
    bd(''); await say('claire', "Mina, it's your turn!", '미나, 이번엔 미나 차례예요!'); const mk = pet; await say('mina', `Um, put the ${O[mk][0]}, bed?`, '음, …침대?'); await say('claire', 'On the bed? Or under the bed?', '침대 위에요? 밑에요?'); bd('', 'under the bed.'); await say('mina', 'Oh! ' + R.put(mk, 'under', 'bed'), `아! ${R.ko(mk, 'under', 'bed')} 놓아 주세요.`); await room.put(mk, 'under', 'bed'); await say('jiho', 'Good job, Mina!', '잘했어요, 미나!'); bd('', 'on the sofa.');
    await guide('자리 앞에 이 말만 붙이면 온전한 문장이 돼요.');
    bd('', 'on the sofa.'); await say('claire', 'Now you!', '이제 해 보세요!'); const f1 = await send(pet, 'on', 'sofa', 1); if (!f1.rescued && !f1.named && !/^(put|but)\b/i.test(f1.said)) { await say('claire', 'Good! Now the whole sentence.', '좋아요! 이번엔 문장 전체로요.'); await send(pet, 'on', 'sofa', 1); } room.look(); clear(); await say('claire', 'Excellent!', '훌륭해요!'); react('mina', 'clap'); react('jiho', 'clap');

    // ── 4 마음대로
    await say('claire', 'Now, free time!', '이제 마음대로 해 볼 시간이에요!'); let left = stuff.slice(1, 6); if (!left.includes('penguin') && pet !== 'penguin') left[4] = 'penguin'; const tray = () => over(h('div', { class: 'tray' }, left.map(k => h('span', {}, img(k), h('small', { lang: 'en' }, O[k][0]))))); tray();
    await guide('남은 이삿짐이에요. 아무거나 골라서 아무 데나 놓아 보세요. 웃긴 곳도 좋아요.');
    const mates = async (who, k, p, q) => { await say(who, R.put(k, p, q), R.ko(k, p, q)); left = left.filter(x => x !== k); tray(); await room.put(k, p, q); };
    if (left.includes('penguin')) { await mates('jiho', 'penguin', 'on', 'bed'); react('claire', 'joy'); await say('mina', 'Haha! A penguin in my room?', '하하! 제 방에 펭귄이요?'); } else { await mates('jiho', left[4], 'on', 'bed'); await say('mina', "Haha! That's my bed!", '하하! 거긴 제 침대예요!'); }
    const free = async n => { for (let t = 0; t < 2; t++) { const k0 = left[0], W = mix(KEYS.filter(k => !/wall|floor|window|behind/.test(k) || O[k0][4])).slice(0, 2); await say('claire', n ? 'What else?' : 'Your turn!', n ? '또 뭘 할까요?' : '차례예요!'); const r = await turn({ who: 'mina', slow: 8000, task: '무엇을 어디에 놓을까요?', read: a => { const x = R.best(a, {}); return x && (x.obj || x.paint || x.light) ? x : null; }, chips: W.map((w, i) => { const o = left[i % left.length]; return [R.put(o, ...sp(w)), R.ko(o, ...sp(w)), o]; }), model: [R.put(k0, ...sp(W[0])), R.ko(k0, ...sp(W[0]))], rescue: async () => { await say('jiho', R.put(k0, ...sp(W[0])), R.ko(k0, ...sp(W[0]))); return { obj: k0, prep: sp(W[0])[0], place: sp(W[0])[1] }; } });
        if (await extra(r)) return r; if (!r.place) { hand(r.obj); const q = [`Okay, but where do I put the ${O[r.obj][0]}?`, `좋아요, 그런데 어디에 둘까요?`]; await say('mina', ...q); const w = await turn({ q, task: '어디에 둘지 말해 보세요', read: a => { const x = R.best(a, { obj: r.obj }); return x && x.place ? { ...x, obj: r.obj } : null; }, chips: [chip(r.obj, 'on', 'table'), chip(r.obj, 'under', 'bed')], model: [cap(R.phrase('on', 'table')) + '.', '탁자 위에'], rescue: async () => ({ obj: r.obj, prep: 'on', place: 'table' }) }); Object.assign(r, { prep: w.prep, place: w.place }); }
        left = left.filter(x => x !== r.obj); tray(); await place(r); return r; } };
    await free(0); react('jiho', 'thumb'); await say('jiho', 'Wow, nice idea!', '와, 좋은 생각이에요!'); await free(1);
    // 어디 있지?
    const hide = mix([['in', 'box'], ['under', 'sofa'], ['behind', 'table']])[0]; tray(); await room.put(pet, ...hide, 1); await say('mina', `Wait! Where is my ${O[pet][0]}?`, `잠깐만요! 제 ${O[pet][1]} 어디 있어요?`); const qz = [`Where is my ${O[pet][0]}?`, `제 ${O[pet][1]} 어디 있어요?`];
    const w = await turn({ q: qz, slow: 5000, task: '방을 잘 보고 알려 주세요', read: a => { const x = R.best(a, { obj: pet }); return x && x.place ? x : null; }, chips: [chip(pet, ...hide), chip(pet, 'on', 'sofa')], model: [cap(R.phrase(...hide)) + '.', `${P[hide[1]][1]} ${R.PREP[hide[0]]}`], rescue: async () => { await say('jiho', 'Look! Over there!', '봐요! 저기요!'); return { prep: hide[0], place: hide[1] }; } });
    room.look(pet); if (w.place === hide[1]) { fx.ding(); await say('mina', 'Oh, there you are!', '아, 거기 있었구나!'); } else { await say('mina', 'Hmm, no. Oh, I see it!', '음, 아니네요. 아, 찾았어요!'); } room.look(); await free(1);

    // ── 5 나만 보는 사진
    clear(); await say('claire', "Okay! It's challenge time!", '자! 도전 시간이에요!'); room.clear(); const T = mix(stuff).slice(0, 3), TK = mix(['on bed', 'under table', 'next sofa', 'on table', 'in box', 'under bed', 'on sofa', 'front sofa']), goal = []; for (const o of T) { const k = TK.find(k => !goal.some(g => g[2] === sp(k)[1])); goal.push([o, ...sp(k)]); }
    const ph = h('div', {}), card = h('button', { class: 'photo open', 'aria-label': '사진 크게 보기', onclick: () => card.classList.toggle('open') }, ph, h('small', {}, '나만 보이는 사진')); over(card); const mini = new R.Room(ph); if (room.color !== 'yellow') mini.paint(room.color); goal.forEach(g => mini.put(...g, 1));
    await guide('이 사진은 나한테만 보여요. 미나가 똑같이 꾸미게 말해 주세요. 이번에는 도움 없이 해 봐요.'); card.classList.remove('open'); await say('mina', "I can't see it. Tell me!", '저는 안 보여요. 말해 주세요!'); let match = 0, last = '';
    const left2 = goal.slice(); for (let i = 0; i < 3; i++) { await say('mina', ['What goes first?', "Okay, what's next?", 'And the last one?'][i], ['뭐부터 놓을까요?', '좋아요, 다음은요?', '마지막은요?'][i]); let g = left2[0], r;
      for (let t = 0; t < 2; t++) { r = await turn({ slow: 11000, task: '사진을 보고 하나 골라 말해 보세요', read: a => { const x = R.best(a, t ? { obj: g[0] } : {}); return x && x.place && x.obj ? x : null; }, chips: [[R.put(...g), R.ko(...g), g[0]]], model: [R.put(...g), R.ko(...g)], rescue: async () => { await say('jiho', R.put(...g), R.ko(...g)); return { obj: g[0], prep: g[1], place: g[2] }; } }); g = left2.find(x => x[0] === r.obj) || g; await place(r); const ok = g[0] === r.obj && g[1] === r.prep && g[2] === r.place; if (ok) { fx.ding(); react('mina', i === 1 ? 'thumb' : 'clap'); if (!r.rescued) { match++; if (r.said.length >= last.length) last = r.said; } break; } if (!t) await say('claire', 'Hmm, look at the photo again.', '음, 사진을 다시 볼까요?'); else if (!left2.some(x => x[0] === r.obj)) room.take(r.obj); }
      left2.splice(left2.indexOf(g), 1); await room.put(...g, 1); }
    card.classList.add('open'); fx.yay(); ['claire', 'mina', 'jiho'].forEach(x => react(x, 'party')); await say('claire', ['Good try! You did it together.', 'Nice! One perfect match!', 'Great! Two perfect matches!', 'Wow! Three perfect matches!'][match], ['잘했어요! 함께 해냈어요.', '좋아요! 하나가 딱 맞았어요!', '잘했어요! 두 개가 딱 맞았어요!', '와! 세 개가 모두 딱 맞았어요!'][match]); clear();

    // ── 6 마무리
    await room.put(pet, 'behind', 'bed', 1); view('gallery'); await say('mina', 'I love my new room. Thank you so much!', '새 방이 정말 마음에 들어요. 고마워요!'); await say('jiho', 'Can you help me next time?', '다음엔 저도 도와줄래요?');
    await turn({ who: 'jiho', read: any, task: '지호에게 대답해 보세요', chips: [['Sure!', '그럼요!', ''], ['Sounds good!', '좋아요!', '']], model: ['Sure!', '그럼요!'] }); await say('jiho', 'Yes! Thank you!', '좋았어! 고마워요!');
    await say('claire', 'Great class today, everyone!', '오늘 수업 정말 좋았어요, 여러분!'); await say('claire', 'See you next time!', '다음에 봐요!'); await turn({ who: 'claire', read: any, task: '인사하고 나가요', chips: [['See you!', '또 봐요!', ''], ['Bye, everyone!', '안녕히 계세요, 여러분!', '']], model: ['See you!', '또 봐요!'] }); await say('mina', 'Bye!', '안녕!', { gap: 0 });
    return { first: first || (B.rescued ? '' : B.said), last, match };
  }
  root.LESSON1 = lesson; root.LESSON1.lines = lines; if (typeof module !== 'undefined') module.exports = { lines, lesson };
})(typeof window !== 'undefined' ? window : globalThis);
