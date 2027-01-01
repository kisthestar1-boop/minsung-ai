// 미나의 새 방: 말한 대로 물건이 놓이는 무대. 좌표는 1000 x 900
(function (root) {
  const OBJ = { // 이름: [영어, 한국말, 너비, 다르게 들리는 말, 벽에 걸 수 있나]
    cat: ['cat', '고양이', 150, 'cats kitty kitten cut cap cad count cath cast'], dog: ['dog', '강아지', 150, 'dogs puppy doug duck'], plant: ['plant', '화분', 120, 'plants plan planet flower tree pot plans'],
    clock: ['clock', '시계', 120, 'clocks cloak cluck o\'clock watch', 1], picture: ['picture', '그림', 140, 'pictures painting photo pitcher frame', 1], bear: ['bear', '곰 인형', 130, 'bears teddy bare bar beer doll'],
    books: ['books', '책', 125, 'book box? bucks'], guitar: ['guitar', '기타', 140, 'guitars qatar', 1], ball: ['ball', '공', 100, 'balls football soccer bowl bob bow'], tv: ['TV', '텔레비전', 150, 'television tb t.v tee', 1],
    hat: ['hat', '모자', 110, 'hats had head heart', 1], penguin: ['penguin', '펭귄', 120, 'penguins'], cake: ['cake', '케이크', 125, 'cakes kick'], computer: ['computer', '컴퓨터', 130, 'laptop computers notebook'], umbrella: ['umbrella', '우산', 130, 'umbrellas'], parrot: ['parrot', '앵무새', 110, 'parrots bird birds carrot', 1]
  };
  const PLACE = { bed: ['bed', '침대', 'beds bad bet bat'], sofa: ['sofa', '소파', 'couch sofas so sulfur soap sofia soft suffer'], table: ['table', '탁자', 'tables desk cable'], box: ['box', '상자', 'boxes bucks fox'], window: ['window', '창문', 'windows'], wall: ['wall', '벽', 'walls war wells well'], floor: ['floor', '바닥', 'ground flow flower? four? lore'] };
  const PREP = { on: '위에', under: '밑에', next: '옆에', in: '안에', front: '앞에', behind: '뒤에' };
  const EN = { on: 'on', under: 'under', next: 'next to', in: 'in', front: 'in front of', behind: 'behind' };
  // 자리: [가운데 x, 바닥 y, 크기 배수, 앞뒤]
  const SPOT = {
    'on bed': [[215, 505, 1, 21], [110, 500, .85, 20], [310, 508, .85, 22]], 'under bed': [[215, 668, .62, 9], [120, 666, .55, 9], [305, 668, .55, 9]], 'next bed': [[420, 700, 1, 40], [385, 760, .85, 52]], 'front bed': [[200, 790, 1.05, 60], [90, 800, .9, 60]], 'behind bed': [[120, 425, .9, 5], [300, 425, .9, 5]],
    'on sofa': [[745, 548, .95, 31], [845, 548, .85, 30], [660, 548, .8, 31]], 'under sofa': [[770, 682, .5, 9], [690, 682, .45, 9]], 'next sofa': [[590, 735, .95, 50], [610, 790, .85, 56]], 'front sofa': [[790, 800, 1.05, 60], [910, 810, .9, 60]], 'behind sofa': [[740, 430, .9, 5], [850, 430, .9, 5]],
    'on table': [[497, 545, .85, 25], [440, 545, .62, 24], [555, 545, .62, 24]], 'under table': [[497, 690, .66, 11], [455, 690, .5, 11]], 'next table': [[372, 700, .95, 40], [620, 715, .85, 44]], 'front table': [[497, 775, 1, 58], [420, 790, .85, 59]], 'behind table': [[497, 470, .9, 5], [440, 470, .7, 5]],
    'in box': [[553, 772, .8, 63], [510, 775, .6, 62], [596, 775, .6, 62]], 'on box': [[553, 768, .8, 72], [520, 800, .6, 72]], 'next box': [[700, 875, .95, 75], [410, 880, .9, 75]], 'front box': [[550, 893, .7, 80], [620, 893, .6, 80]], 'behind box': [[625, 760, .8, 55], [480, 760, .7, 55]], 'under box': [[553, 890, .5, 62]],
    'next window': [[330, 330, .85, 3], [680, 330, .85, 3]], 'on window': [[500, 318, .75, 4], [555, 318, .6, 4]], 'under window': [[500, 420, .8, 3]], 'front window': [[500, 335, .85, 4]],
    'on wall': [[190, 255, .95, 3], [815, 235, .95, 3], [330, 250, .8, 3], [680, 250, .8, 3]], 'on floor': [[330, 850, 1, 65], [840, 860, 1, 66], [180, 870, .95, 66], [700, 850, .9, 65]]
  };
  SPOT['next wall'] = SPOT['front wall'] = [[930, 560, .9, 6], [60, 560, .8, 6]]; SPOT['behind window'] = SPOT['in window'] = SPOT['on window'];
  const COLOR = { blue: ['#9cc7f5', '#7fb2ec'], yellow: ['#ffdf80', '#fbcf56'], green: ['#a9dcb3', '#8ccb9a'], pink: ['#ffc2d4', '#f8a5bd'], red: ['#f59a90', '#ea7d72'], purple: ['#cdb9f5', '#b59dec'], orange: ['#ffc08a', '#f8a865'], white: ['#f4f2ee', '#e6e2da'], black: ['#4a4d58', '#3a3d47'], gray: ['#cfd3da', '#b9bec8'] };

  const norm = s => ' ' + String(s).toLowerCase().replace(/[’`]/g, "'").replace(/\bt\.? ?v\.?\b/g, 'tv').replace(/\bteddy bear\b/g, 'bear').replace(/[^a-z' ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  const words = L => L.replace(/\?/g, '').split(' ');
  const where = (t, list) => { let at = 1e9; for (const w of list) { const i = t.indexOf(' ' + w + ' '); if (i >= 0 && i < at) at = i; } return at; };
  // 들린 말에서 무엇을, 어디에를 읽는다. cx: {obj: 지금 묻고 있는 물건}
  function parse(said, cx = {}) {
    let t = norm(said); if (/[가-힣]/.test(said) && !/[a-z]/i.test(said)) return { ko: 1 };
    const co = Object.keys(COLOR).find(c => t.includes(' ' + c + ' ')); if (co && /wall|paint|room|color/.test(t)) return { paint: co };
    if (/ lights? /.test(t) && / (off|on) /.test(t)) return { light: / off /.test(t) ? 'off' : 'on' };
    t = t.replace(/ (?:into|onto|until|unto) (?=(?:the |a )?(?:bed|sofa|couch|table|desk) )/, ' under ').replace(/^ (?:but|with|what|foot|could|good) the /, ' put the ');
    t = t.replace(/ (?:in)? ?front (?:of )?/g, ' front ').replace(/ (?:next|nest|text|neck) (?:to|two|too|the|door) /g, ' next ').replace(/ (?:beside|besides|by|near|next) /g, ' next ').replace(/ (?:behind|back of) /g, ' behind ').replace(/ (?:under|underneath|below|beneath|on there|and there|thunder|wonder) /g, ' under ').replace(/ (?:inside|into) /g, ' in ').replace(/ (?:onto|upon|on top of|own|above|over) /g, ' on ');
    t = t.replace(/^ (?:i'm|i am|and|an|own|one|all) the (?=\S+ $)/, ' on the ').replace(/so far/g, 'sofa');
    let prep = '', pa = 1e9; for (const p of ['under', 'next', 'front', 'behind', 'on', 'in']) { const i = t.indexOf(' ' + p + ' '); if (i >= 0 && (i < pa || pa === 1e9)) { if (p === 'in' && prep) continue; prep = p; pa = i; } }
    // 자리는 전치사 뒤에 나온 것을 먼저 본다
    const tail = pa < 1e9 ? t.slice(pa) : t; let place = '', at = 1e9; for (const k in PLACE) { const i = where(tail, [k, ...words(PLACE[k][2])]); if (i < at) { at = i; place = k; } }
    if (!place) for (const k in PLACE) { const i = where(t, [k, ...words(PLACE[k][2])]); if (i < at) { at = i; place = k; } }
    const head = pa < 1e9 ? t.slice(0, pa + 1) : place ? t.slice(0, t.indexOf(tail) + at + 1) : t; const objs = []; for (const k in OBJ) { const i = where(head, [k, ...words(OBJ[k][3])]); if (i < 1e9) objs.push([i, k]); }
    let obj = objs.sort((a, b) => a[0] - b[0]).map(x => x[1])[0] || ''; if (!obj && cx.obj) obj = cx.obj; else if (cx.obj && !objs.length) obj = cx.obj;
    if (!objs.length && !place) return null; if (place && !prep) prep = '';
    const named = !!objs.length, full = !!(named && prep && place);
    if (place === 'bed' && prep === 'in') prep = 'on'; if (place === 'sofa' && prep === 'in') prep = 'on'; if (place === 'floor' || place === 'wall') prep = prep === 'next' || prep === 'front' ? prep === 'next' && place === 'wall' ? 'next' : 'on' : 'on'; if (place && place !== 'box' && place !== 'window' && prep === 'in') prep = 'on';
    return { obj, prep: prep || (place ? place === 'box' ? 'in' : place === 'window' ? 'next' : 'on' : ''), place, named, full, gave: !!prep && pa < 1e9 };
  }
  const best = (alts, cx) => { let b = null, s = -1; for (const a of [].concat(alts)) { const r = parse(a, cx); if (!r) continue; const k = r.paint || r.light ? 5 : (r.place ? 3 : 0) + (r.named ? 2 : 0) + (r.gave ? 1 : 0); if (k > s) { s = k; b = { ...r, said: a }; } } return b; };
  const plural = k => k === 'books';
  const phrase = (prep, place) => `${EN[prep]} the ${PLACE[place][0]}`, ko = (obj, prep, place) => `${OBJ[obj][1]}${jo(OBJ[obj][1])} ${PLACE[place][1]} ${PREP[prep]}`, jo = w => { const n = w.charCodeAt(w.length - 1) - 44032; return n >= 0 && n % 28 ? '을' : '를'; };
  const put = (obj, prep, place) => `Put the ${OBJ[obj][0]} ${phrase(prep, place)}.`, is = (obj, prep, place) => `The ${OBJ[obj][0]} ${plural(obj) ? 'are' : 'is'} ${phrase(prep, place)}.`;

  // 소파를 soap으로 받아 적은 것처럼, 뜻은 알아들었는데 글자만 어긋났으면 바른 글자로 보여 준다
  const neat = (t, r) => { if (!r || !r.place || !r.prep || !r.gave) return ''; const n = norm(t), p = PLACE[r.place][0]; if ((n.includes(' ' + p + ' ') || / (?:couch|desk|ground) /.test(n)) && n.includes(' ' + EN[r.prep].split(' ')[0] + ' ') && (!r.named || n.includes(' ' + OBJ[r.obj][0].toLowerCase() + ' ') || / (?:teddy|laptop|bird|book|television|puppy|kitty|tree|flower) /.test(n))) return ''; if (/ (?:beside|near|by|below|inside) /.test(n)) return ''; const f = phrase(r.prep, r.place); return r.named || /^ (?:put|but|with|foot) /.test(n) && r.obj ? put(r.obj, r.prep, r.place) : f[0].toUpperCase() + f.slice(1) + '.'; };

  // ── 그리기
  const BG = (a, b) => `<svg viewBox="0 0 1000 900" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98f5f"/><stop offset="1" stop-color="#e2b181"/></linearGradient><linearGradient id="sun" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="rug"><stop offset="0" stop-color="#fff3dc"/><stop offset=".72" stop-color="#ffe3b3"/><stop offset=".73" stop-color="#ff8f6b"/><stop offset=".86" stop-color="#ff8f6b"/><stop offset=".87" stop-color="#fff3dc"/><stop offset="1" stop-color="#fbe2b8"/></radialGradient></defs>
<rect width="1000" height="560" fill="url(#w)"/><rect y="532" width="1000" height="30" fill="#fff" opacity=".85"/><rect y="558" width="1000" height="6" fill="#000" opacity=".12"/>
<rect y="562" width="1000" height="338" fill="url(#f)"/><g stroke="#8a5a34" stroke-opacity=".28" stroke-width="3">${[610, 672, 752, 850].map(y => `<path d="M0 ${y}H1000"/>`).join('')}${[[120, 562, 610], [430, 562, 610], [780, 562, 610], [260, 610, 672], [610, 610, 672], [900, 610, 672], [90, 672, 752], [480, 672, 752], [800, 672, 752], [300, 752, 850], [680, 752, 850], [150, 850, 900], [560, 850, 900]].map(([x, y, z]) => `<path d="M${500 + (x - 500) * (1 + (y - 562) / 900)} ${y}L${500 + (x - 500) * (1 + (z - 562) / 900)} ${z}"/>`).join('')}</g><ellipse cx="500" cy="770" rx="330" ry="86" fill="url(#rug)"/></svg>`;
  const LEG = (w, h, c, xs) => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:100%;display:block">${xs.map(x => `<rect x="${x}" width="20" height="${h}" rx="6" fill="${c}"/><rect x="${x}" width="8" height="${h}" rx="4" fill="#fff" opacity=".35"/>`).join('')}</svg>`;
  const TABLE = `<svg viewBox="0 0 250 165" style="width:100%;height:100%;display:block"><defs><linearGradient id="t1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a5a50"/><stop offset="1" stop-color="#6d3a38"/></linearGradient><linearGradient id="t2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7c4540"/><stop offset="1" stop-color="#54292c"/></linearGradient></defs><rect x="40" y="26" width="18" height="118" rx="7" fill="#4a2427"/><rect x="192" y="26" width="18" height="118" rx="7" fill="#4a2427"/><rect x="14" y="26" width="22" height="139" rx="8" fill="url(#t2)"/><rect x="214" y="26" width="22" height="139" rx="8" fill="url(#t2)"/><rect x="4" y="20" width="242" height="22" rx="9" fill="#5f3031"/><rect x="0" y="4" width="250" height="26" rx="13" fill="url(#t1)"/><rect x="12" y="8" width="226" height="7" rx="3.5" fill="#fff" opacity=".22"/></svg>`;
  class Room {
    constructor(el) { this.el = el; this.at = {}; this.n = {}; el.classList.add('room'); this.bg = document.createElement('div'); this.bg.className = 'bg'; el.append(this.bg); this.paint('yellow'); this.shade = document.createElement('div'); this.shade.className = 'dark'; 
      this.fix('window', 500, 335, 215, 2); this.html(LEG(360, 110, '#cdb8f0', [14, 326]), 22, 575, 350, 110, 10, 'legs'); this.fix('bed', 197, 620, 366, 12); this.html(LEG(300, 84, '#3f78d8', [16, 264]), 632, 618, 300, 84, 10, 'legs'); this.fix('sofa', 792, 655, 372, 14); this.html(TABLE, 388, 530, 222, 165, 15, 'tbl'); this.fix('box', 553, 885, 150, 64); el.append(this.shade); }
    paint(c) { const k = COLOR[c]; this.bg.innerHTML = BG(...k); this.color = c; }
    light(on) { this.el.classList.toggle('off', on === 'off'); }
    css(d, x, y, w, z) { d.style.cssText += `;left:${x / 10}%;top:${y / 9}%;width:${w / 10}%;z-index:${z}`; }
    fix(k, x, y, w, z) { const i = new Image(); i.src = ROOT + `art/${k}.webp`; i.alt = ''; i.className = 'fix f-' + k; this.css(i, x, y, w, z); this.el.append(i); }
    html(h, x, y, w, ht, z, c) { const d = document.createElement('div'); d.className = c; d.innerHTML = h; d.style.cssText = `position:absolute;left:${x / 10}%;top:${y / 9}%;width:${w / 10}%;height:${ht / 9}%;z-index:${z}`; this.el.append(d); }
    spot(key, me) { const L = SPOT[key] || SPOT['on floor'], used = Object.entries(this.at).filter(([o, a]) => o !== me && a.key === key).map(([, a]) => a.i); let i = L.findIndex((_, j) => !used.includes(j)); if (i < 0) i = L.length - 1; return [i, L[i]]; }
    async put(obj, prep, place, quiet) { const key = prep + ' ' + place, [i, [x, y, s, z]] = this.spot(key, obj); let e = this.n[obj]; const fresh = !e; if (fresh) { e = this.n[obj] = document.createElement('div'); e.className = 'it'; const im = new Image(); im.src = ROOT + `art/${obj}.webp`; im.alt = OBJ[obj][1]; e.append(im); this.el.append(e); if (!quiet) { this.css(e, x, -8 * 9, OBJ[obj][2] * s, 90); e.getBoundingClientRect(); } }
      this.at[obj] = { key, i, prep, place }; e.classList.remove('land', 'slip'); const go = () => this.css(e, x, y, OBJ[obj][2] * s, z);
      if (quiet) { e.style.transition = 'none'; go(); e.getBoundingClientRect(); e.style.transition = ''; return; }
      e.style.zIndex = 90; e.style.left = x / 10 + '%'; e.style.width = OBJ[obj][2] * s / 10 + '%'; e.classList.add('fly'); e.style.top = y / 9 + '%'; await wait(520); e.classList.remove('fly'); e.style.zIndex = z; e.classList.add('land'); this.onland && this.onland();
      if (place === 'wall' && prep === 'on' && !OBJ[obj][4]) { await wait(900); e.classList.add('slip'); const [, [fx, fy, fs, fz]] = this.spot('on floor', obj); this.at[obj] = { key: 'on floor', i: 0, prep: 'on', place: 'floor' }; this.css(e, fx, fy, OBJ[obj][2] * fs, fz); await wait(700); return 'fell'; } }
    take(obj) { const e = this.n[obj]; if (e) { e.remove(); delete this.n[obj]; delete this.at[obj]; } }
    clear() { Object.keys(this.n).forEach(k => this.take(k)); }
    look(obj) { Object.values(this.n).forEach(e => e.classList.remove('look')); if (obj && this.n[obj]) this.n[obj].classList.add('look'); }
  }
  const wait = ms => new Promise(r => setTimeout(r, ms)), ROOT = root.KROOT || '';
  root.ROOM = { OBJ, PLACE, PREP, EN, SPOT, COLOR, parse, best, neat, put, is, phrase, ko, jo, Room };
  if (typeof module !== 'undefined') module.exports = root.ROOM;
})(typeof window !== 'undefined' ? window : globalThis);
