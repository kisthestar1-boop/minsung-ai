// 앱 안에 담아 둔 선생님 목소리. 휴대폰의 기계음 대신 먼저 쓴다. 여기 없는 말(내 이름, AI의 답)만 휴대폰 목소리로 한다.
(function () {
  const P = window.PF, T = window.VTEXT, LEN = window.VLEN; if (!P || !T || !LEN) return;
  const KT = window.VKO || {}, kid9 = id => id === 'kof' || id === 'kom'; const K = window.VK, RATE = 24000, BASE = .92; // 녹음할 때의 빠르기
  const at = new Map(T.map((t, i) => [t, i])), kat = {}, off = {}, tag = {}, N = { emma: 'Emma', mina: 'Mina', claire: 'Claire', yuna: 'Yuna', noah: 'Noah', jiho: 'Jiho', henry: 'Henry' };
  const lens = id => off[id] = off[id] || LEN[id].split(' ').map(x => parseInt(x, 36));
  const split = s => String(s).replace(/\s+/g, ' ').trim().split(/(?<=[.!?…]['"”’]?)(?<!\b(?:Mr|Ms|Mrs|Dr|a\.m|p\.m)\.)\s+(?=\S)/).map(x => x.trim()).filter(Boolean);
  // 문장마다 담아 둔 번호를 찾는다. 이름을 부르는 말은 이름만 빼고 찾는다
  const find = (s, id) => {
    const c = x => { if (!window.VPLAIN && N[id] !== 'Claire') x = x.replace(new RegExp('\\b' + N[id] + '\\b', 'g'), 'Claire'); for (const y of [x, x.replace(/’/g, "'"), x + '.', x.replace(/[.,]$/, ''), x[0].toUpperCase() + x.slice(1), x[0].toLowerCase() + x.slice(1)]) { const i = at.get(y); if (i !== undefined && lens(id)[i]) return i; } return -1; };
    let i = c(s); if (i < 0 && P.me) { const n = P.me.replace(/[^\w' -]/g, ''); if (n && s.includes(n)) { const t = s.replace(new RegExp('(?:,? )?\\b' + n + '\\b(?=[,.!?])', 'g'), '').replace(new RegExp('^' + n + '[,.!] ?'), ''); if (t !== s && /[A-Za-z]/.test(t)) i = c(t[0].toUpperCase() + t.slice(1)); } }
    return i;
  };
  const koId = () => LEN[P.sexNow === 'm' ? 'kom' : 'kof'] ? P.sexNow === 'm' ? 'kom' : 'kof' : '', kfind = (t, id) => { const m = kat[id] = kat[id] || new Map(KT[id].map((t, i) => [t, i])), i = m.get(t); return i !== undefined && lens(id)[i] ? i : -1; };
  const plan = (text, id) => { if (kid9(id)) { const i = kfind(String(text).replace(/\s+/g, ' ').trim(), id); return i < 0 ? null : [i]; } if (!LEN[id]) return null; const a = split(text).map(s => find(s, id)); return a.length && a.every(i => i >= 0) ? a : null; };
  const box = new Map(), wait = ms => new Promise(r => setTimeout(r, ms));
  const chunk = (id, n) => { const k = id + n; let c = box.get(k); if (c) { box.delete(k); box.set(k, c); return c; } c = fetch(`${window.VROOT || 'v/'}${id}_${n}_${(tag[id] = tag[id] || window.VTAG[id].split(' '))[n]}.bin`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }); box.set(k, c); c.catch(() => box.delete(k)); if (box.size > 24) box.delete(box.keys().next().value); return c; };
  // 담긴 자료(Opus 조각)를 휴대폰이 풀 수 있는 소리 파일 모양(Ogg)으로 싼다
  const CRC = (() => { const t = new Uint32Array(256); for (let i = 0; i < 256; i++) { let r = i << 24; for (let j = 0; j < 8; j++) r = r & 0x80000000 ? (r << 1) ^ 0x04c11db7 : r << 1; t[i] = r >>> 0; } return t; })();
  const ogg = u => {
    const v = new DataView(u.buffer, u.byteOffset, u.length), pre = v.getUint16(0, true), all = v.getUint32(2, true), pk = []; for (let o = 6; o + 2 <= u.length;) { const n = v.getUint16(o, true); pk.push(u.subarray(o + 2, o + 2 + n)); o += 2 + n; }
    const S = s => Uint8Array.from(s, c => c.charCodeAt(0)), head = new Uint8Array(19); head.set(S('OpusHead')); head[8] = 1; head[9] = 1; new DataView(head.buffer).setUint16(10, pre, true); new DataView(head.buffer).setUint32(12, 24000, true); const tag = new Uint8Array(16); tag.set(S('OpusTags'));
    const out = []; let seq = 0; const page = (L, gp, f) => { const seg = []; for (const p of L) { let n = p.length; for (; n >= 255; n -= 255) seg.push(255); seg.push(n); } const len = L.reduce((n, p) => n + p.length, 0), b = new Uint8Array(27 + seg.length + len), d = new DataView(b.buffer); b.set(S('OggS')); b[5] = f; d.setUint32(6, gp, true); d.setUint32(14, 7, true); d.setUint32(18, seq++, true); b[26] = seg.length; b.set(seg, 27); let o = 27 + seg.length; for (const p of L) { b.set(p, o); o += p.length; } let c = 0; for (const x of b) c = ((c << 8) ^ CRC[((c >>> 24) ^ x) & 255]) >>> 0; d.setUint32(22, c, true); out.push(b); };
    page([head], 0, 2); page([tag], 0, 0); for (let i = 0; i < pk.length; i += 50) { const last = i + 50 >= pk.length; page(pk.slice(i, i + 50), last ? all : (i + 50) * 1920, last ? 4 : 0); }
    const r = new Uint8Array(out.reduce((n, b) => n + b.length, 0)); let o = 0; for (const b of out) { r.set(b, o); o += b.length; } return r.buffer;
  };
  const pcm = async (id, i) => { const n = Math.floor(i / K), b = await chunk(id, n), l = lens(id); let o = 0; for (let j = n * K; j < i; j++) o += l[j]; return (await new OfflineAudioContext(1, 1, RATE).decodeAudioData(ogg(new Uint8Array(b, o, l[i])))).getChannelData(0); };
  const made = new Map();
  const make = (text, id) => { const k = id + text; let m = made.get(k); if (m) return m; const a = plan(text, id); if (!a) return null;
    m = Promise.all(a.map(i => pcm(id, i))).then(L => {
      const gap = Math.round(RATE * .16), n = L.reduce((s, x) => s + x.length + gap, 0), x = new Float32Array(n); let o = 0; for (const y of L) { x.set(y, o); o += y.length + gap; }
      const d = new DataView(new ArrayBuffer(44 + n * 2)), w = (p, s) => [...s].forEach((c, i) => d.setUint8(p + i, c.charCodeAt(0))); w(0, 'RIFF'); d.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, RATE, true); d.setUint32(28, RATE * 2, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); w(36, 'data'); d.setUint32(40, n * 2, true); for (let i = 0; i < n; i++) d.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true);
      const q = RATE / 100, e = []; for (let i = 0; i + q <= n; i += q) { let s = 0; for (let j = i; j < i + q; j++) s += x[j] * x[j]; e.push(Math.sqrt(s / q)); } // 100분의 1초마다 소리 크기: 입을 여기에 맞춘다
      const top = [...e].sort((p, r) => p - r)[Math.floor(e.length * .95)] || 1, snd = []; let on = -1, end = 0; e.forEach((v, i) => { if (v > top * .07) { if (on < 0) on = i; end = i; } else if (on >= 0 && i - end > 9) { snd.push([on * 10, end * 10 + 10]); on = -1; } }); if (on >= 0) snd.push([on * 10, end * 10 + 10]);
      return { url: URL.createObjectURL(new Blob([d.buffer], { type: 'audio/wav' })), snd, amp: t => Math.min(1, (e[Math.round(t / 10)] || 0) / top), ms: n / RATE * 1000 };
    });
    made.set(k, m); m.catch(() => made.delete(k)); if (made.size > 40) { const [z, y] = made.entries().next().value; made.delete(z); y.then(c => URL.revokeObjectURL(c.url), () => {}); } return m; };

  // 소리 나는 부품은 하나만 쓴다. 처음 화면을 누를 때 소리 없이 한 번 틀어 두면 그다음부터 저절로 말할 수 있다
  const au = new Audio(); au.preload = 'auto'; let open = false, now = null, seq = 0;
  const QUIET = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==';
  const unlock = () => { if (open || now) return; au.src = QUIET; const p = au.play(); p && p.then(() => { open = true; }, () => {}); };
  addEventListener('pointerup', unlock, true); addEventListener('click', unlock, true);

  const speak0 = P.speak, hush0 = P.hush, sex0 = P.sex, warm0 = P.warm; let dev = '';
  P.bank = id => !!LEN[id || P.who]; P.has = (t, id) => !!plan(t, id || P.who);
  const wear = () => { if (P.voices[0] && P.voices[0].id[0] !== '#') dev = P.voices[0].id; if (P.bank()) { P.canSpeak = true; P.voices = [{ id: '#' + P.who, n: '선생님 목소리' }]; P.others = Object.keys(LEN).filter(k => k !== P.who && !kid9(k)).map(k => '#' + k); } };
  P.sex = s => { P.sexNow = s; sex0(s); wear(); }; P.wear = wear;
  const spare = (text, o) => { const v = o.voice || ''; if (!P.dev0 && P.kind === 'web') return Promise.reject({ code: 'none' }); return speak0(text, { ...o, voice: v[0] === '#' ? dev : v }); };
  P.speak = async (text, o = {}) => {
    const me = ++seq, id = o.voice && o.voice[0] === '#' ? o.voice.slice(1) : P.who; if (now) { const n = now; now = null; au.pause(); n.no({ code: 'replaced' }); }
    const kv = o.lang === 'ko' ? koId() : '', m = o.lang === 'ko' ? kv ? make(text, kv) : null : make(text, id); if (!m) { if (o.lang === 'ko') (window.__missk = window.__missk || []).push(text); else (window.__miss = window.__miss || []).push(text); return spare(text, o); }
    let c; try { c = await Promise.race([m, wait(9000).then(() => { throw 0; })]); } catch (e) { if (me !== seq) throw { code: 'replaced' }; return spare(text, o); }
    if (me !== seq) throw { code: 'stopped' };
    if (P.paused) throw { code: 'stopped' };
    return new Promise((ok, no) => {
      const t = now = { ok, no }, end = (f, x) => { if (now === t) { now = null; clearTimeout(g); f(x); } }, r = Math.max(.7, Math.min(1.35, (o.rate || 1) / (kv ? .95 : BASE))), g = setTimeout(() => end(ok), c.ms / r + 2500);
      P.focus && P.focus(); au.onplaying = () => { au.onplaying = null; open = true; o.start && o.start({ ...c, r }); }; au.onended = () => end(ok); au.onerror = () => end(no, { code: 'error' });
      au.src = c.url; au.playbackRate = au.defaultPlaybackRate = r; au.preservesPitch = true; au.play().catch(e => end(no, { code: e && e.name === 'NotAllowedError' ? 'touch' : 'error' }));
    });
  };
  P.hush = () => { seq++; if (now) { const n = now; now = null; au.pause(); n.no({ code: 'stopped' }); } hush0(); };
  P.warm = async (list, v) => { const id = v && v[0] === '#' ? v.slice(1) : P.who; if (!LEN[id]) return warm0 && warm0(list, v); const s = new Set(); for (const t of list) (plan(t, id) || []).forEach(i => s.add(Math.floor(i / K))); for (const n of s) try { await chunk(id, n); } catch (e) { return; } };
})();
