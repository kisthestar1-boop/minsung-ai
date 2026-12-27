// 들린 말과 본보기 문장을 견준다. (소리 채점이 아니라 '알아들은 단어' 기준)
(function (root) {
  const EXP = { "here's": 'here is', "it'd": 'it would', "that'd": 'that would', "there'll": 'there will', "that'll": 'that will', "it'll": 'it will', "i'm": 'i am', "you're": 'you are', "he's": 'he is', "she's": 'she is', "it's": 'it is', "that's": 'that is', "there's": 'there is', "what's": 'what is', "let's": 'let us', "we're": 'we are', "they're": 'they are', "i've": 'i have', "we've": 'we have', "you've": 'you have', "i'd": 'i would', "you'd": 'you would', "i'll": 'i will', "we'll": 'we will', "you'll": 'you will', "it'll": 'it will', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'can not', "cannot": 'can not', "won't": 'will not', "wouldn't": 'would not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "couldn't": 'could not', "where's": 'where is', "o'clock": 'oclock', "dont": 'do not', "cant": 'can not', "didnt": 'did not', "doesnt": 'does not', "isnt": 'is not', "im": 'i am', "ive": 'i have', "wanna": 'want to', "gonna": 'going to', "ok": 'okay', "wifi": 'wi fi', "tv": 'television', "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not', "shouldn't": 'should not', "weren't": 'were not', "he'll": 'he will', "she'll": 'she will', "they'll": 'they will', "they've": 'they have', "they'd": 'they would', "he'd": 'he would', "she'd": 'she would', "we'd": 'we would', "how's": 'how is', "who's": 'who is', "name's": 'name is', "gotta": 'got to', "gimme": 'give me', "lemme": 'let me', "kinda": 'kind of', "dunno": 'do not know', "whatcha": 'what are you', "outta": 'out of', "lotta": 'lot of', "cause": 'because', "'cause": 'because', "'em": 'them', "shoulda": 'should have', "coulda": 'could have', "woulda": 'would have', "em": 'them', "checkout": 'check out', "anytime": 'any time', "doublecheck": 'double check', "bedtime": 'bed time', "mom": 'mother', "thanks": 'thank you', "teokbokki": 'tteokbokki', "topokki": 'tteokbokki' };
  const ONE = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), TEN = ' ten twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  const num = n => n < 20 ? ONE[n] : n < 100 ? TEN[n / 10 | 0] + (n % 10 ? ' ' + ONE[n % 10] : '') : n < 1000 ? (n % 100 ? ONE[n / 100 | 0] + ' ' + num(n % 100) : ONE[n / 100 | 0] + ' hundred') : String(n);
  const SAME = [['meet', 'meat'], ['week', 'weak'], ['wait', 'weight'], ['new', 'knew'], ['read', 'red'], ['hour', 'our'], ['break', 'brake'], ['whole', 'hole'], ['through', 'threw'], ['wear', 'where'], ['know', 'no'], ['mail', 'male'], ['sore', 'soar'], ['piece', 'peace'], ['flour', 'flower'], ['passed', 'past'], ['size', 'sighs'], ['son', 'sun'], ['one', 'won'], ['eight', 'ate'], ['pair', 'pear'], ['steak', 'stake'], ['tail', 'tale'], ['aisle', 'isle'], ['mother', 'mom', 'mum'], ['canceled', 'cancelled'], ['television', 'tv'], ['cent', 'sent'], ['road', 'rode'], ['plain', 'plane'], ['allowed', 'aloud'], ['cheque', 'check'], ['to', 'two', 'too'], ['here', 'hear'], ['by', 'buy', 'bye'], ['there', 'their'], ['for', 'four'], ['sea', 'see'], ['its', 'it'], ['favourite', 'favorite'], ['autumn', 'fall'], ['check', 'bill'], ['iced', 'ice'], ['play', 'playing'], ['a', 'the', 'an'], ['grey', 'gray'], ['theater', 'theatre'], ['right', 'write'], ['our', 'are'], ['first', 'one'], ['second', 'two'], ['third', 'three'], ['seoul', 'soul', 'sole'], ['fair', 'fare'], ['oops', 'ups', 'whoops'], ['use', 'used'], ['and', 'end'], ['kimchi', 'kimchee', 'kimshi'], ['someday', 'sunday'], ['bean', 'been'], ['blue', 'blew'], ['ad', 'add'], ['dear', 'deer'], ['hi', 'high'], ['would', 'wood'], ['course', 'coarse'], ['than', 'then'], ['or', 'aw'], ['sale', 'sail'], ['waste', 'waist'], ['higher', 'hire'], ['find', 'fine']];
  const same = (a, b) => a === b || SAME.some(g => g.includes(a) && g.includes(b)) || (a.length > 4 && b.length > 4 && (a.startsWith(b.slice(0, -1)) || b.startsWith(a.slice(0, -1))) && Math.abs(a.length - b.length) < 3);
  const LIGHT = new Set('a an the to of in on at for and is am are was were be do does did it that this so but my your i you we'.split(' '));
  const FILL = new Set('um uh er hmm ah oh well so please actually just really very'.split(' '));
  function toks(s) {
    return String(s).toLowerCase().replace(/[‘’`]/g, "'").replace(/(\d+)(st|nd|rd|th)\b/g, '$1').replace(/(\d+):00/g, '$1').replace(/\bo'?\s?clock\b/g, ' ').replace(/\$\s?(\d+)/g, '$1 dollars').replace(/(\d),(\d{3})/g, '$1$2').replace(/%/g, ' percent').replace(/\b([a-z])\.(?=[a-z]\b)/g, '$1').replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean)
      .flatMap(w => (EXP[w] || (/^\d{1,3}$/.test(w) ? num(+w) : '') || w.replace(/'/g, '')).split(' '));
  }
  function align(want, got) { // 최장 공통 부분열로 맞은 단어 찾기
    const n = want.length, m = got.length, d = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) d[i][j] = same(want[i], got[j]) ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
    const hit = new Array(n).fill(false); let i = 0, j = 0; while (i < n && j < m) { if (same(want[i], got[j]) && d[i][j] === d[i + 1][j + 1] + 1) { hit[i] = true; i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++; }
    return hit;
  }
  let NAME = new Set(['minsu']); // 이름은 음성 인식이 자주 틀려서 맞고 틀림을 따지지 않는다
  const free = n => { NAME = new Set(['minsu', ...String(n || '').toLowerCase().split(/[^a-z]+/).filter(Boolean)]); };
  function score(en, saidList) {
    let best = null;
    for (const said of [].concat(saidList)) {
      const want = toks(en), W = want.join(' '), got = toks(/\byou are\b/.test(W) && !/\byour\b/.test(W) ? String(said).replace(/\byour\b/gi, 'you are') : /\bthey are\b/.test(W) && !/\bthe(?:ir|re)\b/.test(W) ? String(said).replace(/\bthe(?:ir|re)\b/gi, 'they are') : said), hit = align(want, got);
      let sum = 0, all = 0; want.forEach((w, i) => { const free = NAME.has(w); const k = free || FILL.has(w) ? 0 : LIGHT.has(w) ? .45 : 1; all += k; if (hit[i]) sum += k; });
      const extra = Math.max(0, got.filter(w => !FILL.has(w)).length - want.length - want.filter(w => NAME.has(w)).length * 2) / Math.max(3, want.length);
      let s = Math.max(0, (all ? sum / all : 0) - extra * .25); if (want.join('') === got.join('')) { s = 1; hit.fill(true); }
      if (!best || s > best.s) best = { s, said, hit, want };
    }
    return best || { s: 0, said: '', hit: [], want: toks(en) };
  }
  const NEG = new Set(['not', 'no', 'never', 'nothing', 'nobody']);
  const neg = s => { const t = toks(s).filter(w => !FILL.has(w)), n = NEG.has(t[0]) && t[0] === 'no'; return t.slice(n ? 1 : 0).some(w => NEG.has(w)) ? 2 : n ? 1 : 0; }; // 맨 앞의 no와 문장 속 not을 따로 본다
  // 바꿔 말하기에서 새로 넣을 낱말이 들렸는지: 앞 문장을 그대로 말하면 맞은 것이 아니다
  const has = (key, said) => { const k = toks(key).filter(w => !LIGHT.has(w) && !FILL.has(w)), g = toks(said); return !k.length || k.some(w => g.some(x => same(w, x))) || g.join('').includes(k.join('')); };
  // 고친 문장에서 새로 바뀐 단어가 실제로 들렸는지
  function fixed(wrong, en, said) {
    const w = toks(en), had = align(w, toks(wrong)), got = align(w, toks(said)), need = w.map((x, i) => !had[i] && !FILL.has(x) ? i : -1).filter(i => i >= 0);
    if (toks(said).join(' ') === toks(wrong).join(' ')) return false;
    return need.length ? need.every(i => got[i]) : toks(said).length <= w.length + 1;
  }
  // 화면에 보일 단어별 결과 (줄임말은 한 덩어리로)
  function words(en, hit) { let i = 0; return en.split(/\s+/).map(w => { const n = toks(w).length || 0; const h = n ? hit.slice(i, i + n).some(Boolean) : true; i += n; const t = toks(w)[0]; return { w, ok: h || NAME.has(t), light: n > 0 && toks(w).every(x => LIGHT.has(x)) }; }); }
  const hint = en => en.split(/\s+/).map(w => { const m = w.match(/^([A-Za-z0-9'’]+)(.*)$/); if (!m) return w; return m[1].length <= 2 ? m[1][0] + (m[1].length > 1 ? '_' : '') + m[2] : m[1][0] + '_'.repeat(Math.min(6, m[1].length - 1)) + m[2]; }).join(' ');
  // 한국말에 없어서 자주 뭉개지는 소리: 안 들린 단어에 맞는 입 모양 한 줄
  const TIPS = [[/th/, 'th는 혀끝을 이 사이에 살짝 내밀고 소리 내요'], [/f|ph/, 'f는 윗니를 아랫입술에 살짝 대고 바람을 내요'], [/v/, 'v는 윗니를 아랫입술에 대고 목을 울려요'], [/^r|[bcdfgkpt]r/, 'r은 혀가 입천장에 닿지 않게 말아요'], [/ll?$|^l|[bcfgkps]l/, 'l은 혀끝을 윗니 뒤에 꼭 붙여요'], [/z|[aeiou]se$/, 'z는 s 자리에서 목을 울려요'], [/^w|^qu/, 'w는 입술을 동그랗게 모았다가 펴요'], [/sh|ch/, '입술을 앞으로 내밀고 소리 내요'], [/[^aeiouy][tdkpg]$|[tdkpgb]$/, '끝소리에 "으"를 붙이지 말고 짧게 끝내요'], [/[^aeiou]s$|[^aeiou]ed$/, '끝소리까지 작게라도 들리게 해요']];
  function tip(en, hit) { for (const x of words(en, hit)) { if (x.ok) continue; const w = x.w.toLowerCase().replace(/[^a-z]/g, ''); if (w.length < 3) continue; const t = TIPS.find(t => t[0].test(w)); if (t) return { w: x.w.replace(/[^A-Za-z']/g, ''), t: t[1] }; } return null; }
  // 물어보는 말인지 (음성 인식에는 물음표가 없다)
  const LEAD = '(?:^|\\b(?:and|but|so|oh|okay|yes|no|well|sorry|thanks|then|great|actually|wow|really|perfect|fine|yet|me|please)\\s+)', ASK = [
    new RegExp(LEAD + '(?:what|where|when|who|how|which|whose|why)(?!\\s+(?:i|we|he|she|they|you)\\s+(?:am|mean|think|want|like|said|live|work|feel|was)\\b)\\b', 'i'),
    new RegExp(LEAD + '(?:do|does|did|are|is|was|were|can|could|would|will|should|may)\\s+(?!not\\b)[a-z]', 'i'),
    /\b(?:have|has)\s+(?:you|he|she|they|it|anyone|anything)\b/i, /\b(?:how about|what about|what if|why don't|what's|where's|how's|who's|when's|when is|how do|how much|how many|how long|how often|do you|did you|are you|can you|could you|would you|will you|can i|could i|should i|should we|may i|is there|are there|is this|is that|is it|does it|does that|does this)\b/i];
  const asks = s => { s = String(s).trim(); return /\?\s*$/.test(s) || /\b(?:(?<!me )and|how about|what about) you\W*$/i.test(s) || !/^(?:i|you) (?:know|think|see|get|don't know|wonder|guess) (?:what|where|how|why|who|when)\b/i.test(s) && ASK.some(r => r.test(s)); };
  // 통하기는 했지만 빠뜨린 말. a와 the 하나쯤은 음성 인식도 자주 놓쳐서 따지지 않는다
  const missed = (en, hit) => { const m = words(en, hit).filter(x => !x.ok && toks(x.w).some(w => !FILL.has(w))); return m.length === 1 && /^(a|an|the)$/i.test(m[0].w.replace(/[^A-Za-z]/g, '')) ? [] : m; };
  root.MATCH = { missed, has, free, tip, asks, fixed, neg, score, words, hint, toks }; if (typeof module !== 'undefined') module.exports = root.MATCH;
})(typeof window !== 'undefined' ? window : globalThis);
